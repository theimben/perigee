import{c as xc,qa as vc}from"./c-F3F6QHF3.js";import"./c-DE5XHAAX.js";var Xc=0,rl=1,Yc=2;var Ws=1,Zc=2,os=3,mi=0,Je=1,An=2,Pi=0,ls=1,qs=2,al=3,ol=4,Ta=5;var Li=100,Jc=101,$c=102,Kc=103,jc=104,Qc=200,Aa=201,th=202,eh=203,ll=204,Xs=205,nh=206,ih=207,sh=208,rh=209,ah=210,oh=211,lh=212,ch=213,hh=214,qr=0,Xr=1,Yr=2,Qi=3,Zr=4,Jr=5,$r=6,Kr=7,wa=0,uh=1,dh=2,Bn=0,cl=1,hl=2,ul=3,Ys=4,dl=5,fl=6,pl=7;var ml=300,ti=301,gi=302,Zs=303,Js=304,oi=1e3,Un=1001,jr=1002,ge=1003,Ra=1004;var gl=1005;var Ye=1006,fh=1007;var wn=1008;var Qe=1009,_l=1010,xl=1011,cs=1012,Ca=1013,Rn=1014,gn=1015,Cn=1016,Ia=1017,Pa=1018,Di=1020,vl=35902,yl=35899,Ml=1021,Sl=1022,In=1023,Fn=1026,Gn=1027,bl=1028,La=1029,_i=1030,Da=1031;var Na=1033,$s=33776,Ks=33777,js=33778,Qs=33779,Ua=35840,Fa=35841,Oa=35842,za=35843,ka=36196,Ba=37492,Ga=37496,Va=37488,Ha=37489,tr=37490,Wa=37491,qa=37808,Xa=37809,Ya=37810,Za=37811,Ja=37812,$a=37813,Ka=37814,ja=37815,Qa=37816,to=37817,eo=37818,no=37819,io=37820,so=37821,ro=36492,ao=36494,oo=36495,lo=36283,co=36284,er=36285,ho=36286;var Ts=2300,Qr=2301,Hr=2302,jo=2303,Qo=2400,tl=2401,el=2402;var ph=3200;var nr=0,mh=1,Pn="",Le="srgb",As="srgb-linear",ws="linear",ee="srgb";var Wr=7680;var gh=519,_h=512,xh=513,vh=514,El=515,yh=516,Mh=517,Tl=518,Al=519,Sh=35044;var wl="300 es",fn=2e3,ts=2001;function Fu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ou={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ou.Float16Array=Float16Array);function zu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bh(){let i=Rs("canvas");return i.style.display="block",i}var yc={},es=null;function Rl(...i){let t="THREE."+i.shift();es?es("log",t,...i):console.log(t,...i)}function Eh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=Eh(i);let t="THREE."+i.shift();if(es)es("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=Eh(i);let t="THREE."+i.shift();if(es)es("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function pn(...i){let t=i.join(" ");t in yc||(yc[t]=!0,zt(...i))}function Th(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ah={[qr]:qr,[Yr]:$r,[Zr]:Zr,[Qi]:Jr,[Xr]:Xr,[$r]:Yr,[Kr]:Kr,[Jr]:Qi},On=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ro=Math.PI/180,ta=180/Math.PI;function ir(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function ku(i,t){return(i%t+t)%t}function Co(i,t,e){return(1-e)*i+e*t}function uo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Cl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Cl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Cl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Nl=class Nl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nl.prototype.isVector2=!0;var Wt=Nl,zn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],m=r[a+1],g=r[a+2],y=r[a+3];if(f!==y||l!==d||c!==m||h!==g){let p=l*d+c*m+h*g+f*y;p<0&&(d=-d,m=-m,g=-g,y=-y,p=-p);let u=1-o;if(p<.9995){let x=Math.acos(p),S=Math.sin(x);u=Math.sin(u*x)/S,o=Math.sin(o*x)/S,l=l*u+d*o,c=c*u+m*o,h=h*u+g*o,f=f*u+y*o}else{l=l*u+d*o,c=c*u+m*o,h=h*u+g*o,f=f*u+y*o;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*m-c*d,t[e+1]=l*g+h*d+c*f-o*m,t[e+2]=c*g+h*m+o*d-l*f,t[e+3]=h*g-o*f-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*m*g,this._y=c*m*f-d*h*g,this._z=c*h*g+d*m*f,this._w=c*h*f-d*m*g;break;case"YXZ":this._x=d*h*f+c*m*g,this._y=c*m*f-d*h*g,this._z=c*h*g-d*m*f,this._w=c*h*f+d*m*g;break;case"ZXY":this._x=d*h*f-c*m*g,this._y=c*m*f+d*h*g,this._z=c*h*g+d*m*f,this._w=c*h*f-d*m*g;break;case"ZYX":this._x=d*h*f-c*m*g,this._y=c*m*f+d*h*g,this._z=c*h*g-d*m*f,this._w=c*h*f+d*m*g;break;case"YZX":this._x=d*h*f+c*m*g,this._y=c*m*f+d*h*g,this._z=c*h*g-d*m*f,this._w=c*h*f-d*m*g;break;case"XZY":this._x=d*h*f-c*m*g,this._y=c*m*f-d*h*g,this._z=c*h*g+d*m*f,this._w=c*h*f+d*m*g;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ul=class Ul{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Io.copy(this).projectOnVector(t),this.sub(Io)}reflect(t){return this.sub(Io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ul.prototype.isVector3=!0;var Y=Ul,Io=new Y,Mc=new zn,Fl=class Fl{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],m=n[5],g=n[8],y=s[0],p=s[3],u=s[6],x=s[1],S=s[4],v=s[7],A=s[2],b=s[5],_=s[8];return r[0]=a*y+o*x+l*A,r[3]=a*p+o*S+l*b,r[6]=a*u+o*v+l*_,r[1]=c*y+h*x+f*A,r[4]=c*p+h*S+f*b,r[7]=c*u+h*v+f*_,r[2]=d*y+m*x+g*A,r[5]=d*p+m*S+g*b,r[8]=d*u+m*v+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,m=c*r-a*l,g=e*f+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=m*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Po.makeScale(t,e)),this}rotate(t){return pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Po.makeRotation(-t)),this}translate(t,e){return pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Po.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Fl.prototype.isMatrix3=!0;var Bt=Fl,Po=new Bt,Sc=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bc=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vu(){let i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ee&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ee&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?ws:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:t,whitePoint:n,transfer:ws,toXYZ:Sc,fromXYZ:bc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:Sc,fromXYZ:bc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}var jt=Vu();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ki,ea=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ki===void 0&&(ki=Rs("canvas")),ki.width=t.width,ki.height=t.height;let s=ki.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hu=0,ns=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Lo(s[a].image)):r.push(Lo(s[a]))}else r=Lo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Lo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Wu=0,Do=new Y,Ae=class i extends On{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Un,s=Un,r=Ye,a=wn,o=In,l=Qe,c=i.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=ir(),this.name="",this.source=new ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Do).x}get height(){return this.source.getSize(Do).y}get depth(){return this.source.getSize(Do).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ml)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oi:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case jr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oi:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case jr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ae.DEFAULT_IMAGE=null;Ae.DEFAULT_MAPPING=ml;Ae.DEFAULT_ANISOTROPY=1;var Ol=class Ol{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],m=l[5],g=l[9],y=l[2],p=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(m+1)/2,A=(u+1)/2,b=(h+d)/4,_=(f+y)/4,M=(g+p)/4;return S>v&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=_/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=M/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(f-y)*(f-y)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(f-y)/x,this.z=(d-h)/x,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ol.prototype.isVector4=!0;var ne=Ol,na=class extends On{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ae({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ns(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends na{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Cs=class extends Ae{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ia=class extends Ae{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ea=class Ea{constructor(t,e,n,s,r,a,o,l,c,h,f,d,m,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,m,g,y,p)}set(t,e,n,s,r,a,o,l,c,h,f,d,m,g,y,p){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=m,u[7]=g,u[11]=y,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ea().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Bi.setFromMatrixColumn(t,0).length(),r=1/Bi.setFromMatrixColumn(t,1).length(),a=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,m=a*f,g=o*h,y=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+g*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,m=l*f,g=c*h,y=c*f;e[0]=d+y*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,m=l*f,g=c*h,y=c*f;e[0]=d-y*o,e[4]=-a*f,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,m=a*f,g=o*h,y=o*f;e[0]=l*h,e[4]=g*c-m,e[8]=d*c+y,e[1]=l*f,e[5]=y*c+d,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-d*f,e[8]=g*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+g,e[10]=d-y*f}else if(t.order==="XZY"){let d=a*l,m=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+y,e[5]=a*h,e[9]=m*f-g,e[2]=g*f-m,e[6]=o*h,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qu,t,Xu)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),ii.crossVectors(n,en),ii.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ii.crossVectors(n,en)),ii.normalize(),xr.crossVectors(en,ii),s[0]=ii.x,s[4]=xr.x,s[8]=en.x,s[1]=ii.y,s[5]=xr.y,s[9]=en.y,s[2]=ii.z,s[6]=xr.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],m=n[13],g=n[2],y=n[6],p=n[10],u=n[14],x=n[3],S=n[7],v=n[11],A=n[15],b=s[0],_=s[4],M=s[8],R=s[12],w=s[1],P=s[5],B=s[9],L=s[13],F=s[2],I=s[6],U=s[10],D=s[14],O=s[3],k=s[7],Z=s[11],tt=s[15];return r[0]=a*b+o*w+l*F+c*O,r[4]=a*_+o*P+l*I+c*k,r[8]=a*M+o*B+l*U+c*Z,r[12]=a*R+o*L+l*D+c*tt,r[1]=h*b+f*w+d*F+m*O,r[5]=h*_+f*P+d*I+m*k,r[9]=h*M+f*B+d*U+m*Z,r[13]=h*R+f*L+d*D+m*tt,r[2]=g*b+y*w+p*F+u*O,r[6]=g*_+y*P+p*I+u*k,r[10]=g*M+y*B+p*U+u*Z,r[14]=g*R+y*L+p*D+u*tt,r[3]=x*b+S*w+v*F+A*O,r[7]=x*_+S*P+v*I+A*k,r[11]=x*M+S*B+v*U+A*Z,r[15]=x*R+S*L+v*D+A*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],m=t[14],g=t[3],y=t[7],p=t[11],u=t[15],x=l*m-c*d,S=o*m-c*f,v=o*d-l*f,A=a*m-c*h,b=a*d-l*h,_=a*f-o*h;return e*(y*x-p*S+u*v)-n*(g*x-p*A+u*b)+s*(g*S-y*A+u*_)-r*(g*v-y*b+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],m=t[11],g=t[12],y=t[13],p=t[14],u=t[15],x=e*o-n*a,S=e*l-s*a,v=e*c-r*a,A=n*l-s*o,b=n*c-r*o,_=s*c-r*l,M=h*y-f*g,R=h*p-d*g,w=h*u-m*g,P=f*p-d*y,B=f*u-m*y,L=d*u-m*p,F=x*L-S*B+v*P+A*w-b*R+_*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/F;return t[0]=(o*L-l*B+c*P)*I,t[1]=(s*B-n*L-r*P)*I,t[2]=(y*_-p*b+u*A)*I,t[3]=(d*b-f*_-m*A)*I,t[4]=(l*w-a*L-c*R)*I,t[5]=(e*L-s*w+r*R)*I,t[6]=(p*v-g*_-u*S)*I,t[7]=(h*_-d*v+m*S)*I,t[8]=(a*B-o*w+c*M)*I,t[9]=(n*w-e*B-r*M)*I,t[10]=(g*b-y*v+u*x)*I,t[11]=(f*v-h*b-m*x)*I,t[12]=(o*R-a*P-l*M)*I,t[13]=(e*P-n*R+s*M)*I,t[14]=(y*S-g*A-p*x)*I,t[15]=(h*A-f*S+d*x)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,m=r*h,g=r*f,y=a*h,p=a*f,u=o*f,x=l*c,S=l*h,v=l*f,A=n.x,b=n.y,_=n.z;return s[0]=(1-(y+u))*A,s[1]=(m+v)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(m-v)*b,s[5]=(1-(d+u))*b,s[6]=(p+x)*b,s[7]=0,s[8]=(g+S)*_,s[9]=(p-x)*_,s[10]=(1-(d+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Bi.set(s[0],s[1],s[2]).length(),o=Bi.set(s[4],s[5],s[6]).length(),l=Bi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mn.copy(this);let c=1/a,h=1/o,f=1/l;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=f,Mn.elements[9]*=f,Mn.elements[10]*=f,e.setFromRotationMatrix(Mn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=fn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===fn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ts)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=fn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===fn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===ts)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ea.prototype.isMatrix4=!0;var le=Ea,Bi=new Y,Mn=new le,qu=new Y(0,0,0),Xu=new Y(1,1,1),ii=new Y,xr=new Y,en=new Y,Ec=new le,Tc=new zn,mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ec.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ec,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tc.setFromEuler(this),this.setFromQuaternion(Tc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yu=0,Ac=new Y,Gi=new zn,qn=new le,vr=new Y,Ms=new Y,Zu=new Y,Ju=new zn,wc=new Y(1,0,0),Rc=new Y(0,1,0),Cc=new Y(0,0,1),Ic={type:"added"},$u={type:"removed"},Vi={type:"childadded",child:null},No={type:"childremoved",child:null},Uo=!0,Fo=!0,rn=class i extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new mn,n=new zn,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Bt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Uo,this.matrixWorldAutoUpdate=Fo,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.premultiply(Gi),this}rotateX(t){return this.rotateOnAxis(wc,t)}rotateY(t){return this.rotateOnAxis(Rc,t)}rotateZ(t){return this.rotateOnAxis(Cc,t)}translateOnAxis(t,e){return Ac.copy(t).applyQuaternion(this.quaternion),this.position.add(Ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wc,t)}translateY(t){return this.translateOnAxis(Rc,t)}translateZ(t){return this.translateOnAxis(Cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vr.copy(t):vr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Ms,vr,this.up):qn.lookAt(vr,Ms,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(qn),this.quaternion.premultiply(Gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ic),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($u),No.child=t,this.dispatchEvent(No),No.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ic),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,Zu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Ju,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fo=t}};rn.DEFAULT_UP=new Y(0,1,0);var $n=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ku={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),u=this._getHandJoint(c,y);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ku)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},bi={h:0,s:0,l:0};function Oo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=ku(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Oo(a,r,t+1/3),this.g=Oo(a,r,t),this.b=Oo(a,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=wh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return jt.workingToColorSpace(ke.copy(this),t),Math.round(Jt(ke.r*255,0,255))*65536+Math.round(Jt(ke.g*255,0,255))*256+Math.round(Jt(ke.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(ke.copy(this),e);let n=ke.r,s=ke.g,r=ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Le){jt.workingToColorSpace(ke.copy(this),t);let e=ke.r,n=ke.g,s=ke.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(bi),Sn.s===0&&(Sn.h=bi.h),bi.s===0&&(bi.h=Sn.h);let n=Co(Sn.h,bi.h,e),s=Co(Sn.s,bi.s,e),r=Co(Sn.l,bi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new kt;kt.NAMES=wh;var ss=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bn=new Y,Xn=new Y,zo=new Y,Yn=new Y,Hi=new Y,Wi=new Y,Pc=new Y,ko=new Y,Bo=new Y,Go=new Y,Vo=new ne,Ho=new ne,Wo=new ne,Ps=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),Xn.subVectors(n,e),zo.subVectors(t,e);let a=bn.dot(bn),o=bn.dot(Xn),l=bn.dot(zo),c=Xn.dot(Xn),h=Xn.dot(zo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(a,Yn.y),l.addScaledVector(o,Yn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Vo.setScalar(0),Ho.setScalar(0),Wo.setScalar(0),Vo.fromBufferAttribute(t,e),Ho.fromBufferAttribute(t,n),Wo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Vo,r.x),a.addScaledVector(Ho,r.y),a.addScaledVector(Wo,r.z),a}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),Xn.subVectors(t,e),bn.cross(Xn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),bn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Hi.subVectors(s,n),Wi.subVectors(r,n),ko.subVectors(t,n);let l=Hi.dot(ko),c=Wi.dot(ko);if(l<=0&&c<=0)return e.copy(n);Bo.subVectors(t,s);let h=Hi.dot(Bo),f=Wi.dot(Bo);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Hi,a);Go.subVectors(t,r);let m=Hi.dot(Go),g=Wi.dot(Go);if(g>=0&&m<=g)return e.copy(r);let y=m*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Wi,o);let p=h*g-m*f;if(p<=0&&f-h>=0&&m-g>=0)return Pc.subVectors(r,s),o=(f-h)/(f-h+(m-g)),e.copy(s).addScaledVector(Pc,o);let u=1/(p+y+d);return a=y*u,o=d*u,e.copy(n).addScaledVector(Hi,a).addScaledVector(Wi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},li=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox)),yr.applyMatrix4(t.matrixWorld),this.union(yr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ss),Mr.subVectors(this.max,Ss),qi.subVectors(t.a,Ss),Xi.subVectors(t.b,Ss),Yi.subVectors(t.c,Ss),!qo(ju,qi,Xi,Yi,Mr)))return!1;si.subVectors(Xi,qi),ri.subVectors(Yi,Xi),Ei.subVectors(qi,Yi);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Ei.z,Ei.y,si.z,0,-si.x,ri.z,0,-ri.x,Ei.z,0,-Ei.x,-si.y,si.x,0,-ri.y,ri.x,0,-Ei.y,Ei.x,0];return qo(e,qi,Xi,Yi,Mr)?(Sr.crossVectors(si,ri),e=[Sr.x,Sr.y,Sr.z],qo(e,qi,Xi,Yi,Mr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zn=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],En=new Y,yr=new li,qi=new Y,Xi=new Y,Yi=new Y,si=new Y,ri=new Y,Ei=new Y,Ss=new Y,Mr=new Y,Sr=new Y,Ti=new Y,ju=[1,0,0,0,1,0,0,0,1];function qo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ti.fromArray(i,r);let o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=t.dot(Ti),c=e.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Se=new Y,br=new Wt,Qu=0,pe=class extends On{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sh,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=t!==void 0?Cl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)br.fromBufferAttribute(this,e),br.applyMatrix3(t),this.setXY(e,br.x,br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gu(t,this.array)}};var Ls=class extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ds=class extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xe=class extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},td=new li,bs=new Y,Xo=new Y,rs=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):td.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);let e=bs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add(Xo)),this.expandByPoint(bs.copy(t.center).sub(Xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ed=0,dn=new le,Yo=new rn,Zi=new Y,nn=new li,Es=new li,Dn=new Y,Er=new Y,Tr=new Y,Ze=class i extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fu(t)?Ds:Ls)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return Yo.lookAt(t),Yo.updateMatrix(),this.applyMatrix4(Yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Er.addVectors(this.boundingBox.min,nn.min),Tr.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Er),this.boundingBox.expandByPoint(Tr)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(Er.addVectors(nn.min,Es.min),Tr.addVectors(nn.max,Es.max),nn.expandByPoint(Er),nn.expandByPoint(Tr)):(nn.expandByPoint(Es.min),nn.expandByPoint(Es.max))}nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dn.fromBufferAttribute(o,c),l&&(Zi.fromBufferAttribute(t,c),Dn.add(Zi)),s=Math.max(s,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new Y,l[R]=new Y;let h=new Y,f=new Y,d=new Y,m=new Wt,g=new Wt,y=new Wt,p=new Y,u=new Y;function x(R,w,P){c[R]=c[w]=c[P]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,w),d.fromBufferAttribute(n,P),m.fromBufferAttribute(r,R),g.fromBufferAttribute(r,w),y.fromBufferAttribute(r,P),f.sub(h),d.sub(h),g.sub(m),y.sub(m);let B=1/(g.x*y.y-y.x*g.y);isFinite(B)&&(p.copy(f).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(B),u.copy(d).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(B),o[R].add(p),o[w].add(p),o[P].add(p),l[R].add(u),l[w].add(u),l[P].add(u))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,w=S.length;R<w;++R){let P=S[R],B=P.start,L=P.count;for(let F=B,I=Math.min(t.count,B+L);F<I;F+=3)x(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new Y,A=new Y,b=new Y,_=new Y;function M(R){b.fromBufferAttribute(s,R),_.copy(b);let w=o[R];v.copy(w),v.sub(b.multiplyScalar(b.dot(w))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),A.crossVectors(_,w);let B=A.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,B)}for(let R=0,w=n.count;R<w;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,f=new Y;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),y=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Dn.fromBufferAttribute(t,e),Dn.normalize(),t.setXYZ(e,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),m=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*h;for(let u=0;u<h;u++)d[g++]=c[m++]}return new pe(d,h,f)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zo=new Y,nd=new Y,id=new Bt,Tn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zo.subVectors(n,e).cross(nd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Zo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||id.getNormalMatrix(t),s=this.coplanarPoint(Zo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sd=0,jn=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=ls,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=Xs,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Jn=new Y,Jo=new Y,Ar=new Y,wr=new Y,sa=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jo.copy(t).add(e).multiplyScalar(.5),Ar.copy(e).sub(t).normalize(),wr.copy(this.origin).sub(Jo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ar),o=wr.dot(this.direction),l=-wr.dot(Ar),c=wr.lengthSq(),h=Math.abs(1-a*a),f,d,m,g;if(h>0)if(f=a*l-o,d=a*o-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let y=1/h;f*=y,d*=y,m=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Jo).addScaledVector(Ar,d),m}intersectSphere(t,e){if(t.radius<0)return null;Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,m=t.z-a.z,g=e.x-a.x,y=e.y-a.y,p=e.z-a.z,u=n.x-a.x,x=n.y-a.y,S=n.z-a.z,v=Math.abs(l),A=Math.abs(c),b=Math.abs(h),_,M,R,w,P,B,L,F,I,U,D,O;if(v>=A&&v>=b?(R=l,B=f,I=g,O=u,l>=0?(_=c,M=h,w=d,P=m,L=y,F=p,U=x,D=S):(_=h,M=c,w=m,P=d,L=p,F=y,U=S,D=x)):A>=b?(R=c,B=d,I=y,O=x,c>=0?(_=h,M=l,w=m,P=f,L=p,F=g,U=S,D=u):(_=l,M=h,w=f,P=m,L=g,F=p,U=u,D=S)):(R=h,B=m,I=p,O=S,h>=0?(_=l,M=c,w=f,P=d,L=g,F=y,U=u,D=x):(_=c,M=l,w=d,P=f,L=y,F=g,U=x,D=u)),R===0)return null;let k=_/R,Z=M/R,tt=1/R,H=w-k*B,lt=P-Z*B,V=L-k*I,nt=F-Z*I,it=U-k*O,ct=D-Z*O,st=it*nt-ct*V,vt=H*ct-lt*it,Vt=V*lt-nt*H;if(s){if(st<0||vt<0||Vt<0)return null}else if((st<0||vt<0||Vt<0)&&(st>0||vt>0||Vt>0))return null;let Et=st+vt+Vt;if(Et===0)return null;let Zt=tt*(st*B+vt*I+Vt*O);return(Et>0?Zt<0:Zt>0)?null:this.at(Zt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ci=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lc=new le,Ai=new sa,Rr=new rs,Dc=new Y,Cr=new Y,Ir=new Y,Pr=new Y,Nc=new Y,Uc=new Y,Fc=new Y,Lr=new Wt,Dr=new Wt,Nr=new Wt,$o=new ne,Ur=new ne,Oc=new Y,Fr=new Y,De=class extends rn{constructor(t=new Ze,e=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ur.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&($o.fromBufferAttribute(a[c],e),o?Ur.addScaledVector($o,f):Ur.addScaledVector($o.sub(n),f))}n.add(Ur)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(Rr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Rr,Dc)===null||Ai.origin.distanceToSquared(Dc)>(t.far-t.near)**2))&&(Lc.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(Lc),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],u=a[p.materialIndex],x=Math.max(p.start,m.start),S=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let v=x,A=S;v<A;v+=3){let b=o.getX(v),_=o.getX(v+1),M=o.getX(v+2);s=Or(this,u,t,n,c,h,f,b,_,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let p=g,u=y;p<u;p+=3){let x=o.getX(p),S=o.getX(p+1),v=o.getX(p+2);s=Or(this,a,t,n,c,h,f,x,S,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],u=a[p.materialIndex],x=Math.max(p.start,m.start),S=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let v=x,A=S;v<A;v+=3){let b=v,_=v+1,M=v+2;s=Or(this,u,t,n,c,h,f,b,_,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let p=g,u=y;p<u;p+=3){let x=p,S=p+1,v=p+2;s=Or(this,a,t,n,c,h,f,x,S,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function rd(i,t,e,n,s,r,a,o){let l;if(t.side===Je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===mi,o),l===null)return null;Fr.copy(o),Fr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Fr);return c<e.near||c>e.far?null:{distance:c,point:Fr.clone(),object:i}}function Or(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Cr),i.getVertexAttribute("position",l,Ir),i.getVertexAttribute("position",c,Pr);let h=rd(i,t,e,n,Cr,Ir,Pr,Oc);if(h){let f=new Y;Ps.getBarycoord(Oc,Cr,Ir,Pr,f),s&&(i.getVertexAttribute("uv",o,Lr),i.getVertexAttribute("uv",l,Dr),i.getVertexAttribute("uv",c,Nr),h.uv=new Wt().addScaledVector(Lr,f.x).addScaledVector(Dr,f.y).addScaledVector(Nr,f.z)),r&&(i.getVertexAttribute("uv1",o,Lr),i.getVertexAttribute("uv1",l,Dr),i.getVertexAttribute("uv1",c,Nr),h.uv1=new Wt().addScaledVector(Lr,f.x).addScaledVector(Dr,f.y).addScaledVector(Nr,f.z)),a&&(i.getVertexAttribute("normal",o,Nc),i.getVertexAttribute("normal",l,Uc),i.getVertexAttribute("normal",c,Fc),h.normal=new Y().addScaledVector(Nc,f.x).addScaledVector(Uc,f.y).addScaledVector(Fc,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new Y,materialIndex:0};Ps.getNormal(Cr,Ir,Pr,d.normal),h.face=d,h.barycoord=f}return h}var ra=class extends Ae{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ge,h=ge,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wi=new rs,ad=new Wt(.5,.5),zr=new Y,hi=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],m=r[7],g=r[8],y=r[9],p=r[10],u=r[11],x=r[12],S=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-a,m-h,u-g,A-x).normalize(),s[1].setComponents(c+a,m+h,u+g,A+x).normalize(),s[2].setComponents(c+o,m+f,u+y,A+S).normalize(),s[3].setComponents(c-o,m-f,u-y,A-S).normalize(),n)s[4].setComponents(l,d,p,v).normalize(),s[5].setComponents(c-l,m-d,u-p,A-v).normalize();else if(s[4].setComponents(c-l,m-d,u-p,A-v).normalize(),e===fn)s[5].setComponents(c+l,m+d,u+p,A+v).normalize();else if(e===ts)s[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){wi.center.set(0,0,0);let e=ad.distanceTo(t.center);return wi.radius=.7071067811865476+e,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(zr.x=s.normal.x>0?t.max.x:t.min.x,zr.y=s.normal.y>0?t.max.y:t.min.y,zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zc=new le,aa=class i{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];zc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hi),n[s].setFromProjectionMatrix(zc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new hi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ns=class extends Ae{constructor(t=[],e=ti,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ri=class extends Ae{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends Ae{constructor(t,e,n=Rn,s,r,a,o=ge,l=ge,c,h=Fn,f=1){if(h!==Fn&&h!==Gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Us=class extends Qn{constructor(t,e=Rn,n=ti,s,r,a=ge,o=ge,l,c=Fn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fs=class extends Ae{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ui=class i extends Ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(f,2));function g(y,p,u,x,S,v,A,b,_,M,R){let w=v/_,P=A/M,B=v/2,L=A/2,F=b/2,I=_+1,U=M+1,D=0,O=0,k=new Y;for(let Z=0;Z<U;Z++){let tt=Z*P-L;for(let H=0;H<I;H++){let lt=H*w-B;k[y]=lt*x,k[p]=tt*S,k[u]=F,c.push(k.x,k.y,k.z),k[y]=0,k[p]=0,k[u]=b>0?1:-1,h.push(k.x,k.y,k.z),f.push(H/_),f.push(1-Z/M),D+=1}}for(let Z=0;Z<M;Z++)for(let tt=0;tt<_;tt++){let H=d+tt+I*Z,lt=d+tt+I*(Z+1),V=d+(tt+1)+I*(Z+1),nt=d+(tt+1)+I*Z;l.push(H,lt,nt),l.push(lt,V,nt),O+=6}o.addGroup(m,O,R),m+=O,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var oa=class i extends Ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],m=[],g=0,y=[],p=n/2,u=0;x(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Xe(f,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(m,2));function x(){let v=new Y,A=new Y,b=0,_=(e-t)/n;for(let M=0;M<=r;M++){let R=[],w=M/r,P=w*(e-t)+t;for(let B=0;B<=s;B++){let L=B/s,F=L*l+o,I=Math.sin(F),U=Math.cos(F);A.x=P*I,A.y=-w*n+p,A.z=P*U,f.push(A.x,A.y,A.z),v.set(I,_,U).normalize(),d.push(v.x,v.y,v.z),m.push(L,1-w),R.push(g++)}y.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){let w=y[R][M],P=y[R+1][M],B=y[R+1][M+1],L=y[R][M+1];(t>0||R!==0)&&(h.push(w,P,L),b+=3),(e>0||R!==r-1)&&(h.push(P,B,L),b+=3)}c.addGroup(u,b,0),u+=b}function S(v){let A=g,b=new Wt,_=new Y,M=0,R=v===!0?t:e,w=v===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,p*w,0),d.push(0,w,0),m.push(.5,.5),g++;let P=g;for(let B=0;B<=s;B++){let F=B/s*l+o,I=Math.cos(F),U=Math.sin(F);_.x=R*U,_.y=p*w,_.z=R*I,f.push(_.x,_.y,_.z),d.push(0,w,0),b.x=I*.5+.5,b.y=U*.5*w+.5,m.push(b.x,b.y),g++}for(let B=0;B<s;B++){let L=A+B,F=P+B;v===!0?h.push(F,F+1,L):h.push(F+1,F,L),M+=3}c.addGroup(u,M,v===!0?1:2),u+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Os=class i extends oa{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ci=class i extends Ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,m=[],g=[],y=[],p=[];for(let u=0;u<h;u++){let x=u*d-a;for(let S=0;S<c;S++){let v=S*f-r;g.push(v,-x,0),y.push(0,0,1),p.push(S/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let x=0;x<o;x++){let S=x+c*u,v=x+c*(u+1),A=x+1+c*(u+1),b=x+1+c*u;m.push(S,v,b),m.push(v,A,b)}this.setIndex(m),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ni(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(kc(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(kc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Be(i){let t={};for(let e=0;e<i.length;e++){let n=Ni(i[e]);for(let s in n)t[s]=n[s]}return t}function kc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function od(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Il(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var Rh={clone:Ni,merge:Be},ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ld,this.fragmentShader=cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=od(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},la=class extends kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ii=class extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nr,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zs=class extends Ii{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Wt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ks=class extends jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nr,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ca=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ha=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ji(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function kr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var di=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ua=class extends di{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qo,endingEnd:Qo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case tl:r=t,o=2*e-n;break;case el:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tl:a=t,l=2*n-e;break;case el:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),y=g*g,p=y*g,u=-d*p+2*d*y-d*g,x=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*g+1,S=(-1-m)*p+(1.5+m)*y+.5*g,v=m*p-m*y;for(let A=0;A!==o;++A)r[A]=u*a[h+A]+x*a[c+A]+S*a[l+A]+v*a[f+A];return r}},da=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},fa=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pa=class extends di{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),y=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*g;return r}let d=o*2,m=t-1;for(let g=0;g!==o;++g){let y=a[c+g],p=a[l+g],u=m*d+g*2,x=f[u],S=f[u+1],v=t*d+g*2,A=h[v],b=h[v+1],_=ud(n,e,x,A,s);r[g]=Ch(_,y,S,b,p)}return r}};function Ch(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function hd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ud(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ch(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=hd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var an=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ji(e,this.TimeBufferType),this.values=Ji(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ji(t.times,Array),values:Ji(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),kr(t.settings)&&(n.settings={inTangents:Ji(t.settings.inTangents,Array),outTangents:Ji(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ts:e=this.InterpolantFactoryMethodDiscrete;break;case Qr:e=this.InterpolantFactoryMethodLinear;break;case Hr:e=this.InterpolantFactoryMethodSmooth;break;case jo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return Qr;case this.InterpolantFactoryMethodSmooth:return Hr;case this.InterpolantFactoryMethodBezier:return jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;kr(this.settings)&&(Bc(this.settings.inTangents,t),Bc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;kr(this.settings)&&(Gc(this.settings.inTangents,t),Gc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&zu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,m=f+n;for(let g=0;g!==n;++g){let y=e[f+g];if(y!==e[d+g]||y!==e[m+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,kr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Gc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=Qr;var fi=class extends an{constructor(t,e,n){super(t,e,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Ts;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};ma.prototype.ValueTypeName="color";var ga=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};ga.prototype.ValueTypeName="number";var _a=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Bs=class extends an{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _a(this.times,this.values,this.getValueSize(),t)}};Bs.prototype.ValueTypeName="quaternion";Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends an{constructor(t,e,n){super(t,e,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Ts;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};xa.prototype.ValueTypeName="vector";var va=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let m=c[f],g=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ih=new va,ya=class{constructor(t){this.manager=t!==void 0?t:Ih,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ma=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Ko=new le,Vc=new Y,Hc=new Y,Sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=Qe,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hi,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vc),Hc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ko.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ko,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ts||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ko)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Br=new Y,Gr=new zn,Nn=new Y,Gs=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Br,Gr,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,Gr,Nn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Br,Gr,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,Gr,Nn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ai=new Y,Wc=new Wt,qc=new Wt,qe=class extends Gs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Wc,qc),e.subVectors(qc,Wc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ro*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Vs=class extends Gs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nl=class extends Sa{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends Ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new nl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var $i=-90,Ki=1,as=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe($i,Ki,t,e);s.layers=this.layers,this.add(s);let r=new qe($i,Ki,t,e);r.layers=this.layers,this.add(r);let a=new qe($i,Ki,t,e);a.layers=this.layers,this.add(a);let o=new qe($i,Ki,t,e);o.layers=this.layers,this.add(o);let l=new qe($i,Ki,t,e);l.layers=this.layers,this.add(l);let c=new qe($i,Ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ba=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Pl="\\[\\]\\.:\\/",dd=new RegExp("["+Pl+"]","g"),Ll="[^"+Pl+"]",fd="[^"+Pl.replace("\\.","")+"]",pd=/((?:WC+[\/:])*)/.source.replace("WC",Ll),md=/(WCOD+)?/.source.replace("WCOD",fd),gd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ll),_d=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ll),xd=new RegExp("^"+pd+md+gd+_d+"$"),vd=["material","materials","bones","map"],Vr=["__proto__","constructor","prototype"],il=class{constructor(t,e,n){let s=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dd,"")}static parseTrackName(t){let e=xd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vr.includes(n)||Vr.includes(e.objectIndex)||Vr.includes(s)||Vr.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=il;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ag=new Float32Array(1);var zl=class zl{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};zl.prototype.isMatrix2=!0;var sl=zl;function Dl(i,t,e,n){let s=yd(n);switch(e){case Ml:return i*t;case bl:return i*t/s.components*s.byteLength;case La:return i*t/s.components*s.byteLength;case _i:return i*t*2/s.components*s.byteLength;case Da:return i*t*2/s.components*s.byteLength;case Sl:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case Na:return i*t*4/s.components*s.byteLength;case $s:case Ks:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case js:case Qs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fa:case za:return Math.max(i,16)*Math.max(t,8)/4;case Ua:case Oa:return Math.max(i,8)*Math.max(t,8)/2;case ka:case Ba:case Va:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ga:case tr:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case to:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case eo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case no:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case io:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case so:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ro:case ao:case oo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lo:case co:return Math.ceil(i/4)*Math.ceil(t/4)*8;case er:case ho:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yd(i){switch(i){case Qe:case _l:return{byteLength:1,components:1};case cs:case xl:case Cn:return{byteLength:2,components:1};case Ia:case Pa:return{byteLength:2,components:4};case Rn:case Ca:case gn:return{byteLength:4,components:1};case vl:case yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function jh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sd(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let m=0;for(let g=1;g<d.length;g++){let y=d[m],p=d[g];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++m,d[m]=p)}d.length=m+1;for(let g=0,y=d.length;g<y;g++){let p=d[g];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ed=`#ifdef USE_ALPHAHASH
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
#endif`,Td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cd=`#ifdef USE_AOMAP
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
#endif`,Id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pd=`#ifdef USE_BATCHING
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
#endif`,Ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fd=`#ifdef USE_IRIDESCENCE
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
#endif`,Od=`#ifdef USE_BUMPMAP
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
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xd=`#define PI 3.141592653589793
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
} // validated`,Yd=`vec3 transformedNormal = objectNormal;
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
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tf=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hf=`#ifdef USE_GRADIENTMAP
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
}`,uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mf=`#ifdef USE_ANISOTROPY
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
#endif`,gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yf=`PhysicalMaterial material;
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
#endif`,Mf=`uniform sampler2D dfgLUT;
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
}`,Sf=`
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
#endif`,bf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Af=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,If=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Df=`#if defined( USE_POINTS_UV )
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
#endif`,Nf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ff=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Of=`#if defined( USE_MORPHCOLORS )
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
#endif`,zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kf=`#ifdef USE_MORPHTARGETS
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
#endif`,Bf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xf=`#ifdef USE_NORMALMAP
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
#endif`,Yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l0=`float getShadowMask() {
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
}`,c0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E0=`uniform sampler2D t2D;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform float backgroundBlurriness;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`#include <common>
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
}`,I0=`#if DEPTH_PACKING == 3200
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
}`,P0=`#define DISTANCE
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
}`,L0=`#define DISTANCE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`uniform float scale;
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,z0=`uniform vec3 diffuse;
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
}`,k0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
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
}`,G0=`#define MATCAP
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
}`,V0=`#define MATCAP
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
}`,H0=`#define NORMAL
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
}`,W0=`#define NORMAL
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
}`,q0=`#define PHONG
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
}`,X0=`#define PHONG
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
}`,Y0=`#define STANDARD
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
}`,Z0=`#define STANDARD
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
}`,J0=`#define TOON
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
}`,$0=`#define TOON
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
}`,K0=`uniform float size;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,tp=`uniform vec3 color;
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
}`,ep=`uniform float rotation;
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
}`,np=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:bd,alphahash_pars_fragment:Ed,alphamap_fragment:Td,alphamap_pars_fragment:Ad,alphatest_fragment:wd,alphatest_pars_fragment:Rd,aomap_fragment:Cd,aomap_pars_fragment:Id,batching_pars_vertex:Pd,batching_vertex:Ld,begin_vertex:Dd,beginnormal_vertex:Nd,bsdfs:Ud,iridescence_fragment:Fd,bumpmap_pars_fragment:Od,clipping_planes_fragment:zd,clipping_planes_pars_fragment:kd,clipping_planes_pars_vertex:Bd,clipping_planes_vertex:Gd,color_fragment:Vd,color_pars_fragment:Hd,color_pars_vertex:Wd,color_vertex:qd,common:Xd,defaultnormal_vertex:Yd,displacementmap_pars_vertex:Zd,displacementmap_vertex:Jd,emissivemap_fragment:$d,emissivemap_pars_fragment:Kd,colorspace_fragment:jd,colorspace_pars_fragment:Qd,envmap_fragment:tf,envmap_common_pars_fragment:ef,envmap_pars_fragment:nf,envmap_pars_vertex:sf,envmap_physical_pars_fragment:mf,envmap_vertex:rf,fog_vertex:af,fog_pars_vertex:of,fog_fragment:lf,fog_pars_fragment:cf,gradientmap_pars_fragment:hf,lightmap_pars_fragment:uf,lights_lambert_fragment:df,lights_lambert_pars_fragment:ff,lights_pars_begin:pf,lights_toon_fragment:gf,lights_toon_pars_fragment:_f,lights_phong_fragment:xf,lights_phong_pars_fragment:vf,lights_physical_fragment:yf,lights_physical_pars_fragment:Mf,lights_fragment_begin:Sf,lights_fragment_maps:bf,lights_fragment_end:Ef,lightprobes_pars_fragment:Tf,logdepthbuf_fragment:Af,logdepthbuf_pars_fragment:wf,logdepthbuf_pars_vertex:Rf,logdepthbuf_vertex:Cf,map_fragment:If,map_pars_fragment:Pf,map_particle_fragment:Lf,map_particle_pars_fragment:Df,metalnessmap_fragment:Nf,metalnessmap_pars_fragment:Uf,morphinstance_vertex:Ff,morphcolor_vertex:Of,morphnormal_vertex:zf,morphtarget_pars_vertex:kf,morphtarget_vertex:Bf,normal_fragment_begin:Gf,normal_fragment_maps:Vf,normal_pars_fragment:Hf,normal_pars_vertex:Wf,normal_vertex:qf,normalmap_pars_fragment:Xf,clearcoat_normal_fragment_begin:Yf,clearcoat_normal_fragment_maps:Zf,clearcoat_pars_fragment:Jf,iridescence_pars_fragment:$f,opaque_fragment:Kf,packing:jf,premultiplied_alpha_fragment:Qf,project_vertex:t0,dithering_fragment:e0,dithering_pars_fragment:n0,roughnessmap_fragment:i0,roughnessmap_pars_fragment:s0,shadowmap_pars_fragment:r0,shadowmap_pars_vertex:a0,shadowmap_vertex:o0,shadowmask_pars_fragment:l0,skinbase_vertex:c0,skinning_pars_vertex:h0,skinning_vertex:u0,skinnormal_vertex:d0,specularmap_fragment:f0,specularmap_pars_fragment:p0,tonemapping_fragment:m0,tonemapping_pars_fragment:g0,transmission_fragment:_0,transmission_pars_fragment:x0,uv_pars_fragment:v0,uv_pars_vertex:y0,uv_vertex:M0,worldpos_vertex:S0,background_vert:b0,background_frag:E0,backgroundCube_vert:T0,backgroundCube_frag:A0,cube_vert:w0,cube_frag:R0,depth_vert:C0,depth_frag:I0,distance_vert:P0,distance_frag:L0,equirect_vert:D0,equirect_frag:N0,linedashed_vert:U0,linedashed_frag:F0,meshbasic_vert:O0,meshbasic_frag:z0,meshlambert_vert:k0,meshlambert_frag:B0,meshmatcap_vert:G0,meshmatcap_frag:V0,meshnormal_vert:H0,meshnormal_frag:W0,meshphong_vert:q0,meshphong_frag:X0,meshphysical_vert:Y0,meshphysical_frag:Z0,meshtoon_vert:J0,meshtoon_frag:$0,points_vert:K0,points_frag:j0,shadow_vert:Q0,shadow_frag:tp,sprite_vert:ep,sprite_frag:np},ar=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ns(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:Pi});r.uniforms.tEquirect.value=e;let a=new De(s,r),o=e.minFilter;return e.minFilter===wn&&(e.minFilter=Ye),new as(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},mo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new as(1,10,null),this._boxMesh=new De(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ti||t.mapping===gi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ph(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ph(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function go(i,t,e){return new ar(i,{minFilter:wn,generateMipmaps:t,type:Cn,colorSpace:As,depthBuffer:e})}function ds(i,t,e){return new kn({name:i,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:Je,blending:Pi,depthTest:!1,depthWrite:!1})}function Ph(i){return ds(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lh(i){return ds(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ip=256,Dh=256,sp=512,Gl=class{constructor(t){this._cubeMapGenerator=new mo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(uo(6/r),16),ip),o=Math.min(2*a,Dh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=go(a,!1,!1),n.texture.minFilter=Ye);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=rp());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ti||t.mapping===gi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(uo(s),Dh),sp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=go(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function rp(){return ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Hn={basic:{uniforms:Be([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Be([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Be([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Be([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Be([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new kt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Be([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Be([St.points,St.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Be([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Be([St.common,St.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Be([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Be([St.sprite,St.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:Be([St.common,St.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:Be([St.lights,St.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Hn.physical={uniforms:Be([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var fo={r:0,b:0,g:0},ap=new le,Qh=new Bt;Qh.set(-1,0,0,0,1,0,0,0,1);function op(i,t,e,n,s,r){let a=new kt(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,m=new WeakMap,g=null;function y(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let _=b.mapping;(_===ti||_===gi||_===Zs||_===Js)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(A):b=t.get(b)}return b}function p(A){let b=A.background,_=m.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},m.set(A,_));let M=A.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==M){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new Gl(i)),_.renderTarget=g.fromTexture(b,M,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function u(A){let b=!1,_=y(A);_===null?S(a,o):_&&_.isColor&&(S(_,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,b){let _=y(b);_&&_.isCubeTexture?(c===void 0&&(c=new De(new ui(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Ni(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ap.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qh),c.material.toneMapped=jt.getTransfer(_.colorSpace)!==ee,(h!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new De(new Ci(2,2),new kn({name:"BackgroundMaterial",uniforms:Ni(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=jt.getTransfer(_.colorSpace)!==ee,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function S(A,b){A.getRGB(fo,Il(i)),e.buffers.color.setClear(fo.r,fo.g,fo.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,S(a,o)},render:u,addToRenderList:x,dispose:v}}function lp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,B,L,F,I){let U=!1,D=f(P,F,L,B);r!==D&&(r=D,c(r.object)),U=m(P,F,L,I),U&&g(P,F,L,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,v(P,B,L,F),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function f(P,B,L,F){let I=F.wireframe===!0,U=n[B.id];U===void 0&&(U={},n[B.id]=U);let D=P.isInstancedMesh===!0?P.id:0,O=U[D];O===void 0&&(O={},U[D]=O);let k=O[L.id];k===void 0&&(k={},O[L.id]=k);let Z=k[I];return Z===void 0&&(Z=d(l()),k[I]=Z),Z}function d(P){let B=[],L=[],F=[];for(let I=0;I<e;I++)B[I]=0,L[I]=0,F[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:L,attributeDivisors:F,object:P,attributes:{},index:null}}function m(P,B,L,F){let I=r.attributes,U=B.attributes,D=0,O=L.getAttributes();for(let k in O)if(O[k].location>=0){let tt=I[k],H=U[k];if(H===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(H=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(H=P.instanceColor)),tt===void 0||tt.attribute!==H||H&&tt.data!==H.data)return!0;D++}return r.attributesNum!==D||r.index!==F}function g(P,B,L,F){let I={},U=B.attributes,D=0,O=L.getAttributes();for(let k in O)if(O[k].location>=0){let tt=U[k];tt===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor));let H={};H.attribute=tt,tt&&tt.data&&(H.data=tt.data),I[k]=H,D++}r.attributes=I,r.attributesNum=D,r.index=F}function y(){let P=r.newAttributes;for(let B=0,L=P.length;B<L;B++)P[B]=0}function p(P){u(P,0)}function u(P,B){let L=r.newAttributes,F=r.enabledAttributes,I=r.attributeDivisors;L[P]=1,F[P]===0&&(i.enableVertexAttribArray(P),F[P]=1),I[P]!==B&&(i.vertexAttribDivisor(P,B),I[P]=B)}function x(){let P=r.newAttributes,B=r.enabledAttributes;for(let L=0,F=B.length;L<F;L++)B[L]!==P[L]&&(i.disableVertexAttribArray(L),B[L]=0)}function S(P,B,L,F,I,U,D){D===!0?i.vertexAttribIPointer(P,B,L,I,U):i.vertexAttribPointer(P,B,L,F,I,U)}function v(P,B,L,F){y();let I=F.attributes,U=L.getAttributes(),D=B.defaultAttributeValues;for(let O in U){let k=U[O];if(k.location>=0){let Z=I[O];if(Z===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),Z!==void 0){let tt=Z.normalized,H=Z.itemSize,lt=t.get(Z);if(lt===void 0)continue;let V=lt.buffer,nt=lt.type,it=lt.bytesPerElement,ct=nt===i.INT||nt===i.UNSIGNED_INT||Z.gpuType===Ca;if(Z.isInterleavedBufferAttribute){let st=Z.data,vt=st.isInterleavedBuffer===!0?st.stride:st.itemSize,Vt=Z.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let Et=0;Et<k.locationSize;Et++)u(k.location+Et,st.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Et=0;Et<k.locationSize;Et++)p(k.location+Et);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Et=0;Et<k.locationSize;Et++)S(k.location+Et,H/k.locationSize,nt,tt,vt*it,(Vt+H/k.locationSize*Et)*it,ct)}else{if(Z.isInstancedBufferAttribute){for(let st=0;st<k.locationSize;st++)u(k.location+st,Z.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let st=0;st<k.locationSize;st++)p(k.location+st);i.bindBuffer(i.ARRAY_BUFFER,V);for(let st=0;st<k.locationSize;st++)S(k.location+st,H/k.locationSize,nt,tt,H*it,H/k.locationSize*st*it,ct)}}else if(D!==void 0){let tt=D[O];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(k.location,tt);break;case 3:i.vertexAttrib3fv(k.location,tt);break;case 4:i.vertexAttrib4fv(k.location,tt);break;default:i.vertexAttrib1fv(k.location,tt)}}}}x()}function A(){R();for(let P in n){let B=n[P];for(let L in B){let F=B[L];for(let I in F){let U=F[I];for(let D in U)h(U[D].object),delete U[D];delete F[I]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let B=n[P.id];for(let L in B){let F=B[L];for(let I in F){let U=F[I];for(let D in U)h(U[D].object),delete U[D];delete F[I]}}delete n[P.id]}function _(P){for(let B in n){let L=n[B];for(let F in L){let I=L[F];if(I[P.id]===void 0)continue;let U=I[P.id];for(let D in U)h(U[D].object),delete U[D];delete I[P.id]}}}function M(P){for(let B in n){let L=n[B],F=P.isInstancedMesh===!0?P.id:0,I=L[F];if(I!==void 0){for(let U in I){let D=I[U];for(let O in D)h(D[O].object),delete D[O];delete I[U]}delete L[F],Object.keys(L).length===0&&delete n[B]}}}function R(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:x}}function cp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function hp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==In&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===Cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Qe&&_!==gn&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:v,maxSamples:A,samples:b}}function up(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Tn,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||s;return s=d,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,m){let g=f.clippingPlanes,y=f.clipIntersection,p=f.clipShadows,u=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,S=x*4,v=u.clippingState||null;l.value=v,v=h(g,d,S,m);for(let A=0;A!==S;++A)v[A]=e[A];u.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,m,g){let y=f!==null?f.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let u=m+y*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<u)&&(p=new Float32Array(u));for(let S=0,v=m;S!==y;++S,v+=4)a.copy(f[S]).applyMatrix4(x,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var Nh=256,dp=3,fp=20,tu=256,eu=16,pp=3,mp=new Y,gp=new kt,us=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=mp}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(gp));let p=new as(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Nh,uo(t))}_fromTexture(t,e){t.mapping===ti||t.mapping===gi?this._setSize(t.image.length===0?Nh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=go(t,!1,!1),n=Math.log2(t)-dp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=go(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_p(),this._integrationMaterial=xp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/eu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-pp)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(tu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=vp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function _p(){return ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tu}u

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
	`)}function xp(){return ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eu}},`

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
	`)}function vp(){return ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fp}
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
	`)}function yp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Zs||m===Js)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new ar(g.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,g=m===Zs||m===Js,y=m===ti||m===gi;if(g||y){let p=e.get(d),u=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new us(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let x=d.image;return g&&x&&x.height>0||y&&x&&l(x)?(n===null&&(n=new us(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,m){return m===Zs?d.mapping=ti:m===Js&&(d.mapping=gi),d}function l(d){let m=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&m++;return m===g}function c(d){let m=d.target;m.removeEventListener("dispose",c);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Mp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&pn("WebGLRenderer: "+n+" extension not supported."),s}}}function Sp(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function f(g){let y=g.index,p=g.attributes.position,u=0;if(p===void 0)return;let x=y!==null?y.count:p.count-1,S=p.count>=65535?Ds:Ls,v=new S(Math.ceil(x/3)*6,1),A=v.array;if(y!==null){let _=y.array;u=y.version;for(let M=0,R=0;M<x;M+=3){let w=_[M+0],P=_[M+1],B=_[M+2];A[R++]=w,A[R++]=P,A[R++]=P,A[R++]=B,A[R++]=B,A[R++]=w}}else{u=p.version;for(let _=0,M=0;_<x;_+=3){let R=_+0,w=_+1,P=_+2;A[M++]=R,A[M++]=w,A[M++]=w,A[M++]=P,A[M++]=P,A[M++]=R}}v.version=u;let b=r.get(g);b&&t.remove(b),r.set(g,v)}function d(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&f(g)}else f(g);return r.get(g)}function m(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function bp(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*a,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let y=0;for(let p=0;p<m;p++)y+=d[p];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ep(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Tp(i,t,e){let n=new WeakMap,s=new ne;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let R=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;m===!0&&(S=1),g===!0&&(S=2),y===!0&&(S=3);let v=o.attributes.position.count*S,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*A*4*f),_=new Cs(b,v,A,f);_.type=gn,_.needsUpdate=!0;let M=S*4;for(let w=0;w<f;w++){let P=p[w],B=u[w],L=x[w],F=v*A*4*w;for(let I=0;I<P.count;I++){let U=I*M;m===!0&&(s.fromBufferAttribute(P,I),b[F+U+0]=s.x,b[F+U+1]=s.y,b[F+U+2]=s.z,b[F+U+3]=0),g===!0&&(s.fromBufferAttribute(B,I),b[F+U+4]=s.x,b[F+U+5]=s.y,b[F+U+6]=s.z,b[F+U+7]=0),y===!0&&(s.fromBufferAttribute(L,I),b[F+U+8]=s.x,b[F+U+9]=s.y,b[F+U+10]=s.z,b[F+U+11]=L.itemSize===4?s.w:1)}}d={count:f,texture:_,size:new Wt(v,A)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ap(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var wp={[cl]:"LINEAR_TONE_MAPPING",[hl]:"REINHARD_TONE_MAPPING",[ul]:"CINEON_TONE_MAPPING",[Ys]:"ACES_FILMIC_TONE_MAPPING",[fl]:"AGX_TONE_MAPPING",[pl]:"NEUTRAL_TONE_MAPPING",[dl]:"CUSTOM_TONE_MAPPING"};function Rp(i,t,e,n,s,r){let a=new sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ze;h.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let f=new la({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new De(h,f),m=new Vs(-1,1,1,-1,0,1),g=null,y=null,p=!1,u,x=null,S=[],v=!1,A=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let M=0;M<S.length;M++){let R=S[M];R.setSize&&R.setSize(b,_)}},this.setEffects=function(b){S=b,v=S.length>0&&S[0].isRenderPass===!0;let _=a.width,M=a.height;S.length>0&&o===null&&(o=new sn(_,M,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new sn(_,M,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&S.some(w=>w.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Qn(_,M),r===!0&&(c.format=Gn,c.type=Di)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let w=0;w<S.length;w++){let P=S[w];P.setSize&&P.setSize(_,M),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,_){if(p||b.toneMapping===Bn&&S.length===0)return!1;if(x=_,_!==null){let M=_.width,R=_.height;(a.width!==M||a.height!==R)&&this.setSize(M,R)}return v===!1&&b.setRenderTarget(a),u=b.toneMapping,b.toneMapping=Bn,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=u,p=!0;let _=performance.now(),M=(_-A)/1e3;A=_;let R=a,w=o;for(let P=0;P<S.length;P++){let B=S[P];B.enabled!==!1&&(B.render(b,w,R,M),B.needsSwap!==!1&&(R=w,w=w===o?l:o))}if(g!==b.outputColorSpace||y!==b.toneMapping){g=b.outputColorSpace,y=b.toneMapping,f.defines={},jt.getTransfer(g)===ee&&(f.defines.SRGB_TRANSFER="");let P=wp[y];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(x),b.render(d,m),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var nu=new Ae,iu=new Qn(1,1),su=new Us(1),ru=new Cs,au=new ia,ou=new Ns,Uh=[],Fh=[],Oh=new Float32Array(16),zh=new Float32Array(9),kh=new Float32Array(4);function fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Uh[s];if(r===void 0&&(r=new Float32Array(s),Uh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xo(i,t){let e=Fh[t];e===void 0&&(e=new Int32Array(t),Fh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function Pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function Lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function Dp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(we(e,n))return;kh.set(n),i.uniformMatrix2fv(this.addr,!1,kh),Re(e,n)}}function Np(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(we(e,n))return;zh.set(n),i.uniformMatrix3fv(this.addr,!1,zh),Re(e,n)}}function Up(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(we(e,n))return;Oh.set(n),i.uniformMatrix4fv(this.addr,!1,Oh),Re(e,n)}}function Fp(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Op(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function Bp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function Vp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function Hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function vo(i){return i.version===0&&(i.compareFunction=Al,i.needsUpdate=!0),i}function Wp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vo(iu):r=nu,e.setTexture2D(t||r,s)}function qp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||au,s)}function Xp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vo(su):r=ou,e.setTextureCube(t||r,s)}function Yp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ru,s)}function Zp(i){switch(i){case 5126:return Cp;case 35664:return Ip;case 35665:return Pp;case 35666:return Lp;case 35674:return Dp;case 35675:return Np;case 35676:return Up;case 5124:case 35670:return Fp;case 35667:case 35671:return Op;case 35668:case 35672:return zp;case 35669:case 35673:return kp;case 5125:return Bp;case 36294:return Gp;case 36295:return Vp;case 36296:return Hp;case 35678:case 36198:case 36298:case 36306:case 35682:return Wp;case 35679:case 36299:case 36307:return qp;case 35680:case 36300:case 36308:case 36293:return Xp;case 36289:case 36303:case 36311:case 36292:return Yp}}function Jp(i,t){i.uniform1fv(this.addr,t)}function $p(i,t){let e=fs(t,this.size,2);i.uniform2fv(this.addr,e)}function Kp(i,t){let e=fs(t,this.size,3);i.uniform3fv(this.addr,e)}function jp(i,t){let e=fs(t,this.size,4);i.uniform4fv(this.addr,e)}function Qp(i,t){let e=fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tm(i,t){let e=fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function em(i,t){let e=fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function nm(i,t){i.uniform1iv(this.addr,t)}function im(i,t){i.uniform2iv(this.addr,t)}function sm(i,t){i.uniform3iv(this.addr,t)}function rm(i,t){i.uniform4iv(this.addr,t)}function am(i,t){i.uniform1uiv(this.addr,t)}function om(i,t){i.uniform2uiv(this.addr,t)}function lm(i,t){i.uniform3uiv(this.addr,t)}function cm(i,t){i.uniform4uiv(this.addr,t)}function hm(i,t,e){let n=this.cache,s=t.length,r=xo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=vo(iu):a=nu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function um(i,t,e){let n=this.cache,s=t.length,r=xo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||au,r[a])}function dm(i,t,e){let n=this.cache,s=t.length,r=xo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=vo(su):a=ou;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function fm(i,t,e){let n=this.cache,s=t.length,r=xo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ru,r[a])}function pm(i){switch(i){case 5126:return Jp;case 35664:return $p;case 35665:return Kp;case 35666:return jp;case 35674:return Qp;case 35675:return tm;case 35676:return em;case 5124:case 35670:return nm;case 35667:case 35671:return im;case 35668:case 35672:return sm;case 35669:case 35673:return rm;case 5125:return am;case 36294:return om;case 36295:return lm;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return fm}}var Vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zp(e.type)}},Hl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pm(e.type)}},Wl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function Bh(i,t){i.seq.push(t),i.map[t.id]=t}function mm(i,t,e){let n=i.name,s=n.length;for(kl.lastIndex=0;;){let r=kl.exec(n),a=kl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bh(e,c===void 0?new Vl(o,i,t):new Hl(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Wl(o),Bh(e,f)),e=f}}}var hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);mm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Gh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var gm=37297,_m=0;function xm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Vh=new Bt;function vm(i){jt._getMatrix(Vh,jt.workingColorSpace,i);let t=`mat3( ${Vh.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case ws:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+xm(i.getShaderSource(t),o)}else return r}function ym(i,t){let e=vm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mm={[cl]:"Linear",[hl]:"Reinhard",[ul]:"Cineon",[Ys]:"ACESFilmic",[fl]:"AgX",[pl]:"Neutral",[dl]:"Custom"};function Sm(i,t){let e=Mm[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var po=new Y;function bm(){jt.getLuminanceCoefficients(po);let i=po.x.toFixed(4),t=po.y.toFixed(4),e=po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Em(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function Tm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Am(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function rr(i){return i!==""}function Wh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace(wm,Rm)}function Rm(i,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ql(e)}var Cm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(i){return i.replace(Cm,Im)}function Im(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Pm={[Ws]:"SHADOWMAP_TYPE_PCF",[os]:"SHADOWMAP_TYPE_VSM"};function Lm(i){return Pm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dm={[gi]:"ENVMAP_MODE_REFRACTION"};function Nm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Um={[wa]:"ENVMAP_BLENDING_MULTIPLY",[uh]:"ENVMAP_BLENDING_MIX",[dh]:"ENVMAP_BLENDING_ADD"};function Fm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Um[i.combine]||"ENVMAP_BLENDING_NONE"}function Om(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Lm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Nm(e),f=Fm(e),d=Em(e),m=Tm(r),g=s.createProgram(),y,p,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(rr).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(rr).join(`
`),p.length>0&&(p+=`
`)):(y=[Yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),p=[Yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Bn?Sm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,ym("linearToOutputTexel",e.outputColorSpace),bm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),a=ql(a),a=Wh(a,e),a=qh(a,e),o=ql(o),o=Wh(o,e),o=qh(o,e),a=Xh(a),o=Xh(o),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=u+y+a,S=u+p+o,v=Gh(s,s.VERTEX_SHADER,x),A=Gh(s,s.FRAGMENT_SHADER,S);s.attachShader(g,v),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(w){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(v)||"",L=s.getShaderInfoLog(A)||"",F=P.trim(),I=B.trim(),U=L.trim(),D=!0,O=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,A);else{let k=Hh(s,v,"vertex"),Z=Hh(s,A,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+k+`
`+Z)}else F!==""?zt("WebGLProgram: Program Info Log:",F):(I===""||U==="")&&(O=!1);O&&(w.diagnostics={runnable:D,programLog:F,vertexShader:{log:I,prefix:y},fragmentShader:{log:U,prefix:p}})}s.deleteShader(v),s.deleteShader(A),_=new hs(s,g),M=Am(s,g)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,gm)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_m++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=A,this}var zm=0,Xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yl(t),e.set(t,n)),n}},Yl=class{constructor(t){this.id=zm++,this.code=t,this.usedTimes=0}};function km(i){return i===_i||i===tr||i===er}function Bm(i,t,e,n,s,r){let a=new Is,o=new Xl,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,R,w,P,B){let L=w.fog,F=P.geometry,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=t.get(_.envMap||I,U),O=d[_.type],k=n.precision;_.precision!==null&&(k=n.getMaxPrecision(_.precision),k!==_.precision&&zt("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));let Z=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,tt=Z!==void 0?Z.length:0,H=0;F.morphAttributes.position!==void 0&&(H=1),F.morphAttributes.normal!==void 0&&(H=2),F.morphAttributes.color!==void 0&&(H=3);let lt,V,nt,it;if(O){let Mt=Hn[O];lt=Mt.vertexShader,V=Mt.fragmentShader}else{lt=_.vertexShader,V=_.fragmentShader;let Mt=o.getVertexShaderStage(_),qt=o.getFragmentShaderStage(_);o.update(_,Mt,qt),nt=Mt.id,it=qt.id}let ct=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),vt=P.isInstancedMesh===!0,Vt=P.isBatchedMesh===!0,Et=!!_.map,Zt=!!_.matcap,se=!!D,$t=se&&D.isPMREMTexture===!0,Ie=!!_.aoMap,xe=!!_.lightMap,ln=!!_.bumpMap&&_.wireframe===!1,ue=!!_.normalMap,xn=!!_.displacementMap,Pe=!!_.emissiveMap,tn=!!_.metalnessMap,cn=!!_.roughnessMap,hn=_.anisotropy>0,G=_.clearcoat>0,un=_.diffuseRoughness>0,de=_.dispersion>0,fe=_.retroreflectivity>0,ft=_.iridescence>0,Ee=_.sheen>0,Nt=_.transmission>0,Gt=hn&&!!_.anisotropyMap,C=G&&!!_.clearcoatMap,E=G&&!!_.clearcoatNormalMap,W=G&&!!_.clearcoatRoughnessMap,rt=un&&!!_.diffuseRoughnessMap,et=ft&&!!_.iridescenceMap,ut=ft&&!!_.iridescenceThicknessMap,pt=Ee&&!!_.sheenColorMap,j=Ee&&!!_.sheenRoughnessMap,Q=!!_.specularMap,dt=!!_.specularColorMap,wt=!!_.specularIntensityMap,N=Nt&&!!_.transmissionMap,K=Nt&&!!_.thicknessMap,at=!!_.gradientMap,ht=!!_.alphaMap,xt=_.alphaTest>0,yt=!!_.alphaHash,Ut=!!_.extensions,ot=Bn;_.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Ht=$t?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Lt={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:lt,fragmentShader:V,defines:_.defines,customVertexShaderID:nt,customFragmentShaderID:it,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:Vt,batchingColor:Vt&&P._colorsTexture!==null,instancing:vt,instancingColor:vt&&P.instanceColor!==null,instancingMorph:vt&&P.morphTexture!==null,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Et,matcap:Zt,envMap:se,envMapMode:se&&D.mapping,envMapPMREM:$t,envMapMaxLod:$t?Ht.length-1:null,envMapSize:$t?Ht[0].width:null,aoMap:Ie,lightMap:xe,bumpMap:ln,normalMap:ue,displacementMap:xn,emissiveMap:Pe,normalMapObjectSpace:ue&&_.normalMapType===mh,normalMapTangentSpace:ue&&_.normalMapType===nr,packedNormalMap:ue&&_.normalMapType===nr&&km(_.normalMap.format),metalnessMap:tn,roughnessMap:cn,anisotropy:hn,anisotropyMap:Gt,clearcoat:G,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:un,diffuseRoughnessMap:rt,dispersion:de,retroreflection:fe,iridescence:ft,iridescenceMap:et,iridescenceThicknessMap:ut,sheen:Ee,sheenColorMap:pt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:dt,specularIntensityMap:wt,transmission:Nt,transmissionMap:N,thicknessMap:K,gradientMap:at,opaque:_.transparent===!1&&_.blending===ls&&_.alphaToCoverage===!1,alphaMap:ht,alphaTest:xt,alphaHash:yt,combine:_.combine,mapUv:Et&&m(_.map.channel),aoMapUv:Ie&&m(_.aoMap.channel),lightMapUv:xe&&m(_.lightMap.channel),bumpMapUv:ln&&m(_.bumpMap.channel),normalMapUv:ue&&m(_.normalMap.channel),displacementMapUv:xn&&m(_.displacementMap.channel),emissiveMapUv:Pe&&m(_.emissiveMap.channel),metalnessMapUv:tn&&m(_.metalnessMap.channel),roughnessMapUv:cn&&m(_.roughnessMap.channel),anisotropyMapUv:Gt&&m(_.anisotropyMap.channel),clearcoatMapUv:C&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&m(_.sheenRoughnessMap.channel),specularMapUv:Q&&m(_.specularMap.channel),specularColorMapUv:dt&&m(_.specularColorMap.channel),specularIntensityMapUv:wt&&m(_.specularIntensityMap.channel),transmissionMapUv:N&&m(_.transmissionMap.channel),thicknessMapUv:K&&m(_.thicknessMap.channel),alphaMapUv:ht&&m(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ue||hn),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Et||ht),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&ue===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:st,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:H,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Et&&_.map.isVideoTexture===!0&&jt.getTransfer(_.map.colorSpace)===ee,decodeVideoTextureEmissive:Pe&&_.emissiveMap.isVideoTexture===!0&&jt.getTransfer(_.emissiveMap.colorSpace)===ee,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===An,flipSided:_.side===Je,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ut&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&_.extensions.multiDraw===!0||Vt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function y(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)M.push(R),M.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(p(M,_),u(M,_)),M.push(_.customProgramCacheKey),M.join()}function p(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function u(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let M=d[_.type],R;if(M){let w=Hn[M];R=Rh.clone(w.uniforms)}else R=_.uniforms;return R}function S(_,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new Om(i,M,_,s),c.push(R),h.set(M,R)),R}function v(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:x,acquireProgram:S,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:b}}function Gm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Vm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Zh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,g,y,p,u){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:m,material:g,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:u},i[t]=x):(x.id=d.id,x.object=d,x.geometry=m,x.material=g,x.materialVariant=a(d),x.groupOrder=y,x.renderOrder=d.renderOrder,x.z=p,x.group=u),t++,x}function l(d,m,g,y,p,u,x){x.reversedDepth===!0&&(p=-p);let S=o(d,m,g,y,p,u);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(d,m,g,y,p,u){let x=o(d,m,g,y,p,u);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(d,m){e.length>1&&e.sort(d||Vm),n.length>1&&n.sort(m||Zh),s.length>1&&s.sort(m||Zh)}function f(){for(let d=t,m=i.length;d<m;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Hm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Jh,i.set(n,[a])):s>=r.length?(a=new Jh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new kt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function qm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xm=0;function Ym(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Zm(i){let t=new Wm,e=qm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new le,a=new le;function o(c){let h=0,f=0,d=0,m=0,g=0,y=0,p=0,u=0,x=0,S=0,v=0,A=0,b=0,_=0,M=0,R=0;c.sort(Ym);for(let P=0,B=c.length;P<B;P++){let L=c[P],F=L.color,I=L.intensity,U=L.distance,D=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===_i?D=L.shadow.map.texture:D=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=F.r*I,f+=F.g*I,d+=F.b*I;else if(L.isSunLight){let O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,Z=e.get(L);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[g]=Z,n.sunShadowMap[g]=D;let tt=k.getViewportCount();for(let H=0;H<tt;H++)n.sunShadowMatrix[y+H]=k.getMatrix(H),n.sunShadowCascade[y+H]=k._cascadeData[H];y+=tt,g++}n.sun[m]=O,m++}else if(L.isDirectionalLight){let O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,Z=e.get(L);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=L.shadow.matrix,A++}n.directional[p]=O,p++}else if(L.isSpotLight){let O=t.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(F).multiplyScalar(I),O.distance=U,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,n.spot[x]=O;let k=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,k.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[x]=k.matrix,L.castShadow){let Z=e.get(L);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=D,_++}x++}else if(L.isRectAreaLight){let O=t.get(L);O.color.copy(F).multiplyScalar(I),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=O,S++}else if(L.isPointLight){let O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),O.distance=L.distance,O.decay=L.decay,L.castShadow){let k=L.shadow,Z=e.get(L);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,Z.shadowCameraNear=k.camera.near,Z.shadowCameraFar=k.camera.far,n.pointShadow[u]=Z,n.pointShadowMap[u]=D,n.pointShadowMatrix[u]=L.shadow.matrix,b++}n.point[u]=O,u++}else if(L.isHemisphereLight){let O=t.get(L);O.skyColor.copy(L.color).multiplyScalar(I),O.groundColor.copy(L.groundColor).multiplyScalar(I),n.hemi[v]=O,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let w=n.hash;(w.sunLength!==m||w.directionalLength!==p||w.pointLength!==u||w.spotLength!==x||w.rectAreaLength!==S||w.hemiLength!==v||w.numSunShadows!==g||w.numDirectionalShadows!==A||w.numPointShadows!==b||w.numSpotShadows!==_||w.numSpotMaps!==M)&&(n.sun.length=m,n.directional.length=p,n.spot.length=x,n.rectArea.length=S,n.point.length=u,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,w.sunLength=m,w.directionalLength=p,w.pointLength=u,w.spotLength=x,w.rectAreaLength=S,w.hemiLength=v,w.numSunShadows=g,w.numDirectionalShadows=A,w.numPointShadows=b,w.numSpotShadows=_,w.numSpotMaps=M,n.version=Xm++)}function l(c,h){let f=0,d=0,m=0,g=0,y=0,p=0,u=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let v=c[x];if(v.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(u),f++}else if(v.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(u),d++}else if(v.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(u),A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(u),g++}else if(v.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(u),a.identity(),r.copy(v.matrixWorld),r.premultiply(u),a.extractRotation(r),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let A=n.point[m];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(u),m++}else if(v.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(u),p++}}}return{setup:o,setupView:l,state:n}}function $h(i){let t=new Zm(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Jm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new $h(i),t.set(s,[o])):r>=a.length?(o=new $h(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var $m=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Km=`uniform sampler2D shadow_pass;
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
}`,jm=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Qm=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Kh=new le,sr=new Y,Bl=new Y;function tg(i,t,e){let n=new hi,s=new Wt,r=new Wt,a=new ne,o=new ca,l=new ha,c={},h=e.maxTextureSize,f={[mi]:Je,[Je]:mi,[An]:An},d=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:$m,fragmentShader:Km}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ze;g.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new De(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let u=this.type;this.render=function(b,_,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Zc&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);let R=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Pi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let L=u!==this.type;L&&_.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(I=>I.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,I=b.length;F<I;F++){let U=b[F],D=U.shadow;if(D===void 0){zt("WebGLShadowMap:",U,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let O=D.getFrameExtents();s.multiply(O),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,D.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=k,D.map===null||L===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===os){if(U.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new sn(s.x,s.y,{format:_i,type:Cn,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),D.map.texture.name=U.name+".shadowMap",D.map.depthTexture=new Qn(s.x,s.y,gn),D.map.depthTexture.name=U.name+".shadowMapDepth",D.map.depthTexture.format=Fn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=ge,D.map.depthTexture.magFilter=ge}else U.isPointLight?(D.map=new ar(s.x),D.map.depthTexture=new Us(s.x,Rn)):(D.map=new sn(s.x,s.y),D.map.depthTexture=new Qn(s.x,s.y,Rn)),D.map.depthTexture.name=U.name+".shadowMap",D.map.depthTexture.format=Fn,this.type===Ws?(D.map.depthTexture.compareFunction=k?Tl:El,D.map.depthTexture.minFilter=Ye,D.map.depthTexture.magFilter=Ye):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=ge,D.map.depthTexture.magFilter=ge);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let Z=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();U.isPointLight!==!0&&D.updateMatrices(U,M);let tt=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:M.layers;for(let H=0;H<Z;H++){let lt=D.getCamera(H);if(U.isPointLight){let V=D.camera,nt=D.matrix,it=U.distance||V.far;it!==V.far&&(V.far=it,V.updateProjectionMatrix()),sr.setFromMatrixPosition(U.matrixWorld),V.position.copy(sr),Bl.copy(V.position),Bl.add(jm[H]),V.up.copy(Qm[H]),V.lookAt(Bl),V.updateMatrixWorld(),nt.makeTranslation(-sr.x,-sr.y,-sr.z),Kh.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Kh,V.coordinateSystem,V.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,H),i.clear();else{H===0&&(i.setRenderTarget(D.map),i.clear());let V=D.getViewport(H);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),B.viewport(a)}n=D.getFrustum(H),v(_,M,lt,U,tt,this.type)}D.isPointLightShadow!==!0&&this.type===os&&x(D,M),D.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(R,w,P)};function x(b,_){let M=t.update(y);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new sn(s.x,s.y,{format:_i,type:Cn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,M,d,y,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,M,m,y,null)}function S(b,_,M,R){let w=null,P=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)w=P;else if(w=M.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=w.uuid,L=_.uuid,F=c[B];F===void 0&&(F={},c[B]=F);let I=F[L];I===void 0&&(I=w.clone(),F[L]=I,_.addEventListener("dispose",A)),w=I}if(w.visible=_.visible,w.wireframe=_.wireframe,R===os?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:f[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let B=i.properties.get(w);B.light=M}return w}function v(b,_,M,R,w,P){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===os)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let F=t.update(b),I=b.material;if(Array.isArray(I)){let U=F.groups;for(let D=0,O=U.length;D<O;D++){let k=U[D],Z=I[k.materialIndex];if(Z&&Z.visible){let tt=S(b,Z,R,P);b.onBeforeShadow(i,b,_,M,F,tt,k),i.renderBufferDirect(M,null,F,tt,b,k),b.onAfterShadow(i,b,_,M,F,tt,k)}}}else if(I.visible){let U=S(b,I,R,P);b.onBeforeShadow(i,b,_,M,F,U,null),i.renderBufferDirect(M,null,F,U,b,null),b.onAfterShadow(i,b,_,M,F,U,null)}}let L=b.children;for(let F=0,I=L.length;F<I;F++)v(L[F],_,M,R,w,P)}function A(b){b.target.removeEventListener("dispose",A);for(let M in c){let R=c[M],w=b.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function eg(i,t){function e(){let N=!1,K=new ne,at=null,ht=new ne(0,0,0,0);return{setMask:function(xt){at!==xt&&!N&&(i.colorMask(xt,xt,xt,xt),at=xt)},setLocked:function(xt){N=xt},setClear:function(xt,yt,Ut,ot,Ht){Ht===!0&&(xt*=ot,yt*=ot,Ut*=ot),K.set(xt,yt,Ut,ot),ht.equals(K)===!1&&(i.clearColor(xt,yt,Ut,ot),ht.copy(K))},reset:function(){N=!1,at=null,ht.set(-1,0,0,0)}}}function n(){let N=!1,K=!1,at=null,ht=null,xt=null;return{setReversed:function(yt){if(K!==yt){let Ut=t.get("EXT_clip_control");yt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),K=yt;let ot=xt;xt=null,this.setClear(ot)}},getReversed:function(){return K},setTest:function(yt){yt?st(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(yt){at!==yt&&!N&&(i.depthMask(yt),at=yt)},setFunc:function(yt){if(K&&(yt=Ah[yt]),ht!==yt){switch(yt){case qr:i.depthFunc(i.NEVER);break;case Xr:i.depthFunc(i.ALWAYS);break;case Yr:i.depthFunc(i.LESS);break;case Qi:i.depthFunc(i.LEQUAL);break;case Zr:i.depthFunc(i.EQUAL);break;case Jr:i.depthFunc(i.GEQUAL);break;case $r:i.depthFunc(i.GREATER);break;case Kr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=yt}},setLocked:function(yt){N=yt},setClear:function(yt){xt!==yt&&(xt=yt,K&&(yt=1-yt),i.clearDepth(yt))},reset:function(){N=!1,at=null,ht=null,xt=null,K=!1}}}function s(){let N=!1,K=null,at=null,ht=null,xt=null,yt=null,Ut=null,ot=null,Ht=null;return{setTest:function(Lt){N||(Lt?st(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(Lt){K!==Lt&&!N&&(i.stencilMask(Lt),K=Lt)},setFunc:function(Lt,Mt,qt){(at!==Lt||ht!==Mt||xt!==qt)&&(i.stencilFunc(Lt,Mt,qt),at=Lt,ht=Mt,xt=qt)},setOp:function(Lt,Mt,qt){(yt!==Lt||Ut!==Mt||ot!==qt)&&(i.stencilOp(Lt,Mt,qt),yt=Lt,Ut=Mt,ot=qt)},setLocked:function(Lt){N=Lt},setClear:function(Lt){Ht!==Lt&&(i.clearStencil(Lt),Ht=Lt)},reset:function(){N=!1,K=null,at=null,ht=null,xt=null,yt=null,Ut=null,ot=null,Ht=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},m=new WeakMap,g=[],y=null,p=!1,u=null,x=null,S=null,v=null,A=null,b=null,_=null,M=new kt(0,0,0),R=0,w=!1,P=null,B=null,L=null,F=null,I=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,O=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=O>=1):k.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=O>=2);let Z=null,tt={},H=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),V=new ne().fromArray(H),nt=new ne().fromArray(lt);function it(N,K,at,ht){let xt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(N,yt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<at;Ut++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(K+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return yt}let ct={};ct[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(Qi),ue(!1),xn(rl),st(i.CULL_FACE),xe(Pi);function st(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function vt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Vt(N,K){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===K&&d[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),d[i.DRAW_FRAMEBUFFER]=K,d[i.READ_FRAMEBUFFER]=K,!0):d[N]===K?!1:(i.bindFramebuffer(N,K),d[N]=K,!0)}function Et(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function Zt(N,K){let at=g,ht=!1;if(N){at=m.get(K),at===void 0&&(at=[],m.set(K,at));let xt=N.textures;if(at.length!==xt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Ut=xt.length;yt<Ut;yt++)at[yt]=i.COLOR_ATTACHMENT0+yt;at.length=xt.length,ht=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ht=!0);ht&&i.drawBuffers(at)}function se(N){return y!==N?(i.useProgram(N),y=N,!0):!1}let $t={[Li]:i.FUNC_ADD,[Jc]:i.FUNC_SUBTRACT,[$c]:i.FUNC_REVERSE_SUBTRACT};$t[Kc]=i.MIN,$t[jc]=i.MAX;let Ie={[Qc]:i.ZERO,[Aa]:i.ONE,[th]:i.SRC_COLOR,[ll]:i.SRC_ALPHA,[ah]:i.SRC_ALPHA_SATURATE,[sh]:i.DST_COLOR,[nh]:i.DST_ALPHA,[eh]:i.ONE_MINUS_SRC_COLOR,[Xs]:i.ONE_MINUS_SRC_ALPHA,[rh]:i.ONE_MINUS_DST_COLOR,[ih]:i.ONE_MINUS_DST_ALPHA,[oh]:i.CONSTANT_COLOR,[lh]:i.ONE_MINUS_CONSTANT_COLOR,[ch]:i.CONSTANT_ALPHA,[hh]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(N,K,at,ht,xt,yt,Ut,ot,Ht,Lt){if(N===Pi){p===!0&&(vt(i.BLEND),p=!1);return}if(p===!1&&(st(i.BLEND),p=!0),N!==Ta){if(N!==u||Lt!==w){if((x!==Li||A!==Li)&&(i.blendEquation(i.FUNC_ADD),x=Li,A=Li),Lt)switch(N){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qs:i.blendFunc(i.ONE,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",N);break}else switch(N){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case al:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ol:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",N);break}S=null,v=null,b=null,_=null,M.set(0,0,0),R=0,u=N,w=Lt}return}xt=xt||K,yt=yt||at,Ut=Ut||ht,(K!==x||xt!==A)&&(i.blendEquationSeparate($t[K],$t[xt]),x=K,A=xt),(at!==S||ht!==v||yt!==b||Ut!==_)&&(i.blendFuncSeparate(Ie[at],Ie[ht],Ie[yt],Ie[Ut]),S=at,v=ht,b=yt,_=Ut),(ot.equals(M)===!1||Ht!==R)&&(i.blendColor(ot.r,ot.g,ot.b,Ht),M.copy(ot),R=Ht),u=N,w=!1}function ln(N,K){N.side===An?vt(i.CULL_FACE):st(i.CULL_FACE);let at=N.side===Je;K&&(at=!at),ue(at),N.blending===ls&&N.transparent===!1?xe(Pi):xe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ht=N.stencilWrite;o.setTest(ht),ht&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),tn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(N){P!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),P=N)}function xn(N){N!==Xc?(st(i.CULL_FACE),N!==B&&(N===rl?i.cullFace(i.BACK):N===Yc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),B=N}function Pe(N){N!==L&&(D&&i.lineWidth(N),L=N)}function tn(N,K,at){N?(st(i.POLYGON_OFFSET_FILL),(F!==K||I!==at)&&(F=K,I=at,a.getReversed()&&(K=-K,at=-at),i.polygonOffset(K,at))):vt(i.POLYGON_OFFSET_FILL)}function cn(N){N?st(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function hn(N){N===void 0&&(N=i.TEXTURE0+U-1),Z!==N&&(i.activeTexture(N),Z=N)}function G(N,K,at){at===void 0&&(Z===null?at=i.TEXTURE0+U-1:at=Z);let ht=tt[at];ht===void 0&&(ht={type:void 0,texture:void 0},tt[at]=ht),(ht.type!==N||ht.texture!==K)&&(Z!==at&&(i.activeTexture(at),Z=at),i.bindTexture(N,K||ct[N]),ht.type=N,ht.texture=K)}function un(){let N=tt[Z];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function de(){try{i.compressedTexImage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function ft(){try{i.texSubImage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function C(){try{i.texStorage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function E(){try{i.texStorage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function W(){try{i.texImage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function rt(){try{i.texImage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function et(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function ut(N,K){f[N]!==K&&(i.pixelStorei(N,K),f[N]=K)}function pt(N){V.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),V.copy(N))}function j(N){nt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),nt.copy(N))}function Q(N,K){let at=c.get(K);at===void 0&&(at=new WeakMap,c.set(K,at));let ht=at.get(N);ht===void 0&&(ht=i.getUniformBlockIndex(K,N.name),i.uniformBlockBinding(K,ht,ht),at.set(N,ht))}function dt(N,K,at){let xt=c.get(K).get(N);l[xt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,at),l[xt]=at)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Z=null,tt={},d={},l={},m=new WeakMap,g=[],y=null,p=!1,u=null,x=null,S=null,v=null,A=null,b=null,_=null,M=new kt(0,0,0),R=0,w=!1,P=null,B=null,L=null,F=null,I=null,V.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:vt,bindFramebuffer:Vt,getBoundFramebuffer:Et,drawBuffers:Zt,useProgram:se,setBlending:xe,setMaterial:ln,setFlipSided:ue,setCullFace:xn,setLineWidth:Pe,setPolygonOffset:tn,setScissorTest:cn,activeTexture:hn,bindTexture:G,unbindTexture:un,compressedTexImage2D:de,compressedTexImage3D:fe,texImage2D:W,texImage3D:rt,pixelStorei:ut,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:dt,texStorage2D:C,texStorage3D:E,texSubImage2D:ft,texSubImage3D:Ee,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Gt,scissor:pt,viewport:j,reset:wt}}function ng(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,h=new WeakMap,f=new Set,d,m=new WeakMap,g=new Set,y=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(C,E){return p?new OffscreenCanvas(C,E):Rs("canvas")}function x(C,E,W){let rt=1,et=Gt(C);if((et.width>W||et.height>W)&&(rt=W/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ut=Math.floor(rt*et.width),pt=Math.floor(rt*et.height);d===void 0&&(d=u(ut,pt));let j=E?u(ut,pt):d;return j.width=ut,j.height=pt,j.getContext("2d").drawImage(C,0,0,ut,pt),zt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ut+"x"+pt+")."),j}else return"data"in C&&zt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function S(C){return C.type===gn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function v(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,E,W,rt,et,ut=!1){if(C!==null){if(i[C]!==void 0)return i[C];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pt;rt&&(pt=t.get("EXT_texture_norm16"),pt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&pt&&(j=pt.R16_EXT),W===i.SHORT&&pt&&(j=pt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),E===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&pt&&(j=pt.RG16_EXT),W===i.SHORT&&pt&&(j=pt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_SHORT&&pt&&(j=pt.RGB16_EXT),W===i.SHORT&&pt&&(j=pt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),E===i.RGBA){let Q=ut?ws:jt.getTransfer(et);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=Q===ee?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&pt&&(j=pt.RGBA16_EXT),W===i.SHORT&&pt&&(j=pt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(C,E){let W;return C?E===null||E===Rn||E===Di?W=i.DEPTH24_STENCIL8:E===gn?W=i.DEPTH32F_STENCIL8:E===cs&&(W=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Rn||E===Di?W=i.DEPTH_COMPONENT24:E===gn?W=i.DEPTH_COMPONENT32F:E===cs&&(W=i.DEPTH_COMPONENT16),W}function M(C,E){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==ge&&C.minFilter!==Ye?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=new WeakRef(C);n.get(C).__ref=E,g.add(E),y.register(C,E,E)}function w(C){let E=n.get(C).__ref;E!==void 0&&(g.delete(E),y.unregister(E))}function P(C){L(C.target)}function B(C){F(C.target)}function L(C){C.removeEventListener("dispose",P),w(C),U(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function F(C){C.removeEventListener("dispose",B),w(C),O(C)}function I(){for(let C of g){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?F(E):L(E))}g.clear(),f.clear()}function U(C){let E=n.get(C);if(E.__webglInit===void 0)return;let W=C.source,rt=m.get(W);if(rt){let et=rt[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&D(C),Object.keys(rt).length===0&&m.delete(W)}n.remove(C)}function D(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let W=C.source,rt=m.get(W);delete rt[E.__cacheKey],a.memory.textures--}function O(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&L(W),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let ut=0;ut<E.__webglFramebuffer[et].length;ut++)i.deleteFramebuffer(E.__webglFramebuffer[et][ut]);else i.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)i.deleteFramebuffer(E.__webglFramebuffer[et]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let rt=C.textures;for(let et=0,ut=rt.length;et<ut;et++){let pt=n.get(rt[et]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(rt[et])}n.remove(C)}let k=0;function Z(){k=0}function tt(){return k}function H(C){k=C}function lt(){let C=k;return C>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,C}function V(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function nt(C,E){let W=n.get(C);if(C.isVideoTexture&&Ee(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let rt=C.image;if(rt===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(W,C,E);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function it(C,E){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){xe(W,C,E);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function ct(C,E){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){xe(W,C,E);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function st(C,E){let W=n.get(C);if(C.version>0&&W.__version!==C.version){ln(W,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let vt={[oi]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[jr]:i.MIRRORED_REPEAT},Vt={[ge]:i.NEAREST,[Ra]:i.NEAREST_MIPMAP_NEAREST,[gl]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[fh]:i.LINEAR_MIPMAP_NEAREST,[wn]:i.LINEAR_MIPMAP_LINEAR},Et={[_h]:i.NEVER,[Al]:i.ALWAYS,[xh]:i.LESS,[El]:i.LEQUAL,[vh]:i.EQUAL,[Tl]:i.GEQUAL,[yh]:i.GREATER,[Mh]:i.NOTEQUAL};function Zt(C,E){let W=E.magFilter,rt=E.minFilter;if(E.type===gn&&E.format!==Fn&&E.format!==Gn&&t.has("OES_texture_float_linear")===!1&&((W!==ge||rt!==ge&&rt!==Ra)&&pn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=ge,rt=rt!==ge&&rt!==Ye&&E.mipmaps.length>0?Ra:ge),i.texParameteri(C,i.TEXTURE_WRAP_S,vt[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,vt[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,vt[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Vt[W]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Vt[rt]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Et[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ge||E.minFilter!==gl&&E.minFilter!==wn||E.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function se(C,E){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",P),R(E));let rt=E.source,et=m.get(rt);et===void 0&&(et={},m.set(rt,et));let ut=V(E);if(ut!==C.__cacheKey){et[ut]===void 0&&(et[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),et[ut].usedTimes++;let pt=et[C.__cacheKey];pt!==void 0&&(et[C.__cacheKey].usedTimes--,pt.usedTimes===0&&D(E)),C.__cacheKey=ut,C.__webglTexture=et[ut].texture}return W}function $t(C,E,W){return Math.floor(Math.floor(C/W)/E)}function Ie(C,E,W,rt){let ut=C.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,rt,E.data);else{ut.sort((wt,N)=>wt.start-N.start);let pt=0;for(let wt=1;wt<ut.length;wt++){let N=ut[pt],K=ut[wt],at=N.start+N.count,ht=$t(K.start,E.width,4),xt=$t(N.start,E.width,4);K.start<=at+1&&ht===xt&&$t(K.start+K.count-1,E.width,4)===ht?N.count=Math.max(N.count,K.start+K.count-N.start):(++pt,ut[pt]=K)}ut.length=pt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let wt=0,N=ut.length;wt<N;wt++){let K=ut[wt],at=Math.floor(K.start/4),ht=Math.ceil(K.count/4),xt=at%E.width,yt=Math.floor(at/E.width),Ut=ht,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,xt,yt,Ut,ot,W,rt,E.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function xe(C,E,W){let rt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(rt=i.TEXTURE_3D);let et=se(C,E),ut=E.source;e.bindTexture(rt,C.__webglTexture,i.TEXTURE0+W);let pt=n.get(ut);if(ut.version!==pt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ot=jt.getPrimaries(jt.workingColorSpace),Ht=E.colorSpace===Pn?null:jt.getPrimaries(E.colorSpace),Lt=E.colorSpace===Pn||ot===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=x(E.image,!1,s.maxTextureSize);Q=Nt(E,Q);let dt=r.convert(E.format,E.colorSpace),wt=r.convert(E.type),N=b(E.internalFormat,dt,wt,E.normalized,E.colorSpace,E.isVideoTexture);Zt(rt,E);let K,at=E.mipmaps,ht=E.isVideoTexture!==!0,xt=pt.__version===void 0||et===!0,yt=ut.dataReady,Ut=M(E,Q);if(E.isDepthTexture)N=_(E.format===Gn,E.type),xt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,N,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,dt,wt,null));else if(E.isDataTexture)if(at.length>0){ht&&xt&&e.texStorage2D(i.TEXTURE_2D,Ut,N,at[0].width,at[0].height);for(let ot=0,Ht=at.length;ot<Ht;ot++)K=at[ot],ht?yt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,K.width,K.height,dt,wt,K.data):e.texImage2D(i.TEXTURE_2D,ot,N,K.width,K.height,0,dt,wt,K.data);E.generateMipmaps=!1}else ht?(xt&&e.texStorage2D(i.TEXTURE_2D,Ut,N,Q.width,Q.height),yt&&Ie(E,Q,dt,wt)):e.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,dt,wt,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ht&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,N,at[0].width,at[0].height,Q.depth);for(let ot=0,Ht=at.length;ot<Ht;ot++)if(K=at[ot],E.format!==In)if(dt!==null)if(ht){if(yt)if(E.layerUpdates.size>0){let Lt=Dl(K.width,K.height,E.format,E.type);for(let Mt of E.layerUpdates){let qt=K.data.subarray(Mt*Lt/K.data.BYTES_PER_ELEMENT,(Mt+1)*Lt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Mt,K.width,K.height,1,dt,qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,Q.depth,dt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,N,K.width,K.height,Q.depth,0,K.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,Q.depth,dt,wt,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,N,K.width,K.height,Q.depth,0,dt,wt,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ht&&xt&&e.texStorage2D(i.TEXTURE_2D,Ut,N,at[0].width,at[0].height);for(let ot=0,Ht=at.length;ot<Ht;ot++)K=at[ot],E.format!==In?dt!==null?ht?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,K.width,K.height,dt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,N,K.width,K.height,0,K.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?yt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,K.width,K.height,dt,wt,K.data):e.texImage2D(i.TEXTURE_2D,ot,N,K.width,K.height,0,dt,wt,K.data)}else if(E.isDataArrayTexture)if(ht){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,N,Q.width,Q.height,Q.depth),yt)if(E.layerUpdates.size>0){let ot=Dl(Q.width,Q.height,E.format,E.type);for(let Ht of E.layerUpdates){let Lt=Q.data.subarray(Ht*ot/Q.data.BYTES_PER_ELEMENT,(Ht+1)*ot/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,Q.width,Q.height,1,dt,wt,Lt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,wt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,Q.width,Q.height,Q.depth,0,dt,wt,Q.data);else if(E.isData3DTexture)ht?(xt&&e.texStorage3D(i.TEXTURE_3D,Ut,N,Q.width,Q.height,Q.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,wt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,N,Q.width,Q.height,Q.depth,0,dt,wt,Q.data);else if(E.isFramebufferTexture){if(xt)if(ht)e.texStorage2D(i.TEXTURE_2D,Ut,N,Q.width,Q.height);else{let ot=Q.width,Ht=Q.height;for(let Lt=0;Lt<Ut;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,N,ot,Ht,0,dt,wt,null),ot>>=1,Ht>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ot){ot.appendChild(Q),f.add(E),ot.onpaint=qt=>{let Me=qt.changedElements;for(let vn of f)Me.includes(vn.image)&&(vn.needsUpdate=!0)},ot.requestPaint();return}let Ht;try{Ht=ot.getElementImageDefaultSize(Q)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;ot.requestPaint();return}let Lt=Math.ceil(Ht.width),Mt=Math.ceil(Ht.height);if(Lt===0||Mt===0)return;(xt||C.__width!==Lt||C.__height!==Mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Lt,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Lt,C.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Lt,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(ht&&xt){let ot=Gt(at[0]);e.texStorage2D(i.TEXTURE_2D,Ut,N,ot.width,ot.height)}for(let ot=0,Ht=at.length;ot<Ht;ot++)K=at[ot],ht?yt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,dt,wt,K):e.texImage2D(i.TEXTURE_2D,ot,N,dt,wt,K);E.generateMipmaps=!1}else if(ht){if(xt){let ot=Gt(Q);e.texStorage2D(i.TEXTURE_2D,Ut,N,ot.width,ot.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,wt,Q)}else e.texImage2D(i.TEXTURE_2D,0,N,dt,wt,Q);S(E)&&E.mipmapsAutoUpdate===!0&&v(rt),pt.__version=ut.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function ln(C,E,W){if(E.image.length!==6)return;let rt=se(C,E),et=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let ut=n.get(et);if(et.version!==ut.__version||rt===!0){e.activeTexture(i.TEXTURE0+W);let pt=jt.getPrimaries(jt.workingColorSpace),j=E.colorSpace===Pn?null:jt.getPrimaries(E.colorSpace),Q=E.colorSpace===Pn||pt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let dt=E.isCompressedTexture||E.image[0].isCompressedTexture,wt=E.image[0]&&E.image[0].isDataTexture,N=[];for(let Mt=0;Mt<6;Mt++)!dt&&!wt?N[Mt]=x(E.image[Mt],!0,s.maxCubemapSize):N[Mt]=wt?E.image[Mt].image:E.image[Mt],N[Mt]=Nt(E,N[Mt]);let K=N[0],at=r.convert(E.format,E.colorSpace),ht=r.convert(E.type),xt=b(E.internalFormat,at,ht,E.normalized,E.colorSpace),yt=E.isVideoTexture!==!0,Ut=ut.__version===void 0||rt===!0,ot=et.dataReady,Ht=M(E,K);Zt(i.TEXTURE_CUBE_MAP,E);let Lt;if(E.isDepthTexture){if(xt=_(E.format===Gn,E.type),Ut)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,K.width,K.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,K.width,K.height,0,at,ht,null)}else if(dt){yt&&Ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,xt,K.width,K.height);for(let Mt=0;Mt<6;Mt++){Lt=N[Mt].mipmaps;for(let qt=0;qt<Lt.length;qt++){let Me=Lt[qt];E.format!==In?at!==null?yt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt,0,0,Me.width,Me.height,at,Me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt,xt,Me.width,Me.height,0,Me.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt,0,0,Me.width,Me.height,at,ht,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt,xt,Me.width,Me.height,0,at,ht,Me.data)}}}else{if(Lt=E.mipmaps,yt&&Ut){Lt.length>0&&Ht++;let Mt=Gt(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,xt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(wt){yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,N[Mt].width,N[Mt].height,at,ht,N[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,N[Mt].width,N[Mt].height,0,at,ht,N[Mt].data);for(let qt=0;qt<Lt.length;qt++){let vn=Lt[qt].image[Mt].image;yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt+1,0,0,vn.width,vn.height,at,ht,vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt+1,xt,vn.width,vn.height,0,at,ht,vn.data)}}else{yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,at,ht,N[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,at,ht,N[Mt]);for(let qt=0;qt<Lt.length;qt++){let Me=Lt[qt];yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt+1,0,0,at,ht,Me.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt+1,xt,at,ht,Me.image[Mt])}}}S(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ut.__version=et.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function ue(C,E,W,rt,et,ut){let pt=r.convert(W.format,W.colorSpace),j=r.convert(W.type),Q=b(W.internalFormat,pt,j,W.normalized,W.colorSpace),dt=n.get(E),wt=n.get(W);if(wt.__renderTarget=E,!dt.__hasExternalTextures){let N=Math.max(1,E.width>>ut),K=Math.max(1,E.height>>ut);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ut,Q,N,K,E.depth,0,pt,j,null):e.texImage2D(et,ut,Q,N,K,0,pt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ft(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,et,wt.__webglTexture,0,fe(E)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,et,wt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xn(C,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let rt=E.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,ut=_(E.stencilBuffer,et),pt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(E),ut,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(E),ut,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ut,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,C)}else{let rt=E.textures;for(let et=0;et<rt.length;et++){let ut=rt[et],pt=r.convert(ut.format,ut.colorSpace),j=r.convert(ut.type),Q=b(ut.internalFormat,pt,j,ut.normalized,ut.colorSpace);ft(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(E),Q,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(E),Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(C,E,W){let rt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(E.depthTexture);et.__renderTarget=E;let ut=rt?E.depthTexture.image[0]:E.depthTexture.image;(!et.__webglTexture||ut.width!==E.width||ut.height!==E.height)&&(ut.width=E.width,ut.height=E.height,E.depthTexture.needsUpdate=!0),rt?st(E.depthTexture,0):nt(E.depthTexture,0);let pt=et.__webglTexture,j=fe(E),Q=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,dt=E.depthTexture.format===Gn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Fn)ft(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,Q,pt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,dt,Q,pt,0);else if(E.depthTexture.format===Gn)ft(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,Q,pt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,dt,Q,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tn(C){let E=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let rt=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),rt){let et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=rt}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let rt=0;rt<6;rt++)Pe(E.__webglFramebuffer[rt],C,rt);else C.texture.mipmaps.length>0?Pe(E.__webglFramebuffer[0],C,0):Pe(E.__webglFramebuffer,C,0);else if(W){E.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[rt]),E.__webglDepthbuffer[rt]===void 0)E.__webglDepthbuffer[rt]=i.createRenderbuffer(),xn(E.__webglDepthbuffer[rt],C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ut)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),xn(E.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function cn(C,E,W){let rt=n.get(C);E!==void 0&&ue(rt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&tn(C)}function hn(C){let E=C.texture,W=n.get(C),rt=n.get(E);C.addEventListener("dispose",B),R(C);let et=C.textures,ut=C.isWebGLCubeRenderTarget===!0,pt=et.length>1;if(pt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=E.version,a.memory.textures++),ut){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let Q=0;Q<E.mipmaps.length;Q++)W.__webglFramebuffer[j][Q]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(pt)for(let j=0,Q=et.length;j<Q;j++){let dt=n.get(et[j]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ft(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let Q=et[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let dt=r.convert(Q.format,Q.colorSpace),wt=r.convert(Q.type),N=b(Q.internalFormat,dt,wt,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),K=fe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,N,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),xn(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)ue(W.__webglFramebuffer[j][Q],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else ue(W.__webglFramebuffer[j],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let j=0,Q=et.length;j<Q;j++){let dt=et[j],wt=n.get(dt),N=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,wt.__webglTexture),Zt(N,dt),ue(W.__webglFramebuffer,C,dt,i.COLOR_ATTACHMENT0+j,N,0),S(dt)&&v(N)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,rt.__webglTexture),Zt(j,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)ue(W.__webglFramebuffer[Q],C,E,i.COLOR_ATTACHMENT0,j,Q);else ue(W.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,j,0);S(E)?v(j):E.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&tn(C)}function G(C){let E=C.textures;for(let W=0,rt=E.length;W<rt;W++){let et=E[W];if(S(et)&&et.mipmapsAutoUpdate===!0){let ut=A(C),pt=n.get(et).__webglTexture;e.bindTexture(ut,pt),v(ut),e.unbindTexture()}}}let un=[];function de(C){if(C.samples>0){if(ft(C)===!1){let E=C.textures,W=C.width,rt=C.height,et=i.COLOR_BUFFER_BIT,ut=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(C),j=E.length>1;if(j)for(let dt=0;dt<E.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<E.length;dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let wt=n.get(E[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,W,rt,0,0,W,rt,et,i.NEAREST),l===!0&&(un.length=0,un.push(i.COLOR_ATTACHMENT0+dt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&un.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,un))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let dt=0;dt<E.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let wt=n.get(E[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function fe(C){return Math.min(s.maxSamples,C.samples)}function ft(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ee(C){let E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Nt(C,E){let W=C.colorSpace,rt=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==As&&W!==Pn&&(jt.getTransfer(W)===ee?(rt!==In||et!==Qe)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",W)),E}function Gt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=Z,this.getTextureUnits=tt,this.setTextureUnits=H,this.setTexture2D=nt,this.setTexture2DArray=it,this.setTexture3D=ct,this.setTextureCube=st,this.rebindTextures=cn,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=tn,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ft,this.dispose=I}function ig(i,t){function e(n,s=Pn){let r,a=jt.getTransfer(s);if(n===Qe)return i.UNSIGNED_BYTE;if(n===Ia)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_l)return i.BYTE;if(n===xl)return i.SHORT;if(n===cs)return i.UNSIGNED_SHORT;if(n===Ca)return i.INT;if(n===Rn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===Ml)return i.ALPHA;if(n===Sl)return i.RGB;if(n===In)return i.RGBA;if(n===Fn)return i.DEPTH_COMPONENT;if(n===Gn)return i.DEPTH_STENCIL;if(n===bl)return i.RED;if(n===La)return i.RED_INTEGER;if(n===_i)return i.RG;if(n===Da)return i.RG_INTEGER;if(n===Na)return i.RGBA_INTEGER;if(n===$s||n===Ks||n===js||n===Qs)if(a===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$s)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$s)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ua||n===Fa||n===Oa||n===za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Ba||n===Ga||n===Va||n===Ha||n===tr||n===Wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ka||n===Ba)return a===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ga)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Va)return r.COMPRESSED_R11_EAC;if(n===Ha)return r.COMPRESSED_SIGNED_R11_EAC;if(n===tr)return r.COMPRESSED_RG11_EAC;if(n===Wa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qa||n===Xa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja||n===Qa||n===to||n===eo||n===no||n===io||n===so)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ya)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$a)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ka)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ja)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===to)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===no)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===io)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===so)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ro||n===ao||n===oo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ro)return a===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lo||n===co||n===er||n===ho)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Di?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rg=`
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

}`,Zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new kn({vertexShader:sg,fragmentShader:rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jl=class extends On{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,m=null,g=null,y=typeof XRWebGLBinding<"u",p=new Zl,u={},x=e.getContextAttributes(),S=null,v=null,A=[],b=[],_=new Wt,M=null,R=null,w=new qe;w.viewport=new ne;let P=new qe;P.viewport=new ne;let B=[w,P],L=new ba,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let nt=A[V];return nt===void 0&&(nt=new is,A[V]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(V){let nt=A[V];return nt===void 0&&(nt=new is,A[V]=nt),nt.getGripSpace()},this.getHand=function(V){let nt=A[V];return nt===void 0&&(nt=new is,A[V]=nt),nt.getHandSpace()};function U(V){let nt=b.indexOf(V.inputSource);if(nt===-1)return;let it=A[nt];it!==void 0&&(it.update(V.inputSource,V.frame,c||a),it.dispatchEvent({type:V.type,data:V.inputSource}))}function D(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",O);for(let V=0;V<A.length;V++){let nt=b[V];nt!==null&&(b[V]=null,A[V].disconnect(nt))}F=null,I=null,p.reset();for(let V in u)delete u[V];if(t.setRenderTarget(S),m=null,d=null,f=null,s=null,v=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),R!==null){let V=R.camera;V.fov=R.fov,V.zoom=R.zoom,V.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",D),s.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,ct=null,st=null;x.depth&&(st=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=x.stencil?Gn:Fn,ct=x.stencil?Di:Rn);let vt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new sn(d.textureWidth,d.textureHeight,{format:In,type:Qe,depthTexture:new Qn(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let it={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new sn(m.framebufferWidth,m.framebufferHeight,{format:In,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(V){for(let nt=0;nt<V.removed.length;nt++){let it=V.removed[nt],ct=b.indexOf(it);ct>=0&&(b[ct]=null,A[ct].disconnect(it))}for(let nt=0;nt<V.added.length;nt++){let it=V.added[nt],ct=b.indexOf(it);if(ct===-1){for(let vt=0;vt<A.length;vt++)if(vt>=b.length){b.push(it),ct=vt;break}else if(b[vt]===null){b[vt]=it,ct=vt;break}if(ct===-1)break}let st=A[ct];st&&st.connect(it)}}function k(V,nt){nt===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(nt.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let nt=V.near,it=V.far;p.texture!==null&&(p.depthNear>0&&(nt=p.depthNear),p.depthFar>0&&(it=p.depthFar)),L.near=P.near=w.near=nt,L.far=P.far=w.far=it,(F!==L.near||I!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,I=L.far),L.layers.mask=V.layers.mask|6,w.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let ct=V.parent,st=L.cameras;k(L,ct);for(let vt=0;vt<st.length;vt++)k(st[vt],ct);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&V.isPerspectiveCamera&&(R={camera:V,fov:V.fov,zoom:V.zoom}),Z(V,L,ct)};function Z(V,nt,it){it===null?V.matrix.copy(nt.matrixWorld):(V.matrix.copy(it.matrixWorld),V.matrix.invert(),V.matrix.multiply(nt.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(nt.projectionMatrix),V.projectionMatrixInverse.copy(nt.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=ta*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(V){return u[V]};let tt=null;function H(V,nt){if(h=nt.getViewerPose(c||a),g=nt,h!==null){let it=h.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let ct=!1;it.length!==L.cameras.length&&(L.cameras.length=0,ct=!0);for(let Et=0;Et<it.length;Et++){let Zt=it[Et],se=null;if(m!==null)se=m.getViewport(Zt);else{let Ie=f.getViewSubImage(d,Zt);se=Ie.viewport,Et===0&&(t.setRenderTargetTextures(v,Ie.colorTexture,Ie.depthStencilTexture),t.setRenderTarget(v))}let $t=B[Et];$t===void 0&&($t=new qe,$t.layers.enable(Et),$t.viewport=new ne,B[Et]=$t),$t.matrix.fromArray(Zt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Zt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(se.x,se.y,se.width,se.height),Et===0&&(L.matrix.copy($t.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ct===!0&&L.cameras.push($t)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Et=f.getDepthInformation(it[0]);Et&&Et.isValid&&Et.texture&&p.init(Et,s.renderState)}if(st&&st.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let Et=0;Et<it.length;Et++){let Zt=it[Et].camera;if(Zt){let se=u[Zt];se||(se=new Fs,u[Zt]=se);let $t=f.getCameraImage(Zt);se.sourceTexture=$t}}}}for(let it=0;it<A.length;it++){let ct=b[it],st=A[it];ct!==null&&st!==void 0&&st.update(ct,nt,c||a)}tt&&tt(V,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let lt=new jh;lt.setAnimationLoop(H),this.setAnimationLoop=function(V){tt=V},this.dispose=function(){}}},ag=new le,lu=new Bt;lu.set(-1,0,0,0,1,0,0,0,1);function og(i,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,Il(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,x,S,v){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(p,u):u.isMeshLambertMaterial?(r(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(p,u),f(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(p,u),d(p,u),u.isMeshPhysicalMaterial&&m(p,u,v)):u.isMeshMatcapMaterial?(r(p,u),g(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),y(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,x,S):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Je&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Je&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let x=t.get(u),S=x.envMap,v=x.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(ag.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(lu),p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,x,S){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*x,p.scale.value=S*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function f(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function d(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,x){p.ior.value=u.ior,u.diffuseRoughness>0&&(p.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Je&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.retroreflectivity>0&&(p.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function y(p,u){let x=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lg(i,t,e,n){let s={},r={};function a(x,S){let v=S.program;n.uniformBlockBinding(x,v,s[x.id])}function o(x,S){let v=s[x.id];v===void 0&&(g(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",p));let A=S.program;n.updateUBOMapping(x,A);let b=t.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function l(x){let S=i.createBuffer(),v=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(x){let S=s[x.id],v=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,_=v.length;b<_;b++){let M=v[b];if(Array.isArray(M))for(let R=0,w=M.length;R<w;R++)h(M[R],b,R,A);else h(M,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,S,v,A){if(d(x,S,v,A)===!0){let b=x.__offset,_=x.value;if(Array.isArray(_)){let M=0;for(let R=0;R<_.length;R++){let w=_[R],P=y(w,!0);f(w,x.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function f(x,S,v){typeof x=="number"||typeof x=="boolean"?S[v]=x:x.isMatrix3?(S[v]=x.elements[0],S[v+1]=x.elements[1],S[v+2]=x.elements[2],S[v+3]=0,S[v+4]=x.elements[3],S[v+5]=x.elements[4],S[v+6]=x.elements[5],S[v+7]=0,S[v+8]=x.elements[6],S[v+9]=x.elements[7],S[v+10]=x.elements[8],S[v+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-v),v):x.toArray(S,v)}function d(x,S,v,A){let b=x.value,_=S+"_"+v;if(Array.isArray(b)){A[_]===void 0&&(A[_]=[]);let M=A[_],R=!1;for(let w=0;w<b.length;w++)m(b[w],M,w)===!0&&(R=!0);return R}return m(b,A,_)}function m(x,S,v){if(S[v]===void 0)return typeof x=="number"||typeof x=="boolean"?S[v]=x:ArrayBuffer.isView(x)?S[v]=x.slice():S[v]=x.clone(),!0;{let A=S[v];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return S[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function g(x){let S=x.uniforms,v=0,A=16;for(let _=0,M=S.length;_<M;_++){let R=Array.isArray(S[_])?S[_]:[S[_]];for(let w=0,P=R.length;w<P;w++){let B=R[w],L=Array.isArray(B.value)?B.value:[B.value],F=Array.isArray(S[_])||Array.isArray(B.value),I=v;for(let D=0,O=L.length;D<O;D++){let k=L[D],Z=y(k,F),tt=v%A,H=tt%Z.boundary,lt=tt+H;v+=H,lt!==0&&A-lt<Z.storage&&(v+=A-lt),D===0&&(I=v),v+=Z.storage}let U=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new U((v-I)/Float32Array.BYTES_PER_ELEMENT),B.__offset=I}}let b=v%A;return b>0&&(v+=A-b),x.__size=v,x.__cache={},this}function y(x,S){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(x){let S=x.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function u(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:u}}var cg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vn=null;function hg(){return Vn===null&&(Vn=new ra(cg,16,16,_i,Cn),Vn.name="DFG_LUT",Vn.minFilter=Ye,Vn.magFilter=Ye,Vn.wrapS=Un,Vn.wrapT=Un,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}var _o=class{constructor(t={}){let{canvas:e=bh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Qe}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=m,p=new Set([Na,Da,La]),u=new Set([Qe,Rn,cs,Di,Ia,Pa]),x=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,_=[],M=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,P=!1,B=null,L=null,F=null,I=null;this._outputColorSpace=Le;let U=0,D=0,O=null,k=-1,Z=null,tt=new ne,H=new ne,lt=null,V=new kt(0),nt=0,it=e.width,ct=e.height,st=1,vt=null,Vt=null,Et=new ne(0,0,it,ct),Zt=new ne(0,0,it,ct),se=!1,$t=new hi,Ie=new aa,xe=!1,ln=!1,ue=new le,xn=new Y,Pe=new ne,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function hn(){return O===null?st:1}let G=n;function un(T,z){return e.getContext(T,z)}let de,fe,ft,Ee,Nt,Gt,C,E,W,rt,et,ut,pt,j,Q,dt,wt,N,K,at,ht,xt,yt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),G===null){let z="webgl2";if(G=un(z,T),G===null)throw un(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(T){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ft("WebGLRenderer: "+T.message),T}function Ut(){de=new Mp(G),de.init(),ht=new ig(G,de),fe=new hp(G,de,t,ht),ft=new eg(G,de),fe.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),L=G.createFramebuffer(),F=G.createFramebuffer(),I=G.createFramebuffer(),Ee=new Ep(G),Nt=new Gm,Gt=new ng(G,de,ft,Nt,fe,ht,Ee),C=new yp(w),E=new Sd(G),xt=new lp(G,E),W=new Sp(G,E,Ee,xt),rt=new Ap(G,W,E,xt,Ee),N=new Tp(G,fe,Gt),Q=new up(Nt),et=new Bm(w,C,de,fe,xt,Q),ut=new og(w,Nt),pt=new Hm,j=new Jm(de),wt=new op(w,C,ft,rt,g,l),dt=new tg(w,rt,fe),yt=new lg(G,Ee,fe,ft),K=new cp(G,de,Ee),at=new bp(G,de,Ee),Ee.programs=et.programs,w.capabilities=fe,w.extensions=de,w.properties=Nt,w.renderLists=pt,w.shadowMap=dt,w.state=ft,w.info=Ee}y!==Qe&&(R=new Rp(y,e.width,e.height,o,s,r));let ot=new Jl(w,G);this.xr=ot,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=de.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=de.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(T){T===void 0||T===st||(st=T,this.setSize(it,ct,!1))},this.getSize=function(T){return T.set(it,ct)},this.setSize=function(T,z,J=!0){if(ot.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}it=T,ct=z,e.width=Math.floor(T*st),e.height=Math.floor(z*st),J===!0&&(e.style.width=T+"px",e.style.height=z+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(it*st,ct*st).floor()},this.setDrawingBufferSize=function(T,z,J){it=T,ct=z,st=J,e.width=Math.floor(T*J),e.height=Math.floor(z*J),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(y===Qe){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(tt)},this.getViewport=function(T){return T.copy(Et)},this.setViewport=function(T,z,J,q){T.isVector4?Et.set(T.x,T.y,T.z,T.w):Et.set(T,z,J,q),ft.viewport(tt.copy(Et).multiplyScalar(hn()).round())},this.getScissor=function(T){return T.copy(Zt)},this.setScissor=function(T,z,J,q){T.isVector4?Zt.set(T.x,T.y,T.z,T.w):Zt.set(T,z,J,q),ft.scissor(H.copy(Zt).multiplyScalar(hn()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(T){ft.setScissorTest(se=T)},this.setOpaqueSort=function(T){vt=T},this.setTransparentSort=function(T){Vt=T},this.getClearColor=function(T){return T.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,J=!0){let q=0;if(T){let X=!1;if(O!==null){let mt=O.texture.format;X=p.has(mt)}if(X){let mt=O.texture.type,Rt=u.has(mt),gt=wt.getClearColor(),bt=wt.getClearAlpha(),Dt=gt.r,Ot=gt.g,Kt=gt.b;Rt?(x[0]=Dt,x[1]=Ot,x[2]=Kt,x[3]=bt,G.clearBufferuiv(G.COLOR,0,x)):(S[0]=Dt,S[1]=Ot,S[2]=Kt,S[3]=bt,G.clearBufferiv(G.COLOR,0,S))}else q|=G.COLOR_BUFFER_BIT}z&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),R!==null&&R.dispose(),wt.dispose(),pt.dispose(),j.dispose(),Gt.dispose(),Nt.dispose(),C.dispose(),rt.dispose(),W.dispose(),xt.dispose(),yt.dispose(),et.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",lc),ot.removeEventListener("sessionend",cc),yi.stop()};function Ht(T){T.preventDefault(),Rl("WebGLRenderer: Context Lost."),P=!0}function Lt(){Rl("WebGLRenderer: Context Restored."),P=!1;let T=Ee.autoReset,z=dt.enabled,J=dt.autoUpdate,q=dt.needsUpdate,X=dt.type;Ut(),Ee.autoReset=T,dt.enabled=z,dt.autoUpdate=J,dt.needsUpdate=q,dt.type=X}function Mt(T){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qt(T){let z=T.target;z.removeEventListener("dispose",qt),Me(z)}function Me(T){vn(T),Nt.remove(T)}function vn(T){let z=Nt.get(T).programs;z!==void 0&&(z.forEach(function(J){et.releaseProgram(J)}),(T.isShaderMaterial||T.isNodeMaterial)&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,J,q,X,mt){z===null&&(z=tn);let Rt=X.isMesh&&X.matrixWorld.determinantAffine()<0,gt=Du(T,z,J,q,X);ft.setMaterial(q,Rt);let bt=J.index,Dt=1;if(q.wireframe===!0){if(bt=W.getWireframeAttribute(J),bt===void 0)return;Dt=2}let Ot=J.drawRange,Kt=J.attributes.position,Pt=Ot.start*Dt,Yt=(Ot.start+Ot.count)*Dt;mt!==null&&(Pt=Math.max(Pt,mt.start*Dt),Yt=Math.min(Yt,(mt.start+mt.count)*Dt)),bt!==null?(Pt=Math.max(Pt,0),Yt=Math.min(Yt,bt.count)):Kt!=null&&(Pt=Math.max(Pt,0),Yt=Math.min(Yt,Kt.count));let ve=Yt-Pt;if(ve<0||ve===1/0)return;xt.setup(X,q,gt,J,bt);let oe,ae=K;if(bt!==null&&(oe=E.get(bt),ae=at,ae.setIndex(oe)),X.isMesh)q.wireframe===!0?(ft.setLineWidth(q.wireframeLinewidth*hn()),ae.setMode(G.LINES)):ae.setMode(G.TRIANGLES);else if(X.isLine){let Fe=q.linewidth;Fe===void 0&&(Fe=1),ft.setLineWidth(Fe*hn()),X.isLineSegments?ae.setMode(G.LINES):X.isLineLoop?ae.setMode(G.LINE_LOOP):ae.setMode(G.LINE_STRIP)}else X.isPoints?ae.setMode(G.POINTS):X.isSprite&&ae.setMode(G.TRIANGLES);if(X.isBatchedMesh)if(de.get("WEBGL_multi_draw"))ae.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Fe=X._multiDrawStarts,Ct=X._multiDrawCounts,We=X._multiDrawCount,te=bt?E.get(bt).bytesPerElement:1,Mi=Nt.get(q).currentProgram.getUniforms();for(let Oe=0;Oe<We;Oe++)Mi.setValue(G,"_gl_DrawID",Oe),ae.render(Fe[Oe]/te,Ct[Oe])}else if(X.isInstancedMesh)ae.renderInstances(Pt,ve,X.count);else if(J.isInstancedBufferGeometry){let Fe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ct=Math.min(J.instanceCount,Fe);ae.renderInstances(Pt,ve,Ct)}else ae.render(Pt,ve)};function oc(T,z,J,q){B!==null&&T.isNodeMaterial&&B.setObject(q,T),xe===!0&&Q.setState(T,J,!1),T.transparent===!0&&T.side===An&&T.forceSinglePass===!1?(T.side=Je,T.needsUpdate=!0,ys(T,z,q),T.side=mi,T.needsUpdate=!0,ys(T,z,q),T.side=An):ys(T,z,q)}this.compile=function(T,z,J=null){J===null&&(J=T),B!==null&&B.renderStart(T,z,J),b=j.get(J),b.init(z),M.push(b),J.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),T!==J&&T.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),ln=this.localClippingEnabled,xe=Q.init(this.clippingPlanes,ln),xe===!0&&Q.setGlobalState(this.clippingPlanes,z),B!==null&&dt.render(b.state.shadowsArray,J,z);let q=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let mt=X.material;if(mt)if(Array.isArray(mt))for(let Rt=0;Rt<mt.length;Rt++){let gt=mt[Rt];oc(gt,J,z,X),q.add(gt)}else oc(mt,J,z,X),q.add(mt)}),b=M.pop(),B!==null&&B.renderEnd(),q},this.compileAsync=function(T,z,J=null){let q=this.compile(T,z,J);return new Promise(X=>{function mt(){if(q.forEach(function(Rt){let bt=Nt.get(Rt).currentProgram;(bt===void 0||bt.isReady())&&q.delete(Rt)}),q.size===0){X(T);return}setTimeout(mt,10)}de.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Ao=null;function Pu(T){Ao&&Ao(T)}function lc(){yi.stop()}function cc(){yi.start()}let yi=new jh;yi.setAnimationLoop(Pu),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(T){Ao=T,ot.setAnimationLoop(T),T===null?yi.stop():yi.start()},ot.addEventListener("sessionstart",lc),ot.addEventListener("sessionend",cc),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;B!==null&&B.renderStart(T,z);let J=ot.enabled===!0&&ot.isPresenting===!0,q=R!==null&&(O===null||J)&&R.begin(w,O);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(z),z=ot.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,z,O),b=j.get(T,M.length),b.init(z),b.state.textureUnits=Gt.getTextureUnits(),M.push(b),ue.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ie.setFromArrayCamera(z):$t.setFromProjectionMatrix(ue,fn,z.reversedDepth),ln=this.localClippingEnabled,xe=Q.init(this.clippingPlanes,ln),A=pt.get(T,_.length),A.init(),_.push(A),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Rt=w.xr.getDepthSensingMesh();Rt!==null&&wo(Rt,z,-1/0,w.sortObjects)}wo(T,z,0,w.sortObjects),A.finish(),B!==null&&B.updateLights(b.state.lightsArray),w.sortObjects===!0&&A.sort(vt,Vt),cn=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,cn&&wt.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),xe===!0&&Q.beginShadows();let X=b.state.shadowsArray;if(dt.render(X,T,z),xe===!0&&Q.endShadows(),(q&&R.hasRenderPass())===!1){let Rt=A.opaque,gt=A.transmissive;if(b.setupLights(),z.isArrayCamera){let bt=z.cameras;if(gt.length>0)for(let Dt=0,Ot=bt.length;Dt<Ot;Dt++){let Kt=bt[Dt];uc(Rt,gt,T,Kt)}cn&&wt.render(T);for(let Dt=0,Ot=bt.length;Dt<Ot;Dt++){let Kt=bt[Dt];hc(A,T,Kt,Kt.viewport)}}else gt.length>0&&uc(Rt,gt,T,z),cn&&wt.render(T),hc(A,T,z)}O!==null&&D===0&&(Gt.updateMultisampleRenderTarget(O),Gt.updateRenderTargetMipmap(O)),q&&R.end(w),T.isScene===!0&&T.onAfterRender(w,T,z),xt.resetDefaultState(),k=-1,Z=null,M.pop(),M.length>0?(b=M[M.length-1],Gt.setTextureUnits(b.state.textureUnits),xe===!0&&Q.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,B!==null&&B.renderEnd()};function wo(T,z,J,q){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Rt=z.isArrayCamera?Ie:$t;if(!T.frustumCulled||T.intersectsFrustum(Rt)){q&&Pe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ue);let gt=rt.update(T),bt=T.material;bt.visible&&A.push(T,gt,bt,J,Pe.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let Rt=z.isArrayCamera?Ie:$t;if(!T.frustumCulled||T.intersectsFrustum(Rt)){let gt=rt.update(T),bt=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pe.copy(T.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Pe.copy(gt.boundingSphere.center)),Pe.applyMatrix4(T.matrixWorld).applyMatrix4(ue)),Array.isArray(bt)){let Dt=gt.groups;for(let Ot=0,Kt=Dt.length;Ot<Kt;Ot++){let Pt=Dt[Ot],Yt=bt[Pt.materialIndex];Yt&&Yt.visible&&A.push(T,gt,Yt,J,Pe.z,Pt,z)}}else bt.visible&&A.push(T,gt,bt,J,Pe.z,null,z)}}}let mt=T.children;for(let Rt=0,gt=mt.length;Rt<gt;Rt++)wo(mt[Rt],z,J,q)}function hc(T,z,J,q){let{opaque:X,transmissive:mt,transparent:Rt}=T;b.setupLightsView(J),xe===!0&&Q.setGlobalState(w.clippingPlanes,J),q&&ft.viewport(tt.copy(q)),X.length>0&&gr(X,z,J),mt.length>0&&gr(mt,z,J),Rt.length>0&&gr(Rt,z,J),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function uc(T,z,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let Pt=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new sn(1,1,{generateMipmaps:!0,type:Pt?Cn:Qe,minFilter:wn,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let mt=b.state.transmissionRenderTarget[q.id],Rt=q.viewport||tt;mt.setSize(Rt.z*w.transmissionResolutionScale,Rt.w*w.transmissionResolutionScale);let gt=w.getRenderTarget(),bt=w.getActiveCubeFace(),Dt=w.getActiveMipmapLevel();w.setRenderTarget(mt),w.getClearColor(V),nt=w.getClearAlpha(),nt<1&&w.setClearColor(16777215,.5),w.clear(),cn&&wt.render(J);let Ot=w.toneMapping;w.toneMapping=Bn;let Kt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),xe===!0&&Q.setGlobalState(w.clippingPlanes,q),gr(T,J,q),Gt.updateMultisampleRenderTarget(mt),Gt.updateRenderTargetMipmap(mt),de.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let Yt=0,ve=z.length;Yt<ve;Yt++){let oe=z[Yt],{object:ae,geometry:Fe,material:Ct,group:We}=oe;if(Ct.side===An&&ae.layers.test(q.layers)){let te=Ct.side;Ct.side=Je,Ct.needsUpdate=!0,dc(ae,J,q,Fe,Ct,We),Ct.side=te,Ct.needsUpdate=!0,Pt=!0}}Pt===!0&&(Gt.updateMultisampleRenderTarget(mt),Gt.updateRenderTargetMipmap(mt))}w.setRenderTarget(gt,bt,Dt),w.setClearColor(V,nt),Kt!==void 0&&(q.viewport=Kt),w.toneMapping=Ot}function gr(T,z,J){let q=z.isScene===!0?z.overrideMaterial:null;for(let X=0,mt=T.length;X<mt;X++){let Rt=T[X],{object:gt,geometry:bt,group:Dt}=Rt,Ot=Rt.material;Ot.allowOverride===!0&&q!==null&&(Ot=q),gt.layers.test(J.layers)&&dc(gt,z,J,bt,Ot,Dt)}}function dc(T,z,J,q,X,mt){B!==null&&X.isNodeMaterial&&B.setObject(T,X),T.onBeforeRender(w,z,J,q,X,mt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(w,z,J,q,T,mt),X.transparent===!0&&X.side===An&&X.forceSinglePass===!1?(X.side=Je,X.needsUpdate=!0,w.renderBufferDirect(J,z,q,X,T,mt),X.side=mi,X.needsUpdate=!0,w.renderBufferDirect(J,z,q,X,T,mt),X.side=An):w.renderBufferDirect(J,z,q,X,T,mt),T.onAfterRender(w,z,J,q,X,mt)}function fc(T){let z=0;for(let J of T)J.texture!==null&&z++;return z}function ys(T,z,J){z.isScene!==!0&&(z=tn);let q=Nt.get(T),X=b.state.lights,mt=b.state.shadowsArray,Rt=X.state.version,gt=et.getParameters(T,X.state,mt,z,J,b.state.lightProbeGridArray),bt=et.getProgramCacheKey(gt),Dt=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let Ot=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=C.get(T.envMap||q.environment,Ot),q.envMapRotation=q.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Dt===void 0&&(T.addEventListener("dispose",qt),Dt=new Map,q.programs=Dt,q.programVariants=new Map);let Kt=Dt.get(bt);if(Kt!==void 0){if(q.currentProgram===Kt&&q.lightsStateVersion===Rt)return mc(T,gt),Kt}else gt.uniforms=et.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,J,gt),T.onBeforeCompile(gt,w),Kt=et.acquireProgram(gt,bt),Dt.set(bt,Kt),q.uniforms=gt.uniforms;let Pt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Pt.clippingPlanes=Q.uniform),mc(T,gt),q.needsLights=Uu(T),q.lightsStateVersion=Rt,q.needsLights&&(Pt.ambientLightColor.value=X.state.ambient,Pt.sunLights.value=X.state.sun,Pt.sunLightShadows.value=X.state.sunShadow,Pt.directionalLights.value=X.state.directional,Pt.directionalLightShadows.value=X.state.directionalShadow,Pt.spotLights.value=X.state.spot,Pt.spotLightShadows.value=X.state.spotShadow,Pt.rectAreaLights.value=X.state.rectArea,Pt.ltc_1.value=X.state.rectAreaLTC1,Pt.ltc_2.value=X.state.rectAreaLTC2,Pt.pointLights.value=X.state.point,Pt.pointLightShadows.value=X.state.pointShadow,Pt.hemisphereLights.value=X.state.hemi,Pt.sunShadowMatrix.value=X.state.sunShadowMatrix,Pt.sunShadowCascade.value=X.state.sunShadowCascade,Pt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Pt.spotLightMatrix.value=X.state.spotLightMatrix,Pt.spotLightMap.value=X.state.spotLightMap,Pt.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=fc(b.state.lightProbeGridArray),q.currentProgram=Kt,q.uniformsList=null,Kt}function Lu(T,z,J,q,X){let mt=Nt.get(T),Rt=mt.currentProgram.id+","+q+","+X,gt=mt.programVariants.get(Rt);return gt===void 0?(gt=ys(T,z,J),mt.programVariants.set(Rt,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=q,mt.toneMapping=X),gt}function pc(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=hs.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function mc(T,z){let J=Nt.get(T);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function Du(T,z,J,q,X){z.isScene!==!0&&(z=tn),Gt.resetTextureUnits();let mt=z.fog,Rt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,gt=O===null?w.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:jt.workingColorSpace,bt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Dt=C.get(q.envMap||Rt,bt),Ot=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Kt=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pt=!!J.morphAttributes.position,Yt=!!J.morphAttributes.normal,ve=!!J.morphAttributes.color,oe=Bn;q.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(oe=w.toneMapping);let ae=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Fe=ae!==void 0?ae.length:0,Ct=Nt.get(q),We=b.state.lights;if(xe===!0&&(ln===!0||T!==Z)){let ce=T===Z&&q.id===k;Q.setState(q,T,ce)}let te=!1,Mi=!1;q.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==We.state.version||X.isBatchedMesh&&Ct.batching===!1||!X.isBatchedMesh&&Ct.batching===!0||X.isBatchedMesh&&Ct.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ct.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ct.instancing===!1||!X.isInstancedMesh&&Ct.instancing===!0||X.isSkinnedMesh&&Ct.skinning===!1||!X.isSkinnedMesh&&Ct.skinning===!0||X.isInstancedMesh&&Ct.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ct.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ct.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ct.instancingMorph===!1&&X.morphTexture!==null||Ct.envMap!==Dt||q.fog===!0&&Ct.fog!==mt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Q.numPlanes||Ct.numIntersection!==Q.numIntersection)||Ct.vertexAlphas!==Ot||Ct.vertexTangents!==Kt||Ct.morphTargets!==Pt||Ct.morphNormals!==Yt||Ct.morphColors!==ve||Ct.morphTargetsCount!==Fe||Ct.numLightProbeGrids!==fc(b.state.lightProbeGridArray)?te=!0:(Ct.outputColorSpace!==gt||Ct.toneMapping!==oe)&&(Mi=!0):(te=!0,Ct.__version=q.version);let Oe=Ct.currentProgram;(te===!0||Mi===!0)&&(Oe=Mi===!0?Lu(q,z,X,gt,oe):ys(q,z,X),B&&q.isNodeMaterial&&B.onUpdateProgram(q,Oe,Ct));let _r=!1,ni=!1,Si=!1,Qt=Oe.getUniforms(),Ce=Ct.uniforms;if(ft.useProgram(Oe.program)&&(_r=!0,ni=!0,Si=!0),q.id!==k&&(k=q.id,ni=!0),_r||Z!==T){ft.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Qt.setValue(G,"projectionMatrix",T.projectionMatrix),Qt.setValue(G,"viewMatrix",T.matrixWorldInverse);let Te=Qt.map.cameraPosition;Te!==void 0&&Te.setValue(G,xn.setFromMatrixPosition(T.matrixWorld)),fe.logarithmicDepthBuffer&&Qt.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Qt.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,ni=!0,Si=!0)}if(Ct.needsLights&&(We.state.sunShadowMap.length>0&&Qt.setValue(G,"sunShadowMap",We.state.sunShadowMap,Gt),We.state.directionalShadowMap.length>0&&Qt.setValue(G,"directionalShadowMap",We.state.directionalShadowMap,Gt),We.state.spotShadowMap.length>0&&Qt.setValue(G,"spotShadowMap",We.state.spotShadowMap,Gt),We.state.pointShadowMap.length>0&&Qt.setValue(G,"pointShadowMap",We.state.pointShadowMap,Gt)),X.isSkinnedMesh){Qt.setOptional(G,X,"bindMatrix"),Qt.setOptional(G,X,"bindMatrixInverse");let ce=X.skeleton;ce&&(ce.boneTexture===null&&ce.computeBoneTexture(),Qt.setValue(G,"boneTexture",ce.boneTexture,Gt))}X.isBatchedMesh&&(Qt.setOptional(G,X,"batchingTexture"),Qt.setValue(G,"batchingTexture",X._matricesTexture,Gt),Qt.setOptional(G,X,"batchingIdTexture"),Qt.setValue(G,"batchingIdTexture",X._indirectTexture,Gt),Qt.setOptional(G,X,"batchingColorTexture"),X._colorsTexture!==null&&Qt.setValue(G,"batchingColorTexture",X._colorsTexture,Gt));let yn=J.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&N.update(X,J,Oe),(ni||Ct.receiveShadow!==X.receiveShadow)&&(Ct.receiveShadow=X.receiveShadow,Qt.setValue(G,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(Ce.envMapIntensity.value=z.environmentIntensity),Ce.dfgLUT!==void 0&&(Ce.dfgLUT.value=hg()),ni){if(Qt.setValue(G,"toneMappingExposure",w.toneMappingExposure),Ct.needsLights&&Nu(Ce,Si),mt&&q.fog===!0&&ut.refreshFogUniforms(Ce,mt),ut.refreshMaterialUniforms(Ce,q,st,ct,b.state.transmissionRenderTarget[T.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let ce=v,Te=0;for(let Ln of b.state.lightProbeGridArray)Ln.texture!==null&&(ce.textures[Te]=Ln.texture,ce.min[Te]=Ln.boundingBox.min,ce.max[Te]=Ln.boundingBox.max,ce.resolution[Te]=Ln.resolution,ce.intensity[Te]=Ln.intensity,Te++);for(let Ln in ce)ce[Ln].length=Te;Ce.probesSH.value=ce.textures,Ce.probesMin.value=ce.min,Ce.probesMax.value=ce.max,Ce.probesResolution.value=ce.resolution,Ce.probesIntensity.value=ce.intensity}hs.upload(G,pc(Ct),Ce,Gt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(hs.upload(G,pc(Ct),Ce,Gt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Qt.setValue(G,"center",X.center),Qt.setValue(G,"modelViewMatrix",X.modelViewMatrix),Qt.setValue(G,"normalMatrix",X.normalMatrix),Qt.setValue(G,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let ce=q.uniformsGroups;for(let Te=0,Ln=ce.length;Te<Ln;Te++){let _c=ce[Te];yt.update(_c,Oe),yt.bind(_c,Oe)}}return Oe}function Nu(T,z){T.ambientLightColor.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Uu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(T,z,J){let q=Nt.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Nt.get(T.texture).__webglTexture=z,Nt.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let J=Nt.get(T);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,J=0){O=T,U=z,D=J;let q=null,X=!1,mt=!1;if(T){let gt=Nt.get(T);if(gt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(G.FRAMEBUFFER,gt.__webglFramebuffer),tt.copy(T.viewport),H.copy(T.scissor),lt=T.scissorTest,ft.viewport(tt),ft.scissor(H),ft.setScissorTest(lt),k=-1;return}else if(gt.__webglFramebuffer===void 0)Gt.setupRenderTarget(T);else if(gt.__hasExternalTextures)Gt.rebindTextures(T,Nt.get(T.texture).__webglTexture,Nt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ot=T.depthTexture;if(gt.__boundDepthTexture!==Ot){if(Ot!==null&&Nt.has(Ot)&&(T.width!==Ot.image.width||T.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(T)}}let bt=T.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(mt=!0);let Dt=Nt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Dt[z])?q=Dt[z][J]:q=Dt[z],X=!0):T.samples>0&&Gt.useMultisampledRTT(T)===!1?q=Nt.get(T).__webglMultisampledFramebuffer:Array.isArray(Dt)?q=Dt[J]:q=Dt,tt.copy(T.viewport),H.copy(T.scissor),lt=T.scissorTest}else tt.copy(Et).multiplyScalar(st).round(),H.copy(Zt).multiplyScalar(st).round(),lt=se;if(J!==0&&(q=L),ft.bindFramebuffer(G.FRAMEBUFFER,q)&&ft.drawBuffers(T,q),ft.viewport(tt),ft.scissor(H),ft.setScissorTest(lt),X){let gt=Nt.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,gt.__webglTexture,J)}else if(mt){let gt=z;for(let bt=0;bt<T.textures.length;bt++){let Dt=Nt.get(T.textures[bt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+bt,Dt.__webglTexture,J,gt)}}else if(T!==null&&J!==0){let gt=Nt.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,gt.__webglTexture,J)}k=-1};function gc(T){let z=Nt.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=fe.textureFormatReadable(T.format),z.__typeReadable=fe.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,J,q,X,mt,Rt,gt=0){if(!(T&&T.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),Array.isArray(bt)&&(bt=bt[0]),bt){let Dt=ft.getBoundFramebuffer(G.READ_FRAMEBUFFER);ft.bindFramebuffer(G.READ_FRAMEBUFFER,bt);try{let Ot=T.textures[gt],Kt=Ot.format,Pt=Ot.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+gt);let Yt=gc(Ot);if(Yt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-q&&J>=0&&J<=T.height-X&&G.readPixels(z,J,q,X,ht.convert(Kt),ht.convert(Pt),mt)}finally{ft.bindFramebuffer(G.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(T,z,J,q,X,mt,Rt,gt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),Array.isArray(bt)&&(bt=bt[0]),bt)if(z>=0&&z<=T.width-q&&J>=0&&J<=T.height-X){let Dt=ft.getBoundFramebuffer(G.READ_FRAMEBUFFER);ft.bindFramebuffer(G.READ_FRAMEBUFFER,bt);let Ot=T.textures[gt],Kt=Ot.format,Pt=Ot.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+gt);let Yt=gc(Ot);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ve),G.bufferData(G.PIXEL_PACK_BUFFER,mt.byteLength,G.STREAM_READ),G.readPixels(z,J,q,X,ht.convert(Kt),ht.convert(Pt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(G.READ_FRAMEBUFFER,Dt);let oe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Th(G,oe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ve),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,mt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ve),G.deleteSync(oe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,J=0){let q=Math.pow(2,-J),X=Math.floor(T.image.width*q),mt=Math.floor(T.image.height*q),Rt=z!==null?z.x:0,gt=z!==null?z.y:0;Gt.setTexture2D(T,0),ft.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,Rt,gt,X,mt),ft.unbindTexture()},this.copyTextureToTexture=function(T,z,J=null,q=null,X=0,mt=0){let Rt,gt,bt,Dt,Ot,Kt,Pt,Yt,ve,oe=T.isCompressedTexture?T.mipmaps[mt]:T.image;if(J!==null)Rt=J.max.x-J.min.x,gt=J.max.y-J.min.y,bt=J.isBox3?J.max.z-J.min.z:1,Dt=J.min.x,Ot=J.min.y,Kt=J.isBox3?J.min.z:0;else{let Qt=Math.pow(2,-X);Rt=Math.floor(T.width*Qt),gt=Math.floor(T.height*Qt),T.isDataArrayTexture?bt=oe.depth:T.isData3DTexture?bt=Math.floor(oe.depth*Qt):bt=1,Dt=0,Ot=0,Kt=0}q!==null?(Pt=q.x,Yt=q.y,ve=q.z):(Pt=0,Yt=0,ve=0);let ae=ht.convert(z.format),Fe=ht.convert(z.type),Ct;z.isData3DTexture?(Gt.setTexture3D(z,0),Ct=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Gt.setTexture2DArray(z,0),Ct=G.TEXTURE_2D_ARRAY):(Gt.setTexture2D(z,0),Ct=G.TEXTURE_2D),ft.activeTexture(G.TEXTURE0),ft.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),ft.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ft.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let We=ft.getParameter(G.UNPACK_ROW_LENGTH),te=ft.getParameter(G.UNPACK_IMAGE_HEIGHT),Mi=ft.getParameter(G.UNPACK_SKIP_PIXELS),Oe=ft.getParameter(G.UNPACK_SKIP_ROWS),_r=ft.getParameter(G.UNPACK_SKIP_IMAGES);ft.pixelStorei(G.UNPACK_ROW_LENGTH,oe.width),ft.pixelStorei(G.UNPACK_IMAGE_HEIGHT,oe.height),ft.pixelStorei(G.UNPACK_SKIP_PIXELS,Dt),ft.pixelStorei(G.UNPACK_SKIP_ROWS,Ot),ft.pixelStorei(G.UNPACK_SKIP_IMAGES,Kt);let ni=T.isDataArrayTexture||T.isData3DTexture,Si=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let Qt=Nt.get(T),Ce=Nt.get(z),yn=Nt.get(Qt.__renderTarget),ce=Nt.get(Ce.__renderTarget);ft.bindFramebuffer(G.READ_FRAMEBUFFER,yn.__webglFramebuffer),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Te=0;Te<bt;Te++)ni&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Nt.get(T).__webglTexture,X,Kt+Te),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Nt.get(z).__webglTexture,mt,ve+Te)),G.blitFramebuffer(Dt,Ot,Dt+Rt,Ot+gt,Pt,Yt,Pt+Rt,Yt+gt,G.DEPTH_BUFFER_BIT,G.NEAREST);ft.bindFramebuffer(G.READ_FRAMEBUFFER,null),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Nt.has(T)){let Qt=Nt.get(T),Ce=Nt.get(z);ft.bindFramebuffer(G.READ_FRAMEBUFFER,F),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,I);for(let yn=0;yn<bt;yn++)ni?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Qt.__webglTexture,X,Kt+yn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Qt.__webglTexture,X),Si?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ce.__webglTexture,mt,ve+yn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ce.__webglTexture,mt),X!==0?G.blitFramebuffer(Dt,Ot,Dt+Rt,Ot+gt,Pt,Yt,Pt+Rt,Yt+gt,G.COLOR_BUFFER_BIT,G.NEAREST):Si?G.copyTexSubImage3D(Ct,mt,Pt,Yt,ve+yn,Dt,Ot,Rt,gt):G.copyTexSubImage2D(Ct,mt,Pt,Yt,Dt,Ot,Rt,gt);ft.bindFramebuffer(G.READ_FRAMEBUFFER,null),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Si?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(Ct,mt,Pt,Yt,ve,Rt,gt,bt,ae,Fe,oe.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(Ct,mt,Pt,Yt,ve,oe.width,oe.height,bt,ae,oe.data):G.texSubImage3D(Ct,mt,Pt,Yt,ve,Rt,gt,bt,ae,Fe,oe):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,mt,Pt,Yt,Rt,gt,ae,Fe,oe.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,mt,Pt,Yt,oe.width,oe.height,ae,oe.data):G.texSubImage2D(G.TEXTURE_2D,mt,Pt,Yt,Rt,gt,ae,Fe,oe);ft.pixelStorei(G.UNPACK_ROW_LENGTH,We),ft.pixelStorei(G.UNPACK_IMAGE_HEIGHT,te),ft.pixelStorei(G.UNPACK_SKIP_PIXELS,Mi),ft.pixelStorei(G.UNPACK_SKIP_ROWS,Oe),ft.pixelStorei(G.UNPACK_SKIP_IMAGES,_r),mt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(Ct),ft.unbindTexture()},this.initRenderTarget=function(T){Nt.get(T).__webglFramebuffer===void 0&&Gt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Gt.setTextureCube(T,0):T.isData3DTexture?Gt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Gt.setTexture2DArray(T,0):Gt.setTexture2D(T,0),ft.unbindTexture()},this.resetState=function(){U=0,D=0,O=null,ft.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var ug=new Set(["position","normal","uv"]);function $l(i,t,e=null){let n=Object.entries(i.attributes).filter(([,u])=>!u.isInstancedBufferAttribute),s=i.attributes.position,r=i.attributes.normal,a=i.index?i.index.array:null,o=n.filter(([u])=>!ug.has(u)&&(!e||e[u])),l=new Map,c=new Uint32Array(s.count),h=[],f=[],d=(u,x,S)=>S===0?u.getX(x):S===1?u.getY(x):S===2?u.getZ(x):u.getW(x);for(let u=0;u<s.count;u++){let x=Math.round(s.getX(u)/t)+","+Math.round(s.getY(u)/t)+","+Math.round(s.getZ(u)/t);for(let[A,b]of o)for(let _=0;_<b.itemSize;_++)(!e||e[A].includes(_))&&(x+=","+Math.round(d(b,u,_)*50));let S=l.get(x);S===void 0&&(S=f.length,l.set(x,S),f.push(u),h.push([0,0,0,0,0,0,0])),c[u]=S;let v=h[S];v[0]+=s.getX(u),v[1]+=s.getY(u),v[2]+=s.getZ(u),r&&(v[3]+=r.getX(u),v[4]+=r.getY(u),v[5]+=r.getZ(u)),v[6]++}let m=[],g=new Set,y=a?a.length:s.count;for(let u=0;u<y;u+=3){let x=c[a?a[u]:u],S=c[a?a[u+1]:u+1],v=c[a?a[u+2]:u+2];if(x===S||S===v||x===v)continue;let A=[x,S,v].sort((b,_)=>b-_).join();g.has(A)||(g.add(A),m.push(x,S,v))}let p=new Ze;for(let[u,x]of n)if(u==="position"||u==="normal"){let S=new Float32Array(f.length*3);h.forEach((v,A)=>{if(u==="position")S.set([v[0]/v[6],v[1]/v[6],v[2]/v[6]],A*3);else{let b=Math.hypot(v[3],v[4],v[5]);S.set(b>.001?[v[3]/b,v[4]/b,v[5]/b]:[0,1,0],A*3)}}),p.setAttribute(u,new pe(S,3))}else if(x.isInterleavedBufferAttribute){let S=new Float32Array(f.length*x.itemSize);f.forEach((v,A)=>{for(let b=0;b<x.itemSize;b++)S[A*x.itemSize+b]=d(x,v,b)}),p.setAttribute(u,new pe(S,x.itemSize))}else{let S=new x.array.constructor(f.length*x.itemSize);f.forEach((v,A)=>{for(let b=0;b<x.itemSize;b++)S[A*x.itemSize+b]=x.array[v*x.itemSize+b]}),p.setAttribute(u,new pe(S,x.itemSize,x.normalized))}return p.setIndex(m),i.boundingSphere?p.boundingSphere=i.boundingSphere.clone():p.computeBoundingSphere(),p}var _n=!!window.__tv&&!/[?&]full/.test(location.search)&&(/[?&]lite/.test(location.search)||/Tizen|SMART-TV|SmartTV|Web0S|\bTV\b/i.test(navigator.userAgent)||(()=>{try{return localStorage.getItem("perigee.lite")==="1"}catch{return!1}})()),Kl={},dg=i=>window.PERIGEE_TEX&&window.PERIGEE_TEX[i]||"tex/"+i+".jpg";function cu(i){return Kl[i]?Kl[i]:Kl[i]=new Promise(t=>{let e=new Image,n=s=>{let r=new Ae(s);r.wrapS=r.wrapT=oi,r.anisotropy=_n?2:8,r.colorSpace=i.endsWith("_c")?Le:Pn,r.minFilter=wn,r.needsUpdate=!0,r.userData.keep=!0,t(r)};e.onload=()=>n(e),e.onerror=()=>{let s=document.createElement("canvas");s.width=s.height=4;let r=s.getContext("2d");r.fillStyle=i.endsWith("_n")?"rgb(128,128,255)":"#887766",r.fillRect(0,0,4,4),n(s)},e.src=dg(i)})}var Fi=10,ps=5.5,Mo=2.9,hr=.07,So=1.9,Ge=[0,.58,.77,.96],fg=24,be=(i,t)=>({k:i,c:t}),ur=i=>(i+.5)/fg,Oi=[18,23],Ue=be(0),Tt=be(0,0),ye=be(0,1),pu=be(0,2),$=be(2,3),_t=be(1,4),re=be(1,5),At=be(1,6),Ve=be(3,7),hu=be(4,8),_e=be(8,9),He=be(7,10),jl=be(7,11),Ql=be(7,12),uu=be(7,13),du=be(8,14),hv=be(8,15),uv=be(8,16),It=be(6,17),Ne=be(5,18),xi=i=>Math.round(i*1e5)/1e5,vi=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],lr=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],mu=i=>Math.hypot(i[0],i[1],i[2]),cr=i=>{let t=mu(i)||1;return[i[0]/t,i[1]/t,i[2]/t]},Ui=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),pg=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2];function yo(i){let t=i.length,e=i[0].length,n=i.map(o=>o[0]),s=[];for(let o=1;o<e;o++){let l=[],c=[];for(let h=0;h<t-1;h++)l.push((i[h+1][o]-i[h][o])/(n[h+1]-n[h]));for(let h=0;h<t;h++)c.push(h===0?l[0]:h===t-1?l[t-2]:l[h-1]*l[h]<=0?0:(l[h-1]+l[h])/2);for(let h=0;h<t-1;h++){if(!l[h]){c[h]=c[h+1]=0;continue}let f=c[h]/l[h],d=c[h+1]/l[h],m=f*f+d*d;if(m>9){let g=3/Math.sqrt(m);c[h]=g*f*l[h],c[h+1]=g*d*l[h]}}s.push(c)}let r=NaN,a=null;return o=>{if(o===r)return a;let l=0;for(;l<t-2&&o>n[l+1];)l++;let c=n[l+1]-n[l],h=Math.max(0,Math.min(1,(o-n[l])/c)),f=h*h,d=f*h,m=2*d-3*f+1,g=d-2*f+h,y=1-m,p=d-f,u=[o];for(let x=1;x<e;x++)u.push(m*i[l][x]+g*c*s[x-1][l]+y*i[l+1][x]+p*c*s[x-1][l+1]);return r=o,a=u}}function tc(i,t=[0,0,0,1,1,0]){let e=yo(i),n=Array.from({length:6},()=>[0,0]);return(s,r)=>{let a=e(s),o=r>1?2-r:r<0?-r:r,l=r>1||r<0?-1:1;n[0][1]=a[1];for(let A=0;A<4;A++)n[A+1][0]=a[2+A*2],n[A+1][1]=a[3+A*2];n[5][1]=a[10];let c=Math.min(4,Math.floor(o*5)),h=o*5-c,f=n[c],d=n[c+1],m=(A,b)=>A===0?b?0:(t[0],n[1][0]):A===5?b||t[5]?0:-n[4][0]:(n[A+1][b]-n[A-1][b])/2,g=h*h,y=g*h,p=2*y-3*g+1,u=y-2*g+h,x=1-p,S=y-g,v=[0,0];for(let A=0;A<2;A++){let b=d[A]-f[A];v[A]=p*f[A]+u*(t[c]?b:m(c,A))+x*d[A]+S*(t[c+1]?b:m(c+1,A))}return[v[0]*l,v[1]]}}function fu(i){let t=yo(i.map(e=>[e[0],e[1],e[2],e[3],e[4]||0,e[5]||0,e[6]||2.4]));return(e,n)=>{let s=t(e),r=n*6.2831853,a=Math.cos(r),o=Math.sin(r),l=2/s[6];return[s[5]+Math.sign(a)*Math.abs(a)**l*s[1],s[4]+Math.sign(o)*Math.abs(o)**l*(o>0?s[2]:s[3])]}}var ms=class i{constructor(t,e){this.q=t,this.p=[],this.n=[],this.t=[],this.a=[],this.i=[],this.sx=1,this.j=0,this.joints=[],this.M=null,this.sh=[0,0],this.eng=[],this.g=e&&t>1?new i(t):null}seg(t,e=3){return Math.max(e,Math.round(t*[.36,.55,1,1.45][this.q]))}both(t){for(let e of[1,-1])this.sx=e,t(e);this.sx=1}at(t,e,n,s,r,a,o,l=1){let c=this.M,h=new le().makeRotationFromEuler(new mn(s,r,a));l!==1&&h.scale(new Y(l,l,l)),h.setPosition(t,e,n),this.M=c?c.clone().multiply(h):h,o(),this.M=c}put(t){let[e,n,s]=t;if(this.M){let r=this.M.elements;[e,n,s]=[r[0]*e+r[4]*n+r[8]*s+r[12],r[1]*e+r[5]*n+r[9]*s+r[13],r[2]*e+r[6]*n+r[10]*s+r[14]]}return[e*this.sx,n,s]}apart(t,e=-2.35){this.sh=[1.22,e],t(),this.sh=[0,0]}joint(t,e,n,s){if(this.q<1&&!_n||this.joints.length>19){s();return}let r=cr(e),a=this.put(t);this.joints.push({p:a,a:[r[0],r[1]*this.sx,r[2]*this.sx],d:n+(this.sx>0?"R":"L")}),this.j=this.joints.length,s(),this.j=0}grid(t,e){let n=t.map(u=>u.map(x=>this.put(x))),s=n.length,r=n[0].length,a=e.closed?r:r-1,o=[],l=e.cr||.82;for(let u=0;u<s-1;u++)for(let x=0;x<a;x++){let S=(x+1)%r,v=n[u][x],A=n[u][S],b=n[u+1][S],_=n[u+1][x],M=lr(vi(b,v),vi(_,A)),R=mu(M);o.push(R>1e-9?[M[0]/R,M[1]/R,M[2]/R,R]:null)}let c=0;for(let u=0;u<s-1&&(e.all||Math.abs(c)<1e-7);u++){let x=0,S=0,v=0;for(let b of[n[u],n[u+1]])for(let _ of b)x+=_[0],S+=_[1],v+=_[2];let A=r*2;x/=A,S/=A,v/=A;for(let b=0;b<a;b++){let _=o[u*a+b],M=n[u][b],R=n[u+1][(b+1)%r];_&&(c+=e.up?pg(_,[e.up[0]*this.sx,e.up[1],e.up[2]])*_[3]:(_[0]*((M[0]+R[0])/2-x)+_[1]*((M[1]+R[1])/2-S)+_[2]*((M[2]+R[2])/2-v))*_[3])}}let h=(c<0?-1:1)*(e.inside?-1:1);if(h<0)for(let u of o)u&&(u[0]=-u[0],u[1]=-u[1],u[2]=-u[2]);let f=[];for(let u=0;u<a;u++){if(e.proj===0){f.push(0);continue}let x=0,S=0,v=0;for(let A=0;A<s-1;A++){let b=o[A*a+u];b&&(x+=Math.abs(b[1])*b[3],b[0]>0?S+=b[0]*b[3]:v-=b[0]*b[3])}f.push(e.proj===void 0&&x>=(S+v)*.95?0:S>v?1:2)}let d=new Array(s*r),m=this.g,g=this.sh,y=[0,0,0,0],p=e.lit===void 0?1:e.lit;for(let u=0;u<s-1;u++)for(let x=0;x<a;x++){let S=o[u*a+x];if(!S)continue;let v=typeof e.m=="function"?e.m(u,x):e.m;if(!v)continue;let A=v===hu&&m?m:this,b=S[0],_=S[1],M=S[2],R=f[x];for(let w=0;w<4;w++){let P=u+(w>1?1:0),B=w===1||w===2?x+1===r?0:x+1:x,L=0,F=0,I=0;for(let k=P-1;k<=P;k++)if(!(k<0||k>=s-1))for(let Z=B-1;Z<=B;Z++){let tt=Z;if(tt<0||tt>=a){if(!e.closed)continue;tt=tt<0?r-1:0}let H=o[k*a+tt];if(!H)continue;let lt=H[0],V=H[1],nt=H[2],it=H[3];lt*b+V*_+nt*M<l||(L+=lt*it,F+=V*it,I+=nt*it)}let U=Math.sqrt(L*L+F*F+I*I);U||(L=b,F=_,I=M,U=1),L/=U,F/=U,I/=U;let D=P*r+B,O=d[D];for(;O&&!(O.B===A&&O.mt===v&&O.pr===R&&O.x*L+O.y*F+O.z*I>.9996);)O=O.nx;if(!O){let k=n[P][B];O=d[D]={B:A,mt:v,pr:R,x:L,y:F,z:I,id:A.p.length/3,nx:d[D]},A.p.push(k[0],k[1],k[2]),A.n.push(L,F,I),v.c===void 0?R?A.t.push((k[2]+g[1]+ps)/Fi,1-(Ge[R>1?2:1]+(So-Math.max(-.75,Math.min(1.86,k[1]+g[0])))*hr)):A.t.push((k[2]+ps)/Fi,1-(Mo-k[0])/Fi):A.t.push(ur(v.k===5?Oi[0]+(Oi[1]-Oi[0])*Math.max(0,Math.min(1,e.heat?e.heat(P,B):.4)):v.c),.02),A.a.push(v.k,e.ao===void 0?1:typeof e.ao=="function"?e.ao(P,B):e.ao,p,this.j)}y[w]=O.id}h>0?A.i.push(y[0],y[1],y[2],y[0],y[2],y[3]):A.i.push(y[0],y[2],y[1],y[0],y[3],y[2])}}skin(t){let e=t.wall||.016,n=this.q<1,s=t.sym?2:1,r=new Set(t.z.map(xi)),a=new Set(t.s.map(M=>xi(t.closed===!1?M:(M+s)%s))),o=M=>t.closed===!1?M:(M%s+s)%s,l=[];for(let M of t.cuts||[])M.q>this.q||(l.push(M),t.sym&&!M.one&&!(M.s[0]<0||M.s[0]<1&&M.s[1]>1)&&l.push({...M,s:[2-M.s[1],2-M.s[0]]}));let c=M=>Math.min(t.ws||.012,(M.s[1]-M.s[0])*.2);for(let M of l){let R=n||!M.d?0:e;for(let w of R?[M.z[0],M.z[0]+R,M.z[1]-R,M.z[1]]:M.z)r.add(xi(w));for(let w of R?[M.s[0],M.s[0]+c(M),M.s[1]-c(M),M.s[1]]:M.s)a.add(xi(o(w)));if(M.n&&!n){let w=(M.z[1]-M.z[0]-2*e)/M.n;for(let P=1;P<M.n;P++)r.add(xi(M.z[0]+e+P*w-w*.12)),r.add(xi(M.z[0]+e+P*w))}}let h=[...r].sort((M,R)=>M-R).filter((M,R,w)=>!R||M-w[R-1]>2e-4),f=[...a].sort((M,R)=>M-R).filter((M,R,w)=>!R||M-w[R-1]>2e-4),d=(M,R,w)=>M>=R-1e-4&&M<=w+1e-4,m=(M,R,w)=>{let P=o(M-R.s[0]);return P>=w-1e-4&&P<=R.s[1]-R.s[0]-w+1e-4||w===0&&P>s-1e-4},g=t.rake||(()=>0),y=.001,p=(M,R)=>{let w=M+g(R,M),P=t.at(w,o(R));return[P[0],P[1],w]},u=h.map(M=>f.map(R=>{let w=p(M,R),P=0;if(!n)for(let U of l)U.d&&d(M,U.z[0]+e,U.z[1]-e)&&m(R,U,c(U))&&(P=U.n?U.d*(1-Math.min(1,((M-U.z[0]-e)/(U.z[1]-U.z[0]-2*e)*U.n+.001)%1/.88)*.9):U.d);if(!P)return w;let B=vi(p(M,R+y),p(M,R-y)),L=vi(p(M+y,R),p(M-y,R)),F=cr(lr(B,L)),I=t.at(M,o(R+s/2));return F[0]*(w[0]-I[0])+F[1]*(w[1]-I[1])<0&&(F=[-F[0],-F[1],-F[2]]),t.drop&&(F=[0,1,0]),[w[0]+F[0]*P,w[1]+F[1]*P,w[2]+F[2]*P]})),x=(M,R)=>{let w=(h[M]+h[M+1])/2,P=R<f.length-1?(f[R]+f[R+1])/2:o((f[R]+f[0]+s)/2),B=t.m;for(let L of l)d(w,L.z[0],L.z[1])&&m(P,L,0)&&(B=L.w&&!n&&L.d&&!(d(w,L.z[0]+e,L.z[1]-e)&&m(P,L,c(L)))?L.w:L.m===void 0?B:L.m);return B},S=t.cap||[1,1],v=M=>{let R=[0,0,0];for(let w of M)for(let P=0;P<3;P++)R[P]+=w[P]/M.length;return M.map(()=>R)},A=S[0]?1:0;A&&u.unshift(v(u[0]));let b=h.length-1;if(S[1]==="well"){let M=u[u.length-1],R=v(M)[0],w=(P,B)=>M.map(L=>[R[0]+(L[0]-R[0])*P,R[1]+(L[1]-R[1])*P,L[2]-B]);u.push(w(.93,0),w(.9,.55),v(w(.9,.55)))}else S[1]&&u.push(v(u[u.length-1]));let _=S[1]==="well";this.grid(u,{all:1,closed:t.closed!==!1,m:(M,R)=>M<A?S[0]===1?x(0,R):S[0]:M-A>=b?S[1]===1?x(b-1,R):_?M-A===b?re:$:S[1]:x(M-A,R),proj:t.proj,ao:_?M=>M-A>b+1?.3:1:t.ao,cr:t.cr,up:t.closed===!1?[0,1,0]:void 0,heat:t.heat&&((M,R)=>t.heat(h[Math.max(0,Math.min(b,M-A))],f[R])),lit:t.lit})}rows(t,e){let n=[],s=this.seg(e,1),r=t.map(a=>a[0]);for(let a=0;a<r.length-1;a++)for(let o=0;o<s;o++)n.push(r[a]+(r[a+1]-r[a])*o/s);return n.push(r[r.length-1]),n}cols(t,e=1,n=0){return Array.from({length:t},(s,r)=>n+r/t*e)}hull(t,e={}){let n=this.seg(e.n||5,2),s=[];for(let r=0;r<10;r++)for(let a=0;a<n;a++)s.push((r+a/n)/5);this.skin({m:Ue,...e,at:tc(t,e.crease),z:this.rows(t,e.k||3),s,sym:1})}pod(t,e={}){this.skin({m:Ue,...e,at:fu(t),z:this.rows(t,e.k||3),s:this.cols(this.seg(e.n||28,10))})}turn(t,e,n,s=24,r={}){let a=this.seg(s,8)*(r.petal&&this.q>0?2:1),o=n.map(([l,c],h)=>Array.from({length:a},(f,d)=>{let m=((r.petal&&this.q>0?(d>>1)+(d&1?.8:0):d)+(r.ph||0))/(r.petal&&this.q>0?a/2:a)*6.2831853,g=c;return[t+Math.cos(m)*g*(r.wx||1),e+Math.sin(m)*g*(r.wy||1),l]}));this.grid(o,{closed:1,m:(l,c)=>{let h=n[l+1][2]||r.m||$;return r.petal&&this.q>0&&c&1&&r.gap&&h===Ne?r.gap:h},heat:l=>n[l][3]||0,ao:r.ao||(l=>n[l][4]===void 0?1:n[l][4]),inside:r.inside,up:r.up,lit:r.lit,cr:r.cr})}disc(t,e,n,s,r,a={}){this.turn(t,e,[[n,s],[n+(a.d||0),.001,r]],a.n||18,{up:[0,0,a.up||1],...a})}foil(t,e={}){let n=this.q<1?[0,.06,1]:[0,.045,.1,.55,.93,1],s=e.plate?n.length-1:this.seg(e.n||7,3),r=t.length-1,a=this.seg(e.k||4,1),o=e.plate,l=S=>o?Math.min(1,.25+S*(o>1?24:9),.12+(1-S)*7):Math.max(.03,5.15*(.2969*Math.sqrt(S)-.126*S-.3516*S*S+.2843*S**3-.1036*S**4)),c=e.smooth?yo(t.map(([S,v,A],b)=>[b,...S,...v,A])):null,h=S=>{if(c){let b=c(S);return[[b[1],b[2],b[3]],[b[4],b[5],b[6]],b[7]]}let v=Math.min(r-1,Math.floor(S)),A=S-v;return[Ui(t[v][0],t[v+1][0],A),Ui(t[v][1],t[v+1][1],A),t[v][2]+(t[v+1][2]-t[v][2])*A]},f=S=>{let v=h(Math.max(0,S-.05)),A=h(Math.min(r,S+.05)),b=h(S);return cr(lr(vi(A[0],v[0]),vi(b[1],b[0])))},d=(S,v,A,b)=>{let[_,M,R]=h(S),w=f(S),P=[],B=[];for(let L=0;L<=s;L++){let F=L/s,I=o&&!v?n[L]<=.1?n[L]:.1+(A-.1)*(n[L]-.1)/.9:v+(A-v)*(v?F:(1-Math.cos(F*3.14159))/2),U=Ui(_,M,I),D=R*.5*l(I)*b*(v&&!L?.72:1);P.push([U[0]+w[0]*D,U[1]+w[1]*D,U[2]+w[2]*D]),B.push([U[0]-w[0]*D,U[1]-w[1]*D,U[2]-w[2]*D])}return[...P.reverse(),...B.slice(v?0:1)]},m=(S,v,A)=>{let b=S.map(_=>d(_,0,v(_),1));b.unshift(d(S[0],0,v(S[0]),.01)),b.push(d(S[S.length-1],0,v(S[S.length-1]),.01)),this.grid(b,{all:1,closed:1,m:A,proj:e.proj===void 0?Math.abs(f(r/2)[1])>.62?0:1:e.proj,cr:e.cr||.8})},g=e.flap&&this.q>0?Array.isArray(e.flap)?e.flap:[e.flap]:[],y=new Set;for(let S=0;S<r;S++)for(let v=0;v<=a;v++)y.add(xi(S+v/a));let p=.012*r;for(let S of g)for(let v of[S.a[0],S.a[0]+p,S.a[1]-p,S.a[1]])y.add(xi(v));let u=[...y].sort((S,v)=>S-v),x=e.m||Ue;m(u,S=>{for(let v of g)if(S>=v.a[0]+p-1e-4&&S<=v.a[1]-p+1e-4)return v.c;return 1},x);for(let S of g){let v=S.a[0]+p*2,A=S.a[1]-p*2,b=h(v),_=h(A),M=Ui(b[0],b[1],S.c),R=Ui(_[0],_[1],S.c),w=[0,1,2,3].map(P=>v+(A-v)*P/3);this.joint(Ui(M,R,.5),vi(R,M),S.d,()=>{let P=w.map(B=>d(B,S.c+.018,1,1));P.unshift(d(v,S.c+.018,1,.01)),P.push(d(A,S.c+.018,1,.01)),this.grid(P,{all:1,closed:1,m:S.m||x,proj:e.proj===void 0?Math.abs(f(r/2)[1])>.62?0:1:e.proj,cr:.8})})}}box(t,e,n,s,r,a,o,l=.02,c={}){this.q<1&&(l=0);let h=g=>{let y=s/2-g,p=r/2-g,u=l;return l?[[y,p-u],[y-u,p],[u-y,p],[-y,p-u],[-y,u-p],[u-y,-p],[y-u,-p],[y,u-p]]:[[y,p],[-y,p],[-y,-p],[y,-p]]},f=(g,y)=>h(y).map(p=>[t+p[0],e+p[1],g]),d=g=>h(0).map(()=>[t,e,g]),m=l?[d(n-a/2),f(n-a/2,l),f(n-a/2+l,0),f(n+a/2-l,0),f(n+a/2,l),d(n+a/2)]:[d(n-a/2),f(n-a/2,0),f(n+a/2,0),d(n+a/2)];this.grid(m,{all:1,closed:1,m:o,cr:.9,...c})}pipe(t,e,n=$,s=7,r=4){let a=t.length>2?yo(t.map((m,g)=>[g,...m])):null,o=this.seg(s,4),l=[],c=t.length-1,h=Math.max(1,a?this.seg(r,2):1);for(let m=0;m<=c*h;m++){let g=m/h;if(a){let y=a(g);l.push([y[1],y[2],y[3]])}else l.push(Ui(t[0],t[1],g))}let f=null,d=l.map((m,g)=>{let y=cr(vi(l[Math.min(l.length-1,g+1)],l[Math.max(0,g-1)]));f||(f=Math.abs(y[1])>.9?[1,0,0]:[0,1,0]);let p=cr(lr(y,f)),u=lr(p,y);return f=u,Array.from({length:o},(x,S)=>{let v=S/o*6.2831853,A=Math.cos(v)*e,b=Math.sin(v)*e;return[m[0]+p[0]*A+u[0]*b,m[1]+p[1]*A+u[1]*b,m[2]+p[2]*A+u[2]*b]})});d.unshift(l[0]&&d[0].map(()=>l[0])),d.push(d[1].map(()=>l[l.length-1])),this.grid(d,{all:1,closed:1,m:n})}engine(t,e,n,s,r={}){this.eng.push([t*this.sx,e,n+.2,s*(r.f||.92)]);let a=this.q,o=re,l=r.long||1;if(this.turn(t,e,[[n-1.05*l,s*.7,$],[n-.98*l,s*.98,$],[n-.76,s*1,$],[n-.75,s*1.12,_t],[n-.68,s*1.12,_t],[n-.67,s*1.02,$],[n-.52,s*1.02,Ne,.05],[n-.5,s*1.09,o],[n-.44,s*1.09,o],[n-.43,s*1.03,$]],26),this.turn(t,e,[[n-.45,s*1.05],[n-.3,s*1.08,Ne,.12],[n-.05,s*1.02,Ne,.5],[n+.25,s*.9,Ne,1]],18,{petal:1,gap:a>1?$:0,cr:.95}),this.turn(t,e,[[n+.25,s*.9],[n+.25,s*.84,re],[n+.02,s*.86,Ne,.9,.8],[n-.2,s*.74,Ne,.75,.55],[n-.22,s*.68,$,0,.5],[n-.3,s*.68,It],[n-.32,s*.6,It],[n-.4,s*.56,$,0,.5]],24,{up:[0,0,1],cr:.9}),this.disc(t,e,n-.4,s*.58,It,{d:.02,lit:.75}),a<1)return;this.turn(t,e,[[n-.4,s*.24],[n-.24,s*.2,$,0,.6],[n-.1,s*.02,Ne,.8]],12,{m:$});let c=a>1?9:6;for(let f=0;f<c;f++){let d=f/c*6.283,m=Math.cos(d),g=Math.sin(d),y=s*.035;this.grid([[[t+m*s*.2-g*y,e+g*s*.2+m*y,n-.3],[t+m*s*.2+g*y,e+g*s*.2-m*y,n-.3]],[[t+m*s*.66-g*y,e+g*s*.66+m*y,n-.3],[t+m*s*.66+g*y,e+g*s*.66-m*y,n-.3]]],{m:$,up:[0,0,1],ao:.6})}if(a<2||r.plain)return;let h=a>2?10:7;for(let f=0;f<h;f++){let d=(f+.5)/h*6.283,m=Math.cos(d),g=Math.sin(d);this.pipe([[t+m*s*1.13,e+g*s*1.13,n-.66],[t+m*s*1.13,e+g*s*1.13,n-.24]],.012+s*.02,_t,5)}}intake(t,e,n,s,r,a,o,l={}){let c=this.seg(l.n||26,10),h=(S,v,A=0)=>Array.from({length:c},(b,_)=>{let M=_/c*6.2831853,R=Math.cos(M),w=Math.sin(M),P=2/a;return[t+Math.sign(R)*Math.abs(R)**P*(s+S),e+Math.sign(w)*Math.abs(w)**P*(r+S),v+A*Math.sign(w)*Math.abs(w)**P]}),f=l.lip||.03,d=l.rake||0,m=[h(f,n+f*2.2,d),h(f*.9,n+f*.5,d),h(f*.45,n,d),h(0,n+f*.6,d),h(-f*.3,n+o*.4,d*.5),h(-f*.6,n+o)],g=l.m||_t;this.grid(m,{closed:1,m:S=>S<3?g:$,ao:S=>[1,1,1,.8,.4,.22][S]});let y=Math.min(s,r);if(this.grid([h(-f*.6,n+o),h(-f*.6,n+o).map(()=>[t,e,n+o])],{closed:1,m:_e,up:[0,0,-1],ao:.25}),this.q<1||l.nofan)return;let p=this.q>2?15:this.q>1?11:7,u=n+o-.06,x=Math.hypot(s,r)>y*1.75?y:Math.min(s,r);for(let S=0;S<p;S++){let v=S/p*6.283,A=v+3.6/p,b=Math.cos,_=Math.sin,M=x*.93,R=x*.26;this.grid([[[t+b(v)*R,e+_(v)*R,u],[t+b(A)*R,e+_(A)*R,u+.04]],[[t+b(v+.12)*M,e+_(v+.12)*M,u-.03],[t+b(A+.05)*M,e+_(A+.05)*M,u+.05]]],{m:re,up:[0,0,-1],ao:.45})}this.turn(t,e,[[u-.16,.001],[u-.1,x*.17,_t,0,.6],[u+.02,x*.27,_t,0,.4]],12)}crew(t,e,n=1){if(this.q<2)return;let s=n,r=this;r.at(0,t,e,-.12,0,0,()=>{r.turn(0,0,[[-.128*s,.001],[-.12*s,.05*s,Tt],[-.085*s,.098*s,Tt],[-.02*s,.128*s,Tt],[.05*s,.122*s,Tt],[.11*s,.075*s,Tt],[.13*s,.001,Tt]],18,{wx:.86,wy:1.02}),r.pod([[-.142*s,.05*s,.026*s,.03*s,.012*s,0,3],[-.11*s,.09*s,.04*s,.045*s,.012*s,0,3],[-.03*s,.116*s,.04*s,.04*s,.012*s,0,3]],{m:_e,n:14,k:1}),r.pod([[-.02*s,.018*s,.018*s,.01*s,.13*s],[.12*s,.014*s,.03*s,.03*s,.09*s]],{m:ye,n:8,k:1})}),r.pod([[e-.16*s,.1*s,.07*s,.1*s,t-.27*s],[e-.03*s,.17*s,.09*s,.13*s,t-.22*s],[e+.12*s,.16*s,.09*s,.12*s,t-.17*s]],{m:du,n:14,k:2}),r.both(()=>{r.pipe([[.15*s,t-.17*s,e+.03*s],[.19*s,t-.3*s,e-.16*s],[.1*s,t-.25*s,e-.36*s]],.042*s,du,7),r.box(.1*s,t-.25*s,e-.38*s,.05*s,.07*s,.05*s,_e,.01),r.box(.06*s,t-.17*s,e-.02*s,.028*s,.03*s,.24*s,ye,.004)}),r.box(0,t-.02*s,e+.17*s,.24*s,.26*s,.07*s,_e,.02),r.box(0,t-.2*s,e+.15*s,.4*s,.3*s,.08*s,$,.02),r.box(0,t-.25*s,e-.4*s,.24*s,.05*s,.03*s,$,.01),r.box(0,t-.2*s,e-.52*s,.36*s,.12*s,.1*s,_e,.02);for(let[a,o,l]of[[-.1,.075,uu],[0,.09,uu],[.1,.075,jl]])r.grid([[[(a-o/2)*s,t-.165*s,e-.467*s],[(a+o/2)*s,t-.165*s,e-.467*s]],[[(a-o/2)*s,t-.235*s,e-.467*s],[(a+o/2)*s,t-.235*s,e-.467*s]]],{m:l,up:[0,0,1],lit:.4})}canopy(t,e,n={}){let s=t[0][0],r=t[t.length-1][0],a=n.m||Ve,o=n.w||.045,l=[{z:[s,r],s:[-.045,.012],d:0,m:a},{z:[s,r],s:[.488,.545],d:0,m:a},{z:[s,s+o],s:[-.045,.545],d:0,m:a},{z:[r-o*1.4,r],s:[-.045,.545],d:0,m:a}];for(let h of e)l.push({z:[h-o/2,h+o/2],s:[-.045,.545],d:.011,m:a});n.spine&&l.push({z:[s,r],s:[.25-.012,.25+.012],d:.009,m:a});let c=this.seg(18,8);this.skin({at:fu(t),z:this.rows(t,5),s:Array.from({length:c+1},(h,f)=>-.045+.59*f/c),closed:!1,cap:[0,0],m:hu,cuts:l,wall:.008,ws:.004})}lift(t,e,n,s,r){this.at(t,e,n,Math.PI/2,0,0,()=>{this.turn(0,0,[[-.05,s*1.12],[.03,s*1.12,$],[.05,s,_t],[.02,s*.86,_t],[-.01,s*.84,It],[-.01,s*.62,It],[.025,s*.58,$],[.03,s*.2,$],[.045,.001,$]],20,{wy:r||1,up:void 0,lit:.55})})}lamp(t,e,n,s,r=.035){this.box(t,e,n,r,r*.7,r*1.8,s,r*.2)}shade(){let e=11.76470588235294,n=100,s=72,r=156,a=-4.25,o=-2.5,l=-7.4,c=n*s,h=new Uint8Array(c*r),f=this.p,d=this.i;for(let x=0;x<d.length;x+=3){let S=d[x]*3,v=d[x+1]*3,A=d[x+2]*3,b=(f[S]-a)*e,_=(f[S+1]-o)*e,M=(f[S+2]-l)*e,R=(f[v]-f[S])*e,w=(f[v+1]-f[S+1])*e,P=(f[v+2]-f[S+2])*e,B=(f[A]-f[S])*e,L=(f[A+1]-f[S+1])*e,F=(f[A+2]-f[S+2])*e,I=Math.max(1,Math.ceil(Math.sqrt(Math.max(R*R+w*w+P*P,B*B+L*L+F*F))*1.25)),U=1/I;for(let D=0;D<=I;D++)for(let O=0;O<=I-D;O++){let k=D*U,Z=O*U;h[(b+R*k+B*Z|0)+n*(_+w*k+L*Z|0)+c*(M+P*k+F*Z|0)]=1}}let m=[6,8,11,14][this.q],g=new Float32Array(m*3),y=[1.41,2.6,4.2,6.6,9.9,14.1],p=y.map(x=>1-x*.085/1.5),u=this.q>1?6:5;for(let x=0;x<m;x++){let S=.36+.62*(x+.5)/m,v=Math.sqrt(1-S*S),A=x*2.39996;g[x*3]=Math.cos(A)*v,g[x*3+1]=Math.sin(A)*v,g[x*3+2]=S}for(let x of this.g?[this,this.g]:[this]){let S=x.p,v=x.n,A=x.a,b=S.length/3;for(let _=0;_<b;_++){let M=_*3,R=v[M],w=v[M+1],P=v[M+2],B,L,F;if(w<.9&&w>-.9){let H=1/Math.sqrt(R*R+P*P);B=-P*H,L=0,F=R*H}else{let H=1/Math.sqrt(w*w+P*P);B=0,L=P*H,F=-w*H}let I=w*F-P*L,U=P*B-R*F,D=R*L-w*B,O=(S[M]+R*.12-a)*e,k=(S[M+1]+w*.12-o)*e,Z=(S[M+2]+P*.12-l)*e,tt=0;for(let H=0;H<m;H++){let lt=g[H*3],V=g[H*3+1],nt=g[H*3+2],it=B*lt+I*V+R*nt,ct=L*lt+U*V+w*nt,st=F*lt+D*V+P*nt;for(let vt=0;vt<u;vt++){let Vt=y[vt];if(h[(O+it*Vt|0)+n*(k+ct*Vt|0)+c*(Z+st*Vt|0)]){tt+=p[vt];break}}}A[_*4+1]*=1-.92*Math.min(1,tt/m*1.25)}}}geometry(){let t=new Ze,e=this.p.length/3,n=new Int16Array(e*4),s=new Uint8Array(e*4);for(let r=0;r<e;r++){for(let a=0;a<3;a++)n[r*4+a]=Math.round(this.n[r*3+a]*32767);s[r*4]=this.a[r*4],s[r*4+1]=Math.round(Math.max(0,Math.min(1,this.a[r*4+1]))*255),s[r*4+2]=Math.round(this.a[r*4+2]*255),s[r*4+3]=this.a[r*4+3]}return t.setAttribute("position",new pe(new Float32Array(this.p),3)),t.setAttribute("normal",new pe(n,4,!0)),t.setAttribute("uv",new pe(new Float32Array(this.t),2)),t.setAttribute("mt",new pe(s,4,!1)),t.setIndex(e>65535?new pe(new Uint32Array(this.i),1):new pe(new Uint16Array(this.i),1)),t.computeBoundingSphere(),t}};var Ke=6.2831853,me=Math.cos,ie=Math.sin,dr=[0,2],ec=(i,t,e,n,s,r=0)=>i.map(a=>[a[0]*t+e,a[1]*s+r,a[2]*n,a[3]*s+r,a[4]*n,a[5]*s+r,a[6]*n,a[7]*s+r,a[8]*n,a[9]*s+r,a[10]*s+r]),$e=(i,t,e,n,s,r,a=Tt,o={})=>{let l=i.seg(o.n||44,12),c=i.seg(o.k||10,4);i.grid(Array.from({length:l+1},(h,f)=>{let d=(o.a0||0)+f/l*(o.arc||Ke);return Array.from({length:c},(m,g)=>{let y=g/c*Ke,p=s+me(y)*r;return[t+me(d)*p*(o.wx||1),e+ie(d)*p*(o.wy||1),n+ie(y)*(o.d||r)]})}),{closed:1,all:1,m:a,lit:o.lit,ao:o.ao})},on=(i,t,e,n,s,r,a={})=>i.turn(t,e,Array.from({length:9},(o,l)=>{let c=l/8*Math.PI;return[n-me(c)*s*(a.l||1),Math.max(.001,ie(c)*s),r]}),a.n||20,{lit:a.lit,up:a.up}),zi=(i,t,e,n,s=Ue,r={})=>{let a=t.reduce((f,d)=>f+d[0],0)/t.length,o=t.reduce((f,d)=>f+d[1],0)/t.length,l=(f,d)=>t.map(([m,g,y=0])=>[a+(m-a)*f,e+y+d,o+(g-o)*f]),c=(f,d=0)=>t.map(()=>[a,e+f+d,o]),h=t.reduce((f,d)=>f+(d[2]||0),0)/t.length;i.grid([c(n/2+(r.dome||0),h),l(.9,n/2),l(1,0),l(.9,-n/2),c(-n/2,h)],{all:1,closed:1,m:f=>f===1&&r.edge?r.edge:f>2?r.under||$:s,cr:.9,lit:r.lit})},gu=i=>({hornet:t=>{i.body(t,ec(i.NEEDLE,.66,-.25,.92,.98,.04),{can:[[-1.42,.04,.02],[-1.15,.18,.14],[-.7,.28,.26],[-.2,.31,.32],[.25,.27,.3],[.55,.2,.22]],hoops:[-.72,.12],crew:[.62,-.18],cuts:[{z:[-3.15,1.75],s:[.62,1.38],d:0,m:Ve},{z:[-2.3,-1.7],s:[-.22,.22],d:.012},{z:[.7,1.3],s:[.3,.52],d:-.05,n:6,m:$},{z:[-1.2,-.5],s:[.4,.56],d:.012,q:1}]}),t.both(()=>{t.at(.2,-0,-2.5,0,.25,0,()=>{on(t,0,0,0,.17,It,{l:1.5,lit:.32,n:6}),$e(t,0,0,.06,.165,.03,$,{n:24})}),t.foil([[[.1,-.15,-3],[.24,-.15,-2.6],.07],[[.36,-.2,-3.5],[.44,-.2,-3.2],.06],[[.2,-.22,-4],[.24,-.22,-3.9],.03]],{m:Tt,k:3,smooth:1}),t.q>0&&t.pipe([[.1,.12,-2.55],[.34,.42,-3.1],[.5,.44,-3.7]],.014,$,5)});let e=7;for(let n=0;n<e;n++){let s=1.55+n*.3,r=.44*(1-(n/e)**1.8*.72),a=.44*(1-((n+1)/e)**1.8*.72);t.turn(0,.14,[[s-.02,r*.8],[s,r*1.04,n&1?$:ye],[s+.12,r*1.08,n&1?$:Ue],[s+.27,a*1.03,n&1?$:Ue],[s+.3,a*.8,It]],26,{wx:1.1,lit:.6})}t.turn(0,.14,[[3.6,.13],[3.7,.1,_t],[3.9,.045,_t],[4.32,.012,re],[4.36,.001,It]],14,{lit:1}),t.both(()=>{t.pod([[-.85,.05,.05,.05,-.05,1.22],[-.6,.17,.16,.15,-.05,1.22,2.6],[.2,.26,.25,.22,-.05,1.22,2.8],[1.6,.27,.26,.23,-.04,1.22,2.8],[2.5,.22,.2,.2,-.03,1.22,2.5]],{cap:[1,"well"],cuts:[{z:[-.85,-.55],s:[0,1],d:0,m:$,one:1},{z:[.3,.55],s:[0,1],d:0,m:$,one:1},{z:[.8,1.05],s:[0,1],d:0,m:$,one:1},{z:[1.3,1.55],s:[0,1],d:0,m:$,one:1},{z:[-.35,.15],s:[.3,.45],d:-.04,n:5,m:$,q:1},{z:[1.75,2.3],s:[.18,.32],d:-.04,n:5,m:$,q:1}]}),t.joint([.5,.2,.8],[0,0,1],"wvA",()=>{t.foil([[[.4,.2,-.35],[.5,.22,1.5],.16],[[1.4,.48,.15],[1.45,.5,1.65],.1],[[2.62,.98,.95],[2.66,1,1.8],.035]],{k:5,flap:{a:[.4,1.8],c:.74,d:"el"}});for(let n of t.q>1?[.75,1.1,1.5,1.95]:[])t.pipe([[n,.33+(n-.7)*.31,0+(n-.6)*.42],[n+.1,.36+(n-.7)*.32,1.35+(n-.7)*.12]],.013,$,5);t.pod([[.55,.02,.02,.02,1,2.66],[.8,.055,.05,.05,1,2.66],[1.9,.05,.05,.05,1,2.66],[2.15,.02,.02,.02,1,2.66]],{m:$,n:12,k:2}),i.nav(t,2.66,1.06,1.3)}),t.joint([.5,-.12,.8],[0,0,1],"wvB",()=>{t.foil([[[.4,-.1,.05],[.5,-.1,1.55],.14],[[2.25,-.58,1.1],[2.28,-.58,1.72],.035]],{m:Tt,k:4,flap:{a:[.25,.9],c:.72,d:"el"}})}),t.foil([[[1.24,.16,1.5],[1.24,.16,2.6],.09],[[1.42,.86,2.5],[1.44,.87,3.05],.035]],{k:3,flap:{a:[.14,.88],c:.7,d:"rud"}}),t.q>1&&(t.pipe([[1,.1,.4],[.95,.16,1.2],[1.05,.14,2.2]],.024,At,7),t.pipe([[.36,.34,.75],[.44,.4,1.15],[.36,.34,1.6]],.022,_t,6),t.box(1.22,.23,-.1,.12,.05,.22,$,.014)),t.q>0&&t.lift(1.22,-.26,.6,.16,1.6),t.engine(1.22,-.03,2.78,.23)}),t.q>0&&(t.lift(0,-.28,-.9,.18,1.5),t.foil([[[0,.52,.55],[0,.55,1.5],.07],[[0,.95,1.2],[0,.95,1.65],.02]],{m:ye,k:2})),t.lamp(0,.98,1.55,He)},manta:t=>{let e=[[-2.5,-.04,.12,-.045,.26,-.06,.32,-.1,.2,-.14,-.15],[-2,.08,.24,.07,.42,.02,.5,-.07,.36,-.16,-.18],[-1.1,.26,.3,.24,.54,.13,.68,-.03,.5,-.2,-.23],[0,.4,.32,.37,.6,.2,.78,0,.58,-.22,-.26],[1.2,.38,.3,.35,.56,.2,.72,.01,.52,-.2,-.24],[2.3,.24,.22,.22,.4,.13,.5,.02,.36,-.13,-.16],[2.9,.14,.14,.13,.24,.08,.3,.02,.22,-.06,-.08]];if(i.body(t,e,{e:2.6,can:[[-1.5,.06,.02],[-1.15,.22,.11],[-.55,.34,.2],[.05,.36,.24],[.6,.3,.2],[1,.18,.1]],hoops:[-.55,.5],frame:{spine:1},crew:[.5,-.05,.92],deep:.32,cuts:[{z:[-2.5,2.9],s:[.64,1.36],d:0,m:Ve},{z:[1.2,1.9],s:[-.2,.2],d:-.04,n:7,m:$}]}),t.both(()=>{t.foil([[[.34,-.06,-2.35],[.46,-.04,-1.75],.12],[[.62,-.1,-3],[.74,-.08,-2.55],.09],[[.5,-.14,-3.55],[.58,-.13,-3.35],.04]],{smooth:1,k:4,m:Tt}),on(t,.42,.04,-1.98,.075,It,{lit:.6,n:10});let n=(s,r,a,o,l)=>t.foil([s,r].map(([c,h,f,d],m)=>[[c,h,f],[c+.04,h+.02,d],m?o:a]),l);t.foil([[[.45,.04,-1.75],[.5,.05,2.2],.34],[[1.1,.06,-.95],[1.14,.08,1.95],.2]],{k:5,n:10}),t.joint([1.1,.07,.5],[0,.02,1],"wvA",()=>{if(t.foil([[[1.12,.06,-.93],[1.16,.08,1.95],.19],[[1.6,.1,-.35],[1.66,.12,1.8],.13],[[2.1,.16,.4],[2.16,.18,1.75],.07],[[2.5,.26,1.1],[2.56,.28,1.85],.045],[[2.78,.42,1.75],[2.8,.43,2.1],.02]],{k:4,n:9,smooth:1,flap:{a:[.2,1.7],c:.82,d:"el",m:Tt}}),t.q>0)for(let s=0;s<6;s++){let r=1.25+s*.2,a=-.55+s*.27;t.box(r,.145+s*.008-(s>3?.012:0),a+.38,.03,.02,.5-s*.05,It,.006,{lit:.55})}i.nav(t,2.62,.33,1.4)});for(let s=0;s<(t.q>0?6:3);s++){let r=-.9+s*.27;t.foil([[[.52+s*.012,.15,r],[.5+s*.012,.13,r+.2],.02],[[.86+s*.01,.13,r+.18],[.85+s*.01,.1,r+.36],.015]],{m:s&1?Tt:$,k:2,n:5}),t.q>1&&t.box(.69+s*.01,.125,r+.3,.26,.012,.02,It,.003,{lit:.7})}t.pod([[.6,.02,.02,.02,.1,.62],[.95,.17,.12,.13,.08,.62,2.8],[2.2,.2,.15,.15,.05,.62,2.8],[2.6,.17,.13,.14,.04,.62]],{cap:[1,"well"],n:20,cuts:[{z:[1.2,1.9],s:[.16,.34],d:-.035,n:7,m:$}]}),t.q>1&&t.intake(.62,.17,.75,.13,.05,2.4,.3,{lip:.018,n:16,nofan:1,m:Ve}),t.foil([[[.62,.18,1.7],[.62,.16,2.6],.07],[[.86,.62,2.55],[.88,.62,2.95],.025]],{m:Tt,k:3,flap:{a:[.15,.88],c:.68,d:"rud"}}),t.q>0&&t.lift(1,-.12,.6,.2,1.8),t.engine(.62,.05,2.86,.19)}),t.joint([0,.04,2.9],[0,1,0],"tail",()=>{let n=t.q>0?9:4;for(let s=0;s<n;s++){let r=2.85+s*.155*(9/n),a=.115*(1-s/n*.72);t.turn(0,.04+s*.012,[[r,a*.6],[r+.03,a,s%3?$:Tt],[r+.1,a*.92,s%3?$:Tt],[r+.15,a*.5,It]],12,{lit:.7})}t.foil([[[0,.15,4.18],[0,.15,4.42],.03],[[.14,.15,4.36],[.12,.15,4.44],.012]],{m:Tt,k:1})}),t.q>0){t.lift(0,-.25,-.9,.24,1.5);for(let n of[-.12,.12])t.box(n,.02,-2.3,.03,.015,.3,It,.004,{lit:.5})}},vulcan:t=>{let e=[[-4.7,-.12,.03,-.125,.06,-.14,.08,-.17,.06,-.2,-.21],[-4.2,-.05,.08,-.055,.14,-.08,.18,-.14,.13,-.2,-.22],[-3,.04,.12,.035,.2,-.01,.25,-.1,.18,-.22,-.24],[-1.4,.14,.16,.13,.27,.06,.34,-.06,.25,-.24,-.27],[0,.22,.2,.21,.36,.12,.46,-.04,.36,-.26,-.3],[1.1,.24,.24,.23,.42,.14,.54,-.02,.44,-.26,-.3],[1.7,.2,.22,.19,.38,.12,.48,-.02,.38,-.22,-.26]];if(i.body(t,e,{can:[[-2.55,.03,.02],[-2.3,.14,.12],[-1.9,.22,.24],[-1.5,.24,.29],[-1.15,.21,.24],[-.9,.16,.14]],hoops:[-1.95,-1.2],crew:[.42,-1.55,.78],deep:.24,cuts:[{z:[-4.7,-4.3],s:dr,d:0,m:_t,one:1},{z:[-4.3,1.7],s:[.62,1.38],d:0,m:Ve},{z:[-3.7,-2.9],s:[.3,.5],d:-.03,n:5,m:$}]}),t.box(0,.36,.5,.62,.36,1.9,$,.05),t.both(()=>{t.at(.3,.52,.5,0,0,-.62,()=>{if(t.box(.08,.1,0,.36,.34,1.86,_t,.04),t.box(.08,.3,0,.3,.09,1.78,Tt,.03),t.q>0){for(let n=0;n<6;n++)if(t.box(.08,.36,-.74+n*.295,.2,.05,.1,At,.012),t.q>1)for(let s=0;s<4;s++)t.box(.275,-.02+s*.055,-.74+n*.295,.04,.02,.2,re,.004)}})}),t.box(0,.86,.35,.42,.24,1.3,re,.05),t.q>0)for(let n=0;n<9;n++)t.box(0,.99,-.18+n*.13,.4,.035,.05,_t,.008);t.intake(0,1.1,-.42,.24,.13,4,.55,{lip:.035,n:26,m:Tt,rake:.05}),t.box(0,1.1,.14,.5,.26,.42,Tt,.06),t.joint([0,.62,-.62],[0,0,1],"spA",()=>{t.turn(0,.62,[[-.7,.05],[-.69,.2,At],[-.63,.2,At],[-.62,.16,$],[-.56,.16,$]],18,{});for(let n=0;n<5;n++){let s=n/5*Ke;t.box(me(s)*.12,.62+ie(s)*.12,-.705,.045,.045,.03,$,.01)}}),t.turn(0,.3,[[-.66,.05],[-.65,.15,_t],[-.58,.15,_t],[-.57,.1,$]],16),t.q>0&&t.both(()=>t.pipe([[.17,.62,-.655],[.14,.3,-.62]],.03,_e,6)),t.both(()=>{let n=t.q>0?6:3;for(let s=0;s<n;s++){let r=-.28+s*1.5/n,a=.1*(s&1);t.pipe([[.52,.5,r],[.86,.46,r+.05],[1.12,.62,r+.22],[1.26+a,.98,r+.55]],.072,Ne,9,5),t.at(1.26+a,.98,r+.55,-.82,.3,0,()=>{t.turn(0,0,[[-.02,.07],[.02,.095,re],[.13,.1,Ne,.9],[.13,.07,Ne,1],[.02,.05,It]],12,{lit:.9})})}}),t.turn(0,.2,[[1.62,.3],[1.66,.62,$],[1.8,.7,_t],[1.92,.7,_t],[1.94,.6,$]],34),t.turn(0,.2,[[2.6,.58],[2.62,.74,_t],[2.78,.76,Tt],[2.96,.7,_t],[2.98,.6,$]],34),t.joint([0,.2,2.27],[0,0,1],"spB",()=>{t.turn(0,.2,[[1.9,.3],[1.94,.42,At],[2.6,.38,At],[2.64,.3,$]],24);let n=t.q>1?22:t.q>0?14:8;for(let s=0;s<(t.q>0?3:1);s++)for(let r=0;r<n;r++){let a=(r+s*.33)/n*Ke,o=2+s*.22;t.grid([[[me(a)*.4,.2+ie(a)*.4,o],[me(a+.1)*.4,.2+ie(a+.1)*.4,o+.14]],[[me(a+.05)*.61,.2+ie(a+.05)*.61,o-.02],[me(a+.2)*.61,.2+ie(a+.2)*.61,o+.15]]],{m:s&1?_t:re,up:[0,0,-1],ao:.8})}});for(let n=0;n<8;n++){let s=(n+.5)/8*Ke;t.pipe([[me(s)*.68,.2+ie(s)*.68,1.86],[me(s)*.72,.2+ie(s)*.72,2.7]],.034,n&1?Tt:_t,7)}t.q>0&&$e(t,0,.2,2.27,.44,.02,It,{lit:.8}),t.engine(0,.2,3.25,.5),t.both(()=>{t.pod([[-1.3,.04,.04,.04,-.2,1.62],[-.9,.17,.15,.15,-.2,1.62,3],[1.4,.21,.19,.17,-.18,1.62,3.2],[2.2,.16,.15,.15,-.17,1.62,2.6]],{cap:[1,"well"],n:20,cuts:[{z:[-1.3,-1],s:[0,1],d:0,m:re,one:1},{z:[-.6,.2],s:[.17,.33],d:.014},{z:[.6,1.2],s:[.17,.33],d:-.03,n:6,m:$}]});for(let[n,s,r]of[[-1,-.55,.045],[-.6,-.5,.045],[.9,.7,.055],[1.5,1.3,.055]])t.pipe([[.36,.02,n],[1,-.02,(n+s)/2],[1.52,-.16,s]],r,r>.05?Tt:_t,8);t.q>1&&(t.pipe([[.4,.12,-.85],[1,.06,.2],[1.5,-.06,.6]],.02,At,6),t.pipe([[.34,.1,-3.1],[.4,.16,-2.2],[.4,.2,-1]],.026,_t,6)),t.foil([[[1.8,-.18,.2],[1.8,-.17,1.5],.07],[[2.35,-.3,.9],[2.36,-.3,1.55],.025]],{m:Tt,k:3,flap:{a:[.15,.9],c:.7,d:"el"}}),i.nav(t,2.34,-.28,1.1),t.engine(1.62,-.17,2.48,.17),t.q>0&&t.lift(1.62,-.36,.3,.16,1.8),t.foil([[[.14,-.1,-4.2],[.18,-.1,-3.75],.06],[[.95,-.18,-3.75],[.98,-.18,-3.42],.03]],{m:Tt,k:3,flap:{a:[.2,.9],c:.66,d:"el"}}),t.foil([[[.62,.5,2],[.62,.5,2.8],.08],[[1.05,1.5,2.55],[1.05,1.52,3.2],.06]],{m:$,k:3,plate:1})}),i.wing(t,1.45,1.46,2.4,3.3,.12),t.lamp(0,1.62,3.2,He,.05),t.q>0&&t.lift(0,-.28,-1.4,.2,1.8)},reliquary:t=>{let e=[[-2.9,.18,.1,.12,.26,0,.3,-.12,.22,-.26,-.28],[-2.4,.34,.14,.25,.36,.06,.42,-.1,.32,-.32,-.34],[-1.2,.5,.17,.38,.42,.14,.5,-.08,.4,-.36,-.38],[.6,.62,.2,.46,.46,.18,.54,-.06,.44,-.38,-.4],[2.2,.62,.2,.46,.46,.18,.54,-.06,.44,-.36,-.38],[2.9,.5,.17,.38,.4,.14,.46,-.06,.38,-.3,-.32]];i.body(t,e,{crease:[1,1,0,1,1,0],n:3,e:2.2,s1:.2,can:[[-1.75,.06,.02],[-1.45,.2,.16],[-.95,.27,.27],[-.4,.27,.28],[.05,.2,.18]],hoops:[-1.25,-.8,-.35],frame:{spine:1,m:At,w:.05},crew:[.66,-.7,.9],deep:.34,cuts:[{z:[-2.9,2.9],s:[.62,1.38],d:0,m:$}]}),t.turn(0,-.04,[[-2.96,.001],[-2.97,.1,It],[-2.96,.24,It],[-2.94,.25,At],[-3.02,.27,At],[-3.02,.33,At],[-2.86,.36,At],[-2.8,.3,$]],32,{up:[0,0,-1],lit:.75});let n=t.q>1?12:8;if(t.q>0)for(let r=0;r<n;r++){let a=r/n*Ke;t.pipe([[me(a)*.09,-.04+ie(a)*.09,-3],[me(a)*.25,-.04+ie(a)*.25,-3]],.012,At,5),t.q>1&&$e(t,me(a+Ke/n/2)*.19,-.04+ie(a+Ke/n/2)*.19,-3,.042,.008,At,{n:12,k:5})}if($e(t,0,-.04,-3,.09,.014,At,{n:20}),t.both(()=>t.foil([[[.02,-.26,-4.4],[.1,-.2,-2.7],.08],[[.3,-.3,-3.3],[.34,-.26,-2.6],.06]],{m:Tt,k:3})),t.pipe([[0,.3,-2.95],[0,.42,-3.25],[0,.3,-3.55]],.02,At,6),on(t,0,.28,-3.58,.05,It,{lit:1,n:10}),t.q>0)for(let r=0;r<(t.q>1?11:6);r++){let a=.35+r*(t.q>1?.235:.43);t.foil([[[0,.6,a],[0,.6,a+.14],.035],[[0,.8,a+.06],[0,.8,a+.09],.012]],{m:At,k:1,n:4}),on(t,0,.82,a+.075,.026,At,{n:8})}let s=(r,a,o,l,c,h,f={})=>{let d=t.seg(10,4),m=[];for(let g=0;g<=d;g++){let y=g/d,p=l/2,u=y<.5?-c/2+y*2*c*.62:0,x=Math.max(0,(y-.5)*2),S=y<.5?p:p*(1-x**1.7),v=y<.5?u:-c/2+c*.62+x*c*.38;m.push([[r,a+v,o-S],[r,a+v,o+S]])}t.grid(m,{m:h,up:[1,0,0],lit:f.lit})};t.both(()=>{let r=t.q>0?5:3;for(let o=0;o<r;o++){let l=.45+o*2.2/r;s(.556,.03,l,.25,.44,It,{lit:.42}),t.q>0&&(t.pipe([[.565,-.2,l-.14],[.565,.08,l-.14],[.565,.27,l],[.565,.08,l+.14],[.565,-.2,l+.14]],.016,At,5,3),t.pipe([[.566,-.2,l],[.566,.24,l]],.008,At,4),t.q>1&&t.pipe([[.566,.04,l-.12],[.566,.04,l+.12]],.007,At,4));let c=l+1.1/r;o<r&&(t.pipe([[.48,.42,c],[.86,.48,c],[1.22,.28,c],[1.36,0,c]],.045,Tt,7,4),t.q>0&&t.foil([[[1.36,.1,c-.06],[1.36,.1,c+.06],.08],[[1.36,.62,c-.02],[1.36,.62,c+.02],.02]],{m:At,k:1,n:4}))}t.pod([[-1,.05,.05,.05,-.12,1.5],[-.6,.22,.24,.18,-.12,1.5,3.4],[.6,.29,.31,.2,-.1,1.5,3.6],[2.1,.29,.31,.2,-.08,1.5,3.6],[2.6,.23,.24,.18,-.08,1.5,2.8]],{cap:[1,"well"],n:24,cuts:[{z:[-1,-.68],s:[0,1],d:0,m:At,one:1},{z:[0,.5],s:[-.06,.09],d:-.03,m:It},{z:[.7,1.2],s:[-.06,.09],d:-.03,m:It},{z:[1.4,1.9],s:[-.06,.09],d:-.03,m:It},{z:[2.3,2.45],s:[0,1],d:0,m:At,one:1}]}),t.foil([[[1.72,-.1,-.2],[1.72,-.08,2.1],.12],[[2.5,-.24,.9],[2.52,-.23,2.1],.04]],{k:4,flap:{a:[.2,.9],c:.76,d:"el"}}),i.nav(t,2.52,-.2,1.3);let a=(o,l,c,h,f)=>{t.at(o,l,c,.13,0,0,()=>{t.box(0,f*.28,0,h,f*.56,h,Ue,.03,{proj:1});for(let d of t.q>0?[.1,.3,.52]:[.52])t.box(0,f*d,0,h*1.12,f*.03,h*1.12,At,.01);if(t.q>0){s(h*.51,f*.41,0,h*.5,f*.16,It,{lit:.6});for(let[d,m]of[[1,1],[1,-1],[-1,1],[-1,-1]])t.at(d*h*.44,f*.56,m*h*.44,Math.PI/2,0,0,()=>t.turn(0,0,[[0,.03],[-.05,.034,Tt],[-f*.15,.001,At]],6))}t.at(0,f*.56,0,Math.PI/2,0,0,()=>t.turn(0,0,[[0,h*.62],[-.02,h*.6,Tt],[-f*.2,h*.33,Tt],[-f*.44,.02,Tt],[-f*.5,.001,At]],8,{cr:.99})),on(t,0,f*1.07,0,.035,It,{lit:1,n:8})})};a(.42,.34,2.35,.34,1.35),t.q>0&&a(1.5,.14,2,.2,.72),t.q>0&&t.lift(1.5,-.32,.7,.2,1.6),t.q>1&&(t.pipe([[.4,-.3,-2.3],[.5,-.3,-.5],[.52,-.3,1.8]],.03,At,6),t.box(.5,-.08,-1.7,.03,.12,.5,At,.008)),t.engine(1.5,-.08,2.9,.22)}),t.engine(0,.1,3.2,.34),t.q>0&&(t.lift(0,-.38,-1.4,.24,1.3),t.lift(0,-.4,1.4,.26,1.3)),$e(t,0,.98,2.55,.3,.02,At,{n:32}),t.lamp(0,.98,2.6,He,.05)},ophidian:t=>{let e=t.q>0?11:6,n=-2.5,s=3;for(let a=0;a<e;a++){let o=a/(e-1),l=n+(s-n)*o,c=(s-n)/e,h=.4+.26*ie(Math.PI*Math.min(1,o*1.15+.08))-(o>.75?(o-.75)*.7:0),f=h*.74,d=.06+.16*ie(o*3.1+.2);t.pod([[l-c*.5,h*.62,f*.56,f*.5,d,0,2.5],[l-c*.34,h*.94,f*.9,f*.56,d,0,2.6],[l+c*.25,h*1.05,f*1.04,f*.6,d+.005,0,2.7],[l+c*.64,h*1,f*1,f*.56,d+.01,0,2.7]],{n:24,k:2,cap:[$,$],cuts:[{z:[l-c*.5,l+c*.64],s:[.56,.94],d:0,m:$},{z:[l-c*.1,l+c*.42],s:[.18,.32],d:.02,m:Tt,q:1}]}),t.q>0&&t.turn(0,d+.02,[[l+c*.5,h*.7],[l+c*.62,h*.76,It],[l+c*.7,h*.6,$]],20,{wy:.78,lit:.42}),t.foil([[[0,d+f*.95,l-c*.15],[0,d+f*.95,l+c*.4],.05],[[0,d+f*.95+.17+.16*ie(Math.PI*o),l+c*.42],[0,d+f*.95+.17+.16*ie(Math.PI*o),l+c*.55],.012]],{m:ye,k:1,n:5})}let r=[[-4.5,0,.1,-.01,.2,-.05,.24,-.1,.16,-.14,-.15],[-4.1,.13,.2,.11,.36,.03,.42,-.08,.3,-.16,-.18],[-3.4,.27,.26,.24,.5,.12,.6,-.05,.44,-.18,-.2],[-2.7,.33,.24,.3,.46,.17,.56,-.02,.4,-.18,-.2],[-2.2,.28,.2,.25,.36,.14,.44,0,.32,-.14,-.16]];t.hull(r,{cuts:[{z:[-4.5,-4.28],s:dr,d:0,m:$,one:1},{z:[-3.9,-3.2],s:[-.16,.16],d:.018,m:Tt},{z:[-3.75,-3.35],s:[.36,.47],d:-.03,m:It,q:0},{z:[-4.3,-2.2],s:[.62,1.38],d:0,m:$}]}),t.both(()=>{t.foil([[[.24,-.1,-4.35],[.3,-.1,-4.05],.09],[[.3,-.32,-4.45],[.32,-.3,-4.28],.055],[[.3,-.58,-4.72],[.31,-.57,-4.68],.012]],{m:_t,k:3,smooth:1}),t.q>0&&on(t,.305,-.55,-4.68,.028,It,{lit:1,n:8}),t.foil([[[.34,.16,-3.85],[.42,.2,-3.1],.06],[[.62,.42,-3.1],[.6,.44,-2.85],.02]],{m:ye,k:2})}),t.both(()=>{let a=t.q>0?6:4;for(let o=0;o<a;o++){let l=o/(a-1),c=-.35+l*1.15,h=1.55-Math.abs(l-.45)*.75,f=-2.35+l*.95,d=.42,m=.16+l*.06;t.joint([d,m,f],[0,.25,1],"hood",()=>t.at(d,m+o*.012,f,0,-c,.16+l*.05,()=>{zi(t,[[0,-.22],[h*.55,-.3],[h,-.06],[h*.9,.2],[h*.4,.28],[0,.2]],0,.05,o&1?Tt:Ue,{edge:$,dome:.02}),t.q>0&&(t.box(h*.45,.034,0,h*.6,.014,.03,It,.004,{lit:.55}),t.pipe([[.02,.03,-.1],[h*.6,.05,-.2]],.014,_t,5))}))}}),t.canopy([[-2.3,.05,.02,.05,.36],[-1.95,.24,.2,.05,.4],[-1.4,.33,.32,.05,.46],[-.85,.32,.33,.05,.5],[-.35,.22,.2,.05,.54]],[-1.7,-.8],{spine:1}),t.q>1&&t.crew(.74,-1.05,.9),t.both(()=>{t.pod([[0,.05,.05,.05,.02,1.02],[.35,.22,.2,.2,.02,1.04,2.7],[1.8,.28,.27,.23,.02,1.02,2.8],[2.6,.23,.22,.21,.03,.98]],{cap:[1,"well"],n:22,cuts:[{z:[0,.28],s:[0,1],d:0,m:$,one:1},{z:[.6,1.2],s:[.17,.33],d:.016,m:Tt},{z:[1.5,2.1],s:[.17,.33],d:-.04,n:6,m:$},{z:[.7,1.9],s:[-.06,.06],d:-.03,n:9,m:It,q:1}]}),t.foil([[[1.24,.02,.4],[1.26,.03,2.3],.13],[[2.3,-.3,1.6],[2.34,-.29,2.3],.04]],{k:5,flap:{a:[.2,.9],c:.74,d:"el"}});for(let a=0;a<(t.q>0?4:0);a++)t.foil([[[1.45+a*.24,-.04-a*.075,.72+a*.27],[1.45+a*.24,-.04-a*.075,.95+a*.27],.03],[[1.5+a*.24,0-a*.075,.36+a*.3],[1.51+a*.24,0-a*.075,.44+a*.3],.01]],{m:ye,k:1});i.nav(t,2.32,-.27,1.8),t.foil([[[.98,.24,1.5],[.98,.24,2.5],.1],[[1.36,1,2.5],[1.4,1.02,3.1],.03]],{k:4,flap:{a:[.12,.88],c:.7,d:"rud"}}),t.q>0&&t.lift(1.02,-.22,.9,.18,1.7),t.q>1&&t.pipe([[.55,.2,.4],[.78,.26,.9],[.8,.2,2]],.026,At,7),t.engine(1,.03,2.88,.24)}),t.joint([0,.1,3.2],[1,0,0],"tail",()=>{for(let a=0;a<5;a++){let o=3.2+a*.17,l=.2-a*.03;t.turn(0,.12+a*.05,[[o,l*.55],[o+.03,l,a&1?ye:Tt],[o+.12,l*.95,a&1?ye:Tt],[o+.16,l*.5,It]],16,{wx:1.2,lit:.6})}}),t.q>0&&t.lift(0,-.2,-1.2,.2,1.6)},wraith:t=>{let e=(n,s)=>t.joint([0,-26-n%3*5,0],n%2?[1,0,0]:[.4,0,1],"fl"+"ABCD"[n%4],s);if(on(t,0,.14,.55,.34,It,{lit:1,n:24}),t.joint([0,.14,.55],[.3,1,.2],"spA",()=>{if($e(t,0,.14,.55,.52,.03,_t,{n:40}),t.at(0,.14,.55,0,Math.PI/2,0,()=>$e(t,0,0,0,.52,.03,_t,{n:40})),t.q>0)for(let n=0;n<6;n++){let s=n/6*Ke;on(t,me(s)*.52,.14+ie(s)*.52,.55,.055,At,{n:10})}}),t.joint([0,.14,.55],[1,.3,.6],"spC",()=>t.at(0,.14,.55,1.1,.4,0,()=>{if($e(t,0,0,0,.66,.022,Tt,{n:44,d:.05}),t.q>1)for(let n=0;n<16;n++){let s=n/16*Ke;t.box(me(s)*.66,ie(s)*.66,0,.05,.05,.13,$,.01)}})),i.body(t,ec(i.SPEAR,.5,-2.05,.78,.86,.02),{can:[[-3,.03,.02],[-2.75,.13,.12],[-2.35,.21,.23],[-1.9,.24,.27],[-1.5,.19,.2],[-1.2,.1,.1]],hoops:[-2.35,-1.65],crew:[.5,-1.95,.8],deep:.26,cuts:[{z:[-4.55,-4.3],s:dr,d:0,m:_t,one:1},{z:[-4.3,-.5],s:[.62,1.38],d:0,m:$},{z:[-3.9,-3.3],s:[-.24,.24],d:.012,m:Tt}]}),t.pipe([[0,.02,-.6],[0,.06,-.2],[0,.12,.05]],.07,_t,9),t.q>0)for(let n of[.9,2.24,4,5.4])t.pipe([[me(n)*.2,.04+ie(n)*.14,-.6],[me(n)*.4,.1+ie(n)*.4,-.2],[me(n)*.5,.14+ie(n)*.5,.35]],.022,n>3?At:_t,6);t.both(()=>{[[[.42,-1.75],[.62,-2.5],[1.06,-1.35],[.86,-.85],[.46,-.95]],[[.92,-.72],[1.14,-1.22],[1.76,.05],[1.5,.42],[.98,.2]],[[1.58,.52],[1.84,.16],[2.62,1.4],[2.3,1.72],[1.68,1.35]],[[.9,.36],[1.44,.58],[1.58,1.42],[1.2,1.78],[.86,1.36]],[[1.3,1.9],[1.68,1.55],[2.26,1.92],[2.5,2.75],[1.6,2.6]],[[.62,1.5],[.84,1.52],[1.18,1.94],[1.2,2.6],[.68,2.45]]].forEach((s,r)=>e(r,()=>{let a=[0,.03,-.1,.1,-.02,.18][r],o=r%2?Tt:Ue;if(zi(t,s.map(([l,c])=>[l,c,-(l-.5)*.12]),a,.13,r===3?$:o,{edge:_t,dome:.035}),t.q>0){let l=s.reduce((f,d)=>f+d[0],0)/5,c=s.reduce((f,d)=>f+d[1],0)/5,h=a-(l-.5)*.12;zi(t,s.map(([f,d])=>[l+(f-l)*.62,c+(d-c)*.62,-(f-.5)*.074-(l-.5)*.046]),a+.075,.05,r%2?Ue:Ve,{edge:It,lit:.5}),zi(t,s.map(([f,d])=>[l+(f-l)*.8,c+(d-c)*.8,-(f-.5)*.096-(l-.5)*.024]),a-.085,.03,It,{under:It,lit:.5}),t.q>1&&(t.box(l,h+.115,c,.09,.03,.16,_t,.01),$e(t,l,h-.12,c,.05,.01,At,{n:10,k:4}))}})),e(7,()=>{t.foil([[[.5,.42,.7],[.55,.4,1.9],.07],[[.92,1.05,1.5],[.96,1.05,2.35],.05],[[.86,1.62,2.3],[.88,1.62,2.6],.015]],{k:4,smooth:1}),t.q>0&&t.foil([[[.545,.44,.78],[.545,.44,.86],.09],[[.95,1.05,1.56],[.95,1.05,1.62],.07],[[.88,1.6,2.32],[.88,1.6,2.36],.03]],{m:It,smooth:1,k:4})}),e(5,()=>{t.pod([[1.5,.05,.05,.05,-.02,.6],[1.75,.16,.15,.15,-.02,.6],[2.5,.2,.18,.18,-.02,.6],[2.85,.17,.16,.16,-.02,.6]],{m:$,cap:[1,"well"],n:20,cuts:[{z:[1.95,2.4],s:[0,1],d:-.03,n:5,m:It,one:1}]})}),t.engine(.6,-.02,3.1,.2),i.nav(t,2.4,-.28,1.2),t.q>0&&t.lift(1.2,-.2,.5,.2,1.4)}),e(2,()=>{zi(t,[[0,1.2],[.3,1.7],[.22,2.7],[0,3.1],[-.22,2.7],[-.3,1.7]],.5,.1,Ue,{edge:_t,dome:.05}),t.q>0&&zi(t,[[0,1.4],[.14,1.75],[.1,2.5],[0,2.8],[-.1,2.5],[-.14,1.75]],.58,.05,It,{lit:.6})}),t.engine(0,.1,2.75,.26)},seraph:t=>{let e=pu;i.body(t,ec(i.SPEAR,.86,-.15,.86,1,.06),{can:[[-1.35,.035,.02],[-.95,.17,.15],[-.45,.25,.28],[.1,.27,.33],[.6,.23,.27],[1.05,.12,.13]],hoops:[-.45,.45],frame:{m:At,spine:1},crew:[.72,.02],deep:.34,cuts:[{z:[-4.45,-4],s:dr,d:0,m:At,one:1},{z:[-4,2.5],s:[.63,1.37],d:0,m:$},{z:[-3.3,-2.4],s:[-.24,.24],d:.012,m:Tt},{z:[-2,-1.4],s:[.34,.5],d:-.03,m:It}]}),t.both(()=>{if(t.pipe([[.07,-.02,-3.95],[.2,.06,-3.1],[.34,.1,-2],[.42,.24,-.9],[.46,.34,.2],[.5,.4,1.3],[.42,.5,2.1]],.026,At,7,5),t.q>0)for(let s=0;s<(t.q>1?7:4);s++){let r=-3+s*.52,a=.21+s*.045,o=.06+s*.045;t.pipe([[a,o,r],[a+.1,o+.1,r+.12],[a+.03,o+.16,r+.26],[a-.05,o+.1,r+.2]],.014,At,5,4),on(t,a+.05,o-.01,r+.02,.028,It,{lit:.8,n:8})}});let n=(s,r,a,o,l,c,h,f,d,m={})=>t.joint([s,r,a],[0,.1,1],d,()=>{let g=p=>[s+o*p,r+l*p**1.3,a+c*p**1.4-.25*ie(Math.PI*p)],y=t.q>1?f:t.q>0?Math.ceil(f*.7):Math.ceil(f*.45);if(t.pipe([0,.25,.5,.75,1].map(g),.055,At,8,3),t.q>0)for(let p of[0,.33,.66,.98]){let u=g(p);on(t,u[0],u[1]+.01,u[2],.075-p*.02,At,{n:12}),on(t,u[0],u[1]+.075-p*.02,u[2],.035,It,{lit:.9,n:8})}for(let p=0;p<(t.q>0?2:1);p++)for(let u=0;u<y;u++){let x=(u+.4+p*.3)/y,S=g(x),v=g(Math.min(1,x+.09)),A=h*(p?.52:1)*(.5+.62*x),b=o/y*1.35,_=.12+x*.62,M=S[1]-.02-p*-.03-u*.004,R=[S[0]+_*A*.42,M-.03+l*.1,S[2]+A];t.foil([[[S[0]-b*.3,M,S[2]],[v[0]-b*.2+.02,M+.012,S[2]+.02],.03],[[(S[0]+R[0])/2-b*.42,M+.01,S[2]+A*.52],[(S[0]+R[0])/2+b*.5,M+.03,S[2]+A*.5],.026],[[R[0]-b*.16,R[1],R[2]],[R[0]+b*.1,R[1]+.01,R[2]+.02],.008]].map(([w,P,B])=>[w,P,B]),{m:p?Tt:u%5===4?ye:e,k:2,n:4})}});t.both(()=>{n(.4,.18,-.2,2.15,.12,.5,1.75,13,"wvA"),n(.36,.36,.55,1.5,.95,.75,1.45,10,"wvB"),n(.34,.02,-1.5,1.2,-.2,.25,.9,8,"wvC"),i.nav(t,2.62,.32,.5),t.pod([[.55,.04,.04,.04,.02,.72],[.9,.19,.18,.17,.02,.72],[2.1,.24,.22,.2,.02,.7],[2.55,.2,.19,.18,.02,.69]],{n:22,cap:[1,"well"],cuts:[{z:[.55,.86],s:[0,1],d:0,m:At,one:1},{z:[1.2,1.32],s:[0,1],d:0,m:At,one:1},{z:[1.5,2],s:[.16,.34],d:-.035,n:6,m:$}]}),t.engine(.69,.02,2.82,.21),t.q>0&&t.lift(1.1,-.1,.4,.2,1.5)}),t.at(0,1.02,1.35,-.42,0,0,()=>{$e(t,0,0,0,.62,.03,It,{n:60,d:.02,lit:1})}),t.joint([0,1.02,1.35],[0,ie(.42),me(.42)],"spA",()=>t.at(0,1.02,1.35,-.42,0,0,()=>{$e(t,0,0,0,.74,.035,At,{n:60,d:.05});let s=t.q>1?24:12;for(let r=0;r<s;r++){let a=r/s*Ke,o=r&1?.14:.27;t.at(me(a)*.76,ie(a)*.76,0,0,0,a-Math.PI/2,()=>t.foil([[[-.05,0,0],[.05,0,0],.045],[[-.028+(r&1?.03:0),o*.6,0],[.03+(r&1?.03:0),o*.6,0],.03],[[0,o,0],[.006,o,0],.006]],{m:At,k:1,n:4,proj:1}))}})),t.foil([[[0,.5,1.15],[0,.55,1.75],.07],[[0,.98,1.05],[0,.98,1.25],.04]],{m:At,k:2}),t.both(()=>t.foil([[[.14,.52,1.7],[.14,.5,2.5],.07],[[.42,1.2,2.5],[.44,1.22,3.05],.025]],{k:3,flap:{a:[.15,.88],c:.68,d:"rud"}})),t.engine(0,.12,2.9,.3),t.q>0&&t.lift(0,-.2,-1.4,.2,1.7),t.lamp(0,.5,2.85,He)},blacksun:t=>{let e=[0,.32,.75];on(t,...e,.5,_e,{n:32}),$e(t,...e,.535,.018,It,{n:60,lit:1}),t.at(...e,0,Math.PI/2,0,()=>$e(t,0,0,0,.535,.018,It,{n:60,lit:1})),t.at(...e,Math.PI/2,0,0,()=>{$e(t,0,0,0,.66,.07,It,{n:60,d:.008,lit:.85}),t.q>0&&$e(t,0,0,0,.82,.045,It,{n:60,d:.006,lit:.4})});let n=(r,a,o,l,c,h)=>{let f=t.seg(64,18);if(t.grid(Array.from({length:f+1},(d,m)=>{let g=m/f*Ke;return[[r,-o],[r+a,-o*.7],[r+a,o*.7],[r,o],[r-a*.35,o*.55],[r-a*.35,-o*.55]].map(([y,p])=>[me(g)*y,ie(g)*y,p])}),{closed:1,all:1,m:(d,m)=>m===1?h:m===4?$:At,cr:.86}),t.q>0)for(let d=0;d<l;d++){let m=d/l*Ke;t.at(me(m)*(r+a),ie(m)*(r+a),0,0,0,m,()=>{d%3?t.box(.012,0,0,.03,.05,o*.9,d&1?$:At,.008):(t.box(.02,0,0,.05,.11,o*1.7,At,.014),t.box(.05,0,0,.02,.05,o*.8,It,.006,{lit:.9}))})}if(t.q>1)for(let d=0;d<c;d++){let m=(d+.5)/c*Ke,g=d%4?.5:1;t.at(me(m)*r,ie(m)*r,o+.002,0,0,m,()=>t.box(a*.4,0,0,a*.7*g,.014,.012,$,0))}};if(t.joint(e,[1,.15,0],"spA",()=>t.at(...e,.5,.2,0,()=>n(.98,.09,.07,24,48,At))),t.joint(e,[.2,1,.1],"spC",()=>t.at(...e,.2,1.1,0,()=>n(1.2,.09,.08,30,60,Tt))),t.joint(e,[0,.12,1],"spD",()=>t.at(...e,0,0,0,()=>{n(1.46,.12,.1,36,72,At);let r=t.q>1?16:8;for(let a=0;a<r;a++){let o=a/r*Ke,l=a%4===0?.52:a%2?.2:.34;t.at(me(o)*1.57,ie(o)*1.57,0,0,0,o-Math.PI/2,()=>t.foil([[[-.075,0,-.02],[.075,0,.02],.09],[[-.04,l*.55,-.01],[.04,l*.55,.01],.06],[[-.004,l,0],[.004,l,0],.01]],{m:a%4?At:Tt,k:1,n:4,proj:1}))}})),t.both(()=>{if(t.foil([[[.05,-.12,-1.9],[.05,-.08,.1],.26],[[.75,-.14,-1.95],[.85,-.1,-.2],.24],[[1.45,-.18,-2.1],[1.75,-.14,-.5],.2],[[1.95,-.22,-2.7],[2.45,-.18,-1.1],.15],[[2.15,-.26,-3.7],[2.62,-.22,-2.4],.09],[[2,-.3,-4.75],[2.1,-.29,-4.5],.02]],{smooth:1,k:5,n:10}),t.q>0)for(let r=0;r<(t.q>1?9:5);r++){let a=r/(t.q>1?9:5),o=.9+a*1.25-a*a*.02,l=-1.35-a*a*2.1;t.at(o,0-a*.14,l,0,.25-a*.75,-.03,()=>{zi(t,[[-.17,-.5],[.12,-.42],[.2,.16],[-.12,.1]].map(([c,h])=>[c*(1-a*.5),h*(1-a*.35)]),0,.06,r&1?Tt:Ue,{edge:At,dome:.015}),t.box(0,.045,-.1,.02,.016,.3*(1-a*.4),It,.004,{lit:.7})})}t.pipe([[.7,-.02,-1.95],[1.4,-.06,-2.1],[1.92,-.12,-2.7],[2.12,-.18,-3.7],[2.02,-.26,-4.65]],.04,At,8,5),on(t,2.01,-.28,-4.72,.05,It,{lit:1,n:10}),t.pipe([[.9,-.02,-.2],[1.5,0,.2],[1.72,.22,.62]],.1,$,10,4),t.pipe([[.95,.06,-.2],[1.52,.1,.18],[1.7,.3,.5]],.03,At,7,4),t.box(1.72,.32,.75,.16,.34,.34,At,.05),t.box(1.82,.32,.75,.06,.2,.2,It,.02,{lit:.8}),i.nav(t,2.5,-.16,-1.5),t.pod([[.2,.06,.06,.06,-.3,.95],[.6,.2,.17,.17,-.3,.95,2.8],[2.3,.25,.2,.2,-.26,.92,2.8],[2.9,.21,.18,.18,-.24,.9]],{cap:[1,"well"],n:22,cuts:[{z:[.2,.52],s:[0,1],d:0,m:At,one:1},{z:[.9,1.05],s:[0,1],d:0,m:At,one:1},{z:[1.3,2],s:[-.07,.07],d:-.03,n:7,m:It},{z:[2.45,2.6],s:[0,1],d:0,m:At,one:1}]}),t.engine(.9,-.24,3.15,.22),t.foil([[[1.15,-.3,.9],[1.15,-.28,2.6],.12],[[2.2,-.62,2.3],[2.24,-.61,3],.035]],{m:Tt,k:4,flap:{a:[.2,.9],c:.72,d:"el"}}),t.foil([[[.9,-.08,1.8],[.9,-.08,2.8],.1],[[1.5,.95,3],[1.54,.96,3.5],.03]],{m:Ue,k:4,flap:{a:[.15,.88],c:.7,d:"rud"}}),t.q>0&&(t.lift(1.2,-.24,-.9,.22,1.3),t.lift(.95,-.5,1.4,.18,1.6))}),t.box(0,-.24,1.6,1.7,.16,1.5,$,.05),t.q>0)for(let r=0;r<5;r++)t.box(0,-.15,1.05+r*.28,1.4,.05,.1,r&1?At:_t,.012);t.pod([[1.6,.1,.1,.1,-.1,0],[2,.34,.26,.2,-.1,0,2.6],[2.8,.36,.28,.22,-.08,0,2.6]],{m:$,cap:[1,"well"],n:22}),t.engine(0,-.06,3.1,.34);let s=[[-3.5,-.16,.04,-.165,.08,-.18,.1,-.2,.07,-.23,-.24],[-3.1,-.06,.1,-.07,.18,-.1,.22,-.15,.16,-.24,-.26],[-2.2,.1,.17,.08,.3,0,.38,-.1,.28,-.28,-.3],[-1.2,.2,.2,.18,.38,.06,.48,-.08,.36,-.28,-.3],[-.3,.16,.18,.14,.34,.03,.42,-.08,.32,-.24,-.26]];i.body(t,s,{can:[[-2.3,.03,.02],[-2,.16,.14],[-1.55,.25,.26],[-1.05,.26,.28],[-.7,.18,.18]],hoops:[-1.6,-.95],frame:{m:At,spine:1},crew:[.42,-1.2,.82],deep:.26,cuts:[{z:[-3.5,-3.2],s:dr,d:0,m:At,one:1},{z:[-3.2,-.3],s:[.62,1.38],d:0,m:$}]}),t.lamp(0,.08,2.9,He,.05)}});function pr(i,t,e){let n=tc(t,e.crease),s=e.can,r=e.s1||.28,a=.56,o=s[0][0],l=s[s.length-1][0],c=(p,u)=>{let x=0,S=a;for(let v=0;v<16;v++){let A=(x+S)/2;n(p,A)[0]<u?x=A:S=A}return(x+S)/2},h=p=>{let u=0;for(;u<s.length-2&&p>s[u+1][0];)u++;let x=Math.max(0,Math.min(1,(p-s[u][0])/(s[u+1][0]-s[u][0])));return s[u][1]+(s[u+1][1]-s[u][1])*x},f=new Map,d=p=>{let u=f.get(p);if(u===void 0){let x=Math.max(o,Math.min(l,p)),S=Math.min(1,Math.abs(p-x)/.4),v=c(x,h(x)*.95);f.set(p,u=v+(r-v)*S*S*(3-2*S))}return u},m=(p,u)=>{let x=u>1,S=x?2-u:u,v=d(p),A=S<r?S*v/r:S<a?v+(S-r)*(a-v)/(a-r):S;return n(p,x?2-A:A)},g=i.seg(e.n||5,2),y=[];for(let p=0;p<10;p++)for(let u=0;u<g;u++)y.push((p+u/g)/5);return y.push(r,2-r),i.skin({m:Ue,at:m,z:i.rows(t,e.k||3),s:y,sym:1,cap:[1,"well"],cuts:[...e.cuts||[],{z:[o+.06,l-.05],s:[-r,r],d:-(e.deep||.36),m:$,q:2,one:1}]}),i.canopy(s.map(([p,u,x])=>[p,u,x,.05,n(p,c(p,u))[1]-.004,0,e.e||2.3]),e.hoops||[],e.frame||{}),e.crew&&i.crew(e.crew[0],e.crew[1],e.crew[2]||1),n}var bu=[[-4.45,-.06,.03,-.065,.05,-.08,.07,-.1,.05,-.13,-.14],[-4.15,0,.07,-.005,.12,-.035,.155,-.09,.11,-.15,-.17],[-3.4,.11,.1,.105,.2,.045,.27,-.06,.19,-.16,-.19],[-2.4,.24,.15,.235,.31,.15,.41,-.03,.29,-.2,-.24],[-1.5,.35,.19,.34,.39,.24,.52,0,.37,-.24,-.28],[-.6,.44,.24,.43,.47,.31,.62,.03,.45,-.26,-.31],[.3,.52,.24,.51,.5,.39,.7,.05,.52,-.28,-.33],[1.2,.56,.22,.55,.5,.42,.72,.06,.54,-.28,-.34],[2.1,.52,.2,.51,.44,.38,.6,.06,.46,-.24,-.31],[2.8,.45,.18,.44,.37,.33,.48,.07,.37,-.18,-.25],[3.1,.41,.17,.4,.34,.3,.43,.07,.33,-.15,-.21]],Eu=[[-5,-.05,.015,-.052,.03,-.06,.045,-.075,.03,-.1,-.105],[-4.6,0,.05,-.005,.09,-.03,.13,-.075,.09,-.125,-.135],[-3.6,.11,.09,.105,.17,.05,.25,-.06,.18,-.15,-.17],[-2.4,.22,.14,.215,.27,.13,.38,-.04,.27,-.19,-.21],[-1.2,.32,.18,.31,.36,.2,.5,-.02,.36,-.22,-.24],[0,.42,.22,.41,.46,.28,.6,0,.46,-.25,-.27],[1.2,.54,.24,.53,.52,.36,.68,.03,.54,-.27,-.29],[2.2,.62,.26,.61,.56,.4,.75,.05,.6,-.27,-.3],[2.9,.58,.28,.57,.56,.38,.73,.06,.58,-.25,-.28],[3.12,.52,.28,.51,.54,.34,.7,.06,.55,-.22,-.25]],Tu=[[-1.55,.1,.06,.095,.12,.07,.17,.02,.1,-.04,-.05],[-1,.22,.14,.215,.28,.16,.38,.03,.26,-.1,-.12],[-.2,.34,.2,.335,.42,.24,.58,.04,.42,-.16,-.18],[.8,.46,.22,.45,.46,.32,.66,.06,.5,-.19,-.21],[1.7,.5,.2,.49,.42,.34,.62,.08,.46,-.17,-.19],[2.6,.4,.16,.39,.34,.26,.48,.08,.36,-.1,-.12],[2.9,.34,.14,.33,.28,.22,.4,.08,.3,-.07,-.09]],Au=[[-3.75,-.1,.3,-.1,.42,-.13,.46,-.17,.4,-.22,-.22],[-3.2,0,.42,0,.6,-.06,.66,-.15,.56,-.26,-.26],[-2.4,.14,.46,.14,.74,.03,.82,-.1,.68,-.3,-.3],[-1.2,.36,.46,.36,.84,.16,.94,-.04,.78,-.33,-.33],[0,.52,.46,.52,.86,.28,.98,0,.82,-.35,-.35],[1.4,.66,.48,.66,.86,.38,1,.02,.86,-.36,-.36],[2.6,.58,.46,.58,.78,.32,.9,.04,.76,-.32,-.32],[3.1,.48,.42,.48,.68,.26,.78,.04,.66,-.26,-.26]],gs=[0,2],mr=[i=>(pr(i,bu,{can:[[-1.86,.04,.02],[-1.5,.19,.13],[-.95,.3,.25],[-.35,.335,.33],[.2,.3,.33],[.58,.23,.27]],hoops:[-.98,.16],crew:[.6,-.32],cuts:[{z:[-4.45,-4.14],s:gs,d:0,m:re,one:1},{z:[-4.14,3.1],s:[.62,1.38],d:0,m:Ve},{z:[-3.35,-2.55],s:[-.24,.24],d:.009},{z:[-3.1,-2.65],s:[.44,.57],d:-.035,m:_e,q:1},{z:[-2.35,-2],s:[.31,.5],d:-.014,q:2},{z:[.95,1.72],s:[.33,.52],d:-.055,n:7,m:$},{z:[2.15,2.75],s:[.31,.55],d:-.05,n:5,m:$},{z:[.2,.8],s:[.36,.55],d:.012,q:1},{z:[2.92,3.1],s:gs,d:0,m:re,one:1}]}),i.pod([[.5,.17,.19,.24,.7],[.95,.19,.22,.3,.7],[1.7,.14,.2,.3,.68],[2.5,.065,.13,.3,.6],[3,.03,.05,.2,.5]],{quiet:1,cap:[0,1],n:20,cuts:[{z:[.5,.6],s:[0,1],d:0,m:Tt,one:1},{z:[1.2,1.6],s:[.02,.13],d:-.02,n:4,m:$,q:1},{z:[1.2,1.6],s:[.37,.48],d:-.02,n:4,m:$,q:1}]}),i.intake(0,.7,.47,.14,.155,2.4,.4,{lip:.026,n:20,m:Ve}),i.both(()=>{i.foil([[[.12,-.1,-3.98],[.16,-.1,-3.58],.05],[[.76,-.15,-3.72],[.78,-.14,-3.42],.03]],{m:Tt,n:5,k:2,flap:{a:[.2,.9],c:.66,d:"el"}}),i.foil([[[.78,-.26,-3.86],[.78,-.26,-3.38],.03],[[.8,.02,-3.66],[.8,.02,-3.34],.02]],{plate:1,k:1,m:ye}),i.q>1&&(i.pipe([[.42,.34,1.8],[.47,.4,2.2],[.4,.37,2.75],[.3,.3,2.98]],.026,_t,7),i.pipe([[.55,.16,1.9],[.53,.2,2.5],[.38,.2,3]],.034,At,7),i.box(.36,.42,1.98,.1,.06,.16,$,.012))}),i.q>0&&(i.pipe([[0,-.1,-4.4],[0,-.1,-4.86]],.011,_t,6),i.foil([[[0,.78,1.95],[0,.78,2.12],.02],[[0,.98,2.05],[0,.98,2.13],.012]],{m:$,n:4,k:1})),i.q>0&&(i.lift(0,-.3,-1.1,.19,1.5),i.lift(0,-.35,1.3,.24,1.4)),i.lamp(0,.62,2.62,He),i.engine(0,.08,3.2,.36),.6),i=>(pr(i,Eu,{can:[[-.78,.035,.02],[-.35,.17,.14],[.2,.26,.26],[.8,.285,.31],[1.3,.25,.27],[1.85,.13,.13],[2.15,.06,.05]],hoops:[.24,1.22],crew:[.68,.78],deep:.34,cuts:[{z:[-5,-4.62],s:gs,d:0,m:_t,one:1},{z:[-4.62,3.12],s:[.64,1.36],d:0,m:Ve},{z:[-3.5,-2.6],s:[-.26,.26],d:.008},{z:[-2.3,-1.5],s:[.3,.52],d:.01,q:1},{z:[-1.35,-1],s:[-.16,.16],d:-.016,q:2},{z:[2.1,2.95],s:[.3,.44],d:-.05,n:7,m:$},{z:[2.94,3.12],s:gs,d:0,m:re,one:1}]}),i.both(()=>{i.pod([[.05,.2,.2,.24,.1,.74,4],[.7,.22,.22,.25,.1,.73,3.8],[1.8,.18,.2,.22,.1,.7,3.2],[2.7,.08,.1,.14,.08,.68,2.6]],{cap:[0,1],n:20,cuts:[{z:[.05,.16],s:[0,1],d:0,m:Tt,one:1},{z:[.8,1.35],s:[-.07,.07],d:-.03,n:5,m:$,q:1},{z:[.4,.7],s:[.16,.34],d:.01,q:2}]}),i.intake(.74,.1,.02,.165,.185,4,.5,{lip:.028,n:24,m:_t,rake:.09}),i.foil([[[.22,-.06,-3.4],[.36,-.03,-1],.05],[[.42,-.07,-2.4],[.6,-.05,-.9],.03]],{plate:1,k:2}),i.q>1&&(i.pipe([[.5,.44,1.5],[.6,.44,2.2],[.62,.36,2.95]],.022,At,6),i.box(.24,.6,2.32,.09,.05,.3,$,.012),i.box(.16,.33,-1.7,.03,.05,.12,$,.008)),i.engine(.42,.06,3.3,.33)}),i.q>0&&(i.pipe([[0,-.08,-4.95],[0,-.08,-5.5]],.01,_t,6),i.foil([[[0,.16,3],[0,.16,3.62],.1],[[.09,.14,3],[.07,.14,3.5],.05]],{m:re,k:1}),i.lift(0,-.24,-1.4,.18,1.6),i.lift(0,-.3,1.5,.26,1.3)),i.lamp(0,.17,3.6,He),.6),i=>{if(pr(i,Tu,{can:[[-1.24,.045,.02],[-.85,.2,.15],[-.25,.32,.28],[.35,.34,.33],[.9,.29,.3],[1.28,.2,.2]],hoops:[-.35,.78],crew:[.56,.3],deep:.32,cuts:[{z:[-1.55,2.9],s:[.62,1.38],d:0,m:Ve},{z:[1.42,2.05],s:[-.2,.2],d:-.05,n:6,m:$},{z:[2.2,2.7],s:[-.24,.24],d:.014},{z:[1.2,1.9],s:[.34,.54],d:-.04,n:5,m:$,q:1},{z:[2.74,2.9],s:gs,d:0,m:re,one:1}]}),i.q>0)for(let t=0;t<6;t++)i.box(0,-.03+t*.058,2.93,.5-Math.abs(t-2)*.05,.018,.08,_t,0);return i.lamp(0,.36,2.86,He),i.apart(()=>i.both(()=>i.pod([[-3.95,.05,.04,.04,-.2,.86],[-3.4,.16,.1,.09,-.19,.88,2.6],[-2.6,.26,.18,.14,-.16,.92,2.8],[-.8,.4,.32,.22,-.08,1.02,2.8],[1.2,.48,.42,.3,-.02,1.06,2.8],[2.25,.42,.36,.28,0,1.03,2.6],[2.75,.34,.3,.26,.01,1.02,2.4]],{cap:[1,"well"],cuts:[{z:[-3.95,-3.66],s:[0,1],d:0,m:re,one:1},{z:[-3.6,2.6],s:[.57,.93],d:0,m:Ve},{z:[-2.5,-1.7],s:[.16,.34],d:.01},{z:[-1.35,-.75],s:[.2,.3],d:-.06,m:_e},{z:[.5,1.3],s:[-.05,.08],d:-.05,n:7,m:$},{z:[1.45,2.05],s:[.17,.33],d:.014,q:1},{z:[-.3,.6],s:[.4,.52],d:-.04,n:6,m:$,q:1},{z:[2.45,2.75],s:[0,1],d:0,m:re,one:1}]})),-1.5),i.both(()=>{i.foil([[[.5,.06,-.4],[.5,.06,.9],.13],[[.72,-.04,-.6],[.74,-.02,1],.13]],{m:Ve,k:1}),i.foil([[[.4,.1,1.6],[.36,.1,2.4],.12],[[.72,.02,1.5],[.72,.02,2.4],.12]],{m:$,k:1}),i.foil([[[0,-.13,-2.12],[0,-.12,-1.62],.07],[[.8,-.15,-2.3],[.82,-.14,-1.78],.05]],{m:Tt,k:3,flap:{a:[.1,.9],c:.66,d:"el"}}),i.foil([[[0,-.2,-1.75],[0,-.17,-1.4],.05],[[.8,-.2,-1.92],[.82,-.17,-1.55],.04]],{m:ye,k:2,n:5}),i.q>1&&(i.pipe([[.4,.3,1.9],[.62,.36,2.15],[.8,.3,2.5]],.032,At,7),i.pipe([[.42,.2,2.2],[.6,.24,2.45],[.78,.18,2.66]],.024,_t,7),i.pipe([[.6,-.12,-1.9],[.5,0,-1.35],[.28,.06,-1]],.018,_t,6)),i.q>0&&(i.lift(1.02,-.31,-.5,.17,1.6),i.lift(1.05,-.32,1.5,.21,1.4)),i.engine(1.02,.02,2.9,.3)}),.42},i=>(pr(i,Au,{crease:[0,1,1,1,1,0],n:3,e:3.2,s1:.17,can:[[-1.86,.15,.03],[-1.4,.34,.17],[-.7,.41,.28],[0,.4,.3],[.62,.33,.2]],hoops:[-1.12,-.42,.24],frame:{spine:1,m:$,w:.07},crew:[.62,-.3],cuts:[{z:[-3.75,3.1],s:[.62,1.38],d:0,m:$},{z:[-3.05,-2.05],s:[-.18,.18],d:.028},{z:[-3,-2.2],s:[.24,.38],d:-.05,n:6,m:$},{z:[-1.85,-.35],s:[.42,.585],d:.034},{z:[-.2,1.3],s:[.42,.585],d:.034},{z:[-1.2,.1],s:[.27,.385],d:.02,q:1},{z:[.95,1.85],s:[-.155,.155],d:-.075,n:7,m:$},{z:[2.05,2.85],s:[-.165,.165],d:.024},{z:[1.5,2.4],s:[.42,.58],d:-.055,n:6,m:$},{z:[.5,1.2],s:[.26,.38],d:.02,q:1},{z:[2.9,3.1],s:gs,d:0,m:re,one:1}]}),i.box(0,-.17,-3.74,1.04,.1,.16,$,.03),i.both(()=>{i.box(.46,-.08,-3.62,.18,.06,.1,_e,.012),i.box(.46,-.08,-3.675,.14,.035,.02,Ql,0),i.q>0&&i.turn(.66,.56,[[1.95,.05],[1.97,.085,$],[2.1,.085,$],[2.5,.075,Ne,.6],[2.5,.055,Ne,1],[2.3,.05,_e,0,.2],[2.3,.001,_e,0,.2]],12,{m:$}),i.q>1&&(i.pipe([[.46,.38,-1.95],[.5,.6,-1.3],[.5,.78,-.4],[.46,.76,.4],[.44,.64,1]],.028,_t,8,5),i.box(.3,.7,2,.12,.07,.14,$,.014),i.box(.56,.17,-2.5,.05,.04,.16,_t,.01),i.pipe([[.88,.2,1.5],[.95,.22,2],[.86,.18,2.6]],.034,At,7)),i.engine(.42,.1,3.1,.3)}),i.q>0&&(i.lift(0,-.35,-1.9,.3,1.1),i.lift(0,-.37,1,.36,1.2),i.foil([[[0,.62,2.5],[0,.6,2.75],.03],[[0,.98,2.7],[0,.98,2.82],.015]],{m:$,n:4,k:1})),i.lamp(0,.5,3.08,He,.05),.62)],Wn=(i,t,e,n)=>i.lamp(t,e,n,i.sx>0?jl:He),_s=(i,t,e,n,s,r,a=0,o=Ue)=>i.joint([t,e,n],[1,0,0],"ab",()=>i.at(t,e,n,a,0,0,()=>{if(i.box(0,.012,r/2,s,.022,r,o,.008),i.q>1)for(let l of[-.32,.32])i.box(l*s,.026,.02,.05,.02,.07,_t,.006)})),Eo=[()=>{},(i,t=1.84)=>i.both(()=>{let e=t+.15;i.pod([[-1.72,.27,.25,.23,-.16,e,2.5],[-1.2,.315,.29,.255,-.15,e-.01,2.6],[.3,.36,.32,.265,-.1,t+.06,2.7],[1.6,.35,.32,.26,-.07,t,2.7],[2.4,.3,.27,.235,-.06,t,2.5],[2.72,.26,.24,.225,-.06,t,2.3]],{cap:[0,"well"],cuts:[{z:[-1.72,-1.5],s:[0,1],d:0,m:Tt,one:1},{z:[-1.45,2.5],s:[.58,.92],d:0,m:Ve},{z:[-1.1,-.2],s:[-.075,.09],d:.012,q:1},{z:[.55,1.3],s:[-.07,.07],d:-.055,n:7,m:$},{z:[-.95,-.1],s:[.17,.33],d:.012},{z:[2.48,2.72],s:[0,1],d:0,m:re,one:1}]}),i.intake(e,-.15,-1.76,.235,.21,2.5,.62,{lip:.034}),i.turn(e,-.15,[[-2.68,.001],[-2.6,.018,_t],[-2.1,.082,re],[-1.7,.135,re],[-1.3,.14,$,0,.5]],16),_s(i,t+.03,.222,.35,.36,.7,.012),i.foil([[[.45,.04,-.75],[.5,.04,2.15],.22],[[t-.2,-.1,-.05],[t-.24,-.08,2],.14]],{k:5,flap:{a:[.12,.88],c:.8,d:"el"}}),i.foil([[[t+.32,-.12,.7],[t+.32,-.1,1.9],.06],[[t+.55,-.26,1.25],[t+.55,-.25,1.95],.025]],{m:Tt,k:2,n:5}),Wn(i,t+.545,-.25,1.62),i.q>1&&(i.pipe([[t-.3,.1,.4],[t-.34,.14,1.2],[t-.22,.13,2.2]],.022,_t,6),i.box(t-.05,.24,1.35,.12,.05,.2,$,.014),i.box(t+.1,.23,1.62,.07,.04,.1,_t,.01)),i.q>0&&i.lift(t+.05,-.37,.4,.17,1.8),i.engine(t,-.06,3,.24)}),i=>i.both(()=>{if(i.foil([[[.34,.02,-1.75],[.5,.03,2.7],.3],[[1.3,-.12,.02],[1.4,-.11,2.74],.2],[[2.35,-.3,1.62],[2.4,-.28,2.62],.07]],{k:6,n:9,flap:[{a:[.3,.96],c:.8,d:"el"},{a:[1.08,1.86],c:.78,d:"el",m:Tt}]}),_s(i,1.18,.012,1.2,.42,.62,.02),i.pod([[.35,.02,.02,.02,-.28,2.42],[.6,.07,.07,.07,-.28,2.42],[1.4,.16,.14,.24,-.26,2.42],[2.6,.16,.17,.26,-.24,2.42],[3.05,.09,.1,.13,-.22,2.42]],{m:Tt,n:18,k:2,cap:[1,$],cuts:[{z:[.35,.72],s:[0,1],d:0,m:re,one:1},{z:[1.5,2.1],s:[-.08,.08],d:-.025,n:5,m:$,q:1}]}),i.foil([[[2.44,-.14,1.75],[2.44,-.14,2.75],.06],[[2.5,.42,2.4],[2.5,.42,2.95],.025]],{k:2,flap:{a:[.15,.85],c:.7,d:"rud"}}),i.foil([[[2.44,-.42,1.8],[2.44,-.42,2.6],.05],[[2.48,-.72,2.25],[2.48,-.72,2.6],.02]],{m:ye,k:1}),Wn(i,2.6,-.25,1.5),i.q>0&&(i.lift(1.15,-.24,1.7,.22,1.2),i.foil([[[1.72,-.12,1.1],[1.72,-.14,2.3],.02],[[1.73,-.02,1.35],[1.73,-.02,2.2],.012]],{plate:1,k:1,m:ye})),i.q>1){for(let[t,e]of[[.95,.35],[1,.62],[1.05,.89]])i.box(t,.03,e,.2,.03,.1,$,.01);i.pipe([[.8,.09,.9],[.95,.07,1.4],[.9,.08,2.1]],.018,_t,6)}}),i=>i.both(()=>{i.foil([[[.24,0,-2.75],[.36,.02,-1.85],.1],[[1.7,.06,-1.95],[1.75,.07,-1.52],.04]],{m:Tt,k:4,flap:{a:[.3,.92],c:.68,d:"el"}}),i.foil([[[1.72,-.1,-2.05],[1.74,-.1,-1.42],.03],[[1.76,.26,-1.8],[1.78,.26,-1.44],.02]],{plate:1,m:ye,k:1}),i.foil([[[.4,.02,.35],[.5,.03,2.42],.24],[[2.3,-.36,1.55],[2.35,-.36,2.3],.07]],{k:6,n:8,flap:{a:[.35,.92],c:.76,d:"el"}}),i.foil([[[2.3,-.52,1.5],[2.34,-.52,2.42],.05],[[2.38,-.05,1.85],[2.42,-.05,2.46],.025]],{m:Tt,k:2}),_s(i,1.12,-.045,1.2,.4,.5,.03),Wn(i,2.38,-.3,1.52),i.q>0&&i.lift(1.2,-.27,1.6,.18,1.3),i.q>1&&i.pipe([[.7,.1,.9],[1.1,.02,1.02],[1.5,-.08,1.2]],.02,_t,6)}),(i,t=1.86)=>i.both(()=>{if(i.pod([[-1.92,.44,.33,.29,-.14,t+.05,6],[-1.2,.5,.39,.29,-.13,t+.05,5],[.2,.54,.43,.3,-.1,t+.03,5],[1.6,.54,.44,.3,-.08,t,5],[2.35,.47,.39,.29,-.06,t-.03,4.5],[2.62,.42,.35,.28,-.06,t-.04,4]],{n:32,cap:[0,"well"],cuts:[{z:[-1.92,-1.66],s:[0,1],d:0,m:Tt,one:1},{z:[-1.6,2.4],s:[.6,.9],d:0,m:$},{z:[-1.45,-.25],s:[-.07,.085],d:.035},{z:[-.1,.85],s:[-.07,.085],d:.035},{z:[1.05,1.95],s:[-.07,.085],d:-.07,n:7,m:$},{z:[-1.3,-.35],s:[.165,.335],d:.026},{z:[1.25,2.1],s:[.165,.335],d:.026},{z:[2.4,2.62],s:[0,1],d:0,m:re,one:1}]}),i.intake(t+.05,-.12,-1.96,.39,.265,6,.75,{lip:.045,n:32,m:$}),i.q>0)for(let e of[-.14,.14])i.foil([[[t+.05+e,-.38,-1.86],[t+.05+e,-.38,-1.5],.03],[[t+.05+e,.14,-1.86],[t+.05+e,.14,-1.5],.03]],{m:_t,k:1,n:5});if(_s(i,t+.02,.35,0,.6,.85,.002),i.box((t+.45)/2,.04,-.75,t-.5,.16,.42,$,.04),i.box((t+.45)/2,.06,1.75,t-.5,.18,.5,$,.04),i.foil([[[.8,0,-.5],[.8,0,1.5],.1],[[t-.45,-.02,-.5],[t-.45,-.02,1.5],.1]],{m:Ve,plate:1,k:1}),i.q>1){for(let e of[-.2,.55,1.25])i.pipe([[.85,.12,e],[(t+.45)/2,.2,e+.05],[t-.45,.14,e]],.036,e>.5&&e<1?At:_t,8);i.pipe([[t-.25,.34,1.4],[t-.3,.42,1.9],[t-.2,.36,2.45]],.03,_t,7),i.box(t+.3,.36,1.05,.14,.05,.12,$,.012);for(let e of[-1.1,-.5,.1,.6])for(let n of[-.12,.13])i.box(t+.6,n,e-.08,.03,.045,.045,_t,.008)}Wn(i,t+.6,.22,-1.52),i.q>0&&(i.lift(t+.03,-.41,-.6,.26,1.1),i.lift(t,-.4,1.2,.26,1.1)),i.engine(t,-.06,2.8,.34)})],xs=(i,t,e={})=>i.foil(t,{k:4,flap:{a:[.14,.88],c:.72,d:"rud"},...e}),To=(i,t,e,n,s,r,a={})=>i.both(()=>{i.foil([[[0,e+.02,n-.04],[0,e+.07,s-.04],r],[[t,e,n],[t,e+.05,s],r*.85]],{m:Tt,k:5,flap:{a:[.04,.95],c:.66,d:"drs"},...a}),i.q>1&&i.box(.05,e+.07,n+(s-n)*.66,.05,.05,.22,$,.012)}),wu=[()=>{},(i,t)=>i.both(()=>{xs(i,[[[.36,t-.2,1.05],[.36,t-.2,2.8],.12],[[.98,t+.72,2.45],[1.02,t+.74,3.2],.04]]),Wn(i,1,t+.76,2.85),i.q>1&&i.pipe([[.42,t-.08,1.7],[.5,t+.04,2.1],[.56,t+.08,2.6]],.016,_t,6)}),(i,t)=>{xs(i,[[[0,t-.15,.75],[0,t-.15,3],.15],[[0,t+.45,1.75],[0,t+.5,3.18],.1],[[0,t+1.15,2.68],[0,t+1.18,3.4],.05]],{flap:{a:[.25,1.6],c:.72,d:"rud"}}),i.pod([[2.35,.01,.01,.01,t+1.1],[2.65,.06,.06,.06,t+1.1],[3.2,.06,.06,.06,t+1.1],[3.55,.02,.02,.02,t+1.1]],{m:ye,n:12,k:2}),i.lamp(0,t+1.1,3.55,He),i.both(()=>i.foil([[[.02,t+1.08,2.7],[.02,t+1.09,3.35],.05],[[.95,t+.95,3.02],[.95,t+.96,3.4],.025]],{m:Tt,k:3,flap:{a:[.1,.9],c:.68,d:"el"}})),i.q>1&&i.intake(0,t+.06,.82,.07,.07,2.4,.2,{lip:.014,n:12,nofan:1})},(i,t)=>{i.both(()=>{i.foil([[[.45,t-.25,1.55],[.45,t-.25,2.7],.09],[[.62,t+.48,2.1],[.62,t+.52,2.95],.06]],{m:$,k:2}),i.foil([[[1.95,t+.2,2],[1.95,t+.2,3],.04],[[1.97,t+.85,2.3],[1.97,t+.85,3.08],.03]],{plate:1,k:2}),Wn(i,1.97,t+.87,2.6),i.q>1&&i.pipe([[.46,t-.05,2.62],[.58,t+.42,2.86]],.022,_t,7)}),To(i,1.93,t+.49,2,3.02,.1)},(i,t)=>i.both(()=>{xs(i,[[[.08,t-.2,1.25],[.08,t-.2,2.82],.14],[[1.5,t+.85,2.65],[1.55,t+.88,3.32],.045]],{proj:0}),Wn(i,1.54,t+.88,2.95)}),(i,t)=>{let e=i.seg(40,14),n=t+.2,s=2.3,r=1.35,a=i.seg(12,5),o=Array.from({length:e+1},(l,c)=>{let h=c/e*6.2831853,f=Math.cos(h),d=Math.sin(h);return Array.from({length:a},(m,g)=>{let y=g/a*6.2831853,p=r+Math.cos(y)*.075;return[f*p,n+d*p*.78,s+Math.sin(y)*.26]})});i.grid(o,{closed:1,all:1,m:(l,c)=>i.q>0&&Math.abs(c/a-.5)<.1?It:Tt,lit:.5}),i.both(()=>{i.foil([[[.3,t-.1,1.95],[.3,t-.1,2.62],.1],[[1.3,n,2.08],[1.3,n,2.56],.08]],{m:$,k:2}),i.q>0&&i.box(1.38,n,2.3,.1,.26,.4,ye,.03)}),i.q>0&&i.foil([[[0,t-.1,1.9],[0,t-.1,2.7],.08],[[0,n+1,2.12],[0,n+1,2.5],.05]],{m:$,k:2}),i.lamp(0,n+1.14,2.3,He,.05)}],Ru={kestrel:i=>{mr[0](i),i.apart(()=>Eo[1](i,1.62)),i.both(()=>{xs(i,[[[1.62,.08,1.05],[1.62,.08,2.66],.11],[[2,1.1,2.4],[2.06,1.14,3.22],.05]]),Wn(i,2.03,1.145,2.8)}),To(i,1.98,1.04,2.48,3.12,.08)},oortworks:i=>{mr[1](i),i.apart(()=>Eo[2](i)),wu[2](i,.62)},mamba:i=>{mr[2](i),i.both(()=>{i.foil([[[1.28,-.04,-.55],[1.36,0,2.05],.2],[[2.3,-.36,1.15],[2.35,-.36,1.98],.07]],{k:5,n:8,flap:{a:[.18,.9],c:.76,d:"el"}}),i.foil([[[2.32,-.55,1.05],[2.36,-.55,2.05],.05],[[2.4,-.05,1.45],[2.44,-.05,2.1],.025]],{m:Tt,k:2}),Wn(i,2.42,-.3,1.25),xs(i,[[[1,.3,1],[1,.28,2.6],.12],[[1.34,1.05,2.3],[1.38,1.06,3.02],.045]]),_s(i,1.05,.405,.35,.42,.62,.016),i.foil([[[1.42,.06,-1.7],[1.42,.06,-.7],.05],[[1.78,0,-1.1],[1.78,0,-.72],.025]],{m:Tt,k:1})})},taiga:i=>{mr[3](i),i.apart(()=>Eo[4](i,1.7)),i.both(()=>{i.foil([[[1.72,.25,1],[1.72,.25,2.5],.12],[[1.8,.95,1.85],[1.8,1,3.05],.08]],{k:2,plate:1,flap:{a:[.12,.86],c:.74,d:"rud"}}),i.q>1&&i.pipe([[1.6,.34,2.2],[1.7,.86,2.6]],.03,_t,7)}),To(i,1.86,.92,2.08,3.1,.12),i.both(()=>i.foil([[[1.9,.72,1.95],[1.9,.72,3.15],.05],[[1.9,1.2,2.05],[1.9,1.2,3.2],.04]],{plate:1,k:1,m:ye}))}};Object.assign(Ru,gu({body:pr,NEEDLE:bu,SPEAR:Eu,FORK:Tu,WEDGE:Au,fin:xs,wing:To,nav:Wn,flap:_s}));var _u={hornet:{g:[-.3,-.05,.1],k:[0,-.22,.5],a:[-.52,-.1,.3],r:[0,-.02,.3],e:[-.18,.12,-.3],p:[.42,.62,.35]},manta:{g:[-.1,.02,.7],k:[-.02,-.34,.5],a:[-.42,.02,.7],r:[0,0,.8],e:[-.2,0,-.3],p:[.46,.52,.45]},vulcan:{g:[-.45,.06,-.7],k:[.4,-.5,-.1],a:[-.24,-.22,0],r:[0,0,-.5],e:[.3,.3,.1],p:[.36,.42,-1.15]},reliquary:{g:[-.3,-.02,-.4],k:[.28,-.28,-.75],a:[-.24,-.15,.3],r:[0,-.06,.1],e:[-.1,0,.1],p:[.44,.8,0]},ophidian:{g:[-.14,-.06,.8],k:[-.17,-.2,.2],a:[-.72,0,.8],r:[0,0,-.9],e:[-.2,.1,.1],p:[.44,.7,-.5]},wraith:{g:[-.4,.02,-.8],k:[.08,-.34,-.1],a:[0,-.02,.7],r:[0,0,-.5],e:[-.4,.2,.1],p:[.36,.44,-1.55]},seraph:{g:[-.35,0,-.2],k:[-.17,-.86,.3],a:[-1.08,-.05,.9],r:[0,0,-.5],e:[-.25,.25,-.1],p:[.46,.66,.55]},blacksun:{g:[.1,.02,-.7],k:[.23,-.55,-1.8],a:[-.84,-.32,1],r:[0,-.02,0],e:[-.35,-.2,.1],p:[.42,.42,-.8]},kestrel:{},oortworks:{},mamba:{p:[.4,.66,.65]},taiga:{p:[.56,.78,.4]}};function mg(i,t,e,n={}){let[s,,r,a,o,l]=t,c=(m,g,y,p)=>m?i.at(m[0]+y[0]*(1-p),m[1]+y[1]*(1-p),m[2]+y[2]*(1-p),0,0,0,g,p):g(),h=t[6]||0,f=t[7]||0,d=h?Math.max(1,o):o;if(d){let m=(1.5+d*.16)*(h===3?.72:h===4?.42:h===5?.95:1),g=(.05+d*.008)*(h===3?1.7:h===2?.62:1);i.both(()=>c(n.g,()=>{i.pod([[-1.75,.13,.11,.12,-.3,.92,3.5],[-1.4,.17,.15,.15,-.3,.92,3.5],[-.7,.16,.14,.14,-.3,.92,3.5],[-.35,.08,.08,.08,-.28,.92,3]],{m:$,n:16,k:1,cuts:[{z:[-1.3,-.8],s:[-.08,.08],d:-.02,n:4,m:_e,q:1}]});let y=(p,u)=>{if(i.turn(p,u,[[-1.6-m,g*.5,_e,0,.2],[-1.6-m,g*1.5,_t],[-1.42-m,g*1.5,_t],[-1.4-m,g,$],[-2.3+(h===4?.3:0),g,$],[-2.28+(h===4?.3:0),g*1.45,$],[-1.75,g*1.45,$],[-1.7,g*1.7,_t],[-1.6,g*1.7,_t]],12),h===2)for(let x=0;x<3;x++)i.turn(p,u,[[-1.7-m*(.4+x*.22),g],[-1.69-m*(.4+x*.22),g*1.9,It],[-1.63-m*(.4+x*.22),g*1.9,It],[-1.62-m*(.4+x*.22),g]],10,{lit:.8});else if(h===3)i.box(p,u,-1.5-m,g*4.2,g*2.4,.2,$,.02),i.box(p,u,-1.5-m,g*4.4,g*1.1,.07,_e,.01),i.turn(p,u,[[-2,g*1.2],[-1.98,g*2.1,Tt],[-1.8,g*2.1,Tt],[-1.78,g*1.2]],14);else if(h===4)for(let x=0;x<4;x++)i.turn(p,u,[[-1.92-x*.13,g*.9],[-1.91-x*.13,g*(2.6-x*.3),x&1?_t:It],[-1.85-x*.13,g*(2.6-x*.3),x&1?_t:It],[-1.84-x*.13,g*.9]],14,{lit:.9});else if(h===5){for(let x of[-1,1])i.box(p,u+x*g*1.8,-1.75-m*.5,g*1.3,g*.9,m*1,_t,.008);i.box(p,u,-1.75-m*.5,g*.9,g*1.4,m*.96,It,.004,{lit:.8}),i.turn(p,u,[[-1.72-m,.001],[-1.68-m,g*1.2,It],[-1.62-m,g*2.3,_t],[-1.5-m,g*2.3,_t]],14,{lit:1})}else if(i.q>1)for(let x=0;x<4;x++)i.turn(p,u,[[-2.22+x*.12,g*1.45],[-2.2+x*.12,g*1.75,_t],[-2.16+x*.12,g*1.75,_t],[-2.14+x*.12,g*1.45,_t]],10)};d>2||h===2?(y(.86,-.3),y(.99,-.3)):y(.92,-.3)},[.92,-.3,-1.2],.78))}if(f){let[m,g,y]=n.p||[.46,.62,.55],p=[0,.02,.024,.036,.03,.03][f]||.025,u=[0,.4,.62,.42,.6,.75][f]||.5;i.pipe([[m-.12,g-.24,y-.12],[m,g-.1,y-.08],[m,g,y]],.024,_t,7),i.box(m,g+.02,y+.08,.09,.11,.3,$,.018),i.box(m,g-.08,y-.02,.05,.14,.07,_e,.012);for(let x of f===3?[-.035,.035]:f===2?[-.02,.02]:[0])i.turn(m+x,g+.03,[[y+.2,p],[y+.2+u,p,_t],[y+.2+u,p*1.5,$],[y+.28+u,p*1.5,$],[y+.28+u,p*.6,_e,0,.2]],10);(f>3||f===1)&&i.turn(m,g+.03,[[y+.24,p],[y+.26,p*2,It],[y+.34,p*2,It],[y+.36,p]],10,{lit:1}),i.q>0&&i.box(m,g+.1,y+.02,.03,.05,.12,He,.008)}if(l){let m=.16+l*.012,g=m*2.5;i.both(()=>c(n.k,()=>{i.box(1.22,.62,.72,g,g,1.4,$,.04),i.box(1.22,.62,.02,g*1.04,g*1.04,.07,_t,.02),i.box(1.05,.36,.8,.1,.4,.8,re,.02),i.q>0&&i.box(1.22,.62+g/2,.75,g*.7,.02,.9,Tt,.006);let y=l>3?[[-1,-1],[1,-1],[-1,1],[1,1]]:l>1?[[-1,0],[1,0]]:[[0,0]];for(let[p,u]of y){let x=1.22+p*m*.6,S=.62+u*m*.6;i.turn(x,S,[[-.02,m*.56],[-.03,m*.56,_e],[-.03,m*.5,_e],[.12,m*.48,_e,0,.2]],12,{up:[0,0,-1]}),i.turn(x,S,[[-.34,.001],[-.28,m*.18,He],[-.18,m*.34,Ql],[0,m*.42,ye],[.1,m*.42,ye,0,.3]],12)}i.q>1&&i.engineLite(1.22,.62,1.44,m*.6)},[1.22,.62,.72],.66))}if(r){let m=.2+r*.05,g=e;i.both(()=>c(n.a,()=>{if(i.foil([[[2.12+g,.05-m*.5,-1.3-r*.12],[2.12+g,.05-m*.5,2.2],.09+r*.012],[[2.2+g,.1+m,-.7],[2.2+g,.1+m,1.7+r*.1],.07+r*.01]],{m:$,plate:1,k:2,proj:1}),i.q>0)for(let y=0;y<3;y++)i.box(2.21+g+r*.004,.09+m*.2,-.5+y*.85,.06,m*.9,.66,r>2?Tt:re,.02);if(i.q>1)for(let y=0;y<6;y++)i.box(2.25+g+r*.004,.09+m*.2+(y&1?.3:-.3)*m,-.72+(y>>1)*.85,.03,.035,.035,_t,.008);i.box(1.1+g/2,.02,1.8,2.1+g,.08,.16,$,.02),i.box(1.1+g/2,.02,-.55,2.1+g,.07,.12,$,.02)},[2.12,.05,.5],.6))}if(a){let m=.75+a*.17,g=-3-a*.05;i.both(()=>c(n.r,()=>{if(i.foil([[[0,-.1,g-.8],[0,-.1,g-.18],.2+a*.03],[[m,-.14,g+.22],[m,-.14,g+.62],.13+a*.02]],{m:_t,k:3,n:6}),i.foil([[[.05,-.1,g-.2],[.05,-.1,g-.02],.26],[[m-.05,-.14,g+.6],[m-.05,-.14,g+.75],.2]],{m:Tt,plate:1,k:2}),i.box(.34,-.14,g+.95,.13,.13,1.5,$,.03),i.q>0)for(let y=0;y<2+a;y++){let p=(y+.8)/(2.4+a);i.at(m*p,-.12-.03*p,g-.76+.98*p,0,-.75,0,()=>i.turn(0,0,[[-.2,.001],[0,.05,_t],[.12,.055,re]],8))}},[0,-.1,-3],.74))}s>1&&i.both(()=>c(n.e,()=>{i.pod([[1.45,.03,.03,.03,.44,.62],[1.7,.11,.11,.11,.45,.62],[2.75,.12+s*.01,.13,.13,.4,.62]],{m:$,n:14,k:2,cap:[1,0],cuts:[{z:[1.9,2.4],s:[.12,.38],d:-.018,n:5,m:_e,q:1}]}),i.engineLite(.62,.4,2.98,.13+s*.01),i.box(.6,.3,2.1,.06,.16,.5,$,.015)},[.62,.4,2.2],.8))}ms.prototype.engineLite=function(i,t,e,n){this.turn(i,t,[[e-.3,n*.9],[e-.28,n*1.1,_t],[e-.2,n*1.1,_t],[e-.18,n,$],[e+.12,n*.86,Ne,1],[e+.12,n*.74,Ne,1],[e-.05,n*.7,$,0,.5],[e-.06,.001,It]],14,{lit:.7})};var xu={kestrel:["TETHER","HELIO+"],oortworks:["OORT FREIGHT","LAGRANGE 5"],mamba:["NULL-G COLA","TETHER"],taiga:["HARD VACUUM","OORT FREIGHT"],custom:["PERIGEE","HELIO+"]},ei=6.2831853,nc=i=>Math.sin(i),bo=i=>{let t=parseInt(i.slice(1),16);return((t>>16)*.3+(t>>8&255)*.59+(t&255)*.11)/255},je=(i,t)=>{let e=parseInt(i.slice(1),16),n=s=>Math.round(t>0?s+(255-s)*t:s*(1+t));return`rgb(${n(e>>16)},${n(e>>8&255)},${n(e&255)})`},gg=i=>i.pat===void 0&&!(i.craft&&i.craft.pattern)?null:{...i.craft||{},num:i.craft?i.craft.num:i.num,pattern:(i.craft&&i.craft.pattern||i.pat||1)-1};function _g(i,t,e,n){let s=document.createElement("canvas");s.width=s.height=e;let r=s.getContext("2d"),a=i.custom||gg(i),o=a?"custom":i.id,[l,c,h]=i.c,f=e/Fi;a&&(t=a.num),r.fillStyle=l,r.fillRect(0,0,e,e),r.textAlign="center",r.textBaseline="middle",r.lineJoin="round";let d=I=>{r.save(),r.beginPath(),r.rect(0,0,e,e*Ge[1]),r.clip(),r.transform(0,-f,f,0,ps*f,Mo*f),I(),r.restore()},m=I=>{for(let U of[0,1])r.save(),r.beginPath(),r.rect(0,e*Ge[U+1],e,e*(Ge[2]-Ge[1])),r.clip(),r.transform(U?f:-f,0,0,hr*e,ps*f,(Ge[U+1]+So*hr)*e),I(U?1:-1),r.restore()},g=o==="mamba"||a&&a.body===2?-1.5:-2.35,y=I=>m(U=>{r.save(),r.beginPath(),r.rect(U>0?-5.5:5.5-(g<-2?5.95:6.65),-1.68,g<-2?5.95:6.65,g<-2?.9:.78),r.clip(),r.translate(g*U,-1.22),I(U),r.restore()}),p=(I,U)=>y(D=>u(I,U.map(([O,k])=>[O*D,-k]))),u=(I,U)=>{r.fillStyle=I,r.beginPath(),U.forEach(([D,O],k)=>r[k?"lineTo":"moveTo"](D,O)),r.closePath(),r.fill()},x=(I,U)=>{for(let D of[1,-1])u(I,U.map(([O,k])=>[O*D,k]))},S=(I,U)=>m(D=>u(I,U.map(([O,k])=>[O*D,-k]))),v=(I,U,D,O,k,Z={})=>{r.save(),r.translate(U,D),Z.turn&&r.rotate(Z.turn),r.scale(O/100,O/100),r.font=`${Z.w||900} 100px Archivo`;try{r.fontStretch=Z.wide||"expanded"}catch{}Z.sk&&r.transform(1,0,Z.sk,1,0,0);let tt=r.measureText(I).width,H=(Z.max||1e9)/(O/100);tt>H&&r.scale(H/tt,1),Z.edge&&(r.strokeStyle=Z.edge,r.lineWidth=Z.ew||16,r.strokeText(I,0,0)),r.fillStyle=k,r.fillText(I,0,0),r.restore()},A=bo(l)>.5?"#17181c":"#f4f0e6",b=bo(l)>.5?"rgba(20,20,24,.75)":"rgba(255,255,255,.75)";if(o==="kestrel"){let I=je(c,-.28),U=je(l,-.12);d(()=>{x(U,[[.62,-.9],[2.6,-2.4],[2.6,.4],[.62,1.7]]),x(c,[[0,-4.6],[.6,-4.6],[.6,-2.55],[.2,-2.1],[0,-2.1]]),x(h,[[0,-2.02],[.2,-2.02],[.6,-2.47],[.6,-2.38],[.21,-1.94],[0,-1.94]]),x(c,[[.45,.75],[2.7,-.75],[2.7,.35],[.45,1.75]]),x(I,[[.45,1.85],[2.7,.45],[2.7,.75],[.45,2.1]]),x(h,[[.45,2.18],[2.7,.83],[2.7,.92],[.45,2.27]]),x(c,[[0,1.1],[.42,1.55],[.42,2.3],[0,1.85]]),x(c,[[1.2,2.3],[2.7,2.1],[2.7,3.6],[1.2,3.6]]);for(let D of[1,-1])for(let O=0;O<9;O++)for(let k=0;k<7;k++){let Z=.05*(1-O/9);r.fillStyle=c,r.beginPath(),r.arc(D*(.55+k*.3+(O&1)*.15),.62-k*.2-O*.12-(O&1)*.1,Z,0,ei),r.fill()}}),S(c,[[-4.7,.6],[-2.5,.6],[-2.2,-.8],[-4.7,-.8]]),S(h,[[-2.42,.6],[-2.32,.6],[-2.02,-.8],[-2.12,-.8]]),S(c,[[.1,.62],[1.5,.62],[.7,-.8],[-.7,-.8]]),S(I,[[1.6,.62],[1.95,.62],[1.15,-.8],[.8,-.8]]),S(c,[[.9,.42],[3.5,.42],[3.5,1.95],[.9,1.95]]),S(l,[[.9,.42],[2.2,.42],[2.75,1],[2.6,1]]),S(h,[[1.7,.42],[1.85,.42],[3.1,1.35],[2.95,1.35]]),p(l,[[-3,.6],[3,.6],[3,-.6],[-3,-.6]]),p(c,[[.55,.5],[2,.5],[1.4,-.5],[-.05,-.5]]),p(I,[[2.1,.5],[2.3,.5],[1.7,-.5],[1.5,-.5]]),p(h,[[.45,.5],[.52,.5],[-.08,-.5],[-.15,-.5]])}else if(o==="oortworks"){let I=je(l,.13),U=je(l,-.35);d(()=>{x(U,[[0,-1.2],[.5,-1.2],[2.7,2.2],[2.7,3.2],[1.9,3.2],[0,.4]]),x(c,[[0,-5.3],[.6,-5.3],[.6,-3.62],[0,-3.3]]),x(h,[[0,-3.2],[.6,-3.52],[.6,-3.4],[0,-3.08]]),x(c,[[.42,-1.75],[.62,-1.75],[2.75,1.95],[2.75,2.45],[2.2,1.75],[.5,-1]]),x(h,[[.5,-.82],[2.2,1.95],[2.12,1.98],[.5,-.62]]),x(I,[[.6,.2],[1.9,2.35],[1.5,2.35],[.6,.9]]),x(c,[[0,2.1],[.26,2.25],[.26,3.3],[0,3.3]]);let D=7,O=()=>(D=D*16807%2147483647)/2147483647;for(let k=0;k<150;k++){let Z=O()<.12?.022:.01;r.fillStyle=O()<.2?c:h,r.globalAlpha=.35+O()*.6,r.beginPath();let tt=(O()*2-1)*2.6,H=-2.6+O()*5.4;r.arc(tt,H,Z,0,ei),r.fill()}r.globalAlpha=1}),S(c,[[-5.4,.6],[-3.6,.6],[-3.35,-.8],[-5.4,-.8]]),S(h,[[-3.5,.6],[-3.38,.6],[-3.13,-.8],[-3.25,-.8]]),S(c,[[-3,.03],[3.3,.05],[3.3,0],[-2.9,-.02]]),S(c,[[1.9,.75],[2.35,1.25],[3.5,1.25],[3.5,1.9],[2.6,1.9],[1.35,.75]]),S(h,[[1.25,.75],[1.1,.75],[2.4,1.9],[2.52,1.9]]),p(l,[[-3,.6],[3.3,.6],[3.3,-.8],[-3,-.8]]),p(c,[[2.2,.6],[3.2,.6],[3.2,.2],[2.2,.05]])}else if(o==="mamba"){let I=je(l,-.45),U=je(l,.1);d(()=>{x(I,[[0,-4.2],[.62,-4.2],[.7,3.2],[0,3.2]]);let D=.17;for(let O=-27;O<20;O++)for(let k=-17;k<18;k++){let Z=(k+(O&1?.5:0))*D*1.12,tt=O*D*.97,H=Math.min(Math.abs(Math.abs(Z)-1)/.55,1.4),lt=Math.max(0,1-H)*(.55+.45*Math.sin(tt*1.9+Math.abs(Z)*2));if(Math.abs(Z)>1.75||lt<.06)continue;let V=D*.62*Math.min(1,.25+lt);r.fillStyle=lt>.5?c:je(c,-.35),r.beginPath(),r.moveTo(Z,tt-V*1.15),r.lineTo(Z+V*.85,tt),r.lineTo(Z,tt+V*1.15),r.lineTo(Z-V*.85,tt),r.fill()}x(c,[[.6,-4.2],[1.3,-4.2],[1.3,-3.2],[.88,-2.95],[.6,-3.2]]),x(c,[[1.7,.2],[2.7,.7],[2.7,1.3],[1.7,.7]]),x(U,[[1.7,.8],[2.7,1.4],[2.7,1.6],[1.7,1]]),x(c,[[0,2.15],[.4,2.35],[.4,2.55],[0,2.35]])}),S(I,[[-4,.4],[3,.4],[3,-.8],[-4,-.8]]),S(c,[[.95,.3],[3.4,.3],[3.4,1.3],[.95,1.3]]),S(l,[[2,.3],[2.35,.3],[2.9,1.3],[2.55,1.3]]),p(l,[[-4.2,.6],[3,.6],[3,-.6],[-4.2,-.6]]),p(I,[[-4,-.24],[3,-.12],[3,-.6],[-4,-.6]]),p(c,[[-4.2,.5],[-3.3,.5],[-2.8,-.6],[-4.2,-.6]]),y(D=>{for(let O=0;O<11;O++)for(let k=0;k<3;k++){let Z=-2.6+O*.2+(k&1)*.1,tt=.2-k*.11,H=.075*(1-O/11)+.012;u(k<2?c:je(c,-.35),[[Z,tt+H],[Z+H*1.2,tt],[Z,tt-H],[Z-H*1.2,tt]].map(([lt,V])=>[lt*D,-V]))}})}else if(o==="taiga"){let I=je(l,-.4);d(()=>{x(c,[[0,-4],[1.2,-4],[1.2,-3.1],[0,-3.1]]),x(h,[[0,-3.02],[1.2,-3.02],[1.2,-2.94],[0,-2.94]]);for(let U=0;U<9;U++)x(U%2?h:c,[[-.02+U*.13,-4],[.11+U*.13,-4],[.24+U*.13,-3.62],[.11+U*.13,-3.62]]);x(I,[[.5,-2.2],[.96,-2.2],[.96,3.3],[.5,3.3]]),x(c,[[.44,-2.2],[.5,-2.2],[.5,3.3],[.44,3.3]]),x(c,[[1,-1.7],[2.8,-1.7],[2.8,-.9],[1,-.9]]),x(h,[[1,-.82],[2.8,-.82],[2.8,-.72],[1,-.72]]),x(I,[[1,1.15],[2.8,1.15],[2.8,3.2],[1,3.2]]);for(let U of[1,-1])for(let D=0;D<6;D++){let O=U*(1.24+D%3*.36),k=1.62+(D>2?.55:0);u(c,[[O,k-.22],[O+.13,k+.02],[O+.05,k+.02],[O+.16,k+.2],[O-.16,k+.2],[O-.05,k+.02],[O-.13,k+.02]])}}),S(c,[[-4,.6],[-2.9,.6],[-2.9,-.8],[-4,-.8]]),S(h,[[-2.82,.6],[-2.72,.6],[-2.72,-.8],[-2.82,-.8]]),S(c,[[-1.7,.6],[-.9,.6],[-.9,-.8],[-1.7,-.8]]),S(I,[[.95,.6],[3.4,.6],[3.4,-.8],[.95,-.8]]),m(()=>{for(let U=0;U<26;U++)u(U%2?h:c,[[-3.4+U*.26,.26],[-3.14+U*.26,.26],[-3.24+U*.26,.36],[-3.5+U*.26,.36]])}),S(l,[[.9,.42],[3.4,.42],[3.4,1.3],[.9,1.3]]),S(c,[[2.3,.42],[2.75,.42],[3.2,1.3],[2.75,1.3]]),S(h,[[2.8,.42],[2.92,.42],[3.37,1.3],[3.25,1.3]]),p(l,[[-3,.6],[3,.6],[3,-.6],[-3,-.6]]),p(c,[[-1.72,.6],[-.9,.6],[-.9,-.6],[-1.72,-.6]]),p(h,[[-.84,.6],[-.74,.6],[-.74,-.6],[-.84,-.6]]),p(I,[[1,.6],[3,.6],[3,-.6],[1,-.6]]),y(U=>{for(let D=0;D<20;D++)u(D%2?h:c,[[U*(-.74+D*.09),.3],[U*(-.65+D*.09),.3],[U*(-.7+D*.09),.37],[U*(-.79+D*.09),.37]])})}else _(a);function _(I){let U=l,D=c,O=h,k=I.pattern,Z=je(U,bo(U)>.5?-.12:.12);if(d(()=>x(Z,[[.62,.9],[2.9,-.4],[2.9,3.6],[.62,3.6]])),S(Z,[[.9,.6],[3.6,.6],[3.6,-.8],[.4,-.8]]),k!==4&&p(U,[[-4.2,.6],[3.3,.6],[3.3,-.8],[-4.2,-.8]]),p(Z,[[1,.6],[3.3,.6],[3.3,-.8],[.5,-.8]]),k===1&&(d(()=>{x(D,[[0,-5.4],[2.9,-5.4],[2.9,-2.4],[.6,-2.2],[0,-1.7]]),x(O,[[0,-1.6],[.6,-2.1],[2.9,-2.3],[2.9,-2.1],[.6,-1.86],[0,-1.36]]),x(D,[[1.2,1.7],[2.9,1.3],[2.9,3.7],[1.2,3.7]])}),S(D,[[-5.4,.7],[-2,.7],[-2.5,-.8],[-5.4,-.8]]),S(O,[[-1.9,.7],[-1.7,.7],[-2.2,-.8],[-2.4,-.8]]),p(D,[[-4.2,.6],[-.9,.6],[-1.4,-.8],[-4.2,-.8]]),p(O,[[-.8,.6],[-.62,.6],[-1.12,-.8],[-1.3,-.8]]),S(D,[[1.9,1.95],[3.6,1.95],[3.6,1.2],[1.9,1.2]])),k===2&&(d(()=>{x(D,[[.09,-5.4],[.33,-5.4],[.33,3.7],[.09,3.7]]),x(O,[[.39,-5.4],[.45,-5.4],[.45,3.7],[.39,3.7]]),x(D,[[1.7,-4],[2.05,-4],[2.05,3.7],[1.7,3.7]])}),S(D,[[-5.4,.02],[3.6,.02],[3.6,-.14],[-5.4,-.14]]),S(O,[[-5.4,.1],[3.6,.1],[3.6,.06],[-5.4,.06]]),p(D,[[-4.2,.02],[3.3,.02],[3.3,-.14],[-4.2,-.14]]),p(O,[[-4.2,.1],[3.3,.1],[3.3,.06],[-4.2,.06]]),S(D,[[2,.6],[2.3,.6],[3.2,1.95],[2.9,1.95]])),k===3){for(let tt=0;tt<4;tt++){let H=-3.2+tt*1.7;d(()=>x(tt%2?O:D,[[0,H],[2.9,H+1.67],[2.9,H+2.27],[0,H+.6]])),S(tt%2?O:D,[[H+.35,.7],[H+.95,.7],[H+1.7,-.8],[H+1.1,-.8]]),p(tt%2?O:D,[[H+.9,.6],[H+1.45,.6],[H+2,-.7],[H+1.45,-.7]])}S(D,[[1.6,.7],[2.1,.7],[2.9,1.95],[2.4,1.95]])}if(k===4&&(d(()=>{r.fillStyle=D,r.fillRect(0,-6,3,12),r.fillStyle=O,r.fillRect(-.05,-6,.1,12)}),r.fillStyle=D,r.fillRect(0,e*Ge[1],e,e*(Ge[2]-Ge[1]))),k===5&&(d(()=>{r.fillStyle=D;for(let H=-11;H<11;H++)for(let lt=0;lt<13;lt++)H+lt&1&&r.fillRect(H*.27,.3+lt*.27,.27,.27);x(O,[[0,.05],[2.9,.05],[2.9,.25],[0,.25]])}),m(H=>{r.fillStyle=D;for(let lt=0;lt<13;lt++)for(let V=-7;V<3;V++)lt+V&1&&r.fillRect(H>0?.3+lt*.27:-.3-lt*.27-.27,V*-.27,.27,.27)}),y(H=>{r.fillStyle=D;for(let lt=0;lt<11;lt++)for(let V=-4;V<4;V++)lt+V&1&&r.fillRect(H>0?.3+lt*.27:-.3-lt*.27-.27,V*-.27,.27,.27);u(O,[[H*.05,-.6],[H*.24,-.6],[H*.24,.6],[H*.05,.6]])})),k===7){let tt=(V,nt,it)=>(st,vt)=>{let Vt=[];for(let Et=0;Et<=8;Et++){let Zt=Et/8*nt,se=(Et&1?1:2.6)*vt*(.75+.35*nc(Et*2.3));Vt.push([Zt,V+se])}return Vt},H=(V,nt,it,ct,st,vt,Vt)=>{r.fillStyle=vt,r.beginPath(),st(0,it-6,1);for(let Et=0;Et<=V;Et++){let Zt=Et/V*nt,se=ct*Vt*(Et&1?.24:.75+.35*nc(Et*2.3));st(Zt,it+se),Et<V&&st((Et+.5)/V*nt,it+ct*Vt*.12)}st(nt,it-6),r.closePath(),r.fill()};d(()=>{for(let V of[1,-1])for(let[nt,it]of[[D,1.15],[O,.78],[je(D,.55),.42]])H(6,.95,-2.7,2.5,(ct,st,vt)=>r[vt?"moveTo":"lineTo"](ct*V,st),nt,it),H(6,2.95,0,1.7,(ct,st,vt)=>r[vt?"moveTo":"lineTo"](ct*V,st<-5?st:st+Math.max(0,ct-.8)*.35),"rgba(0,0,0,0)",it),r.save(),r.beginPath(),r.rect(V>0?.95:-3,-6,2.05,12),r.clip(),H(8,2.95,-.55,1.7,(ct,st,vt)=>r[vt?"moveTo":"lineTo"](ct*V,st<-5?st:st+Math.max(0,ct-.8)*.4),nt,it),r.restore()});let lt=V=>{for(let[nt,it]of[[D,1.15],[O,.78],[je(D,.55),.42]])V(nt,it)};m(V=>lt((nt,it)=>H(5,1.6,-2.7,2.4,(ct,st,vt)=>r[vt?"moveTo":"lineTo"](st*V,.8-ct),nt,it))),y(V=>lt((nt,it)=>H(5,1.2,-1.3,1.8,(ct,st,vt)=>r[vt?"moveTo":"lineTo"](st*V,.6-ct),nt,it)))}if(k===8){let tt=(H,lt,V)=>{for(let it=30;it>=-30;it--)for(let ct=-V;ct<=V;ct++){let st=(ct+(it&1?.5:0))*.2,vt=it*.2*.62,Vt=Math.max(.12,1-Math.abs(st)/lt);r.beginPath(),H(st,vt,.11200000000000002),r.fillStyle=je(D,-.5+.55*Vt+.12*nc(ct*3.7+it*1.9)),r.fill(),r.strokeStyle=je(U,-.4),r.lineWidth=.018,r.stroke(),r.beginPath(),H(st,vt-.024,.04000000000000001),r.fillStyle=O,r.globalAlpha=.5*Vt,r.fill(),r.globalAlpha=1}};d(()=>tt((H,lt,V)=>r.arc(H,lt,V,0,ei),3,15)),m(H=>tt((lt,V,nt)=>r.arc(V*H,lt,nt,0,ei),3,8)),y(H=>tt((lt,V,nt)=>r.arc(V*H,lt,nt,0,ei),2,5))}if(k===9){let tt=11,H=()=>(tt=tt*16807%2147483647)/2147483647,lt=(V,nt,it,ct,st)=>{for(let vt=0;vt<nt;vt++){let Vt=Math.round(H()*it/.12)*.12,Et=ct+H()*(st-ct);r.strokeStyle=vt%5?D:O,r.lineWidth=vt%5?.028:.05,r.beginPath(),V(Vt,Et,1);for(let Zt=0;Zt<5;Zt++)Zt&1?Vt=Math.max(0,Math.min(it,Vt+(H()<.5?-1:1)*.12*(1+Math.floor(H()*3)))):Et+=.24+H()*.7,V(Vt,Et);r.stroke(),r.beginPath(),V(Vt,Et,2),r.fillStyle=vt%5?D:O,r.fill()}};d(()=>{for(let V of[1,-1])tt=11,lt((nt,it,ct)=>ct===2?r.arc(nt*V,it,.045,0,ei):r[ct?"moveTo":"lineTo"](nt*V,it),80,2.8,-4.6,3.2)}),m(V=>{tt=23,lt((nt,it,ct)=>ct===2?r.arc(it*V,nt-.9,.035,0,ei):r[ct?"moveTo":"lineTo"](it*V,nt-.9),60,1.8,-4.6,3)}),y(V=>{tt=5,lt((nt,it,ct)=>ct===2?r.arc(it*V,nt-.5,.035,0,ei):r[ct?"moveTo":"lineTo"](it*V,nt-.5),30,1,-2.6,2.6)})}if(k===10){let tt=7,H=()=>(tt=tt*16807%2147483647)/2147483647,lt=(V,nt)=>{for(let it=0;it<46;it++){let ct=(H()*2-1)*V,st=(H()*2-1)*nt,vt=.5+H()*1.1,Vt=r.createRadialGradient(ct,st,0,ct,st,vt),Et=H()<.55?D:O;Vt.addColorStop(0,Et+"66"),Vt.addColorStop(.5,Et+"22"),Vt.addColorStop(1,Et+"00"),r.fillStyle=Vt,r.fillRect(ct-vt,st-vt,vt*2,vt*2)}for(let it=0;it<420;it++){let ct=H();r.fillStyle=ct<.12?O:ct<.3?D:"#fff",r.globalAlpha=.3+H()*.7,r.beginPath(),r.arc((H()*2-1)*V,(H()*2-1)*nt,ct<.05?.035:.006+H()*.012,0,ei),r.fill()}r.globalAlpha=1};d(()=>lt(3,5.5)),m(()=>lt(5.5,1.9)),y(()=>lt(3,.9))}if(k===6)for(let tt=0;tt<14;tt++){let H=-4.9+tt*.66,lt=.2+tt*37%10*.018;d(()=>x(D,[[0,H],[.45,H-.18],[.95,H-.26],[1.8,H-.02],[2.9,H+.1],[2.9,H+.1+lt*.5],[1.8,H+lt],[.95,H+lt*.5],[.45,H+lt*.55],[0,H+lt*1.5]])),S(D,[[H-.1,.7],[H+lt,.7],[H+.25+lt*.4,0],[H+.1+lt,-.8],[H-.05,-.8],[H+.12,0]]),p(D,[[H-.1,.6],[H+lt,.6],[H+.25+lt*.4,0],[H+.1+lt,-.7],[H-.05,-.7],[H+.12,0]])}}let[M,R]=xu[o==="custom"&&!i.custom&&xu[i.id]?i.id:o],P=(i.custom?"Lagrange 5":i.name).toUpperCase();if(o==="kestrel"&&(d(()=>{v(t,0,1,.34,l,{max:.24});for(let I of[1,-1])v(t,I*1.69,-.52,.5,h,{max:.44}),v(M,I*1.05,.98,.17,"#fff",{turn:-I*.56,max:.8});v(t,0,-2.92,.4,l,{max:.34})}),m(I=>{v(M,I*-1.55,-.1,.13,h,{max:.95}),v(t,I*-2.75,-.05,.2,"#fff"),v(R,I*2.4,-.66,.17,"#fff",{max:.6,edge:h,ew:14})}),y(I=>{v(P,I*-.66,.14,.16,h,{max:.78}),v(t,I*1.95,.1,.3,h,{max:.4})})),o==="oortworks"&&(d(()=>{v(t,0,-2.75,.34,c,{max:.3});for(let I of[1,-1])v(t,I*1.36,1.35,.6,h,{max:.62}),v(M,I*.98,2,.13,c,{max:.72})}),m(I=>{v(P,I*-1.95,-.09,.12,h,{max:1.2}),v(t,I*2.35,-1.05,.42,h,{max:.5}),v(R,I*2.02,-.16,.12,h,{max:.62})})),o==="mamba"&&(d(()=>{for(let I of[1,-1])v(t,I*.9,-2.9,.26,l,{max:.24}),v(t,I*1.82,1.32,.36,h,{max:.42});v(t,0,2.44,.24,l,{max:.3})}),m(I=>{v(M,I*1.95,-.62,.15,h,{max:.62,sk:-I*.2})}),y(I=>{v(P,I*.02,-.08,.16,"#fff",{max:1}),v(t,I*1.78,.02,.34,c,{max:.5}),v(R,I*-1.62,.2,.09,c,{max:.6})})),o==="taiga"&&(d(()=>{v(t,0,2.45,.52,c,{max:.6}),v(t,0,-2.55,.5,h,{max:.6});for(let I of[1,-1])v(M,I*1.73,-1.38,.17,h,{max:.6}),v(t,I*1.73,.44,.5,c,{max:.6})}),m(I=>{v(P,I*.55,-.15,.17,c,{max:1.2}),v(t,I*-1.3,-.07,.24,l),v(R,I*2.02,-.66,.14,c,{max:.7,sk:-I*.2})}),y(I=>{v(t,I*-1.12,.1,.36,h,{max:.36}),v(P,I*.38,.12,.2,c,{max:.78})})),a){let I=String(t),U={edge:l,ew:24},D={edge:l,ew:14};d(()=>{v(I,0,2.42,.4,h,{...U,max:.42});for(let O of[1,-1])v(I,O*1.86,.62,.42,h,{...U,max:.5}),v(M,O*1.2,1.85,.13,h,{...D,max:.7});v(I,0,-2.92,.32,h,{...U,max:.3})}),m(O=>{v(P,O*-1.6,-.08,.13,h,{...D,max:1.1}),v(I,O*2.3,-1.05,.4,h,{...U,max:.5}),v(R,O*.6,-.12,.13,h,{...D,max:.7})}),y(O=>{v(I,O*-.62,.1,.28,h,{...U,max:.5}),v(R,O*.2,.1,.13,h,{...D,max:.7})})}e>1e3&&(d(()=>{for(let I of[1,-1])v("NO STEP",I*.95,.12,.055,b,{w:700,turn:(I>0,0)}),v("NO STEP",I*2.05,2.28,.05,b,{w:700}),v("LIFT HERE",I*.45,-1.62,.045,b,{w:700}),r.strokeStyle=b,r.lineWidth=.012,r.strokeRect(I*.95-.19,.07,.38,.1)}),m(I=>{v("RESCUE",I*-.62,-.22,.055,"#ffd23a",{w:800,edge:"#17181c",ew:14}),u("#ffd23a",[[I*-.62-.03,-.17],[I*-.62+.03,-.17],[I*-.62,-.125]]),v("HOT",I*2.5,-.24,.06,"#ffd23a",{w:900,edge:"#17181c",ew:14}),r.fillStyle=b;for(let U=0;U<14;U++)r.fillRect(I*-2.25+U*.012,-.03,.003+U*7%4*.002,.035)}),y(I=>{v("DANGER INTAKE",I*-1.28,.3,.045,"#ff5030",{w:800}),v("NO STEP",I*1.62,.26,.045,b,{w:700}),v("HOT",I*2.32,.22,.06,"#ffd23a",{w:900,edge:"#17181c",ew:14})})),n&&(d(()=>{r.strokeStyle="rgba(8,8,12,.4)",r.lineWidth=.018;for(let I of[-3.4,-2.45,-1.1,.35,1.45,2.3])r.beginPath(),r.moveTo(-3,I),r.lineTo(3,I),r.stroke();for(let I of[1,-1])for(let U of[.34,1.35,1.95])r.beginPath(),r.moveTo(I*U,-2.4),r.lineTo(I*U*1.05,3),r.stroke()}),m(()=>{r.strokeStyle="rgba(8,8,12,.4)",r.lineWidth=.018;for(let I=-5;I<4;I+=.9)r.beginPath(),r.moveTo(I,-2),r.lineTo(I,1),r.stroke();r.beginPath(),r.moveTo(-5,.03),r.lineTo(5,.03),r.stroke()}));let B=e/24,L=(I,U)=>{r.fillStyle=U,r.fillRect(I*B-1,e*Ge[3],B+2,e)};r.fillStyle="#1b1c20",r.fillRect(0,e*Ge[3],e,e),[c,h,l,"#26282d","#b6b9bd","#6d6a66","#c08a3e","#141518","#050608","#0b0b0d","#ff2a1a","#2aff62","#fff4dc","#3fd6ff",bo(h)<.2?"#2c2f36":je(h,-.35),"#c98f6a","#0a0a0b","#ffffff"].forEach((I,U)=>L(U,I));{let I=ur(Oi[0])*e-B/2,U=e,D=r.createLinearGradient(ur(Oi[0])*e,0,ur(Oi[1])*e,0);[[0,"#8f8b84"],[.18,"#a58d66"],[.36,"#a36a34"],[.52,"#7d4152"],[.68,"#4d4a86"],[.84,"#46606f"],[1,"#2a2b2e"]].forEach(([O,k])=>D.addColorStop(O,k)),r.fillStyle=D,r.fillRect(I,e*Ge[3],U-I,e)}let F=new Ri(s);return F.colorSpace=Le,F.anisotropy=_n?2:8,F}var xg=".33,.3,.44,.36,.05,.28,.6,.5,.82",vg=".0,1.,.6,.1,.0,1.,.0,.0,.0",yg=".5,.0,.15,.8,1.,.0,.0,.0,.0",ic=i=>`float[9](${i.split(",").map(t=>t.endsWith(".")||t.includes(".")?t:t+".").join(",")})`,vu={},sc=i=>vu[i]||(vu[i]=(()=>{let t=new Ae;return t.wrapS=t.wrapT=oi,t.anisotropy=8,t.userData.keep=!0,cu(i).then(e=>{e.image.src&&(t.image=e.image,t.minFilter=wn,t.needsUpdate=!0)}),t})()),yu={kestrel:0,oortworks:1,mamba:2,taiga:3};function Mg(i,t,e,n,s){let r=_n&&i.envMap&&i.envMap.userData.tv,a=r?new ks({map:i.map}):n?new zs({...i,clearcoat:1,clearcoatRoughness:.06}):new Ii(i);return r&&(t=Object.assign(t,r)),a.onBeforeCompile=o=>{Object.assign(o.uniforms,t),e&&(o.uniforms.pm={value:n&&n["ship"+s+"_n"]||sc("ship"+s+"_n")},o.uniforms.gm={value:sc("mech_n")},o.uniforms.dm={value:sc("mech_d")}),n&&(o.uniforms.hs={value:n.scratch},o.uniforms.hk={value:n.carbon}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 mt;uniform vec4 jp[20];uniform vec3 jx[20];varying vec3 hO,hN;varying vec4 hA;vec3 jr(vec3 v,vec3 a,float t){float c=cos(t),n=sin(t);return v*c+cross(a,v)*n+a*dot(a,v)*(1.-c);}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
int jn=int(mt.w+.5)-1;if(jn>=0)objectNormal=jr(objectNormal,jx[jn],jp[jn].w);hN=objectNormal;hA=mt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
hO=position;if(jn>=0)transformed=jr(transformed-jp[jn].xyz,jx[jn],jp[jn].w)+jp[jn].xyz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 hO,hN;varying vec4 hA;uniform vec3 glow;uniform float heat,fin;const float KR[9]=${ic(xg)};const float KM[9]=${ic(vg)};const float KC[9]=${ic(yg)};int hk0;float hR,hM,hC,hAO,totalAu=0.;${e?"uniform sampler2D pm,gm,dm;uniform mat3 normalMatrix;vec3 hP;vec3 hU;":""}${n?"uniform sampler2D hs,hk;":""}`).replace("#include <map_fragment>",`#include <map_fragment>
        hk0=int(hA.x+.5);hR=KR[hk0];hM=KM[hk0];hC=KC[hk0];hAO=hA.y/255.;${e?`
        {vec3 w=abs(hN);bool ty=w.y>w.x&&w.y>w.z,tx=!ty&&w.x>w.z;vec2 q=ty?hO.xz:tx?hO.zy:hO.xy;bool plain=vMapUv.y<.04;vec2 pu=vMapUv;if(plain)pu=vec2((hO.z+${ps.toFixed(1)})/${Fi.toFixed(1)},abs(hN.y)>abs(hN.x)*.95?1.-(${Mo.toFixed(1)}-hO.x)/${Fi.toFixed(1)}:1.-((hN.x>0.?${Ge[1]}:${Ge[2]})+(${So}-clamp(hO.y,-.75,1.86))*${hr}));vec3 P=texture2D(pm,pu).rgb,G=texture2D(gm,q*.55).rgb,D=texture2D(dm,q*.9).rgb;if(P.r+P.g+P.b<.02)P=vec3(.502,.502,.5);if(G.r+G.g+G.b<.02)G=vec3(.502,.502,.5);
        P=P*2.-1.004;G=G*2.-1.004;float pt=hk0==0?1.:0.,mc=hk0==2?.8:hk0==1?.16:0.;bool side=pu.y<${(1-Ge[1]).toFixed(3)};
        // slopes on the sheet, turned back into directions on the ship
        vec3 a=side?vec3(0.,P.g,P.r):vec3(P.g,0.,P.r),b=ty?vec3(G.r,0.,G.g):tx?vec3(0.,G.g,G.r):vec3(G.r,G.g,0.);hP=a*pt*1.1+b*mc;
        float dirt=max(0.,-P.b)*pt+max(0.,-G.b)*mc,wear=smoothstep(.12,.3,P.b)*pt,gr=D.g;dirt=clamp(dirt+(1.-hAO)*(1.-hAO)*.7*(.4+gr),0.,1.);
        diffuseColor.rgb*=mix(1.,.93+.12*gr,pt);
        if(hk0==3){float c=${n?"texture2D(hk,q*3.4).r":"D.b"};diffuseColor.rgb=vec3(.004+c*c*.1);hR=.3+.25*(1.-c);}
        float au=hk0==1?smoothstep(1.7,2.4,diffuseColor.r/max(diffuseColor.b,.01)):0.;if(hk0==1||hk0==5){float bw=1.-.8*au;diffuseColor.rgb*=1.+(-.28+.5*D.r)*bw;hR=clamp(hR+((D.r-.5)*.34+(gr-.5)*.25)*bw,.12,.7);}
        if(hk0==2)hR=clamp(hR+(gr-.5)*.4,.25,.8);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.41,.39)*(.7+.5*D.r),wear);hM=mix(hM,1.,wear);hC*=1.-wear;hR=mix(hR,.42,wear);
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
totalEmissiveRadiance+=diffuseColor.rgb*totalAu;if(hk0==6)totalEmissiveRadiance+=mix(glow,vec3(1.),.04+.3*clamp(heat-.8,0.,1.))*hA.z/255.*(.25+heat*1.15);totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.03)+glow*heat*.5*smoothstep(.8,3.3,hO.z)*(.35+.65*clamp(hN.z,0.,1.))*float(hk0<6))*hAO;if(hk0==7)totalEmissiveRadiance+=texture2D(map,vMapUv).rgb*hA.z/255.*2.4;`).replace("#include <opaque_fragment>",`if(!(dot(outgoingLight,vec3(1.))<4e3)||!(dot(outgoingLight,vec3(1.))>=0.))outgoingLight=vec3(1.,.8,.6);
#include <opaque_fragment>`).replace("#include <aomap_fragment>",`{reflectedLight.indirectDiffuse*=hAO;reflectedLight.indirectSpecular*=mix(hAO,1.,.2);reflectedLight.directDiffuse*=mix(hAO,1.,.4);reflectedLight.directSpecular*=mix(hAO,1.,.3);
      #ifdef USE_CLEARCOAT
      clearcoatSpecularIndirect*=mix(hAO,1.,.15);
      #endif
      }`),r&&(o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 tvS,tvG,tvL,tvD;`).replace("#include <lights_lambert_fragment>",`if(hk0==0&&fin>5.5){float q=1.-abs(dot(normal,normalize(vViewPosition)));diffuseColor.rgb=mix(diffuseColor.rgb*.5+.05,.5+.5*cos(6.2832*(q*1.25+hO.z*.05+hO.x*.04+vec3(0.,.33,.67))),.78);}
#include <lights_lambert_fragment>`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      {vec3 vv=normalize(vViewPosition),rr=inverseTransformDirection(reflect(-vv,normal),viewMatrix);float ff=pow(1.-clamp(dot(normal,vv),0.,1.),4.);vec3 ee=mix(tvG,tvS,smoothstep(-.25,.45,rr.y))+tvL*pow(max(dot(rr,tvD),0.),mix(70.,7.,hR));totalEmissiveRadiance+=ee*mix(vec3(.035+.45*ff*(1.-hR)),diffuseColor.rgb*1.1,hM)*hAO;reflectedLight.directDiffuse*=1.-hM*.8;reflectedLight.indirectDiffuse*=1.-hM*.6;}`))},a.customProgramCacheKey=()=>"ship"+(e?1:0)+(n?2:0)+(r?"t":""),a}var fr=new Map;function Sg(i){let t=i?i.uuid:"",e=fr.get(t);if(e)return e;for(let[n,s]of fr)fr.size>3&&(s.dispose(),fr.delete(n));return e=new Ii({color:"#0d1418",roughness:.04,metalness:0,envMap:i,envMapIntensity:(i&&i.userData.k||1.2)*1.5,transparent:!0,depthWrite:!1,blending:Ta,blendSrc:Aa,blendDst:Xs}),e.userData.shared=!0,e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>","float fr=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);gl_FragColor=vec4(outgoingLight,mix(.42,.96,fr));")},e.customProgramCacheKey=()=>"shipglass",fr.set(t,e),e}var vs=new Map,bg=66,rc=(i,t)=>{let e=vs.get(i);return e?vs.delete(i):e=t(),vs.set(i,e),e},Mu=i=>(i.shade(),{g:i.geometry(),glass:i.g&&i.g.i.length?i.g.geometry():null,eng:i.eng,joints:i.joints});function Eg(i,t){let e=new Ze,n=i.attributes,s=t.attributes,r=n.position.count,a=i.index.array,o=t.index.array,l=r+s.position.count>65535?Uint32Array:Uint16Array,c=new l(a.length+o.length);c.set(a);for(let h=0;h<o.length;h++)c[a.length+h]=o[h]+r;for(let h of Object.keys(n)){let f=n[h].array,d=s[h].array,m=new f.constructor(f.length+d.length);m.set(f),m.set(d,f.length),e.setAttribute(h,new pe(m,n[h].itemSize,n[h].normalized))}return e.setIndex(new pe(c,1)),e.computeBoundingSphere(),e}function ac(i,t,e){let n=i.custom,s=(n?[n.body,n.pods,n.tail].join("."):i.id)+"@"+e,r=rc(s,()=>{let c=new ms(e,!0);if(n){let h=mr[n.body](c);c.apart(()=>Eo[n.pods](c)),wu[n.tail](c,h)}else Ru[i.id](c);return Mu(c)});if(!t)return r;let a=!n&&_u[i.id]||{},o=n?n.pods===4?.38:0:i.id==="taiga"?.22:a.w||0,l=!n&&_u[i.id]?i.id:"";return rc(s+"+"+t.join(""),()=>{let c=rc("+"+t.join("")+"/"+o+l+"@"+e,()=>{let h=new ms(e);return mg(h,t,o,a),h.i.length?Mu(h):{g:null}});return c.g?{...r,g:Eg(r.g,c.g)}:r})}var Su={spA:3.2,spB:19,spC:-2.3,spD:.9};var Tg=()=>{for(let[i,t]of vs){if(vs.size<=bg)break;t.g&&t.g.dispose(),t.glass&&!i.includes("+")&&t.glass.dispose(),vs.delete(i)}};function Cu(i,t,e,n=null,s=null,r=_n?0:s?2:1,a=t===9){let o=n&&n.some(v=>v>0)?n:null,l=r>0&&!_n,c=_n?0:a?r+1:Math.min(2,r+1),h=_n||a?[c]:c>1?[2,1,0]:[1,0,0],f=ac(i,o,c),d=20;for(let v of h)ac(i,o,v);Tg();let m={fin:{value:i.craft?i.craft.finish:0},glow:{value:new kt(i.glow)},heat:{value:.4},jp:{value:Array.from({length:d},(v,A)=>{let b=f.joints[A];return b?new ne(...b.p,0):new ne})},jx:{value:Array.from({length:d},(v,A)=>{let b=f.joints[A];return b?new Y(...b.a):new Y(1,0,0)})}},g=Mg({map:_g(i,t,_n?a?1024:512:a&&r>0?2048:1024,!l),envMap:e,envMapIntensity:e&&e.userData.k||1.2},m,l,s,i.custom?i.custom.body:yu[i.id]===void 0?1:yu[i.id]),y=new De(f.g,g),p=null;f.glass&&l&&(p=new De(f.glass,Sg(e)),p.renderOrder=2,p.matrixAutoUpdate=!1,p.userData.keepGeo=!0,y.add(p));let u=y.userData;u.eng=f.eng,u.keepGeo=!0,u.tris=f.g.index.count/3;let x=0,S=Math.random()*9;if(u.see=v=>{let A=a?0:Math.min(h.length-1,v<22?0:v<70?1:2);if(A===x)return;let b=ac(i,o,h[A]);y.geometry=b.g,p&&(p.visible=h[A]>1),x=A},_n){let v=f.rough||(f.rough=[$l(f.g,.26,{mt:[0,3]}),$l(f.g,.52,{mt:[0,3]})]),A=[f.g,...v];u.see=()=>{},u.look=b=>{y.geometry=A[b<34?0:b<95?1:2]},u.near=()=>{y.geometry=f.g}}return u.pose=(v,A,b=.4)=>{S+=A||0;let _=1-Math.exp(-(A||.016)*14),M=v.steer||0,R=v.abL||0,w=v.abR||0;m.heat.value+=(b-m.heat.value)*(1-Math.exp(-(A||.016)*7)),f.joints.forEach((P,B)=>{let L=P.d.endsWith("R"),F=P.d.slice(0,-1),I=L?1:-1;if(F[0]==="s"&&Su[F]){let k=m.jp.value[B];k.w=(k.w+(A||0)*Su[F]*(.45+b))%6.2831853;return}let U=S+F.charCodeAt(2)*1.7,D=F.startsWith("wv")?I*(Math.sin(U*(1.6+2.2*b))*.045+.03)+(L?1:-1)*M*.1+(v.boostT>0?-I*.1:0):F.startsWith("fl")?Math.sin(U*1.3)*.0016+M*8e-4:F==="hood"?I*((R+w)*.22+(v.boostT>0?-.24:0)+Math.sin(S*1.7+B)*.025+.02):F==="tail"?Math.sin(S*3.1)*.05-M*.22:F==="ab"?-(L?w:R)*1.05:F==="el"?(L?-1:1)*M*.34-(L?w:R)*.3:F==="rud"?(L?1:-1)*M*.42:v.boostT>0?.02:-.16-(R+w)*.22,O=m.jp.value[B];O.w+=(D-O.w)*_})},y}var Iu=class{constructor(t){this.box=t;let e=this.r=new _o({antialias:!0});e.setPixelRatio(Math.min(2,devicePixelRatio||1)),e.toneMapping=Ys,t.append(e.domElement),e.domElement.setAttribute("role","img"),e.domElement.setAttribute("aria-label","Your ship. Drag to turn it");let n=new ss;n.background=new kt("#b98a68");let s=(y,p,u,x,S,v,A)=>n.add(new De(new ui(y,p,u).translate(x,S,v),new ci({color:A})));s(16,1,16,0,9,0,"#fffaf0"),s(1,8,16,14,3,0,"#ffe2c4"),s(40,1,40,0,-7,0,"#3a2820");let r=new us(e);this.env=r.fromScene(n,.02).texture,r.dispose(),this.s=new ss,this.s.background=new kt("#d9a27a");let a=new Hs("#fff3e0",3.2);a.position.set(6,9,4),this.s.add(a);let o=document.createElement("canvas");o.width=o.height=128;let l=o.getContext("2d"),c=l.createRadialGradient(64,64,4,64,64,64);c.addColorStop(0,"rgba(50,22,12,.62)"),c.addColorStop(1,"rgba(50,22,12,0)"),l.fillStyle=c,l.fillRect(0,0,128,128);let h=new De(new Ci(9,12).rotateX(-Math.PI/2),new ci({map:new Ri(o),transparent:!0,depthWrite:!1}));h.position.y=-1.5,this.turn=new $n,this.turn.add(h),this.s.add(this.turn),this.fl=new ci({transparent:!0,opacity:.85,blending:qs,depthWrite:!1}),this.cone=new Os(1,1,18,1,!0).rotateX(Math.PI/2).translate(0,0,.5),this.cam=new qe(30,1,.1,100),this.a=2.5,this.v=.25;let f=null,d=e.domElement;d.addEventListener("pointerdown",y=>{f=y.clientX,d.setPointerCapture(y.pointerId)}),d.addEventListener("pointermove",y=>{if(f===null)return;let p=(y.clientX-f)*.012;this.a+=p,this.v=0,this.aim=void 0,f=y.clientX,this.draw()});for(let y of["pointerup","pointercancel"])d.addEventListener(y,()=>{f=null});this.ro=new ResizeObserver(()=>{let y=t.clientWidth,p=t.clientHeight;!y||!p||(e.setSize(y,p,!1),this.cam.aspect=y/p,this.cam.updateProjectionMatrix(),this.draw())}),this.ro.observe(t),matchMedia("(prefers-reduced-motion:reduce)").matches&&(this.v=0);let m=0,g=y=>{if(!t.isConnected){this.stop();return}this.id=requestAnimationFrame(g);let p=Math.min(.1,(y-m)/1e3);if(m=y,this.aim!==void 0&&f===null){let u=Math.atan2(Math.sin(this.aim-this.a),Math.cos(this.aim-this.a));Math.abs(u)>.004&&(this.a+=u*(1-Math.exp(-p*4)),this.draw())}else this.v&&(this.a+=this.v*p,this.draw())};window.__still||(this.id=requestAnimationFrame(g))}set(t,e,n){this.m&&(this.turn.remove(this.m),this.m.material.map.dispose(),this.m.material.dispose());let s=typeof t=="string"?vc(t):t,r=this.m=Cu(s,9,this.env,e?[...xc(e),n&&n.gun?n.gun+1:0,n?n.side:0]:null);for(let a of[250,900,2500])setTimeout(()=>this.m===r&&this.draw(),a);this.fl.color.set(s.glow);for(let a of r.userData.eng){let o=new De(this.cone,this.fl);o.position.set(a[0],a[1],a[2]-.2),o.scale.set(a[3],a[3],2.4),r.add(o)}this.turn.add(r),this.draw()}pose(t){t!==this.k&&(this.k=t,this.aim={gun:.62,back:Math.PI-.5,trail:Math.PI-1.05}[t],window.__still&&this.aim!==void 0&&(this.a=this.aim,this.draw()))}draw(){this.turn.rotation.y=this.a;let t=14.5/Math.min(1.25,Math.max(.8,this.cam.aspect))+3;this.cam.position.set(0,t*.36,t),this.cam.lookAt(0,-.1,0),this.r.render(this.s,this.cam)}stop(){cancelAnimationFrame(this.id),this.ro.disconnect(),this.r.dispose()}};export{Iu as Garage};
