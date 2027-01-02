import{_ as gc}from"./c-P6NWYSI5.js";import"./c-DE5XHAAX.js";var Hc=0,tl=1,Wc=2;var Vs=1,qc=2,os=3,Bn=0,Ze=1,_n=2,Pi=0,ls=1,el=2,nl=3,il=4,ya=5;var Li=100,Xc=101,Yc=102,Zc=103,Jc=104,$c=200,Ma=201,Kc=202,jc=203,sl=204,Hs=205,Qc=206,th=207,eh=208,nh=209,ih=210,sh=211,rh=212,ah=213,oh=214,Gr=0,Vr=1,Hr=2,Qi=3,Wr=4,qr=5,Xr=6,Yr=7,rl=0,lh=1,ch=2,Gn=0,al=1,ol=2,ll=3,Ws=4,cl=5,hl=6,ul=7;var dl=300,ti=301,mi=302,qs=303,Xs=304,oi=1e3,Fn=1001,Zr=1002,ge=1003,Sa=1004;var fl=1005;var Ye=1006,hh=1007;var Rn=1008;var Qe=1009,pl=1010,ml=1011,cs=1012,ba=1013,Cn=1014,xn=1015,In=1016,Ea=1017,Ta=1018,Di=1020,gl=35902,_l=35899,xl=1021,vl=1022,Pn=1023,On=1026,Vn=1027,yl=1028,wa=1029,gi=1030,Aa=1031;var Ra=1033,Ys=33776,Zs=33777,Js=33778,$s=33779,Ca=35840,Ia=35841,Pa=35842,La=35843,Da=36196,Na=37492,Ua=37496,Fa=37488,Oa=37489,Ks=37490,za=37491,ka=37808,Ba=37809,Ga=37810,Va=37811,Ha=37812,Wa=37813,qa=37814,Xa=37815,Ya=37816,Za=37817,Ja=37818,$a=37819,Ka=37820,ja=37821,Qa=36492,to=36494,eo=36495,no=36283,io=36284,js=36285,so=36286;var Ts=2300,Jr=2301,kr=2302,Yo=2303,Zo=2400,Jo=2401,$o=2402;var uh=3200;var ro=0,dh=1,Ln="",Le="srgb",ws="srgb-linear",As="linear",ee="srgb";var Br=7680;var fh=519,ph=512,mh=513,gh=514,Ml=515,_h=516,xh=517,Sl=518,bl=519,vh=35044;var El="300 es",fn=2e3,ts=2001;function ku(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Bu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bu.Float16Array=Float16Array);function Gu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yh(){let i=Rs("canvas");return i.style.display="block",i}var _c={},es=null;function Tl(...i){let t="THREE."+i.shift();es?es("log",t,...i):console.log(t,...i)}function Mh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=Mh(i);let t="THREE."+i.shift();if(es)es("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=Mh(i);let t="THREE."+i.shift();if(es)es("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function pn(...i){let t=i.join(" ");t in _c||(_c[t]=!0,zt(...i))}function Sh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bh={[Gr]:Gr,[Hr]:Xr,[Wr]:Wr,[Qi]:qr,[Vr]:Vr,[Xr]:Hr,[Yr]:Yr,[qr]:Qi},zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bo=Math.PI/180,$r=180/Math.PI;function Qs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function Vu(i,t){return(i%t+t)%t}function Eo(i,t,e){return(1-e)*i+e*t}function ao(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Wu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Pl=class Pl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pl.prototype.isVector2=!0;var Xt=Pl,kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],g=r[a+1],m=r[a+2],x=r[a+3];if(f!==x||l!==d||c!==g||h!==m){let p=l*d+c*g+h*m+f*x;p<0&&(d=-d,g=-g,m=-m,x=-x,p=-p);let u=1-o;if(p<.9995){let M=Math.acos(p),y=Math.sin(M);u=Math.sin(u*M)/y,o=Math.sin(o*M)/y,l=l*u+d*o,c=c*u+g*o,h=h*u+m*o,f=f*u+x*o}else{l=l*u+d*o,c=c*u+g*o,h=h*u+m*o,f=f*u+x*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],g=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*g-c*d,t[e+1]=l*m+h*d+c*f-o*g,t[e+2]=c*m+h*g+o*d-l*f,t[e+3]=h*m-o*f-l*d-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),g=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*g*m,this._y=c*g*f-d*h*m,this._z=c*h*m+d*g*f,this._w=c*h*f-d*g*m;break;case"YXZ":this._x=d*h*f+c*g*m,this._y=c*g*f-d*h*m,this._z=c*h*m-d*g*f,this._w=c*h*f+d*g*m;break;case"ZXY":this._x=d*h*f-c*g*m,this._y=c*g*f+d*h*m,this._z=c*h*m+d*g*f,this._w=c*h*f-d*g*m;break;case"ZYX":this._x=d*h*f-c*g*m,this._y=c*g*f+d*h*m,this._z=c*h*m-d*g*f,this._w=c*h*f+d*g*m;break;case"YZX":this._x=d*h*f+c*g*m,this._y=c*g*f+d*h*m,this._z=c*h*m-d*g*f,this._w=c*h*f-d*g*m;break;case"XZY":this._x=d*h*f-c*g*m,this._y=c*g*f-d*h*m,this._z=c*h*m+d*g*f,this._w=c*h*f+d*g*m;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>f){let g=2*Math.sqrt(1+n-o-f);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>f){let g=2*Math.sqrt(1+o-n-f);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+f-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ll=class Ll{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return To.copy(this).projectOnVector(t),this.sub(To)}reflect(t){return this.sub(To.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ll.prototype.isVector3=!0;var Z=Ll,To=new Z,xc=new kn,Dl=class Dl{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],g=n[5],m=n[8],x=s[0],p=s[3],u=s[6],M=s[1],y=s[4],v=s[7],w=s[2],b=s[5],_=s[8];return r[0]=a*x+o*M+l*w,r[3]=a*p+o*y+l*b,r[6]=a*u+o*v+l*_,r[1]=c*x+h*M+f*w,r[4]=c*p+h*y+f*b,r[7]=c*u+h*v+f*_,r[2]=d*x+g*M+m*w,r[5]=d*p+g*y+m*b,r[8]=d*u+g*v+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,g=c*r-a*l,m=e*f+n*d+s*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=g*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wo.makeScale(t,e)),this}rotate(t){return pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wo.makeRotation(-t)),this}translate(t,e){return pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Dl.prototype.isMatrix3=!0;var kt=Dl,wo=new kt,vc=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yc=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qu(){let i={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ee&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ee&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?As:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ws]:{primaries:t,whitePoint:n,transfer:As,toXYZ:vc,fromXYZ:yc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:vc,fromXYZ:yc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}var jt=qu();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ki,Kr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ki===void 0&&(ki=Rs("canvas")),ki.width=t.width,ki.height=t.height;let s=ki.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xu=0,ns=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ao(s[a].image)):r.push(Ao(s[a]))}else r=Ao(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Yu=0,Ro=new Z,we=class i extends zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fn,s=Fn,r=Ye,a=Rn,o=Pn,l=Qe,c=i.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Qs(),this.name="",this.source=new ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ro).x}get height(){return this.source.getSize(Ro).y}get depth(){return this.source.getSize(Ro).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oi:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case Zr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oi:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case Zr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};we.DEFAULT_IMAGE=null;we.DEFAULT_MAPPING=dl;we.DEFAULT_ANISOTROPY=1;var Nl=class Nl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],g=l[5],m=l[9],x=l[2],p=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+g+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(g+1)/2,w=(u+1)/2,b=(h+d)/4,_=(f+x)/4,S=(m+p)/4;return y>v&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=_/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=S/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(f-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+g+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nl.prototype.isVector4=!0;var ne=Nl,jr=class extends zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new we({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ns(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends jr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Cs=class extends we{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qr=class extends we{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var va=class va{constructor(t,e,n,s,r,a,o,l,c,h,f,d,g,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,g,m,x,p)}set(t,e,n,s,r,a,o,l,c,h,f,d,g,m,x,p){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=g,u[7]=m,u[11]=x,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new va().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Bi.setFromMatrixColumn(t,0).length(),r=1/Bi.setFromMatrixColumn(t,1).length(),a=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,g=a*f,m=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=g+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+g*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,g=l*f,m=c*h,x=c*f;e[0]=d+x*o,e[4]=m*o-g,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=g*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,g=l*f,m=c*h,x=c*f;e[0]=d-x*o,e[4]=-a*f,e[8]=m+g*o,e[1]=g+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,g=a*f,m=o*h,x=o*f;e[0]=l*h,e[4]=m*c-g,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=g*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,g=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-d*f,e[8]=m*f+g,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*f+m,e[10]=d-x*f}else if(t.order==="XZY"){let d=a*l,g=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=a*h,e[9]=g*f-m,e[2]=m*f-g,e[6]=o*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zu,t,Ju)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),ii.crossVectors(n,en),ii.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ii.crossVectors(n,en)),ii.normalize(),pr.crossVectors(en,ii),s[0]=ii.x,s[4]=pr.x,s[8]=en.x,s[1]=ii.y,s[5]=pr.y,s[9]=en.y,s[2]=ii.z,s[6]=pr.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],g=n[13],m=n[2],x=n[6],p=n[10],u=n[14],M=n[3],y=n[7],v=n[11],w=n[15],b=s[0],_=s[4],S=s[8],C=s[12],A=s[1],L=s[5],V=s[9],D=s[13],k=s[2],I=s[6],U=s[10],P=s[14],F=s[3],z=s[7],Y=s[11],tt=s[15];return r[0]=a*b+o*A+l*k+c*F,r[4]=a*_+o*L+l*I+c*z,r[8]=a*S+o*V+l*U+c*Y,r[12]=a*C+o*D+l*P+c*tt,r[1]=h*b+f*A+d*k+g*F,r[5]=h*_+f*L+d*I+g*z,r[9]=h*S+f*V+d*U+g*Y,r[13]=h*C+f*D+d*P+g*tt,r[2]=m*b+x*A+p*k+u*F,r[6]=m*_+x*L+p*I+u*z,r[10]=m*S+x*V+p*U+u*Y,r[14]=m*C+x*D+p*P+u*tt,r[3]=M*b+y*A+v*k+w*F,r[7]=M*_+y*L+v*I+w*z,r[11]=M*S+y*V+v*U+w*Y,r[15]=M*C+y*D+v*P+w*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],g=t[14],m=t[3],x=t[7],p=t[11],u=t[15],M=l*g-c*d,y=o*g-c*f,v=o*d-l*f,w=a*g-c*h,b=a*d-l*h,_=a*f-o*h;return e*(x*M-p*y+u*v)-n*(m*M-p*w+u*b)+s*(m*y-x*w+u*_)-r*(m*v-x*b+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],g=t[11],m=t[12],x=t[13],p=t[14],u=t[15],M=e*o-n*a,y=e*l-s*a,v=e*c-r*a,w=n*l-s*o,b=n*c-r*o,_=s*c-r*l,S=h*x-f*m,C=h*p-d*m,A=h*u-g*m,L=f*p-d*x,V=f*u-g*x,D=d*u-g*p,k=M*D-y*V+v*L+w*A-b*C+_*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/k;return t[0]=(o*D-l*V+c*L)*I,t[1]=(s*V-n*D-r*L)*I,t[2]=(x*_-p*b+u*w)*I,t[3]=(d*b-f*_-g*w)*I,t[4]=(l*A-a*D-c*C)*I,t[5]=(e*D-s*A+r*C)*I,t[6]=(p*v-m*_-u*y)*I,t[7]=(h*_-d*v+g*y)*I,t[8]=(a*V-o*A+c*S)*I,t[9]=(n*A-e*V-r*S)*I,t[10]=(m*b-x*v+u*M)*I,t[11]=(f*v-h*b-g*M)*I,t[12]=(o*C-a*L-l*S)*I,t[13]=(e*L-n*C+s*S)*I,t[14]=(x*y-m*w-p*M)*I,t[15]=(h*w-f*y+d*M)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,g=r*h,m=r*f,x=a*h,p=a*f,u=o*f,M=l*c,y=l*h,v=l*f,w=n.x,b=n.y,_=n.z;return s[0]=(1-(x+u))*w,s[1]=(g+v)*w,s[2]=(m-y)*w,s[3]=0,s[4]=(g-v)*b,s[5]=(1-(d+u))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(m+y)*_,s[9]=(p-M)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Bi.set(s[0],s[1],s[2]).length(),o=Bi.set(s[4],s[5],s[6]).length(),l=Bi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);let c=1/a,h=1/o,f=1/l;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=f,Sn.elements[9]*=f,Sn.elements[10]*=f,e.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=fn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),g=(n+s)/(n-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===fn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ts)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=fn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),g=-(n+s)/(n-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===fn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===ts)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};va.prototype.isMatrix4=!0;var le=va,Bi=new Z,Sn=new le,Zu=new Z(0,0,0),Ju=new Z(1,1,1),ii=new Z,pr=new Z,en=new Z,Mc=new le,Sc=new kn,An=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$u=0,bc=new Z,Gi=new kn,Xn=new le,mr=new Z,Ms=new Z,Ku=new Z,ju=new kn,Ec=new Z(1,0,0),Tc=new Z(0,1,0),wc=new Z(0,0,1),Ac={type:"added"},Qu={type:"removed"},Vi={type:"childadded",child:null},Co={type:"childremoved",child:null},Io=!0,Po=!0,rn=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new An,n=new kn,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new kt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Io,this.matrixWorldAutoUpdate=Po,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.premultiply(Gi),this}rotateX(t){return this.rotateOnAxis(Ec,t)}rotateY(t){return this.rotateOnAxis(Tc,t)}rotateZ(t){return this.rotateOnAxis(wc,t)}translateOnAxis(t,e){return bc.copy(t).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ec,t)}translateY(t){return this.translateOnAxis(Tc,t)}translateZ(t){return this.translateOnAxis(wc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mr.copy(t):mr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Ms,mr,this.up):Xn.lookAt(mr,Ms,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(Xn),this.quaternion.premultiply(Gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ac),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qu),Co.child=t,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ac),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,Ku),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,ju,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),g=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Io}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Io=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Po}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Po=t}};rn.DEFAULT_UP=new Z(0,1,0);var Kn=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},td={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),u=this._getHandJoint(c,x);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),g=.02,m=.005;c.inputState.pinching&&d>g+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=g-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(td)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Kn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},Si={h:0,s:0,l:0};function Lo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=Vu(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Lo(a,r,t+1/3),this.g=Lo(a,r,t),this.b=Lo(a,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=Eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return jt.workingToColorSpace(ze.copy(this),t),Math.round(Jt(ze.r*255,0,255))*65536+Math.round(Jt(ze.g*255,0,255))*256+Math.round(Jt(ze.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(ze.copy(this),e);let n=ze.r,s=ze.g,r=ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Le){jt.workingToColorSpace(ze.copy(this),t);let e=ze.r,n=ze.g,s=ze.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bn),this.setHSL(bn.h+t,bn.s+e,bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bn),t.getHSL(Si),bn.s===0&&(bn.h=Si.h),Si.s===0&&(Si.h=bn.h);let n=Eo(bn.h,Si.h,e),s=Eo(bn.s,Si.s,e),r=Eo(bn.l,Si.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new Vt;Vt.NAMES=Eh;var ss=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},En=new Z,Yn=new Z,Do=new Z,Zn=new Z,Hi=new Z,Wi=new Z,Rc=new Z,No=new Z,Uo=new Z,Fo=new Z,Oo=new ne,zo=new ne,ko=new ne,Ps=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),En.subVectors(t,e),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){En.subVectors(s,e),Yn.subVectors(n,e),Do.subVectors(t,e);let a=En.dot(En),o=En.dot(Yn),l=En.dot(Do),c=Yn.dot(Yn),h=Yn.dot(Do),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,g=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-g-m,m,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Oo.setScalar(0),zo.setScalar(0),ko.setScalar(0),Oo.fromBufferAttribute(t,e),zo.fromBufferAttribute(t,n),ko.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Oo,r.x),a.addScaledVector(zo,r.y),a.addScaledVector(ko,r.z),a}static isFrontFacing(t,e,n,s){return En.subVectors(n,e),Yn.subVectors(t,e),En.cross(Yn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),En.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Hi.subVectors(s,n),Wi.subVectors(r,n),No.subVectors(t,n);let l=Hi.dot(No),c=Wi.dot(No);if(l<=0&&c<=0)return e.copy(n);Uo.subVectors(t,s);let h=Hi.dot(Uo),f=Wi.dot(Uo);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Hi,a);Fo.subVectors(t,r);let g=Hi.dot(Fo),m=Wi.dot(Fo);if(m>=0&&g<=m)return e.copy(r);let x=g*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Wi,o);let p=h*m-g*f;if(p<=0&&f-h>=0&&g-m>=0)return Rc.subVectors(r,s),o=(f-h)/(f-h+(g-m)),e.copy(s).addScaledVector(Rc,o);let u=1/(p+x+d);return a=x*u,o=d*u,e.copy(n).addScaledVector(Hi,a).addScaledVector(Wi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},li=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gr.copy(n.boundingBox)),gr.applyMatrix4(t.matrixWorld),this.union(gr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ss),_r.subVectors(this.max,Ss),qi.subVectors(t.a,Ss),Xi.subVectors(t.b,Ss),Yi.subVectors(t.c,Ss),!Bo(ed,qi,Xi,Yi,_r)))return!1;si.subVectors(Xi,qi),ri.subVectors(Yi,Xi),bi.subVectors(qi,Yi);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-bi.z,bi.y,si.z,0,-si.x,ri.z,0,-ri.x,bi.z,0,-bi.x,-si.y,si.x,0,-ri.y,ri.x,0,-bi.y,bi.x,0];return Bo(e,qi,Xi,Yi,_r)?(xr.crossVectors(si,ri),e=[xr.x,xr.y,xr.z],Bo(e,qi,Xi,Yi,_r)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Jn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Tn=new Z,gr=new li,qi=new Z,Xi=new Z,Yi=new Z,si=new Z,ri=new Z,bi=new Z,Ss=new Z,_r=new Z,xr=new Z,Ei=new Z,ed=[1,0,0,0,1,0,0,0,1];function Bo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ei.fromArray(i,r);let o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=t.dot(Ei),c=e.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Se=new Z,vr=new Xt,nd=0,pe=class extends zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vh,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=t!==void 0?wl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vr.fromBufferAttribute(this,e),vr.applyMatrix3(t),this.setXY(e,vr.x,vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wu(t,this.array)}};var Ls=class extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ds=class extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var mn=class extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},id=new li,bs=new Z,Go=new Z,rs=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):id.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);let e=bs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add(Go)),this.expandByPoint(bs.copy(t.center).sub(Go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sd=0,dn=new le,Vo=new rn,Zi=new Z,nn=new li,Es=new li,Nn=new Z,yr=new Z,Mr=new Z,je=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ku(t)?Ds:Ls)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return Vo.lookAt(t),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(yr.addVectors(this.boundingBox.min,nn.min),Mr.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(yr),this.boundingBox.expandByPoint(Mr)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(yr.addVectors(nn.min,Es.min),Mr.addVectors(nn.max,Es.max),nn.expandByPoint(yr),nn.expandByPoint(Mr)):(nn.expandByPoint(Es.min),nn.expandByPoint(Es.max))}nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Nn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Nn.fromBufferAttribute(o,c),l&&(Zi.fromBufferAttribute(t,c),Nn.add(Zi)),s=Math.max(s,n.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new Z,l[C]=new Z;let h=new Z,f=new Z,d=new Z,g=new Xt,m=new Xt,x=new Xt,p=new Z,u=new Z;function M(C,A,L){c[C]=c[A]=c[L]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,L),g.fromBufferAttribute(r,C),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,L),f.sub(h),d.sub(h),m.sub(g),x.sub(g);let V=1/(m.x*x.y-x.x*m.y);isFinite(V)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(V),u.copy(d).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(V),o[C].add(p),o[A].add(p),o[L].add(p),l[C].add(u),l[A].add(u),l[L].add(u))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,A=y.length;C<A;++C){let L=y[C],V=L.start,D=L.count;for(let k=V,I=Math.min(t.count,V+D);k<I;k+=3)M(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let v=new Z,w=new Z,b=new Z,_=new Z;function S(C){b.fromBufferAttribute(s,C),_.copy(b);let A=o[C];v.copy(A),v.sub(b.multiplyScalar(b.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),w.crossVectors(_,A);let V=w.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,V)}for(let C=0,A=n.count;C<A;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,l=new Z,c=new Z,h=new Z,f=new Z;if(t)for(let d=0,g=t.count;d<g;d+=3){let m=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,g=e.count;d<g;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Nn.fromBufferAttribute(t,e),Nn.normalize(),t.setXYZ(e,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),g=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?g=l[x]*o.data.stride+o.offset:g=l[x]*h;for(let u=0;u<h;u++)d[m++]=c[g++]}return new pe(d,h,f)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],g=t(d,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let g=c[f];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,g=f.length;d<g;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ho=new Z,rd=new Z,ad=new kt,wn=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ho.subVectors(n,e).cross(rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ho),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ad.getNormalMatrix(t),s=this.coplanarPoint(Ho).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},od=0,ci=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=ls,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sl,this.blendDst=Hs,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var $n=new Z,Wo=new Z,Sr=new Z,br=new Z,ta=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wo.copy(t).add(e).multiplyScalar(.5),Sr.copy(e).sub(t).normalize(),br.copy(this.origin).sub(Wo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Sr),o=br.dot(this.direction),l=-br.dot(Sr),c=br.lengthSq(),h=Math.abs(1-a*a),f,d,g,m;if(h>0)if(f=a*l-o,d=a*o-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let x=1/h;f*=x,d*=x,g=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),g=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),g=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wo).addScaledVector(Sr,d),g}intersectSphere(t,e){if(t.radius<0)return null;$n.subVectors(t.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,g=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,u=n.x-a.x,M=n.y-a.y,y=n.z-a.z,v=Math.abs(l),w=Math.abs(c),b=Math.abs(h),_,S,C,A,L,V,D,k,I,U,P,F;if(v>=w&&v>=b?(C=l,V=f,I=m,F=u,l>=0?(_=c,S=h,A=d,L=g,D=x,k=p,U=M,P=y):(_=h,S=c,A=g,L=d,D=p,k=x,U=y,P=M)):w>=b?(C=c,V=d,I=x,F=M,c>=0?(_=h,S=l,A=g,L=f,D=p,k=m,U=y,P=u):(_=l,S=h,A=f,L=g,D=m,k=p,U=u,P=y)):(C=h,V=g,I=p,F=y,h>=0?(_=l,S=c,A=f,L=d,D=m,k=x,U=u,P=M):(_=c,S=l,A=d,L=f,D=x,k=m,U=M,P=u)),C===0)return null;let z=_/C,Y=S/C,tt=1/C,H=A-z*V,lt=L-Y*V,G=D-z*I,nt=k-Y*I,it=U-z*F,ct=P-Y*F,st=it*nt-ct*G,vt=H*ct-lt*it,Gt=G*lt-nt*H;if(s){if(st<0||vt<0||Gt<0)return null}else if((st<0||vt<0||Gt<0)&&(st>0||vt>0||Gt>0))return null;let Et=st+vt+Gt;if(Et===0)return null;let Zt=tt*(st*V+vt*I+Gt*F);return(Et>0?Zt<0:Zt>0)?null:this.at(Zt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ai=class extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Cc=new le,Ti=new ta,Er=new rs,Ic=new Z,Tr=new Z,wr=new Z,Ar=new Z,Pc=new Z,Lc=new Z,Dc=new Z,Rr=new Xt,Cr=new Xt,Ir=new Xt,qo=new ne,Pr=new ne,Nc=new Z,Lr=new Z,ke=class extends rn{constructor(t=new je,e=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Pr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(qo.fromBufferAttribute(a[c],e),o?Pr.addScaledVector(qo,f):Pr.addScaledVector(qo.sub(n),f))}n.add(Pr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(Er.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Er,Ic)===null||Ti.origin.distanceToSquared(Ic)>(t.far-t.near)**2))&&(Cc.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(Cc),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],u=a[p.materialIndex],M=Math.max(p.start,g.start),y=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let v=M,w=y;v<w;v+=3){let b=o.getX(v),_=o.getX(v+1),S=o.getX(v+2);s=Dr(this,u,t,n,c,h,f,b,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,g.start),x=Math.min(o.count,g.start+g.count);for(let p=m,u=x;p<u;p+=3){let M=o.getX(p),y=o.getX(p+1),v=o.getX(p+2);s=Dr(this,a,t,n,c,h,f,M,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],u=a[p.materialIndex],M=Math.max(p.start,g.start),y=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let v=M,w=y;v<w;v+=3){let b=v,_=v+1,S=v+2;s=Dr(this,u,t,n,c,h,f,b,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,g.start),x=Math.min(l.count,g.start+g.count);for(let p=m,u=x;p<u;p+=3){let M=p,y=p+1,v=p+2;s=Dr(this,a,t,n,c,h,f,M,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function ld(i,t,e,n,s,r,a,o){let l;if(t.side===Ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Bn,o),l===null)return null;Lr.copy(o),Lr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Lr);return c<e.near||c>e.far?null:{distance:c,point:Lr.clone(),object:i}}function Dr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Tr),i.getVertexAttribute("position",l,wr),i.getVertexAttribute("position",c,Ar);let h=ld(i,t,e,n,Tr,wr,Ar,Nc);if(h){let f=new Z;Ps.getBarycoord(Nc,Tr,wr,Ar,f),s&&(i.getVertexAttribute("uv",o,Rr),i.getVertexAttribute("uv",l,Cr),i.getVertexAttribute("uv",c,Ir),h.uv=new Xt().addScaledVector(Rr,f.x).addScaledVector(Cr,f.y).addScaledVector(Ir,f.z)),r&&(i.getVertexAttribute("uv1",o,Rr),i.getVertexAttribute("uv1",l,Cr),i.getVertexAttribute("uv1",c,Ir),h.uv1=new Xt().addScaledVector(Rr,f.x).addScaledVector(Cr,f.y).addScaledVector(Ir,f.z)),a&&(i.getVertexAttribute("normal",o,Pc),i.getVertexAttribute("normal",l,Lc),i.getVertexAttribute("normal",c,Dc),h.normal=new Z().addScaledVector(Pc,f.x).addScaledVector(Lc,f.y).addScaledVector(Dc,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new Z,materialIndex:0};Ps.getNormal(Tr,wr,Ar,d.normal),h.face=d,h.barycoord=f}return h}var ea=class extends we{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ge,h=ge,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wi=new rs,cd=new Xt(.5,.5),Nr=new Z,hi=class{constructor(t=new wn,e=new wn,n=new wn,s=new wn,r=new wn,a=new wn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],g=r[7],m=r[8],x=r[9],p=r[10],u=r[11],M=r[12],y=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-a,g-h,u-m,w-M).normalize(),s[1].setComponents(c+a,g+h,u+m,w+M).normalize(),s[2].setComponents(c+o,g+f,u+x,w+y).normalize(),s[3].setComponents(c-o,g-f,u-x,w-y).normalize(),n)s[4].setComponents(l,d,p,v).normalize(),s[5].setComponents(c-l,g-d,u-p,w-v).normalize();else if(s[4].setComponents(c-l,g-d,u-p,w-v).normalize(),e===fn)s[5].setComponents(c+l,g+d,u+p,w+v).normalize();else if(e===ts)s[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){wi.center.set(0,0,0);let e=cd.distanceTo(t.center);return wi.radius=.7071067811865476+e,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Nr.x=s.normal.x>0?t.max.x:t.min.x,Nr.y=s.normal.y>0?t.max.y:t.min.y,Nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uc=new le,na=class i{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Uc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hi),n[s].setFromProjectionMatrix(Uc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new hi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ns=class extends we{constructor(t=[],e=ti,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ri=class extends we{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends we{constructor(t,e,n=Cn,s,r,a,o=ge,l=ge,c,h=On,f=1){if(h!==On&&h!==Vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Us=class extends Qn{constructor(t,e=Cn,n=ti,s,r,a=ge,o=ge,l,c=On){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fs=class extends we{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ui=class i extends je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,g=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mn(c,3)),this.setAttribute("normal",new mn(h,3)),this.setAttribute("uv",new mn(f,2));function m(x,p,u,M,y,v,w,b,_,S,C){let A=v/_,L=w/S,V=v/2,D=w/2,k=b/2,I=_+1,U=S+1,P=0,F=0,z=new Z;for(let Y=0;Y<U;Y++){let tt=Y*L-D;for(let H=0;H<I;H++){let lt=H*A-V;z[x]=lt*M,z[p]=tt*y,z[u]=k,c.push(z.x,z.y,z.z),z[x]=0,z[p]=0,z[u]=b>0?1:-1,h.push(z.x,z.y,z.z),f.push(H/_),f.push(1-Y/S),P+=1}}for(let Y=0;Y<S;Y++)for(let tt=0;tt<_;tt++){let H=d+tt+I*Y,lt=d+tt+I*(Y+1),G=d+(tt+1)+I*(Y+1),nt=d+(tt+1)+I*Y;l.push(H,lt,nt),l.push(lt,G,nt),F+=6}o.addGroup(g,F,C),g+=F,d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ci=class i extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,g=[],m=[],x=[],p=[];for(let u=0;u<h;u++){let M=u*d-a;for(let y=0;y<c;y++){let v=y*f-r;m.push(v,-M,0),x.push(0,0,1),p.push(y/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let M=0;M<o;M++){let y=M+c*u,v=M+c*(u+1),w=M+1+c*(u+1),b=M+1+c*u;g.push(y,v,b),g.push(v,w,b)}this.setIndex(g),this.setAttribute("position",new mn(m,3)),this.setAttribute("normal",new mn(x,3)),this.setAttribute("uv",new mn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ni(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Fc(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Fc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Be(i){let t={};for(let e=0;e<i.length;e++){let n=Ni(i[e]);for(let s in n)t[s]=n[s]}return t}function Fc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Al(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var Th={clone:Ni,merge:Be},ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ud,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ia=class extends gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ii=class extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Os=class extends Ii{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var sa=class extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ra=class extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ji(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ur(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var di=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},aa=class extends di{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zo,endingEnd:Zo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jo:r=t,o=2*e-n;break;case $o:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jo:a=t,l=2*n-e;break;case $o:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,u=-d*p+2*d*x-d*m,M=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-g)*p+(1.5+g)*x+.5*m,v=g*p-g*x;for(let w=0;w!==o;++w)r[w]=u*a[h+w]+M*a[c+w]+y*a[l+w]+v*a[f+w];return r}},oa=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},la=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ca=class extends di{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*m;return r}let d=o*2,g=t-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],u=g*d+m*2,M=f[u],y=f[u+1],v=t*d+m*2,w=h[v],b=h[v+1],_=pd(n,e,M,w,s);r[m]=wh(_,x,y,b,p)}return r}};function wh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function fd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function pd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=wh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=fd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var an=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ji(e,this.TimeBufferType),this.values=Ji(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ji(t.times,Array),values:Ji(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ur(t.settings)&&(n.settings={inTangents:Ji(t.settings.inTangents,Array),outTangents:Ji(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new la(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ca(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ts:e=this.InterpolantFactoryMethodDiscrete;break;case Jr:e=this.InterpolantFactoryMethodLinear;break;case kr:e=this.InterpolantFactoryMethodSmooth;break;case Yo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return Jr;case this.InterpolantFactoryMethodSmooth:return kr;case this.InterpolantFactoryMethodBezier:return Yo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ur(this.settings)&&(Oc(this.settings.inTangents,t),Oc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ur(this.settings)&&(zc(this.settings.inTangents,t),zc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Gu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,g=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[d+m]||x!==e[g+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let g=0;g!==n;++g)e[d+g]=e[f+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ur(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Oc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=Jr;var fi=class extends an{constructor(t,e,n){super(t,e,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Ts;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};ha.prototype.ValueTypeName="color";var ua=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};ua.prototype.ValueTypeName="number";var da=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},zs=class extends an{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}};zs.prototype.ValueTypeName="quaternion";zs.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends an{constructor(t,e,n){super(t,e,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Ts;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};fa.prototype.ValueTypeName="vector";var pa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let g=c[f],m=c[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ah=new pa,ma=class{constructor(t){this.manager=t!==void 0?t:Ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var ga=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Xo=new le,kc=new Z,Bc=new Z,_a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=Qe,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hi,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;kc.setFromMatrixPosition(t.matrixWorld),e.position.copy(kc),Bc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Xo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Xo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ts||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Xo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fr=new Z,Or=new kn,Un=new Z,ks=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fr,Or,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fr,Or,Un.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Fr,Or,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fr,Or,Un.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ai=new Z,Gc=new Xt,Vc=new Xt,Xe=class extends ks{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Gc,Vc),e.subVectors(Vc,Gc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Bs=class extends ks{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ko=class extends _a{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Ko}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var $i=-90,Ki=1,as=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe($i,Ki,t,e);s.layers=this.layers,this.add(s);let r=new Xe($i,Ki,t,e);r.layers=this.layers,this.add(r);let a=new Xe($i,Ki,t,e);a.layers=this.layers,this.add(a);let o=new Xe($i,Ki,t,e);o.layers=this.layers,this.add(o);let l=new Xe($i,Ki,t,e);l.layers=this.layers,this.add(l);let c=new Xe($i,Ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,g),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},xa=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rl="\\[\\]\\.:\\/",md=new RegExp("["+Rl+"]","g"),Cl="[^"+Rl+"]",gd="[^"+Rl.replace("\\.","")+"]",_d=/((?:WC+[\/:])*)/.source.replace("WC",Cl),xd=/(WCOD+)?/.source.replace("WCOD",gd),vd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cl),yd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cl),Md=new RegExp("^"+_d+xd+vd+yd+"$"),Sd=["material","materials","bones","map"],zr=["__proto__","constructor","prototype"],jo=class{constructor(t,e,n){let s=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(md,"")}static parseTrackName(t){let e=Md.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(zr.includes(n)||zr.includes(e.objectIndex)||zr.includes(s)||zr.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=jo;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pg=new Float32Array(1);var Ul=class Ul{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ul.prototype.isMatrix2=!0;var Qo=Ul;function Il(i,t,e,n){let s=bd(n);switch(e){case xl:return i*t;case yl:return i*t/s.components*s.byteLength;case wa:return i*t/s.components*s.byteLength;case gi:return i*t*2/s.components*s.byteLength;case Aa:return i*t*2/s.components*s.byteLength;case vl:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case Ra:return i*t*4/s.components*s.byteLength;case Ys:case Zs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Js:case $s:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:case La:return Math.max(i,16)*Math.max(t,8)/4;case Ca:case Pa:return Math.max(i,8)*Math.max(t,8)/2;case Da:case Na:case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ua:case Ks:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qa:case to:case eo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case no:case io:return Math.ceil(i/4)*Math.ceil(t/4)*8;case js:case so:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bd(i){switch(i){case Qe:case pl:return{byteLength:1,components:1};case cs:case ml:case In:return{byteLength:2,components:1};case Ea:case Ta:return{byteLength:2,components:4};case Cn:case ba:case xn:return{byteLength:4,components:1};case gl:case _l:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Td(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let g=0;for(let m=1;m<d.length;m++){let x=d[g],p=d[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++g,d[g]=p)}d.length=g+1;for(let m=0,x=d.length;m<x;m++){let p=d[m];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ad=`#ifdef USE_ALPHAHASH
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
#endif`,Rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ld=`#ifdef USE_AOMAP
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
#endif`,Dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nd=`#ifdef USE_BATCHING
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
#endif`,Ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Bd=`#ifdef USE_BUMPMAP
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
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jd=`#define PI 3.141592653589793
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
} // validated`,$d=`vec3 transformedNormal = objectNormal;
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
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",nf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ff=`#ifdef USE_GRADIENTMAP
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
}`,pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_f=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xf=`#ifdef USE_ANISOTROPY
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
#endif`,vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bf=`PhysicalMaterial material;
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
#endif`,Ef=`uniform sampler2D dfgLUT;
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
}`,Tf=`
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
#endif`,wf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Af=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,If=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ff=`#if defined( USE_POINTS_UV )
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
#endif`,Of=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`#ifdef USE_MORPHTARGETS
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
#endif`,Hf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jf=`#ifdef USE_NORMALMAP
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
#endif`,$f=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u0=`float getShadowMask() {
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
}`,d0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,p0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A0=`uniform sampler2D t2D;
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform float backgroundBlurriness;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`#include <common>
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
}`,D0=`#if DEPTH_PACKING == 3200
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
}`,N0=`#define DISTANCE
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
}`,U0=`#define DISTANCE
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`uniform float scale;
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
}`,k0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,G0=`uniform vec3 diffuse;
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
}`,V0=`#define LAMBERT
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
}`,H0=`#define LAMBERT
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
}`,W0=`#define MATCAP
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
}`,q0=`#define MATCAP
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
}`,X0=`#define NORMAL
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
}`,Y0=`#define NORMAL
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
}`,Z0=`#define PHONG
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
}`,J0=`#define PHONG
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
}`,$0=`#define STANDARD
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
}`,K0=`#define STANDARD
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
}`,j0=`#define TOON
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
}`,Q0=`#define TOON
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
}`,tp=`uniform float size;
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
}`,ep=`uniform vec3 diffuse;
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
}`,np=`#include <common>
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
}`,ip=`uniform vec3 color;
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
}`,sp=`uniform float rotation;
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
}`,rp=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:wd,alphahash_pars_fragment:Ad,alphamap_fragment:Rd,alphamap_pars_fragment:Cd,alphatest_fragment:Id,alphatest_pars_fragment:Pd,aomap_fragment:Ld,aomap_pars_fragment:Dd,batching_pars_vertex:Nd,batching_vertex:Ud,begin_vertex:Fd,beginnormal_vertex:Od,bsdfs:zd,iridescence_fragment:kd,bumpmap_pars_fragment:Bd,clipping_planes_fragment:Gd,clipping_planes_pars_fragment:Vd,clipping_planes_pars_vertex:Hd,clipping_planes_vertex:Wd,color_fragment:qd,color_pars_fragment:Xd,color_pars_vertex:Yd,color_vertex:Zd,common:Jd,defaultnormal_vertex:$d,displacementmap_pars_vertex:Kd,displacementmap_vertex:jd,emissivemap_fragment:Qd,emissivemap_pars_fragment:tf,colorspace_fragment:ef,colorspace_pars_fragment:nf,envmap_fragment:sf,envmap_common_pars_fragment:rf,envmap_pars_fragment:af,envmap_pars_vertex:of,envmap_physical_pars_fragment:xf,envmap_vertex:lf,fog_vertex:cf,fog_pars_vertex:hf,fog_fragment:uf,fog_pars_fragment:df,gradientmap_pars_fragment:ff,lightmap_pars_fragment:pf,lights_lambert_fragment:mf,lights_lambert_pars_fragment:gf,lights_pars_begin:_f,lights_toon_fragment:vf,lights_toon_pars_fragment:yf,lights_phong_fragment:Mf,lights_phong_pars_fragment:Sf,lights_physical_fragment:bf,lights_physical_pars_fragment:Ef,lights_fragment_begin:Tf,lights_fragment_maps:wf,lights_fragment_end:Af,lightprobes_pars_fragment:Rf,logdepthbuf_fragment:Cf,logdepthbuf_pars_fragment:If,logdepthbuf_pars_vertex:Pf,logdepthbuf_vertex:Lf,map_fragment:Df,map_pars_fragment:Nf,map_particle_fragment:Uf,map_particle_pars_fragment:Ff,metalnessmap_fragment:Of,metalnessmap_pars_fragment:zf,morphinstance_vertex:kf,morphcolor_vertex:Bf,morphnormal_vertex:Gf,morphtarget_pars_vertex:Vf,morphtarget_vertex:Hf,normal_fragment_begin:Wf,normal_fragment_maps:qf,normal_pars_fragment:Xf,normal_pars_vertex:Yf,normal_vertex:Zf,normalmap_pars_fragment:Jf,clearcoat_normal_fragment_begin:$f,clearcoat_normal_fragment_maps:Kf,clearcoat_pars_fragment:jf,iridescence_pars_fragment:Qf,opaque_fragment:t0,packing:e0,premultiplied_alpha_fragment:n0,project_vertex:i0,dithering_fragment:s0,dithering_pars_fragment:r0,roughnessmap_fragment:a0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:l0,shadowmap_pars_vertex:c0,shadowmap_vertex:h0,shadowmask_pars_fragment:u0,skinbase_vertex:d0,skinning_pars_vertex:f0,skinning_vertex:p0,skinnormal_vertex:m0,specularmap_fragment:g0,specularmap_pars_fragment:_0,tonemapping_fragment:x0,tonemapping_pars_fragment:v0,transmission_fragment:y0,transmission_pars_fragment:M0,uv_pars_fragment:S0,uv_pars_vertex:b0,uv_vertex:E0,worldpos_vertex:T0,background_vert:w0,background_frag:A0,backgroundCube_vert:R0,backgroundCube_frag:C0,cube_vert:I0,cube_frag:P0,depth_vert:L0,depth_frag:D0,distance_vert:N0,distance_frag:U0,equirect_vert:F0,equirect_frag:O0,linedashed_vert:z0,linedashed_frag:k0,meshbasic_vert:B0,meshbasic_frag:G0,meshlambert_vert:V0,meshlambert_frag:H0,meshmatcap_vert:W0,meshmatcap_frag:q0,meshnormal_vert:X0,meshnormal_frag:Y0,meshphong_vert:Z0,meshphong_frag:J0,meshphysical_vert:$0,meshphysical_frag:K0,meshtoon_vert:j0,meshtoon_frag:Q0,points_vert:tp,points_frag:ep,shadow_vert:np,shadow_frag:ip,sprite_vert:sp,sprite_frag:rp},nr=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ns(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Pi});r.uniforms.tEquirect.value=e;let a=new ke(s,r),o=e.minFilter;return e.minFilter===Rn&&(e.minFilter=Ye),new as(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},co=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new as(1,10,null),this._boxMesh=new ke(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ti||t.mapping===mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ho(i,t,e){return new nr(i,{minFilter:Rn,generateMipmaps:t,type:In,colorSpace:ws,depthBuffer:e})}function ds(i,t,e){return new gn({name:i,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:Ze,blending:Pi,depthTest:!1,depthWrite:!1})}function Rh(i){return ds(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ch(i){return ds(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ap=256,Ih=256,op=512,zl=class{constructor(t){this._cubeMapGenerator=new co(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ao(6/r),16),ap),o=Math.min(2*a,Ih),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ho(a,!1,!1),n.texture.minFilter=Ye);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=lp());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ti||t.mapping===mi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ao(s),Ih),op);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ho(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function lp(){return ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Wn={basic:{uniforms:Be([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Be([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Be([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Be([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Be([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Vt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Be([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Be([St.points,St.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Be([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Be([St.common,St.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Be([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Be([St.sprite,St.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:Be([St.common,St.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:Be([St.lights,St.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Wn.physical={uniforms:Be([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var oo={r:0,b:0,g:0},cp=new le,$h=new kt;$h.set(-1,0,0,0,1,0,0,0,1);function hp(i,t,e,n,s,r){let a=new Vt(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,g=new WeakMap,m=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let _=b.mapping;(_===ti||_===mi||_===qs||_===Xs)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=t.get(b)}return b}function p(w){let b=w.background,_=g.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},g.set(w,_));let S=w.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==S){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new zl(i)),_.renderTarget=m.fromTexture(b,S,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function u(w){let b=!1,_=x(w);_===null?y(a,o):_&&_.isColor&&(y(_,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(w,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new ke(new ui(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Ni(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cp.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($h),c.material.toneMapped=jt.getTransfer(_.colorSpace)!==ee,(h!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ke(new Ci(2,2),new gn({name:"BackgroundMaterial",uniforms:Ni(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=jt.getTransfer(_.colorSpace)!==ee,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function y(w,b){w.getRGB(oo,Al(i)),e.buffers.color.setClear(oo.r,oo.g,oo.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,y(a,o)},render:u,addToRenderList:M,dispose:v}}function up(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,V,D,k,I){let U=!1,P=f(L,k,D,V);r!==P&&(r=P,c(r.object)),U=g(L,k,D,I),U&&m(L,k,D,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,v(L,V,D,k),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function f(L,V,D,k){let I=k.wireframe===!0,U=n[V.id];U===void 0&&(U={},n[V.id]=U);let P=L.isInstancedMesh===!0?L.id:0,F=U[P];F===void 0&&(F={},U[P]=F);let z=F[D.id];z===void 0&&(z={},F[D.id]=z);let Y=z[I];return Y===void 0&&(Y=d(l()),z[I]=Y),Y}function d(L){let V=[],D=[],k=[];for(let I=0;I<e;I++)V[I]=0,D[I]=0,k[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:D,attributeDivisors:k,object:L,attributes:{},index:null}}function g(L,V,D,k){let I=r.attributes,U=V.attributes,P=0,F=D.getAttributes();for(let z in F)if(F[z].location>=0){let tt=I[z],H=U[z];if(H===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(H=L.instanceColor)),tt===void 0||tt.attribute!==H||H&&tt.data!==H.data)return!0;P++}return r.attributesNum!==P||r.index!==k}function m(L,V,D,k){let I={},U=V.attributes,P=0,F=D.getAttributes();for(let z in F)if(F[z].location>=0){let tt=U[z];tt===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor));let H={};H.attribute=tt,tt&&tt.data&&(H.data=tt.data),I[z]=H,P++}r.attributes=I,r.attributesNum=P,r.index=k}function x(){let L=r.newAttributes;for(let V=0,D=L.length;V<D;V++)L[V]=0}function p(L){u(L,0)}function u(L,V){let D=r.newAttributes,k=r.enabledAttributes,I=r.attributeDivisors;D[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),I[L]!==V&&(i.vertexAttribDivisor(L,V),I[L]=V)}function M(){let L=r.newAttributes,V=r.enabledAttributes;for(let D=0,k=V.length;D<k;D++)V[D]!==L[D]&&(i.disableVertexAttribArray(D),V[D]=0)}function y(L,V,D,k,I,U,P){P===!0?i.vertexAttribIPointer(L,V,D,I,U):i.vertexAttribPointer(L,V,D,k,I,U)}function v(L,V,D,k){x();let I=k.attributes,U=D.getAttributes(),P=V.defaultAttributeValues;for(let F in U){let z=U[F];if(z.location>=0){let Y=I[F];if(Y===void 0&&(F==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),F==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){let tt=Y.normalized,H=Y.itemSize,lt=t.get(Y);if(lt===void 0)continue;let G=lt.buffer,nt=lt.type,it=lt.bytesPerElement,ct=nt===i.INT||nt===i.UNSIGNED_INT||Y.gpuType===ba;if(Y.isInterleavedBufferAttribute){let st=Y.data,vt=st.isInterleavedBuffer===!0?st.stride:st.itemSize,Gt=Y.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let Et=0;Et<z.locationSize;Et++)u(z.location+Et,st.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Et=0;Et<z.locationSize;Et++)p(z.location+Et);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Et=0;Et<z.locationSize;Et++)y(z.location+Et,H/z.locationSize,nt,tt,vt*it,(Gt+H/z.locationSize*Et)*it,ct)}else{if(Y.isInstancedBufferAttribute){for(let st=0;st<z.locationSize;st++)u(z.location+st,Y.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let st=0;st<z.locationSize;st++)p(z.location+st);i.bindBuffer(i.ARRAY_BUFFER,G);for(let st=0;st<z.locationSize;st++)y(z.location+st,H/z.locationSize,nt,tt,H*it,H/z.locationSize*st*it,ct)}}else if(P!==void 0){let tt=P[F];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(z.location,tt);break;case 3:i.vertexAttrib3fv(z.location,tt);break;case 4:i.vertexAttrib4fv(z.location,tt);break;default:i.vertexAttrib1fv(z.location,tt)}}}}M()}function w(){C();for(let L in n){let V=n[L];for(let D in V){let k=V[D];for(let I in k){let U=k[I];for(let P in U)h(U[P].object),delete U[P];delete k[I]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let V=n[L.id];for(let D in V){let k=V[D];for(let I in k){let U=k[I];for(let P in U)h(U[P].object),delete U[P];delete k[I]}}delete n[L.id]}function _(L){for(let V in n){let D=n[V];for(let k in D){let I=D[k];if(I[L.id]===void 0)continue;let U=I[L.id];for(let P in U)h(U[P].object),delete U[P];delete I[L.id]}}}function S(L){for(let V in n){let D=n[V],k=L.isInstancedMesh===!0?L.id:0,I=D[k];if(I!==void 0){for(let U in I){let P=I[U];for(let F in P)h(P[F].object),delete P[F];delete I[U]}delete D[k],Object.keys(D).length===0&&delete n[V]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function dp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let g=0;g<h;g++)d+=c[g];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Pn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Qe&&_!==xn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,maxSamples:w,samples:b}}function pp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new wn,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||n!==0||s;return s=d,n=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,g){let m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,u=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,y=M*4,v=u.clippingState||null;l.value=v,v=h(m,d,y,g);for(let w=0;w!==y;++w)v[w]=e[w];u.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,g,m){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let u=g+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<u)&&(p=new Float32Array(u));for(let y=0,v=g;y!==x;++y,v+=4)a.copy(f[y]).applyMatrix4(M,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Ph=256,mp=3,gp=20,Kh=256,jh=16,_p=3,xp=new Z,vp=new Vt,us=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new co(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=xp}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,g=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(vp));let p=new as(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=g,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ph,ao(t))}_fromTexture(t,e){t.mapping===ti||t.mapping===mi?this._setSize(t.image.length===0?Ph:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ho(t,!1,!1),n=Math.log2(t)-mp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ho(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yp(),this._integrationMaterial=Mp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-_p)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Kh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Sp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function yp(){return ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kh}u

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
	`)}function Mp(){return ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jh}},`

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
	`)}function Sp(){return ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gp}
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
	`)}function bp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,g=!1){return d==null?null:g?a(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===qs||g===Xs)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new nr(m.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,m=g===qs||g===Xs,x=g===ti||g===mi;if(m||x){let p=e.get(d),u=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new us(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let M=d.image;return m&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new us(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,g){return g===qs?d.mapping=ti:g===Xs&&(d.mapping=mi),d}function l(d){let g=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&g++;return g===m}function c(d){let g=d.target;g.removeEventListener("dispose",c);let m=t.get(g);m!==void 0&&(t.delete(g),m.dispose())}function h(d){let g=d.target;g.removeEventListener("dispose",h);let m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Ep(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&pn("WebGLRenderer: "+n+" extension not supported."),s}}}function Tp(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function f(m){let x=m.index,p=m.attributes.position,u=0;if(p===void 0)return;let M=x!==null?x.count:p.count-1,y=p.count>=65535?Ds:Ls,v=new y(Math.ceil(M/3)*6,1),w=v.array;if(x!==null){let _=x.array;u=x.version;for(let S=0,C=0;S<M;S+=3){let A=_[S+0],L=_[S+1],V=_[S+2];w[C++]=A,w[C++]=L,w[C++]=L,w[C++]=V,w[C++]=V,w[C++]=A}}else{u=p.version;for(let _=0,S=0;_<M;_+=3){let C=_+0,A=_+1,L=_+2;w[S++]=C,w[S++]=A,w[S++]=A,w[S++]=L,w[S++]=L,w[S++]=C}}v.version=u;let b=r.get(m);b&&t.remove(b),r.set(m,v)}function d(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&f(m)}else f(m);return r.get(m)}function g(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:g}}function wp(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let x=0;for(let p=0;p<g;p++)x+=d[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ap(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Rp(i,t,e){let n=new WeakMap,s=new ne;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let C=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],y=0;g===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*w*4*f),_=new Cs(b,v,w,f);_.type=xn,_.needsUpdate=!0;let S=y*4;for(let A=0;A<f;A++){let L=p[A],V=u[A],D=M[A],k=v*w*4*A;for(let I=0;I<L.count;I++){let U=I*S;g===!0&&(s.fromBufferAttribute(L,I),b[k+U+0]=s.x,b[k+U+1]=s.y,b[k+U+2]=s.z,b[k+U+3]=0),m===!0&&(s.fromBufferAttribute(V,I),b[k+U+4]=s.x,b[k+U+5]=s.y,b[k+U+6]=s.z,b[k+U+7]=0),x===!0&&(s.fromBufferAttribute(D,I),b[k+U+8]=s.x,b[k+U+9]=s.y,b[k+U+10]=s.z,b[k+U+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:_,size:new Xt(v,w)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let x=0;x<c.length;x++)g+=c[x];let m=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Cp(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ip={[al]:"LINEAR_TONE_MAPPING",[ol]:"REINHARD_TONE_MAPPING",[ll]:"CINEON_TONE_MAPPING",[Ws]:"ACES_FILMIC_TONE_MAPPING",[hl]:"AGX_TONE_MAPPING",[ul]:"NEUTRAL_TONE_MAPPING",[cl]:"CUSTOM_TONE_MAPPING"};function Pp(i,t,e,n,s,r){let a=new sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new je;h.setAttribute("position",new mn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mn([0,2,0,0,2,0],2));let f=new ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ke(h,f),g=new Bs(-1,1,1,-1,0,1),m=null,x=null,p=!1,u,M=null,y=[],v=!1,w=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let S=0;S<y.length;S++){let C=y[S];C.setSize&&C.setSize(b,_)}},this.setEffects=function(b){y=b,v=y.length>0&&y[0].isRenderPass===!0;let _=a.width,S=a.height;y.length>0&&o===null&&(o=new sn(_,S,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new sn(_,S,{type:In,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&y.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Qn(_,S),r===!0&&(c.format=Vn,c.type=Di)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<y.length;A++){let L=y[A];L.setSize&&L.setSize(_,S),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,_){if(p||b.toneMapping===Gn&&y.length===0)return!1;if(M=_,_!==null){let S=_.width,C=_.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return v===!1&&b.setRenderTarget(a),u=b.toneMapping,b.toneMapping=Gn,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=u,p=!0;let _=performance.now(),S=(_-w)/1e3;w=_;let C=a,A=o;for(let L=0;L<y.length;L++){let V=y[L];V.enabled!==!1&&(V.render(b,A,C,S),V.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,f.defines={},jt.getTransfer(m)===ee&&(f.defines.SRGB_TRANSFER="");let L=Ip[x];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(M),b.render(d,g),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Qh=new we,tu=new Qn(1,1),eu=new Us(1),nu=new Cs,iu=new Qr,su=new Ns,Lh=[],Dh=[],Nh=new Float32Array(16),Uh=new Float32Array(9),Fh=new Float32Array(4);function fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lh[s];if(r===void 0&&(r=new Float32Array(s),Lh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fo(i,t){let e=Dh[t];e===void 0&&(e=new Int32Array(t),Dh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Lp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function Np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function Up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function Fp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Fh.set(n),i.uniformMatrix2fv(this.addr,!1,Fh),Re(e,n)}}function Op(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Uh.set(n),i.uniformMatrix3fv(this.addr,!1,Uh),Re(e,n)}}function zp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Nh.set(n),i.uniformMatrix4fv(this.addr,!1,Nh),Re(e,n)}}function kp(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function Gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function Vp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function Hp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function Xp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function po(i){return i.version===0&&(i.compareFunction=bl,i.needsUpdate=!0),i}function Yp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=po(tu):r=Qh,e.setTexture2D(t||r,s)}function Zp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||iu,s)}function Jp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=po(eu):r=su,e.setTextureCube(t||r,s)}function $p(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nu,s)}function Kp(i){switch(i){case 5126:return Lp;case 35664:return Dp;case 35665:return Np;case 35666:return Up;case 35674:return Fp;case 35675:return Op;case 35676:return zp;case 5124:case 35670:return kp;case 35667:case 35671:return Bp;case 35668:case 35672:return Gp;case 35669:case 35673:return Vp;case 5125:return Hp;case 36294:return Wp;case 36295:return qp;case 36296:return Xp;case 35678:case 36198:case 36298:case 36306:case 35682:return Yp;case 35679:case 36299:case 36307:return Zp;case 35680:case 36300:case 36308:case 36293:return Jp;case 36289:case 36303:case 36311:case 36292:return $p}}function jp(i,t){i.uniform1fv(this.addr,t)}function Qp(i,t){let e=fs(t,this.size,2);i.uniform2fv(this.addr,e)}function tm(i,t){let e=fs(t,this.size,3);i.uniform3fv(this.addr,e)}function em(i,t){let e=fs(t,this.size,4);i.uniform4fv(this.addr,e)}function nm(i,t){let e=fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function im(i,t){let e=fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sm(i,t){let e=fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rm(i,t){i.uniform1iv(this.addr,t)}function am(i,t){i.uniform2iv(this.addr,t)}function om(i,t){i.uniform3iv(this.addr,t)}function lm(i,t){i.uniform4iv(this.addr,t)}function cm(i,t){i.uniform1uiv(this.addr,t)}function hm(i,t){i.uniform2uiv(this.addr,t)}function um(i,t){i.uniform3uiv(this.addr,t)}function dm(i,t){i.uniform4uiv(this.addr,t)}function fm(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=po(tu):a=Qh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function pm(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||iu,r[a])}function mm(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=po(eu):a=su;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function gm(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nu,r[a])}function _m(i){switch(i){case 5126:return jp;case 35664:return Qp;case 35665:return tm;case 35666:return em;case 35674:return nm;case 35675:return im;case 35676:return sm;case 5124:case 35670:return rm;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return lm;case 5125:return cm;case 36294:return hm;case 36295:return um;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}}var kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kp(e.type)}},Bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_m(e.type)}},Gl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Fl=/(\w+)(\])?(\[|\.)?/g;function Oh(i,t){i.seq.push(t),i.map[t.id]=t}function xm(i,t,e){let n=i.name,s=n.length;for(Fl.lastIndex=0;;){let r=Fl.exec(n),a=Fl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Oh(e,c===void 0?new kl(o,i,t):new Bl(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Gl(o),Oh(e,f)),e=f}}}var hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);xm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function zh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vm=37297,ym=0;function Mm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var kh=new kt;function Sm(i){jt._getMatrix(kh,jt.workingColorSpace,i);let t=`mat3( ${kh.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case As:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Mm(i.getShaderSource(t),o)}else return r}function bm(i,t){let e=Sm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Em={[al]:"Linear",[ol]:"Reinhard",[ll]:"Cineon",[Ws]:"ACESFilmic",[hl]:"AgX",[ul]:"Neutral",[cl]:"Custom"};function Tm(i,t){let e=Em[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lo=new Z;function wm(){jt.getLuminanceCoefficients(lo);let i=lo.x.toFixed(4),t=lo.y.toFixed(4),e=lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Am(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function Rm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function er(i){return i!==""}function Gh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Im=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(i){return i.replace(Im,Pm)}function Pm(i,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vl(e)}var Lm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hh(i){return i.replace(Lm,Dm)}function Dm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Nm={[Vs]:"SHADOWMAP_TYPE_PCF",[os]:"SHADOWMAP_TYPE_VSM"};function Um(i){return Nm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fm={[mi]:"ENVMAP_MODE_REFRACTION"};function Om(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zm={[rl]:"ENVMAP_BLENDING_MULTIPLY",[lh]:"ENVMAP_BLENDING_MIX",[ch]:"ENVMAP_BLENDING_ADD"};function km(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zm[i.combine]||"ENVMAP_BLENDING_NONE"}function Bm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Um(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Om(e),f=km(e),d=Am(e),g=Rm(r),m=s.createProgram(),x,p,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(er).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(er).join(`
`),p.length>0&&(p+=`
`)):(x=[Wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),p=[Wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Gn?Tm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,bm("linearToOutputTexel",e.outputColorSpace),wm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),a=Vl(a),a=Gh(a,e),a=Vh(a,e),o=Vl(o),o=Gh(o,e),o=Vh(o,e),a=Hh(a),o=Hh(o),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=u+x+a,y=u+p+o,v=zh(s,s.VERTEX_SHADER,M),w=zh(s,s.FRAGMENT_SHADER,y);s.attachShader(m,v),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",V=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(w)||"",k=L.trim(),I=V.trim(),U=D.trim(),P=!0,F=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,w);else{let z=Bh(s,v,"vertex"),Y=Bh(s,w,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+z+`
`+Y)}else k!==""?zt("WebGLProgram: Program Info Log:",k):(I===""||U==="")&&(F=!1);F&&(A.diagnostics={runnable:P,programLog:k,vertexShader:{log:I,prefix:x},fragmentShader:{log:U,prefix:p}})}s.deleteShader(v),s.deleteShader(w),_=new hs(s,m),S=Cm(s,m)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,vm)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ym++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=w,this}var Gm=0,Hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wl(t),e.set(t,n)),n}},Wl=class{constructor(t){this.id=Gm++,this.code=t,this.usedTimes=0}};function Vm(i){return i===gi||i===Ks||i===js}function Hm(i,t,e,n,s,r){let a=new Is,o=new Hl,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,C,A,L,V){let D=A.fog,k=L.geometry,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,P=t.get(_.envMap||I,U),F=d[_.type],z=n.precision;_.precision!==null&&(z=n.getMaxPrecision(_.precision),z!==_.precision&&zt("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));let Y=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,tt=Y!==void 0?Y.length:0,H=0;k.morphAttributes.position!==void 0&&(H=1),k.morphAttributes.normal!==void 0&&(H=2),k.morphAttributes.color!==void 0&&(H=3);let lt,G,nt,it;if(F){let Mt=Wn[F];lt=Mt.vertexShader,G=Mt.fragmentShader}else{lt=_.vertexShader,G=_.fragmentShader;let Mt=o.getVertexShaderStage(_),Wt=o.getFragmentShaderStage(_);o.update(_,Mt,Wt),nt=Mt.id,it=Wt.id}let ct=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),vt=L.isInstancedMesh===!0,Gt=L.isBatchedMesh===!0,Et=!!_.map,Zt=!!_.matcap,se=!!P,$t=se&&P.isPMREMTexture===!0,Ie=!!_.aoMap,xe=!!_.lightMap,ln=!!_.bumpMap&&_.wireframe===!1,ue=!!_.normalMap,vn=!!_.displacementMap,Pe=!!_.emissiveMap,tn=!!_.metalnessMap,cn=!!_.roughnessMap,hn=_.anisotropy>0,B=_.clearcoat>0,un=_.diffuseRoughness>0,de=_.dispersion>0,fe=_.retroreflectivity>0,ft=_.iridescence>0,Ee=_.sheen>0,Nt=_.transmission>0,Bt=hn&&!!_.anisotropyMap,R=B&&!!_.clearcoatMap,E=B&&!!_.clearcoatNormalMap,W=B&&!!_.clearcoatRoughnessMap,rt=un&&!!_.diffuseRoughnessMap,et=ft&&!!_.iridescenceMap,ut=ft&&!!_.iridescenceThicknessMap,pt=Ee&&!!_.sheenColorMap,j=Ee&&!!_.sheenRoughnessMap,Q=!!_.specularMap,dt=!!_.specularColorMap,At=!!_.specularIntensityMap,N=Nt&&!!_.transmissionMap,K=Nt&&!!_.thicknessMap,at=!!_.gradientMap,ht=!!_.alphaMap,xt=_.alphaTest>0,yt=!!_.alphaHash,Ut=!!_.extensions,ot=Gn;_.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Ht=$t?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Lt={shaderID:F,shaderType:_.type,shaderName:_.name,vertexShader:lt,fragmentShader:G,defines:_.defines,customVertexShaderID:nt,customFragmentShaderID:it,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:Gt,batchingColor:Gt&&L._colorsTexture!==null,instancing:vt,instancingColor:vt&&L.instanceColor!==null,instancingMorph:vt&&L.morphTexture!==null,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Et,matcap:Zt,envMap:se,envMapMode:se&&P.mapping,envMapPMREM:$t,envMapMaxLod:$t?Ht.length-1:null,envMapSize:$t?Ht[0].width:null,aoMap:Ie,lightMap:xe,bumpMap:ln,normalMap:ue,displacementMap:vn,emissiveMap:Pe,normalMapObjectSpace:ue&&_.normalMapType===dh,normalMapTangentSpace:ue&&_.normalMapType===ro,packedNormalMap:ue&&_.normalMapType===ro&&Vm(_.normalMap.format),metalnessMap:tn,roughnessMap:cn,anisotropy:hn,anisotropyMap:Bt,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:un,diffuseRoughnessMap:rt,dispersion:de,retroreflection:fe,iridescence:ft,iridescenceMap:et,iridescenceThicknessMap:ut,sheen:Ee,sheenColorMap:pt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:dt,specularIntensityMap:At,transmission:Nt,transmissionMap:N,thicknessMap:K,gradientMap:at,opaque:_.transparent===!1&&_.blending===ls&&_.alphaToCoverage===!1,alphaMap:ht,alphaTest:xt,alphaHash:yt,combine:_.combine,mapUv:Et&&g(_.map.channel),aoMapUv:Ie&&g(_.aoMap.channel),lightMapUv:xe&&g(_.lightMap.channel),bumpMapUv:ln&&g(_.bumpMap.channel),normalMapUv:ue&&g(_.normalMap.channel),displacementMapUv:vn&&g(_.displacementMap.channel),emissiveMapUv:Pe&&g(_.emissiveMap.channel),metalnessMapUv:tn&&g(_.metalnessMap.channel),roughnessMapUv:cn&&g(_.roughnessMap.channel),anisotropyMapUv:Bt&&g(_.anisotropyMap.channel),clearcoatMapUv:R&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&g(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&g(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&g(_.sheenRoughnessMap.channel),specularMapUv:Q&&g(_.specularMap.channel),specularColorMapUv:dt&&g(_.specularColorMap.channel),specularIntensityMapUv:At&&g(_.specularIntensityMap.channel),transmissionMapUv:N&&g(_.transmissionMap.channel),thicknessMapUv:K&&g(_.thicknessMap.channel),alphaMapUv:ht&&g(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ue||hn),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Et||ht),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&ue===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:st,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:H,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Et&&_.map.isVideoTexture===!0&&jt.getTransfer(_.map.colorSpace)===ee,decodeVideoTextureEmissive:Pe&&_.emissiveMap.isVideoTexture===!0&&jt.getTransfer(_.emissiveMap.colorSpace)===ee,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===_n,flipSided:_.side===Ze,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ut&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&_.extensions.multiDraw===!0||Gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(p(S,_),u(S,_)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function u(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let S=d[_.type],C;if(S){let A=Wn[S];C=Th.clone(A.uniforms)}else C=_.uniforms;return C}function y(_,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new Bm(i,S,_,s),c.push(C),h.set(S,C)),C}function v(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:M,acquireProgram:y,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:b}}function Wm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function qh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function o(d,g,m,x,p,u){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:g,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:u},i[t]=M):(M.id=d.id,M.object=d,M.geometry=g,M.material=m,M.materialVariant=a(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=p,M.group=u),t++,M}function l(d,g,m,x,p,u,M){M.reversedDepth===!0&&(p=-p);let y=o(d,g,m,x,p,u);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):e.push(y)}function c(d,g,m,x,p,u){let M=o(d,g,m,x,p,u);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,g){e.length>1&&e.sort(d||qm),n.length>1&&n.sort(g||qh),s.length>1&&s.sort(g||qh)}function f(){for(let d=t,g=i.length;d<g;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Xm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Xh,i.set(n,[a])):s>=r.length?(a=new Xh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ym(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new Vt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function Zm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Jm=0;function $m(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Km(i){let t=new Ym,e=Zm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new le,a=new le;function o(c){let h=0,f=0,d=0,g=0,m=0,x=0,p=0,u=0,M=0,y=0,v=0,w=0,b=0,_=0,S=0,C=0;c.sort($m);for(let L=0,V=c.length;L<V;L++){let D=c[L],k=D.color,I=D.intensity,U=D.distance,P=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===gi?P=D.shadow.map.texture:P=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*I,f+=k.g*I,d+=k.b*I;else if(D.isSunLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let z=D.shadow,Y=e.get(D);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[m]=Y,n.sunShadowMap[m]=P;let tt=z.getViewportCount();for(let H=0;H<tt;H++)n.sunShadowMatrix[x+H]=z.getMatrix(H),n.sunShadowCascade[x+H]=z._cascadeData[H];x+=tt,m++}n.sun[g]=F,g++}else if(D.isDirectionalLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let z=D.shadow,Y=e.get(D);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=P,n.directionalShadowMatrix[p]=D.shadow.matrix,w++}n.directional[p]=F,p++}else if(D.isSpotLight){let F=t.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(k).multiplyScalar(I),F.distance=U,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,n.spot[M]=F;let z=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,z.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[M]=z.matrix,D.castShadow){let Y=e.get(D);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,n.spotShadow[M]=Y,n.spotShadowMap[M]=P,_++}M++}else if(D.isRectAreaLight){let F=t.get(D);F.color.copy(k).multiplyScalar(I),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=F,y++}else if(D.isPointLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){let z=D.shadow,Y=e.get(D);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,Y.shadowCameraNear=z.camera.near,Y.shadowCameraFar=z.camera.far,n.pointShadow[u]=Y,n.pointShadowMap[u]=P,n.pointShadowMatrix[u]=D.shadow.matrix,b++}n.point[u]=F,u++}else if(D.isHemisphereLight){let F=t.get(D);F.skyColor.copy(D.color).multiplyScalar(I),F.groundColor.copy(D.groundColor).multiplyScalar(I),n.hemi[v]=F,v++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let A=n.hash;(A.sunLength!==g||A.directionalLength!==p||A.pointLength!==u||A.spotLength!==M||A.rectAreaLength!==y||A.hemiLength!==v||A.numSunShadows!==m||A.numDirectionalShadows!==w||A.numPointShadows!==b||A.numSpotShadows!==_||A.numSpotMaps!==S)&&(n.sun.length=g,n.directional.length=p,n.spot.length=M,n.rectArea.length=y,n.point.length=u,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,A.sunLength=g,A.directionalLength=p,A.pointLength=u,A.spotLength=M,A.rectAreaLength=y,A.hemiLength=v,A.numSunShadows=m,A.numDirectionalShadows=w,A.numPointShadows=b,A.numSpotShadows=_,A.numSpotMaps=S,n.version=Jm++)}function l(c,h){let f=0,d=0,g=0,m=0,x=0,p=0,u=h.matrixWorldInverse;for(let M=0,y=c.length;M<y;M++){let v=c[M];if(v.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(u),f++}else if(v.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(u),d++}else if(v.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(u),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(u),m++}else if(v.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(u),a.identity(),r.copy(v.matrixWorld),r.premultiply(u),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let w=n.point[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(u),g++}else if(v.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(u),p++}}}return{setup:o,setupView:l,state:n}}function Yh(i){let t=new Km(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yh(i),t.set(s,[o])):r>=a.length?(o=new Yh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Qm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tg=`uniform sampler2D shadow_pass;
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
}`,eg=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],ng=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Zh=new le,tr=new Z,Ol=new Z;function ig(i,t,e){let n=new hi,s=new Xt,r=new Xt,a=new ne,o=new sa,l=new ra,c={},h=e.maxTextureSize,f={[Bn]:Ze,[Ze]:Bn,[_n]:_n},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Qm,fragmentShader:tg}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let m=new je;m.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ke(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let u=this.type;this.render=function(b,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===qc&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vs);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Pi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let D=u!==this.type;D&&_.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(I=>I.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,I=b.length;k<I;k++){let U=b[k],P=U.shadow;if(P===void 0){zt("WebGLShadowMap:",U,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let F=P.getFrameExtents();s.multiply(F),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,P.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=z,P.map===null||D===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===os){if(U.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new sn(s.x,s.y,{format:gi,type:In,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),P.map.texture.name=U.name+".shadowMap",P.map.depthTexture=new Qn(s.x,s.y,xn),P.map.depthTexture.name=U.name+".shadowMapDepth",P.map.depthTexture.format=On,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=ge,P.map.depthTexture.magFilter=ge}else U.isPointLight?(P.map=new nr(s.x),P.map.depthTexture=new Us(s.x,Cn)):(P.map=new sn(s.x,s.y),P.map.depthTexture=new Qn(s.x,s.y,Cn)),P.map.depthTexture.name=U.name+".shadowMap",P.map.depthTexture.format=On,this.type===Vs?(P.map.depthTexture.compareFunction=z?Sl:Ml,P.map.depthTexture.minFilter=Ye,P.map.depthTexture.magFilter=Ye):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=ge,P.map.depthTexture.magFilter=ge);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let Y=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();U.isPointLight!==!0&&P.updateMatrices(U,S);let tt=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:S.layers;for(let H=0;H<Y;H++){let lt=P.getCamera(H);if(U.isPointLight){let G=P.camera,nt=P.matrix,it=U.distance||G.far;it!==G.far&&(G.far=it,G.updateProjectionMatrix()),tr.setFromMatrixPosition(U.matrixWorld),G.position.copy(tr),Ol.copy(G.position),Ol.add(eg[H]),G.up.copy(ng[H]),G.lookAt(Ol),G.updateMatrixWorld(),nt.makeTranslation(-tr.x,-tr.y,-tr.z),Zh.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Zh,G.coordinateSystem,G.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,H),i.clear();else{H===0&&(i.setRenderTarget(P.map),i.clear());let G=P.getViewport(H);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),V.viewport(a)}n=P.getFrustum(H),v(_,S,lt,U,tt,this.type)}P.isPointLightShadow!==!0&&this.type===os&&M(P,S),P.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(C,A,L)};function M(b,_){let S=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new sn(s.x,s.y,{format:gi,type:In}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,S,d,x,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,S,g,x,null)}function y(b,_,S,C){let A=null,L=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let V=A.uuid,D=_.uuid,k=c[V];k===void 0&&(k={},c[V]=k);let I=k[D];I===void 0&&(I=A.clone(),k[D]=I,_.addEventListener("dispose",w)),A=I}if(A.visible=_.visible,A.wireframe=_.wireframe,C===os?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:f[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let V=i.properties.get(A);V.light=S}return A}function v(b,_,S,C,A,L){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===os)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let k=t.update(b),I=b.material;if(Array.isArray(I)){let U=k.groups;for(let P=0,F=U.length;P<F;P++){let z=U[P],Y=I[z.materialIndex];if(Y&&Y.visible){let tt=y(b,Y,C,L);b.onBeforeShadow(i,b,_,S,k,tt,z),i.renderBufferDirect(S,null,k,tt,b,z),b.onAfterShadow(i,b,_,S,k,tt,z)}}}else if(I.visible){let U=y(b,I,C,L);b.onBeforeShadow(i,b,_,S,k,U,null),i.renderBufferDirect(S,null,k,U,b,null),b.onAfterShadow(i,b,_,S,k,U,null)}}let D=b.children;for(let k=0,I=D.length;k<I;k++)v(D[k],_,S,C,A,L)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let C=c[S],A=b.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function sg(i,t){function e(){let N=!1,K=new ne,at=null,ht=new ne(0,0,0,0);return{setMask:function(xt){at!==xt&&!N&&(i.colorMask(xt,xt,xt,xt),at=xt)},setLocked:function(xt){N=xt},setClear:function(xt,yt,Ut,ot,Ht){Ht===!0&&(xt*=ot,yt*=ot,Ut*=ot),K.set(xt,yt,Ut,ot),ht.equals(K)===!1&&(i.clearColor(xt,yt,Ut,ot),ht.copy(K))},reset:function(){N=!1,at=null,ht.set(-1,0,0,0)}}}function n(){let N=!1,K=!1,at=null,ht=null,xt=null;return{setReversed:function(yt){if(K!==yt){let Ut=t.get("EXT_clip_control");yt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),K=yt;let ot=xt;xt=null,this.setClear(ot)}},getReversed:function(){return K},setTest:function(yt){yt?st(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(yt){at!==yt&&!N&&(i.depthMask(yt),at=yt)},setFunc:function(yt){if(K&&(yt=bh[yt]),ht!==yt){switch(yt){case Gr:i.depthFunc(i.NEVER);break;case Vr:i.depthFunc(i.ALWAYS);break;case Hr:i.depthFunc(i.LESS);break;case Qi:i.depthFunc(i.LEQUAL);break;case Wr:i.depthFunc(i.EQUAL);break;case qr:i.depthFunc(i.GEQUAL);break;case Xr:i.depthFunc(i.GREATER);break;case Yr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=yt}},setLocked:function(yt){N=yt},setClear:function(yt){xt!==yt&&(xt=yt,K&&(yt=1-yt),i.clearDepth(yt))},reset:function(){N=!1,at=null,ht=null,xt=null,K=!1}}}function s(){let N=!1,K=null,at=null,ht=null,xt=null,yt=null,Ut=null,ot=null,Ht=null;return{setTest:function(Lt){N||(Lt?st(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(Lt){K!==Lt&&!N&&(i.stencilMask(Lt),K=Lt)},setFunc:function(Lt,Mt,Wt){(at!==Lt||ht!==Mt||xt!==Wt)&&(i.stencilFunc(Lt,Mt,Wt),at=Lt,ht=Mt,xt=Wt)},setOp:function(Lt,Mt,Wt){(yt!==Lt||Ut!==Mt||ot!==Wt)&&(i.stencilOp(Lt,Mt,Wt),yt=Lt,Ut=Mt,ot=Wt)},setLocked:function(Lt){N=Lt},setClear:function(Lt){Ht!==Lt&&(i.clearStencil(Lt),Ht=Lt)},reset:function(){N=!1,K=null,at=null,ht=null,xt=null,yt=null,Ut=null,ot=null,Ht=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},g=new WeakMap,m=[],x=null,p=!1,u=null,M=null,y=null,v=null,w=null,b=null,_=null,S=new Vt(0,0,0),C=0,A=!1,L=null,V=null,D=null,k=null,I=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,F=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),P=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),P=F>=2);let Y=null,tt={},H=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),G=new ne().fromArray(H),nt=new ne().fromArray(lt);function it(N,K,at,ht){let xt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(N,yt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<at;Ut++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(K+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return yt}let ct={};ct[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(Qi),ue(!1),vn(tl),st(i.CULL_FACE),xe(Pi);function st(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function vt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Gt(N,K){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===K&&d[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),d[i.DRAW_FRAMEBUFFER]=K,d[i.READ_FRAMEBUFFER]=K,!0):d[N]===K?!1:(i.bindFramebuffer(N,K),d[N]=K,!0)}function Et(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function Zt(N,K){let at=m,ht=!1;if(N){at=g.get(K),at===void 0&&(at=[],g.set(K,at));let xt=N.textures;if(at.length!==xt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Ut=xt.length;yt<Ut;yt++)at[yt]=i.COLOR_ATTACHMENT0+yt;at.length=xt.length,ht=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ht=!0);ht&&i.drawBuffers(at)}function se(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let $t={[Li]:i.FUNC_ADD,[Xc]:i.FUNC_SUBTRACT,[Yc]:i.FUNC_REVERSE_SUBTRACT};$t[Zc]=i.MIN,$t[Jc]=i.MAX;let Ie={[$c]:i.ZERO,[Ma]:i.ONE,[Kc]:i.SRC_COLOR,[sl]:i.SRC_ALPHA,[ih]:i.SRC_ALPHA_SATURATE,[eh]:i.DST_COLOR,[Qc]:i.DST_ALPHA,[jc]:i.ONE_MINUS_SRC_COLOR,[Hs]:i.ONE_MINUS_SRC_ALPHA,[nh]:i.ONE_MINUS_DST_COLOR,[th]:i.ONE_MINUS_DST_ALPHA,[sh]:i.CONSTANT_COLOR,[rh]:i.ONE_MINUS_CONSTANT_COLOR,[ah]:i.CONSTANT_ALPHA,[oh]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(N,K,at,ht,xt,yt,Ut,ot,Ht,Lt){if(N===Pi){p===!0&&(vt(i.BLEND),p=!1);return}if(p===!1&&(st(i.BLEND),p=!0),N!==ya){if(N!==u||Lt!==A){if((M!==Li||w!==Li)&&(i.blendEquation(i.FUNC_ADD),M=Li,w=Li),Lt)switch(N){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case el:i.blendFunc(i.ONE,i.ONE);break;case nl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case il:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",N);break}else switch(N){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case el:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nl:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case il:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",N);break}y=null,v=null,b=null,_=null,S.set(0,0,0),C=0,u=N,A=Lt}return}xt=xt||K,yt=yt||at,Ut=Ut||ht,(K!==M||xt!==w)&&(i.blendEquationSeparate($t[K],$t[xt]),M=K,w=xt),(at!==y||ht!==v||yt!==b||Ut!==_)&&(i.blendFuncSeparate(Ie[at],Ie[ht],Ie[yt],Ie[Ut]),y=at,v=ht,b=yt,_=Ut),(ot.equals(S)===!1||Ht!==C)&&(i.blendColor(ot.r,ot.g,ot.b,Ht),S.copy(ot),C=Ht),u=N,A=!1}function ln(N,K){N.side===_n?vt(i.CULL_FACE):st(i.CULL_FACE);let at=N.side===Ze;K&&(at=!at),ue(at),N.blending===ls&&N.transparent===!1?xe(Pi):xe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ht=N.stencilWrite;o.setTest(ht),ht&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),tn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(N){L!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),L=N)}function vn(N){N!==Hc?(st(i.CULL_FACE),N!==V&&(N===tl?i.cullFace(i.BACK):N===Wc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),V=N}function Pe(N){N!==D&&(P&&i.lineWidth(N),D=N)}function tn(N,K,at){N?(st(i.POLYGON_OFFSET_FILL),(k!==K||I!==at)&&(k=K,I=at,a.getReversed()&&(K=-K,at=-at),i.polygonOffset(K,at))):vt(i.POLYGON_OFFSET_FILL)}function cn(N){N?st(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function hn(N){N===void 0&&(N=i.TEXTURE0+U-1),Y!==N&&(i.activeTexture(N),Y=N)}function B(N,K,at){at===void 0&&(Y===null?at=i.TEXTURE0+U-1:at=Y);let ht=tt[at];ht===void 0&&(ht={type:void 0,texture:void 0},tt[at]=ht),(ht.type!==N||ht.texture!==K)&&(Y!==at&&(i.activeTexture(at),Y=at),i.bindTexture(N,K||ct[N]),ht.type=N,ht.texture=K)}function un(){let N=tt[Y];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function de(){try{i.compressedTexImage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function ft(){try{i.texSubImage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function R(){try{i.texStorage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function E(){try{i.texStorage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function W(){try{i.texImage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function rt(){try{i.texImage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function et(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function ut(N,K){f[N]!==K&&(i.pixelStorei(N,K),f[N]=K)}function pt(N){G.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),G.copy(N))}function j(N){nt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),nt.copy(N))}function Q(N,K){let at=c.get(K);at===void 0&&(at=new WeakMap,c.set(K,at));let ht=at.get(N);ht===void 0&&(ht=i.getUniformBlockIndex(K,N.name),i.uniformBlockBinding(K,ht,ht),at.set(N,ht))}function dt(N,K,at){let xt=c.get(K).get(N);l[xt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,at),l[xt]=at)}function At(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Y=null,tt={},d={},l={},g=new WeakMap,m=[],x=null,p=!1,u=null,M=null,y=null,v=null,w=null,b=null,_=null,S=new Vt(0,0,0),C=0,A=!1,L=null,V=null,D=null,k=null,I=null,G.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:vt,bindFramebuffer:Gt,getBoundFramebuffer:Et,drawBuffers:Zt,useProgram:se,setBlending:xe,setMaterial:ln,setFlipSided:ue,setCullFace:vn,setLineWidth:Pe,setPolygonOffset:tn,setScissorTest:cn,activeTexture:hn,bindTexture:B,unbindTexture:un,compressedTexImage2D:de,compressedTexImage3D:fe,texImage2D:W,texImage3D:rt,pixelStorei:ut,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:dt,texStorage2D:R,texStorage3D:E,texSubImage2D:ft,texSubImage3D:Ee,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Bt,scissor:pt,viewport:j,reset:At}}function rg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,h=new WeakMap,f=new Set,d,g=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(R,E){return p?new OffscreenCanvas(R,E):Rs("canvas")}function M(R,E,W){let rt=1,et=Bt(R);if((et.width>W||et.height>W)&&(rt=W/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ut=Math.floor(rt*et.width),pt=Math.floor(rt*et.height);d===void 0&&(d=u(ut,pt));let j=E?u(ut,pt):d;return j.width=ut,j.height=pt,j.getContext("2d").drawImage(R,0,0,ut,pt),zt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ut+"x"+pt+")."),j}else return"data"in R&&zt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function y(R){return R.type===xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function v(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,E,W,rt,et,ut=!1){if(R!==null){if(i[R]!==void 0)return i[R];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pt;rt&&(pt=t.get("EXT_texture_norm16"),pt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&pt&&(j=pt.R16_EXT),W===i.SHORT&&pt&&(j=pt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),E===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&pt&&(j=pt.RG16_EXT),W===i.SHORT&&pt&&(j=pt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_SHORT&&pt&&(j=pt.RGB16_EXT),W===i.SHORT&&pt&&(j=pt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),E===i.RGBA){let Q=ut?As:jt.getTransfer(et);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=Q===ee?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&pt&&(j=pt.RGBA16_EXT),W===i.SHORT&&pt&&(j=pt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(R,E){let W;return R?E===null||E===Cn||E===Di?W=i.DEPTH24_STENCIL8:E===xn?W=i.DEPTH32F_STENCIL8:E===cs&&(W=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Cn||E===Di?W=i.DEPTH_COMPONENT24:E===xn?W=i.DEPTH_COMPONENT32F:E===cs&&(W=i.DEPTH_COMPONENT16),W}function S(R,E){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==ge&&R.minFilter!==Ye?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function C(R){let E=new WeakRef(R);n.get(R).__ref=E,m.add(E),x.register(R,E,E)}function A(R){let E=n.get(R).__ref;E!==void 0&&(m.delete(E),x.unregister(E))}function L(R){D(R.target)}function V(R){k(R.target)}function D(R){R.removeEventListener("dispose",L),A(R),U(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function k(R){R.removeEventListener("dispose",V),A(R),F(R)}function I(){for(let R of m){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?k(E):D(E))}m.clear(),f.clear()}function U(R){let E=n.get(R);if(E.__webglInit===void 0)return;let W=R.source,rt=g.get(W);if(rt){let et=rt[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&P(R),Object.keys(rt).length===0&&g.delete(W)}n.remove(R)}function P(R){let E=n.get(R);i.deleteTexture(E.__webglTexture);let W=R.source,rt=g.get(W);delete rt[E.__cacheKey],a.memory.textures--}function F(R){let E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&D(W),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let ut=0;ut<E.__webglFramebuffer[et].length;ut++)i.deleteFramebuffer(E.__webglFramebuffer[et][ut]);else i.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)i.deleteFramebuffer(E.__webglFramebuffer[et]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let rt=R.textures;for(let et=0,ut=rt.length;et<ut;et++){let pt=n.get(rt[et]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(rt[et])}n.remove(R)}let z=0;function Y(){z=0}function tt(){return z}function H(R){z=R}function lt(){let R=z;return R>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,R}function G(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function nt(R,E){let W=n.get(R);if(R.isVideoTexture&&Ee(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let rt=R.image;if(rt===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(W,R,E);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function it(R,E){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){xe(W,R,E);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function ct(R,E){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){xe(W,R,E);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function st(R,E){let W=n.get(R);if(R.version>0&&W.__version!==R.version){ln(W,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let vt={[oi]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[Zr]:i.MIRRORED_REPEAT},Gt={[ge]:i.NEAREST,[Sa]:i.NEAREST_MIPMAP_NEAREST,[fl]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[hh]:i.LINEAR_MIPMAP_NEAREST,[Rn]:i.LINEAR_MIPMAP_LINEAR},Et={[ph]:i.NEVER,[bl]:i.ALWAYS,[mh]:i.LESS,[Ml]:i.LEQUAL,[gh]:i.EQUAL,[Sl]:i.GEQUAL,[_h]:i.GREATER,[xh]:i.NOTEQUAL};function Zt(R,E){let W=E.magFilter,rt=E.minFilter;if(E.type===xn&&E.format!==On&&E.format!==Vn&&t.has("OES_texture_float_linear")===!1&&((W!==ge||rt!==ge&&rt!==Sa)&&pn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=ge,rt=rt!==ge&&rt!==Ye&&E.mipmaps.length>0?Sa:ge),i.texParameteri(R,i.TEXTURE_WRAP_S,vt[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,vt[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,vt[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Gt[W]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Gt[rt]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Et[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ge||E.minFilter!==fl&&E.minFilter!==Rn||E.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function se(R,E){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",L),C(E));let rt=E.source,et=g.get(rt);et===void 0&&(et={},g.set(rt,et));let ut=G(E);if(ut!==R.__cacheKey){et[ut]===void 0&&(et[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),et[ut].usedTimes++;let pt=et[R.__cacheKey];pt!==void 0&&(et[R.__cacheKey].usedTimes--,pt.usedTimes===0&&P(E)),R.__cacheKey=ut,R.__webglTexture=et[ut].texture}return W}function $t(R,E,W){return Math.floor(Math.floor(R/W)/E)}function Ie(R,E,W,rt){let ut=R.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,rt,E.data);else{ut.sort((At,N)=>At.start-N.start);let pt=0;for(let At=1;At<ut.length;At++){let N=ut[pt],K=ut[At],at=N.start+N.count,ht=$t(K.start,E.width,4),xt=$t(N.start,E.width,4);K.start<=at+1&&ht===xt&&$t(K.start+K.count-1,E.width,4)===ht?N.count=Math.max(N.count,K.start+K.count-N.start):(++pt,ut[pt]=K)}ut.length=pt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let At=0,N=ut.length;At<N;At++){let K=ut[At],at=Math.floor(K.start/4),ht=Math.ceil(K.count/4),xt=at%E.width,yt=Math.floor(at/E.width),Ut=ht,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,xt,yt,Ut,ot,W,rt,E.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function xe(R,E,W){let rt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(rt=i.TEXTURE_3D);let et=se(R,E),ut=E.source;e.bindTexture(rt,R.__webglTexture,i.TEXTURE0+W);let pt=n.get(ut);if(ut.version!==pt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ot=jt.getPrimaries(jt.workingColorSpace),Ht=E.colorSpace===Ln?null:jt.getPrimaries(E.colorSpace),Lt=E.colorSpace===Ln||ot===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=M(E.image,!1,s.maxTextureSize);Q=Nt(E,Q);let dt=r.convert(E.format,E.colorSpace),At=r.convert(E.type),N=b(E.internalFormat,dt,At,E.normalized,E.colorSpace,E.isVideoTexture);Zt(rt,E);let K,at=E.mipmaps,ht=E.isVideoTexture!==!0,xt=pt.__version===void 0||et===!0,yt=ut.dataReady,Ut=S(E,Q);if(E.isDepthTexture)N=_(E.format===Vn,E.type),xt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,N,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,dt,At,null));else if(E.isDataTexture)if(at.length>0){ht&&xt&&e.texStorage2D(i.TEXTURE_2D,Ut,N,at[0].width,at[0].height);for(let ot=0,Ht=at.length;ot<Ht;ot++)K=at[ot],ht?yt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,K.width,K.height,dt,At,K.data):e.texImage2D(i.TEXTURE_2D,ot,N,K.width,K.height,0,dt,At,K.data);E.generateMipmaps=!1}else ht?(xt&&e.texStorage2D(i.TEXTURE_2D,Ut,N,Q.width,Q.height),yt&&Ie(E,Q,dt,At)):e.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,dt,At,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ht&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,N,at[0].width,at[0].height,Q.depth);for(let ot=0,Ht=at.length;ot<Ht;ot++)if(K=at[ot],E.format!==Pn)if(dt!==null)if(ht){if(yt)if(E.layerUpdates.size>0){let Lt=Il(K.width,K.height,E.format,E.type);for(let Mt of E.layerUpdates){let Wt=K.data.subarray(Mt*Lt/K.data.BYTES_PER_ELEMENT,(Mt+1)*Lt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Mt,K.width,K.height,1,dt,Wt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,Q.depth,dt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,N,K.width,K.height,Q.depth,0,K.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,Q.depth,dt,At,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,N,K.width,K.height,Q.depth,0,dt,At,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ht&&xt&&e.texStorage2D(i.TEXTURE_2D,Ut,N,at[0].width,at[0].height);for(let ot=0,Ht=at.length;ot<Ht;ot++)K=at[ot],E.format!==Pn?dt!==null?ht?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,K.width,K.height,dt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,N,K.width,K.height,0,K.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?yt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,K.width,K.height,dt,At,K.data):e.texImage2D(i.TEXTURE_2D,ot,N,K.width,K.height,0,dt,At,K.data)}else if(E.isDataArrayTexture)if(ht){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,N,Q.width,Q.height,Q.depth),yt)if(E.layerUpdates.size>0){let ot=Il(Q.width,Q.height,E.format,E.type);for(let Ht of E.layerUpdates){let Lt=Q.data.subarray(Ht*ot/Q.data.BYTES_PER_ELEMENT,(Ht+1)*ot/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,Q.width,Q.height,1,dt,At,Lt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,At,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,Q.width,Q.height,Q.depth,0,dt,At,Q.data);else if(E.isData3DTexture)ht?(xt&&e.texStorage3D(i.TEXTURE_3D,Ut,N,Q.width,Q.height,Q.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,At,Q.data)):e.texImage3D(i.TEXTURE_3D,0,N,Q.width,Q.height,Q.depth,0,dt,At,Q.data);else if(E.isFramebufferTexture){if(xt)if(ht)e.texStorage2D(i.TEXTURE_2D,Ut,N,Q.width,Q.height);else{let ot=Q.width,Ht=Q.height;for(let Lt=0;Lt<Ut;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,N,ot,Ht,0,dt,At,null),ot>>=1,Ht>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ot){ot.appendChild(Q),f.add(E),ot.onpaint=Wt=>{let Me=Wt.changedElements;for(let yn of f)Me.includes(yn.image)&&(yn.needsUpdate=!0)},ot.requestPaint();return}let Ht;try{Ht=ot.getElementImageDefaultSize(Q)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;ot.requestPaint();return}let Lt=Math.ceil(Ht.width),Mt=Math.ceil(Ht.height);if(Lt===0||Mt===0)return;(xt||R.__width!==Lt||R.__height!==Mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Lt,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Lt,R.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Lt,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(ht&&xt){let ot=Bt(at[0]);e.texStorage2D(i.TEXTURE_2D,Ut,N,ot.width,ot.height)}for(let ot=0,Ht=at.length;ot<Ht;ot++)K=at[ot],ht?yt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,dt,At,K):e.texImage2D(i.TEXTURE_2D,ot,N,dt,At,K);E.generateMipmaps=!1}else if(ht){if(xt){let ot=Bt(Q);e.texStorage2D(i.TEXTURE_2D,Ut,N,ot.width,ot.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,At,Q)}else e.texImage2D(i.TEXTURE_2D,0,N,dt,At,Q);y(E)&&E.mipmapsAutoUpdate===!0&&v(rt),pt.__version=ut.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function ln(R,E,W){if(E.image.length!==6)return;let rt=se(R,E),et=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let ut=n.get(et);if(et.version!==ut.__version||rt===!0){e.activeTexture(i.TEXTURE0+W);let pt=jt.getPrimaries(jt.workingColorSpace),j=E.colorSpace===Ln?null:jt.getPrimaries(E.colorSpace),Q=E.colorSpace===Ln||pt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let dt=E.isCompressedTexture||E.image[0].isCompressedTexture,At=E.image[0]&&E.image[0].isDataTexture,N=[];for(let Mt=0;Mt<6;Mt++)!dt&&!At?N[Mt]=M(E.image[Mt],!0,s.maxCubemapSize):N[Mt]=At?E.image[Mt].image:E.image[Mt],N[Mt]=Nt(E,N[Mt]);let K=N[0],at=r.convert(E.format,E.colorSpace),ht=r.convert(E.type),xt=b(E.internalFormat,at,ht,E.normalized,E.colorSpace),yt=E.isVideoTexture!==!0,Ut=ut.__version===void 0||rt===!0,ot=et.dataReady,Ht=S(E,K);Zt(i.TEXTURE_CUBE_MAP,E);let Lt;if(E.isDepthTexture){if(xt=_(E.format===Vn,E.type),Ut)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,K.width,K.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,K.width,K.height,0,at,ht,null)}else if(dt){yt&&Ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,xt,K.width,K.height);for(let Mt=0;Mt<6;Mt++){Lt=N[Mt].mipmaps;for(let Wt=0;Wt<Lt.length;Wt++){let Me=Lt[Wt];E.format!==Pn?at!==null?yt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Wt,0,0,Me.width,Me.height,at,Me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Wt,xt,Me.width,Me.height,0,Me.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Wt,0,0,Me.width,Me.height,at,ht,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Wt,xt,Me.width,Me.height,0,at,ht,Me.data)}}}else{if(Lt=E.mipmaps,yt&&Ut){Lt.length>0&&Ht++;let Mt=Bt(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,xt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(At){yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,N[Mt].width,N[Mt].height,at,ht,N[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,N[Mt].width,N[Mt].height,0,at,ht,N[Mt].data);for(let Wt=0;Wt<Lt.length;Wt++){let yn=Lt[Wt].image[Mt].image;yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Wt+1,0,0,yn.width,yn.height,at,ht,yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Wt+1,xt,yn.width,yn.height,0,at,ht,yn.data)}}else{yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,at,ht,N[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,at,ht,N[Mt]);for(let Wt=0;Wt<Lt.length;Wt++){let Me=Lt[Wt];yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Wt+1,0,0,at,ht,Me.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Wt+1,xt,at,ht,Me.image[Mt])}}}y(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ut.__version=et.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function ue(R,E,W,rt,et,ut){let pt=r.convert(W.format,W.colorSpace),j=r.convert(W.type),Q=b(W.internalFormat,pt,j,W.normalized,W.colorSpace),dt=n.get(E),At=n.get(W);if(At.__renderTarget=E,!dt.__hasExternalTextures){let N=Math.max(1,E.width>>ut),K=Math.max(1,E.height>>ut);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ut,Q,N,K,E.depth,0,pt,j,null):e.texImage2D(et,ut,Q,N,K,0,pt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ft(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,et,At.__webglTexture,0,fe(E)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,et,At.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vn(R,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){let rt=E.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,ut=_(E.stencilBuffer,et),pt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(E),ut,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(E),ut,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ut,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,R)}else{let rt=E.textures;for(let et=0;et<rt.length;et++){let ut=rt[et],pt=r.convert(ut.format,ut.colorSpace),j=r.convert(ut.type),Q=b(ut.internalFormat,pt,j,ut.normalized,ut.colorSpace);ft(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(E),Q,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(E),Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(R,E,W){let rt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(E.depthTexture);et.__renderTarget=E;let ut=rt?E.depthTexture.image[0]:E.depthTexture.image;(!et.__webglTexture||ut.width!==E.width||ut.height!==E.height)&&(ut.width=E.width,ut.height=E.height,E.depthTexture.needsUpdate=!0),rt?st(E.depthTexture,0):nt(E.depthTexture,0);let pt=et.__webglTexture,j=fe(E),Q=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,dt=E.depthTexture.format===Vn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===On)ft(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,Q,pt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,dt,Q,pt,0);else if(E.depthTexture.format===Vn)ft(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,Q,pt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,dt,Q,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tn(R){let E=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let rt=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),rt){let et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=rt}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let rt=0;rt<6;rt++)Pe(E.__webglFramebuffer[rt],R,rt);else R.texture.mipmaps.length>0?Pe(E.__webglFramebuffer[0],R,0):Pe(E.__webglFramebuffer,R,0);else if(W){E.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[rt]),E.__webglDepthbuffer[rt]===void 0)E.__webglDepthbuffer[rt]=i.createRenderbuffer(),vn(E.__webglDepthbuffer[rt],R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ut)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),vn(E.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function cn(R,E,W){let rt=n.get(R);E!==void 0&&ue(rt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&tn(R)}function hn(R){let E=R.texture,W=n.get(R),rt=n.get(E);R.addEventListener("dispose",V),C(R);let et=R.textures,ut=R.isWebGLCubeRenderTarget===!0,pt=et.length>1;if(pt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=E.version,a.memory.textures++),ut){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let Q=0;Q<E.mipmaps.length;Q++)W.__webglFramebuffer[j][Q]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(pt)for(let j=0,Q=et.length;j<Q;j++){let dt=n.get(et[j]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ft(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let Q=et[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let dt=r.convert(Q.format,Q.colorSpace),At=r.convert(Q.type),N=b(Q.internalFormat,dt,At,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),K=fe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,N,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),vn(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)ue(W.__webglFramebuffer[j][Q],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else ue(W.__webglFramebuffer[j],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);y(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let j=0,Q=et.length;j<Q;j++){let dt=et[j],At=n.get(dt),N=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,At.__webglTexture),Zt(N,dt),ue(W.__webglFramebuffer,R,dt,i.COLOR_ATTACHMENT0+j,N,0),y(dt)&&v(N)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,rt.__webglTexture),Zt(j,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)ue(W.__webglFramebuffer[Q],R,E,i.COLOR_ATTACHMENT0,j,Q);else ue(W.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,j,0);y(E)?v(j):E.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&tn(R)}function B(R){let E=R.textures;for(let W=0,rt=E.length;W<rt;W++){let et=E[W];if(y(et)&&et.mipmapsAutoUpdate===!0){let ut=w(R),pt=n.get(et).__webglTexture;e.bindTexture(ut,pt),v(ut),e.unbindTexture()}}}let un=[];function de(R){if(R.samples>0){if(ft(R)===!1){let E=R.textures,W=R.width,rt=R.height,et=i.COLOR_BUFFER_BIT,ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(R),j=E.length>1;if(j)for(let dt=0;dt<E.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<E.length;dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let At=n.get(E[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,At,0)}i.blitFramebuffer(0,0,W,rt,0,0,W,rt,et,i.NEAREST),l===!0&&(un.length=0,un.push(i.COLOR_ATTACHMENT0+dt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&un.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,un))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let dt=0;dt<E.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let At=n.get(E[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,At,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function fe(R){return Math.min(s.maxSamples,R.samples)}function ft(R){let E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ee(R){let E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function Nt(R,E){let W=R.colorSpace,rt=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==ws&&W!==Ln&&(jt.getTransfer(W)===ee?(rt!==Pn||et!==Qe)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",W)),E}function Bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=Y,this.getTextureUnits=tt,this.setTextureUnits=H,this.setTexture2D=nt,this.setTexture2DArray=it,this.setTexture3D=ct,this.setTextureCube=st,this.rebindTextures=cn,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=tn,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ft,this.dispose=I}function ag(i,t){function e(n,s=Ln){let r,a=jt.getTransfer(s);if(n===Qe)return i.UNSIGNED_BYTE;if(n===Ea)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ta)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_l)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pl)return i.BYTE;if(n===ml)return i.SHORT;if(n===cs)return i.UNSIGNED_SHORT;if(n===ba)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===xl)return i.ALPHA;if(n===vl)return i.RGB;if(n===Pn)return i.RGBA;if(n===On)return i.DEPTH_COMPONENT;if(n===Vn)return i.DEPTH_STENCIL;if(n===yl)return i.RED;if(n===wa)return i.RED_INTEGER;if(n===gi)return i.RG;if(n===Aa)return i.RG_INTEGER;if(n===Ra)return i.RGBA_INTEGER;if(n===Ys||n===Zs||n===Js||n===$s)if(a===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ys)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ys)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ca||n===Ia||n===Pa||n===La)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ks||n===za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Da||n===Na)return a===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ua)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fa)return r.COMPRESSED_R11_EAC;if(n===Oa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ks)return r.COMPRESSED_RG11_EAC;if(n===za)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ka||n===Ba||n===Ga||n===Va||n===Ha||n===Wa||n===qa||n===Xa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ka)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ba)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Va)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ha)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ya)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ja)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$a)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ka)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ja)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===to||n===eo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qa)return a===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===to)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===no||n===io||n===js||n===so)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===no)return r.COMPRESSED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===js)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===so)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Di?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var og=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lg=`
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

}`,ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gn({vertexShader:og,fragmentShader:lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xl=class extends zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,g=null,m=null,x=typeof XRWebGLBinding<"u",p=new ql,u={},M=e.getContextAttributes(),y=null,v=null,w=[],b=[],_=new Xt,S=null,C=null,A=new Xe;A.viewport=new ne;let L=new Xe;L.viewport=new ne;let V=[A,L],D=new xa,k=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let nt=w[G];return nt===void 0&&(nt=new is,w[G]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(G){let nt=w[G];return nt===void 0&&(nt=new is,w[G]=nt),nt.getGripSpace()},this.getHand=function(G){let nt=w[G];return nt===void 0&&(nt=new is,w[G]=nt),nt.getHandSpace()};function U(G){let nt=b.indexOf(G.inputSource);if(nt===-1)return;let it=w[nt];it!==void 0&&(it.update(G.inputSource,G.frame,c||a),it.dispatchEvent({type:G.type,data:G.inputSource}))}function P(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",F);for(let G=0;G<w.length;G++){let nt=b[G];nt!==null&&(b[G]=null,w[G].disconnect(nt))}k=null,I=null,p.reset();for(let G in u)delete u[G];if(t.setRenderTarget(y),g=null,d=null,f=null,s=null,v=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),C!==null){let G=C.camera;G.fov=C.fov,G.zoom=C.zoom,G.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",P),s.addEventListener("inputsourceschange",F),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,ct=null,st=null;M.depth&&(st=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=M.stencil?Vn:On,ct=M.stencil?Di:Cn);let vt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new sn(d.textureWidth,d.textureHeight,{format:Pn,type:Qe,depthTexture:new Qn(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let it={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),v=new sn(g.framebufferWidth,g.framebufferHeight,{format:Pn,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function F(G){for(let nt=0;nt<G.removed.length;nt++){let it=G.removed[nt],ct=b.indexOf(it);ct>=0&&(b[ct]=null,w[ct].disconnect(it))}for(let nt=0;nt<G.added.length;nt++){let it=G.added[nt],ct=b.indexOf(it);if(ct===-1){for(let vt=0;vt<w.length;vt++)if(vt>=b.length){b.push(it),ct=vt;break}else if(b[vt]===null){b[vt]=it,ct=vt;break}if(ct===-1)break}let st=w[ct];st&&st.connect(it)}}function z(G,nt){nt===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(nt.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let nt=G.near,it=G.far;p.texture!==null&&(p.depthNear>0&&(nt=p.depthNear),p.depthFar>0&&(it=p.depthFar)),D.near=L.near=A.near=nt,D.far=L.far=A.far=it,(k!==D.near||I!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,I=D.far),D.layers.mask=G.layers.mask|6,A.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let ct=G.parent,st=D.cameras;z(D,ct);for(let vt=0;vt<st.length;vt++)z(st[vt],ct);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&G.isPerspectiveCamera&&(C={camera:G,fov:G.fov,zoom:G.zoom}),Y(G,D,ct)};function Y(G,nt,it){it===null?G.matrix.copy(nt.matrixWorld):(G.matrix.copy(it.matrixWorld),G.matrix.invert(),G.matrix.multiply(nt.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(nt.projectionMatrix),G.projectionMatrixInverse.copy(nt.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=$r*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=G)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(G){return u[G]};let tt=null;function H(G,nt){if(h=nt.getViewerPose(c||a),m=nt,h!==null){let it=h.views;g!==null&&(t.setRenderTargetFramebuffer(v,g.framebuffer),t.setRenderTarget(v));let ct=!1;it.length!==D.cameras.length&&(D.cameras.length=0,ct=!0);for(let Et=0;Et<it.length;Et++){let Zt=it[Et],se=null;if(g!==null)se=g.getViewport(Zt);else{let Ie=f.getViewSubImage(d,Zt);se=Ie.viewport,Et===0&&(t.setRenderTargetTextures(v,Ie.colorTexture,Ie.depthStencilTexture),t.setRenderTarget(v))}let $t=V[Et];$t===void 0&&($t=new Xe,$t.layers.enable(Et),$t.viewport=new ne,V[Et]=$t),$t.matrix.fromArray(Zt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Zt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(se.x,se.y,se.width,se.height),Et===0&&(D.matrix.copy($t.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ct===!0&&D.cameras.push($t)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Et=f.getDepthInformation(it[0]);Et&&Et.isValid&&Et.texture&&p.init(Et,s.renderState)}if(st&&st.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Et=0;Et<it.length;Et++){let Zt=it[Et].camera;if(Zt){let se=u[Zt];se||(se=new Fs,u[Zt]=se);let $t=f.getCameraImage(Zt);se.sourceTexture=$t}}}}for(let it=0;it<w.length;it++){let ct=b[it],st=w[it];ct!==null&&st!==void 0&&st.update(ct,nt,c||a)}tt&&tt(G,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),m=null}let lt=new Jh;lt.setAnimationLoop(H),this.setAnimationLoop=function(G){tt=G},this.dispose=function(){}}},cg=new le,ru=new kt;ru.set(-1,0,0,0,1,0,0,0,1);function hg(i,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,Al(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,M,y,v){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(p,u):u.isMeshLambertMaterial?(r(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(p,u),f(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(p,u),d(p,u),u.isMeshPhysicalMaterial&&g(p,u,v)):u.isMeshMatcapMaterial?(r(p,u),m(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),x(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,M,y):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Ze&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Ze&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let M=t.get(u),y=M.envMap,v=M.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(cg.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ru),p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,M,y){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*M,p.scale.value=y*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function f(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function d(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function g(p,u,M){p.ior.value=u.ior,u.diffuseRoughness>0&&(p.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ze&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.retroreflectivity>0&&(p.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,u){u.matcap&&(p.matcap.value=u.matcap)}function x(p,u){let M=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ug(i,t,e,n){let s={},r={};function a(M,y){let v=y.program;n.uniformBlockBinding(M,v,s[M.id])}function o(M,y){let v=s[M.id];v===void 0&&(m(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",p));let w=y.program;n.updateUBOMapping(M,w);let b=t.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let y=i.createBuffer(),v=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(M){let y=s[M.id],v=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,_=v.length;b<_;b++){let S=v[b];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)h(S[C],b,C,w);else h(S,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,y,v,w){if(d(M,y,v,w)===!0){let b=M.__offset,_=M.value;if(Array.isArray(_)){let S=0;for(let C=0;C<_.length;C++){let A=_[C],L=x(A,!0);f(A,M.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function f(M,y,v){typeof M=="number"||typeof M=="boolean"?y[v]=M:M.isMatrix3?(y[v]=M.elements[0],y[v+1]=M.elements[1],y[v+2]=M.elements[2],y[v+3]=0,y[v+4]=M.elements[3],y[v+5]=M.elements[4],y[v+6]=M.elements[5],y[v+7]=0,y[v+8]=M.elements[6],y[v+9]=M.elements[7],y[v+10]=M.elements[8],y[v+11]=0):ArrayBuffer.isView(M)?y.set(M.subarray(0,y.length-v),v):M.toArray(y,v)}function d(M,y,v,w){let b=M.value,_=y+"_"+v;if(Array.isArray(b)){w[_]===void 0&&(w[_]=[]);let S=w[_],C=!1;for(let A=0;A<b.length;A++)g(b[A],S,A)===!0&&(C=!0);return C}return g(b,w,_)}function g(M,y,v){if(y[v]===void 0)return typeof M=="number"||typeof M=="boolean"?y[v]=M:ArrayBuffer.isView(M)?y[v]=M.slice():y[v]=M.clone(),!0;{let w=y[v];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return y[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function m(M){let y=M.uniforms,v=0,w=16;for(let _=0,S=y.length;_<S;_++){let C=Array.isArray(y[_])?y[_]:[y[_]];for(let A=0,L=C.length;A<L;A++){let V=C[A],D=Array.isArray(V.value)?V.value:[V.value],k=Array.isArray(y[_])||Array.isArray(V.value),I=v;for(let P=0,F=D.length;P<F;P++){let z=D[P],Y=x(z,k),tt=v%w,H=tt%Y.boundary,lt=tt+H;v+=H,lt!==0&&w-lt<Y.storage&&(v+=w-lt),P===0&&(I=v),v+=Y.storage}let U=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new U((v-I)/Float32Array.BYTES_PER_ELEMENT),V.__offset=I}}let b=v%w;return b>0&&(v+=w-b),M.__size=v,M.__cache={},this}function x(M,y){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",M),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(M){let y=M.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function u(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:u}}var dg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hn=null;function fg(){return Hn===null&&(Hn=new ea(dg,16,16,gi,In),Hn.name="DFG_LUT",Hn.minFilter=Ye,Hn.magFilter=Ye,Hn.wrapS=Fn,Hn.wrapT=Fn,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}var uo=class{constructor(t={}){let{canvas:e=yh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:g=Qe}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=g,p=new Set([Ra,Aa,wa]),u=new Set([Qe,Cn,cs,Di,Ea,Ta]),M=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,_=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,V=null,D=null,k=null,I=null;this._outputColorSpace=Le;let U=0,P=0,F=null,z=-1,Y=null,tt=new ne,H=new ne,lt=null,G=new Vt(0),nt=0,it=e.width,ct=e.height,st=1,vt=null,Gt=null,Et=new ne(0,0,it,ct),Zt=new ne(0,0,it,ct),se=!1,$t=new hi,Ie=new na,xe=!1,ln=!1,ue=new le,vn=new Z,Pe=new ne,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function hn(){return F===null?st:1}let B=n;function un(T,O){return e.getContext(T,O)}let de,fe,ft,Ee,Nt,Bt,R,E,W,rt,et,ut,pt,j,Q,dt,At,N,K,at,ht,xt,yt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),B===null){let O="webgl2";if(B=un(O,T),B===null)throw un(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(T){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ft("WebGLRenderer: "+T.message),T}function Ut(){de=new Ep(B),de.init(),ht=new ag(B,de),fe=new fp(B,de,t,ht),ft=new sg(B,de),fe.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),D=B.createFramebuffer(),k=B.createFramebuffer(),I=B.createFramebuffer(),Ee=new Ap(B),Nt=new Wm,Bt=new rg(B,de,ft,Nt,fe,ht,Ee),R=new bp(A),E=new Td(B),xt=new up(B,E),W=new Tp(B,E,Ee,xt),rt=new Cp(B,W,E,xt,Ee),N=new Rp(B,fe,Bt),Q=new pp(Nt),et=new Hm(A,R,de,fe,xt,Q),ut=new hg(A,Nt),pt=new Xm,j=new jm(de),At=new hp(A,R,ft,rt,m,l),dt=new ig(A,rt,fe),yt=new ug(B,Ee,fe,ft),K=new dp(B,de,Ee),at=new wp(B,de,Ee),Ee.programs=et.programs,A.capabilities=fe,A.extensions=de,A.properties=Nt,A.renderLists=pt,A.shadowMap=dt,A.state=ft,A.info=Ee}x!==Qe&&(C=new Pp(x,e.width,e.height,o,s,r));let ot=new Xl(A,B);this.xr=ot,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=de.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=de.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(T){T===void 0||T===st||(st=T,this.setSize(it,ct,!1))},this.getSize=function(T){return T.set(it,ct)},this.setSize=function(T,O,J=!0){if(ot.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}it=T,ct=O,e.width=Math.floor(T*st),e.height=Math.floor(O*st),J===!0&&(e.style.width=T+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(it*st,ct*st).floor()},this.setDrawingBufferSize=function(T,O,J){it=T,ct=O,st=J,e.width=Math.floor(T*J),e.height=Math.floor(O*J),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(x===Qe){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(tt)},this.getViewport=function(T){return T.copy(Et)},this.setViewport=function(T,O,J,q){T.isVector4?Et.set(T.x,T.y,T.z,T.w):Et.set(T,O,J,q),ft.viewport(tt.copy(Et).multiplyScalar(hn()).round())},this.getScissor=function(T){return T.copy(Zt)},this.setScissor=function(T,O,J,q){T.isVector4?Zt.set(T.x,T.y,T.z,T.w):Zt.set(T,O,J,q),ft.scissor(H.copy(Zt).multiplyScalar(hn()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(T){ft.setScissorTest(se=T)},this.setOpaqueSort=function(T){vt=T},this.setTransparentSort=function(T){Gt=T},this.getClearColor=function(T){return T.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,J=!0){let q=0;if(T){let X=!1;if(F!==null){let mt=F.texture.format;X=p.has(mt)}if(X){let mt=F.texture.type,Rt=u.has(mt),gt=At.getClearColor(),bt=At.getClearAlpha(),Dt=gt.r,Ot=gt.g,Kt=gt.b;Rt?(M[0]=Dt,M[1]=Ot,M[2]=Kt,M[3]=bt,B.clearBufferuiv(B.COLOR,0,M)):(y[0]=Dt,y[1]=Ot,y[2]=Kt,y[3]=bt,B.clearBufferiv(B.COLOR,0,y))}else q|=B.COLOR_BUFFER_BIT}O&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),V=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),C!==null&&C.dispose(),At.dispose(),pt.dispose(),j.dispose(),Bt.dispose(),Nt.dispose(),R.dispose(),rt.dispose(),W.dispose(),xt.dispose(),yt.dispose(),et.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",ac),ot.removeEventListener("sessionend",oc),vi.stop()};function Ht(T){T.preventDefault(),Tl("WebGLRenderer: Context Lost."),L=!0}function Lt(){Tl("WebGLRenderer: Context Restored."),L=!1;let T=Ee.autoReset,O=dt.enabled,J=dt.autoUpdate,q=dt.needsUpdate,X=dt.type;Ut(),Ee.autoReset=T,dt.enabled=O,dt.autoUpdate=J,dt.needsUpdate=q,dt.type=X}function Mt(T){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Wt(T){let O=T.target;O.removeEventListener("dispose",Wt),Me(O)}function Me(T){yn(T),Nt.remove(T)}function yn(T){let O=Nt.get(T).programs;O!==void 0&&(O.forEach(function(J){et.releaseProgram(J)}),(T.isShaderMaterial||T.isNodeMaterial)&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,J,q,X,mt){O===null&&(O=tn);let Rt=X.isMesh&&X.matrixWorld.determinantAffine()<0,gt=Fu(T,O,J,q,X);ft.setMaterial(q,Rt);let bt=J.index,Dt=1;if(q.wireframe===!0){if(bt=W.getWireframeAttribute(J),bt===void 0)return;Dt=2}let Ot=J.drawRange,Kt=J.attributes.position,Pt=Ot.start*Dt,Yt=(Ot.start+Ot.count)*Dt;mt!==null&&(Pt=Math.max(Pt,mt.start*Dt),Yt=Math.min(Yt,(mt.start+mt.count)*Dt)),bt!==null?(Pt=Math.max(Pt,0),Yt=Math.min(Yt,bt.count)):Kt!=null&&(Pt=Math.max(Pt,0),Yt=Math.min(Yt,Kt.count));let ve=Yt-Pt;if(ve<0||ve===1/0)return;xt.setup(X,q,gt,J,bt);let oe,ae=K;if(bt!==null&&(oe=E.get(bt),ae=at,ae.setIndex(oe)),X.isMesh)q.wireframe===!0?(ft.setLineWidth(q.wireframeLinewidth*hn()),ae.setMode(B.LINES)):ae.setMode(B.TRIANGLES);else if(X.isLine){let Ue=q.linewidth;Ue===void 0&&(Ue=1),ft.setLineWidth(Ue*hn()),X.isLineSegments?ae.setMode(B.LINES):X.isLineLoop?ae.setMode(B.LINE_LOOP):ae.setMode(B.LINE_STRIP)}else X.isPoints?ae.setMode(B.POINTS):X.isSprite&&ae.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(de.get("WEBGL_multi_draw"))ae.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ue=X._multiDrawStarts,Ct=X._multiDrawCounts,qe=X._multiDrawCount,te=bt?E.get(bt).bytesPerElement:1,yi=Nt.get(q).currentProgram.getUniforms();for(let Fe=0;Fe<qe;Fe++)yi.setValue(B,"_gl_DrawID",Fe),ae.render(Ue[Fe]/te,Ct[Fe])}else if(X.isInstancedMesh)ae.renderInstances(Pt,ve,X.count);else if(J.isInstancedBufferGeometry){let Ue=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ct=Math.min(J.instanceCount,Ue);ae.renderInstances(Pt,ve,Ct)}else ae.render(Pt,ve)};function rc(T,O,J,q){V!==null&&T.isNodeMaterial&&V.setObject(q,T),xe===!0&&Q.setState(T,J,!1),T.transparent===!0&&T.side===_n&&T.forceSinglePass===!1?(T.side=Ze,T.needsUpdate=!0,ys(T,O,q),T.side=Bn,T.needsUpdate=!0,ys(T,O,q),T.side=_n):ys(T,O,q)}this.compile=function(T,O,J=null){J===null&&(J=T),V!==null&&V.renderStart(T,O,J),b=j.get(J),b.init(O),S.push(b),J.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),T!==J&&T.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),V!==null&&V.updateLights(b.state.lightsArray),ln=this.localClippingEnabled,xe=Q.init(this.clippingPlanes,ln),xe===!0&&Q.setGlobalState(this.clippingPlanes,O),V!==null&&dt.render(b.state.shadowsArray,J,O);let q=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let mt=X.material;if(mt)if(Array.isArray(mt))for(let Rt=0;Rt<mt.length;Rt++){let gt=mt[Rt];rc(gt,J,O,X),q.add(gt)}else rc(mt,J,O,X),q.add(mt)}),b=S.pop(),V!==null&&V.renderEnd(),q},this.compileAsync=function(T,O,J=null){let q=this.compile(T,O,J);return new Promise(X=>{function mt(){if(q.forEach(function(Rt){let bt=Nt.get(Rt).currentProgram;(bt===void 0||bt.isReady())&&q.delete(Rt)}),q.size===0){X(T);return}setTimeout(mt,10)}de.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Mo=null;function Nu(T){Mo&&Mo(T)}function ac(){vi.stop()}function oc(){vi.start()}let vi=new Jh;vi.setAnimationLoop(Nu),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(T){Mo=T,ot.setAnimationLoop(T),T===null?vi.stop():vi.start()},ot.addEventListener("sessionstart",ac),ot.addEventListener("sessionend",oc),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;V!==null&&V.renderStart(T,O);let J=ot.enabled===!0&&ot.isPresenting===!0,q=C!==null&&(F===null||J)&&C.begin(A,F);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(O),O=ot.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,O,F),b=j.get(T,S.length),b.init(O),b.state.textureUnits=Bt.getTextureUnits(),S.push(b),ue.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Ie.setFromArrayCamera(O):$t.setFromProjectionMatrix(ue,fn,O.reversedDepth),ln=this.localClippingEnabled,xe=Q.init(this.clippingPlanes,ln),w=pt.get(T,_.length),w.init(),_.push(w),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Rt=A.xr.getDepthSensingMesh();Rt!==null&&So(Rt,O,-1/0,A.sortObjects)}So(T,O,0,A.sortObjects),w.finish(),V!==null&&V.updateLights(b.state.lightsArray),A.sortObjects===!0&&w.sort(vt,Gt),cn=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,cn&&At.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),xe===!0&&Q.beginShadows();let X=b.state.shadowsArray;if(dt.render(X,T,O),xe===!0&&Q.endShadows(),(q&&C.hasRenderPass())===!1){let Rt=w.opaque,gt=w.transmissive;if(b.setupLights(),O.isArrayCamera){let bt=O.cameras;if(gt.length>0)for(let Dt=0,Ot=bt.length;Dt<Ot;Dt++){let Kt=bt[Dt];cc(Rt,gt,T,Kt)}cn&&At.render(T);for(let Dt=0,Ot=bt.length;Dt<Ot;Dt++){let Kt=bt[Dt];lc(w,T,Kt,Kt.viewport)}}else gt.length>0&&cc(Rt,gt,T,O),cn&&At.render(T),lc(w,T,O)}F!==null&&P===0&&(Bt.updateMultisampleRenderTarget(F),Bt.updateRenderTargetMipmap(F)),q&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,O),xt.resetDefaultState(),z=-1,Y=null,S.pop(),S.length>0?(b=S[S.length-1],Bt.setTextureUnits(b.state.textureUnits),xe===!0&&Q.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,V!==null&&V.renderEnd()};function So(T,O,J,q){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Rt=O.isArrayCamera?Ie:$t;if(!T.frustumCulled||T.intersectsFrustum(Rt)){q&&Pe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ue);let gt=rt.update(T),bt=T.material;bt.visible&&w.push(T,gt,bt,J,Pe.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Rt=O.isArrayCamera?Ie:$t;if(!T.frustumCulled||T.intersectsFrustum(Rt)){let gt=rt.update(T),bt=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pe.copy(T.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Pe.copy(gt.boundingSphere.center)),Pe.applyMatrix4(T.matrixWorld).applyMatrix4(ue)),Array.isArray(bt)){let Dt=gt.groups;for(let Ot=0,Kt=Dt.length;Ot<Kt;Ot++){let Pt=Dt[Ot],Yt=bt[Pt.materialIndex];Yt&&Yt.visible&&w.push(T,gt,Yt,J,Pe.z,Pt,O)}}else bt.visible&&w.push(T,gt,bt,J,Pe.z,null,O)}}}let mt=T.children;for(let Rt=0,gt=mt.length;Rt<gt;Rt++)So(mt[Rt],O,J,q)}function lc(T,O,J,q){let{opaque:X,transmissive:mt,transparent:Rt}=T;b.setupLightsView(J),xe===!0&&Q.setGlobalState(A.clippingPlanes,J),q&&ft.viewport(tt.copy(q)),X.length>0&&dr(X,O,J),mt.length>0&&dr(mt,O,J),Rt.length>0&&dr(Rt,O,J),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function cc(T,O,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let Pt=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new sn(1,1,{generateMipmaps:!0,type:Pt?In:Qe,minFilter:Rn,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let mt=b.state.transmissionRenderTarget[q.id],Rt=q.viewport||tt;mt.setSize(Rt.z*A.transmissionResolutionScale,Rt.w*A.transmissionResolutionScale);let gt=A.getRenderTarget(),bt=A.getActiveCubeFace(),Dt=A.getActiveMipmapLevel();A.setRenderTarget(mt),A.getClearColor(G),nt=A.getClearAlpha(),nt<1&&A.setClearColor(16777215,.5),A.clear(),cn&&At.render(J);let Ot=A.toneMapping;A.toneMapping=Gn;let Kt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),xe===!0&&Q.setGlobalState(A.clippingPlanes,q),dr(T,J,q),Bt.updateMultisampleRenderTarget(mt),Bt.updateRenderTargetMipmap(mt),de.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let Yt=0,ve=O.length;Yt<ve;Yt++){let oe=O[Yt],{object:ae,geometry:Ue,material:Ct,group:qe}=oe;if(Ct.side===_n&&ae.layers.test(q.layers)){let te=Ct.side;Ct.side=Ze,Ct.needsUpdate=!0,hc(ae,J,q,Ue,Ct,qe),Ct.side=te,Ct.needsUpdate=!0,Pt=!0}}Pt===!0&&(Bt.updateMultisampleRenderTarget(mt),Bt.updateRenderTargetMipmap(mt))}A.setRenderTarget(gt,bt,Dt),A.setClearColor(G,nt),Kt!==void 0&&(q.viewport=Kt),A.toneMapping=Ot}function dr(T,O,J){let q=O.isScene===!0?O.overrideMaterial:null;for(let X=0,mt=T.length;X<mt;X++){let Rt=T[X],{object:gt,geometry:bt,group:Dt}=Rt,Ot=Rt.material;Ot.allowOverride===!0&&q!==null&&(Ot=q),gt.layers.test(J.layers)&&hc(gt,O,J,bt,Ot,Dt)}}function hc(T,O,J,q,X,mt){V!==null&&X.isNodeMaterial&&V.setObject(T,X),T.onBeforeRender(A,O,J,q,X,mt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(A,O,J,q,T,mt),X.transparent===!0&&X.side===_n&&X.forceSinglePass===!1?(X.side=Ze,X.needsUpdate=!0,A.renderBufferDirect(J,O,q,X,T,mt),X.side=Bn,X.needsUpdate=!0,A.renderBufferDirect(J,O,q,X,T,mt),X.side=_n):A.renderBufferDirect(J,O,q,X,T,mt),T.onAfterRender(A,O,J,q,X,mt)}function uc(T){let O=0;for(let J of T)J.texture!==null&&O++;return O}function ys(T,O,J){O.isScene!==!0&&(O=tn);let q=Nt.get(T),X=b.state.lights,mt=b.state.shadowsArray,Rt=X.state.version,gt=et.getParameters(T,X.state,mt,O,J,b.state.lightProbeGridArray),bt=et.getProgramCacheKey(gt),Dt=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let Ot=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=R.get(T.envMap||q.environment,Ot),q.envMapRotation=q.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Dt===void 0&&(T.addEventListener("dispose",Wt),Dt=new Map,q.programs=Dt,q.programVariants=new Map);let Kt=Dt.get(bt);if(Kt!==void 0){if(q.currentProgram===Kt&&q.lightsStateVersion===Rt)return fc(T,gt),Kt}else gt.uniforms=et.getUniforms(T),V!==null&&T.isNodeMaterial&&V.build(T,J,gt),T.onBeforeCompile(gt,A),Kt=et.acquireProgram(gt,bt),Dt.set(bt,Kt),q.uniforms=gt.uniforms;let Pt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Pt.clippingPlanes=Q.uniform),fc(T,gt),q.needsLights=zu(T),q.lightsStateVersion=Rt,q.needsLights&&(Pt.ambientLightColor.value=X.state.ambient,Pt.sunLights.value=X.state.sun,Pt.sunLightShadows.value=X.state.sunShadow,Pt.directionalLights.value=X.state.directional,Pt.directionalLightShadows.value=X.state.directionalShadow,Pt.spotLights.value=X.state.spot,Pt.spotLightShadows.value=X.state.spotShadow,Pt.rectAreaLights.value=X.state.rectArea,Pt.ltc_1.value=X.state.rectAreaLTC1,Pt.ltc_2.value=X.state.rectAreaLTC2,Pt.pointLights.value=X.state.point,Pt.pointLightShadows.value=X.state.pointShadow,Pt.hemisphereLights.value=X.state.hemi,Pt.sunShadowMatrix.value=X.state.sunShadowMatrix,Pt.sunShadowCascade.value=X.state.sunShadowCascade,Pt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Pt.spotLightMatrix.value=X.state.spotLightMatrix,Pt.spotLightMap.value=X.state.spotLightMap,Pt.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=uc(b.state.lightProbeGridArray),q.currentProgram=Kt,q.uniformsList=null,Kt}function Uu(T,O,J,q,X){let mt=Nt.get(T),Rt=mt.currentProgram.id+","+q+","+X,gt=mt.programVariants.get(Rt);return gt===void 0?(gt=ys(T,O,J),mt.programVariants.set(Rt,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=q,mt.toneMapping=X),gt}function dc(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=hs.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function fc(T,O){let J=Nt.get(T);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function Fu(T,O,J,q,X){O.isScene!==!0&&(O=tn),Bt.resetTextureUnits();let mt=O.fog,Rt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,gt=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:jt.workingColorSpace,bt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Dt=R.get(q.envMap||Rt,bt),Ot=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Kt=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pt=!!J.morphAttributes.position,Yt=!!J.morphAttributes.normal,ve=!!J.morphAttributes.color,oe=Gn;q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(oe=A.toneMapping);let ae=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ue=ae!==void 0?ae.length:0,Ct=Nt.get(q),qe=b.state.lights;if(xe===!0&&(ln===!0||T!==Y)){let ce=T===Y&&q.id===z;Q.setState(q,T,ce)}let te=!1,yi=!1;q.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==qe.state.version||X.isBatchedMesh&&Ct.batching===!1||!X.isBatchedMesh&&Ct.batching===!0||X.isBatchedMesh&&Ct.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ct.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ct.instancing===!1||!X.isInstancedMesh&&Ct.instancing===!0||X.isSkinnedMesh&&Ct.skinning===!1||!X.isSkinnedMesh&&Ct.skinning===!0||X.isInstancedMesh&&Ct.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ct.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ct.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ct.instancingMorph===!1&&X.morphTexture!==null||Ct.envMap!==Dt||q.fog===!0&&Ct.fog!==mt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Q.numPlanes||Ct.numIntersection!==Q.numIntersection)||Ct.vertexAlphas!==Ot||Ct.vertexTangents!==Kt||Ct.morphTargets!==Pt||Ct.morphNormals!==Yt||Ct.morphColors!==ve||Ct.morphTargetsCount!==Ue||Ct.numLightProbeGrids!==uc(b.state.lightProbeGridArray)?te=!0:(Ct.outputColorSpace!==gt||Ct.toneMapping!==oe)&&(yi=!0):(te=!0,Ct.__version=q.version);let Fe=Ct.currentProgram;(te===!0||yi===!0)&&(Fe=yi===!0?Uu(q,O,X,gt,oe):ys(q,O,X),V&&q.isNodeMaterial&&V.onUpdateProgram(q,Fe,Ct));let fr=!1,ni=!1,Mi=!1,Qt=Fe.getUniforms(),Ce=Ct.uniforms;if(ft.useProgram(Fe.program)&&(fr=!0,ni=!0,Mi=!0),q.id!==z&&(z=q.id,ni=!0),fr||Y!==T){ft.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Qt.setValue(B,"projectionMatrix",T.projectionMatrix),Qt.setValue(B,"viewMatrix",T.matrixWorldInverse);let Te=Qt.map.cameraPosition;Te!==void 0&&Te.setValue(B,vn.setFromMatrixPosition(T.matrixWorld)),fe.logarithmicDepthBuffer&&Qt.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Qt.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,ni=!0,Mi=!0)}if(Ct.needsLights&&(qe.state.sunShadowMap.length>0&&Qt.setValue(B,"sunShadowMap",qe.state.sunShadowMap,Bt),qe.state.directionalShadowMap.length>0&&Qt.setValue(B,"directionalShadowMap",qe.state.directionalShadowMap,Bt),qe.state.spotShadowMap.length>0&&Qt.setValue(B,"spotShadowMap",qe.state.spotShadowMap,Bt),qe.state.pointShadowMap.length>0&&Qt.setValue(B,"pointShadowMap",qe.state.pointShadowMap,Bt)),X.isSkinnedMesh){Qt.setOptional(B,X,"bindMatrix"),Qt.setOptional(B,X,"bindMatrixInverse");let ce=X.skeleton;ce&&(ce.boneTexture===null&&ce.computeBoneTexture(),Qt.setValue(B,"boneTexture",ce.boneTexture,Bt))}X.isBatchedMesh&&(Qt.setOptional(B,X,"batchingTexture"),Qt.setValue(B,"batchingTexture",X._matricesTexture,Bt),Qt.setOptional(B,X,"batchingIdTexture"),Qt.setValue(B,"batchingIdTexture",X._indirectTexture,Bt),Qt.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&Qt.setValue(B,"batchingColorTexture",X._colorsTexture,Bt));let Mn=J.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&N.update(X,J,Fe),(ni||Ct.receiveShadow!==X.receiveShadow)&&(Ct.receiveShadow=X.receiveShadow,Qt.setValue(B,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(Ce.envMapIntensity.value=O.environmentIntensity),Ce.dfgLUT!==void 0&&(Ce.dfgLUT.value=fg()),ni){if(Qt.setValue(B,"toneMappingExposure",A.toneMappingExposure),Ct.needsLights&&Ou(Ce,Mi),mt&&q.fog===!0&&ut.refreshFogUniforms(Ce,mt),ut.refreshMaterialUniforms(Ce,q,st,ct,b.state.transmissionRenderTarget[T.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let ce=v,Te=0;for(let Dn of b.state.lightProbeGridArray)Dn.texture!==null&&(ce.textures[Te]=Dn.texture,ce.min[Te]=Dn.boundingBox.min,ce.max[Te]=Dn.boundingBox.max,ce.resolution[Te]=Dn.resolution,ce.intensity[Te]=Dn.intensity,Te++);for(let Dn in ce)ce[Dn].length=Te;Ce.probesSH.value=ce.textures,Ce.probesMin.value=ce.min,Ce.probesMax.value=ce.max,Ce.probesResolution.value=ce.resolution,Ce.probesIntensity.value=ce.intensity}hs.upload(B,dc(Ct),Ce,Bt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(hs.upload(B,dc(Ct),Ce,Bt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Qt.setValue(B,"center",X.center),Qt.setValue(B,"modelViewMatrix",X.modelViewMatrix),Qt.setValue(B,"normalMatrix",X.normalMatrix),Qt.setValue(B,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let ce=q.uniformsGroups;for(let Te=0,Dn=ce.length;Te<Dn;Te++){let mc=ce[Te];yt.update(mc,Fe),yt.bind(mc,Fe)}}return Fe}function Ou(T,O){T.ambientLightColor.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function zu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(T,O,J){let q=Nt.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Nt.get(T.texture).__webglTexture=O,Nt.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let J=Nt.get(T);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,J=0){F=T,U=O,P=J;let q=null,X=!1,mt=!1;if(T){let gt=Nt.get(T);if(gt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(B.FRAMEBUFFER,gt.__webglFramebuffer),tt.copy(T.viewport),H.copy(T.scissor),lt=T.scissorTest,ft.viewport(tt),ft.scissor(H),ft.setScissorTest(lt),z=-1;return}else if(gt.__webglFramebuffer===void 0)Bt.setupRenderTarget(T);else if(gt.__hasExternalTextures)Bt.rebindTextures(T,Nt.get(T.texture).__webglTexture,Nt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ot=T.depthTexture;if(gt.__boundDepthTexture!==Ot){if(Ot!==null&&Nt.has(Ot)&&(T.width!==Ot.image.width||T.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(T)}}let bt=T.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(mt=!0);let Dt=Nt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Dt[O])?q=Dt[O][J]:q=Dt[O],X=!0):T.samples>0&&Bt.useMultisampledRTT(T)===!1?q=Nt.get(T).__webglMultisampledFramebuffer:Array.isArray(Dt)?q=Dt[J]:q=Dt,tt.copy(T.viewport),H.copy(T.scissor),lt=T.scissorTest}else tt.copy(Et).multiplyScalar(st).round(),H.copy(Zt).multiplyScalar(st).round(),lt=se;if(J!==0&&(q=D),ft.bindFramebuffer(B.FRAMEBUFFER,q)&&ft.drawBuffers(T,q),ft.viewport(tt),ft.scissor(H),ft.setScissorTest(lt),X){let gt=Nt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,gt.__webglTexture,J)}else if(mt){let gt=O;for(let bt=0;bt<T.textures.length;bt++){let Dt=Nt.get(T.textures[bt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+bt,Dt.__webglTexture,J,gt)}}else if(T!==null&&J!==0){let gt=Nt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gt.__webglTexture,J)}z=-1};function pc(T){let O=Nt.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=fe.textureFormatReadable(T.format),O.__typeReadable=fe.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,J,q,X,mt,Rt,gt=0){if(!(T&&T.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),Array.isArray(bt)&&(bt=bt[0]),bt){let Dt=ft.getBoundFramebuffer(B.READ_FRAMEBUFFER);ft.bindFramebuffer(B.READ_FRAMEBUFFER,bt);try{let Ot=T.textures[gt],Kt=Ot.format,Pt=Ot.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+gt);let Yt=pc(Ot);if(Yt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-q&&J>=0&&J<=T.height-X&&B.readPixels(O,J,q,X,ht.convert(Kt),ht.convert(Pt),mt)}finally{ft.bindFramebuffer(B.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(T,O,J,q,X,mt,Rt,gt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),Array.isArray(bt)&&(bt=bt[0]),bt)if(O>=0&&O<=T.width-q&&J>=0&&J<=T.height-X){let Dt=ft.getBoundFramebuffer(B.READ_FRAMEBUFFER);ft.bindFramebuffer(B.READ_FRAMEBUFFER,bt);let Ot=T.textures[gt],Kt=Ot.format,Pt=Ot.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+gt);let Yt=pc(Ot);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ve),B.bufferData(B.PIXEL_PACK_BUFFER,mt.byteLength,B.STREAM_READ),B.readPixels(O,J,q,X,ht.convert(Kt),ht.convert(Pt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(B.READ_FRAMEBUFFER,Dt);let oe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Sh(B,oe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ve),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,mt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ve),B.deleteSync(oe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,J=0){let q=Math.pow(2,-J),X=Math.floor(T.image.width*q),mt=Math.floor(T.image.height*q),Rt=O!==null?O.x:0,gt=O!==null?O.y:0;Bt.setTexture2D(T,0),ft.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,Rt,gt,X,mt),ft.unbindTexture()},this.copyTextureToTexture=function(T,O,J=null,q=null,X=0,mt=0){let Rt,gt,bt,Dt,Ot,Kt,Pt,Yt,ve,oe=T.isCompressedTexture?T.mipmaps[mt]:T.image;if(J!==null)Rt=J.max.x-J.min.x,gt=J.max.y-J.min.y,bt=J.isBox3?J.max.z-J.min.z:1,Dt=J.min.x,Ot=J.min.y,Kt=J.isBox3?J.min.z:0;else{let Qt=Math.pow(2,-X);Rt=Math.floor(T.width*Qt),gt=Math.floor(T.height*Qt),T.isDataArrayTexture?bt=oe.depth:T.isData3DTexture?bt=Math.floor(oe.depth*Qt):bt=1,Dt=0,Ot=0,Kt=0}q!==null?(Pt=q.x,Yt=q.y,ve=q.z):(Pt=0,Yt=0,ve=0);let ae=ht.convert(O.format),Ue=ht.convert(O.type),Ct;O.isData3DTexture?(Bt.setTexture3D(O,0),Ct=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Bt.setTexture2DArray(O,0),Ct=B.TEXTURE_2D_ARRAY):(Bt.setTexture2D(O,0),Ct=B.TEXTURE_2D),ft.activeTexture(B.TEXTURE0),ft.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),ft.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ft.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let qe=ft.getParameter(B.UNPACK_ROW_LENGTH),te=ft.getParameter(B.UNPACK_IMAGE_HEIGHT),yi=ft.getParameter(B.UNPACK_SKIP_PIXELS),Fe=ft.getParameter(B.UNPACK_SKIP_ROWS),fr=ft.getParameter(B.UNPACK_SKIP_IMAGES);ft.pixelStorei(B.UNPACK_ROW_LENGTH,oe.width),ft.pixelStorei(B.UNPACK_IMAGE_HEIGHT,oe.height),ft.pixelStorei(B.UNPACK_SKIP_PIXELS,Dt),ft.pixelStorei(B.UNPACK_SKIP_ROWS,Ot),ft.pixelStorei(B.UNPACK_SKIP_IMAGES,Kt);let ni=T.isDataArrayTexture||T.isData3DTexture,Mi=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let Qt=Nt.get(T),Ce=Nt.get(O),Mn=Nt.get(Qt.__renderTarget),ce=Nt.get(Ce.__renderTarget);ft.bindFramebuffer(B.READ_FRAMEBUFFER,Mn.__webglFramebuffer),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Te=0;Te<bt;Te++)ni&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.get(T).__webglTexture,X,Kt+Te),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.get(O).__webglTexture,mt,ve+Te)),B.blitFramebuffer(Dt,Ot,Dt+Rt,Ot+gt,Pt,Yt,Pt+Rt,Yt+gt,B.DEPTH_BUFFER_BIT,B.NEAREST);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Nt.has(T)){let Qt=Nt.get(T),Ce=Nt.get(O);ft.bindFramebuffer(B.READ_FRAMEBUFFER,k),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,I);for(let Mn=0;Mn<bt;Mn++)ni?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Qt.__webglTexture,X,Kt+Mn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Qt.__webglTexture,X),Mi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.__webglTexture,mt,ve+Mn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ce.__webglTexture,mt),X!==0?B.blitFramebuffer(Dt,Ot,Dt+Rt,Ot+gt,Pt,Yt,Pt+Rt,Yt+gt,B.COLOR_BUFFER_BIT,B.NEAREST):Mi?B.copyTexSubImage3D(Ct,mt,Pt,Yt,ve+Mn,Dt,Ot,Rt,gt):B.copyTexSubImage2D(Ct,mt,Pt,Yt,Dt,Ot,Rt,gt);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Mi?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Ct,mt,Pt,Yt,ve,Rt,gt,bt,ae,Ue,oe.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Ct,mt,Pt,Yt,ve,oe.width,oe.height,bt,ae,oe.data):B.texSubImage3D(Ct,mt,Pt,Yt,ve,Rt,gt,bt,ae,Ue,oe):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,mt,Pt,Yt,Rt,gt,ae,Ue,oe.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,mt,Pt,Yt,oe.width,oe.height,ae,oe.data):B.texSubImage2D(B.TEXTURE_2D,mt,Pt,Yt,Rt,gt,ae,Ue,oe);ft.pixelStorei(B.UNPACK_ROW_LENGTH,qe),ft.pixelStorei(B.UNPACK_IMAGE_HEIGHT,te),ft.pixelStorei(B.UNPACK_SKIP_PIXELS,yi),ft.pixelStorei(B.UNPACK_SKIP_ROWS,Fe),ft.pixelStorei(B.UNPACK_SKIP_IMAGES,fr),mt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Ct),ft.unbindTexture()},this.initRenderTarget=function(T){Nt.get(T).__webglFramebuffer===void 0&&Bt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Bt.setTextureCube(T,0):T.isData3DTexture?Bt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Bt.setTexture2DArray(T,0):Bt.setTexture2D(T,0),ft.unbindTexture()},this.resetState=function(){U=0,P=0,F=null,ft.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var Yl="vec3 rollOff(vec3 c){float m=max(c.r,max(c.g,c.b));return m>.85?c*((.85+(m-.85)/(1.+(m-.85)/1.05))/m):c;}";var Ge=!!window.__tv&&!/[?&]full/.test(location.search)&&(/[?&]lite/.test(location.search)||/Tizen|SMART-TV|SmartTV|Web0S|\bTV\b/i.test(navigator.userAgent)||(()=>{try{return localStorage.getItem("perigee.lite")==="1"}catch{return!1}})()),Zl={},pg=i=>window.PERIGEE_TEX&&window.PERIGEE_TEX[i]||"tex/"+i+".jpg";function au(i){return Zl[i]?Zl[i]:Zl[i]=new Promise(t=>{let e=new Image,n=s=>{let r=new we(s);r.wrapS=r.wrapT=oi,r.anisotropy=Ge?1:8,r.colorSpace=i.endsWith("_c")?Le:Ln,r.minFilter=Rn,r.needsUpdate=!0,r.userData.keep=!0,t(r)};e.onload=()=>{if(!Ge||e.width<600){n(e);return}let s=document.createElement("canvas");s.width=e.width>>1,s.height=e.height>>1;let r=s.getContext("2d");r.imageSmoothingQuality="high",r.drawImage(e,0,0,s.width,s.height),n(s)},e.onerror=()=>{let s=document.createElement("canvas");s.width=s.height=4;let r=s.getContext("2d");r.fillStyle=i.endsWith("_n")?"rgb(128,128,255)":"#887766",r.fillRect(0,0,4,4),n(s)},e.src=pg(i)})}var Jl=i=>(((i-1)/(i+1))**2).toFixed(4),ou="vec3 lift(vec3 N,vec3 P,float h,float k){vec3 a=dFdx(P),b=dFdy(P),r=cross(b,N),s=cross(N,a);float d=dot(a,r);if(abs(d)<1e-9)return N;return normalize(abs(d)*N-k*sign(d)*(clamp(dFdx(h),-.02,.02)*r+clamp(dFdy(h),-.02,.02)*s));}",lu="float mh(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}float mn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(mh(i),mh(i+vec3(1,0,0)),f.x),mix(mh(i+vec3(0,1,0)),mh(i+vec3(1,1,0)),f.x),f.y),mix(mix(mh(i+vec3(0,0,1)),mh(i+vec3(1,0,1)),f.x),mix(mh(i+vec3(0,1,1)),mh(i+vec3(1,1,1)),f.x),f.y),f.z);}",xv=ou+lu+`
void matter(vec3 K,vec3 O,vec3 ON,vec3 P,float dn,float win,inout vec3 n,out vec3 c,out vec3 f0,out float ro,out float skin){
  float near=smoothstep(140.,25.,dn),lo=min(K.r,min(K.g,K.b)),pale=smoothstep(.27,.36,lo);skin=0.;
  float a=mn(O*.23+3.),b=mn(O*.9+a*3.);
  if(pale>.5){
    // folded beds running one way through the block, dark hairlines along the folds, and cloudy grey between them
    float bed=dot(O,vec3(.30,.19,.26)),fold=(a-.5)*3.4+(b-.5)*1.3+(mn(O*2.7)-.5)*.5*near,v=abs(fract(bed+fold)-.5)*2.,w=abs(fract(bed*2.3-fold*1.7+.3)-.5)*2.;
    float wide=smoothstep(.55,.0,v)*(.35+.65*a),hair=smoothstep(.085,.0,v)*smoothstep(.25,.7,b+a*.4)+smoothstep(.05,.0,w)*.45*near*b,vein=min(hair,1.);
    c=K*(.74+.12*b);c=mix(c,K*vec3(.50,.52,.56),wide*.55);c=mix(c,K*vec3(.22,.23,.26),vein*.7);f0=vec3(${Jl(1.49)});ro=.36+.12*b+.12*wide+.10*vein;
    n=lift(n,P,-vein*.006+mn(O*9.)*.002*near,near*.8);
  }else{
    vec3 m=abs(ON);vec2 u=m.y>m.x&&m.y>m.z?O.xz:m.x>m.z?O.zy:O.xy;float g=mn(vec3(u.x*1.3,u.y*46.,2.)),fine=smoothstep(45.,8.,dn),sm=smoothstep(.55,.85,b)*.5+a*.5;
    vec3 dye=max(K,vec3(.018));vec2 pn=u/vec2(3.1,2.3),pi=floor(pn),pf=abs(fract(pn)-.5);float sheet=mh(vec3(pi,5.)),gap=smoothstep(.022,.008,min((.5-pf.x)*3.1,(.5-pf.y)*2.3)*.5)*near;dye*=(.82+.34*sheet)*(1.-.65*gap);f0=dye*(.80+.16*a)*mix(1.,.86+.28*g,fine);c=K*.22;ro=.24+.14*sm+.09*sheet+.10*(g-.5)*fine;skin=${Jl(1.77)};
    n=lift(n,P,g*.0022*fine-gap*.008,.7);
  }
  if(win>.01){f0=mix(f0,vec3(${Jl(1.5)}),win);ro=mix(ro,.05+.10*b,win);c*=1.-.6*win;skin*=1.-win;}
}`;function cu(i,t=1,e=1){if(Ge)return i;let n=i.onBeforeCompile,s=`weather${t}/${e}`;return i.onBeforeCompile=(r,a)=>{n.call(i,r,a),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wO=position*${e.toFixed(3)};
#ifdef USE_INSTANCING
wO=wO*length(instanceMatrix[0].xyz)+float(gl_InstanceID)*3.7;
#endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wO;float wA,wB;${ou}${lu}`).replace("#include <map_fragment>",`#include <map_fragment>
wA=mn(wO*1.1);wB=mn(wO*5.3+wA*2.);diffuseColor.rgb*=1.+${(.26*t).toFixed(3)}*(wA*.6+wB*.4-.5);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+${(.3*t).toFixed(3)}*(wA*.55+wB*.45-.45),.04,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=lift(normal,-vViewPosition,wB*.008,${(.7*t).toFixed(3)}*smoothstep(70.,10.,length(vViewPosition)));`)},i.customProgramCacheKey=()=>s,i}var mg=new Set(["position","normal","uv"]);function hu(i,t,e=null){let n=Object.entries(i.attributes).filter(([,u])=>!u.isInstancedBufferAttribute),s=i.attributes.position,r=i.attributes.normal,a=i.index?i.index.array:null,o=n.filter(([u])=>!mg.has(u)&&(!e||e[u])),l=new Map,c=new Uint32Array(s.count),h=[],f=[],d=(u,M,y)=>y===0?u.getX(M):y===1?u.getY(M):y===2?u.getZ(M):u.getW(M);for(let u=0;u<s.count;u++){let M=Math.round(s.getX(u)/t)+","+Math.round(s.getY(u)/t)+","+Math.round(s.getZ(u)/t);for(let[w,b]of o)for(let _=0;_<b.itemSize;_++)(!e||e[w].includes(_))&&(M+=","+Math.round(d(b,u,_)*50));let y=l.get(M);y===void 0&&(y=f.length,l.set(M,y),f.push(u),h.push([0,0,0,0,0,0,0])),c[u]=y;let v=h[y];v[0]+=s.getX(u),v[1]+=s.getY(u),v[2]+=s.getZ(u),r&&(v[3]+=r.getX(u),v[4]+=r.getY(u),v[5]+=r.getZ(u)),v[6]++}let g=[],m=new Set,x=a?a.length:s.count;for(let u=0;u<x;u+=3){let M=c[a?a[u]:u],y=c[a?a[u+1]:u+1],v=c[a?a[u+2]:u+2];if(M===y||y===v||M===v)continue;let w=[M,y,v].sort((b,_)=>b-_).join();m.has(w)||(m.add(w),g.push(M,y,v))}let p=new je;for(let[u,M]of n)if(u==="position"||u==="normal"){let y=new Float32Array(f.length*3);h.forEach((v,w)=>{if(u==="position")y.set([v[0]/v[6],v[1]/v[6],v[2]/v[6]],w*3);else{let b=Math.hypot(v[3],v[4],v[5]);y.set(b>.001?[v[3]/b,v[4]/b,v[5]/b]:[0,1,0],w*3)}}),p.setAttribute(u,new pe(y,3))}else if(M.isInterleavedBufferAttribute){let y=new Float32Array(f.length*M.itemSize);f.forEach((v,w)=>{for(let b=0;b<M.itemSize;b++)y[w*M.itemSize+b]=d(M,v,b)}),p.setAttribute(u,new pe(y,M.itemSize))}else{let y=new M.array.constructor(f.length*M.itemSize);f.forEach((v,w)=>{for(let b=0;b<M.itemSize;b++)y[w*M.itemSize+b]=M.array[v*M.itemSize+b]}),p.setAttribute(u,new pe(y,M.itemSize,M.normalized))}return p.setIndex(g),i.boundingSphere?p.boundingSphere=i.boundingSphere.clone():p.computeBoundingSphere(),p}var Fi=10,ps=5.5,go=2.9,ar=.07,_o=1.9,Ve=[0,.58,.77,.96],gg=24,be=(i,t)=>({k:i,c:t}),or=i=>(i+.5)/gg,Oi=[18,23],Ne=be(0),Tt=be(0,0),ye=be(0,1),mu=be(0,2),$=be(2,3),_t=be(1,4),re=be(1,5),wt=be(1,6),He=be(3,7),uu=be(4,8),_e=be(8,9),We=be(7,10),$l=be(7,11),Kl=be(7,12),du=be(7,13),fu=be(8,14),Sv=be(8,15),bv=be(8,16),It=be(6,17),De=be(5,18),_i=i=>Math.round(i*1e5)/1e5,xi=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],sr=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],gu=i=>Math.hypot(i[0],i[1],i[2]),rr=i=>{let t=gu(i)||1;return[i[0]/t,i[1]/t,i[2]/t]},Ui=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),_g=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2];function mo(i){let t=i.length,e=i[0].length,n=i.map(o=>o[0]),s=[];for(let o=1;o<e;o++){let l=[],c=[];for(let h=0;h<t-1;h++)l.push((i[h+1][o]-i[h][o])/(n[h+1]-n[h]));for(let h=0;h<t;h++)c.push(h===0?l[0]:h===t-1?l[t-2]:l[h-1]*l[h]<=0?0:(l[h-1]+l[h])/2);for(let h=0;h<t-1;h++){if(!l[h]){c[h]=c[h+1]=0;continue}let f=c[h]/l[h],d=c[h+1]/l[h],g=f*f+d*d;if(g>9){let m=3/Math.sqrt(g);c[h]=m*f*l[h],c[h+1]=m*d*l[h]}}s.push(c)}let r=NaN,a=null;return o=>{if(o===r)return a;let l=0;for(;l<t-2&&o>n[l+1];)l++;let c=n[l+1]-n[l],h=Math.max(0,Math.min(1,(o-n[l])/c)),f=h*h,d=f*h,g=2*d-3*f+1,m=d-2*f+h,x=1-g,p=d-f,u=[o];for(let M=1;M<e;M++)u.push(g*i[l][M]+m*c*s[M-1][l]+x*i[l+1][M]+p*c*s[M-1][l+1]);return r=o,a=u}}function jl(i,t=[0,0,0,1,1,0]){let e=mo(i),n=Array.from({length:6},()=>[0,0]);return(s,r)=>{let a=e(s),o=r>1?2-r:r<0?-r:r,l=r>1||r<0?-1:1;n[0][1]=a[1];for(let w=0;w<4;w++)n[w+1][0]=a[2+w*2],n[w+1][1]=a[3+w*2];n[5][1]=a[10];let c=Math.min(4,Math.floor(o*5)),h=o*5-c,f=n[c],d=n[c+1],g=(w,b)=>w===0?b?0:(t[0],n[1][0]):w===5?b||t[5]?0:-n[4][0]:(n[w+1][b]-n[w-1][b])/2,m=h*h,x=m*h,p=2*x-3*m+1,u=x-2*m+h,M=1-p,y=x-m,v=[0,0];for(let w=0;w<2;w++){let b=d[w]-f[w];v[w]=p*f[w]+u*(t[c]?b:g(c,w))+M*d[w]+y*(t[c+1]?b:g(c+1,w))}return[v[0]*l,v[1]]}}function pu(i){let t=mo(i.map(e=>[e[0],e[1],e[2],e[3],e[4]||0,e[5]||0,e[6]||2.4]));return(e,n)=>{let s=t(e),r=n*6.2831853,a=Math.cos(r),o=Math.sin(r),l=2/s[6];return[s[5]+Math.sign(a)*Math.abs(a)**l*s[1],s[4]+Math.sign(o)*Math.abs(o)**l*(o>0?s[2]:s[3])]}}var ms=class i{constructor(t,e){this.q=t,this.p=[],this.n=[],this.t=[],this.a=[],this.i=[],this.sx=1,this.j=0,this.joints=[],this.M=null,this.sh=[0,0],this.eng=[],this.g=e&&t>1?new i(t):null}seg(t,e=3){return Math.max(e,Math.round(t*[.36,.55,1,1.45][this.q]))}both(t){for(let e of[1,-1])this.sx=e,t(e);this.sx=1}at(t,e,n,s,r,a,o,l=1){let c=this.M,h=new le().makeRotationFromEuler(new An(s,r,a));l!==1&&h.scale(new Z(l,l,l)),h.setPosition(t,e,n),this.M=c?c.clone().multiply(h):h,o(),this.M=c}put(t){let[e,n,s]=t;if(this.M){let r=this.M.elements;[e,n,s]=[r[0]*e+r[4]*n+r[8]*s+r[12],r[1]*e+r[5]*n+r[9]*s+r[13],r[2]*e+r[6]*n+r[10]*s+r[14]]}return[e*this.sx,n,s]}apart(t,e=-2.35){this.sh=[1.22,e],t(),this.sh=[0,0]}joint(t,e,n,s){if(this.q<1&&!Ge||this.joints.length>19){s();return}let r=rr(e),a=this.put(t);this.joints.push({p:a,a:[r[0],r[1]*this.sx,r[2]*this.sx],d:n+(this.sx>0?"R":"L")}),this.j=this.joints.length,s(),this.j=0}grid(t,e){let n=t.map(u=>u.map(M=>this.put(M))),s=n.length,r=n[0].length,a=e.closed?r:r-1,o=[],l=e.cr||.82;for(let u=0;u<s-1;u++)for(let M=0;M<a;M++){let y=(M+1)%r,v=n[u][M],w=n[u][y],b=n[u+1][y],_=n[u+1][M],S=sr(xi(b,v),xi(_,w)),C=gu(S);o.push(C>1e-9?[S[0]/C,S[1]/C,S[2]/C,C]:null)}let c=0;for(let u=0;u<s-1&&(e.all||Math.abs(c)<1e-7);u++){let M=0,y=0,v=0;for(let b of[n[u],n[u+1]])for(let _ of b)M+=_[0],y+=_[1],v+=_[2];let w=r*2;M/=w,y/=w,v/=w;for(let b=0;b<a;b++){let _=o[u*a+b],S=n[u][b],C=n[u+1][(b+1)%r];_&&(c+=e.up?_g(_,[e.up[0]*this.sx,e.up[1],e.up[2]])*_[3]:(_[0]*((S[0]+C[0])/2-M)+_[1]*((S[1]+C[1])/2-y)+_[2]*((S[2]+C[2])/2-v))*_[3])}}let h=(c<0?-1:1)*(e.inside?-1:1);if(h<0)for(let u of o)u&&(u[0]=-u[0],u[1]=-u[1],u[2]=-u[2]);let f=[];for(let u=0;u<a;u++){if(e.proj===0){f.push(0);continue}let M=0,y=0,v=0;for(let w=0;w<s-1;w++){let b=o[w*a+u];b&&(M+=Math.abs(b[1])*b[3],b[0]>0?y+=b[0]*b[3]:v-=b[0]*b[3])}f.push(e.proj===void 0&&M>=(y+v)*.95?0:y>v?1:2)}let d=new Array(s*r),g=this.g,m=this.sh,x=[0,0,0,0],p=e.lit===void 0?1:e.lit;for(let u=0;u<s-1;u++)for(let M=0;M<a;M++){let y=o[u*a+M];if(!y)continue;let v=typeof e.m=="function"?e.m(u,M):e.m;if(!v)continue;let w=v===uu&&g?g:this,b=y[0],_=y[1],S=y[2],C=f[M];for(let A=0;A<4;A++){let L=u+(A>1?1:0),V=A===1||A===2?M+1===r?0:M+1:M,D=0,k=0,I=0;for(let z=L-1;z<=L;z++)if(!(z<0||z>=s-1))for(let Y=V-1;Y<=V;Y++){let tt=Y;if(tt<0||tt>=a){if(!e.closed)continue;tt=tt<0?r-1:0}let H=o[z*a+tt];if(!H)continue;let lt=H[0],G=H[1],nt=H[2],it=H[3];lt*b+G*_+nt*S<l||(D+=lt*it,k+=G*it,I+=nt*it)}let U=Math.sqrt(D*D+k*k+I*I);U||(D=b,k=_,I=S,U=1),D/=U,k/=U,I/=U;let P=L*r+V,F=d[P];for(;F&&!(F.B===w&&F.mt===v&&F.pr===C&&F.x*D+F.y*k+F.z*I>.9996);)F=F.nx;if(!F){let z=n[L][V];F=d[P]={B:w,mt:v,pr:C,x:D,y:k,z:I,id:w.p.length/3,nx:d[P]},w.p.push(z[0],z[1],z[2]),w.n.push(D,k,I),v.c===void 0?C?w.t.push((z[2]+m[1]+ps)/Fi,1-(Ve[C>1?2:1]+(_o-Math.max(-.75,Math.min(1.86,z[1]+m[0])))*ar)):w.t.push((z[2]+ps)/Fi,1-(go-z[0])/Fi):w.t.push(or(v.k===5?Oi[0]+(Oi[1]-Oi[0])*Math.max(0,Math.min(1,e.heat?e.heat(L,V):.4)):v.c),.02),w.a.push(v.k,e.ao===void 0?1:typeof e.ao=="function"?e.ao(L,V):e.ao,p,this.j)}x[A]=F.id}h>0?w.i.push(x[0],x[1],x[2],x[0],x[2],x[3]):w.i.push(x[0],x[2],x[1],x[0],x[3],x[2])}}skin(t){let e=t.wall||.016,n=this.q<1,s=t.sym?2:1,r=new Set(t.z.map(_i)),a=new Set(t.s.map(S=>_i(t.closed===!1?S:(S+s)%s))),o=S=>t.closed===!1?S:(S%s+s)%s,l=[];for(let S of t.cuts||[])S.q>this.q||(l.push(S),t.sym&&!S.one&&!(S.s[0]<0||S.s[0]<1&&S.s[1]>1)&&l.push({...S,s:[2-S.s[1],2-S.s[0]]}));let c=S=>Math.min(t.ws||.012,(S.s[1]-S.s[0])*.2);for(let S of l){let C=n||!S.d?0:e;for(let A of C?[S.z[0],S.z[0]+C,S.z[1]-C,S.z[1]]:S.z)r.add(_i(A));for(let A of C?[S.s[0],S.s[0]+c(S),S.s[1]-c(S),S.s[1]]:S.s)a.add(_i(o(A)));if(S.n&&!n){let A=(S.z[1]-S.z[0]-2*e)/S.n;for(let L=1;L<S.n;L++)r.add(_i(S.z[0]+e+L*A-A*.12)),r.add(_i(S.z[0]+e+L*A))}}let h=[...r].sort((S,C)=>S-C).filter((S,C,A)=>!C||S-A[C-1]>2e-4),f=[...a].sort((S,C)=>S-C).filter((S,C,A)=>!C||S-A[C-1]>2e-4),d=(S,C,A)=>S>=C-1e-4&&S<=A+1e-4,g=(S,C,A)=>{let L=o(S-C.s[0]);return L>=A-1e-4&&L<=C.s[1]-C.s[0]-A+1e-4||A===0&&L>s-1e-4},m=t.rake||(()=>0),x=.001,p=(S,C)=>{let A=S+m(C,S),L=t.at(A,o(C));return[L[0],L[1],A]},u=h.map(S=>f.map(C=>{let A=p(S,C),L=0;if(!n)for(let U of l)U.d&&d(S,U.z[0]+e,U.z[1]-e)&&g(C,U,c(U))&&(L=U.n?U.d*(1-Math.min(1,((S-U.z[0]-e)/(U.z[1]-U.z[0]-2*e)*U.n+.001)%1/.88)*.9):U.d);if(!L)return A;let V=xi(p(S,C+x),p(S,C-x)),D=xi(p(S+x,C),p(S-x,C)),k=rr(sr(V,D)),I=t.at(S,o(C+s/2));return k[0]*(A[0]-I[0])+k[1]*(A[1]-I[1])<0&&(k=[-k[0],-k[1],-k[2]]),t.drop&&(k=[0,1,0]),[A[0]+k[0]*L,A[1]+k[1]*L,A[2]+k[2]*L]})),M=(S,C)=>{let A=(h[S]+h[S+1])/2,L=C<f.length-1?(f[C]+f[C+1])/2:o((f[C]+f[0]+s)/2),V=t.m;for(let D of l)d(A,D.z[0],D.z[1])&&g(L,D,0)&&(V=D.w&&!n&&D.d&&!(d(A,D.z[0]+e,D.z[1]-e)&&g(L,D,c(D)))?D.w:D.m===void 0?V:D.m);return V},y=t.cap||[1,1],v=S=>{let C=[0,0,0];for(let A of S)for(let L=0;L<3;L++)C[L]+=A[L]/S.length;return S.map(()=>C)},w=y[0]?1:0;w&&u.unshift(v(u[0]));let b=h.length-1;if(y[1]==="well"){let S=u[u.length-1],C=v(S)[0],A=(L,V)=>S.map(D=>[C[0]+(D[0]-C[0])*L,C[1]+(D[1]-C[1])*L,D[2]-V]);u.push(A(.93,0),A(.9,.55),v(A(.9,.55)))}else y[1]&&u.push(v(u[u.length-1]));let _=y[1]==="well";this.grid(u,{all:1,closed:t.closed!==!1,m:(S,C)=>S<w?y[0]===1?M(0,C):y[0]:S-w>=b?y[1]===1?M(b-1,C):_?S-w===b?re:$:y[1]:M(S-w,C),proj:t.proj,ao:_?S=>S-w>b+1?.3:1:t.ao,cr:t.cr,up:t.closed===!1?[0,1,0]:void 0,heat:t.heat&&((S,C)=>t.heat(h[Math.max(0,Math.min(b,S-w))],f[C])),lit:t.lit})}rows(t,e){let n=[],s=this.seg(e,1),r=t.map(a=>a[0]);for(let a=0;a<r.length-1;a++)for(let o=0;o<s;o++)n.push(r[a]+(r[a+1]-r[a])*o/s);return n.push(r[r.length-1]),n}cols(t,e=1,n=0){return Array.from({length:t},(s,r)=>n+r/t*e)}hull(t,e={}){let n=this.seg(e.n||5,2),s=[];for(let r=0;r<10;r++)for(let a=0;a<n;a++)s.push((r+a/n)/5);this.skin({m:Ne,...e,at:jl(t,e.crease),z:this.rows(t,e.k||3),s,sym:1})}pod(t,e={}){this.skin({m:Ne,...e,at:pu(t),z:this.rows(t,e.k||3),s:this.cols(this.seg(e.n||28,10))})}turn(t,e,n,s=24,r={}){let a=this.seg(s,8)*(r.petal&&this.q>0?2:1),o=n.map(([l,c],h)=>Array.from({length:a},(f,d)=>{let g=((r.petal&&this.q>0?(d>>1)+(d&1?.8:0):d)+(r.ph||0))/(r.petal&&this.q>0?a/2:a)*6.2831853,m=c;return[t+Math.cos(g)*m*(r.wx||1),e+Math.sin(g)*m*(r.wy||1),l]}));this.grid(o,{closed:1,m:(l,c)=>{let h=n[l+1][2]||r.m||$;return r.petal&&this.q>0&&c&1&&r.gap&&h===De?r.gap:h},heat:l=>n[l][3]||0,ao:r.ao||(l=>n[l][4]===void 0?1:n[l][4]),inside:r.inside,up:r.up,lit:r.lit,cr:r.cr})}disc(t,e,n,s,r,a={}){this.turn(t,e,[[n,s],[n+(a.d||0),.001,r]],a.n||18,{up:[0,0,a.up||1],...a})}foil(t,e={}){let n=this.q<1?[0,.06,1]:[0,.045,.1,.55,.93,1],s=e.plate?n.length-1:this.seg(e.n||7,3),r=t.length-1,a=this.seg(e.k||4,1),o=e.plate,l=y=>o?Math.min(1,.25+y*(o>1?24:9),.12+(1-y)*7):Math.max(.03,5.15*(.2969*Math.sqrt(y)-.126*y-.3516*y*y+.2843*y**3-.1036*y**4)),c=e.smooth?mo(t.map(([y,v,w],b)=>[b,...y,...v,w])):null,h=y=>{if(c){let b=c(y);return[[b[1],b[2],b[3]],[b[4],b[5],b[6]],b[7]]}let v=Math.min(r-1,Math.floor(y)),w=y-v;return[Ui(t[v][0],t[v+1][0],w),Ui(t[v][1],t[v+1][1],w),t[v][2]+(t[v+1][2]-t[v][2])*w]},f=y=>{let v=h(Math.max(0,y-.05)),w=h(Math.min(r,y+.05)),b=h(y);return rr(sr(xi(w[0],v[0]),xi(b[1],b[0])))},d=(y,v,w,b)=>{let[_,S,C]=h(y),A=f(y),L=[],V=[];for(let D=0;D<=s;D++){let k=D/s,I=o&&!v?n[D]<=.1?n[D]:.1+(w-.1)*(n[D]-.1)/.9:v+(w-v)*(v?k:(1-Math.cos(k*3.14159))/2),U=Ui(_,S,I),P=C*.5*l(I)*b*(v&&!D?.72:1);L.push([U[0]+A[0]*P,U[1]+A[1]*P,U[2]+A[2]*P]),V.push([U[0]-A[0]*P,U[1]-A[1]*P,U[2]-A[2]*P])}return[...L.reverse(),...V.slice(v?0:1)]},g=(y,v,w)=>{let b=y.map(_=>d(_,0,v(_),1));b.unshift(d(y[0],0,v(y[0]),.01)),b.push(d(y[y.length-1],0,v(y[y.length-1]),.01)),this.grid(b,{all:1,closed:1,m:w,proj:e.proj===void 0?Math.abs(f(r/2)[1])>.62?0:1:e.proj,cr:e.cr||.8})},m=e.flap&&this.q>0?Array.isArray(e.flap)?e.flap:[e.flap]:[],x=new Set;for(let y=0;y<r;y++)for(let v=0;v<=a;v++)x.add(_i(y+v/a));let p=.012*r;for(let y of m)for(let v of[y.a[0],y.a[0]+p,y.a[1]-p,y.a[1]])x.add(_i(v));let u=[...x].sort((y,v)=>y-v),M=e.m||Ne;g(u,y=>{for(let v of m)if(y>=v.a[0]+p-1e-4&&y<=v.a[1]-p+1e-4)return v.c;return 1},M);for(let y of m){let v=y.a[0]+p*2,w=y.a[1]-p*2,b=h(v),_=h(w),S=Ui(b[0],b[1],y.c),C=Ui(_[0],_[1],y.c),A=[0,1,2,3].map(L=>v+(w-v)*L/3);this.joint(Ui(S,C,.5),xi(C,S),y.d,()=>{let L=A.map(V=>d(V,y.c+.018,1,1));L.unshift(d(v,y.c+.018,1,.01)),L.push(d(w,y.c+.018,1,.01)),this.grid(L,{all:1,closed:1,m:y.m||M,proj:e.proj===void 0?Math.abs(f(r/2)[1])>.62?0:1:e.proj,cr:.8})})}}box(t,e,n,s,r,a,o,l=.02,c={}){this.q<1&&(l=0);let h=m=>{let x=s/2-m,p=r/2-m,u=l;return l?[[x,p-u],[x-u,p],[u-x,p],[-x,p-u],[-x,u-p],[u-x,-p],[x-u,-p],[x,u-p]]:[[x,p],[-x,p],[-x,-p],[x,-p]]},f=(m,x)=>h(x).map(p=>[t+p[0],e+p[1],m]),d=m=>h(0).map(()=>[t,e,m]),g=l?[d(n-a/2),f(n-a/2,l),f(n-a/2+l,0),f(n+a/2-l,0),f(n+a/2,l),d(n+a/2)]:[d(n-a/2),f(n-a/2,0),f(n+a/2,0),d(n+a/2)];this.grid(g,{all:1,closed:1,m:o,cr:.9,...c})}pipe(t,e,n=$,s=7,r=4){let a=t.length>2?mo(t.map((g,m)=>[m,...g])):null,o=this.seg(s,4),l=[],c=t.length-1,h=Math.max(1,a?this.seg(r,2):1);for(let g=0;g<=c*h;g++){let m=g/h;if(a){let x=a(m);l.push([x[1],x[2],x[3]])}else l.push(Ui(t[0],t[1],m))}let f=null,d=l.map((g,m)=>{let x=rr(xi(l[Math.min(l.length-1,m+1)],l[Math.max(0,m-1)]));f||(f=Math.abs(x[1])>.9?[1,0,0]:[0,1,0]);let p=rr(sr(x,f)),u=sr(p,x);return f=u,Array.from({length:o},(M,y)=>{let v=y/o*6.2831853,w=Math.cos(v)*e,b=Math.sin(v)*e;return[g[0]+p[0]*w+u[0]*b,g[1]+p[1]*w+u[1]*b,g[2]+p[2]*w+u[2]*b]})});d.unshift(l[0]&&d[0].map(()=>l[0])),d.push(d[1].map(()=>l[l.length-1])),this.grid(d,{all:1,closed:1,m:n})}engine(t,e,n,s,r={}){this.eng.push([t*this.sx,e,n+.2,s*(r.f||.92)]);let a=this.q,o=re,l=r.long||1;if(this.turn(t,e,[[n-1.05*l,s*.7,$],[n-.98*l,s*.98,$],[n-.76,s*1,$],[n-.75,s*1.12,_t],[n-.68,s*1.12,_t],[n-.67,s*1.02,$],[n-.52,s*1.02,De,.05],[n-.5,s*1.09,o],[n-.44,s*1.09,o],[n-.43,s*1.03,$]],26),this.turn(t,e,[[n-.45,s*1.05],[n-.3,s*1.08,De,.12],[n-.05,s*1.02,De,.5],[n+.25,s*.9,De,1]],18,{petal:1,gap:a>1?$:0,cr:.95}),this.turn(t,e,[[n+.25,s*.9],[n+.25,s*.84,re],[n+.02,s*.86,De,.9,.8],[n-.2,s*.74,De,.75,.55],[n-.22,s*.68,$,0,.5],[n-.3,s*.68,It],[n-.32,s*.6,It],[n-.4,s*.56,$,0,.5]],24,{up:[0,0,1],cr:.9}),this.disc(t,e,n-.4,s*.58,It,{d:.02,lit:.75}),a<1)return;this.turn(t,e,[[n-.4,s*.24],[n-.24,s*.2,$,0,.6],[n-.1,s*.02,De,.8]],12,{m:$});let c=a>1?9:6;for(let f=0;f<c;f++){let d=f/c*6.283,g=Math.cos(d),m=Math.sin(d),x=s*.035;this.grid([[[t+g*s*.2-m*x,e+m*s*.2+g*x,n-.3],[t+g*s*.2+m*x,e+m*s*.2-g*x,n-.3]],[[t+g*s*.66-m*x,e+m*s*.66+g*x,n-.3],[t+g*s*.66+m*x,e+m*s*.66-g*x,n-.3]]],{m:$,up:[0,0,1],ao:.6})}if(a<2||r.plain)return;let h=a>2?10:7;for(let f=0;f<h;f++){let d=(f+.5)/h*6.283,g=Math.cos(d),m=Math.sin(d);this.pipe([[t+g*s*1.13,e+m*s*1.13,n-.66],[t+g*s*1.13,e+m*s*1.13,n-.24]],.012+s*.02,_t,5)}}intake(t,e,n,s,r,a,o,l={}){let c=this.seg(l.n||26,10),h=(y,v,w=0)=>Array.from({length:c},(b,_)=>{let S=_/c*6.2831853,C=Math.cos(S),A=Math.sin(S),L=2/a;return[t+Math.sign(C)*Math.abs(C)**L*(s+y),e+Math.sign(A)*Math.abs(A)**L*(r+y),v+w*Math.sign(A)*Math.abs(A)**L]}),f=l.lip||.03,d=l.rake||0,g=[h(f,n+f*2.2,d),h(f*.9,n+f*.5,d),h(f*.45,n,d),h(0,n+f*.6,d),h(-f*.3,n+o*.4,d*.5),h(-f*.6,n+o)],m=l.m||_t;this.grid(g,{closed:1,m:y=>y<3?m:$,ao:y=>[1,1,1,.8,.4,.22][y]});let x=Math.min(s,r);if(this.grid([h(-f*.6,n+o),h(-f*.6,n+o).map(()=>[t,e,n+o])],{closed:1,m:_e,up:[0,0,-1],ao:.25}),this.q<1||l.nofan)return;let p=this.q>2?15:this.q>1?11:7,u=n+o-.06,M=Math.hypot(s,r)>x*1.75?x:Math.min(s,r);for(let y=0;y<p;y++){let v=y/p*6.283,w=v+3.6/p,b=Math.cos,_=Math.sin,S=M*.93,C=M*.26;this.grid([[[t+b(v)*C,e+_(v)*C,u],[t+b(w)*C,e+_(w)*C,u+.04]],[[t+b(v+.12)*S,e+_(v+.12)*S,u-.03],[t+b(w+.05)*S,e+_(w+.05)*S,u+.05]]],{m:re,up:[0,0,-1],ao:.45})}this.turn(t,e,[[u-.16,.001],[u-.1,M*.17,_t,0,.6],[u+.02,M*.27,_t,0,.4]],12)}crew(t,e,n=1){if(this.q<2)return;let s=n,r=this;r.at(0,t,e,-.12,0,0,()=>{r.turn(0,0,[[-.128*s,.001],[-.12*s,.05*s,Tt],[-.085*s,.098*s,Tt],[-.02*s,.128*s,Tt],[.05*s,.122*s,Tt],[.11*s,.075*s,Tt],[.13*s,.001,Tt]],18,{wx:.86,wy:1.02}),r.pod([[-.142*s,.05*s,.026*s,.03*s,.012*s,0,3],[-.11*s,.09*s,.04*s,.045*s,.012*s,0,3],[-.03*s,.116*s,.04*s,.04*s,.012*s,0,3]],{m:_e,n:14,k:1}),r.pod([[-.02*s,.018*s,.018*s,.01*s,.13*s],[.12*s,.014*s,.03*s,.03*s,.09*s]],{m:ye,n:8,k:1})}),r.pod([[e-.16*s,.1*s,.07*s,.1*s,t-.27*s],[e-.03*s,.17*s,.09*s,.13*s,t-.22*s],[e+.12*s,.16*s,.09*s,.12*s,t-.17*s]],{m:fu,n:14,k:2}),r.both(()=>{r.pipe([[.15*s,t-.17*s,e+.03*s],[.19*s,t-.3*s,e-.16*s],[.1*s,t-.25*s,e-.36*s]],.042*s,fu,7),r.box(.1*s,t-.25*s,e-.38*s,.05*s,.07*s,.05*s,_e,.01),r.box(.06*s,t-.17*s,e-.02*s,.028*s,.03*s,.24*s,ye,.004)}),r.box(0,t-.02*s,e+.17*s,.24*s,.26*s,.07*s,_e,.02),r.box(0,t-.2*s,e+.15*s,.4*s,.3*s,.08*s,$,.02),r.box(0,t-.25*s,e-.4*s,.24*s,.05*s,.03*s,$,.01),r.box(0,t-.2*s,e-.52*s,.36*s,.12*s,.1*s,_e,.02);for(let[a,o,l]of[[-.1,.075,du],[0,.09,du],[.1,.075,$l]])r.grid([[[(a-o/2)*s,t-.165*s,e-.467*s],[(a+o/2)*s,t-.165*s,e-.467*s]],[[(a-o/2)*s,t-.235*s,e-.467*s],[(a+o/2)*s,t-.235*s,e-.467*s]]],{m:l,up:[0,0,1],lit:.4})}canopy(t,e,n={}){let s=t[0][0],r=t[t.length-1][0],a=n.m||He,o=n.w||.045,l=[{z:[s,r],s:[-.045,.012],d:0,m:a},{z:[s,r],s:[.488,.545],d:0,m:a},{z:[s,s+o],s:[-.045,.545],d:0,m:a},{z:[r-o*1.4,r],s:[-.045,.545],d:0,m:a}];for(let h of e)l.push({z:[h-o/2,h+o/2],s:[-.045,.545],d:.011,m:a});n.spine&&l.push({z:[s,r],s:[.25-.012,.25+.012],d:.009,m:a});let c=this.seg(18,8);this.skin({at:pu(t),z:this.rows(t,5),s:Array.from({length:c+1},(h,f)=>-.045+.59*f/c),closed:!1,cap:[0,0],m:uu,cuts:l,wall:.008,ws:.004})}lift(t,e,n,s,r){this.at(t,e,n,Math.PI/2,0,0,()=>{this.turn(0,0,[[-.05,s*1.12],[.03,s*1.12,$],[.05,s,_t],[.02,s*.86,_t],[-.01,s*.84,It],[-.01,s*.62,It],[.025,s*.58,$],[.03,s*.2,$],[.045,.001,$]],20,{wy:r||1,up:void 0,lit:.55})})}lamp(t,e,n,s,r=.035){this.box(t,e,n,r,r*.7,r*1.8,s,r*.2)}shade(){let e=11.76470588235294,n=100,s=72,r=156,a=-4.25,o=-2.5,l=-7.4,c=n*s,h=new Uint8Array(c*r),f=this.p,d=this.i;for(let M=0;M<d.length;M+=3){let y=d[M]*3,v=d[M+1]*3,w=d[M+2]*3,b=(f[y]-a)*e,_=(f[y+1]-o)*e,S=(f[y+2]-l)*e,C=(f[v]-f[y])*e,A=(f[v+1]-f[y+1])*e,L=(f[v+2]-f[y+2])*e,V=(f[w]-f[y])*e,D=(f[w+1]-f[y+1])*e,k=(f[w+2]-f[y+2])*e,I=Math.max(1,Math.ceil(Math.sqrt(Math.max(C*C+A*A+L*L,V*V+D*D+k*k))*1.25)),U=1/I;for(let P=0;P<=I;P++)for(let F=0;F<=I-P;F++){let z=P*U,Y=F*U;h[(b+C*z+V*Y|0)+n*(_+A*z+D*Y|0)+c*(S+L*z+k*Y|0)]=1}}let g=[6,8,11,14][this.q],m=new Float32Array(g*3),x=[1.41,2.6,4.2,6.6,9.9,14.1],p=x.map(M=>1-M*.085/1.5),u=this.q>1?6:5;for(let M=0;M<g;M++){let y=.36+.62*(M+.5)/g,v=Math.sqrt(1-y*y),w=M*2.39996;m[M*3]=Math.cos(w)*v,m[M*3+1]=Math.sin(w)*v,m[M*3+2]=y}for(let M of this.g?[this,this.g]:[this]){let y=M.p,v=M.n,w=M.a,b=y.length/3;for(let _=0;_<b;_++){let S=_*3,C=v[S],A=v[S+1],L=v[S+2],V,D,k;if(A<.9&&A>-.9){let H=1/Math.sqrt(C*C+L*L);V=-L*H,D=0,k=C*H}else{let H=1/Math.sqrt(A*A+L*L);V=0,D=L*H,k=-A*H}let I=A*k-L*D,U=L*V-C*k,P=C*D-A*V,F=(y[S]+C*.12-a)*e,z=(y[S+1]+A*.12-o)*e,Y=(y[S+2]+L*.12-l)*e,tt=0;for(let H=0;H<g;H++){let lt=m[H*3],G=m[H*3+1],nt=m[H*3+2],it=V*lt+I*G+C*nt,ct=D*lt+U*G+A*nt,st=k*lt+P*G+L*nt;for(let vt=0;vt<u;vt++){let Gt=x[vt];if(h[(F+it*Gt|0)+n*(z+ct*Gt|0)+c*(Y+st*Gt|0)]){tt+=p[vt];break}}}w[_*4+1]*=1-.92*Math.min(1,tt/g*1.25)}}}geometry(){let t=new je,e=this.p.length/3,n=new Int16Array(e*4),s=new Uint8Array(e*4);for(let r=0;r<e;r++){for(let a=0;a<3;a++)n[r*4+a]=Math.round(this.n[r*3+a]*32767);s[r*4]=this.a[r*4],s[r*4+1]=Math.round(Math.max(0,Math.min(1,this.a[r*4+1]))*255),s[r*4+2]=Math.round(this.a[r*4+2]*255),s[r*4+3]=this.a[r*4+3]}return t.setAttribute("position",new pe(new Float32Array(this.p),3)),t.setAttribute("normal",new pe(n,4,!0)),t.setAttribute("uv",new pe(new Float32Array(this.t),2)),t.setAttribute("mt",new pe(s,4,!1)),t.setIndex(e>65535?new pe(new Uint32Array(this.i),1):new pe(new Uint16Array(this.i),1)),t.computeBoundingSphere(),t}};var $e=6.2831853,me=Math.cos,ie=Math.sin,lr=[0,2],Ql=(i,t,e,n,s,r=0)=>i.map(a=>[a[0]*t+e,a[1]*s+r,a[2]*n,a[3]*s+r,a[4]*n,a[5]*s+r,a[6]*n,a[7]*s+r,a[8]*n,a[9]*s+r,a[10]*s+r]),Je=(i,t,e,n,s,r,a=Tt,o={})=>{let l=i.seg(o.n||44,12),c=i.seg(o.k||10,4);i.grid(Array.from({length:l+1},(h,f)=>{let d=(o.a0||0)+f/l*(o.arc||$e);return Array.from({length:c},(g,m)=>{let x=m/c*$e,p=s+me(x)*r;return[t+me(d)*p*(o.wx||1),e+ie(d)*p*(o.wy||1),n+ie(x)*(o.d||r)]})}),{closed:1,all:1,m:a,lit:o.lit,ao:o.ao})},on=(i,t,e,n,s,r,a={})=>i.turn(t,e,Array.from({length:9},(o,l)=>{let c=l/8*Math.PI;return[n-me(c)*s*(a.l||1),Math.max(.001,ie(c)*s),r]}),a.n||20,{lit:a.lit,up:a.up}),zi=(i,t,e,n,s=Ne,r={})=>{let a=t.reduce((f,d)=>f+d[0],0)/t.length,o=t.reduce((f,d)=>f+d[1],0)/t.length,l=(f,d)=>t.map(([g,m,x=0])=>[a+(g-a)*f,e+x+d,o+(m-o)*f]),c=(f,d=0)=>t.map(()=>[a,e+f+d,o]),h=t.reduce((f,d)=>f+(d[2]||0),0)/t.length;i.grid([c(n/2+(r.dome||0),h),l(.9,n/2),l(1,0),l(.9,-n/2),c(-n/2,h)],{all:1,closed:1,m:f=>f===1&&r.edge?r.edge:f>2?r.under||$:s,cr:.9,lit:r.lit})},_u=i=>({hornet:t=>{i.body(t,Ql(i.NEEDLE,.66,-.25,.92,.98,.04),{can:[[-1.42,.04,.02],[-1.15,.18,.14],[-.7,.28,.26],[-.2,.31,.32],[.25,.27,.3],[.55,.2,.22]],hoops:[-.72,.12],crew:[.62,-.18],cuts:[{z:[-3.15,1.75],s:[.62,1.38],d:0,m:He},{z:[-2.3,-1.7],s:[-.22,.22],d:.012},{z:[.7,1.3],s:[.3,.52],d:-.05,n:6,m:$},{z:[-1.2,-.5],s:[.4,.56],d:.012,q:1}]}),t.both(()=>{t.at(.2,-0,-2.5,0,.25,0,()=>{on(t,0,0,0,.17,It,{l:1.5,lit:.32,n:6}),Je(t,0,0,.06,.165,.03,$,{n:24})}),t.foil([[[.1,-.15,-3],[.24,-.15,-2.6],.07],[[.36,-.2,-3.5],[.44,-.2,-3.2],.06],[[.2,-.22,-4],[.24,-.22,-3.9],.03]],{m:Tt,k:3,smooth:1}),t.q>0&&t.pipe([[.1,.12,-2.55],[.34,.42,-3.1],[.5,.44,-3.7]],.014,$,5)});let e=7;for(let n=0;n<e;n++){let s=1.55+n*.3,r=.44*(1-(n/e)**1.8*.72),a=.44*(1-((n+1)/e)**1.8*.72);t.turn(0,.14,[[s-.02,r*.8],[s,r*1.04,n&1?$:ye],[s+.12,r*1.08,n&1?$:Ne],[s+.27,a*1.03,n&1?$:Ne],[s+.3,a*.8,It]],26,{wx:1.1,lit:.6})}t.turn(0,.14,[[3.6,.13],[3.7,.1,_t],[3.9,.045,_t],[4.32,.012,re],[4.36,.001,It]],14,{lit:1}),t.both(()=>{t.pod([[-.85,.05,.05,.05,-.05,1.22],[-.6,.17,.16,.15,-.05,1.22,2.6],[.2,.26,.25,.22,-.05,1.22,2.8],[1.6,.27,.26,.23,-.04,1.22,2.8],[2.5,.22,.2,.2,-.03,1.22,2.5]],{cap:[1,"well"],cuts:[{z:[-.85,-.55],s:[0,1],d:0,m:$,one:1},{z:[.3,.55],s:[0,1],d:0,m:$,one:1},{z:[.8,1.05],s:[0,1],d:0,m:$,one:1},{z:[1.3,1.55],s:[0,1],d:0,m:$,one:1},{z:[-.35,.15],s:[.3,.45],d:-.04,n:5,m:$,q:1},{z:[1.75,2.3],s:[.18,.32],d:-.04,n:5,m:$,q:1}]}),t.joint([.5,.2,.8],[0,0,1],"wvA",()=>{t.foil([[[.4,.2,-.35],[.5,.22,1.5],.16],[[1.4,.48,.15],[1.45,.5,1.65],.1],[[2.62,.98,.95],[2.66,1,1.8],.035]],{k:5,flap:{a:[.4,1.8],c:.74,d:"el"}});for(let n of t.q>1?[.75,1.1,1.5,1.95]:[])t.pipe([[n,.33+(n-.7)*.31,0+(n-.6)*.42],[n+.1,.36+(n-.7)*.32,1.35+(n-.7)*.12]],.013,$,5);t.pod([[.55,.02,.02,.02,1,2.66],[.8,.055,.05,.05,1,2.66],[1.9,.05,.05,.05,1,2.66],[2.15,.02,.02,.02,1,2.66]],{m:$,n:12,k:2}),i.nav(t,2.66,1.06,1.3)}),t.joint([.5,-.12,.8],[0,0,1],"wvB",()=>{t.foil([[[.4,-.1,.05],[.5,-.1,1.55],.14],[[2.25,-.58,1.1],[2.28,-.58,1.72],.035]],{m:Tt,k:4,flap:{a:[.25,.9],c:.72,d:"el"}})}),t.foil([[[1.24,.16,1.5],[1.24,.16,2.6],.09],[[1.42,.86,2.5],[1.44,.87,3.05],.035]],{k:3,flap:{a:[.14,.88],c:.7,d:"rud"}}),t.q>1&&(t.pipe([[1,.1,.4],[.95,.16,1.2],[1.05,.14,2.2]],.024,wt,7),t.pipe([[.36,.34,.75],[.44,.4,1.15],[.36,.34,1.6]],.022,_t,6),t.box(1.22,.23,-.1,.12,.05,.22,$,.014)),t.q>0&&t.lift(1.22,-.26,.6,.16,1.6),t.engine(1.22,-.03,2.78,.23)}),t.q>0&&(t.lift(0,-.28,-.9,.18,1.5),t.foil([[[0,.52,.55],[0,.55,1.5],.07],[[0,.95,1.2],[0,.95,1.65],.02]],{m:ye,k:2})),t.lamp(0,.98,1.55,We)},manta:t=>{let e=[[-2.5,-.04,.12,-.045,.26,-.06,.32,-.1,.2,-.14,-.15],[-2,.08,.24,.07,.42,.02,.5,-.07,.36,-.16,-.18],[-1.1,.26,.3,.24,.54,.13,.68,-.03,.5,-.2,-.23],[0,.4,.32,.37,.6,.2,.78,0,.58,-.22,-.26],[1.2,.38,.3,.35,.56,.2,.72,.01,.52,-.2,-.24],[2.3,.24,.22,.22,.4,.13,.5,.02,.36,-.13,-.16],[2.9,.14,.14,.13,.24,.08,.3,.02,.22,-.06,-.08]];if(i.body(t,e,{e:2.6,can:[[-1.5,.06,.02],[-1.15,.22,.11],[-.55,.34,.2],[.05,.36,.24],[.6,.3,.2],[1,.18,.1]],hoops:[-.55,.5],frame:{spine:1},crew:[.5,-.05,.92],deep:.32,cuts:[{z:[-2.5,2.9],s:[.64,1.36],d:0,m:He},{z:[1.2,1.9],s:[-.2,.2],d:-.04,n:7,m:$}]}),t.both(()=>{t.foil([[[.34,-.06,-2.35],[.46,-.04,-1.75],.12],[[.62,-.1,-3],[.74,-.08,-2.55],.09],[[.5,-.14,-3.55],[.58,-.13,-3.35],.04]],{smooth:1,k:4,m:Tt}),on(t,.42,.04,-1.98,.075,It,{lit:.6,n:10});let n=(s,r,a,o,l)=>t.foil([s,r].map(([c,h,f,d],g)=>[[c,h,f],[c+.04,h+.02,d],g?o:a]),l);t.foil([[[.45,.04,-1.75],[.5,.05,2.2],.34],[[1.1,.06,-.95],[1.14,.08,1.95],.2]],{k:5,n:10}),t.joint([1.1,.07,.5],[0,.02,1],"wvA",()=>{if(t.foil([[[1.12,.06,-.93],[1.16,.08,1.95],.19],[[1.6,.1,-.35],[1.66,.12,1.8],.13],[[2.1,.16,.4],[2.16,.18,1.75],.07],[[2.5,.26,1.1],[2.56,.28,1.85],.045],[[2.78,.42,1.75],[2.8,.43,2.1],.02]],{k:4,n:9,smooth:1,flap:{a:[.2,1.7],c:.82,d:"el",m:Tt}}),t.q>0)for(let s=0;s<6;s++){let r=1.25+s*.2,a=-.55+s*.27;t.box(r,.145+s*.008-(s>3?.012:0),a+.38,.03,.02,.5-s*.05,It,.006,{lit:.55})}i.nav(t,2.62,.33,1.4)});for(let s=0;s<(t.q>0?6:3);s++){let r=-.9+s*.27;t.foil([[[.52+s*.012,.15,r],[.5+s*.012,.13,r+.2],.02],[[.86+s*.01,.13,r+.18],[.85+s*.01,.1,r+.36],.015]],{m:s&1?Tt:$,k:2,n:5}),t.q>1&&t.box(.69+s*.01,.125,r+.3,.26,.012,.02,It,.003,{lit:.7})}t.pod([[.6,.02,.02,.02,.1,.62],[.95,.17,.12,.13,.08,.62,2.8],[2.2,.2,.15,.15,.05,.62,2.8],[2.6,.17,.13,.14,.04,.62]],{cap:[1,"well"],n:20,cuts:[{z:[1.2,1.9],s:[.16,.34],d:-.035,n:7,m:$}]}),t.q>1&&t.intake(.62,.17,.75,.13,.05,2.4,.3,{lip:.018,n:16,nofan:1,m:He}),t.foil([[[.62,.18,1.7],[.62,.16,2.6],.07],[[.86,.62,2.55],[.88,.62,2.95],.025]],{m:Tt,k:3,flap:{a:[.15,.88],c:.68,d:"rud"}}),t.q>0&&t.lift(1,-.12,.6,.2,1.8),t.engine(.62,.05,2.86,.19)}),t.joint([0,.04,2.9],[0,1,0],"tail",()=>{let n=t.q>0?9:4;for(let s=0;s<n;s++){let r=2.85+s*.155*(9/n),a=.115*(1-s/n*.72);t.turn(0,.04+s*.012,[[r,a*.6],[r+.03,a,s%3?$:Tt],[r+.1,a*.92,s%3?$:Tt],[r+.15,a*.5,It]],12,{lit:.7})}t.foil([[[0,.15,4.18],[0,.15,4.42],.03],[[.14,.15,4.36],[.12,.15,4.44],.012]],{m:Tt,k:1})}),t.q>0){t.lift(0,-.25,-.9,.24,1.5);for(let n of[-.12,.12])t.box(n,.02,-2.3,.03,.015,.3,It,.004,{lit:.5})}},vulcan:t=>{let e=[[-4.7,-.12,.03,-.125,.06,-.14,.08,-.17,.06,-.2,-.21],[-4.2,-.05,.08,-.055,.14,-.08,.18,-.14,.13,-.2,-.22],[-3,.04,.12,.035,.2,-.01,.25,-.1,.18,-.22,-.24],[-1.4,.14,.16,.13,.27,.06,.34,-.06,.25,-.24,-.27],[0,.22,.2,.21,.36,.12,.46,-.04,.36,-.26,-.3],[1.1,.24,.24,.23,.42,.14,.54,-.02,.44,-.26,-.3],[1.7,.2,.22,.19,.38,.12,.48,-.02,.38,-.22,-.26]];if(i.body(t,e,{can:[[-2.55,.03,.02],[-2.3,.14,.12],[-1.9,.22,.24],[-1.5,.24,.29],[-1.15,.21,.24],[-.9,.16,.14]],hoops:[-1.95,-1.2],crew:[.42,-1.55,.78],deep:.24,cuts:[{z:[-4.7,-4.3],s:lr,d:0,m:_t,one:1},{z:[-4.3,1.7],s:[.62,1.38],d:0,m:He},{z:[-3.7,-2.9],s:[.3,.5],d:-.03,n:5,m:$}]}),t.box(0,.36,.5,.62,.36,1.9,$,.05),t.both(()=>{t.at(.3,.52,.5,0,0,-.62,()=>{if(t.box(.08,.1,0,.36,.34,1.86,_t,.04),t.box(.08,.3,0,.3,.09,1.78,Tt,.03),t.q>0){for(let n=0;n<6;n++)if(t.box(.08,.36,-.74+n*.295,.2,.05,.1,wt,.012),t.q>1)for(let s=0;s<4;s++)t.box(.275,-.02+s*.055,-.74+n*.295,.04,.02,.2,re,.004)}})}),t.box(0,.86,.35,.42,.24,1.3,re,.05),t.q>0)for(let n=0;n<9;n++)t.box(0,.99,-.18+n*.13,.4,.035,.05,_t,.008);t.intake(0,1.1,-.42,.24,.13,4,.55,{lip:.035,n:26,m:Tt,rake:.05}),t.box(0,1.1,.14,.5,.26,.42,Tt,.06),t.joint([0,.62,-.62],[0,0,1],"spA",()=>{t.turn(0,.62,[[-.7,.05],[-.69,.2,wt],[-.63,.2,wt],[-.62,.16,$],[-.56,.16,$]],18,{});for(let n=0;n<5;n++){let s=n/5*$e;t.box(me(s)*.12,.62+ie(s)*.12,-.705,.045,.045,.03,$,.01)}}),t.turn(0,.3,[[-.66,.05],[-.65,.15,_t],[-.58,.15,_t],[-.57,.1,$]],16),t.q>0&&t.both(()=>t.pipe([[.17,.62,-.655],[.14,.3,-.62]],.03,_e,6)),t.both(()=>{let n=t.q>0?6:3;for(let s=0;s<n;s++){let r=-.28+s*1.5/n,a=.1*(s&1);t.pipe([[.52,.5,r],[.86,.46,r+.05],[1.12,.62,r+.22],[1.26+a,.98,r+.55]],.072,De,9,5),t.at(1.26+a,.98,r+.55,-.82,.3,0,()=>{t.turn(0,0,[[-.02,.07],[.02,.095,re],[.13,.1,De,.9],[.13,.07,De,1],[.02,.05,It]],12,{lit:.9})})}}),t.turn(0,.2,[[1.62,.3],[1.66,.62,$],[1.8,.7,_t],[1.92,.7,_t],[1.94,.6,$]],34),t.turn(0,.2,[[2.6,.58],[2.62,.74,_t],[2.78,.76,Tt],[2.96,.7,_t],[2.98,.6,$]],34),t.joint([0,.2,2.27],[0,0,1],"spB",()=>{t.turn(0,.2,[[1.9,.3],[1.94,.42,wt],[2.6,.38,wt],[2.64,.3,$]],24);let n=t.q>1?22:t.q>0?14:8;for(let s=0;s<(t.q>0?3:1);s++)for(let r=0;r<n;r++){let a=(r+s*.33)/n*$e,o=2+s*.22;t.grid([[[me(a)*.4,.2+ie(a)*.4,o],[me(a+.1)*.4,.2+ie(a+.1)*.4,o+.14]],[[me(a+.05)*.61,.2+ie(a+.05)*.61,o-.02],[me(a+.2)*.61,.2+ie(a+.2)*.61,o+.15]]],{m:s&1?_t:re,up:[0,0,-1],ao:.8})}});for(let n=0;n<8;n++){let s=(n+.5)/8*$e;t.pipe([[me(s)*.68,.2+ie(s)*.68,1.86],[me(s)*.72,.2+ie(s)*.72,2.7]],.034,n&1?Tt:_t,7)}t.q>0&&Je(t,0,.2,2.27,.44,.02,It,{lit:.8}),t.engine(0,.2,3.25,.5),t.both(()=>{t.pod([[-1.3,.04,.04,.04,-.2,1.62],[-.9,.17,.15,.15,-.2,1.62,3],[1.4,.21,.19,.17,-.18,1.62,3.2],[2.2,.16,.15,.15,-.17,1.62,2.6]],{cap:[1,"well"],n:20,cuts:[{z:[-1.3,-1],s:[0,1],d:0,m:re,one:1},{z:[-.6,.2],s:[.17,.33],d:.014},{z:[.6,1.2],s:[.17,.33],d:-.03,n:6,m:$}]});for(let[n,s,r]of[[-1,-.55,.045],[-.6,-.5,.045],[.9,.7,.055],[1.5,1.3,.055]])t.pipe([[.36,.02,n],[1,-.02,(n+s)/2],[1.52,-.16,s]],r,r>.05?Tt:_t,8);t.q>1&&(t.pipe([[.4,.12,-.85],[1,.06,.2],[1.5,-.06,.6]],.02,wt,6),t.pipe([[.34,.1,-3.1],[.4,.16,-2.2],[.4,.2,-1]],.026,_t,6)),t.foil([[[1.8,-.18,.2],[1.8,-.17,1.5],.07],[[2.35,-.3,.9],[2.36,-.3,1.55],.025]],{m:Tt,k:3,flap:{a:[.15,.9],c:.7,d:"el"}}),i.nav(t,2.34,-.28,1.1),t.engine(1.62,-.17,2.48,.17),t.q>0&&t.lift(1.62,-.36,.3,.16,1.8),t.foil([[[.14,-.1,-4.2],[.18,-.1,-3.75],.06],[[.95,-.18,-3.75],[.98,-.18,-3.42],.03]],{m:Tt,k:3,flap:{a:[.2,.9],c:.66,d:"el"}}),t.foil([[[.62,.5,2],[.62,.5,2.8],.08],[[1.05,1.5,2.55],[1.05,1.52,3.2],.06]],{m:$,k:3,plate:1})}),i.wing(t,1.45,1.46,2.4,3.3,.12),t.lamp(0,1.62,3.2,We,.05),t.q>0&&t.lift(0,-.28,-1.4,.2,1.8)},reliquary:t=>{let e=[[-2.9,.18,.1,.12,.26,0,.3,-.12,.22,-.26,-.28],[-2.4,.34,.14,.25,.36,.06,.42,-.1,.32,-.32,-.34],[-1.2,.5,.17,.38,.42,.14,.5,-.08,.4,-.36,-.38],[.6,.62,.2,.46,.46,.18,.54,-.06,.44,-.38,-.4],[2.2,.62,.2,.46,.46,.18,.54,-.06,.44,-.36,-.38],[2.9,.5,.17,.38,.4,.14,.46,-.06,.38,-.3,-.32]];i.body(t,e,{crease:[1,1,0,1,1,0],n:3,e:2.2,s1:.2,can:[[-1.75,.06,.02],[-1.45,.2,.16],[-.95,.27,.27],[-.4,.27,.28],[.05,.2,.18]],hoops:[-1.25,-.8,-.35],frame:{spine:1,m:wt,w:.05},crew:[.66,-.7,.9],deep:.34,cuts:[{z:[-2.9,2.9],s:[.62,1.38],d:0,m:$}]}),t.turn(0,-.04,[[-2.96,.001],[-2.97,.1,It],[-2.96,.24,It],[-2.94,.25,wt],[-3.02,.27,wt],[-3.02,.33,wt],[-2.86,.36,wt],[-2.8,.3,$]],32,{up:[0,0,-1],lit:.75});let n=t.q>1?12:8;if(t.q>0)for(let r=0;r<n;r++){let a=r/n*$e;t.pipe([[me(a)*.09,-.04+ie(a)*.09,-3],[me(a)*.25,-.04+ie(a)*.25,-3]],.012,wt,5),t.q>1&&Je(t,me(a+$e/n/2)*.19,-.04+ie(a+$e/n/2)*.19,-3,.042,.008,wt,{n:12,k:5})}if(Je(t,0,-.04,-3,.09,.014,wt,{n:20}),t.both(()=>t.foil([[[.02,-.26,-4.4],[.1,-.2,-2.7],.08],[[.3,-.3,-3.3],[.34,-.26,-2.6],.06]],{m:Tt,k:3})),t.pipe([[0,.3,-2.95],[0,.42,-3.25],[0,.3,-3.55]],.02,wt,6),on(t,0,.28,-3.58,.05,It,{lit:1,n:10}),t.q>0)for(let r=0;r<(t.q>1?11:6);r++){let a=.35+r*(t.q>1?.235:.43);t.foil([[[0,.6,a],[0,.6,a+.14],.035],[[0,.8,a+.06],[0,.8,a+.09],.012]],{m:wt,k:1,n:4}),on(t,0,.82,a+.075,.026,wt,{n:8})}let s=(r,a,o,l,c,h,f={})=>{let d=t.seg(10,4),g=[];for(let m=0;m<=d;m++){let x=m/d,p=l/2,u=x<.5?-c/2+x*2*c*.62:0,M=Math.max(0,(x-.5)*2),y=x<.5?p:p*(1-M**1.7),v=x<.5?u:-c/2+c*.62+M*c*.38;g.push([[r,a+v,o-y],[r,a+v,o+y]])}t.grid(g,{m:h,up:[1,0,0],lit:f.lit})};t.both(()=>{let r=t.q>0?5:3;for(let o=0;o<r;o++){let l=.45+o*2.2/r;s(.556,.03,l,.25,.44,It,{lit:.42}),t.q>0&&(t.pipe([[.565,-.2,l-.14],[.565,.08,l-.14],[.565,.27,l],[.565,.08,l+.14],[.565,-.2,l+.14]],.016,wt,5,3),t.pipe([[.566,-.2,l],[.566,.24,l]],.008,wt,4),t.q>1&&t.pipe([[.566,.04,l-.12],[.566,.04,l+.12]],.007,wt,4));let c=l+1.1/r;o<r&&(t.pipe([[.48,.42,c],[.86,.48,c],[1.22,.28,c],[1.36,0,c]],.045,Tt,7,4),t.q>0&&t.foil([[[1.36,.1,c-.06],[1.36,.1,c+.06],.08],[[1.36,.62,c-.02],[1.36,.62,c+.02],.02]],{m:wt,k:1,n:4}))}t.pod([[-1,.05,.05,.05,-.12,1.5],[-.6,.22,.24,.18,-.12,1.5,3.4],[.6,.29,.31,.2,-.1,1.5,3.6],[2.1,.29,.31,.2,-.08,1.5,3.6],[2.6,.23,.24,.18,-.08,1.5,2.8]],{cap:[1,"well"],n:24,cuts:[{z:[-1,-.68],s:[0,1],d:0,m:wt,one:1},{z:[0,.5],s:[-.06,.09],d:-.03,m:It},{z:[.7,1.2],s:[-.06,.09],d:-.03,m:It},{z:[1.4,1.9],s:[-.06,.09],d:-.03,m:It},{z:[2.3,2.45],s:[0,1],d:0,m:wt,one:1}]}),t.foil([[[1.72,-.1,-.2],[1.72,-.08,2.1],.12],[[2.5,-.24,.9],[2.52,-.23,2.1],.04]],{k:4,flap:{a:[.2,.9],c:.76,d:"el"}}),i.nav(t,2.52,-.2,1.3);let a=(o,l,c,h,f)=>{t.at(o,l,c,.13,0,0,()=>{t.box(0,f*.28,0,h,f*.56,h,Ne,.03,{proj:1});for(let d of t.q>0?[.1,.3,.52]:[.52])t.box(0,f*d,0,h*1.12,f*.03,h*1.12,wt,.01);if(t.q>0){s(h*.51,f*.41,0,h*.5,f*.16,It,{lit:.6});for(let[d,g]of[[1,1],[1,-1],[-1,1],[-1,-1]])t.at(d*h*.44,f*.56,g*h*.44,Math.PI/2,0,0,()=>t.turn(0,0,[[0,.03],[-.05,.034,Tt],[-f*.15,.001,wt]],6))}t.at(0,f*.56,0,Math.PI/2,0,0,()=>t.turn(0,0,[[0,h*.62],[-.02,h*.6,Tt],[-f*.2,h*.33,Tt],[-f*.44,.02,Tt],[-f*.5,.001,wt]],8,{cr:.99})),on(t,0,f*1.07,0,.035,It,{lit:1,n:8})})};a(.42,.34,2.35,.34,1.35),t.q>0&&a(1.5,.14,2,.2,.72),t.q>0&&t.lift(1.5,-.32,.7,.2,1.6),t.q>1&&(t.pipe([[.4,-.3,-2.3],[.5,-.3,-.5],[.52,-.3,1.8]],.03,wt,6),t.box(.5,-.08,-1.7,.03,.12,.5,wt,.008)),t.engine(1.5,-.08,2.9,.22)}),t.engine(0,.1,3.2,.34),t.q>0&&(t.lift(0,-.38,-1.4,.24,1.3),t.lift(0,-.4,1.4,.26,1.3)),Je(t,0,.98,2.55,.3,.02,wt,{n:32}),t.lamp(0,.98,2.6,We,.05)},ophidian:t=>{let e=t.q>0?11:6,n=-2.5,s=3;for(let a=0;a<e;a++){let o=a/(e-1),l=n+(s-n)*o,c=(s-n)/e,h=.4+.26*ie(Math.PI*Math.min(1,o*1.15+.08))-(o>.75?(o-.75)*.7:0),f=h*.74,d=.06+.16*ie(o*3.1+.2);t.pod([[l-c*.5,h*.62,f*.56,f*.5,d,0,2.5],[l-c*.34,h*.94,f*.9,f*.56,d,0,2.6],[l+c*.25,h*1.05,f*1.04,f*.6,d+.005,0,2.7],[l+c*.64,h*1,f*1,f*.56,d+.01,0,2.7]],{n:24,k:2,cap:[$,$],cuts:[{z:[l-c*.5,l+c*.64],s:[.56,.94],d:0,m:$},{z:[l-c*.1,l+c*.42],s:[.18,.32],d:.02,m:Tt,q:1}]}),t.q>0&&t.turn(0,d+.02,[[l+c*.5,h*.7],[l+c*.62,h*.76,It],[l+c*.7,h*.6,$]],20,{wy:.78,lit:.42}),t.foil([[[0,d+f*.95,l-c*.15],[0,d+f*.95,l+c*.4],.05],[[0,d+f*.95+.17+.16*ie(Math.PI*o),l+c*.42],[0,d+f*.95+.17+.16*ie(Math.PI*o),l+c*.55],.012]],{m:ye,k:1,n:5})}let r=[[-4.5,0,.1,-.01,.2,-.05,.24,-.1,.16,-.14,-.15],[-4.1,.13,.2,.11,.36,.03,.42,-.08,.3,-.16,-.18],[-3.4,.27,.26,.24,.5,.12,.6,-.05,.44,-.18,-.2],[-2.7,.33,.24,.3,.46,.17,.56,-.02,.4,-.18,-.2],[-2.2,.28,.2,.25,.36,.14,.44,0,.32,-.14,-.16]];t.hull(r,{cuts:[{z:[-4.5,-4.28],s:lr,d:0,m:$,one:1},{z:[-3.9,-3.2],s:[-.16,.16],d:.018,m:Tt},{z:[-3.75,-3.35],s:[.36,.47],d:-.03,m:It,q:0},{z:[-4.3,-2.2],s:[.62,1.38],d:0,m:$}]}),t.both(()=>{t.foil([[[.24,-.1,-4.35],[.3,-.1,-4.05],.09],[[.3,-.32,-4.45],[.32,-.3,-4.28],.055],[[.3,-.58,-4.72],[.31,-.57,-4.68],.012]],{m:_t,k:3,smooth:1}),t.q>0&&on(t,.305,-.55,-4.68,.028,It,{lit:1,n:8}),t.foil([[[.34,.16,-3.85],[.42,.2,-3.1],.06],[[.62,.42,-3.1],[.6,.44,-2.85],.02]],{m:ye,k:2})}),t.both(()=>{let a=t.q>0?6:4;for(let o=0;o<a;o++){let l=o/(a-1),c=-.35+l*1.15,h=1.55-Math.abs(l-.45)*.75,f=-2.35+l*.95,d=.42,g=.16+l*.06;t.joint([d,g,f],[0,.25,1],"hood",()=>t.at(d,g+o*.012,f,0,-c,.16+l*.05,()=>{zi(t,[[0,-.22],[h*.55,-.3],[h,-.06],[h*.9,.2],[h*.4,.28],[0,.2]],0,.05,o&1?Tt:Ne,{edge:$,dome:.02}),t.q>0&&(t.box(h*.45,.034,0,h*.6,.014,.03,It,.004,{lit:.55}),t.pipe([[.02,.03,-.1],[h*.6,.05,-.2]],.014,_t,5))}))}}),t.canopy([[-2.3,.05,.02,.05,.36],[-1.95,.24,.2,.05,.4],[-1.4,.33,.32,.05,.46],[-.85,.32,.33,.05,.5],[-.35,.22,.2,.05,.54]],[-1.7,-.8],{spine:1}),t.q>1&&t.crew(.74,-1.05,.9),t.both(()=>{t.pod([[0,.05,.05,.05,.02,1.02],[.35,.22,.2,.2,.02,1.04,2.7],[1.8,.28,.27,.23,.02,1.02,2.8],[2.6,.23,.22,.21,.03,.98]],{cap:[1,"well"],n:22,cuts:[{z:[0,.28],s:[0,1],d:0,m:$,one:1},{z:[.6,1.2],s:[.17,.33],d:.016,m:Tt},{z:[1.5,2.1],s:[.17,.33],d:-.04,n:6,m:$},{z:[.7,1.9],s:[-.06,.06],d:-.03,n:9,m:It,q:1}]}),t.foil([[[1.24,.02,.4],[1.26,.03,2.3],.13],[[2.3,-.3,1.6],[2.34,-.29,2.3],.04]],{k:5,flap:{a:[.2,.9],c:.74,d:"el"}});for(let a=0;a<(t.q>0?4:0);a++)t.foil([[[1.45+a*.24,-.04-a*.075,.72+a*.27],[1.45+a*.24,-.04-a*.075,.95+a*.27],.03],[[1.5+a*.24,0-a*.075,.36+a*.3],[1.51+a*.24,0-a*.075,.44+a*.3],.01]],{m:ye,k:1});i.nav(t,2.32,-.27,1.8),t.foil([[[.98,.24,1.5],[.98,.24,2.5],.1],[[1.36,1,2.5],[1.4,1.02,3.1],.03]],{k:4,flap:{a:[.12,.88],c:.7,d:"rud"}}),t.q>0&&t.lift(1.02,-.22,.9,.18,1.7),t.q>1&&t.pipe([[.55,.2,.4],[.78,.26,.9],[.8,.2,2]],.026,wt,7),t.engine(1,.03,2.88,.24)}),t.joint([0,.1,3.2],[1,0,0],"tail",()=>{for(let a=0;a<5;a++){let o=3.2+a*.17,l=.2-a*.03;t.turn(0,.12+a*.05,[[o,l*.55],[o+.03,l,a&1?ye:Tt],[o+.12,l*.95,a&1?ye:Tt],[o+.16,l*.5,It]],16,{wx:1.2,lit:.6})}}),t.q>0&&t.lift(0,-.2,-1.2,.2,1.6)},wraith:t=>{let e=(n,s)=>t.joint([0,-26-n%3*5,0],n%2?[1,0,0]:[.4,0,1],"fl"+"ABCD"[n%4],s);if(on(t,0,.14,.55,.34,It,{lit:1,n:24}),t.joint([0,.14,.55],[.3,1,.2],"spA",()=>{if(Je(t,0,.14,.55,.52,.03,_t,{n:40}),t.at(0,.14,.55,0,Math.PI/2,0,()=>Je(t,0,0,0,.52,.03,_t,{n:40})),t.q>0)for(let n=0;n<6;n++){let s=n/6*$e;on(t,me(s)*.52,.14+ie(s)*.52,.55,.055,wt,{n:10})}}),t.joint([0,.14,.55],[1,.3,.6],"spC",()=>t.at(0,.14,.55,1.1,.4,0,()=>{if(Je(t,0,0,0,.66,.022,Tt,{n:44,d:.05}),t.q>1)for(let n=0;n<16;n++){let s=n/16*$e;t.box(me(s)*.66,ie(s)*.66,0,.05,.05,.13,$,.01)}})),i.body(t,Ql(i.SPEAR,.5,-2.05,.78,.86,.02),{can:[[-3,.03,.02],[-2.75,.13,.12],[-2.35,.21,.23],[-1.9,.24,.27],[-1.5,.19,.2],[-1.2,.1,.1]],hoops:[-2.35,-1.65],crew:[.5,-1.95,.8],deep:.26,cuts:[{z:[-4.55,-4.3],s:lr,d:0,m:_t,one:1},{z:[-4.3,-.5],s:[.62,1.38],d:0,m:$},{z:[-3.9,-3.3],s:[-.24,.24],d:.012,m:Tt}]}),t.pipe([[0,.02,-.6],[0,.06,-.2],[0,.12,.05]],.07,_t,9),t.q>0)for(let n of[.9,2.24,4,5.4])t.pipe([[me(n)*.2,.04+ie(n)*.14,-.6],[me(n)*.4,.1+ie(n)*.4,-.2],[me(n)*.5,.14+ie(n)*.5,.35]],.022,n>3?wt:_t,6);t.both(()=>{[[[.42,-1.75],[.62,-2.5],[1.06,-1.35],[.86,-.85],[.46,-.95]],[[.92,-.72],[1.14,-1.22],[1.76,.05],[1.5,.42],[.98,.2]],[[1.58,.52],[1.84,.16],[2.62,1.4],[2.3,1.72],[1.68,1.35]],[[.9,.36],[1.44,.58],[1.58,1.42],[1.2,1.78],[.86,1.36]],[[1.3,1.9],[1.68,1.55],[2.26,1.92],[2.5,2.75],[1.6,2.6]],[[.62,1.5],[.84,1.52],[1.18,1.94],[1.2,2.6],[.68,2.45]]].forEach((s,r)=>e(r,()=>{let a=[0,.03,-.1,.1,-.02,.18][r],o=r%2?Tt:Ne;if(zi(t,s.map(([l,c])=>[l,c,-(l-.5)*.12]),a,.13,r===3?$:o,{edge:_t,dome:.035}),t.q>0){let l=s.reduce((f,d)=>f+d[0],0)/5,c=s.reduce((f,d)=>f+d[1],0)/5,h=a-(l-.5)*.12;zi(t,s.map(([f,d])=>[l+(f-l)*.62,c+(d-c)*.62,-(f-.5)*.074-(l-.5)*.046]),a+.075,.05,r%2?Ne:He,{edge:It,lit:.5}),zi(t,s.map(([f,d])=>[l+(f-l)*.8,c+(d-c)*.8,-(f-.5)*.096-(l-.5)*.024]),a-.085,.03,It,{under:It,lit:.5}),t.q>1&&(t.box(l,h+.115,c,.09,.03,.16,_t,.01),Je(t,l,h-.12,c,.05,.01,wt,{n:10,k:4}))}})),e(7,()=>{t.foil([[[.5,.42,.7],[.55,.4,1.9],.07],[[.92,1.05,1.5],[.96,1.05,2.35],.05],[[.86,1.62,2.3],[.88,1.62,2.6],.015]],{k:4,smooth:1}),t.q>0&&t.foil([[[.545,.44,.78],[.545,.44,.86],.09],[[.95,1.05,1.56],[.95,1.05,1.62],.07],[[.88,1.6,2.32],[.88,1.6,2.36],.03]],{m:It,smooth:1,k:4})}),e(5,()=>{t.pod([[1.5,.05,.05,.05,-.02,.6],[1.75,.16,.15,.15,-.02,.6],[2.5,.2,.18,.18,-.02,.6],[2.85,.17,.16,.16,-.02,.6]],{m:$,cap:[1,"well"],n:20,cuts:[{z:[1.95,2.4],s:[0,1],d:-.03,n:5,m:It,one:1}]})}),t.engine(.6,-.02,3.1,.2),i.nav(t,2.4,-.28,1.2),t.q>0&&t.lift(1.2,-.2,.5,.2,1.4)}),e(2,()=>{zi(t,[[0,1.2],[.3,1.7],[.22,2.7],[0,3.1],[-.22,2.7],[-.3,1.7]],.5,.1,Ne,{edge:_t,dome:.05}),t.q>0&&zi(t,[[0,1.4],[.14,1.75],[.1,2.5],[0,2.8],[-.1,2.5],[-.14,1.75]],.58,.05,It,{lit:.6})}),t.engine(0,.1,2.75,.26)},seraph:t=>{let e=mu;i.body(t,Ql(i.SPEAR,.86,-.15,.86,1,.06),{can:[[-1.35,.035,.02],[-.95,.17,.15],[-.45,.25,.28],[.1,.27,.33],[.6,.23,.27],[1.05,.12,.13]],hoops:[-.45,.45],frame:{m:wt,spine:1},crew:[.72,.02],deep:.34,cuts:[{z:[-4.45,-4],s:lr,d:0,m:wt,one:1},{z:[-4,2.5],s:[.63,1.37],d:0,m:$},{z:[-3.3,-2.4],s:[-.24,.24],d:.012,m:Tt},{z:[-2,-1.4],s:[.34,.5],d:-.03,m:It}]}),t.both(()=>{if(t.pipe([[.07,-.02,-3.95],[.2,.06,-3.1],[.34,.1,-2],[.42,.24,-.9],[.46,.34,.2],[.5,.4,1.3],[.42,.5,2.1]],.026,wt,7,5),t.q>0)for(let s=0;s<(t.q>1?7:4);s++){let r=-3+s*.52,a=.21+s*.045,o=.06+s*.045;t.pipe([[a,o,r],[a+.1,o+.1,r+.12],[a+.03,o+.16,r+.26],[a-.05,o+.1,r+.2]],.014,wt,5,4),on(t,a+.05,o-.01,r+.02,.028,It,{lit:.8,n:8})}});let n=(s,r,a,o,l,c,h,f,d,g={})=>t.joint([s,r,a],[0,.1,1],d,()=>{let m=p=>[s+o*p,r+l*p**1.3,a+c*p**1.4-.25*ie(Math.PI*p)],x=t.q>1?f:t.q>0?Math.ceil(f*.7):Math.ceil(f*.45);if(t.pipe([0,.25,.5,.75,1].map(m),.055,wt,8,3),t.q>0)for(let p of[0,.33,.66,.98]){let u=m(p);on(t,u[0],u[1]+.01,u[2],.075-p*.02,wt,{n:12}),on(t,u[0],u[1]+.075-p*.02,u[2],.035,It,{lit:.9,n:8})}for(let p=0;p<(t.q>0?2:1);p++)for(let u=0;u<x;u++){let M=(u+.4+p*.3)/x,y=m(M),v=m(Math.min(1,M+.09)),w=h*(p?.52:1)*(.5+.62*M),b=o/x*1.35,_=.12+M*.62,S=y[1]-.02-p*-.03-u*.004,C=[y[0]+_*w*.42,S-.03+l*.1,y[2]+w];t.foil([[[y[0]-b*.3,S,y[2]],[v[0]-b*.2+.02,S+.012,y[2]+.02],.03],[[(y[0]+C[0])/2-b*.42,S+.01,y[2]+w*.52],[(y[0]+C[0])/2+b*.5,S+.03,y[2]+w*.5],.026],[[C[0]-b*.16,C[1],C[2]],[C[0]+b*.1,C[1]+.01,C[2]+.02],.008]].map(([A,L,V])=>[A,L,V]),{m:p?Tt:u%5===4?ye:e,k:2,n:4})}});t.both(()=>{n(.4,.18,-.2,2.15,.12,.5,1.75,13,"wvA"),n(.36,.36,.55,1.5,.95,.75,1.45,10,"wvB"),n(.34,.02,-1.5,1.2,-.2,.25,.9,8,"wvC"),i.nav(t,2.62,.32,.5),t.pod([[.55,.04,.04,.04,.02,.72],[.9,.19,.18,.17,.02,.72],[2.1,.24,.22,.2,.02,.7],[2.55,.2,.19,.18,.02,.69]],{n:22,cap:[1,"well"],cuts:[{z:[.55,.86],s:[0,1],d:0,m:wt,one:1},{z:[1.2,1.32],s:[0,1],d:0,m:wt,one:1},{z:[1.5,2],s:[.16,.34],d:-.035,n:6,m:$}]}),t.engine(.69,.02,2.82,.21),t.q>0&&t.lift(1.1,-.1,.4,.2,1.5)}),t.at(0,1.02,1.35,-.42,0,0,()=>{Je(t,0,0,0,.62,.03,It,{n:60,d:.02,lit:1})}),t.joint([0,1.02,1.35],[0,ie(.42),me(.42)],"spA",()=>t.at(0,1.02,1.35,-.42,0,0,()=>{Je(t,0,0,0,.74,.035,wt,{n:60,d:.05});let s=t.q>1?24:12;for(let r=0;r<s;r++){let a=r/s*$e,o=r&1?.14:.27;t.at(me(a)*.76,ie(a)*.76,0,0,0,a-Math.PI/2,()=>t.foil([[[-.05,0,0],[.05,0,0],.045],[[-.028+(r&1?.03:0),o*.6,0],[.03+(r&1?.03:0),o*.6,0],.03],[[0,o,0],[.006,o,0],.006]],{m:wt,k:1,n:4,proj:1}))}})),t.foil([[[0,.5,1.15],[0,.55,1.75],.07],[[0,.98,1.05],[0,.98,1.25],.04]],{m:wt,k:2}),t.both(()=>t.foil([[[.14,.52,1.7],[.14,.5,2.5],.07],[[.42,1.2,2.5],[.44,1.22,3.05],.025]],{k:3,flap:{a:[.15,.88],c:.68,d:"rud"}})),t.engine(0,.12,2.9,.3),t.q>0&&t.lift(0,-.2,-1.4,.2,1.7),t.lamp(0,.5,2.85,We)},blacksun:t=>{let e=[0,.32,.75];on(t,...e,.5,_e,{n:32}),Je(t,...e,.535,.018,It,{n:60,lit:1}),t.at(...e,0,Math.PI/2,0,()=>Je(t,0,0,0,.535,.018,It,{n:60,lit:1})),t.at(...e,Math.PI/2,0,0,()=>{Je(t,0,0,0,.66,.07,It,{n:60,d:.008,lit:.85}),t.q>0&&Je(t,0,0,0,.82,.045,It,{n:60,d:.006,lit:.4})});let n=(r,a,o,l,c,h)=>{let f=t.seg(64,18);if(t.grid(Array.from({length:f+1},(d,g)=>{let m=g/f*$e;return[[r,-o],[r+a,-o*.7],[r+a,o*.7],[r,o],[r-a*.35,o*.55],[r-a*.35,-o*.55]].map(([x,p])=>[me(m)*x,ie(m)*x,p])}),{closed:1,all:1,m:(d,g)=>g===1?h:g===4?$:wt,cr:.86}),t.q>0)for(let d=0;d<l;d++){let g=d/l*$e;t.at(me(g)*(r+a),ie(g)*(r+a),0,0,0,g,()=>{d%3?t.box(.012,0,0,.03,.05,o*.9,d&1?$:wt,.008):(t.box(.02,0,0,.05,.11,o*1.7,wt,.014),t.box(.05,0,0,.02,.05,o*.8,It,.006,{lit:.9}))})}if(t.q>1)for(let d=0;d<c;d++){let g=(d+.5)/c*$e,m=d%4?.5:1;t.at(me(g)*r,ie(g)*r,o+.002,0,0,g,()=>t.box(a*.4,0,0,a*.7*m,.014,.012,$,0))}};if(t.joint(e,[1,.15,0],"spA",()=>t.at(...e,.5,.2,0,()=>n(.98,.09,.07,24,48,wt))),t.joint(e,[.2,1,.1],"spC",()=>t.at(...e,.2,1.1,0,()=>n(1.2,.09,.08,30,60,Tt))),t.joint(e,[0,.12,1],"spD",()=>t.at(...e,0,0,0,()=>{n(1.46,.12,.1,36,72,wt);let r=t.q>1?16:8;for(let a=0;a<r;a++){let o=a/r*$e,l=a%4===0?.52:a%2?.2:.34;t.at(me(o)*1.57,ie(o)*1.57,0,0,0,o-Math.PI/2,()=>t.foil([[[-.075,0,-.02],[.075,0,.02],.09],[[-.04,l*.55,-.01],[.04,l*.55,.01],.06],[[-.004,l,0],[.004,l,0],.01]],{m:a%4?wt:Tt,k:1,n:4,proj:1}))}})),t.both(()=>{if(t.foil([[[.05,-.12,-1.9],[.05,-.08,.1],.26],[[.75,-.14,-1.95],[.85,-.1,-.2],.24],[[1.45,-.18,-2.1],[1.75,-.14,-.5],.2],[[1.95,-.22,-2.7],[2.45,-.18,-1.1],.15],[[2.15,-.26,-3.7],[2.62,-.22,-2.4],.09],[[2,-.3,-4.75],[2.1,-.29,-4.5],.02]],{smooth:1,k:5,n:10}),t.q>0)for(let r=0;r<(t.q>1?9:5);r++){let a=r/(t.q>1?9:5),o=.9+a*1.25-a*a*.02,l=-1.35-a*a*2.1;t.at(o,0-a*.14,l,0,.25-a*.75,-.03,()=>{zi(t,[[-.17,-.5],[.12,-.42],[.2,.16],[-.12,.1]].map(([c,h])=>[c*(1-a*.5),h*(1-a*.35)]),0,.06,r&1?Tt:Ne,{edge:wt,dome:.015}),t.box(0,.045,-.1,.02,.016,.3*(1-a*.4),It,.004,{lit:.7})})}t.pipe([[.7,-.02,-1.95],[1.4,-.06,-2.1],[1.92,-.12,-2.7],[2.12,-.18,-3.7],[2.02,-.26,-4.65]],.04,wt,8,5),on(t,2.01,-.28,-4.72,.05,It,{lit:1,n:10}),t.pipe([[.9,-.02,-.2],[1.5,0,.2],[1.72,.22,.62]],.1,$,10,4),t.pipe([[.95,.06,-.2],[1.52,.1,.18],[1.7,.3,.5]],.03,wt,7,4),t.box(1.72,.32,.75,.16,.34,.34,wt,.05),t.box(1.82,.32,.75,.06,.2,.2,It,.02,{lit:.8}),i.nav(t,2.5,-.16,-1.5),t.pod([[.2,.06,.06,.06,-.3,.95],[.6,.2,.17,.17,-.3,.95,2.8],[2.3,.25,.2,.2,-.26,.92,2.8],[2.9,.21,.18,.18,-.24,.9]],{cap:[1,"well"],n:22,cuts:[{z:[.2,.52],s:[0,1],d:0,m:wt,one:1},{z:[.9,1.05],s:[0,1],d:0,m:wt,one:1},{z:[1.3,2],s:[-.07,.07],d:-.03,n:7,m:It},{z:[2.45,2.6],s:[0,1],d:0,m:wt,one:1}]}),t.engine(.9,-.24,3.15,.22),t.foil([[[1.15,-.3,.9],[1.15,-.28,2.6],.12],[[2.2,-.62,2.3],[2.24,-.61,3],.035]],{m:Tt,k:4,flap:{a:[.2,.9],c:.72,d:"el"}}),t.foil([[[.9,-.08,1.8],[.9,-.08,2.8],.1],[[1.5,.95,3],[1.54,.96,3.5],.03]],{m:Ne,k:4,flap:{a:[.15,.88],c:.7,d:"rud"}}),t.q>0&&(t.lift(1.2,-.24,-.9,.22,1.3),t.lift(.95,-.5,1.4,.18,1.6))}),t.box(0,-.24,1.6,1.7,.16,1.5,$,.05),t.q>0)for(let r=0;r<5;r++)t.box(0,-.15,1.05+r*.28,1.4,.05,.1,r&1?wt:_t,.012);t.pod([[1.6,.1,.1,.1,-.1,0],[2,.34,.26,.2,-.1,0,2.6],[2.8,.36,.28,.22,-.08,0,2.6]],{m:$,cap:[1,"well"],n:22}),t.engine(0,-.06,3.1,.34);let s=[[-3.5,-.16,.04,-.165,.08,-.18,.1,-.2,.07,-.23,-.24],[-3.1,-.06,.1,-.07,.18,-.1,.22,-.15,.16,-.24,-.26],[-2.2,.1,.17,.08,.3,0,.38,-.1,.28,-.28,-.3],[-1.2,.2,.2,.18,.38,.06,.48,-.08,.36,-.28,-.3],[-.3,.16,.18,.14,.34,.03,.42,-.08,.32,-.24,-.26]];i.body(t,s,{can:[[-2.3,.03,.02],[-2,.16,.14],[-1.55,.25,.26],[-1.05,.26,.28],[-.7,.18,.18]],hoops:[-1.6,-.95],frame:{m:wt,spine:1},crew:[.42,-1.2,.82],deep:.26,cuts:[{z:[-3.5,-3.2],s:lr,d:0,m:wt,one:1},{z:[-3.2,-.3],s:[.62,1.38],d:0,m:$}]}),t.lamp(0,.08,2.9,We,.05)}});function hr(i,t,e){let n=jl(t,e.crease),s=e.can,r=e.s1||.28,a=.56,o=s[0][0],l=s[s.length-1][0],c=(p,u)=>{let M=0,y=a;for(let v=0;v<16;v++){let w=(M+y)/2;n(p,w)[0]<u?M=w:y=w}return(M+y)/2},h=p=>{let u=0;for(;u<s.length-2&&p>s[u+1][0];)u++;let M=Math.max(0,Math.min(1,(p-s[u][0])/(s[u+1][0]-s[u][0])));return s[u][1]+(s[u+1][1]-s[u][1])*M},f=new Map,d=p=>{let u=f.get(p);if(u===void 0){let M=Math.max(o,Math.min(l,p)),y=Math.min(1,Math.abs(p-M)/.4),v=c(M,h(M)*.95);f.set(p,u=v+(r-v)*y*y*(3-2*y))}return u},g=(p,u)=>{let M=u>1,y=M?2-u:u,v=d(p),w=y<r?y*v/r:y<a?v+(y-r)*(a-v)/(a-r):y;return n(p,M?2-w:w)},m=i.seg(e.n||5,2),x=[];for(let p=0;p<10;p++)for(let u=0;u<m;u++)x.push((p+u/m)/5);return x.push(r,2-r),i.skin({m:Ne,at:g,z:i.rows(t,e.k||3),s:x,sym:1,cap:[1,"well"],cuts:[...e.cuts||[],{z:[o+.06,l-.05],s:[-r,r],d:-(e.deep||.36),m:$,q:2,one:1}]}),i.canopy(s.map(([p,u,M])=>[p,u,M,.05,n(p,c(p,u))[1]-.004,0,e.e||2.3]),e.hoops||[],e.frame||{}),e.crew&&i.crew(e.crew[0],e.crew[1],e.crew[2]||1),n}var Tu=[[-4.45,-.06,.03,-.065,.05,-.08,.07,-.1,.05,-.13,-.14],[-4.15,0,.07,-.005,.12,-.035,.155,-.09,.11,-.15,-.17],[-3.4,.11,.1,.105,.2,.045,.27,-.06,.19,-.16,-.19],[-2.4,.24,.15,.235,.31,.15,.41,-.03,.29,-.2,-.24],[-1.5,.35,.19,.34,.39,.24,.52,0,.37,-.24,-.28],[-.6,.44,.24,.43,.47,.31,.62,.03,.45,-.26,-.31],[.3,.52,.24,.51,.5,.39,.7,.05,.52,-.28,-.33],[1.2,.56,.22,.55,.5,.42,.72,.06,.54,-.28,-.34],[2.1,.52,.2,.51,.44,.38,.6,.06,.46,-.24,-.31],[2.8,.45,.18,.44,.37,.33,.48,.07,.37,-.18,-.25],[3.1,.41,.17,.4,.34,.3,.43,.07,.33,-.15,-.21]],wu=[[-5,-.05,.015,-.052,.03,-.06,.045,-.075,.03,-.1,-.105],[-4.6,0,.05,-.005,.09,-.03,.13,-.075,.09,-.125,-.135],[-3.6,.11,.09,.105,.17,.05,.25,-.06,.18,-.15,-.17],[-2.4,.22,.14,.215,.27,.13,.38,-.04,.27,-.19,-.21],[-1.2,.32,.18,.31,.36,.2,.5,-.02,.36,-.22,-.24],[0,.42,.22,.41,.46,.28,.6,0,.46,-.25,-.27],[1.2,.54,.24,.53,.52,.36,.68,.03,.54,-.27,-.29],[2.2,.62,.26,.61,.56,.4,.75,.05,.6,-.27,-.3],[2.9,.58,.28,.57,.56,.38,.73,.06,.58,-.25,-.28],[3.12,.52,.28,.51,.54,.34,.7,.06,.55,-.22,-.25]],Au=[[-1.55,.1,.06,.095,.12,.07,.17,.02,.1,-.04,-.05],[-1,.22,.14,.215,.28,.16,.38,.03,.26,-.1,-.12],[-.2,.34,.2,.335,.42,.24,.58,.04,.42,-.16,-.18],[.8,.46,.22,.45,.46,.32,.66,.06,.5,-.19,-.21],[1.7,.5,.2,.49,.42,.34,.62,.08,.46,-.17,-.19],[2.6,.4,.16,.39,.34,.26,.48,.08,.36,-.1,-.12],[2.9,.34,.14,.33,.28,.22,.4,.08,.3,-.07,-.09]],Ru=[[-3.75,-.1,.3,-.1,.42,-.13,.46,-.17,.4,-.22,-.22],[-3.2,0,.42,0,.6,-.06,.66,-.15,.56,-.26,-.26],[-2.4,.14,.46,.14,.74,.03,.82,-.1,.68,-.3,-.3],[-1.2,.36,.46,.36,.84,.16,.94,-.04,.78,-.33,-.33],[0,.52,.46,.52,.86,.28,.98,0,.82,-.35,-.35],[1.4,.66,.48,.66,.86,.38,1,.02,.86,-.36,-.36],[2.6,.58,.46,.58,.78,.32,.9,.04,.76,-.32,-.32],[3.1,.48,.42,.48,.68,.26,.78,.04,.66,-.26,-.26]],gs=[0,2],ur=[i=>(hr(i,Tu,{can:[[-1.86,.04,.02],[-1.5,.19,.13],[-.95,.3,.25],[-.35,.335,.33],[.2,.3,.33],[.58,.23,.27]],hoops:[-.98,.16],crew:[.6,-.32],cuts:[{z:[-4.45,-4.14],s:gs,d:0,m:re,one:1},{z:[-4.14,3.1],s:[.62,1.38],d:0,m:He},{z:[-3.35,-2.55],s:[-.24,.24],d:.009},{z:[-3.1,-2.65],s:[.44,.57],d:-.035,m:_e,q:1},{z:[-2.35,-2],s:[.31,.5],d:-.014,q:2},{z:[.95,1.72],s:[.33,.52],d:-.055,n:7,m:$},{z:[2.15,2.75],s:[.31,.55],d:-.05,n:5,m:$},{z:[.2,.8],s:[.36,.55],d:.012,q:1},{z:[2.92,3.1],s:gs,d:0,m:re,one:1}]}),i.pod([[.5,.17,.19,.24,.7],[.95,.19,.22,.3,.7],[1.7,.14,.2,.3,.68],[2.5,.065,.13,.3,.6],[3,.03,.05,.2,.5]],{quiet:1,cap:[0,1],n:20,cuts:[{z:[.5,.6],s:[0,1],d:0,m:Tt,one:1},{z:[1.2,1.6],s:[.02,.13],d:-.02,n:4,m:$,q:1},{z:[1.2,1.6],s:[.37,.48],d:-.02,n:4,m:$,q:1}]}),i.intake(0,.7,.47,.14,.155,2.4,.4,{lip:.026,n:20,m:He}),i.both(()=>{i.foil([[[.12,-.1,-3.98],[.16,-.1,-3.58],.05],[[.76,-.15,-3.72],[.78,-.14,-3.42],.03]],{m:Tt,n:5,k:2,flap:{a:[.2,.9],c:.66,d:"el"}}),i.foil([[[.78,-.26,-3.86],[.78,-.26,-3.38],.03],[[.8,.02,-3.66],[.8,.02,-3.34],.02]],{plate:1,k:1,m:ye}),i.q>1&&(i.pipe([[.42,.34,1.8],[.47,.4,2.2],[.4,.37,2.75],[.3,.3,2.98]],.026,_t,7),i.pipe([[.55,.16,1.9],[.53,.2,2.5],[.38,.2,3]],.034,wt,7),i.box(.36,.42,1.98,.1,.06,.16,$,.012))}),i.q>0&&(i.pipe([[0,-.1,-4.4],[0,-.1,-4.86]],.011,_t,6),i.foil([[[0,.78,1.95],[0,.78,2.12],.02],[[0,.98,2.05],[0,.98,2.13],.012]],{m:$,n:4,k:1})),i.q>0&&(i.lift(0,-.3,-1.1,.19,1.5),i.lift(0,-.35,1.3,.24,1.4)),i.lamp(0,.62,2.62,We),i.engine(0,.08,3.2,.36),.6),i=>(hr(i,wu,{can:[[-.78,.035,.02],[-.35,.17,.14],[.2,.26,.26],[.8,.285,.31],[1.3,.25,.27],[1.85,.13,.13],[2.15,.06,.05]],hoops:[.24,1.22],crew:[.68,.78],deep:.34,cuts:[{z:[-5,-4.62],s:gs,d:0,m:_t,one:1},{z:[-4.62,3.12],s:[.64,1.36],d:0,m:He},{z:[-3.5,-2.6],s:[-.26,.26],d:.008},{z:[-2.3,-1.5],s:[.3,.52],d:.01,q:1},{z:[-1.35,-1],s:[-.16,.16],d:-.016,q:2},{z:[2.1,2.95],s:[.3,.44],d:-.05,n:7,m:$},{z:[2.94,3.12],s:gs,d:0,m:re,one:1}]}),i.both(()=>{i.pod([[.05,.2,.2,.24,.1,.74,4],[.7,.22,.22,.25,.1,.73,3.8],[1.8,.18,.2,.22,.1,.7,3.2],[2.7,.08,.1,.14,.08,.68,2.6]],{cap:[0,1],n:20,cuts:[{z:[.05,.16],s:[0,1],d:0,m:Tt,one:1},{z:[.8,1.35],s:[-.07,.07],d:-.03,n:5,m:$,q:1},{z:[.4,.7],s:[.16,.34],d:.01,q:2}]}),i.intake(.74,.1,.02,.165,.185,4,.5,{lip:.028,n:24,m:_t,rake:.09}),i.foil([[[.22,-.06,-3.4],[.36,-.03,-1],.05],[[.42,-.07,-2.4],[.6,-.05,-.9],.03]],{plate:1,k:2}),i.q>1&&(i.pipe([[.5,.44,1.5],[.6,.44,2.2],[.62,.36,2.95]],.022,wt,6),i.box(.24,.6,2.32,.09,.05,.3,$,.012),i.box(.16,.33,-1.7,.03,.05,.12,$,.008)),i.engine(.42,.06,3.3,.33)}),i.q>0&&(i.pipe([[0,-.08,-4.95],[0,-.08,-5.5]],.01,_t,6),i.foil([[[0,.16,3],[0,.16,3.62],.1],[[.09,.14,3],[.07,.14,3.5],.05]],{m:re,k:1}),i.lift(0,-.24,-1.4,.18,1.6),i.lift(0,-.3,1.5,.26,1.3)),i.lamp(0,.17,3.6,We),.6),i=>{if(hr(i,Au,{can:[[-1.24,.045,.02],[-.85,.2,.15],[-.25,.32,.28],[.35,.34,.33],[.9,.29,.3],[1.28,.2,.2]],hoops:[-.35,.78],crew:[.56,.3],deep:.32,cuts:[{z:[-1.55,2.9],s:[.62,1.38],d:0,m:He},{z:[1.42,2.05],s:[-.2,.2],d:-.05,n:6,m:$},{z:[2.2,2.7],s:[-.24,.24],d:.014},{z:[1.2,1.9],s:[.34,.54],d:-.04,n:5,m:$,q:1},{z:[2.74,2.9],s:gs,d:0,m:re,one:1}]}),i.q>0)for(let t=0;t<6;t++)i.box(0,-.03+t*.058,2.93,.5-Math.abs(t-2)*.05,.018,.08,_t,0);return i.lamp(0,.36,2.86,We),i.apart(()=>i.both(()=>i.pod([[-3.95,.05,.04,.04,-.2,.86],[-3.4,.16,.1,.09,-.19,.88,2.6],[-2.6,.26,.18,.14,-.16,.92,2.8],[-.8,.4,.32,.22,-.08,1.02,2.8],[1.2,.48,.42,.3,-.02,1.06,2.8],[2.25,.42,.36,.28,0,1.03,2.6],[2.75,.34,.3,.26,.01,1.02,2.4]],{cap:[1,"well"],cuts:[{z:[-3.95,-3.66],s:[0,1],d:0,m:re,one:1},{z:[-3.6,2.6],s:[.57,.93],d:0,m:He},{z:[-2.5,-1.7],s:[.16,.34],d:.01},{z:[-1.35,-.75],s:[.2,.3],d:-.06,m:_e},{z:[.5,1.3],s:[-.05,.08],d:-.05,n:7,m:$},{z:[1.45,2.05],s:[.17,.33],d:.014,q:1},{z:[-.3,.6],s:[.4,.52],d:-.04,n:6,m:$,q:1},{z:[2.45,2.75],s:[0,1],d:0,m:re,one:1}]})),-1.5),i.both(()=>{i.foil([[[.5,.06,-.4],[.5,.06,.9],.13],[[.72,-.04,-.6],[.74,-.02,1],.13]],{m:He,k:1}),i.foil([[[.4,.1,1.6],[.36,.1,2.4],.12],[[.72,.02,1.5],[.72,.02,2.4],.12]],{m:$,k:1}),i.foil([[[0,-.13,-2.12],[0,-.12,-1.62],.07],[[.8,-.15,-2.3],[.82,-.14,-1.78],.05]],{m:Tt,k:3,flap:{a:[.1,.9],c:.66,d:"el"}}),i.foil([[[0,-.2,-1.75],[0,-.17,-1.4],.05],[[.8,-.2,-1.92],[.82,-.17,-1.55],.04]],{m:ye,k:2,n:5}),i.q>1&&(i.pipe([[.4,.3,1.9],[.62,.36,2.15],[.8,.3,2.5]],.032,wt,7),i.pipe([[.42,.2,2.2],[.6,.24,2.45],[.78,.18,2.66]],.024,_t,7),i.pipe([[.6,-.12,-1.9],[.5,0,-1.35],[.28,.06,-1]],.018,_t,6)),i.q>0&&(i.lift(1.02,-.31,-.5,.17,1.6),i.lift(1.05,-.32,1.5,.21,1.4)),i.engine(1.02,.02,2.9,.3)}),.42},i=>(hr(i,Ru,{crease:[0,1,1,1,1,0],n:3,e:3.2,s1:.17,can:[[-1.86,.15,.03],[-1.4,.34,.17],[-.7,.41,.28],[0,.4,.3],[.62,.33,.2]],hoops:[-1.12,-.42,.24],frame:{spine:1,m:$,w:.07},crew:[.62,-.3],cuts:[{z:[-3.75,3.1],s:[.62,1.38],d:0,m:$},{z:[-3.05,-2.05],s:[-.18,.18],d:.028},{z:[-3,-2.2],s:[.24,.38],d:-.05,n:6,m:$},{z:[-1.85,-.35],s:[.42,.585],d:.034},{z:[-.2,1.3],s:[.42,.585],d:.034},{z:[-1.2,.1],s:[.27,.385],d:.02,q:1},{z:[.95,1.85],s:[-.155,.155],d:-.075,n:7,m:$},{z:[2.05,2.85],s:[-.165,.165],d:.024},{z:[1.5,2.4],s:[.42,.58],d:-.055,n:6,m:$},{z:[.5,1.2],s:[.26,.38],d:.02,q:1},{z:[2.9,3.1],s:gs,d:0,m:re,one:1}]}),i.box(0,-.17,-3.74,1.04,.1,.16,$,.03),i.both(()=>{i.box(.46,-.08,-3.62,.18,.06,.1,_e,.012),i.box(.46,-.08,-3.675,.14,.035,.02,Kl,0),i.q>0&&i.turn(.66,.56,[[1.95,.05],[1.97,.085,$],[2.1,.085,$],[2.5,.075,De,.6],[2.5,.055,De,1],[2.3,.05,_e,0,.2],[2.3,.001,_e,0,.2]],12,{m:$}),i.q>1&&(i.pipe([[.46,.38,-1.95],[.5,.6,-1.3],[.5,.78,-.4],[.46,.76,.4],[.44,.64,1]],.028,_t,8,5),i.box(.3,.7,2,.12,.07,.14,$,.014),i.box(.56,.17,-2.5,.05,.04,.16,_t,.01),i.pipe([[.88,.2,1.5],[.95,.22,2],[.86,.18,2.6]],.034,wt,7)),i.engine(.42,.1,3.1,.3)}),i.q>0&&(i.lift(0,-.35,-1.9,.3,1.1),i.lift(0,-.37,1,.36,1.2),i.foil([[[0,.62,2.5],[0,.6,2.75],.03],[[0,.98,2.7],[0,.98,2.82],.015]],{m:$,n:4,k:1})),i.lamp(0,.5,3.08,We,.05),.62)],qn=(i,t,e,n)=>i.lamp(t,e,n,i.sx>0?$l:We),_s=(i,t,e,n,s,r,a=0,o=Ne)=>i.joint([t,e,n],[1,0,0],"ab",()=>i.at(t,e,n,a,0,0,()=>{if(i.box(0,.012,r/2,s,.022,r,o,.008),i.q>1)for(let l of[-.32,.32])i.box(l*s,.026,.02,.05,.02,.07,_t,.006)})),vo=[()=>{},(i,t=1.84)=>i.both(()=>{let e=t+.15;i.pod([[-1.72,.27,.25,.23,-.16,e,2.5],[-1.2,.315,.29,.255,-.15,e-.01,2.6],[.3,.36,.32,.265,-.1,t+.06,2.7],[1.6,.35,.32,.26,-.07,t,2.7],[2.4,.3,.27,.235,-.06,t,2.5],[2.72,.26,.24,.225,-.06,t,2.3]],{cap:[0,"well"],cuts:[{z:[-1.72,-1.5],s:[0,1],d:0,m:Tt,one:1},{z:[-1.45,2.5],s:[.58,.92],d:0,m:He},{z:[-1.1,-.2],s:[-.075,.09],d:.012,q:1},{z:[.55,1.3],s:[-.07,.07],d:-.055,n:7,m:$},{z:[-.95,-.1],s:[.17,.33],d:.012},{z:[2.48,2.72],s:[0,1],d:0,m:re,one:1}]}),i.intake(e,-.15,-1.76,.235,.21,2.5,.62,{lip:.034}),i.turn(e,-.15,[[-2.68,.001],[-2.6,.018,_t],[-2.1,.082,re],[-1.7,.135,re],[-1.3,.14,$,0,.5]],16),_s(i,t+.03,.222,.35,.36,.7,.012),i.foil([[[.45,.04,-.75],[.5,.04,2.15],.22],[[t-.2,-.1,-.05],[t-.24,-.08,2],.14]],{k:5,flap:{a:[.12,.88],c:.8,d:"el"}}),i.foil([[[t+.32,-.12,.7],[t+.32,-.1,1.9],.06],[[t+.55,-.26,1.25],[t+.55,-.25,1.95],.025]],{m:Tt,k:2,n:5}),qn(i,t+.545,-.25,1.62),i.q>1&&(i.pipe([[t-.3,.1,.4],[t-.34,.14,1.2],[t-.22,.13,2.2]],.022,_t,6),i.box(t-.05,.24,1.35,.12,.05,.2,$,.014),i.box(t+.1,.23,1.62,.07,.04,.1,_t,.01)),i.q>0&&i.lift(t+.05,-.37,.4,.17,1.8),i.engine(t,-.06,3,.24)}),i=>i.both(()=>{if(i.foil([[[.34,.02,-1.75],[.5,.03,2.7],.3],[[1.3,-.12,.02],[1.4,-.11,2.74],.2],[[2.35,-.3,1.62],[2.4,-.28,2.62],.07]],{k:6,n:9,flap:[{a:[.3,.96],c:.8,d:"el"},{a:[1.08,1.86],c:.78,d:"el",m:Tt}]}),_s(i,1.18,.012,1.2,.42,.62,.02),i.pod([[.35,.02,.02,.02,-.28,2.42],[.6,.07,.07,.07,-.28,2.42],[1.4,.16,.14,.24,-.26,2.42],[2.6,.16,.17,.26,-.24,2.42],[3.05,.09,.1,.13,-.22,2.42]],{m:Tt,n:18,k:2,cap:[1,$],cuts:[{z:[.35,.72],s:[0,1],d:0,m:re,one:1},{z:[1.5,2.1],s:[-.08,.08],d:-.025,n:5,m:$,q:1}]}),i.foil([[[2.44,-.14,1.75],[2.44,-.14,2.75],.06],[[2.5,.42,2.4],[2.5,.42,2.95],.025]],{k:2,flap:{a:[.15,.85],c:.7,d:"rud"}}),i.foil([[[2.44,-.42,1.8],[2.44,-.42,2.6],.05],[[2.48,-.72,2.25],[2.48,-.72,2.6],.02]],{m:ye,k:1}),qn(i,2.6,-.25,1.5),i.q>0&&(i.lift(1.15,-.24,1.7,.22,1.2),i.foil([[[1.72,-.12,1.1],[1.72,-.14,2.3],.02],[[1.73,-.02,1.35],[1.73,-.02,2.2],.012]],{plate:1,k:1,m:ye})),i.q>1){for(let[t,e]of[[.95,.35],[1,.62],[1.05,.89]])i.box(t,.03,e,.2,.03,.1,$,.01);i.pipe([[.8,.09,.9],[.95,.07,1.4],[.9,.08,2.1]],.018,_t,6)}}),i=>i.both(()=>{i.foil([[[.24,0,-2.75],[.36,.02,-1.85],.1],[[1.7,.06,-1.95],[1.75,.07,-1.52],.04]],{m:Tt,k:4,flap:{a:[.3,.92],c:.68,d:"el"}}),i.foil([[[1.72,-.1,-2.05],[1.74,-.1,-1.42],.03],[[1.76,.26,-1.8],[1.78,.26,-1.44],.02]],{plate:1,m:ye,k:1}),i.foil([[[.4,.02,.35],[.5,.03,2.42],.24],[[2.3,-.36,1.55],[2.35,-.36,2.3],.07]],{k:6,n:8,flap:{a:[.35,.92],c:.76,d:"el"}}),i.foil([[[2.3,-.52,1.5],[2.34,-.52,2.42],.05],[[2.38,-.05,1.85],[2.42,-.05,2.46],.025]],{m:Tt,k:2}),_s(i,1.12,-.045,1.2,.4,.5,.03),qn(i,2.38,-.3,1.52),i.q>0&&i.lift(1.2,-.27,1.6,.18,1.3),i.q>1&&i.pipe([[.7,.1,.9],[1.1,.02,1.02],[1.5,-.08,1.2]],.02,_t,6)}),(i,t=1.86)=>i.both(()=>{if(i.pod([[-1.92,.44,.33,.29,-.14,t+.05,6],[-1.2,.5,.39,.29,-.13,t+.05,5],[.2,.54,.43,.3,-.1,t+.03,5],[1.6,.54,.44,.3,-.08,t,5],[2.35,.47,.39,.29,-.06,t-.03,4.5],[2.62,.42,.35,.28,-.06,t-.04,4]],{n:32,cap:[0,"well"],cuts:[{z:[-1.92,-1.66],s:[0,1],d:0,m:Tt,one:1},{z:[-1.6,2.4],s:[.6,.9],d:0,m:$},{z:[-1.45,-.25],s:[-.07,.085],d:.035},{z:[-.1,.85],s:[-.07,.085],d:.035},{z:[1.05,1.95],s:[-.07,.085],d:-.07,n:7,m:$},{z:[-1.3,-.35],s:[.165,.335],d:.026},{z:[1.25,2.1],s:[.165,.335],d:.026},{z:[2.4,2.62],s:[0,1],d:0,m:re,one:1}]}),i.intake(t+.05,-.12,-1.96,.39,.265,6,.75,{lip:.045,n:32,m:$}),i.q>0)for(let e of[-.14,.14])i.foil([[[t+.05+e,-.38,-1.86],[t+.05+e,-.38,-1.5],.03],[[t+.05+e,.14,-1.86],[t+.05+e,.14,-1.5],.03]],{m:_t,k:1,n:5});if(_s(i,t+.02,.35,0,.6,.85,.002),i.box((t+.45)/2,.04,-.75,t-.5,.16,.42,$,.04),i.box((t+.45)/2,.06,1.75,t-.5,.18,.5,$,.04),i.foil([[[.8,0,-.5],[.8,0,1.5],.1],[[t-.45,-.02,-.5],[t-.45,-.02,1.5],.1]],{m:He,plate:1,k:1}),i.q>1){for(let e of[-.2,.55,1.25])i.pipe([[.85,.12,e],[(t+.45)/2,.2,e+.05],[t-.45,.14,e]],.036,e>.5&&e<1?wt:_t,8);i.pipe([[t-.25,.34,1.4],[t-.3,.42,1.9],[t-.2,.36,2.45]],.03,_t,7),i.box(t+.3,.36,1.05,.14,.05,.12,$,.012);for(let e of[-1.1,-.5,.1,.6])for(let n of[-.12,.13])i.box(t+.6,n,e-.08,.03,.045,.045,_t,.008)}qn(i,t+.535,.1,-1.52),i.q>0&&(i.lift(t+.03,-.41,-.6,.26,1.1),i.lift(t,-.4,1.2,.26,1.1)),i.engine(t,-.06,2.8,.34)})],xs=(i,t,e={})=>i.foil(t,{k:4,flap:{a:[.14,.88],c:.72,d:"rud"},...e}),yo=(i,t,e,n,s,r,a={})=>i.both(()=>{i.foil([[[0,e+.02,n-.04],[0,e+.07,s-.04],r],[[t,e,n],[t,e+.05,s],r*.85]],{m:Tt,k:5,flap:{a:[.04,.95],c:.66,d:"drs"},...a}),i.q>1&&i.box(.05,e+.07,n+(s-n)*.66,.05,.05,.22,$,.012)}),Cu=[()=>{},(i,t)=>i.both(()=>{xs(i,[[[.36,t-.2,1.05],[.36,t-.2,2.8],.12],[[.98,t+.72,2.45],[1.02,t+.74,3.2],.04]]),qn(i,1,t+.76,2.85),i.q>1&&i.pipe([[.42,t-.08,1.7],[.5,t+.04,2.1],[.56,t+.08,2.6]],.016,_t,6)}),(i,t)=>{xs(i,[[[0,t-.15,.75],[0,t-.15,3],.15],[[0,t+.45,1.75],[0,t+.5,3.18],.1],[[0,t+1.15,2.68],[0,t+1.18,3.4],.05]],{flap:{a:[.25,1.6],c:.72,d:"rud"}}),i.pod([[2.35,.01,.01,.01,t+1.1],[2.65,.06,.06,.06,t+1.1],[3.2,.06,.06,.06,t+1.1],[3.55,.02,.02,.02,t+1.1]],{m:ye,n:12,k:2}),i.lamp(0,t+1.1,3.55,We),i.both(()=>i.foil([[[.02,t+1.08,2.7],[.02,t+1.09,3.35],.05],[[.95,t+.95,3.02],[.95,t+.96,3.4],.025]],{m:Tt,k:3,flap:{a:[.1,.9],c:.68,d:"el"}})),i.q>1&&i.intake(0,t+.06,.82,.07,.07,2.4,.2,{lip:.014,n:12,nofan:1})},(i,t)=>{i.both(()=>{i.foil([[[.45,t-.25,1.55],[.45,t-.25,2.7],.09],[[.62,t+.48,2.1],[.62,t+.52,2.95],.06]],{m:$,k:2}),i.foil([[[1.95,t+.2,2],[1.95,t+.2,3],.04],[[1.97,t+.85,2.3],[1.97,t+.85,3.08],.03]],{plate:1,k:2}),qn(i,1.97,t+.87,2.6),i.q>1&&i.pipe([[.46,t-.05,2.62],[.58,t+.42,2.86]],.022,_t,7)}),yo(i,1.93,t+.49,2,3.02,.1)},(i,t)=>i.both(()=>{xs(i,[[[.08,t-.2,1.25],[.08,t-.2,2.82],.14],[[1.5,t+.85,2.65],[1.55,t+.88,3.32],.045]],{proj:0}),qn(i,1.54,t+.88,2.95)}),(i,t)=>{let e=i.seg(40,14),n=t+.2,s=2.3,r=1.35,a=i.seg(12,5),o=Array.from({length:e+1},(l,c)=>{let h=c/e*6.2831853,f=Math.cos(h),d=Math.sin(h);return Array.from({length:a},(g,m)=>{let x=m/a*6.2831853,p=r+Math.cos(x)*.075;return[f*p,n+d*p*.78,s+Math.sin(x)*.26]})});i.grid(o,{closed:1,all:1,m:(l,c)=>i.q>0&&Math.abs(c/a-.5)<.1?It:Tt,lit:.5}),i.both(()=>{i.foil([[[.3,t-.1,1.95],[.3,t-.1,2.62],.1],[[1.3,n,2.08],[1.3,n,2.56],.08]],{m:$,k:2}),i.q>0&&i.box(1.38,n,2.3,.1,.26,.4,ye,.03)}),i.q>0&&i.foil([[[0,t-.1,1.9],[0,t-.1,2.7],.08],[[0,n+1,2.12],[0,n+1,2.5],.05]],{m:$,k:2}),i.lamp(0,n+1.14,2.3,We,.05)}],Iu={kestrel:i=>{ur[0](i),i.apart(()=>vo[1](i,1.62)),i.both(()=>{xs(i,[[[1.62,.08,1.05],[1.62,.08,2.66],.11],[[2,1.1,2.4],[2.06,1.14,3.22],.05]]),qn(i,2.03,1.145,2.8)}),yo(i,1.98,1.04,2.48,3.12,.08)},oortworks:i=>{ur[1](i),i.apart(()=>vo[2](i)),Cu[2](i,.62)},mamba:i=>{ur[2](i),i.both(()=>{i.foil([[[1.28,-.04,-.55],[1.36,0,2.05],.2],[[2.3,-.36,1.15],[2.35,-.36,1.98],.07]],{k:5,n:8,flap:{a:[.18,.9],c:.76,d:"el"}}),i.foil([[[2.32,-.55,1.05],[2.36,-.55,2.05],.05],[[2.4,-.05,1.45],[2.44,-.05,2.1],.025]],{m:Tt,k:2}),qn(i,2.42,-.3,1.25),xs(i,[[[1,.3,1],[1,.28,2.6],.12],[[1.34,1.05,2.3],[1.38,1.06,3.02],.045]]),_s(i,1.05,.405,.35,.42,.62,.016),i.foil([[[1.42,.06,-1.7],[1.42,.06,-.7],.05],[[1.78,0,-1.1],[1.78,0,-.72],.025]],{m:Tt,k:1})})},taiga:i=>{ur[3](i),i.apart(()=>vo[4](i,1.7)),i.both(()=>{i.foil([[[1.72,.25,1],[1.72,.25,2.5],.12],[[1.8,.95,1.85],[1.8,1,3.05],.08]],{k:2,plate:1,flap:{a:[.12,.86],c:.74,d:"rud"}}),i.q>1&&i.pipe([[1.6,.34,2.2],[1.7,.86,2.6]],.03,_t,7)}),yo(i,1.86,.92,2.08,3.1,.12),i.both(()=>i.foil([[[1.9,.72,1.95],[1.9,.72,3.15],.05],[[1.9,1.2,2.05],[1.9,1.2,3.2],.04]],{plate:1,k:1,m:ye}))}};Object.assign(Iu,_u({body:hr,NEEDLE:Tu,SPEAR:wu,FORK:Au,WEDGE:Ru,fin:xs,wing:yo,nav:qn,flap:_s}));var xu={hornet:{g:[-.3,-.05,.1],k:[0,-.22,.5],a:[-.52,-.1,.3],r:[0,-.02,.3],e:[-.18,.12,-.3],p:[.42,.62,.35]},manta:{g:[-.1,.02,.7],k:[-.02,-.34,.5],a:[-.42,.02,.7],r:[0,0,.8],e:[-.2,0,-.3],p:[.46,.52,.45]},vulcan:{g:[-.45,.06,-.7],k:[.4,-.5,-.1],a:[-.24,-.22,0],r:[0,0,-.5],e:[.3,.3,.1],p:[.36,.42,-1.15]},reliquary:{g:[-.3,-.02,-.4],k:[.28,-.28,-.75],a:[-.24,-.15,.3],r:[0,-.06,.1],e:[-.1,0,.1],p:[.44,.8,0]},ophidian:{g:[-.14,-.06,.8],k:[-.17,-.2,.2],a:[-.72,0,.8],r:[0,0,-.9],e:[-.2,.1,.1],p:[.44,.7,-.5]},wraith:{g:[-.4,.02,-.8],k:[.08,-.34,-.1],a:[0,-.02,.7],r:[0,0,-.5],e:[-.4,.2,.1],p:[.36,.44,-1.55]},seraph:{g:[-.35,0,-.2],k:[-.17,-.86,.3],a:[-1.08,-.05,.9],r:[0,0,-.5],e:[-.25,.25,-.1],p:[.46,.66,.55]},blacksun:{g:[.1,.02,-.7],k:[.23,-.55,-1.8],a:[-.84,-.32,1],r:[0,-.02,0],e:[-.35,-.2,.1],p:[.42,.42,-.8]},kestrel:{},oortworks:{},mamba:{p:[.4,.66,.65]},taiga:{p:[.56,.78,.4]}};function xg(i,t,e,n={}){let[s,,r,a,o,l]=t,c=t[8]||0,h=(m,x,p,u)=>m?i.at(m[0]+p[0]*(1-u),m[1]+p[1]*(1-u),m[2]+p[2]*(1-u),0,0,0,x,u):x(),f=t[6]||0,d=t[7]||0,g=f?Math.max(1,o):o;if(g){let m=(1.5+g*.16)*(f===3?.72:f===4?.42:f===5?.95:1),x=(.05+g*.008)*(f===3?1.7:f===2?.62:1);i.both(()=>h(n.g,()=>{i.pod([[-1.75,.13,.11,.12,-.3,.92,3.5],[-1.4,.17,.15,.15,-.3,.92,3.5],[-.7,.16,.14,.14,-.3,.92,3.5],[-.35,.08,.08,.08,-.28,.92,3]],{m:$,n:16,k:1,cuts:[{z:[-1.3,-.8],s:[-.08,.08],d:-.02,n:4,m:_e,q:1}]});let p=(u,M)=>{if(i.turn(u,M,[[-1.6-m,x*.5,_e,0,.2],[-1.6-m,x*1.5,_t],[-1.42-m,x*1.5,_t],[-1.4-m,x,$],[-2.3+(f===4?.3:0),x,$],[-2.28+(f===4?.3:0),x*1.45,$],[-1.75,x*1.45,$],[-1.7,x*1.7,_t],[-1.6,x*1.7,_t]],12),f===2)for(let y=0;y<3;y++)i.turn(u,M,[[-1.7-m*(.4+y*.22),x],[-1.69-m*(.4+y*.22),x*1.9,It],[-1.63-m*(.4+y*.22),x*1.9,It],[-1.62-m*(.4+y*.22),x]],10,{lit:.8});else if(f===3)i.box(u,M,-1.5-m,x*4.2,x*2.4,.2,$,.02),i.box(u,M,-1.5-m,x*4.4,x*1.1,.07,_e,.01),i.turn(u,M,[[-2,x*1.2],[-1.98,x*2.1,Tt],[-1.8,x*2.1,Tt],[-1.78,x*1.2]],14);else if(f===4)for(let y=0;y<4;y++)i.turn(u,M,[[-1.92-y*.13,x*.9],[-1.91-y*.13,x*(2.6-y*.3),y&1?_t:It],[-1.85-y*.13,x*(2.6-y*.3),y&1?_t:It],[-1.84-y*.13,x*.9]],14,{lit:.9});else if(f===5){for(let y of[-1,1])i.box(u,M+y*x*1.8,-1.75-m*.5,x*1.3,x*.9,m*1,_t,.008);i.box(u,M,-1.75-m*.5,x*.9,x*1.4,m*.96,It,.004,{lit:.8}),i.turn(u,M,[[-1.72-m,.001],[-1.68-m,x*1.2,It],[-1.62-m,x*2.3,_t],[-1.5-m,x*2.3,_t]],14,{lit:1})}else if(i.q>1)for(let y=0;y<4;y++)i.turn(u,M,[[-2.22+y*.12,x*1.45],[-2.2+y*.12,x*1.75,_t],[-2.16+y*.12,x*1.75,_t],[-2.14+y*.12,x*1.45,_t]],10)};g>2||f===2?(p(.86,-.3),p(.99,-.3)):p(.92,-.3)},[.92,-.3,-1.2],.78))}if(d){let[m,x,p]=n.p||[.46,.62,.55],u=[0,.02,.024,.036,.03,.03][d]||.025,M=[0,.4,.62,.42,.6,.75][d]||.5;i.pipe([[m-.12,x-.24,p-.12],[m,x-.1,p-.08],[m,x,p]],.024,_t,7),i.box(m,x+.02,p+.08,.09,.11,.3,$,.018),i.box(m,x-.08,p-.02,.05,.14,.07,_e,.012);for(let y of d===3?[-.035,.035]:d===2?[-.02,.02]:[0])i.turn(m+y,x+.03,[[p+.2,u],[p+.2+M,u,_t],[p+.2+M,u*1.5,$],[p+.28+M,u*1.5,$],[p+.28+M,u*.6,_e,0,.2]],10);(d>3||d===1)&&i.turn(m,x+.03,[[p+.24,u],[p+.26,u*2,It],[p+.34,u*2,It],[p+.36,u]],10,{lit:1}),i.q>0&&i.box(m,x+.1,p+.02,.03,.05,.12,We,.008)}if(l){let m=.16+l*.012,x=m*2.5;i.both(()=>h(n.k,()=>{i.box(1.22,.62,.72,x,x,1.4,$,.04),i.box(1.22,.62,.02,x*1.04,x*1.04,.07,_t,.02),i.box(1.05,.36,.8,.1,.4,.8,re,.02),i.q>0&&i.box(1.22,.62+x/2,.75,x*.7,.02,.9,Tt,.006);let p=l>3?[[-1,-1],[1,-1],[-1,1],[1,1]]:l>1?[[-1,0],[1,0]]:[[0,0]];for(let[u,M]of p){let y=1.22+u*m*.6,v=.62+M*m*.6;i.turn(y,v,[[-.02,m*.56],[-.03,m*.56,_e],[-.03,m*.5,_e],[.12,m*.48,_e,0,.2]],12,{up:[0,0,-1]}),i.turn(y,v,[[-.34,.001],[-.28,m*.18,We],[-.18,m*.34,Kl],[0,m*.42,ye],[.1,m*.42,ye,0,.3]],12)}i.q>1&&i.engineLite(1.22,.62,1.44,m*.6)},[1.22,.62,.72],.66))}if(r){let m=.2+r*.05,x=e;i.both(()=>h(n.a,()=>{if(i.foil([[[2.12+x,.05-m*.5,-1.3-r*.12],[2.12+x,.05-m*.5,2.2],.09+r*.012],[[2.2+x,.1+m,-.7],[2.2+x,.1+m,1.7+r*.1],.07+r*.01]],{m:$,plate:1,k:2,proj:1}),i.q>0)for(let p=0;p<3;p++)i.box(2.21+x+r*.004,.09+m*.2,-.5+p*.85,.06,m*.9,.66,r>2?Tt:re,.02);if(i.q>1)for(let p=0;p<6;p++)i.box(2.25+x+r*.004,.09+m*.2+(p&1?.3:-.3)*m,-.72+(p>>1)*.85,.03,.035,.035,_t,.008);i.box(1.1+x/2,.02,1.8,2.1+x,.08,.16,$,.02),i.box(1.1+x/2,.02,-.55,2.1+x,.07,.12,$,.02)},[2.12,.05,.5],.6))}if(a){let m=.75+a*.17,x=-3-a*.05;i.both(()=>h(n.r,()=>{if(i.foil([[[0,-.1,x-.8],[0,-.1,x-.18],.2+a*.03],[[m,-.14,x+.22],[m,-.14,x+.62],.13+a*.02]],{m:_t,k:3,n:6}),i.foil([[[.05,-.1,x-.2],[.05,-.1,x-.02],.26],[[m-.05,-.14,x+.6],[m-.05,-.14,x+.75],.2]],{m:Tt,plate:1,k:2}),i.box(.34,-.14,x+.95,.13,.13,1.5,$,.03),i.q>0)for(let p=0;p<2+a;p++){let u=(p+.8)/(2.4+a);i.at(m*u,-.12-.03*u,x-.76+.98*u,0,-.75,0,()=>i.turn(0,0,[[-.2,.001],[0,.05,_t],[.12,.055,re]],8))}},[0,-.1,-3],.74))}c&&i.both(()=>{for(let m of c>2?[-.75,1.35]:[.4])i.box(.74,-.2,m,.5,.16,.62,$,.03),i.at(.8,-.3,m,1.5708,0,0,()=>i.engineLite(0,0,.12,.15+c*.016))}),s>1&&i.both(()=>h(n.e,()=>{i.pod([[1.45,.03,.03,.03,.44,.62],[1.7,.11,.11,.11,.45,.62],[2.75,.12+s*.01,.13,.13,.4,.62]],{m:$,n:14,k:2,cap:[1,0],cuts:[{z:[1.9,2.4],s:[.12,.38],d:-.018,n:5,m:_e,q:1}]}),i.engineLite(.62,.4,2.98,.13+s*.01),i.box(.6,.3,2.1,.06,.16,.5,$,.015)},[.62,.4,2.2],.8))}ms.prototype.engineLite=function(i,t,e,n){this.turn(i,t,[[e-.3,n*.9],[e-.28,n*1.1,_t],[e-.2,n*1.1,_t],[e-.18,n,$],[e+.12,n*.86,De,1],[e+.12,n*.74,De,1],[e-.05,n*.7,$,0,.5],[e-.06,.001,It]],14,{lit:.7})};var vu={kestrel:["TETHER","HELIO+"],oortworks:["OORT FREIGHT","LAGRANGE 5"],mamba:["NULL-G COLA","TETHER"],taiga:["HARD VACUUM","OORT FREIGHT"],custom:["PERIGEE","HELIO+"]},ei=6.2831853,tc=i=>Math.sin(i),xo=i=>{let t=parseInt(i.slice(1),16);return((t>>16)*.3+(t>>8&255)*.59+(t&255)*.11)/255},Ke=(i,t)=>{let e=parseInt(i.slice(1),16),n=s=>Math.round(t>0?s+(255-s)*t:s*(1+t));return`rgb(${n(e>>16)},${n(e>>8&255)},${n(e&255)})`},vg=i=>i.pat===void 0&&!(i.craft&&i.craft.pattern)?null:{...i.craft||{},num:i.craft?i.craft.num:i.num,pattern:(i.craft&&i.craft.pattern||i.pat||1)-1};function yg(i,t,e,n){let s=document.createElement("canvas");s.width=s.height=e;let r=s.getContext("2d"),a=i.custom||vg(i),o=a?"custom":i.id,[l,c,h]=i.c,f=e/Fi;a&&(t=a.num),r.fillStyle=l,r.fillRect(0,0,e,e),r.textAlign="center",r.textBaseline="middle",r.lineJoin="round";let d=I=>{r.save(),r.beginPath(),r.rect(0,0,e,e*Ve[1]),r.clip(),r.transform(0,-f,f,0,ps*f,go*f),I(),r.restore()},g=I=>{for(let U of[0,1])r.save(),r.beginPath(),r.rect(0,e*Ve[U+1],e,e*(Ve[2]-Ve[1])),r.clip(),r.transform(U?f:-f,0,0,ar*e,ps*f,(Ve[U+1]+_o*ar)*e),I(U?1:-1),r.restore()},m=o==="mamba"||a&&a.body===2?-1.5:-2.35,x=I=>g(U=>{r.save(),r.beginPath(),r.rect(U>0?-5.5:5.5-(m<-2?5.95:6.65),-1.68,m<-2?5.95:6.65,m<-2?.9:.78),r.clip(),r.translate(m*U,-1.22),I(U),r.restore()}),p=(I,U)=>x(P=>u(I,U.map(([F,z])=>[F*P,-z]))),u=(I,U)=>{r.fillStyle=I,r.beginPath(),U.forEach(([P,F],z)=>r[z?"lineTo":"moveTo"](P,F)),r.closePath(),r.fill()},M=(I,U)=>{for(let P of[1,-1])u(I,U.map(([F,z])=>[F*P,z]))},y=(I,U)=>g(P=>u(I,U.map(([F,z])=>[F*P,-z]))),v=(I,U,P,F,z,Y={})=>{r.save(),r.translate(U,P),Y.turn&&r.rotate(Y.turn),r.scale(F/100,F/100),r.font=`${Y.w||900} 100px Archivo`;try{r.fontStretch=Y.wide||"expanded"}catch{}Y.sk&&r.transform(1,0,Y.sk,1,0,0);let tt=r.measureText(I).width,H=(Y.max||1e9)/(F/100);tt>H&&r.scale(H/tt,1),Y.edge&&(r.strokeStyle=Y.edge,r.lineWidth=Y.ew||16,r.strokeText(I,0,0)),r.fillStyle=z,r.fillText(I,0,0),r.restore()},w=xo(l)>.5?"#17181c":"#f4f0e6",b=xo(l)>.5?"rgba(20,20,24,.75)":"rgba(255,255,255,.75)";if(o==="kestrel"){let I=Ke(c,-.28),U=Ke(l,-.12);d(()=>{M(U,[[.62,-.9],[2.6,-2.4],[2.6,.4],[.62,1.7]]),M(c,[[0,-4.6],[.6,-4.6],[.6,-2.55],[.2,-2.1],[0,-2.1]]),M(h,[[0,-2.02],[.2,-2.02],[.6,-2.47],[.6,-2.38],[.21,-1.94],[0,-1.94]]),M(c,[[.45,.75],[2.7,-.75],[2.7,.35],[.45,1.75]]),M(I,[[.45,1.85],[2.7,.45],[2.7,.75],[.45,2.1]]),M(h,[[.45,2.18],[2.7,.83],[2.7,.92],[.45,2.27]]),M(c,[[0,1.1],[.42,1.55],[.42,2.3],[0,1.85]]),M(c,[[1.2,2.3],[2.7,2.1],[2.7,3.6],[1.2,3.6]]);for(let P of[1,-1])for(let F=0;F<9;F++)for(let z=0;z<7;z++){let Y=.05*(1-F/9);r.fillStyle=c,r.beginPath(),r.arc(P*(.55+z*.3+(F&1)*.15),.62-z*.2-F*.12-(F&1)*.1,Y,0,ei),r.fill()}}),y(c,[[-4.7,.6],[-2.5,.6],[-2.2,-.8],[-4.7,-.8]]),y(h,[[-2.42,.6],[-2.32,.6],[-2.02,-.8],[-2.12,-.8]]),y(c,[[.1,.62],[1.5,.62],[.7,-.8],[-.7,-.8]]),y(I,[[1.6,.62],[1.95,.62],[1.15,-.8],[.8,-.8]]),y(c,[[.9,.42],[3.5,.42],[3.5,1.95],[.9,1.95]]),y(l,[[.9,.42],[2.2,.42],[2.75,1],[2.6,1]]),y(h,[[1.7,.42],[1.85,.42],[3.1,1.35],[2.95,1.35]]),p(l,[[-3,.6],[3,.6],[3,-.6],[-3,-.6]]),p(c,[[.55,.5],[2,.5],[1.4,-.5],[-.05,-.5]]),p(I,[[2.1,.5],[2.3,.5],[1.7,-.5],[1.5,-.5]]),p(h,[[.45,.5],[.52,.5],[-.08,-.5],[-.15,-.5]])}else if(o==="oortworks"){let I=Ke(l,.13),U=Ke(l,-.35);d(()=>{M(U,[[0,-1.2],[.5,-1.2],[2.7,2.2],[2.7,3.2],[1.9,3.2],[0,.4]]),M(c,[[0,-5.3],[.6,-5.3],[.6,-3.62],[0,-3.3]]),M(h,[[0,-3.2],[.6,-3.52],[.6,-3.4],[0,-3.08]]),M(c,[[.42,-1.75],[.62,-1.75],[2.75,1.95],[2.75,2.45],[2.2,1.75],[.5,-1]]),M(h,[[.5,-.82],[2.2,1.95],[2.12,1.98],[.5,-.62]]),M(I,[[.6,.2],[1.9,2.35],[1.5,2.35],[.6,.9]]),M(c,[[0,2.1],[.26,2.25],[.26,3.3],[0,3.3]]);let P=7,F=()=>(P=P*16807%2147483647)/2147483647;for(let z=0;z<150;z++){let Y=F()<.12?.022:.01;r.fillStyle=F()<.2?c:h,r.globalAlpha=.35+F()*.6,r.beginPath();let tt=(F()*2-1)*2.6,H=-2.6+F()*5.4;r.arc(tt,H,Y,0,ei),r.fill()}r.globalAlpha=1}),y(c,[[-5.4,.6],[-3.6,.6],[-3.35,-.8],[-5.4,-.8]]),y(h,[[-3.5,.6],[-3.38,.6],[-3.13,-.8],[-3.25,-.8]]),y(c,[[-3,.03],[3.3,.05],[3.3,0],[-2.9,-.02]]),y(c,[[1.9,.75],[2.35,1.25],[3.5,1.25],[3.5,1.9],[2.6,1.9],[1.35,.75]]),y(h,[[1.25,.75],[1.1,.75],[2.4,1.9],[2.52,1.9]]),p(l,[[-3,.6],[3.3,.6],[3.3,-.8],[-3,-.8]]),p(c,[[2.2,.6],[3.2,.6],[3.2,.2],[2.2,.05]])}else if(o==="mamba"){let I=Ke(l,-.45),U=Ke(l,.1);d(()=>{M(I,[[0,-4.2],[.62,-4.2],[.7,3.2],[0,3.2]]);let P=.17;for(let F=-27;F<20;F++)for(let z=-17;z<18;z++){let Y=(z+(F&1?.5:0))*P*1.12,tt=F*P*.97,H=Math.min(Math.abs(Math.abs(Y)-1)/.55,1.4),lt=Math.max(0,1-H)*(.55+.45*Math.sin(tt*1.9+Math.abs(Y)*2));if(Math.abs(Y)>1.75||lt<.06)continue;let G=P*.62*Math.min(1,.25+lt);r.fillStyle=lt>.5?c:Ke(c,-.35),r.beginPath(),r.moveTo(Y,tt-G*1.15),r.lineTo(Y+G*.85,tt),r.lineTo(Y,tt+G*1.15),r.lineTo(Y-G*.85,tt),r.fill()}M(c,[[.6,-4.2],[1.3,-4.2],[1.3,-3.2],[.88,-2.95],[.6,-3.2]]),M(c,[[1.7,.2],[2.7,.7],[2.7,1.3],[1.7,.7]]),M(U,[[1.7,.8],[2.7,1.4],[2.7,1.6],[1.7,1]]),M(c,[[0,2.15],[.4,2.35],[.4,2.55],[0,2.35]])}),y(I,[[-4,.4],[3,.4],[3,-.8],[-4,-.8]]),y(c,[[.95,.3],[3.4,.3],[3.4,1.3],[.95,1.3]]),y(l,[[2,.3],[2.35,.3],[2.9,1.3],[2.55,1.3]]),p(l,[[-4.2,.6],[3,.6],[3,-.6],[-4.2,-.6]]),p(I,[[-4,-.24],[3,-.12],[3,-.6],[-4,-.6]]),p(c,[[-4.2,.5],[-3.3,.5],[-2.8,-.6],[-4.2,-.6]]),x(P=>{for(let F=0;F<11;F++)for(let z=0;z<3;z++){let Y=-2.6+F*.2+(z&1)*.1,tt=.2-z*.11,H=.075*(1-F/11)+.012;u(z<2?c:Ke(c,-.35),[[Y,tt+H],[Y+H*1.2,tt],[Y,tt-H],[Y-H*1.2,tt]].map(([lt,G])=>[lt*P,-G]))}})}else if(o==="taiga"){let I=Ke(l,-.4);d(()=>{M(c,[[0,-4],[1.2,-4],[1.2,-3.1],[0,-3.1]]),M(h,[[0,-3.02],[1.2,-3.02],[1.2,-2.94],[0,-2.94]]);for(let U=0;U<9;U++)M(U%2?h:c,[[-.02+U*.13,-4],[.11+U*.13,-4],[.24+U*.13,-3.62],[.11+U*.13,-3.62]]);M(I,[[.5,-2.2],[.96,-2.2],[.96,3.3],[.5,3.3]]),M(c,[[.44,-2.2],[.5,-2.2],[.5,3.3],[.44,3.3]]),M(c,[[1,-1.7],[2.8,-1.7],[2.8,-.9],[1,-.9]]),M(h,[[1,-.82],[2.8,-.82],[2.8,-.72],[1,-.72]]),M(I,[[1,1.15],[2.8,1.15],[2.8,3.2],[1,3.2]]);for(let U of[1,-1])for(let P=0;P<6;P++){let F=U*(1.24+P%3*.36),z=1.62+(P>2?.55:0);u(c,[[F,z-.22],[F+.13,z+.02],[F+.05,z+.02],[F+.16,z+.2],[F-.16,z+.2],[F-.05,z+.02],[F-.13,z+.02]])}}),y(c,[[-4,.6],[-2.9,.6],[-2.9,-.8],[-4,-.8]]),y(h,[[-2.82,.6],[-2.72,.6],[-2.72,-.8],[-2.82,-.8]]),y(c,[[-1.7,.6],[-.9,.6],[-.9,-.8],[-1.7,-.8]]),y(I,[[.95,.6],[3.4,.6],[3.4,-.8],[.95,-.8]]),g(()=>{for(let U=0;U<26;U++)u(U%2?h:c,[[-3.4+U*.26,.26],[-3.14+U*.26,.26],[-3.24+U*.26,.36],[-3.5+U*.26,.36]])}),y(l,[[.9,.42],[3.4,.42],[3.4,1.3],[.9,1.3]]),y(c,[[2.3,.42],[2.75,.42],[3.2,1.3],[2.75,1.3]]),y(h,[[2.8,.42],[2.92,.42],[3.37,1.3],[3.25,1.3]]),p(l,[[-3,.6],[3,.6],[3,-.6],[-3,-.6]]),p(c,[[-1.72,.6],[-.9,.6],[-.9,-.6],[-1.72,-.6]]),p(h,[[-.84,.6],[-.74,.6],[-.74,-.6],[-.84,-.6]]),p(I,[[1,.6],[3,.6],[3,-.6],[1,-.6]]),x(U=>{for(let P=0;P<20;P++)u(P%2?h:c,[[U*(-.74+P*.09),.3],[U*(-.65+P*.09),.3],[U*(-.7+P*.09),.37],[U*(-.79+P*.09),.37]])})}else _(a);function _(I){let U=l,P=c,F=h,z=I.pattern,Y=Ke(U,xo(U)>.5?-.12:.12);if(d(()=>M(Y,[[.62,.9],[2.9,-.4],[2.9,3.6],[.62,3.6]])),y(Y,[[.9,.6],[3.6,.6],[3.6,-.8],[.4,-.8]]),z!==4&&p(U,[[-4.2,.6],[3.3,.6],[3.3,-.8],[-4.2,-.8]]),p(Y,[[1,.6],[3.3,.6],[3.3,-.8],[.5,-.8]]),z===1&&(d(()=>{M(P,[[0,-5.4],[2.9,-5.4],[2.9,-2.4],[.6,-2.2],[0,-1.7]]),M(F,[[0,-1.6],[.6,-2.1],[2.9,-2.3],[2.9,-2.1],[.6,-1.86],[0,-1.36]]),M(P,[[1.2,1.7],[2.9,1.3],[2.9,3.7],[1.2,3.7]])}),y(P,[[-5.4,.7],[-2,.7],[-2.5,-.8],[-5.4,-.8]]),y(F,[[-1.9,.7],[-1.7,.7],[-2.2,-.8],[-2.4,-.8]]),p(P,[[-4.2,.6],[-.9,.6],[-1.4,-.8],[-4.2,-.8]]),p(F,[[-.8,.6],[-.62,.6],[-1.12,-.8],[-1.3,-.8]]),y(P,[[1.9,1.95],[3.6,1.95],[3.6,1.2],[1.9,1.2]])),z===2&&(d(()=>{M(P,[[.09,-5.4],[.33,-5.4],[.33,3.7],[.09,3.7]]),M(F,[[.39,-5.4],[.45,-5.4],[.45,3.7],[.39,3.7]]),M(P,[[1.7,-4],[2.05,-4],[2.05,3.7],[1.7,3.7]])}),y(P,[[-5.4,.02],[3.6,.02],[3.6,-.14],[-5.4,-.14]]),y(F,[[-5.4,.1],[3.6,.1],[3.6,.06],[-5.4,.06]]),p(P,[[-4.2,.02],[3.3,.02],[3.3,-.14],[-4.2,-.14]]),p(F,[[-4.2,.1],[3.3,.1],[3.3,.06],[-4.2,.06]]),y(P,[[2,.6],[2.3,.6],[3.2,1.95],[2.9,1.95]])),z===3){for(let tt=0;tt<4;tt++){let H=-3.2+tt*1.7;d(()=>M(tt%2?F:P,[[0,H],[2.9,H+1.67],[2.9,H+2.27],[0,H+.6]])),y(tt%2?F:P,[[H+.35,.7],[H+.95,.7],[H+1.7,-.8],[H+1.1,-.8]]),p(tt%2?F:P,[[H+.9,.6],[H+1.45,.6],[H+2,-.7],[H+1.45,-.7]])}y(P,[[1.6,.7],[2.1,.7],[2.9,1.95],[2.4,1.95]])}if(z===4&&(d(()=>{r.fillStyle=P,r.fillRect(0,-6,3,12),r.fillStyle=F,r.fillRect(-.05,-6,.1,12)}),r.fillStyle=P,r.fillRect(0,e*Ve[1],e,e*(Ve[2]-Ve[1]))),z===5&&(d(()=>{r.fillStyle=P;for(let H=-11;H<11;H++)for(let lt=0;lt<13;lt++)H+lt&1&&r.fillRect(H*.27,.3+lt*.27,.27,.27);M(F,[[0,.05],[2.9,.05],[2.9,.25],[0,.25]])}),g(H=>{r.fillStyle=P;for(let lt=0;lt<13;lt++)for(let G=-7;G<3;G++)lt+G&1&&r.fillRect(H>0?.3+lt*.27:-.3-lt*.27-.27,G*-.27,.27,.27)}),x(H=>{r.fillStyle=P;for(let lt=0;lt<11;lt++)for(let G=-4;G<4;G++)lt+G&1&&r.fillRect(H>0?.3+lt*.27:-.3-lt*.27-.27,G*-.27,.27,.27);u(F,[[H*.05,-.6],[H*.24,-.6],[H*.24,.6],[H*.05,.6]])})),z===7){let tt=(G,nt,it)=>(st,vt)=>{let Gt=[];for(let Et=0;Et<=8;Et++){let Zt=Et/8*nt,se=(Et&1?1:2.6)*vt*(.75+.35*tc(Et*2.3));Gt.push([Zt,G+se])}return Gt},H=(G,nt,it,ct,st,vt,Gt)=>{r.fillStyle=vt,r.beginPath(),st(0,it-6,1);for(let Et=0;Et<=G;Et++){let Zt=Et/G*nt,se=ct*Gt*(Et&1?.24:.75+.35*tc(Et*2.3));st(Zt,it+se),Et<G&&st((Et+.5)/G*nt,it+ct*Gt*.12)}st(nt,it-6),r.closePath(),r.fill()};d(()=>{for(let G of[1,-1])for(let[nt,it]of[[P,1.15],[F,.78],[Ke(P,.55),.42]])H(6,.95,-2.7,2.5,(ct,st,vt)=>r[vt?"moveTo":"lineTo"](ct*G,st),nt,it),H(6,2.95,0,1.7,(ct,st,vt)=>r[vt?"moveTo":"lineTo"](ct*G,st<-5?st:st+Math.max(0,ct-.8)*.35),"rgba(0,0,0,0)",it),r.save(),r.beginPath(),r.rect(G>0?.95:-3,-6,2.05,12),r.clip(),H(8,2.95,-.55,1.7,(ct,st,vt)=>r[vt?"moveTo":"lineTo"](ct*G,st<-5?st:st+Math.max(0,ct-.8)*.4),nt,it),r.restore()});let lt=G=>{for(let[nt,it]of[[P,1.15],[F,.78],[Ke(P,.55),.42]])G(nt,it)};g(G=>lt((nt,it)=>H(5,1.6,-2.7,2.4,(ct,st,vt)=>r[vt?"moveTo":"lineTo"](st*G,.8-ct),nt,it))),x(G=>lt((nt,it)=>H(5,1.2,-1.3,1.8,(ct,st,vt)=>r[vt?"moveTo":"lineTo"](st*G,.6-ct),nt,it)))}if(z===8){let tt=(H,lt,G)=>{for(let it=30;it>=-30;it--)for(let ct=-G;ct<=G;ct++){let st=(ct+(it&1?.5:0))*.2,vt=it*.2*.62,Gt=Math.max(.12,1-Math.abs(st)/lt);r.beginPath(),H(st,vt,.11200000000000002),r.fillStyle=Ke(P,-.5+.55*Gt+.12*tc(ct*3.7+it*1.9)),r.fill(),r.strokeStyle=Ke(U,-.4),r.lineWidth=.018,r.stroke(),r.beginPath(),H(st,vt-.024,.04000000000000001),r.fillStyle=F,r.globalAlpha=.5*Gt,r.fill(),r.globalAlpha=1}};d(()=>tt((H,lt,G)=>r.arc(H,lt,G,0,ei),3,15)),g(H=>tt((lt,G,nt)=>r.arc(G*H,lt,nt,0,ei),3,8)),x(H=>tt((lt,G,nt)=>r.arc(G*H,lt,nt,0,ei),2,5))}if(z===9){let tt=11,H=()=>(tt=tt*16807%2147483647)/2147483647,lt=(G,nt,it,ct,st)=>{for(let vt=0;vt<nt;vt++){let Gt=Math.round(H()*it/.12)*.12,Et=ct+H()*(st-ct);r.strokeStyle=vt%5?P:F,r.lineWidth=vt%5?.028:.05,r.beginPath(),G(Gt,Et,1);for(let Zt=0;Zt<5;Zt++)Zt&1?Gt=Math.max(0,Math.min(it,Gt+(H()<.5?-1:1)*.12*(1+Math.floor(H()*3)))):Et+=.24+H()*.7,G(Gt,Et);r.stroke(),r.beginPath(),G(Gt,Et,2),r.fillStyle=vt%5?P:F,r.fill()}};d(()=>{for(let G of[1,-1])tt=11,lt((nt,it,ct)=>ct===2?r.arc(nt*G,it,.045,0,ei):r[ct?"moveTo":"lineTo"](nt*G,it),80,2.8,-4.6,3.2)}),g(G=>{tt=23,lt((nt,it,ct)=>ct===2?r.arc(it*G,nt-.9,.035,0,ei):r[ct?"moveTo":"lineTo"](it*G,nt-.9),60,1.8,-4.6,3)}),x(G=>{tt=5,lt((nt,it,ct)=>ct===2?r.arc(it*G,nt-.5,.035,0,ei):r[ct?"moveTo":"lineTo"](it*G,nt-.5),30,1,-2.6,2.6)})}if(z===10){let tt=7,H=()=>(tt=tt*16807%2147483647)/2147483647,lt=(G,nt)=>{for(let it=0;it<46;it++){let ct=(H()*2-1)*G,st=(H()*2-1)*nt,vt=.5+H()*1.1,Gt=r.createRadialGradient(ct,st,0,ct,st,vt),Et=H()<.55?P:F;Gt.addColorStop(0,Et+"66"),Gt.addColorStop(.5,Et+"22"),Gt.addColorStop(1,Et+"00"),r.fillStyle=Gt,r.fillRect(ct-vt,st-vt,vt*2,vt*2)}for(let it=0;it<420;it++){let ct=H();r.fillStyle=ct<.12?F:ct<.3?P:"#fff",r.globalAlpha=.3+H()*.7,r.beginPath(),r.arc((H()*2-1)*G,(H()*2-1)*nt,ct<.05?.035:.006+H()*.012,0,ei),r.fill()}r.globalAlpha=1};d(()=>lt(3,5.5)),g(()=>lt(5.5,1.9)),x(()=>lt(3,.9))}if(z===6)for(let tt=0;tt<14;tt++){let H=-4.9+tt*.66,lt=.2+tt*37%10*.018;d(()=>M(P,[[0,H],[.45,H-.18],[.95,H-.26],[1.8,H-.02],[2.9,H+.1],[2.9,H+.1+lt*.5],[1.8,H+lt],[.95,H+lt*.5],[.45,H+lt*.55],[0,H+lt*1.5]])),y(P,[[H-.1,.7],[H+lt,.7],[H+.25+lt*.4,0],[H+.1+lt,-.8],[H-.05,-.8],[H+.12,0]]),p(P,[[H-.1,.6],[H+lt,.6],[H+.25+lt*.4,0],[H+.1+lt,-.7],[H-.05,-.7],[H+.12,0]])}}let[S,C]=vu[o==="custom"&&!i.custom&&vu[i.id]?i.id:o],L=(i.custom?"Lagrange 5":i.name).toUpperCase();if(o==="kestrel"&&(d(()=>{v(t,0,1,.34,l,{max:.24});for(let I of[1,-1])v(t,I*1.69,-.52,.5,h,{max:.44}),v(S,I*1.05,.98,.17,"#fff",{turn:-I*.56,max:.8});v(t,0,-2.92,.4,l,{max:.34})}),g(I=>{v(S,I*-1.55,-.1,.13,h,{max:.95}),v(t,I*-2.75,-.05,.2,"#fff"),v(C,I*2.4,-.66,.17,"#fff",{max:.6,edge:h,ew:14})}),x(I=>{v(L,I*-.66,.14,.16,h,{max:.78}),v(t,I*1.95,.1,.3,h,{max:.4})})),o==="oortworks"&&(d(()=>{v(t,0,-2.75,.34,c,{max:.3});for(let I of[1,-1])v(t,I*1.36,1.35,.6,h,{max:.62}),v(S,I*.98,2,.13,c,{max:.72})}),g(I=>{v(L,I*-1.95,-.09,.12,h,{max:1.2}),v(t,I*2.35,-1.05,.42,h,{max:.5}),v(C,I*2.02,-.16,.12,h,{max:.62})})),o==="mamba"&&(d(()=>{for(let I of[1,-1])v(t,I*.9,-2.9,.26,l,{max:.24}),v(t,I*1.82,1.32,.36,h,{max:.42});v(t,0,2.44,.24,l,{max:.3})}),g(I=>{v(S,I*1.95,-.62,.15,h,{max:.62,sk:-I*.2})}),x(I=>{v(L,I*.02,-.08,.16,"#fff",{max:1}),v(t,I*1.78,.02,.34,c,{max:.5}),v(C,I*-1.62,.2,.09,c,{max:.6})})),o==="taiga"&&(d(()=>{v(t,0,2.45,.52,c,{max:.6}),v(t,0,-2.55,.5,h,{max:.6});for(let I of[1,-1])v(S,I*1.73,-1.38,.17,h,{max:.6}),v(t,I*1.73,.44,.5,c,{max:.6})}),g(I=>{v(L,I*.55,-.15,.17,c,{max:1.2}),v(t,I*-1.3,-.07,.24,l),v(C,I*2.02,-.66,.14,c,{max:.7,sk:-I*.2})}),x(I=>{v(t,I*-1.12,.1,.36,h,{max:.36}),v(L,I*.38,.12,.2,c,{max:.78})})),a&&a.model===9){let I=String(t),U={edge:l,ew:24},P={edge:l,ew:14};g(F=>{v(L,F*-3,-.05,.13,h,{...P,max:.7}),v(I,F*1.93,-1.05,.3,h,{...U,max:.42})})}else if(a){let I=String(t),U={edge:l,ew:24},P={edge:l,ew:14};d(()=>{v(I,0,2.42,.4,h,{...U,max:.42});for(let F of[1,-1])v(I,F*1.86,.62,.42,h,{...U,max:.5}),v(S,F*1.2,1.85,.13,h,{...P,max:.7});v(I,0,-2.92,.32,h,{...U,max:.3})}),g(F=>{v(L,F*-1.6,-.08,.13,h,{...P,max:1.1}),v(I,F*2.3,-1.05,.4,h,{...U,max:.5}),v(C,F*.6,-.12,.13,h,{...P,max:.7})}),x(F=>{v(I,F*-.62,.1,.28,h,{...U,max:.5}),v(C,F*.2,.1,.13,h,{...P,max:.7})})}e>1e3&&(d(()=>{for(let I of[1,-1])v("NO STEP",I*.95,.12,.055,b,{w:700,turn:(I>0,0)}),v("NO STEP",I*2.05,2.28,.05,b,{w:700}),v("LIFT HERE",I*.45,-1.62,.045,b,{w:700}),r.strokeStyle=b,r.lineWidth=.012,r.strokeRect(I*.95-.19,.07,.38,.1)}),g(I=>{v("RESCUE",I*-.62,-.22,.055,"#ffd23a",{w:800,edge:"#17181c",ew:14}),u("#ffd23a",[[I*-.62-.03,-.17],[I*-.62+.03,-.17],[I*-.62,-.125]]),v("HOT",I*2.5,-.24,.06,"#ffd23a",{w:900,edge:"#17181c",ew:14}),r.fillStyle=b;for(let U=0;U<14;U++)r.fillRect(I*-2.25+U*.012,-.03,.003+U*7%4*.002,.035)}),x(I=>{v("DANGER INTAKE",I*-1.28,.3,.045,"#ff5030",{w:800}),v("NO STEP",I*1.62,.26,.045,b,{w:700}),v("HOT",I*2.32,.22,.06,"#ffd23a",{w:900,edge:"#17181c",ew:14})})),n&&(d(()=>{r.strokeStyle="rgba(8,8,12,.4)",r.lineWidth=.018;for(let I of[-3.4,-2.45,-1.1,.35,1.45,2.3])r.beginPath(),r.moveTo(-3,I),r.lineTo(3,I),r.stroke();for(let I of[1,-1])for(let U of[.34,1.35,1.95])r.beginPath(),r.moveTo(I*U,-2.4),r.lineTo(I*U*1.05,3),r.stroke()}),g(()=>{r.strokeStyle="rgba(8,8,12,.4)",r.lineWidth=.018;for(let I=-5;I<4;I+=.9)r.beginPath(),r.moveTo(I,-2),r.lineTo(I,1),r.stroke();r.beginPath(),r.moveTo(-5,.03),r.lineTo(5,.03),r.stroke()}));let V=e/24,D=(I,U)=>{r.fillStyle=U,r.fillRect(I*V-1,e*Ve[3],V+2,e)};r.fillStyle="#1b1c20",r.fillRect(0,e*Ve[3],e,e),[c,h,l,"#26282d","#b6b9bd","#6d6a66","#c08a3e","#141518","#050608","#0b0b0d","#ff2a1a","#2aff62","#fff4dc","#3fd6ff",xo(h)<.2?"#2c2f36":Ke(h,-.35),"#c98f6a","#0a0a0b","#ffffff"].forEach((I,U)=>D(U,I));{let I=or(Oi[0])*e-V/2,U=e,P=r.createLinearGradient(or(Oi[0])*e,0,or(Oi[1])*e,0);[[0,"#8f8b84"],[.18,"#a58d66"],[.36,"#a36a34"],[.52,"#7d4152"],[.68,"#4d4a86"],[.84,"#46606f"],[1,"#2a2b2e"]].forEach(([F,z])=>P.addColorStop(F,z)),r.fillStyle=P,r.fillRect(I,e*Ve[3],U-I,e)}let k=new Ri(s);return k.colorSpace=Le,k.anisotropy=Ge?2:8,k}var Mg=".33,.3,.44,.36,.05,.28,.6,.5,.82",Sg=".0,1.,.6,.1,.0,1.,.0,.0,.0",bg=".5,.0,.15,.8,1.,.0,.0,.0,.0",ec=i=>`float[9](${i.split(",").map(t=>t.endsWith(".")||t.includes(".")?t:t+".").join(",")})`,Pu="vec3 worn(vec3 c){float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.94);return c*mix(.66,.52,smoothstep(.25,.8,max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b))));}",yu={},nc=i=>yu[i]||(yu[i]=(()=>{let t=new we;return t.wrapS=t.wrapT=oi,t.anisotropy=8,t.userData.keep=!0,au(i).then(e=>{e.image.src&&(t.image=e.image,t.minFilter=Rn,t.needsUpdate=!0)}),t})()),Mu={kestrel:0,oortworks:1,mamba:2,taiga:3},Eg={value:1},Su=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[.03,.03,.035,.7],[.86,.89,.95,.6],[1,.6,.18,.75],[0,0,0,0]];function Tg(i,t,e,n=null){let s=new gn({side:n?_n:Bn,uniforms:{map:{value:i},lit:Eg,glow:t.glow,heat:t.heat,pl:{value:new ne(...Su[Math.round(t.fin.value)]||Su[0])},...e,...n?{bm:n.bm,hot:n.hot}:{}},vertexShader:`attribute vec4 mt;${n?`attribute vec2 bit;uniform mat4 bm[${n.n}];uniform float hot;`:""}uniform vec3 tvS,tvG,tvL,tvD,glow;uniform float heat,lit;uniform vec4 pl;varying vec2 U;varying vec3 C,E;varying vec4 T;
      void main(){U=uv;vec3 p=position,n=normal;${n?"mat4 bk=bm[int(bit.x+.5)];p=(bk*vec4(p,1.)).xyz;n=mat3(bk)*n;":""}vec4 q=modelMatrix*vec4(p,1.);n=normalize(mat3(modelMatrix)*n+vec3(0.,1e-4,0.));int k=int(mt.x+.5);float ao=mt.y/255.;
       C=(mix(tvG,tvS,n.y*.5+.5)*.62+tvL*max(dot(n,tvD),0.)*.42*(.1+.9*lit))*ao;E=vec3(0.);if(k==6)E=mix(glow,vec3(1.),.06)*mt.z/255.*(.25+heat*1.15);if(k==7)E=vec3(.5)*mt.z/255.;if(k>5)C*=.2;T=k==0?pl:vec4(0.);
       ${n?"E=E*.25*hot+vec3(2.4,.42,.03)*pow(bit.y/255.,4.)*hot*hot;C*=.45;":""}gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:"precision mediump float;uniform sampler2D map;varying vec2 U;varying vec3 C,E;varying vec4 T;"+Pu+"void main(){vec3 c=worn(texture2D(map,U).rgb)*1.3;gl_FragColor=vec4(mix(c,T.rgb,T.a)*C+E,1.);}"});return s.map=i,s.userData.tv={u:t,tv:e},s}function wg(i,t,e,n,s){let r=Ge&&i.envMap&&i.envMap.userData.tv;if(r)return Tg(i.map,t,r);let a=n?new Os({...i,clearcoat:1,clearcoatRoughness:.06}):new Ii(i);return a.onBeforeCompile=o=>{Object.assign(o.uniforms,t),e&&(o.uniforms.pm={value:n&&n["ship"+s+"_n"]||nc("ship"+s+"_n")},o.uniforms.gm={value:nc("mech_n")},o.uniforms.dm={value:nc("mech_d")}),n&&(o.uniforms.hs={value:n.scratch},o.uniforms.hk={value:n.carbon}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 mt;uniform vec4 jp[20];uniform vec3 jx[20];varying vec3 hO,hN;varying vec4 hA;vec3 jr(vec3 v,vec3 a,float t){float c=cos(t),n=sin(t);return v*c+cross(a,v)*n+a*dot(a,v)*(1.-c);}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
int jn=int(mt.w+.5)-1;if(jn>=0)objectNormal=jr(objectNormal,jx[jn],jp[jn].w);hN=objectNormal;hA=mt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
hO=position;if(jn>=0)transformed=jr(transformed-jp[jn].xyz,jx[jn],jp[jn].w)+jp[jn].xyz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 hO,hN;varying vec4 hA;uniform vec3 glow;uniform float heat,fin,fade;${Yl}const float KR[9]=${ec(Mg)};const float KM[9]=${ec(Sg)};const float KC[9]=${ec(bg)};int hk0;float hR,hM,hC,hAO,totalAu=0.;${Pu}${e?"uniform sampler2D pm,gm,dm;uniform mat3 normalMatrix;vec3 hP;vec3 hU;float hz(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}":""}${n?"uniform sampler2D hs,hk;":""}`).replace("#include <map_fragment>",`#include <map_fragment>
        hk0=int(hA.x+.5);hR=KR[hk0];hM=KM[hk0];hC=KC[hk0];hAO=hA.y/255.;if(hk0<2||hk0==4)diffuseColor.rgb=worn(diffuseColor.rgb);${e?`
        {vec3 w=abs(hN);bool ty=w.y>w.x&&w.y>w.z,tx=!ty&&w.x>w.z;vec2 q=ty?hO.xz:tx?hO.zy:hO.xy;bool plain=vMapUv.y<.04;vec2 pu=vMapUv;if(plain)pu=vec2((hO.z+${ps.toFixed(1)})/${Fi.toFixed(1)},abs(hN.y)>abs(hN.x)*.95?1.-(${go.toFixed(1)}-hO.x)/${Fi.toFixed(1)}:1.-((hN.x>0.?${Ve[1]}:${Ve[2]})+(${_o}-clamp(hO.y,-.75,1.86))*${ar}));vec3 P=texture2D(pm,pu).rgb,G=texture2D(gm,q*.55).rgb,D=texture2D(dm,q*.9).rgb;if(P.r+P.g+P.b<.02)P=vec3(.502,.502,.5);if(G.r+G.g+G.b<.02)G=vec3(.502,.502,.5);
        P=P*2.-1.004;G=G*2.-1.004;float pt=hk0==0?1.:0.,mc=hk0==2?.8:hk0==1?.16:0.;bool side=pu.y<${(1-Ve[1]).toFixed(3)};
        // slopes on the sheet, turned back into directions on the ship
        vec3 a=side?vec3(0.,P.g,P.r):vec3(P.g,0.,P.r),b=ty?vec3(G.r,0.,G.g):tx?vec3(0.,G.g,G.r):vec3(G.r,G.g,0.);hP=a*pt*1.1+b*mc;
        float dirt=max(0.,-P.b)*pt+max(0.,-G.b)*mc,wear=smoothstep(.12,.3,P.b)*pt,gr=D.g;dirt=clamp(dirt+(1.-hAO)*(1.-hAO)*.7*(.4+gr),0.,1.);
        // the plates it is built from: riveted seams, no two painted on quite the same day, and a few left as bare metal
        float pu1=ty?abs(hO.x):hO.y+2.,pc=floor(pu1/.46),pz=hO.z/(.7+.35*hz(vec2(pc,3.)))+hz(vec2(pc,7.))*3.,pr=floor(pz),ph=hz(vec2(pc+(ty?0.:31.),pr)),pw=fwidth(hO.x)+fwidth(hO.y)+fwidth(hO.z);vec2 pe=vec2(abs(fract(pu1/.46+.5)-.5)*.46,abs(fract(pz+.5)-.5)*.85);float seam=(1.-smoothstep(.003,.006+pw*.8,min(pe.x,pe.y)))*clamp(.02/(pw+.006),0.,1.)*pt;
        vec2 rv=vec2(pe.x-.035,fract(hO.z*9.)/9.-.055);float rivet=(1.-smoothstep(.006,.012+pw*.5,length(rv)))*clamp(.01/(pw+.002)-.4,0.,1.)*pt*step(.4,ph);float bare=step(.88,ph)*pt;
        // years of weather: big soft blotches, streaks blown back along the hull, chips where edges meet the air, soot by the engines
        vec3 W1=texture2D(dm,q*.13+.37).rgb,W2=texture2D(dm,(ty?hO.xz*vec2(1.1,.1):tx?hO.zy*vec2(.1,1.3):hO.xy*.8)+.11).rgb;float big=W1.g*.6+W1.r*.4,run=W2.g;vec3 nn=normalize(hN+1e-4);
        float bend=length(fwidth(nn))/max(length(fwidth(hO)),1e-4),edge=smoothstep(5.,16.,bend)*step(hA.x,1.5),front=smoothstep(.25,.9,-nn.z),speck=D.r*.55+gr*.45;
        float chip=smoothstep(0.565,0.605,speck+edge*.2+front*.1+(big-0.32)*.5)*max(pt,.6*float(hk0==1)),thin=smoothstep(0.414,0.575,speck+edge*.24+front*.12+(big-0.32)*.4)*pt,soot=smoothstep(.9,3.6,hO.z+(run-.5)*2.2)*(pt+mc*.4);
        diffuseColor.rgb*=mix(1.,.80+.34*big,pt);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.45+vec3(.05,.045,.04),pt*smoothstep(.5,.85,run)*.6);hR=mix(hR,.30+.34*big+.12*(run-.5),pt);hC*=mix(1.,.5,pt);
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.6+.11,thin*.55);dirt=clamp(dirt+soot*.2,0.,1.);wear=max(wear,max(chip,bare*(.86+.14*run)));diffuseColor.rgb*=mix(1.,.84+.3*hz(vec2(pr,pc)),pt);hR=mix(hR,hR+(ph-.5)*.16,pt);
        if(hk0==3){float c=${n?"texture2D(hk,q*3.4).r":"D.b"};diffuseColor.rgb=vec3(.004+c*c*.1);hR=.3+.25*(1.-c);}
        float au=hk0==1?smoothstep(1.7,2.4,diffuseColor.r/max(diffuseColor.b,.01)):0.;if(hk0==1||hk0==5){float bw=1.-.8*au;diffuseColor.rgb*=1.+(-.28+.5*D.r)*bw;hR=clamp(hR+((D.r-.5)*.34+(gr-.5)*.25)*bw,.12,.7);}
        if(hk0==2)hR=clamp(hR+(gr-.5)*.4,.25,.8);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.42,.41,.39)*(.7+.5*D.r),vec3(.33,.33,.34)*(.65+.6*W2.r),bare),wear);diffuseColor.rgb*=1.-seam*.78;diffuseColor.rgb*=1.-rivet*.45;hC*=1.-seam;hM=mix(hM,1.,wear);hC*=1.-wear;hR=mix(hR,.42,wear);
        ${n?"float sc=texture2D(hs,q*.42).r*.8+texture2D(hs,q*vec2(.9,-.8)+.3).r*.45;sc=clamp(sc*1.2-.05,0.,.7)*(hk0==0||hk0==3?1.:.5)*step(hA.x,5.5);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.7+.12,sc);hR+=sc*.25;":""}
        diffuseColor.rgb*=mix(vec3(1.),vec3(.36,.32,.29),dirt*.8);hR=mix(hR+(gr-.5)*.12*pt,.72,dirt*.8);hC*=1.-dirt*.75;}`:""}
        if(hk0==1&&diffuseColor.r>diffuseColor.b*1.9){diffuseColor.rgb=min(diffuseColor.rgb*vec3(1.35,1.28,1.1),vec3(1.));hR=min(hR,.27);totalAu=.10;}
        if(hk0==0&&fin>.5){vec2 fq=abs(hN.y)>max(abs(hN.x),abs(hN.z))?hO.xz:abs(hN.x)>abs(hN.z)?hO.zy:hO.xy;float L=dot(diffuseColor.rgb,vec3(.3,.59,.11));
         if(fin<1.5){hR=.62;hC=0.;}
         else if(fin<2.5){vec2 c=floor(fq*150.);float s=fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);hM=.62;hR=.30;diffuseColor.rgb*=.82+1.5*step(.90,s)*fract(s*57.)*smoothstep(.02,.002,fwidth(fq.x));}
         else if(fin<3.5){vec2 w=fq*17.;float a=step(.5,fract((floor(w.x)+floor(w.y))*.5)),q=a>.5?fract(w.x):fract(w.y);float f=.35+.65*sin(q*3.14159);f=mix(f,.7,smoothstep(.2,.8,fwidth(w.x)));diffuseColor.rgb=mix(vec3(.012),diffuseColor.rgb*.42,.35+.3*L)*f;hR=.32;hC=1.;}
         else if(fin<4.5){diffuseColor.rgb=mix(vec3(.93,.94,.96),diffuseColor.rgb*1.5+.06,.42);hM=1.;hR=.055;hC=.4;}
         else if(fin<5.5){float g=fract(sin(dot(floor(fq*vec2(7.,9.)),vec2(12.9,78.2)))*4375.5);diffuseColor.rgb=vec3(1.,.62,.19)*(.42+.62*sqrt(L)+.10*g);hM=1.;hR=.17+.10*g;hC=.5;}
         else{hM=.72;hR=.16;hC=1.;}}
        if(hk0>=6&&hk0<=7)diffuseColor.rgb*=.2;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=hR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=hM;").replace("#include <normal_fragment_maps>",e?`#include <normal_fragment_maps>
{vec3 n0=normalize(hN+vec3(1e-5,2e-5,1e-4));vec3 g=hP-n0*dot(hP,n0);vec3 q=normalize(normalMatrix*(n0-g))+(normal-normalize(normalMatrix*n0));if(!(dot(q,q)>1e-4))q=vec3(0.,0.,1.);normal=normalize(q);}`:`#include <normal_fragment_maps>
if(!(dot(normal,normal)>1e-4))normal=vec3(0.,0.,1.);`).replace("#include <clearcoat_normal_fragment_maps>",`#ifdef USE_CLEARCOAT
clearcoatNormal=normalize(mix(nonPerturbedNormal,normal,.55));
#endif`).replace("#include <lights_physical_fragment>",`if(hk0==0&&fin>5.5){float q=1.-abs(dot(normal,normalize(vViewPosition)));vec3 ir=.5+.5*cos(6.2832*(q*1.25+hO.z*.05+hO.x*.04+vec3(0.,.33,.67)));diffuseColor.rgb=mix(diffuseColor.rgb*.5+.05,ir,.78);}
#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat*=hC;
#endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*totalAu;if(hk0==6)totalEmissiveRadiance+=mix(glow,vec3(1.),.04+.3*clamp(heat-.8,0.,1.))*hA.z/255.*(.25+heat*1.15);totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.03)+glow*heat*.5*smoothstep(.8,3.3,hO.z)*(.35+.65*clamp(hN.z,0.,1.))*float(hk0<6))*hAO;if(hk0==7)totalEmissiveRadiance+=texture2D(map,vMapUv).rgb*hA.z/255.*2.4;`).replace("#include <opaque_fragment>",`if(fade>.01){if(mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y),2.)<.5&&fade>.4)discard;float gr=1.-abs(dot(normalize(normal),normalize(vViewPosition)));outgoingLight=mix(outgoingLight,glow*(.12+gr*gr*2.6),fade*.78);}if(!(dot(outgoingLight,vec3(1.))<4e3)||!(dot(outgoingLight,vec3(1.))>=0.))outgoingLight=vec3(1.,.8,.6);
{vec3 em=min(totalEmissiveRadiance,outgoingLight);outgoingLight=em+rollOff(outgoingLight-em);}
#include <opaque_fragment>`).replace("#include <aomap_fragment>",`{reflectedLight.indirectDiffuse*=hAO;reflectedLight.indirectSpecular*=mix(hAO,1.,.2);reflectedLight.directDiffuse*=mix(hAO,1.,.4);reflectedLight.directSpecular*=mix(hAO,1.,.3);
      #ifdef USE_CLEARCOAT
      clearcoatSpecularIndirect*=mix(hAO,1.,.15);
      #endif
      }`)},a.customProgramCacheKey=()=>"ship"+(e?1:0)+(n?2:0),a}var cr=new Map;function Ag(i){let t=i?i.uuid:"",e=cr.get(t);if(e)return e;for(let[s,r]of cr)cr.size>3&&(r.dispose(),cr.delete(s));e=new Ii({color:"#0d1418",roughness:.04,metalness:0,envMap:i,envMapIntensity:(i&&i.userData.k||1.2)*1.5,transparent:!0,depthWrite:!1,blending:ya,blendSrc:Ma,blendDst:Hs}),e.userData.shared=!0,cu(e,.5,2.2);let n=e.onBeforeCompile;return e.onBeforeCompile=s=>{n(s),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+Yl).replace("#include <opaque_fragment>","float fr=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);gl_FragColor=vec4(rollOff(outgoingLight),mix(.42,.96,fr));")},e.customProgramCacheKey=()=>"shipglass",cr.set(t,e),e}var vs=new Map,Rg=66,ic=(i,t)=>{let e=vs.get(i);return e?vs.delete(i):e=t(),vs.set(i,e),e},bu=i=>(i.shade(),{g:i.geometry(),glass:i.g&&i.g.i.length?i.g.geometry():null,eng:i.eng,joints:i.joints});function Cg(i,t){let e=new je,n=i.attributes,s=t.attributes,r=n.position.count,a=i.index.array,o=t.index.array,l=r+s.position.count>65535?Uint32Array:Uint16Array,c=new l(a.length+o.length);c.set(a);for(let h=0;h<o.length;h++)c[a.length+h]=o[h]+r;for(let h of Object.keys(n)){let f=n[h].array,d=s[h].array,g=new f.constructor(f.length+d.length);g.set(f),g.set(d,f.length),e.setAttribute(h,new pe(g,n[h].itemSize,n[h].normalized))}return e.setIndex(new pe(c,1)),e.computeBoundingSphere(),e}function sc(i,t,e){let n=i.custom,s=(n?[n.body,n.pods,n.tail].join("."):i.id)+"@"+e,r=ic(s,()=>{let c=new ms(e,!0);if(n){let h=ur[n.body](c);c.apart(()=>vo[n.pods](c)),Cu[n.tail](c,h)}else Iu[i.id](c);return bu(c)});if(!t)return r;let a=!n&&xu[i.id]||{},o=n?n.pods===4?.38:0:i.id==="taiga"?.22:a.w||0,l=!n&&xu[i.id]?i.id:"";return ic(s+"+"+t.join(""),()=>{let c=ic("+"+t.join("")+"/"+o+l+"@"+e,()=>{let h=new ms(e);return xg(h,t,o,a),h.i.length?bu(h):{g:null}});return c.g?{...r,g:Cg(r.g,c.g)}:r})}var Eu={spA:3.2,spB:19,spC:-2.3,spD:.9};var Ig=()=>{for(let[i,t]of vs){if(vs.size<=Rg)break;t.g&&t.g.dispose(),t.glass&&!i.includes("+")&&t.glass.dispose(),vs.delete(i)}};function Lu(i,t,e,n=null,s=null,r=Ge?0:s?2:1,a=t===9){let o=n&&n.some(v=>v>0)?n:null,l=r>0&&!Ge,c=Ge?0:a?r+1:Math.min(2,r+1),h=Ge||a?[c]:c>1?[2,1,0]:[1,0,0],f=sc(i,o,c),d=20;for(let v of h)sc(i,o,v);Ig();let g={fin:{value:i.craft?i.craft.finish:0},glow:{value:new Vt(i.glow)},heat:{value:.4},fade:{value:0},jp:{value:Array.from({length:d},(v,w)=>{let b=f.joints[w];return b?new ne(...b.p,0):new ne})},jx:{value:Array.from({length:d},(v,w)=>{let b=f.joints[w];return b?new Z(...b.a):new Z(1,0,0)})}},m=wg({map:yg(i,t,Ge?a?512:256:a&&r>0?2048:1024,!l),envMap:e,envMapIntensity:e&&e.userData.k||1.2},g,l,s,i.custom?i.custom.body:Mu[i.id]===void 0?1:Mu[i.id]),x=new ke(f.g,m),p=null;f.glass&&l&&(p=new ke(f.glass,Ag(e)),p.renderOrder=2,p.matrixAutoUpdate=!1,p.userData.keepGeo=!0,x.add(p));let u=x.userData;u.eng=f.eng,u.keepGeo=!0,u.tris=f.g.index.count/3;let M=0,y=Math.random()*9;if(Ge||(u.fade=(v,w)=>{let b=g.fade;b.value!==v&&(b.value=Math.abs(v-b.value)<.02?v:b.value+(v-b.value)*(1-Math.exp(-(w||.016)*9)))}),u.see=v=>{let w=a?0:Math.min(h.length-1,v<22?0:v<70?1:2);if(w===M)return;let b=sc(i,o,h[w]);x.geometry=b.g,p&&(p.visible=h[w]>1),M=w},Ge){let v=f.rough||(f.rough=[[.22,1200],[.36,520],[.6,220]].map(([w,b])=>{let _;do _=hu(f.g,w,{mt:[0]}),w*=1.25;while(_.index.count/3>b&&w<2);return _}));return x.geometry=v[0],u.see=()=>{},u.look=w=>{x.geometry=v[w<26?0:w<70?1:2]},u.near=()=>{x.geometry=v[0]},u.pose=(w,b,_=.4)=>{g.heat.value+=(_-g.heat.value)*(1-Math.exp(-(b||.016)*7))},x}return u.pose=(v,w,b=.4)=>{y+=w||0;let _=1-Math.exp(-(w||.016)*14),S=v.steer||0,C=v.abL||0,A=v.abR||0;g.heat.value+=(b-g.heat.value)*(1-Math.exp(-(w||.016)*7)),f.joints.forEach((L,V)=>{let D=L.d.endsWith("R"),k=L.d.slice(0,-1),I=D?1:-1;if(k[0]==="s"&&Eu[k]){let z=g.jp.value[V];z.w=(z.w+(w||0)*Eu[k]*(.45+b))%6.2831853;return}let U=y+k.charCodeAt(2)*1.7,P=k.startsWith("wv")?I*(Math.sin(U*(1.6+2.2*b))*.045+.03)+(D?1:-1)*S*.1+(v.boostT>0?-I*.1:0):k.startsWith("fl")?Math.sin(U*1.3)*.0016+S*8e-4:k==="hood"?I*((C+A)*.22+(v.boostT>0?-.24:0)+Math.sin(y*1.7+V)*.025+.02):k==="tail"?Math.sin(y*3.1)*.05-S*.22:k==="ab"?-(D?A:C)*1.05:k==="el"?(D?-1:1)*S*.34-(D?A:C)*.3:k==="rud"?(D?1:-1)*S*.42:v.boostT>0?.02:-.16-(C+A)*.22,F=g.jp.value[V];F.w+=(P-F.w)*_})},x}var Du=class{constructor(t){this.box=t;let e=this.r=new uo({antialias:!0});e.setPixelRatio(Math.min(2,devicePixelRatio||1)),e.toneMapping=Ws,t.append(e.domElement),e.domElement.setAttribute("role","img"),e.domElement.setAttribute("aria-label","Your ship. Drag to turn it");let n=new ss;n.background=new Vt("#b98a68");let s=(x,p,u,M,y,v,w)=>n.add(new ke(new ui(x,p,u).translate(M,y,v),new Ai({color:w})));s(16,1,16,0,9,0,"#fffaf0"),s(1,8,16,14,3,0,"#ffe2c4"),s(40,1,40,0,-7,0,"#3a2820");let r=new us(e);this.env=r.fromScene(n,.02).texture,r.dispose(),this.s=new ss,this.s.background=new Vt("#d9a27a");let a=new Gs("#fff3e0",3.2);a.position.set(6,9,4),this.s.add(a);let o=document.createElement("canvas");o.width=o.height=128;let l=o.getContext("2d"),c=l.createRadialGradient(64,64,4,64,64,64);c.addColorStop(0,"rgba(50,22,12,.62)"),c.addColorStop(1,"rgba(50,22,12,0)"),l.fillStyle=c,l.fillRect(0,0,128,128);let h=new ke(new Ci(9,12).rotateX(-Math.PI/2),new Ai({map:new Ri(o),transparent:!0,depthWrite:!1}));h.position.y=-1.5,this.turn=new Kn,this.turn.add(h),this.s.add(this.turn),this.cam=new Xe(30,1,.1,100),this.a=2.5,this.v=.25;let f=null,d=e.domElement;d.addEventListener("pointerdown",x=>{f=x.clientX,d.setPointerCapture(x.pointerId)}),d.addEventListener("pointermove",x=>{if(f===null)return;let p=(x.clientX-f)*.012;this.a+=p,this.v=0,f=x.clientX,this.draw()});for(let x of["pointerup","pointercancel"])d.addEventListener(x,()=>{f=null});this.ro=new ResizeObserver(()=>{let x=t.clientWidth,p=t.clientHeight;!x||!p||(e.setSize(x,p,!1),this.cam.aspect=x/p,this.cam.updateProjectionMatrix(),this.draw())}),this.ro.observe(t),matchMedia("(prefers-reduced-motion:reduce)").matches&&(this.v=0);let g=0,m=x=>{if(!t.isConnected){this.stop();return}this.id=requestAnimationFrame(m);let p=Math.min(.1,(x-g)/1e3);g=x,this.v&&(this.a+=this.v*p,this.draw())};window.__still||(this.id=requestAnimationFrame(m))}set(t){this.m&&(this.turn.remove(this.m),this.m.material.map.dispose(),this.m.material.dispose());let e=typeof t=="string"?gc(t):t,n=this.m=Lu(e,9,this.env,null);for(let s of[250,900,2500])setTimeout(()=>this.m===n&&this.draw(),s);this.turn.add(n),this.draw()}draw(){this.turn.rotation.y=this.a;let t=14.5/Math.min(1.25,Math.max(.8,this.cam.aspect))+3;this.cam.position.set(0,t*.36,t),this.cam.lookAt(0,-.1,0),this.r.render(this.s,this.cam)}stop(){cancelAnimationFrame(this.id),this.ro.disconnect(),this.r.dispose()}};export{Du as Garage};
