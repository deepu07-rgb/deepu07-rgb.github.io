(()=>{var Bm=Object.defineProperty;var zm=(i,t)=>{for(var e in t)Bm(i,e,{get:t[e],enumerable:!0})};var ud=0,eu=1,fd=2;var Is=1,dd=2,Lr=3,xi=0,Xe=1,mn=2,Ls=0,Nr=1,nu=2,iu=3,su=4,pd=5;var Ns=100,md=101,gd=102,xd=103,_d=104,vd=200,yd=201,Md=202,bd=203,ru=204,au=205,Sd=206,wd=207,Td=208,Ed=209,Ad=210,Rd=211,Cd=212,Pd=213,Id=214,hl=0,ul=1,fl=2,mr=3,dl=4,pl=5,ml=6,gl=7,Bl=0,Ld=1,Nd=2,_i=0,ou=1,lu=2,cu=3,Qa=4,hu=5,uu=6,fu=7,Jh="attached",Dd="detached",du=300,Oi=301,os=302,Ds=303,to=304,gr=1e3,di=1001,xl=1002,ye=1003,zl=1004;var pu=1005;var Ve=1006,Ud=1007;var Bi=1008;var gn=1009,mu=1010,gu=1011,Dr=1012,kl=1013,ii=1014,tn=1015,si=1016,Hl=1017,Gl=1018,Us=1020,xu=35902,_u=35899,vu=1021,yu=1022,en=1023,pi=1026,vi=1027,Vl=1028,Wl=1029,ls=1030,Xl=1031;var ql=1033,eo=33776,no=33777,io=33778,so=33779,Yl=35840,Zl=35841,Kl=35842,Jl=35843,$l=36196,jl=37492,Ql=37496,tc=37488,ec=37489,ro=37490,nc=37491,ic=37808,sc=37809,rc=37810,ac=37811,oc=37812,lc=37813,cc=37814,hc=37815,uc=37816,fc=37817,dc=37818,pc=37819,mc=37820,gc=37821,xc=36492,_c=36494,vc=36495,yc=36283,Mc=36284,ao=36285,bc=36286,Sc=2200,wc=2201,Fd=2202,Ma=2300,_l=2301,ll=2302,$h=2303,Es=2400,As=2401,ba=2402,Tc=2500,Od=2501;var Bd=3200,Mu=3201;var oo=0,zd=1,zi="",Te="srgb",Sa="srgb-linear",wa="linear",re="srgb";var cl=7680;var kd=519,Hd=512,Gd=513,Vd=514,bu=515,Wd=516,Xd=517,Su=518,wu=519,Tu=35044;var Eu="300 es",Un=2e3,xr=2001;function km(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Hm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hm.Float16Array=Float16Array);function Gm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qd(){let i=Ta("canvas");return i.style.display="block",i}var Ef={},_r=null;function Ea(...i){let t="THREE."+i.shift();_r?_r("log",t,...i):console.log(t,...i)}function Yd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ct(...i){i=Yd(i);let t="THREE."+i.shift();if(_r)_r("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Lt(...i){i=Yd(i);let t="THREE."+i.shift();if(_r)_r("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Fn(...i){let t=i.join(" ");t in Ef||(Ef[t]=!0,Ct(...i))}function Zd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Kd={[hl]:hl,[fl]:ml,[dl]:dl,[mr]:pl,[ul]:ul,[ml]:fl,[gl]:gl,[pl]:mr},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yh=Math.PI/180,vl=180/Math.PI;function ki(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function Vm(i,t){return(i%t+t)%t}function Mh(i,t,e){return(1-e)*i+e*t}function Ec(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ac(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $d(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var It=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||o!==f||c!==d||h!==p){let m=o*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-l;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);g=Math.sin(g*v)/w,l=Math.sin(l*v)/w,o=o*g+f*l,c=c*g+d*l,h=h*g+p*l,u=u*g+x*l}else{o=o*g+f*l,c=c*g+d*l,h=h*g+p*l,u=u*g+x*l;let v=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=v,c*=v,h*=v,u*=v}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=l*p+h*u+o*d-c*f,t[e+1]=o*p+h*f+c*u-l*d,t[e+2]=c*p+h*d+l*f-o*u,t[e+3]=h*p-l*u-o*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),f=o(n/2),d=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ct("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-o)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>l&&n>u){let d=2*Math.sqrt(1+n-l-u);this._w=(h-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(l>u){let d=2*Math.sqrt(1+l-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+u-n-l);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Af.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Af.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),h=2*(l*e-r*s),u=2*(r*n-a*e);return this.x=e+o*c+a*u-l*h,this.y=n+o*h+l*c-r*u,this.z=s+o*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bh.copy(this).projectOnVector(t),this.sub(bh)}reflect(t){return this.sub(bh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bh=new L,Af=new fn,Ot=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],w=s[4],S=s[7],E=s[2],T=s[5],_=s[8];return r[0]=a*x+l*v+o*E,r[3]=a*m+l*w+o*T,r[6]=a*g+l*S+o*_,r[1]=c*x+h*v+u*E,r[4]=c*m+h*w+u*T,r[7]=c*g+h*S+u*_,r[2]=f*x+d*v+p*E,r[5]=f*m+d*w+p*T,r[8]=f*g+d*S+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],u=h*a-l*c,f=l*o-h*r,d=c*r-a*o,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(l*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*o)*x,t[5]=(s*r-l*e)*x,t[6]=d*x,t[7]=(n*o-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return Fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sh.makeScale(t,e)),this}rotate(t){return Fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sh.makeRotation(-t)),this}translate(t,e){return Fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sh=new Ot,Rf=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cf=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wm(){let i={enabled:!0,workingColorSpace:Sa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===re&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sa]:{primaries:t,whitePoint:n,transfer:wa,toXYZ:Rf,fromXYZ:Cf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:n,transfer:re,toXYZ:Rf,fromXYZ:Cf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),i}var jt=Wm();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,yl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$s===void 0&&($s=Ta("canvas")),$s.width=t.width,$s.height=t.height;let s=$s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=$s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ta("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return Ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xm=0,vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(wh(s[a].image)):r.push(wh(s[a]))}else r=wh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ct("Texture: Unable to serialize Texture."),{})}var qm=0,Th=new L,We=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=di,s=di,r=Ve,a=Bi,l=en,o=gn,c=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=ki(),this.name="",this.source=new vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Th).x}get height(){return this.source.getSize(Th).y}get depth(){return this.source.getSize(Th).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ct(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ct(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gr:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gr:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=du;We.DEFAULT_ANISOTROPY=1;var ne=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Xt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,c=o[0],h=o[4],u=o[8],f=o[1],d=o[5],p=o[9],x=o[2],m=o[6],g=o[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,S=(d+1)/2,E=(g+1)/2,T=(h+f)/4,_=(u+x)/4,M=(p+m)/4;return w>S&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=_/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=M/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new We({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Ml{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rs=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bl=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Bt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,o,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,h,u,f,d,p,x,m)}set(t,e,n,s,r,a,l,o,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=l,g[13]=o,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),a=1/js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=l*h,x=l*u;e[0]=o*h,e[4]=-o*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-l*o,e[2]=x-f*c,e[6]=p+d*c,e[10]=a*o}else if(t.order==="YXZ"){let f=o*h,d=o*u,p=c*h,x=c*u;e[0]=f+x*l,e[4]=p*l-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-l,e[2]=d*l-p,e[6]=x+f*l,e[10]=a*o}else if(t.order==="ZXY"){let f=o*h,d=o*u,p=c*h,x=c*u;e[0]=f-x*l,e[4]=-a*u,e[8]=p+d*l,e[1]=d+p*l,e[5]=a*h,e[9]=x-f*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=l*h,x=l*u;e[0]=o*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=o*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let f=a*o,d=a*c,p=l*o,x=l*c;e[0]=o*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*o,d=a*c,p=l*o,x=l*c;e[0]=o*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=l*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ym,t,Zm)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ji.crossVectors(n,Mn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ji.crossVectors(n,Mn)),Ji.normalize(),No.crossVectors(Mn,Ji),s[0]=Ji.x,s[4]=No.x,s[8]=Mn.x,s[1]=Ji.y,s[5]=No.y,s[9]=Mn.y,s[2]=Ji.z,s[6]=No.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],w=n[7],S=n[11],E=n[15],T=s[0],_=s[4],M=s[8],P=s[12],R=s[1],U=s[5],z=s[9],D=s[13],k=s[2],V=s[6],J=s[10],G=s[14],$=s[3],W=s[7],j=s[11],xt=s[15];return r[0]=a*T+l*R+o*k+c*$,r[4]=a*_+l*U+o*V+c*W,r[8]=a*M+l*z+o*J+c*j,r[12]=a*P+l*D+o*G+c*xt,r[1]=h*T+u*R+f*k+d*$,r[5]=h*_+u*U+f*V+d*W,r[9]=h*M+u*z+f*J+d*j,r[13]=h*P+u*D+f*G+d*xt,r[2]=p*T+x*R+m*k+g*$,r[6]=p*_+x*U+m*V+g*W,r[10]=p*M+x*z+m*J+g*j,r[14]=p*P+x*D+m*G+g*xt,r[3]=v*T+w*R+S*k+E*$,r[7]=v*_+w*U+S*V+E*W,r[11]=v*M+w*z+S*J+E*j,r[15]=v*P+w*D+S*G+E*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=o*d-c*f,w=l*d-c*u,S=l*f-o*u,E=a*d-c*h,T=a*f-o*h,_=a*u-l*h;return e*(x*v-m*w+g*S)-n*(p*v-m*E+g*T)+s*(p*w-x*E+g*_)-r*(p*S-x*T+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*l-n*a,w=e*o-s*a,S=e*c-r*a,E=n*o-s*l,T=n*c-r*l,_=s*c-r*o,M=h*x-u*p,P=h*m-f*p,R=h*g-d*p,U=u*m-f*x,z=u*g-d*x,D=f*g-d*m,k=v*D-w*z+S*U+E*R-T*P+_*M;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/k;return t[0]=(l*D-o*z+c*U)*V,t[1]=(s*z-n*D-r*U)*V,t[2]=(x*_-m*T+g*E)*V,t[3]=(f*T-u*_-d*E)*V,t[4]=(o*R-a*D-c*P)*V,t[5]=(e*D-s*R+r*P)*V,t[6]=(m*S-p*_-g*w)*V,t[7]=(h*_-f*S+d*w)*V,t[8]=(a*z-l*R+c*M)*V,t[9]=(n*R-e*z-r*M)*V,t[10]=(p*T-x*S+g*v)*V,t[11]=(u*S-h*T-d*v)*V,t[12]=(l*P-a*U-o*M)*V,t[13]=(e*U-n*P+s*M)*V,t[14]=(x*w-p*E-m*v)*V,t[15]=(h*E-u*w+f*v)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,u=l+l,f=r*c,d=r*h,p=r*u,x=a*h,m=a*u,g=l*u,v=o*c,w=o*h,S=o*u,E=n.x,T=n.y,_=n.z;return s[0]=(1-(x+g))*E,s[1]=(d+S)*E,s[2]=(p-w)*E,s[3]=0,s[4]=(d-S)*T,s[5]=(1-(f+g))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(p+w)*_,s[9]=(m-v)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=js.set(s[0],s[1],s[2]).length(),l=js.set(s[4],s[5],s[6]).length(),o=js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Jn.copy(this);let c=1/a,h=1/l,u=1/o;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,e.setFromRotationMatrix(Jn),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=Un,o=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(o)p=r/(a-r),x=a*r/(a-r);else if(l===Un)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===xr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=Un,o=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(o)p=1/(a-r),x=a/(a-r);else if(l===Un)p=-2/(a-r),x=-(a+r)/(a-r);else if(l===xr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},js=new L,Jn=new Bt,Ym=new L(0,0,0),Zm=new L(1,1,1),Ji=new L,No=new L,Mn=new L,Pf=new Bt,If=new fn,On=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return If.setFromEuler(this),this.setFromQuaternion(If,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Km=0,Lf=new L,Qs=new fn,Ri=new Bt,Do=new L,ca=new L,Jm=new L,$m=new fn,Nf=new L(1,0,0),Df=new L(0,1,0),Uf=new L(0,0,1),Ff={type:"added"},jm={type:"removed"},tr={type:"childadded",child:null},Eh={type:"childremoved",child:null},Ah=!0,Rh=!0,Be=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new On,n=new fn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Ot}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=Ah,this.matrixWorldAutoUpdate=Rh,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(Nf,t)}rotateY(t){return this.rotateOnAxis(Df,t)}rotateZ(t){return this.rotateOnAxis(Uf,t)}translateOnAxis(t,e){return Lf.copy(t).applyQuaternion(this.quaternion),this.position.add(Lf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nf,t)}translateY(t){return this.translateOnAxis(Df,t)}translateZ(t){return this.translateOnAxis(Uf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Do.copy(t):Do.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(ca,Do,this.up):Ri.lookAt(Do,ca,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Ri),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Lt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ff),tr.child=t,this.dispatchEvent(tr),tr.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jm),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ff),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,t,Jm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,$m,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];r(t.shapes,u)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ah}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ah=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rh=t}};Be.DEFAULT_UP=new L(0,1,0);var ve=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qm={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Qm)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function Ch(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var At=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=Vm(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ch(a,r,t+1/3),this.g=Ch(a,r,t),this.b=Ch(a,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Te){function n(r){r!==void 0&&parseFloat(r)<1&&Ct("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ct("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ct("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let n=jd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ct("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return jt.workingToColorSpace(Qe.copy(this),t),Math.round(Xt(Qe.r*255,0,255))*65536+Math.round(Xt(Qe.g*255,0,255))*256+Math.round(Xt(Qe.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let u=a-l;switch(c=h<=.5?u/(a+l):u/(2-a-l),a){case n:o=(s-r)/u+(s<r?6:0);break;case s:o=(r-n)/u+2;break;case r:o=(n-s)/u+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Te){jt.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(Ms),$n.s===0&&($n.h=Ms.h),Ms.s===0&&(Ms.h=$n.h);let n=Mh($n.h,Ms.h,e),s=Mh($n.s,Ms.s,e),r=Mh($n.l,Ms.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new At;At.NAMES=jd;var Ra=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new L,Ci=new L,Ph=new L,Pi=new L,er=new L,nr=new L,Of=new L,Ih=new L,Lh=new L,Nh=new L,Dh=new ne,Uh=new ne,Fh=new ne,Mr=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Ci.subVectors(n,e),Ph.subVectors(t,e);let a=jn.dot(jn),l=jn.dot(Ci),o=jn.dot(Ph),c=Ci.dot(Ci),h=Ci.dot(Ph),u=a*c-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*o-l*h)*f,p=(a*h-l*o)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,Pi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Pi.x),o.addScaledVector(a,Pi.y),o.addScaledVector(l,Pi.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return Dh.setScalar(0),Uh.setScalar(0),Fh.setScalar(0),Dh.fromBufferAttribute(t,e),Uh.fromBufferAttribute(t,n),Fh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Dh,r.x),a.addScaledVector(Uh,r.y),a.addScaledVector(Fh,r.z),a}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Ci.subVectors(t,e),jn.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),jn.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;er.subVectors(s,n),nr.subVectors(r,n),Ih.subVectors(t,n);let o=er.dot(Ih),c=nr.dot(Ih);if(o<=0&&c<=0)return e.copy(n);Lh.subVectors(t,s);let h=er.dot(Lh),u=nr.dot(Lh);if(h>=0&&u<=h)return e.copy(s);let f=o*u-h*c;if(f<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(er,a);Nh.subVectors(t,r);let d=er.dot(Nh),p=nr.dot(Nh);if(p>=0&&d<=p)return e.copy(r);let x=d*c-o*p;if(x<=0&&c>=0&&p<=0)return l=c/(c-p),e.copy(n).addScaledVector(nr,l);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Of.subVectors(r,s),l=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Of,l);let g=1/(m+x+f);return a=x*g,l=f*g,e.copy(n).addScaledVector(er,a).addScaledVector(nr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ni=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Uo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uo.copy(n.boundingBox)),Uo.applyMatrix4(t.matrixWorld),this.union(Uo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ha),Fo.subVectors(this.max,ha),ir.subVectors(t.a,ha),sr.subVectors(t.b,ha),rr.subVectors(t.c,ha),!Oh(t0,ir,sr,rr,Fo)))return!1;$i.subVectors(sr,ir),ji.subVectors(rr,sr),bs.subVectors(ir,rr);let e=[0,-$i.z,$i.y,0,-ji.z,ji.y,0,-bs.z,bs.y,$i.z,0,-$i.x,ji.z,0,-ji.x,bs.z,0,-bs.x,-$i.y,$i.x,0,-ji.y,ji.x,0,-bs.y,bs.x,0];return Oh(e,ir,sr,rr,Fo)?(Oo.crossVectors($i,ji),e=[Oo.x,Oo.y,Oo.z],Oh(e,ir,sr,rr,Fo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new L,new L,new L,new L,new L,new L,new L,new L],Qn=new L,Uo=new ni,ir=new L,sr=new L,rr=new L,$i=new L,ji=new L,bs=new L,ha=new L,Fo=new L,Oo=new L,Ss=new L,t0=[1,0,0,0,1,0,0,0,1];function Oh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ss.fromArray(i,r);let l=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),o=t.dot(Ss),c=e.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Pe=new L,Bo=new It,e0=0,_e=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:e0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tu,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=t!==void 0?Ac(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bo.fromBufferAttribute(this,e),Bo.applyMatrix3(t),this.setXY(e,Bo.x,Bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$d(t,this.array)}};var Ca=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pa=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},n0=new ni,ua=new L,Bh=new L,mi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):n0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ua.subVectors(t,this.center);let e=ua.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ua,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ua.copy(t.center).add(Bh)),this.expandByPoint(ua.copy(t.center).sub(Bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},i0=0,Dn=new Bt,zh=new Be,ar=new L,bn=new ni,fa=new ni,ui=new L,zo=new L,ko=new L,Ee=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(km(t)?Pa:Ca)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return zh.lookAt(t),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(zo.addVectors(this.boundingBox.min,bn.min),ko.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(zo),this.boundingBox.expandByPoint(ko)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];fa.setFromBufferAttribute(l),this.morphTargetsRelative?(zo.addVectors(bn.min,fa.min),ko.addVectors(bn.max,fa.max),bn.expandByPoint(zo),bn.expandByPoint(ko)):(bn.expandByPoint(fa.min),bn.expandByPoint(fa.max))}bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ui.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ui));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)ui.fromBufferAttribute(l,c),o&&(ar.fromBufferAttribute(t,c),ui.add(ar)),s=Math.max(s,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _e(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)l[P]=new L,o[P]=new L;let h=new L,u=new L,f=new L,d=new It,p=new It,x=new It,m=new L,g=new L;function v(P,R,U){c[P]=c[R]=c[U]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,U),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,U),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let z=1/(p.x*x.y-x.x*p.y);isFinite(z)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(z),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(z),l[P].add(m),l[R].add(m),l[U].add(m),o[P].add(g),o[R].add(g),o[U].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,R=w.length;P<R;++P){let U=w[P],z=U.start,D=U.count;for(let k=z,V=Math.min(t.count,z+D);k<V;k+=3)v(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let S=new L,E=new L,T=new L,_=new L;function M(P){T.fromBufferAttribute(s,P),_.copy(T);let R=l[P];S.copy(R),S.sub(T.multiplyScalar(T.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),E.crossVectors(_,R);let z=E.dot(o[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,z)}for(let P=0,R=n.count;P<R;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,l=new L,o=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),l.add(h),o.add(h),c.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ui.fromBufferAttribute(t,e),ui.normalize(),t.setXYZ(e,ui.x,ui.y,ui.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(o.length*h),d=0,p=0;for(let x=0,m=o.length;x<m;x++){l.isInterleavedBufferAttribute?d=o[x]*l.data.stride+l.offset:d=o[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new _e(f,h,u)}if(this.index===null)return Ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);o.push(d)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},br=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Tu,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Bf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ki()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var hn=new L,Cs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ac(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new _e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$d(t,this.data.array)}},kh=new L,s0=new L,r0=new Ot,ti=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=kh.subVectors(n,e).cross(s0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(kh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||r0.getNormalMatrix(t),s=this.coplanarPoint(kh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},a0=0,gi=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=Nr,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=au,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ct(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ct(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new At().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Sr=class extends gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},or,da=new L,lr=new L,cr=new L,hr=new It,pa=new It,Qd=new Bt,Ho=new L,ma=new L,Go=new L,zf=new It,Hh=new It,kf=new It,Ia=class extends Be{constructor(t=new Sr){if(super(),this.isSprite=!0,this.type="Sprite",or===void 0){or=new Ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new br(e,5);or.setIndex([0,1,2,0,2,3]),or.setAttribute("position",new Cs(n,3,0,!1)),or.setAttribute("uv",new Cs(n,2,3,!1))}this.geometry=or,this.material=t,this.center=new It(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),lr.setFromMatrixScale(this.matrixWorld),Qd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lr.multiplyScalar(-cr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Vo(Ho.set(-.5,-.5,0),cr,a,lr,s,r),Vo(ma.set(.5,-.5,0),cr,a,lr,s,r),Vo(Go.set(.5,.5,0),cr,a,lr,s,r),zf.set(0,0),Hh.set(1,0),kf.set(1,1);let l=t.ray.intersectTriangle(Ho,ma,Go,!1,da);if(l===null&&(Vo(ma.set(-.5,.5,0),cr,a,lr,s,r),Hh.set(0,1),l=t.ray.intersectTriangle(Ho,Go,ma,!1,da),l===null))return;let o=t.ray.origin.distanceTo(da);o<t.near||o>t.far||e.push({distance:o,point:da.clone(),uv:Mr.getInterpolation(da,Ho,ma,Go,zf,Hh,kf,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Vo(i,t,e,n,s,r){hr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(pa.x=r*hr.x-s*hr.y,pa.y=s*hr.x+r*hr.y):pa.copy(hr),i.copy(t),i.x+=pa.x,i.y+=pa.y,i.applyMatrix4(Qd)}var Li=new L,Gh=new L,Wo=new L,Xo=new L,La=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gh.copy(t).add(e).multiplyScalar(.5),Wo.copy(e).sub(t).normalize(),Xo.copy(this.origin).sub(Gh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wo),l=Xo.dot(this.direction),o=-Xo.dot(Wo),c=Xo.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*o-l,f=a*l-o,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*l)+f*(a*u+f+2*o)+c}else f=r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*o)+c;else f=-r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*o)+c;else f<=-p?(u=Math.max(0,-(-a*r+l)),f=u>0?-r:Math.min(Math.max(-r,-o),r),d=-u*u+f*(f+2*o)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-o),r),d=f*(f+2*o)+c):(u=Math.max(0,-(a*r+l)),f=u>0?r:Math.min(Math.max(-r,-o),r),d=-u*u+f*(f+2*o)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Gh).addScaledVector(Wo,f),d}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(t.min.z-f.z)*u,o=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,o=(t.min.z-f.z)*u),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,w=n.z-a.z,S=Math.abs(o),E=Math.abs(c),T=Math.abs(h),_,M,P,R,U,z,D,k,V,J,G,$;if(S>=E&&S>=T?(P=o,z=u,V=p,$=g,o>=0?(_=c,M=h,R=f,U=d,D=x,k=m,J=v,G=w):(_=h,M=c,R=d,U=f,D=m,k=x,J=w,G=v)):E>=T?(P=c,z=f,V=x,$=v,c>=0?(_=h,M=o,R=d,U=u,D=m,k=p,J=w,G=g):(_=o,M=h,R=u,U=d,D=p,k=m,J=g,G=w)):(P=h,z=d,V=m,$=w,h>=0?(_=o,M=c,R=u,U=f,D=p,k=x,J=g,G=v):(_=c,M=o,R=f,U=u,D=x,k=p,J=v,G=g)),P===0)return null;let W=_/P,j=M/P,xt=1/P,_t=R-W*z,Zt=U-j*z,Z=D-W*V,dt=k-j*V,yt=J-W*$,Pt=G-j*$,pt=yt*dt-Pt*Z,Ht=_t*Pt-Zt*yt,Re=Z*Zt-dt*_t;if(s){if(pt<0||Ht<0||Re<0)return null}else if((pt<0||Ht<0||Re<0)&&(pt>0||Ht>0||Re>0))return null;let Nt=pt+Ht+Re;if(Nt===0)return null;let le=xt*(pt*z+Ht*V+Re*$);return(Nt>0?le<0:le>0)?null:this.at(le/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wr=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hf=new Bt,ws=new La,qo=new mi,Gf=new L,Yo=new L,Zo=new L,Ko=new L,Vf=new L,Wf=new L,Xf=new L,Jo=new It,$o=new It,jo=new It,Vh=new ne,Qo=new ne,qf=new L,tl=new L,he=class extends Be{constructor(t=new Ee,e=new wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Qo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=o[c];u!==0&&(Vh.fromBufferAttribute(a[c],e),l?Qo.addScaledVector(Vh,u):Qo.addScaledVector(Vh.sub(n),u))}n.add(Qo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!(qo.containsPoint(ws.origin)===!1&&(ws.intersectSphere(qo,Gf)===null||ws.origin.distanceToSquared(Gf)>(t.far-t.near)**2))&&(Hf.copy(r).invert(),ws.copy(t.ray).applyMatrix4(Hf),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,E=w;S<E;S+=3){let T=l.getX(S),_=l.getX(S+1),M=l.getX(S+2);s=el(this,g,t,n,c,h,u,T,_,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=l.getX(m),w=l.getX(m+1),S=l.getX(m+2);s=el(this,a,t,n,c,h,u,v,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,E=w;S<E;S+=3){let T=S,_=S+1,M=S+2;s=el(this,g,t,n,c,h,u,T,_,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,w=m+1,S=m+2;s=el(this,a,t,n,c,h,u,v,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function o0(i,t,e,n,s,r,a,l){let o;if(t.side===Xe?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===xi,l),o===null)return null;tl.copy(l),tl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(tl);return c<e.near||c>e.far?null:{distance:c,point:tl.clone(),object:i}}function el(i,t,e,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,Yo),i.getVertexAttribute("position",o,Zo),i.getVertexAttribute("position",c,Ko);let h=o0(i,t,e,n,Yo,Zo,Ko,qf);if(h){let u=new L;Mr.getBarycoord(qf,Yo,Zo,Ko,u),s&&(i.getVertexAttribute("uv",l,Jo),i.getVertexAttribute("uv",o,$o),i.getVertexAttribute("uv",c,jo),h.uv=new It().addScaledVector(Jo,u.x).addScaledVector($o,u.y).addScaledVector(jo,u.z)),r&&(i.getVertexAttribute("uv1",l,Jo),i.getVertexAttribute("uv1",o,$o),i.getVertexAttribute("uv1",c,jo),h.uv1=new It().addScaledVector(Jo,u.x).addScaledVector($o,u.y).addScaledVector(jo,u.z)),a&&(i.getVertexAttribute("normal",l,Vf),i.getVertexAttribute("normal",o,Wf),i.getVertexAttribute("normal",c,Xf),h.normal=new L().addScaledVector(Vf,u.x).addScaledVector(Wf,u.y).addScaledVector(Xf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:o,c,normal:new L,materialIndex:0};Mr.getNormal(Yo,Zo,Ko,f.normal),h.face=f,h.barycoord=u}return h}var ga=new ne,Yf=new ne,Zf=new ne,Kf=new ne,xa=new ne,nl=new L,Wh=new mi,Jf=new Bt,Xh=new La,Na=class extends he{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jh,this.bindMatrix=new Bt,this.bindMatrixInverse=new Bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ni),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,nl),this.boundingBox.expandByPoint(nl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,nl),this.boundingSphere.expandByPoint(nl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wh.copy(this.boundingSphere),Wh.applyMatrix4(s),t.ray.intersectsSphere(Wh)!==!1&&(Jf.copy(s).invert(),Xh.copy(t.ray).applyMatrix4(Jf),!(this.boundingBox!==null&&Xh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Xh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(xa.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,xa),n.x=xa.x,n.y=xa.y,n.z=xa.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ne,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Dd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ct("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Yf.fromBufferAttribute(s.attributes.skinIndex,t),Zf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ga.copy(e),e.set(0,0,0,0)):(ga.set(e.x,e.y,e.z,1),e.set(0,0,0)),ga.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Zf.getComponent(r);if(a!==0){let l=Yf.getComponent(r);Kf.copy(ga).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),e.addScaledVector(Kf,a)}}return e.isVector4&&(e.w=ga.w),e.applyMatrix4(this.bindMatrixInverse)}},Tr=class extends Be{constructor(){super(),this.isBone=!0,this.type="Bone"}},es=class extends We{constructor(t=null,e=1,n=1,s,r,a,l,o,c=ye,h=ye,u,f){super(null,a,l,o,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$f=new Bt,l0=new Bt,Da=class i{constructor(t=[],e=[]){this.uuid=ki(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ct("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Bt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Bt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let l=t[r]?t[r].matrixWorld:l0;$f.multiplyMatrices(l,e[r]),$f.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new es(e,t,t,en,tn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Ct("Skeleton: No bone found with UUID:",r),a=new Tr),this.bones.push(a),this.boneInverses.push(new Bt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let l=n[s];t.boneInverses.push(l.toArray())}return t}},Ua=class extends _e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ur=new Bt,jf=new Bt,il=[],Qf=new ni,c0=new Bt,_a=new he,va=new mi,Er=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ua(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,c0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),Qf.copy(t.boundingBox).applyMatrix4(ur),this.boundingBox.union(Qf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),va.copy(t.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(va)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(n),t.ray.intersectsSphere(va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),jf.multiplyMatrices(n,ur),_a.matrixWorld=jf,_a.raycast(t,il);for(let a=0,l=il.length;a<l;a++){let o=il[a];o.instanceId=r,o.object=this,e.push(o)}il.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(s*this.count),s,this.count,Vl,tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ts=new mi,h0=new It(.5,.5),sl=new L,ns=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],w=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,g-p,E-v).normalize(),s[1].setComponents(c+a,d+h,g+p,E+v).normalize(),s[2].setComponents(c+l,d+u,g+x,E+w).normalize(),s[3].setComponents(c-l,d-u,g-x,E-w).normalize(),n)s[4].setComponents(o,f,m,S).normalize(),s[5].setComponents(c-o,d-f,g-m,E-S).normalize();else if(s[4].setComponents(c-o,d-f,g-m,E-S).normalize(),e===Un)s[5].setComponents(c+o,d+f,g+m,E+S).normalize();else if(e===xr)s[5].setComponents(o,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=h0.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sl.x=s.normal.x>0?t.max.x:t.min.x,sl.y=s.normal.y>0?t.max.y:t.min.y,sl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},td=new Bt,Sl=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(td,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Fa=class extends We{constructor(t=[],e=Oi,n,s,r,a,l,o,c,h){super(t,e,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Oa=class extends We{constructor(t,e,n,s,r,a,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends We{constructor(t,e,n=ii,s,r,a,l=ye,o=ye,c,h=pi,u=1){if(h!==pi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ba=class extends Di{constructor(t,e=ii,n=Oi,s,r,a=ye,l=ye,o,c=pi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},za=class extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ar=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function p(x,m,g,v,w,S,E,T,_,M,P){let R=S/_,U=E/M,z=S/2,D=E/2,k=T/2,V=_+1,J=M+1,G=0,$=0,W=new L;for(let j=0;j<J;j++){let xt=j*U-D;for(let _t=0;_t<V;_t++){let Zt=_t*R-z;W[x]=Zt*v,W[m]=xt*w,W[g]=k,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=T>0?1:-1,h.push(W.x,W.y,W.z),u.push(_t/_),u.push(1-j/M),G+=1}}for(let j=0;j<M;j++)for(let xt=0;xt<_;xt++){let _t=f+xt+V*j,Zt=f+xt+V*(j+1),Z=f+(xt+1)+V*(j+1),dt=f+(xt+1)+V*j;o.push(_t,Zt,dt),o.push(Zt,Z,dt),$+=6}l.addGroup(d,$,P),d+=$,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var wl=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),c(n),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let w=new L,S=new L,E=new L;for(let T=0;T<e.length;T+=3)d(e[T+0],w),d(e[T+1],S),d(e[T+2],E),o(w,S,E,v)}function o(v,w,S,E){let T=E+1,_=[];for(let M=0;M<=T;M++){_[M]=[];let P=v.clone().lerp(S,M/T),R=w.clone().lerp(S,M/T),U=T-M;for(let z=0;z<=U;z++)z===0&&M===T?_[M][z]=P:_[M][z]=P.clone().lerp(R,z/U)}for(let M=0;M<T;M++)for(let P=0;P<2*(T-M)-1;P++){let R=Math.floor(P/2);P%2===0?(f(_[M][R+1]),f(_[M+1][R]),f(_[M][R])):(f(_[M][R+1]),f(_[M+1][R+1]),f(_[M+1][R]))}}function c(v){let w=new L;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(v),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function h(){let v=new L;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let S=m(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;a.push(S,1-E)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let w=a[v+0],S=a[v+2],E=a[v+4],T=Math.max(w,S,E),_=Math.min(w,S,E);T>.9&&_<.1&&(w<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,w){let S=v*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function p(){let v=new L,w=new L,S=new L,E=new L,T=new It,_=new It,M=new It;for(let P=0,R=0;P<r.length;P+=9,R+=6){v.set(r[P+0],r[P+1],r[P+2]),w.set(r[P+3],r[P+4],r[P+5]),S.set(r[P+6],r[P+7],r[P+8]),T.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),E.copy(v).add(w).add(S).divideScalar(3);let U=m(E);x(T,R+0,v,U),x(_,R+2,w,U),x(M,R+4,S,U)}}function x(v,w,S,E){E<0&&v.x===1&&(a[w]=v.x-1),S.x===0&&S.z===0&&(a[w]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Tl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ct("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new It:new L);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],l=new L,o=new Bt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(Xt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(o.makeRotationAxis(l,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Xt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Au(){let i=0,t=0,e=0,n=0;function s(r,a,l,o){i=r,t=l,e=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,u){let f=(a-r)/c-(l-r)/(c+h)+(l-a)/h,d=(l-a)/h-(o-a)/(h+u)+(o-l)/u;f*=h,d*=h,s(a,l,f,d)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var ed=new L,nd=new L,qh=new Au,Yh=new Au,Zh=new Au,ka=class extends Tl{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(nd.subVectors(s[0],s[1]).add(s[0]),c=nd);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(ed.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ed),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),qh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),Yh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),Zh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Yh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Zh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(qh.calc(o),Yh.calc(o),Zh.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Ha=class i extends wl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Rr=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,u=t/l,f=e/o,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*f-a;for(let w=0;w<c;w++){let S=w*u-r;p.push(S,-v,0),x.push(0,0,1),m.push(w/l),m.push(1-g/o)}}for(let g=0;g<o;g++)for(let v=0;v<l;v++){let w=v+c*g,S=v+c*(g+1),E=v+1+c*(g+1),T=v+1+c*g;d.push(w,S,T),d.push(S,E,T)}this.setIndex(d),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ga=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],u=new L,f=new L,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],w=g/n,S=a+w*l,E=t*Math.cos(S),T=Math.sqrt(t*t-E*E),_=0;g===0&&a===0?_=.5/e:g===n&&o===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let P=M/e,R=s+P*r;u.x=-T*Math.cos(R),u.y=E,u.z=T*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(P+_,1-w),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let w=h[g][v+1],S=h[g][v],E=h[g+1][v],T=h[g+1][v+1];(g!==0||a>0)&&d.push(w,S,T),(g!==n-1||o<Math.PI)&&d.push(S,E,T)}this.setIndex(d),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(id(s))s.isRenderTargetTexture?(Ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(id(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let s in n)t[s]=n[s]}return t}function id(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function u0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ru(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var tp={clone:Fs,merge:nn},f0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f0,this.fragmentShader=d0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=u0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new At().setHex(s.value);break;case"v2":this.uniforms[n].value=new It().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},El=class extends Bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},is=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oo,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Va=class extends is{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Wa=class extends gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oo,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Cr=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Al=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ts(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ya(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function p0(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function sd(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let l=e[r]*t;for(let o=0;o!==t;++o)s[a++]=i[l+o]}return s}function m0(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rl=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Es,endingEnd:Es}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case As:r=t,l=2*e-n;break;case ba:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case As:a=t,o=2*n-e;break;case ba:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,w=(-1-d)*m+(1.5+d)*x+.5*p,S=d*m-d*x;for(let E=0;E!==l;++E)r[E]=g*a[h+E]+v*a[c+E]+w*a[o+E]+S*a[u+E];return r}},Xa=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=a[c+f]*u+a[o+f]*h;return r}},Cl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pl=class extends ss{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==l;++m)r[m]=a[c+m]*x+a[o+m]*p;return r}let f=l*2,d=t-1;for(let p=0;p!==l;++p){let x=a[c+p],m=a[o+p],g=d*f+p*2,v=u[g],w=u[g+1],S=t*f+p*2,E=h[S],T=h[S+1],_=x0(n,e,v,E,s);r[p]=ep(_,x,w,T,m)}return r}};function ep(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function g0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function x0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=ep(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=g0(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ts(e,this.TimeBufferType),this.values=ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ts(t.times,Array),values:ts(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ya(t.settings)&&(n.settings={inTangents:ts(t.settings.inTangents,Array),outTangents:ts(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Pl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ma:e=this.InterpolantFactoryMethodDiscrete;break;case _l:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break;case $h:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ct("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return ll;case this.InterpolantFactoryMethodBezier:return $h}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ya(this.settings)&&(rd(this.settings.inTangents,t),rd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ya(this.settings)&&(ad(this.settings.inTangents,t),ad(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Lt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Lt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Lt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){Lt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&Gm(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Lt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ll,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let u=l*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let u=l*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ya(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ad(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=_l;var Ui=class extends pn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Ma;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="color";var Pr=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};Pr.prototype.ValueTypeName="number";var Il=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)fn.slerpFlat(r,0,a,c-l,a,c,o);return r}},rs=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}};rs.prototype.ValueTypeName="quaternion";rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends pn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Ma;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};as.prototype.ValueTypeName="vector";var Ps=class{constructor(t="",e=-1,n=[],s=Tc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=ki(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,l=n.length;a!==l;++a)e.push(v0(n[a]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(pn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,a=[];for(let l=0;l<r;l++){let o=[],c=[];o.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let h=p0(o);o=sd(o,1,h),c=sd(c,1,h),!s&&o[0]===0&&(o.push(r),c.push(c[0])),a.push(new Pr(".morphTargetInfluences["+e[l].name+"]",o,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,o=t.length;l<o;l++){let c=t[l],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let l in s)a.push(this.CreateFromMorphTargetSequence(l,s[l],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function _0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Pr;case"vector":case"vector2":case"vector3":case"vector4":return as;case"color":return qa;case"quaternion":return rs;case"bool":case"boolean":return Ui;case"string":return Fi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function v0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=_0(i.type);if(i.times===void 0){let n=[],s=[];m0(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),ya(i.settings)&&(e.settings={inTangents:ts(i.settings.inTangents,Float32Array),outTangents:ts(i.settings.outTangents,Float32Array)}),e}var Ll=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},np=new Ll,Nl=class{constructor(t){this.manager=t!==void 0?t:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ya=class extends Be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Za=class extends Ya{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Kh=new Bt,od=new L,ld=new L,Dl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;od.setFromMatrixPosition(t.matrixWorld),e.position.copy(od),ld.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ld),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Kh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Kh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===xr||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Kh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},rl=new L,al=new fn,fi=new L,Ka=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(rl,al,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,al,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(rl,al,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,al,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qi=new L,cd=new It,hd=new It,un=class extends Ka{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vl*2*Math.atan(Math.tan(yh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,cd,hd),e.subVectors(hd,cd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ja=class extends Ka{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jh=class extends Dl{constructor(){super(new Ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$a=class extends Ya{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new jh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var fr=-90,dr=1,Ir=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(fr,dr,t,e);s.layers=this.layers,this.add(s);let r=new un(fr,dr,t,e);r.layers=this.layers,this.add(r);let a=new un(fr,dr,t,e);a.layers=this.layers,this.add(a);let l=new un(fr,dr,t,e);l.layers=this.layers,this.add(l);let o=new un(fr,dr,t,e);o.layers=this.layers,this.add(o);let c=new un(fr,dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ul=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fl=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,a;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,s=this.valueSize,r=t*s+s,a=this.cumulativeWeight;if(a===0){for(let l=0;l!==s;++l)n[r+l]=n[l];a=e}else{a+=e;let l=e/a;this._mixBufferRegion(n,r,0,l,s)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,l=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let o=e*this._origIndex;this._mixBufferRegion(n,s,o,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let o=e,c=e+e;o!==c;++o)if(n[o]!==n[o+e]){l.setValue(n,s);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,a=s;r!==a;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,s){fn.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){let a=this._workIndex*r;fn.multiplyQuaternionsFlat(t,a,t,e,t,n),fn.slerpFlat(t,e,t,e,t,a,s)}_lerp(t,e,n,s,r){let a=1-s;for(let l=0;l!==r;++l){let o=e+l;t[o]=t[o]*a+t[n+l]*s}}_lerpAdditive(t,e,n,s,r){for(let a=0;a!==r;++a){let l=e+a;t[l]=t[l]+t[n+a]*s}}},Cu="\\[\\]\\.:\\/",y0=new RegExp("["+Cu+"]","g"),Pu="[^"+Cu+"]",M0="[^"+Cu.replace("\\.","")+"]",b0=/((?:WC+[\/:])*)/.source.replace("WC",Pu),S0=/(WCOD+)?/.source.replace("WCOD",M0),w0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),T0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),E0=new RegExp("^"+b0+S0+w0+T0+"$"),A0=["material","materials","bones","map"],ol=["__proto__","constructor","prototype"],Qh=class{constructor(t,e,n){let s=n||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(y0,"")}static parseTrackName(t){let e=E0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);A0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(ol.includes(n)||ol.includes(e.objectIndex)||ol.includes(s)||ol.includes(r)){Lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Qh;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ol=class{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;let r=e.tracks,a=r.length,l=new Array(a),o={endingStart:Es,endingEnd:Es};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);l[c]=h,h.settings=o}this._interpolantSettings=o,this._interpolants=l,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=wc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let s=this._clip.duration,r=t._clip.duration,a=r/s,l=s/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(l,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let s=this._mixer,r=s.time,a=this.timeScale,l=this._timeScaleInterpolant;l===null&&(l=s._lendControlInterpolant(),this._timeScaleInterpolant=l);let o=l.parameterPositions,c=l.sampleValues;return o[0]=r,o[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let o=(t-r)*n;o<0||n===0?e=0:(this._startTime=null,e=n*o)}e*=this._updateTimeScale(t);let a=this._updateTime(e),l=this._updateWeight(t);if(l>0){let o=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Od:for(let h=0,u=o.length;h!==u;++h)o[h].evaluate(a),c[h].accumulateAdditive(l);break;case Tc:default:for(let h=0,u=o.length;h!==u;++h)o[h].evaluate(a),c[h].accumulate(s,l)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,s=this.time+t,r=this._loopCount,a=n===Fd;if(t===0)return r===-1?s:a&&(r&1)===1?e-s:s;if(n===Sc){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=e||s<0){let l=Math.floor(s/e);s-=e*l,r+=Math.abs(l);let o=this.repetitions-r;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(o===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:l})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=As,s.endingEnd=As):(t?s.endingStart=this.zeroSlopeAtStart?As:Es:s.endingStart=ba,e?s.endingEnd=this.zeroSlopeAtEnd?As:Es:s.endingEnd=ba),s.endingStart!==r||s.endingEnd!==a){let l=this._interpolants;for(let o=0,c=l.length;o!==c;++o)l[o]._cachedIndex=0}}_scheduleFading(t,e,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let l=a.parameterPositions,o=a.sampleValues;return l[0]=r,o[0]=e,l[1]=r+t,o[1]=n,this}},R0=new Float32Array(1),ja=class extends ei{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,a=t._propertyBindings,l=t._interpolants,o=n.uuid,c=this._bindingsByRootAndName,h=c.get(o);h===void 0&&(h=new Map,c.set(o,h));for(let u=0;u!==r;++u){let f=s[u],d=f.name,p=h.get(d);if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,o,d));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;p=new Fl(fe.create(n,d,x),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,o,d),a[u]=p}l[u].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let s=this._actions,r=this._actionsByClip,a=r.get(e);if(a===void 0)a={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,a);else{let l=a.knownActions;t._byClipCacheIndex=l.length,l.push(t)}t._cacheIndex=s.length,s.push(t),a.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,l=a.get(r),o=l.knownActions,c=o[o.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,o[h]=c,o.pop(),t._byClipCacheIndex=null;let u=l.actionByRoot,f=(t._localRoot||this._root).uuid;u.delete(f),o.length===0&&a.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(e);a===void 0&&(a=new Map,s.set(e,a)),a.set(n,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,l=a.get(s),o=e[e.length-1],c=t._cacheIndex;o._cacheIndex=c,e[c]=o,e.pop(),l.delete(r),l.size===0&&a.delete(s)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Xa(new Float32Array(2),new Float32Array(2),1,R0),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let s=e||this._root,r=s.uuid,a=typeof t=="string"?Ps.findByName(s,t):t,l=a!==null?a.uuid:t,o=this._actionsByClip.get(l),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Tc),o!==void 0){let u=o.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=o.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Ol(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,l,r),h}existingAction(t,e){let n=e||this._root,s=n.uuid,r=typeof t=="string"?Ps.findByName(n,t):t,a=r?r.uuid:t,l=this._actionsByClip.get(a);return l!==void 0&&l.actionByRoot.get(s)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(s,t,r,a);let l=this._bindings,o=this._nActiveBindings;for(let c=0;c!==o;++c)l[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let l=0,o=a.length;l!==o;++l){let c=a[l];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a of n.values()){let l=a.actionByRoot.get(e);l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s.get(e);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var tu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Iu(i,t,e,n){let s=C0(n);switch(e){case vu:return i*t;case Vl:return i*t/s.components*s.byteLength;case Wl:return i*t/s.components*s.byteLength;case ls:return i*t*2/s.components*s.byteLength;case Xl:return i*t*2/s.components*s.byteLength;case yu:return i*t*3/s.components*s.byteLength;case en:return i*t*4/s.components*s.byteLength;case ql:return i*t*4/s.components*s.byteLength;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zl:case Jl:return Math.max(i,16)*Math.max(t,8)/4;case Yl:case Kl:return Math.max(i,8)*Math.max(t,8)/2;case $l:case jl:case tc:case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ql:case ro:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xc:case _c:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yc:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ao:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function C0(i){switch(i){case gn:case mu:return{byteLength:1,components:1};case Dr:case gu:case si:return{byteLength:2,components:1};case Hl:case Gl:return{byteLength:2,components:4};case ii:case kl:case tn:return{byteLength:4,components:1};case xu:case _u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function I0(i){let t=new WeakMap;function e(o,c){let h=o.array,u=o.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),o.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,o),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let x=f[d],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var L0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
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
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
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
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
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
#endif`,H0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X0=`#ifdef USE_IRIDESCENCE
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
#endif`,q0=`#ifdef USE_BUMPMAP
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eg=`#define PI 3.141592653589793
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
} // validated`,ng=`vec3 transformedNormal = objectNormal;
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
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,og="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_g=`#ifdef USE_GRADIENTMAP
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
}`,vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sg=`#ifdef USE_ANISOTROPY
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rg=`PhysicalMaterial material;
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
#endif`,Cg=`uniform sampler2D dfgLUT;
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
}`,Pg=`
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hg=`#if defined( USE_POINTS_UV )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xg=`#if defined( USE_MORPHCOLORS )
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
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t1=`#ifdef USE_NORMALMAP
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
#endif`,e1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g1=`float getShadowMask() {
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
}`,x1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,v1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,M1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L1=`uniform sampler2D t2D;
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`uniform float backgroundBlurriness;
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`#include <common>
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
}`,B1=`#if DEPTH_PACKING == 3200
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
}`,z1=`#define DISTANCE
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
}`,k1=`#define DISTANCE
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`uniform float scale;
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#include <common>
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
}`,q1=`uniform vec3 diffuse;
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
}`,Y1=`#define LAMBERT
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
}`,Z1=`#define LAMBERT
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
}`,K1=`#define MATCAP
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
}`,J1=`#define MATCAP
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
}`,$1=`#define NORMAL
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
}`,j1=`#define NORMAL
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
}`,Q1=`#define PHONG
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
}`,tx=`#define PHONG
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
}`,ex=`#define STANDARD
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
}`,nx=`#define STANDARD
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
}`,ix=`#define TOON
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
}`,sx=`#define TOON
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
}`,rx=`uniform float size;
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
}`,ax=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,lx=`uniform vec3 color;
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
}`,cx=`uniform float rotation;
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
}`,hx=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:L0,alphahash_pars_fragment:N0,alphamap_fragment:D0,alphamap_pars_fragment:U0,alphatest_fragment:F0,alphatest_pars_fragment:O0,aomap_fragment:B0,aomap_pars_fragment:z0,batching_pars_vertex:k0,batching_vertex:H0,begin_vertex:G0,beginnormal_vertex:V0,bsdfs:W0,iridescence_fragment:X0,bumpmap_pars_fragment:q0,clipping_planes_fragment:Y0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:J0,color_fragment:$0,color_pars_fragment:j0,color_pars_vertex:Q0,color_vertex:tg,common:eg,defaultnormal_vertex:ng,displacementmap_pars_vertex:ig,displacementmap_vertex:sg,emissivemap_fragment:rg,emissivemap_pars_fragment:ag,colorspace_fragment:og,colorspace_pars_fragment:lg,envmap_fragment:cg,envmap_common_pars_fragment:hg,envmap_pars_fragment:ug,envmap_pars_vertex:fg,envmap_physical_pars_fragment:Sg,envmap_vertex:dg,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:xg,gradientmap_pars_fragment:_g,lightmap_pars_fragment:vg,lights_lambert_fragment:yg,lights_lambert_pars_fragment:Mg,lights_pars_begin:bg,lights_toon_fragment:wg,lights_toon_pars_fragment:Tg,lights_phong_fragment:Eg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Rg,lights_physical_pars_fragment:Cg,lights_fragment_begin:Pg,lights_fragment_maps:Ig,lights_fragment_end:Lg,lightprobes_pars_fragment:Ng,logdepthbuf_fragment:Dg,logdepthbuf_pars_fragment:Ug,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Og,map_fragment:Bg,map_pars_fragment:zg,map_particle_fragment:kg,map_particle_pars_fragment:Hg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Wg,morphcolor_vertex:Xg,morphnormal_vertex:qg,morphtarget_pars_vertex:Yg,morphtarget_vertex:Zg,normal_fragment_begin:Kg,normal_fragment_maps:Jg,normal_pars_fragment:$g,normal_pars_vertex:jg,normal_vertex:Qg,normalmap_pars_fragment:t1,clearcoat_normal_fragment_begin:e1,clearcoat_normal_fragment_maps:n1,clearcoat_pars_fragment:i1,iridescence_pars_fragment:s1,opaque_fragment:r1,packing:a1,premultiplied_alpha_fragment:o1,project_vertex:l1,dithering_fragment:c1,dithering_pars_fragment:h1,roughnessmap_fragment:u1,roughnessmap_pars_fragment:f1,shadowmap_pars_fragment:d1,shadowmap_pars_vertex:p1,shadowmap_vertex:m1,shadowmask_pars_fragment:g1,skinbase_vertex:x1,skinning_pars_vertex:_1,skinning_vertex:v1,skinnormal_vertex:y1,specularmap_fragment:M1,specularmap_pars_fragment:b1,tonemapping_fragment:S1,tonemapping_pars_fragment:w1,transmission_fragment:T1,transmission_pars_fragment:E1,uv_pars_fragment:A1,uv_pars_vertex:R1,uv_vertex:C1,worldpos_vertex:P1,background_vert:I1,background_frag:L1,backgroundCube_vert:N1,backgroundCube_frag:D1,cube_vert:U1,cube_frag:F1,depth_vert:O1,depth_frag:B1,distance_vert:z1,distance_frag:k1,equirect_vert:H1,equirect_frag:G1,linedashed_vert:V1,linedashed_frag:W1,meshbasic_vert:X1,meshbasic_frag:q1,meshlambert_vert:Y1,meshlambert_frag:Z1,meshmatcap_vert:K1,meshmatcap_frag:J1,meshnormal_vert:$1,meshnormal_frag:j1,meshphong_vert:Q1,meshphong_frag:tx,meshphysical_vert:ex,meshphysical_frag:nx,meshtoon_vert:ix,meshtoon_frag:sx,points_vert:rx,points_frag:ax,shadow_vert:ox,shadow_frag:lx,sprite_vert:cx,sprite_frag:hx},ho=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ar(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Ls});r.uniforms.tEquirect.value=e;let a=new he(s,r),l=e.minFilter;return e.minFilter===Bi&&(e.minFilter=Ve),new Ir(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Pc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ir(1,10,null),this._boxMesh=new he(new Ar(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Oi||t.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ic(i,t,e){return new ho(i,{minFilter:Bi,generateMipmaps:t,type:si,colorSpace:Sa,depthBuffer:e})}function Or(i,t,e){return new Bn({name:i,uniforms:t,vertexShader:Wt.cube_vert,fragmentShader:e,side:Xe,blending:Ls,depthTest:!1,depthWrite:!1})}function ip(i){return Or(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sp(i){return Or(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ux=256,rp=256,fx=512,Du=class{constructor(t){this._cubeMapGenerator=new Pc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ec(6/r),16),ux),l=Math.min(2*a,rp),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ic(a,!1,!1),n.texture.minFilter=Ve);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=dx());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Oi||t.mapping===os?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ec(s),rp),fx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ic(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function dx(){return Or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ft={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Mi={basic:{uniforms:nn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:nn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:nn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:nn([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:nn([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new At(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:nn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:nn([ft.points,ft.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:nn([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:nn([ft.common,ft.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:nn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:nn([ft.sprite,ft.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:nn([ft.common,ft.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:nn([ft.lights,ft.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Mi.physical={uniforms:nn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Rc={r:0,b:0,g:0},px=new Bt,Tp=new Ot;Tp.set(-1,0,0,0,1,0,0,0,1);function mx(i,t,e,n,s,r){let a=new At(0),l=s===!0?0:1,o,c,h=null,u=0,f=null,d=new WeakMap,p=null;function x(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let _=T.mapping;(_===Oi||_===os||_===Ds||_===to)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(E):T=t.get(T)}return T}function m(E){let T=E.background,_=d.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(E,_));let M=E.backgroundBlurriness;if(_.texture!==T||_.version!==T.pmremVersion||_.blurriness!==M){let P=T.image;if(!(P&&(T.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Du(i)),_.renderTarget=p.fromTexture(T,M,_.renderTarget),_.texture!==T&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),T.addEventListener("dispose",_.onTextureDispose),_.texture=T),_.version=T.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function g(E){let T=!1,_=x(E);_===null?w(a,l):_&&_.isColor&&(w(_,1),T=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,T){let _=x(T);_&&_.isCubeTexture?(c===void 0&&(c=new he(new Ar(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Fs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(px.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tp),c.material.toneMapped=jt.getTransfer(_.colorSpace)!==re,(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(o===void 0&&(o=new he(new Rr(2,2),new Bn({name:"BackgroundMaterial",uniforms:Fs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=_,o.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,o.material.toneMapped=jt.getTransfer(_.colorSpace)!==re,_.matrixAutoUpdate===!0&&_.updateMatrix(),o.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function w(E,T){E.getRGB(Rc,Ru(i)),e.buffers.color.setClear(Rc.r,Rc.g,Rc.b,T,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),l=T,w(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,w(a,l)},render:g,addToRenderList:v,dispose:S}}function gx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function l(U,z,D,k,V){let J=!1,G=u(U,k,D,z);r!==G&&(r=G,c(r.object)),J=d(U,k,D,V),J&&p(U,k,D,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,S(U,z,D,k),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function o(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,z,D,k){let V=k.wireframe===!0,J=n[z.id];J===void 0&&(J={},n[z.id]=J);let G=U.isInstancedMesh===!0?U.id:0,$=J[G];$===void 0&&($={},J[G]=$);let W=$[D.id];W===void 0&&(W={},$[D.id]=W);let j=W[V];return j===void 0&&(j=f(o()),W[V]=j),j}function f(U){let z=[],D=[],k=[];for(let V=0;V<e;V++)z[V]=0,D[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:D,attributeDivisors:k,object:U,attributes:{},index:null}}function d(U,z,D,k){let V=r.attributes,J=z.attributes,G=0,$=D.getAttributes();for(let W in $)if($[W].location>=0){let xt=V[W],_t=J[W];if(_t===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(_t=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(_t=U.instanceColor)),xt===void 0||xt.attribute!==_t||_t&&xt.data!==_t.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function p(U,z,D,k){let V={},J=z.attributes,G=0,$=D.getAttributes();for(let W in $)if($[W].location>=0){let xt=J[W];xt===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(xt=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(xt=U.instanceColor));let _t={};_t.attribute=xt,xt&&xt.data&&(_t.data=xt.data),V[W]=_t,G++}r.attributes=V,r.attributesNum=G,r.index=k}function x(){let U=r.newAttributes;for(let z=0,D=U.length;z<D;z++)U[z]=0}function m(U){g(U,0)}function g(U,z){let D=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;D[U]=1,k[U]===0&&(i.enableVertexAttribArray(U),k[U]=1),V[U]!==z&&(i.vertexAttribDivisor(U,z),V[U]=z)}function v(){let U=r.newAttributes,z=r.enabledAttributes;for(let D=0,k=z.length;D<k;D++)z[D]!==U[D]&&(i.disableVertexAttribArray(D),z[D]=0)}function w(U,z,D,k,V,J,G){G===!0?i.vertexAttribIPointer(U,z,D,V,J):i.vertexAttribPointer(U,z,D,k,V,J)}function S(U,z,D,k){x();let V=k.attributes,J=D.getAttributes(),G=z.defaultAttributeValues;for(let $ in J){let W=J[$];if(W.location>=0){let j=V[$];if(j===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(j=U.instanceColor)),j!==void 0){let xt=j.normalized,_t=j.itemSize,Zt=t.get(j);if(Zt===void 0)continue;let Z=Zt.buffer,dt=Zt.type,yt=Zt.bytesPerElement,Pt=dt===i.INT||dt===i.UNSIGNED_INT||j.gpuType===kl;if(j.isInterleavedBufferAttribute){let pt=j.data,Ht=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,Re=j.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Nt=0;Nt<W.locationSize;Nt++)g(W.location+Nt,pt.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Nt=0;Nt<W.locationSize;Nt++)m(W.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Nt=0;Nt<W.locationSize;Nt++)w(W.location+Nt,_t/W.locationSize,dt,xt,Ht*yt,(Re+_t/W.locationSize*Nt)*yt,Pt)}else{if(j.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)g(W.location+pt,j.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pt=0;pt<W.locationSize;pt++)m(W.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let pt=0;pt<W.locationSize;pt++)w(W.location+pt,_t/W.locationSize,dt,xt,_t*yt,_t/W.locationSize*pt*yt,Pt)}}else if(G!==void 0){let xt=G[$];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(W.location,xt);break;case 3:i.vertexAttrib3fv(W.location,xt);break;case 4:i.vertexAttrib4fv(W.location,xt);break;default:i.vertexAttrib1fv(W.location,xt)}}}}v()}function E(){P();for(let U in n){let z=n[U];for(let D in z){let k=z[D];for(let V in k){let J=k[V];for(let G in J)h(J[G].object),delete J[G];delete k[V]}}delete n[U]}}function T(U){if(n[U.id]===void 0)return;let z=n[U.id];for(let D in z){let k=z[D];for(let V in k){let J=k[V];for(let G in J)h(J[G].object),delete J[G];delete k[V]}}delete n[U.id]}function _(U){for(let z in n){let D=n[z];for(let k in D){let V=D[k];if(V[U.id]===void 0)continue;let J=V[U.id];for(let G in J)h(J[G].object),delete J[G];delete V[U.id]}}}function M(U){for(let z in n){let D=n[z],k=U.isInstancedMesh===!0?U.id:0,V=D[k];if(V!==void 0){for(let J in V){let G=V[J];for(let $ in G)h(G[$].object),delete G[$];delete V[J]}delete D[k],Object.keys(D).length===0&&delete n[z]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function xx(i,t,e){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function _x(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==en&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let M=_===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==gn&&_!==tn&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(Ct("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:S,maxSamples:E,samples:T}}function vx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ti,l=new Ot,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,w=v*4,S=g.clippingState||null;o.value=S,S=h(p,f,w,d);for(let E=0;E!==w;++E)S[E]=e[E];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=o.value,p!==!0||m===null){let g=d+x*4,v=f.matrixWorldInverse;l.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,S=d;w!==x;++w,S+=4)a.copy(u[w]).applyMatrix4(v,l),a.normal.toArray(m,S),m[S+3]=a.constant}o.value=m,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ap=256,yx=3,Mx=20,Ep=256,Ap=16,bx=3,Sx=new L,wx=new At,Fr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=Sx}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,f=o.autoClearColor,d=o.autoClearDepth,p=o.autoClearStencil,x=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(t.background=o.getClearColor(wx));let m=new Ir(n,s,h);return m.position.copy(l),m.update(o,t),o.autoClear=u,o.autoClearColor=f,o.autoClearDepth=d,o.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ap,Ec(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===os?this._setSize(t.image.length===0?ap:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ic(t,!1,!1),n=Math.log2(t)-yx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ic(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tx(),this._integrationMaterial=Ex());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ap);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-bx)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(Ep*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ax());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Tx(){return Or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ep}u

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
	`)}function Ex(){return Or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ap}},`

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
	`)}function Ax(){return Or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mx}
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
	`)}function Rx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ds||d===to)if(t.has(f)){let p=t.get(f).texture;return l(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new ho(p.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),l(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ds||d===to,x=d===Oi||d===os;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Fr(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||x&&v&&o(v)?(n===null&&(n=new Fr(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function l(f,d){return d===Ds?f.mapping=Oi:d===to&&(f.mapping=os),f}function o(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Cx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fn("WebGLRenderer: "+n+" extension not supported."),s}}}function Px(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){o(p.target)}function o(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,w=m.count>=65535?Pa:Ca,S=new w(Math.ceil(v/3)*6,1),E=S.array;if(x!==null){let _=x.array;g=x.version;for(let M=0,P=0;M<v;M+=3){let R=_[M+0],U=_[M+1],z=_[M+2];E[P++]=R,E[P++]=U,E[P++]=U,E[P++]=z,E[P++]=z,E[P++]=R}}else{g=m.version;for(let _=0,M=0;_<v;_+=3){let P=_+0,R=_+1,U=_+2;E[M++]=P,E[M++]=R,E[M++]=R,E[M++]=U,E[M++]=U,E[M++]=P}}S.version=g;let T=r.get(p);T&&t.remove(T),r.set(p,S)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&o(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Ix(i,t,e){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function o(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function Lx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Nx(i,t,e){let n=new WeakMap,s=new ne;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let P=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let S=l.attributes.position.count*w,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*E*4*u),_=new Rs(T,S,E,u);_.type=tn,_.needsUpdate=!0;let M=w*4;for(let R=0;R<u;R++){let U=m[R],z=g[R],D=v[R],k=S*E*4*R;for(let V=0;V<U.count;V++){let J=V*M;d===!0&&(s.fromBufferAttribute(U,V),T[k+J+0]=s.x,T[k+J+1]=s.y,T[k+J+2]=s.z,T[k+J+3]=0),p===!0&&(s.fromBufferAttribute(z,V),T[k+J+4]=s.x,T[k+J+5]=s.y,T[k+J+6]=s.z,T[k+J+7]=0),x===!0&&(s.fromBufferAttribute(D,V),T[k+J+8]=s.x,T[k+J+9]=s.y,T[k+J+10]=s.z,T[k+J+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new It(S,E)},n.set(l,f),l.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=l.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Dx(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var Ux={[ou]:"LINEAR_TONE_MAPPING",[lu]:"REINHARD_TONE_MAPPING",[cu]:"CINEON_TONE_MAPPING",[Qa]:"ACES_FILMIC_TONE_MAPPING",[uu]:"AGX_TONE_MAPPING",[fu]:"NEUTRAL_TONE_MAPPING",[hu]:"CUSTOM_TONE_MAPPING"};function Fx(i,t,e,n,s,r){let a=new Sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new Ee;h.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ae([0,2,0,0,2,0],2));let u=new El({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new he(h,u),d=new Ja(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,w=[],S=!1,E=performance.now();this.setSize=function(T,_){a.setSize(T,_),l!==null&&l.setSize(T,_),o!==null&&o.setSize(T,_);for(let M=0;M<w.length;M++){let P=w[M];P.setSize&&P.setSize(T,_)}},this.setEffects=function(T){w=T,S=w.length>0&&w[0].isRenderPass===!0;let _=a.width,M=a.height;w.length>0&&l===null&&(l=new Sn(_,M,{type:si,depthBuffer:!1,stencilBuffer:!1}),o=new Sn(_,M,{type:si,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Di(_,M),r===!0&&(c.format=vi,c.type=Us)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<w.length;R++){let U=w[R];U.setSize&&U.setSize(_,M),P&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(T,_){if(m||T.toneMapping===_i&&w.length===0)return!1;if(v=_,_!==null){let M=_.width,P=_.height;(a.width!==M||a.height!==P)&&this.setSize(M,P)}return S===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=_i,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=g,m=!0;let _=performance.now(),M=(_-E)/1e3;E=_;let P=a,R=l;for(let U=0;U<w.length;U++){let z=w[U];z.enabled!==!1&&(z.render(T,R,P,M),z.needsSwap!==!1&&(P=R,R=R===l?o:l))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,u.defines={},jt.getTransfer(p)===re&&(u.defines.SRGB_TRANSFER="");let U=Ux[x];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,T.setRenderTarget(v),T.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Rp=new We,Cp=new Di(1,1),Pp=new Ba(1),Ip=new Rs,Lp=new bl,Np=new Fa,op=[],lp=[],cp=new Float32Array(16),hp=new Float32Array(9),up=new Float32Array(4);function Br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=op[s];if(r===void 0&&(r=new Float32Array(s),op[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Nc(i,t){let e=lp[t];e===void 0&&(e=new Int32Array(t),lp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function Hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;up.set(n),i.uniformMatrix2fv(this.addr,!1,up),Ue(e,n)}}function Gx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;hp.set(n),i.uniformMatrix3fv(this.addr,!1,hp),Ue(e,n)}}function Vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;cp.set(n),i.uniformMatrix4fv(this.addr,!1,cp),Ue(e,n)}}function Wx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function Zx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function Dc(i){return i.version===0&&(i.compareFunction=wu,i.needsUpdate=!0),i}function jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Dc(Cp):r=Rp,e.setTexture2D(t||r,s)}function Qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lp,s)}function t_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Dc(Pp):r=Np,e.setTextureCube(t||r,s)}function e_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ip,s)}function n_(i){switch(i){case 5126:return Ox;case 35664:return Bx;case 35665:return zx;case 35666:return kx;case 35674:return Hx;case 35675:return Gx;case 35676:return Vx;case 5124:case 35670:return Wx;case 35667:case 35671:return Xx;case 35668:case 35672:return qx;case 35669:case 35673:return Yx;case 5125:return Zx;case 36294:return Kx;case 36295:return Jx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return e_}}function i_(i,t){i.uniform1fv(this.addr,t)}function s_(i,t){let e=Br(t,this.size,2);i.uniform2fv(this.addr,e)}function r_(i,t){let e=Br(t,this.size,3);i.uniform3fv(this.addr,e)}function a_(i,t){let e=Br(t,this.size,4);i.uniform4fv(this.addr,e)}function o_(i,t){let e=Br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function l_(i,t){let e=Br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function c_(i,t){let e=Br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function h_(i,t){i.uniform1iv(this.addr,t)}function u_(i,t){i.uniform2iv(this.addr,t)}function f_(i,t){i.uniform3iv(this.addr,t)}function d_(i,t){i.uniform4iv(this.addr,t)}function p_(i,t){i.uniform1uiv(this.addr,t)}function m_(i,t){i.uniform2uiv(this.addr,t)}function g_(i,t){i.uniform3uiv(this.addr,t)}function x_(i,t){i.uniform4uiv(this.addr,t)}function __(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Dc(Cp):a=Rp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function v_(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Lp,r[a])}function y_(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Dc(Pp):a=Np;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function M_(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ip,r[a])}function b_(i){switch(i){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return a_;case 35674:return o_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return f_;case 35669:case 35673:return d_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return M_}}var Uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=n_(e.type)}},Fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b_(e.type)}},Ou=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Lu=/(\w+)(\])?(\[|\.)?/g;function fp(i,t){i.seq.push(t),i.map[t.id]=t}function S_(i,t,e){let n=i.name,s=n.length;for(Lu.lastIndex=0;;){let r=Lu.exec(n),a=Lu.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){fp(e,c===void 0?new Uu(l,i,t):new Fu(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new Ou(l),fp(e,u)),e=u}}}var Ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);S_(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function dp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var w_=37297,T_=0;function E_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var pp=new Ot;function A_(i){jt._getMatrix(pp,jt.workingColorSpace,i);let t=`mat3( ${pp.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case wa:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Ct("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+E_(i.getShaderSource(t),l)}else return r}function R_(i,t){let e=A_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var C_={[ou]:"Linear",[lu]:"Reinhard",[cu]:"Cineon",[Qa]:"ACESFilmic",[uu]:"AgX",[fu]:"Neutral",[hu]:"Custom"};function P_(i,t){let e=C_[t];return e===void 0?(Ct("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cc=new L;function I_(){jt.getLuminanceCoefficients(Cc);let i=Cc.x.toFixed(4),t=Cc.y.toFixed(4),e=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function N_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function co(i){return i!==""}function gp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var U_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bu(i){return i.replace(U_,F_)}function F_(i,t){let e=Wt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bu(e)}var O_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(i){return i.replace(O_,B_)}function B_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var z_={[Is]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function k_(i){return z_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H_={[os]:"ENVMAP_MODE_REFRACTION"};function G_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":H_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var V_={[Bl]:"ENVMAP_BLENDING_MULTIPLY",[Ld]:"ENVMAP_BLENDING_MIX",[Nd]:"ENVMAP_BLENDING_ADD"};function W_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":V_[i.combine]||"ENVMAP_BLENDING_NONE"}function X_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=k_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=G_(e),u=W_(e),f=L_(e),d=N_(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(co).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(co).join(`
`),m.length>0&&(m+=`
`)):(x=[vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),m=[vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Wt.tonemapping_pars_fragment:"",e.toneMapping!==_i?P_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,R_("linearToOutputTexel",e.outputColorSpace),I_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(co).join(`
`)),a=Bu(a),a=gp(a,e),a=xp(a,e),l=Bu(l),l=gp(l,e),l=xp(l,e),a=_p(a),l=_p(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,w=g+m+l,S=dp(s,s.VERTEX_SHADER,v),E=dp(s,s.FRAGMENT_SHADER,w);s.attachShader(p,S),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(E)||"",k=U.trim(),V=z.trim(),J=D.trim(),G=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,E);else{let W=mp(s,S,"vertex"),j=mp(s,E,"fragment");Lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+W+`
`+j)}else k!==""?Ct("WebGLProgram: Program Info Log:",k):(V===""||J==="")&&($=!1);$&&(R.diagnostics={runnable:G,programLog:k,vertexShader:{log:V,prefix:x},fragmentShader:{log:J,prefix:m}})}s.deleteShader(S),s.deleteShader(E),_=new Ur(s,p),M=D_(s,p)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,w_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=E,this}var q_=0,zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ku(t),e.set(t,n)),n}},ku=class{constructor(t){this.id=q_++,this.code=t,this.usedTimes=0}};function Y_(i){return i===ls||i===ro||i===ao}function Z_(i,t,e,n,s,r){let a=new Aa,l=new zu,o=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return o.add(_),_===0?"uv":`uv${_}`}function p(_,M,P,R,U,z){let D=R.fog,k=U.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=t.get(_.envMap||V,J),$=f[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&Ct("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let j=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,xt=j!==void 0?j.length:0,_t=0;k.morphAttributes.position!==void 0&&(_t=1),k.morphAttributes.normal!==void 0&&(_t=2),k.morphAttributes.color!==void 0&&(_t=3);let Zt,Z,dt,yt;if($){let ut=Mi[$];Zt=ut.vertexShader,Z=ut.fragmentShader}else{Zt=_.vertexShader,Z=_.fragmentShader;let ut=l.getVertexShaderStage(_),Vt=l.getFragmentShaderStage(_);l.update(_,ut,Vt),dt=ut.id,yt=Vt.id}let Pt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Ht=U.isInstancedMesh===!0,Re=U.isBatchedMesh===!0,Nt=!!_.map,le=!!_.matcap,pe=!!G,Jt=pe&&G.isPMREMTexture===!0,He=!!_.aoMap,Se=!!_.lightMap,Pn=!!_.bumpMap&&_.wireframe===!1,me=!!_.normalMap,Yn=!!_.displacementMap,Ge=!!_.emissiveMap,yn=!!_.metalnessMap,In=!!_.roughnessMap,Ln=_.anisotropy>0,N=_.clearcoat>0,Nn=_.diffuseRoughness>0,ge=_.dispersion>0,xe=_.retroreflectivity>0,rt=_.iridescence>0,Le=_.sheen>0,Dt=_.transmission>0,kt=Ln&&!!_.anisotropyMap,A=N&&!!_.clearcoatMap,y=N&&!!_.clearcoatNormalMap,F=N&&!!_.clearcoatRoughnessMap,Q=Nn&&!!_.diffuseRoughnessMap,K=rt&&!!_.iridescenceMap,it=rt&&!!_.iridescenceThicknessMap,at=Le&&!!_.sheenColorMap,q=Le&&!!_.sheenRoughnessMap,Y=!!_.specularMap,st=!!_.specularColorMap,vt=!!_.specularIntensityMap,C=Dt&&!!_.transmissionMap,X=Dt&&!!_.thicknessMap,tt=!!_.gradientMap,nt=!!_.alphaMap,ct=_.alphaTest>0,ht=!!_.alphaHash,Ut=!!_.extensions,et=_i;_.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(et=i.toneMapping);let Gt=Jt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Tt={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:Zt,fragmentShader:Z,defines:_.defines,customVertexShaderID:dt,customFragmentShaderID:yt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:Re,batchingColor:Re&&U._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&U.instanceColor!==null,instancingMorph:Ht&&U.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Nt,matcap:le,envMap:pe,envMapMode:pe&&G.mapping,envMapPMREM:Jt,envMapMaxLod:Jt?Gt.length-1:null,envMapSize:Jt?Gt[0].width:null,aoMap:He,lightMap:Se,bumpMap:Pn,normalMap:me,displacementMap:Yn,emissiveMap:Ge,normalMapObjectSpace:me&&_.normalMapType===zd,normalMapTangentSpace:me&&_.normalMapType===oo,packedNormalMap:me&&_.normalMapType===oo&&Y_(_.normalMap.format),metalnessMap:yn,roughnessMap:In,anisotropy:Ln,anisotropyMap:kt,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:F,diffuseRoughness:Nn,diffuseRoughnessMap:Q,dispersion:ge,retroreflection:xe,iridescence:rt,iridescenceMap:K,iridescenceThicknessMap:it,sheen:Le,sheenColorMap:at,sheenRoughnessMap:q,specularMap:Y,specularColorMap:st,specularIntensityMap:vt,transmission:Dt,transmissionMap:C,thicknessMap:X,gradientMap:tt,opaque:_.transparent===!1&&_.blending===Nr&&_.alphaToCoverage===!1,alphaMap:nt,alphaTest:ct,alphaHash:ht,combine:_.combine,mapUv:Nt&&d(_.map.channel),aoMapUv:He&&d(_.aoMap.channel),lightMapUv:Se&&d(_.lightMap.channel),bumpMapUv:Pn&&d(_.bumpMap.channel),normalMapUv:me&&d(_.normalMap.channel),displacementMapUv:Yn&&d(_.displacementMap.channel),emissiveMapUv:Ge&&d(_.emissiveMap.channel),metalnessMapUv:yn&&d(_.metalnessMap.channel),roughnessMapUv:In&&d(_.roughnessMap.channel),anisotropyMapUv:kt&&d(_.anisotropyMap.channel),clearcoatMapUv:A&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:it&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:at&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:q&&d(_.sheenRoughnessMap.channel),specularMapUv:Y&&d(_.specularMap.channel),specularColorMapUv:st&&d(_.specularColorMap.channel),specularIntensityMapUv:vt&&d(_.specularIntensityMap.channel),transmissionMapUv:C&&d(_.transmissionMap.channel),thicknessMapUv:X&&d(_.thicknessMap.channel),alphaMapUv:nt&&d(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(me||Ln),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(Nt||nt),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:_t,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Nt&&_.map.isVideoTexture===!0&&jt.getTransfer(_.map.colorSpace)===re,decodeVideoTextureEmissive:Ge&&_.emissiveMap.isVideoTexture===!0&&jt.getTransfer(_.emissiveMap.colorSpace)===re,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===mn,flipSided:_.side===Xe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ut&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&_.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Tt.vertexUv1s=o.has(1),Tt.vertexUv2s=o.has(2),Tt.vertexUv3s=o.has(3),o.clear(),Tt}function x(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)M.push(P),M.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(M,_),g(M,_)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let M=f[_.type],P;if(M){let R=Mi[M];P=tp.clone(R.uniforms)}else P=_.uniforms;return P}function w(_,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new X_(i,M,_,s),c.push(P),h.set(M,P)),P}function S(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){l.remove(_)}function T(){l.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:w,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:T}}function K_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function J_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function yp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,p,x,m,g){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function o(f,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let w=l(f,d,p,x,m,g);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(f,d,p,x,m,g){let v=l(f,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||J_),n.length>1&&n.sort(d||yp),s.length>1&&s.sort(d||yp)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:h}}function $_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Mp,i.set(n,[a])):s>=r.length?(a=new Mp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function j_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new At};break;case"SpotLight":e={position:new L,direction:new L,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Q_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var tv=0;function ev(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nv(i){let t=new j_,e=Q_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new Bt,a=new Bt;function l(c){let h=0,u=0,f=0,d=0,p=0,x=0,m=0,g=0,v=0,w=0,S=0,E=0,T=0,_=0,M=0,P=0;c.sort(ev);for(let U=0,z=c.length;U<z;U++){let D=c[U],k=D.color,V=D.intensity,J=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ls?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*V,u+=k.g*V,f+=k.b*V;else if(D.isSunLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,j=e.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=G;let xt=W.getViewportCount();for(let _t=0;_t<xt;_t++)n.sunShadowMatrix[x+_t]=W.getMatrix(_t),n.sunShadowCascade[x+_t]=W._cascadeData[_t];x+=xt,p++}n.sun[d]=$,d++}else if(D.isDirectionalLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,j=e.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=D.shadow.matrix,E++}n.directional[m]=$,m++}else if(D.isSpotLight){let $=t.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(k).multiplyScalar(V),$.distance=J,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,n.spot[v]=$;let W=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,W.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[v]=W.matrix,D.castShadow){let j=e.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=G,_++}v++}else if(D.isRectAreaLight){let $=t.get(D);$.color.copy(k).multiplyScalar(V),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=$,w++}else if(D.isPointLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){let W=D.shadow,j=e.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=D.shadow.matrix,T++}n.point[g]=$,g++}else if(D.isHemisphereLight){let $=t.get(D);$.skyColor.copy(D.color).multiplyScalar(V),$.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[S]=$,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==w||R.hemiLength!==S||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==T||R.numSpotShadows!==_||R.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=w,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=w,R.hemiLength=S,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=T,R.numSpotShadows=_,R.numSpotMaps=M,n.version=tv++)}function o(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let S=c[v];if(S.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(S.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:l,setupView:o,state:n}}function bp(i){let t=new nv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function o(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function iv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new bp(i),t.set(s,[l])):r>=a.length?(l=new bp(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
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
}`,av=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],ov=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Sp=new Bt,lo=new L,Nu=new L;function lv(i,t,e){let n=new ns,s=new It,r=new It,a=new ne,l=new Cr,o=new Al,c={},h=e.maxTextureSize,u={[xi]:Xe,[Xe]:xi,[mn]:mn},f=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:sv,fragmentShader:rv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ee;p.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new he(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Is;let g=this.type;this.render=function(T,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===dd&&(Ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Is);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ls),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let D=g!==this.type;D&&_.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(V=>V.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,V=T.length;k<V;k++){let J=T[k],G=J.shadow;if(G===void 0){Ct("WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let $=G.getFrameExtents();s.multiply($),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,G.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Lr){if(J.isPointLight){Ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Sn(s.x,s.y,{format:ls,type:si,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),G.map.texture.name=J.name+".shadowMap",G.map.depthTexture=new Di(s.x,s.y,tn),G.map.depthTexture.name=J.name+".shadowMapDepth",G.map.depthTexture.format=pi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ye,G.map.depthTexture.magFilter=ye}else J.isPointLight?(G.map=new ho(s.x),G.map.depthTexture=new Ba(s.x,ii)):(G.map=new Sn(s.x,s.y),G.map.depthTexture=new Di(s.x,s.y,ii)),G.map.depthTexture.name=J.name+".shadowMap",G.map.depthTexture.format=pi,this.type===Is?(G.map.depthTexture.compareFunction=W?Su:bu,G.map.depthTexture.minFilter=Ve,G.map.depthTexture.magFilter=Ve):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ye,G.map.depthTexture.magFilter=ye);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();J.isPointLight!==!0&&G.updateMatrices(J,M);let xt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let _t=0;_t<j;_t++){let Zt=G.getCamera(_t);if(J.isPointLight){let Z=G.camera,dt=G.matrix,yt=J.distance||Z.far;yt!==Z.far&&(Z.far=yt,Z.updateProjectionMatrix()),lo.setFromMatrixPosition(J.matrixWorld),Z.position.copy(lo),Nu.copy(Z.position),Nu.add(av[_t]),Z.up.copy(ov[_t]),Z.lookAt(Nu),Z.updateMatrixWorld(),dt.makeTranslation(-lo.x,-lo.y,-lo.z),Sp.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Sp,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(G.map),i.clear());let Z=G.getViewport(_t);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),z.viewport(a)}n=G.getFrustum(_t),S(_,M,Zt,J,xt,this.type)}G.isPointLightShadow!==!0&&this.type===Lr&&v(G,M),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,R,U)};function v(T,_){let M=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Sn(s.x,s.y,{format:ls,type:si}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,M,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,M,d,x,null)}function w(T,_,M,P){let R=null,U=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)R=U;else if(R=M.isPointLight===!0?o:l,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=R.uuid,D=_.uuid,k=c[z];k===void 0&&(k={},c[z]=k);let V=k[D];V===void 0&&(V=R.clone(),k[D]=V,_.addEventListener("dispose",E)),R=V}if(R.visible=_.visible,R.wireframe=_.wireframe,P===Lr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=i.properties.get(R);z.light=M}return R}function S(T,_,M,P,R,U){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===Lr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let k=t.update(T),V=T.material;if(Array.isArray(V)){let J=k.groups;for(let G=0,$=J.length;G<$;G++){let W=J[G],j=V[W.materialIndex];if(j&&j.visible){let xt=w(T,j,P,U);T.onBeforeShadow(i,T,_,M,k,xt,W),i.renderBufferDirect(M,null,k,xt,T,W),T.onAfterShadow(i,T,_,M,k,xt,W)}}}else if(V.visible){let J=w(T,V,P,U);T.onBeforeShadow(i,T,_,M,k,J,null),i.renderBufferDirect(M,null,k,J,T,null),T.onAfterShadow(i,T,_,M,k,J,null)}}let D=T.children;for(let k=0,V=D.length;k<V;k++)S(D[k],_,M,P,R,U)}function E(T){T.target.removeEventListener("dispose",E);for(let M in c){let P=c[M],R=T.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function cv(i,t){function e(){let C=!1,X=new ne,tt=null,nt=new ne(0,0,0,0);return{setMask:function(ct){tt!==ct&&!C&&(i.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){C=ct},setClear:function(ct,ht,Ut,et,Gt){Gt===!0&&(ct*=et,ht*=et,Ut*=et),X.set(ct,ht,Ut,et),nt.equals(X)===!1&&(i.clearColor(ct,ht,Ut,et),nt.copy(X))},reset:function(){C=!1,tt=null,nt.set(-1,0,0,0)}}}function n(){let C=!1,X=!1,tt=null,nt=null,ct=null;return{setReversed:function(ht){if(X!==ht){let Ut=t.get("EXT_clip_control");ht?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),X=ht;let et=ct;ct=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(ht){ht?pt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(ht){tt!==ht&&!C&&(i.depthMask(ht),tt=ht)},setFunc:function(ht){if(X&&(ht=Kd[ht]),nt!==ht){switch(ht){case hl:i.depthFunc(i.NEVER);break;case ul:i.depthFunc(i.ALWAYS);break;case fl:i.depthFunc(i.LESS);break;case mr:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case ml:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=ht}},setLocked:function(ht){C=ht},setClear:function(ht){ct!==ht&&(ct=ht,X&&(ht=1-ht),i.clearDepth(ht))},reset:function(){C=!1,tt=null,nt=null,ct=null,X=!1}}}function s(){let C=!1,X=null,tt=null,nt=null,ct=null,ht=null,Ut=null,et=null,Gt=null;return{setTest:function(Tt){C||(Tt?pt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(Tt){X!==Tt&&!C&&(i.stencilMask(Tt),X=Tt)},setFunc:function(Tt,ut,Vt){(tt!==Tt||nt!==ut||ct!==Vt)&&(i.stencilFunc(Tt,ut,Vt),tt=Tt,nt=ut,ct=Vt)},setOp:function(Tt,ut,Vt){(ht!==Tt||Ut!==ut||et!==Vt)&&(i.stencilOp(Tt,ut,Vt),ht=Tt,Ut=ut,et=Vt)},setLocked:function(Tt){C=Tt},setClear:function(Tt){Gt!==Tt&&(i.clearStencil(Tt),Gt=Tt)},reset:function(){C=!1,X=null,tt=null,nt=null,ct=null,ht=null,Ut=null,et=null,Gt=null}}}let r=new e,a=new n,l=new s,o={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,w=null,S=null,E=null,T=null,_=null,M=new At(0,0,0),P=0,R=!1,U=null,z=null,D=null,k=null,V=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,$=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=$>=2);let j=null,xt={},_t=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),Z=new ne().fromArray(_t),dt=new ne().fromArray(Zt);function yt(C,X,tt,nt){let ct=new Uint8Array(4),ht=i.createTexture();i.bindTexture(C,ht),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<tt;Ut++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(X+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ht}let Pt={};Pt[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),pt(i.DEPTH_TEST),a.setFunc(mr),me(!1),Yn(eu),pt(i.CULL_FACE),Se(Ls);function pt(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Ht(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Re(C,X){return C===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===X&&f[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),f[i.DRAW_FRAMEBUFFER]=X,f[i.READ_FRAMEBUFFER]=X,!0):f[C]===X?!1:(i.bindFramebuffer(C,X),f[C]=X,!0)}function Nt(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),f[C]||null}function le(C,X){let tt=p,nt=!1;if(C){tt=d.get(X),tt===void 0&&(tt=[],d.set(X,tt));let ct=C.textures;if(tt.length!==ct.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Ut=ct.length;ht<Ut;ht++)tt[ht]=i.COLOR_ATTACHMENT0+ht;tt.length=ct.length,nt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,nt=!0);nt&&i.drawBuffers(tt)}function pe(C){return x!==C?(i.useProgram(C),x=C,!0):!1}let Jt={[Ns]:i.FUNC_ADD,[md]:i.FUNC_SUBTRACT,[gd]:i.FUNC_REVERSE_SUBTRACT};Jt[xd]=i.MIN,Jt[_d]=i.MAX;let He={[vd]:i.ZERO,[yd]:i.ONE,[Md]:i.SRC_COLOR,[ru]:i.SRC_ALPHA,[Ad]:i.SRC_ALPHA_SATURATE,[Td]:i.DST_COLOR,[Sd]:i.DST_ALPHA,[bd]:i.ONE_MINUS_SRC_COLOR,[au]:i.ONE_MINUS_SRC_ALPHA,[Ed]:i.ONE_MINUS_DST_COLOR,[wd]:i.ONE_MINUS_DST_ALPHA,[Rd]:i.CONSTANT_COLOR,[Cd]:i.ONE_MINUS_CONSTANT_COLOR,[Pd]:i.CONSTANT_ALPHA,[Id]:i.ONE_MINUS_CONSTANT_ALPHA};function Se(C,X,tt,nt,ct,ht,Ut,et,Gt,Tt){if(C===Ls){m===!0&&(Ht(i.BLEND),m=!1);return}if(m===!1&&(pt(i.BLEND),m=!0),C!==pd){if(C!==g||Tt!==R){if((v!==Ns||E!==Ns)&&(i.blendEquation(i.FUNC_ADD),v=Ns,E=Ns),Tt)switch(C){case Nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nu:i.blendFunc(i.ONE,i.ONE);break;case iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case su:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Lt("WebGLState: Invalid blending: ",C);break}else switch(C){case Nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case iu:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",C);break}w=null,S=null,T=null,_=null,M.set(0,0,0),P=0,g=C,R=Tt}return}ct=ct||X,ht=ht||tt,Ut=Ut||nt,(X!==v||ct!==E)&&(i.blendEquationSeparate(Jt[X],Jt[ct]),v=X,E=ct),(tt!==w||nt!==S||ht!==T||Ut!==_)&&(i.blendFuncSeparate(He[tt],He[nt],He[ht],He[Ut]),w=tt,S=nt,T=ht,_=Ut),(et.equals(M)===!1||Gt!==P)&&(i.blendColor(et.r,et.g,et.b,Gt),M.copy(et),P=Gt),g=C,R=!1}function Pn(C,X){C.side===mn?Ht(i.CULL_FACE):pt(i.CULL_FACE);let tt=C.side===Xe;X&&(tt=!tt),me(tt),C.blending===Nr&&C.transparent===!1?Se(Ls):Se(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let nt=C.stencilWrite;l.setTest(nt),nt&&(l.setMask(C.stencilWriteMask),l.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),l.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),yn(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(C){U!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),U=C)}function Yn(C){C!==ud?(pt(i.CULL_FACE),C!==z&&(C===eu?i.cullFace(i.BACK):C===fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),z=C}function Ge(C){C!==D&&(G&&i.lineWidth(C),D=C)}function yn(C,X,tt){C?(pt(i.POLYGON_OFFSET_FILL),(k!==X||V!==tt)&&(k=X,V=tt,a.getReversed()&&(X=-X,tt=-tt),i.polygonOffset(X,tt))):Ht(i.POLYGON_OFFSET_FILL)}function In(C){C?pt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function Ln(C){C===void 0&&(C=i.TEXTURE0+J-1),j!==C&&(i.activeTexture(C),j=C)}function N(C,X,tt){tt===void 0&&(j===null?tt=i.TEXTURE0+J-1:tt=j);let nt=xt[tt];nt===void 0&&(nt={type:void 0,texture:void 0},xt[tt]=nt),(nt.type!==C||nt.texture!==X)&&(j!==tt&&(i.activeTexture(tt),j=tt),i.bindTexture(C,X||Pt[C]),nt.type=C,nt.texture=X)}function Nn(){let C=xt[j];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ge(){try{i.compressedTexImage2D(...arguments)}catch(C){Lt("WebGLState:",C)}}function xe(){try{i.compressedTexImage3D(...arguments)}catch(C){Lt("WebGLState:",C)}}function rt(){try{i.texSubImage2D(...arguments)}catch(C){Lt("WebGLState:",C)}}function Le(){try{i.texSubImage3D(...arguments)}catch(C){Lt("WebGLState:",C)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Lt("WebGLState:",C)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Lt("WebGLState:",C)}}function A(){try{i.texStorage2D(...arguments)}catch(C){Lt("WebGLState:",C)}}function y(){try{i.texStorage3D(...arguments)}catch(C){Lt("WebGLState:",C)}}function F(){try{i.texImage2D(...arguments)}catch(C){Lt("WebGLState:",C)}}function Q(){try{i.texImage3D(...arguments)}catch(C){Lt("WebGLState:",C)}}function K(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function it(C,X){u[C]!==X&&(i.pixelStorei(C,X),u[C]=X)}function at(C){Z.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function q(C){dt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),dt.copy(C))}function Y(C,X){let tt=c.get(X);tt===void 0&&(tt=new WeakMap,c.set(X,tt));let nt=tt.get(C);nt===void 0&&(nt=i.getUniformBlockIndex(X,C.name),i.uniformBlockBinding(X,nt,nt),tt.set(C,nt))}function st(C,X,tt){let ct=c.get(X).get(C);o[ct]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,tt),o[ct]=tt)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,xt={},f={},o={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,w=null,S=null,E=null,T=null,_=null,M=new At(0,0,0),P=0,R=!1,U=null,z=null,D=null,k=null,V=null,Z.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:pt,disable:Ht,bindFramebuffer:Re,getBoundFramebuffer:Nt,drawBuffers:le,useProgram:pe,setBlending:Se,setMaterial:Pn,setFlipSided:me,setCullFace:Yn,setLineWidth:Ge,setPolygonOffset:yn,setScissorTest:In,activeTexture:Ln,bindTexture:N,unbindTexture:Nn,compressedTexImage2D:ge,compressedTexImage3D:xe,texImage2D:F,texImage3D:Q,pixelStorei:it,getParameter:K,updateUBOMapping:Y,uniformBlockBinding:st,texStorage2D:A,texStorage3D:y,texSubImage2D:rt,texSubImage3D:Le,compressedTexSubImage2D:Dt,compressedTexSubImage3D:kt,scissor:at,viewport:q,reset:vt}}function hv(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return m?new OffscreenCanvas(A,y):Ta("canvas")}function v(A,y,F){let Q=1,K=kt(A);if((K.width>F||K.height>F)&&(Q=F/Math.max(K.width,K.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let it=Math.floor(Q*K.width),at=Math.floor(Q*K.height);f===void 0&&(f=g(it,at));let q=y?g(it,at):f;return q.width=it,q.height=at,q.getContext("2d").drawImage(A,0,0,it,at),Ct("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+it+"x"+at+")."),q}else return"data"in A&&Ct("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function w(A){return A.type===tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function S(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,y,F,Q,K,it=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let at;Q&&(at=t.get("EXT_texture_norm16"),at||Ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=y;if(y===i.RED&&(F===i.FLOAT&&(q=i.R32F),F===i.HALF_FLOAT&&(q=i.R16F),F===i.UNSIGNED_BYTE&&(q=i.R8),F===i.UNSIGNED_SHORT&&at&&(q=at.R16_EXT),F===i.SHORT&&at&&(q=at.R16_SNORM_EXT)),y===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.R8UI),F===i.UNSIGNED_SHORT&&(q=i.R16UI),F===i.UNSIGNED_INT&&(q=i.R32UI),F===i.BYTE&&(q=i.R8I),F===i.SHORT&&(q=i.R16I),F===i.INT&&(q=i.R32I)),y===i.RG&&(F===i.FLOAT&&(q=i.RG32F),F===i.HALF_FLOAT&&(q=i.RG16F),F===i.UNSIGNED_BYTE&&(q=i.RG8),F===i.UNSIGNED_SHORT&&at&&(q=at.RG16_EXT),F===i.SHORT&&at&&(q=at.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RG8UI),F===i.UNSIGNED_SHORT&&(q=i.RG16UI),F===i.UNSIGNED_INT&&(q=i.RG32UI),F===i.BYTE&&(q=i.RG8I),F===i.SHORT&&(q=i.RG16I),F===i.INT&&(q=i.RG32I)),y===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(q=i.RGB16UI),F===i.UNSIGNED_INT&&(q=i.RGB32UI),F===i.BYTE&&(q=i.RGB8I),F===i.SHORT&&(q=i.RGB16I),F===i.INT&&(q=i.RGB32I)),y===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),F===i.UNSIGNED_INT&&(q=i.RGBA32UI),F===i.BYTE&&(q=i.RGBA8I),F===i.SHORT&&(q=i.RGBA16I),F===i.INT&&(q=i.RGBA32I)),y===i.RGB&&(F===i.UNSIGNED_SHORT&&at&&(q=at.RGB16_EXT),F===i.SHORT&&at&&(q=at.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),y===i.RGBA){let Y=it?wa:jt.getTransfer(K);F===i.FLOAT&&(q=i.RGBA32F),F===i.HALF_FLOAT&&(q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(q=Y===re?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&at&&(q=at.RGBA16_EXT),F===i.SHORT&&at&&(q=at.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function _(A,y){let F;return A?y===null||y===ii||y===Us?F=i.DEPTH24_STENCIL8:y===tn?F=i.DEPTH32F_STENCIL8:y===Dr&&(F=i.DEPTH24_STENCIL8,Ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ii||y===Us?F=i.DEPTH_COMPONENT24:y===tn?F=i.DEPTH_COMPONENT32F:y===Dr&&(F=i.DEPTH_COMPONENT16),F}function M(A,y){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==ye&&A.minFilter!==Ve?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function P(A){let y=new WeakRef(A);n.get(A).__ref=y,p.add(y),x.register(A,y,y)}function R(A){let y=n.get(A).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function U(A){D(A.target)}function z(A){k(A.target)}function D(A){A.removeEventListener("dispose",U),R(A),J(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function k(A){A.removeEventListener("dispose",z),R(A),$(A)}function V(){for(let A of p){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?k(y):D(y))}p.clear(),u.clear()}function J(A){let y=n.get(A);if(y.__webglInit===void 0)return;let F=A.source,Q=d.get(F);if(Q){let K=Q[y.__cacheKey];K.usedTimes--,K.usedTimes===0&&G(A),Object.keys(Q).length===0&&d.delete(F)}n.remove(A)}function G(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let F=A.source,Q=d.get(F);delete Q[y.__cacheKey],a.memory.textures--}function $(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let F=A.depthTexture;if(F&&F.renderTarget===A&&D(F),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let it=0;it<y.__webglFramebuffer[K].length;it++)i.deleteFramebuffer(y.__webglFramebuffer[K][it]);else i.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)i.deleteFramebuffer(y.__webglFramebuffer[K]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Q=A.textures;for(let K=0,it=Q.length;K<it;K++){let at=n.get(Q[K]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(Q[K])}n.remove(A)}let W=0;function j(){W=0}function xt(){return W}function _t(A){W=A}function Zt(){let A=W;return A>=s.maxTextures&&Ct("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function Z(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function dt(A,y){let F=n.get(A);if(A.isVideoTexture&&Le(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){let Q=A.image;if(Q===null)Ct("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Ct("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(F,A,y);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+y)}function yt(A,y){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){Se(F,A,y);return}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+y)}function Pt(A,y){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){Se(F,A,y);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+y)}function pt(A,y){let F=n.get(A);if(A.version>0&&F.__version!==A.version){Pn(F,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+y)}let Ht={[gr]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[xl]:i.MIRRORED_REPEAT},Re={[ye]:i.NEAREST,[zl]:i.NEAREST_MIPMAP_NEAREST,[pu]:i.NEAREST_MIPMAP_LINEAR,[Ve]:i.LINEAR,[Ud]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},Nt={[Hd]:i.NEVER,[wu]:i.ALWAYS,[Gd]:i.LESS,[bu]:i.LEQUAL,[Vd]:i.EQUAL,[Su]:i.GEQUAL,[Wd]:i.GREATER,[Xd]:i.NOTEQUAL};function le(A,y){let F=y.magFilter,Q=y.minFilter;if(y.type===tn&&y.format!==pi&&y.format!==vi&&t.has("OES_texture_float_linear")===!1&&((F!==ye||Q!==ye&&Q!==zl)&&Fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=ye,Q=Q!==ye&&Q!==Ve&&y.mipmaps.length>0?zl:ye),i.texParameteri(A,i.TEXTURE_WRAP_S,Ht[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ht[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ht[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Re[F]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Re[Q]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Nt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ye||y.minFilter!==pu&&y.minFilter!==Bi||y.type===tn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function pe(A,y){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",U),P(y));let Q=y.source,K=d.get(Q);K===void 0&&(K={},d.set(Q,K));let it=Z(y);if(it!==A.__cacheKey){K[it]===void 0&&(K[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),K[it].usedTimes++;let at=K[A.__cacheKey];at!==void 0&&(K[A.__cacheKey].usedTimes--,at.usedTimes===0&&G(y)),A.__cacheKey=it,A.__webglTexture=K[it].texture}return F}function Jt(A,y,F){return Math.floor(Math.floor(A/F)/y)}function He(A,y,F,Q){let it=A.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,F,Q,y.data);else{it.sort((vt,C)=>vt.start-C.start);let at=0;for(let vt=1;vt<it.length;vt++){let C=it[at],X=it[vt],tt=C.start+C.count,nt=Jt(X.start,y.width,4),ct=Jt(C.start,y.width,4);X.start<=tt+1&&nt===ct&&Jt(X.start+X.count-1,y.width,4)===nt?C.count=Math.max(C.count,X.start+X.count-C.start):(++at,it[at]=X)}it.length=at+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),Y=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let vt=0,C=it.length;vt<C;vt++){let X=it[vt],tt=Math.floor(X.start/4),nt=Math.ceil(X.count/4),ct=tt%y.width,ht=Math.floor(tt/y.width),Ut=nt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(i.TEXTURE_2D,0,ct,ht,Ut,et,F,Q,y.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function Se(A,y,F){let Q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=i.TEXTURE_3D);let K=pe(A,y),it=y.source;e.bindTexture(Q,A.__webglTexture,i.TEXTURE0+F);let at=n.get(it);if(it.version!==at.__version||K===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let et=jt.getPrimaries(jt.workingColorSpace),Gt=y.colorSpace===zi?null:jt.getPrimaries(y.colorSpace),Tt=y.colorSpace===zi||et===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let Y=v(y.image,!1,s.maxTextureSize);Y=Dt(y,Y);let st=r.convert(y.format,y.colorSpace),vt=r.convert(y.type),C=T(y.internalFormat,st,vt,y.normalized,y.colorSpace,y.isVideoTexture);le(Q,y);let X,tt=y.mipmaps,nt=y.isVideoTexture!==!0,ct=at.__version===void 0||K===!0,ht=it.dataReady,Ut=M(y,Y);if(y.isDepthTexture)C=_(y.format===vi,y.type),ct&&(nt?e.texStorage2D(i.TEXTURE_2D,1,C,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,C,Y.width,Y.height,0,st,vt,null));else if(y.isDataTexture)if(tt.length>0){nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Ut,C,tt[0].width,tt[0].height);for(let et=0,Gt=tt.length;et<Gt;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,vt,X.data):e.texImage2D(i.TEXTURE_2D,et,C,X.width,X.height,0,st,vt,X.data);y.generateMipmaps=!1}else nt?(ct&&e.texStorage2D(i.TEXTURE_2D,Ut,C,Y.width,Y.height),ht&&He(y,Y,st,vt)):e.texImage2D(i.TEXTURE_2D,0,C,Y.width,Y.height,0,st,vt,Y.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){nt&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,C,tt[0].width,tt[0].height,Y.depth);for(let et=0,Gt=tt.length;et<Gt;et++)if(X=tt[et],y.format!==en)if(st!==null)if(nt){if(ht)if(y.layerUpdates.size>0){let Tt=Iu(X.width,X.height,y.format,y.type);for(let ut of y.layerUpdates){let Vt=X.data.subarray(ut*Tt/X.data.BYTES_PER_ELEMENT,(ut+1)*Tt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,ut,X.width,X.height,1,st,Vt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,C,X.width,X.height,Y.depth,0,X.data,0,0);else Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,vt,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,C,X.width,X.height,Y.depth,0,st,vt,X.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Ut,C,tt[0].width,tt[0].height);for(let et=0,Gt=tt.length;et<Gt;et++)X=tt[et],y.format!==en?st!==null?nt?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,X.data):e.compressedTexImage2D(i.TEXTURE_2D,et,C,X.width,X.height,0,X.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,vt,X.data):e.texImage2D(i.TEXTURE_2D,et,C,X.width,X.height,0,st,vt,X.data)}else if(y.isDataArrayTexture)if(nt){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,C,Y.width,Y.height,Y.depth),ht)if(y.layerUpdates.size>0){let et=Iu(Y.width,Y.height,y.format,y.type);for(let Gt of y.layerUpdates){let Tt=Y.data.subarray(Gt*et/Y.data.BYTES_PER_ELEMENT,(Gt+1)*et/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Gt,Y.width,Y.height,1,st,vt,Tt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,st,vt,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,Y.width,Y.height,Y.depth,0,st,vt,Y.data);else if(y.isData3DTexture)nt?(ct&&e.texStorage3D(i.TEXTURE_3D,Ut,C,Y.width,Y.height,Y.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,st,vt,Y.data)):e.texImage3D(i.TEXTURE_3D,0,C,Y.width,Y.height,Y.depth,0,st,vt,Y.data);else if(y.isFramebufferTexture){if(ct)if(nt)e.texStorage2D(i.TEXTURE_2D,Ut,C,Y.width,Y.height);else{let et=Y.width,Gt=Y.height;for(let Tt=0;Tt<Ut;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,C,et,Gt,0,st,vt,null),et>>=1,Gt>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==et){et.appendChild(Y),u.add(y),et.onpaint=Vt=>{let Ce=Vt.changedElements;for(let Zn of u)Ce.includes(Zn.image)&&(Zn.needsUpdate=!0)},et.requestPaint();return}let Gt;try{Gt=et.getElementImageDefaultSize(Y)}catch(Vt){if(Vt.name!=="InvalidStateError")throw Vt;et.requestPaint();return}let Tt=Math.ceil(Gt.width),ut=Math.ceil(Gt.height);if(Tt===0||ut===0)return;(ct||A.__width!==Tt||A.__height!==ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,ut,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Tt,A.__height=ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:Tt,height:ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(nt&&ct){let et=kt(tt[0]);e.texStorage2D(i.TEXTURE_2D,Ut,C,et.width,et.height)}for(let et=0,Gt=tt.length;et<Gt;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,st,vt,X):e.texImage2D(i.TEXTURE_2D,et,C,st,vt,X);y.generateMipmaps=!1}else if(nt){if(ct){let et=kt(Y);e.texStorage2D(i.TEXTURE_2D,Ut,C,et.width,et.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,vt,Y)}else e.texImage2D(i.TEXTURE_2D,0,C,st,vt,Y);w(y)&&y.mipmapsAutoUpdate===!0&&S(Q),at.__version=it.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Pn(A,y,F){if(y.image.length!==6)return;let Q=pe(A,y),K=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+F);let it=n.get(K);if(K.version!==it.__version||Q===!0){e.activeTexture(i.TEXTURE0+F);let at=jt.getPrimaries(jt.workingColorSpace),q=y.colorSpace===zi?null:jt.getPrimaries(y.colorSpace),Y=y.colorSpace===zi||at===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let st=y.isCompressedTexture||y.image[0].isCompressedTexture,vt=y.image[0]&&y.image[0].isDataTexture,C=[];for(let ut=0;ut<6;ut++)!st&&!vt?C[ut]=v(y.image[ut],!0,s.maxCubemapSize):C[ut]=vt?y.image[ut].image:y.image[ut],C[ut]=Dt(y,C[ut]);let X=C[0],tt=r.convert(y.format,y.colorSpace),nt=r.convert(y.type),ct=T(y.internalFormat,tt,nt,y.normalized,y.colorSpace),ht=y.isVideoTexture!==!0,Ut=it.__version===void 0||Q===!0,et=K.dataReady,Gt=M(y,X);le(i.TEXTURE_CUBE_MAP,y);let Tt;if(y.isDepthTexture){if(ct=_(y.format===vi,y.type),Ut)if(ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,X.width,X.height);else for(let ut=0;ut<6;ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,X.width,X.height,0,tt,nt,null)}else if(st){ht&&Ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ct,X.width,X.height);for(let ut=0;ut<6;ut++){Tt=C[ut].mipmaps;for(let Vt=0;Vt<Tt.length;Vt++){let Ce=Tt[Vt];y.format!==en?tt!==null?ht?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt,0,0,Ce.width,Ce.height,tt,Ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt,ct,Ce.width,Ce.height,0,Ce.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt,0,0,Ce.width,Ce.height,tt,nt,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt,ct,Ce.width,Ce.height,0,tt,nt,Ce.data)}}}else{if(Tt=y.mipmaps,ht&&Ut){Tt.length>0&&Gt++;let ut=kt(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ct,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(vt){ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,C[ut].width,C[ut].height,tt,nt,C[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,C[ut].width,C[ut].height,0,tt,nt,C[ut].data);for(let Vt=0;Vt<Tt.length;Vt++){let Zn=Tt[Vt].image[ut].image;ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt+1,0,0,Zn.width,Zn.height,tt,nt,Zn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt+1,ct,Zn.width,Zn.height,0,tt,nt,Zn.data)}}else{ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,tt,nt,C[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,tt,nt,C[ut]);for(let Vt=0;Vt<Tt.length;Vt++){let Ce=Tt[Vt];ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt+1,0,0,tt,nt,Ce.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt+1,ct,tt,nt,Ce.image[ut])}}}w(y)&&y.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),it.__version=K.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function me(A,y,F,Q,K,it){let at=r.convert(F.format,F.colorSpace),q=r.convert(F.type),Y=T(F.internalFormat,at,q,F.normalized,F.colorSpace),st=n.get(y),vt=n.get(F);if(vt.__renderTarget=y,!st.__hasExternalTextures){let C=Math.max(1,y.width>>it),X=Math.max(1,y.height>>it);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,it,Y,C,X,y.depth,0,at,q,null):e.texImage2D(K,it,Y,C,X,0,at,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),rt(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,K,vt.__webglTexture,0,xe(y)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,K,vt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yn(A,y,F){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let Q=y.depthTexture,K=Q&&Q.isDepthTexture?Q.type:null,it=_(y.stencilBuffer,K),at=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(y),it,y.width,y.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(y),it,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,it,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,A)}else{let Q=y.textures;for(let K=0;K<Q.length;K++){let it=Q[K],at=r.convert(it.format,it.colorSpace),q=r.convert(it.type),Y=T(it.internalFormat,at,q,it.normalized,it.colorSpace);rt(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(y),Y,y.width,y.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(y),Y,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Y,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(A,y,F){let Q=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(y.depthTexture);K.__renderTarget=y;let it=Q?y.depthTexture.image[0]:y.depthTexture.image;(!K.__webglTexture||it.width!==y.width||it.height!==y.height)&&(it.width=y.width,it.height=y.height,y.depthTexture.needsUpdate=!0),Q?pt(y.depthTexture,0):dt(y.depthTexture,0);let at=K.__webglTexture,q=xe(y),Y=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,st=y.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===pi)rt(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Y,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Y,at,0);else if(y.depthTexture.format===vi)rt(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Y,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Y,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yn(A){let y=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let Q=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){let K=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",K)};Q.addEventListener("dispose",K),y.__depthDisposeCallback=K}y.__boundDepthTexture=Q}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(F)for(let Q=0;Q<6;Q++)Ge(y.__webglFramebuffer[Q],A,Q);else A.texture.mipmaps.length>0?Ge(y.__webglFramebuffer[0],A,0):Ge(y.__webglFramebuffer,A,0);else if(F){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=i.createRenderbuffer(),Yn(y.__webglDepthbuffer[Q],A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=y.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,it)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Yn(y.__webglDepthbuffer,A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function In(A,y,F){let Q=n.get(A);y!==void 0&&me(Q.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&yn(A)}function Ln(A){let y=A.texture,F=n.get(A),Q=n.get(y);A.addEventListener("dispose",z),P(A);let K=A.textures,it=A.isWebGLCubeRenderTarget===!0,at=K.length>1;if(at||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=y.version,a.memory.textures++),it){F.__webglFramebuffer=[];for(let q=0;q<6;q++)if(y.mipmaps.length>0){F.__webglFramebuffer[q]=[];for(let Y=0;Y<y.mipmaps.length;Y++)F.__webglFramebuffer[q][Y]=i.createFramebuffer()}else F.__webglFramebuffer[q]=i.createFramebuffer()}else{if(y.mipmaps.length>0){F.__webglFramebuffer=[];for(let q=0;q<y.mipmaps.length;q++)F.__webglFramebuffer[q]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(at)for(let q=0,Y=K.length;q<Y;q++){let st=n.get(K[q]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&rt(A)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let q=0;q<K.length;q++){let Y=K[q];F.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[q]);let st=r.convert(Y.format,Y.colorSpace),vt=r.convert(Y.type),C=T(Y.internalFormat,st,vt,Y.normalized,Y.colorSpace,A.isXRRenderTarget===!0),X=xe(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,C,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,F.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Yn(F.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),le(i.TEXTURE_CUBE_MAP,y);for(let q=0;q<6;q++)if(y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)me(F.__webglFramebuffer[q][Y],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else me(F.__webglFramebuffer[q],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);w(y)?S(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(at){for(let q=0,Y=K.length;q<Y;q++){let st=K[q],vt=n.get(st),C=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,vt.__webglTexture),le(C,st),me(F.__webglFramebuffer,A,st,i.COLOR_ATTACHMENT0+q,C,0),w(st)&&S(C)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(q=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,Q.__webglTexture),le(q,y),y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)me(F.__webglFramebuffer[Y],A,y,i.COLOR_ATTACHMENT0,q,Y);else me(F.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,q,0);w(y)?S(q):y.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&yn(A)}function N(A){let y=A.textures;for(let F=0,Q=y.length;F<Q;F++){let K=y[F];if(w(K)&&K.mipmapsAutoUpdate===!0){let it=E(A),at=n.get(K).__webglTexture;e.bindTexture(it,at),S(it),e.unbindTexture()}}}let Nn=[];function ge(A){if(A.samples>0){if(rt(A)===!1){let y=A.textures,F=A.width,Q=A.height,K=i.COLOR_BUFFER_BIT,it=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(A),q=y.length>1;if(q)for(let st=0;st<y.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let st=0;st<y.length;st++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let vt=n.get(y[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,F,Q,0,0,F,Q,K,i.NEAREST),o===!0&&(Nn.length=0,Nn.push(i.COLOR_ATTACHMENT0+st),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Nn.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let st=0;st<y.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let vt=n.get(y[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&o){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function xe(A){return Math.min(s.maxSamples,A.samples)}function rt(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Le(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Dt(A,y){let F=A.colorSpace,Q=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==Sa&&F!==zi&&(jt.getTransfer(F)===re?(Q!==en||K!==gn)&&Ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",F)),y}function kt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=j,this.getTextureUnits=xt,this.setTextureUnits=_t,this.setTexture2D=dt,this.setTexture2DArray=yt,this.setTexture3D=Pt,this.setTextureCube=pt,this.rebindTextures=In,this.setupRenderTarget=Ln,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=yn,this.setupFrameBufferTexture=me,this.useMultisampledRTT=rt,this.dispose=V}function uv(i,t){function e(n,s=zi){let r,a=jt.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mu)return i.BYTE;if(n===gu)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===kl)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===vu)return i.ALPHA;if(n===yu)return i.RGB;if(n===en)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===Vl)return i.RED;if(n===Wl)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===Xl)return i.RG_INTEGER;if(n===ql)return i.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yl||n===Zl||n===Kl||n===Jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$l||n===jl||n===Ql||n===tc||n===ec||n===ro||n===nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$l||n===jl)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ql)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tc)return r.COMPRESSED_R11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ro)return r.COMPRESSED_RG11_EAC;if(n===nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ic)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===_c||n===vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yc||n===Mc||n===ao||n===bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dv=`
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

}`,Hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new za(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Bn({vertexShader:fv,fragmentShader:dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new Rr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gu=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Hu,g={},v=e.getContextAttributes(),w=null,S=null,E=[],T=[],_=new It,M=null,P=null,R=new un;R.viewport=new ne;let U=new un;U.viewport=new ne;let z=[R,U],D=new Ul,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let dt=E[Z];return dt===void 0&&(dt=new yr,E[Z]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Z){let dt=E[Z];return dt===void 0&&(dt=new yr,E[Z]=dt),dt.getGripSpace()},this.getHand=function(Z){let dt=E[Z];return dt===void 0&&(dt=new yr,E[Z]=dt),dt.getHandSpace()};function J(Z){let dt=T.indexOf(Z.inputSource);if(dt===-1)return;let yt=E[dt];yt!==void 0&&(yt.update(Z.inputSource,Z.frame,c||a),yt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<E.length;Z++){let dt=T[Z];dt!==null&&(T[Z]=null,E[Z].disconnect(dt))}k=null,V=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(w),d=null,f=null,u=null,s=null,S=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,n.isPresenting===!0&&Ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",G),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Pt=null,pt=null;v.depth&&(pt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=v.stencil?vi:pi,Pt=v.stencil?Us:ii);let Ht={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Sn(f.textureWidth,f.textureHeight,{format:en,type:gn,depthTexture:new Di(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let yt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Sn(d.framebufferWidth,d.framebufferHeight,{format:en,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(Z){for(let dt=0;dt<Z.removed.length;dt++){let yt=Z.removed[dt],Pt=T.indexOf(yt);Pt>=0&&(T[Pt]=null,E[Pt].disconnect(yt))}for(let dt=0;dt<Z.added.length;dt++){let yt=Z.added[dt],Pt=T.indexOf(yt);if(Pt===-1){for(let Ht=0;Ht<E.length;Ht++)if(Ht>=T.length){T.push(yt),Pt=Ht;break}else if(T[Ht]===null){T[Ht]=yt,Pt=Ht;break}if(Pt===-1)break}let pt=E[Pt];pt&&pt.connect(yt)}}function W(Z,dt){dt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(dt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let dt=Z.near,yt=Z.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),D.near=U.near=R.near=dt,D.far=U.far=R.far=yt,(k!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,V=D.far),D.layers.mask=Z.layers.mask|6,R.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let Pt=Z.parent,pt=D.cameras;W(D,Pt);for(let Ht=0;Ht<pt.length;Ht++)W(pt[Ht],Pt);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,D,Pt)};function j(Z,dt,yt){yt===null?Z.matrix.copy(dt.matrixWorld):(Z.matrix.copy(yt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(dt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(dt.projectionMatrix),Z.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=vl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return o},this.setFoveation=function(Z){o=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Z){return g[Z]};let xt=null;function _t(Z,dt){if(h=dt.getViewerPose(c||a),p=dt,h!==null){let yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Pt=!1;yt.length!==D.cameras.length&&(D.cameras.length=0,Pt=!0);for(let Nt=0;Nt<yt.length;Nt++){let le=yt[Nt],pe=null;if(d!==null)pe=d.getViewport(le);else{let He=u.getViewSubImage(f,le);pe=He.viewport,Nt===0&&(t.setRenderTargetTextures(S,He.colorTexture,He.depthStencilTexture),t.setRenderTarget(S))}let Jt=z[Nt];Jt===void 0&&(Jt=new un,Jt.layers.enable(Nt),Jt.viewport=new ne,z[Nt]=Jt),Jt.matrix.fromArray(le.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(le.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(pe.x,pe.y,pe.width,pe.height),Nt===0&&(D.matrix.copy(Jt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Pt===!0&&D.cameras.push(Jt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Nt=u.getDepthInformation(yt[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,s.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Nt=0;Nt<yt.length;Nt++){let le=yt[Nt].camera;if(le){let pe=g[le];pe||(pe=new za,g[le]=pe);let Jt=u.getCameraImage(le);pe.sourceTexture=Jt}}}}for(let yt=0;yt<E.length;yt++){let Pt=T[yt],pt=E[yt];Pt!==null&&pt!==void 0&&pt.update(Pt,dt,c||a)}xt&&xt(Z,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),p=null}let Zt=new wp;Zt.setAnimationLoop(_t),this.setAnimationLoop=function(Z){xt=Z},this.dispose=function(){}}},pv=new Bt,Dp=new Ot;Dp.set(-1,0,0,0,1,0,0,0,1);function mv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ru(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,w,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?o(m,g,v,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Xe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Xe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),w=v.envMap,S=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(pv.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Dp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function o(m,g,v,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xe&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gv(i,t,e,n){let s={},r={};function a(v,w){let S=w.program;n.uniformBlockBinding(v,S,s[v.id])}function l(v,w){let S=s[v.id];S===void 0&&(p(v),S=o(v),s[v.id]=S,v.addEventListener("dispose",m));let E=w.program;n.updateUBOMapping(v,E);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function o(v){let w=i.createBuffer(),S=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],S=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,_=S.length;T<_;T++){let M=S[T];if(Array.isArray(M))for(let P=0,R=M.length;P<R;P++)h(M[P],T,P,E);else h(M,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,S,E){if(f(v,w,S,E)===!0){let T=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let P=0;P<_.length;P++){let R=_[P],U=x(R,!0);u(R,v.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function u(v,w,S){typeof v=="number"||typeof v=="boolean"?w[S]=v:v.isMatrix3?(w[S]=v.elements[0],w[S+1]=v.elements[1],w[S+2]=v.elements[2],w[S+3]=0,w[S+4]=v.elements[3],w[S+5]=v.elements[4],w[S+6]=v.elements[5],w[S+7]=0,w[S+8]=v.elements[6],w[S+9]=v.elements[7],w[S+10]=v.elements[8],w[S+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-S),S):v.toArray(w,S)}function f(v,w,S,E){let T=v.value,_=w+"_"+S;if(Array.isArray(T)){E[_]===void 0&&(E[_]=[]);let M=E[_],P=!1;for(let R=0;R<T.length;R++)d(T[R],M,R)===!0&&(P=!0);return P}return d(T,E,_)}function d(v,w,S){if(w[S]===void 0)return typeof v=="number"||typeof v=="boolean"?w[S]=v:ArrayBuffer.isView(v)?w[S]=v.slice():w[S]=v.clone(),!0;{let E=w[S];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return w[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let w=v.uniforms,S=0,E=16;for(let _=0,M=w.length;_<M;_++){let P=Array.isArray(w[_])?w[_]:[w[_]];for(let R=0,U=P.length;R<U;R++){let z=P[R],D=Array.isArray(z.value)?z.value:[z.value],k=Array.isArray(w[_])||Array.isArray(z.value),V=S;for(let G=0,$=D.length;G<$;G++){let W=D[G],j=x(W,k),xt=S%E,_t=xt%j.boundary,Zt=xt+_t;S+=_t,Zt!==0&&E-Zt<j.storage&&(S+=E-Zt),G===0&&(V=S),S+=j.storage}let J=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new J((S-V)/Float32Array.BYTES_PER_ELEMENT),z.__offset=V}}let T=S%E;return T>0&&(S+=E-T),v.__size=S,v.__cache={},this}function x(v,w){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Ct("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){let w=v.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:l,dispose:g}}var xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function _v(){return yi===null&&(yi=new es(xv,16,16,ls,si),yi.name="DFG_LUT",yi.minFilter=Ve,yi.magFilter=Ve,yi.wrapS=di,yi.wrapT=di,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Lc=class{constructor(t={}){let{canvas:e=qd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=gn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([ql,Xl,Wl]),g=new Set([gn,ii,Dr,Us,Hl,Gl]),v=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,_=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,z=null,D=null,k=null,V=null;this._outputColorSpace=Te;let J=0,G=0,$=null,W=-1,j=null,xt=new ne,_t=new ne,Zt=null,Z=new At(0),dt=0,yt=e.width,Pt=e.height,pt=1,Ht=null,Re=null,Nt=new ne(0,0,yt,Pt),le=new ne(0,0,yt,Pt),pe=!1,Jt=new ns,He=new Sl,Se=!1,Pn=!1,me=new Bt,Yn=new L,Ge=new ne,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},In=!1;function Ln(){return $===null?pt:1}let N=n;function Nn(b,I){return e.getContext(b,I)}let ge,xe,rt,Le,Dt,kt,A,y,F,Q,K,it,at,q,Y,st,vt,C,X,tt,nt,ct,ht;try{let b={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),N===null){let I="webgl2";if(N=Nn(I,b),N===null)throw Nn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(b){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Lt("WebGLRenderer: "+b.message),b}function Ut(){ge=new Cx(N),ge.init(),nt=new uv(N,ge),xe=new _x(N,ge,t,nt),rt=new cv(N,ge),xe.reversedDepthBuffer&&f&&rt.buffers.depth.setReversed(!0),D=N.createFramebuffer(),k=N.createFramebuffer(),V=N.createFramebuffer(),Le=new Lx(N),Dt=new K_,kt=new hv(N,ge,rt,Dt,xe,nt,Le),A=new Rx(R),y=new I0(N),ct=new gx(N,y),F=new Px(N,y,Le,ct),Q=new Dx(N,F,y,ct,Le),C=new Nx(N,xe,kt),Y=new vx(Dt),K=new Z_(R,A,ge,xe,ct,Y),it=new mv(R,Dt),at=new $_,q=new iv(ge),vt=new mx(R,A,rt,Q,p,o),st=new lv(R,Q,xe),ht=new gv(N,Le,xe,rt),X=new xx(N,ge,Le),tt=new Ix(N,ge,Le),Le.programs=K.programs,R.capabilities=xe,R.extensions=ge,R.properties=Dt,R.renderLists=at,R.shadowMap=st,R.state=rt,R.info=Le}x!==gn&&(P=new Fx(x,e.width,e.height,l,s,r));let et=new Gu(R,N);this.xr=et,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=ge.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ge.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(b){b===void 0||b===pt||(pt=b,this.setSize(yt,Pt,!1))},this.getSize=function(b){return b.set(yt,Pt)},this.setSize=function(b,I,H=!0){if(et.isPresenting){Ct("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=b,Pt=I,e.width=Math.floor(b*pt),e.height=Math.floor(I*pt),H===!0&&(e.style.width=b+"px",e.style.height=I+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(yt*pt,Pt*pt).floor()},this.setDrawingBufferSize=function(b,I,H){yt=b,Pt=I,pt=H,e.width=Math.floor(b*H),e.height=Math.floor(I*H),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,I)},this.setEffects=function(b){if(x===gn){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let I=0;I<b.length;I++)if(b[I].isOutputPass===!0){Ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(xt)},this.getViewport=function(b){return b.copy(Nt)},this.setViewport=function(b,I,H,O){b.isVector4?Nt.set(b.x,b.y,b.z,b.w):Nt.set(b,I,H,O),rt.viewport(xt.copy(Nt).multiplyScalar(Ln()).round())},this.getScissor=function(b){return b.copy(le)},this.setScissor=function(b,I,H,O){b.isVector4?le.set(b.x,b.y,b.z,b.w):le.set(b,I,H,O),rt.scissor(_t.copy(le).multiplyScalar(Ln()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(b){rt.setScissorTest(pe=b)},this.setOpaqueSort=function(b){Ht=b},this.setTransparentSort=function(b){Re=b},this.getClearColor=function(b){return b.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(b=!0,I=!0,H=!0){let O=0;if(b){let B=!1;if($!==null){let ot=$.texture.format;B=m.has(ot)}if(B){let ot=$.texture.type,Mt=g.has(ot),lt=vt.getClearColor(),mt=vt.getClearAlpha(),Et=lt.r,Ft=lt.g,$t=lt.b;Mt?(v[0]=Et,v[1]=Ft,v[2]=$t,v[3]=mt,N.clearBufferuiv(N.COLOR,0,v)):(w[0]=Et,w[1]=Ft,w[2]=$t,w[3]=mt,N.clearBufferiv(N.COLOR,0,w))}else O|=N.COLOR_BUFFER_BIT}I&&(O|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(O|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&N.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),z=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),P!==null&&P.dispose(),vt.dispose(),at.dispose(),q.dispose(),kt.dispose(),Dt.dispose(),A.dispose(),Q.dispose(),F.dispose(),ct.dispose(),ht.dispose(),K.dispose(),et.dispose(),et.removeEventListener("sessionstart",gf),et.removeEventListener("sessionend",xf),_s.stop()};function Gt(b){b.preventDefault(),Ea("WebGLRenderer: Context Lost."),U=!0}function Tt(){Ea("WebGLRenderer: Context Restored."),U=!1;let b=Le.autoReset,I=st.enabled,H=st.autoUpdate,O=st.needsUpdate,B=st.type;Ut(),Le.autoReset=b,st.enabled=I,st.autoUpdate=H,st.needsUpdate=O,st.type=B}function ut(b){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Vt(b){let I=b.target;I.removeEventListener("dispose",Vt),Ce(I)}function Ce(b){Zn(b),Dt.remove(b)}function Zn(b){let I=Dt.get(b).programs;I!==void 0&&(I.forEach(function(H){K.releaseProgram(H)}),(b.isShaderMaterial||b.isNodeMaterial)&&K.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,H,O,B,ot){I===null&&(I=yn);let Mt=B.isMesh&&B.matrixWorld.determinantAffine()<0,lt=Um(b,I,H,O,B);rt.setMaterial(O,Mt);let mt=H.index,Et=1;if(O.wireframe===!0){if(mt=F.getWireframeAttribute(H),mt===void 0)return;Et=2}let Ft=H.drawRange,$t=H.attributes.position,St=Ft.start*Et,qt=(Ft.start+Ft.count)*Et;ot!==null&&(St=Math.max(St,ot.start*Et),qt=Math.min(qt,(ot.start+ot.count)*Et)),mt!==null?(St=Math.max(St,0),qt=Math.min(qt,mt.count)):$t!=null&&(St=Math.max(St,0),qt=Math.min(qt,$t.count));let we=qt-St;if(we<0||we===1/0)return;ct.setup(B,O,lt,H,mt);let ue,ce=X;if(mt!==null&&(ue=y.get(mt),ce=tt,ce.setIndex(ue)),B.isMesh)O.wireframe===!0?(rt.setLineWidth(O.wireframeLinewidth*Ln()),ce.setMode(N.LINES)):ce.setMode(N.TRIANGLES);else if(B.isLine){let Je=O.linewidth;Je===void 0&&(Je=1),rt.setLineWidth(Je*Ln()),B.isLineSegments?ce.setMode(N.LINES):B.isLineLoop?ce.setMode(N.LINE_LOOP):ce.setMode(N.LINE_STRIP)}else B.isPoints?ce.setMode(N.POINTS):B.isSprite&&ce.setMode(N.TRIANGLES);if(B.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))ce.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Je=B._multiDrawStarts,bt=B._multiDrawCounts,cn=B._multiDrawCount,ie=mt?y.get(mt).bytesPerElement:1,vs=Dt.get(O).currentProgram.getUniforms();for(let $e=0;$e<cn;$e++)vs.setValue(N,"_gl_DrawID",$e),ce.render(Je[$e]/ie,bt[$e])}else if(B.isInstancedMesh)ce.renderInstances(St,we,B.count);else if(H.isInstancedBufferGeometry){let Je=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,bt=Math.min(H.instanceCount,Je);ce.renderInstances(St,we,bt)}else ce.render(St,we)};function mf(b,I,H,O){z!==null&&b.isNodeMaterial&&z.setObject(O,b),Se===!0&&Y.setState(b,H,!1),b.transparent===!0&&b.side===mn&&b.forceSinglePass===!1?(b.side=Xe,b.needsUpdate=!0,la(b,I,O),b.side=xi,b.needsUpdate=!0,la(b,I,O),b.side=mn):la(b,I,O)}this.compile=function(b,I,H=null){H===null&&(H=b),z!==null&&z.renderStart(b,I,H),T=q.get(H),T.init(I),M.push(T),H.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(T.pushLight(B),B.castShadow&&T.pushShadow(B))}),b!==H&&b.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(T.pushLight(B),B.castShadow&&T.pushShadow(B))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),Pn=this.localClippingEnabled,Se=Y.init(this.clippingPlanes,Pn),Se===!0&&Y.setGlobalState(this.clippingPlanes,I),z!==null&&st.render(T.state.shadowsArray,H,I);let O=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ot=B.material;if(ot)if(Array.isArray(ot))for(let Mt=0;Mt<ot.length;Mt++){let lt=ot[Mt];mf(lt,H,I,B),O.add(lt)}else mf(ot,H,I,B),O.add(ot)}),T=M.pop(),z!==null&&z.renderEnd(),O},this.compileAsync=function(b,I,H=null){let O=this.compile(b,I,H);return new Promise(B=>{function ot(){if(O.forEach(function(Mt){let mt=Dt.get(Mt).currentProgram;(mt===void 0||mt.isReady())&&O.delete(Mt)}),O.size===0){B(b);return}setTimeout(ot,10)}ge.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let _h=null;function Nm(b){_h&&_h(b)}function gf(){_s.stop()}function xf(){_s.start()}let _s=new wp;_s.setAnimationLoop(Nm),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(b){_h=b,et.setAnimationLoop(b),b===null?_s.stop():_s.start()},et.addEventListener("sessionstart",gf),et.addEventListener("sessionend",xf),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(b,I);let H=et.enabled===!0&&et.isPresenting===!0,O=P!==null&&($===null||H)&&P.begin(R,$);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(I),I=et.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,I,$),T=q.get(b,M.length),T.init(I),T.state.textureUnits=kt.getTextureUnits(),M.push(T),me.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?He.setFromArrayCamera(I):Jt.setFromProjectionMatrix(me,Un,I.reversedDepth),Pn=this.localClippingEnabled,Se=Y.init(this.clippingPlanes,Pn),E=at.get(b,_.length),E.init(),_.push(E),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let Mt=R.xr.getDepthSensingMesh();Mt!==null&&vh(Mt,I,-1/0,R.sortObjects)}vh(b,I,0,R.sortObjects),E.finish(),z!==null&&z.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(Ht,Re),In=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,In&&vt.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),Se===!0&&Y.beginShadows();let B=T.state.shadowsArray;if(st.render(B,b,I),Se===!0&&Y.endShadows(),(O&&P.hasRenderPass())===!1){let Mt=E.opaque,lt=E.transmissive;if(T.setupLights(),I.isArrayCamera){let mt=I.cameras;if(lt.length>0)for(let Et=0,Ft=mt.length;Et<Ft;Et++){let $t=mt[Et];vf(Mt,lt,b,$t)}In&&vt.render(b);for(let Et=0,Ft=mt.length;Et<Ft;Et++){let $t=mt[Et];_f(E,b,$t,$t.viewport)}}else lt.length>0&&vf(Mt,lt,b,I),In&&vt.render(b),_f(E,b,I)}$!==null&&G===0&&(kt.updateMultisampleRenderTarget($),kt.updateRenderTargetMipmap($)),O&&P.end(R),b.isScene===!0&&b.onAfterRender(R,b,I),ct.resetDefaultState(),W=-1,j=null,M.pop(),M.length>0?(T=M[M.length-1],kt.setTextureUnits(T.state.textureUnits),Se===!0&&Y.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,z!==null&&z.renderEnd()};function vh(b,I,H,O){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let Mt=I.isArrayCamera?He:Jt;if(!b.frustumCulled||b.intersectsFrustum(Mt)){O&&Ge.setFromMatrixPosition(b.matrixWorld).applyMatrix4(me);let lt=Q.update(b),mt=b.material;mt.visible&&E.push(b,lt,mt,H,Ge.z,null,I)}}else if(b.isMesh||b.isLine||b.isPoints){let Mt=I.isArrayCamera?He:Jt;if(!b.frustumCulled||b.intersectsFrustum(Mt)){let lt=Q.update(b),mt=b.material;if(O&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ge.copy(b.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Ge.copy(lt.boundingSphere.center)),Ge.applyMatrix4(b.matrixWorld).applyMatrix4(me)),Array.isArray(mt)){let Et=lt.groups;for(let Ft=0,$t=Et.length;Ft<$t;Ft++){let St=Et[Ft],qt=mt[St.materialIndex];qt&&qt.visible&&E.push(b,lt,qt,H,Ge.z,St,I)}}else mt.visible&&E.push(b,lt,mt,H,Ge.z,null,I)}}}let ot=b.children;for(let Mt=0,lt=ot.length;Mt<lt;Mt++)vh(ot[Mt],I,H,O)}function _f(b,I,H,O){let{opaque:B,transmissive:ot,transparent:Mt}=b;T.setupLightsView(H),Se===!0&&Y.setGlobalState(R.clippingPlanes,H),O&&rt.viewport(xt.copy(O)),B.length>0&&Io(B,I,H),ot.length>0&&Io(ot,I,H),Mt.length>0&&Io(Mt,I,H),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function vf(b,I,H,O){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[O.id]===void 0){let St=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[O.id]=new Sn(1,1,{generateMipmaps:!0,type:St?si:gn,minFilter:Bi,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let ot=T.state.transmissionRenderTarget[O.id],Mt=O.viewport||xt;ot.setSize(Mt.z*R.transmissionResolutionScale,Mt.w*R.transmissionResolutionScale);let lt=R.getRenderTarget(),mt=R.getActiveCubeFace(),Et=R.getActiveMipmapLevel();R.setRenderTarget(ot),R.getClearColor(Z),dt=R.getClearAlpha(),dt<1&&R.setClearColor(16777215,.5),R.clear(),In&&vt.render(H);let Ft=R.toneMapping;R.toneMapping=_i;let $t=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),T.setupLightsView(O),Se===!0&&Y.setGlobalState(R.clippingPlanes,O),Io(b,H,O),kt.updateMultisampleRenderTarget(ot),kt.updateRenderTargetMipmap(ot),ge.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let qt=0,we=I.length;qt<we;qt++){let ue=I[qt],{object:ce,geometry:Je,material:bt,group:cn}=ue;if(bt.side===mn&&ce.layers.test(O.layers)){let ie=bt.side;bt.side=Xe,bt.needsUpdate=!0,yf(ce,H,O,Je,bt,cn),bt.side=ie,bt.needsUpdate=!0,St=!0}}St===!0&&(kt.updateMultisampleRenderTarget(ot),kt.updateRenderTargetMipmap(ot))}R.setRenderTarget(lt,mt,Et),R.setClearColor(Z,dt),$t!==void 0&&(O.viewport=$t),R.toneMapping=Ft}function Io(b,I,H){let O=I.isScene===!0?I.overrideMaterial:null;for(let B=0,ot=b.length;B<ot;B++){let Mt=b[B],{object:lt,geometry:mt,group:Et}=Mt,Ft=Mt.material;Ft.allowOverride===!0&&O!==null&&(Ft=O),lt.layers.test(H.layers)&&yf(lt,I,H,mt,Ft,Et)}}function yf(b,I,H,O,B,ot){z!==null&&B.isNodeMaterial&&z.setObject(b,B),b.onBeforeRender(R,I,H,O,B,ot),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(R,I,H,O,b,ot),B.transparent===!0&&B.side===mn&&B.forceSinglePass===!1?(B.side=Xe,B.needsUpdate=!0,R.renderBufferDirect(H,I,O,B,b,ot),B.side=xi,B.needsUpdate=!0,R.renderBufferDirect(H,I,O,B,b,ot),B.side=mn):R.renderBufferDirect(H,I,O,B,b,ot),b.onAfterRender(R,I,H,O,B,ot)}function Mf(b){let I=0;for(let H of b)H.texture!==null&&I++;return I}function la(b,I,H){I.isScene!==!0&&(I=yn);let O=Dt.get(b),B=T.state.lights,ot=T.state.shadowsArray,Mt=B.state.version,lt=K.getParameters(b,B.state,ot,I,H,T.state.lightProbeGridArray),mt=K.getProgramCacheKey(lt),Et=O.programs;O.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let Ft=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;O.envMap=A.get(b.envMap||O.environment,Ft),O.envMapRotation=O.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,Et===void 0&&(b.addEventListener("dispose",Vt),Et=new Map,O.programs=Et,O.programVariants=new Map);let $t=Et.get(mt);if($t!==void 0){if(O.currentProgram===$t&&O.lightsStateVersion===Mt)return Sf(b,lt),$t}else lt.uniforms=K.getUniforms(b),z!==null&&b.isNodeMaterial&&z.build(b,H,lt),b.onBeforeCompile(lt,R),$t=K.acquireProgram(lt,mt),Et.set(mt,$t),O.uniforms=lt.uniforms;let St=O.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(St.clippingPlanes=Y.uniform),Sf(b,lt),O.needsLights=Om(b),O.lightsStateVersion=Mt,O.needsLights&&(St.ambientLightColor.value=B.state.ambient,St.sunLights.value=B.state.sun,St.sunLightShadows.value=B.state.sunShadow,St.directionalLights.value=B.state.directional,St.directionalLightShadows.value=B.state.directionalShadow,St.spotLights.value=B.state.spot,St.spotLightShadows.value=B.state.spotShadow,St.rectAreaLights.value=B.state.rectArea,St.ltc_1.value=B.state.rectAreaLTC1,St.ltc_2.value=B.state.rectAreaLTC2,St.pointLights.value=B.state.point,St.pointLightShadows.value=B.state.pointShadow,St.hemisphereLights.value=B.state.hemi,St.sunShadowMatrix.value=B.state.sunShadowMatrix,St.sunShadowCascade.value=B.state.sunShadowCascade,St.directionalShadowMatrix.value=B.state.directionalShadowMatrix,St.spotLightMatrix.value=B.state.spotLightMatrix,St.spotLightMap.value=B.state.spotLightMap,St.pointShadowMatrix.value=B.state.pointShadowMatrix),O.numLightProbeGrids=Mf(T.state.lightProbeGridArray),O.currentProgram=$t,O.uniformsList=null,$t}function Dm(b,I,H,O,B){let ot=Dt.get(b),Mt=ot.currentProgram.id+","+O+","+B,lt=ot.programVariants.get(Mt);return lt===void 0?(lt=la(b,I,H),ot.programVariants.set(Mt,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=O,ot.toneMapping=B),lt}function bf(b){if(b.uniformsList===null){let I=b.currentProgram.getUniforms();b.uniformsList=Ur.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function Sf(b,I){let H=Dt.get(b);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function Um(b,I,H,O,B){I.isScene!==!0&&(I=yn),kt.resetTextureUnits();let ot=I.fog,Mt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,lt=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:jt.workingColorSpace,mt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Et=A.get(O.envMap||Mt,mt),Ft=O.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,$t=!!H.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),St=!!H.morphAttributes.position,qt=!!H.morphAttributes.normal,we=!!H.morphAttributes.color,ue=_i;O.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ue=R.toneMapping);let ce=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Je=ce!==void 0?ce.length:0,bt=Dt.get(O),cn=T.state.lights;if(Se===!0&&(Pn===!0||b!==j)){let de=b===j&&O.id===W;Y.setState(O,b,de)}let ie=!1,vs=!1;O.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==cn.state.version||B.isBatchedMesh&&bt.batching===!1||!B.isBatchedMesh&&bt.batching===!0||B.isBatchedMesh&&bt.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&bt.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&bt.instancing===!1||!B.isInstancedMesh&&bt.instancing===!0||B.isSkinnedMesh&&bt.skinning===!1||!B.isSkinnedMesh&&bt.skinning===!0||B.isInstancedMesh&&bt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&bt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&bt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&bt.instancingMorph===!1&&B.morphTexture!==null||bt.envMap!==Et||O.fog===!0&&bt.fog!==ot||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==Y.numPlanes||bt.numIntersection!==Y.numIntersection)||bt.vertexAlphas!==Ft||bt.vertexTangents!==$t||bt.morphTargets!==St||bt.morphNormals!==qt||bt.morphColors!==we||bt.morphTargetsCount!==Je||bt.numLightProbeGrids!==Mf(T.state.lightProbeGridArray)?ie=!0:(bt.outputColorSpace!==lt||bt.toneMapping!==ue)&&(vs=!0):(ie=!0,bt.__version=O.version);let $e=bt.currentProgram;(ie===!0||vs===!0)&&($e=vs===!0?Dm(O,I,B,lt,ue):la(O,I,B),z&&O.isNodeMaterial&&z.onUpdateProgram(O,$e,bt));let Lo=!1,Ki=!1,ys=!1,ee=$e.getUniforms(),Oe=bt.uniforms;if(rt.useProgram($e.program)&&(Lo=!0,Ki=!0,ys=!0),O.id!==W&&(W=O.id,Ki=!0),Lo||j!==b){rt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ee.setValue(N,"projectionMatrix",b.projectionMatrix),ee.setValue(N,"viewMatrix",b.matrixWorldInverse);let Ne=ee.map.cameraPosition;Ne!==void 0&&Ne.setValue(N,Yn.setFromMatrixPosition(b.matrixWorld)),xe.logarithmicDepthBuffer&&ee.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&ee.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),j!==b&&(j=b,Ki=!0,ys=!0)}if(bt.needsLights&&(cn.state.sunShadowMap.length>0&&ee.setValue(N,"sunShadowMap",cn.state.sunShadowMap,kt),cn.state.directionalShadowMap.length>0&&ee.setValue(N,"directionalShadowMap",cn.state.directionalShadowMap,kt),cn.state.spotShadowMap.length>0&&ee.setValue(N,"spotShadowMap",cn.state.spotShadowMap,kt),cn.state.pointShadowMap.length>0&&ee.setValue(N,"pointShadowMap",cn.state.pointShadowMap,kt)),B.isSkinnedMesh){ee.setOptional(N,B,"bindMatrix"),ee.setOptional(N,B,"bindMatrixInverse");let de=B.skeleton;de&&(de.boneTexture===null&&de.computeBoneTexture(),ee.setValue(N,"boneTexture",de.boneTexture,kt))}B.isBatchedMesh&&(ee.setOptional(N,B,"batchingTexture"),ee.setValue(N,"batchingTexture",B._matricesTexture,kt),ee.setOptional(N,B,"batchingIdTexture"),ee.setValue(N,"batchingIdTexture",B._indirectTexture,kt),ee.setOptional(N,B,"batchingColorTexture"),B._colorsTexture!==null&&ee.setValue(N,"batchingColorTexture",B._colorsTexture,kt));let Kn=H.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&C.update(B,H,$e),(Ki||bt.receiveShadow!==B.receiveShadow)&&(bt.receiveShadow=B.receiveShadow,ee.setValue(N,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(Oe.envMapIntensity.value=I.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=_v()),Ki){if(ee.setValue(N,"toneMappingExposure",R.toneMappingExposure),bt.needsLights&&Fm(Oe,ys),ot&&O.fog===!0&&it.refreshFogUniforms(Oe,ot),it.refreshMaterialUniforms(Oe,O,pt,Pt,T.state.transmissionRenderTarget[b.id]),bt.needsLights&&bt.numLightProbeGrids>0){let de=S,Ne=0;for(let hi of T.state.lightProbeGridArray)hi.texture!==null&&(de.textures[Ne]=hi.texture,de.min[Ne]=hi.boundingBox.min,de.max[Ne]=hi.boundingBox.max,de.resolution[Ne]=hi.resolution,de.intensity[Ne]=hi.intensity,Ne++);for(let hi in de)de[hi].length=Ne;Oe.probesSH.value=de.textures,Oe.probesMin.value=de.min,Oe.probesMax.value=de.max,Oe.probesResolution.value=de.resolution,Oe.probesIntensity.value=de.intensity}Ur.upload(N,bf(bt),Oe,kt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Ur.upload(N,bf(bt),Oe,kt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&ee.setValue(N,"center",B.center),ee.setValue(N,"modelViewMatrix",B.modelViewMatrix),ee.setValue(N,"normalMatrix",B.normalMatrix),ee.setValue(N,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){let de=O.uniformsGroups;for(let Ne=0,hi=de.length;Ne<hi;Ne++){let Tf=de[Ne];ht.update(Tf,$e),ht.bind(Tf,$e)}}return $e}function Fm(b,I){b.ambientLightColor.needsUpdate=I,b.sunLights.needsUpdate=I,b.sunLightShadows.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function Om(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(b,I,H){let O=Dt.get(b);O.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Dt.get(b.texture).__webglTexture=I,Dt.get(b.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:H,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,I){let H=Dt.get(b);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,H=0){$=b,J=I,G=H;let O=null,B=!1,ot=!1;if(b){let lt=Dt.get(b);if(lt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(N.FRAMEBUFFER,lt.__webglFramebuffer),xt.copy(b.viewport),_t.copy(b.scissor),Zt=b.scissorTest,rt.viewport(xt),rt.scissor(_t),rt.setScissorTest(Zt),W=-1;return}else if(lt.__webglFramebuffer===void 0)kt.setupRenderTarget(b);else if(lt.__hasExternalTextures)kt.rebindTextures(b,Dt.get(b.texture).__webglTexture,Dt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ft=b.depthTexture;if(lt.__boundDepthTexture!==Ft){if(Ft!==null&&Dt.has(Ft)&&(b.width!==Ft.image.width||b.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(b)}}let mt=b.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(ot=!0);let Et=Dt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Et[I])?O=Et[I][H]:O=Et[I],B=!0):b.samples>0&&kt.useMultisampledRTT(b)===!1?O=Dt.get(b).__webglMultisampledFramebuffer:Array.isArray(Et)?O=Et[H]:O=Et,xt.copy(b.viewport),_t.copy(b.scissor),Zt=b.scissorTest}else xt.copy(Nt).multiplyScalar(pt).round(),_t.copy(le).multiplyScalar(pt).round(),Zt=pe;if(H!==0&&(O=D),rt.bindFramebuffer(N.FRAMEBUFFER,O)&&rt.drawBuffers(b,O),rt.viewport(xt),rt.scissor(_t),rt.setScissorTest(Zt),B){let lt=Dt.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,lt.__webglTexture,H)}else if(ot){let lt=I;for(let mt=0;mt<b.textures.length;mt++){let Et=Dt.get(b.textures[mt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+mt,Et.__webglTexture,H,lt)}}else if(b!==null&&H!==0){let lt=Dt.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,lt.__webglTexture,H)}W=-1};function wf(b){let I=Dt.get(b);return(I.__readFormat!==b.format||I.__readType!==b.type)&&(I.__readFormat=b.format,I.__readType=b.type,I.__formatReadable=xe.textureFormatReadable(b.format),I.__typeReadable=xe.textureTypeReadable(b.type)),I}this.readRenderTargetPixels=function(b,I,H,O,B,ot,Mt,lt=0){if(!(b&&b.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Dt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(mt=mt[Mt]),Array.isArray(mt)&&(mt=mt[0]),mt){let Et=rt.getBoundFramebuffer(N.READ_FRAMEBUFFER);rt.bindFramebuffer(N.READ_FRAMEBUFFER,mt);try{let Ft=b.textures[lt],$t=Ft.format,St=Ft.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+lt);let qt=wf(Ft);if(qt.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-O&&H>=0&&H<=b.height-B&&N.readPixels(I,H,O,B,nt.convert($t),nt.convert(St),ot)}finally{rt.bindFramebuffer(N.READ_FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(b,I,H,O,B,ot,Mt,lt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Dt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(mt=mt[Mt]),Array.isArray(mt)&&(mt=mt[0]),mt)if(I>=0&&I<=b.width-O&&H>=0&&H<=b.height-B){let Et=rt.getBoundFramebuffer(N.READ_FRAMEBUFFER);rt.bindFramebuffer(N.READ_FRAMEBUFFER,mt);let Ft=b.textures[lt],$t=Ft.format,St=Ft.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+lt);let qt=wf(Ft);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,we),N.bufferData(N.PIXEL_PACK_BUFFER,ot.byteLength,N.STREAM_READ),N.readPixels(I,H,O,B,nt.convert($t),nt.convert(St),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(N.READ_FRAMEBUFFER,Et);let ue=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Zd(N,ue,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,we),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ot),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(we),N.deleteSync(ue),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,I=null,H=0){let O=Math.pow(2,-H),B=Math.floor(b.image.width*O),ot=Math.floor(b.image.height*O),Mt=I!==null?I.x:0,lt=I!==null?I.y:0;kt.setTexture2D(b,0),rt.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,Mt,lt,B,ot),rt.unbindTexture()},this.copyTextureToTexture=function(b,I,H=null,O=null,B=0,ot=0){let Mt,lt,mt,Et,Ft,$t,St,qt,we,ue=b.isCompressedTexture?b.mipmaps[ot]:b.image;if(H!==null)Mt=H.max.x-H.min.x,lt=H.max.y-H.min.y,mt=H.isBox3?H.max.z-H.min.z:1,Et=H.min.x,Ft=H.min.y,$t=H.isBox3?H.min.z:0;else{let ee=Math.pow(2,-B);Mt=Math.floor(b.width*ee),lt=Math.floor(b.height*ee),b.isDataArrayTexture?mt=ue.depth:b.isData3DTexture?mt=Math.floor(ue.depth*ee):mt=1,Et=0,Ft=0,$t=0}O!==null?(St=O.x,qt=O.y,we=O.z):(St=0,qt=0,we=0);let ce=nt.convert(I.format),Je=nt.convert(I.type),bt;I.isData3DTexture?(kt.setTexture3D(I,0),bt=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(kt.setTexture2DArray(I,0),bt=N.TEXTURE_2D_ARRAY):(kt.setTexture2D(I,0),bt=N.TEXTURE_2D),rt.activeTexture(N.TEXTURE0),rt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),rt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),rt.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);let cn=rt.getParameter(N.UNPACK_ROW_LENGTH),ie=rt.getParameter(N.UNPACK_IMAGE_HEIGHT),vs=rt.getParameter(N.UNPACK_SKIP_PIXELS),$e=rt.getParameter(N.UNPACK_SKIP_ROWS),Lo=rt.getParameter(N.UNPACK_SKIP_IMAGES);rt.pixelStorei(N.UNPACK_ROW_LENGTH,ue.width),rt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ue.height),rt.pixelStorei(N.UNPACK_SKIP_PIXELS,Et),rt.pixelStorei(N.UNPACK_SKIP_ROWS,Ft),rt.pixelStorei(N.UNPACK_SKIP_IMAGES,$t);let Ki=b.isDataArrayTexture||b.isData3DTexture,ys=I.isDataArrayTexture||I.isData3DTexture;if(b.isDepthTexture){let ee=Dt.get(b),Oe=Dt.get(I),Kn=Dt.get(ee.__renderTarget),de=Dt.get(Oe.__renderTarget);rt.bindFramebuffer(N.READ_FRAMEBUFFER,Kn.__webglFramebuffer),rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Ne=0;Ne<mt;Ne++)Ki&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Dt.get(b).__webglTexture,B,$t+Ne),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Dt.get(I).__webglTexture,ot,we+Ne)),N.blitFramebuffer(Et,Ft,Et+Mt,Ft+lt,St,qt,St+Mt,qt+lt,N.DEPTH_BUFFER_BIT,N.NEAREST);rt.bindFramebuffer(N.READ_FRAMEBUFFER,null),rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||Dt.has(b)){let ee=Dt.get(b),Oe=Dt.get(I);rt.bindFramebuffer(N.READ_FRAMEBUFFER,k),rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let Kn=0;Kn<mt;Kn++)Ki?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ee.__webglTexture,B,$t+Kn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ee.__webglTexture,B),ys?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.__webglTexture,ot,we+Kn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Oe.__webglTexture,ot),B!==0?N.blitFramebuffer(Et,Ft,Et+Mt,Ft+lt,St,qt,St+Mt,qt+lt,N.COLOR_BUFFER_BIT,N.NEAREST):ys?N.copyTexSubImage3D(bt,ot,St,qt,we+Kn,Et,Ft,Mt,lt):N.copyTexSubImage2D(bt,ot,St,qt,Et,Ft,Mt,lt);rt.bindFramebuffer(N.READ_FRAMEBUFFER,null),rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ys?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(bt,ot,St,qt,we,Mt,lt,mt,ce,Je,ue.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(bt,ot,St,qt,we,ue.width,ue.height,mt,ce,ue.data):N.texSubImage3D(bt,ot,St,qt,we,Mt,lt,mt,ce,Je,ue):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ot,St,qt,Mt,lt,ce,Je,ue.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ot,St,qt,ue.width,ue.height,ce,ue.data):N.texSubImage2D(N.TEXTURE_2D,ot,St,qt,Mt,lt,ce,Je,ue);rt.pixelStorei(N.UNPACK_ROW_LENGTH,cn),rt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ie),rt.pixelStorei(N.UNPACK_SKIP_PIXELS,vs),rt.pixelStorei(N.UNPACK_SKIP_ROWS,$e),rt.pixelStorei(N.UNPACK_SKIP_IMAGES,Lo),ot===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&N.generateMipmap(bt),rt.unbindTexture()},this.initRenderTarget=function(b){Dt.get(b).__webglFramebuffer===void 0&&kt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?kt.setTextureCube(b,0):b.isData3DTexture?kt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?kt.setTexture2DArray(b,0):kt.setTexture2D(b,0),rt.unbindTexture()},this.resetState=function(){J=0,G=0,$=null,rt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var oe=(i,t=0,e=1)=>i<t?t:i>e?e:i,Rt=(i,t,e)=>i+(t-i)*e,wn=(i,t,e)=>(e=oe((e-i)/(t-i)),e*e*(3-2*e));function Tn(i){let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Vu=i=>new At(i),uo=new L(.5,.62,.46).normalize(),sn={uTime:{value:0},uSun:{value:uo},uSunC:{value:Vu("#ffe9c8")},uHaze:{value:Vu("#e2d3c0")},uSky:{value:Vu("#4f90dc")},uDen:{value:68e-5},uNight:{value:0},uTA:{value:null},uPath:{value:null},uAmb:{value:1}},vv=`uniform highp sampler2D uPath;
vec4 pth(float s,out float a){float f=max(s,0.);int i=int(f);vec4 A=texelFetch(uPath,ivec2(i&2047,0),0),B=texelFetch(uPath,ivec2((i+1)&2047,0),0);vec4 r=mix(A,B,f-float(i));a=r.w;return r;}
vec3 bendP(vec3 w,out float a){vec4 q=pth(-w.z,a);float e=min(-w.z,0.);return q.xyz+vec3(cos(a)*w.x+sin(a)*e,w.y,sin(a)*w.x-cos(a)*e);}
vec3 bendN(vec3 n,float a){return vec3(cos(a)*n.x-sin(a)*n.z,n.y,sin(a)*n.x+cos(a)*n.z);}
`;function Up(i){return i.replace("#include <common>",`#include <common>
`+vv).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
float bA;{vec4 q0=vec4(position,1.);
#ifdef USE_INSTANCING
q0=instanceMatrix*q0;objectNormal=mat3(instanceMatrix)*objectNormal;
#endif
q0=modelMatrix*q0;pth(-q0.z,bA);objectNormal=normalize(bendN(mat3(modelMatrix)*objectNormal,bA));}`).replace("#include <defaultnormal_vertex>","vec3 transformedNormal=(viewMatrix*vec4(objectNormal,0.)).xyz;").replace("#include <project_vertex>",`{vec4 q0=vec4(transformed,1.);
#ifdef USE_INSTANCING
q0=instanceMatrix*q0;
#endif
float a0;transformed=bendP((modelMatrix*q0).xyz,a0);}vec4 mvPosition=viewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;`).replace("#include <worldpos_vertex>","vec4 worldPosition=vec4(transformed,1.);")}var Wu=new Cr({depthPacking:Mu});Wu.onBeforeCompile=i=>{Object.assign(i.uniforms,sn),i.vertexShader=Up(i.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;")).replace("#include <common>","#include <common>")};var Fp=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*vn(p);p=p*2.03+vec2(17.1,9.7);a*=.5;}return s*1.15;}
`,yv="uniform vec3 uHaze;uniform float uDen;vec3 air(vec3 c,vec3 w){float l=max(length(w-cameraPosition)-18.,0.);return mix(c,uHaze*.86,1.-exp(-l*uDen));}",Mv=`vec3 bmp(vec3 N,vec3 P,float h,float k){vec3 a=dFdx(P),b=dFdy(P);vec3 r1=cross(b,N),r2=cross(N,a);float d=dot(a,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*N-k*g);}
vec3 T(vec2 p,float l){return texture(uTA,vec3(p,l)).rgb*3.33;}
float arch(vec2 q,float w,float h){float x=abs(q.x);float top=h-w*(.55*pow(clamp(x/w,0.,1.),2.2)+.18*abs(sin(x/w*7.)));return min(w-x,min(q.y,top-q.y));}`,bv={solid:`float k=vK.z;vec2 p=vK.xy;gR=.85;
if(k<.5)diffuseColor.rgb*=.9+.2*vn(p*3.);
else if(k<1.5){vec3 t=T(p*.42,0.);diffuseColor.rgb*=t;gH=t.g*.014;gK=1.;}
else if(k<2.5){vec3 t=T(p.yx*.6,1.);diffuseColor.rgb*=mix(vec3(1),t,.8);gH=t.g*.01;gK=1.;gR=.65;}
else if(k<3.5){vec3 t=T(p*.5,3.);diffuseColor.rgb*=t;gH=t.g*.02;gK=1.;gR=.5;}
else if(k<4.5){vec3 t=T(p*.09,4.)*.6+T(p*.31,4.)*.4;diffuseColor.rgb*=t;gH=t.g*.05;gK=1.;}
else if(k<5.5){gE=1.;gR=.3;}
else if(k<6.5){gR=.07;}
else if(k<7.5){diffuseColor.rgb*=.82+.36*vn(p*30.);gR=.95;}
else{float st=floor(k+.001),fl=floor(fract(k+.001)*10.+.5);bool sand=st==11.||st==12.||st==13.;vec2 m=st==10.||st==11.?p*vec2(2.7,1.):p;
 vec3 t;if(sand){t=T(m*.36,0.);gH=t.g*.012;}else if(st==9.){t=mix(vec3(1),T(m*.4,5.),.8);gH=t.g*.004;}else{t=mix(vec3(1),T(m*.23,2.),.75)*mix(vec3(1),T(m*.61+.3,5.),.6);gH=t.g*.006;}gK=1.;
 vec3 c=diffuseColor.rgb*t;float dirt=fb(m*vec2(.9,.22)+3.);
 if(!sand){float pe=smoothstep(.66,.70,fb(m*.75+7.)+.10*smoothstep(1.4,.0,m.y));c=mix(c,vec3(.55,.43,.33)*T(m*.5,7.),pe*.55);}
 c*=mix(1.,.70,smoothstep(.45,.85,dirt)*.75);c*=mix(.62,1.,smoothstep(0.,1.1,m.y+.25*vn(m*3.)));
 if(st==10.||st==11.){float F=floor(p.y/3.1);float y=p.y-F*3.1;vec2 id=vec2(floor(p.x),F);float h=h21(id*.37+1.7),h2=h21(id*.61+9.2);float px=(fract(p.x)-.5)*2.7;float aa=max(fwidth(p.y),.004);float vis=smoothstep(.9,.25,aa)*step(F+.5,fl)*step(-.5,F);
  bool door=F<.5&&h>.62;float w=door?.52:.36+.14*h2,b=door?.05:.95,ht=door?2.15:1.45;float skip=step(h2,.86);
  float d=arch(vec2(px,y-b),w,ht),fr=arch(vec2(px,y-b+.12),w+.16,ht+.28);
  vec3 trim=sand?vec3(.80,.60,.42):mix(vec3(.93,.92,.88),vec3(.16,.30,.58),step(.62,h2));vec3 wd=h<.3?vec3(.10,.24,.30):h<.55?vec3(.33,.16,.08):h<.8?vec3(.06,.16,.34):vec3(.05,.06,.07);
  float pan=smoothstep(.02,.05,abs(px))*smoothstep(.03,.06,abs(y-b-.75));wd*=.6+.55*pan;
  float A=smoothstep(-aa,aa,fr)*skip*vis,B=smoothstep(-aa,aa,d)*skip*vis;c=mix(c,trim*.8,A*.85);c=mix(c,wd,B);gR=mix(gR,.4,B);
  float ch=smoothstep(.09,.05,abs(y-2.82))*vis;c=mix(c,c*1.18+.02,ch);c*=1.-.42*smoothstep(2.2,2.74,y)*step(y,2.76)*vis;c*=1.-.25*smoothstep(.2,.0,y)*vis*step(.5,F);}
 if(st==12.){c*=.80+.35*fb(p*vec2(.35,.05));c*=mix(1.,.72,smoothstep(.1,.0,abs(fract(p.y/7.)-.5)-.44));}
 if(st==13.){vec2 q=vec2(p.x/2.3,p.y/3.7);vec2 id=floor(q);vec2 f=(fract(q)-vec2(.5,.18))*vec2(2.3,3.7);float aa=max(fwidth(p.y),.01);float d=arch(f,.62,2.2),v=smoothstep(1.3,.3,aa);float jl=step(.35,fract(f.x*5.))*step(.35,fract(f.y*5.));c=mix(c,c*1.22,smoothstep(-aa,aa,d+.18)*v);c=mix(c,vec3(.20,.10,.06)*(1.+1.2*jl*smoothstep(.2,.03,aa)),smoothstep(-aa,aa,d)*v*.92);c*=1.-.35*smoothstep(.16,.0,abs(fract(q.y)-.93))*v;}
 diffuseColor.rgb=c;}`,ground:`vec2 p=vS;float n=fb(p*.11),m=vn(p*1.7);
vec3 sand=T(p*.16,7.)*vec3(.80,.55,.33)*(.78+.45*n);float rp=sin((p.y*2.2+p.x*.7+fb(p*.35)*9.)*2.);sand*=1.+.07*rp*smoothstep(.5,1.,vL.x);
vec3 t=T(p*.30,6.);vec3 pv=t*vec3(.44,.375,.32)*(.72+.5*fb(p*.5));
vec2 q=vec2(p.x/1.1,p.y/.72);q.x+=step(1.,mod(floor(q.y),2.))*.5;vec2 id=floor(q),f=fract(q);float jt=min(min(f.x,1.-f.x)*1.1,min(f.y,1.-f.y)*.72);float aa=max(fwidth(p.y),.004);
vec3 st=T(p*.36,0.)*vec3(.62,.41,.27)*(.80+.34*h21(id));st*=mix(.52,1.,smoothstep(.012,.03+aa,jt));
vec3 cb=T(p*.3+.4,0.)*vec3(.46,.42,.40)*(.74+.42*h21(id+7.));cb*=mix(.5,1.,smoothstep(.01,.028+aa,jt));
vec3 c=mix(mix(pv,cb,.72),st,smoothstep(1.2,1.8,vL.x));float dst=smoothstep(.46,.64,fb(p*.28+9.)+.08*m)*.55;c=mix(c,T(p*.16,7.)*vec3(.60,.44,.30),dst);c=mix(c,sand,clamp(1.-abs(vL.x-1.),0.,1.));
float dr=smoothstep(1.4,.0,vL.y);c*=1.-.34*dr*step(vL.x,.5)-.2*dr*step(1.5,vL.x);
gR=.93;gH=dot(c,vec3(.33))*.03;gK=1.;diffuseColor.rgb=c;`,water:"vec2 p=vS;float a=vn(p*vec2(.8,.45)+vec2(uTime*.35,uTime*.22)),b=vn(p*2.1-vec2(uTime*.5,uTime*.17));gH=(a*.7+b*.3)*.14;gK=1.;gR=.12;diffuseColor.rgb*=.82+.36*a;diffuseColor.rgb+=vec3(.5,.42,.30)*smoothstep(.62,.9,a*b+.2)*.35;",cast:`float k=vM;vec3 p=vB;vec3 c=diffuseColor.rgb;gR=.78;
if(k>.5&&k<1.5){vec2 u=vec2(atan(p.x,p.z+.0001)*.32+p.x*.6,p.y)*22.;vec2 g=fract(u)-.5,i=floor(u);float d=length(g);float on=step(.35,h21(i*.71));c=mix(c,vec3(1.,.86,.55),smoothstep(.20,.12,d)*on*smoothstep(.9,.3,fwidth(u.y)));c*=.88+.2*vn(p.xy*30.);gR=.72;}
else if(k>1.5&&k<2.5){vec2 u=vec2(atan(p.x,p.z+.0001)*.32+p.x*.6,p.y)*11.;vec2 g=abs(fract(u)-.5);float d=g.x+g.y;c=mix(c,vec3(1.,.74,.26),smoothstep(.24,.19,d)*step(.06,d)*smoothstep(.9,.3,fwidth(u.y))*.9);gR=.55;}
else if(k>2.5&&k<3.5){float w=sin((p.y*30.+abs(fract(p.x*5.+p.z*4.)-.5)*9.));c=mix(c,mix(c,vec3(1.,.93,.78),.72),smoothstep(.1,.45,w)*smoothstep(.09,.02,fwidth(p.y)));gR=.8;}
else if(k>3.5&&k<4.5){gR=.30;gM=.75;c*=1.25;}
else if(k>4.5){gR=.12;}
else c*=.93+.12*vn(p.xy*26.);
diffuseColor.rgb=c;`,plain:""};function bi(i,t={}){let e=t.clearcoat!==void 0,n=new(e?Va:is)({vertexColors:!0,roughness:.85,metalness:0,...(({flag:s,bend:r,...a})=>a)(t)});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,sn);let r=s.vertexShader,a=s.fragmentShader,l=(i==="cast"?"varying float vM;varying vec3 vB;":i==="solid"?"varying vec3 vK;":i==="ground"?"varying vec3 vL;varying vec2 vS;":i==="water"?"varying vec2 vS;":"")+"varying vec3 vW;";r=r.replace("#include <common>",`#include <common>
`+l+(i==="cast"?"attribute float aM;":i==="solid"?"attribute vec3 aK;":i==="ground"?"attribute vec3 aL;":"")+(t.flag?"attribute float aW;uniform float uTime;":"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(i==="cast"?"vM=aM;vB=position;":i==="solid"?"vK=aK;":i==="ground"?"vL=aL;vS=vec2(position.x,position.z+mod(modelMatrix[3].z,630.));":i==="water"?"vS=vec2(position.x,position.z+mod(modelMatrix[3].z,630.));":"")+(t.flag?"{float q=uTime*3.6+position.x*1.3+position.z*1.7;transformed+=vec3(sin(q),.35*sin(q*1.7),cos(q*.9))*aW*.10;}":"")).replace("#include <project_vertex>",t.bend?`#include <project_vertex>
vW=transformed;`:`#include <project_vertex>
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vW=(modelMatrix*q).xyz;}`),t.bend&&(r=Up(r)),a=a.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray uTA;uniform float uTime;uniform vec3 uSunC;float gR,gH=0.,gK=0.,gE=0.,gM=0.;`+Fp+Mv+yv+l).replace("void main() {","void main() {gR=roughness;").replace("#include <color_fragment>",`#include <color_fragment>
{`+bv[i]+"}").replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=max(metalness,gM);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(gK>0.)normal=bmp(normal,-vViewPosition,gH,1.);`).replace("#include <opaque_fragment>",(t.flag?`outgoingLight+=diffuseColor.rgb*uSunC*.35;
`:i==="cast"?`{float rm=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);outgoingLight+=uSunC*rm*.22*(.4+diffuseColor.rgb);}
`:"")+`#include <opaque_fragment>
gl_FragColor.rgb=air(gl_FragColor.rgb,vW);`),i==="solid"&&(a=a.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vColor.rgb*gE*1.4;")),s.vertexShader=r,s.fragmentShader=a},n.customProgramCacheKey=()=>i+(e?"p":"")+(t.flag?"f":"")+(t.bend?"b":""),n}function fo(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Oa(s);return n&&(r.colorSpace=Te),r.anisotropy=4,r}function Op(){let i=new Bn({uniforms:{...sn},side:Xe,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:Fp+`uniform vec3 uSun,uSunC,uHaze,uSky;uniform float uTime,uNight;varying vec3 vD;void main(){vec3 d=normalize(vD);float y=max(d.y,0.);vec3 c=mix(uHaze*.95,uSky,smoothstep(0.,.42,y));c=mix(c,uSky*vec3(.62,.72,.86),smoothstep(.35,1.,y));vec2 q=d.xz/(d.y+.18)*1.4+uTime*.004;float n=fb(q+fb(q*2.)*.8);c=mix(c,mix(vec3(1.,.96,.90),vec3(.16,.16,.30),uNight),smoothstep(.56,.92,n)*.5*smoothstep(.03,.25,y));{vec2 g=d.xz/(d.y+.35)*90.;vec2 id=floor(g);float h=h21(id*.173+3.1);c+=vec3(1.,.95,.85)*uNight*step(.965,h)*smoothstep(.34,.05,length(fract(g)-.5))*smoothstep(.02,.2,y)*(.6+.4*sin(uTime*2.+h*90.));}float s=max(dot(d,uSun),0.);c+=uSunC*(pow(s,8.)*.12+pow(s,180.)*.5);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),t=new he(new Ga(10,32,20),i);return t.frustumCulled=!1,t.renderOrder=-10,t}var Ae=(...i)=>new L(...i),Uc=new At,rn=class{constructor(){this.p=[],this.n=[],this.c=[],this.k=[],this.i=[],this.w=[],this.m=new Bt,this.st=[]}push(t){return this.st.push(this.m.clone()),this.m.multiply(t),this}pop(){return this.m=this.st.pop(),this}at(t,e,n,s=0,r=0,a=0,l=1){return this.push(new Bt().compose(Ae(t,e,n),new fn().setFromEuler(new On(r,s,a,"YXZ")),typeof l=="number"?Ae(l,l,l):Ae(...l)))}add(t,e,n,s,r=0,a,l,o){let c=this.p.length/3,h=new Ot().getNormalMatrix(this.m),u=Ae(),f=this.m.determinant()<0;Uc.set(s);for(let d=0;d<t.length;d++){u.copy(t[d]).applyMatrix4(this.m),this.p.push(u.x,u.y,u.z),u.copy(e[d]).applyMatrix3(h).normalize(),this.n.push(u.x,u.y,u.z);let p=l?l(t[d],d):1;this.c.push(Uc.r*p,Uc.g*p,Uc.b*p);let x=a?a[d]:[t[d].x+t[d].z,t[d].y];this.k.push(x[0],x[1],r),this.w.push(o?o[d]:0)}for(let d=0;d<n.length;d+=3)f?this.i.push(c+n[d],c+n[d+2],c+n[d+1]):this.i.push(c+n[d],c+n[d+1],c+n[d+2]);return this}box(t,e,n,s,r,a,l,o=0,c={}){let h=[],u=[],f=[],d=[],p=c.t??1,x=c.tz??p,m=s/2,g=a/2,v=c.sh||0,w=(M,P,R,U,z,D,k)=>{let V=h.length;h.push(M,P,R,U),u.push(z,z,z,z),d.push([0,e],[D,e],[D,e+k],[0,e+k]),f.push(V,V+1,V+2,V,V+2,V+3)},S=(M,P,R)=>Ae(t+M*m*(P?p:1),e+(P?r:0),n+R*g*(P?x:1)+(P?v:0)),E=Math.atan2(m*(1-p),r),T=Math.atan2(g*(1-x),r);w(S(-1,0,1),S(1,0,1),S(1,1,1),S(-1,1,1),Ae(0,Math.sin(T),Math.cos(T)),s,r),w(S(1,0,-1),S(-1,0,-1),S(-1,1,-1),S(1,1,-1),Ae(0,Math.sin(T),-Math.cos(T)),s,r),w(S(1,0,1),S(1,0,-1),S(1,1,-1),S(1,1,1),Ae(Math.cos(E),Math.sin(E),0),a,r),w(S(-1,0,-1),S(-1,0,1),S(-1,1,1),S(-1,1,-1),Ae(-Math.cos(E),Math.sin(E),0),a,r);let _=h.length;return w(S(-1,1,1),S(1,1,1),S(1,1,-1),S(-1,1,-1),Ae(0,1,0),s,a),c.nb||w(S(-1,0,-1),S(1,0,-1),S(1,0,1),S(-1,0,1),Ae(0,-1,0),s,a),this.add(h,u,f,l,o,d,c.ao?(M=>M.y>e+.01?1:c.ao):null)}grid(t,e,n,s,r=0,a={}){let l=[],o=[],c=[],h=[];for(let f=0;f<=n;f++)for(let d=0;d<=e;d++){let p=d/e,x=f/n,m=t(p,x),g=Math.min(p+.001,1),v=Math.max(g-2*.001,0),w=Math.min(x+.001,1),S=Math.max(w-2*.001,0),E=t(g,x).clone().sub(t(v,x)).cross(t(p,w).clone().sub(t(p,S)));E.lengthSq()<1e-16&&E.set(0,1,0),E.normalize(),a.flip&&E.negate(),l.push(m.clone()),o.push(E),h.push(a.uv?a.uv(p,x):[p*(a.us||1),x*(a.vs||1)])}for(let f=0;f<n;f++)for(let d=0;d<e;d++){let p=f*(e+1)+d;a.flip?c.push(p,p+e+1,p+1,p+1,p+e+1,p+e+2):c.push(p,p+1,p+e+1,p+1,p+e+2,p+e+1)}return this.add(l,o,c,typeof s=="function"?"#fff":s,r,h,a.sh)}sweep(t,e,n,s=0,r={}){let a=new ka(t.map(d=>Ae(d[0],d[1],d[2])),!1,"centripetal"),l=r.n||(t.length-1)*(r.d||4),o=r.up?Ae(...r.up):Ae(0,1,0),c=d=>{let p=d*(t.length-1),x=Math.min(p|0,t.length-2),m=p-x,g=m*m*(3-2*m),v=t[x],w=t[x+1];return[Rt(v[3],w[3],g),Rt(v[4]??v[3],w[4]??w[3],g),Rt(v[5]||2,w[5]||2,g)]},h=[],u=o.clone();for(let d=0;d<=l;d++){let p=d/l,x=a.getPoint(p),m=a.getTangent(p),g=m.clone().cross(u);g.lengthSq()<1e-6&&g.set(1,0,0),g.normalize();let v=g.clone().cross(m).normalize();r.fix||(u=v),h.push([x,g,v,c(p)])}let f=(d,p)=>{let x=p*l,m=Math.min(x|0,l-1),g=x-m,v=h[m],w=h[m+1],S=d*Math.PI*2,E=[0,1,2].map(k=>Rt(v[3][k],w[3][k],g)),T=2/E[2],_=Math.cos(S),M=Math.sin(S),P=Math.sign(_)*Math.abs(_)**T*E[0],R=Math.sign(M)*Math.abs(M)**T*E[1],U=v[0].clone().lerp(w[0],g),z=v[1].clone().lerp(w[1],g),D=v[2].clone().lerp(w[2],g);return U.addScaledVector(z,P).addScaledVector(D,R)};if(this.grid(f,e,l,n,s,{us:r.us||1,vs:r.vs||1,flip:!0,sh:r.sh}),!r.open)for(let d of[0,1]){let p=[],x=[],m=[],g=a.getTangent(d).multiplyScalar(d?1:-1);for(let w=0;w<e;w++)p.push(f(w/e,d)),x.push(g);p.push(a.getPoint(d)),x.push(g);for(let w=0;w<e;w++)d?m.push(e,(w+1)%e,w):m.push(e,w,(w+1)%e);if(p[0].clone().sub(p[e]).cross(p[1].clone().sub(p[e])).dot(g)*(d?-1:1)<0)for(let w=0;w<m.length;w+=3)[m[w+1],m[w+2]]=[m[w+2],m[w+1]];this.add(p,x,m,n,s)}return this}tube(t,e,n,s,r=0,a=8,l=n){return this.sweep([[...t,n],[...e,l]],a,s,r,{n:1,up:Math.abs(e[1]-t[1])>.9*Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])?[0,0,1]:[0,1,0]})}ball(t,e,n,s,r,a,l,o=0,c=12,h={}){return this.grid((u,f)=>{let d=f*Math.PI*(h.half?.5:1),p=u*Math.PI*2;return Ae(t+s*Math.sin(d)*Math.cos(p),e+r*Math.cos(d),n+a*Math.sin(d)*Math.sin(p))},c,Math.ceil(c*(h.half?.35:.6)),l,o,{sh:h.sh})}lathe(t,e,n,s=0,r={}){let a=(l,o)=>{let c=o*(t.length-1),h=Math.min(c|0,t.length-2),u=c-h,f=l*Math.PI*2,d=Rt(t[h][0],t[h+1][0],u);return Ae(d*Math.cos(f),Rt(t[h][1],t[h+1][1],u),d*Math.sin(f))};return this.grid(a,e,(t.length-1)*(r.d||1),n,s,{us:r.us||1,vs:r.vs||1,flip:!0})}quad(t,e,n,s,r,a=0,l,o,c){let h=Ae(...t),u=Ae(...e),f=Ae(...n),d=Ae(...s);return c=c?Ae(...c):u.clone().sub(h).cross(d.clone().sub(h)).normalize(),this.add([h,u,f,d],[c,c,c,c],[0,1,2,0,2,3],r,a,l||[[0,0],[1,0],[1,1],[0,1]],null,o)}geo(t=!1){let e=new Ee,n=(s,r,a)=>e.setAttribute(s,new ae(r,a));if(n("position",this.p,3),n("normal",this.n,3),n("color",this.c,3),t){let s=[];for(let r=0;r<this.k.length;r+=3)s.push(this.k[r],this.k[r+1]);n("uv",s,2),n("aW",this.w,1)}else n("aK",this.k,3);return e.setIndex(this.i),e}};var Bp=[["left","Move left"],["right","Move right"],["jump","Jump"],["slide","Slide"],["dash","Dash"],["pause","Pause"]],zp={left:["ArrowLeft","KeyA"],right:["ArrowRight","KeyD"],jump:["Space","ArrowUp"],slide:["ArrowDown","KeyS"],dash:["KeyW","KeyE"],pause:["KeyP",""]},kp=i=>JSON.parse(JSON.stringify(i)),Sv=i=>{try{return JSON.parse(localStorage.getItem(i))}catch{return null}},Hp=(i,t)=>{try{localStorage.setItem(i,JSON.stringify(t))}catch{}},an=Object.assign(kp(zp),Sv("rm_keys")||{}),wv={ArrowRight:"\u2192",ArrowLeft:"\u2190",ArrowUp:"\u2191",ArrowDown:"\u2193",Space:"Space",ShiftLeft:"Left Shift",ShiftRight:"Right Shift",ControlLeft:"Left Ctrl",ControlRight:"Right Ctrl",AltLeft:"Left Alt",AltRight:"Right Alt",Enter:"Enter",Backspace:"Backspace",Tab:"Tab",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Minus:"-",Equal:"=",Backquote:"`",CapsLock:"Caps"},Fc=i=>i?wv[i]||i.replace(/^Key|^Digit/,"").replace(/^Numpad/,"Num "):"\u2013",Oc=i=>{for(let t in an)if(an[t].includes(i))return t};function Gp(i,t,e){for(let n in an)an[n]=an[n].map((s,r)=>s===e&&!(n===i&&r===t)?"":s);an[i][t]=e,Hp("rm_keys",an)}function Vp(){Object.assign(an,kp(zp)),Hp("rm_keys",an)}var _o={};zm(_o,{M:()=>Hc,N:()=>wi,NZ:()=>Gi,TEX:()=>Gc,ZL:()=>Fe,ZONES:()=>Si,bend:()=>xo,extend:()=>Bs,grade:()=>zs,head:()=>dn,pos:()=>Me,py:()=>Xu,reset:()=>Vc,wid:()=>ze,zi:()=>ai});var wi=2048,Hc=wi-1,Fe=210,Si=[["The blue lanes",3.7],["The spice bazaar",4.7],["The lake ghats",4.6],["The desert camp",5.6],["The stepwell",4.4],["The sun fort",4.4],["The night fair",5]],Gi=Si.length,ai=i=>Math.floor(Math.max(i,0)/Fe)%Gi,Wp=new Float32Array(wi),Xp=new Float32Array(wi),zr=new Float32Array(wi),qp=new Float32Array(wi),Yp=new Float32Array(wi),Zp=new Float32Array(wi),po=new Float32Array(wi*4),Gc=new es(po,wi,1,en,tn),Tv=[.8,.2,0,1.2,0,7,0],mo=0,Bc=0,zc=0,Os=0,kc=0,go,En;function Vc(i){go=Tn(i),mo=0,Bc=0,zc=0,Os=0,kc=0,En={a:44,l:30,g:-30},Bs(400)}function Bs(i){if(!(mo>=i)){for(;mo<i;mo++){let t=mo,e=t&Hc,n=ai(t);if(t>=En.a+En.l){let h=n===2||n===3||n===4,u=t+8+go()*30,f=(24+go()*24)*(h?1.7:1),d=go()<.5?-1:1;Math.abs(Os)>.55&&(d=Os>0?-1:1),En={a:u,l:f,g:d*(18+go()*(n===4?10:32))}}let s=En.g*Math.PI/180/(En.l*.78)*wn(En.a,En.a+En.l*.22,t)*(1-wn(En.a+En.l*.78,En.a+En.l,t)),r=Os+(kc+s)/4;Os+=(kc+s)/2,kc=s,t&&(Bc+=Math.sin(r),zc-=Math.cos(r));let a=t%Fe/Fe,l=Math.sin(Math.PI*oe((a-.08)/.84))**2;Wp[e]=Bc,Xp[e]=zc,Yp[e]=Os,Zp[e]=s,zr[e]=Tv[n]*l*(n===5?1:Math.sin(a*9));let o=Math.round(t/Fe),c=o*Fe;qp[e]=o>0&&Math.abs(t-c)<8?Rt(Si[(o-1)%Gi][1],Si[o%Gi][1],wn(c-7,c+7,t)):Si[n][1],po[e*4]=Bc,po[e*4+1]=zr[e],po[e*4+2]=zc,po[e*4+3]=Os}Gc.needsUpdate=!0}}var Hi=(i,t)=>{let e=Math.max(t,0),n=Math.floor(e),s=i[n&Hc];return s+(i[n+1&Hc]-s)*(e-n)},ze=i=>Hi(qp,i),dn=i=>Hi(Yp,i),xo=i=>Hi(Zp,i),Xu=i=>Hi(zr,i),zs=i=>(Hi(zr,i+3)-Hi(zr,i-3))/6,Me=(i,t=0,e=0,n=new L)=>{let s=dn(i),r=Math.min(0,i);return n.set(Hi(Wp,i)+Math.cos(s)*t+Math.sin(s)*r,Hi(zr,i)+e,Hi(Xp,i)+Math.sin(s)*t-Math.cos(s)*r)};var Ev=(...i)=>new L(...i),wS=Math.PI*2,Wc=(i,t,e=!0)=>{let n=new he(i.geo?i.geo():i,t);return n.castShadow=e,n.receiveShadow=!0,n},xn=["#e8811c","#c8202f","#f0b41e","#d81e6b","#1f8a5b","#7a2f8f","#1d5fa8","#e6552a"];var vo=(i,t,e)=>{let n=Math.abs(i*2-1);return e-t*(.27*n**2.2+.075*Math.abs(Math.sin(n*7)))};function te(i,t,e,n,s,r,a,l=0,o=14){return i.grid((c,h)=>Ev(t+(c-.5)*s,e+h*vo(c,s,r),n),o,1,a,l,{uv:(c,h)=>[c*s,h*r]})}var Av=[["#f08a1c","#e67a10"],["#d8202a","#b51820"],["#f2c21e","#e0a812"],["#5a9a34","#437d26"],["#e9e0c8","#d6c8a4"],["#7a2f6a","#5f2352"]];function Xc(i,t,e,n,s,r,a,l=Av[a()*6|0]){let c=Math.max(3,Math.round(s/.125)),h=Math.max(3,Math.round(r/.135));i.box(t,e,n,s-.12,.15,r-.12,l[0],0,{nb:1,t:.72,tz:.8});for(let u=0;u<3;u++){let f=c-u,d=h-u;for(let p=0;p<f;p++)for(let x=0;x<d;x++)u<2&&p&&x&&p<f-1&&x<d-1||i.ball(t-s/2+.06+u*.06+p*.122,e+.056+u*.075,n-r/2+.06+u*.065+x*.132,.056*1.12,.056*1.12,.056*1.12,l[(p*3+x+u)%2],0,5,{half:!0})}}var ks=30,Hs=16,kr=1e3,Hr=25,qu=Hs+kr*Hr,Gr=i=>Math.min(Hr,Math.floor(Math.max(i-Hs,0)/kr)+1),Rv=[1.18,1.4,1.62,1.82,1.98],Cv=(i,t)=>(i<=5?Rv[i-1]:1.98+(i-5)*1.02/20)*(t?1.08:1),Yu=/hole|sacks|hay|stones|ditch|drum|dog|matka/,cs=/line|beam|rope|flags/,Pv=/beam|rope|ditch|flags/,yo=(i,t)=>Cv(Gr(i),t);function Vr(i,t){let e=i%7;if(i<1||e===0||e===6)return null;let n=Tn(t*31+i*977);return n(),n()>(e===2||e===4?.55:.04)?null:{a:i*ks+5,b:i*ks+25,q:n()<.5?-1:1}}var Kp=[["pots","sacks","cow","man","woman","dog","drum","moto","auto","line","hole","ditch","bed","matka","flags"],["cart","sacks","auto","woman","man","line","pots","cow","stall","drum","bed","moto","elephant","matka"],["stones","line","man","woman","dog","cow","ditch","sacks","drum","bed","rope","elephant","matka","stall"],["camel","horse","hay","rope","stones","ditch","pots","bed","camel","hay","matka","dog"],["stones","beam","ditch","hole","pots","drum","rope","bed","woman","stones","matka"],["beam","stones","cannon","drum","ditch","hay","guard","bed","cannon","elephant","flags"],["cart","stall","line","bed","sacks","man","woman","pots","flags","moto","elephant","matka","stall","flags"]],Iv={auto:[-6,-4],moto:[-9,-6],drum:[-5,-4],matka:[-4,-3],horse:[-8,-6],cart:[1.1,1.3]},Jp=["sacks","hay","stones","pots","man"],Yc=class{constructor(t,e=Hs,n=!1){this.seed=t,this.x0=e,this.hard=n,this.r=Tn(t*7+3),this.x=e+34,this.lassi=e+154,this.bull=e+454,this.pz=0,this.lane=null,this.wc=Math.floor(e/ks)+1}upto(t){t=Math.min(t,qu-30);let e=this.r,n=[],s=[],r=[],a=[],l=(o,c,h,u,f=0,d=.8)=>{for(let p=0;p<c;p++){let x=c>1?p/(c-1):0;s.push([o+p*2.1,Rt(h,u,x),d+f*4*x*(1-x)])}};for(;this.wc*ks<t;){let o=Vr(this.wc,this.seed);o&&l(o.a+3.5,6,o.q*9,o.q*9,.35,1.75),this.wc++}for(;this.x<t;){let o=this.x,c=ai(o),h=Si[c][1],u=Gr(o),f=9.8*yo(o,this.hard),d=this.bullOn(o),p=Math.max(f*.8,f*Rt(1.12,.84,wn(1,14,u))*(this.hard?.93:1)*(d?1.15:1)+e()*6);if(Math.min(o%Fe,Fe-o%Fe)<11&&o>Fe/2){this.x+=12;continue}let m=Kp[c][e()*Kp[c].length|0];o<this.x0+114&&!/sacks|cow|man|woman|pots|line|stones/.test(m)&&(m=e()<.5?"sacks":"line"),d&&/bed|man|woman/.test(m)&&(m="stones");let g=Pv.test(m),v=Iv[m],w=M=>oe(M,-h+1,h-1),S=g?0:w((e()*2-1)*(h-.9)),E=0,T=o;this.lane&&o<this.lane.to&&!g&&Math.abs(S-this.lane.z)<1.8&&(S=w(this.lane.z>0?this.lane.z-2.6-e():this.lane.z+2.6+e())),v&&(E=Rt(v[0],v[1],e()),T=E<0?o+85*-E/(f-E):o-E*60/(f-E),E<0&&(this.lane={z:S,to:T})),n.push([m,T,S,E]);let _=null;if(!g&&!v&&m!=="bed"&&m!=="line"&&e()<Rt(.3,.75,wn(1,10,u))+(this.hard?.1:0)){let M=w(S>0?S-3.2-e():S+3.2+e());Math.abs(M-S)>2.8&&(_=M,n.push([Jp[e()*Jp.length|0],o+(e()-.5)*2,M,0]))}if(m==="bed")l(T+1.5,6,S,S,1.9),this.pz=S;else if(Yu.test(m)){let M=g?w(this.pz):S;l(o-4,5,M,M,.95,.75),this.pz=M}else if(cs.test(m)){let M=g?w(this.pz):S;l(o-3.1,4,M,M,0,.42),this.pz=M}else{let M=w(S>0?S-2.6:S+2.6);_!==null&&Math.abs(M-_)<1.6&&(M=w((S+_)/2)),l(o-4.2,5,M,M,0),this.pz=M}p>17&&l(o+6.2,Math.min(4,(p-12)/2.1|0),this.pz,w(this.pz+(e()-.5)*2.5)),o>this.lassi&&(r.push([o+p/2,w((e()*2-1)*2.4)]),this.lassi=o+f*(17+e()*8)),this.x+=p}for(;this.bull<t;){let o=9.8*yo(this.bull,this.hard),c=this.bull+o*12;a.push([this.bull,c]),this.lastBull=[this.bull,c],this.bull=c+o*(30+e()*12)}return{objs:n,flow:s,cups:r,chase:a}}bullOn(t){let e=this.lastBull;return e&&t>e[0]-10&&t<e[1]||t>this.bull-10&&t<this.bull+200}};var Gs=(...i)=>new L(...i),Lv=Math.PI*2,$p=3.1,Mo=["#6ea3dc","#4f86cc","#86b6e4","#5b94d6","#9cc4ea","#3f74bd","#78a8d8"],jp=["#d59a6a","#c98a5c","#dba878","#cf9468"],Xr=["#eee3cc","#f0d9a8","#f0e9dc","#eac0a0","#f2dfe0","#e6cf9a"],Qp=["#e2b7a0","#a9c8ae","#f0cf8c","#e59a86"],Wr=class{constructor(t){this.r=t}front(t,e,n){let s=this.r,r=(e.ax-e.bx)/e.L,a=(e.az-e.bz)/e.L;t.push(new Bt().makeBasis(Gs(r,0,a),Gs(0,1,0),Gs(e.nx,0,e.nz)).setPosition(e.bx,e.y,e.bz));let l=e.L,o=Math.max(1,Math.round(l/2.75)),c=l/o,h=e.z>0,u=e.st===11,f=u?"#e6bd90":["#f3efe6","#f3efe6","#1f4b94","#d59a6a"][e.tr*4|0],d=Mo.includes(e.col),p=["#1f5a78","#7a3a1a","#14406e","#2f6b4a","#4a2412"][s()*5|0],x="#d59a6a";for(let g=0;g<o;g++){let v=Rt(e.g[1],e.g[0],(g+.5)/o)-e.y;t.box((g+.5)*c,v-1.2,.05,c,1.65,.12,x,1)}for(let g=1;g<=e.f;g++){let v=g*$p-.16;if(t.box(l/2,v,.08,l,.13,.18,f,u?1:9),g===e.f||s()<.4){t.box(l/2,v+.13,.28,l,.07,.58,x,1);for(let w=0;w<=o*2;w++)t.box(oe(w*c/2,.08,l-.08),v-.12,.2,.09,.25,.34,x,1,{tz:.5})}}let m=Math.max(2,Math.round(l/.62));for(let g=0;g<m;g++)te(t,(g+.5)*l/m,e.H+.16,.012,.36,e.par*.62,d?"#dbe9f6":"#8a5a3a",0,6);t.box(l/2,e.H+e.par,-.06,l+.06,.08,.34,f,9);for(let g=0;g<o;g++){let v=(g+.5)*c,w=Rt(e.g[1],e.g[0],v/l)-e.y,S=s();if((e.z===0?S<.82:S<.2)&&c>1.7)this.shop(t,v,w,c,s,n,e);else if(g===o>>1||S>.55){let M=Math.min(w+.34,.05);t.box(v,w-.4,.17,1.05+.7,M-w+.4-.17,.34,x,1),t.box(v,w-.4,.09,1.05+.4,M-w+.4,.18,x,1),te(t,v,M,.05,1.05+.52,2.15+.44,h&&d?"#f4f1ea":x,h&&d?9:1),te(t,v,M,.075,1.05+.26,2.15+.24,d?"#c96a2a":f,9),te(t,v,M,.1,1.05,2.15,p,2),t.box(v,M,.11,.035,2.15-.45,.02,"#1a120c");for(let P=0;P<3;P++)for(let R of[-1,1])t.box(v+R*1.05*.25,M+.18+P*.6,.105,.34,.42,.025,p,2);t.ball(v+.07,M+1.05,.14,.03,.03,.03,"#d9a52c",0,6);for(let P=0;P<9;P++){let R=P/8*2-1;t.ball(v+R*(1.05/2+.12),M+2.15+.13-.1*(1-R*R)-.12*Math.abs(R),.13,.045,.045,.04,P%2?"#ff9a1c":"#ffc62a",7,5)}if(h&&s()<.55)for(let P of[-1,1])c>2.4&&this.motif(t,v+P*(1.05/2+.58),M+1,.06,d)}else if(this.win(t,v,.95,s,f,p,u),s()<.5)for(let T=0;T<2;T++){let _=v-.3+T*.6;t.at(_,w,.32),t.lathe([[.1,0],[.17,.1],[.15,.24],[.17,.27]],9,"#b5552f");for(let M=0;M<7;M++)t.ball(Math.cos(M*.9)*.12,.4+M%3*.09,Math.sin(M*.9)*.12,.1,.1,.1,M%4?"#4f7a2e":"#d81e6b",7,5);t.pop()}for(let T=1;T<e.f;T++){let _=T*$p,M=s();M<.3&&c>1.9?this.jharokha(t,v,_+.15,s,u?e.col:s()<.5?"#d59a6a":f,p):M<.45&&c>1.9?this.balc(t,v,_,c,f,p,s):M<.94&&this.win(t,v,_+.95,s,f,p,u)}}if(s()<.6){let g=s()<.5?.12:l-.12;t.tube([g,-1,.1],[g,e.H,.1],.045,"#7a6a5c",0,6)}t.pop()}motif(t,e,n,s,r){let a=r?"#f6f2ea":"#c8502a",l="#c8202f";for(let o=0;o<8;o++){let c=o/8*Lv;t.at(e+Math.cos(c)*.13,n+Math.sin(c)*.13,s,0,0,c),t.ball(0,0,0,.075,.04,.008,o%2?a:l,0,6),t.pop()}t.ball(e,n,s,.05,.05,.012,"#f2b01e",0,7);for(let o=0;o<5;o++)t.ball(e+(o-2)*.09,n-.42+.05*Math.abs(o-2),s,.03,.05,.008,a,0,5)}win(t,e,n,s,r,a,l){let o=.72+s()*.2,c=1.42;te(t,e,n-.1,.03,o+.36,c+.3,r,l?1:9),te(t,e,n,.055,o,c,s()<.35?"#1d2a33":a,2);let h=s()<.4;for(let u of[-1,1])t.at(e+u*o/2,n,.07,h?-u*1.1:0),t.box(-u*o/4,0,.02,o/2-.02,c*.66,.035,a,2),t.box(-u*o/4,.1,.04,o/2-.14,c*.22,.02,a,2),t.box(-u*o/4,.1+c*.3,.04,o/2-.14,c*.22,.02,a,2),t.pop();t.box(e,n-.17,.1,o+.5,.08,.22,"#d59a6a",1),t.box(e,n+c+.16,.2,o+.62,.06,.42,"#d59a6a",1);for(let u of[-1,1])t.box(e+u*(o/2+.18),n+c-.06,.13,.07,.23,.24,"#d59a6a",1,{tz:.5});if(s()<.3)for(let u=0;u<3;u++)t.box(e-.25+u*.25,n-.62-u%2*.1,.13,.22,.52+u%2*.1,.02,xn[s()*8|0],7)}balc(t,e,n,s,r,a,l){let o=Math.min(s*.9,2.4);t.box(e,n-.02,.36,o,.12,.72,"#d59a6a",1);for(let h of[-1,0,1])t.box(e+h*o*.42,n-.36,.2,.12,.36,.42,"#d59a6a",1,{tz:.4});te(t,e,n+.1,.03,1.28,2.35,r,9),te(t,e,n+.1,.05,.95,2.1,a,2),t.box(e,n+.98,.69,o,.07,.07,r,0);let c=Math.round(o/.2);for(let h=0;h<=c;h++)t.box(e-o/2+.03+h*(o-.06)/c,n+.1,.69,.045,.9,.045,h%2?r:"#c98a5c",0);for(let h of[-1,1])t.box(e+h*(o/2-.03),n+.98,.36,.06,.07,.66,r,0);if(l()<.5)for(let h=0;h<4;h++)t.box(e-o*.33+h*o*.22,n+.42,.75,o*.17,.62,.02,xn[l()*8|0],7)}jharokha(t,e,n,s,r,a){for(let h=0;h<4;h++)t.box(e,n-.62+h*.15,.72*.13+h*.075*.95,1.55*(.45+.16*h),.16,.72*(.26+.21*h),r,1);t.box(e,n,.72/2+.02,1.55+.12,.1,.72+.08,r,1),te(t,e,n+.1,.03,1.55-.2,2,"#2a1a12",0);for(let h of[-1,-.34,.34,1])t.box(e+h*(1.55/2-.05),n+.1,.72-.05,.085,1.72,.085,r,0);for(let h of[-1,1])t.box(e+h*(1.55/2-.05),n+.1,.1,.085,1.72,.085,r,0);t.box(e,n+.1,.72-.03,1.55-.1,.62,.05,r,13);for(let h of[-1,1])t.box(e+h*(1.55/2-.04),n+.1,.72/2,.05,.62,.72-.1,r,1);for(let h=0;h<3;h++){let u=e+(h-1)*1.45/3;t.grid((f,d)=>{let p=Math.abs(f*2-1),x=1.52-.36*p**2.2-.05*Math.abs(Math.sin(p*7));return Gs(u+(f-.5)*(1.55-.1)/3,n+Rt(x,1.84,d),.72-.02)},8,1,r,0,{})}t.box(e,n+1.82,.72/2+.08,1.55+.42,.07,.72+.36,r,1),t.grid((h,u)=>{let f=h*2-1,d=u;return Gs(e+f*(1.55/2+.1),n+1.89+(.5*(1-f*f)**.6+.02)*Math.sin(Math.min(1,d*1)*Math.PI*.5+0)*1-.12*f*f*0,(.72+.12)*(1-d*.95))},12,5,r,9,{flip:!1}),t.grid((h,u)=>{let f=h*2-1;return Gs(e+f*(1.55/2+.1),n+1.89+u*.02,.72+.12)},4,1,r,0);for(let h of[-.35,0,.35])t.sweep([[e+h,n+2.34-.25*Math.abs(h),.22,.05],[e+h,n+2.48-.25*Math.abs(h),.22,.03],[e+h,n+2.66-.25*Math.abs(h),.22,.006]],6,"#d9a52c",0,{n:3,up:[0,0,1]})}shop(t,e,n,s,r,a,l){let o=s-.36,c=n+.22,h=2.18;t.box(e,n-.4,.26,s-.1,.62,.52,"#c98a5c",1),t.box(e,c,.03,o,h,.05,"#1c130e",0),t.box(e,c+h-.02,.12,o+.14,.3,.24,["#5f6a72","#2f6f8a","#6f7a80"][r()*3|0],3);for(let d of[-1,1])t.box(e+d*(o/2+.03),c,.1,.12,h,.2,"#e9dcc4",9);let u=r()*5|0,f=d=>c+.55+d*.52;t.box(e,c,.2,o-.1,.42,.3,["#7a4a2a","#2f6f8a","#8f2d2a"][r()*3|0],2);for(let d=0;d<3;d++){t.box(e,f(d)-.03,.1,o-.1,.03,.14,"#8a5f38",2);let p=Math.round(o/(u===1?.12:.2));for(let x=0;x<p;x++){let m=e-o/2+.12+x*(o-.2)/p,g=xn[(x*3+d*5+(r()*2|0))%8];u===0?t.box(m,f(d),.12,.17,.1+.28*r(),.12,g,7):u===1?t.sweep([[m,f(d),.12,.05],[m,f(d)+.34,.12,.05]],7,g,0,{n:1,up:[0,0,1]}):u===2?t.lathe&&(t.at(m,f(d),.13),t.lathe([[.05,0],[.09,.1],[.06,.24],[.08,.28]],7,["#b5552f","#1f5fa8","#e9e4d6"][x%3]),t.pop()):t.box(m,f(d),.12,.15,.22,.12,g,0)}}if(u<2)for(let d=0;d<Math.round(o/.5);d++){let p=e-o/2+.3+d*.5;t.box(p,c+h-1.15-.2*(d%2),.36,.4,1.05+.2*(d%2),.03,xn[(d*2+(r()*3|0))%8],7),t.box(p,c+h-1.05-.2*(d%2),.38,.4,.06,.02,"#f2c230",7)}else if(u===2)for(let d=0;d<5;d++)t.at(e-o/2+.25+d*(o-.4)/5,n+.22,.42),t.lathe([[.1,0],[.17,.12],[.09,.3],[.13,.36]],9,["#b5552f","#1f5fa8","#e9e4d6","#c98b3a"][d%4]),t.pop();else Xc(t,e,c+.42,.24,o-.3,.26,r);if(r()<.7){let d=Math.max(4,Math.round(s/.35)),p=xn[r()*8|0];for(let x=0;x<d;x++){let m=e-s/2+.05+x*(s-.1)/d,g=m+(s-.1)/d,v=x%2?p:"#f4ecdc",w=c+h+.42;for(let S of[0,1]){let E=[m,w,.15],T=[g,w,.15],_=[g,w-.42,1.12],M=[m,w-.42,1.12];S?t.quad(M,_,T,E,v,7):t.quad(E,T,_,M,v,7)}t.box((m+g)/2,w-.6,1.12,g-m,.19,.015,v,7)}}if(a.signs=a.signs||[],r()<.85&&s>2){let d=Math.min(s-.3,2.3),p=Gs(e,c+h+.72,.34).applyMatrix4(t.m);a.signs.push({p,w:d,h:.52,nx:l.nx,nz:l.nz,i:r()*12|0}),t.box(e,c+h+.44,.26,d+.08,.58,.1,"#3a2a20",2)}}chhatri(t,e,n,s){for(let r of[-1,1])for(let a of[-1,1])t.box(r*e/2,0,a*e/2,.17,n*.6,.17,s,1);t.box(0,n*.6,0,e+.8,.12,e+.8,s,1),t.lathe([[e*.62,n*.62],[e*.66,n*.74],[e*.52,n*.93],[e*.2,n*1.06],[.07,n*1.1],[.05,n*1.35]],14,s,9,{d:2})}flagp(t,e,n,s,r){t.m.tube([e,n,s],[e,n+3.2,s],.025,"#8a8f94",0,5),t.f.quad([e,n+2.5,s],[e+.9,n+2.75,s+.15],[e+.9,n+2.8,s+.15],[e,n+3.2,s],["#f08a1c","#e8621c","#c8202f"][r()*3|0],7)}};var Zc={},tm,Zu;async function em(i){let t=await(await fetch(i)).arrayBuffer();new Uint8Array(t)[0]===31&&(t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let e=new DataView(t),n=e.getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,8,n))),r=8+n;tm=bi("cast",{side:xi});let a=(o,[c,h])=>new o(t,r+c,h),l=(o,c,h,u,f)=>{let d=o.N,p=c.length,x=a(Int16Array,o.q),m=a(Float32Array,o.h),g=Float32Array.from({length:d},(E,T)=>T*o.d/(d-1)),v=[];for(let E=0;E<p;E++){let T=new Float32Array(d*4);for(let _=0;_<d;_++)for(let M=0;M<4;M++)T[_*4+M]=x[(_*p+E)*4+M]/32767;v.push(new rs(c[E]+".quaternion",g,T))}let w=u[0],S=new Float32Array(d*3);for(let E=0;E<d;E++)S[E*3]=w.x+m[E*3]*f,S[E*3+1]=w.y+m[E*3+1]*f,S[E*3+2]=w.z+(o.hz===0?0:m[E*3+2]*f);v.push(new as(c[0]+".position",g,S));for(let[E,T]of o.mv||[])v.push(new as(c[E]+".position",g,a(Float32Array,T)));return new Ps(o.n,o.d,v)};for(let o of s){if(o.name==="_human"){Zu=o;continue}let c=o.v,h=a(Uint16Array,o.p),u=new Float32Array(c*3);for(let v=0;v<c*3;v++)u[v]=o.min[v%3]+h[v]/65535*o.size[v%3];let f=a(Uint8Array,o.c),d=new Float32Array(c*3),p=new Float32Array(c);for(let v=0;v<c;v++){for(let w=0;w<3;w++)d[v*3+w]=(f[v*4+w]/255)**2;p[v]=f[v*4+3]}let x=new Ee;x.setAttribute("position",new _e(u,3)),x.setAttribute("normal",new _e(a(Int8Array,o.n),3,!0)),x.setAttribute("color",new _e(d,3)),x.setAttribute("aM",new _e(p,1)),x.setAttribute("skinIndex",new _e(a(Uint8Array,o.j),4)),x.setAttribute("skinWeight",new _e(a(Uint8Array,o.w),4,!0)),x.setIndex(new _e(a(c>65535?Uint32Array:Uint16Array,o.i),1));let m=o.bones.map((v,w)=>new L(...o.pos.slice(w*3,w*3+3))),g={};for(let v of o.hum?Zu.clips:o.clips)g[v.n]=l(v,o.bones,o.par,m,o.hum?m[0].y/Zu.hip:1);Zc[o.name]={g:x,rest:m,bones:o.bones,par:o.par,clips:g,s:o.sc||1,h:o.min[1]+o.size[1],hum:!!o.hum}}}var hs=class{constructor(t,e){let n=this.d=Zc[t];this.k=t,this.o=new ve;let s=n.bones.map((l,o)=>{let c=new Tr;return c.name=l,c.position.copy(n.rest[o]),n.par[o]>=0&&c.position.sub(n.rest[n.par[o]]),c});this.b={},s.forEach((l,o)=>{n.par[o]>=0&&s[n.par[o]].add(l),this.b[n.bones[o]]=l});let r=this.m=new Na(n.g,e||tm);r.add(s[0]),r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,this.i=new ve,this.i.rotation.y=Math.PI,this.i.scale.setScalar(n.s),this.i.add(r),this.o.add(this.i),r.updateMatrixWorld(!0);let a=n.rest.map(l=>new Bt().makeTranslation(-l.x,-l.y,-l.z));r.bind(new Da(s,a),new Bt),this.mx=new ja(r),this.a={},this.now=null}act(t){return this.a[t]||(this.a[t]=this.mx.clipAction(this.d.clips[t]))}play(t,e={}){if(this.now===t&&!e.again)return this.act(t);let n=this.act(t),s=this.now&&this.act(this.now);return n.reset(),n.setLoop(e.once?Sc:wc,1e9),n.clampWhenFinished=!!e.once,n.timeScale=e.rate||1,n.setEffectiveWeight(1),e.at&&(n.time=e.at),n.play(),s&&s!==n&&e.fade!==0?s.crossFadeTo(n,e.fade??.12,!1):s&&s!==n&&s.stop(),this.now=t,n}rate(t){this.now&&(this.act(this.now).timeScale=t)}step(t){this.mx.update(t)}},qr={};async function nm(i){let t=await new Response((await fetch(i)).body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),e=new DataView(t),n=e.getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,8,n))),r=8+n;for(let a of s){let l=a.v,o=new Uint16Array(t,r+a.p,l*3),c=new Uint8Array(t,r+a.c,l*4),h=new Int16Array(t,r+a.u,l*2),u=new Float32Array(l*3),f=new Float32Array(l*3),d=new Float32Array(l*3);for(let x=0;x<l;x++){for(let m=0;m<3;m++)u[x*3+m]=a.min[m]+o[x*3+m]/65535*a.size[m],f[x*3+m]=(c[x*4+m]/255)**2*(a.name==="flower"?1.7:1);d[x*3]=h[x*2]/1e3,d[x*3+1]=h[x*2+1]/1e3,d[x*3+2]=c[x*4+3]}let p=qr[a.name]=new Ee;p.setAttribute("position",new _e(u,3)),p.setAttribute("normal",new Cs(new br(new Int8Array(t,r+a.n,l*4),4),3,0,!0)),p.setAttribute("color",new _e(f,3)),p.setAttribute("aK",new _e(d,3)),p.setIndex(new _e(new Uint16Array(t,r+a.i,a.t),1)),p.computeBoundingSphere()}}var Ie=(...i)=>new L(...i),zn=Math.PI*2,im=3.1,Yt=30,An=(i,t)=>i[t()*i.length|0],bo=i=>new At(i),sm=[["#d9dccf","#4a8fe0","#ffeccb",.0016,"#c3daf6","#b89a78",3.7,.62,.75,.62,0],["#efd9b4","#4b98e2","#ffe7bd",.0018,"#cfdcee","#d0a068",3.9,.66,.75,.62,0],["#efd3d2","#6c97d6","#ffd9bc",.0019,"#dccbea","#a0b0b4",3.6,.5,.8,.68,0],["#f3d3a0","#3d8ad8","#ffe2ae",.0024,"#d3deec","#e0aa66",4.2,.6,.75,.62,0],["#f0cb9c","#5b86cc","#ffd094",.0019,"#d0d0ea","#c99a70",4,.5,.8,.6,0],["#f7a870","#5670b4","#ffb068",.0026,"#d6c4e4","#e2a070",4.3,.4,.75,.6,0],["#3b3566","#111640","#a8b8ff",.0022,"#a89cf0","#a86a66",1.5,.58,1.45,.3,1]].map(i=>[bo(i[0]),bo(i[1]),bo(i[2]),i[3],bo(i[4]),bo(i[5]),i[6],i[7],i[8],i[9],i[10]]),Kc=["lanes","bazaar","lake","desert","stepwell","fort","fair"],Nv=[0,0,2,1,2,2,0];function Ku(i,t=1.8){let e=i.p,n=i.n,s=i.c,r=i.k,a=i.i,l=[],o=new Map,c=(u,f)=>{let d=u<f?u*4194304+f:f*4194304+u,p=o.get(d);if(p!==void 0)return p;p=e.length/3;for(let x of[e,n,s,r])for(let m=0;m<3;m++)x.push((x[u*3+m]+x[f*3+m])/2);return r[p*3+2]=r[u*3+2],o.set(d,p),p},h=[];for(let u=0;u<a.length;u+=3)for(h.push(a[u],a[u+1],a[u+2]);h.length;){let f=h.pop(),d=h.pop(),p=h.pop(),x=Math.abs(e[p*3+2]-e[d*3+2]),m=Math.abs(e[d*3+2]-e[f*3+2]),g=Math.abs(e[f*3+2]-e[p*3+2]);if(Math.max(x,m,g)<t){l.push(p,d,f);continue}if(x>=m&&x>=g){let v=c(p,d);h.push(p,v,f,v,d,f)}else if(m>=g){let v=c(d,f);h.push(p,d,v,p,v,f)}else{let v=c(f,p);h.push(p,d,v,v,d,f)}}return i.i=l,i}var Dv=["SPICES","LASSI","BANDHEJ SAREES","TEA STALL","MOJARI SHOES","BANGLES","HANDICRAFTS","SWEETS","TURBANS","KACHORI","POTTERY","SILVER"],Jc=class{constructor(t){this.sc=t,this.mat=bi("solid"),this.bm=bi("solid",{bend:1}),this.fm=bi("solid",{bend:1,flag:1,side:mn}),this.gm=bi("ground",{bend:1}),this.show=this.show.bind(this),this.ch=new Map,this.pool={},this.kinds={},this.seed=1,this.wm=bi("water",{bend:1,roughness:.3,envMapIntensity:.25})}signs(){let t=[["#c8202f","#ffe9b0"],["#1f4fa0","#ffffff"],["#d81e6b","#ffe27a"],["#1f6f4a","#fff4d0"],["#7a3a1a","#ffd98a"],["#7a2f8f","#ffe9b0"],["#f2b01e","#3a1a10"],["#e6552a","#fff6e0"],["#123a6e","#ffc62a"],["#f6efe0","#b51820"],["#b5552f","#fff1d8"],["#2a2a30","#e9eef2"]];return bi("plain",{bend:1,vertexColors:!1,roughness:.7,map:fo(1024,1024,e=>{Dv.forEach((n,s)=>{let r=s%2*512,a=(s>>1)*170;e.fillStyle=t[s][0],e.fillRect(r,a,512,170),e.strokeStyle=t[s][1],e.lineWidth=5,e.strokeRect(r+12,a+12,488,146),e.fillStyle=t[s][1];let l=92;e.textAlign="center";do e.font=`bold ${l-=4}px Georgia`;while(e.measureText(n).width>440);e.fillText(n,r+256,a+85+l*.34);for(let o of[30,482])for(let c of[30,140])e.beginPath(),e.arc(r+o,a+c,7,0,7),e.fill()})})})}house(t,e,n,s,r,a){let l=this.r,o=t.m,c=a.f,h=c*im,u=.75+l()*.4,f=e*r,d=6;o.box(e*(r+d/2),-1.2,-(n+s/2),d,h+u+1.2,s-.06,a.col,a.sand?1:8,{nb:1}),o.box(e*(r+d/2),h+u-.02,-(n+s/2),d-.3,.05,s-.4,a.sand?"#d8b890":"#dccfb8",9);let p=e>0?{ax:f,az:-n-.03,bx:f,bz:-n-s+.03,nx:-1}:{ax:f,az:-n-s+.03,bx:f,bz:-n-.03,nx:1};if(Object.assign(p,{L:s-.06,nz:0,y:0,H:h,f:c,col:a.col,st:a.sand?11:10,s:0,z:a.shop?0:1+(a.z||0),par:u,g:[0,0],tr:l()}),this.F.front(o,p,t),l()<.55){let x=l(),m=e*(r+2+l()*2.4),g=-(n+1.6+l()*(s-3.2));if(o.at(m,h+u,g),x<.4)o.lathe([[.52,.02],[.55,.2],[.55,1],[.45,1.18],[.18,1.25],[0,1.34]],12,l()<.6?"#1c1c20":"#e9e6dc");else if(x<.7)this.F.chhatri(o,1.7,2.6,a.sand?"#e3b083":"#efe6d6");else{for(let v of[-1,1])o.tube([0,0,v*1.4],[0,2,v*1.4],.022,"#8a8f94",0,5);for(let v=0;v<4;v++){let w=-1.1+v*.72;t.f.push(o.m),t.f.quad([0,.9,w-.3],[0,.9,w+.3],[0,1.95,w+.3],[0,1.95,w-.3],An(xn,l),7),t.f.pop()}}o.pop()}}back(t,e,n,s,r){let a=this.r,l=0;for(;l<Yt-1;){let o=Math.min(7+a()*7,Yt-l),c=3+(a()*2.4|0);t.m.box(e*(n+11.5+a()*2),-1,-(l+o/2),8,c*im+1.6,o-.2,An(s,a),r+c/10,{nb:1}),l+=o}}rope(t,e,n,s,r){s+=2.7;let a=this.r,l=t.m,o=18,c=[],h=(a()-.5)*4;for(let u=0;u<=o;u++){let f=u/o;c.push([Rt(-n,n,f),s-.8*(1-(2*f-1)**2),-e+h*f])}if(r===0){l.sweep(c.map(u=>[...u,.009]),4,"#e9e2d0",0,{n:18});for(let u=0;u<o;u++){let f=c[u],d=c[u+1];t.f.add([Ie(...f),Ie(...d),Ie((f[0]+d[0])/2,(f[1]+d[1])/2-.4,(f[2]+d[2])/2)],[Ie(0,0,1),Ie(0,0,1),Ie(0,0,1)],[0,1,2],xn[u%8],7)}}else if(r===1)for(let u=0;u<=o*3;u++){let f=u/o/3;l.ball(Rt(-n,n,f),s-.8*(1-(2*f-1)**2),-e+h*f,.075,.07,.075,u%6<3?"#ff9a1c":"#ffc62a",7,5)}else if(r===3){l.sweep(c.map(u=>[...u,.01]),4,"#2a2420",0,{n:18});for(let u=0;u<=o*2;u++){let f=u/o/2;l.ball(Rt(-n,n,f),s-.8*(1-(2*f-1)**2)-.1,-e+h*f,.075,.095,.075,["#ffd23a","#ff4a6a","#3ad8ff","#7aff6a","#ff9a2a"][u%5],5,7,5)}}else{l.sweep(c.map(u=>[...u,.01]),4,"#2a2420",0,{n:18});for(let u=1;u<o;u+=2){let[f,d,p]=c[u],x=["#ffb84a","#ff7a5a","#7fd0ff","#ffd66a"][(u>>1)%4];l.at(f,d-.42,p),l.lathe([[0,.4],[.05,.38],[.15,.26],[.17,.16],[.12,.04],[.05,0],[0,0]],8,x,5),l.box(0,-.1,0,.1,.1,.1,"#d9a52c"),l.pop()}}}plants(t,e,n){let s=this.r;t.at(e,0,n),t.lathe([[0,0],[.13,0],[.21,.13],[.18,.3],[.22,.34],[.17,.34],[.15,.3]],12,An(["#b5552f","#2f5fa8","#e9dcc4"],s));for(let r=0;r<14;r++){let a=r*2.4,l=.06+.17*s();t.ball(Math.cos(a)*l,.42+s()*.34,Math.sin(a)*l,.11,.09,.11,r%4?An(["#4f7a2e","#5f8f38","#3f6a28"],s):An(["#d81e6b","#ff8a1c","#ffffff"],s),7,5)}t.pop()}mural(t,e,n,s,r,a){let l=t.m,o=r-s,c=e*(n+.02),h=-(s+o/2);l.box(e*(n+.24),-1,h,.44,4.2,o,a?"#d59a6a":"#2a58a8",1),l.box(e*(n+.24),3.2,h,.66,.18,o+.1,"#e3b083",1);for(let d of[s+.2,r-.2])l.box(e*(n+.18),-1,-d,.72,4.75,.6,"#d59a6a",1),l.lathe,l.ball(e*(n+.18),4,-d,.3,.34,.3,"#e3b083",1,10);let u=Math.round(o/3.6),f=(o-1.2)/u;for(let[d,p,x]of[[.02,.22,"#c8202f"],[.24,.05,"#ffc62a"],[2.8,.05,"#ffc62a"],[2.85,.3,"#c8202f"]])l.box(e*(n+0),d,h,.06,p,o-.9,x,9);for(let d=0;d<u;d++){let p=-(s+.6+f*(d+.5));l.at(c-e*.05,0,p,e>0?-Math.PI/2:Math.PI/2),this.pic(l,d+(e>0?1:0),f),l.pop()}}pic(t,e,n){te(t,0,.4,0,n*.86,2.3,"#fff3da",9),te(t,0,.47,.012,n*.8,2.16,["#f2a21c","#12315e","#1f8a8a","#c8202f"][e%4],9);let a=(l,o,c,h,u,f=.03)=>t.ball(l,o,f,c,h,.012,u,9,14);if(e%4===0){a(0,1.5-.05,.62,.4,"#3f5f9a"),a(.62,1.5+.18,.3,.3,"#3f5f9a"),a(.5,1.5+.16,.17,.24,"#c8506a",.045);for(let l of[-.4,-.14,.16,.42])t.box(l,1.5-.86,.03,.19,.62,.02,"#3f5f9a",9);t.sweep([[.84,1.5+.14,.03,.1,.012],[.98,1.5-.16,.03,.07,.012],[.9,1.5-.46,.03,.05,.012],[1.04,1.5-.52,.03,.03,.012]],6,"#3f5f9a",9,{up:[0,0,1]}),a(-.05,1.5+.16,.42,.26,"#c8202f",.05),a(-.05,1.5+.16,.32,.18,"#ffc62a",.06),a(.7,1.5+.24,.03,.03,"#fff",.05),t.box(-.05,1.5+.4,.05,.4,.28,.02,"#ffc62a",9),t.lathe,a(-.05,1.5+.74,.26,.12,"#c8202f",.05)}else if(e%4===1){for(let l=0;l<16;l++){let o=l/16*zn;t.at(Math.cos(o)*.62,1.5+Math.sin(o)*.62,.03,0,0,o),t.ball(0,0,0,l%2?.26:.18,.075,.012,l%2?"#ffc62a":"#ff8a1c",9,8),t.pop()}a(0,1.5,.46,.46,"#ffc62a"),a(0,1.5,.38,.38,"#ffdf7a",.04);for(let l of[-1,1])a(l*.14,1.5+.08,.055,.035,"#3a1a10",.055);t.sweep([[-.17,1.5-.1,.055,.02,.01],[0,1.5-.05,.055,.035,.01],[.17,1.5-.1,.055,.02,.01]],6,"#3a1a10",9,{up:[0,0,1]}),a(0,1.5-.21,.08,.03,"#c8202f",.055)}else if(e%4===2){for(let l=0;l<11;l++){let o=.15+l/10*(Math.PI-.3);t.at(Math.cos(o)*.48,1.5-.35+Math.sin(o)*.62,.03,0,0,o),t.ball(0,0,0,.46,.075,.01,l%2?"#1f8a4a":"#2f9f5a",9,8),t.pop(),a(Math.cos(o)*.86,1.5-.35+Math.sin(o)*1.02,.085,.085,"#ffc62a",.04),a(Math.cos(o)*.86,1.5-.35+Math.sin(o)*1.02,.05,.05,"#1d3fa8",.05)}a(0,1.5-.36,.22,.34,"#1d4fb8",.05),t.sweep([[0,1.5-.2,.055,.1,.012],[.02,1.5+.12,.055,.06,.012],[0,1.5+.34,.055,.055,.012]],8,"#1d4fb8",9,{up:[0,0,1]}),a(0,1.5+.4,.1,.09,"#1d4fb8",.055),a(.03,1.5+.42,.02,.02,"#fff",.07);for(let l of[-1,0,1])a(l*.06,1.5+.56,.022,.05,"#ffc62a",.055)}else{a(-.1,1.5-.1,.52,.28,"#e6b06a"),a(-.08,1.5+.16,.26,.22,"#e6b06a"),t.sweep([[.34,1.5-.08,.03,.12,.012],[.58,1.5+.02,.03,.08,.012],[.66,1.5+.4,.03,.07,.012]],8,"#e6b06a",9,{up:[0,0,1]}),a(.76,1.5+.46,.17,.09,"#e6b06a");for(let l of[-.5,-.32,.14,.3])t.box(l,1.5-.88,.03,.09,.66,.02,"#e6b06a",9);a(-.08,1.5+.2,.3,.17,"#12315e",.05),a(-.08,1.5+.2,.2,.1,"#ffc62a",.06)}}ground(t,e,n,s){let r=t===1?[-52,-42,-34,-27,-21,-16,-12,-9,-7.4,-6.2,-5,-3.4,-1.7,0]:[-17,-12,-e-.8,-e+.1,-e+1,-1.6,0],a=[...r,...r.slice(0,-1).reverse().map(p=>-p)];n&&(a=[-e-.3,...a.filter(p=>p>-e-.2)]),s&&(a=[...a.filter(p=>p<e+.2),e+.3]);let l=[],o=[],c=[],h=[],u=Math.round(Yt/1.5);for(let p=0;p<=u;p++)for(let x of a){let m=Math.abs(x),g=-p*Yt/u,v=0;if(t===1&&m>7){let w=p/u*zn,S=Math.sign(x);v=wn(7,24,m)*(1.6+1.5*Math.sin(w+m*.16+S)+.9*Math.sin(w*2+m*.3))+wn(24,50,m)*(2.5+1.8*Math.cos(w+S*2))}l.push(x,v,g),o.push(t,e-m,0),c.push(1,1,1)}let f=a.length;for(let p=0;p<u;p++)for(let x=0;x<f-1;x++){let m=p*f+x;h.push(m,m+1,m+f,m+1,m+f+1,m+f)}let d=new Ee;return d.setAttribute("position",new ae(l,3)),d.setAttribute("aL",new ae(o,3)),d.setAttribute("color",new ae(c,3)),d.setIndex(h),d.computeVertexNormals(),d}tent(t,e,n,s,r,a,l,o){t.at(n,0,s);for(let h=0;h<16;h++){let u=h%2?l:o,f=(d,p)=>{let x=(h+d)/16*zn,m=p,g=m<.45?r:Rt(r*1.13,.06,((m-.45)/.55)**.72),v=m<.45?m/.45*a*.46:a*.46+((m-.45)/.55)**1.25*a*.54,w=1-.05*Math.sin(d*Math.PI)*(m<.45?1:.4);return Ie(Math.cos(x)*g*w,v,Math.sin(x)*g*w)};t.grid((d,p)=>f(d,p*.45),3,2,u,7,{flip:!0}),t.grid((d,p)=>f(d,.451+p*.549),3,8,u,7,{flip:!0}),t.grid((d,p)=>{let x=(h+d)/16*zn,m=r*1.14;return Ie(Math.cos(x)*m,a*.465-p*(.2+.16*Math.sin(d*Math.PI)),Math.sin(x)*m)},4,1,h%2?o:l,7,{flip:!1})}t.ball(0,a+.08,0,.14,.18,.14,"#e2b33c",0,8),t.tube([0,a,0],[0,a+1,0],.02,"#8a5a30"),e.f.push(t.m),e.f.quad([0,a+.55,0],[.75,a+.72,.1],[.75,a+.78,.1],[0,a+1,0],"#ff7a1c",7),e.f.pop();for(let h of[1]){t.at(0,0,0,n>0?-Math.PI/2:Math.PI/2),te(t,0,0,r*1.02,1.5,2.1,"#3a1a14",7);for(let u of[-1,1])t.grid((f,d)=>Ie(u*(.35+f*.55*(1-.6*Math.sin(d*Math.PI*.8))),2.05*d,r*1.05+.05*Math.sin(f*9)),6,8,"#ffc62a",7,{flip:u<0});t.pop()}t.pop()}palm(t,e,n,s){let r=this.r,a=.6*(r()-.5);t.at(e,0,n);let l=[];for(let h=0;h<=8;h++){let u=h/8;l.push([a*u*u*2,s*u,.2*Math.sin(u*3),.2-.07*u+h%2*.018])}t.sweep(l,8,"#8a6a48",2,{d:2});let o=a*2,c=11;for(let h=0;h<c;h++){let u=h/c*zn+r()*.3,f=2.3+r()*.7,d=.7+.5*(h%3)*.5,p=(x,m)=>{let g=(x-.5)*2,v=f*m,w=s+d*Math.sin(m*1.5)-1.9*m*m*m-.35*Math.abs(g)*Math.sin(m*Math.PI),S=.34*Math.sin(Math.PI*Math.min(1,m*.92+.06));return Ie(o+Math.cos(u)*v-Math.sin(u)*g*S,w,Math.sin(u)*v+Math.cos(u)*g*S)};t.grid(p,4,9,h%2?"#5f8a34":"#4d7a2c",7,{}),t.grid(p,4,9,"#476f28",7,{flip:!0})}for(let h=0;h<6;h++)t.ball(o+Math.cos(h)*.22,s-.18,Math.sin(h)*.22,.11,.13,.11,"#b5651d",0,6);t.pop()}piece(t,e){let n={m:new rn,f:new rn,w:new rn,signs:[]},s=this.r=Tn(t*97+e*13+5),r=n.m,a=Kc[t];this.F=new Wr(s);let l=Si[t][1],o=e===2?-1:e===3?1:0;if(t<2){for(let c of[-1,1]){let h=0,u=t===0?Mo:[...Xr,...Qp,...Xr];if(c===o){let p=(x,m)=>this.house(n,c,x,m,l,{f:2+(s()*2|0),col:An(u,s),shop:t===1});p(0,5),p(25,Yt-25),this.mural(n,c,l,5,25,t===1);for(let x=0;x<5;x++){let m=An(u,s);r.box(c*(l+4.2+s()),-1,-(7+x*4),3.6,6.5+s()*5,3.9,m,10.3,{nb:1})}for(let x=0;x<34;x++)r.ball(c*(l+.35+s()*.5),3.2+s()*.5-(s()<.3?.5:0),-(8+s()*5),.26,.2,.26,x%3?"#d81e6b":"#4f7a2e",7,5)}else for(let f of e?[9,12,9]:c>0?[11,8,11]:[8,12,10]){let d=t===0?s()<.1:s()<.3;this.house(n,c,h,f,l+(s()<.4?.25:0),{f:t===0?2+(s()*2|0):2+(s()<.45),col:d?An(jp,s):s()<(t===0?.8:0)?An(Mo,s):An(t===0?Xr:u,s),sand:d,shop:t===1}),h+=f}this.back(n,c,l,t===0?Mo:Xr,10)}if(t===0){for(let c=0;c<4;c++)this.rope(n,4+c*7.5,l+.1,6.1+s()*.9,c%2?1:0);for(let c=0;c<9;c++){let h=s()<.5?-1:1,u=1+s()*28;h===o&&u>4&&u<26||this.plants(r,h*(l-.24),-u)}}else{for(let c=0;c<2;c++)this.rope(n,8+c*14,l+.1,6+s()*.6,0);for(let c of[-1,1])for(let h=0;h<4;h++){let u=2+h*7.2+s()*2;c===o&&u>3.5&&u<26.5||(r.at(c*(l-.42),0,-u,c>0?-Math.PI/2:Math.PI/2),this.table(r,h),r.pop())}}}if(a==="desert"){for(let c=0;c<5;c++){let h=c%2?-1:1,u=3+c*5.8;c%3===e%3?this.palm(r,h*(8.2+s()*3),-u,5.2+s()*2):(h!==o||c===0)&&this.tent(r,n,h*(9.6+s()*1.6),-u,2.1+s()*.5,4.2+s()*.6,...[["#d3202e","#fff0d2"],["#1f7a8f","#ffd88a"],["#e8811c","#fff0d2"],["#7a2f8f","#ffc62a"]][(c+e)%4])}for(let c of[-1,1]){if(c===o){this.ruin(r,c,l);continue}for(let h=0;h<10;h++){r.tube([c*(l+.5),-.2,-(1.5+h*3)],[c*(l+.5+.05*Math.sin(h)),1,-(1.5+h*3)],.055,"#8a5a30",2,6),r.ball(c*(l+.5),1.03,-(1.5+h*3),.08,.08,.08,"#c8202f",0,6);let u=[];for(let f=0;f<=4;f++)u.push([c*(l+.5),.86-.16*Math.sin(f/4*Math.PI),-(1.5+h*3-1.5*0)-f*.75,.018]);r.sweep(u,5,"#e9d9b0",7);for(let f=1;f<4;f++)n.f.quad([c*(l+.5),u[f][1],u[f][2]-.13],[c*(l+.5),u[f][1],u[f][2]+.13],[c*(l+.5),u[f][1]-.24,u[f][2]+.02],[c*(l+.5),u[f][1]-.24,u[f][2]-.02],xn[(h+f)%8],7)}for(let h=0;h<9;h++){let u=c*(l+1.6+s()*8),f=s()*29,d=.16+s()*.3;r.at(u,.1,-f);for(let p=0;p<7;p++){let x=p*.9;r.tube([0,0,0],[Math.cos(x)*d*1.3,d*2.2*(.6+s()*.5),Math.sin(x)*d*1.3],.02,"#a8904a",7,4,.004)}r.pop()}}}if(a==="fort"){for(let f of[-1,1]){let p="#cf925f",x="#e6b98a";r.box(f*(l+2),-1.5,-Yt/2,4,9.2+1.5,Yt,p,12,{nb:1}),r.box(f*(l+.05),0,-Yt/2,.3,.9,Yt,x,1),r.box(f*(l+0),9.2-1.1,-Yt/2,.42,.32,Yt,x,1);for(let m=0;m<15;m++)r.at(f*(l+.45),9.2,-(1+m*2),f>0?-Math.PI/2:Math.PI/2),te(r,0,0,.35,1.5,1.7,p,1),te(r,0,0,.36,.34,.9,"#4a2a1c",0),r.box(0,0,0,1.5,1.05,.68,p,1),r.pop();if(f===o)this.mural(n,f,l-.02,5,25,1);else for(let m of[5,15,25]){if(r.at(f*(l-.12),0,-m,f>0?-Math.PI/2:Math.PI/2),te(r,0,.9,.03,3.6,5.2,x,1),te(r,0,.9,.06,3,4.6,"#a8683e",1),(m+e)%2){te(r,0,1,.09,1.7,3,"#5a2c16",2);for(let g=0;g<4;g++)for(let v of[-.5,0,.5])r.ball(v,1.5+g*.6,.12,.07,.07,.07,"#e2b33c",0,6)}else this.F.jharokha(r,0,2.6,s,x,"#4a2412");r.pop()}for(let m of[.4,10,20])r.at(f*(l+.25),0,-m),r.lathe([[1.15,-1],[1,2],[.92,9.2-1],[1.12,9.2-.7],[1.12,9.2+.4],[.9,9.2+.4]],14,p,12,{us:9,vs:9.2}),r.pop(),!(f===o&&m>4)&&(r.at(f*(l-.95),2.7,-m),r.sweep([[f*.3,-.25,0,.03],[f*.1,-.2,0,.03],[0,0,0,.05]],6,"#3a2a20"),r.lathe([[.05,0],[.14,.1],[.15,.18]],8,"#c98a2c"),r.ball(0,.32,0,.11,.24,.11,"#ff9a3a",5,8),r.ball(0,.28,0,.07,.15,.07,"#ffe08a",5,7),r.pop(),n.f.grid((g,v)=>Ie(f*(l-.98)+.06*Math.sin(v*5),7.6-v*3.4,-(m+(g-.5)*1.1*(v>.86?1-(v-.86)*4*Math.abs(g*2-1):1))),4,10,m>15?"#d3202e":"#ff8a1c",7),n.f.grid((g,v)=>Ie(f*(l-1)+.06*Math.sin(v*5),6.9-v*.7,-(m+(g-.5)*.6)),6,4,"#ffd23a",7))}let c=l+.1,h=2.2,u=(f,d,p)=>vo(f,d*.4,p);for(let f of[1,-1])r.at(0,0,-(e%2?28:14),f>0?0:Math.PI),r.grid((d,p)=>Ie((d-.5)*c*2,Rt(u(d,c*2,8.3),9.3,p),h/2),24,1,"#d59a6a",1,{uv:(d,p)=>[d*c*2,p*3]}),r.sweep(Array.from({length:21},(d,p)=>[(p/20-.5)*c*2,u(p/20,c*2,8.3),h/2+.03,.12]),6,"#e9c093",1,{n:40}),r.pop();r.at(0,0,-(e%2?28:14)),r.grid((f,d)=>Ie((f-.5)*c*2,u(f,c*2,8.3),(d-.5)*h),20,1,"#c48a5c",1,{uv:(f,d)=>[f*10,d*h]}),r.box(0,9.3,0,c*2+1,.25,h+.4,"#e9c093",1);for(let f of[-3,0,3])r.at(f,9.5,0),this.F.chhatri(r,f?1.2:1.7,f?2:2.8,"#e9c093"),r.pop();r.pop()}return a==="lake"&&this.lake(n,l,o,e),a==="stepwell"&&this.well(n,l,o,e),a==="fair"&&this.fair(n,l,o,e),this.pack(n,t,l,o)}water(t,e,n,s,r){let a=Math.max(2,Math.round(Math.abs(n-e)/4));t.grid((l,o)=>Ie(Rt(e,n,l),s,-o*Yt),a,20,r,0,{flip:n<e})}boat(t,e,n,s,r,a){t.at(e,n,s,r);for(let l of[0,1])t.grid((o,c)=>{let h=o*2-1,u=(1-h*h)**.6*.75,f=(c-.5)*Math.PI;return Ie(Math.sin(f)*u,.34-Math.cos(f)*.42+.34*h**4,h*2.2)},16,8,l?a:"#8a5c34",2,{flip:!!l});for(let l of[-1,1])t.sweep(Array.from({length:13},(o,c)=>{let h=c/6-1;return[l*(1-h*h)**.6*.75,.36+.34*h**4,h*2.2,.05]}),6,"#f2c230",0,{n:24});t.box(0,.16,.3,1,.06,.34,"#c98a5c",2),t.box(0,.16,-.9,.9,.06,.3,"#c98a5c",2),t.pop()}lake(t,e,n,s){let r=this.r,a=t.m,l=["#f2ede2","#f0e6d2","#e6f0f4","#f4e0d8","#dce8ea"];{let o=0;for(let c of[10,11,9])this.house(t,1,o,c,e+(r()<.4?.25:0),{f:2,col:An(l,r),shop:!1}),o+=c;this.back(t,1,e,Xr,10)}if(a.box(-(e+.3),-3,-Yt/2,.3,2.96,Yt,"#c9a48a",1),n===-1)this.mural(t,-1,e,5,25,0);else{for(let o=0;o<5;o++)a.box(-(e+.72+o*.55),-3,-Yt/2,.55,2.55-o*.3,Yt,o%2?"#d8b9a0":"#c9a48a",1);for(let o=0;o<10;o++)a.box(-(e+.32),-.04,-(1.5+o*3),.26,.4,.7,"#efdcc4",1),a.ball(-(e+.32),.46,-(1.5+o*3),.11,.12,.11,"#efdcc4",1,8);for(let o of[6,21])a.at(-(e+.34),0,-o),a.lathe([[.09,0],[.05,.2],[.04,1.7],[.09,1.8]],8,"#3a2a22",0),a.ball(0,1.95,0,.13,.17,.13,"#ffd66a",5,8),a.lathe([[.16,2.08],[0,2.24]],8,"#3a2a22",0),a.pop();a.at(-(e+2),-.75,-(s?20:11)),a.box(0,-.5,0,2.4,.5,2.4,"#e9d8c0",1),this.F.chhatri(a,1.7,3.2,"#efe6d6"),a.pop();for(let o=0;o<3;o++)this.boat(a,-(e+5.5+r()*9),-1.52,-(3+o*9+r()*3),r()*1.2-.6,["#c8202f","#1d6fb0","#1f8a5b"][o%3])}this.water(t.w,-(e+.4),-(e+90),-1.5,"#1b6480"),this.back(t,-1,e+72,l,10),a.box(-(e+84),-3,-Yt/2,20,2.2,Yt,"#8a9a5a",0);for(let o=0;o<9;o++){let c=1+o*3.3+r()*2,h=-(e+76+r()*5),u=.8+r()*.9;a.tube([h,-1,-c],[h,u,-c],.2,"#6a4a2a",0,5);for(let f=0;f<4;f++)a.ball(h+(r()-.5)*2*u,u+.4+r()*u,-c+(r()-.5)*2*u,u*(.6+r()*.5),u*(.5+r()*.4),u*(.6+r()*.5),["#4f7a3a","#5f8a40","#436a34"][f%3],0,7)}for(let o=0;o<8;o++)(r()<.5?-1:1)===1&&this.plants(a,e-.24,-(1+r()*28));this.rope(t,15,e+.1,6,1)}well(t,e,n,s){let r=this.r,a=t.m,l=["#7e5434","#946740","#aa7b50","#c09062","#d6a875"];a.box(0,-6.6,-Yt/2,2*(e+10),.2,Yt,"#5a3e2c",1),a.box(0,-6.5,-Yt/2,2*(e+.28),6.45,Yt,"#c9a06c",1);for(let o of[-1,1]){o===n&&this.mural(t,o,e,5,25,1);for(let h=0;h<12;h++){let u=1+h*2.5;o===n&&u>4&&u<26||(a.box(o*(e+.14),0,-u,.26,.42,.55,"#e2bd8a",1),a.ball(o*(e+.14),.5,-u,.11,.11,.11,"#e2bd8a",1,8))}this.water(t.w,o*(e+.3),o*(e+1.9),-3.3,"#2f7f6a");for(let h=0;h<5;h++){let u=-2.7+.62*h,f=e+1.8+h*1.2;if(a.box(o*(f+.62),-6.4,-Yt/2,1.24,u+6.4,Yt,l[h],1),h<4)for(let d=0;d<10;d++){let p=-(1.5+d*3+h%2*1.5);if(!(p<-Yt+1))for(let x=-3;x<=3;x++)a.box(o*(f+.96),u,p+x*.3,.56,.6-Math.abs(x)*.15,.3,"#f2d8aa",1)}a.box(o*(f+.05),u-.1,-Yt/2,.12,.13,Yt,"#fbe6bc",1)}let c=e+8.1;a.box(o*(c+1),-6.4,-Yt/2,1.6,6.45,Yt,"#cf9d66",12),a.box(o*(c+1.7),0,-Yt/2,.3,4,Yt,"#b98452",12),a.box(o*(c+.9),3.7,-Yt/2,2,.3,Yt,"#efc697",1);for(let h of[0,6,12,18,24])a.box(o*(c+.2),0,-(h+.3),.34,2.6,.34,"#efc697",1),a.at(o*(c+.2),0,-(h+3.3),o>0?-Math.PI/2:Math.PI/2),te(a,0,0,0,5.5,3.7,"#efc697",1),te(a,0,0,.03,4.8,3.3,"#7a4426",2),a.pop(),h%12===6&&(a.at(o*(c+.9),4,-(h+3)),this.F.chhatri(a,1.5,2.6,"#efc697"),a.pop())}this.rope(t,7,e+.2,5.8,1),this.rope(t,22,e+.2,6.2,0)}fair(t,e,n,s){let r=this.r,a=t.m,l=[["#d3202e","#fff0d2"],["#1f7a8f","#ffd23a"],["#d81e6b","#fff0d2"],["#7a2f8f","#ffc62a"],["#1f8a5b","#fff0d2"]];for(let o of[-1,1]){o===n&&this.mural(t,o,e,5,25,0);for(let c=0;c<4;c++){let h=3.5+c*7.4;if(o===n&&h<28&&h>3)continue;let[u,f]=l[(c+s+(o>0?2:0))%5];a.at(o*(e+.55),0,-h,o>0?-Math.PI/2:Math.PI/2),this.table(a,c+(o>0?1:0));for(let d of[-1.15,1.15])a.tube([d,0,-.35],[d,2.35,-.35],.045,"#8a5a30",2,6);for(let d=0;d<8;d++){let p=-1.3+d*.325,x=p+.325,m=d%2?u:f,g=[p,2.75,-.75],v=[x,2.75,-.75],w=[x,2.28,.62],S=[p,2.28,.62];a.quad(g,v,w,S,m,7),a.quad(S,w,v,g,m,7),a.box((p+x)/2,2.1,.62,.325,.19,.015,m,7)}for(let d=0;d<9;d++)a.ball(-1.2+d*.3,2.05,.66,.05,.065,.05,["#ffd23a","#ff4a6a","#3ad8ff","#7aff6a"][d%4],5,6,4);a.box(0,0,-.9,2.6,2.6,.1,u,7),a.pop()}for(let c=0;c<3;c++){let h=5+c*10+r()*3,[u,f]=l[(c*2+s+(o>0?1:0))%5];this.tent(a,t,o*(e+5+r()*1.5),-h,2.2+r()*.6,4.6+r(),u,f)}for(let c of[.3,15])a.tube([o*(e+1.1),0,-c],[o*(e+1.1),9,-c],.06,"#5a3a22",2,7),a.ball(o*(e+1.1),9.15,-c,.18,.2,.18,"#ffd66a",5,8);this.back(t,o,e+4,["#3a3560","#4a3a6a","#2f3a68"],10)}for(let o=0;o<5;o++)this.rope(t,3+o*6,e+1.1,5.3+o%2*.7,o%2?1:3);this.rope(t,27,e+1.1,6.2,3)}wheel(){let n=c=>{let h=new rn;return c(h),h.geo()},s=new ve,r=new ve;r.position.y=8;let a=n(c=>{for(let h of[-.6,.6]){let u=[];for(let f=0;f<=40;f++){let d=f/40*zn;u.push([Math.cos(d)*6.6,Math.sin(d)*6.6,h,.09])}c.sweep(u,6,"#d81e6b",0,{n:80});for(let f=0;f<12;f++){let d=f/12*zn;c.tube([0,0,h],[Math.cos(d)*6.6,Math.sin(d)*6.6,h],.05,"#ffc62a",0,5)}for(let f=0;f<48;f++){let d=f/48*zn;c.ball(Math.cos(d)*6.6,Math.sin(d)*6.6,h*1.2,.11,.11,.11,["#ffd23a","#ff4a6a","#3ad8ff","#7aff6a"][f%4],5,6,4)}}c.ball(0,0,0,.45,.45,.9,"#ffc62a",0,10)}),l=(c,h)=>{let u=new he(h,this.mat);return u.castShadow=!1,u.frustumCulled=!1,c.add(u),u};l(r,a);let o=[];for(let c=0;c<10;c++){let h=c/10*zn,u=l(r,n(f=>{let d=["#1f9a8f","#e8811c","#7a2fb0","#c8202f","#2f5fa8"][c%5];f.tube([0,0,0],[0,-.6,0],.04,"#e9e2d0",0,5),f.box(0,-1.55,0,1.15,.55,1,d,0);for(let p of[-.52,.52])f.box(p,-1,0,.06,.45,.06,"#e9e2d0",0);f.box(0,-.6,0,1.3,.12,1.1,d,7),f.ball(0,-.78,.52,.09,.09,.06,"#ffd66a",5,6,4)}));u.position.set(Math.cos(h)*6.6,Math.sin(h)*6.6,0),o.push(u)}return l(s,n(c=>{for(let h of[-1.3,1.3])for(let u of[-3.4,3.4])c.tube([u,0,h],[0,8,h*.6],.16,"#2f5fa8",0,7);c.box(0,0,0,9,.35,3.6,"#5a3a22",2)})),s.add(r),s.userData.turn=c=>{r.rotation.z=c*.22;for(let h of o)h.rotation.z=-c*.22},s}table(t,e){let n=this.r,s=An(["#b0452a","#2f7fae","#3f7a4f","#8a5c34"],n);t.box(0,0,0,1.9,.6,.62,s,2),t.box(0,.6,0,2,.05,.72,"#e9dfc6",9);for(let r=0;r<5;r++){let a=-.76+r*.38;e%2?Xc(t,a,.65,0,.34,.5,n):(t.at(a,.62,0),t.lathe([[0,0],[.13,0],[.17,.08],[.17,.1]],12,"#c9a227",0),t.lathe([[.165,.1],[.1,.21],[0,.29]],12,["#e8a010","#c8201c","#d86a14","#5f8a2c","#f2c21e"][(r+e)%5],4),t.pop())}}ruin(t,e,n){let s="#d59a6a";t.box(e*(n+.24),-1,-15,.46,4.2,20,s,1);for(let a=0;a<10;a++)t.box(e*(n+.24),3.2,-(6+a*2),.46,.4+a*7%5*.22,1.6-a%3*.3,a%2?s:"#c98a5c",1);let r={m:t};for(let[a,l,o]of[[.02,.22,"#c8202f"],[.24,.05,"#ffc62a"],[2.8,.05,"#ffc62a"],[2.85,.3,"#c8202f"]])t.box(e*n,a,-15,.06,l,19.2,o,9);for(let a=0;a<5;a++)t.at(e*(n-.03),0,-(5.8+3.7*(a+.5)),e>0?-Math.PI/2:Math.PI/2),this.pic(t,a+2,3.7),t.pop();for(let a of[5,25])t.at(e*(n+.4),0,-a),t.lathe([[.9,-1],[.8,3],[.9,3.3],[.9,4],[.6,4]],12,s,12,{us:6,vs:4}),t.pop()}pack(t,e,n,s){Ku(t.m),Ku(t.f),Ku(t.w);let r=Kc[e],a={g:t.m.geo(),f:t.f.p.length?t.f.geo():null,w:t.w.p.length?t.w.geo():null,gr:this.ground(Nv[e],n,r==="stepwell"||r==="lake",r==="stepwell")};if(t.signs.length){let l=[],o=[],c=[],h=[];t.signs.forEach(({p:f,w:d,h:p,nx:x,nz:m,i:g},v)=>{let w=g%2/2,S=1-(g>>1)*170/1024;for(let[E,T]of[[-1,-1],[1,-1],[1,1],[-1,1]])l.push(f.x+m*E*d/2+x*.03,f.y+T*p/2,f.z-x*E*d/2),o.push(x,0,m),c.push(w+(E+1)/4,S-(T<0?170/1024:0));h.push(v*4,v*4+1,v*4+2,v*4,v*4+2,v*4+3)});let u=a.s=new Ee;u.setAttribute("position",new ae(l,3)),u.setAttribute("normal",new ae(o,3)),u.setAttribute("uv",new ae(c,2)),u.setIndex(h)}return a}gate(t,e){let n=(h,u,f)=>vo(h,u*.4,f),s=new rn,r=5,a=10.4,l=8.7,o=4.6,c=new Wr(Tn(4));for(let h of[1,-1]){s.at(0,0,0,h>0?0:Math.PI);let u=o/2;s.grid((f,d)=>Ie((f-.5)*r*2,Rt(n(f,r*2,l),a,d),u),28,1,t,1,{uv:(f,d)=>[f*r*2,Rt(l-2,a,d)]}),s.sweep(Array.from({length:25},(f,d)=>[(d/24-.5)*r*2,n(d/24,r*2,l),u+.04,.15]),8,e,1,{n:48});for(let f=0;f<=30;f++){let d=f/30;s.ball((d-.5)*(r*2-.5),n(d,r*2,l)-.22-.12*(f%2),u+.12,.11,.1,.11,f%2?"#ff8a12":"#ffc62a",7,6)}for(let f of[-1,1]){let d=f*(r+2.6);s.box(d,-1,u-.3,5.2,a+1,.6,t,1),te(s,d,.4,u+.03,3.2,5.2,e,1),te(s,d,.4,u+.06,2.6,4.6,"#a05a34",1),te(s,d,.6,u+.09,1.5,3,"#4a2412",2);for(let p of[-2.1,2.1])s.box(d+p,-1,u+.05,.42,a+1,.34,e,1);te(s,d,6.2,u+.03,1.5,2.4,e,1),te(s,d,6.2,u+.06,1.1,2,"#3a241a",0),s.box(d,5.75,u+.12,5.2,.25,.4,e,1)}s.box(0,a,u,r*2+10.6,.34,1,e,1);for(let f=0;f<Math.round((r*2+10.4)/.8);f++)te(s,-(r+5)+f*.8,a+.34,u,.62,.95,e,1,8);for(let f of[-1,1])s.ball(f*2.9,a-1.1,u+.05,.42,.42,.1,"#ffc62a",0,14);s.pop()}s.grid((h,u)=>Ie((h-.5)*r*2,n(h,r*2,l),(u-.5)*o),24,2,t,1,{uv:(h,u)=>[h*12,u*o]});for(let h of[-1,1])s.box(h*(r+2.6),-1,0,5.2,a+1,o-.6,t,1),s.at(h*(r+2.6),a+.3,0),c.chhatri(s,1.8,3,e),s.pop();return s.box(0,a-.2,0,r*2,.3,o,t,1),s.at(0,a+.3,0),c.chhatri(s,2.4,3.8,e),s.pop(),s.geo()}palace(t="#d99c68",e="#efc697",n="#5a2c16"){let s=new rn,r=new Wr(Tn(8)),a=(l,o,c,h,u=1)=>{s.at(l,o,c),s.lathe([[h*1.02,0],[h*1.06,h*.18],[h*.98,h*.55],[h*.7,h*.98],[h*.3,h*1.25],[h*.08,h*1.36]],22,e,9,{d:2});for(let f=0;f<14;f++){let d=f/14*zn;s.sweep([[Math.cos(d)*h*1.04,h*.05,Math.sin(d)*h*1.04,.05*h],[Math.cos(d)*h*1,h*.55,Math.sin(d)*h*1,.05*h],[Math.cos(d)*h*.32,h*1.24,Math.sin(d)*h*.32,.03*h]],5,"#fff0d8",0,{d:3})}s.lathe([[h*.1,h*1.33],[h*.16,h*1.42],[h*.05,h*1.52],[h*.08,h*1.62],[h*.015,h*1.95]],10,"#ffcf4a",0),s.pop()};for(let[l,o,c,h,u]of[[44,9,0,0,11],[34,7,9,-3,9],[20,6.5,16,-6,5]]){s.box(0,c-1,h-5,l,o+1,10,t,13),s.box(0,c+o-.05,h-4.6,l+1.2,.45,11.4,e,1);let f=l/u;for(let d=0;d<u;d++){let p=-l/2+f*(d+.5);c===0&&Math.abs(p)<5.5||(s.at(p,c,h+.02),te(s,0,.3,.03,f*.78,o*.78,e,1),te(s,0,.45,.06,f*.62,o*.68,"#b3703f",1),c===0?te(s,0,.6,.09,f*.4,o*.46,n,2):(s.at(0,0,0,0,0,0,1.5),r.jharokha(s,0,1,r.r,e,n),s.pop()),s.pop(),s.box(p+f/2,c,h+.1,.34,o,.4,e,1))}for(let d=0;d<l/1.1;d++)te(s,-l/2+.55+d*1.1,c+o+.4,h+.4,.8,1.1,e,1,8)}s.box(0,0,.9,11,12,2.2,t,1),te(s,0,0,2.05,8.6,10.4,e,1,26),te(s,0,0,2.1,7.4,9.3,"#b3703f",1,26),te(s,0,0,2.16,5,7,n,2,24);for(let l=0;l<7;l++)for(let o=0;o<5;o++)s.ball(-1.9+o*.95,.7+l*.75,2.2,.1,.1,.1,"#ffcf4a",0,7);s.box(0,0,2.18,.08,6.4,.05,"#2a120a");for(let l=0;l<=26;l++){let o=l/26;s.ball((o-.5)*7.2,vo(o,7.4,9.3)-.3-.1*(l%2),2.35,.15,.14,.15,l%2?"#ff8a12":"#ffc62a",7,6)}s.box(0,12,.9,12.4,.4,3,e,1);for(let l of[-4.4,0,4.4])s.at(l,12.3,.9),r.chhatri(s,l?1.9:2.6,l?3:4.2,e),s.pop();for(let l of[-1,1]){s.at(l*23.5,0,1),s.lathe([[4.4,-1],[3.8,6],[3.6,14],[4.2,14.6],[4.2,16.2],[3.6,16.2]],24,t,12,{us:24,vs:16});for(let o=0;o<8;o++){let c=o/8*zn;s.box(Math.cos(c)*3.1,16,Math.sin(c)*3.1,.45,3.6,.45,e,1)}s.lathe([[3.9,19.5],[4.3,19.7],[4.3,20],[3.6,20.1]],24,e,1),s.pop(),a(l*23.5,20,1,3.4),s.at(l*13,16,-2),r.chhatri(s,2.6,4.6,e),s.pop();for(let o of[7.5,3.2])s.at(l*o,22.6,-5),r.chhatri(s,1.8,3.2,e),s.pop();for(let o=0;o<2;o++){let c=l*(7.2+o*8);s.grid((h,u)=>Ie(c+(h-.5)*1.5,10.4-u*5.4,2.3+.1*Math.sin(u*6)),4,10,o?"#ff8a1c":"#c8202f",7,{}),s.grid((h,u)=>Ie(c+(h-.5)*.7,9.2-u*.7,2.42+.05*Math.sin(u*6)),4,3,"#ffd23a",7,{})}}return s.box(0,22.4,-8,10,3,7,t,13),a(0,25.2,-8,4.4),s.geo()}*build(){this.sm=this.signs();for(let e=0;e<Gi;e++)for(let n=0;n<4;n++)this.kinds[e*10+n]=this.piece(e,n),yield;this.gates=[["#5f95d6","#f3ead6"],["#d0875a","#f0c998"],["#d39a66","#efc697"]].map(e=>this.gate(...e)),yield;let t=(e,n)=>{let s=new he(e,this.mat);return s.frustumCulled=!1,s.receiveShadow=!0,s.scale.setScalar(n),s.visible=!1,this.sc.add(s),s};this.lp=t(this.palace("#f1ebdd","#fbf6ea","#5a6a8a"),.55),this.fp=t(this.palace(),.62),this.fw=this.wheel(),this.fw.visible=!1,this.sc.add(this.fw),yield;{let e=new rn;for(let n=0;n<40;n++){let s=n/40*zn,r=560;e.sweep([[Math.cos(s-.12)*r,-14,Math.sin(s-.12)*r,40,14],[Math.cos(s)*r,-6+8*Math.sin(n*2.3),Math.sin(s)*r,60,26+16*Math.sin(n*1.7)],[Math.cos(s+.12)*r,-14,Math.sin(s+.12)*r,40,14]],8,"#d9a368",4,{d:3})}this.far=new he(e.geo(),this.mat),this.sc.add(this.far)}}clear(){for(let t of[...this.ch.keys()])this.drop(t)}drop(t){let e=this.ch.get(t);for(let n of e.o)this.sc.remove(n);for(let n of e.live)this.sc.remove(n.a.o),(this.pool[n.a.k]||(this.pool[n.a.k]=[])).push(n.a);this.ch.delete(t)}actor(t){return this.pool[t]?.pop()||new hs(t)}chunk(t){let e=t*Yt,n=ai(e+1),s=Kc[n],r=t>=0?Vr(t,this.seed):null,a=r?r.q<0?2:3:(t*7+this.seed>>>0)%2,l=this.kinds[n*10+a],o={o:[],deco:[],live:[],s:e},c=(u,f,d)=>{if(!u)return;let p=new he(u,f);p.position.z=-e,p.frustumCulled=!1,p.castShadow=d,p.receiveShadow=!0,p.customDepthMaterial=Wu,this.sc.add(p),o.o.push(p)};c(l.g,this.bm,!0),c(l.f,this.fm,!0),c(l.w,this.wm,!1),c(l.s,this.sm,!1),c(l.gr,this.gm,!1);let h=e/Fe;if(h>0&&Number.isInteger(h)){let u=new he(this.gates[h%3],this.mat);Me(e,0,0,u.position),u.rotation.y=-dn(e),u.castShadow=u.receiveShadow=!0,u.frustumCulled=!1,this.sc.add(u),o.o.push(u)}t>=0&&this.dress(o,t,s,r),this.ch.set(t,o)}dress(t,e,n,s){let r=Tn(this.seed*13+e*101),a=d=>An(d,r),l=d=>d>0?-Math.PI/2:Math.PI/2,o=["m1","m2","m3","m4","m5"],c=["w1","w2","w3","w4"],h=(d,p)=>s&&s.q===p&&d>s.a-2.5&&d<s.b+2.5||Math.abs(d-Math.round(d/Fe)*Fe)<6,u=(d,p,x,m,g=1)=>t.deco.push(this.set(t,qr[d],p,x,m,14,75,g)),f=(d,p,x,m,g,v=0)=>this.person(t,d,p,x,m,r,g,v);for(let d=e*Yt+1+r()*3;d<(e+1)*Yt;d+=6.5+r()*2.5)for(let p of[-1,1]){if(h(d,p)||r()<.38)continue;let x=ze(d),m=r();n==="lanes"?m<.24?u(r()<.5?"moto":"auto2",d,p*(x-.42),r()*.3-.15+(r()<.5?Math.PI:0)):m<.36?u("pots",d,p*(x-.45),r()*6,.8):f(r()<.5?a(c):a(o),d,p*(x-.42),l(p)):n==="bazaar"?m<.3?u(r()<.5?"cart1":"cart2",d,p*(x-.35),r()<.5?0:Math.PI):m<.4?u("sacks",d,p*(x-.35),l(p),.85):f(r()<.55?a(c):a(o),d,p*(x-.55),l(p)):n==="lake"?p>0?m<.3?u("pots",d,x-.45,r()*6,.8):f(r()<.5?a(c):a(o),d,x-.45,l(p)):m<.75&&f(a(c),d,-(x+1.27),l(p)+(r()<.5?0:Math.PI),r()<.3?"sit":"",-.72):n==="desert"?m<.3?this.beast(t,r()<.7?"camel":"horse",d,p*(x+2.2+r()*1.4),r()*6,r):m<.42?u("hay",d,p*(x+1.4),r()*3):m<.52?u("pots",d,p*(x+1.2),r()*3):f(r()<.5?a(["w1","w3"]):a(["m1","m2","m5"]),d,p*(x+1.3),l(p)):n==="stepwell"?m<.55&&f(a(m<.3?c:o),d,p*(x+6.1),l(p),"",-1.24):n==="fort"?m<.36?u("cannon",d,p*(x-.75),p>0?-.5:.5):m<.8&&f(a(["m1","m5"]),d,p*(x-.5),l(p),"torch"):m<.25?f(a(c),d,p*(x-.3),l(p),"dance"):m<.35?f(a(o),d,p*(x-.3),l(p),"dance"):f(r()<.5?a(c):a(o),d,p*(x+1.7),l(p),r()<.3?"dance":"")}}set(t,e,n,s,r,a,l,o=1){let c=new he(e,this.mat);return Me(n,s,0,c.position),c.rotation.set(Math.atan(zs(n)),-dn(n)+r,0,"YXZ"),c.scale.setScalar(o),c.castShadow=c.receiveShadow=!0,c.visible=!1,this.sc.add(c),t.o.push(c),{o:c,s:n,b:a,f:l}}person(t,e,n,s,r,a,l,o=0){let c=this.actor(e);Me(n,s,o,c.o.position),c.o.rotation.set(0,-dn(n)+r+(a()-.5)*.8,0),c.play(l||(a()<.4?"talk":a()<.2?"dance":"idle"),{again:!0,fade:0,at:a()*1.5}),c.o.visible=!1,this.sc.add(c.o),t.live.push({a:c,s:n,o:c.o})}beast(t,e,n,s,r,a){let l=this.actor(e);Me(n,s,0,l.o.position),l.o.rotation.set(0,r,0),l.play(a()<.5?"eat":"idle",{again:!0,fade:0,at:a()*2}),l.o.visible=!1,this.sc.add(l.o),t.live.push({a:l,s:n,o:l.o})}show(t,e,n=62){let s=Math.floor((t-45)/Yt),r=Math.floor((t+(this.lite?100:150))/Yt);for(let o of[...this.ch.keys()])(o<s||o>r+1)&&this.drop(o);for(let o=s;o<=r;o++)this.ch.has(o)||this.chunk(o);let a=0;for(let o of this.ch.values()){for(let c of o.deco)c.o.visible=c.s>t-c.b&&c.s<t+c.f;for(let c of o.live){let h=c.s>t-9&&c.s<t+(this.lite?36:n);c.o.visible=h,h&&(c.a.m.castShadow=c.s<t+34,e>0&&(c.s<t+30||(a++&1)===(this.t&1))&&c.a.step(c.s<t+30?e:e*2))}}this.t=(this.t||0)+1,this.lp.visible=this.fp.visible=this.fw.visible=!1;let l=Math.floor(Math.max(t-60,0)/Fe);for(let o=l;o<=l+2;o++){let c=Kc[o%Gi],h=o*Fe+(c==="fair"?105:150);h<t-30||h>t+330||(c==="lake"?(this.lp.visible=!0,Me(h,-52,-2.2,this.lp.position),this.lp.rotation.y=-dn(h)+Math.PI*.36):c==="fort"?(this.fp.visible=!0,Me(h+30,-48,2.5,this.fp.position),this.fp.rotation.y=-dn(h)+Math.PI*.22):c==="fair"&&(this.fw.visible=!0,Me(h,-(Si[6][1]+11),0,this.fw.position),this.fw.rotation.y=-dn(h)+Math.PI*.14,this.fw.userData.turn(sn.uTime.value)))}this.far&&Me(t,0,0,this.far.position)}air(t,e,n){let s=Math.max(t,0),r=Math.round(s/Fe)*Fe,a=r>0&&Math.abs(s-r)<27,l=sm[ai(a?r-1:s)],o=a?sm[ai(r)]:l,c=a?wn(r-26,r+14,s):0,h=(f,d)=>d.copy(l[f]).lerp(o[f],c),u=f=>Rt(l[f],o[f],c);h(0,sn.uHaze.value),h(1,sn.uSky.value),h(2,sn.uSunC.value),sn.uDen.value=u(3),h(4,n.color),h(5,n.groundColor),e.color.copy(sn.uSunC.value),e.intensity=u(6),uo.set(.5,u(7),.46).normalize(),this.hi=u(8),this.sc.environmentIntensity=u(9),sn.uNight.value=u(10)}};var Uv=[0,1,0,2,3,3,1],$c=class{constructor(){this.on=!0,this.vm=.8,this.vs=.8;try{this.on=localStorage.getItem("rm_mute")!=="1";for(let t of["vm","vs"]){let e=localStorage.getItem("rm_"+t);e!==null&&e>=0&&e<=1&&(this[t]=+e)}}catch{}}vol(t,e){this[t]=e;try{localStorage.setItem("rm_"+t,e)}catch{}if(!this.c)return;let n=this.c.currentTime;t==="vm"?this.mg.gain.setTargetAtTime(.65*e*(this.low?.4:1),n,.05):this.sb.gain.setTargetAtTime(1.25*e,n,.05)}init(){if(this.c){this.c.resume();return}try{let t=window.AudioContext||window.webkitAudioContext,e=this.c=new t;this.m=e.createGain(),this.m.gain.value=this.on?.9:0;let n=e.createDynamicsCompressor();this.m.connect(n).connect(e.destination),this.sb=e.createGain(),this.sb.gain.value=1.25*this.vs,this.sb.connect(this.m),this.fx=e.createGain(),this.fx.gain.value=.8,this.fx.connect(this.sb),this.mg=e.createGain(),this.mg.gain.value=.65*this.vm,this.mg.connect(this.m);let s=e.sampleRate*2,r=this.nb=e.createBuffer(1,s,e.sampleRate),a=r.getChannelData(0);for(let c=0;c<s;c++)a[c]=Math.random()*2-1;let l=(c,h,u)=>{let f=e.createBufferSource();f.buffer=r,f.loop=!0;let d=e.createBiquadFilter();d.type=c,d.frequency.value=h,d.Q.value=u;let p=e.createGain();return p.gain.value=0,f.connect(d).connect(p).connect(this.sb),f.start(),{l:d,g:p}};this.wind=l("bandpass",500,.6),this.rain=l("highpass",2600,.3),this.tyre=l("bandpass",240,.8),this.river=l("lowpass",700,.2);let o=this.e={g:e.createGain(),f:e.createBiquadFilter(),s:null};o.g.gain.value=0,o.f.type="lowpass",o.f.frequency.value=900,o.f.connect(o.g).connect(this.sb),this.b={},this.am=[];for(let c of Ov)fetch("s/"+c+".mp3").then(h=>h.arrayBuffer()).then(h=>e.decodeAudioData(h)).then(h=>{this.b[c]=h;let u=c.match(/^amb(\d)/);if(u){let f=e.createBufferSource(),d=e.createGain();d.gain.value=0,f.buffer=h,f.loop=!0,f.loopStart=.06,f.loopEnd=h.duration-.06,f.connect(d).connect(this.sb),f.start(),this.am[u[1]]=d}}).catch(()=>{});fetch("a/song.mp3").then(c=>c.arrayBuffer()).then(c=>e.decodeAudioData(c)).then(c=>{this.mb=c,this.want&&this.song(this.want,!0)}).catch(()=>{})}catch{this.c=null}}song(t,e){if(this.want===t&&this.ms||(this.want=t,!this.c||!this.mb))return;let n=this.c,[s,r,a,l]=Bv[t],o=this.ms,c=n.currentTime+.03;if(o&&!e&&!o.end){let d=o.a+(n.currentTime-o.t);o.l1&&d>o.l1&&(d=o.l0+(d-o.l0)%(o.l1-o.l0));let p=rm(s)%4;for(let x=rm(d);x<Yr.length;x++)if(x%4===p&&Yr[x]/100>d+.06){c=n.currentTime+Yr[x]/100-.012-d;break}}o&&(o.g.gain.cancelScheduledValues(c),o.g.gain.setValueAtTime(o.v,c),o.g.gain.linearRampToValueAtTime(0,c+(e?.35:.09)),o.s.stop(c+.5));let h=n.createBufferSource(),u=n.createGain();h.buffer=this.mb,a&&(h.loop=!0,h.loopStart=r,h.loopEnd=a),u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(l,c+.012),h.connect(u).connect(this.mg),h.start(c,s);let f=this.ms={s:h,g:u,a:s,l0:r,l1:a,t:c,v:l,k:t};h.onended=()=>{f.end=!0,this.ms===f&&(this.ms=null,this.want=null,this.song("menu"))}}mute(){this.on=!this.on;try{localStorage.setItem("rm_mute",this.on?"0":"1")}catch{}return this.m&&this.m.gain.setTargetAtTime(this.on?.9:0,this.c.currentTime,.05),!this.on}duck(t){this.low=t,this.mg&&this.mg.gain.setTargetAtTime(.65*this.vm*(t?.4:1),this.c.currentTime,.1)}engine(t){if(this.eon=t,this.c&&!t){this.e.g.gain.setTargetAtTime(0,this.c.currentTime,.1);for(let e of[this.wind,this.tyre])e.g.gain.setTargetAtTime(0,this.c.currentTime,.1)}}update(t,e,n){if(!this.c)return;let s=this.c.currentTime,r=e==="play"?t.v:0;this.wind.g.gain.setTargetAtTime(oe(r/20)**2*.09,s,.1);{let a=e==="play"?ai(t.x):e==="menu"?1:-1,l=a<0?-1:Uv[a];this.am.forEach((o,c)=>o&&o.gain.setTargetAtTime(c===l?e==="menu"?.16:Fv[c]:0,s,.7))}e==="play"&&[0,2,4].includes(ai(t.x))&&(this.bt=(this.bt||2)-n,this.bt<0&&(this.bt=2+Math.random()*4,this.bird()))}step(t,e){this.sf=((this.sf||0)+1+(Math.random()*2|0))%4;let n=.2+.12*oe(t/15);this.play(e?"sd"+(1+this.sf%3):"st"+(1+this.sf),e?n*.8:n,.94+Math.random()*.14)||(this.tone(140,62,.07,n*.6),this.hiss(1300,500,.05,n*.5,.8))}hoof(t){this.tone(95+Math.random()*20,42,.1,.34*t),this.hiss(420,160,.07,.22*t,.8,"lowpass")}dash(){if(this.play("dash",.6,1.05)){this.play("hit",.5,1.2);return}this.hiss(500,4200,.28,.42,.9)}slide(){this.play("slide",.65)||this.hiss(1900,420,.62,.3,.7)}boing(){this.play("boing",.5)||this.boing2()}boing2(){let t=this.c;if(!t)return;let e=t.currentTime,n=t.createOscillator(),s=t.createOscillator(),r=t.createGain(),a=t.createGain();n.type="triangle",n.frequency.setValueAtTime(170,e),n.frequency.exponentialRampToValueAtTime(430,e+.42),s.frequency.setValueAtTime(24,e),s.frequency.linearRampToValueAtTime(12,e+.5),r.gain.setValueAtTime(75,e),r.gain.linearRampToValueAtTime(8,e+.5),s.connect(r).connect(n.frequency),a.gain.setValueAtTime(.26,e),a.gain.exponentialRampToValueAtTime(.001,e+.55),n.connect(a).connect(this.fx),n.start(e),s.start(e),n.stop(e+.6),s.stop(e+.6)}trip(){if(this.play("hit",.45,1.5)){this.play("st1",.5,.8,.07),this.play("st3",.5,.75,.17);return}this.tone(520,150,.3,.17,"triangle"),this.bump()}pot(){this.play("pot",.75)||this.pot2()}pot2(){this.tone(310,290,.5,.24,"sine"),this.tone(742,720,.32,.13,"sine"),this.hiss(2600,900,.18,.35,1);for(let t=0;t<4;t++)this.tone(900+Math.random()*900,700,.1,.07,"triangle",.08+t*.06)}tone(t,e,n,s=.2,r="sine",a=0,l){let o=this.c;if(!o)return;let c=o.currentTime+a,h=o.createOscillator(),u=o.createGain();h.type=r,h.frequency.setValueAtTime(t,c),e!==t&&h.frequency.exponentialRampToValueAtTime(e,c+n),u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(s,c+.008),u.gain.exponentialRampToValueAtTime(8e-4,c+n),h.connect(u).connect(l||this.fx),h.start(c),h.stop(c+n+.02)}hiss(t,e,n,s=.3,r=1,a="bandpass",l=0){let o=this.c;if(!o)return;let c=o.currentTime+l,h=o.createBufferSource();h.buffer=this.nb;let u=o.createBiquadFilter(),f=o.createGain();u.type=a,u.Q.value=r,u.frequency.setValueAtTime(t,c),u.frequency.exponentialRampToValueAtTime(e,c+n),f.gain.setValueAtTime(s,c),f.gain.exponentialRampToValueAtTime(8e-4,c+n),h.connect(u).connect(f).connect(this.fx),h.start(c,Math.random()),h.stop(c+n)}play(t,e=.5,n=1,s=0){if(!this.c||!this.b[t])return!1;let r=this.c.createBufferSource(),a=this.c.createGain();return r.buffer=this.b[t],r.playbackRate.value=n,a.gain.value=e,r.connect(a).connect(this.fx),r.start(this.c.currentTime+s),!0}vehicle(t){if(this.veh=t,this.ek=t==="moto"?"eng2":"eng_auto",!this.c)return;this.e.s&&(this.e.s.stop(),this.e.s=null);let e=this.b[this.ek];if(!e)return;let n=this.e.s=this.c.createBufferSource();n.buffer=e,n.loop=!0,n.loopStart=.12,n.loopEnd=.12+(t==="moto"?4:2),n.connect(this.e.f),n.start(0,.12)}horn(){this.play(this.veh==="moto"?"horn2":"horn_auto",this.veh==="moto"?.55:.75)}beep(){this.play("horn_auto",.35,1.12)}coo(){for(let t=0;t<3;t++)this.tone(420+20*t,360,.22,.03,"sine",t*.2)}bell(t,e){for(let[n,s,r]of[[2350,1,.55],[2362,.7,.5],[4180,.55,.32],[6330,.4,.2],[8900,.2,.1]])this.tone(n,n,r,e*s*.35,"sine",t);this.hiss(7e3,5e3,.012,e*.6,2,"bandpass",t)}truck(t){this.play("horn3",t,.94+Math.random()*.1)}hop(){this.play("jump",.5,1.1+Math.random()*.1)||this.hiss(500,1500,.14,.12)}land(t){if(this.play(t?"sd1":"st1",.5,.72)){this.tone(110,50,.12,.16);return}this.tone(120,50,.16,.3)}bump(){this.tone(90,42,.22,.45),this.hiss(700,150,.2,.4,1,"lowpass")}crash(){if(this.play("crash1",.7)){this.play("plates",.28,1,.22);return}this.crash2()}crash2(){this.tone(140,38,.4,.5),this.hiss(2400,200,.6,.5,.7);for(let[t,e]of[1720,2310,1240,2890].entries())this.tone(e,e*.97,.25,.06,"triangle",.05+t*.07)}apple(t){let e=[0,2,4,7,9][t%5];this.play("ting",.1,2**((e-5)/12))||this.tone(587*2**(e/12),587*2**(e/12),.22,.12,"triangle")}turbo(){this.play("gulp",.8),this.play("dhol",.45,1.15,.35),[392,494,587,784].forEach((t,e)=>this.tone(t,t,.25,.08,"triangle",.3+e*.06))}throw(){this.hiss(700,2200,.2,.2,1.5)}deliver(){[587,740,880,1175].forEach((t,e)=>{this.tone(t,t,.5,.12,"triangle",e*.08),this.tone(t*3,t*3,.3,.03,"sine",e*.08)})}whoosh(){this.hiss(1500,260,.5,.3,.8)}bellow(){this.play("bull",.75)||this.play("cow",.5,.7)}near(t,e){let n=e?1:.6;t==="camel"?this.play("camel",.42*n):t==="horse"?(this.play("neigh",.42*n),this.play("clop",.42*n,1.15,.1)):t==="dog"?(this.play("dog",.38*n),this.play("dog",.32*n,1.06,.42)):t==="moto"?this.play("moto",.42*n):t==="auto"?this.play("tuk",.38*n):t==="drum"&&this.play("roll",.34*n,1.1)}moo(){this.play("cow",.5,.9+Math.random()*.14,.28)}click(){this.hiss(4200,2600,.03,.5,2),this.hiss(3e3,1800,.04,.45,2,"bandpass",.09),this.tone(1320,1320,.3,.08,"sine",.12)}splash(){this.hiss(900,2600,.5,.55,.6),this.hiss(400,200,.35,.4,.8,"lowpass")}ice(){this.hiss(5200,1800,.45,.22,3),this.tone(2100,1500,.3,.05)}puff(){this.hiss(1400,300,.35,.55,.7,"lowpass"),this.tone(110,50,.18,.3)}no(){this.tone(240,180,.2,.16,"triangle"),this.tone(180,140,.25,.14,"triangle",.12)}whistle(){for(let[t,e]of[[620,.05],[780,.04],[930,.03]])this.tone(t,t*1.01,1.1,e,"triangle")}bird(){let t=2300+Math.random()*1500,e=2+Math.random()*4|0;for(let n=0;n<e;n++)this.tone(t*(1+.1*Math.random()),t*1.25,.09,.022,"sine",n*.13)}win(){this.play("cheer",.7),this.play("dhol",.55),this.play("dhol",.5,1,2.2),[587,659,740,880,1175,880,1175].forEach((t,e)=>this.tone(t,t,e>4?.8:.3,.1,"triangle",e*.13))}lose(){[440,392,330,294].forEach((t,e)=>this.tone(t,t*.99,.4,.13,"triangle",e*.18))}},Fv=[.2,.34,.3,.22],Ov="horn_auto cow pot crash1 plates st1 st2 st3 st4 sd1 sd2 sd3 jump dash slide hit ting gulp dhol boing camel bull neigh dog clop moto tuk roll cheer amb0 amb1 amb2 amb3".split(" "),Yr=[42,86,131,176,220,265,309,354,397,442,487,531,575,619,665,709,753,798,842,887,931,976,1021,1065,1110,1154,1199,1243,1288,1334,1379,1424,1469,1513,1559,1603,1648,1694,1739,1784,1829,1874,1919,1963,2008,2053,2099,2143,2188,2233,2277,2322,2367,2414,2458,2503,2548,2593,2637,2681,2726,2772,2817,2862,2907,2952,2997,3042,3088,3132,3178,3223,3268,3313,3358,3403,3449,3494,3539,3584,3629,3674,3720,3765,3810,3856,3901,3946,3991,4036,4082,4127,4172,4218,4263,4308,4353,4399,4443,4488,4533,4578,4624,4669,4714,4760,4805,4850,4895,4941,4986,5031,5076,5121,5167,5212,5257,5303,5348,5393,5438,5483,5529,5574,5619,5665,5709,5754,5800,5845,5890,5934,5980,6026,6071,6116,6161,6207,6251,6297,6342,6388,6433,6478,6523,6568,6613,6659,6704,6749,6794,6840,6885,6931,6975,7021,7065,7111,7157,7201,7246,7292,7336,7380,7426,7472,7517,7562,7607,7653,7698,7743,7789,7833,7879,7924,7969,8014,8060,8105,8150,8195,8241,8286,8331,8377,8422,8467,8512,8558,8604,8648,8693,8739,8784,8829,8874,8919,8965,9010,9055,9101,9146,9191,9236,9282,9326,9372,9416,9462,9507,9552,9597,9643,9688,9732,9778,9823,9868,9913,9958,10004,10049,10095,10140,10185,10230,10275,10320,10367,10411,10457,10502,10548,10593,10638,10684,10728,10774,10818,10864,10908,10953,10998,11045,11090,11135,11180,11226,11271,11316,11361,11406,11452,11497,11542,11587,11633,11678,11723,11768,11814,11859,11905,11950,11995,12040,12085,12130,12176,12221,12267,12311,12356,12402,12447,12492,12538,12583,12628,12673,12719,12763,12808,12853,12899,12945,12990,13036,13081,13125,13170,13215,13261,13306,13351,13396,13441,13487,13532,13577,13623,13668,13713,13758,13804,13849,13894,13939,13984,14029,14074],rm=i=>{let t=0;for(let e=0;e<Yr.length;e++)Math.abs(Yr[e]/100-i)<Math.abs(Yr[t]/100-i)&&(t=e);return t},Bv={menu:[.15,15.122,43.978,.85],run:[47.13,47.13,112.245,1],chase:[117.673,114.956,136.666,1.12],win:[132.139,0,0,1.05]};var jc=class{constructor(t,e){let n=this.a=new hs(t);this.g=new ve,this.t=new ve,this.t.add(n.o),this.g.add(this.t),this.st="",this.ph=0,this.lean=0;let s=new rn;s.lathe([[.09,-.14],[.19,-.06],[.225,.06],[.2,.18],[.12,.26],[.1,.3],[.15,.34],[.1,.34]],20,"#c0653a",0,{d:2}),s.lathe([[.227,.04],[.229,.06],[.227,.08]],20,"#f6ead0",0),this.pot=new he(s.geo(),e),this.pot.position.set(0,.12,.01),this.pot.visible=!1,n.b.hea.add(this.pot);let r=new rn;for(let a=0;a<5;a++){let l=a/5*6.283;r.at(Math.cos(l)*.34,0,Math.sin(l)*.34);for(let o=0;o<5;o++)r.at(0,0,0,0,0,o*1.2566),r.box(0,0,0,.05,.085,.03,"#ffd23a",5,{t:.1}),r.pop();r.pop()}this.stars=new he(r.geo(),e),this.stars.visible=!1,this.g.add(this.stars)}to(t,e,n){this.st!==t&&(this.st=t,this.a.play(e,{again:!0,...n}))}update(t,e,{mode:n,fin:s}){let r=this.a,a=this.t,l=!1,o=0,c=0,h=0,u=0,f=d=>r.d.clips[d].duration;if(n==="menu")this.to("idle","idle");else if(e.crash>0){this.to("fall","death",{once:!0,fade:.08,rate:f("death")/1});let d=1-e.crash/e.cl;e.fk===3?(c=2.1*Math.sin(Math.min(1,d*1.6)*Math.PI),h=-Math.min(1,d*1.6)*6.283):e.fk===2?u=(1-Math.exp(-d*4))*6.283:e.fk===1&&(u=Math.PI*Math.min(1,d*4))}else if(e.over)e.v<.6?this.to("win","dance",{fade:.3}):(this.to("jog","jog",{fade:.3}),r.rate(oe(e.v/4,.4,1.5)));else if(e.wall)this.to("run","sprint",{fade:.08}),r.rate(1.25);else if(e.air)e.big?(this.to("flip","roll",{once:!0,fade:.08,rate:.9}),c=.35):e.vy>2.5?this.to("jump","jump",{once:!0,fade:.05,rate:f("jump")/.3}):this.to("air","air",{fade:.16});else if(e.slide>0)this.to("roll","roll",{once:!0,fade:.06,rate:.82});else{let d=this.st==="roll"?.1:.12;this.to("run","sprint",{fade:d}),r.rate(oe(.6+e.v*.05,.5,1.85)*(e.dash>0?1.7:1)*(e.trip>0?.8:1)),e.trip>0&&(h=.42*Math.sin(Math.min(1,e.trip/.8)*Math.PI),o=.1*Math.sin(e.trip*18)),e.dash>0&&(h=.3)}if(this.st==="run"){let d=r.act("sprint").time/f("sprint")*2%1;d<this.ph&&(l=!0),this.ph=d}return a.position.set(o,c,0),a.rotation.set(-h,u,0,"YXZ"),c&&e.crash>0&&(a.position.y+=.9*(1-Math.cos(h))*.5),r.step(t),this.pot.visible=e.pot>0,this.stars.visible=e.crash>0&&e.fk!==3&&e.crash<e.cl-.35,this.stars.visible&&(this.stars.position.y=.9,this.stars.rotation.y+=t*6),l}};var zv=(...i)=>new L(...i),Ju=Math.PI*2;function am(i){let t="#8d8791",e="#77717c",n="#f2b01e",s="#c8202f";i.ball(0,1.55,-.15,.72,.78,1,t,0,18);for(let r of[-.4,.4])for(let a of[-.72,.52]){i.at(r,0,a),i.lathe([[.27,0],[.25,.09],[.2,.3],[.22,.75],[.29,1.25]],12,e,0);for(let l=-1;l<=1;l++)i.ball(l*.12,.07,.245,.055,.065,.035,"#efe6d0",0,6);i.lathe([[.215,.24],[.235,.27],[.215,.3]],12,n,0),i.pop()}i.ball(0,1.86,.82,.52,.58,.46,t,0,18);for(let r of[-1,1])i.at(r*.6,1.84,.66,-r*.45),i.ball(0,0,0,.34,.5,.07,t,0,16),i.ball(0,-.02,.045,.25,.4,.035,"#c99aa0",0,14),i.pop(),i.ball(r*.27,1.97,1.23,.05,.045,.03,"#17100d",0,8),i.sweep([[r*.22,1.55,1.14,.07],[r*.3,1.28,1.42,.055],[r*.34,1.24,1.68,.015]],8,"#f7f0dc",0,{n:12});i.sweep([[0,1.82,1.2,.22],[0,1.42,1.42,.18],[0,.98,1.47,.13],[0,.66,1.52,.1],[0,.56,1.68,.075],[0,.68,1.78,.055]],12,t,0,{n:26});for(let r=0;r<9;r++){let a=r/8*Math.PI;i.ball(Math.cos(a)*.24,2.08+Math.sin(a)*.14,1.21,.038,.038,.022,r%2?n:s,0,7)}i.ball(0,2.02,1.29,.07,.11,.025,s,0,10),i.ball(0,1.79,1.385,.04,.04,.02,"#fff1d0",0,8);for(let r of[0,1])i.grid((a,l)=>{let o=(a-.5)*2.5,c=-.85+l*1.3,h=.79*Math.sqrt(Math.max(.2,1-((c+.15)/1.03)**2));return zv(Math.sin(o)*h*.96,1.55+Math.cos(o)*h*1.02+(r?.008:0),c)},18,8,r?s:"#7a1626",7,{flip:!r});for(let r of[-1,1])for(let a=0;a<8;a++){let l=-.75+a*.165,o=.79*Math.sqrt(Math.max(.2,1-((l+.15)/1.03)**2));i.ball(r*Math.sin(1.25)*o*.99,1.55+Math.cos(1.25)*o-.05,l,.035,.06,.035,n,0,6)}i.box(0,2.3,-.2,.72,.16,.82,"#8a5c34",2);for(let r of[-.3,.3])for(let a of[-.55,.15])i.box(r,2.42,a,.055,.52,.055,n,0);i.box(0,2.94,-.2,.82,.06,.92,s,7),i.lathe&&(i.at(0,2.99,-.2),i.lathe([[.36,0],[.3,.13],[.1,.24],[.02,.36]],14,n,0),i.pop()),i.sweep([[0,1.75,-1.1,.05],[0,1.35,-1.22,.035],[0,.95,-1.2,.02]],7,e,0,{n:10}),i.ball(0,.9,-1.2,.06,.1,.06,"#2a2024",0,7)}function om(i){i.box(0,.42,0,1.2,.12,1.1,"#8a5c34",2),i.box(0,.54,0,1.14,.3,1.04,"#2f7fae",2),i.box(0,.84,0,1.24,.06,1.14,"#e9dfc6",9);for(let t of[-.66,.66]){i.at(t,.34,0,Math.PI/2);let e=[];for(let n=0;n<=20;n++){let s=n/20*Ju;e.push([Math.cos(s)*.32,Math.sin(s)*.32,0,.035])}i.sweep(e,7,"#3a2416",2,{n:32});for(let n=0;n<8;n++){let s=n/8*Ju;i.tube([0,0,0],[Math.cos(s)*.31,Math.sin(s)*.31,0],.018,"#c98a2c",0,5)}i.ball(0,0,0,.06,.06,.08,"#c8202f",0,8),i.pop()}for(let t=0;t<14;t++){let e=-.45+t%5*.22,n=.34-(t/5|0)*.3,s=xn[t%8];t%3===0?i.ball(e,.99,n,.085,.085,.085,s,0,9):t%3===1?i.box(e,.9,n,.13,.17,.13,s,0):(i.at(e,.9,n),i.lathe([[.085,0],[.02,.2],[0,.22]],9,s,0),i.pop())}for(let t of[-.52,.52])i.tube([t,.9,-.45],[t,1.95,-.45],.02,"#c8202f",0,6);for(let t=0;t<11;t++){let e=t*2.4,n=.1+.34*(t*7%11)/11,s=Math.cos(e)*n*1.3,r=2.05+t*5%11*.045,a=-.45+Math.sin(e)*n*.7;i.tube([0,1.2,-.45],[s,r-.12,a],.004,"#e9e2d0",0,4),i.ball(s,r,a,.14,.17,.14,xn[t%8],5,10)}i.box(0,.9,-.5,1.1,.42,.05,"#ffc62a",9)}function lm(i){i.lathe([[0,-.3],[.14,-.29],[.27,-.19],[.33,-.02],[.29,.16],[.17,.26],[.13,.3],[.19,.34],[.15,.35],[0,.33]],20,"#c0653a",0,{d:2});for(let[t,e]of[[-.05,.333],[.02,.333]])i.lathe([[e,t],[e+.004,t+.016],[e,t+.032]],20,"#f6ead0",0);for(let t=0;t<10;t++){let e=t/10*Ju;i.ball(Math.cos(e)*.315,.1,Math.sin(e)*.315,.03,.03,.03,"#2a1a14",0,6)}}function cm(i){let e=s=>1.52-.16*Math.sin(s*Math.PI),n=[];for(let s=0;s<=18;s++)n.push([-1+2*s/18,e(s/18),0,.012]);i.sweep(n,5,"#e9e2d0",0,{n:36});for(let s=0;s<18;s++){let r=-1+2*(s+.08)/18,a=-1+2*(s+.92)/18,l=e((s+.08)/18),o=e((s+.92)/18),c=xn[s%8],h=Math.min(l,o)-.46,u=[r,l,0],f=[a,o,0],d=[(r+a)/2,h,0];i.quad(u,f,d,d,c,7),i.quad(f,u,d,d,c,7)}for(let s of[-1,1])i.tube([s,-.1,0],[s,1.62,0],.022,"#8a5a30",2,6)}var Vs=(i,t)=>{try{let e=JSON.parse(localStorage.getItem("rm_"+i));return e===null?t:e}catch{return t}},hm=(i,t)=>{try{localStorage.setItem("rm_"+i,JSON.stringify(t))}catch{}},oi={kabir:{n:"Kabir",cr:9.8,acc:8.5,turn:6.8,jump:8.4,w:.25,h:3,ds:.3,mag:.62,pow:3.4,price:0,d:"Good at everything. Best for the first run."},meera:{n:"Meera",cr:9.8,acc:8,turn:8,jump:8.2,w:.22,h:3,ds:.3,mag:.62,pow:3.4,price:0,d:"Side-steps faster and fits through smaller gaps."},dara:{n:"Dara",cr:9.6,acc:7.5,turn:6.2,jump:8.2,w:.28,h:4,ds:.3,mag:.62,pow:3.4,price:0,d:"Strong: starts with 4 hearts, but turns slower."},rani:{n:"Rani",cr:9.8,acc:9,turn:6.8,jump:8.5,w:.24,h:3,ds:.46,mag:.62,pow:3.4,price:0,d:"Her dash is longer and her jump is higher."},veer:{n:"Veer",cr:9.8,acc:9,turn:7.4,jump:8.6,w:.25,h:4,ds:.36,mag:.62,pow:5.2,price:1200,d:"4 hearts, and cold lassi keeps him strong much longer."},gauri:{n:"Gauri",cr:9.8,acc:9,turn:8,jump:8.6,w:.23,h:4,ds:.4,mag:1.45,pow:4,price:2500,d:"4 hearts, and marigolds fly to her from far."}},th=[["Own clothes",0,0],["Second set",.36,300],["Third set",.66,600]],Kt={names:Vs("names",{}),bank:Vs("bank",0),own:Vs("own",{}),fit:Vs("fit",{}),mis:Vs("mis",null),top:Vs("top",[])},Vi=i=>hm(i,Kt[i]),Wi=i=>(Kt.names[i]||"").trim()||oi[i].n,us=(i,t=0)=>(!oi[i].price||!!Kt.own[i])&&(!t||!!Kt.own[i+t]);function ju(i,t=0){let e=t?th[t][2]:oi[i].price,n=t?i+t:i;return Kt.bank<e||Kt.own[n]?!1:(Kt.bank-=e,Kt.own[n]=1,Vi("bank"),Vi("own"),!0)}var $u={},kn={},Zr=new At;function um(i,t){let e=Zc[i].g;if(!t)return e;let n=i+t;if($u[n])return $u[n];let s=e.clone(),r=s.attributes.color.clone(),a=s.attributes.aM,l=th[t][1];for(let o=0;o<r.count;o++)Zr.setRGB(r.getX(o),r.getY(o),r.getZ(o)),Zr.getHSL(kn,Te),!(kn.h>.012&&kn.h<.112&&kn.s<.7&&kn.l>.14&&kn.l<.78||a.getX(o)===4||kn.s<.35||kn.l<.1||kn.l>.9)&&(Zr.setHSL((kn.h+l)%1,kn.s,kn.l,Te),r.setXYZ(o,Zr.r,Zr.g,Zr.b));return s.setAttribute("color",r),$u[n]=s}var Qc={flowers:["Pick N marigolds in one run",[60,130,220,350,500]],dist:["Run N metres in one run",[500,1e3,1700,2600,4e3]],jump:["Jump over N things in one run",[6,14,24,40,60]],slide:["Slide under N things in one run",[3,7,12,20,30]],smash:["Smash N things with dash in one run",[2,5,9,14,20]],wall:["Run along N painted walls in one run",[1,3,5,8,12]],lassi:["Drink N glasses of lassi in one run",[2,3,5,7,9]],bull:["Escape the bull N times in one run",[1,2,3,4,5]],flow:["Reach flow xN",[3,4,5]],places:["Pass N gates in one run",[2,4,7,10,14]]},So=["dist","jump","flowers","slide","wall","smash","bull","lassi","places","flow"];(!Array.isArray(Kt.mis)||Kt.mis.length!==3||Kt.mis.some(i=>!Qc[i.t]))&&(Kt.mis=[0,1,2].map(i=>({t:So[i],l:0})));var wo=i=>Qc[i.t][1][Math.min(i.l,Qc[i.t][1].length-1)],fm=i=>Qc[i.t][0].replace("N",wo(i)),To=i=>50+40*i.l;function dm(i){let t=Vs("lv",{});i.forEach((e,n)=>{if(!e)return;let s=Kt.mis[n];t[s.t]=s.l+1;let r=Kt.mis.map(o=>o.t),a=So.indexOf(s.t),l=s.t;for(let o=1;o<So.length;o++){let c=So[(a+o)%So.length];if(!r.includes(c)){l=c;break}}Kt.mis[n]={t:l,l:t[l]||0}}),hm("lv",t),Vi("mis")}var zt=i=>document.querySelector(i),Hn=i=>[...document.querySelectorAll(i)],Sm=matchMedia("(pointer:coarse)").matches,vn=(i,t)=>{try{if(t===void 0)return localStorage.getItem("rm_"+i);localStorage.setItem("rm_"+i,t)}catch{return null}},kv=23,{ZL:na,zi:Yi}=_o,Hv={hole:[.6,.6,0],sacks:[.42,.92,.55],hay:[.36,.98,.84],stones:[.32,1.2,.55],dog:[.42,.24,.62],drum:[.35,.55,.64],matka:[.34,.4,.66],ditch:[.62,9,0],cow:[1.05,.4,1.6],cart:[1,.66,1.5],camel:[1.15,.5,2.3],horse:[1.1,.36,1.9],auto:[1.25,.64,1.85],moto:[.95,.34,1.6],man:[.28,.28,1.7],woman:[.32,.32,1.7],bed:[1.05,.66,0],pots:[.46,.5,1.1],cannon:[1,.72,1.3],elephant:[1.2,.76,2.7],stall:[.62,.74,1.7],line:[.12,1.9,9],beam:[.2,9,9],rope:[.15,9,9],flags:[.12,9,9]},ms=Yu,jr=/cow|man|woman/,hh=[["The blue lanes","Old houses painted blue keep cool in the hot sun."],["The spice bazaar","Chilli, turmeric, fruit and bright cloth."],["The lake ghats","Stone steps lead down to the water. A white palace shines far off."],["The desert camp","Royal tents, camels and golden sand."],["The stepwell","Stairs upon stairs go down to the cool water."],["The sun fort","High walls, old cannons and a great palace."],["The night fair","Lamps, stalls and the big wheel. Dance your way through!"]],Qu=[0,1,1,1,.6,0,.5],gh=i=>{let t=Math.round(i/na)*na;return t>0&&Math.abs(i-t)<30?Rt(Qu[Yi(t-1)],Qu[Yi(t)],wn(t-30,t+25,i)):Qu[Yi(i)]},Ke=vn("veh");(!oi[Ke]||!us(Ke))&&(Ke="kabir");var be=oi[Ke],ia=Sm?"touch":"key",Ei=null,Ao="menu",se="load",Wn=!1,hf=!0,wt=new $c,uh={},fh,on,ke,qe,Xn,gs,Ws;var ln,sf,gt,wm,Xs=7,qn=[],Zi=[],Ys=[],Cn={},Ye=0,Zs=0,Ze=0,Ks=0,sa=0,ra=0,Qr=0,Gn,ta,Rn,Tm,Vn,Qt={},aa=vn("gfx")||"auto",ci=vn("hard")==="1",xs=oe(+vn("level")||1,1,Hr),_n=oe(+vn("from")||1,1,xs),xh=()=>be.h-(ci?1:0);function pm(i){ia!==i&&(ia=i,document.body.classList.toggle("touch",i==="touch"),Cn={})}var Kr=i=>Fc(an[i][0]||an[i][1]),Gv=i=>({x:i,x0:i,lv:Gr(i),zn0:Math.floor(i/na),ot:0,won:!1,z:0,y:0,v:4,vy:0,vz:0,air:!1,phi:0,hearts:xh(),ap:0,score:0,t:0,inv:0,crash:0,boost:0,over:!1,ct:0,buf:0,coy:0,trip:0,tired:0,dash:0,dcd:0,wall:0,W:null,wx:0,wn:0,mv:0,slide:0,sbuf:0,pot:0,big:!1,fk:0,cl:1.5,gap:9,falls:0,chase:!1,away:0,cEnd:0,cq:[],zn:Math.floor(i/na),c:{jump:0,slide:0,smash:0,wall:0,lassi:0,bull:0,flow:1},done:[0,0,0],bonus:0}),oa=Xu;function Vv(){let i=Xn.mat,t=x=>{let m=new rn;x(m);let g=m.geo();return()=>Wc(g,i)},e=Tn(5),n=x=>Wc(qr[x],i),s=0;Qt.hole=t(x=>{x.grid((m,g)=>{let v=m*6.2832,w=g*(.66+.13*Math.sin(v*3+1)+.08*Math.sin(v*5));return new L(Math.cos(v)*w,.03,Math.sin(v)*w*1.25)},26,3,"#0f0b09",0,{flip:!0});for(let m=0;m<17;m++){let g=m/17*6.28,v=.72+.13*Math.sin(g*3+1)+e()*.12;x.ball(Math.cos(g)*v,.03,Math.sin(g)*v*1.25,.07+e()*.08,.06,.07+e()*.06,"#8a7866",0,6)}}),Qt.ditch=t(x=>{x.grid((g,v)=>new L((g-.5)*9.4,.035,(v-.5)*(1+.16*Math.sin(g*31)+.1*Math.sin(g*77))),44,2,"#0d0907",0,{flip:!0});for(let g=0;g<64;g++){let v=(g/63-.5)*9.4;for(let w of[-1,1])x.ball(v+e()*.1,.02,w*(.6+.09*Math.sin(g*1.7)+e()*.06),.1+e()*.07,.07+e()*.05,.08+e()*.05,["#a08763","#8a7050","#b59a74"][g%3],0,6)}for(let g=0;g<5;g++)for(let v of[-1,1]){let w=-4+g*2;x.box(w,0,v*.82,.05,.55,.05,"#8a5c34",2)}for(let g of[-1,1])x.sweep([[-4.2,.46,g*.82,.016],[-2,.38,g*.82,.016],[0,.46,g*.82,.016],[2,.38,g*.82,.016],[4.2,.46,g*.82,.016]],5,"#e8b01c",7)});let r=x=>fo(128,128,m=>{m.lineJoin=m.lineCap="round",m.beginPath(),m.moveTo(64,8),m.lineTo(120,64),m.lineTo(64,120),m.lineTo(8,64),m.closePath(),m.fillStyle="#ffc62a",m.fill(),m.lineWidth=7,m.strokeStyle="#14224a",m.stroke(),m.fillStyle=m.strokeStyle="#14224a",x===1?(m.beginPath(),m.moveTo(64,30),m.lineTo(90,60),m.lineTo(74,60),m.lineTo(74,92),m.lineTo(54,92),m.lineTo(54,60),m.lineTo(38,60),m.fill()):x===0?(m.beginPath(),m.moveTo(64,98),m.lineTo(90,68),m.lineTo(74,68),m.lineTo(74,36),m.lineTo(54,36),m.lineTo(54,68),m.lineTo(38,68),m.fill()):(m.font="bold 62px Arial",m.textAlign="center",m.fillText("!",64,86))});Tm=[0,1,2].map(x=>new Sr({map:r(x),transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));let a=(...x)=>{let m=new ve;for(let g of x)m.add(g.o||g);return{o:m,a:x.filter(g=>g.step)}},l=(x,m,g=0,v=0,w=0,S=0,E=1)=>{let T=new hs(x);return T.play(m,{at:Math.random(),rate:E}),T.o.position.set(g,v,w),T.o.rotation.y=S,T};for(let x of["sacks","hay","stones","bed","pots","cannon","line"])Qt[x]=()=>a(n(x));Qt.hole2=Qt.hole,Qt.hole=()=>a(Qt.hole2()),Qt.ditch2=Qt.ditch,Qt.ditch=x=>{let m=Qt.ditch2();return m.scale.x=(ze(x)+.5)/4.7,a(m)},Qt.beam=()=>a(n("beam")),Qt.rope=()=>a(n("rope"));let o=t(am),c=t(om),h=t(lm),u=t(cm);Qt.elephant=()=>a(o()),Qt.stall=()=>a(c()),Qt.flags=()=>a(u()),Qt.matka=()=>{let x=new ve,m=h();x.position.y=.33,x.add(m);let g=a(x);return g.roll=x,g},Qt.drum=()=>{let x=new ve,m=n("drum");m.position.y=-.33,x.position.y=.33,x.add(m);let g=a(x);return g.roll=x,g},Qt.auto=()=>a(n(s++%2?"auto2":"auto1"),l(s%2?"m3":"m2","drive",0,.1,.1)),Qt.moto=()=>a(n("moto"),l("m3","drive",0,.32,.34)),Qt.cart=()=>a(n(s++%2?"cart2":"cart1"),l(s%2?"m4":"m2","walk",0,0,1.72,0,1)),Qt.cow=()=>a(l("cow","idle")),Qt.cow2=()=>a(l("cow2","idle")),Qt.camel=()=>a(l("camel","walk",0,0,0,0,.8)),Qt.horse=()=>a(l("horse","run",0,0,0,0,1.1)),Qt.dog=()=>a(l("dog","idle",0,0,0,2.2));let f=["m1","m3","m4","m2"],d=["w1","w3","w2","w4"];Qt.man=()=>a(l(f[s++%4],"idle")),Qt.woman=()=>a(l(d[s++%4],"idle")),Qt.guard=()=>a(l("m5","idle")),Qt.fl=()=>Wc(qr.flower,i,!1),Qt.lassi=()=>n("lassi"),Vn=new ve;let p=l("bull","run",0,0,0,0,1.5);Vn.add(p.o),Vn.userData.a=p,Vn.visible=!1,ke.add(Vn)}var dh=class{constructor(t,e){this.n=t,this.p=[],this.g=new Er(new Ha(1,0),e||new is({roughness:.8}),t),this.g.frustumCulled=!1,this.i=0;for(let n=0;n<t;n++)this.p.push({l:0}),this.g.setColorAt(n,new At(1,1,1));this.m=new Bt,this.c=new At}add(t,e,n,s,r,a,l,o=9){let c=this.i++%this.n;Object.assign(this.p[c],{x:t.x,y:t.y,z:t.z,vx:e,vy:n,vz:s,s:r*.62,l:a,g:o,f:t.f??-99}),this.g.setColorAt(c,this.c.set(l)),this.g.instanceColor.needsUpdate=!0}step(t){this.p.forEach((e,n)=>{let s=0;e.l>0&&(e.l-=t,e.vy-=e.g*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.y<e.f&&(e.y=e.f,e.vy*=-.4,e.vx*=.7,e.vz*=.7),s=e.s*Math.min(1,e.l*3)),this.g.setMatrixAt(n,this.m.makeScale(s,s,s).setPosition(e.x||0,e.y||0,e.z||0))}),this.g.instanceMatrix.needsUpdate=!0}},rf=class{constructor(){let t=(e,n)=>{let s=new Ee;s.setAttribute("position",new ae([0,0,-.22,.05,0,.1,0,0,.22,0,0,-.22,0,0,.22,-.05,0,.1,.04,0,-.1,.46,0,.02,.04,0,.12,-.04,0,-.1,-.04,0,.12,-.46,0,.02],3)),s.setAttribute("wing",new ae([0,0,0,0,0,0,0,1,0,0,0,1],1));let r=new Wa({color:e,side:mn});r.onBeforeCompile=l=>{l.uniforms.uTime=sn.uTime,l.vertexShader=`attribute float wing;uniform float uTime;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=wing*.26*sin(uTime*`+(n>20?"19.":"2.5")+"+instanceMatrix[3].x*.7);")},s.computeVertexNormals();let a=new Er(s,r,n);return a.frustumCulled=!1,ke.add(a),a};this.a=t("#6f7686",34),this.b=t("#2c211b",9),this.t=new Be}step(){let t=Ye,[e,n]=this.tw;for(let r=0;r<34;r++){let a=.32+.012*(r%7),l=t*a+r*.13+r%3*.4,o=13+3.5*Math.sin(r*1.9)+2*Math.sin(t*.3+r);this.t.position.set(e+Math.cos(l)*o,this.ty+16+4*Math.sin(r*2.7)+2*Math.sin(t*.5+r*.6),n+Math.sin(l)*o),this.t.rotation.set(0,-l+Math.PI,.35),this.t.scale.setScalar(1),this.t.updateMatrix(),this.a.setMatrixAt(r,this.t.matrix)}let s=this.fc;for(let r=0;r<9;r++){let a=t*.12+r*1.4,l=26+9*(r%4);this.t.position.set(s[0]+Math.cos(a)*l+r%3*30,s[2]+26+7*Math.sin(r*2),s[1]+Math.sin(a)*l),this.t.rotation.set(0,-a+Math.PI,.4),this.t.scale.setScalar(2.6),this.t.updateMatrix(),this.b.setMatrixAt(r,this.t.matrix)}this.a.instanceMatrix.needsUpdate=this.b.instanceMatrix.needsUpdate=!0}};function ea(i){Ke=i,be=oi[i],vn("veh",i),Ws&&gs.remove(Ws.g),Ws=Qt["v_"+i]||(Qt["v_"+i]=new jc(i,Xn.mat)),Ws.a.m.geometry=um(i,us(i,Kt.fit[i])&&Kt.fit[i]||0),gs.add(Ws.g),Xi(),gt&&se==="menu"&&(gt.hearts=xh(),Js())}function Xi(){Hn("[data-v]").forEach(t=>{let e=t.dataset.v;t.textContent=Wi(e)+(us(e)?"":" (locked)"),t.setAttribute("aria-pressed",e===Ke)}),zt("#vd").textContent=be.d;let i=zt("#nm");document.activeElement!==i&&(i.value=Wi(Ke)),zt("#bank").textContent=Kt.bank,zt("#from").textContent=_n,zt("#lm").disabled=_n<=1,zt("#lp").disabled=_n>=xs,Hn("[data-d]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.d==="1"===ci))}var Wv=i=>Tm[ms.test(i)?1:cs.test(i)?0:2];function Xv([i,t,e,n=0]){let s=uh[i]?.pop();s||(s=Qt[i](t),s.o.rotation.order="YXZ",s.k0=i,s.k=i==="guard"?"man":i,s.k!=="bed"&&(s.mk=new Ia(Wv(s.k)),s.mk.renderOrder=5,s.o.add(s.mk))),s.o.scale.setScalar(1),i==="ditch"&&(s.o.children[0].scale.x=(ze(t)+.5)/4.7),i==="flags"&&(s.o.children[0].scale.x=ze(t)+.25),s.o.visible=!1,s.o.rotation.set(0,0,0),ke.add(s.o);let r=s.k;return{k:r,x:t,z:e,v:n,o:s.o,a:s.a,roll:s.roll,mk:s.mk,d:Hv[r],x0:t,z0:e,ph:t*7%6,go:0,m:s}}var mm=(i,t)=>uh[i]?.pop()||t(),sh=(i,t)=>{ke.remove(i.o),(uh[t]||(uh[t]=[])).push(t==="#f"||t==="#c"?i.o:i.m)};function Em(){let i=gt,t=wm.upto(i.x+150);for(let e of t.objs)qn.push(Xv(e));for(let[e,n,s]of t.flow){let r=mm("#f",Qt.fl);r.scale.setScalar(1.05),r.visible=!1,ke.add(r),Zi.push({o:r,x:e,z:n,y:s,got:0})}for(let[e,n]of t.cups){let s=mm("#c",()=>Qt.lassi().clone());s.scale.setScalar(1.5),s.visible=!1,ke.add(s),Ys.push({o:s,x:e,z:n,got:0})}i.cq.push(...t.chase)}var qv=0;function Yv(){if(++qv%40)return;let i=gt.x-22,t=(e,n)=>e.filter(s=>s.x>i||(sh(s,n||s.m.k0),!1));qn=t(qn),Zi=t(Zi,"#f"),Ys=t(Ys,"#c")}function uf(i,t=1){for(let n of qn)sh(n,n.m.k0);for(let n of Zi)sh(n,"#f");for(let n of Ys)sh(n,"#c");qn=[],Zi=[],Ys=[],Xs=i,Vc(Xs),Xn.clear(),Xn.seed=Xs;let e=Hs+(t-1)*kr;wm=new Yc(Xs,e,ci),gt=Gv(e),Ze=gt.x,sa=0,ra=gh(gt.x),Qr=0,rh=0,Bs(gt.x+420),Ks=oa(gt.x),Vn&&(Vn.visible=!1),Rn&&(Rn.at=-999),Js(),ff()}var qi=(i,t,e)=>{let n=Me(i,t,e);return n.f=n.y-e+.03,n};function $r(i,t){let e=gt;if(!(e.inv>0||e.crash>0||e.over)){e.hearts--,e.falls++,e.fk=t,e.cl=e.crash=t===3?1.9:1.55,e.trip=e.slide=e.pot=e.dash=e.wall=e.mv=0,e.big=!1,e.vk=t===3?9:t===1?3.5:-1.6,e.vy=0,Zs=.55,e.boost=0,wt.crash(),wt.boing();for(let n=0;n<10;n++)Gn.add(qi(e.x+.3,e.z,e.y+1),(Math.random()-.5)*6,3+Math.random()*3,(Math.random()-.5)*6,.07,2,n%2?"#ff9a1c":"#ffc62a");i&&(i.hitBy=1,i.v<0&&(i.v=0)),li(["Ouch!","Oof!","Dizzy!","Ol\xE9!"][t],"bad"),Js()}}function Jr(i,t){let e=gt;if(!(e.inv>0||e.crash>0||e.over)){if(e.tired>0){$r(i,1);return}e.trip=.8,e.tired=3.2,e.slide=0,e.mv=0,ff(),e.v*=.52,e.gap-=1.2,Zs=.3,wt.trip();for(let n=0;n<6;n++)Gn.add(qi(e.x+.2,e.z,e.y+.3),(Math.random()-.5)*4,2+Math.random()*2,(Math.random()-.5)*4,.05,1,"#cdb089");li(t,"bad")}}var eh=i=>{i.dead=3,i.fx=Ye,i.fs=(i.z>gt.z?1:-1)*(3+Math.random()*3),wt.bump(),Zs=.25;for(let t=0;t<8;t++)Gn.add(qi(i.x,i.z,.6),(Math.random()-.5)*7,3+Math.random()*4,(Math.random()-.5)*7,.07,1.4,t%2?"#d8b88a":"#ffc62a")},ps=()=>Math.min(5,1+(gt.mv/4|0)),ff=()=>{let i=zt("#fx");i.textContent=ps()>1?"x"+ps():""},Eo=(i,t)=>{let e=gt,n=ps();e.mv++,e.score+=i*ps(),e.c.flow=Math.max(e.c.flow,ps()),ff(),ps()>n?(li("Flow x"+ps()+"!","good"),wt.apple(4)):t&&li(t+" +"+i*n,"info")},df=()=>{let i=gt;se!=="play"||Wn||i.over||i.crash>0||i.dcd>0||(i.dash=be.ds,i.dcd=1.9,i.trip=0,i.slide>0&&(i.slide=0),i.air&&!i.wall&&(i.vy=Math.max(i.vy,1.5)),wt.dash())},Co=()=>{let i=gt;if(!(se!=="play"||Wn||i.over||i.crash>0)){if(i.wall){let t=i.wall;i.wall=0,i.wcd=.5,i.vy=7.6,i.vz=-t*9,i.kick=.28,i.air=!0,i.big=!1,wt.hop(),Eo(40,"Wall jump!");return}!i.air||i.coy>0?(i.vy=be.jump,i.air=!0,i.coy=0,i.buf=0,i.slide=0,i.big=!1,wt.hop()):i.buf=.14}},Po=()=>{let i=gt;if(!(se!=="play"||Wn||i.over||i.crash>0)){if(i.wall&&(i.wall=0,i.wcd=.5),i.air){i.vy=Math.min(i.vy,-13),i.sbuf=.3;return}i.slide=.78,i.sbuf=0,i.trip=0,wt.slide()}},gm;function Zv(i,t){let e=zt("#card");e.innerHTML="";let n=document.createElement("div");n.innerHTML="<b></b><span></span>",n.children[0].textContent=i,n.children[1].textContent=t,e.append(n),e.classList.add("on"),clearTimeout(gm),gm=setTimeout(()=>e.classList.remove("on"),3600)}var Am=i=>({flowers:gt.ap,dist:Math.round(gt.x-gt.x0),jump:gt.c.jump,slide:gt.c.slide,smash:gt.c.smash,wall:gt.c.wall,lassi:gt.c.lassi,bull:gt.c.bull,flow:gt.c.flow,places:gt.zn-gt.zn0})[i];function Kv(){Kt.mis.forEach((i,t)=>{gt.done[t]||Am(i.t)<wo(i)||(gt.done[t]=1,gt.bonus+=To(i),li("Mission done! +"+To(i)+" marigolds","good"),wt.deliver())})}function Jv(){let i=gt,t=Yi(i.x);i.score+=100;let e=hh[t][1];Zv(hh[t][0]+(i.zn-i.zn0>=Gi?" again":""),e),wt.whistle(),Js()}function pf(i,t){let e=zt("#lvb");e.children[0].textContent=i,e.children[1].textContent=t,e.classList.remove("on"),e.offsetWidth,e.classList.add("on")}function $v(i){let t=gt;t.lv=i,i>xs&&(xs=i,vn("level",xs)),t.score+=500,t.bonus+=25;let e=i===Hr?"Level 25: the last one!":"Level "+i+": faster!";t.hearts<xh()&&(t.hearts++,e+=" One heart back."),pf("Level "+(i-1)+" clear!",e),wt.deliver(),wt.play("cheer",.5),Js()}function jv(){let i=gt;i.won=i.over=!0,i.chase=!1,i.away=1,i.slide=i.dash=i.wall=0,i.score+=5e3,i.bonus+=1e3,pf("Level 25 clear!","You finished the game!"),wt.win(),wt.song("win")}function af(i){let t=gt;if(Ye+=i,sn.uTime.value=Ye,se!=="play"){Gn.step(i),ta.step(i),ph(i);return}Bs(t.x+420),Em(),Yv();{let r=Math.floor(t.x/na);r>t.zn&&(t.zn=r,Jv())}{let r=Gr(t.x);r>t.lv&&$v(r)}if(Kv(),t.x>=qu&&!t.over&&jv(),t.over&&(t.ot+=i,t.ot>4.5)){cf();return}t.over||(t.t+=i);for(let r of["dash","dcd","wcd","kick","ct","inv","boost","coy","buf","sbuf","trip","tired","slide","pot"])t[r]=Math.max(0,(t[r]||0)-i);Zs=Math.max(0,Zs-i),t.wall||(t.wx=Math.max(0,t.wx-i*1.2));let e=ze(t.x)-be.w-.1+t.wx,n=ze(t.x,1)-be.w-.1+t.wx;if(t.crash>0){if(t.crash-=i,t.vk*=Math.exp(-2.6*i),t.v=0,t.x+=t.vk*i,t.y=Math.max(0,t.y-6*i),t.y<=0&&(t.air=!1),t.crash<=0){if(t.crash=0,t.hearts<=0){cf(!1);return}t.inv=1.8,t.v=5,t.vz=0,t.vy=0,t.gap=9;for(let r of qn)if(Math.abs(r.x-t.x-2)<7&&!r.v){if(jr.test(r.k))r.go=r.z>=t.z?1:-1;else if(r.hitBy&&!cs.test(r.k)){r.dead=!0;for(let a=0;a<8;a++)Gn.add(qi(r.x,r.z+Math.random()-.5,.5),0,1.5,0,.09,.7,"#cdb089",2)}}}}else{let r=yo(t.x,ci),a=t.over?0:be.cr*r*(t.boost>0?1.3:1)*(t.pot>0?.8:1),l=zs(t.x),o=a*(1-oe(l,-.1,.25)*.4);t.dash>0?t.v=Math.max(t.v,a*1.75):t.v+=oe(o*(t.wall?1.12:1)-t.v,-22*i,be.acc*(t.boost>0?2.4:1)*(t.trip>0?.35:1)*i);let c=oe((Cn.right?1:0)-(Cn.left?1:0)+(Cn.ax||0),-1,1);t.pot>0&&(c=-c);let h=-xo(t.x+1)*Math.min(t.v,16)**2*.42*(t.air?.4:1),u=t.kick>0?t.vz:c*be.turn*(1+.28*(r-1))*(t.dash>0?1.35:1)*oe(t.v/6)*(t.air?.72:t.slide>0?.55:1)*(t.trip>0?.6:1)+h;if(t.out=h,t.vz=Rt(t.vz,u,1-Math.exp(-(c?16:12)*i)),t.z+=t.vz*i,(t.z<-e||t.z>n)&&(t.z=oe(t.z,-e,n),t.vz=0),t.x+=t.v*i,!t.wall&&t.air&&!(t.wcd>0)&&t.vy<6.5&&t.y>.35){let f=Vr(Math.floor(t.x/ks),Xs);f&&t.x>f.a-.3&&t.x<f.b-4&&f.q*t.z>(f.q>0?n:e)-.75&&(t.wall=f.q,t.W=f,t.vy=0,t.big=!1,t.wt=0,wt.whoosh(),t.wn!==f.a&&(t.wn=f.a,t.c.wall++,Eo(60,"Wall run!")))}if(t.wall){let{a:f,b:d,q:p}=t.W;t.wt+=i,t.wx=.36,t.vz=0,t.z=Rt(t.z,p*(ze(t.x)+.02),1-Math.exp(-14*i)),t.y=Rt(t.y,1.15+.35*Math.sin(oe((t.x-f)/(d-f))*Math.PI),1-Math.exp(-7*i)),t.x>d-.4&&(t.wall=0,t.wcd=.4,t.vy=4.6,t.vz=-p*4,t.kick=.18)}else if(t.air){if(t.vy-=(t.dash>0?.15:1)*kv*i,t.y+=t.vy*i,t.y<=0){t.y=0,t.air=!1,t.big=!1,t.coy=.08,wt.land(Yi(t.x)===3);for(let f=0;f<6;f++)Gn.add(qi(t.x,t.z+Math.random()-.5,.08),Math.random()-.5,.9,Math.random()-.5,.05,.45,"#cdb089",4);t.sbuf>0?Po():t.buf>0&&Co()}}else t.coy=.08;t.slide>0&&Math.random()<i*70&&Gn.add(qi(t.x+.3,t.z+(Math.random()-.5)*.6,.08),(Math.random()-.5)*2,1.2+Math.random(),(Math.random()-.5)*2,.06,.5,"#d9bd94",3)}if(!t.chase&&t.cq.length&&t.x>t.cq[0][0]&&!t.over){let[,r]=t.cq.shift();t.x<r-60&&(t.chase=!0,t.away=0,t.cEnd=r,t.gap=9,t.bz=t.z,li("A bull! Run!","bad"),wt.bellow(),wt.song("chase"))}if(t.chase&&t.x>t.cEnd&&t.crash<=0&&!t.over&&(t.chase=!1,t.away=1,t.c.bull++,t.score+=200,li("You lost the bull! +200","good"),wt.apple(4),wt.song("run")),t.chase&&t.crash<=0&&!t.over){let r=be.cr*yo(t.x,ci)*.95;t.gap=oe(t.gap+(t.v-Math.min(r,t.v+1.1))*i-(t.gap>4.8?2.4*i:0),-1,9),t.bz=Rt(t.bz,t.z,1-Math.exp(-2*i)),t.gap>4.6&&t.gap<4.9&&(t.gap=Math.min(t.gap,4.8)),t.gap<1.2&&t.inv<=0&&$r(null,3)}else t.chase?t.gap=Rt(t.gap,t.fk===3?3:9,1-Math.exp(-1.2*i)):t.away&&(t.gap=Rt(t.gap,24,1-Math.exp(-.8*i)),t.gap>15&&(t.away=0));for(let r of qn){if(r.dead)continue;let a=r.x-t.x;if(a>110||a<-40)continue;if(r.v&&(a<(r.v<0?85:60)||r.act)&&(r.act=1,r.x+=r.v*i*(r.v>0&&t.crash>0?.4:1)),!r.nr&&a>0&&a<Math.max(14,(t.v+Math.abs(r.v))*1.1)&&/camel|horse|dog|moto|auto|drum|matka|elephant/.test(r.k)&&(r.nr=1,wt.near(r.k==="matka"?"drum":r.k,Math.abs(r.z-t.z)<2)),r.k==="auto"&&!r.hk&&a>10&&a<34&&Math.abs(r.z-t.z)<1.6&&(r.hk=1,wt.beep()),jr.test(r.k)&&a<48){let d=r.k==="cow",p=r.go>0?ze(r.x,1)-.35:ze(r.x)-.35;r.go?Math.abs(r.z)<p||r.z*r.go<0?(r.z+=r.go*(d?3.2:4)*i,r.mv=1):(r.mv=0,r.off=1):!d&&a<30&&a>-2?(r.dir=r.dir||(r.z0>0?-1:1),Math.abs(r.z)<p+.1||r.z*r.dir<0?(r.z+=r.dir*.8*i,r.mv=.6):r.mv=0):d&&(r.z+=Math.sin(Ye*.35+r.ph)*.2*i,r.mv=.25)}if(t.over||t.crash>0)continue;let[l,o,c]=r.d,h=Math.abs(a),u=Math.abs(r.z-t.z),f=cs.test(r.k);if(r.k==="bed"){!r.hit&&a<1&&a>-.9&&u<o+.3&&t.y<.6&&t.vy<=0&&(r.hit=1,t.vy=11.6,t.air=!0,t.big=!0,t.slide=0,t.y=Math.max(t.y,.4),wt.boing(),li("Boing!","info"));continue}if(!(t.wall||t.inv>0&&t.boost<=0))if(h<l+.34&&u<o+be.w-.03&&(f?!(t.slide>0)||t.y>.4:t.y<c+(c?0:.1))){if(t.dash>0&&(ms.test(r.k)||/pots|man/.test(r.k))){if(/hole|ditch/.test(r.k))continue;if(/man/.test(r.k)){r.go=r.z>=t.z?1:-1;continue}eh(r),t.c.smash++,Eo(30,"Smash!");continue}if(t.boost>0){jr.test(r.k)?r.go=r.z>=t.z?1:-1:/hole|ditch/.test(r.k)||eh(r);continue}if(r.k==="pots"?(eh(r),t.pot=3.6,t.score+=20,li("A pot on your head! Left and right are swapped","bad"),wt.pot()):/hole|ditch/.test(r.k)?(r.dead=2,Jr(r,"Watch the hole!")):r.k==="man"||r.k==="woman"?(r.go=r.z>=t.z?1:-1,Jr(r,"Sorry!")):ms.test(r.k)?(Jr(r,"Whoa!"),t.crash<=0&&eh(r)):r.k==="line"||r.k==="rope"||r.k==="flags"?(r.dead=3,r.fx=Ye,r.fs=0,Jr(r,"Slide under it!")):r.k==="beam"?$r(r,0):r.k==="cow"?($r(r,1),wt.moo()):$r(r,r.k==="moto"||r.k==="cart"?2:r.k==="horse"||r.k==="elephant"?3:0),t.crash>0)break}else!r.pass&&a<-l-.4&&(r.pass=!0,(ms.test(r.k)||f)&&u<o+.4?(t.c[f?"slide":"jump"]++,Eo(30),wt.apple(2)):/auto|moto|camel|cart|cow|horse|cannon|elephant|stall/.test(r.k)&&u<o+1?(Eo(50,"Close!"),wt.whoosh()):/auto|moto|horse/.test(r.k)&&wt.whoosh())}let s=t.boost>0?2.4:be.mag;for(let r of Zi)!r.got&&Math.abs(r.x-t.x)<.9&&Math.abs(r.z-t.z)<be.w+s&&r.y-t.y<(t.slide>0?.95:2.1)&&r.y-t.y>-.5&&t.crash<=0&&(r.got=1,t.ap++,t.score+=10*ps(),wt.apple(t.ap),Js());for(let r of Ys)!r.got&&Math.abs(r.x-t.x)<1&&Math.abs(r.z-t.z)<be.w+.6&&t.y<1.6&&t.crash<=0&&(r.got=1,t.c.lassi++,t.boost=be.pow,t.inv=Math.max(t.inv,be.pow+.1),t.pot=0,li("Lassi power! Nothing stops you","good"),wt.turbo());if((Yi(t.x)===6||t.over)&&(t.fw=(t.fw||0)-i,t.fw<0)){t.fw=.5+Math.random()*.8;let r=qi(t.x+45+Math.random()*30,(Math.random()-.5)*34,13+Math.random()*9),a=["#ffd23a","#ff4a6a","#3ad8ff","#7aff6a","#ff9aff"][Math.random()*5|0];for(let l=0;l<36;l++){let o=Math.random()*6.283,c=Math.acos(2*Math.random()-1),h=5+Math.random()*2;ta.add(r,Math.sin(c)*Math.cos(o)*h,Math.cos(c)*h+1,Math.sin(c)*Math.sin(o)*h,.22,1.1+Math.random()*.4,a,5)}}(t.boost>0||t.dash>0)&&t.crash<=0&&Math.random()<i*(t.dash>0?150:60)&&Gn.add(qi(t.x-.3,t.z+(Math.random()-.5)*.7,.3+Math.random()*1.2),0,.7,0,.055,.5,Math.random()<.5?"#fff0c0":"#ffb21c",1),Gn.step(i),ta.step(i),ph(i)}var Ti=new L,d2=new L,rh=0;function ph(i){let t=gt;rh=Rt(rh,t.wall*.95,1-Math.exp(-13*i)),t.phi=Rt(t.phi,Math.atan2(t.vz-(t.out||0)*.8,Math.max(t.v,5)),1-Math.exp(-12*i)),Me(t.x,t.z,t.y,Ti),gs.position.copy(Ti);let e=dn(t.x);Xn.air(Ze,ln,fh),fh.intensity=se==="menu"?1.9:Xn.hi,gs.rotation.set(0,-e-t.phi*.75+(se==="menu"?-.22+Math.sin(Ye*.4)*.22:0),se==="play"&&t.crash<=0?-t.phi*.22+oe(xo(t.x)*t.v*.035,-.2,.2)*-1+rh:0),i>0&&Ws.update(i,t,{mode:se})&&(!t.air||t.wall)&&t.slide<=0&&t.crash<=0&&wt.step(t.v,Yi(t.x)===3&&!t.wall),gs.visible=!(t.inv>0&&t.inv<1.7&&t.boost<=0&&Math.sin(t.inv*26)>.35);{let n=(t.chase||t.away)&&t.gap<14&&se==="play";if(Vn.visible=n,n){let s=t.x-t.gap-.9;Me(s,t.bz,0,Vn.position),Vn.rotation.set(Math.atan(zs(s)),-dn(s),0,"YXZ");let r=t.crash>0&&t.fk!==3?.3:1;Vn.userData.a.rate(1.5*r),i>0&&Vn.userData.a.step(i),Math.sin(Ye*22)>.9&&Math.random()<.4&&Gn.add(qi(s+.6,t.bz+Math.random()-.5,.1),0,1.4,0,.09,.6,"#d2b48a",2),t.hf=(t.hf||0)-i,t.hf<0&&(t.hf=.145,wt.hoof(oe(1.25-t.gap/9,.25,1)))}}for(let n of qn){let s=n.x-t.x,r=n.dead!==!0&&s>-16&&s<115&&!(n.dead===3&&Ye-n.fx>1.6);if(n.o.visible=r&&se!=="menu",!r)continue;Me(n.x,n.z,0,n.o.position);for(let o of n.a)if(o.m.castShadow=s<36,i>0&&s<60){if(jr.test(n.k)){let c=n.go||n.mv>.3;o.play(c?"walk":"idle",{fade:.2}),o.rate(n.go?2.1:1)}o.step(i)}let l=-dn(n.x)+(n.v<0?Math.PI:0);if(jr.test(n.k)){let o=n.go||n.dir,c=o?o>0?-Math.PI/2:Math.PI/2:n.k==="cow"?Math.PI/2+Math.sin(n.ph)*.5:0;n.ry=n.ry===void 0?c:Rt(n.ry,c,1-Math.exp(-7*i)),l+=n.ry}if(n.o.rotation.set(n.k==="man"||n.k==="woman"?0:Math.atan(zs(n.x))*(n.v<0?-1:1)*(jr.test(n.k)?0:1),l,0,"YXZ"),n.dead===3){let o=Ye-n.fx;Me(n.x+(n.fs?o*13:0),n.z+n.fs*o,n.fs?6.5*o-8*o*o+.1:0,n.o.position),n.fs?n.o.rotation.set(o*7,l+o*3,o*5,"YXZ"):n.o.rotation.x=-Math.min(1.5,o*7)}if(n.mk){n.mk.visible=se==="play"&&!n.dead&&!n.go&&!n.off&&!n.pass&&s>3&&s<Math.max(62,t.v*3.2);let o=.62+Math.max(0,s-10)*.03;n.mk.scale.set(o,o,1),n.mk.position.y=(n.d[2]>5?2.5:n.d[2])+.55+o*.5+Math.sin(Ye*5+n.ph)*.06}n.roll&&(n.roll.rotation.x=-Ye*13)}for(let n of Zi){let s=n.x-t.x,r=s>-10&&s<70&&n.got!==2;n.o.visible=r&&se!=="menu",r&&(n.got&&(n.k=(n.k||0)+i*5,n.o.scale.setScalar(1.05*Math.max(0,1-n.k)),n.k>=1&&(n.got=2)),Me(n.x,n.z,n.y+(n.k||0)+Math.sin(Ye*3+n.x)*.06,n.o.position),n.o.rotation.y=-dn(n.x)+Math.sin(Ye*2+n.x)*.7)}for(let n of Ys)n.o.visible=!n.got&&n.x-t.x>-10&&n.x-t.x<80,Me(n.x,n.z,.45+Math.sin(Ye*3)*.06,n.o.position),n.o.rotation.y=Ye*1.6;if(Ze=Rt(Ze,t.x+t.v*.05,1-Math.exp(-9*i)),Ks=Rt(Ks,oa(t.x)+t.y*.35,1-Math.exp(-6*i)),sa=Rt(sa,t.z,1-Math.exp(-5*i)),Qr=Rt(Qr,t.chase&&!t.over?1:0,1-Math.exp(-1.5*i)),ra=Rt(ra,gh(t.x+3),1-Math.exp(-1.6*i)),t.x>Rn.at+40||t.x<Rn.at-160){Rn.at=t.x+110;let n=Me(Rn.at,15);Rn.tw=[n.x,n.z],Rn.ty=n.y,Rn.fc=[n.x,n.z,n.y]}Rn.a.visible=Rn.b.visible=Yi(Ze+40)!==6,Rn.step(),Xn.show(se==="menu"?gt.x-6:Ze,i,se==="menu"?30:62)}var tf=50;function of(){let i=gt,t=qe.aspect,e=Zs>0?Zs*.22:0,n=oe((1.75-t)/1.2);if(se==="menu"){let l=dn(i.x);Me(i.x+(t<1?5.2:4.5),(t<1,-.1),(t<1,1.25),qe.position),qe.fov=t<1?50:40,qe.rotation.set(t<1?-.24:.03,-l+Math.PI+(t<1?.02:.34),0,"YXZ")}else{let l=ra,o=Rt(6.3,7,l)+n*1.6+Qr*4.1,c=Rt(3.35,3.9,l)+n*.8+Qr*1.75,h=Rt(.75,2.2,l)*(1-n*.6)*(1-Qr*.5),u=Rt(.62,.5,l),f=ze(Ze-o,1);Me(Ze-o,oe(h+sa*u,-Math.min(ze(Ze-o),ze(Ze-o+3))+1.3,Math.min(f,ze(Ze-o+3,1))-1.45),0,qe.position),qe.position.y=Ks+c+(Math.random()-.5)*e,tf=Rt(tf,50+n*14+oe((i.v-9)/8)*7+oe((i.v-17)/12)*6+(i.boost>0?6:0)+(i.dash>0?9:0),i.dash>0?.2:.08),qe.fov=tf,Me(Ze+Rt(6.5,7,l),Rt(.1,-.5,l)*(1-n)+sa*.55,0,Ti),Ti.y=Ks-n*1.15+Rt(1.15,1.7,l)+(oa(Ze+7)-oa(Ze))*.6,qe.lookAt(Ti),qe.rotateZ(oe(xo(Ze+3)*i.v*i.v*.012,-.06,.06)),qe.position.x+=(Math.random()-.5)*e}qe.updateProjectionMatrix(),sf.position.copy(qe.position);let s=80/ln.shadow.mapSize.x;Me(i.x+(se==="menu"?0:16),0,0,Ti);let r=Math.round(Ti.x/s)*s,a=Math.round(Ti.z/s)*s;ln.position.set(r,Ti.y,a).addScaledVector(uo,70),ln.target.position.set(r,Ti.y,a),on.render(ke,qe)}var xm,li=(i,t)=>{let e=zt("#pop");e.textContent=i,e.className=t,e.offsetWidth,e.classList.add("on"),clearTimeout(xm),xm=setTimeout(()=>e.classList.remove("on"),1300)};function Js(){let i=gt;zt("#hearts").innerHTML="<i></i>".repeat(Math.max(0,i.hearts))+'<i class="o"></i>'.repeat(Math.max(0,be.h-Math.max(0,i.hearts))),zt("#ap").textContent=i.ap}var Rm=0,lf=-1;function Cm(){if(++Rm%4)return;let i=gt;zt("#sp").textContent=Math.max(0,Math.round(i.x-16));let t=(i.won?1:Math.max(i.x-Hs,0)%kr/kr)*100+"%",e="Level "+i.lv+(ci?" \xB7 Hard":""),n=zt("#lv");n.textContent!==e&&(n.textContent=e),zt("#pg").style.width=t,zt("#dot").style.left=t,zt("#dsh i").style.width=Math.round((1-gt.dcd/1.9)*100)+"%",zt("#tm").textContent=(i.t/60|0)+":"+String(i.t%60|0).padStart(2,"0");let s=Yi(i.x);if(s!==lf){lf=s;let l=zt("#zn");l.textContent=hh[s][0],l.classList.remove("on"),l.offsetWidth,l.classList.add("on")}let r="";if(se==="play"&&!i.over){let l=ia==="touch",o=i.x-i.x0,c=o<314&&qn.find(u=>!u.dead&&!u.pass&&!u.go&&u.x-i.x>1&&u.x-i.x<26&&(ms.test(u.k)||cs.test(u.k))),h=o<684&&[0,1].map(u=>Vr(Math.floor(i.x/ks)+u,Xs)).find(u=>u&&i.x>u.a-16&&i.x<u.b-7);i.pot>0?r="Left and right are swapped!":h&&!i.wall?r=(h.q>0?"Right wall: ":"Left wall: ")+(l?"JUMP next to it to run on it":`press ${Kr("jump")} next to it to run on it`):o>212&&o<225?r=l?"Tap DASH to smash through things":`${Kr("dash")}: dash and smash through things`:c?r=ms.test(c.k)?l?"Tap JUMP":`${Kr("jump")}: jump`:l?"Tap SLIDE":`${Kr("slide")}: slide`:o<32&&(r=l?"Move with the arrows":`Move with ${Kr("left")} and ${Kr("right")}`)}let a=zt("#hint");r?(a.textContent!==r&&(a.textContent=r),a.classList.add("on")):a.classList.remove("on")}function Ai(i){for(let t of document.querySelectorAll(".scr"))t.classList.toggle("on",t.id===i);if(document.body.classList.toggle("play",se==="play"),i){let t=zt("#"+i+" .main");t&&ia!=="touch"&&t.focus({preventScroll:!0}),zt("#"+i).scrollTop=0}}function ah(){hf||(us(Ke)||ea("kabir"),wt.init(),wt.duck(!1),se="play",Wn=!1,document.activeElement?.blur?.(),uf(1+(Math.random()*1e6|0),_n),lf=-1,Ai(null),zt("#card").classList.remove("on"),wt.song("run",!0),pf("Level "+_n,"Run, "+Wi(Ke)+"!"))}function nh(){se="menu",zt("#lvb").classList.remove("on"),wt.song("menu",!0),wt.duck(!1),Wn=!1,uf(7),gt.x=+(window.__mx||405),gt.z=.2,gt.v=0,Ze=gt.x,Bs(gt.x+420),Ks=oa(gt.x),ra=gh(gt.x),ph(.01),zt("#card").classList.remove("on"),Xi(),Ai("menu"),wt.engine(!1)}function qs(i){se!=="play"||gt.over||(Wn=i,i?Cn={}:document.activeElement?.blur?.(),Ai(i?"pause":null),wt.engine(!i),wt.duck(i))}var fs=(i,t)=>{let e=document.createElement("tr");for(let n of[i,t]){let s=document.createElement("td");s.textContent=n,e.append(s)}return e},Pm=(i,t,e)=>{i.textContent="",Kt.mis.forEach((n,s)=>{let r=document.createElement("li");r.textContent=fm(n)+(t?.[s]?" \u2014 done! +"+To(n):e?" ("+Math.min(e(n.t),wo(n))+" of "+wo(n)+")":" \u2014 reward "+To(n)),t?.[s]&&(r.className="y"),i.append(r)})};function Qv(){_n=gt.won?1:gt.lv,vn("from",_n),ah()}function cf(){if(se!=="play")return;let i=gt;se="end",wt.engine(!1),zt("#card").classList.remove("on"),zt("#lvb").classList.remove("on");let t=Math.round(i.x-i.x0),e=Math.round(i.x-Hs),n=Math.round((i.score+t)*(ci?1.5:1)),s=+vn("best")||0,r=n>s,a=i.ap*(ci?2:1);r&&vn("best",n),Kt.bank+=a+i.bonus,Vi("bank"),Kt.top.push({n:Wi(Ke),m:e,l:i.lv,s:n}),Kt.top.sort((o,c)=>c.s-o.s),Kt.top.length=Math.min(Kt.top.length,5),Vi("top"),zt("#eh").textContent=i.won?Wi(Ke)+" finished all 25 levels!":r&&s?"New best, "+Wi(Ke)+"!":"Good run, "+Wi(Ke)+"!",Pm(zt("#gl"),i.done,Am);let l=zt("#et");l.textContent="",l.append(fs("Level reached",i.lv+" of "+Hr),fs("Distance",e+" m"),fs("Marigolds",a+(i.bonus?" + "+i.bonus+" bonus":"")),fs("Marigolds saved",Kt.bank),fs("Best score",Math.max(s,n)),fs("Score",n)),l.lastChild.className="t",zt("#again").textContent=i.won?"Play again":i.lv>1?"Try level "+i.lv+" again":"Run again",dm(i.done),i.won||(r&&s?(wt.win(),wt.song("win",!0)):(wt.lose(),wt.song("menu",!0))),Ai("end")}function _m(){Pm(zt("#gm"));let i=zt("#top");i.textContent="",Kt.top.length||i.append(fs("No runs yet","Press Run")),Kt.top.forEach((t,e)=>i.append(fs(e+1+". "+t.n,(t.l?"level "+t.l+" \xB7 ":"")+t.m+" m \xB7 "+t.s))),Ai("goals")}function oh(){let i=zt("#shl");i.textContent="",zt("#bk").textContent=Kt.bank;for(let t in oi){let e=document.createElement("div");e.className="it";let n=document.createElement("b"),s=document.createElement("p"),r=document.createElement("div");n.textContent=Wi(t),s.textContent=oi[t].d,r.className="row";let a=(l,o,c,h)=>{let u=document.createElement("button");u.textContent=l,u.disabled=!!c,h&&u.setAttribute("aria-pressed","true"),u.onclick=()=>{o(),Xi(),oh()},r.append(u)};us(t)?th.forEach(([l,,o],c)=>{let h=us(t,c),u=Ke===t&&(Kt.fit[t]||0)===c;a(h?l+(u?" \u2713":""):l+": "+o,()=>{if(!h){if(!ju(t,c))return;wt.turbo()}Kt.fit[t]=c,Vi("fit"),ea(t)},!h&&Kt.bank<o,u)}):a("Unlock for "+oi[t].price,()=>{ju(t)&&(wt.turbo(),ea(t))},Kt.bank<oi[t].price),e.append(n,s,r),i.append(e)}Ai("shop")}var ih=60,ef=0,nf=0,ds=1;function mh(){let i=innerWidth,t=innerHeight;qe.aspect=i/t;let e=Math.min(devicePixelRatio||1,2),n=aa==="light"?Math.min(e,Math.max(.55,620/t)):aa==="high"?e:Math.min(e,1.5)*ds;on.setPixelRatio(n),on.setSize(i,t)}function vm(i){aa=i,Xn.lite=i==="light",vn("gfx",i),ds=1;let t=i==="light"?1024:i==="high"?2048:1536;ln.shadow.mapSize.x!==t&&(ln.shadow.mapSize.set(t,t),ln.shadow.map?.dispose(),ln.shadow.map=null),mh(),document.querySelectorAll("[data-g]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.g===i))}var lh=0,Im=!1,ty=0;function Lm(i){if(requestAnimationFrame(Lm),Im||hf){lh=i;return}let t=Math.min((i-lh)/1e3,.1);if(lh=i,Wn||document.hidden)return;let e=Math.max(1,Math.min(12,Math.round(t*120)));for(let n=0;n<e;n++)af(t/e);on.shadowMap.autoUpdate=aa==="high"||!(++ty%2),of(),Cm(),wt.update(gt,se,t),aa==="auto"&&t<.09&&(ih=Rt(ih,1/Math.max(t,.001),.04),ih<48?(nf=0,++ef>70&&ds>.5&&(ds=Math.max(.5,ds-.12),ef=0,mh())):(ef=0,ih>57&&++nf>900&&ds<1&&(ds=Math.min(1,ds+.1),nf=0,mh())))}var ym={jump:Co,slide:Po,dash:df,pause:()=>qs(!Wn)};function ey(){for(let i of["pointerdown","keydown"])addEventListener(i,()=>{wt.init()},{capture:!0});addEventListener("keydown",i=>{if(Ei){if(i.preventDefault(),i.stopImmediatePropagation(),i.repeat||i.metaKey)return;i.code!=="Escape"&&i.code&&Gp(Ei.a,Ei.i,i.code),Ei=null,Ro();return}let t=i.target;if(t.tagName==="INPUT"){if(t.type==="text"){(i.key==="Enter"||i.key==="Escape")&&t.blur();return}if(/^(Arrow|Home|End|Page)/.test(i.key))return}if(i.code==="KeyM"&&!Oc("KeyM")&&!i.repeat&&!i.ctrlKey&&!i.metaKey){wt.mute(),ch();return}let e=Oc(i.code)||(i.code==="Enter"&&se==="play"&&!Wn?"jump":"");if(e&&se==="play"&&!Wn)pm("key"),i.preventDefault(),e in ym?i.repeat||ym[e]():Cn[e]=!0;else if(!i.repeat&&se==="play"&&Wn&&e==="pause"&&zt("#pause.on"))qs(!1);else if(i.code==="Enter"&&!i.repeat&&t.tagName!=="BUTTON"){let n=zt(".scr.on .main");n&&(i.preventDefault(),n.click())}else if(i.code==="Escape"&&!i.repeat){let n=zt(".scr.on");/^(set|help|shop|goals)$/.test(n?.id)?Ai(Ao):qs(!Wn)}},!0),addEventListener("keyup",i=>{let t=Oc(i.code);t&&(Cn[t]=!1)}),addEventListener("blur",()=>{Cn={},qs(!0)}),document.addEventListener("visibilitychange",()=>document.hidden&&qs(!0)),addEventListener("touchstart",()=>pm("touch"),{passive:!0,capture:!0});for(let i of Hn("[data-k]")){let t=i.dataset.k,e=s=>{s.preventDefault(),i.classList.add("on"),t==="jump"?Co():t==="slide"?Po():t==="dash"?df():Cn[t]=!0},n=()=>{i.classList.remove("on"),Cn[t]=!1};i.addEventListener("pointerdown",e);for(let s of["pointerup","pointercancel","pointerleave"])i.addEventListener(s,n);i.addEventListener("contextmenu",s=>s.preventDefault())}}function Ro(){let i=zt("#keys");if(i){i.innerHTML="<tr><th>Action</th><th>Key 1</th><th>Key 2</th></tr>"+Bp.map(([t,e])=>`<tr><td>${e}</td>`+[0,1].map(n=>`<td><button data-c="${t}" data-i="${n}" aria-label="${e}, key ${n+1}"></button></td>`).join("")+"</tr>").join("");for(let t of i.querySelectorAll("button")){let e=t.dataset.c,n=+t.dataset.i,s=Ei&&Ei.a===e&&Ei.i===n;t.textContent=s?"Press a key\u2026":Fc(an[e][n]),t.classList.toggle("cap",!!s),!an[e][0]&&!an[e][1]&&t.classList.add("none"),t.onclick=()=>{Ei=s?null:{a:e,i:n},Ro()}}Hn("[data-kn]").forEach(t=>{let e=t.dataset.kn;t.innerHTML="";for(let n of an[e])if(n){let s=document.createElement("kbd");s.textContent=Fc(n),t.append(s," ")}})}}var Mm=i=>{Ao=i,Ei=null,Ro(),Ai("set")};function ch(){Hn("[data-vol]").forEach(i=>{let t=Math.round(wt[i.dataset.vol]*100);i.value=t,i.nextElementSibling.textContent=t+"%"}),Hn(".snd").forEach(i=>i.textContent="Sound: "+(wt.on?"on":"off"))}async function ny(){let i=h=>{zt("#bar i").style.width=Math.round(h*100)+"%"},t=()=>new Promise(h=>setTimeout(h,0));ia==="touch"&&document.body.classList.add("touch");try{on=new Lc({antialias:!0,powerPreference:"high-performance"})}catch{zt("#lt").textContent="This browser cannot show 3D pictures (WebGL is off).";return}zt("#g").append(on.domElement),on.shadowMap.enabled=!0,on.shadowMap.type=Is,on.toneMapping=Qa,on.toneMappingExposure=1,ke=new Ra,qe=new un(46,1,.3,2600);let e=h=>new Promise((u,f)=>{let d=new Image;d.onload=()=>u(d),d.onerror=()=>f(new Error("missing "+h)),d.src="a/"+h}),n,s,r;try{let h=0;[,,s,r]=await Promise.all([em("a/cast.bin"),nm("a/props.bin"),e("mat.jpg"),e("env.jpg")].map(u=>u.then(f=>(i(++h*.12),f))))}catch(h){throw zt("#lt").textContent="Some files did not load. Please reload the page.",h}Vc(7),sn.uPath.value=Gc;{let h=document.createElement("canvas");h.width=512,h.height=s.height;let u=h.getContext("2d",{willReadFrequently:!0});u.drawImage(s,0,0);let f=new Rs(new Uint8Array(u.getImageData(0,0,512,s.height).data.buffer),512,512,s.height/512);f.colorSpace=Te,f.format=en,f.wrapS=f.wrapT=gr,f.minFilter=Bi,f.magFilter=Ve,f.generateMipmaps=!0,f.anisotropy=Sm?2:4,f.needsUpdate=!0,sn.uTA.value=f}{let h=new We(r);h.colorSpace=Te,h.mapping=Ds,h.needsUpdate=!0;let u=new Fr(on);ke.environment=u.fromEquirectangular(h).texture,ke.environmentIntensity=.62,h.dispose()}sf=Op(),ke.add(sf),Xn=new Jc(ke),Xn.seed=7;let a=[];{let h=performance.now(),u=h,f=0;for(let d of Xn.build())performance.now()-u>40&&(i(.5+Math.min(.36,++f*.011)),await t(),u=performance.now());a.push("world "+Math.round(performance.now()-h))}gs=new ve,gs.rotation.order="YXZ",ke.add(gs),ln=new $a("#ffe6c2",4),ln.castShadow=!0,ln.shadow.mapSize.set(1536,1536),ln.shadow.normalBias=.05,ln.shadow.bias=-5e-4;let l=ln.shadow.camera;l.left=-40,l.right=40,l.bottom=-40,l.top=40,l.near=1,l.far=150,fh=new Za("#bcd4f2","#c79a6a",.75),ke.add(ln,ln.target,fh),Gn=new dh(80),ke.add(Gn.g),ta=new dh(260,new wr({toneMapped:!1,fog:!1})),ke.add(ta.g),ta.g.frustumCulled=!1,Vv(),Rn=new rf,ea(Ke),i(.9),await t(),ey(),vm(aa),addEventListener("resize",mh),nh();try{on.compile(ke,qe)}catch{}of(),i(1);let o=(h,u)=>zt(h).onclick=u,c=(h,u)=>o(h,()=>{Ao="menu",u()});o("#go",ah),c("#how",()=>{Ro(),Ai("help")}),o("#st",()=>Mm("menu")),o("#ps",()=>Mm("pause")),c("#shb",oh),c("#gob",_m),Hn(".bk").forEach(h=>h.onclick=()=>{Ei=null,Ai(Ao)}),o("#res",()=>qs(!1)),o("#pr",ah),o("#pm",nh),o("#again",Qv),o("#lm",()=>{_n=Math.max(1,_n-1),vn("from",_n),Xi()}),o("#lp",()=>{_n=Math.min(xs,_n+1),vn("from",_n),Xi()}),Hn("[data-d]").forEach(h=>h.onclick=()=>{ci=h.dataset.d==="1",vn("hard",ci?"1":"0"),gt.hearts=xh(),Js(),Xi()}),o("#em",nh),o("#pb",()=>qs(!0)),Hn("[data-v]").forEach(h=>h.onclick=()=>{us(h.dataset.v)?ea(h.dataset.v):(Ao="menu",oh())}),Hn("[data-g]").forEach(h=>h.onclick=()=>vm(h.dataset.g));{let h=zt("#nm");h.oninput=()=>{Kt.names[Ke]=h.value.slice(0,14),Vi("names"),Xi()},h.onblur=()=>{Kt.names[Ke]=h.value.trim(),Vi("names"),Xi()}}Hn("[data-vol]").forEach(h=>{h.oninput=()=>{wt.init(),wt.vol(h.dataset.vol,h.value/100),wt.on||wt.mute(),ch()},h.onchange=()=>{h.dataset.vol==="vs"&&wt.apple(2)}}),ch(),Hn(".snd").forEach(h=>h.onclick=()=>{wt.mute(),ch()});{let h=zt("#fs");document.fullscreenEnabled||(h.hidden=!0),h.onclick=()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())?.catch?.(()=>{})}}o("#rk",()=>{Vp(),Ro()}),hf=!1,document.body.classList.add("ready"),requestAnimationFrame(h=>{lh=h,Lm(h)}),window.__g={setFrom(h,u){xs=Math.max(xs,h),_n=h,ci=!!u,Xi()},T:a,P:_o,VIEWS:hh,snd:wt,cam:qe,SV:Kt,get city(){return Xn},sc:ke,R:on,get s(){return gt},get mode(){return se},get im(){return ia},get objs(){return qn},get flow(){return Zi},get seed(){return Xs},inp:Cn,start:ah,menu:nh,jump:Co,slide:Po,dash:df,fall:$r,trip:Jr,bot:bm,choose:ea,get body(){return Ws},pop:li,end:cf,reset:uf,shop:oh,board:_m,man:h=>Im=h,at(h,u=0){Bs(h+420),gt.x=h,gt.z=u,gt.y=0,gt.air=!1,gt.v=be.cr,gt.inv=1,gt.zn=Math.floor(h/na),gt.lv=Gr(h),Ze=h,sa=u,Ks=oa(h),ra=gh(h+3),Em();for(let f=0;f<20;f++)af(1/120),gt.x=h;gt.inv=0,gt.crash=0,ph(.001),zt("#pop").className=""},run(h,u){for(let f=0;f<h&&se==="play";f++)u&&bm(),af(1/120);return{x:Math.round(gt.x),h:gt.hearts,falls:gt.falls,ap:gt.ap,t:Math.round(gt.t),mode:se}},draw(){on.shadowMap.autoUpdate=!0,of(),Rm=3,Cm()},info:()=>[on.info.render.calls,on.info.render.triangles]}}function bm(){let i=gt,t=ze(i.x)-be.w-.12,e=ze(i.x)-be.w-.12,n=0,s=1e9;for(let l=-t;l<=e;l+=.25){let o=Math.abs(l-i.z)*.4;for(let c of qn){if(c.dead||c.k==="bed"||ms.test(c.k)||cs.test(c.k))continue;let h=c.x-i.x,u=h/Math.max(i.v-(c.act||c.v>0?c.v:0),1);if(h<-c.d[0]-.6||u>1.7)continue;let f=c.z+(c.dir||0)*.8*Math.max(0,u),d=Math.abs(f-l)-c.d[1]-be.w-.22;d<0&&(o+=25*(2-u)*(1+Math.min(1,-d)))}for(let c of Zi)!c.got&&c.x>i.x&&c.x-i.x<12&&(o+=Math.min(1.5,Math.abs(c.z-l))*.16);o<s&&(s=o,n=l)}let r=n-i.z,a=i.pot>0?-1:1;Cn.left=a*r<-.1,Cn.right=a*r>.1;for(let l of qn){let o=l.x-i.x-(l.act?-l.v*.17:0);l.dead||o<0||Math.abs(l.z-i.z)>l.d[1]+be.w+.15||(ms.test(l.k)&&o<l.d[0]+.3+i.v*.24&&!i.air&&Co(),cs.test(l.k)&&o<i.v*.35&&i.slide<=0&&!i.air&&Po())}}ny();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
