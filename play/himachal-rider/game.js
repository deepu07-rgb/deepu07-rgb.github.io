(()=>{var pn={kullu:55.38462,shimla:54.54545,rohtang:75.78947,spiti:76.36364,night:72};var Rd=0,tu=1,Cd=2;var Ws=1,Pd=2,kr=3,vs=0,Nn=1,He=2,Xs=0,zr=1,ei=2,eu=3,nu=4,Fl=5;var qs=100,Id=101,Ld=102,Dd=103,Nd=104,Go=200,Vo=201,Ud=202,Fd=203,iu=204,su=205,Od=206,Bd=207,kd=208,zd=209,Hd=210,Gd=211,Vd=212,Wd=213,Xd=214,rl=0,ol=1,al=2,Sr=3,ll=4,cl=5,hl=6,ul=7,ru=0,qd=1,Yd=2,Di=0,ou=1,au=2,lu=3,Wo=4,cu=5,hu=6,uu=7;var fu=300,Zi=301,ys=302,Ys=303,Xo=304,fs=1e3,Ai=1001,wr=1002,Fe=1003,Ol=1004;var du=1005;var gn=1006,$d=1007;var Ji=1008;var Fn=1009,pu=1010,mu=1011,Hr=1012,Bl=1013,xi=1014,Vn=1015,_i=1016,kl=1017,zl=1018,$s=1020,gu=35902,xu=35899,_u=1021,vu=1022,Wn=1023,Ri=1026,Ni=1027,Hl=1028,Gl=1029,Ms=1030,Vl=1031;var Wl=1033,qo=33776,Yo=33777,$o=33778,Zo=33779,Xl=35840,ql=35841,Yl=35842,$l=35843,Zl=36196,Jl=37492,Kl=37496,jl=37488,Ql=37489,Jo=37490,tc=37491,ec=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,lc=37815,cc=37816,hc=37817,uc=37818,fc=37819,dc=37820,pc=37821,mc=36492,gc=36494,xc=36495,_c=36283,vc=36284,Ko=36285,yc=36286;var po=2300,fl=2301,il=2302,Wh=2303,Xh=2400,qh=2401,Yh=2402;var Zd=3200,yu=3201;var Mc=0,Jd=1,Ki="",on="srgb",mo="srgb-linear",go="linear",me="srgb";var sl=7680;var Kd=519,jd=512,Qd=513,tp=514,Mu=515,ep=516,np=517,bu=518,Su=519,wu=35044;var Tu="300 es",Kn=2e3,Tr=2001;function pm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var mm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(mm.Float16Array=Float16Array);function gm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ip(){let i=xo("canvas");return i.style.display="block",i}var Vf={},Er=null;function _o(...i){let t="THREE."+i.shift();Er?Er("log",t,...i):console.log(t,...i)}function sp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ft(...i){i=sp(i);let t="THREE."+i.shift();if(Er)Er("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=sp(i);let t="THREE."+i.shift();if(Er)Er("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function jn(...i){let t=i.join(" ");t in Vf||(Vf[t]=!0,Ft(...i))}function rp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var op={[rl]:rl,[al]:hl,[ll]:ll,[Sr]:cl,[ol]:ol,[hl]:al,[ul]:ul,[cl]:Sr},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mh=Math.PI/180,vo=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function xm(i,t){return(i%t+t)%t}function gh(i,t,e){return(1-e)*i+e*t}function bc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Sc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ap(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function lp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var It=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(h!==x||c!==f||l!==d||u!==p){let m=c*f+l*d+u*p+h*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,a=Math.sin(a*v)/S,c=c*g+f*a,l=l*g+d*a,u=u*g+p*a,h=h*g+x*a}else{c=c*g+f*a,l=l*g+d*a,u=u*g+p*a,h=h*g+x*a;let v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+u*h+c*d-l*f,t[e+1]=c*p+u*f+l*h-a*d,t[e+2]=l*p+u*d+a*f-c*h,t[e+3]=u*p-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xh.copy(this).projectOnVector(t),this.sub(xh)}reflect(t){return this.sub(xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xh=new N,Wf=new ti,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],S=s[4],y=s[7],E=s[2],M=s[5],_=s[8];return r[0]=o*x+a*v+c*E,r[3]=o*m+a*S+c*M,r[6]=o*g+a*y+c*_,r[1]=l*x+u*v+h*E,r[4]=l*m+u*S+h*M,r[7]=l*g+u*y+h*_,r[2]=f*x+d*v+p*E,r[5]=f*m+d*S+p*M,r[8]=f*g+d*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,p=e*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(s*l-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_h.makeScale(t,e)),this}rotate(t){return jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_h.makeRotation(-t)),this}translate(t,e){return jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_h.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_h=new Vt,Xf=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qf=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _m(){let i={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mo]:{primaries:t,whitePoint:n,transfer:go,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var ce=_m();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{sr===void 0&&(sr=xo("canvas")),sr.width=t.width,sr.height=t.height;let s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vm=0,Ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vh(s[o].image)):r.push(vh(s[o]))}else r=vh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var ym=0,yh=new N,xn=class i extends Ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ai,s=Ai,r=gn,o=Ji,a=Wn,c=Fn,l=i.DEFAULT_ANISOTROPY,u=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Zs(),this.name="",this.source=new Ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yh).x}get height(){return this.source.getSize(yh).y}get depth(){return this.source.getSize(yh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fs:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case wr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fs:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case wr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=fu;xn.DEFAULT_ANISOTROPY=1;var _e=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,y=(d+1)/2,E=(g+1)/2,M=(u+f)/4,_=(h+x)/4,b=(p+m)/4;return S>y&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=_/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends Ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends pl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zs=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,u,h,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,d,p,x,m)}set(t,e,n,s,r,o,a,c,l,u,h,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),o=1/rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,p=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+p*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,d=c*h,p=l*u,x=l*h;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,d=c*h,p=l*u,x=l*h;e[0]=f-x*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,d=o*h,p=a*u,x=a*h;e[0]=c*u,e[4]=p*l-d,e[8]=f*l+x,e[1]=c*h,e[5]=x*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=x-f*h,e[8]=p*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+p,e[10]=f-x*h}else if(t.order==="XZY"){let f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+x,e[5]=o*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mm,t,bm)}lookAt(t,e,n){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ls.crossVectors(n,Bn),ls.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ls.crossVectors(n,Bn)),ls.normalize(),wa.crossVectors(Bn,ls),s[0]=ls.x,s[4]=wa.x,s[8]=Bn.x,s[1]=ls.y,s[5]=wa.y,s[9]=Bn.y,s[2]=ls.z,s[6]=wa.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],S=n[7],y=n[11],E=n[15],M=s[0],_=s[4],b=s[8],C=s[12],A=s[1],P=s[5],U=s[9],L=s[13],F=s[2],B=s[6],W=s[10],G=s[14],Y=s[3],X=s[7],j=s[11],St=s[15];return r[0]=o*M+a*A+c*F+l*Y,r[4]=o*_+a*P+c*B+l*X,r[8]=o*b+a*U+c*W+l*j,r[12]=o*C+a*L+c*G+l*St,r[1]=u*M+h*A+f*F+d*Y,r[5]=u*_+h*P+f*B+d*X,r[9]=u*b+h*U+f*W+d*j,r[13]=u*C+h*L+f*G+d*St,r[2]=p*M+x*A+m*F+g*Y,r[6]=p*_+x*P+m*B+g*X,r[10]=p*b+x*U+m*W+g*j,r[14]=p*C+x*L+m*G+g*St,r[3]=v*M+S*A+y*F+E*Y,r[7]=v*_+S*P+y*B+E*X,r[11]=v*b+S*U+y*W+E*j,r[15]=v*C+S*L+y*G+E*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=c*d-l*f,S=a*d-l*h,y=a*f-c*h,E=o*d-l*u,M=o*f-c*u,_=o*h-a*u;return e*(x*v-m*S+g*y)-n*(p*v-m*E+g*M)+s*(p*S-x*E+g*_)-r*(p*y-x*M+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],u=t[10];return e*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*a-n*o,S=e*c-s*o,y=e*l-r*o,E=n*c-s*a,M=n*l-r*a,_=s*l-r*c,b=u*x-h*p,C=u*m-f*p,A=u*g-d*p,P=h*m-f*x,U=h*g-d*x,L=f*g-d*m,F=v*L-S*U+y*P+E*A-M*C+_*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return t[0]=(a*L-c*U+l*P)*B,t[1]=(s*U-n*L-r*P)*B,t[2]=(x*_-m*M+g*E)*B,t[3]=(f*M-h*_-d*E)*B,t[4]=(c*A-o*L-l*C)*B,t[5]=(e*L-s*A+r*C)*B,t[6]=(m*y-p*_-g*S)*B,t[7]=(u*_-f*y+d*S)*B,t[8]=(o*U-a*A+l*b)*B,t[9]=(n*A-e*U-r*b)*B,t[10]=(p*M-x*y+g*v)*B,t[11]=(h*y-u*M-d*v)*B,t[12]=(a*C-o*P-c*b)*B,t[13]=(e*P-n*C+s*b)*B,t[14]=(x*S-p*E-m*v)*B,t[15]=(u*E-h*S+f*v)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,p=r*h,x=o*u,m=o*h,g=a*h,v=c*l,S=c*u,y=c*h,E=n.x,M=n.y,_=n.z;return s[0]=(1-(x+g))*E,s[1]=(d+y)*E,s[2]=(p-S)*E,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(f+g))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(p+S)*_,s[9]=(m-v)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=rr.set(s[0],s[1],s[2]).length(),a=rr.set(s[4],s[5],s[6]).length(),c=rr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ci.copy(this);let l=1/o,u=1/a,h=1/c;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,e.setFromRotationMatrix(ci),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Kn,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===Kn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Tr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Kn,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===Kn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Tr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rr=new N,ci=new Xt,Mm=new N(0,0,0),bm=new N(1,1,1),ls=new N,wa=new N,Bn=new N,Yf=new Xt,$f=new ti,pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $f.setFromEuler(this),this.setFromQuaternion($f,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sm=0,Zf=new N,or=new ti,Hi=new Xt,Ta=new N,io=new N,wm=new N,Tm=new ti,Jf=new N(1,0,0),Kf=new N(0,1,0),jf=new N(0,0,1),Qf={type:"added"},Em={type:"removed"},ar={type:"childadded",child:null},Mh={type:"childremoved",child:null},bh=!0,Sh=!0,an=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new pi,n=new ti,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new Vt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=bh,this.matrixWorldAutoUpdate=Sh,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(Jf,t)}rotateY(t){return this.rotateOnAxis(Kf,t)}rotateZ(t){return this.rotateOnAxis(jf,t)}translateOnAxis(t,e){return Zf.copy(t).applyQuaternion(this.quaternion),this.position.add(Zf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jf,t)}translateY(t){return this.translateOnAxis(Kf,t)}translateZ(t){return this.translateOnAxis(jf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ta.copy(t):Ta.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(io,Ta,this.up):Hi.lookAt(Ta,io,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Hi),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qf),ar.child=t,this.dispatchEvent(ar),ar.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Em),Mh.child=t,this.dispatchEvent(Mh),Mh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qf),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,t,wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,Tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sh=t}};an.DEFAULT_UP=new N(0,1,0);var he=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Am={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Us={h:0,s:0,l:0};function wh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=xm(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=wh(o,r,t+1/3),this.g=wh(o,r,t),this.b=wh(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=cp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return ce.workingToColorSpace(En.copy(this),t),Math.round(Qt(En.r*255,0,255))*65536+Math.round(Qt(En.g*255,0,255))*256+Math.round(Qt(En.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(En.copy(this),e);let n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=on){ce.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,s=En.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Us),hi.s===0&&(hi.h=Us.h),Us.s===0&&(Us.h=hi.h);let n=gh(hi.h,Us.h,e),s=gh(hi.s,Us.s,e),r=gh(hi.l,Us.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Nt;Nt.NAMES=cp;var Mo=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new N,Gi=new N,Th=new N,Vi=new N,lr=new N,cr=new N,td=new N,Eh=new N,Ah=new N,Rh=new N,Ch=new _e,Ph=new _e,Ih=new _e,Cr=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ui.subVectors(s,e),Gi.subVectors(n,e),Th.subVectors(t,e);let o=ui.dot(ui),a=ui.dot(Gi),c=ui.dot(Th),l=Gi.dot(Gi),u=Gi.dot(Th),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,p=(o*u-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vi.x),c.addScaledVector(o,Vi.y),c.addScaledVector(a,Vi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ch.setScalar(0),Ph.setScalar(0),Ih.setScalar(0),Ch.fromBufferAttribute(t,e),Ph.fromBufferAttribute(t,n),Ih.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ch,r.x),o.addScaledVector(Ph,r.y),o.addScaledVector(Ih,r.z),o}static isFrontFacing(t,e,n,s){return ui.subVectors(n,e),Gi.subVectors(t,e),ui.cross(Gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),ui.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,n),cr.subVectors(r,n),Eh.subVectors(t,n);let c=lr.dot(Eh),l=cr.dot(Eh);if(c<=0&&l<=0)return e.copy(n);Ah.subVectors(t,s);let u=lr.dot(Ah),h=cr.dot(Ah);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),e.copy(n).addScaledVector(lr,o);Rh.subVectors(t,r);let d=lr.dot(Rh),p=cr.dot(Rh);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(cr,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return td.subVectors(r,s),a=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector(td,a);let g=1/(m+x+f);return o=x*g,a=f*g,e.copy(n).addScaledVector(lr,o).addScaledVector(cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(so),Aa.subVectors(this.max,so),hr.subVectors(t.a,so),ur.subVectors(t.b,so),fr.subVectors(t.c,so),!Lh(Rm,hr,ur,fr,Aa)))return!1;cs.subVectors(ur,hr),hs.subVectors(fr,ur),Fs.subVectors(hr,fr);let e=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Fs.z,Fs.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Fs.z,0,-Fs.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Fs.y,Fs.x,0];return Lh(e,hr,ur,fr,Aa)?(Ra.crossVectors(cs,hs),e=[Ra.x,Ra.y,Ra.z],Lh(e,hr,ur,fr,Aa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new N,new N,new N,new N,new N,new N,new N,new N],fi=new N,Ea=new Pi,hr=new N,ur=new N,fr=new N,cs=new N,hs=new N,Fs=new N,so=new N,Aa=new N,Ra=new N,Os=new N,Rm=[1,0,0,0,1,0,0,0,1];function Lh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Os.fromArray(i,r);let a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),c=t.dot(Os),l=e.dot(Os),u=n.dot(Os);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Je=new N,Ca=new It,Cm=0,Qn=class extends Ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wu,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=t!==void 0?Sc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ca.fromBufferAttribute(this,e),Ca.applyMatrix3(t),this.setXY(e,Ca.x,Ca.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ap(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lp(t,this.array)}};var bo=class extends Qn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var So=class extends Qn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Qn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Pm=new Pi,ro=new N,Dh=new N,Ii=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);let e=ro.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ro,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(Dh)),this.expandByPoint(ro.copy(t.center).sub(Dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Im=0,Jn=new Xt,Nh=new an,dr=new N,kn=new Pi,oo=new Pi,Ti=new N,Pa=new N,Ia=new N,ve=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pm(t)?So:bo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return Nh.lookAt(t),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pa.addVectors(this.boundingBox.min,kn.min),Ia.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Pa),this.boundingBox.expandByPoint(Ia)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];oo.setFromBufferAttribute(a),this.morphTargetsRelative?(Pa.addVectors(kn.min,oo.min),Ia.addVectors(kn.max,oo.max),kn.expandByPoint(Pa),kn.expandByPoint(Ia)):(kn.expandByPoint(oo.min),kn.expandByPoint(oo.max))}kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ti.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ti));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ti.fromBufferAttribute(a,l),c&&(dr.fromBufferAttribute(t,l),Ti.add(dr)),s=Math.max(s,n.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Qn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new N,c[C]=new N;let u=new N,h=new N,f=new N,d=new It,p=new It,x=new It,m=new N,g=new N;function v(C,A,P){l[C]=l[A]=l[P]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,P),h.sub(u),f.sub(u),p.sub(d),x.sub(d);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(U),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(U),a[C].add(m),a[A].add(m),a[P].add(m),c[C].add(g),c[A].add(g),c[P].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,A=S.length;C<A;++C){let P=S[C],U=P.start,L=P.count;for(let F=U,B=Math.min(t.count,U+L);F<B;F+=3)v(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new N,E=new N,M=new N,_=new N;function b(C){M.fromBufferAttribute(s,C),_.copy(M);let A=a[C];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),E.crossVectors(_,A);let U=E.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,U)}for(let C=0,A=n.count;C<A;++C)l[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Qn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,h=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ti.fromBufferAttribute(t,e),Ti.normalize(),t.setXYZ(e,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,p=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let g=0;g<u;g++)f[p++]=l[d++]}return new Qn(f,u,h)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wu,this.updateRanges=[],this.version=0,this.uuid=Zs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ed(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ed(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ed(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Zs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Dn=new N,ds=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Sc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){_o("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){_o("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ap(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lp(t,this.data.array)}},Uh=new N,Lm=new N,Dm=new Vt,di=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uh.subVectors(n,e).cross(Lm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dm.getNormalMatrix(t),s=this.coplanarPoint(Uh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Nm=0,mi=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=zr,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=iu,this.blendDst=su,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sl,this.stencilZFail=sl,this.stencilZPass=sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new di().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Li=class extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pr,ao=new N,mr=new N,gr=new N,xr=new It,lo=new It,hp=new Xt,La=new N,co=new N,Da=new N,nd=new It,Fh=new It,id=new It,Yi=class extends an{constructor(t=new Li){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pr(e,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new ds(n,3,0,!1)),pr.setAttribute("uv",new ds(n,2,3,!1))}this.geometry=pr,this.material=t,this.center=new It(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),hp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Na(La.set(-.5,-.5,0),gr,o,mr,s,r),Na(co.set(.5,-.5,0),gr,o,mr,s,r),Na(Da.set(.5,.5,0),gr,o,mr,s,r),nd.set(0,0),Fh.set(1,0),id.set(1,1);let a=t.ray.intersectTriangle(La,co,Da,!1,ao);if(a===null&&(Na(co.set(-.5,.5,0),gr,o,mr,s,r),Fh.set(0,1),a=t.ray.intersectTriangle(La,Da,co,!1,ao),a===null))return;let c=t.ray.origin.distanceTo(ao);c<t.near||c>t.far||e.push({distance:c,point:ao.clone(),uv:Cr.getInterpolation(ao,La,co,Da,nd,Fh,id,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Na(i,t,e,n,s,r){xr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(lo.x=r*xr.x-s*xr.y,lo.y=s*xr.x+r*xr.y):lo.copy(xr),i.copy(t),i.x+=lo.x,i.y+=lo.y,i.applyMatrix4(hp)}var Xi=new N,Oh=new N,Ua=new N,Fa=new N,Ir=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oh.copy(t).add(e).multiplyScalar(.5),Ua.copy(e).sub(t).normalize(),Fa.copy(this.origin).sub(Oh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ua),a=Fa.dot(this.direction),c=-Fa.dot(Ua),l=Fa.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*c-a,f=o*a-c,p=r*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Oh).addScaledVector(Ua,f),d}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,v=n.y-o.y,S=n.z-o.z,y=Math.abs(c),E=Math.abs(l),M=Math.abs(u),_,b,C,A,P,U,L,F,B,W,G,Y;if(y>=E&&y>=M?(C=c,U=h,B=p,Y=g,c>=0?(_=l,b=u,A=f,P=d,L=x,F=m,W=v,G=S):(_=u,b=l,A=d,P=f,L=m,F=x,W=S,G=v)):E>=M?(C=l,U=f,B=x,Y=v,l>=0?(_=u,b=c,A=d,P=h,L=m,F=p,W=S,G=g):(_=c,b=u,A=h,P=d,L=p,F=m,W=g,G=S)):(C=u,U=d,B=m,Y=S,u>=0?(_=c,b=l,A=h,P=f,L=p,F=x,W=g,G=v):(_=l,b=c,A=f,P=h,L=x,F=p,W=v,G=g)),C===0)return null;let X=_/C,j=b/C,St=1/C,wt=A-X*U,re=P-j*U,J=L-X*B,vt=F-j*B,Et=W-X*Y,Ut=G-j*Y,yt=Et*vt-Ut*J,qt=wt*Ut-re*Et,$e=J*re-vt*wt;if(s){if(yt<0||qt<0||$e<0)return null}else if((yt<0||qt<0||$e<0)&&(yt>0||qt>0||$e>0))return null;let Bt=yt+qt+$e;if(Bt===0)return null;let ge=St*(yt*U+qt*B+$e*Y);return(Bt>0?ge<0:ge>0)?null:this.at(ge/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hn=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},sd=new Xt,Bs=new Ir,Oa=new Ii,rd=new N,Ba=new N,ka=new N,za=new N,od=new N,ad=new N,ld=new N,Ha=new It,Ga=new It,Va=new It,Bh=new _e,Wa=new _e,cd=new N,Xa=new N,Lt=class extends an{constructor(t=new ve,e=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){Wa.setScalar(0);for(let l=0,u=o.length;l<u;l++){let h=c[l];h!==0&&(Bh.fromBufferAttribute(o[l],e),a?Wa.addScaledVector(Bh,h):Wa.addScaledVector(Bh.sub(n),h))}n.add(Wa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(Oa.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Oa,rd)===null||Bs.origin.distanceToSquared(rd)>(t.far-t.near)**2))&&(sd.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(sd),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,E=S;y<E;y+=3){let M=a.getX(y),_=a.getX(y+1),b=a.getX(y+2);s=qa(this,g,t,n,l,u,h,M,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);s=qa(this,o,t,n,l,u,h,v,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,E=S;y<E;y+=3){let M=y,_=y+1,b=y+2;s=qa(this,g,t,n,l,u,h,M,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,S=m+1,y=m+2;s=qa(this,o,t,n,l,u,h,v,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Um(i,t,e,n,s,r,o,a){let c;if(t.side===Nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===vs,a),c===null)return null;Xa.copy(a),Xa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Xa);return l<e.near||l>e.far?null:{distance:l,point:Xa.clone(),object:i}}function qa(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Ba),i.getVertexAttribute("position",c,ka),i.getVertexAttribute("position",l,za);let u=Um(i,t,e,n,Ba,ka,za,cd);if(u){let h=new N;Cr.getBarycoord(cd,Ba,ka,za,h),s&&(i.getVertexAttribute("uv",a,Ha),i.getVertexAttribute("uv",c,Ga),i.getVertexAttribute("uv",l,Va),u.uv=new It().addScaledVector(Ha,h.x).addScaledVector(Ga,h.y).addScaledVector(Va,h.z)),r&&(i.getVertexAttribute("uv1",a,Ha),i.getVertexAttribute("uv1",c,Ga),i.getVertexAttribute("uv1",l,Va),u.uv1=new It().addScaledVector(Ha,h.x).addScaledVector(Ga,h.y).addScaledVector(Va,h.z)),o&&(i.getVertexAttribute("normal",a,od),i.getVertexAttribute("normal",c,ad),i.getVertexAttribute("normal",l,ld),u.normal=new N().addScaledVector(od,h.x).addScaledVector(ad,h.y).addScaledVector(ld,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};Cr.getNormal(Ba,ka,za,f.normal),u.face=f,u.barycoord=h}return u}var wo=class extends xn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Fe,u=Fe,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hs=class extends Qn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_r=new Xt,hd=new Xt,Ya=[],ud=new Pi,Fm=new Xt,ho=new Lt,uo=new Ii,Gs=class extends Lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),ud.copy(t.boundingBox).applyMatrix4(_r),this.boundingBox.union(ud)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),uo.copy(t.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(n),t.ray.intersectsSphere(uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),hd.multiplyMatrices(n,_r),ho.matrixWorld=hd,ho.raycast(t,Ya);for(let o=0,a=Ya.length;o<a;o++){let c=Ya[o];c.instanceId=r,c.object=this,e.push(c)}Ya.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wo(new Float32Array(s*this.count),s,this.count,Hl,Vn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ks=new Ii,Om=new It(.5,.5),$a=new N,ps=class{constructor(t=new di,e=new di,n=new di,s=new di,r=new di,o=new di){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],S=r[13],y=r[14],E=r[15];if(s[0].setComponents(l-o,d-u,g-p,E-v).normalize(),s[1].setComponents(l+o,d+u,g+p,E+v).normalize(),s[2].setComponents(l+a,d+h,g+x,E+S).normalize(),s[3].setComponents(l-a,d-h,g-x,E-S).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,g-m,E-y).normalize();else if(s[4].setComponents(l-c,d-f,g-m,E-y).normalize(),e===Kn)s[5].setComponents(l+c,d+f,g+m,E+y).normalize();else if(e===Tr)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);let e=Om.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($a.x=s.normal.x>0?t.max.x:t.min.x,$a.y=s.normal.y>0?t.max.y:t.min.y,$a.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fd=new Xt,gl=class i{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ps),n[s].setFromProjectionMatrix(fd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ps),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Lr=class extends mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xl=new N,_l=new N,dd=new Xt,fo=new Ir,Za=new Ii,kh=new N,pd=new N,vl=class extends an{constructor(t=new ve,e=new Lr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)xl.fromBufferAttribute(e,s-1),_l.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=xl.distanceTo(_l);t.setAttribute("lineDistance",new Kt(n,1))}else Ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(s),Za.radius+=r,t.ray.intersectsSphere(Za)===!1)return;dd.copy(s).invert(),fo.copy(t.ray).applyMatrix4(dd);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=l){let g=u.getX(x),v=u.getX(x+1),S=Ja(this,t,fo,c,g,v,x);S&&e.push(S)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(d),g=Ja(this,t,fo,c,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=l){let g=Ja(this,t,fo,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Ja(this,t,fo,c,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ja(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(xl.fromBufferAttribute(a,s),_l.fromBufferAttribute(a,r),e.distanceSqToSegment(xl,_l,kh,pd)>n)return;kh.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(kh);if(!(l<t.near||l>t.far))return{distance:l,point:pd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var md=new N,gd=new N,Dr=class extends vl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)md.fromBufferAttribute(e,s),gd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+md.distanceTo(gd);t.setAttribute("lineDistance",new Kt(n,1))}else Ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yl=class extends mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xd=new Xt,$h=new Ir,Ka=new Ii,ja=new N,To=class extends an{constructor(t=new ve,e=new yl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,t.ray.intersectsSphere(Ka)===!1)return;xd.copy(s).invert(),$h.copy(t.ray).applyMatrix4(xd);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let m=l.getX(p);ja.fromBufferAttribute(h,m),_d(ja,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,x=d;p<x;p++)ja.fromBufferAttribute(h,p),_d(ja,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _d(i,t,e,n,s,r,o){let a=$h.distanceSqToPoint(i);if(a<e){let c=new N;$h.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Eo=class extends xn{constructor(t=[],e=Zi,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ao=class extends xn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $i=class extends xn{constructor(t,e,n=xi,s,r,o,a=Fe,c=Fe,l,u=Ri,h=1){if(u!==Ri&&u!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ro=class extends $i{constructor(t,e=xi,n=Zi,s,r,o=Fe,a=Fe,c,l=Ri){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Co=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ms=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(h,2));function p(x,m,g,v,S,y,E,M,_,b,C){let A=y/_,P=E/b,U=y/2,L=E/2,F=M/2,B=_+1,W=b+1,G=0,Y=0,X=new N;for(let j=0;j<W;j++){let St=j*P-L;for(let wt=0;wt<B;wt++){let re=wt*A-U;X[x]=re*v,X[m]=St*S,X[g]=F,l.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=M>0?1:-1,u.push(X.x,X.y,X.z),h.push(wt/_),h.push(1-j/b),G+=1}}for(let j=0;j<b;j++)for(let St=0;St<_;St++){let wt=f+St+B*j,re=f+St+B*(j+1),J=f+(St+1)+B*(j+1),vt=f+(St+1)+B*j;c.push(wt,re,vt),c.push(re,J,vt),Y+=6}a.addGroup(d,Y,C),d+=Y,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Po=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new N,u=new It;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Nr=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,x=[],m=n/2,g=0;v(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function v(){let y=new N,E=new N,M=0,_=(e-t)/n;for(let b=0;b<=r;b++){let C=[],A=b/r,P=A*(e-t)+t;for(let U=0;U<=s;U++){let L=U/s,F=L*c+a,B=Math.sin(F),W=Math.cos(F);E.x=P*B,E.y=-A*n+m,E.z=P*W,h.push(E.x,E.y,E.z),y.set(B,_,W).normalize(),f.push(y.x,y.y,y.z),d.push(L,1-A),C.push(p++)}x.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let A=x[C][b],P=x[C+1][b],U=x[C+1][b+1],L=x[C][b+1];(t>0||C!==0)&&(u.push(A,P,L),M+=3),(e>0||C!==r-1)&&(u.push(P,U,L),M+=3)}l.addGroup(g,M,0),g+=M}function S(y){let E=p,M=new It,_=new N,b=0,C=y===!0?t:e,A=y===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let P=p;for(let U=0;U<=s;U++){let F=U/s*c+a,B=Math.cos(F),W=Math.sin(F);_.x=C*W,_.y=m*A,_.z=C*B,h.push(_.x,_.y,_.z),f.push(0,A,0),M.x=B*.5+.5,M.y=W*.5*A+.5,d.push(M.x,M.y),p++}for(let U=0;U<s;U++){let L=E+U,F=P+U;y===!0?u.push(F,F+1,L):u.push(F+1,F,L),b+=3}l.addGroup(g,b,y===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Io=class i extends Nr{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ml=class i extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new N,y=new N,E=new N;for(let M=0;M<e.length;M+=3)d(e[M+0],S),d(e[M+1],y),d(e[M+2],E),c(S,y,E,v)}function c(v,S,y,E){let M=E+1,_=[];for(let b=0;b<=M;b++){_[b]=[];let C=v.clone().lerp(y,b/M),A=S.clone().lerp(y,b/M),P=M-b;for(let U=0;U<=P;U++)U===0&&b===M?_[b][U]=C:_[b][U]=C.clone().lerp(A,U/P)}for(let b=0;b<M;b++)for(let C=0;C<2*(M-b)-1;C++){let A=Math.floor(C/2);C%2===0?(f(_[b][A+1]),f(_[b+1][A]),f(_[b][A])):(f(_[b][A+1]),f(_[b+1][A+1]),f(_[b+1][A]))}}function l(v){let S=new N;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(v),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function u(){let v=new N;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let y=m(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;o.push(y,1-E)}p(),h()}function h(){for(let v=0;v<o.length;v+=6){let S=o[v+0],y=o[v+2],E=o[v+4],M=Math.max(S,y,E),_=Math.min(S,y,E);M>.9&&_<.1&&(S<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,S){let y=v*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function p(){let v=new N,S=new N,y=new N,E=new N,M=new It,_=new It,b=new It;for(let C=0,A=0;C<r.length;C+=9,A+=6){v.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),M.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),E.copy(v).add(S).add(y).divideScalar(3);let P=m(E);x(M,A+0,v,P),x(_,A+2,S,P),x(b,A+4,y,P)}}function x(v,S,y,E){E<0&&v.x===1&&(o[S]=v.x-1),y.x===0&&y.z===0&&(o[S]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var bl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ft("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new It:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,c=new Xt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Qt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Eu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var vd=new N,yd=new N,zh=new Eu,Hh=new Eu,Gh=new Eu,Lo=class extends bl{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(yd.subVectors(s[0],s[1]).add(s[0]),l=yd);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(vd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=vd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),zh.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,x,m),Hh.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,x,m),Gh.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(zh.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Hh.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Gh.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(zh.calc(c),Hh.calc(c),Gh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Vs=class i extends Ml{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ze=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let v=g*f-o;for(let S=0;S<l;S++){let y=S*h-r;p.push(y,-v,0),x.push(0,0,1),m.push(S/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){let S=v+l*g,y=v+l*(g+1),E=v+1+l*(g+1),M=v+1+l*g;d.push(S,y,M),d.push(y,E,M)}this.setIndex(d),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Do=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new N,f=new N,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],S=g/n,y=o+S*a,E=t*Math.cos(y),M=Math.sqrt(t*t-E*E),_=0;g===0&&o===0?_=.5/e:g===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let C=b/e,A=s+C*r;h.x=-M*Math.cos(A),h.y=E,h.z=M*Math.sin(A),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(C+_,1-S),v.push(l++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let S=u[g][v+1],y=u[g][v],E=u[g+1][v],M=u[g+1][v+1];(g!==0||o>0)&&d.push(S,y,M),(g!==n-1||c<Math.PI)&&d.push(y,E,M)}this.setIndex(d),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var No=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],f=new N,d=new N,p=new N;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),l.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,S=(s+1)*(x-1)+m,y=(s+1)*x+m;c.push(g,v,y),c.push(v,S,y)}this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Md(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Md(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=Js(i[e]);for(let s in n)t[s]=n[s]}return t}function Md(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Au(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var up={clone:Js,merge:An},km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=km,this.fragmentShader=zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=Bm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new It().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Sl=class extends De{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gi=class extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Uo=class extends gi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ur=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends gs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qh:r=t,a=2*e-n;break;case Yh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case qh:o=t,c=2*n-e;break;case Yh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,S=(-1-d)*m+(1.5+d)*x+.5*p,y=d*m-d*x;for(let E=0;E!==a;++E)r[E]=g*o[u+E]+v*o[l+E]+S*o[c+E]+y*o[h+E];return r}},El=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Al=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rl=class extends gs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*x+o[c+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let x=o[l+p],m=o[c+p],g=d*f+p*2,v=h[g],S=h[g+1],y=t*f+p*2,E=u[y],M=u[y+1],_=Gm(n,e,v,E,s);r[p]=fp(_,x,S,M,m)}return r}};function fp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Hm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Gm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=fp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Hm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vr(e,this.TimeBufferType),this.values=vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vr(t.times,Array),values:vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Qa(t.settings)&&(n.settings={inTangents:vr(t.settings.inTangents,Array),outTangents:vr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Rl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case po:e=this.InterpolantFactoryMethodDiscrete;break;case fl:e=this.InterpolantFactoryMethodLinear;break;case il:e=this.InterpolantFactoryMethodSmooth;break;case Wh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return il;case this.InterpolantFactoryMethodBezier:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Qa(this.settings)&&(bd(this.settings.inTangents,t),bd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Qa(this.settings)&&(Sd(this.settings.inTangents,t),Sd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ot("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Ot("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&gm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ot("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===il,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let x=e[h+p];if(x!==e[f+p]||x!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Sd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=fl;var xs=class extends Gn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=po;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Cl.prototype.ValueTypeName="color";var Pl=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Pl.prototype.ValueTypeName="number";var Il=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)ti.slerpFlat(r,0,o,l-a,o,l,c);return r}},Fo=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}};Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Gn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=po;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Ll.prototype.ValueTypeName="vector";var Dl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dp=new Dl,Nl=class{constructor(t){this.manager=t!==void 0?t:dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=class extends an{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Vh=new Xt,wd=new N,Td=new N,Or=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wd.setFromMatrixPosition(t.matrixWorld),e.position.copy(wd),Td.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Td),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Tr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tl=new N,el=new ti,Ei=new N,Oo=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tl,el,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(tl,el,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,Ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},us=new N,Ed=new It,Ad=new It,mn=class extends Oo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(mh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,Ed,Ad),e.subVectors(Ad,Ed)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zh=class extends Or{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=vo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Bo=class extends Fr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Zh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Jh=class extends Or{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},ko=class extends Fr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},zo=class extends Oo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Kh=class extends Or{constructor(){super(new zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ho=class extends Fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Kh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var yr=-90,Mr=1,Br=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(yr,Mr,t,e);s.layers=this.layers,this.add(s);let r=new mn(yr,Mr,t,e);r.layers=this.layers,this.add(r);let o=new mn(yr,Mr,t,e);o.layers=this.layers,this.add(o);let a=new mn(yr,Mr,t,e);a.layers=this.layers,this.add(a);let c=new mn(yr,Mr,t,e);c.layers=this.layers,this.add(c);let l=new mn(yr,Mr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ul=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ru="\\[\\]\\.:\\/",Vm=new RegExp("["+Ru+"]","g"),Cu="[^"+Ru+"]",Wm="[^"+Ru.replace("\\.","")+"]",Xm=/((?:WC+[\/:])*)/.source.replace("WC",Cu),qm=/(WCOD+)?/.source.replace("WCOD",Wm),Ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),$m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),Zm=new RegExp("^"+Xm+qm+Ym+$m+"$"),Jm=["material","materials","bones","map"],nl=["__proto__","constructor","prototype"],jh=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vm,"")}static parseTrackName(t){let e=Zm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(nl.includes(n)||nl.includes(e.objectIndex)||nl.includes(s)||nl.includes(r)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=jh;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P2=new Float32Array(1);var Qh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Pu(i,t,e,n){let s=Km(n);switch(e){case _u:return i*t;case Hl:return i*t/s.components*s.byteLength;case Gl:return i*t/s.components*s.byteLength;case Ms:return i*t*2/s.components*s.byteLength;case Vl:return i*t*2/s.components*s.byteLength;case vu:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case Wl:return i*t*4/s.components*s.byteLength;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $o:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:case $l:return Math.max(i,16)*Math.max(t,8)/4;case Xl:case Yl:return Math.max(i,8)*Math.max(t,8)/2;case Zl:case Jl:case jl:case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kl:case Jo:case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mc:case gc:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _c:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ko:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Km(i){switch(i){case Fn:case pu:return{byteLength:1,components:1};case Hr:case mu:case _i:return{byteLength:2,components:1};case kl:case zl:return{byteLength:2,components:4};case xi:case Bl:case Vn:return{byteLength:4,components:1};case gu:case xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Up(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qm(i){let t=new WeakMap;function e(c,l){let u=c.array,h=c.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,h),c.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,u){let h=l.array,f=l.updateRanges;if(i.bindBuffer(u,c),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let x=f[d],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}var tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eg=`#ifdef USE_ALPHAHASH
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
#endif`,ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,og=`#ifdef USE_AOMAP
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
#endif`,ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lg=`#ifdef USE_BATCHING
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
#endif`,cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dg=`#ifdef USE_IRIDESCENCE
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
#endif`,pg=`#ifdef USE_BUMPMAP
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sg=`#define PI 3.141592653589793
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
} // validated`,wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zg=`#ifdef USE_GRADIENTMAP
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
}`,Hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xg=`#ifdef USE_ANISOTROPY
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
#endif`,qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jg=`PhysicalMaterial material;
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
#endif`,Kg=`uniform sampler2D dfgLUT;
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
}`,jg=`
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,t1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,n1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c1=`#if defined( USE_POINTS_UV )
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
#endif`,h1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d1=`#if defined( USE_MORPHCOLORS )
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
#endif`,p1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m1=`#ifdef USE_MORPHTARGETS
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
#endif`,g1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,b1=`#ifdef USE_NORMALMAP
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
#endif`,S1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B1=`float getShadowMask() {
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
}`,k1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z1=`#ifdef USE_SKINNING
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
#endif`,H1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G1=`#ifdef USE_SKINNING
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
#endif`,V1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y1=`#ifdef USE_TRANSMISSION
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
#endif`,$1=`#ifdef USE_TRANSMISSION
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tx=`uniform sampler2D t2D;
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform float backgroundBlurriness;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`#include <common>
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
}`,ox=`#if DEPTH_PACKING == 3200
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
}`,ax=`#define DISTANCE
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
}`,lx=`#define DISTANCE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`uniform float scale;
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
}`,fx=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define LAMBERT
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
}`,xx=`#define MATCAP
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
}`,_x=`#define MATCAP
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
}`,vx=`#define NORMAL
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
}`,yx=`#define NORMAL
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
}`,Mx=`#define PHONG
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
}`,bx=`#define PHONG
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
}`,Sx=`#define STANDARD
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
}`,wx=`#define STANDARD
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
}`,Tx=`#define TOON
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
}`,Ex=`#define TOON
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
}`,Ax=`uniform float size;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Px=`uniform vec3 color;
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
}`,Ix=`uniform float rotation;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:tg,alphahash_pars_fragment:eg,alphamap_fragment:ng,alphamap_pars_fragment:ig,alphatest_fragment:sg,alphatest_pars_fragment:rg,aomap_fragment:og,aomap_pars_fragment:ag,batching_pars_vertex:lg,batching_vertex:cg,begin_vertex:hg,beginnormal_vertex:ug,bsdfs:fg,iridescence_fragment:dg,bumpmap_pars_fragment:pg,clipping_planes_fragment:mg,clipping_planes_pars_fragment:gg,clipping_planes_pars_vertex:xg,clipping_planes_vertex:_g,color_fragment:vg,color_pars_fragment:yg,color_pars_vertex:Mg,color_vertex:bg,common:Sg,defaultnormal_vertex:wg,displacementmap_pars_vertex:Tg,displacementmap_vertex:Eg,emissivemap_fragment:Ag,emissivemap_pars_fragment:Rg,colorspace_fragment:Cg,colorspace_pars_fragment:Pg,envmap_fragment:Ig,envmap_common_pars_fragment:Lg,envmap_pars_fragment:Dg,envmap_pars_vertex:Ng,envmap_physical_pars_fragment:Xg,envmap_vertex:Ug,fog_vertex:Fg,fog_pars_vertex:Og,fog_fragment:Bg,fog_pars_fragment:kg,gradientmap_pars_fragment:zg,lightmap_pars_fragment:Hg,lights_lambert_fragment:Gg,lights_lambert_pars_fragment:Vg,lights_pars_begin:Wg,lights_toon_fragment:qg,lights_toon_pars_fragment:Yg,lights_phong_fragment:$g,lights_phong_pars_fragment:Zg,lights_physical_fragment:Jg,lights_physical_pars_fragment:Kg,lights_fragment_begin:jg,lights_fragment_maps:Qg,lights_fragment_end:t1,lightprobes_pars_fragment:e1,logdepthbuf_fragment:n1,logdepthbuf_pars_fragment:i1,logdepthbuf_pars_vertex:s1,logdepthbuf_vertex:r1,map_fragment:o1,map_pars_fragment:a1,map_particle_fragment:l1,map_particle_pars_fragment:c1,metalnessmap_fragment:h1,metalnessmap_pars_fragment:u1,morphinstance_vertex:f1,morphcolor_vertex:d1,morphnormal_vertex:p1,morphtarget_pars_vertex:m1,morphtarget_vertex:g1,normal_fragment_begin:x1,normal_fragment_maps:_1,normal_pars_fragment:v1,normal_pars_vertex:y1,normal_vertex:M1,normalmap_pars_fragment:b1,clearcoat_normal_fragment_begin:S1,clearcoat_normal_fragment_maps:w1,clearcoat_pars_fragment:T1,iridescence_pars_fragment:E1,opaque_fragment:A1,packing:R1,premultiplied_alpha_fragment:C1,project_vertex:P1,dithering_fragment:I1,dithering_pars_fragment:L1,roughnessmap_fragment:D1,roughnessmap_pars_fragment:N1,shadowmap_pars_fragment:U1,shadowmap_pars_vertex:F1,shadowmap_vertex:O1,shadowmask_pars_fragment:B1,skinbase_vertex:k1,skinning_pars_vertex:z1,skinning_vertex:H1,skinnormal_vertex:G1,specularmap_fragment:V1,specularmap_pars_fragment:W1,tonemapping_fragment:X1,tonemapping_pars_fragment:q1,transmission_fragment:Y1,transmission_pars_fragment:$1,uv_pars_fragment:Z1,uv_pars_vertex:J1,uv_vertex:K1,worldpos_vertex:j1,background_vert:Q1,background_frag:tx,backgroundCube_vert:ex,backgroundCube_frag:nx,cube_vert:ix,cube_frag:sx,depth_vert:rx,depth_frag:ox,distance_vert:ax,distance_frag:lx,equirect_vert:cx,equirect_frag:hx,linedashed_vert:ux,linedashed_frag:fx,meshbasic_vert:dx,meshbasic_frag:px,meshlambert_vert:mx,meshlambert_frag:gx,meshmatcap_vert:xx,meshmatcap_frag:_x,meshnormal_vert:vx,meshnormal_frag:yx,meshphong_vert:Mx,meshphong_frag:bx,meshphysical_vert:Sx,meshphysical_frag:wx,meshtoon_vert:Tx,meshtoon_frag:Ex,points_vert:Ax,points_frag:Rx,shadow_vert:Cx,shadow_frag:Px,sprite_vert:Ix,sprite_frag:Lx},ta=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Eo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ms(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:Xs});r.uniforms.tEquirect.value=e;let o=new Lt(s,r),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=gn),new Br(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ec=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Br(1,10,null),this._boxMesh=new Lt(new ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Zi||t.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=mp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ac(i,t,e){return new ta(i,{minFilter:Ji,generateMipmaps:t,type:_i,colorSpace:mo,depthBuffer:e})}function Wr(i,t,e){return new De({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:Nn,blending:Xs,depthTest:!1,depthWrite:!1})}function pp(i){return Wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mp(i){return Wr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dx=256,gp=256,Nx=512,Du=class{constructor(t){this._cubeMapGenerator=new Ec(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(bc(6/r),16),Dx),a=Math.min(2*o,gp),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ac(o,!1,!1),n.texture.minFilter=gn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ux());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Zi||t.mapping===ys?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(bc(s),gp),Nx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ux(){return Wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Fi={basic:{uniforms:An([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:An([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:An([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:An([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:An([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:An([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:An([_t.points,_t.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:An([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:An([_t.common,_t.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:An([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:An([_t.sprite,_t.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:An([_t.common,_t.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:An([_t.lights,_t.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Fi.physical={uniforms:An([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var wc={r:0,b:0,g:0},Fx=new Xt,Fp=new Vt;Fp.set(-1,0,0,0,1,0,0,0,1);function Ox(i,t,e,n,s,r){let o=new Nt(0),a=s===!0?0:1,c,l,u=null,h=0,f=null,d=new WeakMap,p=null;function x(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let _=M.mapping;(_===Zi||_===ys||_===Ys||_===Xo)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(E):M=t.get(M)}return M}function m(E){let M=E.background,_=d.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(E,_));let b=E.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==b){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Du(i)),_.renderTarget=p.fromTexture(M,b,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function g(E){let M=!1,_=x(E);_===null?S(o,a):_&&_.isColor&&(S(_,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,M){let _=x(M);_&&_.isCubeTexture?(l===void 0&&(l=new Lt(new ms(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:Js(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Fp),l.material.toneMapped=ce.getTransfer(_.colorSpace)!==me,(u!==_||h!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Lt(new ze(2,2),new De({name:"BackgroundMaterial",uniforms:Js(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ce.getTransfer(_.colorSpace)!==me,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function S(E,M){E.getRGB(wc,Au(i)),e.buffers.color.setClear(wc.r,wc.g,wc.b,M,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,S(o,a)},render:g,addToRenderList:v,dispose:y}}function Bx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(P,U,L,F,B){let W=!1,G=h(P,F,L,U);r!==G&&(r=G,l(r.object)),W=d(P,F,L,B),W&&p(P,F,L,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(P,U,L,F),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,U,L,F){let B=F.wireframe===!0,W=n[U.id];W===void 0&&(W={},n[U.id]=W);let G=P.isInstancedMesh===!0?P.id:0,Y=W[G];Y===void 0&&(Y={},W[G]=Y);let X=Y[L.id];X===void 0&&(X={},Y[L.id]=X);let j=X[B];return j===void 0&&(j=f(c()),X[B]=j),j}function f(P){let U=[],L=[],F=[];for(let B=0;B<e;B++)U[B]=0,L[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:F,object:P,attributes:{},index:null}}function d(P,U,L,F){let B=r.attributes,W=U.attributes,G=0,Y=L.getAttributes();for(let X in Y)if(Y[X].location>=0){let St=B[X],wt=W[X];if(wt===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(wt=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(wt=P.instanceColor)),St===void 0||St.attribute!==wt||wt&&St.data!==wt.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function p(P,U,L,F){let B={},W=U.attributes,G=0,Y=L.getAttributes();for(let X in Y)if(Y[X].location>=0){let St=W[X];St===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(St=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(St=P.instanceColor));let wt={};wt.attribute=St,St&&St.data&&(wt.data=St.data),B[X]=wt,G++}r.attributes=B,r.attributesNum=G,r.index=F}function x(){let P=r.newAttributes;for(let U=0,L=P.length;U<L;U++)P[U]=0}function m(P){g(P,0)}function g(P,U){let L=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;L[P]=1,F[P]===0&&(i.enableVertexAttribArray(P),F[P]=1),B[P]!==U&&(i.vertexAttribDivisor(P,U),B[P]=U)}function v(){let P=r.newAttributes,U=r.enabledAttributes;for(let L=0,F=U.length;L<F;L++)U[L]!==P[L]&&(i.disableVertexAttribArray(L),U[L]=0)}function S(P,U,L,F,B,W,G){G===!0?i.vertexAttribIPointer(P,U,L,B,W):i.vertexAttribPointer(P,U,L,F,B,W)}function y(P,U,L,F){x();let B=F.attributes,W=L.getAttributes(),G=U.defaultAttributeValues;for(let Y in W){let X=W[Y];if(X.location>=0){let j=B[Y];if(j===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){let St=j.normalized,wt=j.itemSize,re=t.get(j);if(re===void 0)continue;let J=re.buffer,vt=re.type,Et=re.bytesPerElement,Ut=vt===i.INT||vt===i.UNSIGNED_INT||j.gpuType===Bl;if(j.isInterleavedBufferAttribute){let yt=j.data,qt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,$e=j.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Bt=0;Bt<X.locationSize;Bt++)g(X.location+Bt,yt.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Bt=0;Bt<X.locationSize;Bt++)m(X.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Bt=0;Bt<X.locationSize;Bt++)S(X.location+Bt,wt/X.locationSize,vt,St,qt*Et,($e+wt/X.locationSize*Bt)*Et,Ut)}else{if(j.isInstancedBufferAttribute){for(let yt=0;yt<X.locationSize;yt++)g(X.location+yt,j.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let yt=0;yt<X.locationSize;yt++)m(X.location+yt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let yt=0;yt<X.locationSize;yt++)S(X.location+yt,wt/X.locationSize,vt,St,wt*Et,wt/X.locationSize*yt*Et,Ut)}}else if(G!==void 0){let St=G[Y];if(St!==void 0)switch(St.length){case 2:i.vertexAttrib2fv(X.location,St);break;case 3:i.vertexAttrib3fv(X.location,St);break;case 4:i.vertexAttrib4fv(X.location,St);break;default:i.vertexAttrib1fv(X.location,St)}}}}v()}function E(){C();for(let P in n){let U=n[P];for(let L in U){let F=U[L];for(let B in F){let W=F[B];for(let G in W)u(W[G].object),delete W[G];delete F[B]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let L in U){let F=U[L];for(let B in F){let W=F[B];for(let G in W)u(W[G].object),delete W[G];delete F[B]}}delete n[P.id]}function _(P){for(let U in n){let L=n[U];for(let F in L){let B=L[F];if(B[P.id]===void 0)continue;let W=B[P.id];for(let G in W)u(W[G].object),delete W[G];delete B[P.id]}}}function b(P){for(let U in n){let L=n[U],F=P.isInstancedMesh===!0?P.id:0,B=L[F];if(B!==void 0){for(let W in B){let G=B[W];for(let Y in G)u(G[Y].object),delete G[Y];delete B[W]}delete L[F],Object.keys(L).length===0&&delete n[U]}}}function C(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function kx(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function a(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function zx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Wn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Fn&&_!==Vn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(Ft("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:M}}function Hx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new di,a=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let v=r?0:n,S=v*4,y=g.clippingState||null;c.value=y,y=u(p,f,S,d);for(let E=0;E!==S;++E)y[E]=e[E];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,y=d;S!==x;++S,y+=4)o.copy(h[S]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var xp=256,Gx=3,Vx=20,Op=256,Bp=16,Wx=3,Xx=new N,qx=new Nt,Vr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ec(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Xx}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(qx));let m=new Br(n,s,u);return m.position.copy(a),m.update(c,t),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xp,bc(t))}_fromTexture(t,e){t.mapping===Zi||t.mapping===ys?this._setSize(t.image.length===0?xp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ac(t,!1,!1),n=Math.log2(t)-Gx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ac(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yx(),this._integrationMaterial=$x());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Wx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Op*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Zx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Yx(){return Wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Op}u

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
	`)}function $x(){return Wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bp}},`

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
	`)}function Zx(){return Wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vx}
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
	`)}function Jx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ys||d===Xo)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new ta(p.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",l),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ys||d===Xo,x=d===Zi||d===ys;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Vr(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new Vr(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===Ys?f.mapping=Zi:d===Xo&&(f.mapping=ys),f}function c(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Kx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&jn("WebGLRenderer: "+n+" extension not supported."),s}}}function jx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,S=m.count>=65535?So:bo,y=new S(Math.ceil(v/3)*6,1),E=y.array;if(x!==null){let _=x.array;g=x.version;for(let b=0,C=0;b<v;b+=3){let A=_[b+0],P=_[b+1],U=_[b+2];E[C++]=A,E[C++]=P,E[C++]=P,E[C++]=U,E[C++]=U,E[C++]=A}}else{g=m.version;for(let _=0,b=0;_<v;_+=3){let C=_+0,A=_+1,P=_+2;E[b++]=C,E[b++]=A,E[b++]=A,E[b++]=P,E[b++]=P,E[b++]=C}}y.version=g;let M=r.get(p);M&&t.remove(M),r.set(p,y)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function Qx(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*o),e.update(f,n,1)}function l(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),e.update(f,n,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function t_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ot("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function e_(i,t,e){let n=new WeakMap,s=new _e;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let C=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let y=a.attributes.position.count*S,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*E*4*h),_=new zs(M,y,E,h);_.type=Vn,_.needsUpdate=!0;let b=S*4;for(let A=0;A<h;A++){let P=m[A],U=g[A],L=v[A],F=y*E*4*A;for(let B=0;B<P.count;B++){let W=B*b;d===!0&&(s.fromBufferAttribute(P,B),M[F+W+0]=s.x,M[F+W+1]=s.y,M[F+W+2]=s.z,M[F+W+3]=0),p===!0&&(s.fromBufferAttribute(U,B),M[F+W+4]=s.x,M[F+W+5]=s.y,M[F+W+6]=s.z,M[F+W+7]=0),x===!0&&(s.fromBufferAttribute(L,B),M[F+W+8]=s.x,M[F+W+9]=s.y,M[F+W+10]=s.z,M[F+W+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:_,size:new It(y,E)},n.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function n_(i,t,e,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,f=t.get(l,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var i_={[ou]:"LINEAR_TONE_MAPPING",[au]:"REINHARD_TONE_MAPPING",[lu]:"CINEON_TONE_MAPPING",[Wo]:"ACES_FILMIC_TONE_MAPPING",[hu]:"AGX_TONE_MAPPING",[uu]:"NEUTRAL_TONE_MAPPING",[cu]:"CUSTOM_TONE_MAPPING"};function s_(i,t,e,n,s,r){let o=new zn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new ve;u.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let h=new Sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Lt(u,h),d=new zo(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,S=[],y=!1,E=performance.now();this.setSize=function(M,_){o.setSize(M,_),a!==null&&a.setSize(M,_),c!==null&&c.setSize(M,_);for(let b=0;b<S.length;b++){let C=S[b];C.setSize&&C.setSize(M,_)}},this.setEffects=function(M){S=M,y=S.length>0&&S[0].isRenderPass===!0;let _=o.width,b=o.height;S.length>0&&a===null&&(a=new zn(_,b,{type:_i,depthBuffer:!1,stencilBuffer:!1}),c=new zn(_,b,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(A=>A.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&l===null&&(l=new $i(_,b),r===!0&&(l.format=Ni,l.type=$s)),o.dispose(),o.depthTexture=C?l:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let A=0;A<S.length;A++){let P=S[A];P.setSize&&P.setSize(_,b),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(M,_){if(m||M.toneMapping===Di&&S.length===0)return!1;if(v=_,_!==null){let b=_.width,C=_.height;(o.width!==b||o.height!==C)&&this.setSize(b,C)}return y===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Di,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let _=performance.now(),b=(_-E)/1e3;E=_;let C=o,A=a;for(let P=0;P<S.length;P++){let U=S[P];U.enabled!==!1&&(U.render(M,A,C,b),U.needsSwap!==!1&&(C=A,A=A===a?c:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,h.defines={},ce.getTransfer(p)===me&&(h.defines.SRGB_TRANSFER="");let P=i_[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(v),M.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var kp=new xn,zp=new $i(1,1),Hp=new Ro(1),Gp=new zs,Vp=new ml,Wp=new Eo,_p=[],vp=[],yp=new Float32Array(16),Mp=new Float32Array(9),bp=new Float32Array(4);function Xr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_p[s];if(r===void 0&&(r=new Float32Array(s),_p[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Cc(i,t){let e=vp[t];e===void 0&&(e=new Int32Array(t),vp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function r_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function c_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;bp.set(n),i.uniformMatrix2fv(this.addr,!1,bp),sn(e,n)}}function h_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Mp.set(n),i.uniformMatrix3fv(this.addr,!1,Mp),sn(e,n)}}function u_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;yp.set(n),i.uniformMatrix4fv(this.addr,!1,yp),sn(e,n)}}function f_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function g_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function Pc(i){return i.version===0&&(i.compareFunction=Su,i.needsUpdate=!0),i}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Pc(zp):r=kp,e.setTexture2D(t||r,s)}function M_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vp,s)}function b_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Pc(Hp):r=Wp,e.setTextureCube(t||r,s)}function S_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gp,s)}function w_(i){switch(i){case 5126:return r_;case 35664:return o_;case 35665:return a_;case 35666:return l_;case 35674:return c_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return f_;case 35667:case 35671:return d_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return __;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return S_}}function T_(i,t){i.uniform1fv(this.addr,t)}function E_(i,t){let e=Xr(t,this.size,2);i.uniform2fv(this.addr,e)}function A_(i,t){let e=Xr(t,this.size,3);i.uniform3fv(this.addr,e)}function R_(i,t){let e=Xr(t,this.size,4);i.uniform4fv(this.addr,e)}function C_(i,t){let e=Xr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function P_(i,t){let e=Xr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function I_(i,t){let e=Xr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function L_(i,t){i.uniform1iv(this.addr,t)}function D_(i,t){i.uniform2iv(this.addr,t)}function N_(i,t){i.uniform3iv(this.addr,t)}function U_(i,t){i.uniform4iv(this.addr,t)}function F_(i,t){i.uniform1uiv(this.addr,t)}function O_(i,t){i.uniform2uiv(this.addr,t)}function B_(i,t){i.uniform3uiv(this.addr,t)}function k_(i,t){i.uniform4uiv(this.addr,t)}function z_(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Pc(zp):o=kp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function H_(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vp,r[o])}function G_(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Pc(Hp):o=Wp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function V_(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gp,r[o])}function W_(i){switch(i){case 5126:return T_;case 35664:return E_;case 35665:return A_;case 35666:return R_;case 35674:return C_;case 35675:return P_;case 35676:return I_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return N_;case 35669:case 35673:return U_;case 5125:return F_;case 36294:return O_;case 36295:return B_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return V_}}var Nu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=w_(e.type)}},Uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W_(e.type)}},Fu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Iu=/(\w+)(\])?(\[|\.)?/g;function Sp(i,t){i.seq.push(t),i.map[t.id]=t}function X_(i,t,e){let n=i.name,s=n.length;for(Iu.lastIndex=0;;){let r=Iu.exec(n),o=Iu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Sp(e,l===void 0?new Nu(a,i,t):new Uu(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Fu(a),Sp(e,h)),e=h}}}var Gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);X_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function wp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var q_=37297,Y_=0;function $_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Tp=new Vt;function Z_(i){ce._getMatrix(Tp,ce.workingColorSpace,i);let t=`mat3( ${Tp.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case go:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ep(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+$_(i.getShaderSource(t),a)}else return r}function J_(i,t){let e=Z_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var K_={[ou]:"Linear",[au]:"Reinhard",[lu]:"Cineon",[Wo]:"ACESFilmic",[hu]:"AgX",[uu]:"Neutral",[cu]:"Custom"};function j_(i,t){let e=K_[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tc=new N;function Q_(){ce.getLuminanceCoefficients(Tc);let i=Tc.x.toFixed(4),t=Tc.y.toFixed(4),e=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qo).join(`
`)}function ev(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Qo(i){return i!==""}function Ap(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ou(i){return i.replace(iv,sv)}function sv(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ou(e)}var rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cp(i){return i.replace(rv,ov)}function ov(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var av={[Ws]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function lv(i){return av[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cv={[ys]:"ENVMAP_MODE_REFRACTION"};function hv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uv={[ru]:"ENVMAP_BLENDING_MULTIPLY",[qd]:"ENVMAP_BLENDING_MIX",[Yd]:"ENVMAP_BLENDING_ADD"};function fv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":uv[i.combine]||"ENVMAP_BLENDING_NONE"}function dv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=lv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=hv(e),h=fv(e),f=tv(e),d=ev(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Qo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Qo).join(`
`),m.length>0&&(m+=`
`)):(x=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qo).join(`
`),m=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?jt.tonemapping_pars_fragment:"",e.toneMapping!==Di?j_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,J_("linearToOutputTexel",e.outputColorSpace),Q_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qo).join(`
`)),o=Ou(o),o=Ap(o,e),o=Rp(o,e),a=Ou(a),a=Ap(a,e),a=Rp(a,e),o=Cp(o),a=Cp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+o,S=g+m+a,y=wp(s,s.VERTEX_SHADER,v),E=wp(s,s.FRAGMENT_SHADER,S);s.attachShader(p,y),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(E)||"",F=P.trim(),B=U.trim(),W=L.trim(),G=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,E);else{let X=Ep(s,y,"vertex"),j=Ep(s,E,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+X+`
`+j)}else F!==""?Ft("WebGLProgram: Program Info Log:",F):(B===""||W==="")&&(Y=!1);Y&&(A.diagnostics={runnable:G,programLog:F,vertexShader:{log:B,prefix:x},fragmentShader:{log:W,prefix:m}})}s.deleteShader(y),s.deleteShader(E),_=new Gr(s,p),b=nv(s,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,q_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}var pv=0,Bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ku(t),e.set(t,n)),n}},ku=class{constructor(t){this.id=pv++,this.code=t,this.usedTimes=0}};function mv(i){return i===Ms||i===Jo||i===Ko}function gv(i,t,e,n,s,r){let o=new yo,a=new Bu,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,b,C,A,P,U){let L=A.fog,F=P.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=t.get(_.envMap||B,W),Y=f[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&Ft("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,St=j!==void 0?j.length:0,wt=0;F.morphAttributes.position!==void 0&&(wt=1),F.morphAttributes.normal!==void 0&&(wt=2),F.morphAttributes.color!==void 0&&(wt=3);let re,J,vt,Et;if(Y){let xt=Fi[Y];re=xt.vertexShader,J=xt.fragmentShader}else{re=_.vertexShader,J=_.fragmentShader;let xt=a.getVertexShaderStage(_),Jt=a.getFragmentShaderStage(_);a.update(_,xt,Jt),vt=xt.id,Et=Jt.id}let Ut=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),qt=P.isInstancedMesh===!0,$e=P.isBatchedMesh===!0,Bt=!!_.map,ge=!!_.matcap,Ce=!!G,ae=Ce&&G.isPMREMTexture===!0,fn=!!_.aoMap,Be=!!_.lightMap,qn=!!_.bumpMap&&_.wireframe===!1,Pe=!!_.normalMap,oi=!!_.displacementMap,dn=!!_.emissiveMap,On=!!_.metalnessMap,Yn=!!_.roughnessMap,$n=_.anisotropy>0,O=_.clearcoat>0,Zn=_.diffuseRoughness>0,Ie=_.dispersion>0,Le=_.retroreflectivity>0,ht=_.iridescence>0,tn=_.sheen>0,kt=_.transmission>0,Wt=$n&&!!_.anisotropyMap,R=O&&!!_.clearcoatMap,w=O&&!!_.clearcoatNormalMap,k=O&&!!_.clearcoatRoughnessMap,tt=Zn&&!!_.diffuseRoughnessMap,K=ht&&!!_.iridescenceMap,ot=ht&&!!_.iridescenceThicknessMap,ut=tn&&!!_.sheenColorMap,$=tn&&!!_.sheenRoughnessMap,Z=!!_.specularMap,at=!!_.specularColorMap,Tt=!!_.specularIntensityMap,I=kt&&!!_.transmissionMap,q=kt&&!!_.thicknessMap,et=!!_.gradientMap,rt=!!_.alphaMap,pt=_.alphaTest>0,gt=!!_.alphaHash,zt=!!_.extensions,nt=Di;_.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(nt=i.toneMapping);let $t=ae?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Pt={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:re,fragmentShader:J,defines:_.defines,customVertexShaderID:vt,customFragmentShaderID:Et,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:$e,batchingColor:$e&&P._colorsTexture!==null,instancing:qt,instancingColor:qt&&P.instanceColor!==null,instancingMorph:qt&&P.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Bt,matcap:ge,envMap:Ce,envMapMode:Ce&&G.mapping,envMapPMREM:ae,envMapMaxLod:ae?$t.length-1:null,envMapSize:ae?$t[0].width:null,aoMap:fn,lightMap:Be,bumpMap:qn,normalMap:Pe,displacementMap:oi,emissiveMap:dn,normalMapObjectSpace:Pe&&_.normalMapType===Jd,normalMapTangentSpace:Pe&&_.normalMapType===Mc,packedNormalMap:Pe&&_.normalMapType===Mc&&mv(_.normalMap.format),metalnessMap:On,roughnessMap:Yn,anisotropy:$n,anisotropyMap:Wt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:k,diffuseRoughness:Zn,diffuseRoughnessMap:tt,dispersion:Ie,retroreflection:Le,iridescence:ht,iridescenceMap:K,iridescenceThicknessMap:ot,sheen:tn,sheenColorMap:ut,sheenRoughnessMap:$,specularMap:Z,specularColorMap:at,specularIntensityMap:Tt,transmission:kt,transmissionMap:I,thicknessMap:q,gradientMap:et,opaque:_.transparent===!1&&_.blending===zr&&_.alphaToCoverage===!1,alphaMap:rt,alphaTest:pt,alphaHash:gt,combine:_.combine,mapUv:Bt&&d(_.map.channel),aoMapUv:fn&&d(_.aoMap.channel),lightMapUv:Be&&d(_.lightMap.channel),bumpMapUv:qn&&d(_.bumpMap.channel),normalMapUv:Pe&&d(_.normalMap.channel),displacementMapUv:oi&&d(_.displacementMap.channel),emissiveMapUv:dn&&d(_.emissiveMap.channel),metalnessMapUv:On&&d(_.metalnessMap.channel),roughnessMapUv:Yn&&d(_.roughnessMap.channel),anisotropyMapUv:Wt&&d(_.anisotropyMap.channel),clearcoatMapUv:R&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(_.sheenRoughnessMap.channel),specularMapUv:Z&&d(_.specularMap.channel),specularColorMapUv:at&&d(_.specularColorMap.channel),specularIntensityMapUv:Tt&&d(_.specularIntensityMap.channel),transmissionMapUv:I&&d(_.transmissionMap.channel),thicknessMapUv:q&&d(_.thicknessMap.channel),alphaMapUv:rt&&d(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Pe||$n),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Bt||rt),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&Pe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:yt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:wt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Bt&&_.map.isVideoTexture===!0&&ce.getTransfer(_.map.colorSpace)===me,decodeVideoTextureEmissive:dn&&_.emissiveMap.isVideoTexture===!0&&ce.getTransfer(_.emissiveMap.colorSpace)===me,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===He,flipSided:_.side===Nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:zt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&_.extensions.multiDraw===!0||$e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)b.push(C),b.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(b,_),g(b,_)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let b=f[_.type],C;if(b){let A=Fi[b];C=up.clone(A.uniforms)}else C=_.uniforms;return C}function S(_,b){let C=u.get(b);return C!==void 0?++C.usedTimes:(C=new dv(i,b,_,s),l.push(C),u.set(b,C)),C}function y(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:l,dispose:M}}function xv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _v(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ip(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,m,g){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function c(f,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let S=a(f,d,p,x,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function l(f,d,p,x,m,g){let v=a(f,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function u(f,d){e.length>1&&e.sort(f||_v),n.length>1&&n.sort(d||Ip),s.length>1&&s.sort(d||Ip)}function h(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function vv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Lp,i.set(n,[o])):s>=r.length?(o=new Lp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function yv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Nt};break;case"SpotLight":e={position:new N,direction:new N,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Mv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var bv=0;function Sv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wv(i){let t=new yv,e=Mv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Xt,o=new Xt;function a(l){let u=0,h=0,f=0,d=0,p=0,x=0,m=0,g=0,v=0,S=0,y=0,E=0,M=0,_=0,b=0,C=0;l.sort(Sv);for(let P=0,U=l.length;P<U;P++){let L=l[P],F=L.color,B=L.intensity,W=L.distance,G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ms?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=F.r*B,h+=F.g*B,f+=F.b*B;else if(L.isSunLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,j=e.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=G;let St=X.getViewportCount();for(let wt=0;wt<St;wt++)n.sunShadowMatrix[x+wt]=X.getMatrix(wt),n.sunShadowCascade[x+wt]=X._cascadeData[wt];x+=St,p++}n.sun[d]=Y,d++}else if(L.isDirectionalLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,j=e.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=L.shadow.matrix,E++}n.directional[m]=Y,m++}else if(L.isSpotLight){let Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(F).multiplyScalar(B),Y.distance=W,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[v]=Y;let X=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,X.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[v]=X.matrix,L.castShadow){let j=e.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=G,_++}v++}else if(L.isRectAreaLight){let Y=t.get(L);Y.color.copy(F).multiplyScalar(B),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=Y,S++}else if(L.isPointLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let X=L.shadow,j=e.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=Y,g++}else if(L.isHemisphereLight){let Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(B),Y.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[y]=Y,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==S||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==E||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=S,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=E,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=b,n.version=bv++)}function c(l,u){let h=0,f=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){let y=l[v];if(y.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(y.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function Dp(i){let t=new wv(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function c(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Tv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Dp(i),t.set(s,[a])):r>=o.length?(a=new Dp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Av=`uniform sampler2D shadow_pass;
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
}`,Rv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Cv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Np=new Xt,jo=new N,Lu=new N;function Pv(i,t,e){let n=new ps,s=new It,r=new It,o=new _e,a=new Ur,c=new wl,l={},u=e.maxTextureSize,h={[vs]:Nn,[Nn]:vs,[He]:He},f=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:Ev,fragmentShader:Av}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ve;p.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Lt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let g=this.type;this.render=function(M,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Pd&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Xs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=g!==this.type;L&&_.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(B=>B.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,B=M.length;F<B;F++){let W=M[F],G=W.shadow;if(G===void 0){Ft("WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Y=G.getFrameExtents();s.multiply(Y),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,G.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||L===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===kr){if(W.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new zn(s.x,s.y,{format:Ms,type:_i,minFilter:gn,magFilter:gn,generateMipmaps:!1}),G.map.texture.name=W.name+".shadowMap",G.map.depthTexture=new $i(s.x,s.y,Vn),G.map.depthTexture.name=W.name+".shadowMapDepth",G.map.depthTexture.format=Ri,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Fe,G.map.depthTexture.magFilter=Fe}else W.isPointLight?(G.map=new ta(s.x),G.map.depthTexture=new Ro(s.x,xi)):(G.map=new zn(s.x,s.y),G.map.depthTexture=new $i(s.x,s.y,xi)),G.map.depthTexture.name=W.name+".shadowMap",G.map.depthTexture.format=Ri,this.type===Ws?(G.map.depthTexture.compareFunction=X?bu:Mu,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Fe,G.map.depthTexture.magFilter=Fe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();W.isPointLight!==!0&&G.updateMatrices(W,b);let St=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let wt=0;wt<j;wt++){let re=G.getCamera(wt);if(W.isPointLight){let J=G.camera,vt=G.matrix,Et=W.distance||J.far;Et!==J.far&&(J.far=Et,J.updateProjectionMatrix()),jo.setFromMatrixPosition(W.matrixWorld),J.position.copy(jo),Lu.copy(J.position),Lu.add(Rv[wt]),J.up.copy(Cv[wt]),J.lookAt(Lu),J.updateMatrixWorld(),vt.makeTranslation(-jo.x,-jo.y,-jo.z),Np.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Np,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(G.map),i.clear());let J=G.getViewport(wt);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),U.viewport(o)}n=G.getFrustum(wt),y(_,b,re,W,St,this.type)}G.isPointLightShadow!==!0&&this.type===kr&&v(G,b),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,P)};function v(M,_){let b=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new zn(s.x,s.y,{format:Ms,type:_i}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,b,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,b,d,x,null)}function S(M,_,b,C){let A=null,P=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)A=P;else if(A=b.isPointLight===!0?c:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=A.uuid,L=_.uuid,F=l[U];F===void 0&&(F={},l[U]=F);let B=F[L];B===void 0&&(B=A.clone(),F[L]=B,_.addEventListener("dispose",E)),A=B}if(A.visible=_.visible,A.wireframe=_.wireframe,C===kr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:h[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=i.properties.get(A);U.light=b}return A}function y(M,_,b,C,A,P){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===kr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let F=t.update(M),B=M.material;if(Array.isArray(B)){let W=F.groups;for(let G=0,Y=W.length;G<Y;G++){let X=W[G],j=B[X.materialIndex];if(j&&j.visible){let St=S(M,j,C,P);M.onBeforeShadow(i,M,_,b,F,St,X),i.renderBufferDirect(b,null,F,St,M,X),M.onAfterShadow(i,M,_,b,F,St,X)}}}else if(B.visible){let W=S(M,B,C,P);M.onBeforeShadow(i,M,_,b,F,W,null),i.renderBufferDirect(b,null,F,W,M,null),M.onAfterShadow(i,M,_,b,F,W,null)}}let L=M.children;for(let F=0,B=L.length;F<B;F++)y(L[F],_,b,C,A,P)}function E(M){M.target.removeEventListener("dispose",E);for(let b in l){let C=l[b],A=M.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Iv(i,t){function e(){let I=!1,q=new _e,et=null,rt=new _e(0,0,0,0);return{setMask:function(pt){et!==pt&&!I&&(i.colorMask(pt,pt,pt,pt),et=pt)},setLocked:function(pt){I=pt},setClear:function(pt,gt,zt,nt,$t){$t===!0&&(pt*=nt,gt*=nt,zt*=nt),q.set(pt,gt,zt,nt),rt.equals(q)===!1&&(i.clearColor(pt,gt,zt,nt),rt.copy(q))},reset:function(){I=!1,et=null,rt.set(-1,0,0,0)}}}function n(){let I=!1,q=!1,et=null,rt=null,pt=null;return{setReversed:function(gt){if(q!==gt){let zt=t.get("EXT_clip_control");gt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),q=gt;let nt=pt;pt=null,this.setClear(nt)}},getReversed:function(){return q},setTest:function(gt){gt?yt(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(gt){et!==gt&&!I&&(i.depthMask(gt),et=gt)},setFunc:function(gt){if(q&&(gt=op[gt]),rt!==gt){switch(gt){case rl:i.depthFunc(i.NEVER);break;case ol:i.depthFunc(i.ALWAYS);break;case al:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case ll:i.depthFunc(i.EQUAL);break;case cl:i.depthFunc(i.GEQUAL);break;case hl:i.depthFunc(i.GREATER);break;case ul:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=gt}},setLocked:function(gt){I=gt},setClear:function(gt){pt!==gt&&(pt=gt,q&&(gt=1-gt),i.clearDepth(gt))},reset:function(){I=!1,et=null,rt=null,pt=null,q=!1}}}function s(){let I=!1,q=null,et=null,rt=null,pt=null,gt=null,zt=null,nt=null,$t=null;return{setTest:function(Pt){I||(Pt?yt(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(Pt){q!==Pt&&!I&&(i.stencilMask(Pt),q=Pt)},setFunc:function(Pt,xt,Jt){(et!==Pt||rt!==xt||pt!==Jt)&&(i.stencilFunc(Pt,xt,Jt),et=Pt,rt=xt,pt=Jt)},setOp:function(Pt,xt,Jt){(gt!==Pt||zt!==xt||nt!==Jt)&&(i.stencilOp(Pt,xt,Jt),gt=Pt,zt=xt,nt=Jt)},setLocked:function(Pt){I=Pt},setClear:function(Pt){$t!==Pt&&(i.clearStencil(Pt),$t=Pt)},reset:function(){I=!1,q=null,et=null,rt=null,pt=null,gt=null,zt=null,nt=null,$t=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,S=null,y=null,E=null,M=null,_=null,b=new Nt(0,0,0),C=0,A=!1,P=null,U=null,L=null,F=null,B=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Y=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=Y>=1):X.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=Y>=2);let j=null,St={},wt=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),J=new _e().fromArray(wt),vt=new _e().fromArray(re);function Et(I,q,et,rt){let pt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(I,gt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<et;zt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(q+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return gt}let Ut={};Ut[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(i.DEPTH_TEST),o.setFunc(Sr),Pe(!1),oi(tu),yt(i.CULL_FACE),Be(Xs);function yt(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function qt(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function $e(I,q){return I===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===q&&f[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),f[i.DRAW_FRAMEBUFFER]=q,f[i.READ_FRAMEBUFFER]=q,!0):f[I]===q?!1:(i.bindFramebuffer(I,q),f[I]=q,!0)}function Bt(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),f[I]||null}function ge(I,q){let et=p,rt=!1;if(I){et=d.get(q),et===void 0&&(et=[],d.set(q,et));let pt=I.textures;if(et.length!==pt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,zt=pt.length;gt<zt;gt++)et[gt]=i.COLOR_ATTACHMENT0+gt;et.length=pt.length,rt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,rt=!0);rt&&i.drawBuffers(et)}function Ce(I){return x!==I?(i.useProgram(I),x=I,!0):!1}let ae={[qs]:i.FUNC_ADD,[Id]:i.FUNC_SUBTRACT,[Ld]:i.FUNC_REVERSE_SUBTRACT};ae[Dd]=i.MIN,ae[Nd]=i.MAX;let fn={[Go]:i.ZERO,[Vo]:i.ONE,[Ud]:i.SRC_COLOR,[iu]:i.SRC_ALPHA,[Hd]:i.SRC_ALPHA_SATURATE,[kd]:i.DST_COLOR,[Od]:i.DST_ALPHA,[Fd]:i.ONE_MINUS_SRC_COLOR,[su]:i.ONE_MINUS_SRC_ALPHA,[zd]:i.ONE_MINUS_DST_COLOR,[Bd]:i.ONE_MINUS_DST_ALPHA,[Gd]:i.CONSTANT_COLOR,[Vd]:i.ONE_MINUS_CONSTANT_COLOR,[Wd]:i.CONSTANT_ALPHA,[Xd]:i.ONE_MINUS_CONSTANT_ALPHA};function Be(I,q,et,rt,pt,gt,zt,nt,$t,Pt){if(I===Xs){m===!0&&(qt(i.BLEND),m=!1);return}if(m===!1&&(yt(i.BLEND),m=!0),I!==Fl){if(I!==g||Pt!==A){if((v!==qs||E!==qs)&&(i.blendEquation(i.FUNC_ADD),v=qs,E=qs),Pt)switch(I){case zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFunc(i.ONE,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",I);break}else switch(I){case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eu:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nu:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",I);break}S=null,y=null,M=null,_=null,b.set(0,0,0),C=0,g=I,A=Pt}return}pt=pt||q,gt=gt||et,zt=zt||rt,(q!==v||pt!==E)&&(i.blendEquationSeparate(ae[q],ae[pt]),v=q,E=pt),(et!==S||rt!==y||gt!==M||zt!==_)&&(i.blendFuncSeparate(fn[et],fn[rt],fn[gt],fn[zt]),S=et,y=rt,M=gt,_=zt),(nt.equals(b)===!1||$t!==C)&&(i.blendColor(nt.r,nt.g,nt.b,$t),b.copy(nt),C=$t),g=I,A=!1}function qn(I,q){I.side===He?qt(i.CULL_FACE):yt(i.CULL_FACE);let et=I.side===Nn;q&&(et=!et),Pe(et),I.blending===zr&&I.transparent===!1?Be(Xs):Be(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let rt=I.stencilWrite;a.setTest(rt),rt&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),On(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function oi(I){I!==Rd?(yt(i.CULL_FACE),I!==U&&(I===tu?i.cullFace(i.BACK):I===Cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),U=I}function dn(I){I!==L&&(G&&i.lineWidth(I),L=I)}function On(I,q,et){I?(yt(i.POLYGON_OFFSET_FILL),(F!==q||B!==et)&&(F=q,B=et,o.getReversed()&&(q=-q,et=-et),i.polygonOffset(q,et))):qt(i.POLYGON_OFFSET_FILL)}function Yn(I){I?yt(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function $n(I){I===void 0&&(I=i.TEXTURE0+W-1),j!==I&&(i.activeTexture(I),j=I)}function O(I,q,et){et===void 0&&(j===null?et=i.TEXTURE0+W-1:et=j);let rt=St[et];rt===void 0&&(rt={type:void 0,texture:void 0},St[et]=rt),(rt.type!==I||rt.texture!==q)&&(j!==et&&(i.activeTexture(et),j=et),i.bindTexture(I,q||Ut[I]),rt.type=I,rt.texture=q)}function Zn(){let I=St[j];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ie(){try{i.compressedTexImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function Le(){try{i.compressedTexImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function ht(){try{i.texSubImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function tn(){try{i.texSubImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function R(){try{i.texStorage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function w(){try{i.texStorage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function k(){try{i.texImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function tt(){try{i.texImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function K(I){return h[I]!==void 0?h[I]:i.getParameter(I)}function ot(I,q){h[I]!==q&&(i.pixelStorei(I,q),h[I]=q)}function ut(I){J.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function $(I){vt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),vt.copy(I))}function Z(I,q){let et=l.get(q);et===void 0&&(et=new WeakMap,l.set(q,et));let rt=et.get(I);rt===void 0&&(rt=i.getUniformBlockIndex(q,I.name),i.uniformBlockBinding(q,rt,rt),et.set(I,rt))}function at(I,q,et){let pt=l.get(q).get(I);c[pt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,et),c[pt]=et)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},j=null,St={},f={},c={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,S=null,y=null,E=null,M=null,_=null,b=new Nt(0,0,0),C=0,A=!1,P=null,U=null,L=null,F=null,B=null,J.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:qt,bindFramebuffer:$e,getBoundFramebuffer:Bt,drawBuffers:ge,useProgram:Ce,setBlending:Be,setMaterial:qn,setFlipSided:Pe,setCullFace:oi,setLineWidth:dn,setPolygonOffset:On,setScissorTest:Yn,activeTexture:$n,bindTexture:O,unbindTexture:Zn,compressedTexImage2D:Ie,compressedTexImage3D:Le,texImage2D:k,texImage3D:tt,pixelStorei:ot,getParameter:K,updateUBOMapping:Z,uniformBlockBinding:at,texStorage2D:R,texStorage3D:w,texSubImage2D:ht,texSubImage3D:tn,compressedTexSubImage2D:kt,compressedTexSubImage3D:Wt,scissor:ut,viewport:$,reset:Tt}}function Lv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new It,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return m?new OffscreenCanvas(R,w):xo("canvas")}function v(R,w,k){let tt=1,K=Wt(R);if((K.width>k||K.height>k)&&(tt=k/Math.max(K.width,K.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ot=Math.floor(tt*K.width),ut=Math.floor(tt*K.height);f===void 0&&(f=g(ot,ut));let $=w?g(ot,ut):f;return $.width=ot,$.height=ut,$.getContext("2d").drawImage(R,0,0,ot,ut),Ft("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ot+"x"+ut+")."),$}else return"data"in R&&Ft("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function S(R){return R.type===Vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,w,k,tt,K,ot=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ut;tt&&(ut=t.get("EXT_texture_norm16"),ut||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=w;if(w===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8),k===i.UNSIGNED_SHORT&&ut&&($=ut.R16_EXT),k===i.SHORT&&ut&&($=ut.R16_SNORM_EXT)),w===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),w===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8),k===i.UNSIGNED_SHORT&&ut&&($=ut.RG16_EXT),k===i.SHORT&&ut&&($=ut.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),w===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),w===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),w===i.RGB&&(k===i.UNSIGNED_SHORT&&ut&&($=ut.RGB16_EXT),k===i.SHORT&&ut&&($=ut.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),w===i.RGBA){let Z=ot?go:ce.getTransfer(K);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=Z===me?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ut&&($=ut.RGBA16_EXT),k===i.SHORT&&ut&&($=ut.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(R,w){let k;return R?w===null||w===xi||w===$s?k=i.DEPTH24_STENCIL8:w===Vn?k=i.DEPTH32F_STENCIL8:w===Hr&&(k=i.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===xi||w===$s?k=i.DEPTH_COMPONENT24:w===Vn?k=i.DEPTH_COMPONENT32F:w===Hr&&(k=i.DEPTH_COMPONENT16),k}function b(R,w){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fe&&R.minFilter!==gn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){let w=new WeakRef(R);n.get(R).__ref=w,p.add(w),x.register(R,w,w)}function A(R){let w=n.get(R).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function P(R){L(R.target)}function U(R){F(R.target)}function L(R){R.removeEventListener("dispose",P),A(R),W(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function F(R){R.removeEventListener("dispose",U),A(R),Y(R)}function B(){for(let R of p){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?F(w):L(w))}p.clear(),h.clear()}function W(R){let w=n.get(R);if(w.__webglInit===void 0)return;let k=R.source,tt=d.get(k);if(tt){let K=tt[w.__cacheKey];K.usedTimes--,K.usedTimes===0&&G(R),Object.keys(tt).length===0&&d.delete(k)}n.remove(R)}function G(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let k=R.source,tt=d.get(k);delete tt[w.__cacheKey],o.memory.textures--}function Y(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&L(k),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let ot=0;ot<w.__webglFramebuffer[K].length;ot++)i.deleteFramebuffer(w.__webglFramebuffer[K][ot]);else i.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)i.deleteFramebuffer(w.__webglFramebuffer[K]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let tt=R.textures;for(let K=0,ot=tt.length;K<ot;K++){let ut=n.get(tt[K]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(tt[K])}n.remove(R)}let X=0;function j(){X=0}function St(){return X}function wt(R){X=R}function re(){let R=X;return R>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function J(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function vt(R,w){let k=n.get(R);if(R.isVideoTexture&&tn(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let tt=R.image;if(tt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(k,R,w);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+w)}function Et(R,w){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Be(k,R,w);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+w)}function Ut(R,w){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Be(k,R,w);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+w)}function yt(R,w){let k=n.get(R);if(R.version>0&&k.__version!==R.version){qn(k,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+w)}let qt={[fs]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[wr]:i.MIRRORED_REPEAT},$e={[Fe]:i.NEAREST,[Ol]:i.NEAREST_MIPMAP_NEAREST,[du]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[$d]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},Bt={[jd]:i.NEVER,[Su]:i.ALWAYS,[Qd]:i.LESS,[Mu]:i.LEQUAL,[tp]:i.EQUAL,[bu]:i.GEQUAL,[ep]:i.GREATER,[np]:i.NOTEQUAL};function ge(R,w){let k=w.magFilter,tt=w.minFilter;if(w.type===Vn&&w.format!==Ri&&w.format!==Ni&&t.has("OES_texture_float_linear")===!1&&((k!==Fe||tt!==Fe&&tt!==Ol)&&jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Fe,tt=tt!==Fe&&tt!==gn&&w.mipmaps.length>0?Ol:Fe),i.texParameteri(R,i.TEXTURE_WRAP_S,qt[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,qt[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,qt[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,$e[k]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,$e[tt]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Bt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Fe||w.minFilter!==du&&w.minFilter!==Ji||w.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ce(R,w){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",P),C(w));let tt=w.source,K=d.get(tt);K===void 0&&(K={},d.set(tt,K));let ot=J(w);if(ot!==R.__cacheKey){K[ot]===void 0&&(K[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),K[ot].usedTimes++;let ut=K[R.__cacheKey];ut!==void 0&&(K[R.__cacheKey].usedTimes--,ut.usedTimes===0&&G(w)),R.__cacheKey=ot,R.__webglTexture=K[ot].texture}return k}function ae(R,w,k){return Math.floor(Math.floor(R/k)/w)}function fn(R,w,k,tt){let ot=R.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,k,tt,w.data);else{ot.sort((Tt,I)=>Tt.start-I.start);let ut=0;for(let Tt=1;Tt<ot.length;Tt++){let I=ot[ut],q=ot[Tt],et=I.start+I.count,rt=ae(q.start,w.width,4),pt=ae(I.start,w.width,4);q.start<=et+1&&rt===pt&&ae(q.start+q.count-1,w.width,4)===rt?I.count=Math.max(I.count,q.start+q.count-I.start):(++ut,ot[ut]=q)}ot.length=ut+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Tt=0,I=ot.length;Tt<I;Tt++){let q=ot[Tt],et=Math.floor(q.start/4),rt=Math.ceil(q.count/4),pt=et%w.width,gt=Math.floor(et/w.width),zt=rt,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(i.TEXTURE_2D,0,pt,gt,zt,nt,k,tt,w.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function Be(R,w,k){let tt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(tt=i.TEXTURE_3D);let K=Ce(R,w),ot=w.source;e.bindTexture(tt,R.__webglTexture,i.TEXTURE0+k);let ut=n.get(ot);if(ot.version!==ut.__version||K===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let nt=ce.getPrimaries(ce.workingColorSpace),$t=w.colorSpace===Ki?null:ce.getPrimaries(w.colorSpace),Pt=w.colorSpace===Ki||nt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Z=v(w.image,!1,s.maxTextureSize);Z=kt(w,Z);let at=r.convert(w.format,w.colorSpace),Tt=r.convert(w.type),I=M(w.internalFormat,at,Tt,w.normalized,w.colorSpace,w.isVideoTexture);ge(tt,w);let q,et=w.mipmaps,rt=w.isVideoTexture!==!0,pt=ut.__version===void 0||K===!0,gt=ot.dataReady,zt=b(w,Z);if(w.isDepthTexture)I=_(w.format===Ni,w.type),pt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,I,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,I,Z.width,Z.height,0,at,Tt,null));else if(w.isDataTexture)if(et.length>0){rt&&pt&&e.texStorage2D(i.TEXTURE_2D,zt,I,et[0].width,et[0].height);for(let nt=0,$t=et.length;nt<$t;nt++)q=et[nt],rt?gt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,at,Tt,q.data):e.texImage2D(i.TEXTURE_2D,nt,I,q.width,q.height,0,at,Tt,q.data);w.generateMipmaps=!1}else rt?(pt&&e.texStorage2D(i.TEXTURE_2D,zt,I,Z.width,Z.height),gt&&fn(w,Z,at,Tt)):e.texImage2D(i.TEXTURE_2D,0,I,Z.width,Z.height,0,at,Tt,Z.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){rt&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,I,et[0].width,et[0].height,Z.depth);for(let nt=0,$t=et.length;nt<$t;nt++)if(q=et[nt],w.format!==Wn)if(at!==null)if(rt){if(gt)if(w.layerUpdates.size>0){let Pt=Pu(q.width,q.height,w.format,w.type);for(let xt of w.layerUpdates){let Jt=q.data.subarray(xt*Pt/q.data.BYTES_PER_ELEMENT,(xt+1)*Pt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,xt,q.width,q.height,1,at,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,Z.depth,at,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,I,q.width,q.height,Z.depth,0,q.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,Z.depth,at,Tt,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,I,q.width,q.height,Z.depth,0,at,Tt,q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{rt&&pt&&e.texStorage2D(i.TEXTURE_2D,zt,I,et[0].width,et[0].height);for(let nt=0,$t=et.length;nt<$t;nt++)q=et[nt],w.format!==Wn?at!==null?rt?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,at,q.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,I,q.width,q.height,0,q.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?gt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,at,Tt,q.data):e.texImage2D(i.TEXTURE_2D,nt,I,q.width,q.height,0,at,Tt,q.data)}else if(w.isDataArrayTexture)if(rt){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,I,Z.width,Z.height,Z.depth),gt)if(w.layerUpdates.size>0){let nt=Pu(Z.width,Z.height,w.format,w.type);for(let $t of w.layerUpdates){let Pt=Z.data.subarray($t*nt/Z.data.BYTES_PER_ELEMENT,($t+1)*nt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,Z.width,Z.height,1,at,Tt,Pt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,at,Tt,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,Z.width,Z.height,Z.depth,0,at,Tt,Z.data);else if(w.isData3DTexture)rt?(pt&&e.texStorage3D(i.TEXTURE_3D,zt,I,Z.width,Z.height,Z.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,at,Tt,Z.data)):e.texImage3D(i.TEXTURE_3D,0,I,Z.width,Z.height,Z.depth,0,at,Tt,Z.data);else if(w.isFramebufferTexture){if(pt)if(rt)e.texStorage2D(i.TEXTURE_2D,zt,I,Z.width,Z.height);else{let nt=Z.width,$t=Z.height;for(let Pt=0;Pt<zt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,I,nt,$t,0,at,Tt,null),nt>>=1,$t>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==nt){nt.appendChild(Z),h.add(w),nt.onpaint=Jt=>{let Ze=Jt.changedElements;for(let ai of h)Ze.includes(ai.image)&&(ai.needsUpdate=!0)},nt.requestPaint();return}let $t;try{$t=nt.getElementImageDefaultSize(Z)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;nt.requestPaint();return}let Pt=Math.ceil($t.width),xt=Math.ceil($t.height);if(Pt===0||xt===0)return;(pt||R.__width!==Pt||R.__height!==xt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pt,xt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Pt,R.__height=xt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Pt,height:xt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(rt&&pt){let nt=Wt(et[0]);e.texStorage2D(i.TEXTURE_2D,zt,I,nt.width,nt.height)}for(let nt=0,$t=et.length;nt<$t;nt++)q=et[nt],rt?gt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at,Tt,q):e.texImage2D(i.TEXTURE_2D,nt,I,at,Tt,q);w.generateMipmaps=!1}else if(rt){if(pt){let nt=Wt(Z);e.texStorage2D(i.TEXTURE_2D,zt,I,nt.width,nt.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,Tt,Z)}else e.texImage2D(i.TEXTURE_2D,0,I,at,Tt,Z);S(w)&&w.mipmapsAutoUpdate===!0&&y(tt),ut.__version=ot.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function qn(R,w,k){if(w.image.length!==6)return;let tt=Ce(R,w),K=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let ot=n.get(K);if(K.version!==ot.__version||tt===!0){e.activeTexture(i.TEXTURE0+k);let ut=ce.getPrimaries(ce.workingColorSpace),$=w.colorSpace===Ki?null:ce.getPrimaries(w.colorSpace),Z=w.colorSpace===Ki||ut===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let at=w.isCompressedTexture||w.image[0].isCompressedTexture,Tt=w.image[0]&&w.image[0].isDataTexture,I=[];for(let xt=0;xt<6;xt++)!at&&!Tt?I[xt]=v(w.image[xt],!0,s.maxCubemapSize):I[xt]=Tt?w.image[xt].image:w.image[xt],I[xt]=kt(w,I[xt]);let q=I[0],et=r.convert(w.format,w.colorSpace),rt=r.convert(w.type),pt=M(w.internalFormat,et,rt,w.normalized,w.colorSpace),gt=w.isVideoTexture!==!0,zt=ot.__version===void 0||tt===!0,nt=K.dataReady,$t=b(w,q);ge(i.TEXTURE_CUBE_MAP,w);let Pt;if(w.isDepthTexture){if(pt=_(w.format===Ni,w.type),zt)if(gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,q.width,q.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,q.width,q.height,0,et,rt,null)}else if(at){gt&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,pt,q.width,q.height);for(let xt=0;xt<6;xt++){Pt=I[xt].mipmaps;for(let Jt=0;Jt<Pt.length;Jt++){let Ze=Pt[Jt];w.format!==Wn?et!==null?gt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,0,0,Ze.width,Ze.height,et,Ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,pt,Ze.width,Ze.height,0,Ze.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,0,0,Ze.width,Ze.height,et,rt,Ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,pt,Ze.width,Ze.height,0,et,rt,Ze.data)}}}else{if(Pt=w.mipmaps,gt&&zt){Pt.length>0&&$t++;let xt=Wt(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,pt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Tt){gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,I[xt].width,I[xt].height,et,rt,I[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,I[xt].width,I[xt].height,0,et,rt,I[xt].data);for(let Jt=0;Jt<Pt.length;Jt++){let ai=Pt[Jt].image[xt].image;gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,0,0,ai.width,ai.height,et,rt,ai.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,pt,ai.width,ai.height,0,et,rt,ai.data)}}else{gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,et,rt,I[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,et,rt,I[xt]);for(let Jt=0;Jt<Pt.length;Jt++){let Ze=Pt[Jt];gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,0,0,et,rt,Ze.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,pt,et,rt,Ze.image[xt])}}}S(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ot.__version=K.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Pe(R,w,k,tt,K,ot){let ut=r.convert(k.format,k.colorSpace),$=r.convert(k.type),Z=M(k.internalFormat,ut,$,k.normalized,k.colorSpace),at=n.get(w),Tt=n.get(k);if(Tt.__renderTarget=w,!at.__hasExternalTextures){let I=Math.max(1,w.width>>ot),q=Math.max(1,w.height>>ot);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,ot,Z,I,q,w.depth,0,ut,$,null):e.texImage2D(K,ot,Z,I,q,0,ut,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ht(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,K,Tt.__webglTexture,0,Le(w)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,K,Tt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function oi(R,w,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let tt=w.depthTexture,K=tt&&tt.isDepthTexture?tt.type:null,ot=_(w.stencilBuffer,K),ut=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(w),ot,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(w),ot,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ot,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,R)}else{let tt=w.textures;for(let K=0;K<tt.length;K++){let ot=tt[K],ut=r.convert(ot.format,ot.colorSpace),$=r.convert(ot.type),Z=M(ot.internalFormat,ut,$,ot.normalized,ot.colorSpace);ht(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(w),Z,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(w),Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dn(R,w,k){let tt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(w.depthTexture);K.__renderTarget=w;let ot=tt?w.depthTexture.image[0]:w.depthTexture.image;(!K.__webglTexture||ot.width!==w.width||ot.height!==w.height)&&(ot.width=w.width,ot.height=w.height,w.depthTexture.needsUpdate=!0),tt?yt(w.depthTexture,0):vt(w.depthTexture,0);let ut=K.__webglTexture,$=Le(w),Z=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,at=w.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ri)ht(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,ut,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,ut,0);else if(w.depthTexture.format===Ni)ht(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,ut,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function On(R){let w=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let tt=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),tt){let K=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,tt.removeEventListener("dispose",K)};tt.addEventListener("dispose",K),w.__depthDisposeCallback=K}w.__boundDepthTexture=tt}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(k)for(let tt=0;tt<6;tt++)dn(w.__webglFramebuffer[tt],R,tt);else R.texture.mipmaps.length>0?dn(w.__webglFramebuffer[0],R,0):dn(w.__webglFramebuffer,R,0);else if(k){w.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[tt]),w.__webglDepthbuffer[tt]===void 0)w.__webglDepthbuffer[tt]=i.createRenderbuffer(),oi(w.__webglDepthbuffer[tt],R,!1);else{let K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ot)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),oi(w.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yn(R,w,k){let tt=n.get(R);w!==void 0&&Pe(tt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&On(R)}function $n(R){let w=R.texture,k=n.get(R),tt=n.get(w);R.addEventListener("dispose",U),C(R);let K=R.textures,ot=R.isWebGLCubeRenderTarget===!0,ut=K.length>1;if(ut||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=w.version,o.memory.textures++),ot){k.__webglFramebuffer=[];for(let $=0;$<6;$++)if(w.mipmaps.length>0){k.__webglFramebuffer[$]=[];for(let Z=0;Z<w.mipmaps.length;Z++)k.__webglFramebuffer[$][Z]=i.createFramebuffer()}else k.__webglFramebuffer[$]=i.createFramebuffer()}else{if(w.mipmaps.length>0){k.__webglFramebuffer=[];for(let $=0;$<w.mipmaps.length;$++)k.__webglFramebuffer[$]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ut)for(let $=0,Z=K.length;$<Z;$++){let at=n.get(K[$]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ht(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let $=0;$<K.length;$++){let Z=K[$];k.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[$]);let at=r.convert(Z.format,Z.colorSpace),Tt=r.convert(Z.type),I=M(Z.internalFormat,at,Tt,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),q=Le(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,I,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,k.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),oi(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),ge(i.TEXTURE_CUBE_MAP,w);for(let $=0;$<6;$++)if(w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)Pe(k.__webglFramebuffer[$][Z],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z);else Pe(k.__webglFramebuffer[$],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let $=0,Z=K.length;$<Z;$++){let at=K[$],Tt=n.get(at),I=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,Tt.__webglTexture),ge(I,at),Pe(k.__webglFramebuffer,R,at,i.COLOR_ATTACHMENT0+$,I,0),S(at)&&y(I)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,tt.__webglTexture),ge($,w),w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)Pe(k.__webglFramebuffer[Z],R,w,i.COLOR_ATTACHMENT0,$,Z);else Pe(k.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,$,0);S(w)?y($):w.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&On(R)}function O(R){let w=R.textures;for(let k=0,tt=w.length;k<tt;k++){let K=w[k];if(S(K)&&K.mipmapsAutoUpdate===!0){let ot=E(R),ut=n.get(K).__webglTexture;e.bindTexture(ot,ut),y(ot),e.unbindTexture()}}}let Zn=[];function Ie(R){if(R.samples>0){if(ht(R)===!1){let w=R.textures,k=R.width,tt=R.height,K=i.COLOR_BUFFER_BIT,ot=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(R),$=w.length>1;if($)for(let at=0;at<w.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let at=0;at<w.length;at++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[at]);let Tt=n.get(w[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,k,tt,0,0,k,tt,K,i.NEAREST),c===!0&&(Zn.length=0,Zn.push(i.COLOR_ATTACHMENT0+at),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Zn.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let at=0;at<w.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,ut.__webglColorRenderbuffer[at]);let Tt=n.get(w[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Le(R){return Math.min(s.maxSamples,R.samples)}function ht(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function tn(R){let w=o.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function kt(R,w){let k=R.colorSpace,tt=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==mo&&k!==Ki&&(ce.getTransfer(k)===me?(tt!==Wn||K!==Fn)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",k)),w}function Wt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=re,this.resetTextureUnits=j,this.getTextureUnits=St,this.setTextureUnits=wt,this.setTexture2D=vt,this.setTexture2DArray=Et,this.setTexture3D=Ut,this.setTextureCube=yt,this.rebindTextures=Yn,this.setupRenderTarget=$n,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=On,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=ht,this.dispose=B}function Dv(i,t){function e(n,s=Ki){let r,o=ce.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pu)return i.BYTE;if(n===mu)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===Bl)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===_u)return i.ALPHA;if(n===vu)return i.RGB;if(n===Wn)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Hl)return i.RED;if(n===Gl)return i.RED_INTEGER;if(n===Ms)return i.RG;if(n===Vl)return i.RG_INTEGER;if(n===Wl)return i.RGBA_INTEGER;if(n===qo||n===Yo||n===$o||n===Zo)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===ql||n===Yl||n===$l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zl||n===Jl||n===Kl||n===jl||n===Ql||n===Jo||n===tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zl||n===Jl)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===jl)return r.COMPRESSED_R11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jo)return r.COMPRESSED_RG11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ec)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mc)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===vc||n===Ko||n===yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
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

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:Nv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Lt(new ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends Ci{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new zu,g={},v=e.getContextAttributes(),S=null,y=null,E=[],M=[],_=new It,b=null,C=null,A=new mn;A.viewport=new _e;let P=new mn;P.viewport=new _e;let U=[A,P],L=new Ul,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let vt=E[J];return vt===void 0&&(vt=new Rr,E[J]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(J){let vt=E[J];return vt===void 0&&(vt=new Rr,E[J]=vt),vt.getGripSpace()},this.getHand=function(J){let vt=E[J];return vt===void 0&&(vt=new Rr,E[J]=vt),vt.getHandSpace()};function W(J){let vt=M.indexOf(J.inputSource);if(vt===-1)return;let Et=E[vt];Et!==void 0&&(Et.update(J.inputSource,J.frame,l||o),Et.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Y);for(let J=0;J<E.length;J++){let vt=M[J];vt!==null&&(M[J]=null,E[J].disconnect(vt))}F=null,B=null,m.reset();for(let J in g)delete g[J];if(t.setRenderTarget(S),d=null,f=null,h=null,s=null,y=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ut=null,yt=null;v.depth&&(yt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=v.stencil?Ni:Ri,Ut=v.stencil?$s:xi);let qt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(qt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new zn(f.textureWidth,f.textureHeight,{format:Wn,type:Fn,depthTexture:new $i(f.textureWidth,f.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Et={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new zn(d.framebufferWidth,d.framebufferHeight,{format:Wn,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(J){for(let vt=0;vt<J.removed.length;vt++){let Et=J.removed[vt],Ut=M.indexOf(Et);Ut>=0&&(M[Ut]=null,E[Ut].disconnect(Et))}for(let vt=0;vt<J.added.length;vt++){let Et=J.added[vt],Ut=M.indexOf(Et);if(Ut===-1){for(let qt=0;qt<E.length;qt++)if(qt>=M.length){M.push(Et),Ut=qt;break}else if(M[qt]===null){M[qt]=Et,Ut=qt;break}if(Ut===-1)break}let yt=E[Ut];yt&&yt.connect(Et)}}function X(J,vt){vt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(vt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let vt=J.near,Et=J.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),L.near=P.near=A.near=vt,L.far=P.far=A.far=Et,(F!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,B=L.far),L.layers.mask=J.layers.mask|6,A.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let Ut=J.parent,yt=L.cameras;X(L,Ut);for(let qt=0;qt<yt.length;qt++)X(yt[qt],Ut);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),j(J,L,Ut)};function j(J,vt,Et){Et===null?J.matrix.copy(vt.matrixWorld):(J.matrix.copy(Et.matrixWorld),J.matrix.invert(),J.matrix.multiply(vt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(vt.projectionMatrix),J.projectionMatrixInverse.copy(vt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=vo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(J){return g[J]};let St=null;function wt(J,vt){if(u=vt.getViewerPose(l||o),p=vt,u!==null){let Et=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ut=!1;Et.length!==L.cameras.length&&(L.cameras.length=0,Ut=!0);for(let Bt=0;Bt<Et.length;Bt++){let ge=Et[Bt],Ce=null;if(d!==null)Ce=d.getViewport(ge);else{let fn=h.getViewSubImage(f,ge);Ce=fn.viewport,Bt===0&&(t.setRenderTargetTextures(y,fn.colorTexture,fn.depthStencilTexture),t.setRenderTarget(y))}let ae=U[Bt];ae===void 0&&(ae=new mn,ae.layers.enable(Bt),ae.viewport=new _e,U[Bt]=ae),ae.matrix.fromArray(ge.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(ge.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Bt===0&&(L.matrix.copy(ae.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ut===!0&&L.cameras.push(ae)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Bt=h.getDepthInformation(Et[0]);Bt&&Bt.isValid&&Bt.texture&&m.init(Bt,s.renderState)}if(yt&&yt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let Bt=0;Bt<Et.length;Bt++){let ge=Et[Bt].camera;if(ge){let Ce=g[ge];Ce||(Ce=new Co,g[ge]=Ce);let ae=h.getCameraImage(ge);Ce.sourceTexture=ae}}}}for(let Et=0;Et<E.length;Et++){let Ut=M[Et],yt=E[Et];Ut!==null&&yt!==void 0&&yt.update(Ut,vt,l||o)}St&&St(J,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),p=null}let re=new Up;re.setAnimationLoop(wt),this.setAnimationLoop=function(J){St=J},this.dispose=function(){}}},Fv=new Xt,Xp=new Vt;Xp.set(-1,0,0,0,1,0,0,0,1);function Ov(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Au(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,v,S):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Nn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Nn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),S=v.envMap,y=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Nn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Bv(i,t,e,n){let s={},r={};function o(v,S){let y=S.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,S){let y=s[v.id];y===void 0&&(p(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",m));let E=S.program;n.updateUBOMapping(v,E);let M=t.render.frame;r[v.id]!==M&&(l(v),r[v.id]=M)}function c(v){let S=i.createBuffer(),y=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(v){let S=s[v.id],y=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,_=y.length;M<_;M++){let b=y[M];if(Array.isArray(b))for(let C=0,A=b.length;C<A;C++)u(b[C],M,C,E);else u(b,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,S,y,E){if(f(v,S,y,E)===!0){let M=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let C=0;C<_.length;C++){let A=_[C],P=x(A,!0);h(A,v.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function h(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function f(v,S,y,E){let M=v.value,_=S+"_"+y;if(Array.isArray(M)){E[_]===void 0&&(E[_]=[]);let b=E[_],C=!1;for(let A=0;A<M.length;A++)d(M[A],b,A)===!0&&(C=!0);return C}return d(M,E,_)}function d(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let E=S[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let S=v.uniforms,y=0,E=16;for(let _=0,b=S.length;_<b;_++){let C=Array.isArray(S[_])?S[_]:[S[_]];for(let A=0,P=C.length;A<P;A++){let U=C[A],L=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(S[_])||Array.isArray(U.value),B=y;for(let G=0,Y=L.length;G<Y;G++){let X=L[G],j=x(X,F),St=y%E,wt=St%j.boundary,re=St+wt;y+=wt,re!==0&&E-re<j.storage&&(y+=E-re),G===0&&(B=y),y+=j.storage}let W=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new W((y-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let M=y%E;return M>0&&(y+=E-M),v.__size=y,v.__cache={},this}function x(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let S=v.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var kv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function zv(){return Ui===null&&(Ui=new wo(kv,16,16,Ms,_i),Ui.name="DFG_LUT",Ui.minFilter=gn,Ui.magFilter=gn,Ui.wrapS=Ai,Ui.wrapT=Ai,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Rc=class{constructor(t={}){let{canvas:e=ip(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Fn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,m=new Set([Wl,Vl,Gl]),g=new Set([Fn,xi,Hr,$s,kl,zl]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,_=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,U=null,L=null,F=null,B=null;this._outputColorSpace=on;let W=0,G=0,Y=null,X=-1,j=null,St=new _e,wt=new _e,re=null,J=new Nt(0),vt=0,Et=e.width,Ut=e.height,yt=1,qt=null,$e=null,Bt=new _e(0,0,Et,Ut),ge=new _e(0,0,Et,Ut),Ce=!1,ae=new ps,fn=new gl,Be=!1,qn=!1,Pe=new Xt,oi=new N,dn=new _e,On={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yn=!1;function $n(){return Y===null?yt:1}let O=n;function Zn(T,D){return e.getContext(T,D)}let Ie,Le,ht,tn,kt,Wt,R,w,k,tt,K,ot,ut,$,Z,at,Tt,I,q,et,rt,pt,gt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),O===null){let D="webgl2";if(O=Zn(D,T),O===null)throw Zn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(T){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ot("WebGLRenderer: "+T.message),T}function zt(){Ie=new Kx(O),Ie.init(),rt=new Dv(O,Ie),Le=new zx(O,Ie,t,rt),ht=new Iv(O,Ie),Le.reversedDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),L=O.createFramebuffer(),F=O.createFramebuffer(),B=O.createFramebuffer(),tn=new t_(O),kt=new xv,Wt=new Lv(O,Ie,ht,kt,Le,rt,tn),R=new Jx(A),w=new Qm(O),pt=new Bx(O,w),k=new jx(O,w,tn,pt),tt=new n_(O,k,w,pt,tn),I=new e_(O,Le,Wt),Z=new Hx(kt),K=new gv(A,R,Ie,Le,pt,Z),ot=new Ov(A,kt),ut=new vv,$=new Tv(Ie),Tt=new Ox(A,R,ht,tt,p,c),at=new Pv(A,tt,Le),gt=new Bv(O,tn,Le,ht),q=new kx(O,Ie,tn),et=new Qx(O,Ie,tn),tn.programs=K.programs,A.capabilities=Le,A.extensions=Ie,A.properties=kt,A.renderLists=ut,A.shadowMap=at,A.state=ht,A.info=tn}x!==Fn&&(C=new s_(x,e.width,e.height,a,s,r));let nt=new Hu(A,O);this.xr=nt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=Ie.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ie.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(T){T===void 0||T===yt||(yt=T,this.setSize(Et,Ut,!1))},this.getSize=function(T){return T.set(Et,Ut)},this.setSize=function(T,D,V=!0){if(nt.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=T,Ut=D,e.width=Math.floor(T*yt),e.height=Math.floor(D*yt),V===!0&&(e.style.width=T+"px",e.style.height=D+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,D)},this.getDrawingBufferSize=function(T){return T.set(Et*yt,Ut*yt).floor()},this.setDrawingBufferSize=function(T,D,V){Et=T,Ut=D,yt=V,e.width=Math.floor(T*V),e.height=Math.floor(D*V),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,D)},this.setEffects=function(T){if(x===Fn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let D=0;D<T.length;D++)if(T[D].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(St)},this.getViewport=function(T){return T.copy(Bt)},this.setViewport=function(T,D,V,z){T.isVector4?Bt.set(T.x,T.y,T.z,T.w):Bt.set(T,D,V,z),ht.viewport(St.copy(Bt).multiplyScalar($n()).round())},this.getScissor=function(T){return T.copy(ge)},this.setScissor=function(T,D,V,z){T.isVector4?ge.set(T.x,T.y,T.z,T.w):ge.set(T,D,V,z),ht.scissor(wt.copy(ge).multiplyScalar($n()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(T){ht.setScissorTest(Ce=T)},this.setOpaqueSort=function(T){qt=T},this.setTransparentSort=function(T){$e=T},this.getClearColor=function(T){return T.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(T=!0,D=!0,V=!0){let z=0;if(T){let H=!1;if(Y!==null){let ft=Y.texture.format;H=m.has(ft)}if(H){let ft=Y.texture.type,At=g.has(ft),dt=Tt.getClearColor(),bt=Tt.getClearAlpha(),Dt=dt.r,Gt=dt.g,le=dt.b;At?(v[0]=Dt,v[1]=Gt,v[2]=le,v[3]=bt,O.clearBufferuiv(O.COLOR,0,v)):(S[0]=Dt,S[1]=Gt,S[2]=le,S[3]=bt,O.clearBufferiv(O.COLOR,0,S))}else z|=O.COLOR_BUFFER_BIT}D&&(z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&O.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),C!==null&&C.dispose(),Tt.dispose(),ut.dispose(),$.dispose(),Wt.dispose(),kt.dispose(),R.dispose(),tt.dispose(),k.dispose(),pt.dispose(),gt.dispose(),K.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Df),nt.removeEventListener("sessionend",Nf),Ls.stop()};function $t(T){T.preventDefault(),_o("WebGLRenderer: Context Lost."),P=!0}function Pt(){_o("WebGLRenderer: Context Restored."),P=!1;let T=tn.autoReset,D=at.enabled,V=at.autoUpdate,z=at.needsUpdate,H=at.type;zt(),tn.autoReset=T,at.enabled=D,at.autoUpdate=V,at.needsUpdate=z,at.type=H}function xt(T){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Jt(T){let D=T.target;D.removeEventListener("dispose",Jt),Ze(D)}function Ze(T){ai(T),kt.remove(T)}function ai(T){let D=kt.get(T).programs;D!==void 0&&(D.forEach(function(V){K.releaseProgram(V)}),(T.isShaderMaterial||T.isNodeMaterial)&&K.releaseShaderCache(T))}this.renderBufferDirect=function(T,D,V,z,H,ft){D===null&&(D=On);let At=H.isMesh&&H.matrixWorld.determinantAffine()<0,dt=hm(T,D,V,z,H);ht.setMaterial(z,At);let bt=V.index,Dt=1;if(z.wireframe===!0){if(bt=k.getWireframeAttribute(V),bt===void 0)return;Dt=2}let Gt=V.drawRange,le=V.attributes.position,Ct=Gt.start*Dt,ee=(Gt.start+Gt.count)*Dt;ft!==null&&(Ct=Math.max(Ct,ft.start*Dt),ee=Math.min(ee,(ft.start+ft.count)*Dt)),bt!==null?(Ct=Math.max(Ct,0),ee=Math.min(ee,bt.count)):le!=null&&(Ct=Math.max(Ct,0),ee=Math.min(ee,le.count));let ke=ee-Ct;if(ke<0||ke===1/0)return;pt.setup(H,z,dt,V,bt);let Se,Me=q;if(bt!==null&&(Se=w.get(bt),Me=et,Me.setIndex(Se)),H.isMesh)z.wireframe===!0?(ht.setLineWidth(z.wireframeLinewidth*$n()),Me.setMode(O.LINES)):Me.setMode(O.TRIANGLES);else if(H.isLine){let Sn=z.linewidth;Sn===void 0&&(Sn=1),ht.setLineWidth(Sn*$n()),H.isLineSegments?Me.setMode(O.LINES):H.isLineLoop?Me.setMode(O.LINE_LOOP):Me.setMode(O.LINE_STRIP)}else H.isPoints?Me.setMode(O.POINTS):H.isSprite&&Me.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(Ie.get("WEBGL_multi_draw"))Me.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Sn=H._multiDrawStarts,Rt=H._multiDrawCounts,Ln=H._multiDrawCount,pe=bt?w.get(bt).bytesPerElement:1,Ds=kt.get(z).currentProgram.getUniforms();for(let wn=0;wn<Ln;wn++)Ds.setValue(O,"_gl_DrawID",wn),Me.render(Sn[wn]/pe,Rt[wn])}else if(H.isInstancedMesh)Me.renderInstances(Ct,ke,H.count);else if(V.isInstancedBufferGeometry){let Sn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Rt=Math.min(V.instanceCount,Sn);Me.renderInstances(Ct,ke,Rt)}else Me.render(Ct,ke)};function Lf(T,D,V,z){U!==null&&T.isNodeMaterial&&U.setObject(z,T),Be===!0&&Z.setState(T,V,!1),T.transparent===!0&&T.side===He&&T.forceSinglePass===!1?(T.side=Nn,T.needsUpdate=!0,no(T,D,z),T.side=vs,T.needsUpdate=!0,no(T,D,z),T.side=He):no(T,D,z)}this.compile=function(T,D,V=null){V===null&&(V=T),U!==null&&U.renderStart(T,D,V),M=$.get(V),M.init(D),b.push(M),V.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),T!==V&&T.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),qn=this.localClippingEnabled,Be=Z.init(this.clippingPlanes,qn),Be===!0&&Z.setGlobalState(this.clippingPlanes,D),U!==null&&at.render(M.state.shadowsArray,V,D);let z=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ft=H.material;if(ft)if(Array.isArray(ft))for(let At=0;At<ft.length;At++){let dt=ft[At];Lf(dt,V,D,H),z.add(dt)}else Lf(ft,V,D,H),z.add(ft)}),M=b.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(T,D,V=null){let z=this.compile(T,D,V);return new Promise(H=>{function ft(){if(z.forEach(function(At){let bt=kt.get(At).currentProgram;(bt===void 0||bt.isReady())&&z.delete(At)}),z.size===0){H(T);return}setTimeout(ft,10)}Ie.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let dh=null;function lm(T){dh&&dh(T)}function Df(){Ls.stop()}function Nf(){Ls.start()}let Ls=new Up;Ls.setAnimationLoop(lm),typeof self<"u"&&Ls.setContext(self),this.setAnimationLoop=function(T){dh=T,nt.setAnimationLoop(T),T===null?Ls.stop():Ls.start()},nt.addEventListener("sessionstart",Df),nt.addEventListener("sessionend",Nf),this.render=function(T,D){if(D!==void 0&&D.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(T,D);let V=nt.enabled===!0&&nt.isPresenting===!0,z=C!==null&&(Y===null||V)&&C.begin(A,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(D),D=nt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,D,Y),M=$.get(T,b.length),M.init(D),M.state.textureUnits=Wt.getTextureUnits(),b.push(M),Pe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?fn.setFromArrayCamera(D):ae.setFromProjectionMatrix(Pe,Kn,D.reversedDepth),qn=this.localClippingEnabled,Be=Z.init(this.clippingPlanes,qn),E=ut.get(T,_.length),E.init(),_.push(E),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let At=A.xr.getDepthSensingMesh();At!==null&&ph(At,D,-1/0,A.sortObjects)}ph(T,D,0,A.sortObjects),E.finish(),U!==null&&U.updateLights(M.state.lightsArray),A.sortObjects===!0&&E.sort(qt,$e),Yn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Yn&&Tt.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),Be===!0&&Z.beginShadows();let H=M.state.shadowsArray;if(at.render(H,T,D),Be===!0&&Z.endShadows(),(z&&C.hasRenderPass())===!1){let At=E.opaque,dt=E.transmissive;if(M.setupLights(),D.isArrayCamera){let bt=D.cameras;if(dt.length>0)for(let Dt=0,Gt=bt.length;Dt<Gt;Dt++){let le=bt[Dt];Ff(At,dt,T,le)}Yn&&Tt.render(T);for(let Dt=0,Gt=bt.length;Dt<Gt;Dt++){let le=bt[Dt];Uf(E,T,le,le.viewport)}}else dt.length>0&&Ff(At,dt,T,D),Yn&&Tt.render(T),Uf(E,T,D)}Y!==null&&G===0&&(Wt.updateMultisampleRenderTarget(Y),Wt.updateRenderTargetMipmap(Y)),z&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,D),pt.resetDefaultState(),X=-1,j=null,b.pop(),b.length>0?(M=b[b.length-1],Wt.setTextureUnits(M.state.textureUnits),Be===!0&&Z.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,U!==null&&U.renderEnd()};function ph(T,D,V,z){if(T.visible===!1)return;if(T.layers.test(D.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(D);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let At=D.isArrayCamera?fn:ae;if(!T.frustumCulled||T.intersectsFrustum(At)){z&&dn.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Pe);let dt=tt.update(T),bt=T.material;bt.visible&&E.push(T,dt,bt,V,dn.z,null,D)}}else if(T.isMesh||T.isLine||T.isPoints){let At=D.isArrayCamera?fn:ae;if(!T.frustumCulled||T.intersectsFrustum(At)){let dt=tt.update(T),bt=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),dn.copy(T.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),dn.copy(dt.boundingSphere.center)),dn.applyMatrix4(T.matrixWorld).applyMatrix4(Pe)),Array.isArray(bt)){let Dt=dt.groups;for(let Gt=0,le=Dt.length;Gt<le;Gt++){let Ct=Dt[Gt],ee=bt[Ct.materialIndex];ee&&ee.visible&&E.push(T,dt,ee,V,dn.z,Ct,D)}}else bt.visible&&E.push(T,dt,bt,V,dn.z,null,D)}}}let ft=T.children;for(let At=0,dt=ft.length;At<dt;At++)ph(ft[At],D,V,z)}function Uf(T,D,V,z){let{opaque:H,transmissive:ft,transparent:At}=T;M.setupLightsView(V),Be===!0&&Z.setGlobalState(A.clippingPlanes,V),z&&ht.viewport(St.copy(z)),H.length>0&&ba(H,D,V),ft.length>0&&ba(ft,D,V),At.length>0&&ba(At,D,V),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Ff(T,D,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){let Ct=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new zn(1,1,{generateMipmaps:!0,type:Ct?_i:Fn,minFilter:Ji,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let ft=M.state.transmissionRenderTarget[z.id],At=z.viewport||St;ft.setSize(At.z*A.transmissionResolutionScale,At.w*A.transmissionResolutionScale);let dt=A.getRenderTarget(),bt=A.getActiveCubeFace(),Dt=A.getActiveMipmapLevel();A.setRenderTarget(ft),A.getClearColor(J),vt=A.getClearAlpha(),vt<1&&A.setClearColor(16777215,.5),A.clear(),Yn&&Tt.render(V);let Gt=A.toneMapping;A.toneMapping=Di;let le=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),Be===!0&&Z.setGlobalState(A.clippingPlanes,z),ba(T,V,z),Wt.updateMultisampleRenderTarget(ft),Wt.updateRenderTargetMipmap(ft),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ee=0,ke=D.length;ee<ke;ee++){let Se=D[ee],{object:Me,geometry:Sn,material:Rt,group:Ln}=Se;if(Rt.side===He&&Me.layers.test(z.layers)){let pe=Rt.side;Rt.side=Nn,Rt.needsUpdate=!0,Of(Me,V,z,Sn,Rt,Ln),Rt.side=pe,Rt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Wt.updateMultisampleRenderTarget(ft),Wt.updateRenderTargetMipmap(ft))}A.setRenderTarget(dt,bt,Dt),A.setClearColor(J,vt),le!==void 0&&(z.viewport=le),A.toneMapping=Gt}function ba(T,D,V){let z=D.isScene===!0?D.overrideMaterial:null;for(let H=0,ft=T.length;H<ft;H++){let At=T[H],{object:dt,geometry:bt,group:Dt}=At,Gt=At.material;Gt.allowOverride===!0&&z!==null&&(Gt=z),dt.layers.test(V.layers)&&Of(dt,D,V,bt,Gt,Dt)}}function Of(T,D,V,z,H,ft){U!==null&&H.isNodeMaterial&&U.setObject(T,H),T.onBeforeRender(A,D,V,z,H,ft),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(A,D,V,z,T,ft),H.transparent===!0&&H.side===He&&H.forceSinglePass===!1?(H.side=Nn,H.needsUpdate=!0,A.renderBufferDirect(V,D,z,H,T,ft),H.side=vs,H.needsUpdate=!0,A.renderBufferDirect(V,D,z,H,T,ft),H.side=He):A.renderBufferDirect(V,D,z,H,T,ft),T.onAfterRender(A,D,V,z,H,ft)}function Bf(T){let D=0;for(let V of T)V.texture!==null&&D++;return D}function no(T,D,V){D.isScene!==!0&&(D=On);let z=kt.get(T),H=M.state.lights,ft=M.state.shadowsArray,At=H.state.version,dt=K.getParameters(T,H.state,ft,D,V,M.state.lightProbeGridArray),bt=K.getProgramCacheKey(dt),Dt=z.programs;z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let Gt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;z.envMap=R.get(T.envMap||z.environment,Gt),z.envMapRotation=z.environment!==null&&T.envMap===null?D.environmentRotation:T.envMapRotation,Dt===void 0&&(T.addEventListener("dispose",Jt),Dt=new Map,z.programs=Dt,z.programVariants=new Map);let le=Dt.get(bt);if(le!==void 0){if(z.currentProgram===le&&z.lightsStateVersion===At)return zf(T,dt),le}else dt.uniforms=K.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,V,dt),T.onBeforeCompile(dt,A),le=K.acquireProgram(dt,bt),Dt.set(bt,le),z.uniforms=dt.uniforms;let Ct=z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ct.clippingPlanes=Z.uniform),zf(T,dt),z.needsLights=fm(T),z.lightsStateVersion=At,z.needsLights&&(Ct.ambientLightColor.value=H.state.ambient,Ct.sunLights.value=H.state.sun,Ct.sunLightShadows.value=H.state.sunShadow,Ct.directionalLights.value=H.state.directional,Ct.directionalLightShadows.value=H.state.directionalShadow,Ct.spotLights.value=H.state.spot,Ct.spotLightShadows.value=H.state.spotShadow,Ct.rectAreaLights.value=H.state.rectArea,Ct.ltc_1.value=H.state.rectAreaLTC1,Ct.ltc_2.value=H.state.rectAreaLTC2,Ct.pointLights.value=H.state.point,Ct.pointLightShadows.value=H.state.pointShadow,Ct.hemisphereLights.value=H.state.hemi,Ct.sunShadowMatrix.value=H.state.sunShadowMatrix,Ct.sunShadowCascade.value=H.state.sunShadowCascade,Ct.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ct.spotLightMatrix.value=H.state.spotLightMatrix,Ct.spotLightMap.value=H.state.spotLightMap,Ct.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Bf(M.state.lightProbeGridArray),z.currentProgram=le,z.uniformsList=null,le}function cm(T,D,V,z,H){let ft=kt.get(T),At=ft.currentProgram.id+","+z+","+H,dt=ft.programVariants.get(At);return dt===void 0?(dt=no(T,D,V),ft.programVariants.set(At,dt)):(ft.currentProgram=dt,ft.uniformsList=null,ft.outputColorSpace=z,ft.toneMapping=H),dt}function kf(T){if(T.uniformsList===null){let D=T.currentProgram.getUniforms();T.uniformsList=Gr.seqWithValue(D.seq,T.uniforms)}return T.uniformsList}function zf(T,D){let V=kt.get(T);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function hm(T,D,V,z,H){D.isScene!==!0&&(D=On),Wt.resetTextureUnits();let ft=D.fog,At=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,dt=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ce.workingColorSpace,bt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Dt=R.get(z.envMap||At,bt),Gt=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,le=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ct=!!V.morphAttributes.position,ee=!!V.morphAttributes.normal,ke=!!V.morphAttributes.color,Se=Di;z.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Se=A.toneMapping);let Me=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Sn=Me!==void 0?Me.length:0,Rt=kt.get(z),Ln=M.state.lights;if(Be===!0&&(qn===!0||T!==j)){let Te=T===j&&z.id===X;Z.setState(z,T,Te)}let pe=!1,Ds=!1;z.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==Ln.state.version||H.isBatchedMesh&&Rt.batching===!1||!H.isBatchedMesh&&Rt.batching===!0||H.isBatchedMesh&&Rt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Rt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Rt.instancing===!1||!H.isInstancedMesh&&Rt.instancing===!0||H.isSkinnedMesh&&Rt.skinning===!1||!H.isSkinnedMesh&&Rt.skinning===!0||H.isInstancedMesh&&Rt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Rt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Rt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Rt.instancingMorph===!1&&H.morphTexture!==null||Rt.envMap!==Dt||z.fog===!0&&Rt.fog!==ft||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==Z.numPlanes||Rt.numIntersection!==Z.numIntersection)||Rt.vertexAlphas!==Gt||Rt.vertexTangents!==le||Rt.morphTargets!==Ct||Rt.morphNormals!==ee||Rt.morphColors!==ke||Rt.morphTargetsCount!==Sn||Rt.numLightProbeGrids!==Bf(M.state.lightProbeGridArray)?pe=!0:(Rt.outputColorSpace!==dt||Rt.toneMapping!==Se)&&(Ds=!0):(pe=!0,Rt.__version=z.version);let wn=Rt.currentProgram;(pe===!0||Ds===!0)&&(wn=Ds===!0?cm(z,D,H,dt,Se):no(z,D,H),U&&z.isNodeMaterial&&U.onUpdateProgram(z,wn,Rt));let Sa=!1,as=!1,Ns=!1,fe=wn.getUniforms(),rn=Rt.uniforms;if(ht.useProgram(wn.program)&&(Sa=!0,as=!0,Ns=!0),z.id!==X&&(X=z.id,as=!0),Sa||j!==T){ht.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),fe.setValue(O,"projectionMatrix",T.projectionMatrix),fe.setValue(O,"viewMatrix",T.matrixWorldInverse);let en=fe.map.cameraPosition;en!==void 0&&en.setValue(O,oi.setFromMatrixPosition(T.matrixWorld)),Le.logarithmicDepthBuffer&&fe.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&fe.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,as=!0,Ns=!0)}if(Rt.needsLights&&(Ln.state.sunShadowMap.length>0&&fe.setValue(O,"sunShadowMap",Ln.state.sunShadowMap,Wt),Ln.state.directionalShadowMap.length>0&&fe.setValue(O,"directionalShadowMap",Ln.state.directionalShadowMap,Wt),Ln.state.spotShadowMap.length>0&&fe.setValue(O,"spotShadowMap",Ln.state.spotShadowMap,Wt),Ln.state.pointShadowMap.length>0&&fe.setValue(O,"pointShadowMap",Ln.state.pointShadowMap,Wt)),H.isSkinnedMesh){fe.setOptional(O,H,"bindMatrix"),fe.setOptional(O,H,"bindMatrixInverse");let Te=H.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),fe.setValue(O,"boneTexture",Te.boneTexture,Wt))}H.isBatchedMesh&&(fe.setOptional(O,H,"batchingTexture"),fe.setValue(O,"batchingTexture",H._matricesTexture,Wt),fe.setOptional(O,H,"batchingIdTexture"),fe.setValue(O,"batchingIdTexture",H._indirectTexture,Wt),fe.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&fe.setValue(O,"batchingColorTexture",H._colorsTexture,Wt));let li=V.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&I.update(H,V,wn),(as||Rt.receiveShadow!==H.receiveShadow)&&(Rt.receiveShadow=H.receiveShadow,fe.setValue(O,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(rn.envMapIntensity.value=D.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=zv()),as){if(fe.setValue(O,"toneMappingExposure",A.toneMappingExposure),Rt.needsLights&&um(rn,Ns),ft&&z.fog===!0&&ot.refreshFogUniforms(rn,ft),ot.refreshMaterialUniforms(rn,z,yt,Ut,M.state.transmissionRenderTarget[T.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Te=y,en=0;for(let wi of M.state.lightProbeGridArray)wi.texture!==null&&(Te.textures[en]=wi.texture,Te.min[en]=wi.boundingBox.min,Te.max[en]=wi.boundingBox.max,Te.resolution[en]=wi.resolution,Te.intensity[en]=wi.intensity,en++);for(let wi in Te)Te[wi].length=en;rn.probesSH.value=Te.textures,rn.probesMin.value=Te.min,rn.probesMax.value=Te.max,rn.probesResolution.value=Te.resolution,rn.probesIntensity.value=Te.intensity}Gr.upload(O,kf(Rt),rn,Wt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Gr.upload(O,kf(Rt),rn,Wt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&fe.setValue(O,"center",H.center),fe.setValue(O,"modelViewMatrix",H.modelViewMatrix),fe.setValue(O,"normalMatrix",H.normalMatrix),fe.setValue(O,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let Te=z.uniformsGroups;for(let en=0,wi=Te.length;en<wi;en++){let Gf=Te[en];gt.update(Gf,wn),gt.bind(Gf,wn)}}return wn}function um(T,D){T.ambientLightColor.needsUpdate=D,T.sunLights.needsUpdate=D,T.sunLightShadows.needsUpdate=D,T.directionalLights.needsUpdate=D,T.directionalLightShadows.needsUpdate=D,T.pointLights.needsUpdate=D,T.pointLightShadows.needsUpdate=D,T.spotLights.needsUpdate=D,T.spotLightShadows.needsUpdate=D,T.rectAreaLights.needsUpdate=D,T.hemisphereLights.needsUpdate=D}function fm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,D,V){let z=kt.get(T);z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),kt.get(T.texture).__webglTexture=D,kt.get(T.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,D){let V=kt.get(T);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(T,D=0,V=0){Y=T,W=D,G=V;let z=null,H=!1,ft=!1;if(T){let dt=kt.get(T);if(dt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(O.FRAMEBUFFER,dt.__webglFramebuffer),St.copy(T.viewport),wt.copy(T.scissor),re=T.scissorTest,ht.viewport(St),ht.scissor(wt),ht.setScissorTest(re),X=-1;return}else if(dt.__webglFramebuffer===void 0)Wt.setupRenderTarget(T);else if(dt.__hasExternalTextures)Wt.rebindTextures(T,kt.get(T.texture).__webglTexture,kt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Gt=T.depthTexture;if(dt.__boundDepthTexture!==Gt){if(Gt!==null&&kt.has(Gt)&&(T.width!==Gt.image.width||T.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(T)}}let bt=T.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(ft=!0);let Dt=kt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Dt[D])?z=Dt[D][V]:z=Dt[D],H=!0):T.samples>0&&Wt.useMultisampledRTT(T)===!1?z=kt.get(T).__webglMultisampledFramebuffer:Array.isArray(Dt)?z=Dt[V]:z=Dt,St.copy(T.viewport),wt.copy(T.scissor),re=T.scissorTest}else St.copy(Bt).multiplyScalar(yt).round(),wt.copy(ge).multiplyScalar(yt).round(),re=Ce;if(V!==0&&(z=L),ht.bindFramebuffer(O.FRAMEBUFFER,z)&&ht.drawBuffers(T,z),ht.viewport(St),ht.scissor(wt),ht.setScissorTest(re),H){let dt=kt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+D,dt.__webglTexture,V)}else if(ft){let dt=D;for(let bt=0;bt<T.textures.length;bt++){let Dt=kt.get(T.textures[bt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+bt,Dt.__webglTexture,V,dt)}}else if(T!==null&&V!==0){let dt=kt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dt.__webglTexture,V)}X=-1};function Hf(T){let D=kt.get(T);return(D.__readFormat!==T.format||D.__readType!==T.type)&&(D.__readFormat=T.format,D.__readType=T.type,D.__formatReadable=Le.textureFormatReadable(T.format),D.__typeReadable=Le.textureTypeReadable(T.type)),D}this.readRenderTargetPixels=function(T,D,V,z,H,ft,At,dt=0){if(!(T&&T.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),Array.isArray(bt)&&(bt=bt[0]),bt){let Dt=ht.getBoundFramebuffer(O.READ_FRAMEBUFFER);ht.bindFramebuffer(O.READ_FRAMEBUFFER,bt);try{let Gt=T.textures[dt],le=Gt.format,Ct=Gt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);let ee=Hf(Gt);if(ee.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=T.width-z&&V>=0&&V<=T.height-H&&O.readPixels(D,V,z,H,rt.convert(le),rt.convert(Ct),ft)}finally{ht.bindFramebuffer(O.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(T,D,V,z,H,ft,At,dt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),Array.isArray(bt)&&(bt=bt[0]),bt)if(D>=0&&D<=T.width-z&&V>=0&&V<=T.height-H){let Dt=ht.getBoundFramebuffer(O.READ_FRAMEBUFFER);ht.bindFramebuffer(O.READ_FRAMEBUFFER,bt);let Gt=T.textures[dt],le=Gt.format,Ct=Gt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);let ee=Hf(Gt);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ke),O.bufferData(O.PIXEL_PACK_BUFFER,ft.byteLength,O.STREAM_READ),O.readPixels(D,V,z,H,rt.convert(le),rt.convert(Ct),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(O.READ_FRAMEBUFFER,Dt);let Se=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await rp(O,Se,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ke),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ft),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ke),O.deleteSync(Se),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,D=null,V=0){let z=Math.pow(2,-V),H=Math.floor(T.image.width*z),ft=Math.floor(T.image.height*z),At=D!==null?D.x:0,dt=D!==null?D.y:0;Wt.setTexture2D(T,0),ht.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,At,dt,H,ft),ht.unbindTexture()},this.copyTextureToTexture=function(T,D,V=null,z=null,H=0,ft=0){let At,dt,bt,Dt,Gt,le,Ct,ee,ke,Se=T.isCompressedTexture?T.mipmaps[ft]:T.image;if(V!==null)At=V.max.x-V.min.x,dt=V.max.y-V.min.y,bt=V.isBox3?V.max.z-V.min.z:1,Dt=V.min.x,Gt=V.min.y,le=V.isBox3?V.min.z:0;else{let fe=Math.pow(2,-H);At=Math.floor(T.width*fe),dt=Math.floor(T.height*fe),T.isDataArrayTexture?bt=Se.depth:T.isData3DTexture?bt=Math.floor(Se.depth*fe):bt=1,Dt=0,Gt=0,le=0}z!==null?(Ct=z.x,ee=z.y,ke=z.z):(Ct=0,ee=0,ke=0);let Me=rt.convert(D.format),Sn=rt.convert(D.type),Rt;D.isData3DTexture?(Wt.setTexture3D(D,0),Rt=O.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Wt.setTexture2DArray(D,0),Rt=O.TEXTURE_2D_ARRAY):(Wt.setTexture2D(D,0),Rt=O.TEXTURE_2D),ht.activeTexture(O.TEXTURE0),ht.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,D.flipY),ht.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ht.pixelStorei(O.UNPACK_ALIGNMENT,D.unpackAlignment);let Ln=ht.getParameter(O.UNPACK_ROW_LENGTH),pe=ht.getParameter(O.UNPACK_IMAGE_HEIGHT),Ds=ht.getParameter(O.UNPACK_SKIP_PIXELS),wn=ht.getParameter(O.UNPACK_SKIP_ROWS),Sa=ht.getParameter(O.UNPACK_SKIP_IMAGES);ht.pixelStorei(O.UNPACK_ROW_LENGTH,Se.width),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Se.height),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,Dt),ht.pixelStorei(O.UNPACK_SKIP_ROWS,Gt),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,le);let as=T.isDataArrayTexture||T.isData3DTexture,Ns=D.isDataArrayTexture||D.isData3DTexture;if(T.isDepthTexture){let fe=kt.get(T),rn=kt.get(D),li=kt.get(fe.__renderTarget),Te=kt.get(rn.__renderTarget);ht.bindFramebuffer(O.READ_FRAMEBUFFER,li.__webglFramebuffer),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let en=0;en<bt;en++)as&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.get(T).__webglTexture,H,le+en),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.get(D).__webglTexture,ft,ke+en)),O.blitFramebuffer(Dt,Gt,Dt+At,Gt+dt,Ct,ee,Ct+At,ee+dt,O.DEPTH_BUFFER_BIT,O.NEAREST);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||kt.has(T)){let fe=kt.get(T),rn=kt.get(D);ht.bindFramebuffer(O.READ_FRAMEBUFFER,F),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let li=0;li<bt;li++)as?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,fe.__webglTexture,H,le+li):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fe.__webglTexture,H),Ns?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,rn.__webglTexture,ft,ke+li):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,rn.__webglTexture,ft),H!==0?O.blitFramebuffer(Dt,Gt,Dt+At,Gt+dt,Ct,ee,Ct+At,ee+dt,O.COLOR_BUFFER_BIT,O.NEAREST):Ns?O.copyTexSubImage3D(Rt,ft,Ct,ee,ke+li,Dt,Gt,At,dt):O.copyTexSubImage2D(Rt,ft,Ct,ee,Dt,Gt,At,dt);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ns?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Rt,ft,Ct,ee,ke,At,dt,bt,Me,Sn,Se.data):D.isCompressedArrayTexture?O.compressedTexSubImage3D(Rt,ft,Ct,ee,ke,Se.width,Se.height,bt,Me,Se.data):O.texSubImage3D(Rt,ft,Ct,ee,ke,At,dt,bt,Me,Sn,Se):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ft,Ct,ee,At,dt,Me,Sn,Se.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ft,Ct,ee,Se.width,Se.height,Me,Se.data):O.texSubImage2D(O.TEXTURE_2D,ft,Ct,ee,At,dt,Me,Sn,Se);ht.pixelStorei(O.UNPACK_ROW_LENGTH,Ln),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,pe),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,Ds),ht.pixelStorei(O.UNPACK_SKIP_ROWS,wn),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,Sa),ft===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&O.generateMipmap(Rt),ht.unbindTexture()},this.initRenderTarget=function(T){kt.get(T).__webglFramebuffer===void 0&&Wt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Wt.setTextureCube(T,0):T.isData3DTexture?Wt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Wt.setTexture2DArray(T,0):Wt.setTexture2D(T,0),ht.unbindTexture()},this.resetState=function(){W=0,G=0,Y=null,ht.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var te=(i,t=0,e=1)=>i<t?t:i>e?e:i,it=(i,t,e)=>i+(t-i)*e,be=(i,t,e)=>(e=te((e-i)/(t-i)),e*e*(3-2*e));function Xe(i){let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Ic=(i,t)=>{let e=Math.imul(i,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function Qi(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;return s=s*s*s*(s*(s*6-15)+10),r=r*r*r*(r*(r*6-15)+10),it(it(Ic(e,n),Ic(e+1,n),s),it(Ic(e,n+1),Ic(e+1,n+1),s),r)}function ts(i,t,e=4){let n=.5,s=0;for(let r=0;r<e;r++)s+=n*(Qi(i,t)*2-1),i=i*2.03+17.1,t=t*2.03+9.7,n*=.5;return s}var Yp=-160,Hv=3120,Lc=2;var Gv=[[-160,0],[40,0],[120,-.42],[210,.5],[300,.05],[370,-.62],[450,.72],[535,-.8],[610,.35],[680,.95],[760,-.35],[830,-.1],[900,.12],[1015,.12],[1075,-.5],[1150,.1],[1225,.62],[1300,0],[1410,0],[1480,.7],[1560,-.75],[1625,-.15],[1690,.85],[1780,-.6],[1850,.35],[1920,-.85],[2e3,.4],[2090,.1],[2180,-.55],[2270,.45],[2360,-.12],[2480,.16],[2620,0],[2800,-.4],[3130,.2]],Vv=[[-160,2.5],[60,0],[300,-9],[600,-32],[830,-52],[1015,-57],[1200,-68],[1330,-73],[1420,-73],[1600,-84],[1900,-108],[2080,-120],[2350,-128],[2620,-131],[3130,-140]],qp=(i,t)=>{let e=0;for(;e<i.length-2&&t>i[e+1][0];)e++;let n=i[e],s=i[e+1],r=te((t-n[0])/(s[0]-n[0]));return it(n[1],s[1],r*r*(3-2*r))},qr=(Hv-Yp)/Lc+1|0,Wv=new Float32Array(qr),Xv=new Float32Array(qr),Gu=new Float32Array(qr),ea=new Float32Array(qr);{let i=0,t=0;for(let e=0;e<qr;e++){let n=Yp+e*Lc;Gu[e]=qp(Gv,n),Wv[e]=i,Xv[e]=t,ea[e]=qp(Vv,n),i+=Math.sin(Gu[e])*Lc,t-=Math.cos(Gu[e])*Lc}for(let e=0;e<3;e++)for(let n=1;n<qr-1;n++)ea[n]=(ea[n-1]+2*ea[n]+ea[n+1])/4}var Dc=i=>new Nt(i),Wu=new N(-.55,.62,.55).normalize(),ia={kullu:[[0,"#ffe2b8",4.4,"#d9d6cf",.0022,0,1,"#fff3df",1],[620,"#ffe6c4",4.4,"#d3dadd",.0024,0,1,"#fff6e6",1],[760,"#f4ecd2",3.7,"#b9c9c8",.0062,0,.95,"#f0f4ea",.96],[1e3,"#fff0d8",4.4,"#c9d8e6",.0024,0,1,"#ffffff",1],[1230,"#fff0d8",4.2,"#c4d2df",.0026,0,1,"#ffffff",1],[1340,"#cfd9e2",1.7,"#a3b1ba",.0085,1,1.3,"#adb9c1",.62],[1540,"#cfd9e2",1.6,"#a0aeb7",.009,1,1.3,"#aab6be",.6],[1680,"#ffd9a0",4.4,"#e3cdb0",.003,0,1,"#ffe9c8",1.02],[9999,"#ffd294",4.5,"#e6caa6",.0028,0,1,"#ffe4bd",1.02]],shimla:[[0,"#ffe9cc",4.2,"#cfdbe2",.0026,0,1,"#fff6ea",1],[430,"#fff0dc",4.2,"#c8d8e0",.0028,0,1,"#ffffff",1],[600,"#f3ecdc",3.4,"#c3d0d6",.0052,0,1,"#eef2f0",.95],[930,"#e6e6e2",2.5,"#bccacf",.0095,.12,1.1,"#d5dedd",.85],[1130,"#dfe3e2",2.2,"#b7c5ca",.0105,.45,1.15,"#c6d0d0",.75],[1300,"#ffe6c0",4.1,"#d6dcda",.0036,0,1,"#fff4e2",1],[1700,"#ffd9a6",4.4,"#e6d2bb",.0028,0,1,"#ffeace",1.02],[9999,"#ffd39a",4.4,"#e9d0b4",.0028,0,1,"#ffe6c4",1.02]],rohtang:[[0,"#ffeed8",4.2,"#cfdbe6",.0024,0,1,"#ffffff",1],[380,"#fff2e2",3.7,"#d3dfea",.003,0,.95,"#ffffff",1],[620,"#eef2f6",2.5,"#cbd8e4",.0068,0,1,"#e6edf4",.9],[900,"#e8eef4",2.1,"#c6d3df",.0088,0,1.05,"#dde6ee",.85],[1120,"#f6f3ee",3.1,"#cddae6",.0046,0,.95,"#f2f6fa",1],[1500,"#fff1dc",3.6,"#d4e1ee",.0026,0,.9,"#ffffff",1.05],[9999,"#ffeccf",3.7,"#dbe5ee",.0022,0,.88,"#ffffff",1.08]],spiti:[[0,"#fff0d6",4.6,"#dcd8d2",.0014,0,.95,"#fffaf0",1.05],[620,"#fff3df",4.8,"#d9d8d6",.0014,0,.95,"#ffffff",1.08],[900,"#ffeccb",4.6,"#e2d3bc",.0032,0,.95,"#fff6e6",1.02],[1200,"#fff0d6",4.7,"#dcd8d0",.0016,0,.95,"#fffaf2",1.06],[1650,"#ffdba6",4.6,"#e6cfae",.0022,0,.95,"#ffedcf",1.02],[9999,"#ffd091",4.6,"#e8caa2",.0022,0,.95,"#ffe4bf",1]],night:[[0,"#a9c0ff",1.28,"#1a2742",.004,0,.38,"#6c80bd",.3],[700,"#a9c0ff",1.22,"#17233c",.0046,0,.36,"#677bb8",.3],[1e3,"#a9c0ff",1.28,"#16213a",.0056,0,.36,"#6578b4",.3],[1500,"#b4c6ff",1.35,"#1c2944",.0042,0,.39,"#6e82c0",.3],[9999,"#b4c6ff",1.42,"#212b45",.004,0,.42,"#7186c4",.3]]};for(let i in ia)ia[i]=ia[i].map(t=>[t[0],Dc(t[1]),t[2],Dc(t[3]),t[4],t[5],t[6],Dc(t[7]),t[8]]);var na=ia.kullu,$p=i=>{na=ia[i.id],ne.uSX.value.set(i.snow[0],i.snow[1]),ne.uDry.value=i.dry||0,ne.uGL.value.set(...i.GAL||[1e7,1e7]),ne.uNight.value=i.night||0,ne.uHL.value.w=0},Ks=()=>({value:0}),Vu=()=>({value:Dc("#fff")}),ne={uYaw:{value:0},uTime:Ks(),uSun:{value:Wu},uSunC:Vu(),uHaze:Vu(),uDen:Ks(),uRain:Ks(),uPic:Vu(),uSkyT:Ks(),uDark:Ks(),uNight:Ks(),uDry:Ks(),uSX:{value:new It(1e6,2e6)},uHL:{value:new _e},uGL:{value:new It(1e7,1e7)},uTA:{value:null}},es={power:4,sky:1,rain:0};function Xu(i){let t=0;for(;t<na.length-2&&i>na[t+1][0];)t++;let e=na[t],n=na[t+1],s=be(0,1,(i-e[0])/(n[0]-e[0]));ne.uSunC.value.copy(e[1]).lerp(n[1],s),es.power=it(e[2],n[2],s),ne.uHaze.value.copy(e[3]).lerp(n[3],s),ne.uDen.value=it(e[4],n[4],s),ne.uRain.value=es.rain=it(e[5],n[5],s),es.sky=it(e[6],n[6],s),ne.uPic.value.copy(e[7]).lerp(n[7],s),ne.uSkyT.value=it(e[8],n[8],s)}var bs=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*vn(p);p=p*2.03+vec2(17.1,9.7);a*=.5;}return s*1.15;}
`,sa=`uniform vec3 uSunC,uHaze;uniform float uDen,uDark;
vec3 air(vec3 c,vec3 w){float l=max(length(w-cameraPosition)-14.,0.);float f=(1.-exp(-l*uDen))*(1.-uDark*.9);return mix(c,uHaze*.92,f);}`,Nc=`uniform vec2 uSX,uGL;uniform float uNight,uDry;uniform vec4 uHL;
float snow(float x){return smoothstep(uSX.x,uSX.y,x)*(1.-smoothstep(uGL.x-1.,uGL.x+3.,x)*(1.-smoothstep(uGL.y-3.,uGL.y+1.,x)));}
vec3 beam(vec3 w){vec3 d=w-uHL.xyz;float l=length(d);return vec3(1.,.86,.62)*uHL.w*smoothstep(.80,.97,d.x/l)*exp(-l*.038);}`,ni=`
#include <tonemapping_fragment>
#include <colorspace_fragment>`,qv="vec3 bmp(vec3 N,vec3 P,float h,float k){vec3 a=dFdx(P),b=dFdy(P);vec3 r1=cross(b,N),r2=cross(N,a);float d=dot(a,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*N-k*g);}",Yv={solid:`float k=vK.z;vec2 p=vK.xy;gR=.8;
if(k<.5){diffuseColor.rgb*=.88+.24*vn(p*3.);}
else if(k<4.5||k>7.5){float L=k<1.5?0.:k<2.5?1.:k<3.5?2.:k<4.5?3.:k<8.5?4.:5.;vec2 q=L==1.?p.yx*vec2(.55,.55):L==4.?p*vec2(.36,.36):L==5.?p*.4:L==2.?p*.34:L==0.?p*.42:p*.5;vec3 t=texture(uTA,vec3(q,L)).rgb*3.33;if(L==0.)t=mix(t,vec3(1),.38);diffuseColor.rgb*=t;gH=dot(t,vec3(.33))*(L==3.?.012:L==5.?.004:.022);gK=1.;gR=L==2.?.6:L==3.?.5:.9;if(k>2.5&&k<4.5){vec3 up=normalize(cross(dFdx(vW),dFdy(vW)));float s=snow(vW.x)*smoothstep(.25,.6,abs(up.y))*smoothstep(.15,.45,vn(vW.xz*1.3)+.35);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.95),s);gR=mix(gR,.85,s);}}
else if(k<5.5){gE=1.;gR=.2;}
else if(k<6.5){gR=.06;diffuseColor.rgb*=.6;}
else{float n=vn(p*30.);diffuseColor.rgb*=.8+.4*n;gR=.95;}`,land:`vec2 p=vW.xz;float n=fb(p*.13),m=vn(p*1.7);vec3 fw=normalize(cross(dFdx(vW),dFdy(vW)));float sl=1.-abs(fw.y);
vec3 a=texture(uTA,vec3(p*.21,7.)).rgb,b=texture(uTA,vec3(p*.12+.3,8.)).rgb,f=texture(uTA,vec3(p*.24,9.)).rgb,d=texture(uTA,vec3(p*.27,11.)).rgb,r=texture(uTA,vec3(vec2(vW.x+vW.z*.4,vW.y)*.16,10.)).rgb,co=texture(uTA,vec3(p*.23,12.)).rgb;
vec3 g=mix(a*vec3(.92,1.42,.62),b*vec3(.72,1.12,.5),smoothstep(.3,.65,n));g*=.75+.5*vn(p*.45+7.);g=mix(g,vec3(.045,.085,.03),smoothstep(14.,60.,-vW.z)*.45*(1.-vL.y));vec3 c=mix(g,f*vec3(1.05,1.25,.9),vL.y*smoothstep(.2,.5,n+.25));
c=mix(c,co*1.0,vL.x*smoothstep(-26.,-21.,vW.z+(m-.5)*3.));
if(uDry>.5){vec3 q=texture(uTA,vec3(p*.17,13.)).rgb*vec3(1.75,1.28,.88),q2=texture(uTA,vec3(p*.055+.2,13.)).rgb*vec3(1.5,1.15,.85);vec3 e=mix(q,q2,.5)*(1.0+.65*n)+vec3(.05,.035,.02);float gp=smoothstep(.50,.62,fb(p*vec2(.05,.09)+3.))*smoothstep(-6.5,-12.,vW.z)*(1.-smoothstep(.10,.25,sl));c=mix(e,g*vec3(1.0,1.15,.5)*1.5,gp*.62);}
float sh=smoothstep(6.4,4.6,abs(vW.z)+(m-.5)*1.4);c=mix(c,d*.95,sh*(1.-vL.x*.7));
c=mix(c,dot(r,vec3(.4,.4,.2))*vec3(1.25,1.2,1.15),smoothstep(.34,.6,sl+(m-.5)*.2));if(uDry>.5){float b=vW.y+fb(vW.xy*.12)*5.;float st=.5+.5*sin(b*1.1);vec3 k2=mix(vec3(.50,.32,.19),vec3(.62,.47,.32),st)*(.45+1.9*dot(r,vec3(.33)));c=mix(c,k2,smoothstep(.22,.5,sl+(m-.5)*.2));}
float sw=snow(vW.x);if(sw>.001){float k3=smoothstep(.75,.25,sw*1.35-.3+(n-.5)*.9);float s=(1.-k3)*(1.-smoothstep(.42,.75,sl+(m-.5)*.5)*(vW.z<-9.?.75:.06));vec3 w=vec3(.74,.81,.91)*(.86+.2*n);w*=mix(vec3(1.),vec3(.62,.76,.92)*(.82+.18*sin(vW.y*7.+n*7.)+.12*sin(vW.y*19.+m*3.)),smoothstep(.22,.6,sl)*step(vW.z,0.));c=mix(c,w,s);}c*=1.-.4*uRain;gR=mix(.95,.6,uRain);gH=dot(c,vec3(.4))*.08;gK=1.;diffuseColor.rgb=c;`,road:`float d=vW.z,s=vW.x;vec3 t=texture(uTA,vec3(vec2(s,d)*.27,6.)).rgb*3.33;float n=fb(vec2(s*.35,d*.9)),g=vn(vec2(s,d)*13.);
vec3 a=vec3(.105,.106,.112)*mix(.75,1.3,n)*mix(vec3(1),t,.85);
float cr=abs(fb(vec2(d*1.1+3.,s*.7))-.5);a*=mix(.5,1.,smoothstep(.0,.014,cr+(1.-smoothstep(.45,.6,n))*.02));
float wear=.4+.6*smoothstep(.2,.6,vn(vec2(d*5.,s*3.)));
float ln=smoothstep(.075,.05,abs(d-1.15))*step(fract(s/8.),.45)+smoothstep(.07,.045,abs(abs(d)-3.5));a=mix(a,vec3(.72,.7,.63),clamp(ln,0.,1.)*wear);
float so=smoothstep(3.62,3.95,abs(d)+(vn(vec2(s*.8,d))-.5)*.5);vec3 sd=texture(uTA,vec3(vec2(s,d)*.27,11.)).rgb*.9;if(uDry>.5){sd=texture(uTA,vec3(vec2(s,d)*.2,13.)).rgb*vec3(1.7,1.25,.88);a=mix(a,sd*1.05,.12+.5*smoothstep(.52,.75,fb(vec2(s*.12,d*.55)+4.)));}a=mix(a,sd,so);
float sw=snow(s);if(sw>.001){float e2=smoothstep(3.55,2.75-1.1*sw*fb(vec2(s*.21,7.)),abs(d)-(vn(vec2(s*1.1,d*1.6))-.5)*.9);float t2=smoothstep(.62,.8,fb(vec2(s*.16,d*.7))+.12*sw)*.6;float tr=smoothstep(.55,.25,abs(abs(d-.2)-1.6));a=mix(a,vec3(.70,.77,.87)*(.9+.2*g),sw*max(1.-e2,t2*(1.-tr*.6)));}
float pud=uRain*smoothstep(.5,.6,fb(vec2(d*.7+20.,s*.22))+.06)*(1.-so);a*=1.-.45*uRain;gR=mix(.9,.36,uRain*(1.-so*.6));gR=mix(gR,.04,pud);
float rp=0.;if(uRain>.05){vec2 q=vec2(d,s)*3.;vec2 i=floor(q);float w=fract(uTime*1.6+h21(i));float r=length(fract(q)-.5);rp=sin((r-w*.5)*50.)*exp(-abs(r-w*.5)*16.)*(1.-w);}
gH=(dot(t,vec3(.33))*.012+g*.003)*(1.-pud)+rp*.004*uRain;gK=1.;diffuseColor.rgb=a*(1.-pud*.4);`,plain:""};function ye(i,t={}){let e=t.clearcoat!==void 0,n=new(e?Uo:gi)({vertexColors:!0,roughness:.85,metalness:0,...(({flag:s,...r})=>r)(t)});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,ne);let r=s.vertexShader,o=s.fragmentShader,a=(i==="solid"?"varying vec3 vK;":i==="land"?"varying vec2 vL;":"")+"varying vec3 vW;";r=r.replace("#include <common>",`#include <common>
`+a+(i==="solid"?"attribute vec3 aK;":i==="land"?"attribute vec2 aL;":"")+(t.flag?"attribute float aW;uniform float uTime;":"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(i==="solid"?"vK=aK;":i==="land"?"vL=aL;":"")+(t.flag?"{float q=uTime*5.+position.x*2.+position.z*2.;transformed+=vec3(sin(q),.35*sin(q*1.7),cos(q*.9))*aW*.05;}":"")).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vW=(modelMatrix*q).xyz;}`),o=o.replace("#include <common>",`#include <common>
`+bs+qv+sa+Nc+a+"precision highp sampler2DArray;uniform sampler2DArray uTA;uniform float uTime,uRain;float gR,gH=0.,gK=0.,gE=0.;").replace("void main() {","void main() {gR=roughness;").replace("#include <color_fragment>",`#include <color_fragment>
{`+Yv[i]+"}").replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(gK>0.)normal=bmp(normal,-vViewPosition,gH,1.);`).replace("#include <opaque_fragment>",(t.flag?`outgoingLight+=diffuseColor.rgb*uSunC*.4*(1.-.7*uRain);
`:"")+`#include <opaque_fragment>
gl_FragColor.rgb=air(gl_FragColor.rgb,vW);`),i==="solid"&&(o=o.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vColor.rgb*gE*(1.3+3.*uDark+1.6*uRain+1.1*uNight);")),s.vertexShader=r,s.fragmentShader=o},n.customProgramCacheKey=()=>i+(e?"p":"")+(t.flag?"f":""),n}function ln(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Ao(s);return n&&(r.colorSpace=on),r.anisotropy=4,r}function Zp(i,t,e=.4){return new De({uniforms:{...ne,t:{value:i},sw:{value:t},cut:{value:e}},side:He,alphaToCoverage:!0,blending:Fl,blendSrc:Vo,blendDst:Go,blendSrcAlpha:Go,blendDstAlpha:Vo,vertexShader:"attribute vec3 aT;uniform float uTime,sw,uYaw;varying vec2 vU;varying vec3 vW,vT;void main(){vU=uv;vT=aT;vec4 p=instanceMatrix*vec4(position,1.);float a=uTime*1.5+instanceMatrix[3].x*.4+instanceMatrix[3].z;p.x+=sw*uv.y*uv.y*(sin(a)+.4*sin(a*2.7+uv.y*3.));float dx=p.x-instanceMatrix[3].x;p.x-=dx*(1.-cos(uYaw));p.z+=dx*sin(uYaw);vW=(modelMatrix*p).xyz;gl_Position=projectionMatrix*viewMatrix*modelMatrix*p;}",fragmentShader:`uniform sampler2D t;uniform vec3 uPic;uniform float cut,uRain,sw;varying vec2 vU;varying vec3 vW,vT;${sa}${Nc}void main(){vec4 c=texture2D(t,vU);float a=c.a;a=clamp((a-cut)/max(fwidth(a),.0001)+.5,0.,1.);if(a<.02)discard;vec3 q=c.rgb*vT*uPic*1.75*(1.-uDark*.8);float lu=dot(c.rgb,vec3(.33));if(uDry>.5&&sw<.06&&cut<.35)q=lu*vec3(2.1,1.62,.78)*vT*uPic*1.5;float s2=snow(vW.x);q=mix(q,vec3(.80,.87,.97)*uPic*(.55+1.6*lu),s2*smoothstep(.035,.16,lu+vU.y*.03)*(sw>.08?.92:.8));q+=c.rgb*beam(vW)*2.4;gl_FragColor=vec4(air(q,vW),a);${ni}
}`})}function Uc(i,t){return i.wrapS=fs,new De({uniforms:{...ne,t:{value:i},off:{value:0},rep:{value:t.rep},lo:{value:t.lo},hi:{value:t.hi},gain:{value:t.gain||1.6},lit:{value:t.lit||0}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:bs+`uniform sampler2D t;uniform float off,rep,lo,hi,gain,uRain,uNight,lit,uTime;uniform vec3 uPic,uHaze;varying vec2 vU;void main(){vec4 c=texture2D(t,vec2(vU.x*rep+off,vU.y));float f=mix(lo,hi,smoothstep(.05,.85,vU.y));f=clamp(f+uRain*(.42+.35*lo),0.,1.);vec3 q=mix(c.rgb*uPic*gain,uHaze*mix(vec3(.72,.86,1.06),vec3(1.),uRain),f);if(uNight*lit>.5){vec2 s=vec2((vU.x*rep+off)*330.,vU.y*78.);vec2 i=floor(s);float h=h21(i),cl=smoothstep(.55,.75,vn(i*vec2(.06,.13)+2.));q+=vec3(1.,.66,.28)*step(.80,h)*cl*smoothstep(.55,.15,vU.y)*smoothstep(.34,.05,length(fract(s)-.5))*1.6*(.8+.2*sin(uTime*2.+h*90.));}gl_FragColor=vec4(q,smoothstep(.02,.98,c.a));${ni}
}`})}function Jp(i){return i.wrapS=wr,new De({uniforms:{...ne,t:{value:i},off:{value:0}},depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:bs+`uniform sampler2D t;uniform float off,uRain,uSkyT,uTime,uNight;uniform vec3 uHaze,uSunC;varying vec2 vU;void main(){vec3 c=texture2D(t,vec2(vU.x*.62+off,vU.y)).rgb;c=c*c*.55+c*.75;c*=1.25;vec2 p=vec2(vU.x*5.+uTime*.01,vU.y*9.);float n=fb(p+fb(p*1.7));vec3 g=mix(vec3(.30,.34,.38),vec3(.62,.67,.71),n);c=mix(c,g,uRain);if(uNight>.5){vec2 s=vec2(vU.x*420.+off*300.,vU.y*105.);vec2 i=floor(s);float h=h21(i);float st=step(.965,h)*smoothstep(.32,.0,length(fract(s)-.5+.3*vec2(h21(i+3.)-.5,h21(i+7.)-.5)))*(.45+.55*sin(uTime*(1.+3.*h21(i+9.))+h*60.));c=mix(vec3(.030,.052,.115),vec3(.007,.014,.042),smoothstep(.2,.75,vU.y));vec2 mo=(vec2(vU.x,vU.y*.25)-vec2(.655,.158))*60000./1000.;float md=length(mo);c+=vec3(.9,.93,1.)*(smoothstep(.62,.57,md)*(1.1-.35*vn(mo*4.+3.))*2.2+.16*exp(-md*1.1)+.05*exp(-md*.28));c+=vec3(.8,.88,1.)*st*1.3*(.3+.9*h21(i+5.));float mw=fb(vec2(vU.x*22.+vU.y*9.,vU.y*7.));c+=vec3(.05,.055,.085)*smoothstep(.45,.9,mw)*smoothstep(.22,.0,abs(vU.y-.55-.5*(vU.x-.5)));}
c=mix(c,uHaze*1.05,smoothstep(.55,.0,vU.y)*.5);gl_FragColor=vec4(c,1.);${ni}
}`})}var Ne=(...i)=>new N(...i),Fc=new Nt,lt=class{constructor(){this.p=[],this.n=[],this.c=[],this.k=[],this.i=[],this.w=[],this.m=new Xt,this.st=[]}push(t){return this.st.push(this.m.clone()),this.m.multiply(t),this}pop(){return this.m=this.st.pop(),this}at(t,e,n,s=0,r=0,o=0,a=1){return this.push(new Xt().compose(Ne(t,e,n),new ti().setFromEuler(new pi(r,s,o,"YXZ")),typeof a=="number"?Ne(a,a,a):Ne(...a)))}add(t,e,n,s,r=0,o,a,c){let l=this.p.length/3,u=new Vt().getNormalMatrix(this.m),h=Ne(),f=this.m.determinant()<0;Fc.set(s);for(let d=0;d<t.length;d++){h.copy(t[d]).applyMatrix4(this.m),this.p.push(h.x,h.y,h.z),h.copy(e[d]).applyMatrix3(u).normalize(),this.n.push(h.x,h.y,h.z);let p=a?a(t[d],d):1;this.c.push(Fc.r*p,Fc.g*p,Fc.b*p);let x=o?o[d]:[t[d].x+t[d].z,t[d].y];this.k.push(x[0],x[1],r),this.w.push(c?c[d]:0)}for(let d=0;d<n.length;d+=3)f?this.i.push(l+n[d],l+n[d+2],l+n[d+1]):this.i.push(l+n[d],l+n[d+1],l+n[d+2]);return this}box(t,e,n,s,r,o,a,c=0,l={}){let u=[],h=[],f=[],d=[],p=l.t??1,x=l.tz??p,m=s/2,g=o/2,v=l.sh||0,S=(b,C,A,P,U,L,F)=>{let B=u.length;u.push(b,C,A,P),h.push(U,U,U,U),d.push([0,e],[L,e],[L,e+F],[0,e+F]),f.push(B,B+1,B+2,B,B+2,B+3)},y=(b,C,A)=>Ne(t+b*m*(C?p:1),e+(C?r:0),n+A*g*(C?x:1)+(C?v:0)),E=Math.atan2(m*(1-p),r),M=Math.atan2(g*(1-x),r);S(y(-1,0,1),y(1,0,1),y(1,1,1),y(-1,1,1),Ne(0,Math.sin(M),Math.cos(M)),s,r),S(y(1,0,-1),y(-1,0,-1),y(-1,1,-1),y(1,1,-1),Ne(0,Math.sin(M),-Math.cos(M)),s,r),S(y(1,0,1),y(1,0,-1),y(1,1,-1),y(1,1,1),Ne(Math.cos(E),Math.sin(E),0),o,r),S(y(-1,0,-1),y(-1,0,1),y(-1,1,1),y(-1,1,-1),Ne(-Math.cos(E),Math.sin(E),0),o,r);let _=u.length;return S(y(-1,1,1),y(1,1,1),y(1,1,-1),y(-1,1,-1),Ne(0,1,0),s,o),l.nb||S(y(-1,0,-1),y(1,0,-1),y(1,0,1),y(-1,0,1),Ne(0,-1,0),s,o),this.add(u,h,f,a,c,d,l.ao?(b=>b.y>e+.01?1:l.ao):null)}grid(t,e,n,s,r=0,o={}){let a=[],c=[],l=[],u=[];for(let f=0;f<=n;f++)for(let d=0;d<=e;d++){let p=d/e,x=f/n,m=t(p,x),g=Math.min(p+.001,1),v=Math.max(g-2*.001,0),S=Math.min(x+.001,1),y=Math.max(S-2*.001,0),E=t(g,x).clone().sub(t(v,x)).cross(t(p,S).clone().sub(t(p,y)));E.lengthSq()<1e-16&&E.set(0,1,0),E.normalize(),o.flip&&E.negate(),a.push(m.clone()),c.push(E),u.push(o.uv?o.uv(p,x):[p*(o.us||1),x*(o.vs||1)])}for(let f=0;f<n;f++)for(let d=0;d<e;d++){let p=f*(e+1)+d;o.flip?l.push(p,p+e+1,p+1,p+1,p+e+1,p+e+2):l.push(p,p+1,p+e+1,p+1,p+e+2,p+e+1)}return this.add(a,c,l,typeof s=="function"?"#fff":s,r,u,o.sh)}sweep(t,e,n,s=0,r={}){let o=new Lo(t.map(d=>Ne(d[0],d[1],d[2])),!1,"centripetal"),a=r.n||(t.length-1)*(r.d||4),c=r.up?Ne(...r.up):Ne(0,1,0),l=d=>{let p=d*(t.length-1),x=Math.min(p|0,t.length-2),m=p-x,g=m*m*(3-2*m),v=t[x],S=t[x+1];return[it(v[3],S[3],g),it(v[4]??v[3],S[4]??S[3],g),it(v[5]||2,S[5]||2,g)]},u=[],h=c.clone();for(let d=0;d<=a;d++){let p=d/a,x=o.getPoint(p),m=o.getTangent(p),g=m.clone().cross(h);g.lengthSq()<1e-6&&g.set(1,0,0),g.normalize();let v=g.clone().cross(m).normalize();r.fix||(h=v),u.push([x,g,v,l(p)])}let f=(d,p)=>{let x=p*a,m=Math.min(x|0,a-1),g=x-m,v=u[m],S=u[m+1],y=d*Math.PI*2,E=[0,1,2].map(F=>it(v[3][F],S[3][F],g)),M=2/E[2],_=Math.cos(y),b=Math.sin(y),C=Math.sign(_)*Math.abs(_)**M*E[0],A=Math.sign(b)*Math.abs(b)**M*E[1],P=v[0].clone().lerp(S[0],g),U=v[1].clone().lerp(S[1],g),L=v[2].clone().lerp(S[2],g);return P.addScaledVector(U,C).addScaledVector(L,A)};if(this.grid(f,e,a,n,s,{us:r.us||1,vs:r.vs||1,flip:!0,sh:r.sh}),!r.open)for(let d of[0,1]){let p=[],x=[],m=[],g=o.getTangent(d).multiplyScalar(d?1:-1);for(let S=0;S<e;S++)p.push(f(S/e,d)),x.push(g);p.push(o.getPoint(d)),x.push(g);for(let S=0;S<e;S++)d?m.push(e,(S+1)%e,S):m.push(e,S,(S+1)%e);if(p[0].clone().sub(p[e]).cross(p[1].clone().sub(p[e])).dot(g)*(d?-1:1)<0)for(let S=0;S<m.length;S+=3)[m[S+1],m[S+2]]=[m[S+2],m[S+1]];this.add(p,x,m,n,s)}return this}tube(t,e,n,s,r=0,o=8,a=n){return this.sweep([[...t,n],[...e,a]],o,s,r,{n:1,up:Math.abs(e[1]-t[1])>.9*Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])?[0,0,1]:[0,1,0]})}ball(t,e,n,s,r,o,a,c=0,l=12,u={}){return this.grid((h,f)=>{let d=f*Math.PI*(u.half?.5:1),p=h*Math.PI*2;return Ne(t+s*Math.sin(d)*Math.cos(p),e+r*Math.cos(d),n+o*Math.sin(d)*Math.sin(p))},l,Math.ceil(l*(u.half?.35:.6)),a,c,{sh:u.sh})}lathe(t,e,n,s=0,r={}){let o=(a,c)=>{let l=c*(t.length-1),u=Math.min(l|0,t.length-2),h=l-u,f=a*Math.PI*2,d=it(t[u][0],t[u+1][0],h);return Ne(d*Math.cos(f),it(t[u][1],t[u+1][1],h),d*Math.sin(f))};return this.grid(o,e,(t.length-1)*(r.d||1),n,s,{us:r.us||1,vs:r.vs||1,flip:!0})}quad(t,e,n,s,r,o=0,a,c,l){let u=Ne(...t),h=Ne(...e),f=Ne(...n),d=Ne(...s);return l=l?Ne(...l):h.clone().sub(u).cross(d.clone().sub(u)).normalize(),this.add([u,h,f,d],[l,l,l,l],[0,1,2,0,2,3],r,o,a||[[0,0],[1,0],[1,1],[0,1]],null,c)}geo(t=!1){let e=new ve,n=(s,r,o)=>e.setAttribute(s,new Kt(r,o));if(n("position",this.p,3),n("normal",this.n,3),n("color",this.c,3),t){let s=[];for(let r=0;r<this.k.length;r+=3)s.push(this.k[r],this.k[r+1]);n("uv",s,2),n("aW",this.w,1)}else n("aK",this.k,3);return e.setIndex(this.i),e}},Oc=(i,t,e,n,s)=>{let r=Ne(...i),o=Ne(...t),a=o.clone().sub(r),c=Math.min(a.length(),e+n-.001);a.normalize();let l=(e*e-n*n+c*c)/(2*c),u=Math.sqrt(Math.max(0,e*e-l*l)),h=Ne(...s);h.addScaledVector(a,-h.dot(a)).normalize();let f=r.addScaledVector(a,l).addScaledVector(h,u);return[f.x,f.y,f.z]};var cn=(...i)=>new N(...i),Zt=(i,t,e=!0)=>{let n=new Lt(i.geo(),t);return n.castShadow=e,n.receiveShadow=!0,n},Ss={paint:"#e2572b",cream:"#f3e6c8",jacket:"#2f5d50",jean:"#33415c",skin:"#b9794f"};function jp(){return{paint:ye("plain",{clearcoat:1,clearcoatRoughness:.04,roughness:.35,envMapIntensity:1.1}),chrome:ye("plain",{metalness:1,roughness:.12,envMapIntensity:1.3}),dark:ye("plain",{roughness:.55}),rubber:ye("plain",{roughness:.93}),glass:ye("plain",{roughness:.03,metalness:.2,envMapIntensity:1.5}),solid:ye("solid")}}function Kp(i){let t=new he,e=new lt,n=new lt,s=(r,o,a,c,l)=>(u,h)=>{let f=u*Math.PI*2,d=h*Math.PI*2;return cn(r*a*Math.sin(d),(o+r*Math.cos(d))*Math.cos(f),(o+r*Math.cos(d))*Math.sin(f))};e.grid(s(.055,.19,.95),36,12,"#1b1b1d",0,{flip:!0});for(let r=0;r<44;r++)e.at(0,0,0,0,r/44*Math.PI*2),e.box(r%2?.016:-.016,.241,0,.034,.007,.012,"#111113"),e.pop();n.grid(s(.012,.142,3.4),36,8,"#cfd3d6",0,{flip:!0});for(let r=0;r<5;r++)n.at(0,0,0,0,r/5*Math.PI*2),n.sweep([[0,.02,0,.032,.016],[0,.08,0,.022,.014],[0,.14,0,.03,.016]],8,"#d8dbde",0,{up:[0,0,1]}),n.pop();return n.sweep([[-.06,0,0,.035],[-.045,0,0,.045],[.045,0,0,.045],[.06,0,0,.035]],14,"#b9bec2"),n.sweep([[.05,0,0,.09],[.056,0,0,.09]],20,"#8f9498"),t.add(Zt(e,i.rubber),Zt(n,i.chrome)),t}function qu(i,t=Ss.paint,e=!0){let n=new he,s=new lt,r=new lt,o=new lt,a=new lt,c=Ss.cream;s.sweep([[0,.4,.12,.1,.1,2.4],[0,.47,.22,.165,.2,2.6],[0,.5,.42,.185,.225,2.5],[0,.52,.64,.18,.205,2.4],[0,.56,.82,.135,.14,2.3],[0,.6,.92,.06,.06,2]],28,t,0,{d:5});for(let S of[-1,1]){s.sweep([[S*.15,.42,.22,.03,.06],[S*.185,.42,.36,.055,.135,2.3],[S*.19,.43,.54,.062,.15,2.3],[S*.17,.47,.74,.045,.1,2.2],[S*.12,.52,.9,.015,.03]],18,t,0,{d:5}),r.sweep([[S*.225,.44,.3,.006],[S*.25,.45,.44,.007],[S*.25,.46,.58,.007],[S*.215,.49,.76,.006]],6,"#e4e6e8");for(let y=0;y<4;y++)o.box(S*.243,.355+y*.022,.52,.02,.008,.12,"#1c1c1e")}s.sweep([[0,.285,.22,.17,.035,3.5],[0,.27,.02,.185,.03,3.5],[0,.275,-.2,.19,.032,3.5],[0,.33,-.31,.19,.03,3.2]],24,t,0,{d:4});for(let S=-3;S<=3;S++)o.box(S*.045,.3,-.01,.022,.012,.36,"#232326");let l=(S,y)=>{let E=S*2-1,M=it(.2,.245,Math.sin(y*2.6))*(y>.86?Math.sqrt(1-((y-.86)/.14)**2*.75):1),_=it(.3,.96,y),b=-.3-.1*y-.05*Math.sin(y*3)+.105*E*E*(1-.25*y);return cn(E*M,_,b)};s.grid(l,24,22,t,0,{}),s.grid((S,y)=>l(S,y).add(cn(0,0,.012)),24,22,c,0,{flip:!0});let u=[];for(let S=0;S<=26;S++){let y=S/26,E=y<.4?[0,y/.4]:y<.6?[(y-.4)/.2,1]:[1,1-(y-.6)/.4],M=l(E[0],E[1]);u.push([M.x,M.y,M.z+.006,.0085])}r.sweep(u,6,"#e8eaec",0,{n:60}),s.sweep([[0,.34,-.37,.045,.05],[0,.55,-.43,.058,.052],[0,.8,-.45,.055,.045],[0,.96,-.42,.05,.045]],16,t,0,{up:[0,0,1]}),r.sweep([[0,.62,-.485,.022,.008],[0,.7,-.497,.03,.01],[0,.78,-.495,.022,.008]],10,"#e8eaec",0,{up:[0,0,1]});let h=new he;h.position.set(0,.93,-.42);let f=new lt,d=new lt,p=new lt,x=new lt;f.sweep([[0,.06,.1,.05,.03,2.4],[0,.085,.02,.1,.062,2.5],[0,.09,-.08,.098,.075,2.4],[0,.085,-.15,.082,.082,2]],22,t,0,{d:4}),d.grid((S,y)=>{let E=y*Math.PI*2,M=S*Math.PI*2,_=.078+.009*Math.cos(E);return cn(_*Math.cos(M),.083+_*Math.sin(M),-.158+.012*Math.sin(E))},28,8,"#eef0f2"),x.grid((S,y)=>{let E=S*Math.PI*2,M=.074*y;return cn(M*Math.cos(E),.083+M*Math.sin(E),-.152-.02*(1-y*y))},24,5,"#fff2cf",5);for(let S of[-1,1])d.sweep([[S*.08,.09,0,.013],[S*.2,.1,.035,.012],[S*.27,.095,.085,.012]],10,"#d8dbde"),p.sweep([[S*.255,.096,.072,.018],[S*.33,.09,.125,.019],[S*.365,.088,.15,.016]],12,"#1d1d20"),d.sweep([[S*.25,.095,.045,.006],[S*.32,.09,.075,.005],[S*.36,.088,.105,.006]],6,"#c9cdd0"),d.sweep([[S*.2,.1,.03,.006],[S*.23,.2,.02,.005],[S*.265,.255,.02,.005]],8,"#dfe2e4",0,{up:[0,0,1]}),p.at(S*.285,.275,.012,-S*.18),p.sweep([[0,0,-.018,.03],[0,0,-.008,.062,.047],[0,0,.012,.066,.05]],18,"#1b1b1e"),p.pop(),d.at(S*.285,.275,.012,-S*.18),d.grid((y,E)=>cn(.06*E*Math.cos(y*6.2832),.045*E*Math.sin(y*6.2832),.0135),20,2,"#dfe8f0"),d.pop(),x.ball(S*.12,.075,-.1,.022,.018,.03,"#ff9a2a",5,8);x.at(0,.135,.03,0,-.9),x.box(0,0,0,.1,.008,.07,"#e9efe6",5),x.pop(),f.grid((S,y)=>{let E=it(-1.25,1.75,S),M=(y-.5)*Math.PI,_=.262+.035*Math.cos(M);return cn(.078*Math.sin(M)*(1-.18*Math.abs(S-.5)),-.69+_*Math.cos(E),-.13-_*Math.sin(E)*1.02)},26,12,t,0,{flip:!0}),d.sweep([[.07,-.69,-.13,.018],[.075,-.52,-.1,.02],[.045,-.36,-.045,.022]],10,"#b5babd",0,{up:[0,0,1]}),d.sweep([[-.07,-.69,-.13,.018],[-.075,-.52,-.1,.02],[-.045,-.36,-.045,.022]],10,"#b5babd",0,{up:[0,0,1]}),h.add(Zt(f,i.paint),Zt(d,i.chrome),Zt(p,i.dark),Zt(x,i.solid,!1));let m=Kp(i);m.position.set(0,-.69,-.13),h.add(m);let g=Kp(i);g.position.set(0,.24,.62),o.sweep([[0,.715,.1,.09,.02,2.6],[0,.735,.18,.125,.042,2.8],[0,.735,.36,.14,.05,2.8],[0,.755,.5,.135,.05,2.8],[0,.77,.62,.09,.028,2.6]],22,"#3a2418",0,{d:5}),r.sweep([[-.13,.7,.16,.006],[-.15,.7,.36,.006],[-.14,.715,.55,.006]],6,"#e4e6e8"),r.sweep([[.13,.7,.16,.006],[.15,.7,.36,.006],[.14,.715,.55,.006]],6,"#e4e6e8"),r.sweep([[.13,.24,.36,.022],[.17,.22,.52,.045],[.18,.235,.74,.055],[.18,.25,.9,.045],[.18,.252,.93,.02]],14,"#aab0b4"),o.tube([.18,.252,.925],[.18,.254,.95],.022,"#0c0c0c");for(let S of[-1,1])r.sweep([[S*.1,.7,.58,.008],[S*.13,.8,.66,.008],[S*.13,.8,1,.008],[S*.07,.6,.84,.008]],8,"#cfd3d6");r.tube([-.13,.8,.72],[.13,.8,.72],.007,"#cfd3d6"),r.tube([-.13,.8,.98],[.13,.8,.98],.007,"#cfd3d6"),a.sweep([[0,.565,.925,.055,.03],[0,.565,.955,.05,.027]],16,"#ff2a18",5);for(let S of[-1,1])a.ball(S*.1,.53,.9,.022,.02,.02,"#ff9a2a",5,8);o.sweep([[0,.38,.84,.11,.02],[0,.28,.93,.1,.016],[0,.2,.965,.09,.01]],12,"#1d1d20"),n.add(Zt(s,i.paint),Zt(r,i.chrome),Zt(o,i.dark),Zt(a,i.solid,!1),h,g);let v=new Lt(new ze(.19,.075),ye("plain",{vertexColors:!1,map:ln(256,100,(S,y,E)=>{S.fillStyle="#f6f4ea",S.fillRect(0,0,y,E),S.strokeStyle="#222",S.lineWidth=6,S.strokeRect(5,5,y-10,E-10),S.fillStyle="#1a1a1a",S.font="bold 56px Arial",S.textAlign="center",S.fillText("HP 00 23",y/2,70)})}));return v.position.set(0,.4,.955),v.rotation.x=-.25,n.add(v),e&&n.add(Yu(i)),n.userData={st:h,fw:m,rw:g},n}function Yu(i){let t=new he;t.name="crate";let e=new lt,n=new lt,s=.42,r=.24,o=.36,a=.81,c=.85;for(let u=0;u<3;u++){let h=a+.015+u*.08;for(let f of[-1,1])e.at(f*s/2,h,c,f*Math.PI/2),e.box(0,0,0,o,.066,.013,"#c49358",2),e.pop(),e.at(0,h,c+f*o/2,f>0?0:Math.PI),e.box(0,0,0,s,.066,.013,"#cda063",2),e.pop()}for(let u of[-1,1])for(let h of[-1,1])e.box(u*(s/2-.012),a,c+h*(o/2-.012),.026,r+.012,.026,"#8d6236",2);e.box(0,a,c,s,.012,o,"#8d6236",2);let l=0;for(let u=0;u<5;u++)for(let h=0;h<4;h++){let f=(u-2)*.076+h%2*.03-.015,d=c+(h-1.5)*.078,p=a+r-.028+.03*Math.sin(u*2.1+h*1.7),x=["#c81f22","#d8352a","#b51a20","#dd5a30"][l++%4];n.ball(f,p,d,.042,.038,.042,x,0,12,{sh:m=>m.y>p+.03?.7:1}),n.tube([f,p+.03,d],[f+.006,p+.052,d],.003,"#4b2f18")}for(let u of[-1,1])e.sweep([[u*.11,a-.01,c-o/2-.012,.006],[u*.11,a+r*.6,c-o/2-.016,.006],[u*.11,a+r+.03,c-o*.3,.006],[u*.11,a+r+.035,c+o*.3,.006],[u*.11,a+r*.6,c+o/2+.016,.006],[u*.11,a-.01,c+o/2+.012,.006]],6,"#d9c79a",7,{vs:14,up:[1,0,0]});return t.add(Zt(e,i.solid),Zt(n,ye("plain",{roughness:.28}))),t}var $v=(i,t,e)=>{i.fillStyle="#8f1d2c",i.fillRect(0,0,t,e);let n=["#f2c230","#2e8b57","#f4efe2","#e0602a","#2b5fa8"];for(let s=0;s<16;s++){let r=s*t/16;i.fillStyle=n[s%5],i.beginPath(),i.moveTo(r,e*.5),i.lineTo(r+t/32,e*.14),i.lineTo(r+t/16,e*.5),i.lineTo(r+t/32,e*.86),i.fill(),i.fillStyle=n[(s+2)%5],i.beginPath(),i.moveTo(r+t/64,e*.5),i.lineTo(r+t/32,e*.32),i.lineTo(r+t*3/64,e*.5),i.lineTo(r+t/32,e*.68),i.fill()}i.fillStyle="#f2c230",i.fillRect(0,0,t,e*.07),i.fillRect(0,e*.93,t,e*.07)};function ws(i,t={}){let e=new he,n=ye("solid"),s=new lt,r=t.jacket||Ss.jacket,o=t.skin||Ss.skin,a=(M,_)=>.84+.16*Math.sin(M.y*46+M.x*19+Math.sin(M.z*23)*2);s.sweep([[0,.8,.36,.135,.1,2.3],[0,.88,.32,.16,.125,2.4],[0,1.02,.27,.158,.115,2.4],[0,1.17,.215,.18,.122,2.4],[0,1.31,.165,.185,.108,2.3],[0,1.4,.135,.1,.08,2],[0,1.44,.125,.062,.062,2]],26,r,7,{d:5,up:[0,0,1],us:.7,vs:.6,sh:a}),s.sweep([[0,.845,.33,.168,.13,2.4],[0,.885,.315,.17,.135,2.4]],24,"#23262b",7,{up:[0,0,1],us:.6,vs:.05});for(let M of[-1,1])s.sweep([[M*.1,1.385,.2,.02,.008],[M*.115,1.35,.055,.022,.008],[M*.12,1.18,.095,.022,.008],[M*.14,1,.17,.02,.008],[M*.14,.98,.32,.02,.008]],8,"#7a4a24",7,{us:.1,vs:.6});s.sweep([[0,.98,.415,.12,.05,3],[0,1.02,.42,.135,.075,3],[0,1.2,.36,.135,.08,3],[0,1.31,.31,.11,.05,2.6]],20,"#9a5f2c",7,{up:[0,0,1],us:.6,vs:.5}),s.box(0,1.06,.485,.17,.1,.03,"#7a4a24",7);let c=M=>{let _=[M*.085,.82,.3],b=t.foot||[.135,.375,-.09],C=[M*b[0],b[1],b[2]],A=Oc(_,C,.4,.42,t.knee?[M*t.knee[0],t.knee[1],t.knee[2]]:[M*.25,.6,-1]);s.sweep([[..._,.088,.088],[it(_[0],A[0],.5),it(_[1],A[1],.5)+.005,it(_[2],A[2],.5),.08],[A[0],A[1],A[2]+.02,.064],[A[0],A[1]-.035,A[2]-.002,.062],[it(C[0],A[0],.5),it(C[1],A[1],.5),it(C[2],A[2],.5)+.012,.06],[C[0],C[1],C[2],.05]],16,Ss.jean,7,{d:4,us:.4,vs:.9,sh:a}),s.at(0,C[1]-.375,C[2]+.09),s.sweep([[C[0],.36,-.085,.048,.05],[C[0],.345,-.1,.05,.045],[C[0],.335,-.17,.046,.036],[C[0],.325,-.245,.036,.024]],14,"#7b3f1e",0,{d:4}),s.box(C[0],.297,-.15,.096,.024,.25,"#2a1a12",0,{t:.96}),s.sweep([[C[0],.385,-.082,.055],[C[0],.41,-.08,.053]],14,"#d8c9a0",7,{up:[0,0,1]}),s.pop()};t.nolegs||(c(-1),c(1)),e.add(Zt(s,n));let l=M=>{let _=new lt,b=[M*.175,1.335,.155],C=t.hand||[.325,1.035,-.275],A=[M*C[0],C[1],C[2]],P=Oc(b,A,.29,.285,[M*.8,-.75,.25]);_.sweep([[M*.13,1.35,.155,.07],[...b,.074],[it(b[0],P[0],.55),it(b[1],P[1],.55),it(b[2],P[2],.55),.058],[...P,.052],[it(P[0],A[0],.5),it(P[1],A[1],.5),it(P[2],A[2],.5),.047],[it(P[0],A[0],.86),it(P[1],A[1],.86),it(P[2],A[2],.86),.04]],14,r,7,{d:4,us:.35,vs:.9,sh:a}),_.sweep([[it(P[0],A[0],.84),it(P[1],A[1],.84),it(P[2],A[2],.84),.043],[it(P[0],A[0],.9),it(P[1],A[1],.9),it(P[2],A[2],.9),.043]],12,"#d8c9a0",7),_.sweep([[it(P[0],A[0],.88),it(P[1],A[1],.88),it(P[2],A[2],.88),.03,.034],[A[0],A[1]+.004,A[2]+.012,.036,.042],[A[0]+M*.004,A[1]-.004,A[2]-.032,.034,.036]],12,"#5b3a22",0,{d:4});for(let U=0;U<4;U++){let L=A[0]+M*(-.03+U*.021),F=A[2]-.045+U*.009;_.sweep([[L,A[1]+.022,F+.012,.0115],[L,A[1]+.012,F-.02,.0115],[L,A[1]-.018,F-.02,.0105]],7,"#5b3a22")}return Zt(_,n)};e.add(l(-1),l(1));let u=new he;u.position.set(0,1.46,.115);let h=new lt,f=new lt,d=new lt,p=t.helmet||"#f3e6c8";h.sweep([[0,-.05,0,.052],[0,.03,-.005,.05]],12,o,0,{up:[0,0,1]}),h.ball(0,.115,-.028,.088,.112,.1,o,0,22),h.sweep([[0,.135,-.125,.01],[0,.112,-.142,.014],[0,.1,-.132,.015]],8,o,0,{up:[0,0,1]}),h.sweep([[-.026,.063,-.119,.004],[0,.058,-.126,.007],[.026,.063,-.119,.004]],8,"#8c4a3a");for(let M of[-1,1])h.ball(M*.033,.137,-.115,.0125,.01,.008,"#f7f4ee",0,8),h.ball(M*.033,.137,-.121,.0062,.0066,.005,"#1e120c",0,8),h.sweep([[M*.018,.158,-.122,.0035],[M*.034,.163,-.119,.0045],[M*.052,.156,-.108,.003]],6,"#1d130e");f.grid((M,_)=>{let b=(M-.5)*Math.PI*2,C=Math.max(0,Math.cos(b)),A=_*it(2.02,1.33,be(.25,.75,C)),P=.142;return cn(Math.sin(b)*Math.sin(A)*P*.93,.135+Math.cos(A)*P*1,.012-Math.cos(b)*Math.sin(A)*P*1.08)},40,20,p,0,{});let x=[];for(let M=0;M<=40;M++){let _=M/40,b=(_-.5)*Math.PI*2,C=Math.max(0,Math.cos(b)),A=it(2.02,1.33,be(.25,.75,C)),P=.143;x.push([Math.sin(b)*Math.sin(A)*P*.93,.135+Math.cos(A)*P,.012-Math.cos(b)*Math.sin(A)*P*1.08,.006])}h.sweep(x,6,"#3a2418",0,{n:80}),d.grid((M,_)=>{let b=(M-.5)*1.9,C=Math.sin(b)*.104,A=-.03-Math.cos(b)*.108,P=.185+(_-.5)*.052*(1-.35*Math.abs(M-.5)**2*4);return cn(C,P+.03,A-.03)},18,5,"#1c2a30",0,{flip:!0}),h.sweep([[-.1,.215,-.05,.012],[-.135,.205,.03,.01],[-.09,.2,.14,.01],[0,.2,.168,.01],[.09,.2,.14,.01],[.135,.205,.03,.01],[.1,.215,-.05,.012]],8,"#5a3218",7,{us:.1,vs:.5});let m=new Lt(new ve,ye("plain",{vertexColors:!1,roughness:.8,map:ln(1024,96,$v)}));{let M=new lt;M.grid((_,b)=>{let C=(_-.5)*Math.PI*2,A=it(1.18,.93,b),P=.1445;return cn(Math.sin(C)*Math.sin(A)*P*.93,.135+Math.cos(A)*P,.012-Math.cos(C)*Math.sin(A)*P*1.08)},48,3,"#fff",0,{flip:!0}),m.geometry=M.geo(!0)}u.add(Zt(h,i.dark),Zt(f,i.paint),Zt(d,i.glass),m),e.add(u);let g=new lt;g.grid((M,_)=>{let b=M*Math.PI*2,C=_*Math.PI*2,A=.03+.006*Math.sin(b*5);return cn((.075+A*Math.cos(C))*Math.cos(b),1.44+A*1.2*Math.sin(C)+.012*Math.sin(b),.118+(.08+A*Math.cos(C))*Math.sin(b))},28,10,"#d8a02c",7,{us:.6,vs:.2,flip:!0}),e.add(Zt(g,n));let v=14,S=new ze(1,1,3,v),y=ye("plain",{vertexColors:!1,side:He,roughness:.9,map:ln(64,512,(M,_,b)=>{M.fillStyle="#d8a02c",M.fillRect(0,0,_,b),M.fillStyle="#8f1d2c";for(let C of[20,60,420,450,480])M.fillRect(0,C,_,14);M.fillStyle="#f4efe2",M.fillRect(0,40,_,6),M.fillRect(0,436,_,6)})}),E=new Lt(S,y);return E.castShadow=!0,E.frustumCulled=!1,e.add(E),e.userData={head:u,scarf(M,_){let b=S.attributes.position,C=te(_/14);for(let A=0;A<=v;A++){let P=A/v,U=.62*P;for(let L=0;L<4;L++){let F=(L/3-.5)*.1*(1+.25*P),B=P*(.05+.05*C);b.setXYZ(A*4+L,.05+F*.8+Math.sin(M*9-P*6)*B*.9,1.43-U*it(.92,.16,C)+Math.sin(M*13-P*8+L*.5)*B*.8,.2+U*it(.12,.95,C)+F*.25)}}b.needsUpdate=!0,S.computeVertexNormals()}},e.userData.scarf(0,0),e}function Bc(i,t,e,n,s=.03){let r=new he,o=new lt,a=new lt,c=(u,h,f)=>(d,p)=>{let x=d*6.28319,m=p*6.28319;return cn(u*f*Math.sin(m),(h+u*Math.cos(m))*Math.cos(x),(h+u*Math.cos(m))*Math.sin(x))};if(o.grid(c(e,t-e,.95),40,12,"#1a1a1c",0,{flip:!0}),e>.03)for(let u=0;u<46;u++)o.at(0,0,0,0,u/46*6.28319),o.box(u%2?e*.35:-e*.35,t-.006,0,e*.7,.01,.014,"#101012"),o.pop();let l=t-e*2;a.grid(c(.008,l+.004,s/.008),40,8,"#d4d7da",0,{flip:!0});for(let u=0;u<n;u++){let h=u/n*6.28319,f=h+(u%4<2?.28:-.28),d=u%2?.035:-.035;a.tube([d,.03*Math.cos(h),.03*Math.sin(h)],[0,l*Math.cos(f),l*Math.sin(f)],e>.03?.0028:.0018,"#dfe2e4",0,4)}return a.sweep([[-.06,0,0,.018],[-.045,0,0,.036],[.045,0,0,.036],[.06,0,0,.018]],14,"#b9bec2"),e>.03&&a.sweep([[.05,0,0,.085],[.056,0,0,.085]],22,"#9aa0a4"),r.add(Zt(o,i.rubber),Zt(a,i.chrome)),r}var kc=(i,t,e,n,s,r,o,a)=>i.grid((c,l)=>{let u=it(r,o,c),h=(l-.5)*Math.PI,f=n+s*.35*Math.cos(h);return cn(s*Math.sin(h),t+f*Math.cos(u),e-f*Math.sin(u))},26,10,a,0,{flip:!0}),Zv=()=>new Lt(new ze(.19,.075),ye("plain",{vertexColors:!1,map:ln(256,100,(i,t,e)=>{i.fillStyle="#f6f4ea",i.fillRect(0,0,t,e),i.strokeStyle="#222",i.lineWidth=6,i.strokeRect(5,5,t-10,e-10),i.fillStyle="#1a1a1a",i.font="bold 56px Arial",i.textAlign="center",i.fillText("HP 00 23",t/2,70)})}));function $u(i,t="#1f4a3a",e=!0){let n=new he,s=new lt,r=new lt,o=new lt,a=new lt,c=Ss.cream;s.sweep([[0,.845,-.33,.05,.045,2.2],[0,.885,-.25,.12,.09,2.4],[0,.895,-.1,.15,.108,2.4],[0,.875,.06,.13,.095,2.3],[0,.835,.18,.085,.06,2.2],[0,.815,.23,.05,.03,2]],30,t,0,{d:5});for(let v of[-1,1])s.sweep([[v*.146,.875,-.2,.004,.02],[v*.151,.88,-.1,.008,.036],[v*.138,.865,.04,.006,.028],[v*.11,.845,.12,.003,.012]],12,c,0,{d:4}),s.sweep([[v*.1,.62,.2,.02,.05],[v*.125,.62,.3,.035,.105,2.4],[v*.125,.625,.42,.035,.105,2.4],[v*.1,.64,.52,.015,.04]],18,t,0,{d:4});r.sweep([[0,.99,-.12,.034],[0,1.005,-.12,.03]],14,"#dfe2e4",0,{up:[0,0,1]}),r.sweep([[0,.27,.02,.09,.1,2.6],[0,.36,.03,.115,.17,2.8],[0,.46,.04,.11,.16,2.8],[0,.52,.02,.09,.1,2.6]],22,"#8f9498",0,{up:[0,0,1]});for(let v of[-1,1])r.sweep([[v*.1,.38,.02,.115],[v*.135,.38,.02,.112],[v*.15,.38,.02,.08],[v*.153,.38,.02,.01]],24,"#c6cacd"),r.sweep([[v*.1,.42,.17,.07],[v*.13,.42,.17,.068],[v*.142,.42,.17,.03]],20,"#b4b9bd");for(let v=0;v<9;v++)o.at(0,.52+v*.026,-.045,0,-.12),o.box(0,0,0,v>6?.21:.23,.009,v>6?.21:.235,v>6?"#8d9296":"#3b3d40"),o.pop();o.at(0,.52,-.04,0,-.12),o.box(0,0,0,.15,.25,.16,"#2c2e31"),o.pop(),r.tube([.105,.44,-.05],[.09,.72,-.075],.012,"#dfe2e4"),o.sweep([[-.07,.66,.1,.035],[-.1,.66,.17,.05],[-.1,.66,.24,.05]],12,"#26282b");let l=(v,S,y=.017)=>o.tube(v,S,y,"#17181a",0,8);l([0,.94,-.38],[0,.3,-.2],.02),l([0,.3,-.2],[0,.24,.16],.02),l([0,.84,-.34],[0,.78,.26],.022);for(let v of[-1,1])l([v*.03,.24,.14],[v*.1,.31,.66]),l([v*.06,.78,.24],[v*.1,.76,.9],.014),l([v*.05,.26,.12],[v*.07,.78,.26]),r.tube([v*.125,.33,.64],[v*.12,.74,.52],.026,"#cfd3d6",0,10),o.tube([v*.125,.4,.625],[v*.121,.62,.555],.034,"#1b1b1d",0,10),o.tube([v*.08,.3,.06],[v*.24,.3,.06],.012,"#1b1b1d",0,8);o.sweep([[0,.8,.17,.075,.03,2.6],[0,.8,.26,.14,.05,2.8],[0,.79,.42,.15,.05,2.8],[0,.82,.54,.12,.045,2.8],[0,.835,.76,.115,.04,2.8],[0,.83,.86,.08,.02,2.6]],22,"#4a2a18",0,{d:5}),kc(s,.31,.66,.345,.075,-1.75,.75,t),r.sweep([[.05,.66,-.16,.021],[.09,.55,-.245,.022],[.125,.36,-.21,.023],[.15,.25,-.05,.024],[.165,.245,.22,.026],[.18,.27,.4,.044],[.19,.3,.62,.05],[.195,.32,.9,.05],[.195,.322,.94,.03]],16,"#dfe2e4",0,{d:4}),o.tube([.195,.322,.935],[.195,.323,.955],.026,"#0b0b0b");for(let v of[-1,1])r.sweep([[v*.11,.76,.62,.008],[v*.13,.85,.68,.008],[v*.13,.85,1.02,.008],[v*.09,.74,.9,.008]],8,"#cfd3d6"),a.ball(v*.11,.66,.99,.022,.022,.022,"#ff9a2a",5,8);r.tube([-.13,.85,.72],[.13,.85,.72],.007,"#cfd3d6"),r.tube([-.13,.85,1],[.13,.85,1],.007,"#cfd3d6"),o.sweep([[0,.81,.84,.05,.012],[0,.76,.93,.05,.012],[0,.68,.985,.05,.014],[0,.52,1.03,.06,.01]],12,"#1b1b1d",0,{up:[0,0,1]}),o.tube([-.11,.66,.985],[.11,.66,.985],.009,"#1b1b1d",0,8),a.sweep([[0,.69,.995,.045,.03],[0,.69,1.03,.04,.026]],16,"#ff2a18",5);let u=Zv();u.position.set(0,.565,1.05),u.rotation.x=-.3;let h=new he;h.position.set(0,.9,-.42);let f=new lt,d=new lt,p=new lt,x=new lt;for(let v of[-1,1])d.tube([v*.09,.1,.04],[v*.09,-.36,-.19],.021,"#dfe2e4",0,12),p.tube([v*.09,-.3,-.16],[v*.09,-.6,-.31],.029,"#2a2c2f",0,12),d.sweep([[0,.13,.02,.013],[v*.1,.135,.01,.013],[v*.2,.19,.03,.013],[v*.31,.19,.1,.012]],10,"#dfe2e4"),p.sweep([[v*.27,.19,.075,.019],[v*.35,.186,.13,.02],[v*.395,.183,.16,.017]],12,"#1d1d20"),d.sweep([[v*.26,.195,.045,.006],[v*.33,.19,.075,.005],[v*.385,.187,.115,.006]],6,"#c9cdd0"),d.sweep([[v*.2,.2,.03,.006],[v*.25,.31,.02,.005],[v*.29,.345,.02,.005]],8,"#dfe2e4",0,{up:[0,0,1]}),p.at(v*.31,.365,.012,-v*.18),p.sweep([[0,0,-.018,.03],[0,0,-.008,.058],[0,0,.012,.062]],18,"#1b1b1e"),p.pop(),x.ball(v*.16,.04,-.1,.024,.02,.03,"#ff9a2a",5,8);d.sweep([[0,.04,.02,.03],[0,.045,-.05,.085],[0,.045,-.13,.098],[0,.045,-.16,.102]],24,"#e2e5e7",0,{d:3}),x.grid((v,S)=>{let y=v*6.28319,E=.092*S;return cn(E*Math.cos(y),.045+E*Math.sin(y),-.162-.02*(1-S*S))},24,5,"#fff2cf",5);for(let v of[-1,1])p.at(v*.05,.155,-.05,0,-.9),p.sweep([[0,-.02,0,.04],[0,.02,0,.045]],16,"#1b1b1e",0,{up:[0,0,1]}),p.pop(),x.at(v*.05,.165,-.03,0,-.9),x.box(0,.012,0,.055,.004,.055,"#e9efe6",5),x.pop();kc(f,-.59,-.3,.345,.066,-1.15,1.2,t);let m=Bc(i,.31,.052,28);m.position.set(0,-.59,-.3),h.add(Zt(f,i.paint),Zt(d,i.chrome),Zt(p,i.dark),Zt(x,i.solid,!1),m);let g=Bc(i,.31,.055,28);if(g.position.set(0,.31,.66),n.add(Zt(s,i.paint),Zt(r,i.chrome),Zt(o,i.dark),Zt(a,i.solid,!1),u,h,g),e){let v=Yu(i);v.position.set(0,.05,.01),n.add(v)}return n.userData={st:h,fw:m,rw:g,R:.31},n}function Jv(i,t="#1f5f8f",e=!0){let n=new he,s=new lt,r=new lt,o=new lt,a=new lt,c=[0,.3,.08],l=(y,E,M=.016)=>s.tube(y,E,M,t,0,12);l(c,[0,.84,.25],.017),l([0,.8,.24],[0,.82,-.335],.016),l(c,[0,.72,-.345],.019),s.tube([0,.7,-.342],[0,.93,-.365],.022,t,0,12);for(let y of[-1,1])l([y*.035,.3,.1],[y*.055,.34,.6],.01),l([y*.022,.79,.235],[y*.055,.34,.6],.009),r.sweep([[y*.055,.36,.62,.005],[y*.1,.8,.72,.005],[y*.1,.8,1.02,.005]],6,"#cfd3d6"),r.tube([y*.055,.46,.62],[y*.12,.8,.64],.005,"#cfd3d6",0,6);for(let y of[.66,.82,1])r.tube([-.1,.8,y],[.1,.8,y],.005,"#cfd3d6",0,6);r.tube([0,.82,.243],[0,.9,.272],.013,"#dfe2e4"),o.sweep([[0,.925,.12,.02,.012],[0,.93,.2,.035,.022],[0,.935,.3,.085,.03,2.4],[0,.94,.38,.095,.032,2.4],[0,.935,.42,.06,.02]],18,"#4a2a18",0,{d:4}),kc(s,.34,.6,.365,.035,-1.6,1,t),s.sweep([[.055,.3,.06,.008,.1],[.055,.315,.24,.008,.07],[.055,.33,.5,.008,.045],[.055,.335,.6,.008,.035]],14,"#efe6cc",0,{d:4}),a.sweep([[0,.6,.862,.024],[0,.6,.888,.022]],12,"#ff2a18",5);let u=new he;u.position.set(...c);let h=new lt;h.grid((y,E)=>{let M=y*6.28319,_=E*6.28319;return cn(.075+.005*Math.sin(_),(.088+.005*Math.cos(_))*Math.cos(M),(.088+.005*Math.cos(_))*Math.sin(M))},32,6,"#dfe2e4",0,{flip:!0});for(let y=0;y<5;y++)h.tube([.075,0,0],[.075,.088*Math.cos(y*1.2566),.088*Math.sin(y*1.2566)],.006,"#dfe2e4",0,6);h.tube([-.09,0,0],[.09,0,0],.014,"#b9bec2",0,10),h.tube([.09,0,0],[.09,.17,0],.01,"#dfe2e4",0,8),h.tube([-.09,0,0],[-.09,-.17,0],.01,"#dfe2e4",0,8),u.add(Zt(h,i.chrome));let f=[-1,1].map(y=>{let E=new lt;E.box(y*.145,-.012,0,.09,.024,.075,"#202023");let M=Zt(E,i.dark);return n.add(M),M}),d=new he;d.position.set(0,.92,-.36);let p=new lt,x=new lt,m=new lt,g=new lt;for(let y of[-1,1])p.sweep([[0,-.2,-.005,.014],[y*.04,-.23,-.02,.013],[y*.045,-.42,-.12,.011],[y*.05,-.58,-.22,.009]],10,t),x.sweep([[0,.12,0,.011],[y*.1,.125,-.04,.011],[y*.22,.12,-.02,.011],[y*.275,.11,.08,.011],[y*.285,.105,.17,.011]],10,"#dfe2e4"),m.sweep([[y*.277,.11,.09,.016],[y*.285,.105,.2,.017]],10,"#2a1a12"),x.sweep([[y*.2,.105,-.045,.004],[y*.27,.085,.02,.004],[y*.285,.075,.13,.004]],6,"#c9cdd0");x.tube([0,-.02,.005],[0,.13,0],.013,"#dfe2e4"),x.ball(-.13,.155,-.035,.032,.024,.032,"#eef0f2",0,16),x.sweep([[0,.03,-.03,.02],[0,.035,-.07,.045],[0,.035,-.1,.048]],16,"#e2e5e7"),g.grid((y,E)=>{let M=y*6.28319,_=.043*E;return cn(_*Math.cos(M),.035+_*Math.sin(M),-.102-.01*(1-E*E))},18,4,"#fff2cf",5),kc(p,-.58,-.22,.365,.033,-1.15,.75,t);let v=Bc(i,.34,.02,28,.012);v.position.set(0,-.58,-.22),d.add(Zt(p,i.paint),Zt(x,i.chrome),Zt(m,i.dark),Zt(g,i.solid,!1),v);let S=Bc(i,.34,.02,28,.012);return S.position.set(0,.34,.6),n.add(Zt(s,i.paint),Zt(r,i.chrome),Zt(o,i.dark),Zt(a,i.solid,!1),d,S,u),e&&n.add(Yu(i)),n.userData={st:d,fw:v,rw:S,R:.34,cw:u,pd:f,ped(y){u.rotation.x=-y;for(let E of[0,1]){let M=y+(E?0:Math.PI);f[E].position.set(0,c[1]+.17*Math.cos(M),c[2]-.17*Math.sin(M))}}},n.userData.ped(0),n}function Zu(i,t={}){let e=ws(i,{...t,nolegs:!0,hand:[.285,.945,-.2]}),n=ye("solid"),s=[],r=(c,l)=>.84+.16*Math.sin(c.z*46+c.x*19);e.position.y=.1;for(let c of[-1,1]){let l=new lt,u=new lt,h=new lt;l.sweep([[0,0,.02,.082,.082],[0,0,-.18,.078],[0,0,-.4,.062],[0,0,-.43,.045]],16,Ss.jean,7,{d:4,us:.4,vs:.9,sh:r}),u.sweep([[0,0,.03,.045],[0,0,0,.062],[0,.008,-.18,.058],[0,0,-.36,.046]],16,Ss.jean,7,{d:4,us:.4,vs:.9,sh:r}),u.sweep([[0,0,-.33,.044],[0,0,-.42,.04]],12,"#d8c9a0",7),h.sweep([[0,.005,.075,.036,.034],[0,.008,.03,.046,.046],[0,-.005,-.05,.045,.034],[0,-.018,-.125,.036,.022],[0,-.02,-.15,.02,.014]],14,"#7b3f1e",0,{d:4}),h.box(0,-.052,-.035,.09,.022,.22,"#2a1a12");let f=[Zt(l,n),Zt(u,n),Zt(h,n)];e.add(...f),s.push([c,f])}let o=cn(0,0,-1),a=cn();return e.userData.legs=c=>{for(let[l,u]of s){let h=c+(l>0?0:Math.PI),f=[l*.085,.82,.3],d=[l*.135,.3+.17*Math.cos(h)-.1+.09,.08-.17*Math.sin(h)+.03],p=Oc(f,d,.4,.42,[l*.12,.35,-1]);u[0].position.set(...f),a.set(p[0]-f[0],p[1]-f[1],p[2]-f[2]).normalize(),u[0].quaternion.setFromUnitVectors(o,a),u[1].position.set(...p),a.set(d[0]-p[0],d[1]-p[1],d[2]-p[2]).normalize(),u[1].quaternion.setFromUnitVectors(o,a),u[2].position.set(d[0],d[1]-.03,d[2]-.03),u[2].rotation.x=-.12+.22*Math.sin(h)}},e.userData.legs(0),e}var Qp={scooter:i=>ws(i),moto:i=>ws(i,{jacket:"#6b2f1e",helmet:"#2b2e33",foot:[.2,.375,.03],knee:[.55,.45,-1],hand:[.365,1.075,-.285]}),cycle:i=>Zu(i,{jacket:"#c2902f",helmet:"#d9dfe2"})},Ju={scooter:(i,t)=>qu(i,t),moto:(i,t)=>$u(i,t),cycle:(i,t)=>Jv(i,t)};var Yr={parcel:{n:"Parcels",d:"Throw a parcel at every glowing letterbox.",b:"PARCEL"},ride:{n:"Passenger",d:"Take a guest up the mountain. Ride softly, and slow down for photos.",b:"PHOTO"},food:{n:"Hot food",d:"Deliver lunch before it gets cold. Chai keeps it warm.",b:"FOOD"},race:{n:"Race",d:"Race against the other riders.",b:"USE"}},Ku=[2.35,0,-2.35];function zc(i){let t=Xe(i.seed),e=[],n=i.flat,s=c=>Math.max(0,c)*i.climb,r=60,o=0;for(e.push([-80,0],[60,s(60)]);r<i.END-150;){r+=52+t()*26;let c=s(r)+(o++%2?-.3:1)*i.amp*(.6+.6*t());r>i.END-160||n.some(l=>r>l[0]-26&&r<l[1]+26)||e.push([Math.round(r),c])}for(let c of n){let l=s(c[0])+i.amp*.4;if(c[2]){let u=c[2];e.push([c[0],l],[u-51,l],[u-5,l+1],[u,l+2],[u+.01,l+.2],[u+9,l],[c[1],l])}else e.push([c[0],l],[c[1],l])}let a=s(i.END-120)+i.amp*.4;return e.push([i.END-120,a],[i.END+100,a],[i.END+400,a]),e.sort((c,l)=>c[0]-l[0])}var t0={hole:(i,t,e)=>[26,[[i+13,"hole",e]],t()<.55?[[i+8,6,e,e,1.1]]:[[i+8,6,e>0?-1.6:1.6,e>0?-1.6:1.6,0]]],holes:(i,t,e)=>[32,[[i+12,"hole",e],[i+22,"hole",e?0:-2]],[[i+7,6,e,e,1.1],[i+22,5,e?-e:2,e?-e:2,0]]],log:(i,t,e)=>[30,[[i+15,"log",e*.5]],[[i+11,6,e*.5,e*.5,1.1]]],pile:(i,t,e)=>[28,[[i+14,"snowp",e*.7]],[[i+10,6,e*.7,e*.7,1.1]]],rocks:(i,t,e)=>{let n=Ku[t()*3|0],s=Ku.filter(r=>r!==n);return[34,[[i+12,"rock",s[0]*.95],[i+18,"rock",s[1]*.95]],[[i+6,8,n*.9,n*.9,0]]]},big:(i,t)=>[26,[[i+16,["truck","bus","car"][t()*3|0],2.35,-7-t()*3]],[[i+6,7,-1.9,-1.9,0]]],bigrock:(i,t)=>[34,[[i+12,"rock",-2.1],[i+34,["truck","bus"][t()*2|0],2.35,-7]],[[i+8,6,.2,.2,0]]],slow:(i,t)=>[34,[[i+16,["car","scoot","truck"][t()*3|0],-2.35,4.2+t()]],[[i+8,8,-1.8,.8,0]]],scoot:(i,t)=>[26,[[i+14,"scoot",0,5.4]],[[i+8,6,2,2,0]]],cow:(i,t)=>[34,[[i+20,"cow",t()*2-1]],[]],cows:(i,t)=>[40,[[i+20,"cow",-1.9],[i+25,"cow",.9]],[]],herd:(i,t)=>[40,[[i+20,"sheep",1.1],[i+23,"sheep",-.5],[i+26,"sheep",-2]],[]],yak:(i,t)=>[38,[[i+20,"yak",t()*2.4-1.2]],[]],yaks:(i,t)=>[42,[[i+20,"yak",-1.6],[i+27,"yak",1.3]],[]],monkeys:(i,t)=>[36,[[i+18,"monkey",-1.2],[i+20,"monkey",.6],[i+23,"monkey",1.8]],[]],bars:(i,t)=>{let e=t()<.5?-1:1;return[42,[[i+12,"bar",1.65*e],[i+30,"bar",-1.65*e]],[[i+6,6,-1.8*e,-1.8*e,0],[i+24,6,1.8*e,1.8*e,0]]]},ice:(i,t,e)=>[30,[[i+15,"ice",e*.6]],[[i+8,8,e>0?-1.9:1.9,e>0?-1.9:1.9,0]]],ices:(i,t)=>[40,[[i+13,"ice",-1.5],[i+26,"ice",1.5]],[[i+8,6,1.9,1.9,0],[i+22,6,-1.9,-1.9,0]]],ford:(i,t)=>[36,[[i+18,"ford",0]],[[i+13,7,0,0,1.5]]],weave:(i,t)=>{let e=t()<.5?-1:1;return[22,[],[[i+3,8,2.2*e,-2.2*e,0]]]}};function Hc(i,t){let e=Xe(t),n=[],s=[],r=[],o=[];i.GAP&&o.push([i.GAP[0]-46,i.GAP[0]+16]);for(let f of i.DROPS)o.push([f-9,f+5]);i.GAL&&o.push([i.GAL[0]-10,i.GAL[0]+2]),o.push([i.END-34,1e9]),o.sort((f,d)=>f[0]-d[0]);let a=62,c=0,l="",u=[],h=f=>{let d=0;for(;d<i.P.length-2&&f>=i.P[d+1][1];)d++;return i.P[d][0]};if(i.first)for(let[f,d]of i.first){let p=t0[f](d,e,0);n.push(...p[1]),s.push(...p[2]),a=d+p[0]}for(;a<i.END-40;){let f=o.find(v=>v[1]>a);if(a>=f[0]){a=f[1];continue}if(a-c>270&&f[0]-a>14){r.push(Math.round(a+6)),c=a,a+=13;continue}let p=i.GAL&&a>i.GAL[0]-4&&a<i.GAL[1]-8?["bars","hole","big","bars"]:i.mix[h(a)]||i.mix.all,x,m,g=0;do x=p[e()*p.length|0],m=t0[x](a,e,Ku[e()*3|0]),g++;while((x===l||a+m[0]>f[0]+2)&&g<30);if(a+m[0]>f[0]+2){f[0]-a>16&&s.push([Math.round(a+2),Math.min(8,(f[0]-a)/2|0),0,0,0]),a=f[0];continue}l=x,n.push(...m[1]),s.push(...m[2]),a+=m[0]+it(i.gap[0],i.gap[1],a/i.END)*(.6+.8*e())}return i.GAP&&s.push([i.GAP[0]-49,8,0,0,0],[i.GAP[0]-4,8,0,0,2.6]),s.push([i.END-34,12,0,0,0]),i.EV=n.map(f=>[Math.round(f[0]),...f.slice(1)]).sort((f,d)=>f[0]-d[0]),i.AP=s.sort((f,d)=>f[0]-d[0]),i.CHAI=r,i}var Rn={kullu:{id:"kullu",n:"Kullu to Manali",s:"Apple valley",lv:1,END:1800,GAP:[1141,1148.5],BR:[1088,1196],GAL:[962,1072],gal:"DEVDAR ROCK GALLERY",gate:["KULLU VALLEY","WELCOME TO MANALI"],to:"MANALI",at:"Welcome to Manali!",lay:["peaks","ridge","valley"],snow:[1e6,2e6],fall:[[1655,1705]],water:828,gold:112,seen:"Apple orchards, a temple and the broken bridge",CHAI:[215,500,736,1090,1296,1534],DROPS:[172,402,718,1296,1622],HK:[[-80,0],[60,0],[130,2.2],[190,1.4],[262,4.5],[330,2],[400,5.5],[455,3.2],[530,8],[600,5.2],[680,10],[745,7],[820,12.5],[880,10],[950,13],[1072,13],[1090,13],[1136,14],[1141,15],[1141.01,13.2],[1150,13],[1196,13],[1270,17],[1330,14],[1400,19],[1460,15.5],[1530,20.5],[1600,17],[1660,18.5],[1720,17.5],[1900,17.5],[2100,17.5]],P:[["village",-200,25,0,.16,.1,1],["orchard",262,36,-.055,-.55,0,0],["view",430,8,-.05,-.75,.1,0],["orchard",520,32,-.05,-.55,.1,0],["forest",640,6.8,.02,.46,1,0],["gallery",952,5.2,0,3.2,.7,0],["bridge",1088,4.2,0,-4,.3,0],["view",1200,7.6,-.04,-.6,.3,0],["forest",1330,6.8,.02,.4,.9,0],["view",1450,8,-.05,-.7,.2,0],["town",1540,27,0,.17,.1,1],["end",9999,27,0,.17,.1,1]],EV:[[74,"hole",0],[104,"truck",2.35,-6],[126,"scoot",-2.35,5],[150,"hole",-2.2],[196,"cow",-.3],[222,"car",2.35,-9],[240,"hole",.3],[284,"log",-1.2],[300,"bus",2.35,-8],[326,"sheep",-1],[329,"sheep",.6],[331,"sheep",-2.4],[362,"rock",1.1],[384,"car",-2.35,4.5],[424,"hole",-1.6],[446,"truck",2.35,-8],[462,"rock",-2.1],[490,"log",.9],[512,"car",2.35,-10],[546,"scoot",0,5.5],[566,"hole",2],[584,"bus",2.35,-9],[612,"cow",-1.9],[617,"cow",.9],[668,"log",-.2],[690,"truck",2.35,-8],[742,"rock",-1.4],[760,"rock",1.7],[784,"sheep",1.2],[787,"sheep",-.4],[790,"sheep",-1.9],[812,"log",1],[838,"car",2.35,-10],[858,"truck",-2.35,4],[902,"hole",0],[926,"log",-1.4],[986,"bar",-1.7],[1010,"car",2.35,-9],[1034,"bar",1.6],[1056,"hole",-.8],[1112,"scoot",-2.35,5],[1222,"bus",2.35,-9],[1246,"rock",-.6],[1268,"cow",-2],[1318,"car",2.35,-10],[1356,"hole",-1.8],[1372,"log",.4],[1398,"truck",2.35,-8],[1420,"rock",-2.2],[1436,"rock",.6],[1462,"scoot",0,5.5],[1486,"hole",1.3],[1506,"car",2.35,-9],[1526,"log",-1.3],[1562,"cow",.4],[1586,"bus",-2.35,3.8],[1604,"car",2.35,-8],[1650,"hole",-.4],[1668,"sheep",.9],[1671,"sheep",-1.2],[1696,"truck",2.35,-7],[1716,"cow",-2.1],[1742,"hole",1.2]],AP:[[40,6,0,0,0],[88,6,-2,-2,0],[137,6,2,0,0],[180,5,1.8,1.8,0],[234,6,.3,.3,1.1],[262,6,-2.2,2.2,0],[280,5,-1.2,-1.2,1.1],[340,8,2.3,-2.3,0],[374,5,0,0,0],[418,6,-1.6,-1.6,1.1],[472,7,0,2,0],[486,5,.9,.9,1.1],[526,7,-2.2,-2.2,0],[592,8,2.2,2.2,0],[640,6,-2,0,0],[663,6,-.2,-.2,1.1],[704,6,-2.2,-2.2,0],[768,6,-1.8,-1.8,0],[806,6,1,1,1.1],[872,8,0,2,0],[896,6,0,0,1.1],[940,8,-2,2,0],[994,7,1.6,1.6,0],[1042,7,-1.8,-1.8,0],[1092,8,0,0,0],[1137,8,0,0,2.6],[1160,10,0,-2.2,0],[1206,6,-2,-2,0],[1254,7,2,-.5,0],[1284,5,-2.2,-2.2,0],[1330,8,-2,2,0],[1367,6,.4,.4,1.1],[1404,6,0,0,0],[1444,8,-2.2,0,0],[1481,6,1.3,1.3,1.1],[1512,6,-2,-2,0],[1544,7,2.2,2.2,0],[1614,6,-2.2,-2.2,0],[1645,6,-.4,-.4,1.1],[1680,7,0,0,0],[1724,8,2,-2,0],[1758,12,0,0,0]]},shimla:Hc({id:"shimla",shops:[[24,"COFFEE HOUSE","#8f1d2c"],[69,"BOOKS","#20472f"],[115,"HOT MOMOS","#8f1d2c"],[214,"TOY SHOP","#2b4a7a"],[1236,"MAGGI POINT","#b5531c"],[1716,"HOT CHAI","#8f1d2c"],[1790,"APPLE JUICE","#20472f"],[1858,"WOOL CAPS","#2b4a7a"]],big:[["church",146,-21,14,0,1.15]],solo:[[420,-15],[1260,-16]],fl:[1760,1820],n:"Shimla to Kufri",s:"Toy train hills",lv:1,END:1900,GAL:[846,930],gal:"OLD STONE TUNNEL",gate:["THE MALL, SHIMLA","WELCOME TO KUFRI"],to:"KUFRI",at:"Welcome to Kufri!",lay:["shimla_peaks","ridge","shimla_valley"],snow:[1e6,2e6],bits:"petal",water:1130,seen:"Hill station houses, the toy train and cheeky monkeys",DROPS:[178,470,770,1290,1690],gap:[13,6],first:[["hole",62],["monkeys",196]],HK:zc({END:1900,seed:3,climb:.012,amp:4.6,flat:[[838,936],[1690,1700]]}),P:[["town",-200,27,0,.17,.1,1],["view",250,8,-.05,-.7,.2,0],["forest",400,6.8,.02,.46,1,0],["rail",560,15,0,.4,.5,0],["gallery",836,5.2,0,3.2,.7,0],["forest",940,6.8,.02,.44,1,0],["view",1210,8,-.05,-.7,.2,0],["rail",1340,15,0,.36,.5,0],["forest",1530,6.8,.02,.42,1,0],["town",1680,27,0,.17,.1,1],["end",9999,27,0,.17,.1,1]],mix:{all:["hole","log","big","slow","rocks","monkeys","weave","scoot"],town:["hole","cow","big","scoot","monkeys","weave"],forest:["log","monkeys","rocks","big","hole","bigrock"],rail:["hole","slow","big","holes","cow","weave"],view:["rocks","big","bigrock","scoot","hole"]}},5),rohtang:Hc({id:"rohtang",shops:[[24,"SNOW BOOTS","#2b4a7a"],[69,"HOT CHAI","#8f1d2c"],[115,"SKI AND COATS","#20472f"],[1752,"MAGGI POINT","#b5531c"],[1870,"HOT CHAI","#8f1d2c"],[1934,"SLEDGE RIDES","#2b4a7a"]],items:[["snowman",1768,-9],["snowman",1842,-10.5,.4],["snowman",1958,-9,-.3],["tent",1786,-15,.3,1.3],["tent",1812,-17,-.2,1.3],["tent",1894,-16,.2,1.3],["tent",1915,-19,-.3,1.3],["chorten",1978,-13]],tags:[[300,"ROAD IS ICY","RIDE SLOWLY"],[700,"BE GENTLE ON","MY CURVES"],[1180,"NO HURRY","NO WORRY"],[1560,"THE TOP IS NEAR","SO IS THE CHAI"]],fl:[1740,1830,1900,1960,1990],star:[[1978,-13,6,15]],n:"Rohtang Pass",s:"Snow road, 3,978 m",lv:3,END:2e3,GAP:[1303,1310.5],BR:[1250,1358],GAL:[984,1078],gal:"SNOW GALLERY",gate:["ROHTANG ROAD","ROHTANG PASS 3978 m"],to:"ROHTANG",at:"You reached Rohtang Pass!",lay:["rohtang_peaks","rohtang_ridge","rohtang_valley"],snow:[230,620],fall:[[330,900]],bits:"snow",seen:"Walls of snow, icy bends and shaggy yaks",DROPS:[182,556,900,1440,1800],gap:[12,5],first:[["hole",62],["cow",196]],HK:zc({END:2e3,seed:9,climb:.022,amp:4.8,flat:[[976,1084],[1250,1358,1303]]}),P:[["village",-200,25,0,.16,.1,1],["forest",210,6.8,.02,.46,1,0],["view",420,8,-.05,-.7,.2,0],["wall",600,5.1,0,5.2,0,0],["view",800,8,-.05,-.7,0,0],["gallery",974,5.2,0,3.2,0,0],["wall",1090,5.1,0,5.2,0,0],["bridge",1250,4.2,0,-4,0,0],["view",1362,7.6,-.04,-.6,0,0],["wall",1490,5.1,0,5.2,0,0],["open",1730,30,.012,.2,0,0],["end",9999,30,.012,.2,0,0]],mix:{all:["pile","ice","big","slow","rocks","yak","weave","ices"],forest:["log","rocks","big","hole","cow"],view:["rocks","ice","big","pile","bigrock","yak"],wall:["ice","pile","ices","big","slow","yak"],open:["yaks","pile","ice","weave","yak"]}},21),spiti:Hc({id:"spiti",shops:[[24,"HOT CHAI","#8f1d2c"],[69,"FOSSIL SHOP","#5a3a22"],[115,"THUKPA","#8f1d2c"],[1690,"HOT CHAI","#8f1d2c"],[1800,"PRAYER FLAGS","#2b4a7a"],[1846,"THUKPA","#8f1d2c"]],big:[["monastery",1965,-66,40,0,.8]],items:[["chorten",208,-9],["chorten",216,-9.5,0,.8],["mani",236,-8],["chorten",560,-8.5],["mani",596,-8.5],["chorten",1360,-9],["chorten",1369,-9.6,0,.8],["mani",1390,-8.4],["chorten",1868,-9.5,0,1.2],["chorten",1986,-11,0,1.3],["chorten",1912,-10],["mani",1890,-8.4],["mani",1960,-8.6]],tags:[[430,"THIN AIR AHEAD","BREATHE AND SMILE"],[830,"STREAM ON ROAD","JUMP OR SPLASH"],[1520,"MOUNTAINS ARE OLD","DO NOT RUSH THEM"]],solo:[[332,-26],[362,-30],[1440,-26],[1462,-31]],fl:[36,140,1700,1760,1830,1880,1925,1970],star:[[560,-8.5,5,11],[1360,-9,5,12],[1986,-11,6,14]],n:"Spiti Valley",s:"Cold desert",lv:2,END:2e3,GAP:[1085,1092.5],BR:[1032,1140],gate:["KAZA","KEY MONASTERY"],to:"KEY",at:"You reached Key Monastery!",lay:["spiti_peaks","spiti_ridge","spiti_valley"],dry:1,snow:[1e6,2e6],bits:"dust",seen:"White villages, streams across the road and a monastery on a hill",DROPS:[176,500,880,1420,1760],gap:[12,5.5],first:[["hole",62],["yak",194]],HK:zc({END:2e3,seed:14,climb:.014,amp:5.2,flat:[[1032,1140,1085]]}),P:[["village",-200,25,0,.16,0,0],["fields",215,38,-.03,-.3,0,0],["view",450,8,-.05,-.7,0,0],["cliff",640,6.4,0,2.4,0,0],["view",850,8,-.05,-.7,0,0],["bridge",1032,4.2,0,-4,0,0],["cliff",1146,6.4,0,2.4,0,0],["fields",1330,38,-.03,-.3,0,0],["view",1500,8,-.05,-.7,0,0],["village",1670,30,0,.12,0,0],["end",9999,30,0,.12,0,0]],mix:{all:["rocks","hole","big","ford","slow","holes","weave"],village:["hole","yak","herd","weave","scoot"],fields:["herd","ford","big","yak","slow","hole"],view:["rocks","big","bigrock","ford","holes"],cliff:["rocks","ford","bigrock","big","holes","slow"]}},33),night:Hc({id:"night",shops:[[24,"HOT CHAI","#8f1d2c"],[69,"APPLE JUICE","#20472f"],[115,"HOT MOMOS","#8f1d2c"],[214,"WOOL CAPS","#2b4a7a"],[1548,"MAGGI POINT","#b5531c"],[1660,"HOT CHAI","#8f1d2c"],[1768,"CAMP KITCHEN","#20472f"]],items:[["fire",1604,-11],["fire",1712,-12],["fire",1808,-11],["tent",1586,-13,.5,1.35],["tent",1622,-14,-.4,1.35],["tent",1642,-19,.1,1.35],["tent",1692,-14,.4,1.35],["tent",1732,-14,-.5,1.35],["tent",1752,-20,.1,1.35],["tent",1790,-15,.4,1.35],["tent",1828,-15,-.4,1.35],["tent",1846,-21,0,1.35]],solo:[[500,-14],[640,-34],[1410,-14]],n:"Solang night ride",s:"Stars and campfires",lv:2,END:1800,GAP:[1121,1128.5],BR:[1068,1176],GAL:[790,880],gal:"DEVDAR ROCK GALLERY",gate:["MANALI","SOLANG CAMP"],to:"SOLANG",at:"You reached the Solang camp!",lay:["peaks","ridge","valley"],night:1,snow:[1e6,2e6],bits:"fly",water:980,seen:"Headlight, fireflies and a warm campfire",DROPS:[176,520,740,1290,1570],gap:[14,7],first:[["hole",62],["cow",196]],HK:zc({END:1800,seed:27,climb:.012,amp:4.4,flat:[[782,888],[1068,1176,1121]]}),P:[["town",-200,27,0,.17,.1,1],["forest",250,6.8,.02,.46,1,0],["view",470,8,-.05,-.7,.2,0],["orchard",590,32,-.05,-.55,.1,0],["gallery",780,5.2,0,3.2,.7,0],["forest",890,6.8,.02,.44,1,0],["bridge",1068,4.2,0,-4,.3,0],["forest",1182,6.8,.02,.42,1,0],["view",1370,8,-.05,-.7,.2,0],["camp",1530,27,0,.17,.3,0],["end",9999,27,0,.17,.3,0]],mix:{all:["hole","big","slow","log","rocks","weave","scoot"],town:["hole","cow","big","scoot","weave"],forest:["log","big","rocks","cow","hole"],orchard:["cows","herd","hole","big","slow"],view:["rocks","big","bigrock","scoot"]}},41)},$r=["kullu","shimla","spiti","rohtang","night"];var Kv=(...i)=>new N(...i),ju="#3a2419",jv="#9b958a",Gc=(i,t,e,n,s,r,o,a,c=1)=>{i.box(t,e-.07,n,s+.18,r+.16,.07,o,0),i.box(t,e,n+.03,s,r,.07,a?"#ffc46a":"#26343c",a?5:6),c&&(i.box(t,e,n+.06,.045,r,.06,o,0),i.box(t,e+r*.55,n+.06,s,.045,.06,o,0))},Vc=(i,t,e,n,s,r,o)=>{for(let a of[-1,1]){let c=[-a*e/2,t,a*n/2],l=[a*e/2,t,a*n/2],u=[a*e/2,t+s,0],h=[-a*e/2,t+s,0],f=Math.hypot(n/2,s);i.quad(c,l,u,h,r,o,[[0,0],[e,0],[e,f],[0,f]]),i.quad([c[0],c[1]-.14,c[2]],[l[0],l[1]-.14,l[2]],l,c,"#f1ead9",0),i.quad([h[0],h[1]-.14,0],[u[0],u[1]-.14,0],[l[0],l[1]-.14,l[2]],[c[0],c[1]-.14,c[2]],ju,2)}};function e0(i,t,e={}){let n=e.w||8+t()*3,s=6,r=["#a33327","#8f2d2a","#2f6b52","#a5452c"][t()*4|0],o=["#f3ead6","#efe3c4","#e4e9e4"][t()*3|0],a=["#4a2a1c","#3a2419","#234a3c"][t()*3|0],c=l=>e.lit&&t()<l;i.box(0,-3,0,n+.4,3.9,s+.4,"#8b857a",1),i.box(0,.9,0,n,2.4,s,jv,1),i.box(0,3.3,0,n+.5,.22,s+.5,a,2),i.box(0,3.5,0,n+.3,2.7,s+.3,o,0,{ao:.8});for(let l of[-1,1]){let u=l*(s/2+.17),h=Math.round(n/1.35);for(let f=0;f<=h;f++)i.box(it(-n/2,n/2,f/h),3.5,u,.15,2.7,.07,a,2);for(let f of[3.5,4.75,6.05])i.box(0,f,u,n+.3,.15,.08,a,2);i.push(new Xt().makeRotationY(l>0?0:Math.PI));for(let f=0;f<h;f+=1)f%2===0&&Gc(i,it(-n/2,n/2,(f+.5)/h),4.95,s/2+.18,.95,1,a,c(.6));for(let f of[-n*.34,n*.34])Gc(i,f,1.5,s/2+.01,1,1.25,"#efe6d2",c(.6));i.box(0,.3,s/2,1.2,2.4,.1,a,2),i.box(0,.35,s/2+.03,.95,2.2,.1,r,2),i.at(0,2.9,s/2+.55,0,.32),i.box(0,0,0,2.1,.08,1.25,r,4),i.pop(),i.pop()}{let l=n*.27*(t()<.5?-1:1),u=s/2+.75;i.box(l,.2,u,2.7,6.1,1.5,o,0,{ao:.85});for(let h of[-1.3,0,1.3])i.box(l+h,3.4,u+.76,.14,2.9,.05,a,2);for(let h of[3.4,4.75,6.2])i.box(l,h,u+.77,2.75,.14,.05,a,2);for(let h of[-.66,.66])Gc(i,l+h,4.95,u+.76,.85,1.05,a,c(.7)),Gc(i,l+h,1.4,u+.76,.85,1.3,a,c(.7));i.at(l,6.25,u-1,Math.PI/2),Vc(i,0,4.2,3.5,1.9,r,4),i.pop(),i.quad([l-1.35,6.25,u+.75],[l+1.35,6.25,u+.75],[l,7.75,u+.75],[l,7.75,u+.75],o,0),i.box(l,6.3,u+.77,.12,1.3,.05,a,2)}Vc(i,6.15,n+1.2,s+1.5,2.7,r,4);for(let l of[-1,1])i.quad([l*(n/2+.15),6.2,l*3.1],[l*(n/2+.15),6.2,-l*3.1],[l*(n/2+.15),8.5,0],[l*(n/2+.15),8.5,0],o,0);for(let l of[-n*.36,n*.12]){i.box(l,7.2,-.9,.75,2.4,.75,"#a5583f",1),i.box(l,9.6,-.9,.92,.16,.92,"#8b857a",0);for(let u of[-.18,.18])i.lathe([[.1,9.7],[.09,10.1]],8,"#a5583f")}}function n0(i,t){let e="#e9d79a",n="#f6efd8",s="#8d2f29";i.box(0,-3,0,16,3.6,8,"#8b857a",1),i.box(2,.6,0,11,5.6,6.4,e,0,{ao:.85});for(let r=0;r<5;r++){let o=-2.1+r*2.1;for(let a of[-1,1])i.box(o+1.05,.6,a*3.35,.45,4.6,.5,n,0,{t:.7});i.sweep([[o,1.5,3.23,.45,.05],[o,3.4,3.23,.45,.05],[o,4.3,3.23,.28,.05],[o,4.8,3.23,.02,.05]],8,t?"#ffc46a":"#35506e",t?5:6,{up:[0,0,1]})}i.at(2,6.1,0),Vc(i,0,12,7.6,3.7,s,4),i.pop();for(let r of[-1,1])i.quad([2+r*5.5,6,r*3.2],[2+r*5.5,6,-r*3.2],[2+r*5.5,9.2,0],[2+r*5.5,9.2,0],e,0);i.box(-5.4,.6,0,4.4,11.4,4.4,e,0,{ao:.85});for(let r of[4.4,8.3,11.8])i.box(-5.4,r,0,4.8,.28,4.8,n,0);for(let r of[-7.5,-3.3])for(let o of[-2.1,2.1])i.box(r,.6,o,.6,12,.6,n,0),i.lathe([[.3,0],[.34,.2],[.05,1.7]].map(a=>[a[0],a[1]+12.6]),8,n);for(let r=0;r<6;r++)i.box(-7+r*.64,12.05,2.1,.38,.55,.3,n,0),i.box(-7+r*.64,12.05,-2.1,.38,.55,.3,n,0);i.sweep([[-5.4,9.9,2.22,.92,.92],[-5.4,9.9,2.32,.92,.92]],24,n,0,{n:1}),i.sweep([[-5.4,9.9,2.32,.78,.78],[-5.4,9.9,2.36,.78,.78]],24,t?"#ffe2a0":"#fbf6e6",t?5:0,{n:1}),i.box(-5.4,9.9,2.38,.07,.58,.03,"#1c1c1c"),i.at(-5.4,9.9,2.38,0,0,-1.1),i.box(0,0,0,.07,.42,.03,"#1c1c1c"),i.pop();for(let r of[-.8,.8])i.sweep([[-5.4+r,5.2,2.22,.4,.05],[-5.4+r,7,2.22,.4,.05],[-5.4+r,7.9,2.22,.02,.05]],8,t?"#ffc46a":"#35506e",t?5:6,{up:[0,0,1]});i.box(-5.4,.6,2.2,1.7,2.9,.15,ju,2),i.box(-5.4,.7,2.28,1.3,2.5,.12,"#7a3a22",2)}function i0(i,t="#1f3a33"){i.lathe([[.2,0],[.16,.25],[.07,.4],[.055,2.6],[.09,2.7],[.05,2.8]],9,t),i.lathe([[.12,2.85],[.19,3.3]],8,"#ffd58a",5),i.lathe([[.24,3.32],[.1,3.5],[.02,3.7]],8,t)}function s0(i){let t="#1f5a8a",e="#f0e6c8";i.box(0,.45,0,5.2,.35,1.9,"#26262a",0),i.box(-.2,.8,0,4.6,1.7,1.7,t,0),i.box(-.2,1.25,0,4.64,.42,1.74,e,0),i.box(-1.1,2.5,0,2.4,.75,1.72,t,0,{t:.96}),i.box(-1.1,3.25,0,2.6,.14,1.9,e,0);for(let n of[-1,1]){i.box(-1.1,2.62,n*.86,1.7,.5,.04,"#26343c",6);for(let s=0;s<5;s++)i.box(.75+s*.3,1,n*.86,.2,.9,.03,"#174466",0)}i.box(.12,2.62,0,.04,.5,1.3,"#26343c",6),i.box(2.12,1.2,0,.06,.3,1.2,e,0),i.ball(2.14,2.1,0,.08,.2,.2,"#fff2cf",5,10),i.box(2.5,.4,0,.3,.35,1.8,"#c8281c",0),r0(i,5.2)}var r0=(i,t)=>{for(let e of[-t*.33,-t*.18,t*.18,t*.33])for(let n of[-1,1])i.sweep([[e,.3,n*.42,.3],[e,.3,n*.52,.3]],14,"#3a3a3e",0,{n:1})};function o0(i,t,e){let n=["#c23a32","#2f6f5a","#c23a32"][t%3],s="#f3ead2";i.box(0,.45,0,6.6,.3,1.9,"#26262a",0),i.box(0,.75,0,6.4,.95,1.86,n,0),i.box(0,1.7,0,6.4,1.05,1.84,s,0),i.box(0,2.75,0,6.6,.22,2,"#d9d2c0",0,{t:.97,tz:.8}),i.box(0,1.62,0,6.44,.1,1.9,"#e8b52c",0);for(let r of[-1,1])for(let o=0;o<7;o++)i.box(-2.6+o*.87,1.85,r*.93,.6,.72,.04,e?"#ffc46a":"#26343c",e?5:6);r0(i,6.4)}function a0(i,t,e,n,s){for(let r=t;r<e;r+=.8)i.box(r,n(r)-.04,s,.24,.12,1.6,"#5b4636",2);for(let r of[-.42,.42])for(let o=t;o<e;o+=6){let a=Math.min(o+6,e);i.sweep([[o,n(o)+.13,s+r,.045,.06],[a,n(a)+.13,s+r,.045,.06]],6,"#8a8f94",0,{n:1})}}function l0(i,t,e={}){let n=e.w||6.5+t()*3,s=5.4,r=e.n||(t()<.6?2:1),o="#efe9dc",a=l=>e.lit&&t()<l;i.box(0,-3,0,n+.2,3.1,s+.2,"#b9a88e",1);for(let l=0;l<r;l++){let u=n-l*1.2,h=l*2.7,f=l*.4;i.box(f,h,0,u,2.7,s-l*.6,o,0,{t:.975,ao:.86}),i.box(f,h+2.62,0,u+.14,.34,s-l*.6+.14,"#8d2c20",0),i.box(f,h+2.96,0,u+.3,.26,s-l*.6+.3,"#6d5636",7),i.box(f,h+3.2,0,u+.05,.12,s-l*.6+.05,"#cdbfa4",0);let d=Math.floor(u/1.75);for(let p of[-1,1]){i.push(new Xt().makeRotationY(p>0?0:Math.PI));for(let x=0;x<d;x++){let m=p*f+it(-u/2,u/2,(x+.5)/d),g=(s-l*.6)/2-.02;l===0&&x===d>>1?(i.box(m,.02,g,1.2,2.15,.09,"#241a16",0,{t:.9}),i.box(m,.05,g+.03,.85,1.95,.1,"#9a5a22",2)):(i.box(m,h+.85,g,1.12,1.35,.08,"#241a16",0,{t:.8}),i.box(m,h+1,g+.03,.72,.95,.08,a(.6)?"#ffc46a":"#26343c",e.lit?5:6),i.box(m,h+1,g+.05,.05,.95,.08,"#7a4a22",0),i.box(m,h+2.18,g+.1,1.25,.1,.3,"#8d2c20",0))}i.pop()}}let c=r*2.7+.6;for(let l of[-1,1]){let u=l*n*.36+.3;i.box(u,c,-s*.3,.07,1.7,.07,ju,0),["#2b5fc0","#f4f1e6","#d2352a","#2e9b57","#f2c230"].forEach((h,f)=>i.box(u+.24,c+1.35-f*.27,-s*.3,.42,.23,.02,h,0))}for(let l=0;l<7;l++)i.sweep([[-n*.3+l*.34,r*2.7+.42,.4,.13],[-n*.3+l*.34,r*2.7+.42,1.6,.11]],6,"#8a6a42",7,{n:1})}function c0(i,t=1){let e="#f3eee2",n="#d9a02c";i.at(0,0,0,0,0,0,t),i.box(0,-1,0,3,1.5,3,"#b9a88e",1),i.box(0,.5,0,2.6,.35,2.6,e,0),i.box(0,.85,0,2,.75,2,e,0),i.box(0,1.12,0,2.04,.2,2.04,"#b5402c",0),i.box(0,1.6,0,2.3,.2,2.3,e,0);for(let s=0;s<4;s++)i.box(0,1.8+s*.17,0,1.8-s*.2,.17,1.8-s*.2,e,0);i.lathe([[.55,2.45],[.82,2.9],[.86,3.3],[.55,3.65],[.3,3.72]],18,e,0,{d:3}),i.box(0,3.65,0,.62,.4,.62,n,0),i.lathe([[.27,4.05],[.24,4.3],[.18,4.8],[.1,5.3]],10,"#b5402c"),i.lathe([[.34,5.3],[.36,5.38],[.05,5.45],[.12,5.6],[.02,5.85]],12,n),i.pop()}function h0(i,t,e){let n="#f1ebde",s=[];i.grid((r,o)=>{let a=r*6.2832,c=it(34,8.5,o**.8),l=1+.13*Math.sin(a*3+o*4)+.09*Math.sin(a*7-o*9);return Kv(Math.cos(a)*c*l*1.15,it(-5,17,o)+1.2*Math.sin(a*5+o*8)*(1-o),Math.sin(a)*c*l*.8)},60,18,"#a98a66",0,{uv:(r,o)=>[r*60,o*24],flip:!0});for(let r=0;r<4;r++){let o=6+r*4,a=[19,14.5,10.3,6][r],c=[13,10,7,3][r];for(let l=0;l<c;l++){let u=it(.18,Math.PI-.18,(l+.5)/c)+t()*.05,h=Math.cos(u)*a*1.12,f=Math.sin(u)*a*.72;s.push([h,o+t()*1.2-1,f,3+t()*1.5,3.4+t()*2.2,3+t()])}}for(let[r,o,a,c,l,u]of s){i.box(r,o-3,a,c,l+3,u,n,0,{t:.96}),i.box(r,o+l-.45,a,c*.97+.1,.45,u*.97+.1,"#8d2c20",0);let h=Math.max(2,c/1.2|0);for(let f=0;f<(l>4.4?2:1);f++)for(let d=0;d<h;d++){let p=r+it(-c/2,c/2,(d+.5)/h);i.box(p,o+.7+f*2,a+u/2-.04,.72,.95,.1,"#241a16",0),i.box(p,o+.82+f*2,a+u/2,.42,.66,.1,e&&t()<.6?"#ffc46a":"#3a4a55",e?5:6)}}i.box(0,17,0,8,5,5.4,n,0,{t:.97}),i.box(0,21.4,0,8.1,.8,5.6,"#8d2c20",0),i.box(0,22.2,0,4.6,1.8,3.6,"#a8372a",0),i.at(0,24.1,0),Vc(i,0,5.8,4.8,1.5,"#d9a02c",0),i.pop();for(let r of[-3.6,3.6])i.lathe([[.28,22.3],[.34,22.9],[.1,23.3],[.02,23.8]],10,"#e0a52e");for(let r=0;r<5;r++)i.box(-2.9+r*1.45,18.2,2.68,.8,1.4,.12,e?"#ffc46a":"#3a4a55",e?5:6)}function u0(i,t,e){i.box(0,-.4,0,e,1.3,1.1,"#a89678",1,{t:.95});for(let n=0;n<e*2.2;n++)i.at(-e/2+.3+n*.45,.92+t()*.05,(t()-.5)*.5,t()*3,t()*.5),i.box(0,0,0,.42,.12,.34,["#8f7f68","#a08a6c","#7a6c5c"][t()*3|0],0),i.pop()}function f0(i){let t="#eef3f9";i.ball(0,.55,0,.7,.62,.7,t,0,16),i.ball(0,1.4,0,.5,.46,.5,t,0,14),i.ball(0,2.02,0,.33,.32,.33,t,0,14),i.tube([0,2,.3],[0,1.97,.72],.055,"#e2701f",0,8,.01);for(let e of[-1,1])i.ball(e*.12,2.12,.29,.04,.04,.03,"#15110f",0,6),i.tube([e*.4,1.5,0],[e*1.05,1.95,.1],.035,"#5a3a22",0,5,.02);for(let e=0;e<3;e++)i.ball(0,1.2+e*.18,.49-e*.01,.04,.04,.03,"#15110f",0,6);i.sweep([[-.33,1.74,0,.07],[0,1.7,.33,.08],[.33,1.74,0,.07],[0,1.76,-.33,.07],[-.33,1.74,0,.07]],7,"#c8281c",7,{up:[0,1,0]}),i.box(.2,1.2,.45,.14,.55,.07,"#c8281c",7),i.lathe([[.34,2.22],[.33,2.34],[.24,2.38],[.23,2.62],[0,2.64]],16,"#2f7d53",7),i.lathe([[.345,2.26],[.345,2.33]],16,"#f2c230",7)}function d0(i,t,e){for(let n of[-1,1])i.quad([-2,0,n*1.5],[2,0,n*1.5],[2,2,0],[-2,2,0],t,e?0:7,null,null,[0,.6,n*.8]);i.quad([-2,0,1.5],[-2,0,-1.5],[-2,2,0],[-2,2,0],e?"#ffb85a":t,e?5:7),i.quad([2,0,1.5],[2,0,-1.5],[2,2,0],[2,2,0],e?"#ffb85a":t,e?5:7);for(let n of[-1,1])i.box(0,.02,n*1.52,4.1,.1,.06,"#f4efe2",0),e&&i.quad([-1.6,.25,n*1.34],[1.6,.25,n*1.34],[1.4,1.5,n*.42],[-1.4,1.5,n*.42],t,5,null,null,[0,.6,n*.8]);i.tube([-2.25,1.95,0],[2.25,1.95,0],.03,"#f4efe2",0,5)}function p0(i){for(let t=0;t<9;t++){let e=t/9*6.28;i.ball(Math.cos(e)*.85,.1,Math.sin(e)*.85,.2,.15,.17,"#7d776d",0,7),i.tube([Math.cos(e)*.6,.05,Math.sin(e)*.6],[Math.cos(e+2.8)*.12,.55,Math.sin(e+2.8)*.12],.07,"#4a2f1c",0,6,.05)}}function Wc(i="#2a211c",t="#e9e2d2"){let e=new lt,n=Xe(3);e.sweep([[0,1,.95,.16,.2],[0,1.1,.7,.34,.4],[0,1.12,.1,.42,.48],[0,1.28,-.45,.4,.5],[0,1.22,-.82,.28,.38],[0,1.05,-1.1,.18,.26],[0,.92,-1.36,.12,.17],[0,.84,-1.48,.09,.1]],18,i,7,{d:3,us:.3,vs:.5});for(let s=0;s<120;s++){let r=s%2?1:-1,o=it(-.85,.95,n()),a=.95-n()*.25;e.sweep([[r*(.36+n()*.05),a,o,.06,.09],[r*(.39+n()*.05),a-.3,o+.03,.05,.08],[r*(.36+n()*.05),a-.56-n()*.12,o+.06,.008,.02]],5,s%5?i:"#3d3029",7,{n:2,up:[0,0,1]})}for(let s of[-1,1])e.sweep([[s*.12,1.2,-1.08,.05],[s*.4,1.26,-1.12,.042],[s*.52,1.55,-1.2,.028],[s*.42,1.8,-1.22,.006]],8,"#cfc6b2",0,{up:[0,0,1]}),e.ball(s*.13,1,-1.24,.022,.03,.03,"#0c0807",0,7);e.sweep([[0,1.25,1,.05],[0,.95,1.12,.11],[0,.5,1.12,.15],[0,.32,1.1,.03]],9,t,7,{up:[0,0,1]}),e.box(0,1.58,.1,.72,.06,.8,"#c23a32",7);for(let s=0;s<4;s++)e.box(0,1.6,-.2+s*.2,.74,.055,.07,["#f2c230","#2e9b57","#f4f1e6","#2b5fc0"][s],7);return[e,i,i,.7,[[-.2,.6],[.2,.6],[-.2,-.5],[.2,-.5]],.075]}function Qu(i="#9a8162"){let t=new lt;t.sweep([[0,.5,.3,.1,.11],[0,.52,.16,.15,.16],[0,.55,-.08,.14,.15],[0,.6,-.24,.1,.11]],12,i,7,{d:3}),t.ball(0,.75,-.34,.115,.12,.115,i,7,12),t.ball(0,.73,-.425,.075,.085,.05,"#d99a84",0,10);for(let e of[-1,1])t.ball(e*.115,.77,-.33,.03,.045,.02,"#d99a84",0,7),t.ball(e*.032,.755,-.468,.013,.015,.01,"#120c08",0,6);return t.sweep([[0,.55,.34,.028],[0,.72,.55,.024],[.02,1,.58,.022],[.03,1.12,.46,.018]],7,i,7,{up:[1,0,0]}),[t,i,"#6d5a46",.46,[[-.09,.2],[.09,.2],[-.085,-.18],[.085,-.18]],.028]}var g0=[["gas","Ride faster"],["brake","Brake"],["up","Move left"],["down","Move right"],["jump","Jump"],["toss","Power-up / throw"],["horn","Horn"],["pause","Pause"]],x0={gas:["ArrowRight","KeyD"],brake:["ArrowLeft","KeyA"],up:["ArrowUp","KeyW"],down:["ArrowDown","KeyS"],jump:["Space",""],toss:["KeyF","KeyE"],horn:["KeyH",""],pause:["KeyP",""]},_0=i=>JSON.parse(JSON.stringify(i)),Qv=i=>{try{return JSON.parse(localStorage.getItem(i))}catch{return null}},v0=(i,t)=>{try{localStorage.setItem(i,JSON.stringify(t))}catch{}},Cn=Object.assign(_0(x0),Qv("hr_keys")||{}),t2={ArrowRight:"\u2192",ArrowLeft:"\u2190",ArrowUp:"\u2191",ArrowDown:"\u2193",Space:"Space",ShiftLeft:"Left Shift",ShiftRight:"Right Shift",ControlLeft:"Left Ctrl",ControlRight:"Right Ctrl",AltLeft:"Left Alt",AltRight:"Right Alt",Enter:"Enter",Backspace:"Backspace",Tab:"Tab",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Minus:"-",Equal:"=",Backquote:"`",CapsLock:"Caps"},Xc=i=>i?t2[i]||i.replace(/^Key|^Digit/,"").replace(/^Numpad/,"Num "):"\u2013",tf=i=>{for(let t in Cn)if(Cn[t].includes(i))return t};function y0(i,t,e){for(let n in Cn)Cn[n]=Cn[n].map((s,r)=>s===e&&!(n===i&&r===t)?"":s);Cn[i][t]=e,v0("hr_keys",Cn)}function M0(){Object.assign(Cn,_0(x0)),v0("hr_keys",Cn)}var b0="#9b958a",Oi="#7a5230",_n="#5a3a22",e2="#6f7680";function n2(i,t,e,n,s,r,o,a=.05){for(let c of[-1,1]){let l=[-c*e/2,t,c*n/2],u=[c*e/2,t,c*n/2],h=[c*e/2,t+s,0],f=[-c*e/2,t+s,0],d=Math.hypot(n/2,s);i.quad(l,u,h,f,r,o,[[0,0],[e,0],[e,d],[0,d]]),i.quad([l[0],l[1]-.12,l[2]],f.map((p,x)=>x==1?p-.12:p),h.map((p,x)=>x==1?p-.12:p),[u[0],u[1]-.12,u[2]],_n,2,[[0,0],[d,0],[d,e],[0,e]]),i.quad([l[0],l[1]-.12,l[2]],[u[0],u[1]-.12,u[2]],u,l,_n,0);for(let p of[-1,1])i.quad(p*c>0?[p*e/2,t-.16,c*n/2]:[p*e/2,t-.16+s,0],p*c>0?[p*e/2,t-.16+s,0]:[p*e/2,t-.16,c*n/2],p*c>0?[p*e/2,t+s,0]:[p*e/2,t,c*n/2],p*c>0?[p*e/2,t,c*n/2]:[p*e/2,t+s,0],_n,2)}i.box(0,t+s-.05,0,e,.12,.22,r,0)}function qc(i,t,e,n,s=.9,r=1.1,o=!1,a="#2d6b78"){i.box(t,e,n,s+.2,r+.2,.08,a,2),i.box(t,e+.1,n+.02,s,r,.08,o?"#ffc46a":"#26343c",o?5:6),i.box(t,e+.1,n+.05,.05,r,.07,a,0),i.box(t,e+.1+r*.5,n+.05,s,.05,.07,a,0),i.box(t,e-.08,n+.06,s+.36,.08,.2,_n,0)}function ef(i,t,e={}){let n=e.w||6+t()*2.5,s=e.d||5+t(),r=2.7,o=e.tin??t()<.45,a=o?["#a8392e","#2f6f5a","#35608c","#b0552c"][t()*4|0]:e2,c=["#2d6b78","#3b6f3f","#a04a2a","#355a94"][t()*4|0];i.box(0,-3,0,n+.5,3.25,s+.5,"#857f75",1);for(let f=0;f<6;f++){let d=.25+f*.42;i.box(0,d,0,n,.27,s,b0,1),i.box(0,d+.27,0,n+.07,.15,s+.07,Oi,2)}let l=r+.1;i.box(0,l,0,n+1.9,.2,s+1.9,_n,2);let u=e.wall||["#e9dcc0","#d9e2dc","#e3c9a4","#cfdde6"][t()*4|0];i.box(0,l+.2,0,n,2.35,s,u,0,{ao:.7});for(let f of[-1,1]){for(let x=0;x<=5;x++){let m=it(-n/2-.8,n/2+.8,x/5);i.box(m,l+.2,f*(s/2+.8),.13,2.35,.13,c,2),x<5&&i.box(m+(n+1.6)/10,l+2.2,f*(s/2+.8),(n+1.6)/5,.28,.06,c,2),i.at(m,l-.75,f*(s/2+.45),0,f*-.65),i.box(0,0,0,.12,1,.12,_n,2),i.pop()}for(let x=0;x<=4;x++)i.box(f*(n/2+.8),l+.2,it(-s/2-.8,s/2+.8,x/4),.13,2.35,.13,c,2);i.box(0,l+1.05,f*(s/2+.82),n+1.8,.09,.1,_n,2),i.box(0,l+.32,f*(s/2+.82),n+1.8,.07,.08,_n,2);let d=Math.round((n+1.6)/.24);for(let x=0;x<d;x++)i.box(it(-n/2-.75,n/2+.75,x/(d-1)),l+.38,f*(s/2+.82),.09,.68,.035,x%2?c:Oi,0);i.box(f*(n/2+.82),l+1.05,0,.1,.09,s+1.8,_n,2);let p=Math.round((s+1.6)/.24);for(let x=0;x<p;x++)i.box(f*(n/2+.82),l+.38,it(-s/2-.75,s/2+.75,x/(p-1)),.035,.68,.09,x%2?c:Oi,0)}for(let f of[-1,1]){i.push(new Xt().makeRotationY(f>0?0:Math.PI));for(let d of[-n*.3,n*.3])qc(i,d,l+.75,s/2,.9,1.1,e.lit&&t()<.7,c);qc(i,-n*.28,.95,s/2+.03,.8,.95,e.lit&&t()<.5,c),qc(i,n*.32,.95,s/2+.03,.8,.95,!1,c),i.box(0,.25,s/2,1.25,2.15,.12,_n,2),i.box(0,.25,s/2+.03,1,2,.12,c,2),i.box(0,l+.2,s/2,1,2,.1,c,2),i.pop()}let h=1.7;for(let f of[-1,1]){let d=(p,x,m)=>[f*n/2+0*p,x,m];i.quad(d(0,l+2.5,f*s/2),d(0,l+2.5,-f*s/2),d(0,l+2.5+h*.86,0),d(0,l+2.5+h*.86,0),Oi,2,[[0,0],[s,0],[s/2,h],[s/2,h]])}n2(i,l+2.35,n+3,s+3,h+.5,a,o?4:3);for(let f=0;f<9;f++){let d=t()*2-1;i.at((t()-.5)*n,l+2.35+(h+.5)*(1-Math.abs(d))+.04,d*(s+3)/2),i.ball(0,0,0,.16,.1,.13,"#8a857b",0,6),i.pop()}for(let f=0;f<16;f++)i.sweep([[-n/2+.3+f*.12,l+2.1,s/2+.86,.028],[-n/2+.3+f*.12,l+1.82,s/2+.86,.045],[-n/2+.3+f*.12,l+1.72,s/2+.86,.02]],6,f%3?"#e2a21f":"#c8391f",0,{n:2,up:[0,0,1]});for(let f=0;f<5;f++)for(let d=0;d<8;d++){let p=n/2+.25;i.sweep([[p,.35+f*.2,-s/2+.5+d*.22,.1],[p+.6,.35+f*.2,-s/2+.5+d*.22,.1]],6,d+f&1?"#8a5f38":"#a4774a",0,{n:1})}for(let f=0;f<4;f++){i.at(-1.6+f*1.05,.25,s/2+.55),i.lathe([[.12,0],[.17,.12],[.15,.26],[.18,.28]],9,"#b5552f"),i.ball(0,.42,0,.26,.24,.26,"#3f6b2a",0,7);for(let d=0;d<6;d++)i.ball(Math.cos(d*1.05)*.2,.5+.1*Math.sin(d*2.3),Math.sin(d*1.05)*.2,.055,.05,.055,["#e8457a","#f2c230","#f4efe2","#e0502a"][f],0,5);i.pop()}}function nf(i,t,e="#3b6f3f"){i.box(0,-2,0,4.2,2.2,3,"#857f75",1),i.box(0,.2,-.9,4,2.5,1.2,"#d9b98a",2,{ao:.7});for(let n of[-1,1])i.box(n*1.95,.2,0,.1,2.5,2.4,e,2),i.box(n*1.95,.2,1.2,.12,2.2,.12,_n,2);i.box(0,.2,1.05,4,.95,.5,e,2),i.box(0,1.15,1.05,4.1,.07,.65,Oi,2),i.at(0,2.55,.3,0,.16),i.box(0,0,0,4.8,.07,3.5,"#a8392e",4),i.pop();for(let n=0;n<3;n++){i.box(0,1+n*.5,-.2,3.7,.05,.3,Oi,2);for(let s=0;s<13;s++){let r=["#c8391f","#e2a21f","#f0ead8","#2f7a4f","#7a3b8a"][(s*3+n)%5];s%2&&i.lathe([[.07,0],[.07,.2],[.03,.26],[.03,.3]],7,r),i.box(-1.65+s*.275,1.05+n*.5,-.2,.17,.24+.06*(s%3),.16,r,0)}}for(let n=0;n<3;n++){i.at(-1.3+n*.95,1.22,1.1);for(let s=0;s<16;s++){let r=s*2.4,o=.05*Math.sqrt(s);i.ball(Math.cos(r)*o*1.25,.06+.11*(1-o*4.2),Math.sin(r)*o,.055,.052,.055,n==1?"#7fae3a":"#c8252a",0,7)}i.pop()}i.lathe([[0,0],[.13,0],[.15,.1],[.08,.2],[.05,.24]],10,"#b9bec2")}function sf(i){let t=(n,s,r,o,a)=>i.box(0,n,0,s,r,s,o,a);t(-4,13,4.3,"#857f75",1),t(.3,12,.35,"#948d82",1);for(let n=0;n<4;n++)i.box(0,-.2-n*.28,7+n*.4,4.6,.5,.9,"#a09a8f",1);for(let n=0;n<7;n++)t(.65+n*.45,7,.28,b0,1),t(.93+n*.45,7.08,.17,Oi,2);for(let n of[-1,1])for(let s of[-1,0,1])i.box(n*4.7,.65,s*4.7,.34,3.1,.34,_n,2),i.box(n*4.7,3.5,s*4.7,.7,.25,.7,Oi,2);for(let n of[-1,1])i.box(0,3.6,n*4.7,9.8,.25,.3,_n,2),i.box(n*4.7,3.6,0,.3,.25,9.8,_n,2);i.box(0,.65,3.52,1.9,2.6,.2,"#8a2a22",2),i.box(0,.75,3.6,1.3,2.2,.15,"#c8912c",2),i.box(0,.75,3.66,.04,2.2,.15,_n,0);for(let n of[-2.2,2.2])qc(i,n,1.5,3.5,.8,1,!0,"#8a2a22");let e=(n,s,r,o)=>{for(let a=0;a<4;a++){i.push(new Xt().makeRotationY(a*Math.PI/2));let c=s/2,l=r/2,u=Math.hypot(c-l,o);i.quad([-c,n,c],[c,n,c],[l,n+o,l],[-l,n+o,l],"#6d5a46",3,[[0,0],[s,0],[(s+r)/2,u],[(s-r)/2,u]]),i.quad([c,n-.14,c],[-c,n-.14,c],[-c,n,c],[c,n,c],"#8a2a22",0,null,null,[0,0,1]),i.quad([-c,n-.14,c],[-l,n+o-.14,l],[l,n+o-.14,l],[c,n-.14,c],_n,2);for(let h=0;h<Math.round(s*1.6);h++)i.box(it(-c+.15,c-.15,h/(Math.round(s*1.6)-1)),n-.42,c-.03,.07,.3,.03,"#c8912c",0,{t:.4});i.pop()}};e(3.9,12.4,6,2.3),t(6.1,5.4,1.5,Oi,2),e(7.4,8.8,4,2),t(9.3,3.6,1.3,Oi,2),e(10.4,6,.5,2.9),i.lathe([[.32,13.1],[.42,13.35],[.2,13.55],[.34,13.8],[.12,14.05],[.16,14.25],[.02,14.9]],14,"#e0a52e",0,{d:3})}var Zr=(i,t,e,n=512,s=128,r="bold 84px Georgia")=>ln(n,s,o=>{o.fillStyle=t,o.fillRect(0,0,n,s),o.strokeStyle=e,o.lineWidth=7,o.strokeRect(10,10,n-20,s-20),o.fillStyle=e,o.font=r,o.textAlign="center",o.textBaseline="middle",o.fillText(i,n/2,s/2+5,n-50)});function Ts(i,t,e){let n=new he,s=new lt;s.box(0,-.05,-.04,t+.12,e+.1,.06,_n,2);let r=new Lt(s.geo(),ye("solid")),o=new Lt(new ze(t,e),ye("plain",{vertexColors:!1,map:i}));return o.position.y=e/2,n.add(r,o),n}function rf(i,t,e,n,s){for(let r of s)for(let o of[-1,1])i.sweep([[o*(e/2-.24),n,r,n],[o*e/2,n,r,n]],18,"#161618",0,{n:1}),i.sweep([[o*e/2,n,r,n*.55],[o*(e/2+.02),n,r,n*.5]],14,"#b9bec2",0,{n:1})}function of(i,t="#c23a22"){i.box(0,.75-.2,.3,2.2,.25,6.6,"#2a2a2e",0),rf(i,6,2.3,.5,[-2.1,1.7,2.75]),i.box(0,.75,-2.55,2.3,1.05,1.7,t,0,{t:.98}),i.box(0,.75+1.05,-2.45,2.26,1,1.45,t,0,{t:.94,tz:.86,sh:.06}),i.box(0,.75+1.12,-3.13,1.95,.72,.1,"#1e2c34",6,{t:.94,sh:.12});for(let r of[-1,1])i.box(r*1.1,.75+1.12,-2.5,.09,.65,.85,"#1e2c34",6,{t:.97}),i.ball(r*.82,.75+.35,-3.42,.17,.17,.07,"#fff2cf",5,10),i.box(r*.45,.75+.75,-3.42,.5,.22,.05,"#2a6b4a",0),i.box(r*1.32,.75+1.25,-3.1,.08,.42,.22,"#222",0);i.box(0,.75+.1,-3.43,1.15,.5,.06,"#d9b13a",0);for(let r=0;r<5;r++)i.box(0,.75+.16+r*.09,-3.47,1.05,.04,.03,"#3a2a18",0);i.box(0,.75-.3,-3.5,2.35,.25,.2,"#e9e2cc",0);for(let r=0;r<9;r++)i.box(-1.04+r*.26,.75-.28,-3.61,.13,.2,.02,r&1?"#c23a22":"#222",0);i.box(0,.75+2.05,-2.5,2.4,.5,1.5,"#e8b52c",0,{t:.92,tz:.7});for(let r=0;r<8;r++)i.box(-.98+r*.28,.75+2.12,-3.24+.02,.17,.3,.04,["#2b5fa8","#c23a22","#2e8b57","#f4efe2"][r%4],0,{t:.5});let n=.75+.05,s=1.75;for(let r of[-1,1]){i.box(r*1.14,n,.95,.08,s,4.9,"#d9862c",2);for(let o=0;o<8;o++)if(i.box(r*1.2,n,-1.45+o*.68,.08,s,.09,"#7a3b1c",0),o<7){let a=["#2b5fa8","#2e8b57","#c23a22"][o%3];i.box(r*1.19,n+.35,-1.11+o*.68,.03,.42,.42,a,0),i.box(r*1.2,n+.45,-1.11+o*.68,.04,.22,.22,"#f2c230",0)}i.box(r*1.2,n+s,.95,.1,.09,4.95,"#e8b52c",0)}i.box(0,n,-1.5,2.3,s+.4,.1,"#d9862c",2),i.box(0,n,3.4,2.3,s,.08,"#e8b52c",2),i.box(0,n+.1,.95,2.2,s-.35,4.75,"#8a6a42",7);for(let r=0;r<14;r++)i.ball(-.8+r%4*.53,n+s-.12,-.9+Math.floor(r/4)*1.15,.42,.3,.5,r%3?"#b8a06a":"#a08a58",7,7);i.at(0,n+.55,3.46),i.box(0,0,0,1.8,.5,.02,"#20472f",0),i.pop();for(let r of[-1,1])i.box(r*.95,.75+.05-.2,3.62,.22,.14,.05,"#ff2a18",5)}function S0(i){let t="#e9ece6",e="#2f7d53";rf(i,7,2.4,.48,[-2.5,2.3]),i.box(0,.5,0,2.42,1,8,t,0,{t:.995}),i.box(0,1.5,0,2.4,1.05,7.96,e,0,{t:.96}),i.box(0,2.55,0,2.3,.32,7.8,t,0,{t:.9,tz:.98}),i.box(0,1.05,0,2.45,.22,8.02,e,0),i.box(0,.78,0,2.45,.09,8.02,"#e8b52c",0);for(let n of[-1,1])for(let s=0;s<7;s++)i.box(n*1.185,1.62,-2.75+s*.98,.06,.72,.8,"#22333c",6,{t:.98,sh:0});i.box(0,1.55,-3.98,2.1,.95,.06,"#22333c",6,{t:.97}),i.box(0,1.6,3.98,1.8,.7,.05,"#22333c",6),i.box(0,2.6,-4,1.7,.24,.06,"#ffb52e",5);for(let n of[-1,1])i.ball(n*.88,.85,-4.02,.16,.13,.05,"#fff2cf",5,10),i.box(n*.98,.85,4.02,.2,.28,.04,"#ff2a18",5),i.box(n*1.35,1.7,-3.9,.09,.42,.2,"#222",0);i.box(0,.42,-4.05,2.4,.24,.14,"#2a2a2e",0),i.box(0,2.95,.3,1.9,.06,5,"#8f9498",0);for(let n=0;n<7;n++)i.box(-.5+n%2*.95,3,-1.7+n*.62,.8,.35+.15*(n%3),.55,["#7a3b1c","#35608c","#b08a4a","#5a6a3a"][n%4],7)}function w0(i,t="#e8e6df"){rf(i,3.4,1.55,.29,[-1.12,1.12]),i.sweep([[0,.52,-1.72,.62,.16,3.5],[0,.6,-1.55,.74,.25,4],[0,.66,-.8,.78,.3,4.5],[0,.68,.4,.78,.32,4.5],[0,.68,1.4,.76,.31,4],[0,.62,1.74,.66,.22,3.5]],26,t,0,{d:4}),i.sweep([[0,.98,-.88,.6,.04,4],[0,1.17,-.28,.62,.22,4],[0,1.22,.5,.62,.26,4],[0,1.17,1.15,.6,.24,4],[0,.98,1.5,.58,.05,4]],22,"#1d2a31",6,{d:4}),i.sweep([[0,1.41,-.2,.5,.03,4],[0,1.47,.3,.56,.035,4],[0,1.42,1.1,.5,.03,4]],18,t,0,{d:3});for(let e of[-1,1])i.ball(e*.56,.7,-1.62,.15,.1,.09,"#fff2cf",5,10),i.box(e*.6,.68,1.66,.18,.2,.1,"#ff2a18",5),i.box(e*.86,.95,-.62,.14,.13,.1,t,0);i.box(0,.42,-1.72,1.3,.12,.1,"#26262a",0),i.box(0,.42,1.72,1.3,.14,.1,"#26262a",0),i.box(0,1.52,.45,1.1,.04,1.3,"#8f9498",0),i.box(-.2,1.56,.5,.6,.26,.8,"#b0552c",7),i.box(.32,1.56,.35,.35,.2,.6,"#35608c",7)}function Yc(i="#c9a37a",t="#8a6242"){let e=new lt;e.sweep([[0,.98,.82,.14,.18],[0,1,.62,.27,.32],[0,.97,.1,.31,.36],[0,1,-.42,.27,.36],[0,1.12,-.68,.17,.26],[0,1.28,-.92,.13,.17],[0,1.34,-1.08,.115,.15],[0,1.26,-1.27,.09,.115],[0,1.17,-1.42,.075,.085],[0,1.14,-1.48,.06,.06]],16,i,7,{d:3,us:.3,vs:.5}),e.ball(0,1.4,-.44,.13,.14,.2,i,7,10);for(let n of[-1,1])e.sweep([[n*.09,1.44,-1.06,.032],[n*.19,1.56,-1.06,.024],[n*.17,1.74,-1.1,.006]],7,"#3d342c",0,{up:[0,0,1]}),e.sweep([[n*.1,1.38,-1.04,.025,.05],[n*.24,1.34,-1,.015,.055],[n*.3,1.28,-.98,.005,.02]],7,t,0,{up:[0,1,0]}),e.ball(n*.095,1.34,-1.19,.02,.026,.026,"#120c08",0,7);return e.sweep([[0,1.17,.84,.03],[0,.9,.93,.022],[0,.55,.92,.018],[0,.45,.92,.045],[0,.3,.92,.01]],7,t,0,{up:[0,0,1]}),e.sweep([[0,.74,-.92,.012],[0,.98,-1,.012],[.1,1.2,-.86,.012],[0,1.42,-.82,.012],[-.1,1.2,-.86,.012],[0,.98,-1,.012]],6,"#c8391f",0,{up:[1,0,0]}),e.lathe([[.05,.62],[.045,.7],[.02,.75]],8,"#d9a52c"),[e,i,t,.88,[[-.16,.55],[.16,.55],[-.15,-.45],[.15,-.45]],.055]}function af(i="#e8e0cf"){let t=new lt,e=Xe(5);t.ball(0,.55,.05,.24,.23,.4,i,7,14);for(let n=0;n<50;n++){let s=e()*6.28,r=Math.acos(1-1.7*e());t.ball(Math.sin(r)*Math.cos(s)*.22,.55+Math.cos(r)*.2,.05+Math.sin(r)*Math.sin(s)*.37,.08,.07,.08,i,7,6)}t.sweep([[0,.66,-.3,.1,.12],[0,.75,-.42,.085,.1],[0,.7,-.56,.055,.06],[0,.67,-.62,.035,.035]],10,"#3a2c22",0,{d:3});for(let n of[-1,1])t.sweep([[n*.07,.78,-.4,.02,.03],[n*.17,.73,-.38,.006,.02]],6,"#3a2c22",0,{n:2});return[t,i,"#3a2c22",.42,[[-.12,.28],[.12,.28],[-.11,-.2],[.11,-.2]],.03]}function ra(i,t){let[e,,n,s,r,o]=i,a=new he,c=[],l=new Lt(i.body||(i.body=e.geo()),t);l.castShadow=!0,a.add(l);let u=new lt;u.sweep([[0,.06,0,o*1.7],[0,-s*.35,.02,o*1.05],[0,-s*.5,0,o*1.1],[0,-s*.9,0,o*.8],[0,-s,-.01,o*1.15]],8,n,0,{up:[0,0,1],d:2});let h=i.leg||(i.leg=u.geo());for(let[f,d]of r){let p=new Lt(h,t);p.position.set(f,s,d),p.castShadow=!0,a.add(p),c.push(p)}return a.userData.legs=c,a}function $c(i,t,e={}){let n=e.j||["#8f3a4a","#35608c","#b0552c","#4f6a3a","#7a4a8a"][t()*5|0],s=e.p||["#4a4038","#2f3a4a","#6a5a46"][t()*3|0],r="#a8714b";for(let a of[-1,1])i.sweep([[a*.09,.86,0,.085],[a*.1,.45,.01,.065],[a*.1,.08,0,.05]],9,s,7,{up:[0,0,1],d:2}),i.sweep([[a*.1,.05,.05,.05,.045],[a*.1,.04,-.14,.045,.035]],8,"#2a1c14",0,{n:2});i.sweep([[0,.8,0,.16,.12],[0,1,0,.17,.125],[0,1.3,0,.19,.12],[0,1.42,0,.09,.075],[0,1.47,0,.05,.05]],14,n,7,{up:[0,0,1],d:3}),i.ball(0,1.6,0,.095,.12,.105,r,0,12),i.ball(0,1.585,-.11,.017,.022,.02,r,0,6);let o=e.wave;i.sweep([[-.19,1.36,0,.06],[-.25,1.12,-.02,.05],[-.24,.88,-.08,.04]],8,n,7,{up:[0,0,1],d:2}),i.ball(-.24,.83,-.09,.04,.055,.035,r,0,7),o?(i.sweep([[.19,1.36,0,.06],[.36,1.5,-.03,.05],[.4,1.76,-.05,.038]],8,n,7,{up:[0,0,1],d:2}),i.ball(.405,1.83,-.05,.045,.06,.03,r,0,7)):(i.sweep([[.19,1.36,0,.06],[.25,1.12,-.02,.05],[.24,.88,-.08,.04]],8,n,7,{up:[0,0,1],d:2}),i.ball(.24,.83,-.09,.04,.055,.035,r,0,7)),i.lathe([[.108,1.64],[.115,1.73],[.095,1.755],[0,1.76]],14,"#8b8f8a",7),i.sweep([[-.075,1.68,-.075,.012,.035],[0,1.685,-.112,.012,.035],[.075,1.68,-.075,.012,.035]],6,"#a02838",0,{n:6}),i.box(0,1.67,-.122,.05,.045,.01,"#f2c230",0)}var E0=[2.35,0,-2.35],lf=[1e7,10000001],Mt,xe,ct,Oe,ue,Ue,oa,aa,hf,Jc=0,ns,vn;function A0(i){let t=Mt=Rn[i];return xe=t.END,ct=t.GAP||lf,Oe=t.BR||lf,ue=t.GAL||lf,Ue=t.DROPS,oa=t.EV,aa=t.AP,hf=t.CHAI,ns=t.HK,vn=t.P,Jc=t.GAL?st((ue[0]+ue[1])/2):0,t}function st(i){let t=0;for(;t<ns.length-2&&i>ns[t+1][0];)t++;let e=ns[t],n=ns[t+1],s=h=>{let f=ns[Math.max(h-1,0)],d=ns[Math.min(h+1,ns.length-1)],p=ns[h];return(p[1]-f[1])*(d[1]-p[1])<=0?0:(d[1]-f[1])/(d[0]-f[0])},r=n[0]-e[0];if(r<3)return i>=n[0]?n[1]:e[1];let o=te((i-e[0])/r),a=e[0]>ct[0]-6&&e[0]<ct[0]+.9?.12:s(t)*1,c=n[0]===ct[0]?.26:s(t+1),l=o*o,u=l*o;return(2*u-3*l+1)*e[1]+(u-2*l+o)*r*a+(-2*u+3*l)*n[1]+(u-l)*r*c}var vi=i=>(st(i+.4)-st(i-.4))/.8;function js(i){let t=0;for(;t<vn.length-2&&i>=vn[t+1][1];)t++;return vn[t][0]}function cf(i){let t=0;for(;t<vn.length-2&&i>=vn[t+1][1];)t++;let e=vn[t][0]==="bridge"||vn[t+1][0]==="bridge"?3:vn[t+1][0]==="gallery"||vn[t][0]==="gallery"?6:13,n=vn[t],s=n,r=0;return i>vn[t+1][1]-e?(s=vn[t+1],r=be(0,2*e,i-vn[t+1][1]+e)):t&&i<vn[t][1]+e&&(s=n,n=vn[t-1],r=be(0,2*e,i-vn[t][1]+e)),[n,s,r]}var Zc=(i,t,e)=>{let n=-e;if(i[0]==="bridge")return-34+10*Qi(t*.06,e*.06)+(n>30?(n-30)*.14:0);let s=i[2];if(n<=s)return n<4?0:(n-4)*i[3]+(i[0]==="orchard"?-(Math.floor((n-4)/6.4)*0):0);let r=n-s,o=(s-4)*i[3]+r*i[4];return i[0]==="forest"?o+=(r<4?r*.35:1.4)+be(0,18,r)*ts(t*.045,e*.05,4)*4.5:i[0]==="gallery"?o=Math.min(o,13+Qi(t*.1,e*.1)*4+r*.05):i[0]==="wall"?o=Math.min(o,2.6+Qi(t*.07,3)*2.6+r*.13+be(3,20,r)*ts(t*.04,e*.05,3)*4):i[0]==="cliff"?o=Math.min(o,10+Qi(t*.05,e*.04)*9+r*.12)+ts(t*.2,e*.25,3)*.9*be(0,2,r):o+=be(0,20,r)*ts(t*.03,e*.03,3)*5,i[4]>0&&r>70&&(o-=(r-70)*(i[4]+.4)),o};function yn(i,t){if(t>3.9){let o=cf(i),a=c=>c[0]==="bridge"?-34:-(t-3.9)*(t>6?.42:.06)-(t>6?.3:0);return st(i)+it(a(o[0]),a(o[1]),o[2])}if(t>-3.9)return st(i);let[e,n,s]=cf(i),r=s<.001?Zc(e,i,t):s>.999?Zc(n,i,t):it(Zc(e,i,t),Zc(n,i,t),s);return t<-5&&(r+=(Qi(i*.35,t*.35)-.5)*.22*be(5,9,-t)),st(te(i))*0+st(i)+r}var R0=i=>{let[t,e,n]=cf(i);return[it(t[6],e[6],n),it(t[5],e[5],n)]};var C0={},la=(i,t)=>C0[i]||(C0[i]=Object.assign(t(),{kept:1})),i2=i=>Mt.snow[0]>1e5?0:be(Mt.snow[0],Mt.snow[1],i),Ge=(...i)=>new N(...i),ii=60,ca={fira:[10,19.8,.72],firb:[9.6,15.2,.72],firc:[9.6,19.8,.72],apple1:[4.75,4.836,.15],apple2:[4.75,4.836,.15],rhodo:[4.75,4.836,.15],willow:[4.75,4.836,.15],bush1:[2,1.5,.08],bush2:[2,1.5,.08],bush3:[2,1.5,.08],fern:[2.7,.9,.05],grass1:[2.6,.975,.04],grass2:[2.6,.975,.04],grass3:[2.6,.975,.04],rock1:[3.7,2.31,.15],rock2:[3.7,2.31,.15],rock3:[3.7,2.31,.15],rock4:[3.7,2.31,.15],rock5:[3.7,2.31,.15],rock6:[3.7,2.31,.15]},Kc=class{get sk(){return this.SK||(this.SK=(Mt.shops||(this.st==="kullu"?[[1220],[1238]]:[])).map(t=>t[0]))}constructor(t,e){this.sc=new he,t.add(this.sc),this.up=t,this.tx=e,this.solid=la("solid",()=>ye("solid")),this.two=la("two",()=>ye("solid",{side:He})),this.st=Mt.id,this.mv=[],this.ch=[],this.r=Xe(5)}dispose(){this.up.remove(this.sc),this.sc.traverse(t=>{t.geometry?.dispose?.(),t.isInstancedMesh&&t.dispose();let e=t.material;e&&!e.kept&&(e.map&&!e.map.kept&&e.map.dispose?.(),e.dispose())})}put(t,e,n=this.solid,s={}){if(!t.p.length)return;let r=new Lt(t.geo(),n);return r.castShadow=s.sh!==!1,r.receiveShadow=!0,this.sc.add(r),this.ch.push([e,s.r||45,r]),r}get steps(){return[()=>this.back(),()=>this.land(),()=>this.road(),()=>this.plants(),()=>this.houses(),()=>this.houses2(),()=>Mt.GAL&&this.gallery(),()=>Mt.BR&&this.bridge(),()=>this.edge(),()=>this.extra()]}back(){let t={kullu:{p:{rep:1.75,lo:.8,hi:.2,gain:1.5},r:{rep:1.75,lo:.72,hi:.36,gain:1.9},v:{rep:1.6,lo:.34,hi:.16,gain:1.75},y:[0,0,0]},shimla:{p:{rep:1.6,lo:.84,hi:.42,gain:1.7},r:{rep:1.75,lo:.74,hi:.4,gain:1.9},v:{rep:1.5,lo:.36,hi:.14,gain:1.8},y:[0,-150,0]},rohtang:{p:{rep:1.6,lo:.7,hi:.12,gain:1.35},r:{rep:1.6,lo:.62,hi:.22,gain:1.35},v:{rep:1.5,lo:.4,hi:.2,gain:1.3},y:[900,300,-30]},spiti:{p:{rep:1.6,lo:.62,hi:.1,gain:1.5},r:{rep:1.6,lo:.5,hi:.16,gain:1.6},v:{rep:1.5,lo:.3,hi:.14,gain:1.6},y:[1500,500,-78]},night:{p:{rep:1.75,lo:.66,hi:.1,gain:1.5},r:{rep:1.75,lo:.62,hi:.3,gain:1.6,lit:0},v:{rep:1.6,lo:.34,hi:.2,gain:1.5,lit:1},y:[0,0,0]}}[Mt.id],e=(r,o,a,c,l)=>{let u=new Lt(new ze(o,a),r);return u.frustumCulled=!1,u.renderOrder=l,u.position.z=c,u.userData.d=-c,u.userData.w=o,this.sc.add(u),u};this.sky=e(Jp(this.tx.sky),6e4,15e3,-32e3,-20),this.sky.y0=6200,this.peaks=e(Uc(this.tx.peaks,t.p),53e3,53e3/1.75*.27,-3e4,-19),this.peaks.y0=1500+t.y[0],this.ridge=e(Uc(this.tx.ridge,t.r),17500,17500/1.75*.32,-9e3,-18),this.ridge.y0=-560+t.y[1],this.val=e(Uc(this.tx.valley,t.v),1309,1309/1.6*.38,-480,-17),this.val.y0=-72+t.y[2];let n=new De({uniforms:ne,depthWrite:!1,depthTest:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Nc+`uniform vec3 uHaze,uPic;uniform float uRain;void main(){vec3 q=mix(uDry>.5?vec3(.42,.33,.24)*uPic:snow(cameraPosition.x+200.)>.2?vec3(.62,.68,.76)*uPic:vec3(.20,.29,.27)*uPic,uHaze*mix(vec3(.72,.86,1.06),vec3(1.),uRain),.74+.2*uRain);gl_FragColor=vec4(q,1.);${ni}
}`});this.fill=e(n,2e4,9e3,-9100,-18.5),this.fill.y0=-4750;let s=new De({uniforms:ne,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:bs+`uniform float uTime,uRain;uniform vec3 uHaze;varying vec2 vU;void main(){vec2 p=vec2(vU.x*9.+uTime*.012,vU.y*2.2);float n=fb(p+vec2(fb(p*2.+uTime*.02),0.));float a=smoothstep(.42,.85,n)*smoothstep(0.,.35,vU.y)*smoothstep(1.,.5,vU.y)*(.5+.4*uRain);gl_FragColor=vec4(mix(uHaze*1.12,vec3(1.),.25*(1.-uRain)),a);${ni}
}`});this.cl=e(s,1700,170,-700,-17.5),this.cl.y0=-20}land(){let t=[-150,-125,-104,-88,-75,-64,-55,-47.5,-41,-35.5,-31,-27.5,-24.5,-21.5,-18.5,-16,-13.8,-12,-10.6,-9.5,-8.6,-7.8,-7.1,-6.5,-6,-5.5,-5,-4.5,-3.8],e=[3.8,4.5,5.2,6,7,8.5,11,15],n=la("land",()=>ye("land",{side:He}));for(let s=-80;s<xe+140;s+=ii)for(let r of[t,e]){let o=r.length,a=[],c=[],l=[],u=[],h=[],f=2.5,d=ii/f;for(let g=0;g<=d;g++){let v=s+g*f,[S,y]=R0(v);for(let E of r){let M=yn(v,E)-(Math.abs(E)<4?.05:0),_=.6,b=(yn(v-_,E)-yn(v+_,E))/(2*_),C=Math.abs(E)<5?0:(yn(v,E-_)-yn(v,E+_))/(2*_),A=Math.hypot(b,1,C);a.push(v,M,E),c.push(b/A,1/A,C/A),l.push(E<0?S:0,y);let P=.88+.24*Qi(v*.05,E*.05);u.push(P,P,P)}}for(let g=0;g<d;g++)for(let v=0;v<o-1;v++){let S=g*o+v;s+g*f>=Oe[0]-1&&s+g*f<Oe[1]-1&&Math.max(Math.abs(r[v]),Math.abs(r[v+1]))<=(r===e?7:6)||h.push(S,S+1,S+o,S+1,S+o+1,S+o)}let p=new ve,x=(g,v,S)=>p.setAttribute(g,new Kt(v,S));x("position",a,3),x("normal",c,3),x("aL",l,2),x("color",u,3),p.setIndex(h);let m=new Lt(p,n);m.receiveShadow=!0,this.sc.add(m),this.ch.push([s+ii/2,ii/2+(r===t?75:30),m])}}road(){let t=la("road",()=>ye("road",{vertexColors:!1})),e=[-4.3,-3.6,0,3.6,4.3],n=(s,r)=>{let o=[],a=[],c=[],l=0,u=Math.max(1,Math.round((r-s)/1)),h=e.length;for(let p=0;p<=u;p++){let x=it(s,r,p/u),m=(st(Math.min(x+.3,r))-st(Math.max(x-.3,s)))/.6,g=Math.hypot(m,1);for(let v of e)o.push(x,st(p===u?r-1e-4:x)+.02-(Math.abs(v)>4?.1:0),v),a.push(-m/g,1/g,0);l++}for(let p=0;p<u;p++)for(let x=0;x<h-1;x++){let m=p*h+x;c.push(m,m+1,m+h,m+1,m+h+1,m+h)}let f=new ve;f.setAttribute("position",new Kt(o,3)),f.setAttribute("normal",new Kt(a,3)),f.setIndex(c);let d=new Lt(f,t);d.receiveShadow=!0,this.sc.add(d),this.ch.push([(s+r)/2,(r-s)/2+30,d])};for(let s=-80;s<xe+140;s+=ii){let r=s+ii;s<ct[1]&&r>ct[0]?(n(s,ct[0]),n(ct[1],r)):n(s,r)}}plants(){let t=Xe(11),e=[],n=(d,p,x,m,g={})=>e.push([d,p,(g.y??yn(p,x))-ca[d][2]*m+(g.up||0),x,m,g.f??(t()<.5?-1:1),(.82+t()*.32)*(/rock/.test(d)?.62:/grass/.test(d)?.85:1)]),s=d=>d[t()*d.length|0],r=["fira","firb","firc"],o=["rock1","rock2","rock3","rock4","rock5","rock6"],a=this.st==="spiti",c=["apple1","apple2"];for(let d=-60;d<xe+110;d+=1){let p=js(d),x=d>Oe[0]-3&&d<Oe[1]+3,m=d>ue[0]-8&&d<ue[1]+18,g=i2(d),v=a?.34:1-.93*g,S=a?0:1-.72*g,y=a?["bush1","bush3"]:["bush1","bush2","bush3","fern"];if(x||(t()<.8*v&&!m&&n(t()<.62?s(["grass1","grass3"]):"grass2",d+t(),-5.1-t()*1.6,.5+t()*.45),t()<.55*v&&n(s(["grass1","grass2","grass3"]),d+t(),4.5+t()*.5,.38+t()*.2),t()<.5*v&&n(s(["grass1","grass3"]),d,6.4+t()*2,.6+t()*.4),t()<.05*v&&n(s(["fern","bush1"]),d,5.4,.6),(a||g>.5)&&t()<.1&&n(s(o),d,5.6+t()*2,.18+t()*.25)),p==="orchard"){if(d%5===0)for(let E=0;E<6;E++)t()<.88&&n(s(c),d+t()*1.6+E%2*2.4,-10.5-E*4.6-t(),.95+t()*.3);t()<.5&&n(s(["grass1","grass2"]),d,-8-t()*22,.7+t()*.5),t()<.35&&n(s(r),d,-46-t()*50,.7+t()*.5)}if(p==="fields"&&(t()<.13&&n("willow",d,-15-t()*24,.9+t()*.6),t()<.35&&n(s(["grass1","grass2"]),d,-7-t()*26,.6+t()*.5),t()<.12&&n(s(o),d,-6.5-t()*30,.25+t()*.5),t()<.05&&n("willow",d,-7.8-t()*3,.8+t()*.3)),p==="forest"){t()<.75*S&&n(s(r),d,-11-Math.pow(t(),1.3)*14,.75+t()*.5);for(let E=0;E<2;E++)t()<S&&n(s(r),d+t(),-24-t()*48,.8+t()*.55);t()<.75*v&&n(s(["fern","bush1","bush2","bush3","fern"]),d,-6.6-t()*7,.7+t()*.8),t()<.28&&n(s(o),d,-7.5-t()*10,.35+t()*.9),this.st==="shimla"&&t()<.13&&n("rhodo",d,-8.4-t()*3.5,.9+t()*.35)}if(p==="rail"&&(t()<.7&&n(s(r),d,-21-t()*12,.75+t()*.5),t()<.9&&n(s(r),d+t(),-30-t()*44,.8+t()*.55),t()<.09&&n("rhodo",d,-15.5-t()*4,1+t()*.3),t()<.35&&n(s(["grass1","grass3","fern"]),d,-6-t()*1.6,.5+t()*.3),t()<.4&&n(s(["bush1","bush2","fern"]),d,-13-t()*4,.7+t()*.6)),p==="view"&&(t()<.55*S&&n(s(r),d,-17-t()*46,.7+t()*.55),t()<.4*v&&n(s(y),d,-6.8-t()*3,.8+t()*.7),t()<(a||g>.4?.3:.14)&&n(s(o),d,-7-t()*4,.3+t()*.5),!a&&t()<.05*v&&n(this.st==="shimla"?"rhodo":s(c),d,-10-t()*4,.95)),p==="wall"&&(t()<.1&&n(s(o),d,-8-t()*8,.3+t()*.6),t()<.16&&n(s(r),d,-10-t()*34,.45+t()*.45)),p==="cliff"&&(t()<.18&&n(s(o),d,-5.6-t()*1.2,.2+t()*.45),t()<.07&&n("willow",d,-14-t()*18,.7+t()*.3)),p==="open"&&(t()<.1&&n(s(o),d,-14-t()*40,.3+t()*.8),t()<.05&&n(s(r),d,-40-t()*50,.4+t()*.4)),p==="camp"&&(t()<.6&&n(s(r),d,-32-t()*40,.7+t()*.55),t()<.16&&n(s(["bush1","bush2","fern"]),d,-9-t()*14,.7),t()<.4&&n(s(["grass1","grass2"]),d,-7-t()*20,.6)),(p==="village"||p==="town"||p==="end"&&!g)&&(a?(t()<.1&&n("willow",d,-19-t()*22,1+t()*.5),t()<.16&&n(s(o),d,-7-t()*34,.2+t()*.4)):(t()<.42&&n(s(r),d,-52-t()*42,.65+t()*.45),t()<.1&&n(this.st==="shimla"?"rhodo":s(c),d,-20-t()*12,1),t()<.1&&n(s(["bush1","bush2","fern"]),d,-6.2,.8))),p==="gallery"&&t()<.55*S&&n(s(r),d,-9-t()*20,.6+t()*.4,{y:st(d)+8.2+t()*3}),x)for(let E=0;E<2;E++)t()<(a?0:S)?n(s(r),d,-22-t()*90,.7+t()*.5):t()<.4&&n(s(o),d,-20-t()*60,.8+t())}if(Mt.BR)for(let d=0;d<5;d++)n(s(o),Oe[0]-3+t()*3,-5-d*2.4,1.2);let l=new Map;for(let d of e){if(d[3]<-5.6&&Ue.some(x=>Math.abs(x-d[1])<(d[3]<-9?0:2.2))||this.sp.some(x=>d[1]>x[0]&&d[1]<x[1]&&d[3]<x[2]&&d[3]>x[3]))continue;let p=d[0]+"_"+Math.floor(d[1]/ii)+(/fir|apple|rhodo|willow/.test(d[0])&&d[3]>-14&&(d[3]>0?0:(d[1]*7|0)%3)===0?"_s":"");(l.get(p)||l.set(p,[]).get(p)).push(d)}let u={},h={};for(let d in ca){let[p,x]=ca[d];u[d]=new ze(p,x).translate(0,x/2,0),this.tx[d].anisotropy=2,this.tx[d].kept=1,h[d]=la("s_"+d,()=>Zp(this.tx[d],/fir/.test(d)?.1:/apple|rhodo|willow/.test(d)?.07:/rock/.test(d)?0:.05,/grass|fern|bush/.test(d)?.3:.42)),h[d].map=this.tx[d]}let f=new Xt;this.spr=[];for(let[d,p]of l){let x=p[0][0];p.sort((y,E)=>E[3]-y[3]);let m=u[x].clone(),g=new Float32Array(p.length*3),v=new Gs(m,h[x],p.length);p.forEach((y,E)=>{v.setMatrixAt(E,f.makeScale(y[4]*y[5],y[4],1).setPosition(y[1],y[2],y[3]));let M=y[6];g.set([M,M*.99,M*.94],E*3)}),m.setAttribute("aT",new Hs(g,3)),v.frustumCulled=!1,this.sc.add(v);let S=(+d.split("_")[1]+.5)*ii;this.ch.push([S,ii/2+8+(/fir/.test(x)?46:/apple|rhodo|willow/.test(x)?16:0),v]),/grass|fern|bush/.test(x)&&this.spr.push(v),d.endsWith("_s")&&(v.castShadow=!0,v.customDepthMaterial=new Ur({depthPacking:yu,map:this.tx[x],alphaTest:.5,side:He}))}}hs(t,e,n={}){let s=new lt;return s.at(t,yn(t,e)+(n.up??.05),e,n.a||0,0,0,n.s||1),ef(s,this.r,n),s.pop(),this.put(s,t)}houses(){let t=this.r;if(this.wins=[],this.st!=="kullu")return this.place();for(let[e,n]of[[-34,-12.6],[-20,-13],[-6,-12.4],[9,-13],[38,-12.6],[54,-13.4],[84,-12.8],[99,-12.4],[131,-13],[147,-12.6],[196,-12.8],[212,-13.2],[245,-12.6]])this.hs(e,n,{a:(t()-.5)*.14});for(let e=-50;e<255;e+=12.5)this.hs(e+t()*4,-27-t()*5,{a:(t()-.5)*.4,up:.4});for(let e of Ue.slice(1,4))this.hs(e+7.5,-12.4,{a:-.08,lit:e>1200});for(let[e,n]of[[300,-30],[350,-36],[480,-13],[556,-28],[1238,-13]])this.hs(e,n,{a:(t()-.5)*.4,up:.5})}houses2(){let t=this.r;if(this.st!=="kullu")return this.place2();for(let n of[1546,1560,1589,1603,1636,1651,1664,1792,1806,1820])this.hs(n,-12.8-t()*.8,{a:(t()-.5)*.14,lit:n<1600});for(let n=1545;n<1860;n+=12.5)(n<1712||n>1790)&&this.hs(n+t()*4,-27.5-t()*5,{a:(t()-.5)*.4,up:.4,lit:n<1600});for(let n of[Ue[0],Ue[4]])this.hs(n+8.5,-12.8,{a:-.08});{let n=new lt,s=1752;n.at(s,st(s)+.6,-19),sf(n),n.pop(),this.put(n,s,this.solid,{r:50});let o=new lt;for(let a=0;a<7;a++)o.box(s,st(s)-.5,-10.2-a*.5,8-a*.3,.55+a*.16,.55,"#a9a294",1);for(let a of[-6,6])for(let c=0;c<3;c++)o.at(s+a,st(s),-8.4),o.lathe([[.5,0],[.5,.3],[.3,.5],[.42,1],[.2,1.3],[.05,1.7]],12,"#a9a294",1),o.pop();this.put(o,s)}let e=(n,s,r)=>{let o=new lt;o.at(n,st(n),-7.6),nf(o,t,r),o.pop(),this.put(o,n);let a=Ts(Zr(s,r,"#f6e6b8"),3.5,.64);a.position.set(n,st(n)+2.72,-5.95),this.sc.add(a),this.ch.push([n,40,a])};e(24,"CHAI","#8f1d2c"),e(69,"APPLE JUICE","#20472f"),e(115,"HOT MOMOS","#8f1d2c"),e(228,"KULLU SHAWLS","#2b4a7a"),e(1220,"MAGGI POINT","#b5531c"),e(1575,"HOT CHAI","#8f1d2c"),e(1680,"APPLE SHOP","#20472f"),e(1700,"WOOL CAPS","#2b4a7a"),e(1778,"SIDDU","#b5531c");for(let[n,s,r]of[[20,32,1],[66,74,2],[112,120,1],[224,233,1],[1217,1224,1],[1572,1580,1],[1677,1706,3],[1735,1770,5],[1776,1782,1],[1795,1815,4]]){let o=new lt;for(let a=0;a<r+1;a++){let c=it(n,s,(a+.5)/(r+1))+t();o.at(c,st(c)-.02,-5.4-t()*.5,Math.PI+(t()-.5)*1.4),$c(o,t,{wave:c>1730||t()<.5}),o.pop()}this.put(o,(n+s)/2)}}gallery(){let[t,e]=ue,n=new lt,s=Xe(4),r=st((t+e)/2);n.box((t+e)/2,r+5.6,-.2,e-t,1.1,9.4,"#8d877b",0);for(let l=t+.6;l<=e;l+=9.1)n.box(l,r-.4,4.35,1.25,6.2,1,"#b7b0a2",1),n.box(l,r+4.7,4.35,2.4,.9,1.1,"#c4bdb0",1);n.box((t+e)/2,r-.6,-4.75,e-t,6.4,.5,"#8f897d",1),n.box((t+e)/2,r+5.4,4.5,e-t+.6,.75,.75,"#c4bdb0",1),n.grid((l,u)=>{let h=it(t-.4,e+.4,l),f=.3+.7*be(0,.06,l)*be(1,.94,l),d=u*13*f;return Ge(h,r+5.9+d,4.2-u*7.5+2.4*ts(h*.16,d*.3+3,4)*be(0,.12,u))},110,14,"#8a8378",0,{uv:(l,u)=>[l*(e-t),u*15]});for(let l=0;l<n.k.length;l+=3)n.k[l+2]===1&&(n.k[l]*=.5,n.k[l+1]*=.5);let o=this.put(n,(t+e)/2,this.solid,{r:75});this.rock(o);let a=new lt;for(let l=t+5;l<e;l+=9.1)a.box(l,r+5.35,-1.6,1.5,.12,.35,"#ffc277",5);this.put(a,(t+e)/2,this.solid,{r:75,sh:!1}),this.lamp=[0,1].map(()=>{let l=new ko("#ffb669",0,20,1.5);return this.sc.add(l),l});let c=Ts(Zr(Mt.gal,"#20472f","#f6e6b8",900,110),7.5,.9);c.position.set(t+9,r+6.3,5.35),this.sc.add(c),this.ch.push([t+9,30,c])}rock(t){let e=t.geometry,n=e.attributes.aK,s=e.attributes.color,r=e.attributes.position,o=e.attributes.normal;for(let a=0;a<r.count;a++)n.getZ(a)===0&&r.getY(a)>Jc+5.7&&r.getZ(a)<5&&n.setXYZ(a,r.getX(a)*.3,r.getY(a)*.3,1)}bridge(){let t=new lt,[e,n]=Oe,s="#a8402e";for(let l=e;l<n;l+=2){if(l+2>ct[0]&&l<ct[1])continue;let u=st(l+1),h=vi(l+1);t.at(l+1,u,0,0,0,Math.atan(h)),t.box(0,-.62,0,2.04,.58,8.8,"#8a7a66",2),t.pop()}let r=12;for(let l of[-4.5,4.55])for(let u=0;u<=r;u++){let h=it(e,n,u/r),f=it(e,n,Math.min(u+1,r)/r),d=st(h),p=st(f),x=f>ct[0]-1&&h<ct[1]+1,m=l>0?0:4.2;l<0&&!(h>ct[0]&&h<ct[1])?t.box(h,d-.6,l,.32,m+.6,.32,s,0):l>0&&t.box(h,d-.8,l,.25,1.75,.25,s,0),u<r&&!x&&(t.tube([h,d-.5,l],[f,p-.5,l],.2,s,0,6),t.tube([h,d+.95,l],[f,p+.95,l],.06,"#e9e4d6",0,6),t.tube([h,d+.5,l],[f,p+.5,l],.05,"#e9e4d6",0,6),l<0&&(t.tube([h,d+(u?m:0),l],[f,p+(u<r-1?m:0),l],.18,s,0,6),u&&u<r-1&&t.tube(u%2?[h,d,l]:[h,d+m,l],u%2?[f,p+m,l]:[f,p,l],.12,s,0,6)))}for(let l of[ct[0],ct[1]])for(let u=0;u<9;u++)t.at(l+(l===ct[0]?.1:-.1),st(l===ct[0]?l-.05:l+.1)-.3,-4+u,0,0,(u%3-1)*.12),t.box(0,-.1,0,1.1+u*7%4*.35,.12,.8,"#7d6a52",2),t.pop();for(let l of[e+1,ct[0]-9,ct[1]+9,n-1])t.box(l,st(l)-30,0,2.6,29.4,7.6,"#8d877b",1,{t:.92});for(let l of[-1,1]){let u=ct[0]-24+l*0;l>0&&t.box(u,st(u),-4.05,.12,2.2,.12,"#5a3a22",2)}this.put(t,(e+n)/2,this.solid,{r:85});let o=Ts(ln(256,256,l=>{l.fillStyle="#f2c230",l.fillRect(0,0,256,256),l.strokeStyle="#1c1c1c",l.lineWidth=14,l.strokeRect(12,12,232,232),l.fillStyle="#1c1c1c",l.font="bold 58px Arial",l.textAlign="center",l.fillText("JUMP!",128,86),l.beginPath(),l.moveTo(40,210),l.lineTo(120,150),l.lineTo(120,210),l.fill(),l.fillRect(180,180,40,30)}),1.7,1.7);o.position.set(ct[0]-24,st(ct[0]-24)+1.5,-4),this.sc.add(o),this.ch.push([ct[0]-24,30,o]);let a=new De({uniforms:ne,vertexShader:"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:bs+sa+`uniform float uTime,uRain;uniform vec3 uPic;varying vec3 vW;void main(){vec2 p=vW.xz;float a=fb(vec2(p.x*.35,p.y*.12-uTime*.7)),b=fb(vec2(p.x*1.1+3.,p.y*.3-uTime*1.5));float w=smoothstep(.5,.75,a*.6+b*.55);vec3 c=mix(vec3(.05,.26,.27),vec3(.13,.45,.44),a);c=mix(c,vec3(.95),w)*uPic;gl_FragColor=vec4(air(c,vW),1.);${ni}
}`}),c=new Lt(new ze(Oe[1]-Oe[0]+60,260).rotateX(-Math.PI/2),a);c.position.set((e+n)/2,st(ct[1]+2)-29.5,-60),this.sc.add(c),this.ch.push([(e+n)/2,110,c])}edge(){let t=Xe(6);for(let r=-80;r<xe+140;r+=ii){let o=new lt;for(let a=r;a<r+ii;a+=2.3){let c=js(a);if(a>Oe[0]-1&&a<Oe[1]+1||a>ue[0]-3&&a<ue[1]+2)continue;let l=Math.round(a/2.3)&1,u=Math.atan(vi(a));if(c==="view"||c==="orchard"&&a<430){if(Ue.some(h=>Math.abs(h-a)<2.6)||this.sk.some(h=>Math.abs(h-a)<4))continue;o.at(a,st(a)-.4,-4.75,0,0,u),o.box(0,0,0,1.75,1.15+(t()-.5)*.06,.42,l?"#efe9da":"#ddd6c6",9,{t:.94}),o.pop()}if(t()<.93&&c!=="village"&&c!=="town"&&c!=="wall"&&c!=="open"?(o.at(a,st(a)-.3,4.25,0,0,u),o.box(0,0,0,.42,.62,.3,l?"#efe9da":"#c23a22",0,{t:.8}),o.pop()):l&&(o.at(a,st(a)-.3,4.3,0,0,u),o.box(0,0,0,3.2,.5,.3,"#a39c8d",1),o.pop()),(c==="village"||c==="town")&&!Mt.dry&&t()<.1){o.at(a,st(a),-4.7),o.lathe([[.16,0],[.24,.2],[.2,.42],[.25,.46]],10,"#b5552f"),o.ball(0,.62,0,.32,.3,.32,"#3f6b2a",0,7);for(let h=0;h<7;h++)o.ball(Math.cos(h)*.24,.7+.13*Math.sin(h*2.3),Math.sin(h)*.24,.07,.06,.07,["#e8457a","#f2c230","#f4efe2"][h%3],0,5);o.pop()}}this.put(o,r+ii/2,this.solid,{r:45})}let e=new lt;for(let r=-40;r<xe+60;r+=34)r>ue[0]-10&&r<Oe[1]+4||(e.box(r,st(r)-.5,-5.9,.16,7.6,.16,"#6d5a48",2),e.box(r,st(r)+6.5,-5.9,1.4,.1,.1,"#6d5a48",2));this.put(e,xe/2,this.solid,{r:xe+200});let n=[];for(let r=-40;r<xe+26;r+=34)if(!(r>ue[0]-44&&r<Oe[1]+4))for(let o of[-.6,.6])for(let a=0;a<8;a++){let c=l=>[r+o+34*l,it(st(r),st(r+34),l)+6.65-2.2*l*(1-l),-5.9];n.push(...c(a/8),...c((a+1)/8))}let s=new ve;s.setAttribute("position",new Kt(n,3)),this.sc.add(new Dr(s,new Lr({color:2763306})));for(let r=120;r<xe;r+=240){if(r>ue[0]-4&&r<Oe[1])continue;let o=new he,a=new lt;a.box(0,-.3,0,.62,.95,.2,"#efeadb",0),a.sweep([[0,.64,-.1,.31,.24],[0,.64,.1,.31,.24]],16,"#e8b52c",0,{n:1});let c=new Lt(a.geo(),this.solid);c.castShadow=!0;let l=ln(160,140,h=>{h.fillStyle="#efeadb",h.fillRect(0,0,160,140),h.fillStyle="#1c1c1c",h.textAlign="center",h.font="bold 30px Arial",h.fillText(Mt.to,80,48,144),h.font="bold 54px Arial",h.fillText(Math.max(1,Math.round((xe-r)/100))+" km",80,112)}),u=new Lt(new ze(.56,.49),ye("plain",{vertexColors:!1,map:l}));u.position.set(0,.36,.105),o.add(c,u),o.position.set(r,st(r),-4.35),this.sc.add(o),this.ch.push([r,30,o])}for(let[r,o]of[[12,Mt.gate[0]],[xe,Mt.gate[1]]]){let a=new lt,c=st(r);a.at(r,c,0,-Math.PI/2);for(let f of[-4.7,4.7])a.box(f,-.5,0,.5,6.8,.5,"#5a3a22",2),a.box(f,-.4,0,.9,1.2,.9,"#97907f",1);a.box(0,5.5,0,10.4,.3,.4,"#7a5230",2),a.pop();for(let f of[-1,1])a.quad([r+f*1.4,c+6.4,5.6],[r+f*1.4,c+6.4,-5.6],[r,c+7.5,-5.6],[r,c+7.5,5.6],"#6f7680",3,[[0,0],[11,0],[11,1.8],[0,1.8]],null,[f*.6,.8,0]);this.put(a,r,this.two);let l=Ts(Zr(o,"#8f1d2c","#f6e6b8",1024,130),8.6,1.05);l.position.set(r-.35,c+5.25,0),l.rotation.y=-Math.PI/2+0;let u=Ts(Zr(o,"#8f1d2c","#f6e6b8",1024,130),6.6,.86);u.position.set(r+4.4,c+3.3,-5.3);let h=new lt;for(let f of[-3,3])h.box(r+4.4+f,c-.3,-5.4,.16,3.8,.16,"#5a3a22",2);this.put(h,r),this.sc.add(l,u),this.ch.push([r,40,l],[r,40,u])}this.boxes=Ue.map(r=>{let o=new he,a=new lt;a.box(0,-.4,0,.14,1.6,.14,"#5a3a22",2),a.box(0,1.15,0,.8,.5,.55,"#c8281c",0),a.sweep([[-.4,1.65,0,.275,.18],[.4,1.65,0,.275,.18]],14,"#c8281c",0,{n:1}),a.box(0,1.42,.28,.5,.07,.02,"#2a1410",0),a.box(.43,1.2,.1,.05,.62,.05,"#f2c230",0),a.box(.43,1.62,.1,.05,.2,.26,"#f2c230",0);let c=new Lt(a.geo(),this.solid);c.castShadow=!0;let l=new Lt(new No(1.15,.055,10,48),new Hn({color:new Nt(1.9,1,.08),fog:!1})),u=new Lt(new Nr(.8,.8,9,20,1,!0),new De({transparent:!0,depthWrite:!1,side:He,blending:ei,vertexShader:"varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float h;void main(){gl_FragColor=vec4(vec3(1.,.72,.2)*pow(1.-h,2.4)*.05,1.);${ni}
}`}));l.position.y=1.45,u.position.y=4.5;let h=new lt;for(let x of[-1.05,1.05])h.box(x,-.4,0,.12,3.5,.12,"#5a3a22",2);h.box(0,3,0,2.4,.18,.14,"#f2c230",0),h.box(0,.9,0,2.2,.14,.14,"#f2c230",0),h.box(0,3.2,0,1.1,.62,.3,"#26262a",0),h.sweep([[0,3.5,.14,.2],[0,3.5,.34,.2]],16,"#5a6066",0,{n:1}),h.ball(0,3.5,.33,.13,.13,.05,"#7fb8d8",6,12),h.box(.36,3.82,0,.2,.1,.16,"#c8281c",0);let f=new Lt(h.geo(),this.solid),d=new lt;d.at(0,0,0,Math.PI),$c(d,Xe(r),{wave:!0,j:"#e08a1e"}),d.pop();let p=new Lt(d.geo(),this.solid);return f.castShadow=p.castShadow=!0,o.add(c,f,p,l,u),o.position.set(r,st(r),-5.3),o.userData={ring:l,bm:u,kinds:[c,f,p]},this.sc.add(o),this.ch.push([r,30,o]),o})}extra(){let t=[],e=[],n=[],s=[],r=[],o=["#2b5fc0","#f4f1e6","#d2352a","#2e9b57","#f2c230"].map(b=>new Nt(b)),a=(b,C,A)=>{let P=b.distanceTo(C),U=Math.round(P/.66),L=C.clone().sub(b).normalize();for(let F=0;F<U;F++){let B=(F+.5)/U,W=b.clone().lerp(C,B);W.y-=A*4*B*(1-B);let G=o[F%5],Y=t.length/3;for(let[X,j]of[[-.26,0],[.26,0],[-.26,-.22],[.26,-.22],[-.26,-.46],[.26,-.46]])t.push(W.x+L.x*X,W.y+j,W.z+L.z*X),e.push(0,.3,1),n.push(G.r,G.g,G.b),s.push(-j*7);r.push(Y,Y+2,Y+1,Y+1,Y+2,Y+3,Y+2,Y+4,Y+3,Y+3,Y+4,Y+5)}};if(this.st==="kullu"){for(let b of[-14,20,54,88,156,190,224,1560,1594,1628,1696,1730,1764,1798])a(Ge(b,st(b)+6.2,-5.85),Ge(b+34,st(b+34)+6.2,-5.85),1.5);for(let b of[36,140,206,1230,1580,1640,1720,1745,1775])a(Ge(b,st(b)+6.4,-5.9),Ge(b+7,st(b)+5.6,6.5),.9);a(Ge(Oe[0],st(Oe[0])+4.2,-4.6),Ge(ct[0]-3,st(ct[0]-3)+4.3,-4.6),1),a(Ge(ct[1]+3,st(ct[1]+3.5)+4.3,-4.6),Ge(Oe[1],st(Oe[1])+4.2,-4.6),1);for(let b=0;b<5;b++)a(Ge(1752+(b-2)*2.6,st(1752)+15,-19),Ge(1752+(b-2)*9,st(1752)+3.2,-8.2),.8)}else this.flags(a);let c=new ve,l=(b,C,A)=>c.setAttribute(b,new Kt(C,A));l("position",t,3),l("normal",e,3),l("color",n,3),l("aW",s,1),c.setIndex(r);let u=new Lt(c,ye("plain",{side:He,flag:!0}));if(u.frustumCulled=!1,u.castShadow=!0,this.sc.add(u),Mt.water){let b=Mt.water,C=new De({uniforms:ne,transparent:!0,depthWrite:!1,side:He,vertexShader:"varying vec2 vU;varying vec3 vW;void main(){vU=uv;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:bs+sa+`uniform float uTime;uniform vec3 uPic;varying vec2 vU;varying vec3 vW;void main(){float a=fb(vec2(vU.x*7.,vW.y*.5+uTime*2.6)),b=fb(vec2(vU.x*20.,vW.y*1.1+uTime*4.));float w=.45+1.3*a*b*1.4;float al=smoothstep(.0,.2,vU.x)*smoothstep(1.,.8,vU.x)*smoothstep(.25,.5,a+.3*b);gl_FragColor=vec4(air(vec3(.8,.9,.95)*w*uPic,vW),al*.95);${ni}
}`}),A=new ze(4.4,1,1,30),P=A.attributes.position;for(let F=0;F<P.count;F++){let B=P.getY(F)+.5,W=-7-B*22,G=b+P.getX(F)*(1-.35*B)+Math.sin(B*5)*.5;P.setXYZ(F,G,Math.max(yn(G,W),st(b)+B*17)+.5,W)}let U=new Lt(A,C);U.renderOrder=3,this.sc.add(U),this.ch.push([b,45,U]);let L=new lt;L.grid((F,B)=>{let W=B*1.05,G=-6.6-W*22,Y=b+(F-.5)*13;return Ge(Y+ts(Y*.4,W*9,3)*.8,Math.max(yn(Y,G),st(b)+W*17-Math.abs(F-.5)*3)+ts(Y*.5+9,W*8,3)*1.1,G)},26,34,"#6f6a62",1,{uv:(F,B)=>[F*13,B*28],flip:!1}),this.put(L,b,this.two)}let h=1500,f=[],d=Xe(8);for(let b=0;b<h;b++){let C=[d()*34,d()*16,d()*22];f.push(...C,0,...C,1)}let p=new ve,x=new Pr(new Float32Array(f),4);p.setAttribute("position",new ds(x,3,0)),p.setAttribute("e",new ds(x,1,3)),this.vel={value:0},this.rain=new Dr(p,new De({uniforms:{...ne,uV:this.vel},transparent:!0,depthWrite:!1,vertexShader:"attribute float e;uniform float uTime,uRain,uV;varying float a;void main(){vec3 f=vec3(-2.,-17.,0.);vec3 p=position+f*uTime;vec3 c=vec3(cameraPosition.x-1.,cameraPosition.y-9.,cameraPosition.z-18.);p=mod(p-c,vec3(34.,16.,22.))+c;p+=(f-vec3(uV,0.,0.))*e*.03;a=uRain*(.1+.32*e);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying float a;void main(){gl_FragColor=vec4(.8,.86,.92,a);${ni}
}`})),this.rain.frustumCulled=!1,this.rain.renderOrder=9,this.sc.add(this.rain);let m={snow:["vec3(-.9,-1.7,.2)","vec3(1.)",.085,1500,""],petal:["vec3(-.8,-.7,.15)","vec3(.95,.35,.52)",.1,240,""],dust:["vec3(-3.2,-.12,.1)","vec3(.95,.80,.58)",.05,420,"a*=.55;"],fly:["vec3(.0,.0,.0)","vec3(1.6,1.75,.45)",.13,240,"p.xyz+=vec3(sin(uTime*.5+position.y*9.),.6*sin(uTime*.7+position.x*7.),cos(uTime*.4+position.z*5.))*1.1;a*=pow(max(0.,sin(uTime*(.8+fract(position.x))+position.z*5.)),2.)*step(p.y,cameraPosition.y+.5);"]}[Mt.bits||"snow"],g=m[3],v=[];for(let b=0;b<g;b++)v.push(d()*40,d()*18,d()*30);let S=new ve;S.setAttribute("position",new Kt(v,3)),this.snowA={value:0},this.snow=new To(S,new De({uniforms:{uTime:ne.uTime,uA:this.snowA,uPx:this.px={value:800}},transparent:!0,depthWrite:!1,vertexShader:`uniform float uTime,uA,uPx;varying float a;void main(){vec3 p=position;p+=${m[0]}*uTime;p.x+=sin(uTime*.9+position.z*3.)*.5;p.z+=cos(uTime*.7+position.x*2.)*.4;vec3 c=vec3(cameraPosition.x-2.,cameraPosition.y-10.,cameraPosition.z-26.);p=mod(p-c,vec3(40.,18.,30.))+c;a=uA;${m[4]}vec4 m=viewMatrix*vec4(p,1.);float d=-m.z;a*=smoothstep(1.5,5.,d)*smoothstep(34.,16.,d);gl_PointSize=clamp(uPx*${m[2].toFixed(3)}/d,2.2,13.);gl_Position=projectionMatrix*m;}`,fragmentShader:`varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(${m[1]},a*smoothstep(.5,.2,r)*.9);}`})),this.snow.frustumCulled=!1,this.snow.renderOrder=10,this.sc.add(this.snow);let y=[],E=[],M=[];for(let b=0;b<13;b++){let C=y.length/3;for(let[A,P,U]of[[0,-.35,0],[0,.35,0],[-1.1,.15,1],[1.1,.15,1]])y.push(A,0,P),M.push(b,U);E.push(C,C+2,C+1,C,C+1,C+3)}let _=new ve;_.setAttribute("position",new Kt(y,3)),_.setAttribute("b",new Kt(M,2)),_.setIndex(E),this.birds=new Lt(_,new De({uniforms:ne,side:He,vertexShader:"attribute vec2 b;uniform float uTime,uYaw;void main(){float i=b.x,h=fract(sin(i*12.9)*43.7),t=uTime*(.16+.04*h)+i*.5*step(6.,i)+i*.09;vec3 p=position*1.15;p.y+=b.y*(.22+.5*sin(uTime*(6.+2.*h)+i*2.))+(b.y<.5?p.z*.35:0.);float c=cos(-t),s=sin(-t);p.xz=mat2(c,-s,s,c)*p.xz;float R=20.+h*9.;vec3 o=cameraPosition+vec3(sin(uYaw),0.,-cos(uYaw))*78.+vec3(cos(t)*R,2.+h*5.5+sin(t*2.)*1.2,sin(t)*R);gl_Position=projectionMatrix*viewMatrix*vec4(o+p,1.);}",fragmentShader:`uniform vec3 uHaze;void main(){gl_FragColor=vec4(mix(vec3(.03,.03,.035),uHaze,.22),1.);${ni}
}`})),this.birds.frustumCulled=!1,this.sc.add(this.birds)}zones(t){let e=[];return Mt.P.forEach((n,s)=>{if(t.test(n[0])){let r=Math.max(n[1],-50),o=Math.min(s<Mt.P.length-1&&n[0]!=="end"?Mt.P[s+1][1]>9e3?xe+75:Mt.P[s+1][1]:0,xe+75);o>r&&e.push([r,o,n[0]])}}),e}get sp(){return this.SP||(this.SP=this.st==="kullu"?[]:(Mt.big||[]).map(t=>[t[1]-(t[3]||9),t[1]+(t[3]||9),-7,-60]))}sg(t,e,n,s,r,o,a,c=0){let l=Ts(Zr(t,e,"#f6e6b8"),o,a);l.position.set(n,s,r),l.rotation.y=c,this.sc.add(l),this.ch.push([n,40,l])}shop(t,e,n){let s=new lt;s.at(t,st(t),-7.6),nf(s,this.r,n),s.pop(),this.put(s,t),this.sg(e,n,t,st(t)+2.72,-5.95,3.5,.64)}place(){let t=this.r,e=this.st,n=Mt.shops,s=o=>n.some(a=>Math.abs(a[0]-o)<6)||Ue.some(a=>Math.abs(a-o)<3.4)||(Mt.big||[]).some(a=>Math.abs(a[1]-o)<(a[3]||9)+5),r=(o,a,c)=>{let l=new lt;l.at(o,yn(o,a)+.05,a,c.a||0,0,0,c.s||1),e==="shimla"?e0(l,t,c):e==="spiti"?l0(l,t,c):ef(l,t,c),l.pop(),this.put(l,o)};for(let[o,a,c]of this.zones(/village|town/)){for(let l=o+8;l<a-6;l+=e==="shimla"?14.5:13.2){let u=l+t()*1.5;s(u)&&(u+=5.5,s(u)||u>a-6)||r(u,-13-t()*.8,{a:(t()-.5)*.14,lit:Mt.night})}for(let l=o+4;l<a;l+=e==="shimla"?14:13.4)(Mt.big||[]).some(u=>Math.abs(u[1]-l)<(u[3]||9)+5)||r(l+t()*3,-28.5-t()*5,{a:(t()-.5)*.4,lit:Mt.night,s:e==="shimla"?1.05:1})}for(let o of Mt.solo||[])r(o[0],o[1],{a:(t()-.5)*.35,lit:Mt.night})}place2(){let t=this.r,e=this.st;for(let a of Mt.shops)this.shop(...a);for(let a of Mt.big||[]){let[c,l,u]=a,h=new lt,f=yn(l,u);h.at(l,f,u,a[4]||0,0,0,a[5]||1),c==="church"?n0(h,Mt.night):c==="monastery"?h0(h,t):c==="temple"&&sf(h),h.pop(),this.put(h,l,c==="monastery"?this.two:this.solid,{r:c==="monastery"?150:60})}let n=new Map,s=a=>{let c=Math.floor(a/60);return n.has(c)||n.set(c,new lt),n.get(c)},r=(a,c,l,u=0,h=1)=>{let f=s(a);f.at(a,yn(a,c),c,u,0,0,h),l(f),f.pop()};for(let a of Mt.items||[]){let[c,l,u,h,f]=a;r(l,u,d=>c==="chorten"?c0(d):c==="mani"?u0(d,t,7):c==="snowman"?f0(d):c==="tent"?d0(d,["#d8602a","#2f7d8a","#c9a227","#7a3b6a"][t()*4|0],Mt.night):c==="fire"?p0(d):0,h||0,f||1)}for(let[a,c,l]of this.zones(/village|town|camp|open|end/))for(let u=a+5;u<c-3;u+=l==="open"?17:9+t()*6)Ue.some(h=>Math.abs(h-u)<2.5)||r(u,-5.5-t()*.6,h=>$c(h,t,{wave:u>xe-70||t()<.45}),Math.PI+(t()-.5)*1.4);let o=[];if(e==="shimla"||Mt.night)for(let[a,c]of this.zones(/village|town|camp|rail/))for(let l=a+6;l<c;l+=17)Ue.some(u=>Math.abs(u-l)<2)||l<16&&l>8||(r(l,-4.55,u=>i0(u)),o.push(l));for(let[a,c]of n)this.put(c,a*60+30);if(Mt.night){let a=[...o.map(h=>[h,-3.4,5.4,4.6,"#ffb964"]),...(Mt.items||[]).filter(h=>h[0]==="fire").map(h=>[h[1],h[2],15,11,"#ff8a35"]),...Mt.shops.map(h=>[h[0],-5.2,5.5,3.4,"#ffc27a"])],c=ln(128,128,h=>{let f=h.createRadialGradient(64,64,2,64,64,63);f.addColorStop(0,"#fff"),f.addColorStop(.35,"#777"),f.addColorStop(1,"#000"),h.fillStyle=f,h.fillRect(0,0,128,128)}),l={},u=(h,f)=>l[h+f]||(l[h+f]=new Hn({map:c,color:h,blending:ei,transparent:!0,depthWrite:!1,fog:!1,opacity:f,polygonOffset:!0,polygonOffsetFactor:-4}));for(let[h,f,d,p,x]of a){let m=new Lt(new ze(d,p,10,8).rotateX(-Math.PI/2),u(x,.62)),g=m.geometry.attributes.position;for(let v=0;v<g.count;v++)g.setY(v,yn(h+g.getX(v),f+g.getZ(v))-st(h)+.09);m.position.set(h,st(h),f),m.renderOrder=2,this.sc.add(m),this.ch.push([h,30,m])}for(let h of o){let f=new Yi(this.gl||(this.gl=new Li({map:c,color:"#ffc27a",blending:ei,transparent:!0,depthWrite:!1,fog:!1,opacity:.75})));f.position.set(h,st(h)+3.1,-4.55),f.scale.setScalar(1.9),this.sc.add(f),this.ch.push([h,30,f])}for(let h of(Mt.items||[]).filter(f=>f[0]==="fire")){let f=yn(h[1],h[2]),d=new Lt(new ze(2.6,3.4).translate(0,1.7,0),new De({uniforms:ne,transparent:!0,depthWrite:!1,blending:ei,vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:bs+`uniform float uTime;varying vec2 vU;void main(){vec2 p=vU;float n=fb(vec2(p.x*4.,p.y*3.-uTime*2.4));float w=.36*(1.-p.y)*(1.-p.y*.3);float d=abs(p.x-.5+(n-.5)*.5*p.y);float f=smoothstep(w,w*.2,d)*smoothstep(1.,.35,p.y+n*.35);vec3 c=mix(vec3(1.7,.35,.04),vec3(2.2,1.5,.5),f*f*(1.-p.y));gl_FragColor=vec4(c,f);${ni}
}`}));d.position.set(h[1],f,h[2]),this.sc.add(d),this.ch.push([h[1],40,d]),this.mv.push(()=>d.rotation.y=-this.yaw)}}if(e==="shimla"&&this.train(),e==="spiti"||e==="rohtang")for(let a of Mt.tags||[]){let c=new lt,l=st(a[0]);for(let h of[-1.9,1.9])c.box(a[0]+h,l-.4,-5,.12,3,.12,"#6d6d70",0);this.put(c,a[0]);let u=Ts(ln(640,220,h=>{h.fillStyle="#f2c230",h.fillRect(0,0,640,220),h.strokeStyle="#1c1c1c",h.lineWidth=10,h.strokeRect(10,10,620,200),h.fillStyle="#1c1c1c",h.textAlign="center",h.font="bold 62px Arial",h.fillText(a[1],320,92,590),h.fillText(a[2],320,170,590)}),4.4,1.5);u.position.set(a[0],l+1.5,-4.9),this.sc.add(u),this.ch.push([a[0],35,u])}}train(){let e=[];for(let[n,s]of this.zones(/rail/)){for(let o=n-4;o<s+4;o+=60){let a=new lt;a0(a,o,Math.min(o+60,s+4),st,-10.2),this.put(a,o+30)}for(let o of[n-6,s+6]){let a=new lt;a.box(o,st(o)-1,-10.2,6,5.6,5.2,"#8f887c",1),a.box(o,st(o)+4.6,-10.2,6.6,.5,5.8,"#7b7468",1);for(let c of[-1,1])a.box(o+c*3.02,st(o)-.1,-10.2,.08,3.9,2.9,"#0c0a08",0);this.put(a,o)}let r=[0,1,2,3].map(o=>{let a=new lt;o?o0(a,o-1,!1):s0(a);let c=new Lt(a.geo(),this.solid);return c.castShadow=!0,this.sc.add(c),c});e.push([n-6,s+6,r])}this.mv.push(n=>{for(let[s,r,o]of e){let a=n>s-90&&n<r+40,c=a?ne.uTime.value*12.5%(r-s+70):0;a&&!o.on&&(o.on=1,this.toot?.(),o.t0=ne.uTime.value*12.5),a||(o.on=0),c=(ne.uTime.value*12.5-(o.t0||0)+Math.max(0,Math.min(40,n-s+70)))%(r-s+45),o.forEach((l,u)=>{let h=s+c-u*7-3;l.visible=a&&h>s+.5&&h<r-.5,l.visible&&(l.position.set(h,st(h)+.18,-10.2),l.rotation.z=Math.atan(vi(h)),l.position.y+=Math.sin(ne.uTime.value*14+u)*.012)})}}),this.tr=e}flags(t){let e=this.st,n=(s,r=6.4)=>t(Ge(s,st(s)+r,-5.9),Ge(s+7,st(s)+r-.8,6.5),.9);for(let s of Mt.fl||[])n(s);if(e!=="shimla"&&!Mt.night)for(let[s,r]of this.zones(/village|open/))for(let o=-40+34*Math.ceil((s+44)/34);o<r-34;o+=68)t(Ge(o,st(o)+6.2,-5.85),Ge(o+34,st(o+34)+6.2,-5.85),1.5);Mt.BR&&e!=="night"&&(t(Ge(Oe[0],st(Oe[0])+4.2,-4.6),Ge(ct[0]-3,st(ct[0]-3)+4.3,-4.6),1),t(Ge(ct[1]+3,st(ct[1]+3.5)+4.3,-4.6),Ge(Oe[1],st(Oe[1])+4.2,-4.6),1));for(let s of Mt.star||[])for(let r=0;r<7;r++){let o=.35+r*.41;t(Ge(s[0],yn(s[0],s[1])+s[2],s[1]),Ge(s[0]+Math.cos(o)*s[3],yn(s[0]+Math.cos(o)*s[3],s[1]+Math.sin(o)*s[3]*.7)+1.2,s[1]+Math.sin(o)*s[3]*.7),.9)}}update(t,e,n){for(let[a,c,l]of this.ch){let u=a-t.x;l.visible=!l.userData.off&&u>-c-2&&u<c+(n?75:115)}if(n)for(let a of this.spr)a.visible&&(a.visible=Math.abs(a.id%3)>0);let s=t.x,r=t.y;for(let[a,c,l]of[[this.sky,2e-5,1],[this.peaks,3e-5,1],[this.fill,0,1],[this.ridge,9e-5,1],[this.val,1/818,.94]]){{let u=a.userData.d;a.position.x=s+Math.sin(this.yaw)*u,a.position.z=t.z-Math.cos(this.yaw)*u,a.rotation.y=-this.yaw}a.position.y=a.y0+r*l,a.material.uniforms.off&&(a.material.uniforms.off.value=s*c*(a===this.val?.6:1)+(this.yaw-1)*a.userData.d/a.userData.w*(a===this.sky?.8:a.material.uniforms.rep.value))}this.cl.position.x=s+Math.sin(this.yaw)*700,this.cl.position.z=t.z-Math.cos(this.yaw)*700,this.cl.rotation.y=-this.yaw,ne.uYaw.value=this.yaw,this.cl.position.y=this.cl.y0+r,this.snowA.value=Mt.fall?Math.max(...Mt.fall.map(a=>be(a[0],a[1],e))):Mt.bits==="fly"?/forest|orchard|camp|view/.test(js(e))?1:.25:Mt.bits==="petal"?/forest|rail/.test(js(e))?1:.3:1,this.snow.visible=this.snowA.value>.01,this.birds.visible=!Mt.night&&ne.uRain.value<.3&&(e<ue[0]||e>ue[1]),this.rain.visible=ne.uRain.value>.03;for(let a of this.mv)a(e);let o=be(ue[0]-4,ue[0]+8,e)*(1-be(ue[1]-6,ue[1]+4,e));ne.uDark.value=0,(this.lamp||[]).forEach((a,c)=>{a.intensity=(Mt.night?26:60)*o;let l=ue[0]+5+9.1*(Math.floor((e-ue[0]-5)/9.1)+c);a.position.set(te(l,ue[0]+5,ue[1]-4),Jc+4.9,-1.2)})}};var P0=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error("missing "+i)),n.src=i});async function I0(i,t){let e=["mat.jpg","env.jpg","sky.jpg",...Object.keys(ca).map(h=>h+".webp")],n=0,s={};await Promise.all(e.map(async h=>{s[h.split(".")[0]]=await P0("a/"+h),i(++n/e.length)}));let r=document.createElement("canvas"),o=s.mat;r.width=512,r.height=o.height;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(o,0,0);let c=a.getImageData(0,0,512,o.height),l=new zs(new Uint8Array(c.data.buffer),512,512,o.height/512);l.colorSpace=on,l.format=Wn,l.wrapS=l.wrapT=fs,l.minFilter=Ji,l.magFilter=gn,l.generateMipmaps=!0,l.anisotropy=t?2:4,l.needsUpdate=!0,ne.uTA.value=l;let u={};for(let h in s)h!=="mat"&&(u[h]=L0(s[h]));return u.env.mapping=Ys,u}var L0=i=>{let t=new xn(i);return t.colorSpace=on,t.needsUpdate=!0,t.anisotropy=2,t};async function uf(i,t,e){let n={},s=0;return await Promise.all(["peaks","ridge","valley"].map(async(r,o)=>{let a=await P0("a/"+i[o]+".webp");if(e&&a.width>2048){let c=document.createElement("canvas");c.width=2048,c.height=Math.round(a.height*2048/a.width),c.getContext("2d").drawImage(a,0,0,c.width,c.height),a=c}n[r]=L0(a),t(++s/3)})),n}var jc=class{constructor(){this.on=!0;try{this.on=localStorage.getItem("hr_mute")!=="1"}catch{}}init(){if(this.c){this.c.resume();return}try{let t=window.AudioContext||window.webkitAudioContext,e=this.c=new t;this.m=e.createGain(),this.m.gain.value=this.on?.9:0;let n=e.createDynamicsCompressor();this.m.connect(n).connect(e.destination),this.fx=e.createGain(),this.fx.gain.value=.8,this.fx.connect(this.m),this.mg=e.createGain(),this.mg.gain.value=.42,this.mg.connect(this.m);let s=e.sampleRate*2,r=this.nb=e.createBuffer(1,s,e.sampleRate),o=r.getChannelData(0);for(let l=0;l<s;l++)o[l]=Math.random()*2-1;let a=(l,u,h)=>{let f=e.createBufferSource();f.buffer=r,f.loop=!0;let d=e.createBiquadFilter();d.type=l,d.frequency.value=u,d.Q.value=h;let p=e.createGain();return p.gain.value=0,f.connect(d).connect(p).connect(this.m),f.start(),{l:d,g:p}};this.wind=a("bandpass",500,.6),this.rain=a("highpass",2600,.3),this.tyre=a("bandpass",240,.8),this.river=a("lowpass",700,.2);let c=this.e={g:e.createGain(),f:e.createBiquadFilter(),s:null};c.g.gain.value=0,c.f.type="lowpass",c.f.frequency.value=900,c.f.connect(c.g).connect(this.m),this.b={};for(let l of["horn1","horn2","horn3","cow","sheep","eng1","eng2"])fetch("s/"+l+".mp3").then(u=>u.arrayBuffer()).then(u=>e.decodeAudioData(u)).then(u=>{this.b[l]=u,l===this.ek&&this.vehicle(this.veh)}).catch(()=>{});this.tune(this.tn||"kullu")}catch{this.c=null}}tune(t){if(this.tn=t,!(!this.c||this.tl===t)){if(this.tl=t,this.ms){let e=this.ms,n=this.mg.gain;e.stop(),this.ms=null}this.mb=null,fetch("a/"+(t==="kullu"?"music":"m_"+t)+".mp3").then(e=>e.arrayBuffer()).then(e=>this.c.decodeAudioData(e)).then(e=>{this.tl===t&&(this.mb=e,this.want&&this.music(!0))}).catch(()=>{})}}mute(){this.on=!this.on;try{localStorage.setItem("hr_mute",this.on?"0":"1")}catch{}return this.m&&this.m.gain.setTargetAtTime(this.on?.9:0,this.c.currentTime,.05),!this.on}music(t){if(this.want=t,!this.c||!this.mb||this.ms)return;let e=this.ms=this.c.createBufferSource();e.buffer=this.mb,e.loop=!0,e.loopStart=.05,e.loopEnd=Math.min(this.mb.duration,.05+(s2[this.tl]||1e3)),e.connect(this.mg),e.start()}duck(t){this.mg&&this.mg.gain.setTargetAtTime(t?.14:.42,this.c.currentTime,.1)}engine(t){if(this.eon=t,this.c&&!t){this.e.g.gain.setTargetAtTime(0,this.c.currentTime,.1);for(let e of[this.wind,this.tyre])e.g.gain.setTargetAtTime(0,this.c.currentTime,.1)}}update(t,e,n,s,r){if(!this.c)return;let o=this.c.currentTime,a=t.v;if(this.rain.g.gain.setTargetAtTime(n*.12,o,.3),this.river.g.gain.setTargetAtTime(s==="bridge"?.16:s==="forest"&&Math.abs(t.x-828)<45?.2*(1-Math.abs(t.x-828)/45):0,o,.3),this.eon&&e==="play"){let c=this.veh==="moto"?19.5:16.5,l=a/c*3.2,u=Math.min(2,l|0),h=a<.3?0:.25+.75*te((l-u)*(u?.62:1)+(u?.38:0)),f=(this.veh==="moto"?.92+h*1.15:.95+h*1.3)*(t.gas?1.06:1)*(t.air?1.18:1)*(t.boost>0?1.15:1);this.e.s&&(this.e.s.playbackRate.setTargetAtTime(f,o,.07),this.e.f.frequency.setTargetAtTime(500+h*1700+(t.gas?1400:0),o,.08),this.e.g.gain.setTargetAtTime(t.crash>0?.08:(this.veh==="moto"?.34:.26)*(.6+(t.gas?.4:0)),o,.09)),this.veh==="cycle"&&(this.ck=(this.ck||0)+a*r*(t.gas?0:1),this.ck>.42&&!t.air&&(this.ck=0,this.hiss(5200,4200,.018,.05,3))),this.wind.g.gain.setTargetAtTime(te(a/22)**2*.14,o,.1),this.wind.l.frequency.setTargetAtTime(350+a*32,o,.1),this.tyre.g.gain.setTargetAtTime(t.air||t.crash>0?0:te(a/18)*.1,o,.04),this.bt=(this.bt||2)-r,this.bt<0&&(this.bt=1.5+Math.random()*4,(s==="orchard"||s==="forest"||s==="view")&&n<.3&&this.bird())}}tone(t,e,n,s=.2,r="sine",o=0,a){let c=this.c;if(!c)return;let l=c.currentTime+o,u=c.createOscillator(),h=c.createGain();u.type=r,u.frequency.setValueAtTime(t,l),e!==t&&u.frequency.exponentialRampToValueAtTime(e,l+n),h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(s,l+.008),h.gain.exponentialRampToValueAtTime(8e-4,l+n),u.connect(h).connect(a||this.fx),u.start(l),u.stop(l+n+.02)}hiss(t,e,n,s=.3,r=1,o="bandpass",a=0){let c=this.c;if(!c)return;let l=c.currentTime+a,u=c.createBufferSource();u.buffer=this.nb;let h=c.createBiquadFilter(),f=c.createGain();h.type=o,h.Q.value=r,h.frequency.setValueAtTime(t,l),h.frequency.exponentialRampToValueAtTime(e,l+n),f.gain.setValueAtTime(s,l),f.gain.exponentialRampToValueAtTime(8e-4,l+n),u.connect(h).connect(f).connect(this.fx),u.start(l,Math.random()),u.stop(l+n)}play(t,e=.5,n=1,s=0){if(!this.c||!this.b[t])return!1;let r=this.c.createBufferSource(),o=this.c.createGain();return r.buffer=this.b[t],r.playbackRate.value=n,o.gain.value=e,r.connect(o).connect(this.fx),r.start(this.c.currentTime+s),!0}vehicle(t){if(this.veh=t,this.ek=t==="moto"?"eng2":t==="scooter"?"eng1":"",!this.c)return;this.e.s&&(this.e.s.stop(),this.e.s=null);let e=this.b[this.ek];if(!e)return;let n=this.e.s=this.c.createBufferSource();n.buffer=e,n.loop=!0,n.loopStart=.12,n.loopEnd=.12+(t==="moto"?4:2.4),n.connect(this.e.f),n.start(0,.12)}horn(){if(this.veh==="cycle"){for(let t=0;t<9;t++)this.bell(t*.052,.24+.1*(t%2));for(let t=0;t<9;t++)this.bell(.62+t*.052,.24+.1*(t%2))}else this.play(this.veh==="moto"?"horn2":"horn1",.62)}bell(t,e){for(let[n,s,r]of[[2350,1,.55],[2362,.7,.5],[4180,.55,.32],[6330,.4,.2],[8900,.2,.1]])this.tone(n,n,r,e*s*.35,"sine",t);this.hiss(7e3,5e3,.012,e*.6,2,"bandpass",t)}truck(t){this.play("horn3",t,.94+Math.random()*.1)}hop(){this.tone(220,430,.16,.13,"triangle"),this.hiss(500,1500,.14,.12)}land(){this.tone(120,50,.16,.3),this.hiss(300,120,.14,.25,1,"lowpass")}bump(){this.tone(90,42,.22,.45),this.hiss(700,150,.2,.4,1,"lowpass")}crash(){this.tone(140,38,.4,.5),this.hiss(2400,200,.6,.5,.7);for(let[t,e]of[1720,2310,1240,2890].entries())this.tone(e,e*.97,.25,.06,"triangle",.05+t*.07)}apple(t){let e=[587,659,740,880,988][t%5];this.tone(e,e,.22,.12,"triangle"),this.tone(e*2,e*2,.3,.07,"sine",.05)}turbo(){this.hiss(400,3600,.7,.25,1.5),[392,494,587,784].forEach((t,e)=>this.tone(t,t,.25,.1,"triangle",e*.06))}throw(){this.hiss(700,2200,.2,.2,1.5)}deliver(){[587,740,880,1175].forEach((t,e)=>{this.tone(t,t,.5,.12,"triangle",e*.08),this.tone(t*3,t*3,.3,.03,"sine",e*.08)})}whoosh(){this.hiss(1500,260,.5,.3,.8)}moo(t){if(t==="monkey"){for(let e=0;e<4;e++)this.tone(900+Math.random()*500,1500+Math.random()*400,.09,.09,"sawtooth",.2+e*.13);return}this.play(t==="sheep"?"sheep":"cow",.5,(t==="yak"?.62:.94)+Math.random()*.14,.28)}click(){this.hiss(4200,2600,.03,.5,2),this.hiss(3e3,1800,.04,.45,2,"bandpass",.09),this.tone(1320,1320,.3,.08,"sine",.12)}splash(){this.hiss(900,2600,.5,.55,.6),this.hiss(400,200,.35,.4,.8,"lowpass")}ice(){this.hiss(5200,1800,.45,.22,3),this.tone(2100,1500,.3,.05)}puff(){this.hiss(1400,300,.35,.55,.7,"lowpass"),this.tone(110,50,.18,.3)}no(){this.tone(240,180,.2,.16,"triangle"),this.tone(180,140,.25,.14,"triangle",.12)}whistle(){for(let[t,e]of[[620,.05],[780,.04],[930,.03]])this.tone(t,t*1.01,1.1,e,"triangle")}bird(){let t=2300+Math.random()*1500,e=2+Math.random()*4|0;for(let n=0;n<e;n++)this.tone(t*(1+.1*Math.random()),t*1.25,.09,.022,"sine",n*.13)}beep(){this.tone(660,660,.22,.22,"square")}go(){this.tone(1320,1320,.55,.2,"square"),this.tone(660,660,.55,.14,"triangle")}roll(){for(let t=0;t<7;t++)this.tone(700+t*110,700+t*110,.06,.1,"square",t*.09);this.tone(1568,1568,.3,.12,"triangle",.66)}block(){[784,1047,1568].forEach((t,e)=>this.tone(t,t,.35,.11,"sine",e*.05)),this.hiss(3e3,6e3,.25,.12,4)}puncture(){this.tone(300,60,.18,.35,"sawtooth"),this.hiss(5200,900,1.1,.4,1.2,"highpass")}rumble(){this.tone(70,35,1.4,.45),this.hiss(600,90,1.5,.6,.6,"lowpass")}lap(t){[784,988,1175].forEach((e,n)=>this.tone(e,e,.3,.14,"triangle",n*.1)),t&&[1175,1175,1568].forEach((e,n)=>this.tone(e,e,.22,.13,"square",.4+n*.14)),this.ms&&this.ms.playbackRate.setTargetAtTime(t?1.07:1,this.c.currentTime,.4)}win(){[587,659,740,880,1175,880,1175].forEach((t,e)=>this.tone(t,t,e>4?.8:.3,.14,"triangle",e*.13))}lose(){[440,392,330,294].forEach((t,e)=>this.tone(t,t*.99,.4,.13,"triangle",e*.18))}},s2=pn;var hn=[{road:"shimla",name:"Shimla Cup",laps:3,spd:1.12,pace:[.835,.925],skill:.7,extra:0,ease:1,d:"Three laps through the hill station. Learn the power-ups."},{road:"kullu",name:"Apple Valley Cup",laps:4,spd:1.17,pace:[.865,.95],skill:.78,extra:12,ease:.85,d:"More potholes, cattle and traffic. Watch the broken bridge."},{road:"spiti",name:"Cold Desert Cup",laps:4,spd:1.22,pace:[.885,.97],skill:.84,extra:20,ease:.7,d:"Streams, yaks and rocks. The rivals drive harder."},{road:"rohtang",name:"Snow Pass Cup",laps:5,spd:1.27,pace:[.905,.99],skill:.89,extra:28,ease:.55,d:"Ice, snow piles and yaks. Hard and fast."},{road:"night",name:"Night Master Cup",laps:5,spd:1.33,pace:[.925,1.008],skill:.93,extra:36,ease:.45,d:"The fastest race, in the dark, with the most traffic."}],df=i=>i+(["th","st","nd","rd"][i%100>10&&i%100<14?0:i%10]||"th"),Es={turbo:{n:"Chai Turbo",d:"A burst of speed for 3 seconds."},nails:{n:"Tyre Nails",d:"Drop them behind you. Whoever rides over them gets a puncture and crawls for 4 seconds."},snow:{n:"Snowball",d:"Hits the rider just ahead of you and slows them for 3 seconds."},monkey:{n:"Monkey",d:"Runs to the race leader and sits on them for 3 seconds."},shield:{n:"Lucky Shield",d:"Blocks the next hit or crash. Lasts 9 seconds."},slide:{n:"Avalanche",d:"Rare, for riders far behind: slows everybody ahead of you."}};function pf(i){let t=document.createElement("canvas");t.width=t.height=96;let e=t.getContext("2d");e.lineCap=e.lineJoin="round";let n=(o,a,c,l)=>{e.fillStyle=l,e.beginPath(),e.arc(o,a,c,0,7),e.fill()},s=(o,a,c)=>{e.strokeStyle=c,e.lineWidth=a,e.beginPath(),o.forEach((l,u)=>u?e.lineTo(l[0],l[1]):e.moveTo(l[0],l[1])),e.stroke()},r=(o,a)=>{e.fillStyle=a,e.beginPath(),o.forEach((c,l)=>l?e.lineTo(c[0],c[1]):e.moveTo(c[0],c[1])),e.fill()};if(i==="turbo"&&(r([[22,40],[62,40],[57,80],[27,80]],"#c8703a"),e.strokeStyle="#c8703a",e.lineWidth=7,e.beginPath(),e.arc(64,55,12,-1.6,1.6),e.stroke(),n(42,40,20,"#8a4a1c"),s([[32,30],[38,20],[32,10]],5,"#fff"),s([[48,30],[54,20],[48,10]],5,"#fff"),r([[72,8],[60,38],[72,38],[66,64],[90,28],[77,28],[86,8]],"#ffd21f")),i==="nails")for(let[o,a,c]of[[30,62,1],[62,68,1.15],[50,36,.9]])r([[o-14*c,a+8*c],[o,a-24*c],[o+5*c,a+4*c]],"#dfe4e8"),r([[o,a-24*c],[o+5*c,a+4*c],[o+18*c,a+10*c]],"#8d979e"),n(o+2*c,a+6*c,8*c,"#59636a");if(i==="snow"&&(s([[10,30],[34,38]],6,"#9fd0ee"),s([[8,52],[30,52]],6,"#9fd0ee"),s([[14,74],[36,66]],6,"#9fd0ee"),n(60,50,27,"#e8f4fd"),n(52,42,10,"#fff"),n(70,62,6,"#bcdcf2")),i==="monkey"&&(n(20,46,13,"#8a6238"),n(76,46,13,"#8a6238"),n(20,46,7,"#e3b98a"),n(76,46,7,"#e3b98a"),n(48,50,31,"#8a6238"),n(37,45,12,"#ecc9a0"),n(59,45,12,"#ecc9a0"),n(48,62,19,"#ecc9a0"),n(38,45,4.5,"#221"),n(58,45,4.5,"#221"),s([[39,66],[48,71],[57,66]],4,"#5a3318")),i==="shield"&&(r([[48,8],[82,20],[78,60],[48,88],[18,60],[14,20]],"#2e8b57"),r([[48,18],[72,27],[69,57],[48,76],[27,57],[24,27]],"#f2c230"),s([[35,47],[45,58],[63,36]],8,"#1d4a2e")),i==="slide"){r([[4,84],[40,18],[62,54],[74,36],[94,84]],"#6f7f8c"),r([[28,40],[40,18],[52,38],[42,34],[36,42]],"#fff");for(let[o,a,c]of[[36,66,12],[56,72,15],[75,76,11],[22,76,10]])n(o,a,c,"#f1f8ff")}return t.toDataURL()}var r2=["Tenzin","Meera","Kabir","Dolma","Rohit","Nisha","Sonam","Vikram","Pema","Arjun","Kiran","Lobsang"],ff=[["#2f7d8a","#f4f1e6","#26406e"],["#8f1d4a","#f2c230","#3a3f5a"],["#d9a02c","#2b5fa8","#2f5a3a"],["#3d6fb8","#d2352a","#6a2f5a"],["#5a7d3a","#e9e4d6","#a32a2a"],["#7a3a8a","#38c0b0","#c9921f"],["#b5352a","#1c1c20","#355a5a"],["#e9e4d6","#2e8b57","#7a4a24"],["#26406e","#f07a2a","#8a8f94"]],D0=/hole|log|rock|bar|snowp/,o2=/log|rock|bar|cow|sheep|yak|monkey|truck|bus|car|scoot|snowp/,a2=/cow|sheep|yak|monkey/,l2=14,Qc=20,N0={nails:4,snow:3,monkey:3.2,slide:2.6},th=class{constructor(t){this.e=t,this.on=!1,this.cache={},this.r=[],this.boxes=[],this.nails=[],this.shots=[],this.lv=0,this.total=8,this.laps=3,this.count=0}get L(){return xe-Qc}get spd(){return hn[this.lv].spd*(this.e.vk()==="cycle"?1.12:1)}wrap(t){let e=this.L;return(t%e+e+e/2)%e-e/2}wx(t){return t<0?Qc+t:Qc+t%this.L}get pd(){let t=this.e.st();return t.lap*this.L+t.x-Qc}extra(){let t=hn[this.lv],e=this.e.events(),n=Xe(101+this.lv*7),s=[],r=this.rows(),o={shimla:["hole","log","monkey"],kullu:["hole","log","cow","sheep","car","truck"],spiti:["hole","rock","yak","sheep","truck","hole"],rohtang:["hole","snowp","yak","ice","rock","car"],night:["hole","cow","log","rock","scoot","car","truck"]}[t.road];for(let a=0;a<900&&s.length<t.extra;a++){let c=Math.round(90+n()*(xe-150));if(e.some(f=>Math.abs(f[0]-c)<12)||s.some(f=>Math.abs(f[0]-c)<12)||r.some(f=>Math.abs(f-c)<9)||c>ct[0]-50&&c<ct[1]+25||c>ue[0]-12&&c<ue[0]+8)continue;let l=o[n()*o.length|0],u=[2.2,0,-2.2][n()*3|0],h=0;if(/truck|car/.test(l)){let f=n()<.4;u=f?-2.35:2.35,h=f?4+n():-7-n()*3}else l==="scoot"?(u=0,h=5.4):a2.test(l)?u=n()*3.4-1.7:u+=n()*.5-.25;s.push(h?[c,l,u,h]:[c,l,u])}return s}rows(){let t=[];for(let e=118;e<xe-70;e+=205){let n=e;n>ct[0]-45&&n<ct[1]+22&&(n=ct[1]+30),(!t.length||n-t[t.length-1]>90)&&t.push(n)}return t}rival(t,e){let n=t+e;if(this.cache[n])return this.cache[n];let s=this.e,[r,o,a]=ff[e],c=new he,l=s.bike(t,r),u=s.rider(t,{helmet:o,jacket:a});c.rotation.order="YXZ",l.add(u),c.add(l);let h=l.getObjectByName("crate");return h&&(h.visible=!1),l.traverse(f=>{f.isMesh&&f.material!==s.M.paint&&f.material!==s.M.solid&&(f.castShadow=!1)}),this.cache[n]={g:c,body:l,man:u}}tag(t,e){let n=new Li({map:ln(256,64,r=>{r.font="bold 36px Arial",r.textAlign="center";let o=Math.min(250,r.measureText(t).width+34);r.fillStyle="rgba(16,32,42,.78)",r.beginPath(),r.roundRect(128-o/2,6,o,50,14),r.fill(),r.fillStyle=e,r.fillRect(128-o/2+10,48,o-20,5),r.fillStyle="#fff",r.fillText(t,128,43)}),transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}),s=new Yi(n);return s.scale.set(1.5,.375,1),s}assets(){if(this.A)return this.A;let t=ln(128,128,o=>{let a=o.createLinearGradient(0,0,128,128);a.addColorStop(0,"#ffcf2e"),a.addColorStop(.5,"#ff7a2a"),a.addColorStop(1,"#d8328a"),o.fillStyle=a,o.fillRect(0,0,128,128),o.strokeStyle="#fff",o.lineWidth=10,o.strokeRect(9,9,110,110),o.fillStyle="#fff",o.font="bold 84px Georgia",o.textAlign="center",o.fillText("?",64,93)}),e=new Io(.09,.34,5),n=new gi({color:"#c3cbd1",metalness:.8,roughness:.35}),s=new Po(.85,20).rotateX(-Math.PI/2),r=new Hn({color:"#3a2a20",transparent:!0,opacity:.6,depthWrite:!1});return this.A={box:new ms(.72,.72,.72),bm:new Hn({map:t}),spike:e,steel:n,pad:s,dark:r,ball:new Vs(.32,1),white:new gi({color:"#f4faff",emissive:"#5a6a78",roughness:.7}),sph:new Do(1.15,20,14),shm:new Hn({color:"#7fe0a0",transparent:!0,opacity:.24,depthWrite:!1,blending:ei})}}setup(){this.clear();let t=this.e,e=hn[this.lv],n=this.assets(),s=t.vk(),r=Xe(31+this.lv*13+this.total),o=r2.slice().sort(()=>Math.random()-.5);this.on=!0,this.c=e,this.laps=Math.max(this.laps,e.laps),this.order=0,this.slideAt=20,this.monkeyAt=15,this.count=3.6,this.beep=4,this.was=!0,this.early=!1,this.good=!1,this.over=!1;let a=this.total-1,c=[...Array(a)].map((l,u)=>it(e.pace[0],e.pace[1],a>1?u/(a-1):1));c.sort(()=>Math.random()-.5),this.r=c.map((l,u)=>{let h=this.rival(s,u),f=u/3|0,d=u%3,p=this.tag(o[u],ff[u][0]),x=new Lt(n.sph,n.shm),m=t.monkey();return p.position.y=2.35,x.position.y=.9,x.visible=!1,m.position.set(0,1.75,.25),m.scale.setScalar(.8),m.visible=!1,h.g.add(p,x,m),t.sc.add(h.g),{name:o[u],col:ff[u][0],m:h,tg:p,sh:x,mkm:m,pace:l,d:3.6+f*3.3+(d===1?1.1:0),z:(d-1)*2.1,tz:(d-1)*2.1,vz:0,v:0,h:0,vy:0,slow:0,stun:0,inv:0,shield:0,mk:0,boost:0,item:null,it:0,done:0,think:r(),skip:new Map,pa:0}}),this.me={me:!0,name:"You"},this.meSh=new Lt(n.sph,n.shm),this.meSh.visible=!1,this.meMk=t.monkey(),this.meMk.scale.setScalar(.8),this.meMk.visible=!1,t.sc.add(this.meSh,this.meMk),this.boxes=this.rows().flatMap(l=>[-2.1,0,2.1].map(u=>{let h=new Lt(n.box,n.bm);return h.castShadow=!0,t.sc.add(h),{o:h,x:l,z:u,off:0}}))}clear(){let t=this.e.sc;for(let e of this.r)t.remove(e.m.g),e.m.g.remove(e.tg,e.sh,e.mkm),e.tg.material.map.dispose(),e.tg.material.dispose();for(let e of this.boxes)t.remove(e.o);for(let e of[...this.nails,...this.shots])t.remove(e.o);this.meSh&&(t.remove(this.meSh,this.meMk),this.meSh=null),this.r=[],this.boxes=[],this.nails=[],this.shots=[],this.on=!1,this.count=0}tap(){this.count>1.62?this.early=!0:this.count>0&&(this.good=!0)}all(){return[this.me,...this.r]}dist(t){return t.me?this.pd:t.d}score(t){let e=t.me?this.e.st().done1:t.done;return e?1e9-e.pos:this.dist(t)}rank(t){let e=this.score(t);return 1+this.all().filter(n=>n!==t&&this.score(n)>e).length}eff(t){return t.me?this.e.st():t}roll(t){let e=this.total,n=(this.rank(t)-1)/(e-1),s={turbo:.24+.16*n,nails:.3*(1-n)+.08,snow:n>0?.24:0,monkey:n>.05&&this.e.st().t>(this.monkeyAt||0)?.06+.12*n:0,shield:.22*(1-n)+.09,slide:n>.7&&this.e.st().t>(this.slideAt||0)?.05:0},r=Math.random()*Object.values(s).reduce((o,a)=>o+a,0);for(let o in s)if(r-=s[o],r<=0&&s[o])return o;return"turbo"}give(t,e){if(t.me){let n=this.e.st();n.item=e,n.roll=.7,this.e.snd.roll()}else t.item=e,t.it=.8+Math.random()*3}hit(t,e){let n=this.eff(t);if(!(t.done||n.over)){if(n.shield>0){n.shield=0,t.me&&(this.e.pop("Lucky Shield saved you!","good"),this.e.snd.block());return}n.inv>0&&e==="nails"||(n.slow=Math.max(n.slow,N0[e]),n.slowK=e,n.v*=e==="nails"?.62:.66,n.boost=0,e==="monkey"&&(n.mk=N0.monkey),t.me&&(this.e.pop({nails:"Puncture! Tyre nails!",snow:"Snowball hit you!",monkey:"A monkey jumped on you!",slide:"Avalanche!"}[e],"bad"),this.e.shake(.4),e==="nails"?this.e.snd.puncture():e==="monkey"?this.e.snd.moo("monkey"):this.e.snd.puff()))}}use(t){let e=this.eff(t),n=t.me?e.item:t.item;if(!n||t.me&&(e.over||e.crash>0||this.count>0||e.roll>0))return!1;t.me?e.item=null:t.item=null;let s=this.dist(t),r=this.e,o=Math.abs(this.wrap(s-this.pd))<60;if(n==="turbo")e.boost=Math.max(e.boost,3),e.slow=0,e.mk=0,t.me&&(r.pop("Chai Turbo!","good"),r.snd.turbo());else if(n==="shield")e.shield=9,t.me&&(r.pop("Lucky Shield on","good"),r.snd.block());else if(n==="nails"){let a=this.nailMesh(),c=s-2.6;this.nails.push({o:a,d:c,x:this.wx(c),z:te(e.z,-2.8,2.8),t:16,by:t}),r.sc.add(a),this.nails.length>4&&r.sc.remove(this.nails.shift().o),t.me&&(r.pop("Nails dropped behind you","info"),r.snd.throw())}else if(n==="slide"){this.slideAt=this.e.st().t+40;for(let a of this.all())a!==t&&this.dist(a)>s&&(a.me&&r.pop(t.name+" started an avalanche!","bad"),this.hit(a,"slide"));t.me&&r.pop("Avalanche! Everyone ahead slows","good"),r.snd.rumble()}else{let a=this.all().filter(u=>u!==t&&!(u.me?e.done1:u.done)&&this.dist(u)>(n==="snow"?s-1:-1e9)).sort((u,h)=>this.dist(u)-this.dist(h)),c=n==="snow"?a[0]:a[a.length-1];if(n==="monkey"){if(r.st().t<this.monkeyAt-22)return this.shield(t),!0;this.monkeyAt=r.st().t+45}let l=n==="snow"?new Lt(this.A.ball,this.A.white):r.monkey();r.sc.add(l),this.shots.push({o:l,k:n,d:s,z:e.z,t:0,to:c||null,by:t}),t.me?(r.pop(c?(n==="snow"?"Snowball at ":"Monkey goes to ")+c.name:"No one ahead!","info"),r.snd.throw()):c&&c.me?r.pop(n==="snow"?t.name+" threw a snowball!":"A monkey is coming for you!","bad"):o&&r.snd.throw()}return!0}shield(t){let e=this.eff(t);e.shield=9,t.me&&(this.e.pop("The monkey is busy. Lucky Shield instead","info"),this.e.snd.block())}nailMesh(){let t=this.A,e=new he,n=new Lt(t.pad,t.dark);n.position.y=.03,e.add(n);for(let s=0;s<9;s++){let r=s*2.4,o=.12+.072*s,a=new Lt(t.spike,t.steel);a.position.set(Math.cos(r)*o,.17,Math.sin(r)*o),a.rotation.set(Math.sin(r*3)*.35,0,Math.cos(r*2)*.35),e.add(a)}return e}step(t){if(!this.on)return;let e=this.e,n=e.st(),s=this.L,r=this.laps*s,o=e.objs(),a=e.base(),c=this.c,l=this.all();if(this.count>0){let h=e.gas();h&&!this.was&&this.tap(),this.was=h,this.count-=t;let f=Math.ceil(this.count-.6);f<this.beep&&(this.beep=f,e.count(f>0?f:"GO!"),f>0?e.snd.beep():e.snd.go()),this.count<=.6&&(this.count=0,this.good&&!this.early&&(n.boost=2.4,e.pop("Turbo start!","good"),e.snd.turbo()));return}let u=this.pd;n.slow=Math.max(0,n.slow-t),n.shield=Math.max(0,n.shield-t),n.mk=Math.max(0,n.mk-t),n.roll=Math.max(0,n.roll-t);for(let h of this.r){let f=this.wx(h.d);h.slow=Math.max(0,h.slow-t),h.shield=Math.max(0,h.shield-t),h.mk=Math.max(0,h.mk-t),h.boost=Math.max(0,h.boost-t),h.inv=Math.max(0,h.inv-t),h.stun=Math.max(0,h.stun-t);let d=h.d-u,p=d>25?1-Math.min(.1,(d-25)/550)*c.ease:d<-25?1+Math.min(.09,(-d-25)/450):1,x=a.max*this.spd*h.pace*p;if(h.boost>0&&(x=a.bm*this.spd*h.pace),h.slow>0&&(x*=.55),h.stun>0&&(x*=.3),h.done&&(x=7),x*=1-te(vi(f),-.1,.25)*.45,h.v+=te(x-h.v,-11*t,(h.boost>0?13:a.acc*this.spd)*(1.15-.6*te(h.v/a.max))*t),(h.think-=t)<0){h.think=.09+Math.random()*.08;let v=h.z,S=1e9;for(let y=-3;y<=3;y+=.6){let E=Math.abs(y-h.z)*.55+Math.abs(y-h.tz)*.25+Math.abs(y)*.08;for(let M of o){if(M.dead===!0)continue;let _=M.x-f;if(_<-M.d[0]-1||_>34)continue;let b=_/Math.max(h.v-(M.v||0),1);b<1.6&&Math.abs(M.z-y)<M.d[1]+.8&&(E+=(M.k==="ice"?2:M.k==="ford"?0:D0.test(M.k)?6:30)*(2-b))}for(let M of l){if(M===h)continue;let _=this.dist(M)-h.d;_>0&&_<7&&Math.abs(this.eff(M).z-y)<1&&(E+=3)}for(let M of this.nails){let _=this.wrap(M.x-f),b=h.skip.get(M);b===void 0&&h.skip.set(M,b=Math.random()<c.skill-.15),b&&_>0&&_<18&&Math.abs(M.z-y)<1.2&&(E+=9)}if(!h.item)for(let M of this.boxes){let _=M.x-f;!M.off&&_>0&&_<24&&Math.abs(M.z-y)<.9&&(E-=2.4)}E<S&&(S=E,v=y)}h.tz=v}let m=a.turn*(h.slow>0?.6:1);h.vz=it(h.vz,te((h.tz-h.z)*3,-m,m),1-Math.exp(-8*t)),h.z=te(h.z+h.vz*t,-3.15,3.15);let g=h.h<=0;if(g&&f>ct[0]-1.5&&f<ct[0]&&(h.vy=a.jump+.5,h.h=.01),g&&!h.stun)for(let v of o){if(v.dead||!D0.test(v.k)||Math.abs(v.z-h.z)>v.d[1]+.35)continue;let S=v.x-f-.8;if(S>0&&S<h.v*.19+.4){let y=h.skip.get(v);y===void 0&&h.skip.set(v,y=Math.random()<c.skill),y&&(h.vy=a.jump,h.h=.01);break}}if((h.h>0||h.vy>0)&&(h.vy-=l2*t,h.h+=h.vy*t,h.h<=0&&(h.h=0,h.vy=0)),h.d+=h.v*t,!h.inv&&!h.done)for(let v of o){if(v.dead===!0||!(o2.test(v.k)||v.k==="hole"))continue;if(Math.abs(v.x-f)<v.d[0]+.6&&Math.abs(v.z-h.z)<v.d[1]+.25&&h.h<(v.k==="hole"?.12:v.d[2])){h.shield>0?(h.shield=0,h.inv=1.2):v.k==="hole"?(h.v*=a.hole,h.inv=.6):(h.stun=1.05,h.inv=2.3,h.v*=.4,h.boost=0);break}}if(!h.item&&!h.done){for(let v of this.boxes)if(!v.off&&Math.abs(v.x-f)<1.1&&Math.abs(v.z-h.z)<1&&h.h<1){v.off=2.5,this.give(h,this.roll(h));break}}if(h.item&&(h.it-=t)<0&&!h.stun){let v=h.item,S=l.filter(y=>y!==h).map(y=>this.dist(y)-h.d);(v==="turbo"||v==="shield"||v==="monkey"||v==="slide"||v==="snow"&&S.some(y=>y>2&&y<70)||v==="nails"&&(S.some(y=>y<-2&&y>-30)||h.it<-5)||h.it<-9)&&this.use(h)}!h.done&&h.d>=r&&(h.done={pos:++this.order,t:n.t})}if(!n.item&&!n.over&&n.crash<=0){for(let h of this.boxes)if(!h.off&&Math.abs(h.x-n.x)<1.15&&Math.abs(h.z-n.z)<1.05&&n.y-st(h.x)<1.3){h.off=2.5,this.give(this.me,this.roll(this.me));break}}for(let h of this.boxes)h.off>0&&(h.off=Math.max(0,h.off-t));for(let h=0;h<l.length;h++)for(let f=h+1;f<l.length;f++){let d=l[h],p=l[f],x=this.eff(d),m=this.eff(p);if((d.me?n.done1:d.done)||p.done)continue;let g=this.wrap(this.dist(p)-this.dist(d)),v=m.z-x.z;if(Math.abs(g)<1.35&&Math.abs(v)<.72){let S=(v>=0?1:-1)*t*3.4;x.z=te(x.z-S,-3.15,3.15),m.z=te(m.z+S,-3.15,3.15),(g>0?x:m).v*=Math.exp(-.9*t),d.me&&!(d.bt>n.t)&&(d.bt=n.t+.8,e.snd.bump())}}for(let h=this.nails.length-1;h>=0;h--){let f=this.nails[h];f.t-=t;let d=f.t<0;if(!d)for(let p of l){if(p===f.by&&f.t>15)continue;let x=this.eff(p),m=p.me?n.x:this.wx(p.d),g=p.me?n.y-st(n.x):p.h;if(Math.abs(this.wrap(f.x-m))<.9&&Math.abs(f.z-x.z)<.95&&g<.3&&!(p.me?n.done1:p.done)){this.hit(p,"nails"),d=!0;break}}d&&(e.sc.remove(f.o),this.nails.splice(h,1))}for(let h=this.shots.length-1;h>=0;h--){let f=this.shots[h];f.t+=t;let d=!1;if(f.to){let p=this.dist(f.to),x=f.k==="snow"?48:62;f.d+=Math.min(x*t,Math.max(0,p-f.d)+Math.max(0,this.eff(f.to).v)*t),f.z=it(f.z,this.eff(f.to).z,1-Math.exp(-6*t)),Math.abs(p-f.d)<1.1&&f.t>.35?(this.hit(f.to,f.k),d=!0):f.t>6&&(this.hit(f.to,f.k),d=!0)}else f.d+=40*t,d=f.t>1.5;d&&(e.sc.remove(f.o),this.shots.splice(h,1))}n.over||(n.x>=xe&&n.lap<this.laps-1?(n.lap++,n.x-=s,e.newLap(n.lap,s)):n.lap===this.laps-1&&n.x>=xe&&(n.done1={pos:++this.order,t:n.t},n.over=!0,n.ft=n.t,e.finish()))}groundY(t){return t>ct[0]&&t<ct[1]?it(st(ct[0]-.1),st(ct[1]+.1),(t-ct[0])/(ct[1]-ct[0])):st(t)}draw(t,e){if(!this.on)return;let n=this.e.st(),s=this.pd,r=a=>a>-22&&a<120;for(let a of this.r){let c=this.wrap(a.d-s),l=n.x+c,u=a.m.g,h=r(c)&&!(a.done&&n.t-a.done.t>3);if(u.visible=h,!h)continue;u.position.set(l,this.groundY(l)+a.h,a.z);let f=Math.atan2(a.vz,Math.max(a.v,4));u.rotation.set(0,-Math.PI/2-f*.9,0);let d=a.m.body,p=d.userData,x=a.stun>0?1-a.stun/1.05:0;d.rotation.set(Math.atan(vi(l))+(a.h>0?te(a.vy*.05,-.3,.3):0),0,a.stun>0?-Math.sin(Math.min(x*2.6,1)*1.57)*1.1:-f*.75+(a.slow>0&&a.slowK!=="snow"?Math.sin(e*26)*.09:0),"YXZ"),p.fw.rotation.x-=a.v/(p.R||.245)*t,p.rw.rotation.x-=a.v/(p.R||.245)*t,p.ped&&(a.pa+=Math.min(a.v*.95+2,13)*t,p.ped(a.pa),a.m.man.userData.legs(a.pa)),p.st.rotation.y=-f*.55,a.m.man.userData.scarf(e+a.pace*9,a.v+2),a.sh.visible=a.shield>0,a.mkm.visible=a.mk>0,a.mkm.rotation.y=Math.sin(e*9)*.5,a.tg.visible=c>-2&&c<55;let m=1+Math.max(0,c-10)*.028;a.tg.scale.set(1.5*m,.375*m,1),a.slow>0&&Math.random()<t*14&&this.e.bits.add(l,u.position.y+.4,a.z,a.v*.6,1.2,(Math.random()-.5)*2,.05,.5,a.slowK==="nails"?"#9a9a9a":"#eef6ff",4),a.boost>0&&Math.random()<t*30&&this.e.bits.add(l-1.1,u.position.y+.35,a.z+.2,a.v*.5,.5,0,.05,.35,"#ffb42a",-1,1)}for(let a of this.boxes){let c=a.x-n.x;a.o.visible=!a.off&&c>-12&&c<110,a.o.visible&&(a.o.position.set(a.x,st(a.x)+.75+Math.sin(e*3+a.x+a.z)*.1,a.z),a.o.rotation.set(.35,e*1.8+a.z,.3))}for(let a of this.nails){let c=this.wrap(a.x-n.x);a.o.visible=r(c),a.o.position.set(n.x+c,this.groundY(n.x+c),a.z)}for(let a of this.shots){let c=this.wrap(a.d-s),l=n.x+c;a.o.visible=r(c),a.o.position.set(l,this.groundY(l)+(a.k==="snow"?1:.5+Math.abs(Math.sin(a.t*9))*1.2),a.z),a.o.rotation.y=Math.PI/2*-1,a.k==="snow"&&(a.o.rotation.x=e*9,a.o.visible&&Math.random()<t*40&&this.e.bits.add(l-.3,a.o.position.y,a.z,0,.3,0,.06,.4,"#eef6ff",3))}let o=n.y;this.meSh.visible=n.shield>0,this.meSh.position.set(n.x,o+.9,n.z),this.meMk.visible=n.mk>0,this.meMk.position.set(n.x-.25,o+1.75,n.z),this.meMk.rotation.y=-Math.PI/2+Math.sin(e*9)*.5}results(){let t=this.e.st(),e=this.laps*this.L,n=this.e.base(),s=this.c,r=this.all().map(a=>{let c=a.me?t.done1:a.done;return{name:a.name,me:!!a.me,col:a.col||"#f2c230",t:c?c.t:t.t+(e-this.dist(a))/(n.max*this.spd*a.pace*.93),done:!!c,pos:c?c.pos:0}});r.sort((a,c)=>a.done&&c.done?a.pos-c.pos:a.done?-1:c.done?1:a.t-c.t);let o=0;for(let a of r)a.t=Math.max(a.t,o+(a.done?0:.3)),o=a.t;return r}};var Q=i=>document.querySelector(i),Rf=matchMedia("(pointer:coarse)").matches,Qe=(i,t)=>{try{if(t===void 0)return localStorage.getItem("hr_"+i);localStorage.setItem("hr_"+i,t)}catch{return null}},c2={hole:[.7,.55,0],log:[.3,1.05,.45],rock:[.6,.55,.72],bar:[.25,1,.95],cow:[1.25,.42,1.6],sheep:[.6,.28,.85],truck:[3.5,1.15,3],bus:[4,1.2,3],car:[1.75,.8,1.5],scoot:[.9,.35,1.5],yak:[1.35,.6,1.75],monkey:[.42,.22,.8],snowp:[.75,1.05,.6],ice:[4.4,1.2,0],ford:[2.4,3.6,0]},h2=14,oh={scooter:{n:"Scooter",max:16.5,acc:7.2,brake:15,turn:4.6,jump:5.6,w:.3,hole:.55,toss:15,bm:23,bt:3.2,hill:7,par:190,d:"Easy and balanced. Good at everything.",b:[3,3,3,3]},moto:{n:"Motorcycle",max:19.8,acc:9.4,brake:12.5,turn:3.9,jump:5.45,w:.38,hole:.86,toss:13,bm:27,bt:3,hill:4,par:165,d:"Fastest, and potholes hardly slow it. But it steers slowly, brakes late and needs more space.",b:[5,5,2,2]},cycle:{n:"Cycle",max:12.9,acc:5.8,brake:17,turn:6,jump:6.4,w:.2,hole:.45,toss:17,bm:19.5,bt:4.6,hill:9,par:235,d:"Quick turns, highest jump and longer chai power. But it is slow, and hills and potholes hurt.",b:[1,2,5,5]}},u2=[["Engine","More speed and pull uphill"],["Tyres","Better steering, brakes and grip on ice"],["Springs","Higher jump, potholes hurt less"],["Chai flask","Turbo lasts longer"]],U0=[120,250,450],Z0={scooter:[["Orange","#e2572b"],["Teal","#2f7d8a"],["Mustard","#d9a02c"],["Berry","#8f1d4a"],["Cream","#e9e4d6"],["Fern","#5a7d3a"]],moto:[["Deodar","#1f4a3a"],["Maroon","#7a1f2a"],["Night blue","#1d2f4f"],["Amber","#c98a1f"],["Black","#23262b"],["Silver","#8a9096"]],cycle:[["Blue","#1f5f8f"],["Red","#b5352a"],["Green","#2e7d53"],["Mustard","#d9a02c"],["Cream","#e9e4d6"],["Purple","#6a3a7a"]]},Mf=[["First helmet",""],["Red","#d2352a"],["Yellow","#f2c230"],["Blue","#2b5fa8"],["White","#f4f1e6"],["Black","#1c1c20"]],bf=[["First jacket",""],["Red","#a32a2a"],["Mustard","#c9921f"],["Navy","#26406e"],["Plum","#6a2f5a"],["Forest","#2f5a3a"]],mf={paint:100,helm:80,jack:80},se=(()=>{let i={c:100,up:{scooter:[0,0,0,0],moto:[0,0,0,0],cycle:[0,0,0,0]},own:{},use:{scooter:0,moto:0,cycle:0,helm:0,jack:0},st:{},best:{},tr:{}};try{let t=JSON.parse(Qe("save")||"null");if(t)for(let e in i)i[e]=typeof i[e]=="object"?{...i[e],...t[e]}:t[e]??i[e]}catch{}return i})(),ya=()=>Qe("save",JSON.stringify(se)),mt=Qe("job");Yr[mt]||(mt="parcel");var xa="race",Ye=te(+Qe("lv")||0,0,hn.length-1),ha=te(+Qe("riders")||8,8,10),ua=+Qe("laps")||0,Qr=i=>i===0||se.tr[hn[i-1].road]<=3,is=Rn[Qe("road")]?Qe("road"):"kullu",Cf=i=>{let t={...oh[i]},e=se.up[i];return t.max*=1+.03*e[0],t.acc*=1+.1*e[0],t.hill*=1-.12*e[0],t.bm*=1+.025*e[0],t.turn*=1+.07*e[1],t.brake*=1+.08*e[1],t.grip=.16+.14*e[1]+(i==="cycle"?.06:0),t.jump+=.13*e[2],t.hole+=(1-t.hole)*.25*e[2],t.soft=1-.2*e[2],t.bt+=.7*e[3],t.b=t.b.map((n,s)=>Math.min(6,n+(s===0?e[0]*.33:s===1?e[0]*.4:s===2?e[1]*.4:e[2]*.4))),t},de=Qe("veh");oh[de]||(de="scooter");var we=Cf(de),un=Rf?"touch":"key",bi=null,ah="menu",Rs,eh={};function F0(i){un!==i&&(un=i,document.body.classList.toggle("touch",i==="touch"),je={})}var yi=i=>Xc(Cn[i][0]||Cn[i][1]),J0={scooter:i=>ws(ri,i),moto:i=>ws(ri,{jacket:"#6b2f1e",helmet:"#2b2e33",foot:[.2,.375,.03],knee:[.55,.45,-1],hand:[.365,1.075,-.285],...i}),cycle:i=>Zu(ri,{jacket:"#c2902f",helmet:"#d9dfe2",...i})};function K0(i){let t=se.use,e="b_"+i+t[i],n={};Mf[t.helm][1]&&(n.helmet=Mf[t.helm][1]),bf[t.jack][1]&&(n.jacket=bf[t.jack][1]);let s="r_"+i+t.helm+"_"+t.jack;return[eh[e]||(eh[e]=Ju[i](ri,Z0[i][t[i]][1])),eh[s]||(eh[s]=J0[i](n))]}function j0(){if(!Jr){Jr=ws(ri,{jacket:"#7a4a8a",helmet:"#e9e4d6",hand:[.17,.98,-.1]}),Jr.position.set(0,.05,.4);let t=new lt;t.box(0,.8,.86,.46,.4,.42,"#c8281c",0,{t:.98}),t.box(0,1.19,.86,.49,.05,.45,"#f4efe2",0);for(let e of[-1,1])t.box(e*.232,.9,.86,.012,.18,.24,"#f4efe2",0);t.box(0,.9,1.075,.26,.18,.012,"#f4efe2",0),gf=new Lt(t.geo(),Re.solid),gf.castShadow=!0}let i=si.getObjectByName("crate");i&&(i.visible=mt==="parcel"||oe==="menu");for(let[t,e]of[[Jr,mt==="ride"&&oe!=="menu"],[gf,mt==="food"&&oe!=="menu"]])e?t.parent!==si&&si.add(t):t.parent?.remove(t);Jr.position.z=de==="cycle"?.5:de==="moto"?.44:.4,Jr.position.y=de==="cycle"?.12:.05}var Jr,gf;function fa(i,t){de=i,we=Cf(i),Qe("veh",i),si&&(si.remove(Kr),Mi.remove(si)),[si,Kr]=K0(i),si.add(Kr),Mi.add(si),Yt.vehicle(i);for(let e of document.querySelectorAll("[data-v]"))e.setAttribute("aria-pressed",e.dataset.v===i);j0(),Q("#vd").textContent=we.d,document.querySelector("[data-k=horn]").textContent=i==="cycle"?"BELL":"HORN",Q("#vb").innerHTML=["Speed","Pick-up","Steering","Jump"].map((e,n)=>`<span>${e}</span><i style="--n:${we.b[n]*.86}"></i>`).join(""),!t&&Ht&&oe==="menu"&&(Ht.pop=1)}var Yt=new jc,da,Ve,qe,Mn,Re,ri,Mi,si,Kr,bn,os=Qe("gfx")||"auto",O0=1,oe="load",Ht,In=[],Si=[],ir=[],to=[],Un,je={},rs=!1,Ke=0,Cs=0,Ps=0,ss=0;var f2=()=>({x:20,y:st(20),z:0,v:0,vy:0,vz:0,air:!1,phi:0,hearts:3,ap:0,score:0,del:0,miss:0,done:Ue.map(()=>0),t:0,inv:0,crash:0,boost:0,near:0,cp:20,over:!1,cb:0,ct:0,pa:0,sq:0,hornT:0,wob:0,ice:0,mt:100,tip:0,pf:0,flash:0,slow:0,slowK:"",shield:0,mk:0,boost2:0,roll:0,item:null,lap:0,done1:null}),d2=(i,t,e,n)=>{let s;if(Ae[i])s=Ae[i]();else throw i;return s.position.set(t,st(t),e),qe.add(s),{k:i,x:t,z:e,v:n,o:s,d:c2[i],x0:t,z0:e,dead:!1,pass:!1,go:0,ph:Math.random()*6}},Ae={},Q0,Pf,ie,B0=/hole|log|rock|bar|snowp|ford/,zi=/cow|sheep|yak|monkey/;function p2(){let i=Re.solid,t=x=>{let m=new lt;x(m);let g=m.geo();return()=>{let v=new Lt(g,i);return v.castShadow=v.receiveShadow=!0,v}},e=x=>()=>{let m=new he,g=new he;return g.add(x()),m.add(g),m.userData.i=g,m},n=[t(x=>of(x,"#c23a22")),t(x=>of(x,"#2b5fa8"))],s=["#e8e6df","#9c2f2a","#3f6f8f"].map(x=>t(m=>w0(m,x))),r=0;Ae.truck=e(()=>n[r++%2]()),Ae.car=e(()=>s[r++%3]()),Ae.bus=e(t(x=>S0(x)));let o=[Yc("#c9a37a","#8a6242"),Yc("#e9e4da","#6d5a4a"),Yc("#5a4334","#2f241c")],a=[af(),af("#cfc4b0")];Ae.cow=e(()=>ra(o[r++%3],i)),Ae.sheep=e(()=>ra(a[r++%2],i));let c=[Wc(),Wc("#4a3a30","#e9e2d2"),Wc("#1d1815","#cfc6b6")],l=[Qu(),Qu("#8a7a62")];Ae.yak=e(()=>ra(c[r++%3],i)),Ae.monkey=e(()=>ra(l[r++%2],i)),Ae.snowp=t(x=>{let m=Xe(6);for(let g=0;g<12;g++)x.ball((m()-.5)*.9,.12+m()*.12,(m()-.5)*1.7,.3+m()*.25,.22+m()*.16,.32+m()*.25,"#e9f0f8",0,9)});{let x=ye("plain",{color:"#a9cfe6",roughness:.04,metalness:.15,envMapIntensity:1.6,transparent:!0,opacity:.78}),m=ye("plain",{color:"#3f7480",roughness:.05,metalness:.1,envMapIntensity:1.5,transparent:!0,opacity:.86});x.kept=m.kept=1;let g=(y,E,M,_,b)=>{let C=new lt;C.grid((P,U)=>{let L=P*6.2832,F=U*(1+.14*Math.sin(L*3+1)+.09*Math.sin(L*5+2)),B=Math.cos(L),W=Math.sin(L);if(_){let G=1/Math.max(Math.abs(B),Math.abs(W));B*=it(1,G,.8),W*=it(1,G,.8)}return new N(B*F*E,b,W*F*M)},40,3,"#ffffff",0);let A=C.geo();return()=>{let P=new Lt(A,y);return P.receiveShadow=!0,P}};Ae.ice=g(x,4.6,1.25,0,.035);let v=g(m,2.7,4.6,1,.04),S=t(y=>{let E=Xe(9);for(let M=0;M<26;M++){let _=M%2?1:-1;y.ball(_*(2.5+E()*.6),.03,(E()-.5)*9,.12+E()*.2,.09+E()*.1,.12+E()*.18,["#8f8474","#a59880","#7c7264"][M%3],0,7)}});Ae.ford=()=>{let y=new he;return y.add(v(),S()),y}}let u=[["#2b6f9a","#d8d4c6","#3a3f5a"],["#4a8f5a","#c8b48a","#7a2f3a"]];Ae.scoot=e(()=>{let x=u[r++%2],m=r%3===2?$u(ri,"#7a1f2a",!1):qu(ri,x[0],!1);return m.add(r%3===2?Qp.moto(ri):ws(ri,{jacket:x[2],helmet:x[1]})),m});let h=Xe(4);Ae.hole=t(x=>{x.grid((m,g)=>{let v=m*6.2832,S=g*(.62+.13*Math.sin(v*3+1)+.08*Math.sin(v*5));return new N(Math.cos(v)*S*1.25,.028-0*g,Math.sin(v)*S)},26,3,"#0d0a08",0);for(let m=0;m<15;m++){let g=m/15*6.28,v=.68+.13*Math.sin(g*3+1)+h()*.12;x.ball(Math.cos(g)*v*1.25,.03,Math.sin(g)*v,.07+h()*.07,.05,.07+h()*.05,"#6d675f",0,6)}}),Ae.log=t(x=>{x.sweep([[0,.24,-1.25,.23],[.03,.25,0,.25],[0,.23,1.25,.21]],14,"#8a6a48",2,{us:.7,vs:1.2,up:[0,1,0]}),x.sweep([[0,.24,1.24,.18],[0,.24,1.27,.17]],12,"#d9b98a"),x.sweep([[.1,.35,.4,.07],[.3,.62,.55,.04]],8,"#7a5a3c")}),Ae.rock=t(x=>{for(let[m,g,v]of[[0,0,.62],[.45,.35,.3],[-.5,-.2,.26]])x.grid((S,y)=>{let E=y*3.1416,M=S*6.2832,_=v*(1+.2*Math.sin(M*3+E*4)+.13*Math.sin(M*5-E*7));return new N(m+_*Math.sin(E)*Math.cos(M),v*.5+_*.85*Math.cos(E),g+_*Math.sin(E)*Math.sin(M))},16,10,"#a09686",1,{us:.8,vs:.5})}),Ae.bar=t(x=>{for(let m of[.35,.72])for(let g=0;g<5;g++)x.at(0,m,-.84+g*.42,Math.PI/2),x.box(0,0,0,.42,.2,.05,g&1?"#efeadb":"#d8391f",0),x.pop();for(let m of[-.85,.85])x.box(0,0,m,.07,1,.07,"#6d5a48",2),x.box(0,0,m,.6,.07,.1,"#6d5a48",2);x.ball(0,1.05,-.85,.09,.09,.09,"#ffa52a",5,8),x.ball(0,1.05,.85,.09,.09,.09,"#ffa52a",5,8)}),Ae.apple=t(x=>{x.lathe([[.001,.05],[.1,.02],[.19,.1],[.215,.22],[.18,.34],[.09,.385],[.02,.35]],16,"#d01c1c",0,{d:2}),x.tube([0,.34,0],[.03,.48,0],.016,"#5a3a1c",0,5),x.sweep([[.02,.42,0,.01,.004],[.12,.5,0,.05,.006],[.22,.48,0,.005,.003]],8,"#4f9a34",0)}),Ae.cup=t(x=>{x.lathe([[.12,0],[.16,.05],[.2,.34],[.185,.34],[.15,.08]],16,"#c8703a"),x.lathe([[0,.3],[.185,.301]],16,"#8a4a1c")});let f=x=>ln(128,128,m=>{if(m.lineJoin=m.lineCap="round",m.beginPath(),m.moveTo(64,8),m.lineTo(120,64),m.lineTo(64,120),m.lineTo(8,64),m.closePath(),m.fillStyle="#ffc81f",m.fill(),m.lineWidth=7,m.strokeStyle="#1d1712",m.stroke(),m.fillStyle="#1d1712",x===2)m.font="bold 62px Arial",m.textAlign="center",m.fillText("!",64,86);else if(x)m.beginPath(),m.moveTo(64,30),m.lineTo(90,60),m.lineTo(74,60),m.lineTo(74,92),m.lineTo(54,92),m.lineTo(54,60),m.lineTo(38,60),m.fill();else{m.beginPath(),m.moveTo(34,54),m.lineTo(48,54),m.lineTo(68,38),m.lineTo(68,90),m.lineTo(48,74),m.lineTo(34,74),m.fill(),m.lineWidth=6;for(let g of[14,26])m.beginPath(),m.arc(70,64,g,-.7,.7),m.stroke()}});Q0=[0,1,2].map(x=>new Li({map:f(x),transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1})),Pf=ye("solid",{transparent:!0,opacity:.28,depthWrite:!1});let d=t(x=>{x.box(0,-.14,0,.34,.28,.28,"#c49a62",7),x.box(0,-.145,0,.05,.29,.29,"#c8281c",0),x.box(0,-.145,0,.35,.29,.05,"#c8281c",0)});Ae.parcel=d;let p=t(x=>{x.box(0,-.14,0,.34,.24,.34,"#c8281c",0),x.box(0,.1,0,.37,.04,.37,"#f4efe2",0)});Ae.food=p}function uh(){for(let t of[In,Si,ir,to])for(let e of t)qe.remove(e.o);ie.clear();let i=mt==="race"&&oe==="play";i&&(ie.lv=Ye,ie.total=ha,ie.laps=Math.max(ua,hn[Ye].laps)),In=(i?oa.concat(ie.extra()):oa).map(t=>{let e=t[3]||0;return d2(t[1],t[0]+(e<0?63*-e/(15-e):e>0?-52*e/(15-e):0),t[2],e)});for(let t of In)if(t.o.name=t.k,(B0.test(t.k)||zi.test(t.k)||t.k==="ice")&&(t.mk=new Yi(Q0[t.k==="ice"?2:B0.test(t.k)?1:0]),t.mk.position.y=t.d[2]+1.5,t.o.add(t.mk)),t.v||zi.test(t.k)){let e=t.o.userData.i;e.rotation.y=t.v<0?Math.PI/2:-Math.PI/2,zi.test(t.k)&&(e.rotation.y=t.x*7%6)}Si=[];for(let[t,e,n,s,r]of mt==="race"?[]:aa)for(let o=0;o<e;o++){let a=e>1?o/(e-1):0,c=Ae.apple(),l=t+o*2,u=it(n,s,a),h=.55+r*4*a*(1-a);c.position.set(l,st(l)+h,u),c.scale.setScalar(1.5),c.castShadow=!0,qe.add(c),Si.push({o:c,x:l,z:u,y:st(te(l))*0+(l>ct[0]&&l<ct[1]?st(ct[0]-.1):st(l))+h,got:0})}for(let t of Si)t.o.position.y=t.y;ir=(mt==="race"?[]:hf).map((t,e)=>{let n=Ae.cup(),s=E0[(e*2+1)%3];return n.position.set(t,st(t)+.6,s),n.scale.setScalar(1.7),qe.add(n),{o:n,x:t,z:s,y:st(t)+.6,got:0}}),to=[],Re.boxes.forEach(t=>{t.visible=mt!=="race",t.userData.off=mt==="race",t.userData.kinds.forEach((e,n)=>e.visible=n===(mt==="ride"?1:mt==="food"?2:0)),t.userData.ring.visible=t.userData.bm.visible=!0,t.userData.ring.position.y=mt==="ride"?2:1.45,t.userData.ring.scale.setScalar(1)}),Ht=f2(),mt==="race"&&Ht.done.fill(-2),j0(),i&&ie.setup(),Ps=Ht.x,Cs=Ht.y,Ke=0,nr(!0)}var Sf=class{constructor(t){this.n=t,this.p=[],this.g=new Gs(new Vs(1,1),new gi({roughness:.8}),t),this.g.frustumCulled=!1,this.g.castShadow=!0,this.i=0;for(let e=0;e<t;e++)this.p.push({l:0}),this.g.setColorAt(e,new Nt(1,1,1));this.m=new Xt,this.c=new Nt}add(t,e,n,s,r,o,a,c,l,u=9,h=0){let f=this.i++%this.n;Object.assign(this.p[f],{x:t,y:e,z:n,vx:s,vy:r,vz:o,s:a,l:c,L:c,g:u,b:h}),this.g.setColorAt(f,this.c.set(l)),this.g.instanceColor.needsUpdate=!0}step(t){this.p.forEach((e,n)=>{let s=0;if(e.l>0){e.l-=t,e.vy-=e.g*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;let r=e.x>ct[0]&&e.x<ct[1]?-99:st(e.x)+e.s*.6;e.y<r&&e.g>0&&(e.y=r,e.vy*=-.45,e.vx*=.75,e.vz*=.75),s=e.s*(e.b?(1+(1-e.l/e.L)*e.b)*Math.min(1,e.l/e.L*2):Math.min(1,e.l*3))}this.g.setMatrixAt(n,this.m.makeScale(s,s,s).setPosition(e.x||0,e.y||0,e.z||0))}),this.g.instanceMatrix.needsUpdate=!0}};function k0(i){let t=Ht;if(!(t.inv>0||t.crash>0||t.over)){if(mt==="race"){if(t.shield>0&&i!=="gap"){t.shield=0,t.inv=1.3,We("Lucky Shield saved you!","good"),Yt.block();return}}else t.hearts--;t.ct=0,ki(mt==="ride"?-30:-12),t.crash=1.25,t.crv=t.v,t.boost=0,ss=.6,Yt.crash();for(let e=0;e<9;e++)Un.add(t.x-.6,t.y+1.1,t.z,t.v*.5+(Math.random()-.3)*4,3+Math.random()*3,(Math.random()-.5)*4,.09,2.5,e%4?"#c8252a":"#d8b98a");t.ap>=3&&mt==="parcel"&&(t.ap-=3),We(i==="gap"?"Too slow for the jump!":zi.test(i)?"Careful! Use the "+(de==="cycle"?"bell":"horn"):"Ouch!","bad"),nr()}}var m2=["Slowly, please!","Ohh, my back!","Careful, my tea!","Bump!"];function ki(i){let t=Ht;if(mt!=="ride"&&mt!=="food"||t.over)return;let e=t.mt;t.mt=te(t.mt+i,0,100),mt==="ride"?(i<=-5&&t.crash<=0&&We(m2[Math.random()*4|0],"bad"),e>0&&t.mt<=0&&(t.over=!0,We("Your guest gets off!","bad"),setTimeout(()=>ch(!1,"Your guest took the bus"),1500))):e>25&&t.mt<=25&&We("The food is getting cold!","bad")}var xf=(i,t)=>{let e=Ht;e.cb=e.ct>0?Math.min(e.cb+1,5):1,e.ct=5,i*=e.cb,e.score+=i,We(t+" +"+i+(e.cb>1?"  \xD7"+e.cb:""),"good")};function fh(){let i=Ht;if(i.hornT>0)return;i.hornT=.6,Yt.horn();let t=0;for(let e of In)!e.dead&&zi.test(e.k)&&e.x>i.x-2&&e.x<i.x+34&&!e.go&&(e.go=e.z>1.4?1:-1,t++);t&&Yt.moo(In.find(e=>e.go&&!e.dead&&e.x>i.x-2).k)}function eo(){let i=Ht;if(!(i.crash>0||i.over||oe!=="play")){if(ie.count>0){un==="touch"&&ie.tap();return}!i.air||i.coy>0?(i.vy=Math.max(i.vy,0)+we.jump,i.air=!0,i.coy=0,Yt.hop()):i.buf=.14}}function _a(){let i=Ht;if(oe!=="play"||i.crash>0||i.over)return;if(mt==="race"){ie.use(ie.me)&&nr();return}let t=-1,e=we.toss;if(Ue.forEach((s,r)=>{let o=Math.abs(s-i.x);!i.done[r]&&o<e&&(t=r,e=o)}),t<0){We(mt==="ride"?"Take photos inside a yellow frame":mt==="food"?"Hand it over near a waving customer":"Throw near a glowing letterbox","info");return}if(i.done[t]=1,mt==="ride"){let s=i.v<9.3;i.del++,s&&i.pf++,i.tip+=s?32:16,i.score+=s?250:100,i.flash=.35,Q("#fl").classList.remove("on"),Q("#fl").offsetWidth,Q("#fl").classList.add("on"),Yt.click(),ki(s?14:4),We(s?"Beautiful photo! +250":"A bit blurry. Slow down! +100",s?"good":"info"),Re.boxes[t].userData.ring.visible=Re.boxes[t].userData.bm.visible=!1,nr();return}let n=Ae[mt==="food"?"food":"parcel"]();qe.add(n),to.push({o:n,t:0,a:new N(i.x-.6,i.y+1.4,i.z),b:new N(Ue[t],st(Ue[t])+1.5,-5.3),i:t,q:e}),Yt.throw()}function wf(i){let t=Ht;if(Ke+=i,ne.uTime.value=Ke,oe!=="play"){Un.step(i),va(i);return}let e=mt==="race"&&ie.count>0;if(!t.over&&!e&&(t.t+=i),t.ct=Math.max(0,t.ct-i),t.hornT-=i,t.inv=Math.max(0,t.inv-i),t.near=Math.max(0,t.near-i),t.boost=Math.max(0,t.boost-i),ss=Math.max(0,ss-i),t.ice=Math.max(0,t.ice-i),!t.over&&t.crash<=0&&(mt==="ride"?t.mt=Math.min(100,t.mt+.7*i):mt==="food"&&ki(-72/(we.par*.62*xe/1800)*(1+.35*Math.min(1,Re.snowA.value*(Mt.bits==="snow"||Mt.fall?1:0)))*i)),t.coy=(t.coy||0)-i,t.buf=(t.buf||0)-i,t.crash>0){if(t.crash-=i,t.v*=Math.exp(-3.2*i),t.x+=t.v*i,t.y=Math.max(t.y-6*i,pa(t.x)>t.y-3?pa(t.x):-99),t.fall&&(t.y-=9*i),t.crash<=0){if(t.hearts<=0){ch(!1);return}t.x=t.fall?ct[0]-34:Math.max(t.x-1.5,20),t.fall=!1,t.y=st(t.x),t.v=5,t.vy=0,t.vz=0,t.z=te(t.z,-2.4,2.4),t.air=!1,t.inv=2.6;for(let n of In)Math.abs(n.x-t.x-4)<8&&!n.dead&&(n.dead=!0,n.o.visible=!1)}}else{let n=!e&&(je.gas||un==="touch"&&!je.brake&&!t.over)?1:0,s=je.brake?1:0,r=mt==="race"?ie.spd:1,o=(t.boost>0?we.bm:we.max)*r*(t.slow>0?.55:1),a=vi(t.x);e&&(t.v=0),t.slow>0&&t.slowK==="nails"&&(t.wob=Math.max(t.wob,.2)),t.over&&(t.v=Math.max(0,t.v-5*i));let c=n*(t.boost>0?13:we.acc*r)*(1-t.v/o)*1.25-s*we.brake-.25-(t.air?0:a*we.hill);!n&&!s&&(c-=1.1),e&&(c=0),t.over||(t.v=te(t.v+c*i,0,Math.max(o,t.v-(t.slow>0?11:6)*i))),t.gas=n;let l=e?0:te((je.down?1:0)-(je.up?1:0),-1,1),u=l*(t.air?we.turn*.52:we.turn)*te(t.v/5);{let f=t.ice>0&&!t.air?we.grip:1;t.vz=it(t.vz,u,1-Math.exp(-9*f*i)),f<1&&(t.vz+=Math.sin(Ke*2.1)*5.5*(1-f)*i)}t.z+=t.vz*i,(t.z>3.15||t.z<-3.15)&&(t.z=te(t.z,-3.15,3.15),t.vz=0,t.v>6&&!t.air&&(t.v-=5*i,Math.random()<.5&&Un.add(t.x-.8,t.y+.1,t.z,t.v*.3,1.5,0,.07,.5,"#a08a6a",5,1))),t.x+=t.v*i,t.vy-=h2*i,t.y+=t.vy*i;let h=pa(t.x);if(t.y<=h)if(h-t.y>1.2&&t.x>ct[1]&&t.x<ct[1]+1)t.y=h-1.3;else{if(t.air&&t.vy<-3){t.vy<-7.2&&ki(-5*we.soft),Yt.land(),t.sq=.12;for(let f=0;f<5;f++)Un.add(t.x-.4+Math.random(),h+.1,t.z+Math.random()-.5,t.v*.4,.8,Math.random()-.5,.035,.4,"#8a8074",4)}t.y=h,t.vy=sh(t.x)*t.v,t.air=!1,t.coy=.09,t.buf>0&&eo()}else t.y-h>.05&&(t.air=!0);t.x>ct[0]&&t.x<ct[1]+1.5&&t.y<st(ct[1]+.1)-1&&(t.fall=!0,t.v*=.3,t.inv=0,k0("gap"))}mt==="race"?ie.step(i):t.x>xe+6&&!t.over&&(t.over=!0,t.ft=t.t,Yt.win(),setTimeout(()=>ch(!0),1700));for(let n of In){if(n.dead)continue;let s=n.x-t.x;if((n.v<0?s<125:s<100||n.act)&&(n.act=1,n.v&&s>-60)){let u=n.v;n.v>0&&t.crash>0&&(u*=.4),n.x+=u*i}if(n.v<0&&!n.hk&&/truck|bus/.test(n.k)&&s>12&&s<44&&Math.abs(n.z-t.z)<2&&!t.over&&(n.hk=1,Yt.truck(.42)),zi.test(n.k)&&s<60&&s>-20){let u=n.o.userData.i;n.go?(n.z+=n.go*(n.k==="cow"?2.7:n.k==="yak"?2.4:n.k==="monkey"?5:3.6)*i,n.x+=.6*i,u.rotation.y=it(u.rotation.y,n.go>0?Math.PI:0,.1),n.mv=1,Math.abs(n.z)>5.4&&(n.go=0,n.mv=0,n.off=1)):n.off?n.mv=0:(n.z+=Math.sin(Ke*.35+n.ph)*.28*i,n.mv=.35)}let[r,o,a]=n.d,c=Math.abs(s),l=Math.abs(n.z-t.z);if(n.k==="ice"){c<4.7&&l<1.3&&!t.air&&t.crash<=0&&(n.hit||(n.hit=1,We("Ice! Steer gently","bad"),Yt.ice(),ki(-4)),t.ice=.4,Math.random()<i*30&&Un.add(t.x-.8,t.y+.1,t.z,t.v*.5,1,(Math.random()-.5)*2,.03,.4,"#dff0fb",9));continue}if(n.k==="ford"){c<2.9&&!t.air&&t.crash<=0?(n.hit||(n.hit=1,Yt.splash(),We("Splash!","info"),ki(-5*we.soft)),t.v*=Math.exp(-(de==="cycle"?1.5:de==="moto"?.8:1.15)*i),Math.random()<i*110&&Un.add(t.x+(Math.random()-.3),t.y+.15,t.z+(Math.random()-.5),t.v*(.3+Math.random()*.5),2+Math.random()*2.4,(Math.random()-.5)*5,.06,.6,"#cfe3ea",9)):s<-3.4&&!n.hit&&!n.pass&&(n.pass=!0,xf(30,"Dry feet!"));continue}if(!(t.over||t.crash>0||t.inv>0))if(c<r+.72&&l<o+we.w&&t.y-st(n.x)<a+(n.k==="hole"?.12:0))if(n.k==="snowp"){n.dead=!0,n.o.visible=!1,t.v*=de==="moto"?.62:.45,ss=.25,t.ct=0,Yt.puff(),ki(-8*we.soft),We("Snow pile! Jump over it","bad");for(let u=0;u<22;u++)Un.add(n.x+(Math.random()-.5),t.y+.3,n.z+(Math.random()-.5)*1.4,t.v*.5+(Math.random()-.5)*4,2+Math.random()*3,(Math.random()-.5)*4,.1,1,"#f1f6fb",8)}else if(n.k==="hole")t.air||(ki(-12*we.soft),n.dead=2,t.v*=we.hole,t.wob=de==="moto"?.3:.7,ss=de==="moto"?.15:.35,t.ct=0,Yt.bump(),de==="moto"?We("Big wheels! No problem","info"):We("Pothole! Jump over it","bad"));else{k0(n.k);break}else!n.pass&&s<-r-.4&&(n.pass=!0,/truck|bus|car|scoot/.test(n.k)&&l<o+1.25&&t.v>8?(t.near=1,xf(50,"Close!"),Yt.whoosh()):/truck|bus|car/.test(n.k)&&Yt.whoosh(),t.air,/log|rock|bar|sheep|snowp|monkey/.test(n.k)&&l<o+.3&&xf(30,"Nice jump!"))}for(let n of Si)if(!n.got){let s=n.x-t.x;Math.abs(s)<1.15&&Math.abs(n.z-t.z)<.95&&n.y-t.y<2.1&&n.y-t.y>-.9&&t.crash<=0&&(n.got=1,t.ap++,t.score+=10,Yt.apple(t.ap),nr())}for(let n of ir)!n.got&&Math.abs(n.x-t.x)<1.1&&Math.abs(n.z-t.z)<1.05&&t.y-n.y<.9&&t.crash<=0&&(n.got=1,t.boost=we.bt,mt==="food"&&ki(16),mt==="ride"&&ki(8),We("Hot chai! Turbo!","good"),Yt.turbo());Ue.forEach((n,s)=>{!t.done[s]&&t.x>n+15&&(t.done[s]=-1,t.miss++,Re.boxes[s].userData.ring.visible=Re.boxes[s].userData.bm.visible=!1,We(mt==="ride"?"Photo missed":mt==="food"?"Customer missed":"Letterbox missed","bad"),nr())});for(let n of to)if(n.t<1){n.t+=i/.62;let s=Math.min(n.t,1);if(n.o.position.lerpVectors(n.a,n.b,s),n.o.position.y+=Math.sin(s*Math.PI)*2,n.o.rotation.set(s*7,s*5,0),n.t>=1){t.del++;let r=n.q<5;if(mt==="food"){let o=t.mt;r=o>=50,o>=30&&t.pf++,t.tip+=Math.round(8+o*.3);let a=Math.round((60+o*2)/10)*10;t.score+=a,We((o>=50?"Hot and tasty! +":o>=25?"Still warm! +":"Brr, cold food. +")+a,o>=25?"good":"info")}else r&&t.pf++,t.tip+=r?28:20,t.score+=r?200:100,We(r?"Perfect delivery! +200":"Parcel delivered! +100","good");Yt.deliver(),n.o.visible=!1,Re.boxes[n.i].userData.ring.visible=Re.boxes[n.i].userData.bm.visible=!1;for(let o=0;o<16;o++)Un.add(n.b.x,n.b.y+.3,n.b.z+.4,(Math.random()-.5)*5,2+Math.random()*4,Math.random()*2,.06,1.2,["#ffd23a","#ff7a2a","#fff2c0"][o%3],7);nr()}}t.v>4&&!t.air&&t.crash<=0&&(es.rain>.4&&Math.random()<i*40?Un.add(t.x-.9,t.y+.15,t.z+(Math.random()-.5)*.3,t.v*.55,1.8+Math.random()*1.4,Math.random()-.5,.045,.4,"#c9d6de",9):t.boost>0&&Math.random()<i*50&&Un.add(t.x-1.1,t.y+.35,t.z+.2,t.v*.5,.5,0,.05,.35,Math.random()<.5?"#ffb42a":"#fff0c0",-1,1)),Un.step(i),va(i)}var pa=i=>i>ct[0]&&i<ct[1]?-60:st(i),sh=i=>i>ct[0]-1.1&&i<=ct[0]?.27:i>ct[0]&&i<ct[1]+.6?0:vi(i);function va(i){let t=Ht;t.phi=it(t.phi,Math.atan2(t.vz,Math.max(t.v,4)),1-Math.exp(-10*i)),t.sq=Math.max(0,t.sq-i),t.wob=Math.max(0,t.wob-i),Mi.position.set(t.x,t.y-(t.sq>0?Math.sin(t.sq/.12*Math.PI)*.07:0),t.z),Mi.rotation.y=-Math.PI/2-t.phi*.9;let e=t.air?te(Math.atan2(t.vy,Math.max(t.v,5))*.7,-.35,.45):Math.atan(sh(t.x));t.pit=it(t.pit||0,e+(t.boost>0?de==="moto"?.16:.09:0)+(je.brake&&t.v>3?-.05:0),1-Math.exp(-12*i));let n=-t.phi*.75+Math.sin(Ke*30)*t.wob*.12;if(t.crash>0){let r=1-t.crash/1.25;n=-Math.sin(Math.min(r*2.6,1)*1.57)*1.35,Mi.rotation.y+=r*3.2}si.rotation.set(t.pit,0,n,"YXZ"),si.position.y=t.crash>0?.12:Math.sin(Ke*38)*.004*(t.gas?1:.5);let s=si.userData;if(s.fw.rotation.x-=t.v/(s.R||.245)*i,s.rw.rotation.x-=t.v/(s.R||.245)*i,s.ped&&((t.gas&&!t.air||oe==="menu")&&(t.pa+=(oe==="menu"?2.2:Math.min(t.v*.95+2,13))*i),s.ped(t.pa),Kr.userData.legs(t.pa)),oe==="menu"&&(Mi.rotation.y+=Math.sin(Ke*.45)*.5),Rs){let r=be(ue[0]-4,ue[0]+8,t.x)*(1-be(ue[1]-10,ue[1],t.x));Rs.material.opacity=(oe==="play"&&!t.air?1:0)*Math.max(es.rain*.75,r*.6,Mt.night?.16:0)*(de==="cycle"?.5:1),Rs.visible=Rs.material.opacity>.02,Rs.rotation.x=Math.atan(sh(t.x))}s.st.rotation.y=-t.phi*.55,Kr.userData.head.rotation.set(-t.pit*.6,t.phi*.3-.12,t.phi*.4,"YXZ"),Kr.userData.scarf(Ke,t.v+2),Mi.visible=!(t.inv>0&&t.inv<2.4&&Math.sin(t.inv*26)>.35);for(let r of In){let o=r.dead!==!0&&r.x-t.x>-25&&r.x-t.x<130;if(r.o.visible=o,!o)continue;let a=r.x>ct[0]&&r.x<ct[1]?st(ct[1]+1):st(r.x);r.o.position.set(r.x,a,r.z);let c=r.x>ct[0]-3&&r.x<ct[1]+3?0:Math.atan(vi(r.x));r.o.rotation.z=c;let l=r.x-t.x;if(r.mk){r.mk.visible=oe==="play"&&!r.dead&&!r.go&&!r.off&&l>2.5&&l<75;let h=.95+Math.max(0,l-12)*.032;r.mk.scale.set(h,h,1),r.mk.position.y=r.d[2]+1+h*.5+Math.sin(Ke*5+r.ph)*.08}let u=r.o.userData.i;if(u&&/truck|bus|car/.test(r.k)){let h=r.d[0]+1,f=oe==="play"&&r.z>t.z+.9&&l>-h-4.5&&l<h-1.5,d=u.children[0];d.isMesh&&(d.material=f?Pf:Re.solid)}if(u&&r.v&&r.k!=="scoot"&&(u.position.y=Math.abs(Math.sin(Ke*17+r.ph))*.02),r.mv!==void 0&&u&&u.children[0].userData.legs.forEach((f,d)=>f.rotation.x=Math.sin(Ke*(r.go?13:5)+(d===0||d===3?0:3.14))*.42*r.mv),r.k==="scoot"){let h=u.children[0].userData;h.fw.rotation.x-=5/.245*i,h.rw.rotation.x-=5/.245*i}}ie.draw(i,Ke);{let r=Mt.night,o=oe==="play"?1:.8;ne.uHL.value.set(t.x-1.2,t.y+1.3,t.z,r?(de==="cycle"?1:1.35)*o:0),Xn&&(Xn.position.set(t.x+.4,t.y+1.25,t.z),Xn.target.position.set(t.x+14,t.y+.2+sh(t.x)*9,t.z+t.vz*.5),Xn.intensity=r?de==="cycle"?62:88:0)}for(let r of Si){let o=r.x-t.x>-15&&r.x-t.x<85&&r.got<1.01&&r.got!==2;r.o.visible=o,o&&(r.got?(r.k=(r.k||0)+i*5,r.o.position.y=r.y+r.k*1.2,r.o.scale.setScalar(1.5*Math.max(0,1-r.k)),r.k>=1&&(r.got=2)):(r.o.rotation.y=Ke*2.6+r.x,r.o.position.y=r.y+Math.sin(Ke*3+r.x)*.06))}for(let r of ir)r.o.visible=!r.got&&r.x-t.x>-15&&r.x-t.x<95,r.o.rotation.set(0,Ke*2,.15),r.o.visible&&Math.random()<i*8&&Un.add(r.x,r.y+.6,r.z,0,.6,0,.025,.7,"#f4efe6",-.4,1.2);Re.boxes.forEach((r,o)=>{r.userData.ring.rotation.y=Ke*1.8,r.userData.ring.scale.setScalar(1+.06*Math.sin(Ke*4))}),Ps=it(Ps,t.x+t.v*.11,1-Math.exp(-8*i)),Cs=it(Cs,(t.crash>0&&t.fall?st(ct[0]-1):Math.max(t.y,st(Math.min(t.x,t.x))-2))*.4+st(t.x>ct[0]-1&&t.x<ct[1]+1?ct[1]+2:t.x)*.6,1-Math.exp(-4*i))}var Xn=null,Qs={yaw:.95,D:12.5,L:3.4,H:6.1,pit:-.2,fov:40};function lh(){let i=Ht;Xu(i.x);let t=Mn.aspect,e=ss>0?ss*.25:0,n,s=0;if(oe==="menu"){let a=Ke*.12;Mn.fov=t<1?44:32,Mn.position.set(i.x+(t<1?.4:t>1.9?-2.3:-1.5)+Math.sin(a)*.5,i.y+(t<1?.6:2),t<1?11:9.2),n=0,Mn.rotation.set(.02,0,0)}else{let a=te((1.78-t)/1.2),c=be(ue[0]-34,ue[0]-6,Ps)*(1-be(ue[1]+4,ue[1]+30,Ps)),l=be(9,23,i.v);n=it(Qs.yaw+a*.33,1.36,c);let u=it(Qs.D+a*3+l*1.6,9,c),h=it(Qs.L-a*2.4,1.2,c),f=it(Qs.H+a*1.2+l*.4,3.6,c),d=Math.sin(n),p=Math.cos(n);Mn.fov=Qs.fov+a*14+l*2,Mn.position.set(Ps-d*u+p*h+(Math.random()-.5)*e,Cs+f+(Math.random()-.5)*e,it(0,1.2,c)*0+i.z*.12+p*u+d*h),c>0&&(Mn.position.z=it(Mn.position.z,te(i.z*.65+1.7,-.6,3.1),c)),Mn.rotation.set(Qs.pit+c*.05,-n,0,"YXZ")}Mn.updateProjectionMatrix(),Re.yaw=n,Mn.updateMatrixWorld(),Re.vel.value=i.v,Re.px.value=Ve.domElement.height,Re.update(Mn.position,i.x,os==="light"),s=72/bn.shadow.mapSize.x;let r=i.x+(oe==="menu"?4:19),o=Math.round(r/s)*s;bn.color.copy(ne.uSunC.value),bn.intensity=es.power,bn.position.set(o,Math.round(Cs/s)*s,-4).addScaledVector(Wu,60),bn.target.position.set(o,Math.round(Cs/s)*s,-4),qe.environmentIntensity=es.sky*.85,Ve.render(qe,Mn)}var z0,We=(i,t)=>{let e=Q("#pop");e.textContent=i,e.className=t,e.offsetWidth,e.classList.add("on"),clearTimeout(z0),z0=setTimeout(()=>e.classList.remove("on"),1300)};function nr(i){let t=Ht;Q("#hearts").innerHTML="<i></i>".repeat(Math.max(0,t.hearts))+'<i class="o"></i>'.repeat(3-Math.max(0,t.hearts)),Q("#ap").textContent=t.ap,Q("#dl").textContent=t.del+" / "+Ue.length,i&&(document.body.dataset.job=mt,mt==="race"&&(Q("#marks").innerHTML=""),Q("#mn").textContent=mt==="food"?"Heat":"Comfort",document.querySelector("[data-k=toss]").textContent=mt==="race"?"USE":Yr[mt].b),i&&(Q("#marks").innerHTML=mt==="race"?"":Ue.map(e=>`<b style="left:${e/xe*100}%"></b>`).join("")),[...Q("#marks").children].forEach((e,n)=>e.className=t.done[n]>0?"y":t.done[n]<0?"n":"")}var tm=0,Tf="",H0={},g2=i=>H0[i]||(H0[i]=pf(i));function x2(){let i=Ht,t=ie.all(),e=ie.L,n=t.length,s=ie.rank(ie.me),r=t.map(p=>[p,ie.score(p)]).sort((p,x)=>x[1]-p[1]).map(p=>p[0]);Q("#pos").innerHTML=`<b>${s}<sup>${df(s).slice(-2)}</sup></b><span>of ${n}</span>`,Q("#lapn").textContent=`Lap ${Math.min(i.lap+1,ie.laps)} / ${ie.laps}`;let o=r.slice(0,3);o.includes(ie.me)||o.push(ie.me);let a=o.map(p=>p.name).join()+s;a!==Tf&&(Tf=a,Q("#lb").innerHTML=o.map(p=>`<li class="${p.me?"me":""}"><i style="background:${p.col||"#f2c230"}"></i><b>${r.indexOf(p)+1}</b>${p.name}</li>`).join(""));let c=Q("#map");c.children.length!==n&&(c.innerHTML=t.map(p=>`<b class="${p.me?"me":""}" style="background:${p.col||"#fff"}"></b>`).join("")),t.forEach((p,x)=>{c.children[x].style.left=(ie.dist(p)%e+e)%e/e*100+"%"});let l=Q("#item"),u=i.roll>0?Object.keys(Es)[(Ke*14|0)%5]:i.item,h=(u||"")+(i.roll>0?"r":"")+un;l.dataset.id!==h&&(l.dataset.id=h,l.classList.toggle("full",!!i.item&&!(i.roll>0)),l.innerHTML=u?`<img src="${g2(u)}" alt=""><span>${i.roll>0?"...":Es[u].n}</span>${i.roll>0?"":`<kbd>${un==="touch"?"USE":yi("toss")}</kbd>`}`:"<span>No power-up</span>");let f=i.slow>0?{nails:"PUNCTURE",snow:"SNOWED",monkey:"MONKEY!",slide:"AVALANCHE"}[i.slowK]:i.shield>0?"SHIELD":"",d=Q("#fx");d.textContent!==f&&(d.textContent=f,d.className=i.slow>0?"bad":"")}function _2(){let i=Ht;return ie.count>0?un==="touch"?"Turbo start: tap JUMP while you see 1":`Turbo start: press ${yi("gas")} while you see 1`:i.item&&!(i.roll>0)&&Ye===0&&i.lap===0?un==="touch"?`Tap USE to use the ${Es[i.item].n}`:`Press ${yi("toss")} to use the ${Es[i.item].n}`:i.lap===0&&i.x<70?un==="touch"?"Ride into the ? boxes for power-ups":`Hold ${yi("gas")} to ride. Take the ? boxes for power-ups`:i.x>ct[0]-46&&i.x<ct[0]-4?"Broken bridge! Full speed, then jump!":""}function em(){if(++tm%4)return;let i=Ht;Q("#sp").textContent=Math.round(i.v*3.3);let t=mt==="race"?te((i.x-20)/(xe-20)):te(i.x/xe);if(Q("#pg").style.width=t*100+"%",Q("#dot").style.left=t*100+"%",Q("#tm").textContent=(i.t/60|0)+":"+String(i.t%60|0).padStart(2,"0"),mt==="ride"||mt==="food"){let s=Q("#mb");s.style.width=i.mt+"%",s.style.background=i.mt>50?"#7fd08a":i.mt>25?"#f2c230":"#f0603a"}mt==="race"&&ie.on&&x2();let e="";if(oe==="play"&&!i.over&&mt==="race")e=_2();else if(oe==="play"&&!i.over){let s=Ue.findIndex((r,o)=>!i.done[o]&&r-i.x<24&&r>i.x-14);s>=0?e=Math.abs(Ue[s]-i.x)<we.toss?mt==="ride"?un==="touch"?"Slow down and tap PHOTO":`Slow down and press ${yi("toss")} for a photo`:un==="touch"?`Tap ${Yr[mt].b} now!`:`Press ${yi("toss")} to throw the ${mt==="food"?"food box":"parcel"}!`:mt==="ride"?"View point ahead. Slow down!":mt==="food"?"Customer ahead":"Letterbox ahead":i.x<44?e=un==="touch"?"It drives by itself. Steer with the arrows":`Hold ${yi("gas")} to ride. ${yi("up")} ${yi("down")} change lane`:i.x>62&&i.x<76?e=un==="touch"?"Tap JUMP over the pothole":`Press ${yi("jump")} to jump over the pothole`:i.x>(Mt.id==="kullu"?172:184)&&i.x<(Mt.id==="kullu"?192:208)?e=un==="touch"?`Tap ${de==="cycle"?"BELL":"HORN"} to move the animals`:`Press ${yi("horn")}: the ${de==="cycle"?"bell":"horn"} moves the animals`:i.x>ct[0]-46&&i.x<ct[0]-4&&(e="Broken bridge! Full speed, then jump!")}let n=Q("#hint");n.textContent!==e&&(n.textContent=e,n.classList.toggle("on",!!e))}var G0,v2=i=>{let t=Q("#cd");t.textContent=i,t.classList.remove("on"),t.offsetWidth,t.classList.add("on"),clearTimeout(G0),G0=setTimeout(()=>t.classList.remove("on"),900)};function y2(i,t){let e=Ht;e.y=pa(e.x)+Math.max(0,e.y-pa(e.x+t)),Ps-=t,Cs=e.y;for(let s of In){s.x=s.x0,s.z=s.z0,s.dead=!1,s.pass=!1,s.hit=0,s.act=0,s.go=0,s.off=0,s.mv=s.mv===void 0?void 0:0,s.hk=0;let r=s.o.userData.i;r&&zi.test(s.k)?r.rotation.y=s.x*7%6:r&&s.v&&(r.rotation.y=s.v<0?Math.PI/2:-Math.PI/2)}Q("#fade").classList.remove("on"),Q("#fade").offsetWidth,Q("#fade").classList.add("on");let n=i===ie.laps-1;We(n?"Final lap!":`Lap ${i+1} of ${ie.laps}`,"good"),Yt.lap(n)}function Pn(i){for(let t of document.querySelectorAll(".scr"))t.classList.toggle("on",t.id===i);if(document.body.classList.toggle("play",oe==="play"),i){let t=Q("#"+i+" .main");t&&un!=="touch"&&t.focus({preventScroll:!0}),Q("#"+i).scrollTop=0}}var V0=["Tip: a jump just before the broken bridge helps you fly.","Tip: animals move away when you use the horn early.","Tip: brake a little before ice, then steer gently.","Tip: chai makes you fast, keeps food warm and guests happy.","Tip: close passes and jumps in a row multiply your points.","Tip: buy better tyres for the ice of Rohtang."],ma=!1;async function Ef(i){if(Mt&&Mt.id===i&&Re)return;ma=!0;let t=o=>{Q("#bar i").style.width=Math.round(o*100)+"%"},e=()=>new Promise(o=>setTimeout(o,0)),n=Mt&&Mt.id;Q("#load").querySelector("h1").textContent=Rn[i].n,Q("#lt").textContent=V0[Math.random()*V0.length|0],t(.05),n&&Pn("load"),await new Promise(o=>setTimeout(o,n?60:0));let s;try{s=await uf(Rn[i].lay,o=>t(.05+o*.3),os==="light"||Rf)}catch(o){throw Q("#lt").textContent="Some pictures did not load. Please check the internet and try again.",ma=!1,await new Promise(a=>setTimeout(a,Mt?2500:0)),Mt&&Pn("trip"),o}if(Re){ie?.clear();for(let o of[In,Si,ir,to])for(let a of o)qe.remove(a.o);In=[],Si=[],ir=[],to=[],Re.dispose();for(let o of["peaks","ridge","valley"])da[o]?.dispose()}A0(i),$p(Mt),Object.assign(da,s),Re=new Kc(qe,da),Re.yaw=0,Re.toot=()=>{oe==="play"&&!rs&&Yt.whistle()};let r=Re.steps;for(let o=0;o<r.length;o++)r[o](),t(.35+.5*(o+1)/r.length),await e();Mt.night&&!Xn?(Xn=new Bo("#ffe2ae",0,75,.5,1,.9),qe.add(Xn,Xn.target)):!Mt.night&&Xn&&(qe.remove(Xn,Xn.target),Xn.dispose(),Xn=null),Yt.tune(i),ma=!1}async function tr(){if(ma)return;Yt.init(),mt==="race"&&!Qr(Ye)&&(Ye=0);let i=mt==="race"?hn[Ye].road:is;if(Mt.id!==i){oe="load";try{await Ef(i)}catch(t){if(oe="menu",!t?.type&&!Re)throw t;return}nm()}oe="play",rs=!1,document.activeElement?.blur?.(),Tf="",uh(),Pn(null),Yt.music(!0),Yt.engine(!0),Q("#map").innerHTML="",We({parcel:"Deliver 5 parcels!",ride:"Ride softly. 5 view points!",food:"5 hungry customers. Quick!",race:hn[Ye].name}[mt],"info")}function nm(){uh(),Ht.x=30,va(.01),Xu(30);try{Ve.compile(qe,Mn)}catch{}lh()}function Bi(){oe="menu",rs=!1,uh(),Ht.x=30,Ht.y=st(30),Ht.z=.2,Ma(),Pn("menu"),Yt.engine(!1)}function er(i){oe!=="play"||Ht.over||(rs=i,Pn(i?"pause":null),Yt.engine(!i),Yt.duck(i))}var Ma=()=>document.querySelectorAll(".cn").forEach(i=>i.textContent=se.c),M2=()=>Object.entries(se.st).reduce((i,[t,e])=>/_race$/.test(t)?i:i+e,0),b2=i=>'<span class="s3" aria-label="'+i+' of 3 stars">'+[0,1,2].map(t=>`<i class="${t<i?"y":""}"></i>`).join("")+"</span>",im=()=>({parcel:["Reach the end","Deliver 4 parcels",`Pick up ${Math.round((aa&&Mt.id===is?aa:Rn[is].AP).reduce((i,t)=>i+t[1],0)*.6)} apples`],ride:["Bring your guest to the end","Comfort 60 or more","4 beautiful photos"],food:["Reach the end","Serve 4 customers","Serve 4 while it is hot or warm"]})[mt];function ch(i,t){let e=Ht;if(oe!=="play")return;if(mt==="race")return S2();oe="end",Yt.engine(!1);let n=Si.reduce((v,S)=>v+1,0),s=e.ft||e.t,r=Mt.id+"_"+mt,o=i?[1,...{parcel:[e.del>=4,e.ap>=Math.round(n*.6)],ride:[e.mt>=60,e.pf>=4],food:[e.del>=4,e.pf>=4]}[mt]]:[0,0,0],a=o.filter(v=>v).length,c=e.score+(i?e.hearts*100+Math.max(0,Math.round((we.par*xe/1800-s)*5)):0),l=se.st[r]||0,u=Math.max(0,a-l);se.st[r]=Math.max(l,a);let h=se.best[r],f=h===void 0?c:Math.max(h,c);se.best[r]=f;let d=[["Ride",i?40:10],["Apples",e.ap>>1],[{parcel:"Parcels",ride:"Photos",food:"Meals"}[mt],e.tip],["Hearts",i?e.hearts*10:0],["New stars",u*40]].filter(v=>v[1]>0),p=d.reduce((v,S)=>v+S[1],0);se.c+=p,ya(),Ma();let x=v=>(v/60|0)+":"+String(Math.floor(v%60)).padStart(2,"0"),m=$r[($r.indexOf(Mt.id)+1)%$r.length];Q("#eh").textContent=i?Mt.at:t||"Your "+we.n.toLowerCase()+" needs a repair",Q("#stars").innerHTML=[0,1,2].map(v=>`<i class="${v<a?"y":""}"></i>`).join(""),Q("#gl").innerHTML=im().map((v,S)=>`<li class="${o[S]?"y":""}">${v}</li>`).join("");let g=[[{parcel:"Parcels",ride:"Photos",food:"Meals"}[mt],e.del+" / "+Ue.length],[mt==="ride"?"Comfort":mt==="food"?"Heat left":"Apples",mt==="parcel"?e.ap+" / "+n:Math.round(e.mt)+"%"],["Time",x(s)],["Score",c,"t"],["Best score",f]];Q("#et").innerHTML=g.map(v=>`<tr${v[2]?' class="t"':""}><td>${v[0]}</td><td>${v[1]}</td></tr>`).join(""),Q("#ec").innerHTML=d.map(v=>`<span>${v[0]} +${v[1]}</span>`).join("")+`<b>+${p} coins</b>`,Q("#nx").textContent="Next: "+Rn[m].n,Q("#nx").onclick=()=>{If(m),tr()},i||Yt.lose(),Pn("end")}var sm=i=>(i/60|0)+":"+String(Math.floor(i%60)).padStart(2,"0")+"."+(i*10%10|0),_f=["#f2c230","#cfd6de","#d08a4e"],rm=(i,t)=>`<svg viewBox="0 0 64 64" width="${t}" height="${t}" aria-hidden="true"><path d="M16 6h32v14c0 11-7 18-16 18S16 31 16 20z" fill="${_f[i-1]||"#0000"}" stroke="${i?"#5a3a12":"#9a8a6a"}" stroke-width="3"/><path d="M16 11H6c0 10 5 15 12 15M48 11h10c0 10-5 15-12 15" fill="none" stroke="${_f[i-1]||"#9a8a6a"}" stroke-width="4"/><path d="M28 37h8v11h-8zM18 48h28v10H18z" fill="${_f[i-1]||"#0000"}" stroke="${i?"#5a3a12":"#9a8a6a"}" stroke-width="3"/></svg>`;function S2(){let i=Ht;oe="end",Yt.engine(!1);let t=ie.results(),e=t.findIndex(x=>x.me)+1,n=hn[Ye],s=se.tr[n.road],r=i.ft||i.t,o=e<=3,a=o&&!(s<=3),c=o&&!(s<=e);c&&(se.tr[n.road]=e),o&&(se.st[n.road+"_race"]=Math.max(se.st[n.road+"_race"]||0,4-e));let l=n.road+"_cup"+ie.laps,u=se.best[l];se.best[l]=u===void 0?Math.round(r*10)/10:Math.min(u,Math.round(r*10)/10);let h=[["Race",30],["Riders beaten",(t.length-e)*8],["Trophy",c?Math.round([100,70,50][e-1]*(1+Ye*.5)):0]].filter(x=>x[1]>0),f=h.reduce((x,m)=>x+m[1],0);se.c+=f,ya(),Ma();let d=Ye+1<hn.length;Q("#trophy").innerHTML=rm(o?e:0,86),Q("#ch").textContent=e===1?"You won the race!":`You finished ${df(e)}`,Q("#cs").textContent=o?d?a?`${Rn[hn[Ye+1].road].n} is now open.`:`${["Gold","Silver","Bronze"][e-1]} trophy at ${Rn[n.road].n}.`:"You have finished the last place. Champion of Himachal!":d&&!Qr(Ye+1)?"Finish in the top 3 to open the next place.":"Finish in the top 3 to win a trophy.",Q("#rl").innerHTML=t.map((x,m)=>`<li class="${x.me?"me":""}"><b>${m+1}</b><i style="background:${x.col}"></i><span>${x.name}</span><em>${sm(x.t)}${x.done?"":" *"}</em></li>`).join(""),Q("#rn").textContent=t.some(x=>!x.done)?"* still on the road: expected time":"",Q("#cc").innerHTML=h.map(x=>`<span>${x[0]} +${x[1]}</span>`).join("")+`<b>+${f} coins</b>`;let p=Q("#cn");p.hidden=!(d&&Qr(Ye+1)),p.hidden||(p.textContent="Next: "+Rn[hn[Ye+1].road].n),Q("#ca").classList.toggle("main",p.hidden),o||Yt.lose(),Pn("cup"),!p.hidden&&un!=="touch"&&p.focus({preventScroll:!0})}function If(i){is=i,Qe("road",i),Is()}function W0(i){mt=i,Qe("job",i),i!=="race"?(Qe("solo",i),xa="solo"):xa="race",Is()}function Af(i){Ye=i,Qe("lv",i),Is()}function nh(i){xa=i;let t=Qe("solo");mt=i==="race"?"race":Yr[t]&&t!=="race"?t:"parcel",Qe("job",mt),i==="race"&&!Qr(Ye)&&(Ye=0),Is()}function Is(){let i=xa==="race",t=Q("#rds");Q("#trip").dataset.tab=xa,Q("#th").textContent=i?"Championship races":"Where do you want to ride?",t.innerHTML=i?hn.map((n,s)=>{let r=Qr(s);return`<button data-l="${s}" aria-pressed="${s===Ye}" class="${r?"":"lock"}"${r?"":' aria-disabled="true"'}><img src="a/t_${n.road}.jpg" alt="" width="320" height="180"><b>${s+1}. ${Rn[n.road].n}</b><span>${r?`${n.laps} laps \xB7 ${["Easy","Medium","Tough","Hard","Master"][s]}`:"Locked"}</span>${rm(se.tr[n.road]<=3?se.tr[n.road]:0,30)}</button>`}).join(""):$r.map(n=>{let s=Rn[n];return`<button data-r="${n}" aria-pressed="${n===is}"><img src="a/t_${n}.jpg" alt="" width="320" height="180"><b>${s.n}</b><span>${s.s}</span>${b2(se.st[n+"_"+mt]||0)}</button>`}).join("");let e=n=>t.querySelector(n)?.focus({preventScroll:!0});for(let n of t.children)n.onclick=()=>{if(!i){If(n.dataset.r),e("[aria-pressed=true]");return}let s=+n.dataset.l;Qr(s)?(Af(s),e("[aria-pressed=true]")):(Yt.init(),Yt.no(),Q("#rd").textContent=`Locked. Finish in the top 3 at ${Rn[hn[s-1].road].n} to open it.`)};if(i){let n=hn[Ye],s=te(ua,n.laps,n.laps+2),r=se.best[n.road+"_cup"+s],o=Math.max(1,Math.round(s*Rn[n.road].END/({scooter:16.5,moto:19.8,cycle:14.4}[de]*n.spd*.87)/60));document.querySelectorAll("[data-n]").forEach(a=>a.setAttribute("aria-pressed",+a.dataset.n===ha)),Q("#lapseg").innerHTML=[0,1,2].map(a=>`<button data-lap="${n.laps+a}" aria-pressed="${n.laps+a===s}">${n.laps+a}</button>`).join("");for(let a of Q("#lapseg").children)a.onclick=()=>{ua=+a.dataset.lap,Qe("laps",ua),Is(),Q("#lapseg [aria-pressed=true]").focus({preventScroll:!0})};Q("#jd").textContent=n.name,Q("#rd").textContent=`${n.d} About ${o} minutes.`+(r?` Your best: ${sm(r)}.`:""),Q("#gl2").innerHTML='<li class="y">Top 3 opens the next place</li><li class="y">1st gold, 2nd silver, 3rd bronze</li>',Q("#ts").textContent=hn.filter(a=>se.tr[a.road]<=3).length+" / "+hn.length+" trophies"}else{document.querySelectorAll("[data-j]").forEach(r=>r.setAttribute("aria-pressed",r.dataset.j===mt));let n=Rn[is],s=se.best[is+"_"+mt];Q("#jd").textContent=Yr[mt].d,Q("#rd").textContent=n.seen+". "+["","Easy","Medium","Hard"][n.lv]+" road."+(s?` Your best: ${s} points.`:""),Q("#gl2").innerHTML=im().map((r,o)=>`<li class="${(se.st[is+"_"+mt]||0)>o?"y":""}">${r}</li>`).join(""),Q("#ts").textContent=M2()+" / "+$r.length*3*3}Q("#ts").className=i?"":"st"}var X0=(i,t)=>{if(se.c<i){Yt.no(),Q("#gm").textContent=`You need ${i-se.c} more coins. Ride to earn them.`;return}se.c-=i,t(),ya(),Yt.deliver(),Q("#gm").textContent="",we=Cf(de),fa(de),ga()};function ga(i){Ma();let t=se.up[de];Q("#ups").innerHTML=u2.map((n,s)=>`<div class="up"><div><b>${n[0]}</b><span>${n[1]}</span></div><i class="lv" style="--l:${t[s]}" aria-label="Level ${t[s]} of 3"></i><button data-u="${s}"${t[s]>2?" disabled":""}>${t[s]>2?"Best":'<em class="c"></em>'+U0[t[s]]}</button></div>`).join("");let e=(n,s,r,o,a,c,l)=>{let u=Q(n);u.innerHTML=`<span>${s}</span>`+r.map((h,f)=>{let d=!f||se.own[o+f];return`<button class="sw" data-i="${f}" aria-pressed="${se.use[a]===f}" aria-label="${h[0]}${d?"":", "+c+" coins"}" title="${h[0]}" style="--c:${h[1]||"linear-gradient(135deg,#8a8f94 50%,#d9d2c0 50%)"}">${d?"":c}</button>`}).join("");for(let h of u.querySelectorAll("button"))h.onclick=()=>{let f=+h.dataset.i,d=()=>{se.use[a]=f,ya(),fa(de),ga(n+' [data-i="'+f+'"]')};!f||se.own[o+f]?d():X0(c,()=>{se.own[o+f]=1,se.use[a]=f})}};e("#pt","Paint",Z0[de],"p_"+de,de,mf.paint),e("#hl","Helmet",Mf,"h_","helm",mf.helm),e("#jk","Jacket",bf,"j_","jack",mf.jack);for(let n of Q("#ups").querySelectorAll("button"))n.onclick=()=>{let s=+n.dataset.u;X0(U0[se.up[de][s]],()=>se.up[de][s]++),Q("#ups").querySelector(`[data-u="${s}"]`)?.focus()};i&&Q(i)?.focus()}var ih=60,vf=0,yf=0;function hh(){let i=innerWidth,t=innerHeight;Mn.aspect=i/t;let e=Math.min(devicePixelRatio||1,2);O0=os==="light"?Math.min(e,Math.max(.55,640/t)):os==="high"?e:Math.min(e,1.5)*As,Ve.setPixelRatio(O0),Ve.setSize(i,t)}var As=1;function q0(i){os=i,Qe("gfx",i),As=1;let t=i==="light"?1024:i==="high"?2048:1536;bn.shadow.mapSize.x!==t&&(bn.shadow.mapSize.set(t,t),bn.shadow.map?.dispose(),bn.shadow.map=null),hh(),document.querySelectorAll("[data-g]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.g===i))}var rh=0;var om=!1,w2=0;function am(i){if(requestAnimationFrame(am),ma){rh=i;return}if(om)return;let t=Math.min((i-rh)/1e3,.1);if(rh=i,!(rs||document.hidden)){{let e=Math.max(1,Math.min(12,Math.round(t*120)));for(let n=0;n<e;n++)wf(t/e)}os==="light"?Ve.shadowMap.autoUpdate=!(++w2%2):Ve.shadowMap.autoUpdate=!0,Ve.shadowMap.autoUpdate||(Ve.shadowMap.needsUpdate=!1),lh(),em(),Yt.update(Ht,oe,es.rain,js(Ht.x),t),os==="auto"&&t<.09&&(ih=it(ih,1/Math.max(t,.001),.04),ih<48?(yf=0,++vf>70&&As>.5&&(As=Math.max(.5,As-.12),vf=0,hh())):(vf=0,ih>57&&++yf>900&&As<1&&(As=Math.min(1,As+.1),yf=0,hh())))}}var Y0={jump:eo,toss:_a,horn:fh,pause:()=>er(!rs)};function T2(){addEventListener("keydown",i=>{if(bi){if(i.preventDefault(),i.stopImmediatePropagation(),i.repeat||i.metaKey)return;i.code!=="Escape"&&i.code&&y0(bi.a,bi.i,i.code),bi=null,jr();return}let t=tf(i.code);if(t&&oe==="play"&&!rs)F0("key"),i.preventDefault(),t in Y0?i.repeat||Y0[t]():je[t]=!0;else if(!i.repeat&&oe==="play"&&rs&&t==="pause")er(!1);else if(i.code==="Escape"&&!i.repeat){let e=document.querySelector(".scr.on");e?.id==="set"||e?.id==="help"?Pn(ah):e?.id==="trip"||e?.id==="gar"?Bi():er(!rs)}},!0),addEventListener("keyup",i=>{let t=tf(i.code);t&&(je[t]=!1)}),addEventListener("blur",()=>{je={},er(!0)}),document.addEventListener("visibilitychange",()=>document.hidden&&er(!0)),addEventListener("touchstart",()=>F0("touch"),{passive:!0,capture:!0});for(let i of document.querySelectorAll("[data-k]")){let t=i.dataset.k,e=s=>{s.preventDefault(),i.classList.add("on"),t==="jump"?eo():t==="toss"?_a():t==="horn"?fh():je[t]=!0},n=()=>{i.classList.remove("on"),je[t]=!1};i.addEventListener("pointerdown",e);for(let s of["pointerup","pointercancel","pointerleave"])i.addEventListener(s,n);i.addEventListener("contextmenu",s=>s.preventDefault())}}function jr(){let i=Q("#keys");if(i){i.innerHTML="<tr><th>Action</th><th>Key 1</th><th>Key 2</th></tr>"+g0.map(([t,e])=>`<tr><td>${e}</td>`+[0,1].map(n=>`<td><button data-c="${t}" data-i="${n}" aria-label="${e}, key ${n+1}"></button></td>`).join("")+"</tr>").join("");for(let t of i.querySelectorAll("button")){let e=t.dataset.c,n=+t.dataset.i,s=bi&&bi.a===e&&bi.i===n;t.textContent=s?"Press a key\u2026":Xc(Cn[e][n]),t.classList.toggle("cap",!!s),!Cn[e][0]&&!Cn[e][1]&&t.classList.add("none"),t.onclick=()=>{bi=s?null:{a:e,i:n},jr()}}document.querySelectorAll("[data-kn]").forEach(t=>{let e=t.dataset.kn;t.innerHTML="";for(let n of Cn[e])if(n){let s=document.createElement("kbd");s.textContent=Xc(n),t.append(s," ")}})}}var $0=i=>{ah=i,bi=null,jr(),Pn("set")},E2=()=>{let i=Yt.mute();document.querySelectorAll(".snd").forEach(t=>{t.textContent=i?"Sound: off":"Sound: on"})};async function A2(){let i=a=>{Q("#bar i").style.width=Math.round(a*100)+"%"};un==="touch"&&document.body.classList.add("touch");try{Ve=new Rc({antialias:!0,powerPreference:"high-performance"})}catch{Q("#lt").textContent="This browser cannot show 3D pictures (WebGL is off).";return}Q("#g").append(Ve.domElement),Ve.shadowMap.enabled=!0,Ve.shadowMap.type=Ws,Ve.toneMapping=Wo,Ve.toneMappingExposure=1,qe=new Mo,Mn=new mn(32,1,.5,7e4);let t=()=>new Promise(a=>setTimeout(a,0));try{da=await I0(a=>i(a*.3),os==="light"||Rf)}catch(a){throw Q("#lt").textContent="Some pictures did not load. Please reload the page.",a}let e=new Vr(Ve);qe.environment=e.fromEquirectangular(da.env).texture;let n=Q("#load").querySelector("h1").textContent,s=uf;await Ef(is),Q("#load").querySelector("h1").textContent=n,ri=jp(),Mi=new he,Mi.rotation.order="YXZ",fa(de,!0),qe.add(Mi);{let a=ln(128,256,c=>{let l=c.createRadialGradient(64,200,4,64,130,125);l.addColorStop(0,"#fff"),l.addColorStop(.45,"#8a7a5a"),l.addColorStop(1,"#000"),c.fillStyle="#000",c.fillRect(0,0,128,256),c.save(),c.translate(64,0),c.scale(.5,1),c.translate(-64,0),c.fillStyle=l,c.fillRect(-64,0,256,256),c.restore()});Rs=new Lt(new ze(4.6,11).rotateX(-Math.PI/2).translate(0,.07,-6),new Hn({map:a,blending:ei,transparent:!0,depthWrite:!1,color:"#ffdf9e",fog:!1})),Rs.renderOrder=2,Mi.add(Rs)}bn=new Ho(16777215,4),bn.castShadow=!0,bn.shadow.mapSize.set(1536,1536),bn.shadow.normalBias=.03,bn.shadow.bias=-4e-4;let r=bn.shadow.camera;r.left=-36,r.right=36,r.bottom=-18,r.top=22,r.near=1,r.far=140,qe.add(bn,bn.target),Un=new Sf(90),qe.add(Un.g),p2();{let a=new Lt(new ze(.01,.01),Pf);a.visible=!1,qe.add(a)}await t(),i(.9),ie=new th({sc:qe,M:ri,snd:Yt,pop:We,bits:Un,st:()=>Ht,objs:()=>In,events:()=>oa,vk:()=>de,base:()=>oh[de],bike:(a,c)=>Ju[a](ri,c),rider:(a,c)=>J0[a](c),monkey:()=>Ae.monkey(),gas:()=>!!je.gas,count:v2,newLap:(a,c)=>{for(let l of ie.r)l.skip.clear();y2(a,c)},shake:a=>ss=Math.max(ss,a),finish:()=>{We(ie.me&&Ht.done1.pos<=3?"Finish! Well done!":"Finish!","good"),Yt.win(),setTimeout(()=>ch(!0),1900)}}),T2(),uh(),q0(os),addEventListener("resize",hh),Ht.x=30,oe="menu",va(.01);try{Ve.compile(qe,Mn)}catch{}lh(),i(1),Q("#go").onclick=()=>{nh("race"),Pn("trip")},Q("#so").onclick=()=>{nh("solo"),Pn("trip")},document.querySelectorAll("[data-n]").forEach(a=>a.onclick=()=>{ha=+a.dataset.n,Qe("riders",ha),Is()}),Q("#ca").onclick=tr,Q("#cn").onclick=()=>{Af(Ye+1),tr()},Q("#cm").onclick=()=>Bi(),Q("#cr").onclick=()=>{Bi(),nh("race"),Pn("trip")},Q("#tg").onclick=tr,Q("#tb").onclick=()=>Bi(),Q("#gb").onclick=()=>Bi();let o=()=>{Q("#gm").textContent="",oe!=="menu"&&Bi(),ga(),Pn("gar")};if(Q("#ga").onclick=Q("#eg").onclick=Q("#cg").onclick=o,document.querySelectorAll("[data-j]").forEach(a=>a.onclick=()=>W0(a.dataset.j)),Q("#er").onclick=()=>{Bi(),Is(),Pn("trip")},Ma(),Q("#how").onclick=()=>{ah="menu",jr(),Pn("help")},Q("#hb").onclick=Q("#sb").onclick=()=>{bi=null,Pn(ah)},Q("#st").onclick=()=>$0("menu"),Q("#ps").onclick=()=>$0("pause"),Q("#rk").onclick=()=>{M0(),bi=null,jr()},/HimachalRiderWindows/.test(navigator.userAgent)){let a=Q("#qt");a.hidden=!1,a.onclick=()=>window.close()}{let a=Q("#fs");document.fullscreenEnabled||(a.hidden=!0),a.onclick=()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())?.catch?.(()=>{a.textContent="Full screen is not allowed here"})}}document.querySelectorAll("[data-v]").forEach(a=>a.onclick=()=>{fa(a.dataset.v),a.closest("#gar")&&ga()}),Q("#pu").innerHTML=Object.keys(Es).map(a=>`<li><img src="${pf(a)}" alt=""><span><b>${Es[a].n}:</b> ${Es[a].d}</span></li>`).join(""),jr(),Q("#res").onclick=()=>er(!1),Q("#again").onclick=tr,Q("#pr").onclick=tr,Q("#pm").onclick=Q("#em").onclick=Bi,Q("#pb").onclick=()=>er(!0),document.querySelectorAll(".snd").forEach(a=>a.onclick=E2),document.querySelectorAll("[data-g]").forEach(a=>a.onclick=()=>q0(a.dataset.g)),Bi(),setTimeout(()=>{for(let a in oh)K0(a)},1200),document.body.classList.add("ready"),requestAnimationFrame(a=>{rh=a,am(a)}),window.__g={RC:()=>ie,setLevel:Af,setTab:nh,get lv(){return Ye},set riders(a){ha=a},set laps(a){ua=a},mem:()=>[Ve.info.memory.geometries,Ve.info.memory.textures,Ve.info.programs.length,qe.children.length],SV:se,get W3(){return Re},setTrip:If,setJob:W0,world:Ef,prep:nm,save:ya,garage:ga,trips:Is,get rt(){return Mt},get job(){return mt},snd:Yt,choose:fa,get im(){return un},get V(){return we},CV:Qs,get objs(){return In},get s(){return Ht},get mode(){return oe},inp:je,start:tr,jump:eo,toss:_a,horn:fh,menu:Bi,get apples(){return Si.length},man:a=>om=a,run(a,c){for(let l=0;l<a&&oe==="play";l++)c&&R2(),wf(1/120);return{x:Ht.x,h:Ht.hearts,del:Ht.del,ap:Ht.ap,t:Ht.t,mode:oe}},draw(){lh(),tm=3,em()},at(a,c=14){Ht.x=a,Ht.y=st(a),Ht.v=c,Ps=a+1.5,Cs=Ht.y,Ht.vy=0,Ht.air=!1;for(let l=0;l<30;l++)Ht.inv=1,wf(1/120),Ht.x=a;Ht.inv=0,Ht.crash=0,va(.001),Q("#pop").className=""},pop:We,info:()=>[Ve.info.render.calls,Ve.info.render.triangles]}}function R2(){let i=Ht;je.gas=!0,je.brake=!1;let t=null,e=1e9;for(let n=-3;n<=3;n+=.5){let s=Math.abs(n-i.z)*.7;for(let r of In){if(r.dead)continue;let o=r.x-i.x,a=i.v-(r.v||0),c=o/Math.max(a,1);o>-r.d[0]-1&&c<1.7&&Math.abs(r.z-n)<r.d[1]+.75&&(s+=(r.k==="ice"?3:r.k==="ford"?0:r.d[2]<1&&!zi.test(r.k)?7:40)*(2-c))}for(let r of Si)!r.got&&r.x>i.x&&r.x<i.x+13&&Math.abs(r.z-n)<.8&&(s-=.8);for(let r of ir)!r.got&&r.x>i.x&&r.x<i.x+16&&Math.abs(r.z-n)<.8&&(s-=3);if(mt==="race"&&!i.item)for(let r of ie.boxes)!r.off&&r.x>i.x&&r.x<i.x+16&&Math.abs(r.z-n)<.8&&(s-=2.5);if(mt==="race")for(let r of ie.nails){let o=ie.wrap(r.x-i.x);o>0&&o<20&&Math.abs(r.z-n)<1.2&&(s+=12)}s<e&&(e=s,t=n)}je.up=t<i.z-.15,je.down=t>i.z+.15;for(let n of In)if(!n.dead&&Math.abs(n.z-i.z)<n.d[1]+.4&&n.d[2]<1&&!n.v&&n.k!=="ice"&&!zi.test(n.k)){let s=n.x-i.x-Math.min(n.d[0],.9)-(n.k==="ford"?2:.7);s>0&&s<i.v*.17+.3&&eo()}for(let n of In)zi.test(n.k)&&!n.go&&!n.off&&n.x>i.x&&n.x<i.x+30&&fh();if(i.x>ct[0]-1.4&&i.x<ct[0]&&eo(),mt==="race"&&i.item&&Math.random()<.02&&_a(),mt==="ride")for(let[n,s]of Ue.entries())!i.done[n]&&s>i.x-3&&s<i.x+16&&i.v>8.5&&(je.gas=!1,je.brake=!0);Ue.forEach((n,s)=>{!i.done[s]&&Math.abs(n-i.x)<4&&(mt!=="ride"||i.v<9.2||n<i.x-2)&&_a()})}A2();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
