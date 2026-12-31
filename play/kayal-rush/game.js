(()=>{var Zm=0,Bf=1,Jm=2;var Rr=1,jm=2,Ao=3,es=0,Tn=1,Ue=2,Cr=0,Ro=1,Ir=2,kf=3,Hf=4,Qm=5;var Pr=100,t0=101,e0=102,n0=103,i0=104,s0=200,r0=201,o0=202,a0=203,Vf=204,Gf=205,l0=206,c0=207,h0=208,u0=209,f0=210,d0=211,p0=212,m0=213,g0=214,yc=0,Mc=1,Sc=2,ho=3,bc=4,wc=5,Tc=6,Ec=7,Jc=0,x0=1,v0=2,Mi=0,Wf=1,qf=2,Xf=3,Yf=4,$f=5,Kf=6,Zf=7,Af="attached",_0="detached",Jf=300,Rs=301,Js=302,Lr=303,Za=304,Sn=1e3,Yn=1001,uo=1002,we=1003,Co=1004;var Ja=1005;var ge=1006,jc=1007;var Si=1008;var Un=1009,jf=1010,Qf=1011,Io=1012,Qc=1013,Fi=1014,Fn=1015,Ye=1016,th=1017,eh=1018,Nr=1020,td=35902,ed=35899,nd=1021,id=1022,nn=1023,Zi=1026,ns=1027,nh=1028,ih=1029,js=1030,sh=1031;var rh=1033,ja=33776,Qa=33777,tl=33778,el=33779,oh=35840,ah=35841,lh=35842,ch=35843,hh=36196,uh=37492,fh=37496,dh=37488,ph=37489,nl=37490,mh=37491,gh=37808,xh=37809,vh=37810,_h=37811,yh=37812,Mh=37813,Sh=37814,bh=37815,wh=37816,Th=37817,Eh=37818,Ah=37819,Rh=37820,Ch=37821,Ih=36492,Ph=36494,Lh=36495,Nh=36283,Dh=36284,il=36285,Uh=36286;var yr=2300,Mr=2301,vc=2302,Rf=2303,Cf=2400,If=2401,Pf=2402,y0=2500;var sd=0,sl=1,Po=2,Fh=3200;var rl=0,M0=1,Cs="",Ne="srgb",bn="srgb-linear",ya="linear",fe="srgb";var _c=7680;var S0=519,b0=512,w0=513,T0=514,rd=515,E0=516,A0=517,od=518,ad=519,ld=35044,Oi=35048;var cd="300 es",mi=2e3,Ws=2001;function Tx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ex={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ex.Float16Array=Float16Array);function Ax(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function R0(){let i=fo("canvas");return i.style.display="block",i}var sm={},po=null;function Ma(...i){let t="THREE."+i.shift();po?po("log",t,...i):console.log(t,...i)}function C0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pt(...i){i=C0(i);let t="THREE."+i.shift();if(po)po("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function zt(...i){i=C0(i);let t="THREE."+i.shift();if(po)po("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function gi(...i){let t=i.join(" ");t in sm||(sm[t]=!0,Pt(...i))}function I0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var P0={[yc]:yc,[Sc]:Tc,[bc]:bc,[ho]:wc,[Mc]:Mc,[Tc]:Sc,[Ec]:Ec,[wc]:ho},Ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rm=1234567,ga=Math.PI/180,Sr=180/Math.PI;function is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function hd(i,t){return(i%t+t)%t}function Rx(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Cx(i,t,e){return i!==t?(e-i)/(t-i):0}function xa(i,t,e){return(1-e)*i+e*t}function Ix(i,t,e,n){return xa(i,t,1-Math.exp(-e*n))}function Px(i,t=1){return t-Math.abs(hd(i,t*2)-t)}function Lx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Nx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Dx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ux(i,t){return i+Math.random()*(t-i)}function Fx(i){return i*(.5-Math.random())}function Ox(i){i!==void 0&&(rm=i);let t=rm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zx(i){return i*ga}function Bx(i){return i*Sr}function kx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Hx(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ol(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Vx(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:Pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ud(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function fd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zh={DEG2RAD:ga,RAD2DEG:Sr,generateUUID:is,clamp:Xt,euclideanModulo:hd,mapLinear:Rx,inverseLerp:Cx,lerp:xa,damp:Ix,pingpong:Px,smoothstep:Lx,smootherstep:Nx,randInt:Dx,randFloat:Ux,randFloatSpread:Fx,seededRandom:Ox,degToRad:zx,radToDeg:Bx,isPowerOfTwo:kx,ceilPowerOfTwo:Hx,floorPowerOfTwo:ol,setQuaternionFromProperEuler:Vx,normalize:fd,denormalize:ud},pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ie=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(f!==_||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+f*_;m<0&&(u=-u,d=-d,g=-g,_=-_,m=-m);let p=1-a;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);p=Math.sin(p*v)/b,a=Math.sin(a*v)/b,l=l*p+u*a,c=c*p+d*a,h=h*p+g*a,f=f*p+_*a}else{l=l*p+u*a,c=c*p+d*a,h=h*p+g*a,f=f*p+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-a*d,t[e+2]=c*g+h*d+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(om.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(om.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ju.copy(this).projectOnVector(t),this.sub(Ju)}reflect(t){return this.sub(Ju.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ju=new D,om=new Ie,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],v=s[1],b=s[4],y=s[7],M=s[2],S=s[5],x=s[8];return r[0]=o*_+a*v+l*M,r[3]=o*m+a*b+l*S,r[6]=o*p+a*y+l*x,r[1]=c*_+h*v+f*M,r[4]=c*m+h*b+f*S,r[7]=c*p+h*y+f*x,r[2]=u*_+d*v+g*M,r[5]=u*m+d*b+g*S,r[8]=u*p+d*y+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ju.makeScale(t,e)),this}rotate(t){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ju.makeRotation(-t)),this}translate(t,e){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ju.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ju=new Vt,am=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lm=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gx(){let i={enabled:!0,workingColorSpace:bn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(s.r=co(s.r),s.g=co(s.g),s.b=co(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cs?ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bn]:{primaries:t,whitePoint:n,transfer:ya,toXYZ:am,fromXYZ:lm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:am,fromXYZ:lm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),i}var Zt=Gx();function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function co(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Kr,Ac=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Kr===void 0&&(Kr=fo("canvas")),Kr.width=t.width,Kr.height=t.height;let s=Kr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Kr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ms(e[n]/255)*255):e[n]=Ms(e[n]);return{data:e,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wx=0,mo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qu(s[o].image)):r.push(Qu(s[o]))}else r=Qu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ac.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var qx=0,tf=new D,We=class i extends Ji{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=ge,o=Si,a=nn,l=Un,c=i.DEFAULT_ANISOTROPY,h=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=is(),this.name="",this.source=new mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tf).x}get height(){return this.source.getSize(tf).y}get depth(){return this.source.getSize(tf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Pt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sn:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sn:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Jf;We.DEFAULT_ANISOTROPY=1;var Wt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Xt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(d+1)/2,M=(p+1)/2,S=(h+u)/4,x=(f+_)/4,w=(g+m)/4;return b>y&&b>M?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=x/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=w/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=x/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rc=class extends Ji{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Wt(0,0,t,e),this.scissorTest=!1,this.viewport=new Wt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new We({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new mo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends Rc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Sa=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var At=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Zr.setFromMatrixColumn(t,0).length(),r=1/Zr.setFromMatrixColumn(t,1).length(),o=1/Zr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,_=c*f;e[0]=u+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,_=c*f;e[0]=u-_*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,_=a*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xx,t,Yx)}lookAt(t,e,n){let s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Bs.crossVectors(n,ni),Bs.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Bs.crossVectors(n,ni)),Bs.normalize(),Vl.crossVectors(ni,Bs),s[0]=Bs.x,s[4]=Vl.x,s[8]=ni.x,s[1]=Bs.y,s[5]=Vl.y,s[9]=ni.y,s[2]=Bs.z,s[6]=Vl.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],b=n[7],y=n[11],M=n[15],S=s[0],x=s[4],w=s[8],I=s[12],E=s[1],C=s[5],P=s[9],R=s[13],L=s[2],U=s[6],O=s[10],F=s[14],V=s[3],H=s[7],X=s[11],Z=s[15];return r[0]=o*S+a*E+l*L+c*V,r[4]=o*x+a*C+l*U+c*H,r[8]=o*w+a*P+l*O+c*X,r[12]=o*I+a*R+l*F+c*Z,r[1]=h*S+f*E+u*L+d*V,r[5]=h*x+f*C+u*U+d*H,r[9]=h*w+f*P+u*O+d*X,r[13]=h*I+f*R+u*F+d*Z,r[2]=g*S+_*E+m*L+p*V,r[6]=g*x+_*C+m*U+p*H,r[10]=g*w+_*P+m*O+p*X,r[14]=g*I+_*R+m*F+p*Z,r[3]=v*S+b*E+y*L+M*V,r[7]=v*x+b*C+y*U+M*H,r[11]=v*w+b*P+y*O+M*X,r[15]=v*I+b*R+y*F+M*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15],v=l*d-c*u,b=a*d-c*f,y=a*u-l*f,M=o*d-c*h,S=o*u-l*h,x=o*f-a*h;return e*(_*v-m*b+p*y)-n*(g*v-m*M+p*S)+s*(g*b-_*M+p*x)-r*(g*y-_*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=e*a-n*o,b=e*l-s*o,y=e*c-r*o,M=n*l-s*a,S=n*c-r*a,x=s*c-r*l,w=h*_-f*g,I=h*m-u*g,E=h*p-d*g,C=f*m-u*_,P=f*p-d*_,R=u*p-d*m,L=v*R-b*P+y*C+M*E-S*I+x*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return t[0]=(a*R-l*P+c*C)*U,t[1]=(s*P-n*R-r*C)*U,t[2]=(_*x-m*S+p*M)*U,t[3]=(u*S-f*x-d*M)*U,t[4]=(l*E-o*R-c*I)*U,t[5]=(e*R-s*E+r*I)*U,t[6]=(m*y-g*x-p*b)*U,t[7]=(h*x-u*y+d*b)*U,t[8]=(o*P-a*E+c*w)*U,t[9]=(n*E-e*P-r*w)*U,t[10]=(g*S-_*y+p*v)*U,t[11]=(f*y-h*S-d*v)*U,t[12]=(a*I-o*C-l*w)*U,t[13]=(e*C-n*I+s*w)*U,t[14]=(_*b-g*M-m*v)*U,t[15]=(h*M-f*b+u*v)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,_=o*h,m=o*f,p=a*f,v=l*c,b=l*h,y=l*f,M=n.x,S=n.y,x=n.z;return s[0]=(1-(_+p))*M,s[1]=(d+y)*M,s[2]=(g-b)*M,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(u+p))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(g+b)*x,s[9]=(m-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Zr.set(s[0],s[1],s[2]).length(),a=Zr.set(s[4],s[5],s[6]).length(),l=Zr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pi.copy(this);let c=1/o,h=1/a,f=1/l;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=f,Pi.elements[9]*=f,Pi.elements[10]*=f,e.setFromRotationMatrix(Pi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=mi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===mi)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ws)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=mi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===mi)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ws)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zr=new D,Pi=new At,Xx=new D(0,0,0),Yx=new D(1,1,1),Bs=new D,Vl=new D,ni=new D,cm=new At,hm=new Ie,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hm.setFromEuler(this),this.setFromQuaternion(hm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var ba=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$x=0,um=new D,Jr=new Ie,ps=new At,Gl=new D,oa=new D,Kx=new D,Zx=new Ie,fm=new D(1,0,0),dm=new D(0,1,0),pm=new D(0,0,1),mm={type:"added"},Jx={type:"removed"},jr={type:"childadded",child:null},ef={type:"childremoved",child:null},nf=!0,sf=!0,De=class i extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new un,n=new Ie,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new Vt}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=nf,this.matrixWorldAutoUpdate=sf,this.matrixWorldNeedsUpdate=!1,this.layers=new ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.premultiply(Jr),this}rotateX(t){return this.rotateOnAxis(fm,t)}rotateY(t){return this.rotateOnAxis(dm,t)}rotateZ(t){return this.rotateOnAxis(pm,t)}translateOnAxis(t,e){return um.copy(t).applyQuaternion(this.quaternion),this.position.add(um.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fm,t)}translateY(t){return this.translateOnAxis(dm,t)}translateZ(t){return this.translateOnAxis(pm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gl.copy(t):Gl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(oa,Gl,this.up):ps.lookAt(Gl,oa,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),Jr.setFromRotationMatrix(ps),this.quaternion.premultiply(Jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mm),jr.child=t,this.dispatchEvent(jr),jr.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jx),ef.child=t,this.dispatchEvent(ef),ef.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ps.multiply(t.parent.matrixWorld)),t.applyMatrix4(ps),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mm),jr.child=t,this.dispatchEvent(jr),jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,t,Kx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,Zx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sf=t}};De.DEFAULT_UP=new D(0,1,0);var en=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},jx={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},L0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},mr={h:0,s:0,l:0};function rf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=hd(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=rf(o,r,t+1/3),this.g=rf(o,r,t),this.b=rf(o,r,t-1/3)}return Zt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Pt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let n=L0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=co(t.r),this.g=co(t.g),this.b=co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return Zt.workingToColorSpace(Dn.copy(this),t),Math.round(Xt(Dn.r*255,0,255))*65536+Math.round(Xt(Dn.g*255,0,255))*256+Math.round(Xt(Dn.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(Dn.copy(this),e);let n=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=Ne){Zt.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,n=Dn.g,s=Dn.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(mr),Li.s===0&&(Li.h=mr.h),mr.s===0&&(mr.h=Li.h);let n=xa(Li.h,mr.h,e),s=xa(Li.s,mr.s,e),r=xa(Li.l,mr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Et;Et.NAMES=L0;var wa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var br=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=new D,ms=new D,of=new D,gs=new D,Qr=new D,to=new D,gm=new D,af=new D,lf=new D,cf=new D,hf=new Wt,uf=new Wt,ff=new Wt,Ta=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ni.subVectors(t,e),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ni.subVectors(s,e),ms.subVectors(n,e),of.subVectors(t,e);let o=Ni.dot(Ni),a=Ni.dot(ms),l=Ni.dot(of),c=ms.dot(ms),h=ms.dot(of),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,gs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gs.x),l.addScaledVector(o,gs.y),l.addScaledVector(a,gs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return hf.setScalar(0),uf.setScalar(0),ff.setScalar(0),hf.fromBufferAttribute(t,e),uf.fromBufferAttribute(t,n),ff.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hf,r.x),o.addScaledVector(uf,r.y),o.addScaledVector(ff,r.z),o}static isFrontFacing(t,e,n,s){return Ni.subVectors(n,e),ms.subVectors(t,e),Ni.cross(ms).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Ni.cross(ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Qr.subVectors(s,n),to.subVectors(r,n),af.subVectors(t,n);let l=Qr.dot(af),c=to.dot(af);if(l<=0&&c<=0)return e.copy(n);lf.subVectors(t,s);let h=Qr.dot(lf),f=to.dot(lf);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Qr,o);cf.subVectors(t,r);let d=Qr.dot(cf),g=to.dot(cf);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(to,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return gm.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(gm,a);let p=1/(m+_+u);return o=_*p,a=u*p,e.copy(n).addScaledVector(Qr,o).addScaledVector(to,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wl.copy(n.boundingBox)),Wl.applyMatrix4(t.matrixWorld),this.union(Wl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(aa),ql.subVectors(this.max,aa),eo.subVectors(t.a,aa),no.subVectors(t.b,aa),io.subVectors(t.c,aa),!df(Qx,eo,no,io,ql)))return!1;ks.subVectors(no,eo),Hs.subVectors(io,no),gr.subVectors(eo,io);let e=[0,-ks.z,ks.y,0,-Hs.z,Hs.y,0,-gr.z,gr.y,ks.z,0,-ks.x,Hs.z,0,-Hs.x,gr.z,0,-gr.x,-ks.y,ks.x,0,-Hs.y,Hs.x,0,-gr.y,gr.x,0];return df(e,eo,no,io,ql)?(Xl.crossVectors(ks,Hs),e=[Xl.x,Xl.y,Xl.z],df(e,eo,no,io,ql)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xs=[new D,new D,new D,new D,new D,new D,new D,new D],Di=new D,Wl=new si,eo=new D,no=new D,io=new D,ks=new D,Hs=new D,gr=new D,aa=new D,ql=new D,Xl=new D,xr=new D,Qx=[1,0,0,0,1,0,0,0,1];function df(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xr.fromArray(i,r);let a=s.x*Math.abs(xr.x)+s.y*Math.abs(xr.y)+s.z*Math.abs(xr.z),l=t.dot(xr),c=e.dot(xr),h=n.dot(xr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Je=new D,Yl=new pt,t1=0,he=class extends Ji{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ld,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?Oh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yl.fromBufferAttribute(this,e),Yl.applyMatrix3(t),this.setXY(e,Yl.x,Yl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ud(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fd(t,this.array)}};var xo=class extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vo=class extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var bt=class extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}},e1=new si,la=new D,pf=new D,$n=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):e1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;la.subVectors(t,this.center);let e=la.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(la,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(la.copy(t.center).add(pf)),this.expandByPoint(la.copy(t.center).sub(pf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},n1=0,pi=new At,mf=new De,so=new D,ii=new si,ca=new si,Yi=new D,$l=new D,Kl=new D,ee=class i extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tx(t)?vo:xo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,n){return pi.makeTranslation(t,e,n),this.applyMatrix4(pi),this}scale(t,e,n){return pi.makeScale(t,e,n),this.applyMatrix4(pi),this}lookAt(t){return mf.lookAt(t),mf.updateMatrix(),this.applyMatrix4(mf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?($l.addVectors(this.boundingBox.min,ii.min),Kl.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint($l),this.boundingBox.expandByPoint(Kl)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ca.setFromBufferAttribute(a),this.morphTargetsRelative?($l.addVectors(ii.min,ca.min),Kl.addVectors(ii.max,ca.max),ii.expandByPoint($l),ii.expandByPoint(Kl)):(ii.expandByPoint(ca.min),ii.expandByPoint(ca.max))}ii.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Yi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Yi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Yi.fromBufferAttribute(a,c),l&&(so.fromBufferAttribute(t,c),Yi.add(so)),s=Math.max(s,n.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new he(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new D,l[I]=new D;let h=new D,f=new D,u=new D,d=new pt,g=new pt,_=new pt,m=new D,p=new D;function v(I,E,C){c[I]=c[E]=c[C]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,C),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,E),_.fromBufferAttribute(r,C),f.sub(h),u.sub(h),g.sub(d),_.sub(d);let P=1/(g.x*_.y-_.x*g.y);isFinite(P)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(P),p.copy(u).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(P),a[I].add(m),a[E].add(m),a[C].add(m),l[I].add(p),l[E].add(p),l[C].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,E=b.length;I<E;++I){let C=b[I],P=C.start,R=C.count;for(let L=P,U=Math.min(t.count,P+R);L<U;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let y=new D,M=new D,S=new D,x=new D;function w(I){S.fromBufferAttribute(s,I),x.copy(S);let E=a[I];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),M.crossVectors(x,E);let P=M.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,P)}for(let I=0,E=n.count;I<E;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,f=new D;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yi.fromBufferAttribute(t,e),Yi.normalize(),t.setXYZ(e,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new he(u,h,f)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_o=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ld,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=xm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=xm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=is()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Vn=new D,yo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Oh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ma("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new he(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ma("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ud(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fd(t,this.data.array)}},gf=new D,i1=new D,s1=new Vt,Xn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gf.subVectors(n,e).cross(i1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(gf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||s1.getNormalMatrix(t),s=this.coplanarPoint(gf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},r1=0,Gn=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=is(),this.name="",this.type="Material",this.blending=Ro,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vf,this.blendDst=Gf,this.blendEquation=Pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=S0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_c,this.stencilZFail=_c,this.stencilZPass=_c,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Pt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var vs=new D,xf=new D,Zl=new D,Jl=new D,wr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vs.copy(this.origin).addScaledVector(this.direction,e),vs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xf.copy(t).add(e).multiplyScalar(.5),Zl.copy(e).sub(t).normalize(),Jl.copy(this.origin).sub(xf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Zl),a=Jl.dot(this.direction),l=-Jl.dot(Zl),c=Jl.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(xf).addScaledVector(Zl,u),d}intersectSphere(t,e){if(t.radius<0)return null;vs.subVectors(t.center,this.origin);let n=vs.dot(this.direction),s=vs.dot(vs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,g=e.x-o.x,_=e.y-o.y,m=e.z-o.z,p=n.x-o.x,v=n.y-o.y,b=n.z-o.z,y=Math.abs(l),M=Math.abs(c),S=Math.abs(h),x,w,I,E,C,P,R,L,U,O,F,V;if(y>=M&&y>=S?(I=l,P=f,U=g,V=p,l>=0?(x=c,w=h,E=u,C=d,R=_,L=m,O=v,F=b):(x=h,w=c,E=d,C=u,R=m,L=_,O=b,F=v)):M>=S?(I=c,P=u,U=_,V=v,c>=0?(x=h,w=l,E=d,C=f,R=m,L=g,O=b,F=p):(x=l,w=h,E=f,C=d,R=g,L=m,O=p,F=b)):(I=h,P=d,U=m,V=b,h>=0?(x=l,w=c,E=f,C=u,R=g,L=_,O=p,F=v):(x=c,w=l,E=u,C=f,R=_,L=g,O=v,F=p)),I===0)return null;let H=x/I,X=w/I,Z=1/I,st=E-H*P,Ut=C-X*P,Y=R-H*U,tt=L-X*U,ot=O-H*V,Mt=F-X*V,lt=ot*tt-Mt*Y,Ht=st*Mt-Ut*ot,ve=Y*Ut-tt*st;if(s){if(lt<0||Ht<0||ve<0)return null}else if((lt<0||Ht<0||ve<0)&&(lt>0||Ht>0||ve>0))return null;let Lt=lt+Ht+ve;if(Lt===0)return null;let le=Z*(lt*P+Ht*U+ve*V);return(Lt>0?le<0:le>0)?null:this.at(le/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ri=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vm=new At,vr=new wr,jl=new $n,_m=new D,Ql=new D,tc=new D,ec=new D,ym=new D,Mm=new D,Sm=new D,nc=new pt,ic=new pt,sc=new pt,vf=new Wt,rc=new Wt,bm=new D,oc=new D,ie=class extends De{constructor(t=new ee,e=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){rc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(vf.fromBufferAttribute(o[c],e),a?rc.addScaledVector(vf,f):rc.addScaledVector(vf.sub(n),f))}n.add(rc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jl.copy(n.boundingSphere),jl.applyMatrix4(r),vr.copy(t.ray).recast(t.near),!(jl.containsPoint(vr.origin)===!1&&(vr.intersectSphere(jl,_m)===null||vr.origin.distanceToSquared(_m)>(t.far-t.near)**2))&&(vm.copy(r).invert(),vr.copy(t.ray).applyMatrix4(vm),!(n.boundingBox!==null&&vr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,M=b;y<M;y+=3){let S=a.getX(y),x=a.getX(y+1),w=a.getX(y+2);s=ac(this,p,t,n,c,h,f,S,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let v=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=ac(this,o,t,n,c,h,f,v,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,M=b;y<M;y+=3){let S=y,x=y+1,w=y+2;s=ac(this,p,t,n,c,h,f,S,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let v=m,b=m+1,y=m+2;s=ac(this,o,t,n,c,h,f,v,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function o1(i,t,e,n,s,r,o,a){let l;if(t.side===Tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===es,a),l===null)return null;oc.copy(a),oc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(oc);return c<e.near||c>e.far?null:{distance:c,point:oc.clone(),object:i}}function ac(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ql),i.getVertexAttribute("position",l,tc),i.getVertexAttribute("position",c,ec);let h=o1(i,t,e,n,Ql,tc,ec,bm);if(h){let f=new D;Ta.getBarycoord(bm,Ql,tc,ec,f),s&&(i.getVertexAttribute("uv",a,nc),i.getVertexAttribute("uv",l,ic),i.getVertexAttribute("uv",c,sc),h.uv=new pt().addScaledVector(nc,f.x).addScaledVector(ic,f.y).addScaledVector(sc,f.z)),r&&(i.getVertexAttribute("uv1",a,nc),i.getVertexAttribute("uv1",l,ic),i.getVertexAttribute("uv1",c,sc),h.uv1=new pt().addScaledVector(nc,f.x).addScaledVector(ic,f.y).addScaledVector(sc,f.z)),o&&(i.getVertexAttribute("normal",a,ym),i.getVertexAttribute("normal",l,Mm),i.getVertexAttribute("normal",c,Sm),h.normal=new D().addScaledVector(ym,f.x).addScaledVector(Mm,f.y).addScaledVector(Sm,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};Ta.getNormal(Ql,tc,ec,u.normal),h.face=u,h.barycoord=f}return h}var ha=new Wt,wm=new Wt,Tm=new Wt,Em=new Wt,ua=new Wt,lc=new D,_f=new $n,Am=new At,yf=new wr,Ea=class extends ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Af,this.bindMatrix=new At,this.bindMatrixInverse=new At,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,lc),this.boundingBox.expandByPoint(lc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $n),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,lc),this.boundingSphere.expandByPoint(lc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_f.copy(this.boundingSphere),_f.applyMatrix4(s),t.ray.intersectsSphere(_f)!==!1&&(Am.copy(s).invert(),yf.copy(t.ray).applyMatrix4(Am),!(this.boundingBox!==null&&yf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,yf)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(ua.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,ua),n.x=ua.x,n.y=ua.y,n.z=ua.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Wt,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Af?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;wm.fromBufferAttribute(s.attributes.skinIndex,t),Tm.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ha.copy(e),e.set(0,0,0,0)):(ha.set(e.x,e.y,e.z,1),e.set(0,0,0)),ha.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Tm.getComponent(r);if(o!==0){let a=wm.getComponent(r);Em.copy(ha).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(Em,o)}}return e.isVector4&&(e.w=ha.w),e.applyMatrix4(this.bindMatrixInverse)}},Mo=class extends De{constructor(){super(),this.isBone=!0,this.type="Bone"}},Kn=class extends We{constructor(t=null,e=1,n=1,s,r,o,a,l,c=we,h=we,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rm=new At,a1=new At,Aa=class i{constructor(t=[],e=[]){this.uuid=is(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Pt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new At)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new At;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:a1;Rm.multiplyMatrices(a,e[r]),Rm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Kn(e,t,t,nn,Fn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Pt("Skeleton: No bone found with UUID:",r),o=new Mo),this.bones.push(o),this.boneInverses.push(new At().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},qe=class extends he{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ro=new At,Cm=new At,cc=[],Im=new si,l1=new At,fa=new ie,da=new $n,Zn=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qe(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,l1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ro),Im.copy(t.boundingBox).applyMatrix4(ro),this.boundingBox.union(Im)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ro),da.copy(t.boundingSphere).applyMatrix4(ro),this.boundingSphere.union(da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(n),t.ray.intersectsSphere(da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ro),Cm.multiplyMatrices(n,ro),fa.matrixWorld=Cm,fa.raycast(t,cc);for(let o=0,a=cc.length;o<a;o++){let l=cc[o];l.instanceId=r,l.object=this,e.push(l)}cc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qe(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kn(new Float32Array(s*this.count),s,this.count,nh,Fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_r=new $n,c1=new pt(.5,.5),hc=new D,xi=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],v=r[12],b=r[13],y=r[14],M=r[15];if(s[0].setComponents(c-o,d-h,p-g,M-v).normalize(),s[1].setComponents(c+o,d+h,p+g,M+v).normalize(),s[2].setComponents(c+a,d+f,p+_,M+b).normalize(),s[3].setComponents(c-a,d-f,p-_,M-b).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,d-u,p-m,M-y).normalize();else if(s[4].setComponents(c-l,d-u,p-m,M-y).normalize(),e===mi)s[5].setComponents(c+l,d+u,p+m,M+y).normalize();else if(e===Ws)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_r.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_r.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_r)}intersectsSprite(t){_r.center.set(0,0,0);let e=c1.distanceTo(t.center);return _r.radius=.7071067811865476+e,_r.applyMatrix4(t.matrixWorld),this.intersectsSphere(_r)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(hc.x=s.normal.x>0?t.max.x:t.min.x,hc.y=s.normal.y>0?t.max.y:t.min.y,hc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pm=new At,Ic=class i{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xi),n[s].setFromProjectionMatrix(Pm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var So=class extends Gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pc=new D,Lc=new D,Lm=new At,pa=new wr,uc=new $n,Mf=new D,Nm=new D,Tr=class extends De{constructor(t=new ee,e=new So){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Pc.fromBufferAttribute(e,s-1),Lc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Pc.distanceTo(Lc);t.setAttribute("lineDistance",new bt(n,1))}else Pt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(s),uc.radius+=r,t.ray.intersectsSphere(uc)===!1)return;Lm.copy(s).invert(),pa.copy(t.ray).applyMatrix4(Lm);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let p=h.getX(_),v=h.getX(_+1),b=fc(this,t,pa,l,p,v,_);b&&e.push(b)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(d),p=fc(this,t,pa,l,_,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let p=fc(this,t,pa,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){let _=fc(this,t,pa,l,g-1,d,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fc(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Pc.fromBufferAttribute(a,s),Lc.fromBufferAttribute(a,r),e.distanceSqToSegment(Pc,Lc,Mf,Nm)>n)return;Mf.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Mf);if(!(c<t.near||c>t.far))return{distance:c,point:Nm.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Dm=new D,Um=new D,Ra=class extends Tr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Dm.fromBufferAttribute(e,s),Um.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Dm.distanceTo(Um);t.setAttribute("lineDistance",new bt(n,1))}else Pt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ca=class extends Tr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},bo=class extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fm=new At,Lf=new wr,dc=new $n,pc=new D,Ia=class extends De{constructor(t=new ee,e=new bo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(s),dc.radius+=r,t.ray.intersectsSphere(dc)===!1)return;Fm.copy(s).invert(),Lf.copy(t.ray).applyMatrix4(Fm);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=u,_=d;g<_;g++){let m=c.getX(g);pc.fromBufferAttribute(f,m),Om(pc,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=u,_=d;g<_;g++)pc.fromBufferAttribute(f,g),Om(pc,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Om(i,t,e,n,s,r,o){let a=Lf.distanceSqToPoint(i);if(a<e){let l=new D;Lf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Pa=class extends We{constructor(t=[],e=Rs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},La=class extends We{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ss=class extends We{constructor(t,e,n=Fi,s,r,o,a=we,l=we,c,h=Zi,f=1){if(h!==Zi&&h!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Na=class extends Ss{constructor(t,e=Fi,n=Rs,s,r,o=we,a=we,l,c=Zi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Da=class extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qs=class i extends ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(f,2));function g(_,m,p,v,b,y,M,S,x,w,I){let E=y/x,C=M/w,P=y/2,R=M/2,L=S/2,U=x+1,O=w+1,F=0,V=0,H=new D;for(let X=0;X<O;X++){let Z=X*C-R;for(let st=0;st<U;st++){let Ut=st*E-P;H[_]=Ut*v,H[m]=Z*b,H[p]=L,c.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[p]=S>0?1:-1,h.push(H.x,H.y,H.z),f.push(st/x),f.push(1-X/w),F+=1}}for(let X=0;X<w;X++)for(let Z=0;Z<x;Z++){let st=u+Z+U*X,Ut=u+Z+U*(X+1),Y=u+(Z+1)+U*(X+1),tt=u+(Z+1)+U*X;l.push(st,Ut,tt),l.push(Ut,Y,tt),V+=6}a.addGroup(d,V,I),d+=V,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ua=class i extends ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(a,3)),this.setAttribute("uv",new bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ui=class i extends ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,_=[],m=n/2,p=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(d,2));function v(){let y=new D,M=new D,S=0,x=(e-t)/n;for(let w=0;w<=r;w++){let I=[],E=w/r,C=E*(e-t)+t;for(let P=0;P<=s;P++){let R=P/s,L=R*l+a,U=Math.sin(L),O=Math.cos(L);M.x=C*U,M.y=-E*n+m,M.z=C*O,f.push(M.x,M.y,M.z),y.set(U,x,O).normalize(),u.push(y.x,y.y,y.z),d.push(R,1-E),I.push(g++)}_.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let E=_[I][w],C=_[I+1][w],P=_[I+1][w+1],R=_[I][w+1];(t>0||I!==0)&&(h.push(E,C,R),S+=3),(e>0||I!==r-1)&&(h.push(C,P,R),S+=3)}c.addGroup(p,S,0),p+=S}function b(y){let M=g,S=new pt,x=new D,w=0,I=y===!0?t:e,E=y===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,m*E,0),u.push(0,E,0),d.push(.5,.5),g++;let C=g;for(let P=0;P<=s;P++){let L=P/s*l+a,U=Math.cos(L),O=Math.sin(L);x.x=I*O,x.y=m*E,x.z=I*U,f.push(x.x,x.y,x.z),u.push(0,E,0),S.x=U*.5+.5,S.y=O*.5*E+.5,d.push(S.x,S.y),g++}for(let P=0;P<s;P++){let R=M+P,L=C+P;y===!0?h.push(L,L+1,R):h.push(L+1,L,R),w+=3}c.addGroup(p,w,y===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fa=class i extends Ui{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nc=class i extends ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new bt(r,3)),this.setAttribute("normal",new bt(r.slice(),3)),this.setAttribute("uv",new bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new D,y=new D,M=new D;for(let S=0;S<e.length;S+=3)d(e[S+0],b),d(e[S+1],y),d(e[S+2],M),l(b,y,M,v)}function l(v,b,y,M){let S=M+1,x=[];for(let w=0;w<=S;w++){x[w]=[];let I=v.clone().lerp(y,w/S),E=b.clone().lerp(y,w/S),C=S-w;for(let P=0;P<=C;P++)P===0&&w===S?x[w][P]=I:x[w][P]=I.clone().lerp(E,P/C)}for(let w=0;w<S;w++)for(let I=0;I<2*(S-w)-1;I++){let E=Math.floor(I/2);I%2===0?(u(x[w][E+1]),u(x[w+1][E]),u(x[w][E])):(u(x[w][E+1]),u(x[w+1][E+1]),u(x[w+1][E]))}}function c(v){let b=new D;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(v),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let v=new D;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let y=m(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;o.push(y,1-M)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){let b=o[v+0],y=o[v+2],M=o[v+4],S=Math.max(b,y,M),x=Math.min(b,y,M);S>.9&&x<.1&&(b<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,b){let y=v*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function g(){let v=new D,b=new D,y=new D,M=new D,S=new pt,x=new pt,w=new pt;for(let I=0,E=0;I<r.length;I+=9,E+=6){v.set(r[I+0],r[I+1],r[I+2]),b.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),S.set(o[E+0],o[E+1]),x.set(o[E+2],o[E+3]),w.set(o[E+4],o[E+5]),M.copy(v).add(b).add(y).divideScalar(3);let C=m(M);_(S,E+0,v,C),_(x,E+2,b,C),_(w,E+4,y,C)}}function _(v,b,y,M){M<0&&v.x===1&&(o[b]=v.x-1),y.x===0&&y.z===0&&(o[b]=M/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new pt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new At;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Xt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Xt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Oa=class extends vi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Dc=class extends Oa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dd(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var zm=new D,Bm=new D,Sf=new dd,bf=new dd,wf=new dd,wo=class extends vi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Bm.subVectors(s[0],s[1]).add(s[0]),c=Bm);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(zm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Sf.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,_,m),bf.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,_,m),wf.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Sf.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),bf.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),wf.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Sf.calc(l),bf.calc(l),wf.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function km(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function h1(i,t){let e=1-i;return e*e*t}function u1(i,t){return 2*(1-i)*i*t}function f1(i,t){return i*i*t}function va(i,t,e,n){return h1(i,t)+u1(i,e)+f1(i,n)}function d1(i,t){let e=1-i;return e*e*e*t}function p1(i,t){let e=1-i;return 3*e*e*i*t}function m1(i,t){return 3*(1-i)*i*i*t}function g1(i,t){return i*i*i*t}function _a(i,t,e,n,s){return d1(i,t)+p1(i,e)+m1(i,n)+g1(i,s)}var Uc=class extends vi{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(t,s.x,r.x,o.x,a.x),_a(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fc=class extends vi{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(t,s.x,r.x,o.x,a.x),_a(t,s.y,r.y,o.y,a.y),_a(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oc=class extends vi{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zc=class extends vi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bc=class extends vi{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(va(t,s.x,r.x,o.x),va(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends vi{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(va(t,s.x,r.x,o.x),va(t,s.y,r.y,o.y),va(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kc=class extends vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(km(a,l.x,c.x,h.x,f.x),km(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},x1=Object.freeze({__proto__:null,ArcCurve:Dc,CatmullRomCurve3:wo,CubicBezierCurve:Uc,CubicBezierCurve3:Fc,EllipseCurve:Oa,LineCurve:Oc,LineCurve3:zc,QuadraticBezierCurve:Bc,QuadraticBezierCurve3:za,SplineCurve:kc});var Ba=class i extends Nc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ka=class i extends ee{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Xt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new D,u=new pt,d=new D,g=new D,_=new D,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let v=0;v<=e;v++){let b=n+v*h*s,y=Math.sin(b),M=Math.cos(b);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*y,f.y=t[S].y,f.z=t[S].x*M,o.push(f.x,f.y,f.z),u.x=v/e,u.y=S/(t.length-1),a.push(u.x,u.y);let x=l[3*S+0]*y,w=l[3*S+1],I=l[3*S+0]*M;c.push(x,w,I)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let y=b+v*t.length,M=y,S=y+t.length,x=y+t.length+1,w=y+1;r.push(M,S,w),r.push(x,w,S)}this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("uv",new bt(a,2)),this.setAttribute("normal",new bt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var _i=class i extends ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let v=p*u-o;for(let b=0;b<c;b++){let y=b*f-r;g.push(y,-v,0),_.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let b=v+c*p,y=v+c*(p+1),M=v+1+c*(p+1),S=v+1+c*p;d.push(b,y,S),d.push(y,M,S)}this.setIndex(d),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(_,3)),this.setAttribute("uv",new bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var wn=class i extends ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new D,u=new D,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let v=[],b=p/n,y=o+b*a,M=t*Math.cos(y),S=Math.sqrt(t*t-M*M),x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let I=w/e,E=s+I*r;f.x=-S*Math.cos(E),f.y=M,f.z=S*Math.sin(E),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(I+x,1-b),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let b=h[p][v+1],y=h[p][v],M=h[p+1][v],S=h[p+1][v+1];(p!==0||o>0)&&d.push(b,y,S),(p!==n-1||l<Math.PI)&&d.push(y,M,S)}this.setIndex(d),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(_,3)),this.setAttribute("uv",new bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xs=class i extends ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new D,d=new D,g=new D;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(p/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let p=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,b=(s+1)*(_-1)+m,y=(s+1)*_+m;l.push(p,v,y),l.push(v,b,y)}this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ha=class i extends ee{constructor(t=new za(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new pt,h=new D,f=[],u=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(d,2));function _(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),v(),p()}function m(b){h=t.getPointAt(b/e,h);let y=o.normals[b],M=o.binormals[b];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,w=Math.sin(x),I=-Math.cos(x);l.x=I*y.x+w*M.x,l.y=I*y.y+w*M.y,l.z=I*y.z+w*M.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){let M=(s+1)*(b-1)+(y-1),S=(s+1)*b+(y-1),x=(s+1)*b+y,w=(s+1)*(b-1)+y;g.push(M,S,w),g.push(S,x,w)}}function v(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)c.x=b/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new x1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Dr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Hm(s))s.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Hm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function On(i){let t={};for(let e=0;e<i.length;e++){let n=Dr(i[e]);for(let s in n)t[s]=n[s]}return t}function Hm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function v1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function pd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var Bh={clone:Dr,merge:On},_1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xe=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_1,this.fragmentShader=y1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=v1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Et().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new At().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Hc=class extends Xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pe=class extends Gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wn=class extends Pe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Va=class extends Gn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Jc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ys=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vc=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ma(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function M1(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Vm(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function S1(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}var ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gc=class extends ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cf,endingEnd:Cf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case If:r=t,a=2*e-n;break;case Pf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case If:o=t,l=2*n-e;break;case Pf:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,b=(-1-d)*m+(1.5+d)*_+.5*g,y=d*m-d*_;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+v*o[c+M]+b*o[l+M]+y*o[f+M];return r}},Wc=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},qc=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xc=class extends ji{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),_=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*g;return r}let u=a*2,d=t-1;for(let g=0;g!==a;++g){let _=o[c+g],m=o[l+g],p=d*u+g*2,v=f[p],b=f[p+1],y=t*u+g*2,M=h[y],S=h[y+1],x=w1(n,e,v,M,s);r[g]=N0(x,_,b,S,m)}return r}};function N0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function b1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function w1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=N0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=b1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gs(e,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gs(t.times,Array),values:Gs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ma(t.settings)&&(n.settings={inTangents:Gs(t.settings.inTangents,Array),outTangents:Gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case yr:e=this.InterpolantFactoryMethodDiscrete;break;case Mr:e=this.InterpolantFactoryMethodLinear;break;case vc:e=this.InterpolantFactoryMethodSmooth;break;case Rf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return Mr;case this.InterpolantFactoryMethodSmooth:return vc;case this.InterpolantFactoryMethodBezier:return Rf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ma(this.settings)&&(Gm(this.settings.inTangents,t),Gm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ma(this.settings)&&(Wm(this.settings.inTangents,t),Wm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ax(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let _=e[f+g];if(_!==e[u+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Wm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Mr;var bs=class extends Jn{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=yr;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="color";var ws=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};ws.prototype.ValueTypeName="number";var Yc=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ie.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ts=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Yc(this.times,this.values,this.getValueSize(),t)}};Ts.prototype.ValueTypeName="quaternion";Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Jn{constructor(t,e,n){super(t,e,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=yr;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};$s.prototype.ValueTypeName="vector";var Wa=class{constructor(t="",e=-1,n=[],s=y0){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=is(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(E1(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(Jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=M1(l);l=Vm(l,1,h),c=Vm(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ws(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function T1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ws;case"vector":case"vector2":case"vector3":case"vector4":return $s;case"color":return Ga;case"quaternion":return Ts;case"bool":case"boolean":return bs;case"string":return Es}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function E1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=T1(i.type);if(i.times===void 0){let n=[],s=[];S1(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),ma(i.settings)&&(e.settings={inTangents:Gs(i.settings.inTangents,Float32Array),outTangents:Gs(i.settings.outTangents,Float32Array)}),e}var Ki={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(qm(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!qm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function qm(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var $c=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},D0=new $c,Qi=class{constructor(t){this.manager=t!==void 0?t:D0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var _s={},Nf=class extends Error{constructor(t,e){super(t),this.response=e}},To=class extends Qi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ki.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(_s[t]!==void 0){_s[t].push({onLoad:e,onProgress:n,onError:s});return}_s[t]=[],_s[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Pt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=_s[t],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,g=d!==0,_=0,m=new ReadableStream({start(p){v();function v(){f.read().then(({done:b,value:y})=>{if(b)p.close();else{_+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let S=0,x=h.length;S<x;S++){let w=h[S];w.onProgress&&w.onProgress(M)}p.enqueue(y),v()}},b=>{p.error(b)})}}});return new Response(m)}else throw new Nf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Ki.add(`file:${t}`,c);let h=_s[t];delete _s[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=_s[t];if(h===void 0)throw this.manager.itemError(t),c;delete _s[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var oo=new WeakMap,Kc=class extends Qi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ki.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=oo.get(o);f===void 0&&(f=[],oo.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=fo("img");function l(){h(),e&&e(this);let f=oo.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}oo.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Ki.remove(`image:${t}`);let u=oo.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onError&&g.onError(f)}oo.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ki.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var qa=class extends Qi{constructor(t){super(t)}load(t,e,n,s){let r=new We,o=new Kc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ks=class extends De{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Tf=new At,Xm=new D,Ym=new D,Zs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Xm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xm),Ym.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ym),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Tf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Tf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ws||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Tf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},mc=new D,gc=new Ie,$i=new D,Er=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(mc,gc,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,$i.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(mc,gc,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,$i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Vs=new D,$m=new pt,Km=new pt,Ge=class extends Er{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z)}getViewSize(t,e){return this.getViewBounds(t,$m,Km),e.subVectors(Km,$m)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ga*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Df=class extends Zs{constructor(){super(new Ge(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Sr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Xa=class extends Ks{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Df}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Uf=class extends Zs{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0}},Ya=class extends Ks{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},yi=class extends Er{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ff=class extends Zs{constructor(){super(new yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$a=class extends Ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Ff}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var As=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Ar=class extends ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ef=new WeakMap,Ka=class extends Qi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ki.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{Ef.has(o)===!0?(s&&s(Ef.get(o)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ki.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),Ef.set(l,c),Ki.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Ki.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ao=-90,lo=1,Eo=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(ao,lo,t,e);s.layers=this.layers,this.add(s);let r=new Ge(ao,lo,t,e);r.layers=this.layers,this.add(r);let o=new Ge(ao,lo,t,e);o.layers=this.layers,this.add(o);let a=new Ge(ao,lo,t,e);a.layers=this.layers,this.add(a);let l=new Ge(ao,lo,t,e);l.layers=this.layers,this.add(l);let c=new Ge(ao,lo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Zc=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var md="\\[\\]\\.:\\/",A1=new RegExp("["+md+"]","g"),gd="[^"+md+"]",R1="[^"+md.replace("\\.","")+"]",C1=/((?:WC+[\/:])*)/.source.replace("WC",gd),I1=/(WCOD+)?/.source.replace("WCOD",R1),P1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gd),L1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gd),N1=new RegExp("^"+C1+I1+P1+L1+"$"),D1=["material","materials","bones","map"],xc=["__proto__","constructor","prototype"],Of=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(A1,"")}static parseTrackName(t){let e=N1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);D1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(xc.includes(n)||xc.includes(e.objectIndex)||xc.includes(s)||xc.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Of;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _w=new Float32Array(1);var zf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var ys=U1();function U1(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function F1(i){Math.abs(i)>65504&&Pt("DataUtils.toHalfFloat(): Value out of range."),i=Xt(i,-65504,65504),ys.floatView[0]=i;let t=ys.uint32View[0],e=t>>23&511;return ys.baseTable[e]+((t&8388607)>>ys.shiftTable[e])}function O1(i){let t=i>>10;return ys.uint32View[0]=ys.mantissaTable[ys.offsetTable[t]+(i&1023)]+ys.exponentTable[t],ys.floatView[0]}var ts=class{static toHalfFloat(t){return F1(t)}static fromHalfFloat(t){return O1(t)}};function xd(i,t,e,n){let s=z1(n);switch(e){case nd:return i*t;case nh:return i*t/s.components*s.byteLength;case ih:return i*t/s.components*s.byteLength;case js:return i*t*2/s.components*s.byteLength;case sh:return i*t*2/s.components*s.byteLength;case id:return i*t*3/s.components*s.byteLength;case nn:return i*t*4/s.components*s.byteLength;case rh:return i*t*4/s.components*s.byteLength;case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tl:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ah:case ch:return Math.max(i,16)*Math.max(t,8)/4;case oh:case lh:return Math.max(i,8)*Math.max(t,8)/2;case hh:case uh:case dh:case ph:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fh:case nl:case mh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _h:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Mh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Th:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ch:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ih:case Ph:case Lh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nh:case Dh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case il:case Uh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z1(i){switch(i){case Un:case jf:return{byteLength:1,components:1};case Io:case Qf:case Ye:return{byteLength:2,components:1};case th:case eh:return{byteLength:2,components:4};case Fi:case Qc:case Fn:return{byteLength:4,components:1};case td:case ed:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ng(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function k1(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let g=1;g<u.length;g++){let _=u[d],m=u[g];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,u[d]=m)}u.length=d+1;for(let g=0,_=u.length;g<_;g++){let m=u[g];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var H1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V1=`#ifdef USE_ALPHAHASH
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
#endif`,G1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,$1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K1=`#ifdef USE_BATCHING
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
#endif`,Z1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tv=`#ifdef USE_IRIDESCENCE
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
#endif`,ev=`#ifdef USE_BUMPMAP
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
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hv=`#define PI 3.141592653589793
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
} // validated`,uv=`vec3 transformedNormal = objectNormal;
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
#endif`,fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gv="gl_FragColor = linearToOutputTexel( gl_FragColor );",xv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yv=`#ifdef USE_ENVMAP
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
#endif`,Mv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sv=`#ifdef USE_ENVMAP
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
#endif`,bv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ev=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Av=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Lv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Nv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ov=`PhysicalMaterial material;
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
#endif`,zv=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Bv=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Hv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Gv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$v=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zv=`#if defined( USE_POINTS_UV )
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
#endif`,Jv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t_=`#if defined( USE_MORPHCOLORS )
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
#endif`,e_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`#ifdef USE_MORPHTARGETS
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
#endif`,i_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,c_=`#ifdef USE_NORMALMAP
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
#endif`,h_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,__=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T_=`float getShadowMask() {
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
}`,E_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,R_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,I_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H_=`uniform sampler2D t2D;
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`#include <common>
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
}`,Y_=`#if DEPTH_PACKING == 3200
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
}`,$_=`#define DISTANCE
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
}`,K_=`#define DISTANCE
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`uniform float scale;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,ty=`#include <common>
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
}`,ey=`uniform vec3 diffuse;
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
}`,ny=`#define LAMBERT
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
}`,iy=`#define LAMBERT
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
}`,sy=`#define MATCAP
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
}`,ry=`#define MATCAP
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
}`,oy=`#define NORMAL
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
}`,ay=`#define NORMAL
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
}`,ly=`#define PHONG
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
}`,cy=`#define PHONG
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
}`,hy=`#define STANDARD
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
}`,uy=`#define STANDARD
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
}`,fy=`#define TOON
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
}`,dy=`#define TOON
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
}`,py=`uniform float size;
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#include <common>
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
}`,xy=`uniform vec3 color;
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
}`,vy=`uniform float rotation;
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
}`,_y=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:H1,alphahash_pars_fragment:V1,alphamap_fragment:G1,alphamap_pars_fragment:W1,alphatest_fragment:q1,alphatest_pars_fragment:X1,aomap_fragment:Y1,aomap_pars_fragment:$1,batching_pars_vertex:K1,batching_vertex:Z1,begin_vertex:J1,beginnormal_vertex:j1,bsdfs:Q1,iridescence_fragment:tv,bumpmap_pars_fragment:ev,clipping_planes_fragment:nv,clipping_planes_pars_fragment:iv,clipping_planes_pars_vertex:sv,clipping_planes_vertex:rv,color_fragment:ov,color_pars_fragment:av,color_pars_vertex:lv,color_vertex:cv,common:hv,defaultnormal_vertex:uv,displacementmap_pars_vertex:fv,displacementmap_vertex:dv,emissivemap_fragment:pv,emissivemap_pars_fragment:mv,colorspace_fragment:gv,colorspace_pars_fragment:xv,envmap_fragment:vv,envmap_common_pars_fragment:_v,envmap_pars_fragment:yv,envmap_pars_vertex:Mv,envmap_physical_pars_fragment:Lv,envmap_vertex:Sv,fog_vertex:bv,fog_pars_vertex:wv,fog_fragment:Tv,fog_pars_fragment:Ev,gradientmap_pars_fragment:Av,lightmap_pars_fragment:Rv,lights_lambert_fragment:Cv,lights_lambert_pars_fragment:Iv,lights_pars_begin:Pv,lights_toon_fragment:Nv,lights_toon_pars_fragment:Dv,lights_phong_fragment:Uv,lights_phong_pars_fragment:Fv,lights_physical_fragment:Ov,lights_physical_pars_fragment:zv,lights_fragment_begin:Bv,lights_fragment_maps:kv,lights_fragment_end:Hv,lightprobes_pars_fragment:Vv,logdepthbuf_fragment:Gv,logdepthbuf_pars_fragment:Wv,logdepthbuf_pars_vertex:qv,logdepthbuf_vertex:Xv,map_fragment:Yv,map_pars_fragment:$v,map_particle_fragment:Kv,map_particle_pars_fragment:Zv,metalnessmap_fragment:Jv,metalnessmap_pars_fragment:jv,morphinstance_vertex:Qv,morphcolor_vertex:t_,morphnormal_vertex:e_,morphtarget_pars_vertex:n_,morphtarget_vertex:i_,normal_fragment_begin:s_,normal_fragment_maps:r_,normal_pars_fragment:o_,normal_pars_vertex:a_,normal_vertex:l_,normalmap_pars_fragment:c_,clearcoat_normal_fragment_begin:h_,clearcoat_normal_fragment_maps:u_,clearcoat_pars_fragment:f_,iridescence_pars_fragment:d_,opaque_fragment:p_,packing:m_,premultiplied_alpha_fragment:g_,project_vertex:x_,dithering_fragment:v_,dithering_pars_fragment:__,roughnessmap_fragment:y_,roughnessmap_pars_fragment:M_,shadowmap_pars_fragment:S_,shadowmap_pars_vertex:b_,shadowmap_vertex:w_,shadowmask_pars_fragment:T_,skinbase_vertex:E_,skinning_pars_vertex:A_,skinning_vertex:R_,skinnormal_vertex:C_,specularmap_fragment:I_,specularmap_pars_fragment:P_,tonemapping_fragment:L_,tonemapping_pars_fragment:N_,transmission_fragment:D_,transmission_pars_fragment:U_,uv_pars_fragment:F_,uv_pars_vertex:O_,uv_vertex:z_,worldpos_vertex:B_,background_vert:k_,background_frag:H_,backgroundCube_vert:V_,backgroundCube_frag:G_,cube_vert:W_,cube_frag:q_,depth_vert:X_,depth_frag:Y_,distance_vert:$_,distance_frag:K_,equirect_vert:Z_,equirect_frag:J_,linedashed_vert:j_,linedashed_frag:Q_,meshbasic_vert:ty,meshbasic_frag:ey,meshlambert_vert:ny,meshlambert_frag:iy,meshmatcap_vert:sy,meshmatcap_frag:ry,meshnormal_vert:oy,meshnormal_frag:ay,meshphong_vert:ly,meshphong_frag:cy,meshphysical_vert:hy,meshphysical_frag:uy,meshtoon_vert:fy,meshtoon_frag:dy,points_vert:py,points_frag:my,shadow_vert:gy,shadow_frag:xy,sprite_vert:vy,sprite_frag:_y},cl=class extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qs(5,5,5),r=new Xe({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Cr});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===Si&&(e.minFilter=ge),new Eo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Vh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Eo(1,10,null),this._boxMesh=new ie(new qs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Rs||t.mapping===Js?(this._cubemapMaterial===null&&(this._cubemapMaterial=F0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=U0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=F0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Gh(i,t,e){return new cl(i,{minFilter:Si,generateMipmaps:t,type:Ye,colorSpace:bn,depthBuffer:e})}function Do(i,t,e){return new Xe({name:i,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:Tn,blending:Cr,depthTest:!1,depthWrite:!1})}function U0(i){return Do(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function F0(i){return Do(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yy=256,O0=256,My=512,yd=class{constructor(t){this._cubeMapGenerator=new Vh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ol(6/r),16),yy),a=Math.min(2*o,O0),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Gh(o,!1,!1),n.texture.minFilter=ge);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Sy());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Rs||t.mapping===Js?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ol(s),O0),My);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Sy(){return Do("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var gt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},rs={basic:{uniforms:On([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:On([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:On([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:On([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:On([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Et(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:On([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:On([gt.points,gt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:On([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:On([gt.common,gt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:On([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:On([gt.sprite,gt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:On([gt.common,gt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:On([gt.lights,gt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};rs.physical={uniforms:On([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var kh={r:0,b:0,g:0},by=new At,ig=new Vt;ig.set(-1,0,0,0,1,0,0,0,1);function wy(i,t,e,n,s,r){let o=new Et(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,g=null;function _(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Rs||x===Js||x===Lr||x===Za)&&M.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(M):S=t.get(S)}return S}function m(M){let S=M.background,x=d.get(M);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(M,x));let w=M.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==w){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new yd(i)),x.renderTarget=g.fromTexture(S,w,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function p(M){let S=!1,x=_(M);x===null?b(o,a):x&&x.isColor&&(b(x,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new ie(new qs(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:Dr(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(by.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ig),c.material.toneMapped=Zt.getTransfer(x.colorSpace)!==fe,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ie(new _i(2,2),new Xe({name:"BackgroundMaterial",uniforms:Dr(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(x.colorSpace)!==fe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function b(M,S){M.getRGB(kh,pd(i)),e.buffers.color.setClear(kh.r,kh.g,kh.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),a=S,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,b(o,a)},render:p,addToRenderList:v,dispose:y}}function Ty(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(C,P,R,L,U){let O=!1,F=f(C,L,R,P);r!==F&&(r=F,c(r.object)),O=d(C,L,R,U),O&&g(C,L,R,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(C,P,R,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,P,R,L){let U=L.wireframe===!0,O=n[P.id];O===void 0&&(O={},n[P.id]=O);let F=C.isInstancedMesh===!0?C.id:0,V=O[F];V===void 0&&(V={},O[F]=V);let H=V[R.id];H===void 0&&(H={},V[R.id]=H);let X=H[U];return X===void 0&&(X=u(l()),H[U]=X),X}function u(C){let P=[],R=[],L=[];for(let U=0;U<e;U++)P[U]=0,R[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:R,attributeDivisors:L,object:C,attributes:{},index:null}}function d(C,P,R,L){let U=r.attributes,O=P.attributes,F=0,V=R.getAttributes();for(let H in V)if(V[H].location>=0){let Z=U[H],st=O[H];if(st===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(st=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(st=C.instanceColor)),Z===void 0||Z.attribute!==st||st&&Z.data!==st.data)return!0;F++}return r.attributesNum!==F||r.index!==L}function g(C,P,R,L){let U={},O=P.attributes,F=0,V=R.getAttributes();for(let H in V)if(V[H].location>=0){let Z=O[H];Z===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor));let st={};st.attribute=Z,Z&&Z.data&&(st.data=Z.data),U[H]=st,F++}r.attributes=U,r.attributesNum=F,r.index=L}function _(){let C=r.newAttributes;for(let P=0,R=C.length;P<R;P++)C[P]=0}function m(C){p(C,0)}function p(C,P){let R=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;R[C]=1,L[C]===0&&(i.enableVertexAttribArray(C),L[C]=1),U[C]!==P&&(i.vertexAttribDivisor(C,P),U[C]=P)}function v(){let C=r.newAttributes,P=r.enabledAttributes;for(let R=0,L=P.length;R<L;R++)P[R]!==C[R]&&(i.disableVertexAttribArray(R),P[R]=0)}function b(C,P,R,L,U,O,F){F===!0?i.vertexAttribIPointer(C,P,R,U,O):i.vertexAttribPointer(C,P,R,L,U,O)}function y(C,P,R,L){_();let U=L.attributes,O=R.getAttributes(),F=P.defaultAttributeValues;for(let V in O){let H=O[V];if(H.location>=0){let X=U[V];if(X===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),X!==void 0){let Z=X.normalized,st=X.itemSize,Ut=t.get(X);if(Ut===void 0)continue;let Y=Ut.buffer,tt=Ut.type,ot=Ut.bytesPerElement,Mt=tt===i.INT||tt===i.UNSIGNED_INT||X.gpuType===Qc;if(X.isInterleavedBufferAttribute){let lt=X.data,Ht=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,ve=X.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Lt=0;Lt<H.locationSize;Lt++)p(H.location+Lt,lt.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Lt=0;Lt<H.locationSize;Lt++)m(H.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Lt=0;Lt<H.locationSize;Lt++)b(H.location+Lt,st/H.locationSize,tt,Z,Ht*ot,(ve+st/H.locationSize*Lt)*ot,Mt)}else{if(X.isInstancedBufferAttribute){for(let lt=0;lt<H.locationSize;lt++)p(H.location+lt,X.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let lt=0;lt<H.locationSize;lt++)m(H.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let lt=0;lt<H.locationSize;lt++)b(H.location+lt,st/H.locationSize,tt,Z,st*ot,st/H.locationSize*lt*ot,Mt)}}else if(F!==void 0){let Z=F[V];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(H.location,Z);break;case 3:i.vertexAttrib3fv(H.location,Z);break;case 4:i.vertexAttrib4fv(H.location,Z);break;default:i.vertexAttrib1fv(H.location,Z)}}}}v()}function M(){I();for(let C in n){let P=n[C];for(let R in P){let L=P[R];for(let U in L){let O=L[U];for(let F in O)h(O[F].object),delete O[F];delete L[U]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let P=n[C.id];for(let R in P){let L=P[R];for(let U in L){let O=L[U];for(let F in O)h(O[F].object),delete O[F];delete L[U]}}delete n[C.id]}function x(C){for(let P in n){let R=n[P];for(let L in R){let U=R[L];if(U[C.id]===void 0)continue;let O=U[C.id];for(let F in O)h(O[F].object),delete O[F];delete U[C.id]}}}function w(C){for(let P in n){let R=n[P],L=C.isInstancedMesh===!0?C.id:0,U=R[L];if(U!==void 0){for(let O in U){let F=U[O];for(let V in F)h(F[V].object),delete F[V];delete U[O]}delete R[L],Object.keys(R).length===0&&delete n[P]}}}function I(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Ey(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ay(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==nn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===Ye&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Un&&x!==Fn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Pt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:M,samples:S}}function Ry(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Xn,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,b=v*4,y=p.clippingState||null;l.value=y,y=h(g,u,b,d);for(let M=0;M!==b;++M)y[M]=e[M];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=d;b!==_;++b,y+=4)o.copy(f[b]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var z0=256,Cy=3,Iy=20,sg=256,rg=16,Py=3,Ly=new D,Ny=new Et,No=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ly}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Ny));let m=new Eo(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(z0,ol(t))}_fromTexture(t,e){t.mapping===Rs||t.mapping===Js?this._setSize(t.image.length===0?z0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Gh(t,!1,!1),n=Math.log2(t)-Cy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dy(),this._integrationMaterial=Uy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Py)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(sg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Fy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Dy(){return Do("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sg}u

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
	`)}function Uy(){return Do("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rg}},`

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
	`)}function Fy(){return Do("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Iy}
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
	`)}function Oy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Lr||d===Za)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new cl(g.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===Lr||d===Za,_=d===Rs||d===Js;if(g||_){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new No(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return g&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new No(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===Lr?u.mapping=Rs:d===Za&&(u.mapping=Js),u}function l(u){let d=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function zy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gi("WebGLRenderer: "+n+" extension not supported."),s}}}function By(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function f(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,b=m.count>=65535?vo:xo,y=new b(Math.ceil(v/3)*6,1),M=y.array;if(_!==null){let x=_.array;p=_.version;for(let w=0,I=0;w<v;w+=3){let E=x[w+0],C=x[w+1],P=x[w+2];M[I++]=E,M[I++]=C,M[I++]=C,M[I++]=P,M[I++]=P,M[I++]=E}}else{p=m.version;for(let x=0,w=0;x<v;x+=3){let I=x+0,E=x+1,C=x+2;M[w++]=I,M[w++]=E,M[w++]=E,M[w++]=C,M[w++]=C,M[w++]=I}}y.version=p;let S=r.get(g);S&&t.remove(S),r.set(g,y)}function u(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function ky(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Hy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Vy(i,t,e){let n=new WeakMap,s=new Wt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*M*4*f),x=new Sa(S,y,M,f);x.type=Fn,x.needsUpdate=!0;let w=b*4;for(let E=0;E<f;E++){let C=m[E],P=p[E],R=v[E],L=y*M*4*E;for(let U=0;U<C.count;U++){let O=U*w;d===!0&&(s.fromBufferAttribute(C,U),S[L+O+0]=s.x,S[L+O+1]=s.y,S[L+O+2]=s.z,S[L+O+3]=0),g===!0&&(s.fromBufferAttribute(P,U),S[L+O+4]=s.x,S[L+O+5]=s.y,S[L+O+6]=s.z,S[L+O+7]=0),_===!0&&(s.fromBufferAttribute(R,U),S[L+O+8]=s.x,S[L+O+9]=s.y,S[L+O+10]=s.z,S[L+O+11]=R.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new pt(y,M)},n.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Gy(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Wy={[Wf]:"LINEAR_TONE_MAPPING",[qf]:"REINHARD_TONE_MAPPING",[Xf]:"CINEON_TONE_MAPPING",[Yf]:"ACES_FILMIC_TONE_MAPPING",[Kf]:"AGX_TONE_MAPPING",[Zf]:"NEUTRAL_TONE_MAPPING",[$f]:"CUSTOM_TONE_MAPPING"};function qy(i,t,e,n,s,r){let o=new He(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ee;h.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bt([0,2,0,0,2,0],2));let f=new Hc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ie(h,f),d=new yi(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,v=null,b=[],y=!1,M=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let w=0;w<b.length;w++){let I=b[w];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){b=S,y=b.length>0&&b[0].isRenderPass===!0;let x=o.width,w=o.height;b.length>0&&a===null&&(a=new He(x,w,{type:Ye,depthBuffer:!1,stencilBuffer:!1}),l=new He(x,w,{type:Ye,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&b.some(E=>E.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ss(x,w),r===!0&&(c.format=ns,c.type=Nr)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let E=0;E<b.length;E++){let C=b[E];C.setSize&&C.setSize(x,w),I&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===Mi&&b.length===0)return!1;if(v=x,x!==null){let w=x.width,I=x.height;(o.width!==w||o.height!==I)&&this.setSize(w,I)}return y===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=Mi,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=p,m=!0;let x=performance.now(),w=(x-M)/1e3;M=x;let I=o,E=a;for(let C=0;C<b.length;C++){let P=b[C];P.enabled!==!1&&(P.render(S,E,I,w),P.needsSwap!==!1&&(I=E,E=E===a?l:a))}if(g!==S.outputColorSpace||_!==S.toneMapping){g=S.outputColorSpace,_=S.toneMapping,f.defines={},Zt.getTransfer(g)===fe&&(f.defines.SRGB_TRANSFER="");let C=Wy[_];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(v),S.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var og=new We,ag=new Ss(1,1),lg=new Na(1),cg=new Sa,hg=new Cc,ug=new Pa,B0=[],k0=[],H0=new Float32Array(16),V0=new Float32Array(9),G0=new Float32Array(4);function Uo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=B0[s];if(r===void 0&&(r=new Float32Array(s),B0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qh(i,t){let e=k0[t];e===void 0&&(e=new Int32Array(t),k0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function $y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function Ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function Zy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;G0.set(n),i.uniformMatrix2fv(this.addr,!1,G0),rn(e,n)}}function Jy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;V0.set(n),i.uniformMatrix3fv(this.addr,!1,V0),rn(e,n)}}function jy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;H0.set(n),i.uniformMatrix4fv(this.addr,!1,H0),rn(e,n)}}function Qy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function tM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function eM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function nM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function iM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function sM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function rM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function oM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function Xh(i){return i.version===0&&(i.compareFunction=ad,i.needsUpdate=!0),i}function aM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xh(ag):r=og,e.setTexture2D(t||r,s)}function lM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hg,s)}function cM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xh(lg):r=ug,e.setTextureCube(t||r,s)}function hM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cg,s)}function uM(i){switch(i){case 5126:return Xy;case 35664:return Yy;case 35665:return $y;case 35666:return Ky;case 35674:return Zy;case 35675:return Jy;case 35676:return jy;case 5124:case 35670:return Qy;case 35667:case 35671:return tM;case 35668:case 35672:return eM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return sM;case 36295:return rM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return hM}}function fM(i,t){i.uniform1fv(this.addr,t)}function dM(i,t){let e=Uo(t,this.size,2);i.uniform2fv(this.addr,e)}function pM(i,t){let e=Uo(t,this.size,3);i.uniform3fv(this.addr,e)}function mM(i,t){let e=Uo(t,this.size,4);i.uniform4fv(this.addr,e)}function gM(i,t){let e=Uo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function xM(i,t){let e=Uo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vM(i,t){let e=Uo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _M(i,t){i.uniform1iv(this.addr,t)}function yM(i,t){i.uniform2iv(this.addr,t)}function MM(i,t){i.uniform3iv(this.addr,t)}function SM(i,t){i.uniform4iv(this.addr,t)}function bM(i,t){i.uniform1uiv(this.addr,t)}function wM(i,t){i.uniform2uiv(this.addr,t)}function TM(i,t){i.uniform3uiv(this.addr,t)}function EM(i,t){i.uniform4uiv(this.addr,t)}function AM(i,t,e){let n=this.cache,s=t.length,r=qh(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Xh(ag):o=og;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function RM(i,t,e){let n=this.cache,s=t.length,r=qh(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||hg,r[o])}function CM(i,t,e){let n=this.cache,s=t.length,r=qh(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Xh(lg):o=ug;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function IM(i,t,e){let n=this.cache,s=t.length,r=qh(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||cg,r[o])}function PM(i){switch(i){case 5126:return fM;case 35664:return dM;case 35665:return pM;case 35666:return mM;case 35674:return gM;case 35675:return xM;case 35676:return vM;case 5124:case 35670:return _M;case 35667:case 35671:return yM;case 35668:case 35672:return MM;case 35669:case 35673:return SM;case 5125:return bM;case 36294:return wM;case 36295:return TM;case 36296:return EM;case 35678:case 36198:case 36298:case 36306:case 35682:return AM;case 35679:case 36299:case 36307:return RM;case 35680:case 36300:case 36308:case 36293:return CM;case 36289:case 36303:case 36311:case 36292:return IM}}var Md=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=uM(e.type)}},Sd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=PM(e.type)}},bd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},vd=/(\w+)(\])?(\[|\.)?/g;function W0(i,t){i.seq.push(t),i.map[t.id]=t}function LM(i,t,e){let n=i.name,s=n.length;for(vd.lastIndex=0;;){let r=vd.exec(n),o=vd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){W0(e,c===void 0?new Md(a,i,t):new Sd(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new bd(a),W0(e,f)),e=f}}}var Lo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);LM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function q0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var NM=37297,DM=0;function UM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var X0=new Vt;function FM(i){Zt._getMatrix(X0,Zt.workingColorSpace,i);let t=`mat3( ${X0.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case ya:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Y0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+UM(i.getShaderSource(t),a)}else return r}function OM(i,t){let e=FM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zM={[Wf]:"Linear",[qf]:"Reinhard",[Xf]:"Cineon",[Yf]:"ACESFilmic",[Kf]:"AgX",[Zf]:"Neutral",[$f]:"Custom"};function BM(i,t){let e=zM[t];return e===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Hh=new D;function kM(){Zt.getLuminanceCoefficients(Hh);let i=Hh.x.toFixed(4),t=Hh.y.toFixed(4),e=Hh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ll).join(`
`)}function VM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function GM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ll(i){return i!==""}function $0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function K0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var WM=/^[ \t]*#include +<([\w\d./]+)>/gm;function wd(i){return i.replace(WM,qM)}function qM(i,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wd(e)}var XM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Z0(i){return i.replace(XM,YM)}function YM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function J0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var $M={[Rr]:"SHADOWMAP_TYPE_PCF",[Ao]:"SHADOWMAP_TYPE_VSM"};function KM(i){return $M[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ZM={[Js]:"ENVMAP_MODE_REFRACTION"};function JM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ZM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jM={[Jc]:"ENVMAP_BLENDING_MULTIPLY",[x0]:"ENVMAP_BLENDING_MIX",[v0]:"ENVMAP_BLENDING_ADD"};function QM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":jM[i.combine]||"ENVMAP_BLENDING_NONE"}function tS(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=KM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=JM(e),f=QM(e),u=HM(e),d=VM(r),g=s.createProgram(),_,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ll).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ll).join(`
`),m.length>0&&(m+=`
`)):(_=[J0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ll).join(`
`),m=[J0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Mi?BM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,OM("linearToOutputTexel",e.outputColorSpace),kM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ll).join(`
`)),o=wd(o),o=$0(o,e),o=K0(o,e),a=wd(a),a=$0(a,e),a=K0(a,e),o=Z0(o),a=Z0(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+_+o,b=p+m+a,y=q0(s,s.VERTEX_SHADER,v),M=q0(s,s.FRAGMENT_SHADER,b);s.attachShader(g,y),s.attachShader(g,M),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(E){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",P=s.getShaderInfoLog(y)||"",R=s.getShaderInfoLog(M)||"",L=C.trim(),U=P.trim(),O=R.trim(),F=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,M);else{let H=Y0(s,y,"vertex"),X=Y0(s,M,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+H+`
`+X)}else L!==""?Pt("WebGLProgram: Program Info Log:",L):(U===""||O==="")&&(V=!1);V&&(E.diagnostics={runnable:F,programLog:L,vertexShader:{log:U,prefix:_},fragmentShader:{log:O,prefix:m}})}s.deleteShader(y),s.deleteShader(M),x=new Lo(s,g),w=GM(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,NM)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=DM++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=M,this}var eS=0,Td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ed(t),e.set(t,n)),n}},Ed=class{constructor(t){this.id=eS++,this.code=t,this.usedTimes=0}};function nS(i){return i===js||i===nl||i===il}function iS(i,t,e,n,s,r){let o=new ba,a=new Td,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,I,E,C,P){let R=E.fog,L=C.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=t.get(x.envMap||U,O),V=u[x.type],H=n.precision;x.precision!==null&&(H=n.getMaxPrecision(x.precision),H!==x.precision&&Pt("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let X=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Z=X!==void 0?X.length:0,st=0;L.morphAttributes.position!==void 0&&(st=1),L.morphAttributes.normal!==void 0&&(st=2),L.morphAttributes.color!==void 0&&(st=3);let Ut,Y,tt,ot;if(V){let vt=rs[V];Ut=vt.vertexShader,Y=vt.fragmentShader}else{Ut=x.vertexShader,Y=x.fragmentShader;let vt=a.getVertexShaderStage(x),Kt=a.getFragmentShaderStage(x);a.update(x,vt,Kt),tt=vt.id,ot=Kt.id}let Mt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Ht=C.isInstancedMesh===!0,ve=C.isBatchedMesh===!0,Lt=!!x.map,le=!!x.matcap,ue=!!F,Qt=ue&&F.isPMREMTexture===!0,yn=!!x.aoMap,Be=!!x.lightMap,hi=!!x.bumpMap&&x.wireframe===!1,Ae=!!x.normalMap,Ri=!!x.displacementMap,Mn=!!x.emissiveMap,ei=!!x.metalnessMap,ui=!!x.roughnessMap,fi=x.anisotropy>0,k=x.clearcoat>0,di=x.diffuseRoughness>0,Re=x.dispersion>0,Ce=x.retroreflectivity>0,ht=x.iridescence>0,Qe=x.sheen>0,Ft=x.transmission>0,Gt=fi&&!!x.anisotropyMap,N=k&&!!x.clearcoatMap,T=k&&!!x.clearcoatNormalMap,G=k&&!!x.clearcoatRoughnessMap,et=di&&!!x.diffuseRoughnessMap,Q=ht&&!!x.iridescenceMap,at=ht&&!!x.iridescenceThicknessMap,ut=Qe&&!!x.sheenColorMap,J=Qe&&!!x.sheenRoughnessMap,j=!!x.specularMap,ct=!!x.specularColorMap,St=!!x.specularIntensityMap,z=Ft&&!!x.transmissionMap,K=Ft&&!!x.thicknessMap,nt=!!x.gradientMap,rt=!!x.alphaMap,mt=x.alphaTest>0,xt=!!x.alphaHash,Ot=!!x.extensions,it=Mi;x.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(it=i.toneMapping);let $t=Qt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,It={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:Ut,fragmentShader:Y,defines:x.defines,customVertexShaderID:tt,customFragmentShaderID:ot,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:ve,batchingColor:ve&&C._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&C.instanceColor!==null,instancingMorph:Ht&&C.morphTexture!==null,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Lt,matcap:le,envMap:ue,envMapMode:ue&&F.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?$t.length-1:null,envMapSize:Qt?$t[0].width:null,aoMap:yn,lightMap:Be,bumpMap:hi,normalMap:Ae,displacementMap:Ri,emissiveMap:Mn,normalMapObjectSpace:Ae&&x.normalMapType===M0,normalMapTangentSpace:Ae&&x.normalMapType===rl,packedNormalMap:Ae&&x.normalMapType===rl&&nS(x.normalMap.format),metalnessMap:ei,roughnessMap:ui,anisotropy:fi,anisotropyMap:Gt,clearcoat:k,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:di,diffuseRoughnessMap:et,dispersion:Re,retroreflection:Ce,iridescence:ht,iridescenceMap:Q,iridescenceThicknessMap:at,sheen:Qe,sheenColorMap:ut,sheenRoughnessMap:J,specularMap:j,specularColorMap:ct,specularIntensityMap:St,transmission:Ft,transmissionMap:z,thicknessMap:K,gradientMap:nt,opaque:x.transparent===!1&&x.blending===Ro&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:mt,alphaHash:xt,combine:x.combine,mapUv:Lt&&d(x.map.channel),aoMapUv:yn&&d(x.aoMap.channel),lightMapUv:Be&&d(x.lightMap.channel),bumpMapUv:hi&&d(x.bumpMap.channel),normalMapUv:Ae&&d(x.normalMap.channel),displacementMapUv:Ri&&d(x.displacementMap.channel),emissiveMapUv:Mn&&d(x.emissiveMap.channel),metalnessMapUv:ei&&d(x.metalnessMap.channel),roughnessMapUv:ui&&d(x.roughnessMap.channel),anisotropyMapUv:Gt&&d(x.anisotropyMap.channel),clearcoatMapUv:N&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:at&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(x.sheenRoughnessMap.channel),specularMapUv:j&&d(x.specularMap.channel),specularColorMapUv:ct&&d(x.specularColorMap.channel),specularIntensityMapUv:St&&d(x.specularIntensityMap.channel),transmissionMapUv:z&&d(x.transmissionMap.channel),thicknessMapUv:K&&d(x.thicknessMap.channel),alphaMapUv:rt&&d(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ae||fi),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(Lt||rt),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Ae===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:lt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:st,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Lt&&x.map.isVideoTexture===!0&&Zt.getTransfer(x.map.colorSpace)===fe,decodeVideoTextureEmissive:Mn&&x.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(x.emissiveMap.colorSpace)===fe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ue,flipSided:x.side===Tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ot&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&x.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)w.push(I),w.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(w,x),p(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let w=u[x.type],I;if(w){let E=rs[w];I=Bh.clone(E.uniforms)}else I=x.uniforms;return I}function b(x,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new tS(i,w,x,s),c.push(I),h.set(w,I)),I}function y(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:S}}function sS(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function rS(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function j0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Q0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,_,m,p){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:g,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:p},i[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=g,v.materialVariant=o(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=p),t++,v}function l(u,d,g,_,m,p,v){v.reversedDepth===!0&&(m=-m);let b=a(u,d,g,_,m,p);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):e.push(b)}function c(u,d,g,_,m,p){let v=a(u,d,g,_,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||rS),n.length>1&&n.sort(d||j0),s.length>1&&s.sort(d||j0)}function f(){for(let u=t,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function oS(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Q0,i.set(n,[o])):s>=r.length?(o=new Q0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function aS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Et};break;case"SpotLight":e={position:new D,direction:new D,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function lS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var cS=0;function hS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function uS(i){let t=new aS,e=lS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new At,o=new At;function a(c){let h=0,f=0,u=0,d=0,g=0,_=0,m=0,p=0,v=0,b=0,y=0,M=0,S=0,x=0,w=0,I=0;c.sort(hS);for(let C=0,P=c.length;C<P;C++){let R=c[C],L=R.color,U=R.intensity,O=R.distance,F=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===js?F=R.shadow.map.texture:F=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=L.r*U,f+=L.g*U,u+=L.b*U;else if(R.isSunLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,X=e.get(R);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=X,n.sunShadowMap[g]=F;let Z=H.getViewportCount();for(let st=0;st<Z;st++)n.sunShadowMatrix[_+st]=H.getMatrix(st),n.sunShadowCascade[_+st]=H._cascadeData[st];_+=Z,g++}n.sun[d]=V,d++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,X=e.get(R);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=R.shadow.matrix,M++}n.directional[m]=V,m++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(L).multiplyScalar(U),V.distance=O,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[v]=V;let H=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,H.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[v]=H.matrix,R.castShadow){let X=e.get(R);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=F,x++}v++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(L).multiplyScalar(U),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[b]=V,b++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let H=R.shadow,X=e.get(R);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,X.shadowCameraNear=H.camera.near,X.shadowCameraFar=H.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=R.shadow.matrix,S++}n.point[p]=V,p++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(U),V.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[y]=V,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.sunLength!==d||E.directionalLength!==m||E.pointLength!==p||E.spotLength!==v||E.rectAreaLength!==b||E.hemiLength!==y||E.numSunShadows!==g||E.numDirectionalShadows!==M||E.numPointShadows!==S||E.numSpotShadows!==x||E.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=p,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,E.sunLength=d,E.directionalLength=m,E.pointLength=p,E.spotLength=v,E.rectAreaLength=b,E.hemiLength=y,E.numSunShadows=g,E.numDirectionalShadows=M,E.numPointShadows=S,E.numSpotShadows=x,E.numSpotMaps=w,n.version=cS++)}function l(c,h){let f=0,u=0,d=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let M=n.sun[f];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(p),f++}else if(y.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),u++}else if(y.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function tg(i){let t=new uS(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function fS(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new tg(i),t.set(s,[a])):r>=o.length?(a=new tg(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var dS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pS=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mS=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],gS=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],eg=new At,al=new D,_d=new D;function xS(i,t,e){let n=new xi,s=new pt,r=new pt,o=new Wt,a=new Ys,l=new Vc,c={},h=e.maxTextureSize,f={[es]:Tn,[Tn]:es,[Ue]:Ue},u=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:dS,fragmentShader:pS}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new ee;g.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ie(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rr;let p=this.type;this.render=function(S,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===jm&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rr);let I=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Cr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let R=p!==this.type;R&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=S.length;L<U;L++){let O=S[L],F=O.shadow;if(F===void 0){Pt("WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let V=F.getFrameExtents();s.multiply(V),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,F.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=H,F.map===null||R===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ao){if(O.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new He(s.x,s.y,{format:js,type:Ye,minFilter:ge,magFilter:ge,generateMipmaps:!1}),F.map.texture.name=O.name+".shadowMap",F.map.depthTexture=new Ss(s.x,s.y,Fn),F.map.depthTexture.name=O.name+".shadowMapDepth",F.map.depthTexture.format=Zi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=we,F.map.depthTexture.magFilter=we}else O.isPointLight?(F.map=new cl(s.x),F.map.depthTexture=new Na(s.x,Fi)):(F.map=new He(s.x,s.y),F.map.depthTexture=new Ss(s.x,s.y,Fi)),F.map.depthTexture.name=O.name+".shadowMap",F.map.depthTexture.format=Zi,this.type===Rr?(F.map.depthTexture.compareFunction=H?od:rd,F.map.depthTexture.minFilter=ge,F.map.depthTexture.magFilter=ge):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=we,F.map.depthTexture.magFilter=we);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let X=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();O.isPointLight!==!0&&F.updateMatrices(O,w);let Z=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:w.layers;for(let st=0;st<X;st++){let Ut=F.getCamera(st);if(O.isPointLight){let Y=F.camera,tt=F.matrix,ot=O.distance||Y.far;ot!==Y.far&&(Y.far=ot,Y.updateProjectionMatrix()),al.setFromMatrixPosition(O.matrixWorld),Y.position.copy(al),_d.copy(Y.position),_d.add(mS[st]),Y.up.copy(gS[st]),Y.lookAt(_d),Y.updateMatrixWorld(),tt.makeTranslation(-al.x,-al.y,-al.z),eg.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),F._frustum.setFromProjectionMatrix(eg,Y.coordinateSystem,Y.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,st),i.clear();else{st===0&&(i.setRenderTarget(F.map),i.clear());let Y=F.getViewport(st);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),P.viewport(o)}n=F.getFrustum(st),y(x,w,Ut,O,Z,this.type)}F.isPointLightShadow!==!0&&this.type===Ao&&v(F,w),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(I,E,C)};function v(S,x){let w=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new He(s.x,s.y,{format:js,type:Ye}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,w,u,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,w,d,_,null)}function b(S,x,w,I){let E=null,C=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)E=C;else if(E=w.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=E.uuid,R=x.uuid,L=c[P];L===void 0&&(L={},c[P]=L);let U=L[R];U===void 0&&(U=E.clone(),L[R]=U,x.addEventListener("dispose",M)),E=U}if(E.visible=x.visible,E.wireframe=x.wireframe,I===Ao?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:f[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let P=i.properties.get(E);P.light=w}return E}function y(S,x,w,I,E,C){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Ao)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let L=t.update(S),U=S.material;if(Array.isArray(U)){let O=L.groups;for(let F=0,V=O.length;F<V;F++){let H=O[F],X=U[H.materialIndex];if(X&&X.visible){let Z=b(S,X,I,C);S.onBeforeShadow(i,S,x,w,L,Z,H),i.renderBufferDirect(w,null,L,Z,S,H),S.onAfterShadow(i,S,x,w,L,Z,H)}}}else if(U.visible){let O=b(S,U,I,C);S.onBeforeShadow(i,S,x,w,L,O,null),i.renderBufferDirect(w,null,L,O,S,null),S.onAfterShadow(i,S,x,w,L,O,null)}}let R=S.children;for(let L=0,U=R.length;L<U;L++)y(R[L],x,w,I,E,C)}function M(S){S.target.removeEventListener("dispose",M);for(let w in c){let I=c[w],E=S.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function vS(i,t){function e(){let z=!1,K=new Wt,nt=null,rt=new Wt(0,0,0,0);return{setMask:function(mt){nt!==mt&&!z&&(i.colorMask(mt,mt,mt,mt),nt=mt)},setLocked:function(mt){z=mt},setClear:function(mt,xt,Ot,it,$t){$t===!0&&(mt*=it,xt*=it,Ot*=it),K.set(mt,xt,Ot,it),rt.equals(K)===!1&&(i.clearColor(mt,xt,Ot,it),rt.copy(K))},reset:function(){z=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let z=!1,K=!1,nt=null,rt=null,mt=null;return{setReversed:function(xt){if(K!==xt){let Ot=t.get("EXT_clip_control");xt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),K=xt;let it=mt;mt=null,this.setClear(it)}},getReversed:function(){return K},setTest:function(xt){xt?lt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(xt){nt!==xt&&!z&&(i.depthMask(xt),nt=xt)},setFunc:function(xt){if(K&&(xt=P0[xt]),rt!==xt){switch(xt){case yc:i.depthFunc(i.NEVER);break;case Mc:i.depthFunc(i.ALWAYS);break;case Sc:i.depthFunc(i.LESS);break;case ho:i.depthFunc(i.LEQUAL);break;case bc:i.depthFunc(i.EQUAL);break;case wc:i.depthFunc(i.GEQUAL);break;case Tc:i.depthFunc(i.GREATER);break;case Ec:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=xt}},setLocked:function(xt){z=xt},setClear:function(xt){mt!==xt&&(mt=xt,K&&(xt=1-xt),i.clearDepth(xt))},reset:function(){z=!1,nt=null,rt=null,mt=null,K=!1}}}function s(){let z=!1,K=null,nt=null,rt=null,mt=null,xt=null,Ot=null,it=null,$t=null;return{setTest:function(It){z||(It?lt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(It){K!==It&&!z&&(i.stencilMask(It),K=It)},setFunc:function(It,vt,Kt){(nt!==It||rt!==vt||mt!==Kt)&&(i.stencilFunc(It,vt,Kt),nt=It,rt=vt,mt=Kt)},setOp:function(It,vt,Kt){(xt!==It||Ot!==vt||it!==Kt)&&(i.stencilOp(It,vt,Kt),xt=It,Ot=vt,it=Kt)},setLocked:function(It){z=It},setClear:function(It){$t!==It&&(i.clearStencil(It),$t=It)},reset:function(){z=!1,K=null,nt=null,rt=null,mt=null,xt=null,Ot=null,it=null,$t=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],_=null,m=!1,p=null,v=null,b=null,y=null,M=null,S=null,x=null,w=new Et(0,0,0),I=0,E=!1,C=null,P=null,R=null,L=null,U=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=V>=2);let X=null,Z={},st=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),Y=new Wt().fromArray(st),tt=new Wt().fromArray(Ut);function ot(z,K,nt,rt){let mt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(z,xt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<nt;Ot++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(K+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return xt}let Mt={};Mt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(ho),Ae(!1),Ri(Bf),lt(i.CULL_FACE),Be(Cr);function lt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Ht(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function ve(z,K){return z===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[z]===K?!1:(i.bindFramebuffer(z,K),u[z]=K,!0)}function Lt(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),u[z]||null}function le(z,K){let nt=g,rt=!1;if(z){nt=d.get(K),nt===void 0&&(nt=[],d.set(K,nt));let mt=z.textures;if(nt.length!==mt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Ot=mt.length;xt<Ot;xt++)nt[xt]=i.COLOR_ATTACHMENT0+xt;nt.length=mt.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function ue(z){return _!==z?(i.useProgram(z),_=z,!0):!1}let Qt={[Pr]:i.FUNC_ADD,[t0]:i.FUNC_SUBTRACT,[e0]:i.FUNC_REVERSE_SUBTRACT};Qt[n0]=i.MIN,Qt[i0]=i.MAX;let yn={[s0]:i.ZERO,[r0]:i.ONE,[o0]:i.SRC_COLOR,[Vf]:i.SRC_ALPHA,[f0]:i.SRC_ALPHA_SATURATE,[h0]:i.DST_COLOR,[l0]:i.DST_ALPHA,[a0]:i.ONE_MINUS_SRC_COLOR,[Gf]:i.ONE_MINUS_SRC_ALPHA,[u0]:i.ONE_MINUS_DST_COLOR,[c0]:i.ONE_MINUS_DST_ALPHA,[d0]:i.CONSTANT_COLOR,[p0]:i.ONE_MINUS_CONSTANT_COLOR,[m0]:i.CONSTANT_ALPHA,[g0]:i.ONE_MINUS_CONSTANT_ALPHA};function Be(z,K,nt,rt,mt,xt,Ot,it,$t,It){if(z===Cr){m===!0&&(Ht(i.BLEND),m=!1);return}if(m===!1&&(lt(i.BLEND),m=!0),z!==Qm){if(z!==p||It!==E){if((v!==Pr||M!==Pr)&&(i.blendEquation(i.FUNC_ADD),v=Pr,M=Pr),It)switch(z){case Ro:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ir:i.blendFunc(i.ONE,i.ONE);break;case kf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",z);break}else switch(z){case Ro:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kf:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hf:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",z);break}b=null,y=null,S=null,x=null,w.set(0,0,0),I=0,p=z,E=It}return}mt=mt||K,xt=xt||nt,Ot=Ot||rt,(K!==v||mt!==M)&&(i.blendEquationSeparate(Qt[K],Qt[mt]),v=K,M=mt),(nt!==b||rt!==y||xt!==S||Ot!==x)&&(i.blendFuncSeparate(yn[nt],yn[rt],yn[xt],yn[Ot]),b=nt,y=rt,S=xt,x=Ot),(it.equals(w)===!1||$t!==I)&&(i.blendColor(it.r,it.g,it.b,$t),w.copy(it),I=$t),p=z,E=!1}function hi(z,K){z.side===Ue?Ht(i.CULL_FACE):lt(i.CULL_FACE);let nt=z.side===Tn;K&&(nt=!nt),Ae(nt),z.blending===Ro&&z.transparent===!1?Be(Cr):Be(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let rt=z.stencilWrite;a.setTest(rt),rt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ei(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(z){C!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),C=z)}function Ri(z){z!==Zm?(lt(i.CULL_FACE),z!==P&&(z===Bf?i.cullFace(i.BACK):z===Jm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),P=z}function Mn(z){z!==R&&(F&&i.lineWidth(z),R=z)}function ei(z,K,nt){z?(lt(i.POLYGON_OFFSET_FILL),(L!==K||U!==nt)&&(L=K,U=nt,o.getReversed()&&(K=-K,nt=-nt),i.polygonOffset(K,nt))):Ht(i.POLYGON_OFFSET_FILL)}function ui(z){z?lt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function fi(z){z===void 0&&(z=i.TEXTURE0+O-1),X!==z&&(i.activeTexture(z),X=z)}function k(z,K,nt){nt===void 0&&(X===null?nt=i.TEXTURE0+O-1:nt=X);let rt=Z[nt];rt===void 0&&(rt={type:void 0,texture:void 0},Z[nt]=rt),(rt.type!==z||rt.texture!==K)&&(X!==nt&&(i.activeTexture(nt),X=nt),i.bindTexture(z,K||Mt[z]),rt.type=z,rt.texture=K)}function di(){let z=Z[X];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Re(){try{i.compressedTexImage2D(...arguments)}catch(z){zt("WebGLState:",z)}}function Ce(){try{i.compressedTexImage3D(...arguments)}catch(z){zt("WebGLState:",z)}}function ht(){try{i.texSubImage2D(...arguments)}catch(z){zt("WebGLState:",z)}}function Qe(){try{i.texSubImage3D(...arguments)}catch(z){zt("WebGLState:",z)}}function Ft(){try{i.compressedTexSubImage2D(...arguments)}catch(z){zt("WebGLState:",z)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){zt("WebGLState:",z)}}function N(){try{i.texStorage2D(...arguments)}catch(z){zt("WebGLState:",z)}}function T(){try{i.texStorage3D(...arguments)}catch(z){zt("WebGLState:",z)}}function G(){try{i.texImage2D(...arguments)}catch(z){zt("WebGLState:",z)}}function et(){try{i.texImage3D(...arguments)}catch(z){zt("WebGLState:",z)}}function Q(z){return f[z]!==void 0?f[z]:i.getParameter(z)}function at(z,K){f[z]!==K&&(i.pixelStorei(z,K),f[z]=K)}function ut(z){Y.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Y.copy(z))}function J(z){tt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),tt.copy(z))}function j(z,K){let nt=c.get(K);nt===void 0&&(nt=new WeakMap,c.set(K,nt));let rt=nt.get(z);rt===void 0&&(rt=i.getUniformBlockIndex(K,z.name),i.uniformBlockBinding(K,rt,rt),nt.set(z,rt))}function ct(z,K,nt){let mt=c.get(K).get(z);l[mt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,nt),l[mt]=nt)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},X=null,Z={},u={},l={},d=new WeakMap,g=[],_=null,m=!1,p=null,v=null,b=null,y=null,M=null,S=null,x=null,w=new Et(0,0,0),I=0,E=!1,C=null,P=null,R=null,L=null,U=null,Y.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Ht,bindFramebuffer:ve,getBoundFramebuffer:Lt,drawBuffers:le,useProgram:ue,setBlending:Be,setMaterial:hi,setFlipSided:Ae,setCullFace:Ri,setLineWidth:Mn,setPolygonOffset:ei,setScissorTest:ui,activeTexture:fi,bindTexture:k,unbindTexture:di,compressedTexImage2D:Re,compressedTexImage3D:Ce,texImage2D:G,texImage3D:et,pixelStorei:at,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:ct,texStorage2D:N,texStorage3D:T,texSubImage2D:ht,texSubImage3D:Qe,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Gt,scissor:ut,viewport:J,reset:St}}function _S(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,_=new FinalizationRegistry(N=>g.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,T){return m?new OffscreenCanvas(N,T):fo("canvas")}function v(N,T,G){let et=1,Q=Gt(N);if((Q.width>G||Q.height>G)&&(et=G/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let at=Math.floor(et*Q.width),ut=Math.floor(et*Q.height);u===void 0&&(u=p(at,ut));let J=T?p(at,ut):u;return J.width=at,J.height=ut,J.getContext("2d").drawImage(N,0,0,at,ut),Pt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+at+"x"+ut+")."),J}else return"data"in N&&Pt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),N;return N}function b(N){return N.type===Fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function y(N){i.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(N,T,G,et,Q,at=!1){if(N!==null){if(i[N]!==void 0)return i[N];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&ut&&(J=ut.R16_EXT),G===i.SHORT&&ut&&(J=ut.R16_SNORM_EXT)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),T===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&ut&&(J=ut.RG16_EXT),G===i.SHORT&&ut&&(J=ut.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_SHORT&&ut&&(J=ut.RGB16_EXT),G===i.SHORT&&ut&&(J=ut.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){let j=at?ya:Zt.getTransfer(Q);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=j===fe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ut&&(J=ut.RGBA16_EXT),G===i.SHORT&&ut&&(J=ut.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(N,T){let G;return N?T===null||T===Fi||T===Nr?G=i.DEPTH24_STENCIL8:T===Fn?G=i.DEPTH32F_STENCIL8:T===Io&&(G=i.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Fi||T===Nr?G=i.DEPTH_COMPONENT24:T===Fn?G=i.DEPTH_COMPONENT32F:T===Io&&(G=i.DEPTH_COMPONENT16),G}function w(N,T){return b(N)===!0||N.isFramebufferTexture&&N.minFilter!==we&&N.minFilter!==ge?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function I(N){let T=new WeakRef(N);n.get(N).__ref=T,g.add(T),_.register(N,T,T)}function E(N){let T=n.get(N).__ref;T!==void 0&&(g.delete(T),_.unregister(T))}function C(N){R(N.target)}function P(N){L(N.target)}function R(N){N.removeEventListener("dispose",C),E(N),O(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&f.delete(N)}function L(N){N.removeEventListener("dispose",P),E(N),V(N)}function U(){for(let N of g){let T=N.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):R(T))}g.clear(),f.clear()}function O(N){let T=n.get(N);if(T.__webglInit===void 0)return;let G=N.source,et=d.get(G);if(et){let Q=et[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&F(N),Object.keys(et).length===0&&d.delete(G)}n.remove(N)}function F(N){let T=n.get(N);i.deleteTexture(T.__webglTexture);let G=N.source,et=d.get(G);delete et[T.__cacheKey],o.memory.textures--}function V(N){let T=n.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=N.depthTexture;if(G&&G.renderTarget===N&&R(G),N.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let at=0;at<T.__webglFramebuffer[Q].length;at++)i.deleteFramebuffer(T.__webglFramebuffer[Q][at]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let et=N.textures;for(let Q=0,at=et.length;Q<at;Q++){let ut=n.get(et[Q]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(et[Q])}n.remove(N)}let H=0;function X(){H=0}function Z(){return H}function st(N){H=N}function Ut(){let N=H;return N>=s.maxTextures&&Pt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,N}function Y(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function tt(N,T){let G=n.get(N);if(N.isVideoTexture&&Qe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&G.__version!==N.version){let et=N.image;if(et===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(G,N,T);return}}else N.isExternalTexture&&(G.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function ot(N,T){let G=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){Be(G,N,T);return}else N.isExternalTexture&&(G.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function Mt(N,T){let G=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){Be(G,N,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function lt(N,T){let G=n.get(N);if(N.version>0&&G.__version!==N.version){hi(G,N,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let Ht={[Sn]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[uo]:i.MIRRORED_REPEAT},ve={[we]:i.NEAREST,[Co]:i.NEAREST_MIPMAP_NEAREST,[Ja]:i.NEAREST_MIPMAP_LINEAR,[ge]:i.LINEAR,[jc]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},Lt={[b0]:i.NEVER,[ad]:i.ALWAYS,[w0]:i.LESS,[rd]:i.LEQUAL,[T0]:i.EQUAL,[od]:i.GEQUAL,[E0]:i.GREATER,[A0]:i.NOTEQUAL};function le(N,T){let G=T.magFilter,et=T.minFilter;if(T.type===Fn&&T.format!==Zi&&T.format!==ns&&t.has("OES_texture_float_linear")===!1&&((G!==we||et!==we&&et!==Co)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=we,et=et!==we&&et!==ge&&T.mipmaps.length>0?Co:we),i.texParameteri(N,i.TEXTURE_WRAP_S,Ht[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Ht[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Ht[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,ve[G]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,ve[et]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Lt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===we||T.minFilter!==Ja&&T.minFilter!==Si||T.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ue(N,T){let G=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",C),I(T));let et=T.source,Q=d.get(et);Q===void 0&&(Q={},d.set(et,Q));let at=Y(T);if(at!==N.__cacheKey){Q[at]===void 0&&(Q[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Q[at].usedTimes++;let ut=Q[N.__cacheKey];ut!==void 0&&(Q[N.__cacheKey].usedTimes--,ut.usedTimes===0&&F(T)),N.__cacheKey=at,N.__webglTexture=Q[at].texture}return G}function Qt(N,T,G){return Math.floor(Math.floor(N/G)/T)}function yn(N,T,G,et){let at=N.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,et,T.data);else{at.sort((St,z)=>St.start-z.start);let ut=0;for(let St=1;St<at.length;St++){let z=at[ut],K=at[St],nt=z.start+z.count,rt=Qt(K.start,T.width,4),mt=Qt(z.start,T.width,4);K.start<=nt+1&&rt===mt&&Qt(K.start+K.count-1,T.width,4)===rt?z.count=Math.max(z.count,K.start+K.count-z.start):(++ut,at[ut]=K)}at.length=ut+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let St=0,z=at.length;St<z;St++){let K=at[St],nt=Math.floor(K.start/4),rt=Math.ceil(K.count/4),mt=nt%T.width,xt=Math.floor(nt/T.width),Ot=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,mt,xt,Ot,it,G,et,T.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function Be(N,T,G){let et=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=i.TEXTURE_3D);let Q=ue(N,T),at=T.source;e.bindTexture(et,N.__webglTexture,i.TEXTURE0+G);let ut=n.get(at);if(at.version!==ut.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let it=Zt.getPrimaries(Zt.workingColorSpace),$t=T.colorSpace===Cs?null:Zt.getPrimaries(T.colorSpace),It=T.colorSpace===Cs||it===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let j=v(T.image,!1,s.maxTextureSize);j=Ft(T,j);let ct=r.convert(T.format,T.colorSpace),St=r.convert(T.type),z=S(T.internalFormat,ct,St,T.normalized,T.colorSpace,T.isVideoTexture);le(et,T);let K,nt=T.mipmaps,rt=T.isVideoTexture!==!0,mt=ut.__version===void 0||Q===!0,xt=at.dataReady,Ot=w(T,j);if(T.isDepthTexture)z=x(T.format===ns,T.type),mt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,z,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,z,j.width,j.height,0,ct,St,null));else if(T.isDataTexture)if(nt.length>0){rt&&mt&&e.texStorage2D(i.TEXTURE_2D,Ot,z,nt[0].width,nt[0].height);for(let it=0,$t=nt.length;it<$t;it++)K=nt[it],rt?xt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,K.width,K.height,ct,St,K.data):e.texImage2D(i.TEXTURE_2D,it,z,K.width,K.height,0,ct,St,K.data);T.generateMipmaps=!1}else rt?(mt&&e.texStorage2D(i.TEXTURE_2D,Ot,z,j.width,j.height),xt&&yn(T,j,ct,St)):e.texImage2D(i.TEXTURE_2D,0,z,j.width,j.height,0,ct,St,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){rt&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,z,nt[0].width,nt[0].height,j.depth);for(let it=0,$t=nt.length;it<$t;it++)if(K=nt[it],T.format!==nn)if(ct!==null)if(rt){if(xt)if(T.layerUpdates.size>0){let It=xd(K.width,K.height,T.format,T.type);for(let vt of T.layerUpdates){let Kt=K.data.subarray(vt*It/K.data.BYTES_PER_ELEMENT,(vt+1)*It/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,vt,K.width,K.height,1,ct,Kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,K.width,K.height,j.depth,ct,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,z,K.width,K.height,j.depth,0,K.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,K.width,K.height,j.depth,ct,St,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,z,K.width,K.height,j.depth,0,ct,St,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{rt&&mt&&e.texStorage2D(i.TEXTURE_2D,Ot,z,nt[0].width,nt[0].height);for(let it=0,$t=nt.length;it<$t;it++)K=nt[it],T.format!==nn?ct!==null?rt?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,K.width,K.height,ct,K.data):e.compressedTexImage2D(i.TEXTURE_2D,it,z,K.width,K.height,0,K.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?xt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,K.width,K.height,ct,St,K.data):e.texImage2D(i.TEXTURE_2D,it,z,K.width,K.height,0,ct,St,K.data)}else if(T.isDataArrayTexture)if(rt){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,z,j.width,j.height,j.depth),xt)if(T.layerUpdates.size>0){let it=xd(j.width,j.height,T.format,T.type);for(let $t of T.layerUpdates){let It=j.data.subarray($t*it/j.data.BYTES_PER_ELEMENT,($t+1)*it/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,j.width,j.height,1,ct,St,It)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ct,St,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,z,j.width,j.height,j.depth,0,ct,St,j.data);else if(T.isData3DTexture)rt?(mt&&e.texStorage3D(i.TEXTURE_3D,Ot,z,j.width,j.height,j.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ct,St,j.data)):e.texImage3D(i.TEXTURE_3D,0,z,j.width,j.height,j.depth,0,ct,St,j.data);else if(T.isFramebufferTexture){if(mt)if(rt)e.texStorage2D(i.TEXTURE_2D,Ot,z,j.width,j.height);else{let it=j.width,$t=j.height;for(let It=0;It<Ot;It++)e.texImage2D(i.TEXTURE_2D,It,z,it,$t,0,ct,St,null),it>>=1,$t>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==it){it.appendChild(j),f.add(T),it.onpaint=Kt=>{let Ze=Kt.changedElements;for(let Ci of f)Ze.includes(Ci.image)&&(Ci.needsUpdate=!0)},it.requestPaint();return}let $t;try{$t=it.getElementImageDefaultSize(j)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;it.requestPaint();return}let It=Math.ceil($t.width),vt=Math.ceil($t.height);if(It===0||vt===0)return;(mt||N.__width!==It||N.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,It,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=It,N.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:It,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&mt){let it=Gt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Ot,z,it.width,it.height)}for(let it=0,$t=nt.length;it<$t;it++)K=nt[it],rt?xt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ct,St,K):e.texImage2D(i.TEXTURE_2D,it,z,ct,St,K);T.generateMipmaps=!1}else if(rt){if(mt){let it=Gt(j);e.texStorage2D(i.TEXTURE_2D,Ot,z,it.width,it.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,St,j)}else e.texImage2D(i.TEXTURE_2D,0,z,ct,St,j);b(T)&&T.mipmapsAutoUpdate===!0&&y(et),ut.__version=at.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function hi(N,T,G){if(T.image.length!==6)return;let et=ue(N,T),Q=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+G);let at=n.get(Q);if(Q.version!==at.__version||et===!0){e.activeTexture(i.TEXTURE0+G);let ut=Zt.getPrimaries(Zt.workingColorSpace),J=T.colorSpace===Cs?null:Zt.getPrimaries(T.colorSpace),j=T.colorSpace===Cs||ut===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ct=T.isCompressedTexture||T.image[0].isCompressedTexture,St=T.image[0]&&T.image[0].isDataTexture,z=[];for(let vt=0;vt<6;vt++)!ct&&!St?z[vt]=v(T.image[vt],!0,s.maxCubemapSize):z[vt]=St?T.image[vt].image:T.image[vt],z[vt]=Ft(T,z[vt]);let K=z[0],nt=r.convert(T.format,T.colorSpace),rt=r.convert(T.type),mt=S(T.internalFormat,nt,rt,T.normalized,T.colorSpace),xt=T.isVideoTexture!==!0,Ot=at.__version===void 0||et===!0,it=Q.dataReady,$t=w(T,K);le(i.TEXTURE_CUBE_MAP,T);let It;if(T.isDepthTexture){if(mt=x(T.format===ns,T.type),Ot)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,K.width,K.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,K.width,K.height,0,nt,rt,null)}else if(ct){xt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,mt,K.width,K.height);for(let vt=0;vt<6;vt++){It=z[vt].mipmaps;for(let Kt=0;Kt<It.length;Kt++){let Ze=It[Kt];T.format!==nn?nt!==null?xt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt,0,0,Ze.width,Ze.height,nt,Ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt,mt,Ze.width,Ze.height,0,Ze.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt,0,0,Ze.width,Ze.height,nt,rt,Ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt,mt,Ze.width,Ze.height,0,nt,rt,Ze.data)}}}else{if(It=T.mipmaps,xt&&Ot){It.length>0&&$t++;let vt=Gt(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,mt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(St){xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,z[vt].width,z[vt].height,nt,rt,z[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,z[vt].width,z[vt].height,0,nt,rt,z[vt].data);for(let Kt=0;Kt<It.length;Kt++){let Ci=It[Kt].image[vt].image;xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt+1,0,0,Ci.width,Ci.height,nt,rt,Ci.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt+1,mt,Ci.width,Ci.height,0,nt,rt,Ci.data)}}else{xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,nt,rt,z[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,nt,rt,z[vt]);for(let Kt=0;Kt<It.length;Kt++){let Ze=It[Kt];xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt+1,0,0,nt,rt,Ze.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt+1,mt,nt,rt,Ze.image[vt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),at.__version=Q.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Ae(N,T,G,et,Q,at){let ut=r.convert(G.format,G.colorSpace),J=r.convert(G.type),j=S(G.internalFormat,ut,J,G.normalized,G.colorSpace),ct=n.get(T),St=n.get(G);if(St.__renderTarget=T,!ct.__hasExternalTextures){let z=Math.max(1,T.width>>at),K=Math.max(1,T.height>>at);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,at,j,z,K,T.depth,0,ut,J,null):e.texImage2D(Q,at,j,z,K,0,ut,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),ht(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,St.__webglTexture,0,Ce(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,St.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ri(N,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){let et=T.depthTexture,Q=et&&et.isDepthTexture?et.type:null,at=x(T.stencilBuffer,Q),ut=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(T),at,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(T),at,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,at,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,N)}else{let et=T.textures;for(let Q=0;Q<et.length;Q++){let at=et[Q],ut=r.convert(at.format,at.colorSpace),J=r.convert(at.type),j=S(at.internalFormat,ut,J,at.normalized,at.colorSpace);ht(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(T),j,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(T),j,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,j,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mn(N,T,G){let et=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let at=et?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||at.width!==T.width||at.height!==T.height)&&(at.width=T.width,at.height=T.height,T.depthTexture.needsUpdate=!0),et?lt(T.depthTexture,0):tt(T.depthTexture,0);let ut=Q.__webglTexture,J=Ce(T),j=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ct=T.depthTexture.format===ns?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Zi)ht(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,j,ut,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ct,j,ut,0);else if(T.depthTexture.format===ns)ht(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,j,ut,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ct,j,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ei(N){let T=n.get(N),G=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let et=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),et){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=et}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let et=0;et<6;et++)Mn(T.__webglFramebuffer[et],N,et);else N.texture.mipmaps.length>0?Mn(T.__webglFramebuffer[0],N,0):Mn(T.__webglFramebuffer,N,0);else if(G){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]===void 0)T.__webglDepthbuffer[et]=i.createRenderbuffer(),Ri(T.__webglDepthbuffer[et],N,!1);else{let Q=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ri(T.__webglDepthbuffer,N,!1);else{let Q=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ui(N,T,G){let et=n.get(N);T!==void 0&&Ae(et.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ei(N)}function fi(N){let T=N.texture,G=n.get(N),et=n.get(T);N.addEventListener("dispose",P),I(N);let Q=N.textures,at=N.isWebGLCubeRenderTarget===!0,ut=Q.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=T.version,o.memory.textures++),at){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let j=0;j<T.mipmaps.length;j++)G.__webglFramebuffer[J][j]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ut)for(let J=0,j=Q.length;J<j;J++){let ct=n.get(Q[J]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&ht(N)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let j=Q[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let ct=r.convert(j.format,j.colorSpace),St=r.convert(j.type),z=S(j.internalFormat,ct,St,j.normalized,j.colorSpace,N.isXRRenderTarget===!0),K=Ce(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,z,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ri(G.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),le(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)Ae(G.__webglFramebuffer[J][j],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else Ae(G.__webglFramebuffer[J],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let J=0,j=Q.length;J<j;J++){let ct=Q[J],St=n.get(ct),z=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(z=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,St.__webglTexture),le(z,ct),Ae(G.__webglFramebuffer,N,ct,i.COLOR_ATTACHMENT0+J,z,0),b(ct)&&y(z)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(J=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),le(J,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)Ae(G.__webglFramebuffer[j],N,T,i.COLOR_ATTACHMENT0,J,j);else Ae(G.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,J,0);b(T)?y(J):T.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&ei(N)}function k(N){let T=N.textures;for(let G=0,et=T.length;G<et;G++){let Q=T[G];if(b(Q)&&Q.mipmapsAutoUpdate===!0){let at=M(N),ut=n.get(Q).__webglTexture;e.bindTexture(at,ut),y(at),e.unbindTexture()}}}let di=[];function Re(N){if(N.samples>0){if(ht(N)===!1){let T=N.textures,G=N.width,et=N.height,Q=i.COLOR_BUFFER_BIT,at=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(N),J=T.length>1;if(J)for(let ct=0;ct<T.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ct=0;ct<T.length;ct++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let St=n.get(T[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,G,et,0,0,G,et,Q,i.NEAREST),l===!0&&(di.length=0,di.push(i.COLOR_ATTACHMENT0+ct),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&di.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,di))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ct=0;ct<T.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let St=n.get(T[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,St,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ce(N){return Math.min(s.maxSamples,N.samples)}function ht(N){let T=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Qe(N){let T=o.render.frame;h.get(N)!==T&&(h.set(N,T),N.update())}function Ft(N,T){let G=N.colorSpace,et=N.format,Q=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||G!==bn&&G!==Cs&&(Zt.getTransfer(G)===fe?(et!==nn||Q!==Un)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",G)),T}function Gt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Ut,this.resetTextureUnits=X,this.getTextureUnits=Z,this.setTextureUnits=st,this.setTexture2D=tt,this.setTexture2DArray=ot,this.setTexture3D=Mt,this.setTextureCube=lt,this.rebindTextures=ui,this.setupRenderTarget=fi,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=ei,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=ht,this.dispose=U}function yS(i,t){function e(n,s=Cs){let r,o=Zt.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===th)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===td)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ed)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jf)return i.BYTE;if(n===Qf)return i.SHORT;if(n===Io)return i.UNSIGNED_SHORT;if(n===Qc)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===Ye)return i.HALF_FLOAT;if(n===nd)return i.ALPHA;if(n===id)return i.RGB;if(n===nn)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===nh)return i.RED;if(n===ih)return i.RED_INTEGER;if(n===js)return i.RG;if(n===sh)return i.RG_INTEGER;if(n===rh)return i.RGBA_INTEGER;if(n===ja||n===Qa||n===tl||n===el)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===el)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oh||n===ah||n===lh||n===ch)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hh||n===uh||n===fh||n===dh||n===ph||n===nl||n===mh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hh||n===uh)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fh)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dh)return r.COMPRESSED_R11_EAC;if(n===ph)return r.COMPRESSED_SIGNED_R11_EAC;if(n===nl)return r.COMPRESSED_RG11_EAC;if(n===mh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gh||n===xh||n===vh||n===_h||n===yh||n===Mh||n===Sh||n===bh||n===wh||n===Th||n===Eh||n===Ah||n===Rh||n===Ch)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gh)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xh)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vh)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_h)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yh)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mh)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sh)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bh)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wh)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Th)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eh)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ah)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rh)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ch)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ih||n===Ph||n===Lh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ih)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nh||n===Dh||n===il||n===Uh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var MS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SS=`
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

}`,Ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Da(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xe({vertexShader:MS,fragmentShader:SS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new _i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rd=class extends Ji{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new Ad,p={},v=e.getContextAttributes(),b=null,y=null,M=[],S=[],x=new pt,w=null,I=null,E=new Ge;E.viewport=new Wt;let C=new Ge;C.viewport=new Wt;let P=[E,C],R=new Zc,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=M[Y];return tt===void 0&&(tt=new go,M[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=M[Y];return tt===void 0&&(tt=new go,M[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=M[Y];return tt===void 0&&(tt=new go,M[Y]=tt),tt.getHandSpace()};function O(Y){let tt=S.indexOf(Y.inputSource);if(tt===-1)return;let ot=M[tt];ot!==void 0&&(ot.update(Y.inputSource,Y.frame,c||o),ot.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<M.length;Y++){let tt=S[Y];tt!==null&&(S[Y]=null,M[Y].disconnect(tt))}L=null,U=null,m.reset();for(let Y in p)delete p[Y];if(t.setRenderTarget(b),d=null,u=null,f=null,s=null,y=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",F),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,Mt=null,lt=null;v.depth&&(lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=v.stencil?ns:Zi,Mt=v.stencil?Nr:Fi);let Ht={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new He(u.textureWidth,u.textureHeight,{format:nn,type:Un,depthTexture:new Ss(u.textureWidth,u.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new He(d.framebufferWidth,d.framebufferHeight,{format:nn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ut.setContext(s),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Y){for(let tt=0;tt<Y.removed.length;tt++){let ot=Y.removed[tt],Mt=S.indexOf(ot);Mt>=0&&(S[Mt]=null,M[Mt].disconnect(ot))}for(let tt=0;tt<Y.added.length;tt++){let ot=Y.added[tt],Mt=S.indexOf(ot);if(Mt===-1){for(let Ht=0;Ht<M.length;Ht++)if(Ht>=S.length){S.push(ot),Mt=Ht;break}else if(S[Ht]===null){S[Ht]=ot,Mt=Ht;break}if(Mt===-1)break}let lt=M[Mt];lt&&lt.connect(ot)}}function H(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let tt=Y.near,ot=Y.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),R.near=C.near=E.near=tt,R.far=C.far=E.far=ot,(L!==R.near||U!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,U=R.far),R.layers.mask=Y.layers.mask|6,E.layers.mask=R.layers.mask&-5,C.layers.mask=R.layers.mask&-3;let Mt=Y.parent,lt=R.cameras;H(R,Mt);for(let Ht=0;Ht<lt.length;Ht++)H(lt[Ht],Mt);R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),X(Y,R,Mt)};function X(Y,tt,ot){ot===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(ot.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Sr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(Y){return p[Y]};let Z=null;function st(Y,tt){if(h=tt.getViewerPose(c||o),g=tt,h!==null){let ot=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Mt=!1;ot.length!==R.cameras.length&&(R.cameras.length=0,Mt=!0);for(let Lt=0;Lt<ot.length;Lt++){let le=ot[Lt],ue=null;if(d!==null)ue=d.getViewport(le);else{let yn=f.getViewSubImage(u,le);ue=yn.viewport,Lt===0&&(t.setRenderTargetTextures(y,yn.colorTexture,yn.depthStencilTexture),t.setRenderTarget(y))}let Qt=P[Lt];Qt===void 0&&(Qt=new Ge,Qt.layers.enable(Lt),Qt.viewport=new Wt,P[Lt]=Qt),Qt.matrix.fromArray(le.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(le.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ue.x,ue.y,ue.width,ue.height),Lt===0&&(R.matrix.copy(Qt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Mt===!0&&R.cameras.push(Qt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Lt=f.getDepthInformation(ot[0]);Lt&&Lt.isValid&&Lt.texture&&m.init(Lt,s.renderState)}if(lt&&lt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Lt=0;Lt<ot.length;Lt++){let le=ot[Lt].camera;if(le){let ue=p[le];ue||(ue=new Da,p[le]=ue);let Qt=f.getCameraImage(le);ue.sourceTexture=Qt}}}}for(let ot=0;ot<M.length;ot++){let Mt=S[ot],lt=M[ot];Mt!==null&&lt!==void 0&&lt.update(Mt,tt,c||o)}Z&&Z(Y,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Ut=new ng;Ut.setAnimationLoop(st),this.setAnimationLoop=function(Y){Z=Y},this.dispose=function(){}}},bS=new At,fg=new Vt;fg.set(-1,0,0,0,1,0,0,0,1);function wS(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,pd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,b,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),b=v.envMap,y=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(bS.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fg),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function TS(i,t,e,n){let s={},r={};function o(v,b){let y=b.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,b){let y=s[v.id];y===void 0&&(g(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let M=b.program;n.updateUBOMapping(v,M);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let b=i.createBuffer(),y=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],y=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,x=y.length;S<x;S++){let w=y[S];if(Array.isArray(w))for(let I=0,E=w.length;I<E;I++)h(w[I],S,I,M);else h(w,S,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,y,M){if(u(v,b,y,M)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let I=0;I<x.length;I++){let E=x[I],C=_(E,!0);f(E,v.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function f(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function u(v,b,y,M){let S=v.value,x=b+"_"+y;if(Array.isArray(S)){M[x]===void 0&&(M[x]=[]);let w=M[x],I=!1;for(let E=0;E<S.length;E++)d(S[E],w,E)===!0&&(I=!0);return I}return d(S,M,x)}function d(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let M=b[y];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function g(v){let b=v.uniforms,y=0,M=16;for(let x=0,w=b.length;x<w;x++){let I=Array.isArray(b[x])?b[x]:[b[x]];for(let E=0,C=I.length;E<C;E++){let P=I[E],R=Array.isArray(P.value)?P.value:[P.value],L=Array.isArray(b[x])||Array.isArray(P.value),U=y;for(let F=0,V=R.length;F<V;F++){let H=R[F],X=_(H,L),Z=y%M,st=Z%X.boundary,Ut=Z+st;y+=st,Ut!==0&&M-Ut<X.storage&&(y+=M-Ut),F===0&&(U=y),y+=X.storage}let O=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new O((y-U)/Float32Array.BYTES_PER_ELEMENT),P.__offset=U}}let S=y%M;return S>0&&(y+=M-S),v.__size=y,v.__cache={},this}function _(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let b=v.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var ES=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ss=null;function AS(){return ss===null&&(ss=new Kn(ES,16,16,js,Ye),ss.name="DFG_LUT",ss.minFilter=ge,ss.magFilter=ge,ss.wrapS=Yn,ss.wrapT=Yn,ss.generateMipmaps=!1,ss.needsUpdate=!0),ss}var Wh=class{constructor(t={}){let{canvas:e=R0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Un}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=d,m=new Set([rh,sh,ih]),p=new Set([Un,Fi,Io,Nr,th,eh]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,S=null,x=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,P=null,R=null,L=null,U=null;this._outputColorSpace=Ne;let O=0,F=0,V=null,H=-1,X=null,Z=new Wt,st=new Wt,Ut=null,Y=new Et(0),tt=0,ot=e.width,Mt=e.height,lt=1,Ht=null,ve=null,Lt=new Wt(0,0,ot,Mt),le=new Wt(0,0,ot,Mt),ue=!1,Qt=new xi,yn=new Ic,Be=!1,hi=!1,Ae=new At,Ri=new D,Mn=new Wt,ei={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ui=!1;function fi(){return V===null?lt:1}let k=n;function di(A,B){return e.getContext(A,B)}let Re,Ce,ht,Qe,Ft,Gt,N,T,G,et,Q,at,ut,J,j,ct,St,z,K,nt,rt,mt,xt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",vt,!1),k===null){let B="webgl2";if(k=di(B,A),k===null)throw di(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(A){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),zt("WebGLRenderer: "+A.message),A}function Ot(){Re=new zy(k),Re.init(),rt=new yS(k,Re),Ce=new Ay(k,Re,t,rt),ht=new vS(k,Re),Ce.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),R=k.createFramebuffer(),L=k.createFramebuffer(),U=k.createFramebuffer(),Qe=new Hy(k),Ft=new sS,Gt=new _S(k,Re,ht,Ft,Ce,rt,Qe),N=new Oy(E),T=new k1(k),mt=new Ty(k,T),G=new By(k,T,Qe,mt),et=new Gy(k,G,T,mt,Qe),z=new Vy(k,Ce,Gt),j=new Ry(Ft),Q=new iS(E,N,Re,Ce,mt,j),at=new wS(E,Ft),ut=new oS,J=new fS(Re),St=new wy(E,N,ht,et,g,l),ct=new xS(E,et,Ce),xt=new TS(k,Qe,Ce,ht),K=new Ey(k,Re,Qe),nt=new ky(k,Re,Qe),Qe.programs=Q.programs,E.capabilities=Ce,E.extensions=Re,E.properties=Ft,E.renderLists=ut,E.shadowMap=ct,E.state=ht,E.info=Qe}_!==Un&&(I=new qy(_,e.width,e.height,a,s,r));let it=new Rd(E,k);this.xr=it,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=Re.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Re.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(A){A===void 0||A===lt||(lt=A,this.setSize(ot,Mt,!1))},this.getSize=function(A){return A.set(ot,Mt)},this.setSize=function(A,B,$=!0){if(it.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=A,Mt=B,e.width=Math.floor(A*lt),e.height=Math.floor(B*lt),$===!0&&(e.style.width=A+"px",e.style.height=B+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(ot*lt,Mt*lt).floor()},this.setDrawingBufferSize=function(A,B,$){ot=A,Mt=B,lt=$,e.width=Math.floor(A*$),e.height=Math.floor(B*$),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(_===Un){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Z)},this.getViewport=function(A){return A.copy(Lt)},this.setViewport=function(A,B,$,W){A.isVector4?Lt.set(A.x,A.y,A.z,A.w):Lt.set(A,B,$,W),ht.viewport(Z.copy(Lt).multiplyScalar(fi()).round())},this.getScissor=function(A){return A.copy(le)},this.setScissor=function(A,B,$,W){A.isVector4?le.set(A.x,A.y,A.z,A.w):le.set(A,B,$,W),ht.scissor(st.copy(le).multiplyScalar(fi()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(A){ht.setScissorTest(ue=A)},this.setOpaqueSort=function(A){Ht=A},this.setTransparentSort=function(A){ve=A},this.getClearColor=function(A){return A.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,$=!0){let W=0;if(A){let q=!1;if(V!==null){let ft=V.texture.format;q=m.has(ft)}if(q){let ft=V.texture.type,wt=p.has(ft),dt=St.getClearColor(),_t=St.getClearAlpha(),Dt=dt.r,kt=dt.g,re=dt.b;wt?(v[0]=Dt,v[1]=kt,v[2]=re,v[3]=_t,k.clearBufferuiv(k.COLOR,0,v)):(b[0]=Dt,b[1]=kt,b[2]=re,b[3]=_t,k.clearBufferiv(k.COLOR,0,b))}else W|=k.COLOR_BUFFER_BIT}B&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),P=A},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),I!==null&&I.dispose(),St.dispose(),ut.dispose(),J.dispose(),Gt.dispose(),Ft.dispose(),N.dispose(),et.dispose(),G.dispose(),mt.dispose(),xt.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",$p),it.removeEventListener("sessionend",Kp),fr.stop()};function $t(A){A.preventDefault(),Ma("WebGLRenderer: Context Lost."),C=!0}function It(){Ma("WebGLRenderer: Context Restored."),C=!1;let A=Qe.autoReset,B=ct.enabled,$=ct.autoUpdate,W=ct.needsUpdate,q=ct.type;Ot(),Qe.autoReset=A,ct.enabled=B,ct.autoUpdate=$,ct.needsUpdate=W,ct.type=q}function vt(A){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Kt(A){let B=A.target;B.removeEventListener("dispose",Kt),Ze(B)}function Ze(A){Ci(A),Ft.remove(A)}function Ci(A){let B=Ft.get(A).programs;B!==void 0&&(B.forEach(function($){Q.releaseProgram($)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,$,W,q,ft){B===null&&(B=ei);let wt=q.isMesh&&q.matrixWorld.determinantAffine()<0,dt=Sx(A,B,$,W,q);ht.setMaterial(W,wt);let _t=$.index,Dt=1;if(W.wireframe===!0){if(_t=G.getWireframeAttribute($),_t===void 0)return;Dt=2}let kt=$.drawRange,re=$.attributes.position,Ct=kt.start*Dt,te=(kt.start+kt.count)*Dt;ft!==null&&(Ct=Math.max(Ct,ft.start*Dt),te=Math.min(te,(ft.start+ft.count)*Dt)),_t!==null?(Ct=Math.max(Ct,0),te=Math.min(te,_t.count)):re!=null&&(Ct=Math.max(Ct,0),te=Math.min(te,re.count));let ke=te-Ct;if(ke<0||ke===1/0)return;mt.setup(q,W,dt,$,_t);let be,_e=K;if(_t!==null&&(be=T.get(_t),_e=nt,_e.setIndex(be)),q.isMesh)W.wireframe===!0?(ht.setLineWidth(W.wireframeLinewidth*fi()),_e.setMode(k.LINES)):_e.setMode(k.TRIANGLES);else if(q.isLine){let Pn=W.linewidth;Pn===void 0&&(Pn=1),ht.setLineWidth(Pn*fi()),q.isLineSegments?_e.setMode(k.LINES):q.isLineLoop?_e.setMode(k.LINE_LOOP):_e.setMode(k.LINE_STRIP)}else q.isPoints?_e.setMode(k.POINTS):q.isSprite&&_e.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))_e.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Pn=q._multiDrawStarts,Tt=q._multiDrawCounts,Hn=q._multiDrawCount,ce=_t?T.get(_t).bytesPerElement:1,dr=Ft.get(W).currentProgram.getUniforms();for(let Ln=0;Ln<Hn;Ln++)dr.setValue(k,"_gl_DrawID",Ln),_e.render(Pn[Ln]/ce,Tt[Ln])}else if(q.isInstancedMesh)_e.renderInstances(Ct,ke,q.count);else if($.isInstancedBufferGeometry){let Pn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Tt=Math.min($.instanceCount,Pn);_e.renderInstances(Ct,ke,Tt)}else _e.render(Ct,ke)};function Yp(A,B,$,W){P!==null&&A.isNodeMaterial&&P.setObject(W,A),Be===!0&&j.setState(A,$,!1),A.transparent===!0&&A.side===Ue&&A.forceSinglePass===!1?(A.side=Tn,A.needsUpdate=!0,ra(A,B,W),A.side=es,A.needsUpdate=!0,ra(A,B,W),A.side=Ue):ra(A,B,W)}this.compile=function(A,B,$=null){$===null&&($=A),P!==null&&P.renderStart(A,B,$),S=J.get($),S.init(B),w.push(S),$.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),A!==$&&A.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),hi=this.localClippingEnabled,Be=j.init(this.clippingPlanes,hi),Be===!0&&j.setGlobalState(this.clippingPlanes,B),P!==null&&ct.render(S.state.shadowsArray,$,B);let W=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ft=q.material;if(ft)if(Array.isArray(ft))for(let wt=0;wt<ft.length;wt++){let dt=ft[wt];Yp(dt,$,B,q),W.add(dt)}else Yp(ft,$,B,q),W.add(ft)}),S=w.pop(),P!==null&&P.renderEnd(),W},this.compileAsync=function(A,B,$=null){let W=this.compile(A,B,$);return new Promise(q=>{function ft(){if(W.forEach(function(wt){let _t=Ft.get(wt).currentProgram;(_t===void 0||_t.isReady())&&W.delete(wt)}),W.size===0){q(A);return}setTimeout(ft,10)}Re.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Ku=null;function yx(A){Ku&&Ku(A)}function $p(){fr.stop()}function Kp(){fr.start()}let fr=new ng;fr.setAnimationLoop(yx),typeof self<"u"&&fr.setContext(self),this.setAnimationLoop=function(A){Ku=A,it.setAnimationLoop(A),A===null?fr.stop():fr.start()},it.addEventListener("sessionstart",$p),it.addEventListener("sessionend",Kp),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(A,B);let $=it.enabled===!0&&it.isPresenting===!0,W=I!==null&&(V===null||$)&&I.begin(E,V);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(B),B=it.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,B,V),S=J.get(A,w.length),S.init(B),S.state.textureUnits=Gt.getTextureUnits(),w.push(S),Ae.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?yn.setFromArrayCamera(B):Qt.setFromProjectionMatrix(Ae,mi,B.reversedDepth),hi=this.localClippingEnabled,Be=j.init(this.clippingPlanes,hi),M=ut.get(A,x.length),M.init(),x.push(M),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let wt=E.xr.getDepthSensingMesh();wt!==null&&Zu(wt,B,-1/0,E.sortObjects)}Zu(A,B,0,E.sortObjects),M.finish(),P!==null&&P.updateLights(S.state.lightsArray),E.sortObjects===!0&&M.sort(Ht,ve),ui=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ui&&St.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),Be===!0&&j.beginShadows();let q=S.state.shadowsArray;if(ct.render(q,A,B),Be===!0&&j.endShadows(),(W&&I.hasRenderPass())===!1){let wt=M.opaque,dt=M.transmissive;if(S.setupLights(),B.isArrayCamera){let _t=B.cameras;if(dt.length>0)for(let Dt=0,kt=_t.length;Dt<kt;Dt++){let re=_t[Dt];Jp(wt,dt,A,re)}ui&&St.render(A);for(let Dt=0,kt=_t.length;Dt<kt;Dt++){let re=_t[Dt];Zp(M,A,re,re.viewport)}}else dt.length>0&&Jp(wt,dt,A,B),ui&&St.render(A),Zp(M,A,B)}V!==null&&F===0&&(Gt.updateMultisampleRenderTarget(V),Gt.updateRenderTargetMipmap(V)),W&&I.end(E),A.isScene===!0&&A.onAfterRender(E,A,B),mt.resetDefaultState(),H=-1,X=null,w.pop(),w.length>0?(S=w[w.length-1],Gt.setTextureUnits(S.state.textureUnits),Be===!0&&j.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,P!==null&&P.renderEnd()};function Zu(A,B,$,W){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let wt=B.isArrayCamera?yn:Qt;if(!A.frustumCulled||A.intersectsFrustum(wt)){W&&Mn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ae);let dt=et.update(A),_t=A.material;_t.visible&&M.push(A,dt,_t,$,Mn.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let wt=B.isArrayCamera?yn:Qt;if(!A.frustumCulled||A.intersectsFrustum(wt)){let dt=et.update(A),_t=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Mn.copy(A.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Mn.copy(dt.boundingSphere.center)),Mn.applyMatrix4(A.matrixWorld).applyMatrix4(Ae)),Array.isArray(_t)){let Dt=dt.groups;for(let kt=0,re=Dt.length;kt<re;kt++){let Ct=Dt[kt],te=_t[Ct.materialIndex];te&&te.visible&&M.push(A,dt,te,$,Mn.z,Ct,B)}}else _t.visible&&M.push(A,dt,_t,$,Mn.z,null,B)}}}let ft=A.children;for(let wt=0,dt=ft.length;wt<dt;wt++)Zu(ft[wt],B,$,W)}function Zp(A,B,$,W){let{opaque:q,transmissive:ft,transparent:wt}=A;S.setupLightsView($),Be===!0&&j.setGlobalState(E.clippingPlanes,$),W&&ht.viewport(Z.copy(W)),q.length>0&&kl(q,B,$),ft.length>0&&kl(ft,B,$),wt.length>0&&kl(wt,B,$),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Jp(A,B,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Ct=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new He(1,1,{generateMipmaps:!0,type:Ct?Ye:Un,minFilter:Si,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let ft=S.state.transmissionRenderTarget[W.id],wt=W.viewport||Z;ft.setSize(wt.z*E.transmissionResolutionScale,wt.w*E.transmissionResolutionScale);let dt=E.getRenderTarget(),_t=E.getActiveCubeFace(),Dt=E.getActiveMipmapLevel();E.setRenderTarget(ft),E.getClearColor(Y),tt=E.getClearAlpha(),tt<1&&E.setClearColor(16777215,.5),E.clear(),ui&&St.render($);let kt=E.toneMapping;E.toneMapping=Mi;let re=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),Be===!0&&j.setGlobalState(E.clippingPlanes,W),kl(A,$,W),Gt.updateMultisampleRenderTarget(ft),Gt.updateRenderTargetMipmap(ft),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let te=0,ke=B.length;te<ke;te++){let be=B[te],{object:_e,geometry:Pn,material:Tt,group:Hn}=be;if(Tt.side===Ue&&_e.layers.test(W.layers)){let ce=Tt.side;Tt.side=Tn,Tt.needsUpdate=!0,jp(_e,$,W,Pn,Tt,Hn),Tt.side=ce,Tt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Gt.updateMultisampleRenderTarget(ft),Gt.updateRenderTargetMipmap(ft))}E.setRenderTarget(dt,_t,Dt),E.setClearColor(Y,tt),re!==void 0&&(W.viewport=re),E.toneMapping=kt}function kl(A,B,$){let W=B.isScene===!0?B.overrideMaterial:null;for(let q=0,ft=A.length;q<ft;q++){let wt=A[q],{object:dt,geometry:_t,group:Dt}=wt,kt=wt.material;kt.allowOverride===!0&&W!==null&&(kt=W),dt.layers.test($.layers)&&jp(dt,B,$,_t,kt,Dt)}}function jp(A,B,$,W,q,ft){P!==null&&q.isNodeMaterial&&P.setObject(A,q),A.onBeforeRender(E,B,$,W,q,ft),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(E,B,$,W,A,ft),q.transparent===!0&&q.side===Ue&&q.forceSinglePass===!1?(q.side=Tn,q.needsUpdate=!0,E.renderBufferDirect($,B,W,q,A,ft),q.side=es,q.needsUpdate=!0,E.renderBufferDirect($,B,W,q,A,ft),q.side=Ue):E.renderBufferDirect($,B,W,q,A,ft),A.onAfterRender(E,B,$,W,q,ft)}function Qp(A){let B=0;for(let $ of A)$.texture!==null&&B++;return B}function ra(A,B,$){B.isScene!==!0&&(B=ei);let W=Ft.get(A),q=S.state.lights,ft=S.state.shadowsArray,wt=q.state.version,dt=Q.getParameters(A,q.state,ft,B,$,S.state.lightProbeGridArray),_t=Q.getProgramCacheKey(dt),Dt=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let kt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=N.get(A.envMap||W.environment,kt),W.envMapRotation=W.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Dt===void 0&&(A.addEventListener("dispose",Kt),Dt=new Map,W.programs=Dt,W.programVariants=new Map);let re=Dt.get(_t);if(re!==void 0){if(W.currentProgram===re&&W.lightsStateVersion===wt)return em(A,dt),re}else dt.uniforms=Q.getUniforms(A),P!==null&&A.isNodeMaterial&&P.build(A,$,dt),A.onBeforeCompile(dt,E),re=Q.acquireProgram(dt,_t),Dt.set(_t,re),W.uniforms=dt.uniforms;let Ct=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ct.clippingPlanes=j.uniform),em(A,dt),W.needsLights=wx(A),W.lightsStateVersion=wt,W.needsLights&&(Ct.ambientLightColor.value=q.state.ambient,Ct.sunLights.value=q.state.sun,Ct.sunLightShadows.value=q.state.sunShadow,Ct.directionalLights.value=q.state.directional,Ct.directionalLightShadows.value=q.state.directionalShadow,Ct.spotLights.value=q.state.spot,Ct.spotLightShadows.value=q.state.spotShadow,Ct.rectAreaLights.value=q.state.rectArea,Ct.ltc_1.value=q.state.rectAreaLTC1,Ct.ltc_2.value=q.state.rectAreaLTC2,Ct.pointLights.value=q.state.point,Ct.pointLightShadows.value=q.state.pointShadow,Ct.hemisphereLights.value=q.state.hemi,Ct.sunShadowMatrix.value=q.state.sunShadowMatrix,Ct.sunShadowCascade.value=q.state.sunShadowCascade,Ct.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ct.spotLightMatrix.value=q.state.spotLightMatrix,Ct.spotLightMap.value=q.state.spotLightMap,Ct.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Qp(S.state.lightProbeGridArray),W.currentProgram=re,W.uniformsList=null,re}function Mx(A,B,$,W,q){let ft=Ft.get(A),wt=ft.currentProgram.id+","+W+","+q,dt=ft.programVariants.get(wt);return dt===void 0?(dt=ra(A,B,$),ft.programVariants.set(wt,dt)):(ft.currentProgram=dt,ft.uniformsList=null,ft.outputColorSpace=W,ft.toneMapping=q),dt}function tm(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=Lo.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function em(A,B){let $=Ft.get(A);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function Sx(A,B,$,W,q){B.isScene!==!0&&(B=ei),Gt.resetTextureUnits();let ft=B.fog,wt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,dt=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Zt.workingColorSpace,_t=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Dt=N.get(W.envMap||wt,_t),kt=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,re=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ct=!!$.morphAttributes.position,te=!!$.morphAttributes.normal,ke=!!$.morphAttributes.color,be=Mi;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(be=E.toneMapping);let _e=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Pn=_e!==void 0?_e.length:0,Tt=Ft.get(W),Hn=S.state.lights;if(Be===!0&&(hi===!0||A!==X)){let Te=A===X&&W.id===H;j.setState(W,A,Te)}let ce=!1,dr=!1;W.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==Hn.state.version||q.isBatchedMesh&&Tt.batching===!1||!q.isBatchedMesh&&Tt.batching===!0||q.isBatchedMesh&&Tt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Tt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Tt.instancing===!1||!q.isInstancedMesh&&Tt.instancing===!0||q.isSkinnedMesh&&Tt.skinning===!1||!q.isSkinnedMesh&&Tt.skinning===!0||q.isInstancedMesh&&Tt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Tt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Tt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Tt.instancingMorph===!1&&q.morphTexture!==null||Tt.envMap!==Dt||W.fog===!0&&Tt.fog!==ft||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==j.numPlanes||Tt.numIntersection!==j.numIntersection)||Tt.vertexAlphas!==kt||Tt.vertexTangents!==re||Tt.morphTargets!==Ct||Tt.morphNormals!==te||Tt.morphColors!==ke||Tt.morphTargetsCount!==Pn||Tt.numLightProbeGrids!==Qp(S.state.lightProbeGridArray)?ce=!0:(Tt.outputColorSpace!==dt||Tt.toneMapping!==be)&&(dr=!0):(ce=!0,Tt.__version=W.version);let Ln=Tt.currentProgram;(ce===!0||dr===!0)&&(Ln=dr===!0?Mx(W,B,q,dt,be):ra(W,B,q),P&&W.isNodeMaterial&&P.onUpdateProgram(W,Ln,Tt));let Hl=!1,zs=!1,pr=!1,ae=Ln.getUniforms(),hn=Tt.uniforms;if(ht.useProgram(Ln.program)&&(Hl=!0,zs=!0,pr=!0),W.id!==H&&(H=W.id,zs=!0),Hl||X!==A){ht.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ae.setValue(k,"projectionMatrix",A.projectionMatrix),ae.setValue(k,"viewMatrix",A.matrixWorldInverse);let tn=ae.map.cameraPosition;tn!==void 0&&tn.setValue(k,Ri.setFromMatrixPosition(A.matrixWorld)),Ce.logarithmicDepthBuffer&&ae.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ae.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,zs=!0,pr=!0)}if(Tt.needsLights&&(Hn.state.sunShadowMap.length>0&&ae.setValue(k,"sunShadowMap",Hn.state.sunShadowMap,Gt),Hn.state.directionalShadowMap.length>0&&ae.setValue(k,"directionalShadowMap",Hn.state.directionalShadowMap,Gt),Hn.state.spotShadowMap.length>0&&ae.setValue(k,"spotShadowMap",Hn.state.spotShadowMap,Gt),Hn.state.pointShadowMap.length>0&&ae.setValue(k,"pointShadowMap",Hn.state.pointShadowMap,Gt)),q.isSkinnedMesh){ae.setOptional(k,q,"bindMatrix"),ae.setOptional(k,q,"bindMatrixInverse");let Te=q.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),ae.setValue(k,"boneTexture",Te.boneTexture,Gt))}q.isBatchedMesh&&(ae.setOptional(k,q,"batchingTexture"),ae.setValue(k,"batchingTexture",q._matricesTexture,Gt),ae.setOptional(k,q,"batchingIdTexture"),ae.setValue(k,"batchingIdTexture",q._indirectTexture,Gt),ae.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&ae.setValue(k,"batchingColorTexture",q._colorsTexture,Gt));let Ii=$.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&z.update(q,$,Ln),(zs||Tt.receiveShadow!==q.receiveShadow)&&(Tt.receiveShadow=q.receiveShadow,ae.setValue(k,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(hn.envMapIntensity.value=B.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=AS()),zs){if(ae.setValue(k,"toneMappingExposure",E.toneMappingExposure),Tt.needsLights&&bx(hn,pr),ft&&W.fog===!0&&at.refreshFogUniforms(hn,ft),at.refreshMaterialUniforms(hn,W,lt,Mt,S.state.transmissionRenderTarget[A.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let Te=y,tn=0;for(let Xi of S.state.lightProbeGridArray)Xi.texture!==null&&(Te.textures[tn]=Xi.texture,Te.min[tn]=Xi.boundingBox.min,Te.max[tn]=Xi.boundingBox.max,Te.resolution[tn]=Xi.resolution,Te.intensity[tn]=Xi.intensity,tn++);for(let Xi in Te)Te[Xi].length=tn;hn.probesSH.value=Te.textures,hn.probesMin.value=Te.min,hn.probesMax.value=Te.max,hn.probesResolution.value=Te.resolution,hn.probesIntensity.value=Te.intensity}Lo.upload(k,tm(Tt),hn,Gt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Lo.upload(k,tm(Tt),hn,Gt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ae.setValue(k,"center",q.center),ae.setValue(k,"modelViewMatrix",q.modelViewMatrix),ae.setValue(k,"normalMatrix",q.normalMatrix),ae.setValue(k,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Te=W.uniformsGroups;for(let tn=0,Xi=Te.length;tn<Xi;tn++){let im=Te[tn];xt.update(im,Ln),xt.bind(im,Ln)}}return Ln}function bx(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function wx(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(A,B,$){let W=Ft.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ft.get(A.texture).__webglTexture=B,Ft.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let $=Ft.get(A);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,$=0){V=A,O=B,F=$;let W=null,q=!1,ft=!1;if(A){let dt=Ft.get(A);if(dt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(k.FRAMEBUFFER,dt.__webglFramebuffer),Z.copy(A.viewport),st.copy(A.scissor),Ut=A.scissorTest,ht.viewport(Z),ht.scissor(st),ht.setScissorTest(Ut),H=-1;return}else if(dt.__webglFramebuffer===void 0)Gt.setupRenderTarget(A);else if(dt.__hasExternalTextures)Gt.rebindTextures(A,Ft.get(A.texture).__webglTexture,Ft.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let kt=A.depthTexture;if(dt.__boundDepthTexture!==kt){if(kt!==null&&Ft.has(kt)&&(A.width!==kt.image.width||A.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(A)}}let _t=A.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ft=!0);let Dt=Ft.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Dt[B])?W=Dt[B][$]:W=Dt[B],q=!0):A.samples>0&&Gt.useMultisampledRTT(A)===!1?W=Ft.get(A).__webglMultisampledFramebuffer:Array.isArray(Dt)?W=Dt[$]:W=Dt,Z.copy(A.viewport),st.copy(A.scissor),Ut=A.scissorTest}else Z.copy(Lt).multiplyScalar(lt).round(),st.copy(le).multiplyScalar(lt).round(),Ut=ue;if($!==0&&(W=R),ht.bindFramebuffer(k.FRAMEBUFFER,W)&&ht.drawBuffers(A,W),ht.viewport(Z),ht.scissor(st),ht.setScissorTest(Ut),q){let dt=Ft.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,dt.__webglTexture,$)}else if(ft){let dt=B;for(let _t=0;_t<A.textures.length;_t++){let Dt=Ft.get(A.textures[_t]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+_t,Dt.__webglTexture,$,dt)}}else if(A!==null&&$!==0){let dt=Ft.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dt.__webglTexture,$)}H=-1};function nm(A){let B=Ft.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=Ce.textureFormatReadable(A.format),B.__typeReadable=Ce.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,$,W,q,ft,wt,dt=0){if(!(A&&A.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&wt!==void 0&&(_t=_t[wt]),Array.isArray(_t)&&(_t=_t[0]),_t){let Dt=ht.getBoundFramebuffer(k.READ_FRAMEBUFFER);ht.bindFramebuffer(k.READ_FRAMEBUFFER,_t);try{let kt=A.textures[dt],re=kt.format,Ct=kt.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+dt);let te=nm(kt);if(te.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-W&&$>=0&&$<=A.height-q&&k.readPixels(B,$,W,q,rt.convert(re),rt.convert(Ct),ft)}finally{ht.bindFramebuffer(k.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(A,B,$,W,q,ft,wt,dt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&wt!==void 0&&(_t=_t[wt]),Array.isArray(_t)&&(_t=_t[0]),_t)if(B>=0&&B<=A.width-W&&$>=0&&$<=A.height-q){let Dt=ht.getBoundFramebuffer(k.READ_FRAMEBUFFER);ht.bindFramebuffer(k.READ_FRAMEBUFFER,_t);let kt=A.textures[dt],re=kt.format,Ct=kt.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+dt);let te=nm(kt);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ke),k.bufferData(k.PIXEL_PACK_BUFFER,ft.byteLength,k.STREAM_READ),k.readPixels(B,$,W,q,rt.convert(re),rt.convert(Ct),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(k.READ_FRAMEBUFFER,Dt);let be=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await I0(k,be,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ke),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ft),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ke),k.deleteSync(be),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,$=0){let W=Math.pow(2,-$),q=Math.floor(A.image.width*W),ft=Math.floor(A.image.height*W),wt=B!==null?B.x:0,dt=B!==null?B.y:0;Gt.setTexture2D(A,0),ht.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,wt,dt,q,ft),ht.unbindTexture()},this.copyTextureToTexture=function(A,B,$=null,W=null,q=0,ft=0){let wt,dt,_t,Dt,kt,re,Ct,te,ke,be=A.isCompressedTexture?A.mipmaps[ft]:A.image;if($!==null)wt=$.max.x-$.min.x,dt=$.max.y-$.min.y,_t=$.isBox3?$.max.z-$.min.z:1,Dt=$.min.x,kt=$.min.y,re=$.isBox3?$.min.z:0;else{let ae=Math.pow(2,-q);wt=Math.floor(A.width*ae),dt=Math.floor(A.height*ae),A.isDataArrayTexture?_t=be.depth:A.isData3DTexture?_t=Math.floor(be.depth*ae):_t=1,Dt=0,kt=0,re=0}W!==null?(Ct=W.x,te=W.y,ke=W.z):(Ct=0,te=0,ke=0);let _e=rt.convert(B.format),Pn=rt.convert(B.type),Tt;B.isData3DTexture?(Gt.setTexture3D(B,0),Tt=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Gt.setTexture2DArray(B,0),Tt=k.TEXTURE_2D_ARRAY):(Gt.setTexture2D(B,0),Tt=k.TEXTURE_2D),ht.activeTexture(k.TEXTURE0),ht.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),ht.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ht.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let Hn=ht.getParameter(k.UNPACK_ROW_LENGTH),ce=ht.getParameter(k.UNPACK_IMAGE_HEIGHT),dr=ht.getParameter(k.UNPACK_SKIP_PIXELS),Ln=ht.getParameter(k.UNPACK_SKIP_ROWS),Hl=ht.getParameter(k.UNPACK_SKIP_IMAGES);ht.pixelStorei(k.UNPACK_ROW_LENGTH,be.width),ht.pixelStorei(k.UNPACK_IMAGE_HEIGHT,be.height),ht.pixelStorei(k.UNPACK_SKIP_PIXELS,Dt),ht.pixelStorei(k.UNPACK_SKIP_ROWS,kt),ht.pixelStorei(k.UNPACK_SKIP_IMAGES,re);let zs=A.isDataArrayTexture||A.isData3DTexture,pr=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let ae=Ft.get(A),hn=Ft.get(B),Ii=Ft.get(ae.__renderTarget),Te=Ft.get(hn.__renderTarget);ht.bindFramebuffer(k.READ_FRAMEBUFFER,Ii.__webglFramebuffer),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let tn=0;tn<_t;tn++)zs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(A).__webglTexture,q,re+tn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(B).__webglTexture,ft,ke+tn)),k.blitFramebuffer(Dt,kt,Dt+wt,kt+dt,Ct,te,Ct+wt,te+dt,k.DEPTH_BUFFER_BIT,k.NEAREST);ht.bindFramebuffer(k.READ_FRAMEBUFFER,null),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Ft.has(A)){let ae=Ft.get(A),hn=Ft.get(B);ht.bindFramebuffer(k.READ_FRAMEBUFFER,L),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,U);for(let Ii=0;Ii<_t;Ii++)zs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ae.__webglTexture,q,re+Ii):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ae.__webglTexture,q),pr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,hn.__webglTexture,ft,ke+Ii):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,hn.__webglTexture,ft),q!==0?k.blitFramebuffer(Dt,kt,Dt+wt,kt+dt,Ct,te,Ct+wt,te+dt,k.COLOR_BUFFER_BIT,k.NEAREST):pr?k.copyTexSubImage3D(Tt,ft,Ct,te,ke+Ii,Dt,kt,wt,dt):k.copyTexSubImage2D(Tt,ft,Ct,te,Dt,kt,wt,dt);ht.bindFramebuffer(k.READ_FRAMEBUFFER,null),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else pr?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Tt,ft,Ct,te,ke,wt,dt,_t,_e,Pn,be.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Tt,ft,Ct,te,ke,be.width,be.height,_t,_e,be.data):k.texSubImage3D(Tt,ft,Ct,te,ke,wt,dt,_t,_e,Pn,be):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ft,Ct,te,wt,dt,_e,Pn,be.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ft,Ct,te,be.width,be.height,_e,be.data):k.texSubImage2D(k.TEXTURE_2D,ft,Ct,te,wt,dt,_e,Pn,be);ht.pixelStorei(k.UNPACK_ROW_LENGTH,Hn),ht.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ce),ht.pixelStorei(k.UNPACK_SKIP_PIXELS,dr),ht.pixelStorei(k.UNPACK_SKIP_ROWS,Ln),ht.pixelStorei(k.UNPACK_SKIP_IMAGES,Hl),ft===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(Tt),ht.unbindTexture()},this.initRenderTarget=function(A){Ft.get(A).__webglFramebuffer===void 0&&Gt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Gt.setTextureCube(A,0):A.isData3DTexture?Gt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Gt.setTexture2DArray(A,0):Gt.setTexture2D(A,0),ht.unbindTexture()},this.resetState=function(){O=0,F=0,V=null,ht.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var Yh=new At,Cd=new At,Id=new D,$h=new D,bi=new D,Pd=[new D,new D,new D,new D],Ld=[new D,new D,new D,new D],Fo=[new D,new D,new D,new D,new D,new D,new D,new D],Ps=2,RS=.1,Kh=class extends Zs{constructor(){super(new yi(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=new Array(Ps+1).fill(0),this._cascadeData=[],this._viewportCount=Ps,this._frameExtents.set(2,1);for(let t=0;t<Ps;t++)this._cameras.push(new yi),this._matrices.push(new At),this._frustums.push(new xi),this._cascadeData.push(new Wt);for(;this._viewports.length<Ps;)this._viewports.push(new Wt)}getCamera(t=0){return this._cameras[t]}getMatrix(t=0){return this._matrices[t]}getFrustum(t=0){return this._frustums[t]}updateMatrices(t,e){if(e===void 0)return;let n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),s=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let m=0;m<Ps;m++)this._viewports[m].set(m+n,s,1-2*n,1-2*s);let r=this.mapSize.x*(1-2*n),o=this.mapSize.y*(1-2*s),a=Math.min(r,o),l=this.camera,c=e.near,h=Math.max(c+1e-6,Math.min(l.far,e.far)),f=this._cascadeSplits;f[0]=c;for(let m=1;m<Ps;m++){let p=m/Ps,v=c+(h-c)*p,b=c>0?c*Math.pow(h/c,p):v;f[m]=(v+b)*.5}f[Ps]=h,Id.setFromMatrixPosition(t.matrixWorld).negate().normalize(),$h.set(0,1,0),Math.abs($h.dot(Id))>.99&&$h.set(0,0,1),Yh.lookAt(bi.set(0,0,0),Id,$h),Cd.copy(Yh).transpose().multiply(e.matrixWorld);let u=e.reversedDepth?1:e.coordinateSystem===Ws?0:-1,d=e.projectionMatrixInverse,g=-1/0;for(let m=0;m<4;m++){let p=m===0||m===1?1:-1,v=m===0||m===3?1:-1,b=Pd[m].set(p,v,u).applyMatrix4(d),y=Ld[m];e.isPerspectiveCamera===!0?y.copy(b).multiplyScalar(h/c):y.set(b.x,b.y,-h),b.applyMatrix4(Cd),y.applyMatrix4(Cd),g=Math.max(g,b.z,y.z)}g+=h;let _=l.near;for(let m=0;m<Ps;m++){let p=m===0?f[0]:this._cascadeData[m-1].z,v=f[m+1],b=v-RS*(v-f[m]);this._cascadeData[m].set(m===0?-1e10:p,v,b,0);let y=(p-c)/(h-c),M=(v-c)/(h-c);bi.set(0,0,0);for(let E=0;E<4;E++)Fo[E*2].lerpVectors(Pd[E],Ld[E],y),Fo[E*2+1].lerpVectors(Pd[E],Ld[E],M),bi.add(Fo[E*2]).add(Fo[E*2+1]);bi.multiplyScalar(1/8);let S=0,x=1/0;for(let E=0;E<8;E++)S=Math.max(S,Fo[E].distanceToSquared(bi)),x=Math.min(x,Fo[E].z);let w=Math.sqrt(S);if(a>1){w/=1-1/a;let E=2*w/r,C=2*w/o;bi.x=Math.round(bi.x/E)*E,bi.y=Math.round(bi.y/C)*C}bi.z=g+_,bi.applyMatrix4(Yh);let I=this._cameras[m];I.position.copy(bi),I.quaternion.setFromRotationMatrix(Yh),I.left=-w,I.right=w,I.top=w,I.bottom=-w,I.near=_,I.far=g-x+2*_,I.coordinateSystem=l.coordinateSystem,I._reversedDepth=l.reversedDepth,I.updateProjectionMatrix(),I.updateMatrixWorld(),this._updateMatrix(I,this._matrices[m],this._frustums[m],this._viewports[m])}}};var Zh=class extends Ks{constructor(t,e){super(t,e),this.isSunLight=!0,this.type="SunLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.shadow=new Kh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e}};function hl(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ee;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=dg(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][u]);let g=dg(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function dg(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Fn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new he(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){let _=h.getComponent(u,g);a.setComponent(u+f,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var CS=new Float64Array(1),cE=new Int32Array(CS.buffer);function Nd(i,t){if(t===sd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===Po||t===sl){let e=i.getIndex();if(e===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===Po)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}function pg(i){let t=new Map,e=new Map,n=i.clone();return mg(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=t.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function mg(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)mg(i.children[n],t.children[n],e)}var Jh=class extends Qi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new kd(e)}),this.register(function(e){return new Hd(e)}),this.register(function(e){return new Vd(e)}),this.register(function(e){return new Jd(e)}),this.register(function(e){return new jd(e)}),this.register(function(e){return new Qd(e)}),this.register(function(e){return new Wd(e)}),this.register(function(e){return new qd(e)}),this.register(function(e){return new Xd(e)}),this.register(function(e){return new Yd(e)}),this.register(function(e){return new Bd(e)}),this.register(function(e){return new $d(e)}),this.register(function(e){return new Gd(e)}),this.register(function(e){return new Zd(e)}),this.register(function(e){return new Kd(e)}),this.register(function(e){return new Od(e)}),this.register(function(e){return new jh(e,Jt.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new jh(e,Jt.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new tp(e)})}load(t,e,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=As.extractUrlBase(t);o=As.resolveURL(c,this.path)}else o=As.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){s?s(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new To(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===yg){try{o[Jt.KHR_BINARY_GLTF]=new ep(t)}catch(f){s&&s(f);return}r=JSON.parse(o[Jt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new lp(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case Jt.KHR_MATERIALS_UNLIT:o[f]=new zd;break;case Jt.KHR_DRACO_MESH_COMPRESSION:o[f]=new np(r,this.dracoLoader);break;case Jt.KHR_TEXTURE_TRANSFORM:o[f]=new ip;break;case Jt.KHR_MESH_QUANTIZATION:o[f]=new sp;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function IS(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function Fe(i,t,e){let n=i.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var Jt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Od=class{constructor(t){this.parser=t,this.name=Jt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new Et(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],bn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new $a(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ya(h),c.distance=f;break;case"spot":c=new Xa(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),os(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},zd=class{constructor(){this.name=Jt.KHR_MATERIALS_UNLIT}getMaterialType(){return ri}extendParams(t,e,n){let s=[];t.color=new Et(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],bn),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,Ne))}return Promise.all(s)}},Bd=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=Fe(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},kd=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Wn:null}extendMaterialParams(t,e){let n=Fe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new pt(r,r)}return Promise.all(s)}},Hd=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Wn:null}extendMaterialParams(t,e){let n=Fe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Vd=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Wn:null}extendMaterialParams(t,e){let n=Fe(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Gd=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Wn:null}extendMaterialParams(t,e){let n=Fe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Wd=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_SHEEN}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Wn:null}extendMaterialParams(t,e){let n=Fe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(e.sheenColor=new Et(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],bn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Ne)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},qd=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Wn:null}extendMaterialParams(t,e){let n=Fe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Xd=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_VOLUME}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Wn:null}extendMaterialParams(t,e){let n=Fe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return e.attenuationColor=new Et().setRGB(r[0],r[1],r[2],bn),Promise.all(s)}},Yd=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_IOR}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Wn:null}extendMaterialParams(t,e){let n=Fe(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},$d=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Wn:null}extendMaterialParams(t,e){let n=Fe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return e.specularColor=new Et().setRGB(r[0],r[1],r[2],bn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,Ne)),Promise.all(s)}},Kd=class{constructor(t){this.parser=t,this.name=Jt.EXT_MATERIALS_BUMP}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Wn:null}extendMaterialParams(t,e){let n=Fe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(s)}},Zd=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Wn:null}extendMaterialParams(t,e){let n=Fe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Jd=class{constructor(t){this.parser=t,this.name=Jt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},jd=class{constructor(t){this.parser=t,this.name=Jt.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},Qd=class{constructor(t){this.parser=t,this.name=Jt.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},jh=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(d),h,f,u,s.mode,s.filter),d})})}else return null}},tp=class{constructor(t){this.name=Jt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==wi.TRIANGLES&&c.mode!==wi.TRIANGLE_STRIP&&c.mode!==wi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,d=[];for(let g of f){let _=new At,m=new D,p=new Ie,v=new D(1,1,1),b=new Zn(g.geometry,g.material,u);for(let M=0;M<u;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&v.fromBufferAttribute(l.SCALE,M),b.setMatrixAt(M,_.compose(m,p,v));let y=null;for(let M in l)if(M==="_COLOR_0"){let S=l[M];b.instanceColor=new qe(S.array,S.itemSize,S.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(y===null){let x=b.geometry;y=new ee,y.name=x.name;for(let w in x.attributes)y.setAttribute(w,x.attributes[w]);for(let w in x.morphAttributes)y.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&y.setIndex(x.index),y.morphTargetsRelative=x.morphTargetsRelative;for(let w of x.groups)y.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(y.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(y.boundingSphere=x.boundingSphere.clone()),y.drawRange.start=x.drawRange.start,y.drawRange.count=x.drawRange.count,y.userData=Object.assign({},x.userData),b.geometry=y}let S=l[M];y.setAttribute(M,new qe(S.array,S.itemSize,S.normalized))}De.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},yg="glTF",ul=12,gg={JSON:1313821514,BIN:5130562},ep=class{constructor(t){this.name=Jt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,ul),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==yg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ul,r=new DataView(t,ul),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===gg.JSON){let c=new Uint8Array(t,ul+o,a);this.content=n.decode(c)}else if(l===gg.BIN){let c=ul+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},np=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Jt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let f=op[h]||h.toLowerCase();a[f]=o[h]}for(let h in t.attributes){let f=op[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[t.attributes[h]],d=Oo[u.componentType];c[f]=d.name,l[f]=u.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let _=d.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}f(d)},a,c,bn,u)})})}},ip=class{constructor(){this.name=Jt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},sp=class{constructor(){this.name=Jt.KHR_MESH_QUANTIZATION}},Qh=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-e,f=(n-e)/h,u=f*f,d=u*f,g=t*c,_=g-c,m=-2*d+3*u,p=d-u,v=1-m,b=p-u+f;for(let y=0;y!==a;y++){let M=o[_+y+a],S=o[_+y+l]*h,x=o[g+y+a],w=o[g+y]*h;r[y]=v*M+b*S+m*x+p*w}return r}},PS=new Ie,rp=class extends Qh{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return PS.fromArray(r).normalize().toArray(r),r}},wi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Oo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xg={9728:we,9729:ge,9984:Co,9985:jc,9986:Ja,9987:Si},vg={33071:Yn,33648:uo,10497:Sn},Dd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},op={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},LS={CUBICSPLINE:void 0,LINEAR:Mr,STEP:yr},Ud={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function NS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Pe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:es})),i.DefaultMaterial}function Ur(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function os(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function DS(i,t,e){let n=!1,s=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let f=t[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let f=t[c];if(n){let u=f.POSITION!==void 0?e.getDependency("accessor",f.POSITION):i.attributes.position;o.push(u)}if(s){let u=f.NORMAL!==void 0?e.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(u)}if(r){let u=f.COLOR_0!==void 0?e.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function US(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function FS(i){let t,e=i.extensions&&i.extensions[Jt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Fd(e.attributes):t=i.indices+":"+Fd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Fd(i.targets[n]);return t}function Fd(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function ap(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function OS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var zS=new At,lp=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new IS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new qa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ka(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new To(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ur(r,a,s),os(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let o=e[s].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Jt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(As.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let o=Dd[s.type],a=Oo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new he(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Dd[s.type],c=Oo[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(d&&d!==f){let p=Math.floor(u/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,b=e.cache.get(v);b||(_=new c(a,p*d,s.count*d/h),b=new _o(_,d/h),e.cache.add(v,b)),m=new yo(b,l,u%d/h,g)}else a===null?_=new c(s.count*l):_=new c(a,u,s.count*l),m=new he(_,l,g);if(s.sparse!==void 0){let p=Dd.SCALAR,v=Oo[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,M=new v(o[1],b,s.sparse.count*p),S=new c(o[2],y,s.sparse.count*l);a!==null&&(m=new he(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,w=M.length;x<w;x++){let I=M[x];if(m.setX(I,S[x*l]),l>=2&&m.setY(I,S[x*l+1]),l>=3&&m.setZ(I,S[x*l+2]),l>=4&&m.setW(I,S[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let s=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=xg[u.magFilter]||ge,h.minFilter=xg[u.minFilter]||Si,h.wrapS=vg[u.wrapS]||Sn,h.wrapT=vg[u.wrapT]||Sn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==we&&h.minFilter!==ge,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=s.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(e.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(d,g){e.parse(u,d,g)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(d,g){let _=d;e.isImageBitmapLoader===!0&&(_=function(m){let p=new We(m);p.needsUpdate=!0,d(p)}),e.load(As.resolveURL(u,r.path),_,void 0,g)})})}let f=h.then(function(u){return c===!0&&a.revokeObjectURL(l),os(u,o),u.userData.mimeType=o.mimeType||OS(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=f,f}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Jt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Jt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Jt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new bo,Gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new So,Gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Pe}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],o,a={},l=r.extensions||{},c=[];if(l[Jt.KHR_MATERIALS_UNLIT]){let f=s[Jt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,e))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new Et(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],bn),a.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",f.baseColorTexture,Ne)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Ue);let h=r.alphaMode||Ud.OPAQUE;if(h===Ud.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ud.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ri&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new pt(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==ri&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ri){let f=r.emissiveFactor;a.emissive=new Et().setRGB(f[0],f[1],f[2],bn)}return r.emissiveTexture!==void 0&&o!==ri&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Ne)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),os(f,r),e.associations.set(f,{materials:t}),r.extensions&&Ur(s,f,r),f})}createUniqueName(t){let e=ye.sanitizeNodeName(t||"");if(this.nodeNamesUsed.has(e)){let n=this.nodeNamesUsed.get(e)+1;return this.nodeNamesUsed.set(e,n),e+"_"+n}else return this.nodeNamesUsed.set(e,0),e}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Jt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return _g(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],h=FS(c),f=s[h];if(f)o.push(f.promise);else{let u;c.extensions&&c.extensions[Jt.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=_g(new ee,c,e),c.mode===wi.TRIANGLE_STRIP?u=u.then(d=>Nd(d,sl)):c.mode===wi.TRIANGLE_FAN&&(u=u.then(d=>Nd(d,Po))),s[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?NS(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let d=0,g=h.length;d<g;d++){let _=h[d],m=o[d],p,v=c[d];if(m.mode===wi.TRIANGLES||m.mode===wi.TRIANGLE_STRIP||m.mode===wi.TRIANGLE_FAN||m.mode===void 0){let b=r.isSkinnedMesh===!0,y=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");b&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=b&&y?new Ea(_,v):new ie(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===wi.LINES)p=new Ra(_,v);else if(m.mode===wi.LINE_STRIP)p=new Tr(_,v);else if(m.mode===wi.LINE_LOOP)p=new Ca(_,v);else if(m.mode===wi.POINTS)p=new Ia(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&US(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),os(p,r),m.extensions&&Ur(s,p,m),e.assignFinalMaterial(p),f.push(p)}for(let d=0,g=f.length;d<g;d++)e.associations.set(f[d],{meshes:t,primitives:d});if(f.length===1)return r.extensions&&Ur(s,f[0],r),f[0];let u=new en;r.extensions&&Ur(s,u,r),e.associations.set(u,{meshes:t});for(let d=0,g=f.length;d<g;d++)u.add(f[d]);return u})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ge(zh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new yi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),os(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let f=o[c];if(f){a.push(f);let u=new At;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Aa(a,l)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let d=s.channels[f],g=s.samplers[d.sampler],_=d.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],g=f[2],_=f[3],m=f[4],p=[];for(let b=0,y=u.length;b<y;b++){let M=u[b],S=d[b],x=g[b],w=_[b],I=m[b];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let E=n._createAnimationTracks(M,S,x,w,I);if(E)for(let C=0;C<E.length;C++)p.push(E[C])}let v=new Wa(r,void 0,p);return os(v,s),v})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,zS)});for(let d=0,g=f.length;d<g;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){let d=h.userData.pivot,g=f[0];h.pivot=new D().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Mo:c.length>1?h=new en:c.length===1?h=c[0]:h=new De,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=o),os(h,r),r.extensions&&Ur(n,h,r),r.matrix!==void 0){let f=new At;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new en;n.name&&(r.name=s.createUniqueName(n.name)),os(r,n),n.extensions&&Ur(e,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,f=l.length;h<f;h++){let u=l[h];u.parent!==null?r.add(pg(u)):r.add(u)}let c=h=>{let f=new Map;for(let[u,d]of s.associations)(u instanceof Gn||u instanceof We)&&f.set(u,d);return h.traverse(u=>{let d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(t,e,n,s,r){let o=[],a=t.name?t.name:t.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Qs[r.path]===Qs.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(a);let h;switch(Qs[r.path]){case Qs.weights:h=ws;break;case Qs.rotation:h=Ts;break;case Qs.translation:case Qs.scale:h=$s;break;default:n.itemSize===1?h=ws:h=$s;break}let f=s.interpolation!==void 0?LS[s.interpolation]:Mr,u=this._getArrayFromAccessor(n);for(let d=0,g=l.length;d<g;d++){let _=new h(l[d]+"."+Qs[r.path],e.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=ap(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof Ts?rp:Qh;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function BS(i,t,e){let n=t.attributes,s=new si;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let h=ap(Oo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let u=e.json.accessors[f.POSITION],d=u.min,g=u.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),u.normalized){let _=ap(Oo[u.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new $n;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function _g(i,t,e){let n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=op[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){let o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return Zt.workingColorSpace!==bn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Zt.workingColorSpace}" not supported.`),os(i,t),BS(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?DS(i,t.targets,e):i})}var tu=i=>window.KR_FILES&&window.KR_FILES[i]||"./assets/"+i,fl={n:0,d:0,cb:null,add(i){return this.n++,i.then(t=>(this.d++,this.cb?.(this.d/this.n),t))}},kS=i=>{let t=atob(i.slice(i.indexOf(",")+1)),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer},eu=i=>fl.add((async()=>{let t=tu(i);if(t.startsWith("data:"))return kS(t);let e=await fetch(t);if(!e.ok)throw new Error(i+" "+e.status);return e.arrayBuffer()})()),Le={};function zi(i,{srgb:t=!0,rep:e=!0,aniso:n=8,mip:s=!0}={}){return fl.add(new Promise((r,o)=>{let a=new Image;a.onload=()=>{let l=new We(a);t&&(l.colorSpace=Ne),e&&(l.wrapS=l.wrapT=Sn),l.anisotropy=n,s||(l.generateMipmaps=!1,l.minFilter=ge),l.needsUpdate=!0,Le[i]=l,r(l)},a.onerror=()=>o(new Error("texture "+i)),a.src=tu("tex/"+i+".webp")}))}async function nu(i){let t=await eu(i);return new Promise((e,n)=>new Jh().parse(t,"",s=>e(s.scene),n))}var cp=["low","medium","high"],Mg={low:{msaa:0,dpr:1,pix:115e4,refl:.34,shadow:1024,shadowFar:95,farEvery:3,veg:.5,sim:256,shafts:!1},medium:{msaa:2,dpr:1,pix:21e5,refl:.42,shadow:1536,shadowFar:125,farEvery:2,veg:.8,sim:384,shafts:!0},high:{msaa:2,dpr:1.35,pix:37e5,refl:.5,shadow:2048,shadowFar:150,farEvery:2,veg:1,sim:512,shafts:!0}},oe={level:"high",...Mg.high},pl=(()=>{try{let i=document.createElement("canvas").getContext("webgl2"),t=i.getExtension("WEBGL_debug_renderer_info"),e=String(t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER));return i.getExtension("WEBGL_lose_context")?.loseContext(),e}catch{return""}})(),up=/SwiftShader|Basic Render|llvmpipe|softpipe/i.test(pl),Sg=()=>(/ANGLE \([^,]*, ([^,]*?)( \(0x[0-9A-F]+\))?( Direct3D.*)?(,|\)$)/i.exec(pl)?.[1]||pl).replace(/\((R|TM)\)/gi,"").trim();function fp(){return up||/Mali|Adreno|PowerVR|Apple GPU|HD Graphics|UHD/i.test(pl)?"low":/Intel|Iris|Vega|Radeon\(TM\) Graphics|Radeon Graphics|Radeon\(TM\) \d{3}M|MX\d{3}|GTX 9|GTX 10[0-5]/i.test(pl)?"medium":"high"}function au(i){Object.assign(oe,{level:i},Mg[i])}var dn={view:1,mirror:2,sun:3},Oe={dir:new D(.6,.56,.57).normalize(),color:new Et(1,.8,.54),E:7.6},tr={color:new Et(.62,.66,.66),sun:new Et(1.02,.82,.55),density:.0029},bg=.134,$e={value:0},ml={value:1},iu={lo:{value:new D(.16,.18,.12)},hi:{value:new D(.36,.42,.46)}},zr={uExp:{value:1.02},uSat:{value:1.13},uTint:{value:new D(1,1,1)},uShaft:{value:new D(1,.74,.42)},uFlash:{value:0}},Br={uFogSun:{value:tr.sun},uFogC:{value:tr.color},uFogD:{value:tr.density},uSunDir:{value:Oe.dir},uSunCol:{value:new D(Oe.color.r,Oe.color.g,Oe.color.b).multiplyScalar(Oe.E)}},fn=null;function wg(i){fn=i,Oe.dir.set(...i.sun).normalize(),Oe.color.setRGB(...i.light),Oe.E=i.E,tr.color.setRGB(...i.fog),tr.sun.setRGB(...i.light).multiplyScalar(i.E*bg),tr.density=Br.uFogD.value=i.density,Br.uSunCol.value.set(...i.light).multiplyScalar(i.E),iu.lo.value.set(...i.hemi[0]),iu.hi.value.set(...i.hemi[1]),zr.uExp.value=i.exp||1.02,zr.uSat.value=i.sat||1.13,zr.uTint.value.set(...i.tint||[1,1,1]),zr.uShaft.value.set(...i.shaft||[1,.74,.42]),ml.value=i.wind||1}Yt.fog_fragment=`#ifdef USE_FOG
  float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
  vec3 fogC = fogColor;
  #if (defined(STANDARD) || defined(LAMBERT)) && NUM_SUN_LIGHTS > 0
    fogC = mix(fogColor, sunLights[0].color * ${bg}, pow(max(dot(normalize(-vViewPosition), sunLights[0].direction), 0.0), 5.0) * 0.6);
  #endif
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogC, fogFactor );
#endif`;var Tg=new ee;Tg.setAttribute("position",new bt([-1,-1,0,3,-1,0,-1,3,0],3));var HS="varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",Fr=(i,t)=>new Xe({vertexShader:HS,fragmentShader:i,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),Eg=new br,dp=new ie(Tg),VS=new Er;dp.frustumCulled=!1;Eg.add(dp);function Or(i,t,e){dp.material=t,i.setRenderTarget(e),i.render(Eg,VS)}var GS=`varying vec2 vUv; uniform sampler2D t; uniform vec2 px, us; uniform float th;
void main(){ vec2 m = us - px * .5, q = vUv * us; vec3 c = texture2D(t, min(q, m)).rgb * .25; for (int i = 0; i < 4; i++) { vec2 o = vec2(i < 2 ? -1. : 1., (i == 0 || i == 2) ? -1. : 1.); c += texture2D(t, min(q + o * px, m)).rgb * .1875; }
 if (th > 0.) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(th, th * 2.2, l); c = min(c, vec3(24.)); } gl_FragColor = vec4(c, 1.); }`,WS="varying vec2 vUv; uniform sampler2D t, a; uniform vec2 px; void main(){ vec3 c = vec3(0.); for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) { float w = (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); c += texture2D(t, vUv + vec2(float(x), float(y)) * px).rgb * w; } gl_FragColor = vec4(c / 16. + texture2D(a, vUv).rgb, 1.); }",qS=`varying vec2 vUv; uniform sampler2D t; uniform vec2 sun, us; uniform float k, asp;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){ vec2 d = (sun - vUv) / 26.; vec2 u = vUv + d * h(vUv * 517.); float a = 0., w = 1., s = 0.; for (int i = 0; i < 26; i++) { vec4 c = textureLod(t, clamp(u, 0.002, .998) * us, 0.); vec2 e = (u - sun) * vec2(asp, 1.); a += (1. - clamp(c.a, 0., 1.)) * w * exp(-dot(e, e) * 5.); s += w; w *= .955; u += d; } gl_FragColor = vec4(vec3(a / s * k), 1.); }`,XS=`varying vec2 vUv; uniform sampler2D t, tB, tS; uniform float uT, uSpeed, uFlash, uFade, asp, uExp, uSat; uniform vec3 uShaft, uTint; uniform vec2 us, px; vec2 U(vec2 u){ return clamp(u * us, px, us - px); }
vec3 aces(vec3 v){ v = mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777) * v; vec3 a = v * (v + .0245786) - .000090537, b = v * (.983729 * v + .432951) + .238081; v = a / b; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602) * v, 0., 1.); }
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){ vec2 c = vUv - vec2(.5, .46); float r2 = dot(c * vec2(asp * .6, 1.), c * vec2(asp * .6, 1.)); vec3 col;
 if (uSpeed > .01) { col = vec3(0.); float j = h(vUv * 911.), amt = uSpeed * smoothstep(.06, .5, r2) * .085; for (int i = 0; i < 8; i++) col += textureLod(t, U(vUv - c * amt * (float(i) + j) / 8.), 0.).rgb; col /= 8.; } else col = texture2D(t, U(vUv)).rgb;
 col += texture2D(tB, vUv).rgb * .055 + texture2D(tS, vUv).rgb * uShaft;
 col *= uTint * (uExp + uFlash); col = aces(col); col = pow(col, vec3(1. / 2.2)); float l = dot(col, vec3(.2126, .7152, .0722));
 col = mix(vec3(l), col, uSat - .12 * smoothstep(.6, 1., l)); col = mix(col, col * col * (3. - 2. * col), .30);
 col += vec3(-.006, .004, .012) * (1. - smoothstep(0., .35, l)) + vec3(.016, .006, -.014) * smoothstep(.4, .9, l);
 col *= 1. - .30 * smoothstep(.18, .62, r2); col += (h(vUv * 733. + fract(uT) * 57.) - .5) * .014; gl_FragColor = vec4(clamp(col, 0., 1.) * uFade, 1.); }`,YS=`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float sh; float L(vec3 c){ return dot(c, vec3(.299, .587, .114)); }
void main(){ vec3 m = texture2D(t, vUv).rgb; vec3 k0 = texture2D(t, vUv + vec2(-1., -1.) * px).rgb, k1 = texture2D(t, vUv + vec2(1., -1.) * px).rgb, k2 = texture2D(t, vUv + vec2(-1., 1.) * px).rgb, k3 = texture2D(t, vUv + px).rgb; float a = L(k0), b = L(k1), c = L(k2), d = L(k3), e = L(m), lo = min(e, min(min(a, b), min(c, d))), hi = max(e, max(max(a, b), max(c, d))); if (hi - lo < max(.03, hi * .10)) { gl_FragColor = vec4(clamp(m + (m - (k0 + k1 + k2 + k3) * .25) * sh * 1.6, 0., 1.), 1.); return; }
 vec2 g = vec2(-((a + b) - (c + d)), (a + c) - (b + d)); float r = max((a + b + c + d) * .03125, .0078125), k = 1. / (min(abs(g.x), abs(g.y)) + r); g = clamp(g * k, -8., 8.) * px; vec3 A = .5 * (texture2D(t, vUv + g * (1. / 3. - .5)).rgb + texture2D(t, vUv + g * (2. / 3. - .5)).rgb), B = A * .5 + .25 * (texture2D(t, vUv - g * .5).rgb + texture2D(t, vUv + g * .5).rgb); float l = L(B); vec3 o = l < lo || l > hi ? A : B; o += (o - (k0 + k1 + k2 + k3) * .25) * sh; gl_FragColor = vec4(clamp(o, 0., 1.), 1.); }`,su=class{constructor(t){let e=this.r=new Wh({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});e.toneMapping=Mi,e.shadowMap.enabled=!0,e.shadowMap.type=Rr,e.info.autoReset=!1,e.outputColorSpace=bn,this.canvas=t,this.scale=1,this.n=0,this.rc=new Ge,this.rf=1,this.rvp=new At,this.clip=[new Xn(new D(0,1,0),.06)],this.no=[new Xn(new D(0,1,0),1e6)];let n=()=>({value:null}),s=(r=0)=>({value:new pt(r,r)});this.down=Fr(GS,{t:n(),px:s(),us:s(1),th:{value:0}}),this.up=Fr(WS,{t:n(),a:n(),px:s()}),this.shaft=Fr(qS,{t:n(),sun:s(),us:s(1),k:{value:0},asp:{value:1}}),this.fx=Fr(YS,{t:n(),px:s(),sh:{value:.1}}),this.fin=Fr(XS,{t:n(),tB:n(),tS:n(),us:s(1),px:s(),uT:$e,uSpeed:{value:0},uFade:{value:1},asp:{value:1},...zr}),e.clippingPlanes=this.no,this.w=this.h=0,this.v=new D,this.f=new D,this.last=new D(1e6,0,0),this.timer=new hp(e.getContext())}resize(t=1){let e=Math.max(2,this.canvas.clientWidth),n=Math.max(2,this.canvas.clientHeight),s=Math.min(devicePixelRatio||1,oe.dpr,Math.sqrt(oe.pix/(e*n))),r=Math.round(e*s),o=Math.floor(n*s/t);if(this.views=t,r===this.w&&o===this.h&&this.ms===oe.msaa&&this.rq===oe.refl*this.rf)return!1;this.rf=t>1?.75:1,this.w=r,this.h=o,this.ms=oe.msaa,this.rq=oe.refl*this.rf,this.r.setPixelRatio(1),this.r.setSize(r,o*t,!1);for(let l of[this.sceneRT,this.reflRT,this.shRT,this.ldr,...this.bl||[],...this.bu||[]])l?.dispose();let a={type:Ye,depthBuffer:!1};this.sceneRT=new He(r,o,{type:Ye,samples:oe.msaa}),this.reflRT=new He(Math.round(r*this.rq),Math.round(o*this.rq),{type:Ye,samples:0}),this.ldr=new He(r,o,{depthBuffer:!1}),this.shRT=new He(r>>2,o>>2,a),this.bl=[],this.bu=[];for(let l=0;l<5;l++){let c=Math.max(2,r>>l+1),h=Math.max(2,o>>l+1);this.bl.push(new He(c,h,a)),this.bu.push(new He(c,h,a))}return!0}render(t,e,n,s,r=0){let o=this.r,a=this.views||1;r||(o.info.reset(),this.timer.begin(),this.n++),e.layers.enable(dn.view),t.matrixWorldAutoUpdate=!1,t.updateMatrixWorld();let l=this.rc,c=this.v;l.copy(e,!1),l.layers.set(0),l.layers.enable(dn.mirror),e.updateMatrixWorld(),l.position.set(e.position.x,-e.position.y,e.position.z);let h=this.f.copy(e.getWorldDirection(c));l.up.set(0,1,0),l.lookAt(l.position.x+h.x,l.position.y-h.y,l.position.z+h.z),s.roll&&l.rotateZ(-s.roll),l.updateMatrixWorld(),l.projectionMatrix.copy(e.projectionMatrix),l.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.rvp.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),n.group.visible=!1,s.refl?.(!0),o.shadowMap.autoUpdate=!1,o.clippingPlanes=this.clip,o.setRenderTarget(this.reflRT),o.clear(),o.render(t,l),o.clippingPlanes=this.no,o.shadowMap.autoUpdate=!0,s.refl?.(!1),n.group.visible=!0;let f=this.sun?.shadow;if(f){let C=this.last.distanceToSquared(e.position)>16;this.last.copy(e.position),f.skip=a===1&&!!f.map&&!C&&this.shQ===oe.shadow&&this.n%oe.farEvery!==0,this.shQ=oe.shadow,f.mapSize.set(oe.shadow,oe.shadow),f.camera.far=a>1?Math.min(75,oe.shadowFar):oe.shadowFar,f.map&&(f.map.scissor.set(0,0,oe.shadow,oe.shadow),f.map.scissorTest=f.skip),f.one=f.skip}let u=Math.max(2,Math.round(this.w*this.scale)),d=Math.max(2,Math.round(this.h*this.scale)),g=u/this.w,_=d/this.h;if(this.sceneRT.viewport.set(0,0,u,d),this.sceneRT.scissor.set(0,0,u,d),this.sceneRT.scissorTest=!0,n.frame(this,e),o.setRenderTarget(this.sceneRT),o.setClearColor(0,1),o.clear(),o.render(t,e),f)for(let C of f.swap)C[0].geometry=C[1];let m=this.down.uniforms,p=this.bl,v=this.sceneRT,b=this.w,y=this.h;for(let C=0;C<5;C++)m.t.value=v.texture,m.px.value.set(1/b,1/y),m.th.value=C?0:1.25,C?m.us.value.set(1,1):m.us.value.set(g,_),Or(o,this.down,p[C]),v=p[C],b=p[C].width,y=p[C].height;let M=this.up.uniforms,S=p[4];for(let C=3;C>=0;C--)M.t.value=S.texture,M.a.value=p[C].texture,M.px.value.set(1/S.width,1/S.height),Or(o,this.up,this.bu[C]),S=this.bu[C];let x=this.shaft.uniforms;c.copy(Oe.dir).multiplyScalar(500).add(e.position).project(e);let w=h.dot(Oe.dir),I=oe.shafts&&fn.rays!==0?Math.max(0,Math.min(1,(w-.15)*2)):0;x.t.value=this.sceneRT.texture,x.us.value.set(g,_),x.sun.value.set(c.x*.5+.5,c.y*.5+.5),x.k.value=I*.3*(fn.rays??1),x.asp.value=this.w/this.h,I>0?Or(o,this.shaft,this.shRT):(o.setRenderTarget(this.shRT),o.setClearColor(0,1),o.clear());let E=this.fin.uniforms;E.t.value=this.sceneRT.texture,E.us.value.set(g,_),E.px.value.set(.5/this.w,.5/this.h),E.tB.value=this.bu[0].texture,E.tS.value=this.shRT.texture,E.asp.value=this.w/this.h,Or(o,this.fin,this.ldr),this.fx.uniforms.t.value=this.ldr.texture,this.fx.uniforms.px.value.set(1/this.w,1/this.h),this.fx.uniforms.sh.value=.1+.35*(1-this.scale);{let C=(a-1-r)*this.h;o.setViewport(0,C,this.w,this.h),o.setScissor(0,C,this.w,this.h),o.setScissorTest(a>1)}Or(o,this.fx,null),o.setScissorTest(!1),r===a-1&&this.timer.end()}},hp=class{constructor(t){this.gl=t,this.x=t.getExtension("EXT_disjoint_timer_query_webgl2"),this.q=[],this.free=[],this.open=null,this.sum=0,this.cnt=0}begin(){!this.x||this.q.length>5||(this.open=this.free.pop()||this.gl.createQuery(),this.gl.beginQuery(this.x.TIME_ELAPSED_EXT,this.open))}end(){this.open&&(this.gl.endQuery(this.x.TIME_ELAPSED_EXT),this.q.push(this.open),this.open=null),this.poll()}poll(){let t=this.gl;if(!this.x)return;let e=t.getParameter(this.x.GPU_DISJOINT_EXT);for(;this.q.length&&t.getQueryParameter(this.q[0],t.QUERY_RESULT_AVAILABLE);){let n=this.q.shift(),s=t.getQueryParameter(n,t.QUERY_RESULT);this.free.push(n),!e&&s>0&&s<5e8&&(this.sum+=s/1e6,this.cnt++)}}take(){let t=this.cnt>3?this.sum/this.cnt:0;return this.sum=this.cnt=0,t}},ru=class{constructor(t,e){this.p=t,this.setTier=e,this.auto=!0,this.reset(),this.fps=0,this.gpu=0,this.cpu=0,this.long=0}reset(){this.t=0,this.n=0,this.c=0,this.bad=0,this.good=0,this.hold=1,this.cap=1,this.capT=0,this.tried=0,this.dts=[]}frame(t,e,n){if(t>.25||(this.t+=t,this.n++,this.c+=e,this.dts.push(t),this.t<.5))return;let s=this.p,r=this.t,o=oe.level==="low"?.45:.55;this.dts.sort((_,m)=>_-m);let a=this.dts[this.dts.length>>1]*1e3,l=this.dts[Math.floor(this.dts.length*.98)]*1e3,c=this.gpu=s.timer.take(),h=this.cpu=this.c/this.n;if(this.fps=this.n/r,this.worst=l,this.t=this.n=this.c=0,this.dts.length=0,this.hold>0){this.hold-=r;return}this.base=Math.min(this.base||50,Math.max(4,a));let f=this.base>17.4&&this.base<21.5?this.base:16.7,u=!1,d=!1;if(c){let _=s.scale*Math.sqrt(f*.8/c),m=_-s.scale;Math.abs(m)>.035&&(s.scale=Math.min(1,Math.max(o,s.scale+Math.min(.05,Math.max(-.14,m))))),u=s.scale<=o+.07&&c>f*.92,d=s.scale>=.99&&c<f*.42&&h<7}else this.capT>0&&(this.capT-=r,this.capT<=0&&(this.cap=1)),a>f*1.22?(this.tried>0&&(this.cap=Math.max(o,s.scale-.06),this.capT=45),s.scale=Math.max(o,s.scale*.9),this.tried=0,this.steady=0,u=s.scale<=o+.07):(this.steady=(this.steady||0)+r,this.tried=Math.max(0,this.tried-r),this.steady>3&&s.scale<this.cap&&(s.scale=Math.min(this.cap,s.scale+.06),this.steady=0,this.tried=1.6),d=s.scale>=.99&&this.steady>6&&a<f*1.05&&h<6);h>11&&a>f*1.22&&(u=!0),this.bad=u?this.bad+r:0,this.good=d&&n?this.good+r:0;let g=cp.indexOf(oe.level);this.auto&&this.bad>1.6&&g>0?(this.top=g-1,this.setTier(cp[g-1]),s.scale=Math.min(1,s.scale+.15),this.reset()):this.auto&&this.good>3&&g<(this.top??2)&&(this.setTier(cp[g+1]),this.reset())}};function Ag(i,t,e,n){let s=fn.sky,r=s.w||512,o=r/2,a=new Uint16Array(e),l=(Math.atan2(Oe.dir.z,Oe.dir.x)/(2*Math.PI)+.5-s.sunU+2)%1,c=Math.round(l*r),h=ts.toHalfFloat,f=ts.fromHalfFloat,u=new Uint16Array(r*o*4),d=[.3,.33,.17],g=fn.up,_=s.bal||[1,1,1],m=fn.light;for(let w=0;w<o;w++){let I=(.5-(w+.5)/o)*Math.PI;for(let E=0;E<r;E++){let C=(w*r+E)*4,P=((o-1-w)*r+(E+c)%r)*4;for(let R=0;R<3;R++){let L=f(a[C+R])*_[R];if(I<0){let U=Math.min(1,-I/.1);L=L*(1-U)+U*d[R]*(Oe.E*Oe.dir.y*m[R]/Math.PI+g[R])*.8}u[P+R]=h(Math.min(L,14))}u[P+3]=h(1)}}let p=new Kn(u,r,o,nn,Ye);p.mapping=Lr,p.minFilter=p.magFilter=ge,p.wrapS=Sn,p.needsUpdate=!0;let v=new No(t),b=v.fromEquirectangular(p);i.environment=b.texture,i.environmentIntensity=fn.envI||1.05,v.dispose(),p.dispose();let y=new Zh(Oe.color,Oe.E);y.position.copy(Oe.dir),y.castShadow=!0,y.shadow.mapSize.set(oe.shadow,oe.shadow),y.shadow.camera.far=oe.shadowFar,y.shadow.bias=-4e-4,y.shadow.normalBias=.05,y.shadow.radius=1.6,i.add(y);{let w=y.shadow,I=w.updateMatrices.bind(w),E=w.getFrustum.bind(w),C={c:new yi,m:new At,f:new xi,v:new Wt};w.camera.layers.enable(dn.sun),w.farOnly=[],w.nearOnly=[],w.swap=[],w.getViewportCount=()=>w.one?1:2,w.updateMatrices=(P,R)=>{w.one=!1,w.skip&&(C.c.copy(w._cameras[1],!1),C.m.copy(w._matrices[1]),C.f.copy(w._frustums[1])),I(P,R),w.skip&&(w._cameras[1].copy(C.c,!1),w._matrices[1].copy(C.m),w._frustums[1].copy(C.f))},w.getFrustum=(P=0)=>{for(let R of w.farOnly)R.castShadow=P===1;for(let R of w.nearOnly)R.castShadow=P===0;for(let R of w.swap)R[0].geometry=P?R[2]:R[1];return E(P)}}i.fog=new wa(tr.color,tr.density);let M=n;M.wrapS=Sn,M.wrapT=Yn;let S=new Xe({side:Tn,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:M},roll:{value:l},...Br,uT:$e,uGain:{value:new D(...s.gain||[.95,1.5,1])},uSunG:{value:new D(...s.glow||[1.5,.95,.45])},uWarm:{value:s.warm??1},uHz:{value:s.haze??.92},uVH:{value:s.span||2048/1088}},vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * viewMatrix * vec4(position * 10. + cameraPosition, 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform sampler2D t; uniform float roll, uT; uniform vec3 uFogC, uFogSun, uSunDir, uGain, uSunG; uniform float uWarm, uHz, uVH;
    void main(){ vec3 n = normalize(d); float u = atan(n.z, n.x) * .15915494 + .5 - roll, v = acos(clamp(n.y, -1., 1.)) * .31830989 * uVH; float a = fract(u), b = fract(u + .5) - .5; vec2 dx = vec2(abs(dFdx(a)) < abs(dFdx(b)) ? dFdx(a) : dFdx(b), dFdx(v)), dy = vec2(abs(dFdy(a)) < abs(dFdy(b)) ? dFdy(a) : dFdy(b), dFdy(v));
      vec3 c = textureGrad(t, vec2(a, 1. - min(v, .999)), dx, dy).rgb; float l = dot(c, vec3(.3, .6, .1)); vec3 col = c * (uGain.x + uGain.y * l * l) * uGain.z; float sd = max(dot(n, uSunDir), 0.), e = max(n.y, 0.);
      float cloud = smoothstep(.30, .85, l); col = mix(col, col * vec3(.80, .96, 1.16), (1. - cloud) * .55 * uWarm); col *= mix(vec3(1.), vec3(1.16, 1.0, .82), cloud * .8 * uWarm);
      col += uSunG * (pow(sd, 9.) * .20 + pow(sd, 90.) * 1.3 + smoothstep(.9994, .9998, sd) * 30.);
      vec3 hz = mix(uFogC, uFogSun, pow(max(dot(normalize(vec3(n.x, 0., n.z)), normalize(vec3(uSunDir.x, 0., uSunDir.z))), 0.), 3.) * .6); col = mix(col, hz, exp(-e * 10.) * uHz); gl_FragColor = vec4(col, 0.); }`}),x=new ie(new wn(1,40,24),S);return x.frustumCulled=!1,x.renderOrder=900,i.add(x),{sun:y,dome:x,dispose(){b.dispose(),y.shadow.map?.dispose(),y.shadow.map=null}}}var $S={rooftile:[.78,1.2],laterite:[.9,1.1],plaster:[.85,.5],concrete:[.85,.8],darkwood:[.42,.7],plank:[.8,.8],thatch:[.8,1.1],cadjan:[.9,1],bark_palm:[.95,1]},dl={};function as(i,t={}){let e=i+JSON.stringify(t);if(dl[e])return dl[e];let n=$S[i],s={vertexColors:!0,roughness:n?n[0]:.7,metalness:0,...t},r;if(n&&(s.map=Le[i],s.normalMap=Le[i+"_n"],s.normalScale=new pt(n[1],n[1])),i==="brass"&&Object.assign(s,{color:16758344,metalness:.92,roughness:.3}),i==="cloth"&&Object.assign(s,{roughness:.9,side:Ue}),i==="team"&&Object.assign(s,{roughness:.5}),i==="net"&&Object.assign(s,{map:KS(),alphaTest:.35,side:Ue,roughness:1,vertexColors:!1}),i==="sign"&&(s.map=ZS()),i==="banner"&&(s.map=QS(),s.roughness=.9),i==="glow")return r=new ri({vertexColors:!0,toneMapped:!1}),r.color.setScalar(2.4),r.name=i,dl[e]=r;if(i==="neon")return r=new ri({map:JS(),toneMapped:!1}),r.color.setScalar(1.9),r.name=i,dl[e]=r;if(i==="tower"){let[o,a]=jS();Object.assign(s,{map:o,emissiveMap:a,emissive:new Et(1.25,1.25,1.25),roughness:.6})}return r=new Pe(s),r.name=i,dl[e]=r}var zo=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new La(n);return s.colorSpace=Ne,s.anisotropy=8,s};var ou=(i,t=800)=>`${t} ${i}px "Baloo Chettan 2", sans-serif`;function KS(){let i=zo(64,64,t=>{t.clearRect(0,0,64,64),t.strokeStyle="rgba(40,90,80,1)",t.lineWidth=9,t.beginPath(),t.moveTo(0,0),t.lineTo(64,64),t.moveTo(64,0),t.lineTo(0,64),t.stroke()});return i.wrapS=i.wrapT=Sn,i}function ZS(){return zo(1024,202,(i,t,e)=>{i.fillStyle="#0f5d3a",i.fillRect(0,0,t,e),i.strokeStyle="#f7d046",i.lineWidth=10,i.strokeRect(12,12,t-24,e-24),i.textAlign="center",i.fillStyle="#fff3cf",i.font=ou(92),i.fillText("\u0D1A\u0D3E\u0D2F\u0D15\u0D4D\u0D15\u0D1F",t*.32,132),i.fillStyle="#f7d046",i.font=ou(76,700),i.fillText("TEA SHOP",t*.73,126)})}function JS(){return zo(1024,512,(i,t,e)=>{i.fillStyle="#05070b",i.fillRect(0,0,t,e),i.textAlign="center",[["MARINE DRIVE","#ff5fa8"],["\u0D15\u0D4A\u0D1A\u0D4D\u0D1A\u0D3F \u0D15\u0D3E\u0D2F\u0D7D","#5fe0ff"],["HOTEL KAYAL","#ffc34a"],["\u0D35\u0D33\u0D4D\u0D33\u0D02\u0D15\u0D33\u0D3F  2026","#7dff8a"]].forEach(([n,s],r)=>{i.fillStyle=i.shadowColor=s,i.shadowBlur=16,i.font=ou(92),i.fillText(n,t/2,r*128+96,t-60)})})}function jS(){let o=5,a=()=>(o=o*16807%2147483647)/2147483647,l=Array.from({length:512},()=>a()<.42?["#ffd9a0","#ffe9c4","#ffc77a","#e6efff"][Math.floor(a()*4)]:null),c=d=>(d.wrapS=d.wrapT=Sn,d),h=(d,g)=>{for(let _=0;_<32;_++)for(let m=0;m<16;m++)g(m*64,_*64,l[_*16+m])},f=zo(1024,2048,d=>{d.fillStyle="#c9c4b8",d.fillRect(0,0,1024,2048),h(d,(g,_)=>{d.fillStyle="#20262e",d.fillRect(g+12,_+14,40,34),d.fillStyle="#efece2",d.fillRect(g+4,_+64-14,56,5),d.fillStyle="#8f8a80",d.fillRect(g,_+64-3,64,3)})}),u=zo(1024,2048,d=>{d.fillStyle="#000",d.fillRect(0,0,1024,2048),h(d,(g,_,m)=>{m&&(d.globalAlpha=.35+a()*.65,d.fillStyle=m,d.fillRect(g+12,_+14,40,34),d.globalAlpha=1,d.fillStyle="#000",d.fillRect(g+64/2-1.5,_+14,3,34),a()<.4&&(d.fillStyle="rgba(0,0,0,.55)",d.fillRect(g+12,_+14,40*(.3+a()*.5),34)))})});return[c(f),c(u)]}function QS(){return zo(2048,180,(i,t,e)=>{i.fillStyle="#b3161c",i.fillRect(0,0,t,e),i.fillStyle="#f6c343",i.fillRect(0,0,t,14),i.fillRect(0,e-14,t,14),i.textAlign="center",i.fillStyle="#fff4d2",i.font=ou(112),i.fillText("\u0D35\u0D33\u0D4D\u0D33\u0D02\u0D15\u0D33\u0D3F",t*.26,128),i.fillText("KAYAL RUSH",t*.66,128),i.fillStyle="#f6c343";for(let n of[.09,.44,.88]){i.beginPath();for(let s=0;s<16;s++){let r=s*Math.PI/8,o=s%2?22:46;i.lineTo(t*n+Math.cos(r)*o,e/2+Math.sin(r)*o)}i.fill()}})}function Bo(i,{sway:t=.1,trans:e=1,cutoff:n=.42,bump:s=.5,tint:r=[1,1,1],inst:o=!0,rough:a=.88,lite:l=!1}={}){let c={map:Le["v_"+i],alphaTest:n,side:Ue,vertexColors:!0},h=l?new Va(c):new Pe({...c,roughness:a,envMapIntensity:.72});h.color.setRGB(...r);let f=Le["v_"+i+"_n"];return h.onBeforeCompile=u=>{Object.assign(u.uniforms,{uTime:$e,uWind:ml,tLeafN:{value:f},uHLo:iu.lo,uHHi:iu.hi}),u.vertexShader=`uniform float uTime, uWind; attribute float aSway;
`+u.vertexShader.replace("#include <begin_vertex>",lu(t)),u.fragmentShader=`uniform sampler2D tLeafN; uniform vec3 uHLo, uHHi;
`+u.fragmentShader.replace("#include <normal_fragment_begin>",`vec3 normal = normalize(vNormal); { vec3 ln = texture2D(tLeafN, vMapUv).xyz * 2. - 1.; normal = normalize(normal + vec3(ln.xy, 0.) * ${s.toFixed(2)}); } vec3 nonPerturbedNormal = normal;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      { float back = max(dot(-geometryViewDir, sunLights[0].direction), 0.), wrap = max(dot(-normal, sunLights[0].direction) * .6 + .4, 0.); reflectedLight.directDiffuse += directLight.color * diffuseColor.rgb * vec3(1.25, 1.25, .42) * (.085 * wrap + .20 * pow(back, 3.)) * ${e.toFixed(2)}; ${l?"float up = (vec4(normal, 0.) * viewMatrix).y * .5 + .5; reflectedLight.indirectDiffuse += diffuseColor.rgb * mix(uHLo, uHHi, up);":""} }`)},h.customProgramCacheKey=()=>"leaf"+t+e+s+l,h}var lu=i=>`vec3 transformed = vec3(position);
  #ifdef USE_INSTANCING
   vec2 wp = instanceMatrix[3].xz;
  #else
   vec2 wp = position.xz;
  #endif
  { float g = sin(uTime * .9 + wp.x * .06 + wp.y * .05) * .5 + .5, f = sin(uTime * 2.3 + wp.x * .7 + wp.y * .5 + position.x * 1.7 + position.y) , f2 = sin(uTime * 3.1 + position.z * 2.1 + wp.x); float a = aSway * aSway * ${i.toFixed(3)} * uWind; transformed += vec3(.9 * g + .45 * f, -.25 * g + .3 * f2, .55 * g + .4 * f2) * a; }`;function gl(i,t,e=.42){let n=new Ys({depthPacking:Fh,map:Le["v_"+i],alphaTest:e,side:Ue});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,{uTime:$e,uWind:ml}),s.vertexShader=`uniform float uTime, uWind; attribute float aSway;
`+s.vertexShader.replace("#include <begin_vertex>",lu(t))},n.customProgramCacheKey=()=>"leafd"+t,n}var Ee=[{id:"alappuzha",env:{sky:{pic:"sky",bin:"sky",sunU:.5947,bal:[1.1,1,.92]},sun:[.6,.56,.57],light:[1,.8,.54],E:7.6,fog:[.62,.66,.66],density:.0029,hemi:[[.16,.18,.12],[.36,.42,.46]],up:[.62,.66,.74],water:[.04,.098,.058],amb:[.62,.72,.8]},name:"Alappuzha",place:"Punnamada Lake",when:"Bright afternoon",seed:11,cp:[[0,0,46],[-3,70,36],[-16,135,25],[-52,192,19],[-100,232,18],[-136,284,18.5],[-138,346,18.5],[-106,398,20],[-54,430,24],[6,458,36],[56,506,54],[78,570,58],[62,634,38],[20,682,22],[-28,716,19],[-58,764,19],[-50,822,21],[-6,866,26],[54,896,34],[120,910,34],[186,890,26],[226,840,20],[226,776,18],[196,720,18],[190,660,19],[222,606,20],[262,556,22],[276,494,26],[252,434,30],[206,388,26],[174,336,20],[180,276,18],[214,222,19],[226,158,24],[204,92,34],[184,24,46],[170,-50,54],[130,-118,56],[66,-146,54],[16,-112,50],[0,-56,48]],islands:[{x:71,z:566,a:8,b:21,r:.16},{x:178,z:-26,a:6,b:17,r:.12}],walls:[[-78,72,1],[-60,50,-1],[206,332,-1],[216,318,1],[352,428,1],[884,1002,-1],[900,985,1],[1500,1590,1],[1510,1580,-1],[2010,2120,-1]],paddy:[{s0:418,s1:575,side:-1,d0:13,d1:80},{s0:1160,s1:1300,side:1,d0:14,d1:74},{s0:1700,s1:1850,side:-1,d0:14,d1:74}],ramps:[[196,.3],[560,-.22],[1040,.1],[1430,0],[1880,.15]],bridges:[262,996,1545],mix:["hyacinth","logs","canoe","stakes","logs","coconuts","hyacinth","canoe","ducks"],houseboats:[[668,.52,1.5],[2060,-.5,1.5]],lapT:150},{id:"aranmula",name:"Aranmula",place:"Pampa River",when:"Sunrise",seed:23,lapT:140,env:{sky:{pic:"sky_dawn",bin:"sky_dawn",w:256,sunU:.5,gain:[1,0,2.05],warm:0,haze:.74,glow:[1.6,.95,.42]},sun:[.42,.235,.875],light:[1,.7,.4],E:6.6,fog:[.74,.66,.6],density:.0036,hemi:[[.17,.17,.12],[.44,.42,.44]],up:[.72,.64,.66],water:[.05,.088,.056],amb:[.8,.72,.74],envI:1.1,exp:1,sat:1.16,shaft:[1.1,.74,.4],rays:1.5,clear:.62},cp:[[0,0,60],[4,90,60],[-10,180,54],[-50,262,46],[-92,344,42],[-96,436,44],[-52,520,50],[10,588,54],[44,668,50],[28,752,42],[-30,812,34],[-104,838,28],[-182,826,26],[-240,776,27],[-262,700,30],[-240,620,32],[-200,548,28],[-206,470,24],[-250,404,24],[-292,332,26],[-286,250,30],[-236,184,32],[-186,112,30],[-190,30,28],[-222,-48,28],[-206,-128,32],[-140,-176,40],[-62,-172,50],[-14,-96,58]],islands:[{x:-90,z:404,a:6,b:24,r:-.1}],bank:{h:1.7,run:8,rise:15,from:34,to:170},margin:185,walls:[[60,104,1]],mounds:[[82,1,36,24,9,5.9]],paddy:[],ramps:[[330,.3],[820,-.3],[1330,.1],[1900,0],[2350,.15]],bridges:[1180],mix:["logs","canoe","coconuts","logs","hyacinth","stakes","ducks","canoe"],houseboats:[],gap:[25,34],flora:{palm:.62,tree:2.6,banana:1.6,areca:2.2,reed:.8,hya:0,palms:["palmA","palmD","palmE","palmC"],trees:["mango","jack","rain","jack","mango"],far:["jack","rain","mango","palmD"]}},{id:"kasaragod",name:"Kasaragod",place:"Thejaswini River",when:"Monsoon rain",seed:37,lapT:148,env:{sky:{pic:"sky_monsoon",bin:"sky_monsoon",w:256,sunU:.5,gain:[1,0,1.45],warm:0,haze:.85,glow:[0,0,0]},sun:[-.35,.74,.57],light:[.86,.95,1],E:1.9,fog:[.5,.56,.59],density:.0056,hemi:[[.17,.2,.15],[.46,.54,.56]],up:[.62,.7,.74],water:[.07,.098,.06],amb:[.6,.68,.73],envI:1.25,exp:1.12,sat:1.18,tint:[.97,1,1.02],rays:0,rain:1,wind:2.2,clear:1.25,thunder:1},cp:[[0,0,52],[0,80,50],[24,160,40],[78,220,28],[140,262,20],[176,326,17],[150,392,17],[92,430,18],[66,494,19],[104,556,19],[170,590,20],[226,642,24],[232,716,30],[184,778,38],[110,806,46],[30,798,48],[-44,760,40],[-86,694,28],[-84,620,20],[-128,562,17],[-192,536,17],[-222,472,17],[-186,408,18],[-124,372,18],[-108,306,19],[-150,250,20],[-206,204,22],[-222,132,26],[-188,62,30],[-196,-14,32],[-180,-96,38],[-118,-146,46],[-46,-130,52],[-8,-66,53]],islands:[{x:70,z:806,a:8,b:22,r:1.5}],bank:{h:.5,run:3,rise:26,from:46,to:170},margin:185,walls:[[-60,60,-1],[1290,1370,1]],paddy:[{s0:2060,s1:2190,side:1,d0:13,d1:40}],ramps:[[210,.25],[760,0],[1330,-.3],[1800,.1],[2420,.2]],bridges:[1130],mix:["logs","logs","hyacinth","stakes","canoe","logs","coconuts","hyacinth"],houseboats:[],gap:[24,32],flora:{palm:.9,tree:1.5,reed:1.2,hya:1,mangrove:1,trees:["jack","rain","mango"],far:["palmA","palmD","jack","rain","mango"]}},{id:"kochi",name:"Kochi",place:"Marine Drive",when:"Night",seed:41,lapT:142,env:{sky:{pic:"sky_night",bin:"sky_night",w:256,sunU:.5,gain:[.34,.5,1],warm:0,haze:.55,glow:[0,0,0]},sun:[-.52,.67,.53],light:[.76,.86,1],E:3.1,fog:[.05,.048,.075],density:.003,hemi:[[.075,.062,.055],[.085,.095,.15]],up:[.1,.1,.15],water:[.007,.02,.026],amb:[.2,.21,.28],envI:2,exp:1.5,sat:1.18,tint:[1.02,1,1],rays:0,night:1,clear:1.1},cp:[[0,0,64],[0,110,62],[4,220,56],[10,330,48],[0,430,38],[-36,510,28],[-98,560,22],[-160,600,20],[-196,662,20],[-182,732,22],[-196,806,26],[-252,850,32],[-322,836,40],[-366,774,48],[-362,690,44],[-326,610,34],[-318,520,30],[-356,440,34],[-392,350,46],[-380,250,56],[-330,170,50],[-268,108,36],[-246,30,28],[-262,-50,30],[-240,-132,40],[-170,-186,52],[-84,-190,62],[-24,-130,66],[-2,-60,66]],open:[{x:-548,z:300,a:190,b:215},{x:-150,z:-372,a:340,b:205}],bank:{h:.9,run:1.2},margin:200,walls:[[-150,470,-1],[500,700,1],[500,700,-1],[-40,330,1]],paddy:[],ramps:[[300,-.3],[860,.1],[1240,.3],[1720,-.2],[2380,.2]],bridges:[560,760],mix:["buoy","canoe","logs","buoy","stakes","buoy","canoe","coconuts"],houseboats:[[150,.55,3,"ferry"],[1130,-.5,2.4,"trawler"],[1640,.5,-3,"ferry"],[2500,-.45,2.4,"trawler"]],gap:[24,32],flora:{palm:.42,tree:.7,under:.5,reed:.35,hya:0,grass:.5,belt:.35,areca:.3,banana:.4,paved:1}},{id:"kollam",name:"Kollam",place:"Ashtamudi Lake",when:"Sunset",seed:53,lapT:151,env:{sky:{pic:"sky_sunset",bin:"sky_sunset",w:256,sunU:.5,gain:[1,0,1.95],warm:0,haze:.62,glow:[2.2,.85,.25]},sun:[-.38,.16,.91],light:[1,.52,.22],E:6.4,fog:[.66,.42,.38],density:.0025,hemi:[[.15,.12,.12],[.4,.32,.42]],up:[.6,.44,.52],water:[.04,.06,.056],amb:[.72,.52,.58],envI:1.1,exp:1,sat:1.18,shaft:[1.3,.62,.25],rays:1.4,clear:.8},cp:[[0,0,70],[2,110,72],[-20,220,66],[-70,310,50],[-128,384,36],[-150,470,26],[-112,550,24],[-44,600,28],[30,640,40],[90,710,54],[90,800,60],[30,872,56],[-60,900,46],[-150,886,38],[-230,840,32],[-280,766,30],[-268,680,28],[-296,600,26],[-350,540,28],[-372,456,34],[-340,372,38],[-284,300,34],[-250,222,28],[-262,140,28],[-296,60,34],[-290,-36,42],[-236,-110,54],[-150,-150,64],[-64,-136,70],[-14,-72,72]],open:[{x:225,z:790,a:165,b:190},{x:-110,z:-290,a:300,b:172},{x:-468,z:430,a:128,b:165}],islands:[{x:60,z:770,a:9,b:24,r:.1}],bank:{h:.7,run:3.2,rise:6,from:50,to:160},margin:190,walls:[[-70,120,1],[-40,90,-1],[1560,1640,-1]],paddy:[],ramps:[[280,-.3],[620,0],[1150,.3],[1720,-.1],[2280,.2],[2700,-.2]],bridges:[500,2040],mix:["canoe","logs","stakes","buoy","coconuts","logs","canoe","hyacinth","ducks"],houseboats:[[930,-.5,1.6,"houseboat"],[1260,.5,2.4,"trawler"],[2560,-.5,2.4,"trawler"]],gap:[23,31],flora:{palm:1.1,tree:.9,reed:.7,hya:0}}],Ls=i=>Ee.find(t=>t.id===i)||Ee[0];var Nt=(i,t,e)=>i<t?t:i>e?e:i,jt=(i,t,e)=>i+(t-i)*e,Ke=(i,t,e)=>{let n=Nt((e-i)/(t-i),0,1);return n*n*(3-2*n)};function Bn(i){let t=i>>>0,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.u=(n,s)=>n+(s-n)*e(),e.i=(n,s)=>Math.floor(e.u(n,s+1)),e.pick=n=>n[Math.floor(e()*n.length)],e}var cu=(i,t)=>{let e=Math.imul(i,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function kr(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return jt(jt(cu(e,n),cu(e+1,n),o),jt(cu(e,n+1),cu(e+1,n+1),o),a)}var xl=(i,t)=>kr(i,t)*.55+kr(i*2.1+7,t*2.1-3)*.3+kr(i*4.3-11,t*4.3+5)*.15,tb=(i,t,e,n,s)=>t.map((r,o)=>.5*(2*t[o]+(e[o]-i[o])*s+(2*i[o]-5*t[o]+4*e[o]-n[o])*s*s+(3*t[o]-i[o]-3*e[o]+n[o])*s*s*s)),Hr=(i,t)=>(i%t+t)%t;function eb(i){let t=i.length,e=[];for(let c=0;c<t;c++)for(let h=0;h<60;h++)e.push(tb(i[(c+t-1)%t],i[c],i[(c+1)%t],i[(c+2)%t],h/60));e.push(e[0]);let n=0;for(let c=1;c<e.length;c++)n+=Math.hypot(e[c][0]-e[c-1][0],e[c][1]-e[c-1][1]);let s=Math.round(n/2),r=n/s,o=[],a=0;for(let c=1;c<e.length;c++){let h=e[c-1],f=e[c],u=Math.hypot(f[0]-h[0],f[1]-h[1]);for(;o.length<s&&o.length*r<=a+u+1e-9;){let d=(o.length*r-a)/u;o.push({x:jt(h[0],f[0],d),z:jt(h[1],f[1],d),w:jt(h[2],f[2],d),s:o.length*r})}a+=u}let l=c=>o[Hr(c,s)];return o.forEach((c,h)=>{let f=l(h-1),u=l(h+1),d=Math.hypot(u.x-f.x,u.z-f.z);c.tx=(u.x-f.x)/d,c.tz=(u.z-f.z)/d}),o.forEach((c,h)=>{let f=l(h-4),u=l(h+4);c.k=Math.atan2(f.tx*u.tz-f.tz*u.tx,f.tx*u.tx+f.tz*u.tz)/(8*r)}),{P:o,N:s,st:r,L:n}}var En,jn,Ns,hu,Me,uu,Ho,er,on,zn,pp,ko,mp,vl,Rg=[],fu=i=>Hr(i,Me),Bi=(i,t)=>{let e=Hr(i-t,Me);return e>Me/2?e-Me:e},yt=i=>{let t=Hr(i,Me)/hu,e=Math.floor(t)%Ns,n=t-Math.floor(t),s=jn[e],r=jn[(e+1)%Ns];return{x:jt(s.x,r.x,n),z:jt(s.z,r.z,n),w:jt(s.w,r.w,n),tx:jt(s.tx,r.tx,n),tz:jt(s.tz,r.tz,n),k:jt(s.k,r.k,n),s:i}},qt=(i,t)=>{let e=yt(i);return{x:e.x-e.tz*t,z:e.z+e.tx*t,yaw:Math.atan2(e.tx,e.tz),w:e.w}};function du(i,t,e=null){let n=0,s=Ns-1;if(e!==null){let h=Math.floor(e/hu);n=h-14,s=h+14}let r=n,o=1e12;for(let h=n;h<=s;h++){let f=jn[Hr(h,Ns)],u=(f.x-i)**2+(f.z-t)**2;u<o&&(o=u,r=h)}let a=jn[Hr(r,Ns)],l=i-a.x,c=t-a.z;return[r*hu+Nt(l*a.tx+c*a.tz,-1.5,1.5),-l*a.tz+c*a.tx]}var nb=(i,t,e)=>i>=t&&i<=e||i-Me>=t&&i-Me<=e,Vo=(i,t)=>{let e=Hr(i,Me);for(let[n,s,r]of Ho)if(r===t&&nb(e,n,s))return!0;return!1},ib=(i,t)=>{let e=1e9;for(let n of En.open||[])if(n.n)e=Math.min(e,n.c-(i*n.n[0]+t*n.n[1]));else{let s=Math.cos(n.r||0),r=Math.sin(n.r||0),o=((i-n.x)*s-(t-n.z)*r)/n.a,a=((i-n.x)*r+(t-n.z)*s)/n.b;e=Math.min(e,(Math.hypot(o,a)-1)*Math.min(n.a,n.b))}return e};function sb(){let i=1e9,t=1e9,e=-1e9,n=-1e9;for(let _ of jn)i=Math.min(i,_.x),t=Math.min(t,_.z),e=Math.max(e,_.x),n=Math.max(n,_.z);let s=En.margin||165,r=1.5;i-=s,t-=s;let o=Math.ceil((e+s-i)/r),a=Math.ceil((n+s-t)/r);on={x0:i,z0:t,cell:r,nx:o,nz:a};let l=new Float32Array(o*a),c=new Float32Array(o*a),h=new Float32Array(o*a),f=En.open?.length,u=f?new Float32Array(o*a):l,d=24,g=d*r*.7072;for(let _=0;_<a;_+=d)for(let m=0;m<o;m+=d){let p=i+(m+d/2)*r,v=t+(_+d/2)*r,b=jn.map(x=>Math.hypot(x.x-p,x.z-v)-x.w/2),y=1e9;for(let x of b)x<y&&(y=x);let M=jn.filter((x,w)=>b[w]<y+2*g),S=M.length;for(let x=_;x<Math.min(a,_+d);x++)for(let w=m;w<Math.min(o,m+d);w++){let I=i+(w+.5)*r,E=t+(x+.5)*r,C=x*o+w,P=1e9,R=null;for(let F=0;F<S;F++){let V=M[F],H=V.x-I,X=V.z-E,Z=Math.sqrt(H*H+X*X)-V.w/2;Z<P&&(P=Z,R=V)}let L=-(I-R.x)*R.tz+(E-R.z)*R.tx>0?1:-1,U=P>-7&&P<150&&!Vo(R.s,L)?(xl(I*.09,E*.09)-.5)*3.4:0;U&&(P+=U*Ke(-6,2,P)),c[C]=R.s,h[C]=L;let O=P;if(f){let F=ib(I,E);F<P&&(O=Math.min(O,F+(xl(I*.05,E*.05)-.5)*9))}for(let F of uu){let V=Math.cos(F.r),H=Math.sin(F.r),X=((I-F.x)*V-(E-F.z)*H)/F.a,Z=((I-F.x)*H+(E-F.z)*V)/F.b,st=(1-Math.hypot(X,Z))*Math.min(F.a,F.b)-(xl(I*.15+9,E*.15)-.5)*2;st>P&&(P=st),st>O&&(O=st)}l[C]=P,u[C]=O}}zn={sd:l,land:u,ss:c,so:h}}function Cg(i,t,e){let{x0:n,z0:s,cell:r,nx:o,nz:a}=on,l=Nt((t-n)/r-.5,0,o-1.001),c=Nt((e-s)/r-.5,0,a-1.001),h=Math.floor(l),f=Math.floor(c),u=l-h,d=c-f,g=f*o+h;return(i[g]*(1-u)+i[g+1]*u)*(1-d)+(i[g+o]*(1-u)+i[g+o+1]*u)*d}var pn=(i,t)=>Cg(zn.sd,i,t),Ve=(i,t)=>Cg(zn.land,i,t),Go=(i,t)=>{let{x0:e,z0:n,cell:s,nx:r,nz:o}=on;return Nt(Math.floor((t-n)/s),0,o-1)*r+Nt(Math.floor((i-e)/s),0,r-1)};function _l(i,t){if(!er.length)return 0;let e=Go(i,t),n=zn.ss[e],s=zn.so[e],r=zn.land[e];for(let o of er)if(s===o.side){let a=Math.min(Ke(o.s0-8,o.s0+8,n),1-Ke(o.s1-8,o.s1+8,n))*Ke(o.d0-5,o.d0,r)*(1-Ke(o.d1,o.d1+8,r));if(a>0)return a}return 0}function An(i,t){let e=Ve(i,t),n=Go(i,t),s=Vo(zn.ss[n],zn.so[n])&&Math.abs(zn.sd[n]-zn.land[n])<2,r=vl;if(e<0)return s?-.9-1.6*Ke(0,-5,e):-.04+Math.max(-2.6,e>-3?e*.19:-.57+(e+3)*.55);let o=s?.5*Ke(-.2,.15,e):r.h*Ke(0,r.run,e)+.02;o+=(xl(i*.05+40,t*.05)-.42)*.9*Ke(3,16,e)+.5*Ke(30,120,e),r.rise&&(o+=r.rise*Ke(r.from,r.to,e)*(.35+1.3*xl(i*.011+3,t*.011-8)));for(let l of Rg){let c=Math.hypot(i-l.x,t-l.z);c<l.r+l.f&&(o=Math.max(o,jt(o,l.h,Ke(l.r+l.f,l.r,c))))}let a=_l(i,t);if(a>0){let l=-.75,c=Math.abs((i*.94+t*.34)/34%1+1)%1,h=Math.abs((t*.94-i*.34)/46%1+1)%1,f=Math.min(Math.min(c,1-c)*34,Math.min(h,1-h)*46);l+=.62*Ke(1.1,.45,f),o=jt(o,l,a)}return o}var pu={w:4.4,l:6,h:1.05};function rb(){let i=En,t=Bn(i.seed*977+5),e=[],n=[];ko=i.ramps.map(([c,h])=>({s:c,off:h}));let s=[...ko.map(c=>[c.s-26,c.s+38]),...(i.bridges||[]).map(c=>[c-9,c+9])],r=c=>!s.some(([h,f])=>c>h&&c<f)&&c>70&&c<Me-60;for(let[c,h,f,u]of i.houseboats||[])e.push({t:u||"houseboat",s:c,off:h,a:0,v:f}),s.push([c-24,c+24]);for(let c of i.extra||[])e.push(c),s.push([c.s-14,c.s+14]);let o=0,a=1;for(let c=78;c<Me-60;c+=t.u(...i.gap||[27,37])){if(!r(c))continue;let h=yt(c).w,f=i.mix[o++%i.mix.length];a=-a;let u=a*t.u(.28,.66);if(f==="hyacinth")e.push({t:f,s:c,off:a*t.u(.55,.72),r:Nt(h*.15,2.7,4.6)});else if(f==="stakes")for(let d of h>26?[-.5,-.17,.17,.5]:[-.42,0,.42])e.push({t:"stake",s:c,off:d});else f==="coconuts"?e.push({t:f,s:c,off:t.u(-.2,.2),n:24}):f==="ducks"?e.push({t:f,s:c,off:t.u(-.25,.25),n:18}):e.push({t:f,s:c,off:h<24?u*.8:u,a:t.u(-.25,.25)});h>34&&f!=="stakes"&&f!=="ducks"&&e.push({t:f==="logs"?"canoe":"logs",s:c+t.u(5,9),off:-a*t.u(.3,.62),a:t.u(-.3,.3)})}o=0;let l=["karikku","karikku","umbrella","karikku","chenda","karikku","karikku"];for(let c=58;c<Me-40;c+=t.u(30,44)){if(e.some(f=>f.t!=="ducks"&&f.t!=="coconuts"&&Math.abs(f.s-c)<7)&&(c+=9),ko.some(f=>Math.abs(f.s-c)<12))continue;let h=l[o++%l.length];if(h==="karikku"&&t()<.3)for(let f of[-.35,0,.35])n.push({t:h,s:c,off:f,y:0});else n.push({t:h,s:c,off:t.u(-.5,.5),y:0})}for(let c of ko)n.push({t:"karikku",s:c.s+13,off:c.off,y:2.5});pp=e,mp=n}function gp(i){En=Ls(i);let t=eb(En.cp);return jn=t.P,Ns=t.N,hu=t.st,Me=t.L,uu=En.islands||[],Ho=En.walls||[],er=En.paddy||[],vl={h:.62,run:3.4,rise:0,from:40,to:150,...En.bank},Rg=(En.mounds||[]).map(([e,n,s,r,o,a])=>{let l=yt(e),c=qt(e,n*(l.w/2+s));return{x:c.x,z:c.z,r,f:o,h:a}}),sb(),rb(),En}gp(Ee[0].id);var oi=128,Vr=11,Wo=20,qo=18;function ob(){let{nx:i,nz:t,x0:e,z0:n,cell:s}=on,r=new Uint16Array(i*t*4),o=ts.toHalfFloat;for(let l=0;l<t;l++)for(let c=0;c<i;c++){let h=l*i+c;r[h*4]=o(Nt(zn.land[h],-40,40)),r[h*4+1]=o(Math.max(-1,-An(e+(c+.5)*s,n+(l+.5)*s))),r[h*4+3]=o(1)}let a=new Kn(r,i,t,nn,Ye);return a.minFilter=a.magFilter=ge,a.needsUpdate=!0,a}var ab=null,lb=()=>ab||=cb();function cb(i=256){let t=new Float32Array(i*i),e=[],n=7,s=()=>(n=n*16807%2147483647)/2147483647;for(let l=0;l<70;l++){let c=s()*6.2832,h=1+Math.floor(Math.pow(s(),1.5)*30),f=Math.round(Math.cos(c)*h),u=Math.round(Math.sin(c)*h);(f||u)&&e.push([f,u,Math.pow(Math.hypot(f,u),-1.15),s()*6.28])}let r=new Uint8Array(i*i*4),o=6.2832/i;for(let l=0;l<i;l++)for(let c=0;c<i;c++){let h=0,f=0,u=0;for(let[g,_,m,p]of e){let v=(g*c+_*l)*o+p,b=Math.cos(v)*m;h+=b*g,f+=b*_,u+=Math.sin(v)*m}let d=(l*i+c)*4;r[d]=Nt(h*.05+.5,0,1)*255,r[d+1]=Nt(f*.05+.5,0,1)*255,r[d+2]=Nt(u*.16+.5,0,1)*255,r[d+3]=255}let a=new Kn(r,i,i);return a.wrapS=a.wrapT=Sn,a.minFilter=Si,a.magFilter=ge,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}var hb=`precision highp float; varying vec2 vUv; uniform sampler2D t, tF; uniform vec2 shift, ctr; uniform vec4 rect; uniform float px, dt, K; uniform vec4 bA[${Vr}], bB[${Vr}], dA[${Wo}]; uniform float dF[${Wo}];
float sq(float x){ return exp(-x * x); }
float land(vec2 uv){ vec2 p = ctr + (uv - .5) * ${oi}.; return textureLod(tF, (p - rect.xy) / rect.zw, 0.).r; }
void main(){ vec2 uv = vUv + shift; vec4 c = textureLod(t, uv, 0.); if (uv.x < px || uv.y < px || uv.x > 1. - px || uv.y > 1. - px) c = vec4(0.);
  float s = 0.; for (int i = 0; i < 4; i++) { vec2 o = i == 0 ? vec2(px, 0.) : i == 1 ? vec2(-px, 0.) : i == 2 ? vec2(0., px) : vec2(0., -px); float n = textureLod(t, uv + o, 0.).r; s += land(vUv + o) > .0 ? c.r : n; }
  float v = c.g + (s - 4. * c.r) * K; v *= .9925; float h = c.r + v; h *= .9975; float foam = c.b, aer = c.a;
  vec2 q = vec2(0.); vec2 f2 = vec2(textureLod(t, uv + vec2(px, 0.), 0.).b + textureLod(t, uv - vec2(px, 0.), 0.).b, textureLod(t, uv + vec2(0., px), 0.).b + textureLod(t, uv - vec2(0., px), 0.).b);
  foam = mix(foam, (f2.x + f2.y) * .25, .10) * (1. - dt * .34) - dt * .02; aer = mix(aer, foam, .02) * (1. - dt * .30);
  vec2 p = ctr + (vUv - .5) * ${oi}.;
  for (int i = 0; i < ${Vr}; i++) { vec4 a = bA[i], b = bB[i]; if (b.w < .5) continue; vec2 r = p - a.xy; if (dot(r, r) > 160.) continue; vec2 l = vec2(r.x * a.w - r.y * a.z, r.x * a.z + r.y * a.w);   // right, forward
    float L = b.y, wd = b.z, sp = b.x, u = l.y / L, e = abs(l.x) / wd; float hull = smoothstep(1.25, .7, length(vec2(e, pow(abs(u), 1.6)))); 
    float bow = sq((l.y - L * .72) / 1.1) * sq((abs(l.x) - wd * .75) / .55), st = sq((l.y + L * .85) / 1.2) * sq(l.x / (wd * .9));
    v += (bow * .0125 - hull * .0065 + st * .007 * sin(uTimeS() * 9.)) * sp * dt * 60. * .034; h += 0.;
    foam += dt * sp * (bow * .34 + smoothstep(.55, 1.05, e) * smoothstep(1.7, 1.1, e) * smoothstep(1.02, .7, abs(u)) * .034 + st * .34); aer += dt * sp * st * .16; }
  for (int i = 0; i < ${Wo}; i++) { vec4 d = dA[i]; if (d.w == 0.) continue; vec2 r = p - d.xy; float g = exp(-dot(r, r) / (d.z * d.z)); v += d.w * g; foam += dF[i] * g; }
  if (land(vUv) > .3) { h = 0.; v = 0.; foam = 0.; } gl_FragColor = vec4(clamp(h, -.9, .9), clamp(v, -.5, .5), clamp(foam, 0., 1.6), clamp(aer, 0., 1.2)); }`.replace("uTimeS()","uT").replace("uniform float px","uniform float uT; uniform float px"),ub=`uniform sampler2D tSim; uniform vec4 uSim; varying vec3 vW; varying float vDepthV; 
#include <common>
#include <shadowmap_pars_vertex>
void main(){ vec4 worldPosition = modelMatrix * vec4(position, 1.); vec2 uv2 = (worldPosition.xz - uSim.xy) / uSim.z + .5; vec2 e = min(uv2, 1. - uv2); float k = smoothstep(0., .06, min(e.x, e.y));
  #ifdef INNER
  float hh = textureLod(tSim, uv2, 0.).r * k; worldPosition.y += hh / (1. + abs(hh) * 3.2);
  #endif
  vW = worldPosition.xyz; vec4 mvPosition = viewMatrix * worldPosition; vDepthV = -mvPosition.z; gl_Position = projectionMatrix * mvPosition; vec3 transformedNormal = normalize(mat3(viewMatrix) * vec3(0., 1., 0.));
  #include <shadowmap_vertex>
}`,fb=`uniform sampler2D tSim, tRefl, tRip, tFoam, tF, tBed; uniform vec4 uSim, rect; uniform mat4 uRVP; uniform vec3 uSunDir, uSunCol, uFogC, uFogSun, uBody, uAmb; uniform float uFogD, uT, uAsp, uTan, uPx, uClear, uRain; uniform vec4 hA[${qo}], hB[${qo}];
varying vec3 vW; varying float vDepthV;
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main(){ vec2 p = vW.xz; vec4 fl = textureLod(tF, (p - rect.xy) / rect.zw, 0.); if (fl.r > 1.2) discard;
  for (int i = 0; i < ${qo}; i++) { vec4 a = hA[i]; if (hB[i].w < .5) continue; vec2 r = p - a.xy; vec2 l = vec2(r.x * a.w - r.y * a.z, r.x * a.z + r.y * a.w); float u = abs(l.y - hB[i].z) / hB[i].x; if (u < 1. && abs(l.x) < hB[i].y * (1. - pow(u, 2.6))) discard; }
  vec3 V = cameraPosition - vW; float dist = length(V); V /= dist; float lod = 1. / (1. + dist * .018);
  vec2 uv = (p - uSim.xy) / uSim.z + .5; vec2 e = min(uv, 1. - uv); float k = smoothstep(0., .06, min(e.x, e.y)); vec4 sm = vec4(0.); vec2 sl = vec2(0.);
  if (k > 0.) { sm = textureLod(tSim, uv, 0.) * k; float d = uPx; sl = vec2(textureLod(tSim, uv + vec2(d, 0.), 0.).r - textureLod(tSim, uv - vec2(d, 0.), 0.).r, textureLod(tSim, uv + vec2(0., d), 0.).r - textureLod(tSim, uv - vec2(0., d), 0.).r) * k / (2. * d * uSim.z) * smoothstep(.4, -.9, fl.r); }
  float gust = texture2D(tRip, p * .0037 + uT * .004).b, br = smoothstep(.38, .68, gust);
  vec2 r1 = texture2D(tRip, p / 17. + vec2(.011, .017) * uT).rg - .5, r2 = texture2D(tRip, p.yx / 7.3 - vec2(.021, .013) * uT).gr - .5, r3 = texture2D(tRip, p / 2.1 + vec2(.06, .045) * uT).rg - .5;
  vec2 slope = (r1 * .16 + r2 * .10) * mix(.75, 1.2, br) + r3 * mix(.05, .15, br) * (.25 + .75 * lod); slope *= .32 + .68 * lod; slope *= smoothstep(-.1, -3., fl.r) * .7 + .3; vec2 big = slope; slope += sl * .95;
  if (uRain > 0. && dist < 70.) { vec2 rs = vec2(0.); for (int q = 0; q < 3; q++) { vec2 g = p * (1.1 + float(q) * .37) + float(q) * 7.3, id = floor(g), f = fract(g) - .5; float h1 = fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453), h2 = fract(h1 * 57.31), tt = fract(uT * (1.1 + h1 * .5) + h2); vec2 o = f - (vec2(h1, h2) - .5) * .5; float r = length(o), w = (r - tt * .42) * 26.; rs += o / (r + .02) * sin(w) * exp(-w * w * .30) * (1. - tt); } slope += rs * uRain * .55 * smoothstep(70., 10., dist); }
  vec3 N = normalize(vec3(-slope.x, 1., -slope.y)); float sh = getShadowMask();
  // mirror
  vec4 rc = uRVP * vec4(vW.x, 0., vW.z, 1.); vec2 ru = rc.xy / rc.w * .5 + .5; vec2 vd = normalize(-V.xz), vp = vec2(-vd.y, vd.x); float sA = dot(slope, vd), sP = dot(slope, vp); ru += vec2(-sP * .55 / uAsp * (.35 + abs(V.y)), abs(sA) * .55 + sA * .35) / uTan * .9; vec3 refl = textureLod(tRefl, clamp(ru, .003, .997), 0.).rgb; refl = min(refl, vec3(6.));
  float ct = clamp(dot(N, V), 0., 1.), F = .02 + .98 * pow(1. - ct, 5.); F *= .94;
  // body of the water: silty green, lit by sun and sky; the bed shows only at the edge
  float dep = max(fl.g, 0.), path = dep / sqrt(1. - (1. - V.y * V.y) * .565) + dep; float lit = .42 + .58 * sh; vec3 body = uBody * (uAmb * .55 + uSunCol * .118 * lit * uSunDir.y); body *= 1. + 1.8 * clamp(vW.y * 2.2 + .0, 0., .8);
  body = mix(body, body * vec3(1.35, 1.7, 1.45) + vec3(.015, .03, .022) * uSunCol * .25 * lit, clamp(sm.a * .55, 0., 1.));
  vec2 bp = p + slope * dep * 1.1 - V.xz / max(V.y, .22) * dep * .30; vec3 mud = mix(texture2D(tBed, bp * .29).rgb, texture2D(tBed, bp.yx * .083 + .3).rgb, .4); float ca = min(texture2D(tRip, bp * .19 + vec2(.019, .012) * uT).b, texture2D(tRip, bp.yx * .23 - vec2(.013, .021) * uT).b); ca = pow(clamp(1. - abs(ca - .43) * 5.5, 0., 1.), 3.);
  vec3 bed = mud * vec3(.66, .56, .38) * (uAmb * .5 + uSunCol * .26 * lit * (.62 + 1.5 * ca * smoothstep(0., .35, dep) * smoothstep(60., 15., dist))); vec3 T = exp(-vec3(.92, .58, 1.05) * path * uClear); vec3 col = mix(body, bed, T);
  col = mix(col, refl, F);
  // sun glitter
  vec3 H = normalize(uSunDir + V); vec2 s4 = texture2D(tRip, p * 1.7 + vec2(.21, -.17) * uT).rg - .5; vec3 N2 = normalize(vec3(-slope.x * 1.25 - s4.x * .20 * (.4 + lod), 1., -slope.y * 1.25 - s4.y * .20 * (.4 + lod))); float nh = max(dot(N2, H), 0.); float g = pow(nh, 900.) * 26. + pow(nh, 160.) * 1.3; col += uSunCol * g * sh * .55 * F * 3.;
  // foam: lacy, breaking up as it ages
  float fp = texture2D(tFoam, p * .21 + big * .4).r * .55 + texture2D(tFoam, p.yx * .083 + .37).r * .55; float fo = clamp(sm.b, 0., 1.3); float edge = smoothstep(-.75 - .25 * sin(uT * 1.1 + p.x * .4 + p.y * .3), -.05, fl.r) * smoothstep(1.2, .1, fl.r) * .28; fo = max(fo, edge); float fa = smoothstep(1. - fo * 1.02, 1.22 - fo * .55, fp + .12) * smoothstep(.03, .16, fo); fa = clamp(fa + smoothstep(.95, 1.25, fo) * .55, 0., 1.);
  vec3 fc = vec3(.80, .82, .78) * (uAmb * .72 + uSunCol * .30 * (.18 + .82 * sh)) * (.72 + .4 * fp); col = mix(col, fc, fa * .92);
  float fog = 1. - exp(-uFogD * uFogD * dist * dist); vec3 fg = mix(uFogC, uFogSun, pow(max(dot(-V, uSunDir), 0.), 5.) * .6); col = mix(col, fg, fog); gl_FragColor = vec4(col, 1.);
}`,mu=class{constructor(){this.N=oe.sim,this.S=[],this.view(0),this.F=ob();let t=new Wt(on.x0,on.z0,on.nx*on.cell,on.nz*on.cell),e=u=>Array.from({length:u},()=>new Wt);this.sim=Fr(hb,{t:{value:null},tF:{value:this.F},shift:{value:new pt},ctr:{value:this.S[0].c},rect:{value:t},px:{value:1/this.N},dt:{value:1/60},K:{value:.1},uT:$e,bA:{value:e(Vr)},bB:{value:e(Vr)},dA:{value:e(Wo)},dF:{value:new Float32Array(Wo)}});let n=this.u=Bh.merge([gt.lights]);Object.assign(n,{...Br,tSim:{value:null},tRefl:{value:null},tRip:{value:lb()},tFoam:{value:Le.foam},tBed:{value:Le.ph_mud},tF:{value:this.F},uSim:{value:new Wt(0,0,oi,0)},rect:{value:t},uRVP:{value:new At},uBody:{value:new D(...fn.water)},uAmb:{value:new D(...fn.amb)},uClear:{value:fn.clear??.74},uRain:{value:fn.rain||0},uT:$e,uAsp:{value:1.7},uTan:{value:1},uPx:{value:1/this.N},hA:{value:e(qo)},hB:{value:e(qo)}});let s=u=>new Xe({uniforms:n,vertexShader:ub,fragmentShader:fb,lights:!0,defines:u?{INNER:1}:{},toneMapped:!1});this.group=new en;let r=160,o=new _i(oi,oi,r,r);o.rotateX(-Math.PI/2),this.inner=new ie(o,s(!0)),this.inner.frustumCulled=!1,this.inner.receiveShadow=!0,this.inner.renderOrder=6,this.group.add(this.inner);let a=oi/2,l=900,c=[],h=(u,d,g,_)=>c.push(u,0,d,u,0,_,g,0,_,u,0,d,g,0,_,g,0,d);h(-l,-l,l,-a),h(-l,a,l,l),h(-l,-a,-a,a),h(a,-a,l,a);let f=new ee;f.setAttribute("position",new bt(c,3)),this.outer=new ie(f,s(!1)),this.outer.frustumCulled=!1,this.outer.receiveShadow=!0,this.outer.renderOrder=7,this.group.add(this.outer)}view(t){if(this.S[t])return this.S[t];let e=this.N,n={type:Ye,depthBuffer:!1,minFilter:ge,magFilter:ge},s=()=>new He(e,e,n);return this.S[t]={a:s(),b:s(),c:new pt(1e6,0),q:[],on:!1}}views(t){for(let e=t;e<this.S.length;e++)this.S[e].a.dispose(),this.S[e].b.dispose();this.S.length=Math.min(this.S.length,t);for(let e=0;e<t;e++)this.view(e)}grid(t){let e=this.S.length;for(let n of this.S)n.a.dispose(),n.b.dispose();this.S=[],this.N=t,this.sim.uniforms.px.value=this.u.uPx.value=1/t,this.views(e)}drop(t,e,n,s,r=0){for(let o of this.S)o.q.length<160&&Math.abs(t-o.c.x)<oi/2&&Math.abs(e-o.c.y)<oi/2&&o.q.push([t,e,Math.max(n,oi/this.N*1.3),s,r])}update(t,e,n,s,r,o=0){let a=this.S.length>1?Math.min(256,oe.sim):oe.sim;this.N!==a&&this.grid(a);let l=this.view(o);if(r<1&&l.on)return;l.on=!0,r=Math.min(r,3);let c=oi/this.N,h=Math.round(e/c)*c,f=Math.round(n/c)*c,u=this.sim.uniforms,d=(h-l.c.x)/oi,g=(f-l.c.y)/oi;l.c.set(h,f),u.ctr.value=l.c;let _=.5*Math.pow(4.6/60/c,2)*2;u.K.value=Math.min(.42,_);let m=s.length>Vr?[...s].sort((p,v)=>Math.hypot(p.x-h,p.z-f)-Math.hypot(v.x-h,v.z-f)):s;for(let p=0;p<Vr;p++){let v=m[p],b=u.bA.value[p],y=u.bB.value[p];v?(b.set(v.x,v.z,Math.sin(v.yaw),Math.cos(v.yaw)),y.set(v.sp,v.L,v.w,v.on?1:0)):y.w=0}for(let p=0;p<Math.max(1,r);p++){u.shift.value.set(p?0:d,p?0:g),u.dt.value=r?1/60:0;for(let v=0;v<Wo;v++){let b=l.q.shift();b?(u.dA.value[v].set(b[0],b[1],b[2],b[3]||1e-5),u.dF.value[v]=b[4]):u.dA.value[v].w=0}u.t.value=l.a.texture,Or(t,this.sim,l.b),[l.a,l.b]=[l.b,l.a]}}bind(t){let e=this.S[t];this.u.tSim.value=e.a.texture,this.u.uSim.value.set(e.c.x,e.c.y,oi,0),this.group.position.set(e.c.x,0,e.c.y),this.group.updateMatrixWorld(!0)}dispose(){for(let t of this.S)t.a.dispose(),t.b.dispose();this.F.dispose(),this.sim.dispose(),this.inner.material.dispose(),this.outer.material.dispose()}hulls(t){for(let e=0;e<qo;e++){let n=t[e],s=this.u.hA.value[e],r=this.u.hB.value[e];n?(s.set(n.x,n.z,Math.sin(n.yaw),Math.cos(n.yaw)),r.set(n.L,n.w,n.o||0,1)):r.w=0}}frame(t,e){let n=this.u;n.tRefl.value=t.reflRT.texture,n.uRVP.value.copy(t.rvp),n.uAsp.value=e.aspect,n.uTan.value=2*Math.tan(e.fov*Math.PI/360)}};var ne=(i,t,e)=>new D(i,t,e),xp=ne(0,1,0),Ti=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.s=[],this.i=[]}vert(t,e,n,s,r,o){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.u.push(n,s),typeof r=="number"?this.c.push(r,r,r):this.c.push(...r),this.s.push(o),this.p.length/3-1}geo(){let t=new ee;return t.setAttribute("position",new bt(this.p,3)),t.setAttribute("normal",new bt(this.n,3)),t.setAttribute("uv",new bt(this.u,2)),t.setAttribute("color",new bt(this.c,3)),t.setAttribute("aSway",new bt(this.s,1)),t.setIndex(this.i),t}tube(t,e,n,s,r,o=1,a=l=>0){let l=t.length,c=ne(1,0,0),h=0,f=this.p.length/3;for(let u=0;u<l;u++){let d=t[Math.min(l-1,u+1)].clone().sub(t[Math.max(0,u-1)]).normalize(),g=c.clone().addScaledVector(d,-c.dot(d)).normalize(),_=d.clone().cross(g);c=g,u&&(h+=t[u].distanceTo(t[u-1]));for(let m=0;m<=n;m++){let p=m/n*6.2832,v=g.clone().multiplyScalar(Math.cos(p)).addScaledVector(_,Math.sin(p));this.vert(t[u].clone().addScaledVector(v,e[u]),v,m/n*s,h*r,typeof o=="function"?o(u/(l-1)):o,a(u/(l-1)))}}for(let u=0;u<l-1;u++)for(let d=0;d<n;d++){let g=f+u*(n+1)+d;this.i.push(g,g+1,g+n+2,g,g+n+2,g+n+1)}}blade(t,e,n,s,r,o,a,l,{fold:c=.5,sway0:h=.3,sway1:f=1,shade:u=1,tip:d=1,twist:g=0,u0:_=0,u1:m=1,curl:p=0}={}){let v=t.clone(),b=e.clone().normalize(),y=(a+l)/2,M=[];for(let S=0;S<=o;S++){let x=S/o,w=b.clone().cross(xp).normalize();w.lengthSq()<.01&&w.set(1,0,0);let I=w.clone().cross(b).normalize(),E=g*x,C=w.clone().multiplyScalar(Math.cos(E)).addScaledVector(I,Math.sin(E)),P=I.clone().multiplyScalar(Math.cos(E)).addScaledVector(w,-Math.sin(E)),R=c+p*x,L=u*(.55+.45*Math.min(1,x*2.2))*(1+(d-1)*x),U=h+(f-h)*x,O=_+(m-_)*x,F=v.clone().addScaledVector(C,-s*Math.cos(R)).addScaledVector(P,-s*Math.sin(R)),V=v.clone().addScaledVector(C,s*Math.cos(R)).addScaledVector(P,-s*Math.sin(R)),H=P.clone().addScaledVector(C,-.55).normalize(),X=P.clone().addScaledVector(C,.55).normalize();M.push([this.vert(F,H,O,l,L*.92,U*1.06),this.vert(v,P,O,y,L,U),this.vert(V,X,O,a,L*.92,U*1.06)]),v=v.clone().addScaledVector(b,n/o),b.y-=r/o*(1+x),b.normalize()}for(let S=0;S<o;S++)for(let x=0;x<2;x++){let w=M[S][x],I=M[S][x+1],E=M[S+1][x],C=M[S+1][x+1];this.i.push(w,I,C,w,C,E)}}card(t,e,n,s,r,o,a,{ao:l=1,s0:c=0,s1:h=1,puff:f=1,cols:u=4,rows:d=2,bend:g=0,tint:_}={}){let m=o%u,p=Math.floor(o/u),v=e.clone().cross(n).normalize(),b=S=>S.clone().sub(a).normalize().multiplyScalar(f).addScaledVector(xp,.35).add(v.clone().multiplyScalar(.15)).normalize(),y=g?2:1,M=null;for(let S=0;S<=y;S++){let x=S/y,w=t.clone().addScaledVector(e,r*x).addScaledVector(v,g*r*x*x),I=(p+x)/d,E=w.clone().addScaledVector(n,-s/2),C=w.clone().addScaledVector(n,s/2),P=l*(.72+.28*x),R=_?_.map(F=>F*P):P,L=c+(h-c)*x,U=this.vert(E,b(E),(m+.01)/u,I,R,L),O=this.vert(C,b(C),(m+.99)/u,I,R,L);M&&this.i.push(M[0],M[1],O,M[0],O,U),M=[U,O]}}};function Xo(i,t,e={}){let n=Bn(i),s=e.H||n.u(8.5,13),r=e.lean??n.u(.5,3),o=new Ti,a=new Ti,l=[],c=[],h=[14,6,3][t];for(let m=0;m<=h;m++){let p=m/h;l.push(ne(r*(Math.pow(p,1.35)*1.25-.25*p*p*p),s*p-.3,(e.bow||0)*Math.sin(p*3.1)*.5)),c.push((.17+.13*Math.exp(-p*14)-.055*p)*(e.thin||1))}o.tube(l,c,[9,6,3][t],1,.55,m=>.75+.25*Math.min(1,m*6)-.35*Math.max(0,m-.9)*10*.5,m=>m*m*.55);let f=l[h].clone(),u=e.fronds||[30,20,13][t],d=[7,4,2][t],g=e.size||1,_=[1,1.18,1.5][t];for(let m=0;m<u;m++){let p=m*2.39996+n.u(-.15,.15),v=m/u,b=e.stiff?1.05-1.15*v:1.25-1.95*Math.pow(v,.85),y=!e.stiff&&v>.93,M=(4.7-1.1*Math.abs(v-.45))*g*n.u(.92,1.08),S=ne(Math.cos(p)*Math.cos(b),Math.sin(b),Math.sin(p)*Math.cos(b));a.blade(f.clone().addScaledVector(S,.1).add(ne(0,.12,0)),S,M,.74*g*_,(e.stiff?.9:1.35)*n.u(.85,1.2)*(.6+.6*(1-v)),d,y?0:.5,y?.5:1,{fold:n.u(.45,.85),curl:.45,sway0:.6,sway1:1.15,shade:.62+.5*(1-v),tip:1.12,twist:n.u(-.5,.5)})}if(t<2&&!e.stiff)for(let m=0;m<9;m++){let p=n.u(0,6.28),v=f.clone().add(ne(Math.cos(p)*.27,-.28-n.u(0,.3),Math.sin(p)*.27)),b=.15;o.tube([v.clone().add(ne(0,b,0)),v.clone().add(ne(0,b*.6,0)),v.clone(),v.clone().add(ne(0,-b*.9,0)),v.clone().add(ne(0,-b*1.2,0))],[.02,b*.85,b,b*.6,.01],t?5:7,.2,.2,n()<.7?[.36,.62,.1]:[1.25,.78,.22],()=>.55)}return[{m:"palmbark",g:o.geo()},{m:"frond",g:a.geo()}]}function Ig(i,t){let e=0,n=Bn(i),s=new Ti,r=new Ti;for(let o=0;o<(t?1:2);o++){let a=ne(o*.75,0,o*.4),l=n.u(1.7,2.6)*(o?.7:1);s.tube([a.clone(),a.clone().add(ne(.02,l*.5,0)),a.clone().add(ne(.06,l,.02))],[.15,.12,.07],t?5:8,1,.6,[.62,.78,.3],h=>h*.3);let c=t>1?6:9;for(let h=0;h<c;h++){let f=h*2.4+n.u(-.2,.2),u=1.35-h/c*.95,d=ne(Math.cos(f)*Math.cos(u),Math.sin(u),Math.sin(f)*Math.cos(u));r.blade(a.clone().add(ne(.06,l-.12,.02)),d,n.u(1.9,2.7)*(o?.75:1),n.u(.3,.38),n.u(1.5,2.3),t?3:6,e=n()<.5?.5:0,e+.5,{fold:.25,sway0:.3,sway1:.95,shade:.85+.25*(1-h/c),tip:1.08,twist:n.u(-.4,.4)})}}return[{m:"palmbark",g:s.geo()},{m:"banana",g:r.geo()}]}function Ml(i,t,{H:e=9,R:n=4.2,cells:s=[0,1,7],tint:r=[1,1,1],flat:o=.72,dens:a=1}={}){let l=Bn(i),c=new Ti,h=new Ti,f=e*.38,u=ne(0,f+n*o*.75,0),d=[ne(0,-.3,0),ne(l.u(-.2,.2),f*.5,l.u(-.2,.2)),ne(l.u(-.3,.3),f,l.u(-.3,.3))];c.tube(d,[.42,.3,.25].map(v=>v*e/9),[9,6,4][t],2,.4,.8,()=>0);let g=[9,7,4][t],_=[];for(let v=0;v<g;v++){let b=v*2.4+l.u(-.3,.3),y=l.u(.25,1.25),M=n*l.u(.75,1.05),S=ne(Math.cos(b)*Math.cos(y),Math.sin(y),Math.sin(b)*Math.cos(y)),x=[d[2].clone()];for(let w=1;w<=3;w++)x.push(x[w-1].clone().addScaledVector(S,M/3).add(ne(l.u(-.25,.25),l.u(-.1,.3),l.u(-.25,.25))));c.tube(x,[.16,.11,.07,.03].map(w=>w*e/9),[6,4,3][t],1,.5,.75,w=>w*.25),_.push(...x.slice(1))}let m=Math.round([230,95,34][t]*a),p=[1.75,2.5,3.9][t]*n/4.2;for(let v=0;v<m;v++){let b=l()*6.283,y=l.u(-.45,1),M=Math.sqrt(1-Math.min(1,y*y*.9)),S=Math.pow(l(),.38),x=.86+.22*Math.sin(b*3+i)*Math.cos(y*4+i),w=u.clone().add(ne(Math.cos(b)*M*n*S*x,y*n*o*S*x,Math.sin(b)*M*n*S*x)),I=w.clone().sub(u).normalize(),E=I.clone().multiplyScalar(.7).add(ne(l.u(-.5,.5),l.u(0,.7),l.u(-.5,.5))).normalize(),C=E.clone().cross(ne(l.u(-1,1),l.u(-1,1),l.u(-1,1))).normalize(),P=.3+.7*Math.pow(Nt((S*(.55+.45*(y*.5+.5))-.25)/.7,0,1),1.1),R=l.u(.85,1.15);h.card(w.addScaledVector(E,-p*.45),E,C,p*l.u(.8,1.1),p*l.u(.8,1.1),l.pick(s),u,{ao:P,s0:.25,s1:.55,tint:r.map(L=>L*R),bend:t?0:l.u(-.15,.2)})}return[{m:"treebark",g:c.geo()},{m:"twig",g:h.geo()}]}function Pg(i,t){let e=Bn(i),n=Ml(i,t,{H:4.4,R:2.3,cells:[0,1,0],tint:[.86,1,.8],flat:.72,dens:.62}),s=new Ti,r=[15,9,0][t];for(let o=0;o<r;o++){let a=o*2.4+e.u(-.3,.3),l=e.u(.55,1.5),c=e.u(.9,1.7),h=Math.cos(a),f=Math.sin(a);s.tube([0,.3,.6,.85,1].map(u=>ne(h*l*Math.pow(u,.8),c*(1-u*u*1)-.5*u,f*l*Math.pow(u,.8))),[.055,.05,.045,.04,.035],t?3:5,.5,.5,.62,()=>0)}return r&&n.push({m:"treebark",g:s.geo()}),n}function yl(i,t,{cells:e=[4],S:n=1.1,n:s=[15,8,4],tint:r=[1,1,1]}={}){let o=Bn(i),a=new Ti,l=ne(0,n*.25,0);for(let c=0;c<s[t];c++){let h=c*2.4+o.u(-.3,.3),f=c/s[t],u=1.35-f*1.05,d=ne(Math.cos(h)*Math.cos(u),Math.sin(u),Math.sin(h)*Math.cos(u)),g=d.clone().cross(ne(o.u(-1,1),.3,o.u(-1,1))).normalize(),_=n*o.u(.85,1.15)*[1,1.25,1.6][t];a.card(ne(Math.cos(h)*n*.25*f,-.05,Math.sin(h)*n*.25*f),d,g,_,_,o.pick(e),l,{ao:.62+.4*(1-f),s0:0,s1:.45,bend:t?0:o.u(0,.25),tint:r})}return[{m:"twig",g:a.geo()}]}function Gr(i,t,{cells:e=[0,1],S:n=.8,n:s=[3,2,1],tint:r=[1,1,1],sw:o=.5,wide:a=1}={}){let l=Bn(i),c=new Ti;for(let h=0;h<s[t];h++){let f=h/s[t]*3.1416+l.u(-.3,.3),u=ne(Math.cos(f),0,Math.sin(f)),d=ne(l.u(-.12,.12),1,l.u(-.12,.12)).normalize();c.card(ne(l.u(-.1,.1),-.03,l.u(-.1,.1)),d,u,n*1.15*a,n,l.pick(e),ne(0,-n,0),{ao:1,s0:0,s1:o,tint:r})}return[{m:"grass",g:c.geo()}]}function db(i,t){let e=Bn(i),n=new Ti,s=[9,6,4][t];for(let r=0;r<s;r++){let o=r*2.4+e.u(-.3,.3),a=e.u(.45,1.05),l=ne(Math.cos(o)*e.u(.1,.45),a,Math.sin(o)*e.u(.1,.45)),c=ne(Math.cos(o),e.u(-.7,-.15),Math.sin(o)).normalize(),h=e.u(.55,.85),f=c.clone().cross(xp).normalize(),u=f.clone().cross(c).normalize(),d=n.p.length/3,g=.7+.35*a;[[-.5,0],[.5,0],[.5,1],[-.5,1]].forEach(([v,b])=>n.vert(l.clone().addScaledVector(f,v*h).addScaledVector(c,(b-.15)*h).addScaledVector(u,-Math.abs(v)*h*.3),u.clone().addScaledVector(f,v),.25+(b*.98+.01)*.25,.5+(v+.5)*.5,g,.3)),n.i.push(d,d+1,d+2,d,d+2,d+3);let m=l.clone(),p=n.p.length/3;[[ne(0,0,0),.012],[m,.01]].forEach(([v,b],y)=>{n.vert(v.clone().addScaledVector(f,-b),u,.625,.55+y*.02,.8,y*.3),n.vert(v.clone().addScaledVector(f,b),u,.63,.55+y*.02,.8,y*.3)}),n.i.push(p,p+1,p+3,p,p+3,p+2)}return[{m:"grass",g:n.geo()}]}var pb={palmA:i=>Xo(1,i),palmB:i=>Xo(2,i,{H:11.5,lean:4.6}),palmC:i=>Xo(3,i,{H:8.2,lean:3.4,bow:1}),palmD:i=>Xo(4,i,{H:13.8,lean:1.2}),palmE:i=>Xo(5,i,{H:6.4,lean:.8,size:.95}),areca:i=>Xo(9,i,{H:9,lean:.4,thin:.42,size:.52,stiff:!0,fronds:[11,8,6][i]}),bananaA:i=>Ig(11,i),bananaB:i=>Ig(12,i),mango:i=>Ml(21,i,{H:10,R:4.6,tint:[1,1.05,.9]}),jack:i=>Ml(22,i,{H:12,R:4.3,flat:1,tint:[.92,1,.85]}),rain:i=>Ml(23,i,{H:12,R:6.6,flat:.42,cells:[2,3],tint:[1.1,1.12,.8],dens:1.25}),flame:i=>Ml(24,i,{H:8.5,R:4.6,flat:.5,cells:[2,3,5,5],tint:[1.35,.95,.75]}),mangA:i=>Pg(26,i),mangB:i=>Pg(27,i),hib:i=>yl(31,i,{cells:[4],S:1.15}),boug:i=>yl(32,i,{cells:[5],S:1.5}),croton:i=>yl(33,i,{cells:[6,6,0],S:.95}),bush:i=>yl(34,i,{cells:[0,1,7],S:1.7,n:[18,9,5]}),bush2:i=>yl(35,i,{cells:[2,3],S:1.5,n:[18,9,5]}),coloc:i=>db(41,i),fern:i=>Gr(42,i,{cells:[4],S:.95,n:[4,3,2]}),reed:i=>Gr(43,i,{cells:[3],S:1.7,n:[4,3,2]}),grassA:i=>Gr(44,i,{S:.55}),grassB:i=>Gr(45,i,{S:.8,tint:[1.1,1.05,.8]}),paddy:i=>Gr(46,i,{cells:[2],S:.85,n:[3,2,2],wide:1.25,tint:[1.05,1.25,.75]}),hyaA:i=>Gr(47,i,{cells:[6],S:.62,n:[3,2,2],sw:.15}),hyaB:i=>Gr(48,i,{cells:[7],S:.72,n:[3,2,2],sw:.15})},mb={palm:[46,125,420],areca:[40,110,330],ban:[30,85,260],tree:[40,110,420],shrub:[24,65,230],small:[15,38,95],grass:[12,30,78],paddy:[20,50,170]},gb=i=>/^palm/.test(i)?"palm":i==="areca"?"areca":/^ban/.test(i)?"ban":/^mang|jack|rain|flame/.test(i)?"tree":/hib|boug|croton|bush/.test(i)?"shrub":/grass/.test(i)?"grass":i==="paddy"?"paddy":"small",Lg=null,xb={},gu=class{constructor(t){this.scene=t,this.sp={},Lg||=this.make(),Object.assign(this,Lg),this.lx=1e9,this.lz=1e9,this.la=9}make(){let t={},e=(s,r)=>{let o=new Pe({map:Le[s],normalMap:Le[s+"_n"],vertexColors:!0,roughness:.95});return o.onBeforeCompile=a=>{Object.assign(a.uniforms,{uTime:$e,uWind:ml}),a.vertexShader=`uniform float uTime, uWind; attribute float aSway;
`+a.vertexShader.replace("#include <begin_vertex>",lu(.12))},o.customProgramCacheKey=()=>"bark",o};t.mat={palmbark:e("bark_palm"),treebark:e("bark_tree"),frond:Bo("frond",{sway:.12,trans:1,bump:.55,tint:[.6,.82,.55],cutoff:.33,rough:.66}),banana:Bo("banana",{sway:.12,trans:1.1,bump:.35,tint:[.85,.95,.7],rough:.62}),twig:Bo("twig",{sway:.12,trans:.75,bump:.75,tint:[.8,.88,.62]}),grass:Bo("grass",{sway:.16,trans:.7,bump:.45,tint:[.74,.82,.52],cutoff:.36})};let n={frond:["frond",{sway:.12,trans:1,bump:.55,tint:[.6,.82,.55],cutoff:.33,rough:.66}],banana:["banana",{sway:.12,trans:1.1,bump:.35,tint:[.85,.95,.7],rough:.62}],twig:["twig",{sway:.12,trans:.75,bump:.75,tint:[.8,.88,.62]}],grass:["grass",{sway:.16,trans:.7,bump:.45,tint:[.74,.82,.52],cutoff:.36}]};t.lite={};for(let s in n)t.lite[s]=Bo(n[s][0],{...n[s][1],lite:!0});return t.dep={frond:gl("frond",.12),banana:gl("banana",.12),twig:gl("twig",.12),grass:gl("grass",.16)},t}add(t,e,n,s,r,o=1,a=1){(this.sp[t]||={l:[]}).l.push([e,n,s,r,o,a])}build(t){let n=o=>o==="grass"||o==="small"||o==="paddy",s=o=>o==="palm"||o==="tree"||o==="ban"||o==="areca",r=t.shadow;this.list=[],this.sw=[];for(let[o,a]of Object.entries(this.sp)){a.kind=gb(o),a.D=mb[a.kind];let l=s(a.kind)||a.kind==="shrub",c=xb[o]||=[0,1,2].map(p=>pb[o](p));a.lod=c.map((p,v)=>{let b=Math.min(a.l.length,v===0?420:v===1?2200:6e3),y=new qe(new Float32Array(b*16),16),M=new qe(new Float32Array(b*3).fill(1),3);y.setUsage(Oi),M.setUsage(Oi);let S=(E,C,P)=>{let R=new Zn(E,(v||P==="proxy")&&this.lite[C]||this.mat[C],1);return R.instanceMatrix=y,R.instanceColor=M,R.count=0,R.frustumCulled=!1,R.matrixAutoUpdate=!1,R.receiveShadow=v<2,R.castShadow=!1,R.renderOrder=[2,3,5][v],this.dep[C]&&(R.customDepthMaterial=this.dep[C]),R.userData={l:v,kind:a.kind},P==="view"&&R.layers.set(dn.view),P==="proxy"&&(R.layers.set(dn.mirror),R.layers.enable(dn.sun),R.castShadow=l,R.userData.kind+="P"),this.scene.add(R),R},x=n(a.kind)&&(a.kind!=="small"||v===2),w=p.map(({m:E,g:C})=>S(C,E,v===0||x?"view":""));if(v===1&&l)for(let E of w)E.castShadow=!0;if(v===2&&s(a.kind))for(let E of w)r.farOnly.push(E);v>0&&!x&&w.forEach((E,C)=>{let P=c[2][C]?.g;if(P&&v===1){let R=[E,E.geometry,P];this.sw.push(R),l&&r.swap.push(R)}});let I=v===0&&!x?c[1].map(({m:E,g:C})=>S(C,E,"proxy")):[];return{ims:w,all:[...w,...I],cnt:b,im4:y,ic:M}});let h=p=>Math.floor(p[0]/26)*4096+Math.floor(p[2]/26);a.l.sort((p,v)=>h(p)-h(v)),a.cells=[];let f=null;a.l.forEach((p,v)=>{let b=h(p);(!f||f.k!==b)&&a.cells.push(f={k:b,x:(Math.floor(p[0]/26)+.5)*26,z:(Math.floor(p[2]/26)+.5)*26,a:v,b:v,d:0}),f.b=v+1}),a.buf=new Float32Array(a.l.length*16);let u=new At,d=new Ie,g=new un,_=ne(0,0,0),m=ne(0,0,0);a.l.forEach(([p,v,b,y,M],S)=>{u.compose(_.set(p,v,b),d.setFromEuler(g.set(0,y,0)),m.set(M,M,M)),u.toArray(a.buf,S*16)}),a.lx=a.lz=1e9,a.la=9,this.list.push(a),a.n=o}this.turn=0,this.stat={},this.vis=[]}update(t,e){Array.isArray(t)||(t=[t]);let n=t.map(o=>{let a=o.matrixWorld.elements,l=Math.hypot(a[8],a[10])||1,c=-a[8]/l,h=-a[10]/l;return{dx:c,dz:h,cx:o.position.x,cz:o.position.z,an:Math.atan2(c,h),half:Math.cos(Math.min(1.35,Math.atan(Math.tan(o.fov*Math.PI/360)*o.aspect)+.3))}}),s=e?99:n.length>1?4:3,r=this.list.length;for(let o=0;o<r&&s>0;o++){let a=this.list[this.turn=(this.turn+1)%r];!e&&this.vq===oe.veg&&a.at?.length===n.length&&n.every((l,c)=>{let h=a.at[c],f=l.an-h.an;return Math.abs(l.cx-h.cx)+Math.abs(l.cz-h.cz)<3&&Math.abs(Math.atan2(Math.sin(f),Math.cos(f)))<.07})||(s--,a.at=n,this.pick(a,n))}this.vq!==oe.veg&&!e&&(this.vq=oe.veg,this.update(t,!0)),this.vq=oe.veg}pick(t,e){let n=oe.veg*(e.length>1?.8:1),s=t.D,r=e.length>1?.6:1,o=s[0]*(n<.6?.42:n<1?.72:1)*r,a=s[1]*(n<.6?.45:n<1?.75:1)*r,l=t.kind==="grass",c=e.length,h=s[2]*(l||t.kind==="small"?n:n<.6?.62:n<1?.85:1)*(c>1?.72:1),f=l?n:1,u=t.kind==="palm"||t.kind==="tree"?22:5,d=[0,0,0],g=this.vis,_=0;for(let b of t.cells){let y=1e9;for(let M of e){let S=b.x-M.cx,x=b.z-M.cz,w=Math.sqrt(S*S+x*x);w>h+19||w>u+19&&S*M.dx+x*M.dz<w*M.half-(u*.5+19)||w<y&&(y=w)}y>1e8||(b.d=y,g[_++]=b)}g.length=_,g.sort((b,y)=>b.d-y.d);let m=t.buf,p=t.l,v=t.lod;for(let b=0;b<_;b++){let y=g[b];for(let M=y.a;M<y.b;M++){let S=M*16,x=9;for(let L=0;L<c;L++){let U=e[L],O=m[S+12]-U.cx,F=m[S+14]-U.cz,V=O*O+F*F;if(V>h*h)continue;let H=Math.sqrt(V),X=O*U.dx+F*U.dz;if(H>u&&X<H*U.half-u*.5)continue;if(l){let st=M*.618%1;if(st>f||H>h*.55&&st<(H/h-.55)*1.8)continue}let Z=H<o?0:H<a?1:2;Z===0&&X<-6&&(Z=1),Z<x&&(x=Z)}if(x===9)continue;let w=v[x];if(d[x]>=w.cnt)continue;let I=d[x]++,E=w.im4.array,C=w.ic.array,P=I*16,R=p[M][5];for(let L=0;L<16;L++)E[P+L]=m[S+L];C[I*3]=R*(1+(1-R)*.4),C[I*3+1]=C[I*3+2]=R}}v.forEach((b,y)=>{let M=d[y];for(let S of b.all)S.count=M,S.visible=M>0;M&&(b.im4.clearUpdateRanges(),b.im4.addUpdateRange(0,M*16),b.im4.needsUpdate=!0,b.ic.clearUpdateRanges(),b.ic.addUpdateRange(0,M*3),b.ic.needsUpdate=!0)}),this.stat[t.n]=d}refl(t){for(let[e,n,s]of this.sw)e.geometry=t?s:n}};var Ng=()=>{let i=new Ar;return i.setAttribute("position",new bt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i},vb="attribute vec4 iP; attribute vec3 iC; varying vec2 u; varying vec3 c; varying float d; void main(){ u = position.xy; c = iC; vec4 mv = viewMatrix * vec4(iP.xyz, 1.); d = length(mv.xyz); mv.z += min(iP.w * .5, d * .2); mv.xy += position.xy * iP.w; gl_Position = projectionMatrix * mv; }",_b="uniform float uFogD; varying vec2 u; varying vec3 c; varying float d; void main(){ float r = length(u); if (r > 1.) discard; float a = pow(1. - r, 3.) * .55 + pow(1. - r, 12.) * 1.4; gl_FragColor = vec4(c * a * exp(-uFogD * uFogD * d * d), 1.); }",Sl=class{constructor(t,e=t.length){let n=this.g=Ng(),s=this.P=new qe(new Float32Array(e*4),4),r=this.C=new qe(new Float32Array(e*3),3);t.forEach(([o,a,l,c,h],f)=>{s.array.set([o,a,l,c],f*4),r.array.set(h,f*3)}),n.setAttribute("iP",s),n.setAttribute("iC",r),n.instanceCount=t.length,this.m=new ie(n,new Xe({transparent:!0,depthWrite:!1,blending:Ir,uniforms:{uFogD:Br.uFogD},vertexShader:vb,fragmentShader:_b})),this.m.frustumCulled=!1,this.m.renderOrder=945}},xu=class{constructor(t,e=2600){let n=Ng(),s=new Float32Array(e*4);for(let r=0;r<s.length;r++)s[r]=Math.random();n.setAttribute("iR",new qe(s,4)),n.instanceCount=e,this.m=new ie(n,new Xe({transparent:!0,depthWrite:!1,uniforms:{uT:$e,uC:{value:new D(.72,.8,.84)}},vertexShader:"attribute vec4 iR; uniform float uT; varying float a, v; void main(){ vec3 B = vec3(34., 17., 34.), w = vec3(-2.6, -17., -1.4) * (.85 + .3 * iR.w); vec3 p = iR.xyz * B + w * uT; p = mod(p - cameraPosition + B * .5, B) - B * .5 + cameraPosition; vec3 dir = normalize(w), toC = normalize(cameraPosition - p), sd = normalize(cross(dir, toC)); float d = length(cameraPosition - p); vec3 q = p + dir * position.y * .30 + sd * position.x * (.0035 + d * .00045); v = position.y; a = smoothstep(1.2, 4., d) * smoothstep(18., 9., d) * step(0., q.y); gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.); }",fragmentShader:"uniform vec3 uC; varying float a, v; void main(){ gl_FragColor = vec4(uC, a * .30 * (1. - v * v)); }"})),this.m.frustumCulled=!1,this.m.renderOrder=960,t.add(this.m)}},vu=class{constructor(t,e){this.spots=e,this.n=5,this.k=64,this.H=new Sl([],this.n*this.k),this.H.g.instanceCount=this.n*this.k;for(let n of[this.H.P,this.H.C])n.setUsage(Oi);t.add(this.H.m),this.b=Array.from({length:this.n},(n,s)=>({t:-s*1.7-1,d:[]}))}update(t,e){let n=this.H.P.array,s=this.H.C.array;this.b.forEach((r,o)=>{if(r.t+=e,r.t>3.1||!r.d.length){r.d.length&&(r.t=-Math.random()*3);let a=this.spots[Math.floor(Math.random()*this.spots.length)];r.x=a[0]+(Math.random()-.5)*90,r.z=a[1]+(Math.random()-.5)*90,r.y=58+Math.random()*40,r.c=new Et().setHSL(Math.random(),.9,.55),r.d=Array.from({length:this.k},()=>{let l=Math.random()*2-1,c=Math.random()*6.283,h=Math.sqrt(1-l*l),f=19+Math.random()*5;return[Math.cos(c)*h*f,l*f,Math.sin(c)*h*f]})}for(let a=0;a<this.k;a++){let l=o*this.k+a,c=r.d[a],h=Math.max(0,r.t),f=(1-Math.exp(-h*1.5))/1.5,u=r.t<0;if(u){let g=Math.max(0,1+r.t/1.1);n[l*4]=r.x,n[l*4+1]=r.y*g,n[l*4+2]=r.z,n[l*4+3]=a||r.t<-1.1?0:1.4}else n[l*4]=r.x+c[0]*f,n[l*4+1]=r.y+c[1]*f-3.2*h*h,n[l*4+2]=r.z+c[2]*f,n[l*4+3]=1.7;let d=u?2:Math.max(0,1-h/3)*(1.6+2.4*Math.exp(-h*5))*(h>1.4?.5+.5*Math.random():1);s[l*3]=r.c.r*d,s[l*3+1]=r.c.g*d,s[l*3+2]=r.c.b*d}}),this.H.P.needsUpdate=this.H.C.needsUpdate=!0}};var yb=new un,Mb=new Ie,Sb=new At,Wr=(i,t,e)=>new D(i,t,e),ls=class{constructor(){this.p={}}add(t,e,n=1,s=0,r=0,o=0,a=0,l=0,c=0){let h=e.attributes.position.count,f=new Float32Array(h*3),u=Array.isArray(n)?n:[n,n,n];for(let d=0;d<h;d++)f.set(u,d*3);e.setAttribute("color",new he(f,3));for(let d of Object.keys(e.attributes))["position","normal","uv","color"].includes(d)||e.deleteAttribute(d);return e.applyMatrix4(Sb.compose(Wr(s,r,o),Mb.setFromEuler(yb.set(l,a,c)),Wr(1,1,1))),(this.p[t]||=[]).push(e),this}box(t,e,n,s,r,o,a,l=1,{ry:c=0,rx:h=0,rz:f=0,uv:u=2}={}){let d=new qs(r,o,a),g=d.attributes.uv,_=[[a,o],[a,o],[r,a],[r,a],[r,o],[r,o]];for(let m=0;m<6;m++)for(let p=0;p<4;p++)g.setXY(m*4+p,g.getX(m*4+p)*_[m][0]/u,g.getY(m*4+p)*_[m][1]/u);return this.add(t,d,l,e,n+o/2,s,c,h,f)}cyl(t,e,n,s,r,o,a,l=1,c=12,h={}){let f=new Ui(o,r,a,c),u=f.attributes.uv;for(let d=0;d<u.count;d++)u.setXY(d,u.getX(d)*r*3,u.getY(d)*a/2);return this.add(t,f,l,e,n+a/2,s,h.ry||0,h.rx||0,h.rz||0)}roof(t,e,n,s,r,o,a,l=0,c=1,h=0){let f=r/2,u=o/2,d=l/2,g=[],_=[],m=[],p=b=>{let y=g.length/3,M=Wr(...b[1]).sub(Wr(...b[0])).normalize(),S=Wr(...b[0]);for(let x of b){g.push(...x);let w=Wr(...x).sub(S),I=w.dot(M);_.push(I/2.4,Math.sqrt(Math.max(0,w.lengthSq()-I*I))/2.4)}m.push(y,y+1,y+2),b.length>3&&m.push(y,y+2,y+3)};p([[-f,0,u],[f,0,u],[d,a,0],[-d,a,0]]),p([[f,0,-u],[-f,0,-u],[-d,a,0],[d,a,0]]),p([[f,0,u],[f,0,-u],[d,a,0]]),p([[-f,0,-u],[-f,0,u],[-d,a,0]]),p([[-f,-.02,-u],[f,-.02,-u],[f,-.02,u],[-f,-.02,u]]);let v=new ee;return v.setAttribute("position",new bt(g,3)),v.setAttribute("uv",new bt(_,2)),v.setIndex(m),v.computeVertexNormals(),this.add(t,v,c,e,n,s,h)}hull(t,e,n,s){let r=[],o=[],a=[],l=[];for(let[g,_,m,p,v]of e)for(let[b,y,M]of[[-_,m,0],[-(_+p)/2-.02,m*.55,1],[-p,0,0],[0,-v,0],[p,0,0],[(_+p)/2+.02,m*.55,1],[_,m,0]])r.push(b,y,g),o.push(...M&&s?s:n),a.push(g/2,y/2);let h=e.length;for(let g=0;g<h-1;g++)for(let _=0;_<6;_++){let m=g*7+_;l.push(m,m+1,m+8,m,m+8,m+7)}for(let g=0;g<h-1;g++){let _=g*7;l.push(_,_+7,_+13,_,_+13,_+6)}let f=new ee;f.setAttribute("position",new bt(r,3)),f.setAttribute("uv",new bt(a,2)),f.setIndex(l);let u=f.toNonIndexed();u.computeVertexNormals();let d=new Float32Array(u.attributes.position.count*3);return l.forEach((g,_)=>{d.set(o.slice(g*3,g*3+3),_*3)}),u.setIndex([...Array(l.length).keys()]),this.add(t,u,1),u.setAttribute("color",new he(d,3)),this}tube(t,e,n,s=1,r=6,o=!1){return this.add(t,new Ha(new wo(e,o),e.length*3,n,r),s)}parts(){return Object.entries(this.p).map(([t,e])=>({mat:t,g:hl(e,!1)}))}},Rn=()=>new ls;var ai=[1,.74,.38];var _u=(i,t=1,e=1)=>{let n=new Et().setHSL(i,t,.5*e);return[n.r,n.g,n.b]},yu=(i,t,e,n,s=1)=>i.cyl("brass",t,e,n,.16*s,.1*s,.22*s,1,8).cyl("brass",t,e+.2*s,n,.22*s,.05*s,.3*s,1,8).cyl("brass",t,e+.48*s,n,.05*s,.01,.42*s,1,6);function bb(){let i=Rn(),t=26,e=34;for(let n=0;n<t;n++)i.box("concrete",0,-1.2,-.6-n*.52,e-(n>8?6:0)-(n>17?6:0),1.55+n*.235,.54,.82+.18*(n*7%3)/2,{uv:3});for(let n of[-1,1]){i.box("laterite",n*18.2,-1.2,-4,2.2,3.6,8.4,.9),i.box("concrete",n*18.2,2.35,-4,2.5,.22,8.7,1),i.box("laterite",n*11.6,-1.2,-11.4,1.4,7.6,6.4,.9),i.box("concrete",n*11.6,6.35,-11.4,1.7,.2,6.7,1);for(let s of[-1.4,-6.6])i.cyl("concrete",n*18.2,2.5,s,.22,.16,1.5,1,8),i.cyl("brass",n*18.2,3.9,s,.42,.3,.16,1,12)}return i.parts()}function wb(){let i=Rn();for(let t of[-1,1]){i.box("laterite",t*3.7,0,0,3.8,.7,5.4,1),i.box("plaster",t*3.7,.7,0,3.5,3.6,5,.97),i.box("plaster",t*3.7,4.1,0,3.8,.28,5.3,.8);for(let e of[-1,1])i.box("darkwood",t*3.7,1.7,e*2.52,1,1.5,.08,1.2)}i.box("plaster",0,3.6,0,4.2,.75,4.6,.92),i.box("darkwood",0,.7,-1.9,3.8,2.9,.14,1.1);for(let t=0;t<6;t++)for(let e=0;e<5;e++)i.cyl("brass",-1.6+t*.64,1.05+e*.52,-1.8,.05,.02,.08,1,6,{rx:Math.PI/2});i.roof("rooftile",0,4.35,0,13.4,8.4,2.3,8.2,1),i.box("plank",0,5.7,0,8.6,1.7,3.9,.7);for(let t=0;t<26;t++)for(let e of[-1,1])i.box("darkwood",-4.2+t*.336,5.7,e*2.02,.09,1.55,.1,1.7);for(let t=0;t<12;t++)for(let e of[-1,1])i.box("darkwood",e*4.36,5.7,-1.85+t*.336,.1,1.55,.09,1.7);i.roof("rooftile",0,7.35,0,11.4,6.6,2.7,6.4,1.04);for(let t of[-3,0,3])yu(i,t,9.95,0,1.1);return i.parts()}function Tb(){let i=Rn(),t=(e,n,s,r,o)=>{let a=new Ui(s,n,r,40,1,!0),l=a.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,l.getX(c)*16,l.getY(c)*r/1.6);i.add("rooftile",a,o,0,e+r/2,0)};i.cyl("concrete",0,0,0,6.2,6.2,.5,.75,40),i.cyl("concrete",0,.5,0,5.8,5.8,.5,.85,40),i.cyl("laterite",0,1,0,5.1,5.1,2.9,.95,40);for(let e=0;e<30;e++){let n=e/30*6.283;i.box("darkwood",Math.sin(n)*5.35,1,Math.cos(n)*5.35,.12,2.8,.12,1.5,{ry:n})}for(let e=0;e<7;e++)i.add("brass",new Xs(5.42,.035,5,60),1,0,1.3+e*.36,0,0,Math.PI/2);i.box("darkwood",0,1,5.3,1.7,2.4,.5,1.2);for(let e=0;e<5;e++)i.box("concrete",0,0,7.6-e*.36,2.6,.2*(e+1),.4,.95);return t(3.5,7.4,4.2,2.4,1),i.cyl("plank",0,5.6,0,3.9,3.9,.7,.6,32),t(6,5,.12,4.9,1.04),yu(i,0,10.8,0,1.9),i.parts()}function Eb(){let i=Rn();i.box("concrete",0,0,0,1.9,.5,1.9,.9).box("concrete",0,.5,0,1.3,.5,1.3,1),i.cyl("brass",0,1,0,.17,.11,12.5,1,14);for(let t=0;t<12;t++)i.cyl("brass",0,1.8+t,0,.21,.21,.1,1.1,14);return i.box("brass",0,13.4,.4,.07,.07,1),yu(i,0,13.5,0,.8),i.parts()}function Ab(){let i=Rn();i.cyl("concrete",0,0,0,.7,.6,.5,.8,12),i.cyl("concrete",0,.5,0,.22,.16,4,.85,10);for(let t=0;t<7;t++){let e=.95-t*.11;i.cyl("brass",0,1+t*.5,0,e,e*.9,.06,1,18);for(let n=0;n<8;n++){let s=n/8*6.283;i.cyl("glow",Math.sin(s)*e*.92,1.08+t*.5,Math.cos(s)*e*.92,.035,.008,.13,ai,5)}}return i.parts()}function Rb(){let i=Rn(),t=40,e=30;for(let[n,s,r,o]of[[0,-e/2,t,.9],[-t/2,0,.9,e],[t/2,0,.9,e],[-13,e/2,14,.9],[13,e/2,14,.9]])i.box("laterite",n,-.6,s,r,3,o,.95),i.roof("rooftile",n,2.38,s,Math.max(r,o)+.3,1.7,.55,Math.max(r,o)-.4,.95,r>o?0:Math.PI/2);return i.parts()}function vp(i){return()=>{let t=Rn(),e=new Fa(.62,.24,10,1,!0);return t.add("cloth",e,i,0,2.12,0),t.cyl("paint",0,1.15,0,.012,.012,1.05,.2,5),t.parts()}}function Cb(){let i=Rn();i.cyl("paint",0,0,0,.13,.11,.5,[.05,.1,.09],8).cyl("paint",0,.5,0,.06,.045,4.3,[.05,.1,.09],8);for(let t of[-1,1])i.box("paint",t*.42,4.62,0,.85,.06,.06,[.05,.1,.09]),i.add("glow",new wn(.19,12,8),ai.map(e=>e*1.5),t*.84,4.52,0),i.cyl("paint",t*.84,4.66,0,.22,.04,.14,[.05,.1,.09],10);return i.parts()}function Ib(){let i=Rn();return i.cyl("paint",0,-.35,0,.55,.62,.55,[.55,.03,.02],14).cyl("paint",0,.2,0,.62,.6,.1,[.75,.72,.66],14).cyl("paint",0,.3,0,.5,.16,.95,[.55,.03,.02],10).cyl("paint",0,.62,0,.36,.3,.16,[.75,.72,.66],10),i.add("glow",new wn(.12,10,8),[1,.25,.12],0,1.36,0),i.parts()}function Pb(){let i=Rn(),t=[.03,.16,.3],e=[.74,.74,.7];i.hull("paint",[[-7.4,1.35,1.15,1.2,.3],[-5,1.75,1.1,1.55,.5],[2.5,1.75,1.15,1.5,.5],[5.4,1.3,1.4,.95,.45],[7.5,.12,1.95,.05,.2]],t,e),i.box("plank",0,1.05,-1,3.3,.1,12,.8);for(let n of[-1,1]){i.box("paint",n*1.55,1.1,-1.6,.08,.75,10.4,e),i.box("paint",n*1.55,2.75,-1.6,.08,.35,10.4,e);for(let s=0;s<7;s++)i.box("paint",n*1.55,1.8,-6.6+s*1.7,.1,1,.12,e);i.box("glow",n*1,2.96,-1.6,.1,.05,9,ai.map(s=>s*.9))}for(let n=0;n<6;n++)i.box("plank",0,1.15,-5.8+n*1.6,2.5,.45,.45,.7);return i.box("paint",0,3.08,-1.6,3.7,.14,11,e),i.box("paint",0,1.1,3.9,2.2,2.5,1.5,[.62,.1,.05]),i.box("glow",0,2.3,4.67,1.7,.7,.04,ai.map(n=>n*.5)),i.box("paint",0,3.6,3.9,2.5,.1,1.9,e),i.cyl("paint",0,3.7,3.6,.04,.03,1.7,e,6),i.add("glow",new wn(.09,8,6),[1,1,.9],0,5.45,3.6),i.add("glow",new wn(.08,8,6),[.1,1,.3],-1.6,3.35,3.4),i.add("glow",new wn(.08,8,6),[1,.12,.06],1.6,3.35,3.4),i.parts()}function Lb(){let i=Rn(),t=[.02,.22,.3],e=[.8,.28,.03],n=[.76,.74,.66];i.hull("paint",[[-5.8,1.25,1.35,1.1,.3],[-3.5,1.6,1.25,1.4,.5],[1.5,1.6,1.4,1.35,.5],[4.2,1.05,2,.7,.4],[6.4,.1,2.9,.05,.2]],t,e),i.box("plank",0,1.15,-1.2,2.9,.1,8.4,.75),i.box("paint",0,1.25,-2.4,2,2,2.6,n),i.box("paint",0,3.25,-2.4,2.5,.12,3.2,e);for(let s of[-1,1])i.box("glow",s*1.01,2.3,-2.4,.03,.5,1.6,ai.map(r=>r*.45));i.box("glow",0,2.3,-1.09,1.5,.55,.03,ai.map(s=>s*.5)),i.cyl("paint",0,1.25,1.2,.08,.05,5,[.5,.3,.1],8),i.cyl("paint",0,3,-.9,.05,.04,4.2,[.5,.3,.1],6,{rx:-.95}),i.add("glow",new wn(.11,8,6),[1,.95,.8],0,6.3,1.2);for(let s=0;s<5;s++)i.add("paint",new wn(.17,8,6),e,-.9+s*.45,1.45,3.4);i.box("net",0,1.3,.1,1.8,.5,1.6,1);for(let s=0;s<9;s++)i.box("cloth",0,6-Math.abs(s-4)*.55,1.2+(s-4)*1.05,.02,.32,.3,_u(s*.13,.9,.9));return i.parts()}function Nb(){let i=Rn(),t=[.42,.2,.03];for(let e of[-9,9])for(let n of[-7,7])i.box("paint",e,0,n,1.6,34,1.6,t);for(let e of[-7,7])i.box("paint",0,33,e,20,1.8,1.6,t),i.box("paint",0,12,e,18,1.2,1.2,t);i.box("paint",14,35,0,74,2.2,3,t),i.box("paint",-2,35,0,1.6,20,1.6,t),i.box("paint",22,44.5,0,52,.5,.5,t,{rz:-.33}),i.box("paint",-13,45,0,30,.5,.5,t,{rz:.62}),i.box("paint",-14,37,0,9,5,6,[.6,.6,.55]);for(let e=0;e<7;e++)i.add("glow",new wn(.38,8,6),e%3?ai:[1,.15,.1],-18+e*11,38,0);return i.parts()}function Db(){let i=Rn(),t=[.95,.9,.74],e=(n,s,r,o)=>{i.box("plaster",0,n,0,s,3.7,r,t);for(let a of[-1,1])for(let l=0;l<o;l++){let c=-s/2+(l+.5)*s/o;i.cyl("plaster",c-s/o/2+.02,n,a*(r/2+1.5),.2,.17,3.2,1.05,10),i.box("darkwood",c,n+.5,a*(r/2+.02),1.1,2.2,.08,1);let h=new Xs(s/o/2-.2,.12,6,14,Math.PI);i.add("plaster",h,1.05,c,n+2.75,a*(r/2+1.5))}for(let a of[-1,1])i.box("plaster",0,n+3.35,a*(r/2+1.5),s+.5,.4,.5,1),i.box("concrete",0,n-.02,a*(r/2+.9),s+.4,.14,1.9,1)};i.box("laterite",0,-.6,0,27,1.5,15,.9),e(.9,23,9,11),i.roof("rooftile",0,4.65,0,26.6,13.4,1.6,22,.95),i.box("plaster",0,4.6,0,19,4.3,8,t);for(let n of[-1,1])for(let s=0;s<9;s++)i.box("darkwood",-8+s*2,6.2,n*4.02,1,1.7,.08,1),i.box("glow",-8+s*2,6.3,n*4.04,.7,1.3,.06,ai.map(r=>r*.28));i.roof("rooftile",0,8.85,0,21.6,10.6,3.2,13,1.02),i.box("plaster",0,.9,5.4,6.4,8.4,3.2,t),i.box("darkwood",0,1,7.02,2,2.9,.1,1.1),i.box("plaster",0,4.4,7.05,6.8,.3,.4,.85);for(let n of[-1.9,0,1.9])i.box("darkwood",n,5.4,7.02,1.05,2.3,.1,1),i.box("glow",n,5.55,7.06,.72,1.8,.06,ai.map(s=>s*.3));i.roof("rooftile",0,9.2,5.4,7.6,4.6,2.2,3.4,1);for(let n of[-6,0,6])yu(i,n,11.95,0,1);for(let n=0;n<6;n++)i.box("concrete",0,-.6,10.4-n*.4,7,.25*(n+1),.42,.95);return i.parts()}function Ub(){let i=Rn();for(let t=0;t<8;t++)i.cyl("paint",0,t*4.4,0,4.2-t*.24,4.2-(t+1)*.24,4.4,t%2?[.75,.73,.68]:[.55,.04,.03],20);return i.cyl("paint",0,35.2,0,3,3,.5,[.7,.7,.66],20).cyl("glow",0,35.7,0,1.3,1.3,2.4,ai.map(t=>t*1.6),14).cyl("paint",0,38.1,0,1.8,.1,1.8,[.5,.04,.03],14),i.parts()}var Dg=()=>({ghat:bb(),gopuram:wb(),shrine:Tb(),mast:Eb(),lampTower:Ab(),yard:Rb(),brollyA:vp([.02,.02,.025])(),brollyB:vp([.3,.03,.04])(),brollyC:vp([.03,.1,.26])(),lamp:Cb(),buoy:Ib(),ferry:Pb(),trawler:Lb(),crane:Nb(),palace:Db(),lighthouse:Ub()});function bl(i,{h:t=6.4,lamps:e=!1}={}){let n=Rn(),s=i+44,r=1;n.box("concrete",0,t,0,s,.9,9,.85,{uv:4}),n.box("concrete",0,t-.8,0,s,.8,6,.7,{uv:4}),n.box("paint",0,t+.9,0,s,.05,6.6,[.055,.055,.06]);for(let o of[-1,1]){n.box("concrete",0,t+.9,o*4.2,s,.22,.8,1),n.box("concrete",0,t+1.75,o*4.4,s,.14,.22,1.05);for(let a=-s/2+1;a<s/2;a+=2)n.box("concrete",a,t+1.1,o*4.4,.18,.7,.18,1)}for(let o of[-i/2-1.2,i/2+1.2]){for(let a of[-2.4,2.4])n.cyl("concrete",o,-3,a,.75,.75,t+2.6,.8,14);n.box("concrete",o,t-1.5,0,1.9,.8,8,.8)}for(let o of[-1,1])for(let a=0;a<9;a++){let l=o*(s/2+1.5+a*3),c=t+.9-(a+.5)*(t+.4)/9;n.box("laterite",l,-1,0,3.05,c+1,9,.8)}if(e)for(let o=-s/2+6;o<s/2;o+=14)for(let a of[-1,1])n.cyl("paint",o,t+1.1,a*4.1,.07,.05,4.6,[.3,.3,.3],6),n.box("glow",o,t+5.6,a*3.5,.24,.07,1,ai.map(l=>l*1.6));return n.parts()}function Ug(i){let t=Rn(),e=i+9,n=8.8,s=l=>3.2+1.5*Math.sin(l*Math.PI),r=l=>2.4+n*Math.sin(l*Math.PI),o=28,a=(l,c,h)=>Wr((l-.5)*e,h(l),c);for(let l of[-1.6,1.6]){t.tube("paint",Array.from({length:13},(c,h)=>a(h/12,l,r)),.24,[.72,.72,.74],8);for(let c=0;c<3;c++)for(let h=0;h<o;h++){let f=a(h/o,l,r),u=a((h+.94)/o,l,r),d=u.clone().sub(f),g=_u((h/o+c*.33)%1,1,1).map(_=>_*.62+.01);for(let _ of[-1,1])t.box("glow",(f.x+u.x)/2,(f.y+u.y)/2-.24+c*.22,l+_*(.26-Math.abs(c-1)*.05),d.length(),.15,.07,g,{rz:Math.atan2(d.y,d.x)})}for(let c=1;c<16;c++){let h=c/16,f=a(h,l,s),u=a(h,l,r);u.y>f.y+.4&&t.cyl("paint",f.x,f.y,l,.035,.035,u.y-f.y,[.6,.6,.62],5)}t.tube("paint",Array.from({length:9},(c,h)=>a(h/8,l,f=>s(f)+1)),.05,[.7,.7,.7],6)}for(let l=0;l<18;l++){let c=a(l/18,0,s),h=a((l+1)/18,0,s),f=h.clone().sub(c);t.box("concrete",(c.x+h.x)/2,(c.y+h.y)/2-.15,0,f.length()+.05,.24,3.3,1,{rz:Math.atan2(f.y,f.x)})}for(let l of[-1,1]){t.box("concrete",l*(e/2+.3),-1.5,0,1.6,4.9,4.2,.9);for(let c=0;c<9;c++)t.box("concrete",l*(e/2+1.4+c*.42),-1,0,.44,4.1-c*.36,3.2,.95)}return t.parts()}function Fg(i,t,e,n,s,r=0){let o=Rn(),a=e*3.3,l=(h,f)=>{let u=h.attributes.uv;for(let d=0;d<u.count;d++)u.setXY(d,Math.round(u.getX(d))*Math.round(f/3.2)/16+n%16/16,Math.round(u.getY(d))*e/32+n*7%32/32);return h};for(let[h,f,u,d]of[[i,0,t/2,0],[i,0,-t/2,Math.PI],[t,i/2,0,Math.PI/2],[t,-i/2,0,-Math.PI/2]])o.add("tower",l(new _i(h,a),h),s,f,a/2,u,d);o.box("concrete",0,a,0,i,.3,t,.5);for(let[h,f,u,d]of[[0,t/2,i,.3],[0,-t/2,i,.3],[i/2,0,.3,t],[-i/2,0,.3,t]])o.box("concrete",h,a,f,u,1.1,d,.6);if(o.box("concrete",i*.15,a,0,i*.3,3.4,t*.4,.5),r===1&&(o.cyl("paint",i*.15,a+3.4,0,.12,.05,9,[.5,.5,.5],6),o.add("glow",new wn(.35,8,6),[1,.1,.06],i*.15,a+12.4,0)),r===2)for(let[h,f,u,d]of[[0,t/2+.1,i,.15],[i/2+.1,0,.15,t],[-i/2-.1,0,.15,t]])o.box("glow",h,a+.3,f,u,.35,d,_u(n*.37%1,1,.9));r===3&&o.box("glow",0,a+.2,t/2+.1,i,.25,.15,ai);let c=Math.floor(i/3.4);for(let h=0;h<c;h++){let f=(n*13+h*7)%9;if(f>6)continue;let u=(h-(c-1)/2)*3.4;o.box("glow",u,.35,t/2+.06,2.5,1.7,.06,ai.map(d=>d*(.1+f*.03))),o.box(f%2?"glow":"paint",u,2.2,t/2+.16,2.8,.42,.16,_u((f*.23+n*.1)%1,.85,f%2?.3:.5))}return o.parts()}function Og(i,t,e){let n=new _i(i,t),s=n.attributes.uv;for(let r=0;r<4;r++)s.setY(r,1-(e+1-s.getY(r))/4);return new ls().add("neon",n,1).box("paint",0,-t/2,-.12,i+.3,t+.2,.12,[.02,.02,.025]).parts()}var zg={alappuzha(i){let{by:t,stand:e,people:n,village:s,bridge:r,net:o,moored:a,bunt:l,gate:c,canoes:h,parasols:f}=i;c(0);for(let[u,d]of[[14,1],[18,-1],[-16,1],[-14,-1],[-46,1],[-44,-1],[-76,1],[-108,1]])e(u,d,6.8,u>0?14:10);n(44,1,1.2,16,26),n(48,-1,1.2,12,22),f([32,58,-30,-62,-92]),t("church",104,1,15,{r:11}),t("house2",74,-1,13,{r:7}),t("house1",122,-1,12,{r:7.5}),t("washing",131,-1,4.5,{r:2.5,turn:.4}),t("house1b",160,1,12,{r:7.5}),t("jetty",160,1,1.2,{dy:-.55}),t("house1",214,-1,8.6,{r:7}),t("teashop",236,1,4.6,{r:4.5}),n(236,1,1,9,9),t("house2b",252,-1,9.5,{r:6.5}),t("house1b",268,1,9,{r:7}),t("house2",290,1,10.5,{r:6.5}),t("house1",284,-1,8.8,{r:7}),t("house1b",312,-1,9.5,{r:7}),n(252,-1,.9,8,12),n(284,1,.9,9,16),n(312,-1,.9,8,14),t("jetty",226,-1,.7,{dy:-.58}),t("jetty",300,1,.7,{dy:-.58}),t("washing",276,1,3.4,{r:2.2}),t("washing",299,-1,3.8,{r:2.2}),r(262),t("house2",366,1,11,{r:6.5}),t("house1",392,1,9.5,{r:7}),t("house1b",418,1,10,{r:7}),t("jetty",380,1,.7,{dy:-.58}),n(384,1,.9,9,18),n(410,1,.9,6,12),t("house1",356,-1,13,{r:7});for(let[u,d,g,_]of[[622,1,-1.2,.1],[650,1,-1.4,-.1],[682,1,-1,.15],[778,-1,-1.2,0],[804,-1,-1.3,.1]])o(u,d,g,_);for(let[u,d,g,_]of[[596,-1,-3.2,.06],[636,-1,-3.4,-.05],[700,1,-4.5,.08]])a("houseboat",u,d,g,_);t("teashop",712,-1,5.5,{r:4.5}),t("house2b",742,1,14,{r:7}),t("house1",664,-1,13,{r:7}),t("house1b",584,1,14,{r:7}),t("house1",850,1,12,{r:7}),t("temple",938,1,13,{r:9}),t("house2",902,-1,10,{r:6.5}),t("house1b",926,-1,9.2,{r:7}),t("house1",958,-1,9.2,{r:7}),t("house2b",982,-1,10.5,{r:6.5}),t("teashop",908,1,4.6,{r:4.5}),t("jetty",938,1,.7,{dy:-.58}),t("jetty",970,-1,.7,{dy:-.58}),n(910,1,.9,9,12),n(938,1,1,20,26,3),n(930,-1,.9,9,20),n(970,-1,.9,10,20),r(996,6),e(1108,-1,6.5,12),s(1130,1320,-1,{d:11}),t("teashop",1330,1,5,{r:4.5}),n(1332,1,1,10,14),s(1370,1480,1,{step:34}),t("church",1440,-1,15,{r:11}),n(1440,-1,1,14,22),s(1505,1592,1,{d:9}),s(1512,1580,-1,{d:9,tea:.5}),r(1545),s(1625,1690,1,{step:32}),e(1666,-1,6.5,10);for(let[u,d]of[[1722,1],[1752,1],[1784,1],[1812,1]])o(u,d,-1.1,i.R.u(-.15,.15));a("houseboat",1850,1,-3.4,.05),s(1900,1990,1,{step:30}),t("house1",1965,-1,12,{r:7}),s(2016,2116,-1,{d:10,step:25}),t("temple",2150,1,14,{r:9}),n(2150,1,1,18,24,3),e(2196,1,6.5,12),e(2228,1,6.5,12);for(let[u,d,g,_]of[[2262,1,-3.6,.05],[2284,1,-3.4,-.05],[2306,1,-3.8,.04],[2420,1,-4,.06]])a("houseboat",u,d,g,_);e(2360,1,6.5,12),e(2392,1,6.5,12),e(2480,1,6.5,12),h([[86,1],[170,-1],[222,1],[246,-1],[306,1],[322,-1],[372,1],[404,1],[440,1],[520,1],[592,1],[730,-1],[760,-1],[832,1],[866,-1],[916,-1],[952,-1],[1026,1],[1060,-1],[1100,1],[1130,-1],[1190,-1],[1275,-1],[1345,1],[1398,1],[1470,-1],[1522,1],[1566,-1],[1640,1],[1700,1],[1880,1],[1930,-1],[1980,1],[2040,-1],[2090,-1],[2170,1],[2340,-1],[2450,-1],[2520,-1]]);for(let u of[36,60,-34,-66,232,278,304,372,402,912,950,976,1110,1136,1520,1570,1905,2040,2100,2200])l(u);i.spectators(),i.wallPoles()},aranmula(i){let{R:t,by:e,put:n,stand:s,people:r,village:o,bunt:a,gate:l,canoes:c,parasols:h,add:f,face:u}=i;l(0);let d=yt(82),g=u(d,1),_=(m,p=0)=>{let v=qt(82,d.w/2+m);return[v.x+d.tx*p,v.z+d.tz*p]};{let[m,p]=_(0);n("ghat",m,0,p,g,1)}{let[m,p]=_(20);n("gopuram",m,5.9,p,g,1.3,11)}{let[m,p]=_(40);n("shrine",m,5.9,p,g,1.25,10),n("yard",m,5.9,p,g,1)}{let[m,p]=_(27.5,0);n("mast",m,5.9,p,g,1,2)}for(let m of[-9.5,9.5]){let[p,v]=_(17.5,m);n("lampTower",p,5.9,v,g,1,1.5)}{let[m,p]=_(37,13);n("temple",m,5.9,p,g,.8,7)}for(let[m,p]of[[36,-14],[44,8],[30,15],[31,-15]])Qn.push([..._(m,p),7]);for(let m=-1;m<15;m+=4)for(let p=-16;p<=16;p+=4)Qn.push([..._(m,p),3.4]);for(let m=0;m<9;m++)for(let p=0;p<11-(m>5?4:0);p++)if(t()<.82){let v=m*2+5,[b,y]=_(.6+v*.52+.05,(p-(m>5?3:5))*2.3+(t()-.5));f(b,.35+v*.235,y,g+(t()-.5)*.4,82,t.pick(i.mood),.97)}for(let m of[-12,-7,7,12]){let p=qt(82+m,d.w/2-1.6);n("chundan",p.x,.02,p.z,Math.atan2(d.tx,d.tz)+(t()-.5)*.08,1),n(m%2?"umbrella":"umbrellaG",p.x,.25,p.z,0,.8)}for(let[m,p]of[[16,1],[40,1],[20,-1],[44,-1],[-18,-1],[-20,1],[122,1],[112,-1],[140,-1]])s(m,p,7,11);h([4,28,52,-34,128]);for(let m of[34,118,-30,1160,1200])a(m,8);for(let[m,p,v]of[[170,330,1],[210,420,-1],[470,560,1],[600,730,-1],[690,800,1],[880,1010,-1],[930,1120,1],[1240,1380,1],[1400,1530,-1],[1560,1700,1],[1760,1880,-1],[1900,2040,1],[2090,2210,-1],[2240,2330,1]])o(m,p,v,{d:15,step:36,crowd:7,tea:.12,skip:.14});e("church",560,-1,18,{r:11}),r(560,-1,2,14,22,2),e("temple",1300,-1,18,{r:9}),r(1300,-1,2,16,22,3),s(1610,-1,7,12),s(1820,1,7,12),i.span(bl(yt(1180).w,{h:6.6}),1180);for(let m=0;m<16;m++){let p=yt(1180),v=(m/15-.5)*p.w*1.1;f(p.x-p.tz*v-p.tx*3.9,7.55,p.z+p.tx*v-p.tz*3.9,Math.atan2(-p.tx,-p.tz)+(t()-.5)*.3,1180,t.pick(i.mood),1)}c([[150,1],[200,-1],[290,1],[380,-1],[450,1],[520,1],[640,-1],[700,1],[780,-1],[860,1],[960,-1],[1040,1],[1130,-1],[1260,1],[1350,-1],[1440,1],[1500,-1],[1580,1],[1680,-1],[1780,1],[1860,-1],[1950,1],[2060,1],[2140,-1],[2300,1],[2380,1],[2430,-1]]),i.spectators(1.05)},kasaragod(i){let{R:t,by:e,put:n,stand:s,people:r,village:o,net:a,moored:l,bunt:c,gate:h,canoes:f,parasols:u,add:d}=i;h(0);for(let[g,_]of[[16,1],[20,-1],[-16,1],[-18,-1],[44,1],[-50,1]])s(g,_,6.8,12);u([34,62,-34]);for(let[g,_,m]of[[96,230,1],[120,250,-1],[330,440,1],[500,590,-1],[640,740,1],[880,1010,-1],[1e3,1100,1],[1180,1290,-1],[1295,1365,1],[1440,1560,-1],[1640,1740,1],[1850,1950,-1],[1960,2040,1],[2210,2330,-1],[2350,2470,1]])o(g,_,m,{d:11,step:33,crowd:7,tea:.22,skip:.12});for(let[g,_,m,p]of[[1010,-1,-3.2,.05],[1050,1,-3.4,-.04],[1120,-1,-3.6,.06],[2270,1,-3.4,.05]])l("houseboat",g,_,m,p);for(let[g,_]of[[930,1],[962,1],[2150,-1],[2180,-1]])a(g,_,-1.1,(t()-.5)*.3);i.span(bl(yt(1130).w,{h:6.8}),1130);for(let g=0;g<18;g++){let _=yt(1130),m=(g/17-.5)*_.w*1.1;d(_.x-_.tz*m-_.tx*3.9,7.75,_.z+_.tx*m-_.tz*3.9,Math.atan2(-_.tx,-_.tz)+(t()-.5)*.3,1130,t.pick(i.mood),1)}e("temple",700,-1,15,{r:9}),r(700,-1,1,16,22,3),e("church",1590,1,16,{r:11}),r(1590,1,1,12,22),s(1330,-1,6.8,10),s(2060,-1,6.8,10),c(40),c(-30),c(1310),c(1350),f([[84,1],[150,-1],[220,1],[300,-1],[360,1],[450,-1],[540,1],[610,-1],[690,1],[780,-1],[860,1],[1080,1],[1210,1],[1320,-1],[1420,1],[1520,-1],[1610,1],[1700,-1],[1790,1],[1880,1],[1990,-1],[2110,1],[2240,-1],[2400,-1],[2500,1]]),i.spectators(1);for(let g of i.crowd)(g.k==="women"||g.k==="menClap")&&g.c<.72&&g.y<7&&n(["brollyA","brollyA","brollyB","brollyC"][Math.floor(g.ph*4)],g.x,g.y+(g.sc<.8?-.45:0),g.z,g.c*6,1);new xu(i.scene)},kochi(i){let{R:t,put:e,stand:n,people:s,village:r,net:o,moored:a,bunt:l,gate:c,canoes:h,add:f,by:u,raw:d}=i,g=[1,.66,.3],_=(M,S,x,w,I)=>{let E=new ls;for(let C=M;C<S;C+=4){let P=yt(C),R=qt(C+2,x*(P.w/2+(w+I)/2));E.box("concrete",R.x,-.4,R.z,I-w,1.02,4.3,.72+.12*((C/4|0)%2),{ry:Math.atan2(P.tx,P.tz)})}i.place(E.parts(),0,0,0)},m=(M,S,x,w=null)=>{let I=yt(M),E=qt(M,S*(I.w/2+x)),C=w??Math.max(.1,An(E.x,E.z));Ve(E.x,E.z)<.2||(e("lamp",E.x,C,E.z,Math.atan2(I.tx,I.tz),1,.5),i.halo(E.x,C+4.5,E.z,2.6,g.map(P=>P*.85)))},p=(M,S,x)=>{let w=new ls,I=[.55,.56,.58];for(let E=M;E<S;E+=3){let C=yt(E),P=qt(E,x*(C.w/2+.75)),R=qt(E+3,x*(yt(E+3).w/2+.75)),L=Math.hypot(R.x-P.x,R.z-P.z),U=Math.atan2(R.x-P.x,R.z-P.z);w.cyl("paint",P.x,.55,P.z,.05,.05,1,I,6);for(let O of[1,1.5])w.box("paint",(P.x+R.x)/2,O,(P.z+R.z)/2,.06,.06,L,I,{ry:U})}i.place(w.parts(),0,0,0)},v=(M,S,x,w,I,E,C,P)=>{let R=yt(M),L=qt(M,S*(R.w/2+x));if(Ve(L.x,L.z)<Math.max(w,I)*.6||!nr(L.x,L.z,Math.max(w,I)*.62))return!1;let U=i.face(R,S),O=[[.6,.55,.47],[.42,.46,.52],[.6,.47,.36],[.5,.52,.46],[.42,.39,.44]][C%5];return i.place(Fg(w,I,E,C*5+3,O,P),L.x,Math.max(0,An(L.x,L.z))-.3,L.z,U,Math.max(w,I)*.6),[L,U,E*3.3,I]};c(0),_(-150,470,-1,.5,8),_(-40,330,1,.5,5),_(500,700,1,.5,4),_(500,700,-1,.5,4),p(-150,-30,-1),p(60,470,-1),p(500,700,1),p(500,700,-1);for(let[M,S]of[[16,1],[20,-1],[-18,-1],[44,1],[48,-1],[72,1]])n(M,S,6.8,12);for(let M of[30,60,-34])l(M,8);let b=0;for(let M=-170;M<500;M+=31)v(M+t.u(-4,4),-1,t.u(34,44),t.u(17,24),t.u(14,18),t.i(11,26),b++,t.i(0,3));for(let M=-190;M<640;M+=36)v(M+t.u(-6,6),-1,t.u(74,92),t.u(18,28),t.u(15,22),t.i(16,34),b++,t.i(0,3));for(let M=508;M<720;M+=24)for(let S of[1,-1])v(M,S,t.u(17,22),t.u(13,17),12,t.i(4,11),b++,t.i(0,3));for(let M=120;M<420;M+=40)v(M,1,t.u(46,60),t.u(16,22),15,t.i(5,13),b++,t.i(0,3));for(let M=740;M<1e3;M+=44)v(M,1,t.u(60,80),20,16,t.i(8,20),b++,1);for(let[M,S,x,w,I]of[[110,-1,16,0,15],[250,-1,16,2,13],[390,-1,16,1,13],[600,1,12.5,2,9]]){let E=yt(M),C=qt(M,S*(E.w/2+x));i.place(Og(I,I/5,w),C.x,7.5,C.z,i.face(E,S));let P=new ls;for(let R of[-I*.4,I*.4])P.box("paint",R,-7.5,-.3,.3,7,.3,[.06,.06,.07]);i.place(P.parts(),C.x,7.5,C.z,i.face(E,S))}for(let M=-146;M<470;M+=19)m(M,-1,4.6,.6);for(let M=-30;M<330;M+=24)m(M,1,3.4,.6);for(let M=506;M<700;M+=21)m(M,1,2.6,.6),m(M+10,-1,2.6,.6);for(let M=730;M<Me-160;M+=33)m(M,t()<.5?1:-1,3.2);for(let M=-140;M<460;M+=9)t()<.8&&s(M,-1,1.4,t.i(3,7),8,2.4,.62);for(let M=506;M<696;M+=9)for(let S of[1,-1])t()<.7&&s(M,S,1.3,t.i(2,5),7,1.6,.62);i.span(Ug(yt(560).w),560);for(let M=0;M<9;M++){let S=yt(560),x=(M/8-.5)*S.w*.8;f(S.x-S.tz*x,4.55-Math.abs(M-4)*.1,S.z+S.tx*x,Math.atan2(-S.tx,-S.tz),560,t.pick(i.mood),1)}i.span(bl(yt(445).w,{h:7.2,lamps:!0}),445);for(let M=-3;M<=3;M++)for(let S of[-1,1]){let x=yt(445),w=M*13;i.halo(x.x-x.tz*w+x.tx*S*3.5,12.7,x.z+x.tx*w+x.tz*S*3.5,3,g)}i.bridge(760,7);for(let M of[1,-1])o(752,M,-.6,0,.9);for(let[M,S]of[[930,1],[960,1],[990,1],[1020,1],[1052,1]]){o(M,S,-1.1,t.u(-.15,.15));let x=yt(M),w=qt(M,S*(x.w/2-4));i.halo(w.x,4.2,w.z,1.8,[.95,.9,.7])}for(let[M,S,x]of[[860,960,-1],[1060,1180,1],[1230,1330,-1],[1390,1500,1],[1520,1600,-1],[1860,1960,1],[1980,2080,-1],[2110,2200,1]])r(M,S,x,{d:11,step:34,crowd:8});for(let[M,S,x,w]of[["trawler",1100,-1,-3],["trawler",1124,-1,-3.2],["trawler",1150,-1,-3],["ferry",86,-1,-3.2],["ferry",210,-1,-3.4],["houseboat",330,1,-3.4],["trawler",1690,1,-3],["trawler",1716,1,-3.2],["houseboat",2230,-1,-3.4],["trawler",2300,1,-3.2],["ferry",2420,-1,-3.4]]){let I=a(M,S,x,w,(t()-.5)*.1,1);i.halo(I.x,M==="ferry"?5.4:4.6,I.z,2,[.9,.85,.65])}for(let[M,S,x]of[[-420,-430,.2],[-330,-470,.1],[-230,-500,0],[-660,420,1.4],[-680,280,1.5]]){e("crane",M,-2,S,x,1.1);for(let w=0;w<4;w++)i.halo(M+(w-1)*18*Math.cos(x),40,S-(w-1)*18*Math.sin(x),6,w?[.8,.55,.25]:[1,.1,.06])}for(let M=0;M<46;M++){let S=M%2,x=S?-640-t()*90:-520+t()*660,w=S?90+t()*430:-560-t()*60;i.halo(x,1.5+t()*7,w,2.5+t()*2.5,t.pick([[.9,.6,.28],[.8,.8,.7],[.3,.8,.5],[.9,.3,.2]]))}h([[130,1],[180,1],[300,1],[360,-1],[840,1],[900,-1],[1010,-1],[1210,1],[1360,-1],[1460,-1],[1560,1],[1840,-1],[1930,-1],[2060,1],[2160,-1],[2360,1]]),i.spectators(.85),i.booms();let y=new vu(i.scene,[[-150,180],[-150,330],[-200,-40],[-90,420],[-520,300]]);i.tick.push((M,S)=>y.update(M,S))},kollam(i){let{R:t,by:e,put:n,stand:s,people:r,village:o,net:a,moored:l,bunt:c,gate:h,canoes:f,parasols:u,add:d,place:g}=i;h(0);let _=yt(150),m=qt(150,-(_.w/2+20));n("palace",m.x,Math.max(.4,An(m.x,m.z))-.2,m.z,i.face(_,-1),1,15),r(150,-1,1.5,26,34,5);for(let p=1;p<15;p+=4.5)for(let v=-16;v<=16;v+=5){let b=qt(150+v,-(_.w/2+p));Qn.push([b.x,b.z,3.3])}for(let[p,v]of[[16,1],[20,-1],[40,1],[44,-1],[64,1],[68,-1],[88,1],[112,1],[-16,1],[-14,-1],[-40,1]])s(p,v,6.8,13);u([30,54,78,-28]);for(let p of[34,58,100,-26,1580,1610,2640])c(p,8);i.span(bl(yt(500).w,{h:7}),500);for(let p=0;p<18;p++){let v=yt(500),b=(p/17-.5)*v.w*1.3;d(v.x-v.tz*b-v.tx*3.9,7.95,v.z+v.tx*b-v.tz*3.9,Math.atan2(-v.tx,-v.tz)+(t()-.5)*.3,500,t.pick(i.mood),1)}i.bridge(2040,7);for(let[p,v,b]of[[190,330,1],[230,420,-1],[380,460,1],[560,680,-1],[600,700,1],[1330,1420,1],[1440,1540,-1],[1545,1660,1],[1720,1800,1],[1860,1980,-1],[1930,2010,1],[2080,2200,-1],[2230,2330,1],[2350,2430,-1]])o(p,v,b,{d:11,step:32,crowd:8,tea:.22});for(let p=770;p<860;p+=27)a(p,-1,-1.1,t.u(-.15,.15));for(let p=1060;p<1250;p+=27)a(p,1,-1.1,t.u(-.15,.15));for(let p=2470;p<2530;p+=27)a(p,1,-1.1,t.u(-.15,.15));for(let[p,v,b,y]of[["trawler",720,-1,-3],["trawler",744,-1,-3.2],["houseboat",1010,1,-3.4],["trawler",1290,-1,-3],["trawler",1314,-1,-3.1],["houseboat",1700,-1,-3],["trawler",2210,1,-3],["houseboat",2560,-1,-3.8],["houseboat",2600,-1,-3.6],["trawler",2650,-1,-3.4]])l(p,v,b,y,(t()-.5)*.1,1);e("church",1380,-1,16,{r:11}),r(1380,-1,1,16,24),e("temple",1600,-1,13,{r:9}),r(1600,-1,1,20,26,3),s(980,-1,6.8,12),s(1500,1,6.8,12),s(2440,1,6.8,12);{let p=yt(1140),v=qt(1140,p.w/2+150);n("lighthouse",v.x,0,v.z,0,1,8)}f([[130,1],[180,1],[260,-1],[340,1],[430,-1],[540,1],[620,-1],[690,1],[880,-1],[1e3,-1],[1080,-1],[1200,-1],[1340,1],[1460,-1],[1560,1],[1670,-1],[1780,1],[1880,-1],[1990,1],[2120,-1],[2260,1],[2380,-1],[2460,-1],[2620,1],[2690,-1]]),i.spectators(1.1),i.booms()}};function Bg(i){let t={};for(let e of i)e.updateMatrixWorld(!0),e.traverse(n=>{if(!n.isMesh)return;let[s,r]=n.name.split("__"),o=(n.material.name||r).split(".")[0],a=n.geometry;for(let l of Object.keys(a.attributes))["position","normal","uv","color"].includes(l)||a.deleteAttribute(l);if(a.attributes.color&&a.attributes.color.itemSize===4){let l=a.attributes.color,c=new Float32Array(l.count*3);for(let h=0;h<l.count;h++)c[h*3]=l.getX(h),c[h*3+1]=l.getY(h),c[h*3+2]=l.getZ(h);a.setAttribute("color",new he(c,3))}{let l=a.attributes.uv;for(let c=0;c<l.count;c++)l.setY(c,1-l.getY(c))}(t[s]||=[]).push({mat:o,g:a})});return t}function kg(i,t={}){let e=new en;for(let{mat:n,g:s}of i){let r=new ie(s,t[n]||as(n));r.castShadow=n!=="net",r.receiveShadow=!0,e.add(r)}return e}var Sp=[],Hg=i=>{for(let t of Sp){let e=1e9;for(let{position:n}of i)e=Math.min(e,Math.hypot(t.x-n.x,t.z-n.z));t.m.geometry=e-t.r>75?t.far:t.near}},Fb=null;function Ob(i){let{x0:t,z0:e,cell:n,nx:s,nz:r}=on,o=1,a=Math.floor(s/o),l=Math.floor(r/o),c=60,h=vl.rise?168:120,f=Fb||=new Pe({map:Le.ph_grass,normalMap:Le.ph_ground_n,normalScale:new pt(.3,.3),roughness:.95,vertexColors:!0});f.userData.ok||(f.onBeforeCompile=p=>{Object.assign(p.uniforms,{tLeaves:{value:Le.ph_leaves},tSoil:{value:Le.soil},tMud:{value:Le.ph_mud}}),p.vertexShader=`varying vec3 vWp;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWp = position;`),p.fragmentShader=`varying vec3 vWp; uniform sampler2D tLeaves, tSoil, tMud;
`+p.fragmentShader.replace("#include <map_fragment>",`vec2 q = vWp.xz; vec3 cG = texture2D(map, q * .31).rgb * mix(vec3(.42, .68, .26), vec3(.72, .92, .36), texture2D(map, q * .021).g * 1.6), cL = texture2D(tLeaves, q * .27).rgb * vec3(.55, .60, .40), cS = texture2D(tSoil, q * .23).rgb * vec3(.95, .85, .8), cM = texture2D(tMud, q * .3).rgb * vec3(.46, .38, .28);
      float n = texture2D(tSoil, q * .017).r * 2.2 + texture2D(tLeaves, q * .09).g * .8; float wl = smoothstep(.55, 1.15, n + vColor.g * .7 - .5) * .8, ws = smoothstep(.35, .75, vColor.r + (n - .7) * .35); vec3 c = mix(cG, cL, wl); c = mix(c, cS, ws); c = mix(c, cM, smoothstep(.22, .02, vWp.y + (n - .7) * .12)); c = mix(c, vec3(.10, .15, .05), vColor.b * .75); diffuseColor.rgb *= c * 1.05;`).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, .35, smoothstep(.20, .0, vWp.y));`)}),f.userData.ok=!0,Sp.length=0;let u=new Float32Array((a+1)*(l+1)),d=new Float32Array((a+1)*(l+1)*3),g=p=>t+p*n*o,_=p=>e+p*n*o;for(let p=0;p<=l;p++)for(let v=0;v<=a;v++){let b=g(v),y=_(p),M=p*(a+1)+v,S=Ve(b,y),x=Vo(zn.ss[Go(b,y)],zn.so[Go(b,y)]);u[M]=S<-14||S>170?S>0?.5:-3:An(b,y);let w=S>0&&S<170?_l(b,y):0;d[M*3]=(x?Ke(6,1,S)*.7:Ke(2.4,.2,S)*.5)+(w>.5&&u[M]>-.35?.8:0),d[M*3+1]=Ke(4,16,S)*(1-w),d[M*3+2]=w>.5&&u[M]<-.5?1:0}for(let p=0;p<l;p+=c)for(let v=0;v<a;v+=c){let b=Math.min(c,a-v),y=Math.min(c,l-p),M=1e9;for(let L=0;L<=y;L+=5)for(let U=0;U<=b;U+=5)M=Math.min(M,Math.abs(Ve(g(v+U),_(p+L))));if(M>h)continue;let S=[],x=[],w=[],I=[],E=[];for(let L=0;L<=y;L++)for(let U=0;U<=b;U++){let O=v+U,F=p+L,V=F*(a+1)+O;S.push(g(O),u[V],_(F)),w.push(g(O)*.3,_(F)*.3),x.push(d[V*3],d[V*3+1],d[V*3+2]);let H=u[F*(a+1)+Math.min(a,O+1)]-u[F*(a+1)+Math.max(0,O-1)],X=u[Math.min(l,F+1)*(a+1)+O]-u[Math.max(0,F-1)*(a+1)+O],Z=Math.hypot(H,2*n*o,X);E.push(-H/Z,2*n*o/Z,-X/Z)}for(let L=0;L<y;L++)for(let U=0;U<b;U++){let O=L*(b+1)+U,F=O+b+1;Math.max(S[O*3+1],S[O*3+4],S[F*3+1],S[F*3+4])<-2.2||I.push(O,F,O+1,O+1,F,F+1)}if(!I.length)continue;let C=new ee;C.setAttribute("position",new bt(S,3)),C.setAttribute("normal",new bt(E,3)),C.setAttribute("uv",new bt(w,2)),C.setAttribute("color",new bt(x,3)),C.setIndex(I);let P=new ie(C,f);P.receiveShadow=!0,P.matrixAutoUpdate=!1,P.renderOrder=4,P.layers.set(dn.view),i.add(P);let R=[];for(let L=0;L<y;L+=3)for(let U=0;U<b;U+=3){let O=L*(b+1)+U,F=Math.min(3,b-U),V=Math.min(y,L+3)*(b+1)+U;Math.max(S[O*3+1],S[(O+F)*3+1],S[V*3+1],S[(V+F)*3+1])<-.9||R.push(O,V,O+F,O+F,V,V+F)}if(R.length){let L=new ee;for(let O in C.attributes)L.setAttribute(O,C.attributes[O]);L.setIndex(R);let U=new ie(L,f);U.matrixAutoUpdate=!1,U.layers.set(dn.mirror),i.add(U),C.computeBoundingSphere(),L.boundingSphere=C.boundingSphere,Sp.push({m:P,near:C,far:L,x:C.boundingSphere.center.x,z:C.boundingSphere.center.z,r:C.boundingSphere.radius})}}let m=new ie(new Ua(2600,48),new Pe({color:2899224,roughness:1}));m.rotation.x=-Math.PI/2,m.position.set(on.x0+on.nx*on.cell/2,-1,on.z0+on.nz*on.cell/2),En.open||i.add(m)}function zb(i){for(let[t,e,n]of Ho){let s={laterite:[[],[],[],[],[]],concrete:[[],[],[],[],[]]},r=(l,c,h,f,u,d)=>(s[l][0].push(...c),s[l][1].push(...h),s[l][2].push(f,u),s[l][3].push(d,d,d),s[l][0].length/3-1),o=null,a=0;for(let l=t;l<=e;l+=1.5){let c=yt(l),h=-c.tz*n,f=c.tx*n,u=E=>[c.x+h*(c.w/2+E),c.z+f*(c.w/2+E)],d=(kr(l*.13,n)-.5)*.06,[g,_]=u(-.02),[m,p]=u(.1),[v,b]=u(-.05),[y,M]=u(.55),S=.56+d,x=.92+.16*kr(l*.4,3),w=[-h,.08,-f],I=[r("laterite",[g,-1.5,_],w,a/1.7,-1.5/1.7,.35),r("laterite",[g,.02,_],w,a/1.7,.02/1.7,.55*x),r("laterite",[m,S-.1,p],w,a/1.7,S/1.7,1*x),r("concrete",[v,S-.1,b],w,a/3,0,.6),r("concrete",[v,S,b],[-h*.5,.85,-f*.5],a/3,.05,1.05*x),r("concrete",[y,S,M],[0,1,0],a/3,.25,1.05*x),r("concrete",[y,S-.3,M],[h,0,f],a/3,.35,.8)];if(o){let E=o;for(let[C,P,R]of[["laterite",0,1],["laterite",1,2],["concrete",3,4],["concrete",4,5],["concrete",5,6]]){let L=[E[P],I[P],I[R],E[P],I[R],E[R]];s[C][4].push(...n>0?L.reverse():L)}}o=I,a+=1.5}for(let l of["laterite","concrete"]){let c=new ee;c.setAttribute("position",new bt(s[l][0],3)),c.setAttribute("normal",new bt(s[l][1],3)),c.setAttribute("uv",new bt(s[l][2],2)),c.setAttribute("color",new bt(s[l][3],3)),c.setIndex(s[l][4]);let h=new ie(c,as(l,{side:Ue}));h.receiveShadow=!0,h.castShadow=!1,h.matrixAutoUpdate=!1,h.renderOrder=1,i.add(h)}}}var _p=new Map;function Bb(i){if(_p.has(i))return _p.get(i);let t=[i.color.r,i.color.g,i.color.b];if(i.map?.image){let e=document.createElement("canvas");e.width=e.height=8;let n=e.getContext("2d");n.drawImage(i.map.image,0,0,8,8);let s=n.getImageData(0,0,8,8).data,r=[0,0,0];for(let o=0;o<256;o+=4)for(let a=0;a<3;a++)r[a]+=Math.pow(s[o+a]/255,2.2)/64;t=t.map((o,a)=>o*r[a])}return _p.set(i,t),t}var Qn=[],Yo=14,Mu=new Map,Su=0,kb=()=>{Qn.length=0,Mu.clear(),Su=0},nr=(i,t,e)=>{for(;Su<Qn.length;Su++){let s=Qn[Su],r=s[2]+3;for(let o=Math.floor((s[0]-r)/Yo);o<=Math.floor((s[0]+r)/Yo);o++)for(let a=Math.floor((s[1]-r)/Yo);a<=Math.floor((s[1]+r)/Yo);a++){let l=o*4096+a;(Mu.get(l)||Mu.set(l,[]).get(l)).push(s)}}let n=Mu.get(Math.floor(i/Yo)*4096+Math.floor(t/Yo));if(n)for(let s of n){let r=i-s[0],o=t-s[1],a=s[2]+e;if(r*r+o*o<a*a)return!1}return!0},yp=null,Mp=["women","menUp","menClap","women","menUp","menClap","flag"],Hb=["house1","house2","house1b","house2b"];function Vg(i,t,e){kb(),Ob(i),zb(i);let n=Bn(En.seed),s={},r=130,o=[],a=(C,P,R,L,U,O=1,F=0,V=O)=>{let H=new At().compose(new D(P,R,L),new Ie().setFromEuler(new un(0,U,0)),new D(O,V,O)),X=Math.floor((L+4e3)/r)+","+Math.floor((P+4e3)/r);for(let{mat:Z,g:st}of t[C]){let Ut=st.clone().applyMatrix4(H);((s[X]||={})[Z]||=[]).push(Ut)}F&&Qn.push([P,L,F])},l=(C,P,R=0)=>{P.computeBoundingSphere();let L=P.boundingSphere.center,U=Math.floor((L.z+4e3)/r)+","+Math.floor((L.x+4e3)/r);((s[U]||={})[C]||=[]).push(P),R&&Qn.push([L.x,L.z,R])},c=(C,P)=>Math.atan2(C.tz*P,-C.tx*P),h=(C,P,R,L,{r:U=0,dy:O=0,turn:F=0,sc:V=1}={})=>{let H=yt(P),X=R*(H.w/2+L),Z=qt(P,X),st=Math.max(.1,An(Z.x,Z.z));return a(C,Z.x,st+O,Z.z,c(H,R)+F,V,U),{...Z,h:st}},f=()=>{let C=n();return C<.36?"women":C<.6?"menUp":C<.82?"menClap":C<.95?"flag":"drum"},u=(C,P,R,L,U,O=f(),F=null)=>o.push({x:C,y:P,z:R,yaw:L,k:O,ph:n(),s:fu(U),sc:F??(n()<.12?.66+n()*.1:.93+n()*.13),c:n()}),d=(C,P,R,L,U,O=1.2,F=null)=>{for(let V=0;V<L;V++){let H=C+(n()-.5)*U,X=yt(H),Z=qt(H,P*(X.w/2+R+n()*O));u(Z.x,F??Math.max(.1,An(Z.x,Z.z)),Z.z,c(X,P)+(n()-.5)*.7,H)}},I={scene:i,M:t,R:n,crowd:o,put:a,raw:l,by:h,add:u,face:c,people:d,stand:(C,P,R=6.5,L=12,U="pandal")=>{h(U,C,P,R,{r:9});for(let O=0;O<3;O++)for(let F=0;F<9;F++){let V=C-6.6+F*1.65+n()*.5,H=yt(V),X=qt(V,P*(H.w/2+R-(2.5-1.3-O*1.1)));u(X.x,Math.max(.1,An(X.x,X.z))+.3+O*.76,X.z,c(H,P)+(n()-.5)*.4,V,n.pick(Mp),.97)}L&&d(C,P,1,L,20)},gate:C=>{let P=yt(C);a("gate",P.x,0,P.z,Math.atan2(P.tx,P.tz),P.w/41)},bridge:(C,P=7)=>{let R=yt(C);a("bridge",R.x,0,R.z,Math.atan2(R.tx,R.tz),R.w/26*1.1);for(let L=0;L<P;L++){let U=(L/Math.max(1,P-1)-.5)*.62,O=R.w*1.1,F=U*O,V=(3+1.35*(1-Math.pow(F/(O/2),2)))*R.w/26*1.1;u(R.x-R.tz*F,V,R.z+R.tx*F,Math.atan2(-R.tx,-R.tz)+(n()-.5)*.3,C,n.pick(Mp),1)}},village:(C,P,R,{d:L=9.5,step:U=27,list:O=Hb,crowd:F=8,tea:V=.2,skip:H=.06}={})=>{let X=n.i(0,3);for(let Z=C;Z<=P;Z+=U*n.u(.9,1.15)){let st=O[X++%O.length],Ut=L+n.u(-.6,1.6),Y=qt(Z,R*(yt(Z).w/2+Ut));n()<H||Ve(Y.x,Y.z)<4.5||!nr(Y.x,Y.z,6.6)||(n()<V&&nr(...Object.values(qt(Z,R*(yt(Z).w/2+4.6))).slice(0,2),4)?h("teashop",Z,R,4.6,{r:4.5}):h(st,Z,R,Ut,{r:6.8,turn:n.u(-.12,.12)}),n()<.45&&h("jetty",Z+6,R,.7,{dy:-.58}),n()<.4&&h("washing",Z+U*.5,R,3.7,{r:2.2,turn:n.u(-.3,.3)}),F&&d(Z+n.u(-3,3),R,.9,F+n.i(-2,2),13))}},net:(C,P,R=-1.2,L=0,U=.95)=>{let O=yt(C),F=qt(C,P*(O.w/2+R));a("chinet",F.x,0,F.z,c(O,P)+L,U),Qn.push([F.x,F.z,3.5])},moored:(C,P,R,L,U=0,O=.9)=>{let F=yt(P),V=qt(P,R*(F.w/2+L));return a(C,V.x,0,V.z,Math.atan2(F.tx,F.tz)+U,O),V},bunt:(C,P=7.4)=>{let R=yt(C),L=Math.ceil((R.w+6)/12);for(let U=0;U<L;U++){let O=(U-(L-1)/2)*12;a("flagline",R.x-R.tz*O,P,R.z+R.tx*O,Math.atan2(R.tx,R.tz),1)}for(let U of[1,-1]){let O=qt(C,U*L*6);a("pole",O.x,Math.max(0,An(O.x,O.z))+P-7,O.z,0,1)}},parasols:C=>{for(let P of C)for(let R of[1,-1])h(["umbrella","umbrellaG","umbrellaY"][Math.abs(P/2|0)%3],P,R,.7),h(["umbrellaY","umbrella","umbrellaG"][Math.abs(P/2|0)%3],P+5,R,.7)},canoes:C=>{for(let[P,R]of C){let L=yt(P),U=qt(P,R*(L.w/2-.95));if(a(n()<.7?"canoe":"canoe2",U.x,.02,U.z,Math.atan2(L.tx,L.tz)+(n()-.5)*.16+(n()<.5?Math.PI:0),1),n()<.7)for(let O=0;O<3;O++){let F=(O-1)*1.15+(n()-.5)*.3;u(U.x+L.tx*F,.2,U.z+L.tz*F,c(L,R)+(n()-.5)*.5,P,n.pick(["women","menClap","menUp","flag"]),.9+n()*.1)}}},spectators:(C=1)=>{for(let P=24;P<Me-20;P+=8.5)for(let R of[1,-1]){let L=Vo(P,R),U=er.some(V=>V.side===R&&P>V.s0-4&&P<V.s1+4);if(n()>(L?.74:U?.2:.5)*C)continue;let O=n.i(3,L?8:7),F=n()<.16;for(let V=0;V<O;V++){let H=P+(n()-.5)*7,X=yt(H),Z=(L?.9:1.7)+n()*(L?1.7:2),st=qt(H,R*(X.w/2+Z)),Ut=An(st.x,st.z);if(!(Ut<.12||Ut>vl.h+.7||Ve(st.x,st.z)<.6||!nr(st.x,st.z,.35))){if(Qn.push([st.x,st.z,.55]),!L){let Y=qt(H,R*(X.w/2+Z*.35));Qn.push([Y.x,Y.z,.8])}u(st.x,Ut,st.z,c(X,R)+(n()-.5)*.8,H,F&&V<4?"drum":f(),n()<.14?.64+n()*.12:.93+n()*.13)}}}},wallPoles:()=>{for(let[C,P,R]of Ho)for(let L=C+8;L<P-6;L+=26){let U=yt(L),O=qt(L,R*(U.w/2+3));nr(O.x,O.z,.5)&&(a("pole",O.x,An(O.x,O.z),O.z,Math.atan2(U.tx,U.tz),1),Qn.push([O.x,O.z,.5]))}},mood:Mp,tick:[]};I.place=(C,P,R,L,U=0,O=0)=>{let F=new At().makeRotationY(U).setPosition(P,R,L);for(let{mat:V,g:H}of C)l(V,H.applyMatrix4(F));O&&Qn.push([P,L,O])},I.span=(C,P,R=0)=>{let L=yt(P);return I.place(C,L.x,R,L.z,Math.atan2(L.tx,L.tz)),L},I.booms=()=>{for(let C of[1,-1]){let P=new ls,R=0;for(let L=0;L<Me;L+=2.6){let U=yt(L),O=qt(L,C*(U.w/2+.3));if(Ve(O.x,O.z)>-2.4)continue;R++,P.add("paint",new wn(.3,8,6),R%6?[.8,.22,.02]:[.78,.76,.7],O.x,.06,O.z);let F=qt(L+2.6,C*(yt(L+2.6).w/2+.3));P.box("paint",(O.x+F.x)/2,0,(O.z+F.z)/2,.06,.05,Math.hypot(F.x-O.x,F.z-O.z),[.5,.45,.3],{ry:Math.atan2(F.x-O.x,F.z-O.z)}),R%14===1&&a("buoy",O.x,0,O.z,0,1)}if(R)for(let{mat:L,g:U}of P.parts()){let O=new ie(U,as(L));O.castShadow=!0,i.add(O)}}};let E=[];I.halo=(C,P,R,L,U)=>E.push([C,P,R,L,U]),zg[En.id](I),E.length&&i.add(new Sl(E).m),yp||=new Pe({vertexColors:!0,roughness:.85}),yp.name="plain";for(let[C,P]of Object.entries(s)){let R=[];for(let[U,O]of Object.entries(P)){let F=hl(O,!1);if(!F){console.warn("merge",C,U);continue}F.computeBoundingSphere();let V=new ie(F,as(U)),H=U==="glow"||U==="neon"||U==="tower";if(V.receiveShadow=!H||U==="tower",V.name=U,H||V.layers.set(dn.view),V.matrixAutoUpdate=!1,V.renderOrder=1,i.add(V),U==="net"||H)continue;let X=F.clone(),Z=X.attributes.color,st=Bb(as(U));if(X.deleteAttribute("uv"),Z){let Ut=new Float32Array(Z.count*3);for(let Y=0;Y<Z.count;Y++)Ut[Y*3]=Z.getX(Y)*st[0],Ut[Y*3+1]=Z.getY(Y)*st[1],Ut[Y*3+2]=Z.getZ(Y)*st[2];X.setAttribute("color",new he(Ut,3)),R.push(X)}}let L=hl(R,!1);if(L){L.computeBoundingSphere();let U=new ie(L,yp);U.castShadow=U.receiveShadow=!0,U.layers.set(dn.mirror),U.layers.enable(dn.sun),U.matrixAutoUpdate=!1,U.name="plain",i.add(U)}}return Vb(e,n,En.flora||{}),{crowd:o,tick:I.tick}}function Vb(i,t,e){let n={palm:1,tree:1,under:1,banana:1,areca:1,reed:1,hya:1,grass:1,belt:1,palms:["palmA","palmB","palmD","palmD","palmC"],trees:["mango","jack","rain","mango","flame"],far:["palmA","palmD","palmB","jack","rain"],...e},s=(f,u)=>Math.abs(Bi(zn.ss[Go(f.x,f.z)],u))<40,r=()=>t()*6.283,o=Me,a=()=>t.u(.8,1.16),l=(f,u)=>An(f,u),c=(f,u,d,g,_,m=.12,p=r(),v=a())=>{let b=l(u,d);return b<m||!nr(u,d,g)?!1:(i.add(f,u,b-.05,d,p,_,v),!0)};for(let f=0;f<o-1;f+=2.2)for(let u of[1,-1]){let d=yt(f),g=Vo(f,u),_=er.some(y=>y.side===u&&f>y.s0-6&&f<y.s1+6),m=(y,M=0)=>qt(f+(t()-.5)*2.2+M,u*(d.w/2+y)),p=Math.atan2(-d.tz*u,d.tx*u),v=y=>Math.atan2(-(d.tx*u),d.tz*u);if(t()<(g?.24:_?.22:.46)*n.palm){let y=m(t.u(1.4,g?5:4.2));c(t.pick(["palmA","palmB","palmB","palmC","palmE"]),y.x,y.z,.7,t.u(.85,1.12),.15,v(y)+t.u(-.6,.6))}if(_){if(t()<.35){let y=m(t.u(84,120));Ve(y.x,y.z)>70&&s(y,f)&&c(t.pick(["palmA","palmD"]),y.x,y.z,.8,t.u(.9,1.2))}}else{for(let y=0;y<2;y++)if(t()<.42*n.palm){let M=m(t.u(5,26));s(M,f)&&c(t.pick(n.palms),M.x,M.z,.8,t.u(.85,1.18))}if(t()<.55*n.palm){let y=m(t.u(26,75));Ve(y.x,y.z)>14&&s(y,f)&&c(t.pick(["palmA","palmD","palmB"]),y.x,y.z,.8,t.u(.9,1.25))}}if(!_&&t()<.15*n.tree){let y=m(t.u(7,30));Ve(y.x,y.z)>5&&s(y,f)&&c(t.pick(n.trees),y.x,y.z,2.6,t.u(.8,1.15))}if(!_&&t()<.16*n.tree){let y=m(t.u(30,62));Ve(y.x,y.z)>24&&s(y,f)&&c(t.pick(n.trees),y.x,y.z,2.6,t.u(.95,1.3))}if(!_&&t()<.2*n.banana){let y=m(t.u(2.5,14));c(t.pick(["bananaA","bananaB"]),y.x,y.z,.9,t.u(.85,1.25))}if(!_&&t()<.12*n.areca){let y=m(t.u(4,18));c("areca",y.x,y.z,.4,t.u(.8,1.1))}if(g&&n.paved)continue;let b=(g?.3:.85)*n.under;if(t()<b){let y=m(t.u(g?1.2:.9,5));c(t.pick(["hib","bush","bush2","croton","bush","boug"]),y.x,y.z,.5,t.u(.75,1.25),.1)}if(!_){for(let y=0;y<7;y++)if(t()<.7*n.under){let M=m(t.u(4,46));Ve(M.x,M.z)>2&&s(M,f)&&c(t.pick(["bush","bush2","bush","hib","croton"]),M.x,M.z,.7,t.u(.9,1.7))}}for(let y=0;y<(g?2:6)*n.reed;y++){let M=m(g?t.u(.9,5):t.u(.15,4));c(t.pick(g?["fern","coloc","grassB"]:["coloc","fern","reed","coloc","reed","fern"]),M.x,M.z,.2,t.u(.7,1.25),.02)}for(let y=0;y<24*n.grass;y++){let M=m(t()<.4?t.u(.6,5):t.u(3,24));(!_||Ve(M.x,M.z)<11)&&c(t()<.6?"grassA":"grassB",M.x,M.z,.1,t.u(.7,1.5),.16)}if(!g&&n.mangrove&&t()<.62){let y=m(t.u(-.7,2)),M=Ve(y.x,y.z);M>-1&&M<4&&nr(y.x,y.z,1.2)&&i.add(t()<.5?"mangA":"mangB",y.x,Math.max(-.25,l(y.x,y.z))-.05,y.z,r(),t.u(.8,1.25),a())}if(!g){if(t()<.5*n.reed){let M=m(t.u(-.9,.1));Ve(M.x,M.z)>-1.3&&i.add(t()<.6?"reed":"coloc",M.x,-.12,M.z,r(),t.u(.7,1.15),a())}let y=kr(f*.045+u*9,4);if(y>.52&&n.hya)for(let M=0;M<9;M++){let S=m(-t()*t()*3.4*(y-.4)*5+.2),x=Ve(S.x,S.z);x<0&&x>-4&&i.add(t()<.22?"hyaB":"hyaA",S.x,0,S.z,r(),t.u(.6,1.1),a())}}}for(let f of uu)for(let u=0;u<200;u++){let d=t()*6.283,g=Math.sqrt(t()),_=Math.cos(f.r),m=Math.sin(f.r),p=Math.cos(d)*g*f.a,v=Math.sin(d)*g*f.b,b=f.x+p*_+v*m,y=f.z-p*m+v*_;u<22?c(t.pick(["palmA","palmB","palmC","palmD"]),b,y,.8,t.u(.85,1.1)):u<27?c("mango",b,y,2,.8):u<34?c("bananaA",b,y,.8,1):u<70?c(t.pick(["bush","bush2","hib","croton"]),b,y,.5,t.u(.8,1.3)):c(t.pick(["fern","coloc","reed","grassB","grassA"]),b,y,.1,t.u(.8,1.3),.05)}let h=er.length?1:0;for(let f of er)for(let u=f.s0;u<f.s1;u+=.62)for(let d=0;d<34;d++){let g=13+Math.pow(t(),1.5)*92,_=yt(u),m=qt(u+t()*.6,f.side*(_.w/2+g));if(_l(m.x,m.z)<.95)continue;let p=l(m.x,m.z);p>-.55||i.add("paddy",m.x,p,m.z,r(),t.u(.85,1.2)*(1+g*.006),t.u(.92,1.1))}for(let[f,u,d]of Ho)for(let[g,_]of[[f,-1],[u,1]]){let m=yt(g);for(let p=0;p<26;p++){let v=qt(g+_*t.u(-.5,5),d*(m.w/2+t.u(-1.3,2.4)));i.add(p<5?t.pick(["bush","bush2"]):t.pick(["coloc","reed","fern","reed"]),v.x,Math.max(-.12,l(v.x,v.z))-.05,v.z,r(),t.u(.8,1.35),a())}}for(let f=0;f<o*1*n.belt;f++){let u=t()*o,d=t()<.5?1:-1,g=yt(u),_=qt(u,d*(g.w/2+t.u(75,170)));Ve(_.x,_.z)>60&&_l(_.x,_.z)<.1&&i.add(t.pick(n.far),_.x,Math.max(.3,l(_.x,_.z)),_.z,r(),t.u(1,1.45),a())}}var xe={red:[.5,.016,.012],blue:[.01,.17,.5],green:[.012,.27,.09],gold:[.8,.36,.012],purple:[.33,.03,.36],orange:[.78,.12,.008],pink:[.72,.04,.22],teal:[.008,.3,.32],white:[.8,.78,.7],black:[.018,.018,.022]},Tp={red:"Red",blue:"Blue",green:"Green",gold:"Gold",purple:"Purple",orange:"Orange",pink:"Pink",teal:"Teal",white:"White",black:"Black"},qn=(i,t,e)=>i+8*t+64*e,wl=[{id:"vallam",name:"Vallam kali",note:"Singlet, white mundu, headband",st:qn(0,0,0)},{id:"bare",name:"Traditional",note:"Bare chest, gold-bordered mundu",st:qn(1,0,2)},{id:"hoops",name:"Club hoops",note:"Striped jersey and shorts",st:qn(2,3,1)},{id:"onam",name:"Onam",note:"Cream and gold with your colour",st:qn(6,1,0)},{id:"lungi",name:"Fisherman",note:"Singlet and checked lungi",st:qn(0,2,2)},{id:"halves",name:"Harlequin",note:"Two halves, shorts to match",st:qn(3,3,0)},{id:"band",name:"Champions",note:"Chest band, white mundu",st:qn(4,0,1)}],bu=qn,de=[{name:"Kuttanad",c:xe.red,c2:xe.gold,st:wl[0].st},{name:"Alappuzha",c:xe.blue,c2:xe.white,st:qn(4,0,0)},{name:"Kumarakom",c:xe.green,c2:xe.gold,st:qn(2,0,1)},{name:"Champakulam",c:xe.gold,c2:xe.black,st:qn(0,1,0)},{name:"Nedumudy",c:xe.purple,c2:xe.white,st:qn(3,0,1)},{name:"Pulinkunnu",c:xe.orange,c2:xe.white,st:qn(2,3,0)},{name:"Kainakary",c:xe.teal,c2:xe.gold,st:qn(6,1,0)},{name:"Karuvatta",c:xe.pink,c2:xe.black,st:qn(4,3,1)}],$o=i=>`rgb(${i.map(t=>Math.round(Math.pow(t,1/2.2)*255)).join(",")})`,Tl=(i,t)=>String(i??"").replace(/[\u0000-\u001f\u007f<>]/g,"").replace(/\s+/g," ").trim().slice(0,18)||t,Ko={team:"Kuttanad",player:"",c:"red",c2:"gold",dress:"vallam"},Zo={team:"Vembanad",player:"",c:"blue",c2:"white",dress:"hoops"},bp=de.map(i=>({...i})),wp=i=>i.toLowerCase();function Ep(i=!1){let t=(a,l,c)=>{a.name=Tl(l.team,c),a.player=Tl(l.player,""),a.c=xe[l.c]||xe.red,a.c2=xe[l.c2]||xe.gold,a.st=(wl.find(h=>h.id===l.dress)||wl[0]).st};t(de[0],Ko,"Kuttanad"),i&&t(de[1],Zo,"Vembanad");let e=i?2:1,n=new Set(de.slice(0,e).map(a=>a.c)),s=de.slice(0,e).map(a=>wp(a.name)),r=Object.values(xe).filter(a=>!n.has(a)&&!bp.some((l,c)=>c>=e&&l.c===a)),o=["Vembanad","Pallathuruthy","Chennamkary"].filter(a=>!s.includes(wp(a)));for(let a=e;a<de.length;a++)Object.assign(de[a],bp[a],{player:""}),n.has(bp[a].c)&&(de[a].c=r.shift()||xe.black),s.includes(wp(de[a].name))&&(de[a].name=o.shift())}var Tu=At,li=D,cs=new Tu,Hi=new Ie,ki=new un(0,0,0,"YXZ"),ti=new li,Ds=new li(1,1,1),Gb=`
flat varying float vPart, vSt, vSk; flat varying vec3 vA, vB; varying vec3 vR; varying float vAo; uniform vec3 uEye; uniform vec4 uMk; uniform float uFem, uSng;
float h21(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + 1.), f.x), f.y); }
float ln(float x, float w){ float a = fwidth(x) * .7 + 1e-5; return smoothstep(w + a, w - a, abs(x)); }
float gt(float x){ float a = fwidth(x) * .7 + 1e-5; return smoothstep(-a, a, x); }
vec3 bumped(vec3 N, float h){ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, N), R2 = cross(N, sx); float d = dot(sx, R1); vec3 g = sign(d) * (dFdx(h) * R1 + dFdy(h) * R2); return normalize(abs(d) * N - g); }
float relief = 0., shine = .7;
vec3 paint(){ vec3 r = vR, G = vec3(.62, .36, .05), skin = vec3(.235, .105, .055) * vSk, c = skin; float top = mod(vSt, 8.), low = mod(floor(vSt / 8.), 8.), head = floor(vSt / 64.), an = atan(r.x, r.z), dy = r.y - uEye.y; float P = floor(vPart + .5);
  #ifdef FINE
  if (P > .5 && P < 1.5 && uFem < .5) { if (top > .5 && top < 1.5) discard; float sc = max(0., .07 - abs(r.x)); if (r.y < uMk.y - .035 || r.y > uMk.x - .010 - (r.z > 0. ? sc * 1.0 : sc * .45)) discard; if (uSng > .5 && abs(r.x) > uMk.w - .012 + .05 * smoothstep(uMk.x - .12, uMk.x - .02, r.y) - .02 * smoothstep(.10, .20, uMk.x - r.y)) discard; }
  #endif
  if (P < .5 || (P < 1.5 && top > .5 && top < 1.5)) {      // skin
    shine = .50; c *= .92 + .16 * vn(r.xy * 60.); if (P > .5) c *= 1. - .22 * ln(r.x, .006) * step(0., r.z) * gt(r.y - uMk.y - .05);
    if (r.y > uMk.x + .02 && r.z > uEye.z - .055) { float ex = abs(r.x) - uEye.x; vec2 e = vec2(ex, dy);
      c = mix(c, skin * vec3(1.35, .72, .70), smoothstep(1., .5, length(vec2(r.x / .022, (dy + .061) / .0068))) * .8); c *= 1. - .25 * smoothstep(.022, .008, length(e * vec2(.8, 1.2)));
      #ifdef FINE
      float ew = length(e / vec2(.0145, .0062)); c = mix(c, vec3(.62, .60, .56), gt(1. - ew)); c = mix(c, vec3(.018, .010, .008), gt(.0056 - length(e))); c = mix(c, vec3(.02), ln(e.y - .0062 + e.x * e.x * 14., .0012) * step(abs(ex), .016));
      #endif
      c = mix(c, vec3(.014, .011, .010), ln(e.y - .0215 + ex * ex * 9., uFem > .5 ? .0022 : .0036) * step(abs(ex + .001), .021)); if (uFem < .5) { float m = ln(dy + .0465 + r.x * r.x * 7., .0042 * smoothstep(.036, .012, abs(r.x)) + .0004) * smoothstep(.034, .028, abs(r.x)) * step(.35, fract(vSk * 7.3)); c = mix(c, vec3(.014, .011, .010), m * .9); c *= 1. - .18 * smoothstep(-.045, -.075, dy); } else c = mix(c, vec3(.45, .01, .01), gt(.0042 - length(vec2(r.x, dy - .030)))); }
    if (P < .5 && r.y > uEye.y - .03 && uFem < .5) { float hl = r.y - uEye.y - (r.z > uEye.z - .07 ? .058 - 3. * max(0., abs(r.x) - .045) : -.02) ; c = mix(c, vec3(.013, .011, .010), smoothstep(-.004, .006, hl)); } }
  else if (P < 1.5) { float v = (r.y - uMk.y) / (uMk.x - uMk.y); c = vA; shine = .82; relief = .0035 * vn(vec2(an * 5., r.y * 17.)) + .0022 * vn(r.xy * 34.);
    if (uFem > .5) { c = vB; float s = r.x * 1.05 + (uMk.x - r.y) * .75; if (r.z < 0.) s = -r.x * .8 + (uMk.x - r.y) * .75; float k = gt(s - .02); c = mix(c, vA, k); c = mix(c, G, ln(s - .035, .012)); relief += k * .003 * sin(s * 90.); }
    else if (top < .5) { float sc = max(0., .07 - abs(r.x)); c = mix(c, vB, gt(r.y - uMk.x + .028 + (r.z > 0. ? sc : sc * .45))); c = mix(c, vB, gt(abs(r.x) - uMk.w + .030 - .05 * smoothstep(uMk.x - .12, uMk.x - .02, r.y) + .02 * smoothstep(.10, .20, uMk.x - r.y))); } else if (top < 2.5) c = mix(vB, c, gt(sin(v * 25.1))); else if (top < 3.5) c = mix(vB, c, gt(r.x)); else if (top < 4.5) { c = mix(c, vB, ln(v - .63, .11)); c = mix(c, vec3(.8), ln(abs(v - .63) - .13, .012)); } else if (top < 5.5) { c = mix(c, vB, ln(fract(r.x * 14. + .5) - .5, .13) * .7); c = mix(c, vB, ln(fract(r.y * 14.) - .5, .13) * .7); } else { c = vec3(.74, .69, .55); c = mix(c, vA, ln(r.x, .014) * step(0., r.z)); c = mix(c, G, ln(abs(r.x) - .018, .003) * step(0., r.z)); c = mix(c, vA, gt(r.y - uMk.x + .035)); c = mix(c, vA, gt(abs(r.x) - uMk.w - .10)); } }
  else if (P < 2.5) { float h = r.y - uMk.z, f = sin(an * 11. + 2.2 * vn(vec2(an * 2., r.y * 6.))) * .5 + .5; shine = .86; relief = .006 * f + .004 * vn(vec2(an * 4., r.y * 13.)); float sd = .80 + .22 * f;
    if (low < .5) { c = vec3(.80, .77, .68); c = mix(c, G, gt(.030 - h)); c = mix(c, G, ln(an - .55, .035)); } else if (low < 1.5) { c = vec3(.76, .70, .55); c = mix(c, vA, gt(.052 - h)); c = mix(c, G, ln(h - .062, .006)); c = mix(c, vA, ln(an - .55, .06)); } else if (low < 2.5) { c = vB * .55 + .02; vec2 q = vec2(an * 4.2, r.y * 17.); c = mix(c, vec3(.72), ln(fract(q.x) - .5, .06) * .55); c = mix(c, vec3(.72), ln(fract(q.y) - .5, .06) * .55); c = mix(c, vA, ln(fract(q.x + .5) - .5, .10) * .5); } else if (low < 3.5) { c = vB * .9; c = mix(c, vA, ln(abs(an) - 1.57, .10)); } else { c = vA; c = mix(c, G, gt(.07 - h)); vec2 q = vec2(an * 7., r.y * 16.); q.x += .5 * mod(floor(q.y), 2.); c = mix(c, G, gt(.13 - length(fract(q) - .5)) * step(.09, h)); } c *= sd; }
  else if (P < 3.5) { c = vec3(.013, .011, .010) * (.6 + 1.1 * vn(vec2(an * 40., r.y * 9.))); shine = .42; if (uFem > .5) { float j = smoothstep(.04, .0, abs(dy + .005)) * step(r.z, -.02); c = mix(c, vec3(.80, .79, .70), j * gt(vn(r.xy * 170.) - .42)); } else if (head < 2.5) { float b = r.y - uEye.y - .048 - r.z * .10; if (abs(b) < .026) { c = head < .5 ? vA : head < 1.5 ? vB : vec3(.78, .76, .68); c *= .82 + .3 * sin(b * 420. + r.x * 30.) * .5 + .1; shine = .85; relief = .003 * sin(b * 300. + an * 3.); } } }
  else if (P < 4.5) c = vB; else if (P < 5.5) { c = vec3(.23, .11, .045); shine = .6; } else if (P < 6.5) { c = vA; shine = .55; } else { c = vec3(.72, .66, .52); shine = .6; }
  return c * vAo; }
`,Wb=" { float P = aCol.r * 255. / 16., tp = mod(iTwo.a, 8.); vec3 q = aRest.xyz * 2.0479375; if (P > .5 && P < 1.5) transformed += objectNormal * (.005 + .032 * smoothstep(uMk.y + .17, uMk.y + .03, q.y)); else if (P < .5 && uFem < .5 && abs(tp - 1.) > .5 && q.y > uMk.y - .05 && q.y < uMk.x - .06 && abs(q.x) < uMk.w - .03) transformed -= objectNormal * .010; }",Eu=class{constructor(t){let e=new DataView(t),n=e.getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=4+n;this.k={};for(let[o,a]of Object.entries(s)){let l=a.F*a.V,c=1024,h=Math.ceil(l/c),f=new Uint16Array(c*h*4),u=new Uint8Array(c*h*4),d=new Uint16Array(t.slice(r+a.p,r+a.p+l*6)),g=new Int8Array(t,r+a.n,l*3),_=ts.toHalfFloat;for(let M=0;M<l;M++)for(let S=0;S<3;S++)f[M*4+S]=_(d[M*3+S]/65535),u[M*4+S]=g[M*3+S]+128;let m=new Kn(f,c,h,nn,Ye),p=new Kn(u,c,h,nn,Un);m.needsUpdate=p.needsUpdate=!0;let v=new ee,b=new Float32Array(a.V),y=new Float32Array(a.V*3);for(let M=0;M<a.V;M++){b[M]=M;for(let S=0;S<3;S++)y[M*3+S]=a.lo[S]+d[M*3+S]/65535*(a.hi[S]-a.lo[S])}v.setAttribute("position",new he(y,3)),v.setAttribute("aId",new he(b,1)),v.setAttribute("normal",new he(new Float32Array(a.V*3),3)),v.setAttribute("aCol",new he(new Uint8Array(t.slice(r+a.c,r+a.c+a.V*4)),4,!0)),v.setAttribute("aRest",new he(new Int16Array(t.slice(r+a.r,r+a.r+a.V*8)),4,!0)),v.setIndex(new he(new Uint16Array(t.slice(r+a.f,r+a.f+a.I*6)),1)),this.k[o]={g:v,tp:m,tn:p,...a}}}mesh(t,e,n=""){let s=this.k[t],r=s.g.clone(),o=y=>{let M=new qe(new Float32Array(e*y),y);return M.setUsage(Oi),M},a=o(1),l=o(4),c=o(4);r.setAttribute("iPh",a),r.setAttribute("iTeam",l),r.setAttribute("iTwo",c);let h=Wt,f=s.mark,u={tP:{value:s.tp},tN:{value:s.tn},uFV:{value:new pt(s.F,s.V)},uLo:{value:new li(...s.lo)},uHi:{value:new li(...s.hi.map((y,M)=>y-s.lo[M]))},uEye:{value:new li(...f.eye)},uMk:{value:new h(f.neck,f.hips,f.low,f.sh)},uFem:{value:t.startsWith("women")?1:0},uSng:{value:t.startsWith("row")?1:0}},d=`uniform sampler2D tP, tN; uniform vec2 uFV; uniform vec3 uLo, uHi; attribute float aId, iPh; attribute vec4 iTeam, iTwo, aCol, aRest; 
 vec4 ft(sampler2D t, float f){ int i = int(mod(f, uFV.x) * uFV.y + aId + .5); return texelFetch(t, ivec2(i % 1024, i / 1024), 0); }
`,g="float fr = fract(iPh) * uFV.x, f0 = floor(fr), fk = fr - f0;",_="vec3 transformed = uLo + uHi * mix(ft(tP, f0).xyz, ft(tP, f0 + 1.).xyz, fk);",m=new Pe({roughness:.7,side:Ue}),p=n==="view";m.onBeforeCompile=y=>{Object.assign(y.uniforms,u),y.vertexShader=`uniform vec4 uMk; uniform float uFem;
flat varying float vPart, vSt, vSk; flat varying vec3 vA, vB; varying vec3 vR; varying float vAo;
`+d+y.vertexShader.replace("#include <beginnormal_vertex>",g+" vec3 objectNormal = normalize(mix(ft(tN, f0).xyz, ft(tN, f0 + 1.).xyz, fk) - .5019);").replace("#include <begin_vertex>",_+(p?Wb:"")+" vPart = aCol.r * 255. / 16.; vAo = aCol.g; vR = aRest.xyz * 2.0479375; vA = iTeam.rgb; vSk = iTeam.a; vB = iTwo.rgb; vSt = iTwo.a;"),y.fragmentShader=(p?`#define FINE
`:"")+y.fragmentShader.replace("void main() {",Gb+"void main() {").replace("#include <color_fragment>","diffuseColor.rgb = paint();").replace("#include <roughnessmap_fragment>","float roughnessFactor = shine;").replace("#include <normal_fragment_maps>",p?"normal = bumped(normal, relief * faceDirection);":"")},m.customProgramCacheKey=()=>"vat"+p;let v=new Ys({side:Ue});v.onBeforeCompile=y=>{Object.assign(y.uniforms,u),y.vertexShader=d+y.vertexShader.replace("#include <begin_vertex>",g+_)},v.customProgramCacheKey=()=>"vatd";let b=new Zn(r,m,e);return b.customDepthMaterial=v,b.count=0,b.frustumCulled=!1,b.matrixAutoUpdate=!1,b.receiveShadow=!0,b.castShadow=n!=="view",n==="view"&&b.layers.set(dn.view),n==="proxy"&&(b.layers.set(dn.mirror),b.layers.enable(dn.sun)),b.instanceMatrix.setUsage(Oi),Object.assign(b,{ph:a,tm:l,t2:c,max:e}),b.userData.kind="people",this.scene.add(b),b}set(t,e,n){return{im:[this.mesh(t+"0",e,"view"),this.mesh(t+"1",n),this.mesh(t+"1",e,"proxy")],n:[0,0,0]}}},Ap=(i,t,e,n,s,r,o,a)=>{for(let l of t?[1]:[0,2]){let c=i.im[l];if(i.n[l]>=c.max)return!1;let h=i.n[l]++;e.toArray(c.instanceMatrix.array,h*16),c.ph.array[h]=n;let f=c.tm.array,u=c.t2.array,d=h*4;f[d]=s[0],f[d+1]=s[1],f[d+2]=s[2],f[d+3]=o,u[d]=r[0],u[d+1]=r[1],u[d+2]=r[2],u[d+3]=a}return!0},El=(i,t)=>{i.clearUpdateRanges(),i.addUpdateRange(0,t*i.itemSize),i.needsUpdate=!0},qg=i=>i.im.forEach((t,e)=>{let n=i.n[e];t.count=n,t.visible=n>0,n&&(El(t.instanceMatrix,n),El(t.ph,n),El(t.tm,n),El(t.t2,n)),i.n[e]=0}),wu=Object.values(xe),qb=[.74,.69,.55],Au=class{constructor(t,e){this.l=e,this.m={};let n={};for(let r of e)n[r.k]=(n[r.k]||0)+1;for(let r in n)this.m[r]=t.set(r,Math.min(36,n[r]),Math.min(300,n[r]));let s=new li(0,1,0);for(let r of e){let o=r.c*97%1,a=r.k==="women";r.col=wu[Math.floor(r.c*wu.length)],r.two=wu[Math.floor(o*wu.length)],r.st=a?bu(0,4,3):r.k==="drum"?bu(1,0,o<.5?0:3):bu([0,5,1,2,6,0,5][Math.floor(o*7)],[0,2,0,1,2][Math.floor(r.ph*5)],o>.75?0:3),a&&o<.25&&(r.col=qb),r.sk=.62+r.ph*7%1*.95,r.mat=new Tu().compose(new li(r.x,r.y,r.z),new Ie().setFromAxisAngle(s,r.yaw),new li(r.sc,r.sc,r.sc)),r.y0=r.y,r.t=r.ph,r.e=0}}update(t,e,n,s){let r=t.map(l=>{let c=l.matrixWorld.elements;return[l.position.x,l.position.z,-c[8],-c[10]]}),o=0,a=Math.min(.1,s);for(let l of this.l){let c=1e9,h=!1;for(let g of r){let _=l.x-g[0],m=l.z-g[1];if(_>200||_<-200||m>200||m<-200)continue;let p=Math.sqrt(_*_+m*m);p<c&&(c=p),p<180&&!(p>12&&_*g[2]+m*g[3]<p*.3)&&(h=!0)}if(c>200)continue;let f=1e9;for(let g of e)f=Math.min(f,Math.abs(Bi(l.s,g)));let u=f<42?1:f<90?.55:.25;if(l.e+=(u-l.e)*Math.min(1,a*3),c<45&&(o+=1-c/45),l.t+=a*(.45+1.05*l.e*(.7+.5*n))*(.8+l.ph*.4)*(l.k==="flag"?.55:l.k==="drum"?1.5:1),!h)continue;let d=l.k==="drum"?0:Math.max(0,Math.sin(l.t*6.283*2))*.16*l.e*l.e*(l.ph>.3?1:0);l.mat.elements[13]=l.y0+d,Ap(this.m[l.k],c<20&&this.m[l.k].n[0]<this.m[l.k].im[0].max?0:1,l.mat,l.t,l.col,l.two,l.sk,l.st)}for(let l in this.m)qg(this.m[l]);return Math.min(1,o/14)}},ir=class{constructor(t,e,n,{over:s={},cast:r=!0,order:o=0}={}){this.max=n,this.n=0,this.im=e.map(({mat:a,g:l})=>{let c=new Zn(l,s[a]||as(a),n);return c.frustumCulled=!1,c.matrixAutoUpdate=!1,c.castShadow=r&&a!=="net",c.receiveShadow=!0,c.renderOrder=o,c.instanceMatrix.setUsage(Oi),c.userData.mat=a,c.count=0,t.add(c),c})}add(t){if(!(this.n>=this.max)){for(let e of this.im)t.toArray(e.instanceMatrix.array,this.n*16);return this.n++}}tint(t,e,n){for(let s of this.im)s.userData.mat===t&&(s.instanceColor||=new qe(new Float32Array(this.max*3).fill(1),3),s.instanceColor.array.set(n,e*3),s.instanceColor.needsUpdate=!0)}flush(){for(let t of this.im)t.count=this.n,t.visible=this.n>0,this.n&&El(t.instanceMatrix,this.n);this.n=0}},Xb=[["rowL",.36,.28,1.62],["rowR",-.36,.28,1.62],["rowL",.36,.28,.5],["rowR",-.36,.28,.5]],Yb=[0,.19,-1.32],$b=new Ie,Kb=new Ie,Rp=new li(0,1,0),Cp=new li,Ru=class{constructor(t,e,n){this.b=new ir(t,e.chundan,8,{over:{team:new Pe({vertexColors:!0,roughness:.45})}}),this.u=new ir(t,e.umbrella,8),this.im={rowL:n.set("rowL",16,16),rowR:n.set("rowR",16,16),helm:n.set("helm",8,8)},this.loc=new Tu,this.w=new Tu,this.paint()}paint(){de.forEach((t,e)=>this.b.tint("team",e,t.c))}use(t){this.sim=t,this.paint()}update(t,e){let n=this.w;this.sim.boats.forEach((s,r)=>{ki.set(-s.pitch,s.yaw,s.roll,"YXZ"),Hi.setFromEuler(ki),ti.set(s.x,s.y,s.z),n.compose(ti,Hi,Ds.set(1,1,1)),this.b.add(n);let o=1e9;for(let c of t)o=Math.min(o,c.position.distanceTo(ti));let a=o>(s.human?45:16)?1:0,l=de[r];s.shield>0&&(Cp.set(0,.2,-.75).applyMatrix4(n),this.u.add(this.loc.compose(Cp,$b.copy(Hi).multiply(Kb.setFromAxisAngle(Rp,e*1.5)),Ds.setScalar(.92*Math.min(1,s.shield*2))))),Xb.forEach(([c,h,f,u],d)=>{this.loc.makeTranslation(h,f,u).premultiply(n),Ap(this.im[c],a,this.loc,s.stroke+(d>1?.015:0),l.c,l.c2,.8+(r*3+d*5)%7*.1,l.st)}),this.loc.makeRotationY(-s.inp.s*.22).setPosition(...Yb).premultiply(n),Ap(this.im.helm,a,this.loc,e*.55+r*.2,l.c,l.c2,.9+r%3*.15,l.st)}),this.b.flush(),this.u.flush();for(let s in this.im)qg(this.im[s])}},Gg={canoe:"canoe2",logs:"logs",stake:"stake",houseboat:"houseboat",ferry:"ferry",trawler:"trawler",buoy:"buoy"},Wg={karikku:"karikku",chenda:"chenda",umbrella:"umbrellaY"},Cu=class{constructor(t,e,n){this.g=new en,this.g.matrixAutoUpdate=!1,t.add(this.g);let s=this.g;this.ob={};for(let l in Gg)n.obs.some(c=>c.t===l)&&(this.ob[l]=new ir(s,e[Gg[l]],n.obs.filter(c=>c.t===l).length));this.pk={};for(let l in Wg)this.pk[l]=new ir(s,e[Wg[l]],40,{cast:l!=="karikku"});n.ramps.forEach(l=>{let c=kg(e.ramp);c.position.set(l.x,0,l.z),c.rotation.y=l.yaw,s.add(c)}),this.ring=new ir(s,[{mat:"ring",g:new Xs(.95,.045,8,40)}],24,{cast:!1,over:{ring:new Pe({color:16760906,emissive:16751130,emissiveIntensity:1.6,metalness:.6,roughness:.3})}}),this.glow=new ir(s,[{mat:"glow",g:new _i(1,1)}],40,{cast:!1,order:940,over:{glow:new Xe({transparent:!0,depthWrite:!1,blending:Ir,vertexShader:"varying vec2 u; void main(){ u = position.xy * 2.; vec4 p = viewMatrix * instanceMatrix * vec4(0., 0., 0., 1.); p.xy += position.xy * instanceMatrix[0].x; gl_Position = projectionMatrix * p; }",fragmentShader:"varying vec2 u; void main(){ float r = length(u); float a = pow(max(1. - r, 0.), 2.2); gl_FragColor = vec4(vec3(1.5, .95, .32) * a * .8, 1.); }"})}});for(let l of this.glow.im)l.receiveShadow=!1;let r=new Zn(new Ba(1,2).scale(.17,.19,.17),new Pe({color:16777215,roughness:.55}),n.nuts.length||1);r.matrixAutoUpdate=!1,r.castShadow=!0,r.frustumCulled=!1,n.nuts.forEach((l,c)=>r.setColorAt(c,new Et().setRGB(...c%4===0?[.3,.18,.08]:c%3===0?[.42,.34,.07]:[.12,.3,.05]))),this.nut=r,this.g.add(r),this.duck=e.duck.map(({g:l,mat:c})=>{let h=new Zn(l,as(c),n.ducks.length||1);return h.frustumCulled=!1,h.castShadow=!0,this.g.add(h),h});let o=Bn(9);this.birds=Array.from({length:26},(l,c)=>({s:o()*Me,o:(o()-.5)*90,h:9+o()*16,v:5+o()*4,p:o()*6,d:o()<.5?1:-1})),this.bird=e.egretfly.map(({g:l,mat:c})=>{let h=new Pe({vertexColors:!0,roughness:.8,side:Ue});h.onBeforeCompile=u=>{u.uniforms.uTime=$e,u.vertexShader=`uniform float uTime;
`+u.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position; { float w = abs(position.x), a = sin(uTime * 7.5 + instanceMatrix[3].x * .8) * smoothstep(.05, .9, w) * .75; transformed.y += a * w; transformed.x *= 1. - abs(a) * .22; }")};let f=new Zn(l,h,26);return f.frustumCulled=!1,this.g.add(f),f}),this.stand=[];let a=[];for(let l=0;l<60;l++){let c=o()*Me,h=o()<.5?1:-1,f=yt(c),u=qt(c,h*(f.w/2+.3+o()*.6)),d=An(u.x,u.z);d>.02&&d<.7&&a.push([u.x,d,u.z,o()*6.28])}this.eg=e.egret.map(({g:l,mat:c})=>{let h=new Zn(l,as(c),a.length);return a.forEach((f,u)=>h.setMatrixAt(u,cs.compose(ti.set(f[0],f[1],f[2]),Hi.setFromAxisAngle(new li(0,1,0),f[3]),Ds.set(1.1,1.1,1.1)))),h.castShadow=!0,h.computeBoundingSphere(),this.g.add(h),h})}use(t){this.sim=t}update(t,e){let n=this.sim,s=(r,o,a)=>{for(let{position:l}of e)if(Math.abs(r-l.x)+Math.abs(o-l.z)<a)return!1;return!0};for(let r of n.obs){let o=this.ob[r.t];if(!o||s(r.x,r.z,300))continue;let a=r.y;if(r.t==="stake"){let l=r.dead?Math.min(1,(n.t-r.dead)*3):0;ki.set(l*1.45,r.fallYaw||r.yaw,0,"YXZ"),a=-l*.35}else ki.set(r.t==="logs"?r.roll*.3:0,r.yaw,r.t==="logs"?0:r.roll,"YXZ");o.add(cs.compose(ti.set(r.x,a,r.z),Hi.setFromEuler(ki),Ds.set(1,1,1)))}for(let r in this.ob)this.ob[r].flush();n.picks.forEach((r,o)=>{if(s(r.x,r.z,240))return;let a=1;if(r.gone){let h=(n.t-r.gone)*4;if(h>=1)return;a=Math.max(.01,1+h*.8-h*h*1.8)}let l=r.by+1.25+Math.sin(t*2.2+o)*.13,c=r.t==="umbrella";Hi.setFromAxisAngle(Rp,t*1.7+o),this.pk[r.t].add(cs.compose(ti.set(r.x,l-(c?.9*a:0),r.z),Hi,Ds.setScalar((c?.62:r.t==="chenda"?1.25:1.15)*a))),r.t!=="karikku"&&this.ring.add(cs.compose(ti.set(r.x,l,r.z),Hi.setFromAxisAngle(Rp,t*1.2),Ds.setScalar(a))),this.glow.add(cs.makeScale(3.1*a,1,1).setPosition(r.x,l,r.z))});for(let r in this.pk)this.pk[r].flush();this.ring.flush(),this.glow.flush(),n.nuts.forEach((r,o)=>{ki.set(r.b,0,r.a),this.nut.setMatrixAt(o,cs.compose(ti.set(r.x,r.y+.02,r.z),Hi.setFromEuler(ki),Ds.set(1,1,1)))}),this.nut.instanceMatrix.needsUpdate=!0,n.ducks.forEach((r,o)=>{let a=r.y>.05;ki.set(a?-.2:0,r.yaw,a?Math.sin(t*28+o)*.5:0,"YXZ"),cs.compose(ti.set(r.x,r.y-.02,r.z),Hi.setFromEuler(ki),Ds.set(1.25,1.25,1.25));for(let l of this.duck)l.setMatrixAt(o,cs)});for(let r of this.duck)r.instanceMatrix.needsUpdate=!0;this.birds.forEach((r,o)=>{r.s+=r.v*r.d*Math.min(.05,t-(this.bt??t)),r.s=fu(r.s);let a=qt(r.s,r.o+Math.sin(t*.2+r.p)*12),l=qt(r.s+r.d*2,r.o+Math.sin((t+.3)*.2+r.p)*12);ki.set(0,Math.atan2(l.x-a.x,l.z-a.z),Math.sin(t*.4+r.p)*.2,"YXZ"),cs.compose(ti.set(a.x,r.h+Math.sin(t*.5+r.p)*1.2,a.z),Hi.setFromEuler(ki),Ds.set(1.35,1.35,1.35));for(let c of this.bird)c.setMatrixAt(o,cs)});for(let r of this.bird)r.instanceMatrix.needsUpdate=!0;this.bt=t}},Jo=null,Iu=class{constructor(t,e){Jo||={g:new Pe({color:16758834,metalness:.95,roughness:.24,envMapIntensity:1.5,emissive:3809792}),w:new Pe({color:4859410,roughness:.35,envMapIntensity:1.2})};let n=this.g=new en,s=(o,a,l=0)=>{let c=new ie(o,a);return c.position.y=l,n.add(c),c};s(new Ui(.36,.4,.16,40),Jo.w,.08),s(new Ui(.3,.34,.07,40),Jo.g,.195),s(new Ui(.25,.29,.12,40),Jo.w,.29),s(new ka([[.21,.35],[.12,.4],[.055,.5],[.045,.62],[.085,.67],[.05,.72],[.07,.8],[.16,.86],[.17,.88]].map(o=>new pt(...o)),32),Jo.g);let r=new en;for(let{g:o}of e.chundan){let a=new ie(o,Jo.g);r.add(a)}r.scale.setScalar(.2),r.position.y=.9,n.add(r),n.traverse(o=>{o.frustumCulled=!1,o.isMesh&&o.layers.set(dn.view)}),n.visible=!1,t.add(n)}show(t){this.g.visible=t,this.t0=null}update(t,e){if(!this.g.visible)return;this.t0??=t;let n=Nt((t-this.t0)*1.1,0,1),s=1-Math.pow(1-n,3),r=e.getWorldDirection(Cp),o=Math.tan(e.fov*Math.PI/360)*3.4,a=Math.min(.46,e.aspect*.3)*o*1;ti.setFromMatrixColumn(e.matrixWorld,0),this.g.position.copy(e.position).addScaledVector(r,3.4).addScaledVector(ti,a*1.15),ti.setFromMatrixColumn(e.matrixWorld,1),this.g.position.addScaledVector(ti,-o*(.55+(1-s)*1.4)),this.g.rotation.y=t*.7,this.g.scale.setScalar(.95)}},Pu=class{constructor(t,e=900){this.max=e,this.i=0,this.p=Array.from({length:e},()=>({l:0}));let n=new Ar;n.setAttribute("position",new bt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),this.A=new qe(new Float32Array(e*4),4),this.B=new qe(new Float32Array(e*4),4);for(let r of[this.A,this.B])r.setUsage(Oi);n.setAttribute("iA",this.A),n.setAttribute("iB",this.B),n.instanceCount=0,this.g=n;let s=new Xe({transparent:!0,depthWrite:!1,uniforms:{t:{value:Le.foam},sun:{value:new li(Oe.color.r,Oe.color.g,Oe.color.b).multiplyScalar(Oe.E*.165)},amb:{value:new li(...fn.amb).multiplyScalar(.98)},sd:{value:Oe.dir}},vertexShader:"attribute vec4 iA, iB; varying vec2 u; varying vec4 b; varying float bk, wy; uniform vec3 sd; void main(){ u = position.xy; b = iB; vec4 mv = viewMatrix * vec4(iA.xyz, 1.); float c = cos(iB.y), s = sin(iB.y); mv.xy += mat2(c, s, -s, c) * position.xy * iA.w * vec2(iB.w > .5 ? .42 : 1., iB.w > .5 ? 1.0 : 1.); bk = pow(max(dot(normalize(iA.xyz - cameraPosition), sd), 0.), 6.); wy = iA.y + (inverse(viewMatrix) * vec4(mv.xyz, 1.)).y - iA.y; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform sampler2D t; uniform vec3 sun, amb; varying vec2 u; varying vec4 b; varying float bk, wy; void main(){ float r = dot(u, u); if (r > 1.) discard; float n = texture2D(t, u * .13 + b.zz * vec2(7.3, 3.1), 2.0).r * .75 + texture2D(t, u * .42 + b.zz * 5., 1.0).r * .55; float a = b.w > .5 ? smoothstep(1., .1, r) * .8 : smoothstep(.42, 1.25, n + (1. - r) * .62 - .12) * smoothstep(1., .0, r) * .8; vec3 c = amb * .8 + sun * (.75 + 1.6 * bk); a *= smoothstep(-.02, b.w > .5 ? .12 : .42, wy); gl_FragColor = vec4(c, a * b.x); }"});this.m=new ie(n,s),this.m.frustumCulled=!1,this.m.renderOrder=950,t.add(this.m)}add(t,e,n,s,r,o,a,l,c=1,h=0,f=.8){let u=this.p[this.i=(this.i+1)%this.max];Object.assign(u,{x:t,y:e,z:n,vx:s,vy:r,vz:o,s:a,l,L:l,g:c,r:Math.random()*6.28,q:Math.random(),d:h,a:f})}burst(t,e,n,s,r=1,o=0,a=0){for(let l=0;l<n;l++){let c=Math.random()*6.283,h=s*(.3+Math.random()*.7),f=Math.random()<.6;this.add(t+Math.cos(c)*.3*r,.1,e+Math.sin(c)*.3*r,Math.cos(c)*h*.5+o,h*(.7+Math.random()*.6),Math.sin(c)*h*.5+a,f?.035+Math.random()*.045:(.22+Math.random()*.3)*r,f?.9:.55+Math.random()*.35,f?.1:2.2,f?1:0,f?.95:.5)}}update(t){let e=0,n=this.A.array,s=this.B.array;for(let r of this.p){if(r.l<=0)continue;r.l-=t;let o=Math.exp(-t*(r.d?.4:2.4));r.vx*=o,r.vz*=o,r.vy=r.vy*(r.d?1:o)-9.8*t*(r.d?1:.55),r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.y<-.05&&r.vy<0&&(r.l=Math.min(r.l,.08),r.vy=0),r.s+=r.g*t*r.s;let a=e++*4,l=Math.min(1,r.l/r.L*1.8)*Math.min(1,(r.L-r.l)*14);n[a]=r.x,n[a+1]=r.y,n[a+2]=r.z,n[a+3]=r.s,s[a]=l*r.a,s[a+1]=r.d?Math.atan2(r.vx,r.vy)*0:r.r,s[a+2]=r.q,s[a+3]=r.d}this.g.instanceCount=e,this.m.visible=e>0,this.A.needsUpdate=this.B.needsUpdate=!0}};var Lu=class{constructor(){this.on=!1,this.mute=!1}start(){if(this.on){this.c.resume?.();return}try{let t=this.c=new(window.AudioContext||window.webkitAudioContext);this.on=!0;let e=this.m=t.createGain();e.gain.value=.8;let n=t.createDynamicsCompressor();e.connect(n).connect(t.destination);let s=this.nb=t.createBuffer(1,t.sampleRate*2,t.sampleRate),r=s.getChannelData(0),o=0;for(let l=0;l<r.length;l++){let c=Math.random()*2-1;o=o*.97+c*.03,r[l]=c*.5+o*4}let a=(l,c,h,f)=>{let u=t.createBufferSource();u.buffer=s,u.loop=!0;let d=t.createBiquadFilter();d.type=l,d.frequency.value=c,d.Q.value=h;let g=t.createGain();return g.gain.value=f,u.connect(d).connect(g).connect(e),u.start(0,Math.random()),{bq:d,v:g}};this.rush=a("bandpass",700,.6,0),this.low=a("lowpass",260,.4,0),this.crowd=a("bandpass",950,.9,0),this.wind=a("lowpass",420,.3,.035),this.rain=a("highpass",2400,.3,0),this.scene(this.sc||{}),this.bird()}catch{this.on=!1}}scene(t){if(this.sc=t,!this.on)return;let e=this.c.currentTime;this.rain.v.gain.setTargetAtTime(t.rain?.075:0,e,.5),this.wind.v.gain.setTargetAtTime(t.rain?.07:.035,e,.5)}thunder(t=1){this.hiss(90,.5,2.8,.55*t,.05,"lowpass"),this.hiss(240,.6,.7,.3*t,0,"lowpass"),this.tone(62,34,2.2,.22*t,"sine",.08)}setMute(t){this.mute=t,this.on&&this.m.gain.setTargetAtTime(t?0:.8,this.c.currentTime,.05)}env(t,e,n,s,r){t.gain.setValueAtTime(1e-4,e),t.gain.linearRampToValueAtTime(s,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+r)}tone(t,e,n,s,r="sine",o=0){if(!this.on)return;let a=this.c,l=a.currentTime+o,c=a.createOscillator(),h=a.createGain();c.type=r,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),this.env(h,l,.004,s,n),c.connect(h).connect(this.m),c.start(l),c.stop(l+n+.1)}hiss(t,e,n,s,r=0,o="bandpass"){if(!this.on)return;let a=this.c,l=a.currentTime+r,c=a.createBufferSource(),h=a.createBiquadFilter(),f=a.createGain();c.buffer=this.nb,h.type=o,h.frequency.value=t,h.Q.value=e,this.env(f,l,.005,s,n),c.connect(h).connect(f).connect(this.m),c.start(l,Math.random()),c.stop(l+n+.1)}drum(t,e=1,n=0){this.tone(t?172:415,t?118:350,t?.2:.075,(t?.42:.24)*e,"triangle",n),this.hiss(t?900:2900,1.1,t?.045:.055,(t?.14:.24)*e,n)}beat(t,e){let n=.55+.45*t;this.drum(!0,n),t>.3&&this.drum(!1,.7*n,.11),t>.6?(this.drum(!1,.6*n,.17),this.drum(!1,.75*n,.23)):e%2&&this.drum(!1,.45*n,.2),t>.55&&e%2===0&&this.shout(.1+t*.06)}shout(t=.15,e=0,n=1){if(!this.on)return;let s=this.c,r=s.currentTime+e;for(let o=0;o<4;o++){let a=s.createOscillator(),l=s.createBiquadFilter(),c=s.createBiquadFilter(),h=s.createGain(),f=(118+o*17+Math.random()*10)*n;a.type="sawtooth",a.frequency.setValueAtTime(f,r),a.frequency.linearRampToValueAtTime(f*1.12,r+.06),a.frequency.linearRampToValueAtTime(f*.86,r+.24),l.type=c.type="bandpass",l.frequency.value=640,c.frequency.value=1130,l.Q.value=5,c.Q.value=7,this.env(h,r+o*.008,.02,t,.2),a.connect(l).connect(h),a.connect(c).connect(h),h.connect(this.m),a.start(r),a.stop(r+.4)}}splash(t){this.hiss(1300,.5,.3,.22*t),this.hiss(420,.6,.22,.25*t)}hit(t){this.tone(130,58,.22,.5*t,"triangle"),this.hiss(520,.8,.16,.4*t),this.splash(t*.7)}pick(t){if({karikku:[660,880,1175],chenda:[392,523,659,784],umbrella:[523,784,1047]}[t].forEach((n,s)=>{this.tone(n,n,.22,.16,"triangle",s*.06),this.tone(n*2,n*2,.14,.05,"sine",s*.06)}),t==="chenda")for(let n=0;n<6;n++)this.drum(n%3===0,.9,n*.07)}count(t){this.drum(!0,1.2),this.tone(t?880:440,t?880:440,t?.5:.16,.16,"triangle"),t&&(this.shout(.22,0,1.15),this.shout(.2,.28,1.05))}cheer(){this.shout(.2,0,1.2),this.shout(.2,.35,1.1),this.shout(.2,.6,1.2),this.cr=1}boost(){this.hiss(900,.7,.5,.28),this.shout(.2,0,1.12)}bird(){if(this.on){if(!this.mute&&this.sc?.night&&!document.hidden){let t=4100+Math.random()*500,e=3+Math.floor(Math.random()*5);for(let n=0;n<e;n++)this.tone(t,t*.98,.035,.009,"sine",n*.065)}else if(!this.mute&&Math.random()<(this.sc?.rain?.15:.8)){let t=1900+Math.random()*1700,e=1+Math.floor(Math.random()*4);for(let n=0;n<e;n++)this.tone(t*(1+Math.random()*.1),t*(.8+Math.random()*.5),.09,.018,"sine",n*.13)}setTimeout(()=>this.bird(),900+Math.random()*2600)}}update(t,e,n,s=.016){if(!this.on)return;let r=this.c.currentTime,o=Math.min(1,t/20);if(this.rush.v.gain.setTargetAtTime(.02+.15*o*o+.06*e,r,.1),this.rush.bq.frequency.setTargetAtTime(500+900*o+400*e,r,.15),this.low.v.gain.setTargetAtTime(.1*o,r,.1),this.cr=Math.max(0,(this.cr||0)-.004),this.crowd.v.gain.setTargetAtTime(.01+.1*n+.1*this.cr,r,.25),this.yell=(this.yell||0)-s,this.yell<=0&&n>.18){this.yell=.35+Math.random()*1.1/(.3+n);let a=(.03+.07*n)*(.6+Math.random()*.6);if(Math.random()<.55)this.shout(a,0,1.1+Math.random()*.9);else if(Math.random()<.6){let l=620+Math.random()*420;this.tone(l,l*1.5,.22,a*.35,"triangle")}else for(let l=0;l<4;l++)this.drum(l%2===0,a*3.2,l*.11)}this.crowd.bq.frequency.setTargetAtTime(850+250*Math.sin(r*5)*n,r,.1)}};var Xg=i=>document.getElementById(i),Yg=i=>$o(de[i].c),sr=i=>i+(["th","st","nd","rd"][i]||"th"),rr=i=>`${Math.floor(i/60)}:${(i%60).toFixed(2).padStart(5,"0")}`,Ip=class{constructor(t){this.root=t,this.q={};for(let e of["pos","lap","who","prog","time","iF","iS","kmh","boost","fill","drift","dq","toasts","wrong","big","tags","hint"])this.q[e]=t.querySelector("."+e);this.last={},this.bad=0}set(t,e){this.last[t]!==e&&(this.last[t]=e,this.q[t].textContent=e)}toast(t,e=""){let n=document.createElement("div"),s=this.q.toasts;for(n.className="toast "+e,n.textContent=t,s.append(n);s.children.length>2;)s.firstChild.remove();setTimeout(()=>n.remove(),1700)}big(t,e=!1){let n=this.q.big;n.textContent=t,n.classList.toggle("w",t.length>2),n.classList.remove("pop","stay"),n.offsetWidth,t&&n.classList.add(e?"stay":"pop")}teams(t,e,n){this.last={},this.b=e,this.q.who.textContent=de[e.i].player||de[e.i].name,this.q.wrong.classList.remove("on"),this.q.toasts.replaceChildren(),this.tags=t.boats.map(s=>{if(s===e)return null;let r=document.createElement("div");return r.className="tag",r.textContent=de[s.i].name,r.style.borderColor=n[s.i],r}),this.q.tags.replaceChildren(...this.tags.filter(Boolean))}plates(t,e,n){let s=this.root.clientWidth,r=this.root.clientHeight;t.boats.forEach((o,a)=>{let l=this.tags?.[a];if(!l)return;let c=Math.hypot(o.x-e.position.x,o.z-e.position.z),h=c<60&&c>5&&t.state!=="done";h&&(n.set(o.x,o.y+2.55,o.z).project(e),h=n.z<1&&Math.abs(n.x)<1.05&&Math.abs(n.y)<1.05),h&&(l.style.transform=`translate(${((n.x*.5+.5)*s).toFixed(1)}px,${((.5-n.y*.5)*r).toFixed(1)}px) translate(-50%,-100%) scale(${Math.max(.62,1.05-c/110).toFixed(3)})`),l.on!==h&&(l.on=h,l.style.opacity=h?1:0)})}update(t,e){let n=this.b,s=this.q;if(!n)return;this.set("pos",sr(n.rank||1)),this.tt=(this.tt||0)+e,(this.tt>.066||n.finished)&&(this.tt=0,this.set("time",rr(Math.max(0,n.finished||t.clock)))),this.set("lap",n.finished?"Finished":`Lap ${n.lap}/${t.laps}`),s.lap.classList.toggle("last",n.lap===t.laps),this.set("kmh",String(Math.round(n.speed*3.6))),s.fill.style.transform=`scaleX(${n.energy.toFixed(3)})`,s.boost.classList.toggle("on",n.boost>.3),s.boost.classList.toggle("full",n.energy>.3),s.prog.style.transform=`scaleX(${Nt(n.s/t.finish,0,1).toFixed(4)})`;for(let[a,l,c]of[["iF",n.frenzy,5],["iS",n.shield,14]]){let h=s[a];h.classList.toggle("on",l>0),l>0&&h.style.setProperty("--p",l/c)}s.drift.style.opacity=n.drift>.3?1:0,s.dq.style.transform=`scaleX(${Math.min(1,n.driftQ/1.6)})`;let r=yt(n.s),o=t.state==="race"&&!n.finished&&Math.sin(n.yaw)*r.tx+Math.cos(n.yaw)*r.tz<-.35;this.bad=o?this.bad+e:0,s.wrong.classList.toggle("on",this.bad>1.6)}},Nu=class{constructor(){this.p=[...document.querySelectorAll(".hv")].map(t=>new Ip(t)),this.c=Xg("map"),this.g=this.c.getContext("2d"),this.course()}course(){let t=jn.map(_=>_.x),e=jn.map(_=>_.z),n=this.c.width,s=this.c.height,r=Math.min(...t),o=Math.max(...t),a=Math.min(...e),l=Math.max(...e),c=Math.min((n-40)/(o-r),(s-40)/(l-a));this.X=_=>n/2-(_-(r+o)/2)*c,this.Y=_=>s/2-(_-(a+l)/2)*c;let{X:h,Y:f}=this;this.bg=document.createElement("canvas"),this.bg.width=n,this.bg.height=s;let u=this.bg.getContext("2d");u.lineJoin=u.lineCap="round";for(let[_,m]of[["rgba(6,22,18,.75)",7],["#7fd6c2",0]]){u.strokeStyle=_;for(let p=0;p<Ns;p+=4){let v=jn[p],b=jn[(p+4)%Ns];u.lineWidth=Math.max(5,v.w*c)+m,u.beginPath(),u.moveTo(h(v.x),f(v.z)),u.lineTo(h(b.x),f(b.z)),u.stroke()}}let d=jn[0],g=9/c+d.w/2;u.strokeStyle="#fff",u.lineWidth=5,u.beginPath(),u.moveTo(h(d.x-d.tz*g),f(d.z+d.tx*g)),u.lineTo(h(d.x+d.tz*g),f(d.z-d.tx*g)),u.stroke()}map(t){let e=this.g,{X:n,Y:s}=this;e.clearRect(0,0,this.c.width,this.c.height),e.drawImage(this.bg,0,0);for(let r=t.boats.length-1;r>=0;r--){let o=t.boats[r];e.fillStyle=this.col[r],e.strokeStyle="#fff",e.lineWidth=o.human?4:2,e.beginPath(),e.arc(n(o.x),s(o.z),o.human?10:7,0,7),e.fill(),e.stroke()}}teams(t){let e=t.boats.length;this.col=de.map(n=>$o(n.c)),this.ok="",this.rows=de.slice(0,e).map((n,s)=>{let r=document.createElement("li"),o=document.createElement("i"),a=document.createElement("b");return o.style.background=this.col[s],a.textContent=n.name,r.append(o,a),t.boats[s].human&&(r.className="me"),r}),Xg("st").replaceChildren(...this.rows),t.humans.forEach((n,s)=>this.p[s].teams(t,n,this.col)),t.humans.length<2&&(this.p[1].b=null)}update(t,e){for(let n of this.p)n.update(t,e);if(this.t=(this.t||0)+e,this.t>.05){this.t=0,this.map(t);let n="";for(let s of t.boats)n+=s.rank;n!==this.ok&&(this.ok=n,t.boats.forEach((s,r)=>{this.rows[r].style.order=s.rank,this.rows[r].dataset.n=s.rank}))}}each(t){this.p.forEach(e=>e.b&&t(e))}of(t){return this.p.find(e=>e.b===t)}};var $g={easy:{v:.955,band:.07,boost:.7,gain:0},normal:{v:1.02,band:.05,boost:1,gain:.006},hard:{v:1.085,band:.035,boost:1.3,gain:.01}},Zb={canoe:{L:2.1,rad:.5,m:.45},logs:{L:2.6,rad:.62,m:.8,across:!0},houseboat:{L:7.2,rad:1.9,m:60},ferry:{L:6.4,rad:1.7,m:60},trawler:{L:5.6,rad:1.6,m:60},buoy:{L:0,rad:.62,m:2.2},stake:{L:0,rad:.12,m:60}};var Al=[2.6,.9,-.9,-2.6],jo=[.42,.62,.62,.5],Qo=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i},Kg=18,Jb=25,Du=class{constructor(t,e,n){let s=qt(-n,e);Object.assign(this,{i:t,x:s.x,z:s.z,yaw:s.yaw,vx:0,vz:0,w:0,y:0,vy:0,pitch:0,roll:0,vp:0,vr:0,air:!1,airT:0,stroke:t*.13,rate:1.1,fwd:0,lat:0,drift:0,driftDir:0,driftQ:0,energy:.35,boost:0,frenzy:0,shield:0,stun:0,wet:0,draft:0,s:-n,lap:1,lapT:0,laps:[],human:!1,off:0,finished:0,inp:{t:0,s:0,drift:!1,boost:!1},laneT:e,laneN:e,hitT:9,topV:0})}get speed(){return Math.hypot(this.vx,this.vz)}},ta=class i{constructor(t="normal",e=11,n={}){this.level=$g[t]||$g.normal,this.R=Bn(e),this.t=0,this.state="ready",this.clock=0,this.ev=[],this.boats=[],this.finishN=0,this.laps=n.laps||3,this.finish=Me*this.laps;let s=Nt(n.boats||5,2,8),r=n.humans||1,o=Math.ceil(s/2),a=[s-o,o],l=Math.min(8.5,(yt(-6).w-7)/o),c=u=>{let d=u<a[0]?0:1,g=d?u-a[0]:u,_=a[d];return[(g-(_-1)/2)*l,d?6:15]},h=[...Array(a[0]).keys()].sort((u,d)=>Math.abs(c(u)[0])-Math.abs(c(d)[0])||u-d),f=[...h.slice(0,r),...[...Array(s).keys()].filter(u=>!h.slice(0,r).includes(u))];for(let u=0;u<s;u++){let d=new Du(u,...c(f[u]));d.human=u<r,this.boats.push(d)}this.humans=this.boats.slice(0,r),this.player=this.boats[0],this.obs=[],this.nuts=[],this.ducks=[];for(let u of pp){let d=qt(u.s,u.off*yt(u.s).w/2),g=d.yaw+(u.a||0);if(u.t==="coconuts")for(let _=0;_<u.n;_++){let m=Math.sqrt(this.R())*3.6,p=this.R()*6.283;this.nuts.push({x:d.x+Math.cos(p)*m,z:d.z+Math.sin(p)*m,y:0,vx:0,vz:0,vy:0,r:.17,a:this.R()*6,b:this.R()*6})}else if(u.t==="ducks")for(let _=0;_<u.n;_++){let m=Math.sqrt(this.R())*4.2,p=this.R()*6.283;this.ducks.push({hx:d.x,hz:d.z,x:d.x+Math.cos(p)*m,z:d.z+Math.sin(p)*m,y:0,vy:0,vx:0,vz:0,yaw:this.R()*6,fear:0})}else{let _={t:u.t,x:d.x,z:d.z,yaw:g,s:u.s,off:u.off,r:u.r||0,vx:0,vz:0,w:0,y:0,dead:0,roll:0,vr:0,v:u.v||0,seed:this.R()};Object.assign(_,Zb[u.t],{po:u.off*yt(u.s).w/2,ps:u.s,home:[d.x,d.z,g]}),this.obs.push(_)}}this.ramps=ko.map(u=>{let d=qt(u.s,u.off*yt(u.s).w/2);return{...u,x:d.x,z:d.z,yaw:d.yaw,w:pu.w,l:pu.l,h:pu.h,lat:u.off*yt(u.s).w/2}}),this.picks=mp.map(u=>{let d=qt(u.s,u.off*yt(u.s).w/2);return{...u,x:d.x,z:d.z,by:u.y,gone:0,lat:u.off*yt(u.s).w/2}}),this.nuts.forEach(u=>{u.home=[u.x,u.z]}),this.big=this.obs.filter(u=>u.t==="houseboat"||u.t==="ferry"||u.t==="trawler"),this.tidyI=0}emit(t,e={}){this.ev.push({type:t,...e})}wave(t,e,n){let s=.035*Math.sin(t*.33+this.t*1.3)+.03*Math.sin(e*.27-this.t*1.1+t*.11);for(let r of this.boats){if(r===n||r.speed<3)continue;let o=Math.sin(r.yaw),a=Math.cos(r.yaw),l=t-r.x,c=e-r.z,h=-(l*o+c*a)+2;if(h<0||h>34)continue;let f=Math.abs(l*a-c*o),u=h*.3+.4,d=(f-u)/(.55+h*.035);d>-3&&d<3&&(s+=.2*Math.exp(-d*d)*Math.exp(-h/17)*Math.min(1,r.speed/14)*(r.air?0:1))}for(let r of this.big)if(r.v){let o=Math.sin(r.yaw),a=Math.cos(r.yaw),l=t-r.x,c=e-r.z,h=-(l*o+c*a)+8,f=Math.abs(l*a-c*o);if(h>0&&h<40){let u=(f-h*.33-1.6)/1.1;s+=.13*Math.exp(-u*u)*Math.exp(-h/25)}}return s}rampAt(t,e){for(let n of this.ramps){let s=Math.sin(n.yaw),r=Math.cos(n.yaw),o=t-n.x,a=e-n.z,l=o*s+a*r,c=o*r-a*s;if(Math.abs(c)<n.w/2+.25&&l>-n.l/2&&l<n.l/2)return{h:n.h*Math.pow((l+n.l/2)/n.l,1.25),r:n}}return null}snap(){let t=this.keep||=[[this.boats,["x","y","z","yaw","pitch","roll","stroke"]],[this.obs,["x","y","z","yaw","roll"]],[this.nuts,["x","y","z","a","b"]],[this.ducks,["x","y","z","yaw"]]].map(([e,n])=>({l:e,f:n,n:n.length,p:new Float64Array(e.length*n.length),c:new Float64Array(e.length*n.length)}));for(let e of t){let n=0;for(let s of e.l)for(let r of e.f)e.p[n++]=s[r]}}view(t){if(!(!this.keep||this.shown)){this.shown=!0;for(let e of this.keep){let n=0;for(let s of e.l)for(let r of e.f){let o=e.c[n]=s[r],a=e.p[n++],l=o-a;r==="yaw"?l=Qo(l):r==="stroke"&&l<-.5&&(l+=1),s[r]=Math.abs(l)>3?o:a+l*t}}}}unview(){if(this.shown){this.shown=!1;for(let t of this.keep){let e=0;for(let n of t.l)for(let s of t.f)n[s]=t.c[e++]}}}start(){this.state="count",this.clock=-3.6}forecast(t=400){if(this.boats.every(n=>n.finished))return!0;let e=this.ghost;if(!e){let{ev:n,keep:s,shown:r,ghost:o,R:a,wavesU:l,...c}=this,h=structuredClone(c);e=this.ghost=Object.assign(Object.create(i.prototype),h,{ev:[],R:Bn(77),n:0});for(let f of e.boats)Object.setPrototypeOf(f,Du.prototype);e.boats=e.boats.filter(f=>!f.finished),e.nuts=[],e.ducks=[]}for(let n=0;n<t&&e.finishN<this.boats.length;n++)if(e.step(1/60),e.ev.length=0,++e.n>14400)for(let s of[...e.boats].sort((r,o)=>o.s-r.s))s.finished||(s.finished=e.clock+(e.finish-s.s)/15,s.place=++e.finishN);return e.finishN<this.boats.length?!1:(e.boats.forEach(n=>{let s=this.boats[n.i];s.finished||(s.finished=n.finished,s.place=n.place,s.laps=n.laps)}),this.finishN=e.finishN,this.ghost=null,!0)}step(t){if(this.snap(),this.t+=t,this.state==="count"){let s=Math.ceil(-this.clock);this.clock+=t;let r=Math.ceil(-this.clock);r<s&&r>=0&&this.emit(r?"count":"go",{n:r}),this.clock>=0&&(this.state="race",this.clock=0)}else(this.state==="race"||this.state==="done")&&(this.clock+=t);let e=this.state==="race"||this.state==="done";for(let s of this.boats)e&&(!s.human||s.finished||this.auto)&&this.drive(s,t),this.move(s,t,e);this.hits(t),this.world(t),[...this.boats].sort((s,r)=>(s.finished||1e9)-(r.finished||1e9)||r.s-s.s).forEach((s,r)=>{s.rank=r+1})}drive(t,e){let n=9+t.fwd*.75,s=yt(t.s+n);if(t.finished&&(t.laneT=jt(t.laneT,(t.i%2?1:-1)*s.w*.3,.01)),t.think=(t.think||0)-e,t.think<=0){t.think=.22+this.R()*.12;let f=yt(t.s+16).w/2-2.1,u=1e9,d=t.laneN,g=Nt(t.laneT,-f,f)-Nt(yt(t.s+22).k*260,-f*.7,f*.7)*-1;for(let _=-6;_<=6;_++){let m=_/6*f,p=Math.abs(m-g)*.16+Math.abs(m-t.off)*.22;for(let v of this.obs){if(v.dead)continue;let b=Bi(v.ps,t.s);if(b<-3||b>34)continue;let y=v.po,M=v.t==="hyacinth"?v.r+.4:v.t==="logs"?3.5:v.m>50&&v.L?v.rad+1.8:1.5+(v.t==="buoy"?.4:0),S=Math.abs(m-y);S<M&&(p+=(v.t==="hyacinth"?5:11)*(1-S/M*.6)*(1.1-b/40))}for(let v of this.boats)if(v!==t){let b=Bi(v.s,t.s);b>0&&b<11&&Math.abs(v.off-m)<1.6&&v.fwd<t.fwd+1&&(p+=3)}for(let v of this.picks)if(!v.gone){let b=Bi(v.s,t.s);b>0&&b<24&&Math.abs(v.lat-m)<1.1&&(p-=1.5*this.level.boost)}for(let v of this.ramps){let b=Bi(v.s,t.s);if(b>4&&b<26){let y=Math.abs(m-v.lat);p+=y<1.2?-1.6*this.level.boost:y<3.2?4:0}}p<u&&(u=p,d=m)}t.laneG=d}t.laneN+=Nt((t.laneG??0)-t.laneN,-6*e,6*e);let r=s.x-s.tz*t.laneN,o=s.z+s.tx*t.laneN,a=Qo(Math.atan2(r-t.x,o-t.z)-t.yaw);t.inp.s=Nt(a*2.6-t.w*.35,-1,1),t.inp.t=Math.abs(a)>1?.5:1,t.inp.drift=!1,t.inp.boost=t.energy>.5&&Math.abs(yt(t.s+25).k)<.012&&this.R()<.03*this.level.boost||t.boosting&&t.energy>.06;let l=this.level,c=-1e9;for(let f of this.humans)c=Math.max(c,f.s);let h=c-t.s;t.pace=t.human?this.auto||.95:(l.v+l.gain*Math.min(5,t.lap-1))*(1+Nt(h/60,-1,1)*l.band)*[1,1.012,1,.985,.97,1.006,.978,.99][t.i],t.finished&&(t.pace=.95,t.inp.boost=!1)}move(t,e,n){let s=t.inp,r=Math.sin(t.yaw),o=Math.cos(t.yaw),a=t.vx*r+t.vz*o,l=t.vx*o-t.vz*r,c=n&&t.stun<=0?s.t:0,h=du(t.x,t.z,t.s);t.s=h[0],t.off=h[1],t.hitT+=e;for(let tt of["stun","frenzy","shield","wet"])t[tt]>0&&(t[tt]=Math.max(0,t[tt]-e));n&&s.boost&&t.energy>.02&&c>0?(t.boosting||this.emit("boost",{b:t}),t.boosting=!0,t.energy=Math.max(0,t.energy-e*.3),t.energy<=.02&&(t.boosting=!1)):t.boosting=!1,t.boost=jt(t.boost,t.boosting||t.turbo>0?1:0,1-Math.exp(-e*5)),t.turbo>0&&(t.turbo-=e);let u=t.boost+(t.frenzy>0?.55:0),d=n?Math.abs(c)>.05?1.05+.5*Math.min(1,a/12)+.75*Math.min(1.2,u):.35:.3;t.rate=jt(t.rate,d,1-Math.exp(-e*4));let g=t.stroke;t.stroke=(t.stroke+e*t.rate)%1,t.stroke<g&&this.emit("catch",{b:t,thr:c});let _=t.stroke<.42?Math.sin(t.stroke/.42*Math.PI)*1.9:.35;t.draft=Math.max(0,t.draft-e*2);for(let tt of this.boats)if(tt!==t&&!t.air){let ot=tt.x-t.x,Mt=tt.z-t.z,lt=ot*r+Mt*o,Ht=Math.abs(ot*o-Mt*r);lt>5&&lt<17&&Ht<1.7&&tt.fwd>8&&(t.draft=Math.min(1,t.draft+e*4),t.energy=Math.min(1,t.energy+e*.07))}let m=Kg*(t.pace||1)*(1+.05*t.draft)+(Jb-Kg)*Math.min(1.15,u);t.wetH&&(m*=.52);let p=-pn(t.x,t.z);m*=.85+.15*Ke(1.1,2.9,p),t.shal=p,t.finished&&(m*=.45);let v=9.2/Math.max(6,m),b=0;t.air||(b=c>=0?c*12.9*_:c*6.5,c<0&&a<-2.5&&(b=0),a+=(b-v*a*(a>m?1.5:1))*e,c===0&&(a-=a*.22*e),a-=(t.wSl||0)*9.8*1.9*e,l-=(t.wSd||0)*9.8*.8*e,t.w+=(t.wTw||0)*a*.1*e);let y=n&&s.drift&&Math.abs(s.s)>.25&&a>7&&!t.air;y?(t.drift||(t.driftDir=Math.sign(s.s),t.driftQ=0,this.emit("drift",{b:t})),t.drift=Math.min(1,t.drift+e*5),t.driftQ=Math.min(2,t.driftQ+e*(.55+Math.min(1,Math.abs(l)/5)*.8)),t.energy=Math.min(1,t.energy+e*.13)):(t.drift>.3&&!y&&t.driftQ>.55&&n&&(t.turbo=.45+t.driftQ*.45,this.emit("driftboost",{b:t,q:t.driftQ})),t.driftQ=0,t.drift=Math.max(0,t.drift-e*4));let M=jt(4.2,1.5,t.drift)*(t.air?0:1),S=l*(1-Math.exp(-M*e));l-=S,a+=Math.abs(S)*.55*Math.sign(a||1)*(1-t.drift*.5);let x=Ke(.2,5,Math.abs(a))*jt(1,.74,Ke(10,24,a))+(Math.abs(c)>.1?.22:0),w=s.s*(1.06+.74*t.drift)*x*(a<-.5?-1:1);t.air?(t.w*=Math.exp(-e*.8),t.w+=Nt(s.s,-1,1)*1.5*e):t.w+=(w-t.w)*(1-Math.exp(-e*5.2)),t.vx=r*a+o*l,t.vz=o*a-r*l,t.yaw=Qo(t.yaw+t.w*e);let I=Math.sin(t.yaw),E=Math.cos(t.yaw);t.fwd=a,t.lat=l,t.topV=Math.max(t.topV,a),t.x+=t.vx*e,t.z+=t.vz*e;let C=this.wave(t.x+I*2.8,t.z+E*2.8,t),P=this.wave(t.x,t.z,t),R=this.wave(t.x-I*2.8,t.z-E*2.8,t),L=this.wave(t.x+E*.7,t.z-I*.7,t),U=this.wave(t.x-E*.7,t.z+I*.7,t),O=(C+P*2+R)/4,F=(C-R)/5.6;t.wSl=F,t.wSd=(L-U)/1.4,t.wTw=this.wave(t.x+I*2.6+E*.8,t.z+E*2.6-I*.8,t)-this.wave(t.x+I*2.6-E*.8,t.z+E*2.6+I*.8,t);let V=this.rampAt(t.x+I*2.7,t.z+E*2.7),H=this.rampAt(t.x,t.z),X=this.rampAt(t.x-I*2.2,t.z-E*2.2),Z=V||H||X;if(Z){t.wSl=t.wSd=t.wTw=0;let tt=V?V.h:0,ot=H?H.h:0,Mt=X?X.h:0,lt=!V&&H;O=Math.max(ot,(tt+Mt)/2,0),F=lt?.16:(tt-Mt)/4.9+.02}let st=9.8;if(t.air){if(t.airT+=e,t.vy-=st*e,t.y+=t.vy*e,t.vp+=(-.1-t.pitch)*2.2*e,t.vp*=Math.exp(-e*1.2),t.y<=O&&t.vy<0){let tt=-t.vy;t.air=!1,t.y=O,t.vy=tt*.16,t.vp-=.5;let ot=Math.abs(l)<1.6&&Math.abs(t.roll)<.17&&Math.abs(t.w)<.9;this.emit("land",{b:t,v:tt,t:t.airT,clean:ot}),t.airT>.45&&(t.energy=Math.min(1,t.energy+(ot?.26:.1)),ot?t.turbo=.8:(t.vx*=.9,t.vz*=.9)),t.airT=0}}else{let tt=Z?420:95,ot=Z?34:11,Mt=t.vy;t.vy+=((O-t.y)*tt-t.vy*ot)*e,t.y+=t.vy*e,!Z&&t.wasOn&&t.y>.35&&a>6&&(t.air=!0,t.airT=0,t.vy=Math.max(Mt,a*.215+.5),this.emit("jump",{b:t})),t.vp+=((F+Nt(b*.0045,-.03,.05)+t.boost*.035-t.pitch)*60-t.vp*10)*e}t.slamT=(t.slamT||0)-e,!t.air&&!Z&&a>11&&t.vp<-.42&&t.slamT<=0&&(t.slamT=.45,this.emit("slam",{b:t,v:-t.vp})),t.wasOn=!!Z,t.pitch+=t.vp*e;let Ut=Nt(t.w*a*.0125,-.3,.3)+Nt(l*.02,-.12,.12)*0;t.vr+=(((L-U)/1.4+Ut-t.roll)*48-t.vr*7.5)*e,t.roll+=t.vr*e;let Y=0;if(!t.air||t.y<.7)for(let tt=0;tt<4;tt++){let ot=t.x+Math.sin(t.yaw)*Al[tt],Mt=t.z+Math.cos(t.yaw)*Al[tt],lt=pn(ot,Mt)+jo[tt];if(lt>0){let ve=pn(ot+.8,Mt)-pn(ot-.8,Mt),Lt=pn(ot,Mt+.8)-pn(ot,Mt-.8),le=Math.hypot(ve,Lt)||1;ve/=le,Lt/=le,t.x-=ve*lt,t.z-=Lt*lt;let ue=t.vx*ve+t.vz*Lt;if(ue>0){t.vx-=ve*ue*1.32,t.vz-=Lt*ue*1.32;let Qt=Al[tt]*(Math.cos(t.yaw)*-ve-Math.sin(t.yaw)*-Lt);t.w+=Nt(Qt*ue*.055,-1.1,1.1),Y=Math.max(Y,ue)}}}if(Y>0||t.touchT>0){let tt=yt(t.s),ot=Math.cos(t.yaw-Math.atan2(tt.tx,tt.tz))<-.3?Math.PI:0,Mt=Qo(Math.atan2(tt.tx,tt.tz)+ot-t.yaw);t.touchT=Y>0?.35:t.touchT-e,t.w+=Nt(Mt,-1,1)*5.5*e}if(Y>0){let tt=Math.exp(-e*1.1);t.vx*=tt,t.vz*=tt,Y>2.6&&t.hitT>.35&&(t.hitT=0,this.emit("hit",{b:t,v:Y,x:t.x+Math.sin(t.yaw)*2.5,z:t.z+Math.cos(t.yaw)*2.5,what:"bank"}),Y>6&&!t.shield&&(t.stun=.25))}if(n&&!t.finished&&t.s>=Me*t.lap){let tt=this.clock-t.lapT;t.lapT=this.clock,t.laps.push(tt),t.lap>=this.laps?(t.finished=this.clock,t.place=++this.finishN,this.emit("finish",{b:t}),this.humans.every(ot=>ot.finished)&&(this.state="done")):(t.lap++,this.emit("lap",{b:t,n:t.lap,t:tt}))}}bump(t,e,n,s,r,o,a,l,c){let h=o+a;t.x-=n*r*a/h,t.z-=s*r*a/h,e.x+=n*r*o/h,e.z+=s*r*o/h;let f=(t.vx-e.vx)*n+(t.vz-e.vz)*s;if(f<=0)return 0;let u=1.35*f*o*a/h;return t.vx-=n*u/o,t.vz-=s*u/o,e.vx+=n*u/a,e.vz+=s*u/a,t.w+=Nt(((c-t.z)*-n-(l-t.x)*-s)*u/o*.07,-.9,.9),e.w+=Nt(((c-e.z)*n-(l-e.x)*s)*u/a*.09,-1.6,1.6),f}hits(t){let e=this.boats,n=(s,r)=>[s.x+Math.sin(s.yaw)*Al[r],s.z+Math.cos(s.yaw)*Al[r]];for(let s=0;s<e.length;s++)for(let r=s+1;r<e.length;r++){let o=e[s],a=e[r];if(Math.hypot(o.x-a.x,o.z-a.z)>8||Math.abs(o.y-a.y)>.8)continue;let l=null;for(let c=0;c<4;c++)for(let h=0;h<4;h++){let[f,u]=n(o,c),[d,g]=n(a,h),_=Math.hypot(d-f,g-u),m=jo[c]+jo[h]-_;m>0&&(!l||m>l.pen)&&(l={pen:m,nx:(d-f)/(_||1),nz:(g-u)/(_||1),px:(f+d)/2,pz:(u+g)/2})}if(l){let c=this.bump(o,a,l.nx,l.nz,l.pen,o.shield?2:1,a.shield?2:1,l.px,l.pz);c>1.6&&o.hitT>.3&&(o.hitT=0,this.emit("hit",{b:o,o:a,v:c,x:l.px,z:l.pz,what:"boat"}))}}for(let s of e){let r=!1;for(let o of this.obs){if(o.dead||Math.abs(o.x-s.x)>14||Math.abs(o.z-s.z)>14||s.air&&s.y>.7)continue;if(o.t==="hyacinth"){Math.hypot(o.x-s.x,o.z-s.z)<o.r&&(r=!0,s.wetH||this.emit("weed",{b:s,x:s.x,z:s.z}));continue}let a=o.across?Math.cos(o.yaw):Math.sin(o.yaw),l=o.across?-Math.sin(o.yaw):Math.cos(o.yaw);for(let c=0;c<4;c++){let[h,f]=n(s,c),u=Nt((h-o.x)*a+(f-o.z)*l,-o.L,o.L),d=o.x+a*u,g=o.z+l*u,_=Math.hypot(d-h,g-f),m=jo[c]+o.rad-_;if(m<=0)continue;let p=(d-h)/(_||1),v=(g-f)/(_||1),b=h+p*jo[c],y=f+v*jo[c];if(o.t==="stake"){o.dead=this.t,o.fallYaw=s.yaw;let S=s.shield||s.frenzy?.97:.74;s.vx*=S,s.vz*=S,this.emit("smash",{b:s,x:o.x,z:o.z,what:"stake"}),s.shield&&this.useShield(s);break}let M=this.bump(s,o,p,v,m,s.shield?6:1,o.m,b,y);o.vr+=Nt(M*.22,0,1.4)*(this.R()<.5?1:-1),M>2&&s.hitT>.4&&(s.hitT=0,this.emit("hit",{b:s,v:M,x:b,z:y,what:o.t}),s.shield?this.useShield(s):M>6&&(s.stun=.32,s.vx*=.8,s.vz*=.8))}}s.wetH=r&&!(s.frenzy>0)&&!s.shield;for(let o of this.nuts){let a=o.x-s.x,l=o.z-s.z;if(Math.abs(a)>4||Math.abs(l)>4||s.air&&s.y>.6)continue;let c=Math.sin(s.yaw),h=Math.cos(s.yaw),f=Nt(a*c+l*h,-3.4,3.4),u=s.x+c*f,d=s.z+h*f,g=o.x-u,_=o.z-d,m=Math.hypot(g,_),p=.58*(1-Math.pow(Math.abs(f)/3.6,3))+o.r;if(m<p&&o.y<.7){let v=g/(m||1),b=_/(m||1);o.x=u+v*p,o.z=d+b*p;let y=(s.vx-o.vx)*v+(s.vz-o.vz)*b;y>0&&(o.vx+=v*y*1.25+s.vx*.25,o.vz+=b*y*1.25+s.vz*.25,y>1.5&&(o.vy+=Math.min(4.5,.8+y*.45)*(.6+this.R()*.6),this.emit("nut",{b:s,x:o.x,z:o.z,v:y})),s.vx*=.9975,s.vz*=.9975)}}for(let o of this.picks){if(o.gone)continue;let a=o.x-s.x,l=o.z-s.z;if(a*a+l*l>20)continue;let c=Nt(a*Math.sin(s.yaw)+l*Math.cos(s.yaw),-3,3);Math.hypot(a-Math.sin(s.yaw)*c,l-Math.cos(s.yaw)*c)<1.55&&s.y+1.9>o.by&&s.y<o.by+2&&(o.gone=this.t,this.emit("pick",{b:s,what:o.t,x:o.x,z:o.z,y:o.by}),o.t==="karikku"?s.energy=Math.min(1,s.energy+.28):o.t==="chenda"?s.frenzy=5:s.shield=14)}}}useShield(t){t.shield=0,this.emit("shield",{b:t})}world(t){{let e=this.tidyI++%30,n=(s,r)=>this.humans.every(o=>Math.hypot(o.x-s,o.z-r)>150);if(e===0)for(let s of this.obs)!s.v&&(s.dead||Math.hypot(s.x-s.home[0],s.z-s.home[1])>1.5)&&n(s.x,s.z)&&n(s.home[0],s.home[1])&&([s.x,s.z,s.yaw]=s.home,s.vx=s.vz=s.w=s.dead=0,s.ps=s.s,s.po=s.off*yt(s.s).w/2);if(e===10)for(let s of this.nuts)Math.hypot(s.x-s.home[0],s.z-s.home[1])>4&&n(s.x,s.z)&&n(...s.home)&&([s.x,s.z]=s.home,s.vx=s.vz=s.vy=0);if(e===20)for(let s of this.picks)s.gone&&this.t-s.gone>9&&this.humans.every(r=>Math.hypot(r.x-s.x,r.z-s.z)>60)&&(s.gone=0)}for(let e of this.obs){if(e.dead||e.t==="hyacinth"||e.t==="stake")continue;if(e.v){let s=e.v<0,r=yt(e.s2=(e.s2??e.s)+e.v*t),o=r.w/2*e.off,a=r.x-r.tz*o,l=r.z+r.tx*o;e.vx=jt(e.vx,(a-e.x)*.8+r.tx*e.v,.1),e.vz=jt(e.vz,(l-e.z)*.8+r.tz*e.v,.1),e.w=Qo(Math.atan2(r.tx,r.tz)+(s?Math.PI:0)-e.yaw)*.4,e.x+=Nt(e.vx,-8,8)*t,e.z+=Nt(e.vz,-8,8)*t,e.yaw+=e.w*t;let c=du(e.x,e.z,e.s2);e.ps=c[0],e.po=c[1],e.y=0;continue}if(Math.hypot(e.vx,e.vz)>.02||Math.abs(e.w)>.01){e.x+=e.vx*t,e.z+=e.vz*t,e.yaw+=e.w*t;let s=Math.exp(-t*.9);e.vx*=s,e.vz*=s,e.w*=Math.exp(-t*1.1);let r=pn(e.x,e.z)+1;if(r>0){let l=pn(e.x+.8,e.z)-pn(e.x-.8,e.z),c=pn(e.x,e.z+.8)-pn(e.x,e.z-.8),h=Math.hypot(l,c)||1;l/=h,c/=h,e.x-=l*r,e.z-=c*r;let f=e.vx*l+e.vz*c;f>0&&(e.vx-=l*f*1.4,e.vz-=c*f*1.4)}let o=du(e.x,e.z,e.ps);e.ps=o[0],e.po=o[1]}e.y=this.wave(e.x,e.z,null),e.vr=Nt(e.vr+(-e.roll*22-e.vr*2.2)*t,-1.6,1.6),e.roll=Nt(e.roll+e.vr*t,-.42,.42)}for(let e of this.nuts){let n=this.wave(e.x,e.z,null);e.y>n+.02||e.vy>0?(e.vy-=9.8*t,e.y+=e.vy*t,e.y<n&&(e.vy<-1.5&&this.emit("plop",{x:e.x,z:e.z,v:-e.vy}),e.y=n,e.vy=e.vy<-2?-e.vy*.25:0)):e.y=n;let s=Math.exp(-t*(e.y>n+.05?.1:1.3));e.x+=e.vx*t,e.z+=e.vz*t,e.a+=e.vx*t*3,e.b+=e.vz*t*3,e.vx*=s,e.vz*=s;let r=pn(e.x,e.z)+.2;if(r>0&&e.y<.7){e.vx*=-.4,e.vz*=-.4;let o=.8,a=pn(e.x+o,e.z)-pn(e.x-o,e.z),l=pn(e.x,e.z+o)-pn(e.x,e.z-o),c=Math.hypot(a,l)||1;e.x-=a/c*r,e.z-=l/c*r}}for(let e of this.ducks){let n=null,s=1e9;for(let a of this.boats){let l=Math.hypot(a.x+Math.sin(a.yaw)*3-e.x,a.z+Math.cos(a.yaw)*3-e.z);l<s&&(s=l,n=a)}if(s<9&&n.fwd>4&&e.fear<.1){e.fear=2.2+this.R();let a=Math.atan2(e.x-n.x,e.z-n.z)+(this.R()-.5)*.6;e.vx=Math.sin(a)*(6+this.R()*3)+n.vx*.3,e.vz=Math.cos(a)*(6+this.R()*3)+n.vz*.3,e.vy=2.6+this.R()*1.8,this.emit("duck",{x:e.x,z:e.z,b:n})}if(e.fear>0)e.fear-=t,e.vy+=(e.fear>.8?1:-5)*t,e.y=Math.max(0,e.y+e.vy*t),e.y<=0&&(e.vy=0,e.vx*=.95,e.vz*=.95);else{let a=this.t*.3+e.hx+e.x*.3;e.vx=jt(e.vx,Math.sin(a)*.25+(e.hx-e.x)*.02,.05),e.vz=jt(e.vz,Math.cos(a*1.3)*.25+(e.hz-e.z)*.02,.05),e.y=0}Math.hypot(e.vx,e.vz)>.05&&(e.yaw+=Qo(Math.atan2(e.vx,e.vz)-e.yaw)*Math.min(1,t*6));let r=e.x+e.vx*t,o=e.z+e.vz*t;pn(r,o)<-.4||e.y>.8?(e.x=r,e.z=o):(e.vx*=-.5,e.vz*=-.5)}}};var mn={get(i){try{return localStorage.getItem("kayal."+i)}catch{return null}},set(i,t){try{localStorage.setItem("kayal."+i,t)}catch{}}},Pp=[10,8,6,5,4,3,2,1],Rl={};try{Rl=JSON.parse(mn.get("season")||"{}")||{}}catch{}var Cl=i=>i&&typeof i=="object"&&!Array.isArray(i)?i:{},Cn={done:Cl(Rl.done),best:Cl(Rl.best),trophy:Cl(Rl.trophy),points:Cl(Rl.points)};!Cn.done.alappuzha&&["easy","normal","hard"].some(i=>mn.get("best."+i))&&(Cn.done.alappuzha=1);var jb=()=>mn.set("season",JSON.stringify(Cn)),Uu=i=>i===0||!!Cn.done[Ee[i-1].id]||!!Cn.done[Ee[i].id];function Zg(i,t,{lap:e,laps:n,level:s,boats:r,team:o}){let a={opened:null,trophy:!1,bestLap:!1,was:Cn.best[i]},l=Ee.findIndex(h=>h.id===i);Ee[l+1]&&!Uu(l+1)&&(a.opened=Ee[l+1]),Cn.done[i]=1,Cn.best[i]<=e||(Cn.best[i]=+e.toFixed(2),a.bestLap=!0),o&&(a.trophy=!0,a.first=!Cn.trophy[i],Cn.trophy[i]={level:s,boats:r,laps:n,team:o});let c={};for(let h of t)c[h.i]=Pp[h.place-1]||0;return Cn.points[i]=c,jb(),a}function Lp(){let i={};for(let t of Ee){let e=Cl(Cn.points[t.id]);for(let n in e)i[n]=(i[n]||0)+(+e[n]||0)}return Object.entries(i).map(([t,e])=>({i:+t,pts:e})).sort((t,e)=>e.pts-t.pts||t.i-e.i)}var Fu=()=>Ee.filter(i=>Cn.points[i.id]).length;var an={},Ei={s:0,b:!1,d:!1,on:!1,br:!1},Il=()=>{try{return[...navigator.getGamepads?.()||[]].filter(i=>i&&i.connected&&i.axes.length>=2&&i.buttons.length>=4)}catch{return[]}},Ou=i=>i.id.replace(/\s*\(.*$/,"").replace(/^[0-9a-f]{4}-[0-9a-f]{4}-/i,"").trim().slice(0,34)||"Controller",ci=(i,t)=>i.buttons[t]?.pressed;function Qb(i){(an.KeyA||an.ArrowLeft)&&(i.s+=1),(an.KeyD||an.ArrowRight)&&(i.s-=1),(an.KeyW||an.ArrowUp)&&(i.t=1),(an.KeyS||an.ArrowDown)&&(i.t=-1),i.b||=an.ShiftLeft||an.ShiftRight||an.KeyE,i.d||=an.Space}function tw(i,t){let e=t.axes[0];Math.abs(e)>.14&&(i.s=-Math.sign(e)*Math.pow((Math.abs(e)-.14)/.86,1.3)),ci(t,14)&&(i.s=1),ci(t,15)&&(i.s=-1);let n=t.buttons[7]?.value||0,s=t.buttons[6]?.value||0;(n>.1||ci(t,0)||ci(t,12))&&(i.t=Math.max(n,ci(t,0)||ci(t,12)?1:0)),(s>.1||ci(t,13))&&(i.t=-Math.max(s,ci(t,13)?1:0)),i.b||=ci(t,2)||ci(t,5),i.d||=ci(t,1)||ci(t,4)}var jg=(i,t,e)=>{let n=Il();return t?e==="pp"?n.slice(i,i+1):i?n.slice(0,1):[]:n},Pl=i=>Il().length>=(i==="pp"?2:1),ew=[{s:0},{s:0}];function Qg(i,t,e,n){let s={s:0,t:0,b:!1,d:!1};(!t||i===0&&e==="kp")&&Qb(s);for(let o of jg(i,t,e))tw(s,o);Ei.on&&!i&&(s.t=Ei.br?-1:1,s.s=s.s||Ei.s,s.b||=Ei.b,s.d||=Ei.d);let r=ew[i];r.s=jt(r.s,Nt(s.s,-1,1),.3),n.s=r.s,n.t=s.t,n.boost=!!s.b,n.drift=!!s.d}function tx(i,t,e,n){for(let s of jg(i,t,e))s.vibrationActuator?.playEffect?.("dual-rumble",{duration:140,strongMagnitude:Nt(n,0,1),weakMagnitude:.4}).catch?.(()=>{})}var Jg={};function ex(){let i=[];for(let t of Il())for(let[e,n]of[[0,"ok"],[1,"back"],[9,"start"],[3,"view"]]){let s=t.index+":"+e,r=!!ci(t,e);r&&!Jg[s]&&i.push([n,t]),Jg[s]=r}return i}var se=i=>document.getElementById(i),or=i=>document.querySelectorAll(i),Np=(i,t,e,n)=>{let s=parseInt(mn.get(i),10);return s>=e&&s<=n?s:t},Bt={area:mn.get("area")||Ee[0].id,laps:Np("laps",3,3,10),boats:Np("boats",5,5,8),players:Np("players",1,1,2),ctl:mn.get("ctl")==="pp"?"pp":"kp",level:["easy","normal","hard"].includes(mn.get("level"))?mn.get("level"):"normal"};Uu(Ee.findIndex(i=>i.id===Ls(Bt.area).id))||(Bt.area=Ee[0].id);Bt.area=Ls(Bt.area).id;var ar=(i,t)=>{Bt[i]=t,mn.set(i,t)},je=(i,t)=>se(i)?.addEventListener("click",e=>{e.currentTarget.blur(),t(e)}),hs=i=>{document.body.dataset.s=i},gn=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},nw='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 58h24l-3-7H23z" fill="#5a3218"/><rect x="17" y="57" width="30" height="5" rx="1.5" fill="#3d2010"/><path d="M29 50h6l1.6-10h-9.2z" fill="#d99a18"/><path d="M4 33c9 9 38 9 47-3 4-6 6-15 9-23 2 13-1 24-8 30-11 9-38 9-48-4z" fill="#ffc53d"/><path d="M4 33c12 6 36 6 47-3 3-4 5-9 7-15-3 9-6 14-9 17-10 7-33 7-45 1z" fill="#fff0b0"/><g stroke="#ffc53d" stroke-width="2" stroke-linecap="round"><path d="M16 30l-3 14M24 31l-3 15M32 31l-2 15M40 29l-1 15"/></g><g fill="#fff0b0"><circle cx="17" cy="27" r="3"/><circle cx="25" cy="28" r="3"/><circle cx="33" cy="28" r="3"/><circle cx="41" cy="26" r="3"/></g></svg>',ix=()=>{let i=document.createElement("template");return i.innerHTML=nw,i.content.firstChild};function zu(){se("areas").replaceChildren(...Ee.map((n,s)=>{let r=Uu(s),o=gn("button",r?"":"shut"),a=gn("img"),l=gn("div","t");a.alt="",a.src=tu("tex/th_"+n.id+".webp"),a.onerror=()=>{a.removeAttribute("src")};let c=Cn.best[n.id],h=Cn.trophy[n.id];return l.append(gn("b","",`${s+1}. ${n.name}`),gn("span","",`${n.place}, ${n.when.toLowerCase()}`),gn("em","",r?h?`Won by ${h.team}`:c?`Best lap ${rr(c)}`:s?"New":"Start here":`Finish ${Ee[s-1].name} to open`)),o.append(a,l),h&&o.append(ix()),o.setAttribute("aria-pressed",r&&Bt.area===n.id),o.disabled=!r,o.addEventListener("click",()=>{ar("area",n.id),o.blur(),zu()}),o}));let i=Lp(),t=Fu(),e=i.findIndex(n=>n.i===0);se("champ").textContent=t?`Championship after ${t} of ${Ee.length} race${Ee.length>1?"s":""}: you are ${sr(e+1)} with ${i[e].pts} points${i.length>1?`, ${e?de[i[0].i].name+" leads with "+i[0].pts:"next is "+de[i[1].i].name+" with "+i[1].pts}`:""}.`:"Finish a race to open the next area. Come first to win its trophy."}function qr(){for(let[t,e]of[["level",Bt.level],["boats",Bt.boats],["players",Bt.players],["ctl",Bt.ctl]])or(`[data-${t}]`).forEach(n=>n.setAttribute("aria-pressed",n.dataset[t]===String(e)));se("lapN").textContent=Bt.laps,se("lapM").disabled=Bt.laps<=3,se("lapP").disabled=Bt.laps>=10;let i=Math.round(Bt.laps*(Ls(Bt.area).lapT||150)/60);se("lapT").textContent=`about ${i} minutes`,se("ctlRow").style.display=Bt.players===2?"":"none",Up(!0)}var nx="";function Up(i){let t=Il(),e=t.map(a=>a.index+a.id).join("|")+Bt.players+Bt.ctl;if(!i&&e===nx)return;nx=e;let n=Bt.players===2,s=Bt.ctl==="pp"?2:1,r=!n||Pl(Bt.ctl);se("start").disabled=!r;let o=se("pads");o.classList.toggle("bad",!r),n&&(o.textContent=r?s===2?`Player 1: ${Ou(t[0])}. Player 2: ${Ou(t[1])}.`:`Player 1: keyboard. Player 2: ${Ou(t[0])}.`:t.length?"One controller found. Connect the second one and press a button on it.":`Connect ${s===2?"two controllers":"a controller"} and press a button on ${s===2?"each":"it"}.`)}for(let i of["level","ctl"])or(`[data-${i}]`).forEach(t=>t.addEventListener("click",()=>{ar(i,t.dataset[i]),qr(),t.blur()}));for(let i of["boats","players"])or(`[data-${i}]`).forEach(t=>t.addEventListener("click",()=>{ar(i,+t.dataset[i]),qr(),t.blur()}));je("lapM",()=>{ar("laps",Nt(Bt.laps-1,3,10)),qr()});je("lapP",()=>{ar("laps",Nt(Bt.laps+1,3,10)),qr()});var Us=0,Ll=()=>Us?Zo:Ko,iw=()=>Us?"me2.":"me.";function Fp(){for(let i in Ko)Ko[i]=mn.get("me."+i)??Ko[i];for(let i in Zo)Zo[i]=mn.get("me2."+i)??Zo[i];Ep(Bt.players===2)}function ea(){let i=Ll();i.team=Tl(se("tName").value,""),i.player=Tl(se("pName").value,"");for(let t in i)mn.set(iw()+t,i[t]);i.team||(i.team=Us?"Vembanad":"Kuttanad")}function Dp(i){Ep(Bt.players===2||Us===1),i.repaint?.();let t=Ll();or("[data-dress]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.dress===t.dress));for(let e of["c","c2"])or(`[data-${e}]`).forEach(n=>n.setAttribute("aria-pressed",n.dataset[e]===t[e]));or("[data-who]").forEach(e=>e.setAttribute("aria-pressed",+e.dataset.who===Us)),document.querySelector(".pt").classList.toggle("on",Bt.players===2),i.crewOf=Us}function sx(i){let t=()=>{se("tName").value=Ll().team,se("pName").value=Ll().player,se("tName").placeholder=Us?"Vembanad":"Kuttanad",Dp(i)},e=(n,s)=>{Ll()[n]=s,ea(),Dp(i)};for(let n of wl){let s=gn("button");s.dataset.dress=n.id,s.append(gn("b","",n.name),gn("span","",n.note)),s.addEventListener("click",()=>{e("dress",n.id),s.blur()}),se("dress").append(s)}for(let[n,s]of[["c","col1"],["c2","col2"]])for(let r in xe){let o=gn("button");o.dataset[n]=r,o.style.background=$o(xe[r]),o.title=Tp[r],o.setAttribute("aria-label",Tp[r]),o.addEventListener("click",()=>{e(n,r),o.blur()}),se(s).append(o)}for(let n of["tName","pName"])se(n).addEventListener("input",()=>{ea(),Dp(i)}),se(n).addEventListener("keydown",s=>{s.stopPropagation(),s.key==="Enter"&&s.target.blur()}),se(n).addEventListener("keyup",s=>s.stopPropagation());or("[data-who]").forEach(n=>n.addEventListener("click",()=>{ea(),Us=+n.dataset.who,t(),n.blur()})),t(),i.crewFill=()=>{Bt.players<2&&(Us=0),t()}}function rx(i,t){let e=[...i.boats].sort((p,v)=>p.place-v.place),n=i.humans,s=e[0].human?e[0]:null,r=[...n].sort((p,v)=>p.place-v.place)[0],o=n.length>1,a=de[r.i],l=Ls(t.area||Bt.area),c=Math.min(...n.flatMap(p=>p.laps)),h=Zg(l.id,e.map(p=>({i:o&&p.i===1?1:p.i,place:p.place,time:p.finished})),{lap:c,laps:i.laps,level:Bt.level,boats:i.boats.length,team:s?de[s.i].name:""});se("rT").textContent=s?`${a.name} wins!`:`${a.name} came ${sr(r.place)}`;let f=a.player;se("rW").textContent=o?`${n.map(p=>`${de[p.i].player||"Player "+(p.i+1)}: ${sr(p.place)}`).join(", ")}.`:s?`Well rowed, ${f||"champion"}.`:r.place<4?`A place on the podium${f?", "+f:""}. Come first to win the trophy.`:`Come first to win the ${l.name} trophy${f?", "+f:""}.`,se("rS").textContent=`Best lap ${rr(c)}${h.bestLap&&h.was?", a new record here":h.was&&!h.bestLap?`, your record is ${rr(h.was)}`:""}`,se("rT2").hidden=!s,s&&se("rT2").replaceChildren(ix(),gn("span","",`The ${l.name} trophy is yours${h.first?"":" again"}.`)),se("rL").replaceChildren(...e.map(p=>{let v=gn("li",p.human?"me":""),b=gn("i");return b.style.background=Yg(p.i),v.append(gn("u","",p.place),b,gn("b","",de[p.i].name+(p.human?` \xB7 ${de[p.i].player||(o?"Player "+(p.i+1):"you")}`:"")),gn("span","",rr(p.finished)),gn("em","",p.place===1?"winner":`+${(p.finished-e[0].finished).toFixed(2)} s`)),v}));let u=Lp(),d=u.findIndex(p=>p.i===r.i),g=Fu()===Ee.length&&Ee.length>1;se("rC").textContent=`Championship: ${de[r.i].name} ${Pp[r.place-1]} points here, ${u[d].pts} in all, ${sr(d+1)} after ${Fu()} of ${Ee.length} races.${g&&d===0?" You are the champion of Kerala!":""}${h.opened?` ${h.opened.name} is open now.`:""}`;let _=Ee.indexOf(l),m=Ee[_+1];if(se("next").hidden=!m,m&&(se("next").textContent=`Next: ${m.name}`),t.nextArea=m?.id||null,se("again").className=m?"go2":"go",hs("done"),s)for(let p=0;p<70;p++){let v=gn("div","conf");v.style.cssText=`left:${Math.random()*100}vw;background:${$o(Object.values(xe)[p%9])};--x:${(Math.random()-.5)*240}px;--r:${Math.random()*1400-700}deg;animation-duration:${3.5+Math.random()*3}s;animation-delay:${Math.random()*1.6}s`,document.body.append(v),setTimeout(()=>v.remove(),8500)}}for(let i of or("[data-legal]"))i.addEventListener("click",()=>{se("legalT").textContent=i.dataset.legal==="eula"?se("eulaText").textContent.trim():se("noticeText").textContent.trim(),se("legal").hidden=!1,se("legalT").scrollTop=0,se("legalX").focus()});je("legalX",()=>{se("legal").hidden=!0});var Se=i=>document.getElementById(i),Wi=new URLSearchParams(location.search),ax=Se("view"),me=window.KR={ready:!1},us=Wi.get("q")||mn.get("quality")||"auto";au(us==="auto"?fp():us);Fp();var ze=new su(ax),xn=new ru(ze,i=>{au(i)});xn.auto=us==="auto";var pe=new Lu,kn,Rt,Yr,Xr,cn,fs,na,ln,Vu,In,hr,lx=[],lr,Fs=null,vn="menu",Gi=!1,sa=!1,Gu=+Wi.get("lite")||0,sw=Wi.has("shot")&&!Wi.has("perf"),Vi=new D,Ul=new D,qu=class{constructor(t){this.i=t,this.cam=new Ge(58,1.78,.25,1600),this.p=new D,this.l=new D,this.init=!1,this.sh=0,this.fov=58,this.mode=0,this.yaw=0,this.roll=0}},_n=[new qu(0),new qu(1)],Ai=_n[0].cam,ds=!1,ur=()=>vn==="race"&&ds&&!(Rt.state==="done"&&sa)?_n:[_n[0]],Ol=()=>ur().map(i=>i.cam),zp=(i,t)=>{let e=1e9;for(let n of Ol())e=Math.min(e,Math.hypot(i-n.position.x,t-n.position.z));return e},Yu=i=>{Se("bar").style.transform=`scaleX(${i})`},Nl=(i,t)=>(Se("msg").textContent=i,Yu(t),new Promise(e=>{let n=0,s=()=>n++||e();requestAnimationFrame(()=>setTimeout(s,0)),setTimeout(s,80)})),rw={};async function ow(){let i=["rooftile","laterite","plaster","concrete","darkwood","plank","thatch","cadjan","bark_palm","bark_tree","soil"];fl.cb=o=>Yu((.6+o*.12).toFixed(3));let t=[...i.flatMap(o=>[zi(o,{aniso:o==="soil"?2:6}),zi(o+"_n",{srgb:!1,aniso:4})]),zi("foam",{srgb:!1}),zi("ph_grass",{aniso:4}),zi("ph_leaves",{aniso:2}),zi("ph_mud",{aniso:4}),zi("ph_ground_n",{srgb:!1}),...["frond","banana","twig","grass"].flatMap(o=>[zi("v_"+o,{rep:!1}),zi("v_"+o+"_n",{srgb:!1,rep:!1})])],[e,n,s,r]=await Promise.all([nu("models_a.glb"),nu("models_b.glb"),nu("models_c.glb"),eu("people.bin"),document.fonts.load('800 40px "Baloo Chettan 2"',"Kayal \u0D35\u0D33\u0D4D\u0D33\u0D02\u0D15\u0D33\u0D3F").catch(()=>0),...t]);fl.cb=null,lr=Bg([e,n,s]),Object.assign(lr,Dg());for(let o in lr)for(let{g:a}of lr[o])a.userData.shared=!0;Vu=new Eu(r),await Vp(Wi.get("area")||Bt.area),In=new Nu,In.teams(Rt),sx(me),qr(),zu(),me.ready=!0,cx(),hs("menu"),cr=0,xn.reset(),Wi.has("shot")||ze.r.setAnimationLoop(xx)}var cx=()=>{Se("load").classList.add("gone")};async function Vp(i){if(Fs===i)return;let t=Ls(i),e=!Fs;Se("load").classList.remove("gone");let n=t.env.sky;await Nl(e?"Lighting the sky":`On the way to ${t.name}`,.74);let[s]=await Promise.all([rw[n.bin]||=eu(n.bin+".bin"),Le[n.pic]||zi(n.pic,{rep:!1,aniso:4})]);kn&&(kn.traverse(o=>{o.isInstancedMesh&&o.dispose(),o.geometry&&!o.geometry.userData.shared&&o.geometry.dispose()}),cn.dispose(),me.sky.dispose(),kn.environment?.dispose?.()),Fs=null,wg(t.env),gp(i),kn=new br,me.sky=Ag(kn,ze.r,s,Le[n.pic]),ze.sun=me.sky.sun,await Nl(`Filling ${t.place}`,.78),cn=new mu,kn.add(cn.group),await Nl(`Building ${t.name}`,.82),fs=new gu(kn);let r=Vg(kn,lr,fs);lx=r.tick,await Nl("Growing coconut palms",.88),fs.build(me.sky.sun),Vu.scene=kn,na=new Au(Vu,r.crowd),Rt=new ta(Bt.level,11,{boats:Bt.boats,humans:1,laps:Bt.laps}),Yr=new Ru(kn,lr,Vu),Yr.use(Rt),Xr=new Cu(kn,lr,Rt),Xr.use(Rt);{let o=me.sky.sun.shadow;for(let a in na.m)o.nearOnly.push(na.m[a].im[1],na.m[a].im[2]);for(let a in Xr.pk)o.nearOnly.push(...Xr.pk[a].im.filter(l=>l.castShadow))}ln=new Pu(kn),hr=new Iu(kn,lr),Object.assign(me,{scene:kn,water:cn,plants:fs,crowd:na,sim:Rt,fleet:Yr,spray:ln,area:i}),Fs=i,vn="menu",In?.course(),In?.teams(Rt),zl(),dx(0),fs.update(Ol(),!0),await Nl("Warming up the graphics card",.92);try{await Promise.race([ze.r.compileAsync(kn,Ai),new Promise(o=>setTimeout(o,Wi.has("shot")?100:12e3))])}catch{}!Gu&&!Wi.has("shot")&&await aw(),Yu(1),xn.reset()}async function aw(){let i=Rt.boats[1],t=i.shield,e=performance.now(),n=Rt.player.s;i.shield=1;for(let s=0;s<7;s++){let r=Me*s/7,o=yt(r);if(Ai.position.set(o.x,4,o.z),Ai.lookAt(o.x+o.tx*10,2,o.z+o.tz*10),Ai.updateMatrixWorld(),me.free=()=>{},vn="race",ln.burst(o.x+o.tx*8,o.z+o.tz*8,4,2),Rt.player.s=r,hr.show(s===6),Wp(1/60,1),me.free=null,vn="menu",Yu((.92+.011*(s+1)).toFixed(3)),await new Promise(a=>setTimeout(a,0)),performance.now()-e>6e3)break}hr.show(!1),Rt.player.s=n,i.shield=t,fs.update(Ol(),!0)}async function Os(i=Bt.area){if(!Wu){if(Bt.players===2&&!Pl(Bt.ctl)&&!me.pretend){qi();return}Wu=!0;try{Fs!==i&&(pe.on&&pe.quiet?.(),hs("load"),ze.r.setAnimationLoop(null),await Vp(i),Wi.has("shot")||ze.r.setAnimationLoop(xx),cx()),hx()}finally{Wu=!1}}}var Wu=!1;function hx(){ds=Bt.players===2,Fp(),Rt=me.sim=new ta(Bt.level,11+(Math.random()*5|0),{boats:Bt.boats,humans:ds?2:1,laps:Bt.laps}),Yr.use(Rt),Xr.use(Rt),document.body.classList.toggle("two",ds),cn.views(ds?2:1),In.teams(Rt);for(let i of _n)i.init=!1,i.roll=0,i.sh=0;In.p[0].q.hint.textContent=ds&&Bt.ctl==="pp"?"X to boost":"Shift to boost",In.p[1].q.hint.textContent="X to boost",vn="race",sa=!1,hr.show(!1),hs("race"),ia=0,cr=0,Rt.start(),pe.start(),pe.scene({rain:fn.rain,night:fn.night}),In.each(i=>i.big("")),px=0,zl();for(let i of ur())Gp(1/60,i);fs.update(Ol(),!0),xn.reset()}function ux(i="menu"){Gi&&(Gi=!1,document.body.classList.remove("paused"),cr=0,pe.on&&pe.c.resume()),vn!=="menu"&&(Rt=me.sim=new ta(Bt.level,11,{boats:Bt.boats,humans:1,laps:Bt.laps}),Yr.use(Rt),Xr.use(Rt),vn="menu",ds=!1,document.body.classList.remove("two"),hr.show(!1),cn.views(1),zl()),hs(i),xn.reset()}var qi=()=>{ux("setup"),zu(),qr()},lw=()=>{ux("crew"),me.crewFill()};function cw(i){let t=In.of(i),e=Rt.boats.filter(n=>n.finished).length;pe.cheer(),t?.big(sr(i.place||e),Rt.humans.length>1&&Rt.state!=="done"),Rt.state!=="done"&&t?.toast("Waiting for the other player","gold")}function fx(){if(sa||Rt.state!=="done")return;let i=Rt.clock-Math.max(...Rt.humans.map(r=>r.finished)),t=performance.now(),e=i>2.2?26:9,n=!1;do n=Rt.forecast(6);while(!n&&performance.now()-t<e);if(!n||i<1.7)return;sa=!0,document.body.classList.remove("two");let s=[...Rt.humans].sort((r,o)=>r.place-o.place)[0];_n[0].on=s,_n[0].init=_n[0].init&&s===Rt.player,zl(),cn.views(1),In.each(r=>r.big("")),s.place===1&&hr.show(!0),rx(Rt,me)}function dx(i){let t=document.body.dataset.s==="crew",e=Rt.boats[t&&me.crewOf||0],n=_n[0],s=n.crew=jt(n.crew||0,t?1:0,.06),r=jt(i*.05+2.55,1+Math.sin(i*.22)*.5,s),o=jt(10.5,4.9,s),a=innerWidth>innerHeight*1.2?1:0,l=-Math.cos(r)*1.35*s*a,c=Math.sin(r)*1.35*s*a;n.mx=jt(n.mx??e.x,e.x,.1),n.mz=jt(n.mz??e.z,e.z,.1),Math.hypot(n.mx-e.x,n.mz-e.z)>40&&(n.mx=e.x,n.mz=e.z),Ai.position.set(n.mx+Math.sin(r)*o+l,jt(2.5+Math.sin(i*.13)*.5,1.75,s),n.mz+Math.cos(r)*o+c),Ai.fov=jt(46,44,s),Ai.updateProjectionMatrix(),Ai.lookAt(n.mx+l,jt(1.35,.85,s),n.mz+jt(1,.45,s)+c),Ai.updateMatrixWorld()}function Gp(i,t){let e=t.cam,n=sa&&t.on?t.on:Rt.humans[t.i]||Rt.player,s=t.p,r=t.l;if(n.finished&&Rt.clock-n.finished>1.6){let p=Rt.clock-n.finished,v=n.yaw+2.5+p*.07;Vi.set(n.x+Math.sin(v)*11,3.1,n.z+Math.cos(v)*11),t.init||(s.copy(Vi),r.set(n.x,1.2,n.z),t.init=!0),s.lerp(Vi,1-Math.exp(-i*1.6)),Ul.set(n.x,1.2,n.z),r.lerp(Ul,1-Math.exp(-i*4)),e.position.copy(s),e.lookAt(r),t.roll=0,e.fov=jt(e.fov,48,1-Math.exp(-i*2)),e.updateProjectionMatrix(),e.updateMatrixWorld();return}let o=e.aspect>2.4,a=[[8,4.35,6.2,.85],[6.2,3,7.6,1.2],[12.5,6.4,5,.6]][t.mode],l=Math.min(1,n.speed/20),c=n.speed>2?Math.atan2(n.vx,n.vz):n.yaw,h=n.yaw+Nt(Math.atan2(Math.sin(c-n.yaw),Math.cos(c-n.yaw)),-.5,.5)*.55+(an.KeyB&&!t.i?Math.PI:0);t.init||(t.yaw=h,t.y=n.y),t.yaw+=Math.atan2(Math.sin(h-t.yaw),Math.cos(h-t.yaw))*(1-Math.exp(-i*5.2)),t.y=jt(t.y??n.y,n.y,1-Math.exp(-i*6));let f=(a[0]+l*2.3+n.boost*1.2)*(o?1.12:1),u=Math.sin(t.yaw),d=Math.cos(t.yaw);Vi.set(n.x-u*f,a[1]*(o?.92:1)+t.y*.75+n.boost*.15,n.z-d*f);let g=Ve(Vi.x,Vi.z);if(g>-1&&(Vi.y+=Math.min(1.6,(g+1)*.35)),Ul.set(n.x+u*a[2],a[3]+t.y*.8,n.z+d*a[2]),t.init){let p=n.x-t.bx,v=n.z-t.bz;Math.abs(p)+Math.abs(v)<6&&(s.x+=p,s.z+=v,r.x+=p,r.z+=v)}t.bx=n.x,t.bz=n.z,s.lerp(Vi,t.init?1-Math.exp(-i*9):1),r.lerp(Ul,t.init?1-Math.exp(-i*11):1),t.init=!0,t.sh=Math.max(0,t.sh-i*2.6);let _=t.sh*t.sh*.28,m=$e.value*40;e.position.copy(s),e.position.x+=Math.sin(m)*_,e.position.y+=Math.sin(m*1.3+1)*_,e.lookAt(r),t.roll=Nt(-n.w*l*.045,-.07,.07),e.rotateZ(t.roll),t.fov=jt(t.fov,(57+l*9+n.boost*9)*(o?.7:1),1-Math.exp(-i*4)),e.fov=t.fov,e.updateProjectionMatrix(),e.updateMatrixWorld()}var px=0,hw=i=>_n[Rt.humans.indexOf(i)],Bu=(i,t,e=0)=>{let n=hw(i);n&&(n.sh=Math.max(n.sh,t))};function uw(){for(let i of Rt.ev){let t=i.b,e=t?.human,n=e?In.of(t):null,s=t?zp(t.x,t.z):i.x!=null?zp(i.x,i.z):0,r=s<60,o=(a,l)=>tx(Rt.humans.indexOf(a),ds,Bt.ctl,l);switch(i.type){case"count":In.each(a=>a.big(String(i.n))),pe.count(!1);break;case"go":In.each(a=>a.big("POKATTE!")),pe.count(!0);break;case"catch":{if(t===Rt.player&&pe.beat(Nt(t.speed/16*.6+t.boost*.5+(t.frenzy>0?.4:0),0,1),px++),s<90&&!t.air&&Math.abs(i.thr)>0){let a=Math.sin(t.yaw),l=Math.cos(t.yaw);for(let c of[2,.85])for(let h of[1,-1]){let f=t.x+a*c+l*h*1.05,u=t.z+l*c-a*h*1.05;cn.drop(f,u,.33,-.055,.34),s<45&&ln.burst(f,u,s<20?5:2,1.7+t.boost,.7,t.vx*.15,t.vz*.15)}}break}case"hit":r&&(ln.burst(i.x,i.z,16,2.5+i.v*.25,1.2),cn.drop(i.x,i.z,1,.2,.8));for(let a of[t,i.o])a?.human&&(pe.hit(Nt(i.v/9,.25,1)),Bu(a,Nt(i.v/9,.2,1)),o(a,i.v/9));break;case"smash":ln.burst(i.x,i.z,10,3,.9),e&&(pe.hit(.5),Bu(t,.4),n.toast("Fishing stake!"));break;case"land":if(r){let a=Math.sin(t.yaw),l=Math.cos(t.yaw);for(let c of[2.6,1,-.6,-2.2])ln.burst(t.x+a*c,t.z+l*c,14,3+i.v*.5,1.5,t.vx*.3,t.vz*.3),cn.drop(t.x+a*c,t.z+l*c,1.1,-.3,1)}e&&(pe.splash(1.6),Bu(t,.7),o(t,.8),i.t>.45&&n.toast(i.clean?`Clean landing! ${i.t.toFixed(1)} s in the air`:"Rough landing",i.clean?"gold":""));break;case"slam":if(r){let a=Math.sin(t.yaw),l=Math.cos(t.yaw);for(let c of[1,-1])ln.burst(t.x+a*2.7+l*c*.5,t.z+l*2.7-a*c*.5,6,1.6+i.v*1.5,.9,t.vx*.5+l*c*2,t.vz*.5-a*c*2);cn.drop(t.x+a*2.6,t.z+l*2.6,.8,-.1,.5),e&&(pe.splash(.45),Bu(t,.22))}break;case"jump":e&&pe.shout(.18,0,1.25);break;case"boost":e&&(pe.boost(),n.toast("Aarppo... irro irro!","gold"));break;case"driftboost":e&&(n.toast(i.q>1.3?"Perfect slide!":"Slide boost","gold"),pe.boost());break;case"pick":if(e&&(pe.pick(i.what),n.toast({karikku:"Tender coconut: power up",chenda:"Chenda drums: crew frenzy!",umbrella:"Muthukkuda: shielded"}[i.what],"gold")),r)for(let a=0;a<10;a++)ln.add(i.x,i.y+1.2,i.z,(Math.random()-.5)*5,Math.random()*4,(Math.random()-.5)*5,.05,.7,0,1);break;case"weed":e&&(n.toast("Water hyacinth! Steer clear"),pe.splash(.8));break;case"shield":e&&(n.toast("The umbrella saved you"),pe.pick("umbrella"));break;case"nut":case"plop":r&&(cn.drop(i.x,i.z,.3,.07,.25),s<40&&ln.burst(i.x,i.z,3,1.6,.5),s<14&&pe.tone(210+Math.random()*160,120,.07,.12,"triangle"));break;case"duck":s<50&&(cn.drop(i.x,i.z,.3,.05,.3),ln.burst(i.x,i.z,3,1.8,.5),Math.random()<.35&&pe.tone(520+Math.random()*120,340,.12,.05,"sawtooth"));break;case"lap":e&&(pe.count(!1),n.toast(`Lap ${i.n-1}: ${rr(i.t)}`,"gold"),i.n===Rt.laps&&n.big("Final lap"));break;case"finish":e&&cw(t);break}}Rt.ev.length=0}var ku=[],Hu=[],Bp=(i,t)=>i[t]||={},Xu={houseboat:[8.2,1.8],ferry:[7.6,1.7],trawler:[6.4,1.6]};function fw(i){let t=0,e=i.position.x,n=i.position.z,s=(r,o,a,l)=>{let c=Math.hypot(r.x-e,r.z-n);if(c>130)return;let h=Bp(ku,t++);h.x=r.x,h.z=r.z,h.yaw=r.yaw,h.L=o,h.w=a,h.o=l,h.d=c};ku.length=Math.max(ku.length,0);for(let r of Rt.boats)r.y<.45&&s(r,3,.56,.55);for(let r of Rt.obs)r.t==="canoe"?s(r,3.1,.4,0):Xu[r.t]&&s(r,...Xu[r.t],0);return ku.slice(0,t).sort((r,o)=>r.d-o.d)}function dw(){let i=0;for(let t of Rt.boats){let e=Bp(Hu,i++);e.x=t.x,e.z=t.z,e.yaw=t.yaw,e.sp=Math.abs(t.fwd),e.L=3.7,e.w=.62,e.on=!t.air&&t.y<.5}for(let t of Rt.big)if(t.v){let e=Bp(Hu,i++);e.x=t.x,e.z=t.z,e.yaw=t.yaw,e.sp=3+Math.abs(t.v),e.L=Xu[t.t][0],e.w=Xu[t.t][1],e.on=!0}return Hu.length=i,Hu}var cr=0,ia=0,$r=mn.get("fps")==="1"||Wi.has("fps");function kp(i){ia+=i;let t=0;for(;ia>=1/60&&t<5;)vn==="race"&&!me.pretend&&Rt.humans.forEach((e,n)=>{e.finished||Qg(n,ds,Bt.ctl,e.inp)}),Rt.step(1/60),uw(),pw(1/60),ia-=1/60,t++;return t===5&&(ia=0),$e.value+=i,t}function pw(i){for(let t of Rt.boats){if(t.air||t.speed<3||zp(t.x,t.z)>55)continue;let n=Math.sin(t.yaw),s=Math.cos(t.yaw),r=t.speed/18,o=Math.abs(t.lat);if(Math.random()<r*(t.human?1:.5))for(let a of[1,-1]){let l=t.x+n*2.7+s*a*.38,c=t.z+s*2.7-n*a*.38;ln.add(l,.06,c,t.vx*.55+s*a*2.1*r,.8+Math.random()*1.3*r,t.vz*.55-n*a*2.1*r,.13+Math.random()*.16,.42,2.4,0,.42*r),Math.random()<.7&&ln.add(l,.1,c,t.vx*.6+s*a*(2+Math.random()*2)*r,1.5+Math.random()*1.8*r,t.vz*.6-n*a*(2+Math.random()*2)*r,.022+Math.random()*.03,.7,0,1,.9)}if(o>1.6){let a=-Math.sign(t.lat);for(let l=0;l<3;l++){let c=-2.6+Math.random()*4;ln.add(t.x+n*c-s*a*.7,.08,t.z+s*c+n*a*.7,t.vx*.5-s*a*2,1.4+Math.random()*1.8,t.vz*.5+n*a*2,.15+Math.random()*.22,.5,2.4,0,.5)}cn.drop(t.x-n*2.4,t.z-s*2.4,.7,.02,.1)}t.boost>.4&&Math.random()<.8&&ln.add(t.x-n*3.2,.1,t.z-s*3.2,t.vx*.3+(Math.random()-.5)*2,1.6+Math.random()*1.6,t.vz*.3+(Math.random()-.5)*2,.22,.6,2.6,0,.5)}}function zl(){let i=ur().length,t=ze.resize(i);for(let e of _n)(t||e.asp!==ze.w/ze.h)&&(e.cam.aspect=e.asp=ze.w/ze.h,e.cam.updateProjectionMatrix())}var mx=0;function gx(i){let t=dw();ur().forEach((e,n)=>{e.cam.getWorldDirection(Vi),cn.update(ze.r,e.cam.position.x+Vi.x*38,e.cam.position.z+Vi.z*38,t,i,n)})}function Wp(i,t){let e=ur();if(cn.views(e.length),gx(t),Rt.view(Math.min(1,ia*60)),zl(),vn==="menu")dx($e.value);else if(!me.free)for(let o of e)Gp(i||.001,o);me.free&&me.free(Ai);let n=Ol(),s=Rt.player,r=ze.fin.uniforms;fs.update(n,sw),Hg(n),mx=na.update(n,Rt.humans.map(o=>o.s),s.boost+(Rt.state==="done"?1.5:.5),i),Yr.update(n,$e.value),Xr.update($e.value,n),ln.update(i);for(let o of lx)o($e.value,i,n);mw(i),hr.update($e.value,Ai),e.forEach((o,a)=>{let l=Rt.humans[a]||s;cn.bind(a),cn.hulls(fw(o.cam)),r.uSpeed.value=vn==="race"&&!sa?Nt((l.speed-17)/9,0,1)*(.35+.65*l.boost)*(e.length>1?.5:1):0,ox.roll=vn==="race"?o.roll:0,ze.render(kn,o.cam,cn,ox,a),vn==="race"&&In&&In.p[a].plates(Rt,o.cam,Ul)}),Rt.unview()}var Op=6,Dl=0,mw=i=>{if(Dl=Math.max(0,Dl-i*2.6),fn.thunder&&!Gi&&(Op-=i,Op<0)){Op=9+Math.random()*16,Dl=1;let t=.5+Math.random()*1.6;setTimeout(()=>!Gi&&pe.thunder?.(1.1-t*.35),t*1e3)}zr.uFlash.value=Dl*(.35+.35*Math.sin(Dl*21))*.9},ox={roll:0,refl:i=>{fs.refl(i),ln.m.visible=!i&&ln.g.instanceCount>0}};function xx(i){cr||(cr=i-16);let t=(i-cr)/1e3,e=Math.min(.1,Math.max(0,t));if(cr=i,vw(),Gi||e===0)return;let n=performance.now(),s=kp(e);if(vn==="race"&&fx(),(!Gu||++gw%Gu===0)&&Wp(e,s),vn==="race"){In.update(Rt,e);let r=Rt.humans.reduce((o,a)=>a.speed>o.speed?a:o);pe.update(r.speed,r.boost,Math.max(mx,Nt(1-Math.abs(Bi(r.s,0))/120,0,1)),e),ds&&!me.pretend&&Rt.state!=="done"&&!Pl(Bt.ctl)&&Bl(!0,"A controller has gone quiet. Connect it again, press a button on it, then carry on.")}if(!Gu){let r=xn.fps;xn.frame(t,performance.now()-n,vn==="menu"||Rt.state==="done"),$r&&xn.fps!==r&&xw()}me.ms=e*1e3}var gw=0,xw=()=>{Se("fps").textContent=`${Math.round(xn.fps)} fps \xB7 ${oe.level}${us==="auto"?" (auto)":""} \xB7 ${Math.round(ze.w*ze.scale)}\xD7${Math.round(ze.h*ze.scale)}${ur().length>1?" \xD72":""}${xn.gpu?` \xB7 card ${xn.gpu.toFixed(1)} ms`:""} \xB7 script ${xn.cpu.toFixed(1)} ms \xB7 slowest ${xn.worst.toFixed(0)} ms`};function Bl(i,t=""){vn!=="race"||Rt.state==="done"||(Gi=i,Se("pauseW").textContent=t,document.body.classList.toggle("paused",i),i||(cr=0,xn.reset()),pe.on&&pe.c[i?"suspend":"resume"]())}var vx=()=>{let i=document;(i.fullscreenElement?i.exitFullscreen?.():i.documentElement.requestFullscreen?.())?.catch?.(()=>{})},$u=()=>{Gi&&Bl(!1)},qp=()=>{me.nextArea?(ar("area",me.nextArea),Os(me.nextArea)):Os(Fs)},Hp=()=>document.body.dataset.s;je("go",qi);je("start",()=>Os());je("setBack",()=>hs("menu"));je("again",()=>Os(Fs));je("next",qp);je("toSet",qi);je("resume",$u);je("restart",()=>{$u(),Os(Fs)});je("leave",qi);je("full",vx);je("mute",()=>{pe.setMute(!pe.mute),Se("mute").textContent=pe.mute?"Sound off":"Sound on"});var _x="menu";for(let[i,t]of[["crewB","menu"],["crewB2","setup"],["crewB3","setup"]])je(i,()=>{_x=t,lw()});var Fl=()=>{ea(),_x==="setup"?qi():hs("menu")};je("crewOk",Fl);je("crewGo",()=>{ea(),qi()});document.querySelectorAll("[data-q]").forEach(i=>i.addEventListener("click",()=>{us=i.dataset.q,mn.set("quality",us),xn.auto=us==="auto",xn.top=void 0,au(us==="auto"?fp():us),ze.scale=1,xn.reset(),Xp()}));var Xp=()=>{document.querySelectorAll("[data-q]").forEach(i=>i.setAttribute("aria-pressed",i.dataset.q===us)),Se("fpsB").setAttribute("aria-pressed",$r),Se("fpsB").textContent=$r?"On":"Off",Se("fps").hidden=!$r};je("fpsB",()=>{$r=!$r,mn.set("fps",$r?"1":"0"),Xp()});Xp();Se("card").textContent=Sg();up&&!Wi.has("shot")&&(Se("nocard").hidden=!1);/KayalRushApp/.test(navigator.userAgent)&&(document.body.classList.add("app"),je("quit",()=>window.close()));function vw(){Hp()==="setup"&&Up();for(let[i]of ex()){if(!Se("legal").hidden){Se("legal").hidden=!0;continue}let t=Hp();t==="race"?i==="start"?Bl(!Gi):Gi&&i==="ok"?$u():i==="view"&&!Gi&&(_n[0].mode=_n[1].mode=(_n[0].mode+1)%3):i==="ok"||i==="start"?t==="menu"?qi():t==="setup"?Se("start").disabled||Os():t==="done"?qp():t==="crew"&&Fl():i==="back"&&(t==="setup"?hs("menu"):t==="crew"?Fl():t==="done"&&qi())}}addEventListener("keydown",i=>{if(i.repeat){/Arrow|Space/.test(i.code)&&i.preventDefault();return}an[i.code]=!0;let t=Hp();if(/Arrow|Space/.test(i.code)&&t==="race"&&i.preventDefault(),!(!me.ready||Wu)){if(!Se("legal").hidden){i.code==="Escape"&&(Se("legal").hidden=!0);return}if(i.code==="Enter"&&t!=="race"){i.preventDefault(),t==="menu"?qi():t==="setup"?Se("start").disabled||Os():t==="done"?qp():t==="crew"&&Fl();return}if(i.code==="Escape"&&t!=="race"){t==="setup"?hs("menu"):t==="crew"?Fl():t==="done"&&qi();return}t==="race"&&(i.code==="KeyC"&&(_n[0].mode=_n[1].mode=(_n[0].mode+1)%3),i.code==="KeyR"&&($u(),Os(Fs)),(i.code==="KeyP"||i.code==="Escape")&&Bl(!Gi)),i.code==="KeyM"&&Se("mute").click(),i.code==="KeyF"&&vx()}});addEventListener("keyup",i=>{an[i.code]=!1});addEventListener("blur",()=>{for(let i in an)an[i]=!1;Bl(!0)});if(matchMedia("(pointer: coarse)").matches){Ei.on=!0,document.body.classList.add("touch");let i=Se("pad"),t=e=>{let n=i.getBoundingClientRect();Ei.s=Nt(-((e.clientX-n.left)/n.width-.5)*2.6,-1,1),Se("nub").style.transform=`translateX(${-Ei.s*n.width*.3}px)`};i.addEventListener("pointerdown",e=>{i.setPointerCapture(e.pointerId),t(e)}),i.addEventListener("pointermove",e=>e.buttons&&t(e));for(let e of["pointerup","pointercancel"])i.addEventListener(e,()=>{Ei.s=0,Se("nub").style.transform=""});for(let[e,n]of[["tB","b"],["tD","d"]]){Se(e).addEventListener("pointerdown",()=>{Ei[n]=!0});for(let s of["pointerup","pointercancel","pointerleave"])Se(e).addEventListener(s,()=>{Ei[n]=!1})}}ax.addEventListener("webglcontextlost",i=>{i.preventDefault(),Se("err").hidden=!1});me.repaint=()=>Yr?.paint();Object.assign(me,{Q:oe,at:yt,beside:qt,pipe:ze,cam:Ai,V:_n,C:_n[0],keys:an,set:Bt,setOpt:ar,open:Vp,startRace:Os,newRace:hx,toSetup:qi,advance:kp,draw:Wp,trophy:()=>hr,views:ur,wrapUp:fx,step:i=>{for(let t=0;t<i;t+=1/60){let e=kp(.016666766666666666);if(vn!=="menu"&&!me.free)for(let n of ur())Gp(1/60,n);gx(e),ln.update(1/60)}},gov:xn,hud:()=>In,mode:()=>vn,get loop(){return Me},info:()=>({calls:ze.r.info.render.calls,tris:ze.r.info.render.triangles,stat:fs.stat})});ow().catch(i=>{console.error(i),Se("msg").textContent="The game could not start: "+i.message});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
