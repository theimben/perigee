(()=>{var qm=Object.defineProperty;var bs=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var $m=(i,t)=>{for(var e in t)qm(i,e,{get:t[e],enumerable:!0})};function Ym(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bd(){let i=Sa("canvas");return i.style.display="block",i}function gu(...i){let t="THREE."+i.shift();kr?kr("log",t,...i):console.log(t,...i)}function zd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=zd(i);let t="THREE."+i.shift();if(kr)kr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=zd(i);let t="THREE."+i.shift();if(kr)kr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Hi(...i){let t=i.join(" ");t in Ef||(Ef[t]=!0,Xt(...i))}function Hd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function to(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function Km(i,t){return(i%t+t)%t}function mh(i,t,e){return(1-e)*i+e*t}function Ec(i){return Math.pow(2,Math.floor(Math.log2(i)))}function xu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=xu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Qm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=xu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function t0(){let i={enabled:!0,workingColorSpace:ba,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ba]:{primaries:t,whitePoint:n,transfer:Ma,toXYZ:Rf,fromXYZ:Cf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Rf,fromXYZ:Cf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function vh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}function Sh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Ih(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qs.fromArray(i,r);let o=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=t.dot(Qs),c=e.dot(Qs),h=n.dot(Qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function x0(i,t,e,n,s,r,a,o){let l;if(t.side===dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ns,o),l===null)return null;qo.copy(o),qo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(qo);return c<e.near||c>e.far?null:{distance:c,point:qo.clone(),object:i}}function $o(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Bo),i.getVertexAttribute("position",l,zo),i.getVertexAttribute("position",c,Ho);let h=x0(i,t,e,n,Bo,zo,Ho,Gf);if(h){let f=new $;Aa.getBarycoord(Gf,Bo,zo,Ho,f),s&&(i.getVertexAttribute("uv",o,Vo),i.getVertexAttribute("uv",l,Go),i.getVertexAttribute("uv",c,Wo),h.uv=new $t().addScaledVector(Vo,f.x).addScaledVector(Go,f.y).addScaledVector(Wo,f.z)),r&&(i.getVertexAttribute("uv1",o,Vo),i.getVertexAttribute("uv1",l,Go),i.getVertexAttribute("uv1",c,Wo),h.uv1=new $t().addScaledVector(Vo,f.x).addScaledVector(Go,f.y).addScaledVector(Wo,f.z)),a&&(i.getVertexAttribute("normal",o,zf),i.getVertexAttribute("normal",l,Hf),i.getVertexAttribute("normal",c,Vf),h.normal=new $().addScaledVector(zf,f.x).addScaledVector(Hf,f.y).addScaledVector(Vf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new $,materialIndex:0};Aa.getNormal(Bo,zo,Ho,u.normal),h.face=u,h.barycoord=f}return h}function Ko(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(bl.fromBufferAttribute(o,s),Ml.fromBufferAttribute(o,r),e.distanceSqToSegment(bl,Ml,Oh,Yf)>n)return;Oh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Oh);if(!(c<t.near||c>t.far))return{distance:c,point:Yf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function jf(i,t,e,n,s,r,a){let o=Gh.distanceSqToPoint(i);if(o<e){let l=new $;Gh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function ar(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qf(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=ar(i[e]);for(let s in n)t[s]=n[s]}return t}function Qf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function y0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}function Lr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function tl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Xd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function S0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function w0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Xd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=S0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function td(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ed(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function bu(i,t,e,n){let s=D0(n);switch(e){case uu:return i*t;case Xl:return i*t/s.components*s.byteLength;case ql:return i*t/s.components*s.byteLength;case Os:return i*t*2/s.components*s.byteLength;case $l:return i*t*2/s.components*s.byteLength;case $a:return i*t*3/s.components*s.byteLength;case Pi:return i*t*4/s.components*s.byteLength;case Yl:return i*t*4/s.components*s.byteLength;case Ya:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ja:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jl:case jl:return Math.max(i,16)*Math.max(t,8)/4;case Zl:case Kl:return Math.max(i,8)*Math.max(t,8)/2;case Ql:case tc:case nc:case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ec:case ja:case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _c:case yc:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mc:case Sc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qa:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D0(i){switch(i){case Xn:case lu:return{byteLength:1,components:1};case Yr:case cu:case kn:return{byteLength:2,components:1};case Gl:case Wl:return{byteLength:2,components:4};case Ci:case Vl:case On:return{byteLength:4,components:1};case hu:case qa:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var ad,$h,od,Ga,ld,qr,Ns,dn,Rn,ir,$r,Us,Yh,Zh,cd,sr,hd,ud,fd,dd,pd,md,gd,xd,Jh,Kh,vd,_d,yd,bd,Md,Sd,wd,Td,Ed,al,ol,ll,Fr,cl,hl,ul,fl,jh,Ad,Rd,mi,Qh,tu,eu,nu,iu,su,ru,au,us,Fs,Wa,Xa,Es,zi,dl,We,Hl,ou,Nn,Cd,gi,Xn,lu,cu,Yr,Vl,Ci,On,kn,Gl,Wl,rr,hu,qa,uu,$a,Pi,Vi,Xi,Xl,ql,Os,$l,Yl,Ya,Za,Ja,Ka,Zl,Jl,Kl,jl,Ql,tc,ec,nc,ic,ja,sc,rc,ac,oc,lc,cc,hc,uc,fc,dc,pc,mc,gc,xc,vc,_c,yc,bc,Mc,Sc,Qa,wc,ya,pl,sl,Bh,zh,Hh,Vh,Pd,Tc,Id,Ii,an,ba,Ma,we,rl,Ld,Dd,Nd,Ud,fu,Fd,Od,du,pu,kd,mu,ui,Or,Zm,Ef,kr,Vd,Gi,wn,ph,ml,Mu,$t,En,Su,$,gh,Af,wu,Kt,xh,Rf,Cf,fe,br,gl,e0,Br,n0,_h,xn,Tu,Ae,xl,Ye,wa,vl,zl,te,Mr,bi,i0,s0,Ms,Ro,ei,Pf,If,Un,Ta,r0,Lf,Sr,es,Co,da,a0,o0,Df,Nf,Uf,Ff,l0,wr,yh,bh,Mh,An,on,c0,zr,Gd,Mi,Ks,zt,Tn,Ea,Ei,Si,ns,wh,is,Tr,Er,Of,Th,Eh,Ah,Rh,Ch,Ph,Aa,fi,ss,wi,Po,Ar,Rr,Cr,Ss,ws,js,pa,Io,Lo,Qs,h0,en,Do,u0,le,Hr,Vr,jt,f0,ma,Lh,di,d0,hi,Dh,Pr,ni,ga,ki,No,Uo,ve,Nh,p0,m0,Ti,g0,Wi,rs,Uh,Fo,Oo,Gr,As,kf,tr,ko,Bf,Bo,zo,Ho,zf,Hf,Vf,Vo,Go,Wo,Fh,Xo,Gf,qo,Te,Ra,Ai,Ir,Wf,Yo,Xf,v0,xa,va,Fn,er,_0,Zo,Rs,qf,_l,yl,bl,Ml,$f,_a,Jo,Oh,Yf,Sl,Zf,Jf,Ca,wl,Kf,Gh,jo,Qo,Cs,Pa,Ri,os,Ia,La,ls,Wr,Da,Na,nr,Ua,pi,Fa,Xr,Oa,Wd,b0,M0,_e,Tl,Ps,El,Al,Is,Rl,Cl,Pl,Il,ii,Ls,Ll,Dl,Nl,ka,Ds,Ul,Fl,qd,Ol,Ba,za,kh,nd,id,kl,el,nl,Bi,cs,Ts,sd,rd,Dn,Ha,Wh,Va,Dr,Nr,hs,Bl,_u,T0,yu,E0,A0,R0,C0,P0,I0,L0,il,Xh,ke,qy,Eu,qh,Au=bs(()=>{ad=0,$h=1,od=2,Ga=1,ld=2,qr=3,Ns=0,dn=1,Rn=2,ir=0,$r=1,Us=2,Yh=3,Zh=4,cd=5,sr=100,hd=101,ud=102,fd=103,dd=104,pd=200,md=201,gd=202,xd=203,Jh=204,Kh=205,vd=206,_d=207,yd=208,bd=209,Md=210,Sd=211,wd=212,Td=213,Ed=214,al=0,ol=1,ll=2,Fr=3,cl=4,hl=5,ul=6,fl=7,jh=0,Ad=1,Rd=2,mi=0,Qh=1,tu=2,eu=3,nu=4,iu=5,su=6,ru=7,au=300,us=301,Fs=302,Wa=303,Xa=304,Es=1e3,zi=1001,dl=1002,We=1003,Hl=1004,ou=1005,Nn=1006,Cd=1007,gi=1008,Xn=1009,lu=1010,cu=1011,Yr=1012,Vl=1013,Ci=1014,On=1015,kn=1016,Gl=1017,Wl=1018,rr=1020,hu=35902,qa=35899,uu=1021,$a=1022,Pi=1023,Vi=1026,Xi=1027,Xl=1028,ql=1029,Os=1030,$l=1031,Yl=1033,Ya=33776,Za=33777,Ja=33778,Ka=33779,Zl=35840,Jl=35841,Kl=35842,jl=35843,Ql=36196,tc=37492,ec=37496,nc=37488,ic=37489,ja=37490,sc=37491,rc=37808,ac=37809,oc=37810,lc=37811,cc=37812,hc=37813,uc=37814,fc=37815,dc=37816,pc=37817,mc=37818,gc=37819,xc=37820,vc=37821,_c=36492,yc=36494,bc=36495,Mc=36283,Sc=36284,Qa=36285,wc=36286,ya=2300,pl=2301,sl=2302,Bh=2303,zh=2400,Hh=2401,Vh=2402,Pd=3200,Tc=0,Id=1,Ii="",an="srgb",ba="srgb-linear",Ma="linear",we="srgb",rl=7680,Ld=519,Dd=512,Nd=513,Ud=514,fu=515,Fd=516,Od=517,du=518,pu=519,kd=35044,mu="300 es",ui=2e3,Or=2001;Zm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zm.Float16Array=Float16Array);Ef={},kr=null;Vd={[al]:al,[ll]:ul,[cl]:cl,[Fr]:hl,[ol]:ol,[ul]:ll,[fl]:fl,[hl]:Fr},Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ph=Math.PI/180,ml=180/Math.PI;Mu=class Mu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mu.prototype.isVector2=!0;$t=Mu,En=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==p||h!==g){let m=l*u+c*p+h*g+f*v;m<0&&(u=-u,p=-p,g=-g,v=-v,m=-m);let x=1-o;if(m<.9995){let w=Math.acos(m),I=Math.sin(w);x=Math.sin(x*w)/I,o=Math.sin(o*w)/I,l=l*x+u*o,c=c*x+p*o,h=h*x+g*o,f=f*x+v*o}else{l=l*x+u*o,c=c*x+p*o,h=h*x+g*o,f=f*x+v*o;let w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*p-c*u,t[e+1]=l*g+h*u+c*f-o*p,t[e+2]=c*g+h*p+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Su=class Su{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Af.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Af.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gh.copy(this).projectOnVector(t),this.sub(gh)}reflect(t){return this.sub(gh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Su.prototype.isVector3=!0;$=Su,gh=new $,Af=new En,wu=class wu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],v=s[0],m=s[3],x=s[6],w=s[1],I=s[4],A=s[7],S=s[2],T=s[5],d=s[8];return r[0]=a*v+o*w+l*S,r[3]=a*m+o*I+l*T,r[6]=a*x+o*A+l*d,r[1]=c*v+h*w+f*S,r[4]=c*m+h*I+f*T,r[7]=c*x+h*A+f*d,r[2]=u*v+p*w+g*S,r[5]=u*m+p*I+g*T,r[8]=u*x+p*A+g*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=e*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xh.makeScale(t,e)),this}rotate(t){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xh.makeRotation(-t)),this}translate(t,e){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};wu.prototype.isMatrix3=!0;Kt=wu,xh=new Kt,Rf=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cf=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);fe=t0();gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{br===void 0&&(br=Sa("canvas")),br.width=t.width,br.height=t.height;let s=br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=br}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=as(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},e0=0,Br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=to(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vh(s[a].image)):r.push(vh(s[a]))}else r=vh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};n0=0,_h=new $,xn=class i extends Gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zi,s=zi,r=Nn,a=gi,o=Pi,l=Xn,c=i.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=to(),this.name="",this.source=new Br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Es:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Es:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=au;xn.DEFAULT_ANISOTROPY=1;Tu=class Tu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],g=l[9],v=l[2],m=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,A=(p+1)/2,S=(x+1)/2,T=(h+u)/4,d=(f+v)/4,y=(g+m)/4;return I>A&&I>S?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=T/n,r=d/n):A>S?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=T/s,r=y/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=d/r,s=y/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(f-v)/w,this.z=(u-h)/w,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tu.prototype.isVector4=!0;Ae=Tu,xl=class extends Gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Br(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ye=class extends xl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},wa=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},vl=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},zl=class zl{constructor(t,e,n,s,r,a,o,l,c,h,f,u,p,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,p,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,p,g,v,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=p,x[7]=g,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Mr.setFromMatrixColumn(t,0).length(),r=1/Mr.setFromMatrixColumn(t,1).length(),a=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,g=c*h,v=c*f;e[0]=u+v*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,g=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=g*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+g,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(i0,t,s0)}lookAt(t,e,n){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Ms.crossVectors(n,ei),Ms.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Ms.crossVectors(n,ei)),Ms.normalize(),Ro.crossVectors(ei,Ms),s[0]=Ms.x,s[4]=Ro.x,s[8]=ei.x,s[1]=Ms.y,s[5]=Ro.y,s[9]=ei.y,s[2]=Ms.z,s[6]=Ro.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],v=n[6],m=n[10],x=n[14],w=n[3],I=n[7],A=n[11],S=n[15],T=s[0],d=s[4],y=s[8],_=s[12],b=s[1],R=s[5],L=s[9],D=s[13],O=s[2],k=s[6],B=s[10],U=s[14],Y=s[3],V=s[7],rt=s[11],dt=s[15];return r[0]=a*T+o*b+l*O+c*Y,r[4]=a*d+o*R+l*k+c*V,r[8]=a*y+o*L+l*B+c*rt,r[12]=a*_+o*D+l*U+c*dt,r[1]=h*T+f*b+u*O+p*Y,r[5]=h*d+f*R+u*k+p*V,r[9]=h*y+f*L+u*B+p*rt,r[13]=h*_+f*D+u*U+p*dt,r[2]=g*T+v*b+m*O+x*Y,r[6]=g*d+v*R+m*k+x*V,r[10]=g*y+v*L+m*B+x*rt,r[14]=g*_+v*D+m*U+x*dt,r[3]=w*T+I*b+A*O+S*Y,r[7]=w*d+I*R+A*k+S*V,r[11]=w*y+I*L+A*B+S*rt,r[15]=w*_+I*D+A*U+S*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],v=t[7],m=t[11],x=t[15],w=l*p-c*u,I=o*p-c*f,A=o*u-l*f,S=a*p-c*h,T=a*u-l*h,d=a*f-o*h;return e*(v*w-m*I+x*A)-n*(g*w-m*S+x*T)+s*(g*I-v*S+x*d)-r*(g*A-v*T+m*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],v=t[13],m=t[14],x=t[15],w=e*o-n*a,I=e*l-s*a,A=e*c-r*a,S=n*l-s*o,T=n*c-r*o,d=s*c-r*l,y=h*v-f*g,_=h*m-u*g,b=h*x-p*g,R=f*m-u*v,L=f*x-p*v,D=u*x-p*m,O=w*D-I*L+A*R+S*b-T*_+d*y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return t[0]=(o*D-l*L+c*R)*k,t[1]=(s*L-n*D-r*R)*k,t[2]=(v*d-m*T+x*S)*k,t[3]=(u*T-f*d-p*S)*k,t[4]=(l*b-a*D-c*_)*k,t[5]=(e*D-s*b+r*_)*k,t[6]=(m*A-g*d-x*I)*k,t[7]=(h*d-u*A+p*I)*k,t[8]=(a*L-o*b+c*y)*k,t[9]=(n*b-e*L-r*y)*k,t[10]=(g*T-v*A+x*w)*k,t[11]=(f*A-h*T-p*w)*k,t[12]=(o*_-a*R-l*y)*k,t[13]=(e*R-n*_+s*y)*k,t[14]=(v*I-g*S-m*w)*k,t[15]=(h*S-f*I+u*w)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,g=r*f,v=a*h,m=a*f,x=o*f,w=l*c,I=l*h,A=l*f,S=n.x,T=n.y,d=n.z;return s[0]=(1-(v+x))*S,s[1]=(p+A)*S,s[2]=(g-I)*S,s[3]=0,s[4]=(p-A)*T,s[5]=(1-(u+x))*T,s[6]=(m+w)*T,s[7]=0,s[8]=(g+I)*d,s[9]=(m-w)*d,s[10]=(1-(u+v))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Mr.set(s[0],s[1],s[2]).length(),o=Mr.set(s[4],s[5],s[6]).length(),l=Mr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bi.copy(this);let c=1/a,h=1/o,f=1/l;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=f,bi.elements[9]*=f,bi.elements[10]*=f,e.setFromRotationMatrix(bi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ui,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===ui)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Or)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ui,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===ui)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Or)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};zl.prototype.isMatrix4=!0;te=zl,Mr=new $,bi=new te,i0=new $(0,0,0),s0=new $(1,1,1),Ms=new $,Ro=new $,ei=new $,Pf=new te,If=new En,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return If.setFromEuler(this),this.setFromQuaternion(If,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";Ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},r0=0,Lf=new $,Sr=new En,es=new te,Co=new $,da=new $,a0=new $,o0=new En,Df=new $(1,0,0),Nf=new $(0,1,0),Uf=new $(0,0,1),Ff={type:"added"},l0={type:"removed"},wr={type:"childadded",child:null},yh={type:"childremoved",child:null},bh=!0,Mh=!0,An=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=to(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new $,e=new Un,n=new En,s=new $(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Kt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=bh,this.matrixWorldAutoUpdate=Mh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(Df,t)}rotateY(t){return this.rotateOnAxis(Nf,t)}rotateZ(t){return this.rotateOnAxis(Uf,t)}translateOnAxis(t,e){return Lf.copy(t).applyQuaternion(this.quaternion),this.position.add(Lf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Df,t)}translateY(t){return this.translateOnAxis(Nf,t)}translateZ(t){return this.translateOnAxis(Uf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Co.copy(t):Co.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(da,Co,this.up):es.lookAt(Co,da,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(es),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ff),wr.child=t,this.dispatchEvent(wr),wr.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(l0),yh.child=t,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),es.multiply(t.parent.matrixWorld)),t.applyMatrix4(es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ff),wr.child=t,this.dispatchEvent(wr),wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,a0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,o0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mh=t}};An.DEFAULT_UP=new $(0,1,0);on=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},c0={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),x=this._getHandJoint(c,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(c0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Ks={h:0,s:0,l:0};zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Km(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Sh(a,r,t+1/3),this.g=Sh(a,r,t),this.b=Sh(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=Gd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return fe.workingToColorSpace(Tn.copy(this),t),Math.round(de(Tn.r*255,0,255))*65536+Math.round(de(Tn.g*255,0,255))*256+Math.round(de(Tn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Tn.copy(this),e);let n=Tn.r,s=Tn.g,r=Tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=an){fe.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,s=Tn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(Ks),Mi.s===0&&(Mi.h=Ks.h),Ks.s===0&&(Ks.h=Mi.h);let n=mh(Mi.h,Ks.h,e),s=mh(Mi.s,Ks.s,e),r=mh(Mi.l,Ks.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new zt;zt.NAMES=Gd;Ea=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ei=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Si=new $,ns=new $,wh=new $,is=new $,Tr=new $,Er=new $,Of=new $,Th=new $,Eh=new $,Ah=new $,Rh=new Ae,Ch=new Ae,Ph=new Ae,Aa=class i{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Si.subVectors(t,e),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Si.subVectors(s,e),ns.subVectors(n,e),wh.subVectors(t,e);let a=Si.dot(Si),o=Si.dot(ns),l=Si.dot(wh),c=ns.dot(ns),h=ns.dot(wh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(a,is.y),l.addScaledVector(o,is.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Rh.setScalar(0),Ch.setScalar(0),Ph.setScalar(0),Rh.fromBufferAttribute(t,e),Ch.fromBufferAttribute(t,n),Ph.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Rh,r.x),a.addScaledVector(Ch,r.y),a.addScaledVector(Ph,r.z),a}static isFrontFacing(t,e,n,s){return Si.subVectors(n,e),ns.subVectors(t,e),Si.cross(ns).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Si.cross(ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Tr.subVectors(s,n),Er.subVectors(r,n),Th.subVectors(t,n);let l=Tr.dot(Th),c=Er.dot(Th);if(l<=0&&c<=0)return e.copy(n);Eh.subVectors(t,s);let h=Tr.dot(Eh),f=Er.dot(Eh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Tr,a);Ah.subVectors(t,r);let p=Tr.dot(Ah),g=Er.dot(Ah);if(g>=0&&p<=g)return e.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Er,o);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return Of.subVectors(r,s),o=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(Of,o);let x=1/(m+v+u);return a=v*x,o=u*x,e.copy(n).addScaledVector(Tr,a).addScaledVector(Er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fi=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(t.matrixWorld),this.expandByPoint(wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(t.matrixWorld),this.union(Po)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,wi),wi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(pa),Io.subVectors(this.max,pa),Ar.subVectors(t.a,pa),Rr.subVectors(t.b,pa),Cr.subVectors(t.c,pa),!Ih(h0,Ar,Rr,Cr,Io)))return!1;Ss.subVectors(Rr,Ar),ws.subVectors(Cr,Rr),js.subVectors(Ar,Cr);let e=[0,-Ss.z,Ss.y,0,-ws.z,ws.y,0,-js.z,js.y,Ss.z,0,-Ss.x,ws.z,0,-ws.x,js.z,0,-js.x,-Ss.y,Ss.x,0,-ws.y,ws.x,0,-js.y,js.x,0];return Ih(e,Ar,Rr,Cr,Io)?(Lo.crossVectors(Ss,ws),e=[Lo.x,Lo.y,Lo.z],Ih(e,Ar,Rr,Cr,Io)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ss=[new $,new $,new $,new $,new $,new $,new $,new $],wi=new $,Po=new fi,Ar=new $,Rr=new $,Cr=new $,Ss=new $,ws=new $,js=new $,pa=new $,Io=new $,Lo=new $,Qs=new $,h0=[1,0,0,0,1,0,0,0,1];en=new $,Do=new $t,u0=0,le=class extends Gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:u0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kd,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=t!==void 0?xu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Do.fromBufferAttribute(this,e),Do.applyMatrix3(t),this.setXY(e,Do.x,Do.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qm(t,this.array)}},Hr=class extends le{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Vr=class extends le{constructor(t,e,n){super(new Uint32Array(t),e,n)}},jt=class extends le{constructor(t,e,n){super(new Float32Array(t),e,n)}},f0=new fi,ma=new $,Lh=new $,di=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):f0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ma.subVectors(t,this.center);let e=ma.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ma,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ma.copy(t.center).add(Lh)),this.expandByPoint(ma.copy(t.center).sub(Lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},d0=0,hi=new te,Dh=new An,Pr=new $,ni=new fi,ga=new fi,ki=new $,No=new $,Uo=new $,ve=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=to(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ym(t)?Vr:Hr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,n){return hi.makeTranslation(t,e,n),this.applyMatrix4(hi),this}scale(t,e,n){return hi.makeScale(t,e,n),this.applyMatrix4(hi),this}lookAt(t){return Dh.lookAt(t),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(No.addVectors(this.boundingBox.min,ni.min),Uo.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(No),this.boundingBox.expandByPoint(Uo)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ga.setFromBufferAttribute(o),this.morphTargetsRelative?(No.addVectors(ni.min,ga.min),Uo.addVectors(ni.max,ga.max),ni.expandByPoint(No),ni.expandByPoint(Uo)):(ni.expandByPoint(ga.min),ni.expandByPoint(ga.max))}ni.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ki.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ki));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ki.fromBufferAttribute(o,c),l&&(Pr.fromBufferAttribute(t,c),ki.add(Pr)),s=Math.max(s,n.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new le(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let _=0;_<n.count;_++)o[_]=new $,l[_]=new $;let h=new $,f=new $,u=new $,p=new $t,g=new $t,v=new $t,m=new $,x=new $;function w(_,b,R){c[_]=c[b]=c[R]=1,h.fromBufferAttribute(n,_),f.fromBufferAttribute(n,b),u.fromBufferAttribute(n,R),p.fromBufferAttribute(r,_),g.fromBufferAttribute(r,b),v.fromBufferAttribute(r,R),f.sub(h),u.sub(h),g.sub(p),v.sub(p);let L=1/(g.x*v.y-v.x*g.y);isFinite(L)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(L),x.copy(u).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(L),o[_].add(m),o[b].add(m),o[R].add(m),l[_].add(x),l[b].add(x),l[R].add(x))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let _=0,b=I.length;_<b;++_){let R=I[_],L=R.start,D=R.count;for(let O=L,k=Math.min(t.count,L+D);O<k;O+=3)w(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let A=new $,S=new $,T=new $,d=new $;function y(_){T.fromBufferAttribute(s,_),d.copy(T);let b=o[_];A.copy(b),A.sub(T.multiplyScalar(T.dot(b))).normalize(),A.lengthSq()===0&&(Math.abs(d.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(d,A).normalize()),S.crossVectors(d,b);let L=S.dot(l[_])<0?-1:1;a.setXYZW(_,A.x,A.y,A.z,L)}for(let _=0,b=n.count;_<b;++_)c[_]&&y(_);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new $,r=new $,a=new $,o=new $,l=new $,c=new $,h=new $,f=new $;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ki.fromBufferAttribute(t,e),ki.normalize(),t.setXYZ(e,ki.x,ki.y,ki.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let x=0;x<h;x++)u[g++]=c[p++]}return new le(u,h,f)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nh=new $,p0=new $,m0=new Kt,Ti=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Nh.subVectors(n,e).cross(p0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||m0.getNormalMatrix(t),s=this.coplanarPoint(Nh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},g0=0,Wi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=to(),this.name="",this.type="Material",this.blending=$r,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jh,this.blendDst=Kh,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},rs=new $,Uh=new $,Fo=new $,Oo=new $,Gr=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rs.copy(this.origin).addScaledVector(this.direction,e),rs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uh.copy(t).add(e).multiplyScalar(.5),Fo.copy(e).sub(t).normalize(),Oo.copy(this.origin).sub(Uh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Fo),o=Oo.dot(this.direction),l=-Oo.dot(Fo),c=Oo.lengthSq(),h=Math.abs(1-a*a),f,u,p,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Uh).addScaledVector(Fo,u),p}intersectSphere(t,e){if(t.radius<0)return null;rs.subVectors(t.center,this.origin);let n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,rs)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,g=e.x-a.x,v=e.y-a.y,m=e.z-a.z,x=n.x-a.x,w=n.y-a.y,I=n.z-a.z,A=Math.abs(l),S=Math.abs(c),T=Math.abs(h),d,y,_,b,R,L,D,O,k,B,U,Y;if(A>=S&&A>=T?(_=l,L=f,k=g,Y=x,l>=0?(d=c,y=h,b=u,R=p,D=v,O=m,B=w,U=I):(d=h,y=c,b=p,R=u,D=m,O=v,B=I,U=w)):S>=T?(_=c,L=u,k=v,Y=w,c>=0?(d=h,y=l,b=p,R=f,D=m,O=g,B=I,U=x):(d=l,y=h,b=f,R=p,D=g,O=m,B=x,U=I)):(_=h,L=p,k=m,Y=I,h>=0?(d=l,y=c,b=f,R=u,D=g,O=v,B=x,U=w):(d=c,y=l,b=u,R=f,D=v,O=g,B=w,U=x)),_===0)return null;let V=d/_,rt=y/_,dt=1/_,bt=b-V*L,Lt=R-rt*L,ht=D-V*k,yt=O-rt*k,At=B-V*Y,kt=U-rt*Y,Mt=At*yt-kt*ht,Gt=bt*kt-Lt*At,Re=ht*Lt-yt*bt;if(s){if(Mt<0||Gt<0||Re<0)return null}else if((Mt<0||Gt<0||Re<0)&&(Mt>0||Gt>0||Re>0))return null;let Ht=Mt+Gt+Re;if(Ht===0)return null;let re=dt*(Mt*L+Gt*k+Re*Y);return(Ht>0?re<0:re>0)?null:this.at(re/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},As=class extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kf=new te,tr=new Gr,ko=new di,Bf=new $,Bo=new $,zo=new $,Ho=new $,zf=new $,Hf=new $,Vf=new $,Vo=new $t,Go=new $t,Wo=new $t,Fh=new Ae,Xo=new Ae,Gf=new $,qo=new $,Te=class extends An{constructor(t=new ve,e=new As){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Xo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Fh.fromBufferAttribute(a[c],e),o?Xo.addScaledVector(Fh,f):Xo.addScaledVector(Fh.sub(n),f))}n.add(Xo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(r),tr.copy(t.ray).recast(t.near),!(ko.containsPoint(tr.origin)===!1&&(tr.intersectSphere(ko,Bf)===null||tr.origin.distanceToSquared(Bf)>(t.far-t.near)**2))&&(kf.copy(r).invert(),tr.copy(t.ray).applyMatrix4(kf),!(n.boundingBox!==null&&tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,tr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],x=a[m.materialIndex],w=Math.max(m.start,p.start),I=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let A=w,S=I;A<S;A+=3){let T=o.getX(A),d=o.getX(A+1),y=o.getX(A+2);s=$o(this,x,t,n,c,h,f,T,d,y),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,x=v;m<x;m+=3){let w=o.getX(m),I=o.getX(m+1),A=o.getX(m+2);s=$o(this,a,t,n,c,h,f,w,I,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],x=a[m.materialIndex],w=Math.max(m.start,p.start),I=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let A=w,S=I;A<S;A+=3){let T=A,d=A+1,y=A+2;s=$o(this,x,t,n,c,h,f,T,d,y),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,x=v;m<x;m+=3){let w=m,I=m+1,A=m+2;s=$o(this,a,t,n,c,h,f,w,I,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};Ra=class extends xn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=We,h=We,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ai=class extends le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ir=new te,Wf=new te,Yo=[],Xf=new fi,v0=new te,xa=new Te,va=new di,Fn=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,v0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),Xf.copy(t.boundingBox).applyMatrix4(Ir),this.boundingBox.union(Xf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),va.copy(t.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(va)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(n),t.ray.intersectsSphere(va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ir),Wf.multiplyMatrices(n,Ir),xa.matrixWorld=Wf,xa.raycast(t,Yo);for(let a=0,o=Yo.length;a<o;a++){let l=Yo[a];l.instanceId=r,l.object=this,e.push(l)}Yo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ra(new Float32Array(s*this.count),s,this.count,Xl,On));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},er=new di,_0=new $t(.5,.5),Zo=new $,Rs=class{constructor(t=new Ti,e=new Ti,n=new Ti,s=new Ti,r=new Ti,a=new Ti){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ui,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],v=r[9],m=r[10],x=r[11],w=r[12],I=r[13],A=r[14],S=r[15];if(s[0].setComponents(c-a,p-h,x-g,S-w).normalize(),s[1].setComponents(c+a,p+h,x+g,S+w).normalize(),s[2].setComponents(c+o,p+f,x+v,S+I).normalize(),s[3].setComponents(c-o,p-f,x-v,S-I).normalize(),n)s[4].setComponents(l,u,m,A).normalize(),s[5].setComponents(c-l,p-u,x-m,S-A).normalize();else if(s[4].setComponents(c-l,p-u,x-m,S-A).normalize(),e===ui)s[5].setComponents(c+l,p+u,x+m,S+A).normalize();else if(e===Or)s[5].setComponents(l,u,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(t){er.center.set(0,0,0);let e=_0.distanceTo(t.center);return er.radius=.7071067811865476+e,er.applyMatrix4(t.matrixWorld),this.intersectsSphere(er)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qf=new te,_l=class i{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];qf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Rs),n[s].setFromProjectionMatrix(qf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Rs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},yl=class extends Wi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},bl=new $,Ml=new $,$f=new te,_a=new Gr,Jo=new di,Oh=new $,Yf=new $,Sl=class extends An{constructor(t=new ve,e=new yl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)bl.fromBufferAttribute(e,s-1),Ml.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=bl.distanceTo(Ml);t.setAttribute("lineDistance",new jt(n,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,t.ray.intersectsSphere(Jo)===!1)return;$f.copy(s).invert(),_a.copy(t.ray).applyMatrix4($f);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let x=h.getX(v),w=h.getX(v+1),I=Ko(this,t,_a,l,x,w,v);I&&e.push(I)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),x=Ko(this,t,_a,l,v,m,g-1);x&&e.push(x)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let x=Ko(this,t,_a,l,v,v+1,v);x&&e.push(x)}if(this.isLineLoop){let v=Ko(this,t,_a,l,g-1,p,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Zf=new $,Jf=new $,Ca=class extends Sl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Zf.fromBufferAttribute(e,s),Jf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zf.distanceTo(Jf);t.setAttribute("lineDistance",new jt(n,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wl=class extends Wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kf=new te,Gh=new Gr,jo=new di,Qo=new $,Cs=class extends An{constructor(t=new ve,e=new wl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,t.ray.intersectsSphere(jo)===!1)return;Kf.copy(s).invert(),Gh.copy(t.ray).applyMatrix4(Kf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,v=p;g<v;g++){let m=c.getX(g);Qo.fromBufferAttribute(f,m),jf(Qo,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=u,v=p;g<v;g++)Qo.fromBufferAttribute(f,g),jf(Qo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Pa=class extends xn{constructor(t=[],e=us,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ri=class extends xn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},os=class extends xn{constructor(t,e,n=Ci,s,r,a,o=We,l=We,c,h=Vi,f=1){if(h!==Vi&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ia=class extends os{constructor(t,e=Ci,n=us,s,r,a=We,o=We,l,c=Vi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},La=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ls=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2));function g(v,m,x,w,I,A,S,T,d,y,_){let b=A/d,R=S/y,L=A/2,D=S/2,O=T/2,k=d+1,B=y+1,U=0,Y=0,V=new $;for(let rt=0;rt<B;rt++){let dt=rt*R-D;for(let bt=0;bt<k;bt++){let Lt=bt*b-L;V[v]=Lt*w,V[m]=dt*I,V[x]=O,c.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[x]=T>0?1:-1,h.push(V.x,V.y,V.z),f.push(bt/d),f.push(1-rt/y),U+=1}}for(let rt=0;rt<y;rt++)for(let dt=0;dt<d;dt++){let bt=u+dt+k*rt,Lt=u+dt+k*(rt+1),ht=u+(dt+1)+k*(rt+1),yt=u+(dt+1)+k*rt;l.push(bt,Lt,yt),l.push(Lt,ht,yt),Y+=6}o.addGroup(p,Y,_),p+=Y,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wr=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,v=[],m=n/2,x=0;w(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(p,2));function w(){let A=new $,S=new $,T=0,d=(e-t)/n;for(let y=0;y<=r;y++){let _=[],b=y/r,R=b*(e-t)+t;for(let L=0;L<=s;L++){let D=L/s,O=D*l+o,k=Math.sin(O),B=Math.cos(O);S.x=R*k,S.y=-b*n+m,S.z=R*B,f.push(S.x,S.y,S.z),A.set(k,d,B).normalize(),u.push(A.x,A.y,A.z),p.push(D,1-b),_.push(g++)}v.push(_)}for(let y=0;y<s;y++)for(let _=0;_<r;_++){let b=v[_][y],R=v[_+1][y],L=v[_+1][y+1],D=v[_][y+1];(t>0||_!==0)&&(h.push(b,R,D),T+=3),(e>0||_!==r-1)&&(h.push(R,L,D),T+=3)}c.addGroup(x,T,0),x+=T}function I(A){let S=g,T=new $t,d=new $,y=0,_=A===!0?t:e,b=A===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,m*b,0),u.push(0,b,0),p.push(.5,.5),g++;let R=g;for(let L=0;L<=s;L++){let O=L/s*l+o,k=Math.cos(O),B=Math.sin(O);d.x=_*B,d.y=m*b,d.z=_*k,f.push(d.x,d.y,d.z),u.push(0,b,0),T.x=k*.5+.5,T.y=B*.5*b+.5,p.push(T.x,T.y),g++}for(let L=0;L<s;L++){let D=S+L,O=R+L;A===!0?h.push(O,O+1,D):h.push(O+1,O,D),y+=3}c.addGroup(x,y,A===!0?1:2),x+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Da=class i extends Wr{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Na=class i extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let I=new $,A=new $,S=new $;for(let T=0;T<e.length;T+=3)p(e[T+0],I),p(e[T+1],A),p(e[T+2],S),l(I,A,S,w)}function l(w,I,A,S){let T=S+1,d=[];for(let y=0;y<=T;y++){d[y]=[];let _=w.clone().lerp(A,y/T),b=I.clone().lerp(A,y/T),R=T-y;for(let L=0;L<=R;L++)L===0&&y===T?d[y][L]=_:d[y][L]=_.clone().lerp(b,L/R)}for(let y=0;y<T;y++)for(let _=0;_<2*(T-y)-1;_++){let b=Math.floor(_/2);_%2===0?(u(d[y][b+1]),u(d[y+1][b]),u(d[y][b])):(u(d[y][b+1]),u(d[y+1][b+1]),u(d[y+1][b]))}}function c(w){let I=new $;for(let A=0;A<r.length;A+=3)I.x=r[A+0],I.y=r[A+1],I.z=r[A+2],I.normalize().multiplyScalar(w),r[A+0]=I.x,r[A+1]=I.y,r[A+2]=I.z}function h(){let w=new $;for(let I=0;I<r.length;I+=3){w.x=r[I+0],w.y=r[I+1],w.z=r[I+2];let A=m(w)/2/Math.PI+.5,S=x(w)/Math.PI+.5;a.push(A,1-S)}g(),f()}function f(){for(let w=0;w<a.length;w+=6){let I=a[w+0],A=a[w+2],S=a[w+4],T=Math.max(I,A,S),d=Math.min(I,A,S);T>.9&&d<.1&&(I<.2&&(a[w+0]+=1),A<.2&&(a[w+2]+=1),S<.2&&(a[w+4]+=1))}}function u(w){r.push(w.x,w.y,w.z)}function p(w,I){let A=w*3;I.x=t[A+0],I.y=t[A+1],I.z=t[A+2]}function g(){let w=new $,I=new $,A=new $,S=new $,T=new $t,d=new $t,y=new $t;for(let _=0,b=0;_<r.length;_+=9,b+=6){w.set(r[_+0],r[_+1],r[_+2]),I.set(r[_+3],r[_+4],r[_+5]),A.set(r[_+6],r[_+7],r[_+8]),T.set(a[b+0],a[b+1]),d.set(a[b+2],a[b+3]),y.set(a[b+4],a[b+5]),S.copy(w).add(I).add(A).divideScalar(3);let R=m(S);v(T,b+0,w,R),v(d,b+2,I,R),v(y,b+4,A,R)}}function v(w,I,A,S){S<0&&w.x===1&&(a[I]=w.x-1),A.x===0&&A.z===0&&(a[I]=S/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function x(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},nr=class i extends Na{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ua=class i extends Na{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},pi=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,p=[],g=[],v=[],m=[];for(let x=0;x<h;x++){let w=x*u-a;for(let I=0;I<c;I++){let A=I*f-r;g.push(A,-w,0),v.push(0,0,1),m.push(I/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let w=0;w<o;w++){let I=w+c*x,A=w+c*(x+1),S=w+1+c*(x+1),T=w+1+c*x;p.push(I,A,T),p.push(A,S,T)}this.setIndex(p),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Fa=class i extends ve{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,p=new $,g=new $t;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let x=r+m/n*a;p.x=f*Math.cos(x),p.y=f*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let v=0;v<s;v++){let m=v*(n+1);for(let x=0;x<n;x++){let w=x+m,I=w,A=w+n+1,S=w+n+2,T=w+1;o.push(I,A,T),o.push(A,S,T)}}this.setIndex(o),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Xr=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new $,u=new $,p=[],g=[],v=[],m=[];for(let x=0;x<=n;x++){let w=[],I=x/n,A=a+I*o,S=t*Math.cos(A),T=Math.sqrt(t*t-S*S),d=0;x===0&&a===0?d=.5/e:x===n&&l===Math.PI&&(d=-.5/e);for(let y=0;y<=e;y++){let _=y/e,b=s+_*r;f.x=-T*Math.cos(b),f.y=S,f.z=T*Math.sin(b),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(_+d,1-I),w.push(c++)}h.push(w)}for(let x=0;x<n;x++)for(let w=0;w<e;w++){let I=h[x][w+1],A=h[x][w],S=h[x+1][w],T=h[x+1][w+1];(x!==0||a>0)&&p.push(I,A,T),(x!==n-1||l<Math.PI)&&p.push(A,S,T)}this.setIndex(p),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Oa=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new $,p=new $,g=new $;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let x=0;x<=s;x++){let w=x/s*r;p.x=(t+e*Math.cos(m))*Math.cos(w),p.y=(t+e*Math.cos(m))*Math.sin(w),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),u.x=t*Math.cos(w),u.y=t*Math.sin(w),g.subVectors(p,u).normalize(),h.push(g.x,g.y,g.z),f.push(x/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let x=(s+1)*v+m-1,w=(s+1)*(v-1)+m-1,I=(s+1)*(v-1)+m,A=(s+1)*v+m;l.push(x,w,A),l.push(w,I,A)}this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};Wd={clone:ar,merge:Cn},b0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_e=class extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b0,this.fragmentShader=M0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=y0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Tl=class extends _e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ps=class extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},El=class extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Al=class extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rl=class extends Is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zh,endingEnd:zh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hh:r=t,o=2*e-n;break;case Vh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hh:a=t,l=2*n-e;break;case Vh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,x=-u*m+2*u*v-u*g,w=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,I=(-1-p)*m+(1.5+p)*v+.5*g,A=p*m-p*v;for(let S=0;S!==o;++S)r[S]=x*a[h+S]+w*a[c+S]+I*a[l+S]+A*a[f+S];return r}},Cl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Pl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Il=class extends Is{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),v=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*g;return r}let u=o*2,p=t-1;for(let g=0;g!==o;++g){let v=a[c+g],m=a[l+g],x=p*u+g*2,w=f[x],I=f[x+1],A=t*u+g*2,S=h[A],T=h[A+1],d=w0(n,e,w,S,s);r[g]=Xd(d,v,I,T,m)}return r}};ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lr(e,this.TimeBufferType),this.values=Lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Lr(t.times,Array),values:Lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),tl(t.settings)&&(n.settings={inTangents:Lr(t.settings.inTangents,Array),outTangents:Lr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Il(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ya:e=this.InterpolantFactoryMethodDiscrete;break;case pl:e=this.InterpolantFactoryMethodLinear;break;case sl:e=this.InterpolantFactoryMethodSmooth;break;case Bh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return sl;case this.InterpolantFactoryMethodBezier:return Bh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;tl(this.settings)&&(td(this.settings.inTangents,t),td(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;tl(this.settings)&&(ed(this.settings.inTangents,t),ed(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Jm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[u+g]||v!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=pl;Ls=class extends ii{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=ya;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;Ll=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Ll.prototype.ValueTypeName="color";Dl=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Dl.prototype.ValueTypeName="number";Nl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},ka=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}};ka.prototype.ValueTypeName="quaternion";ka.prototype.InterpolantFactoryMethodSmooth=void 0;Ds=class extends ii{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=ya;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;Ul=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Ul.prototype.ValueTypeName="vector";Fl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qd=new Fl,Ol=class{constructor(t){this.manager=t!==void 0?t:qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ol.DEFAULT_MATERIAL_NAME="__DEFAULT";Ba=class extends An{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},za=class extends Ba{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},kh=new te,nd=new $,id=new $,kl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;nd.setFromMatrixPosition(t.matrixWorld),e.position.copy(nd),id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(id),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){kh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(kh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Or||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(kh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},el=new $,nl=new En,Bi=new $,cs=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(el,nl,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,nl,Bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(el,nl,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,nl,Bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ts=new $,sd=new $t,rd=new $t,Dn=class extends cs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ml*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ph*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ml*2*Math.atan(Math.tan(ph*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z)}getViewSize(t,e){return this.getViewBounds(t,sd,rd),e.subVectors(rd,sd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ph*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ha=class extends cs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wh=class extends kl{constructor(){super(new Ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Va=class extends Ba{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new Wh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Dr=-90,Nr=1,hs=class extends An{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(Dr,Nr,t,e);s.layers=this.layers,this.add(s);let r=new Dn(Dr,Nr,t,e);r.layers=this.layers,this.add(r);let a=new Dn(Dr,Nr,t,e);a.layers=this.layers,this.add(a);let o=new Dn(Dr,Nr,t,e);o.layers=this.layers,this.add(o);let l=new Dn(Dr,Nr,t,e);l.layers=this.layers,this.add(l);let c=new Dn(Dr,Nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Bl=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},_u="\\[\\]\\.:\\/",T0=new RegExp("["+_u+"]","g"),yu="[^"+_u+"]",E0="[^"+_u.replace("\\.","")+"]",A0=/((?:WC+[\/:])*)/.source.replace("WC",yu),R0=/(WCOD+)?/.source.replace("WCOD",E0),C0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yu),P0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yu),I0=new RegExp("^"+A0+R0+C0+P0+"$"),L0=["material","materials","bones","map"],il=["__proto__","constructor","prototype"],Xh=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(T0,"")}static parseTrackName(t){let e=I0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);L0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(il.includes(n)||il.includes(e.objectIndex)||il.includes(s)||il.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Xh;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];qy=new Float32Array(1),Eu=class Eu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Eu.prototype.isMatrix2=!0;qh=Eu;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function pp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function H0(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let v=u[p],m=u[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,u[p]=m)}u.length=p+1;for(let g=0,v=u.length;g<v;g++){let m=u[g];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function Pc(i,t,e){return new or(i,{minFilter:gi,generateMipmaps:t,type:kn,colorSpace:ba,depthBuffer:e})}function Kr(i,t,e){return new _e({name:i,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:dn,blending:ir,depthTest:!1,depthWrite:!1})}function $d(i){return Kr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yd(i){return Kr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Sv(){return Kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Tv(i,t,e,n,s,r){let a=new zt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,g=null;function v(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture){let d=T.mapping;(d===us||d===Fs||d===Wa||d===Xa)&&S.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(S):T=t.get(T)}return T}function m(S){let T=S.background,d=p.get(S);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(S,d));let y=S.backgroundBlurriness;if(d.texture!==T||d.version!==T.pmremVersion||d.blurriness!==y){let _=T.image;if(!(_&&(T.isCubeTexture===!0?_.length===6&&_.includes(void 0)===!1:_.height>0)))return null;g===null&&(g=new Pu(i)),d.renderTarget=g.fromTexture(T,y,d.renderTarget),d.texture!==T&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),T.addEventListener("dispose",d.onTextureDispose),d.texture=T),d.version=T.pmremVersion,d.blurriness=y}return d.renderTarget.texture}function x(S){let T=!1,d=v(S);d===null?I(a,o):d&&d.isColor&&(I(d,1),T=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(S,T){let d=v(T);d&&d.isCubeTexture?(c===void 0&&(c=new Te(new ls(1,1,1),new _e({name:"BackgroundCubeMaterial",uniforms:ar($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,_,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wv.makeRotationFromEuler(T.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mp),c.material.toneMapped=fe.getTransfer(d.colorSpace)!==we,(h!==d||f!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,f=d.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Te(new pi(2,2),new _e({name:"BackgroundMaterial",uniforms:ar($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=fe.getTransfer(d.colorSpace)!==we,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||f!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,f=d.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function I(S,T){S.getRGB(Ac,vu(i)),e.buffers.color.setClear(Ac.r,Ac.g,Ac.b,T,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),o=T,I(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,I(a,o)},render:x,addToRenderList:w,dispose:A}}function Ev(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(R,L,D,O,k){let B=!1,U=f(R,O,D,L);r!==U&&(r=U,c(r.object)),B=p(R,O,D,k),B&&g(R,O,D,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,A(R,L,D,O),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,L,D,O){let k=O.wireframe===!0,B=n[L.id];B===void 0&&(B={},n[L.id]=B);let U=R.isInstancedMesh===!0?R.id:0,Y=B[U];Y===void 0&&(Y={},B[U]=Y);let V=Y[D.id];V===void 0&&(V={},Y[D.id]=V);let rt=V[k];return rt===void 0&&(rt=u(l()),V[k]=rt),rt}function u(R){let L=[],D=[],O=[];for(let k=0;k<e;k++)L[k]=0,D[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:O,object:R,attributes:{},index:null}}function p(R,L,D,O){let k=r.attributes,B=L.attributes,U=0,Y=D.getAttributes();for(let V in Y)if(Y[V].location>=0){let dt=k[V],bt=B[V];if(bt===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(bt=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(bt=R.instanceColor)),dt===void 0||dt.attribute!==bt||bt&&dt.data!==bt.data)return!0;U++}return r.attributesNum!==U||r.index!==O}function g(R,L,D,O){let k={},B=L.attributes,U=0,Y=D.getAttributes();for(let V in Y)if(Y[V].location>=0){let dt=B[V];dt===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(dt=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(dt=R.instanceColor));let bt={};bt.attribute=dt,dt&&dt.data&&(bt.data=dt.data),k[V]=bt,U++}r.attributes=k,r.attributesNum=U,r.index=O}function v(){let R=r.newAttributes;for(let L=0,D=R.length;L<D;L++)R[L]=0}function m(R){x(R,0)}function x(R,L){let D=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;D[R]=1,O[R]===0&&(i.enableVertexAttribArray(R),O[R]=1),k[R]!==L&&(i.vertexAttribDivisor(R,L),k[R]=L)}function w(){let R=r.newAttributes,L=r.enabledAttributes;for(let D=0,O=L.length;D<O;D++)L[D]!==R[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function I(R,L,D,O,k,B,U){U===!0?i.vertexAttribIPointer(R,L,D,k,B):i.vertexAttribPointer(R,L,D,O,k,B)}function A(R,L,D,O){v();let k=O.attributes,B=D.getAttributes(),U=L.defaultAttributeValues;for(let Y in B){let V=B[Y];if(V.location>=0){let rt=k[Y];if(rt===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(rt=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(rt=R.instanceColor)),rt!==void 0){let dt=rt.normalized,bt=rt.itemSize,Lt=t.get(rt);if(Lt===void 0)continue;let ht=Lt.buffer,yt=Lt.type,At=Lt.bytesPerElement,kt=yt===i.INT||yt===i.UNSIGNED_INT||rt.gpuType===Vl;if(rt.isInterleavedBufferAttribute){let Mt=rt.data,Gt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Re=rt.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Ht=0;Ht<V.locationSize;Ht++)x(V.location+Ht,Mt.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Ht=0;Ht<V.locationSize;Ht++)m(V.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Ht=0;Ht<V.locationSize;Ht++)I(V.location+Ht,bt/V.locationSize,yt,dt,Gt*At,(Re+bt/V.locationSize*Ht)*At,kt)}else{if(rt.isInstancedBufferAttribute){for(let Mt=0;Mt<V.locationSize;Mt++)x(V.location+Mt,rt.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Mt=0;Mt<V.locationSize;Mt++)m(V.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Mt=0;Mt<V.locationSize;Mt++)I(V.location+Mt,bt/V.locationSize,yt,dt,bt*At,bt/V.locationSize*Mt*At,kt)}}else if(U!==void 0){let dt=U[Y];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(V.location,dt);break;case 3:i.vertexAttrib3fv(V.location,dt);break;case 4:i.vertexAttrib4fv(V.location,dt);break;default:i.vertexAttrib1fv(V.location,dt)}}}}w()}function S(){_();for(let R in n){let L=n[R];for(let D in L){let O=L[D];for(let k in O){let B=O[k];for(let U in B)h(B[U].object),delete B[U];delete O[k]}}delete n[R]}}function T(R){if(n[R.id]===void 0)return;let L=n[R.id];for(let D in L){let O=L[D];for(let k in O){let B=O[k];for(let U in B)h(B[U].object),delete B[U];delete O[k]}}delete n[R.id]}function d(R){for(let L in n){let D=n[L];for(let O in D){let k=D[O];if(k[R.id]===void 0)continue;let B=k[R.id];for(let U in B)h(B[U].object),delete B[U];delete k[R.id]}}}function y(R){for(let L in n){let D=n[L],O=R.isInstancedMesh===!0?R.id:0,k=D[O];if(k!==void 0){for(let B in k){let U=k[B];for(let Y in U)h(U[Y].object),delete U[Y];delete k[B]}delete D[O],Object.keys(D).length===0&&delete n[L]}}}function _(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:_,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:d,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function Av(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Rv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Pi&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let y=d===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Xn&&d!==On&&!y&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:w,maxVaryings:I,maxFragmentUniforms:A,maxSamples:S,samples:T}}function Cv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ti,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,I=w*4,A=x.clippingState||null;l.value=A,A=h(g,u,I,p);for(let S=0;S!==I;++S)A[S]=e[S];x.clippingState=A,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let x=p+v*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<x)&&(m=new Float32Array(x));for(let I=0,A=p;I!==v;++I,A+=4)a.copy(f[I]).applyMatrix4(w,o),a.normal.toArray(m,A),m[A+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Uv(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gp}u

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
	`)}function Fv(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xp}},`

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
	`)}function Ov(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Iv}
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
	`)}function kv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Wa||p===Xa)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new or(g.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Wa||p===Xa,v=p===us||p===Fs;if(g||v){let m=e.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Jr(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let w=u.image;return g&&w&&w.height>0||v&&w&&l(w)?(n===null&&(n=new Jr(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===Wa?u.mapping=us:p===Xa&&(u.mapping=Fs),u}function l(u){let p=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Bv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Hi("WebGLRenderer: "+n+" extension not supported."),s}}}function zv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function f(g){let v=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let w=v!==null?v.count:m.count-1,I=m.count>=65535?Vr:Hr,A=new I(Math.ceil(w/3)*6,1),S=A.array;if(v!==null){let d=v.array;x=v.version;for(let y=0,_=0;y<w;y+=3){let b=d[y+0],R=d[y+1],L=d[y+2];S[_++]=b,S[_++]=R,S[_++]=R,S[_++]=L,S[_++]=L,S[_++]=b}}else{x=m.version;for(let d=0,y=0;d<w;d+=3){let _=d+0,b=d+1,R=d+2;S[y++]=_,S[y++]=b,S[y++]=b,S[y++]=R,S[y++]=R,S[y++]=_}}A.version=x;let T=r.get(g);T&&t.remove(T),r.set(g,A)}function u(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Hv(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Vv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gv(i,t,e){let n=new WeakMap,s=new Ae;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let _=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],I=0;p===!0&&(I=1),g===!0&&(I=2),v===!0&&(I=3);let A=o.attributes.position.count*I,S=1;A>t.maxTextureSize&&(S=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let T=new Float32Array(A*S*4*f),d=new wa(T,A,S,f);d.type=On,d.needsUpdate=!0;let y=I*4;for(let b=0;b<f;b++){let R=m[b],L=x[b],D=w[b],O=A*S*4*b;for(let k=0;k<R.count;k++){let B=k*y;p===!0&&(s.fromBufferAttribute(R,k),T[O+B+0]=s.x,T[O+B+1]=s.y,T[O+B+2]=s.z,T[O+B+3]=0),g===!0&&(s.fromBufferAttribute(L,k),T[O+B+4]=s.x,T[O+B+5]=s.y,T[O+B+6]=s.z,T[O+B+7]=0),v===!0&&(s.fromBufferAttribute(D,k),T[O+B+8]=s.x,T[O+B+9]=s.y,T[O+B+10]=s.z,T[O+B+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:d,size:new $t(A,S)},n.set(o,u),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Wv(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function qv(i,t,e,n,s,r){let a=new Ye(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ve;h.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new jt([0,2,0,0,2,0],2));let f=new Tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Te(h,f),p=new Ha(-1,1,1,-1,0,1),g=null,v=null,m=!1,x,w=null,I=[],A=!1,S=performance.now();this.setSize=function(T,d){a.setSize(T,d),o!==null&&o.setSize(T,d),l!==null&&l.setSize(T,d);for(let y=0;y<I.length;y++){let _=I[y];_.setSize&&_.setSize(T,d)}},this.setEffects=function(T){I=T,A=I.length>0&&I[0].isRenderPass===!0;let d=a.width,y=a.height;I.length>0&&o===null&&(o=new Ye(d,y,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new Ye(d,y,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&I.some(b=>b.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&c===null&&(c=new os(d,y),r===!0&&(c.format=Xi,c.type=rr)),a.dispose(),a.depthTexture=_?c:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let b=0;b<I.length;b++){let R=I[b];R.setSize&&R.setSize(d,y),_&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,d){if(m||T.toneMapping===mi&&I.length===0)return!1;if(w=d,d!==null){let y=d.width,_=d.height;(a.width!==y||a.height!==_)&&this.setSize(y,_)}return A===!1&&T.setRenderTarget(a),x=T.toneMapping,T.toneMapping=mi,!0},this.hasRenderPass=function(){return A},this.end=function(T){T.toneMapping=x,m=!0;let d=performance.now(),y=(d-S)/1e3;S=d;let _=a,b=o;for(let R=0;R<I.length;R++){let L=I[R];L.enabled!==!1&&(L.render(T,b,_,y),L.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(g!==T.outputColorSpace||v!==T.toneMapping){g=T.outputColorSpace,v=T.toneMapping,f.defines={},fe.getTransfer(g)===we&&(f.defines.SRGB_TRANSFER="");let R=Xv[v];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(w),T.render(u,p),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}function jr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Kd[s];if(r===void 0&&(r=new Float32Array(s),Kd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lc(i,t){let e=jd[t];e===void 0&&(e=new Int32Array(t),jd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $v(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function Zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function Jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function Kv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;ep.set(n),i.uniformMatrix2fv(this.addr,!1,ep),cn(e,n)}}function jv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;tp.set(n),i.uniformMatrix3fv(this.addr,!1,tp),cn(e,n)}}function Qv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Qd.set(n),i.uniformMatrix4fv(this.addr,!1,Qd),cn(e,n)}}function t1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function s1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function Dc(i){return i.version===0&&(i.compareFunction=pu,i.needsUpdate=!0),i}function l1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Dc(_p):r=vp,e.setTexture2D(t||r,s)}function c1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Mp,s)}function h1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Dc(yp):r=Sp,e.setTextureCube(t||r,s)}function u1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bp,s)}function f1(i){switch(i){case 5126:return $v;case 35664:return Yv;case 35665:return Zv;case 35666:return Jv;case 35674:return Kv;case 35675:return jv;case 35676:return Qv;case 5124:case 35670:return t1;case 35667:case 35671:return e1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return s1;case 36294:return r1;case 36295:return a1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return u1}}function d1(i,t){i.uniform1fv(this.addr,t)}function p1(i,t){let e=jr(t,this.size,2);i.uniform2fv(this.addr,e)}function m1(i,t){let e=jr(t,this.size,3);i.uniform3fv(this.addr,e)}function g1(i,t){let e=jr(t,this.size,4);i.uniform4fv(this.addr,e)}function x1(i,t){let e=jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function v1(i,t){let e=jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _1(i,t){let e=jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function y1(i,t){i.uniform1iv(this.addr,t)}function b1(i,t){i.uniform2iv(this.addr,t)}function M1(i,t){i.uniform3iv(this.addr,t)}function S1(i,t){i.uniform4iv(this.addr,t)}function w1(i,t){i.uniform1uiv(this.addr,t)}function T1(i,t){i.uniform2uiv(this.addr,t)}function E1(i,t){i.uniform3uiv(this.addr,t)}function A1(i,t){i.uniform4uiv(this.addr,t)}function R1(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Dc(_p):a=vp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function C1(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Mp,r[a])}function P1(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Dc(yp):a=Sp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function I1(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||bp,r[a])}function L1(i){switch(i){case 5126:return d1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return x1;case 35675:return v1;case 35676:return _1;case 5124:case 35670:return y1;case 35667:case 35671:return b1;case 35668:case 35672:return M1;case 35669:case 35673:return S1;case 5125:return w1;case 36294:return T1;case 36295:return E1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return I1}}function np(i,t){i.seq.push(t),i.map[t.id]=t}function D1(i,t,e){let n=i.name,s=n.length;for(Ru.lastIndex=0;;){let r=Ru.exec(n),a=Ru.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){np(e,c===void 0?new Iu(o,i,t):new Lu(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Du(o),np(e,f)),e=f}}}function ip(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function F1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function O1(i){fe._getMatrix(sp,fe.workingColorSpace,i);let t=`mat3( ${sp.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Ma:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+F1(i.getShaderSource(t),o)}else return r}function k1(i,t){let e=O1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function z1(i,t){let e=B1[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function H1(){fe.getLuminanceCoefficients(Rc);let i=Rc.x.toFixed(4),t=Rc.y.toFixed(4),e=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function G1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function W1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function no(i){return i!==""}function ap(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function op(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Nu(i){return i.replace(X1,q1)}function q1(i,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nu(e)}function lp(i){return i.replace($1,Y1)}function Y1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function J1(i){return Z1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function j1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":K1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function t_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Q1[i.combine]||"ENVMAP_BLENDING_NONE"}function e_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=J1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=j1(e),f=t_(e),u=V1(e),p=G1(r),g=s.createProgram(),v,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(no).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(no).join(`
`),m.length>0&&(m+=`
`)):(v=[cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),m=[cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?ee.tonemapping_pars_fragment:"",e.toneMapping!==mi?z1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,k1("linearToOutputTexel",e.outputColorSpace),H1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(no).join(`
`)),a=Nu(a),a=ap(a,e),a=op(a,e),o=Nu(o),o=ap(o,e),o=op(o,e),a=lp(a),o=lp(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=x+v+a,I=x+m+o,A=ip(s,s.VERTEX_SHADER,w),S=ip(s,s.FRAGMENT_SHADER,I);s.attachShader(g,A),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(b){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(A)||"",D=s.getShaderInfoLog(S)||"",O=R.trim(),k=L.trim(),B=D.trim(),U=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,S);else{let V=rp(s,A,"vertex"),rt=rp(s,S,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+O+`
`+V+`
`+rt)}else O!==""?Xt("WebGLProgram: Program Info Log:",O):(k===""||B==="")&&(Y=!1);Y&&(b.diagnostics={runnable:U,programLog:O,vertexShader:{log:k,prefix:v},fragmentShader:{log:B,prefix:m}})}s.deleteShader(A),s.deleteShader(S),d=new Zr(s,g),y=W1(s,g)}let d;this.getUniforms=function(){return d===void 0&&T(this),d};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(g,N1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=S,this}function i_(i){return i===Os||i===ja||i===Qa}function s_(i,t,e,n,s,r){let a=new Ta,o=new Uu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}function g(d,y,_,b,R,L){let D=b.fog,O=R.geometry,k=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?b.environment:null,B=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,U=t.get(d.envMap||k,B),Y=u[d.type],V=n.precision;d.precision!==null&&(V=n.getMaxPrecision(d.precision),V!==d.precision&&Xt("WebGLProgram.getParameters:",d.precision,"not supported, using",V,"instead."));let rt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,dt=rt!==void 0?rt.length:0,bt=0;O.morphAttributes.position!==void 0&&(bt=1),O.morphAttributes.normal!==void 0&&(bt=2),O.morphAttributes.color!==void 0&&(bt=3);let Lt,ht,yt,At;if(Y){let _t=$i[Y];Lt=_t.vertexShader,ht=_t.fragmentShader}else{Lt=d.vertexShader,ht=d.fragmentShader;let _t=o.getVertexShaderStage(d),Jt=o.getFragmentShaderStage(d);o.update(d,_t,Jt),yt=_t.id,At=Jt.id}let kt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Gt=R.isInstancedMesh===!0,Re=R.isBatchedMesh===!0,Ht=!!d.map,re=!!d.matcap,ae=!!U,Wt=ae&&U.isPMREMTexture===!0,Ee=!!d.aoMap,Pe=!!d.lightMap,un=!!d.bumpMap&&d.wireframe===!1,Zt=!!d.normalMap,Je=!!d.displacementMap,Ve=!!d.emissiveMap,Qe=!!d.metalnessMap,tn=!!d.roughnessMap,sn=d.anisotropy>0,W=d.clearcoat>0,De=d.diffuseRoughness>0,he=d.dispersion>0,G=d.retroreflectivity>0,X=d.iridescence>0,pt=d.sheen>0,ft=d.transmission>0,mt=sn&&!!d.anisotropyMap,C=W&&!!d.clearcoatMap,M=W&&!!d.clearcoatNormalMap,F=W&&!!d.clearcoatRoughnessMap,it=De&&!!d.diffuseRoughnessMap,K=X&&!!d.iridescenceMap,ot=X&&!!d.iridescenceThicknessMap,ct=pt&&!!d.sheenColorMap,q=pt&&!!d.sheenRoughnessMap,j=!!d.specularMap,ut=!!d.specularColorMap,wt=!!d.specularIntensityMap,E=ft&&!!d.transmissionMap,N=ft&&!!d.thicknessMap,Z=!!d.gradientMap,z=!!d.alphaMap,et=d.alphaTest>0,J=!!d.alphaHash,xt=!!d.extensions,Q=mi;d.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(Q=i.toneMapping);let Pt=Wt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ct={shaderID:Y,shaderType:d.type,shaderName:d.name,vertexShader:Lt,fragmentShader:ht,defines:d.defines,customVertexShaderID:yt,customFragmentShaderID:At,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:V,batching:Re,batchingColor:Re&&R._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&R.instanceColor!==null,instancingMorph:Gt&&R.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ht,matcap:re,envMap:ae,envMapMode:ae&&U.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?Pt.length-1:null,envMapSize:Wt?Pt[0].width:null,aoMap:Ee,lightMap:Pe,bumpMap:un,normalMap:Zt,displacementMap:Je,emissiveMap:Ve,normalMapObjectSpace:Zt&&d.normalMapType===Id,normalMapTangentSpace:Zt&&d.normalMapType===Tc,packedNormalMap:Zt&&d.normalMapType===Tc&&i_(d.normalMap.format),metalnessMap:Qe,roughnessMap:tn,anisotropy:sn,anisotropyMap:mt,clearcoat:W,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:F,diffuseRoughness:De,diffuseRoughnessMap:it,dispersion:he,retroreflection:G,iridescence:X,iridescenceMap:K,iridescenceThicknessMap:ot,sheen:pt,sheenColorMap:ct,sheenRoughnessMap:q,specularMap:j,specularColorMap:ut,specularIntensityMap:wt,transmission:ft,transmissionMap:E,thicknessMap:N,gradientMap:Z,opaque:d.transparent===!1&&d.blending===$r&&d.alphaToCoverage===!1,alphaMap:z,alphaTest:et,alphaHash:J,combine:d.combine,mapUv:Ht&&p(d.map.channel),aoMapUv:Ee&&p(d.aoMap.channel),lightMapUv:Pe&&p(d.lightMap.channel),bumpMapUv:un&&p(d.bumpMap.channel),normalMapUv:Zt&&p(d.normalMap.channel),displacementMapUv:Je&&p(d.displacementMap.channel),emissiveMapUv:Ve&&p(d.emissiveMap.channel),metalnessMapUv:Qe&&p(d.metalnessMap.channel),roughnessMapUv:tn&&p(d.roughnessMap.channel),anisotropyMapUv:mt&&p(d.anisotropyMap.channel),clearcoatMapUv:C&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:q&&p(d.sheenRoughnessMap.channel),specularMapUv:j&&p(d.specularMap.channel),specularColorMapUv:ut&&p(d.specularColorMap.channel),specularIntensityMapUv:wt&&p(d.specularIntensityMap.channel),transmissionMapUv:E&&p(d.transmissionMap.channel),thicknessMapUv:N&&p(d.thicknessMap.channel),alphaMapUv:z&&p(d.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Zt||sn),vertexNormals:!!O.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!O.attributes.uv&&(Ht||z),fog:!!D,useFog:d.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||O.attributes.normal===void 0&&Zt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:bt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&_.length>0,shadowMapType:i.shadowMap.type,toneMapping:Q,decodeVideoTexture:Ht&&d.map.isVideoTexture===!0&&fe.getTransfer(d.map.colorSpace)===we,decodeVideoTextureEmissive:Ve&&d.emissiveMap.isVideoTexture===!0&&fe.getTransfer(d.emissiveMap.colorSpace)===we,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Rn,flipSided:d.side===dn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:xt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&d.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function v(d){let y=[];if(d.shaderID?y.push(d.shaderID):(y.push(d.customVertexShaderID),y.push(d.customFragmentShaderID)),d.defines!==void 0)for(let _ in d.defines)y.push(_),y.push(d.defines[_]);return d.isRawShaderMaterial===!1&&(m(y,d),x(y,d)),y.push(d.customProgramCacheKey),y.join()}function m(d,y){d.push(y.precision),d.push(y.outputColorSpace),d.push(y.envMapMode),d.push(y.envMapPMREM),d.push(y.envMapMaxLod),d.push(y.envMapSize),d.push(y.mapUv),d.push(y.alphaMapUv),d.push(y.lightMapUv),d.push(y.aoMapUv),d.push(y.bumpMapUv),d.push(y.normalMapUv),d.push(y.displacementMapUv),d.push(y.emissiveMapUv),d.push(y.metalnessMapUv),d.push(y.roughnessMapUv),d.push(y.anisotropyMapUv),d.push(y.clearcoatMapUv),d.push(y.clearcoatNormalMapUv),d.push(y.clearcoatRoughnessMapUv),d.push(y.diffuseRoughnessMapUv),d.push(y.iridescenceMapUv),d.push(y.iridescenceThicknessMapUv),d.push(y.sheenColorMapUv),d.push(y.sheenRoughnessMapUv),d.push(y.specularMapUv),d.push(y.specularColorMapUv),d.push(y.specularIntensityMapUv),d.push(y.transmissionMapUv),d.push(y.thicknessMapUv),d.push(y.combine),d.push(y.fogExp2),d.push(y.sizeAttenuation),d.push(y.morphTargetsCount),d.push(y.numSunLights),d.push(y.numDirLights),d.push(y.numPointLights),d.push(y.numSpotLights),d.push(y.numSpotLightMaps),d.push(y.numHemiLights),d.push(y.numRectAreaLights),d.push(y.numSunLightShadows),d.push(y.numDirLightShadows),d.push(y.numPointLightShadows),d.push(y.numSpotLightShadows),d.push(y.numSpotLightShadowsWithMaps),d.push(y.numLightProbeGrids),d.push(y.shadowMapType),d.push(y.toneMapping),d.push(y.numClippingPlanes),d.push(y.numClipIntersection),d.push(y.depthPacking)}function x(d,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function w(d){let y=u[d.type],_;if(y){let b=$i[y];_=Wd.clone(b.uniforms)}else _=d.uniforms;return _}function I(d,y){let _=h.get(y);return _!==void 0?++_.usedTimes:(_=new e_(i,y,d,s),c.push(_),h.set(y,_)),_}function A(d){if(--d.usedTimes===0){let y=c.indexOf(d);c[y]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function S(d){o.remove(d)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:w,acquireProgram:I,releaseProgram:A,releaseShaderCache:S,programs:c,dispose:T}}function r_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function a_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function hp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function up(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,v,m,x){let w=i[t];return w===void 0?(w={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:x},i[t]=w):(w.id=u.id,w.object=u,w.geometry=p,w.material=g,w.materialVariant=a(u),w.groupOrder=v,w.renderOrder=u.renderOrder,w.z=m,w.group=x),t++,w}function l(u,p,g,v,m,x,w){w.reversedDepth===!0&&(m=-m);let I=o(u,p,g,v,m,x);g.transmission>0?n.push(I):g.transparent===!0?s.push(I):e.push(I)}function c(u,p,g,v,m,x){let w=o(u,p,g,v,m,x);g.transmission>0?n.unshift(w):g.transparent===!0?s.unshift(w):e.unshift(w)}function h(u,p){e.length>1&&e.sort(u||a_),n.length>1&&n.sort(p||hp),s.length>1&&s.sort(p||hp)}function f(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function o_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new up,i.set(n,[a])):s>=r.length?(a=new up,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function l_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new zt};break;case"SpotLight":e={position:new $,direction:new $,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new $,halfWidth:new $,halfHeight:new $};break}return i[t.id]=e,e}}}function c_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function u_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function f_(i){let t=new l_,e=c_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new te,a=new te;function o(c){let h=0,f=0,u=0,p=0,g=0,v=0,m=0,x=0,w=0,I=0,A=0,S=0,T=0,d=0,y=0,_=0;c.sort(u_);for(let R=0,L=c.length;R<L;R++){let D=c[R],O=D.color,k=D.intensity,B=D.distance,U=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Os?U=D.shadow.map.texture:U=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*k,f+=O.g*k,u+=O.b*k;else if(D.isSunLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,rt=e.get(D);rt.shadowIntensity=V.intensity,rt.shadowBias=V.bias,rt.shadowNormalBias=V.normalBias,rt.shadowRadius=V.radius,rt.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[g]=rt,n.sunShadowMap[g]=U;let dt=V.getViewportCount();for(let bt=0;bt<dt;bt++)n.sunShadowMatrix[v+bt]=V.getMatrix(bt),n.sunShadowCascade[v+bt]=V._cascadeData[bt];v+=dt,g++}n.sun[p]=Y,p++}else if(D.isDirectionalLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,rt=e.get(D);rt.shadowIntensity=V.intensity,rt.shadowBias=V.bias,rt.shadowNormalBias=V.normalBias,rt.shadowRadius=V.radius,rt.shadowMapSize=V.mapSize,n.directionalShadow[m]=rt,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=D.shadow.matrix,S++}n.directional[m]=Y,m++}else if(D.isSpotLight){let Y=t.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(O).multiplyScalar(k),Y.distance=B,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,n.spot[w]=Y;let V=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,V.updateMatrices(D),D.castShadow&&_++),n.spotLightMatrix[w]=V.matrix,D.castShadow){let rt=e.get(D);rt.shadowIntensity=V.intensity,rt.shadowBias=V.bias,rt.shadowNormalBias=V.normalBias,rt.shadowRadius=V.radius,rt.shadowMapSize=V.mapSize,n.spotShadow[w]=rt,n.spotShadowMap[w]=U,d++}w++}else if(D.isRectAreaLight){let Y=t.get(D);Y.color.copy(O).multiplyScalar(k),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),n.rectArea[I]=Y,I++}else if(D.isPointLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let V=D.shadow,rt=e.get(D);rt.shadowIntensity=V.intensity,rt.shadowBias=V.bias,rt.shadowNormalBias=V.normalBias,rt.shadowRadius=V.radius,rt.shadowMapSize=V.mapSize,rt.shadowCameraNear=V.camera.near,rt.shadowCameraFar=V.camera.far,n.pointShadow[x]=rt,n.pointShadowMap[x]=U,n.pointShadowMatrix[x]=D.shadow.matrix,T++}n.point[x]=Y,x++}else if(D.isHemisphereLight){let Y=t.get(D);Y.skyColor.copy(D.color).multiplyScalar(k),Y.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[A]=Y,A++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let b=n.hash;(b.sunLength!==p||b.directionalLength!==m||b.pointLength!==x||b.spotLength!==w||b.rectAreaLength!==I||b.hemiLength!==A||b.numSunShadows!==g||b.numDirectionalShadows!==S||b.numPointShadows!==T||b.numSpotShadows!==d||b.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=m,n.spot.length=w,n.rectArea.length=I,n.point.length=x,n.hemi.length=A,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+y-_,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=_,b.sunLength=p,b.directionalLength=m,b.pointLength=x,b.spotLength=w,b.rectAreaLength=I,b.hemiLength=A,b.numSunShadows=g,b.numDirectionalShadows=S,b.numPointShadows=T,b.numSpotShadows=d,b.numSpotMaps=y,n.version=h_++)}function l(c,h){let f=0,u=0,p=0,g=0,v=0,m=0,x=h.matrixWorldInverse;for(let w=0,I=c.length;w<I;w++){let A=c[w];if(A.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(A.matrixWorld),S.direction.transformDirection(x),f++}else if(A.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),u++}else if(A.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),g++}else if(A.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(x),a.identity(),r.copy(A.matrixWorld),r.premultiply(x),a.extractRotation(r),S.halfWidth.set(A.width*.5,0,0),S.halfHeight.set(0,A.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(A.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(x),p++}else if(A.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(A.matrixWorld),S.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function fp(i){let t=new f_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function d_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new fp(i),t.set(s,[o])):r>=a.length?(o=new fp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function v_(i,t,e){let n=new Rs,s=new $t,r=new $t,a=new Ae,o=new El,l=new Al,c={},h=e.maxTextureSize,f={[Ns]:dn,[dn]:Ns,[Rn]:Rn},u=new _e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:p_,fragmentShader:m_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new ve;g.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Te(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ga;let x=this.type;this.render=function(T,d,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===ld&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ga);let _=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ir),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=x!==this.type;D&&d.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(k=>k.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,k=T.length;O<k;O++){let B=T[O],U=B.shadow;if(U===void 0){Xt("WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let Y=U.getFrameExtents();s.multiply(Y),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,U.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=V,U.map===null||D===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===qr){if(B.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ye(s.x,s.y,{format:Os,type:kn,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),U.map.texture.name=B.name+".shadowMap",U.map.depthTexture=new os(s.x,s.y,On),U.map.depthTexture.name=B.name+".shadowMapDepth",U.map.depthTexture.format=Vi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=We,U.map.depthTexture.magFilter=We}else B.isPointLight?(U.map=new or(s.x),U.map.depthTexture=new Ia(s.x,Ci)):(U.map=new Ye(s.x,s.y),U.map.depthTexture=new os(s.x,s.y,Ci)),U.map.depthTexture.name=B.name+".shadowMap",U.map.depthTexture.format=Vi,this.type===Ga?(U.map.depthTexture.compareFunction=V?du:fu,U.map.depthTexture.minFilter=Nn,U.map.depthTexture.magFilter=Nn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=We,U.map.depthTexture.magFilter=We);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let rt=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();B.isPointLight!==!0&&U.updateMatrices(B,y);let dt=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:y.layers;for(let bt=0;bt<rt;bt++){let Lt=U.getCamera(bt);if(B.isPointLight){let ht=U.camera,yt=U.matrix,At=B.distance||ht.far;At!==ht.far&&(ht.far=At,ht.updateProjectionMatrix()),eo.setFromMatrixPosition(B.matrixWorld),ht.position.copy(eo),Cu.copy(ht.position),Cu.add(g_[bt]),ht.up.copy(x_[bt]),ht.lookAt(Cu),ht.updateMatrixWorld(),yt.makeTranslation(-eo.x,-eo.y,-eo.z),dp.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),U._frustum.setFromProjectionMatrix(dp,ht.coordinateSystem,ht.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(U.map),i.clear());let ht=U.getViewport(bt);a.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),L.viewport(a)}n=U.getFrustum(bt),A(d,y,Lt,B,dt,this.type)}U.isPointLightShadow!==!0&&this.type===qr&&w(U,y),U.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(_,b,R)};function w(T,d){let y=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ye(s.x,s.y,{format:Os,type:kn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(d,null,y,u,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(d,null,y,p,v,null)}function I(T,d,y,_){let b=null,R=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)b=R;else if(b=y.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let L=b.uuid,D=d.uuid,O=c[L];O===void 0&&(O={},c[L]=O);let k=O[D];k===void 0&&(k=b.clone(),O[D]=k,d.addEventListener("dispose",S)),b=k}if(b.visible=d.visible,b.wireframe=d.wireframe,_===qr?b.side=d.shadowSide!==null?d.shadowSide:d.side:b.side=d.shadowSide!==null?d.shadowSide:f[d.side],b.alphaMap=d.alphaMap,b.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,b.map=d.map,b.clipShadows=d.clipShadows,b.clippingPlanes=d.clippingPlanes,b.clipIntersection=d.clipIntersection,b.displacementMap=d.displacementMap,b.displacementScale=d.displacementScale,b.displacementBias=d.displacementBias,b.wireframeLinewidth=d.wireframeLinewidth,b.linewidth=d.linewidth,y.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=i.properties.get(b);L.light=y}return b}function A(T,d,y,_,b,R){if(T.visible===!1)return;if(T.layers.test(b)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===qr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let O=t.update(T),k=T.material;if(Array.isArray(k)){let B=O.groups;for(let U=0,Y=B.length;U<Y;U++){let V=B[U],rt=k[V.materialIndex];if(rt&&rt.visible){let dt=I(T,rt,_,R);T.onBeforeShadow(i,T,d,y,O,dt,V),i.renderBufferDirect(y,null,O,dt,T,V),T.onAfterShadow(i,T,d,y,O,dt,V)}}}else if(k.visible){let B=I(T,k,_,R);T.onBeforeShadow(i,T,d,y,O,B,null),i.renderBufferDirect(y,null,O,B,T,null),T.onAfterShadow(i,T,d,y,O,B,null)}}let D=T.children;for(let O=0,k=D.length;O<k;O++)A(D[O],d,y,_,b,R)}function S(T){T.target.removeEventListener("dispose",S);for(let y in c){let _=c[y],b=T.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}function __(i,t){function e(){let E=!1,N=new Ae,Z=null,z=new Ae(0,0,0,0);return{setMask:function(et){Z!==et&&!E&&(i.colorMask(et,et,et,et),Z=et)},setLocked:function(et){E=et},setClear:function(et,J,xt,Q,Pt){Pt===!0&&(et*=Q,J*=Q,xt*=Q),N.set(et,J,xt,Q),z.equals(N)===!1&&(i.clearColor(et,J,xt,Q),z.copy(N))},reset:function(){E=!1,Z=null,z.set(-1,0,0,0)}}}function n(){let E=!1,N=!1,Z=null,z=null,et=null;return{setReversed:function(J){if(N!==J){let xt=t.get("EXT_clip_control");J?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),N=J;let Q=et;et=null,this.setClear(Q)}},getReversed:function(){return N},setTest:function(J){J?Mt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(J){Z!==J&&!E&&(i.depthMask(J),Z=J)},setFunc:function(J){if(N&&(J=Vd[J]),z!==J){switch(J){case al:i.depthFunc(i.NEVER);break;case ol:i.depthFunc(i.ALWAYS);break;case ll:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case cl:i.depthFunc(i.EQUAL);break;case hl:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}z=J}},setLocked:function(J){E=J},setClear:function(J){et!==J&&(et=J,N&&(J=1-J),i.clearDepth(J))},reset:function(){E=!1,Z=null,z=null,et=null,N=!1}}}function s(){let E=!1,N=null,Z=null,z=null,et=null,J=null,xt=null,Q=null,Pt=null;return{setTest:function(Ct){E||(Ct?Mt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(Ct){N!==Ct&&!E&&(i.stencilMask(Ct),N=Ct)},setFunc:function(Ct,_t,Jt){(Z!==Ct||z!==_t||et!==Jt)&&(i.stencilFunc(Ct,_t,Jt),Z=Ct,z=_t,et=Jt)},setOp:function(Ct,_t,Jt){(J!==Ct||xt!==_t||Q!==Jt)&&(i.stencilOp(Ct,_t,Jt),J=Ct,xt=_t,Q=Jt)},setLocked:function(Ct){E=Ct},setClear:function(Ct){Pt!==Ct&&(i.clearStencil(Ct),Pt=Ct)},reset:function(){E=!1,N=null,Z=null,z=null,et=null,J=null,xt=null,Q=null,Pt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,g=[],v=null,m=!1,x=null,w=null,I=null,A=null,S=null,T=null,d=null,y=new zt(0,0,0),_=0,b=!1,R=null,L=null,D=null,O=null,k=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Y=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=Y>=2);let rt=null,dt={},bt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),ht=new Ae().fromArray(bt),yt=new Ae().fromArray(Lt);function At(E,N,Z,z){let et=new Uint8Array(4),J=i.createTexture();i.bindTexture(E,J),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xt=0;xt<Z;xt++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(N,0,i.RGBA,1,1,z,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(N+xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return J}let kt={};kt[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(Fr),Zt(!1),Je($h),Mt(i.CULL_FACE),Pe(ir);function Mt(E){h[E]!==!0&&(i.enable(E),h[E]=!0)}function Gt(E){h[E]!==!1&&(i.disable(E),h[E]=!1)}function Re(E,N){return E===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===N&&u[i.READ_FRAMEBUFFER]===N?!1:(i.bindFramebuffer(i.FRAMEBUFFER,N),u[i.DRAW_FRAMEBUFFER]=N,u[i.READ_FRAMEBUFFER]=N,!0):u[E]===N?!1:(i.bindFramebuffer(E,N),u[E]=N,!0)}function Ht(E){return E===i.FRAMEBUFFER&&(E=i.DRAW_FRAMEBUFFER),u[E]||null}function re(E,N){let Z=g,z=!1;if(E){Z=p.get(N),Z===void 0&&(Z=[],p.set(N,Z));let et=E.textures;if(Z.length!==et.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let J=0,xt=et.length;J<xt;J++)Z[J]=i.COLOR_ATTACHMENT0+J;Z.length=et.length,z=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,z=!0);z&&i.drawBuffers(Z)}function ae(E){return v!==E?(i.useProgram(E),v=E,!0):!1}let Wt={[sr]:i.FUNC_ADD,[hd]:i.FUNC_SUBTRACT,[ud]:i.FUNC_REVERSE_SUBTRACT};Wt[fd]=i.MIN,Wt[dd]=i.MAX;let Ee={[pd]:i.ZERO,[md]:i.ONE,[gd]:i.SRC_COLOR,[Jh]:i.SRC_ALPHA,[Md]:i.SRC_ALPHA_SATURATE,[yd]:i.DST_COLOR,[vd]:i.DST_ALPHA,[xd]:i.ONE_MINUS_SRC_COLOR,[Kh]:i.ONE_MINUS_SRC_ALPHA,[bd]:i.ONE_MINUS_DST_COLOR,[_d]:i.ONE_MINUS_DST_ALPHA,[Sd]:i.CONSTANT_COLOR,[wd]:i.ONE_MINUS_CONSTANT_COLOR,[Td]:i.CONSTANT_ALPHA,[Ed]:i.ONE_MINUS_CONSTANT_ALPHA};function Pe(E,N,Z,z,et,J,xt,Q,Pt,Ct){if(E===ir){m===!0&&(Gt(i.BLEND),m=!1);return}if(m===!1&&(Mt(i.BLEND),m=!0),E!==cd){if(E!==x||Ct!==b){if((w!==sr||S!==sr)&&(i.blendEquation(i.FUNC_ADD),w=sr,S=sr),Ct)switch(E){case $r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFunc(i.ONE,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",E);break}else switch(E){case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yh:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zh:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",E);break}I=null,A=null,T=null,d=null,y.set(0,0,0),_=0,x=E,b=Ct}return}et=et||N,J=J||Z,xt=xt||z,(N!==w||et!==S)&&(i.blendEquationSeparate(Wt[N],Wt[et]),w=N,S=et),(Z!==I||z!==A||J!==T||xt!==d)&&(i.blendFuncSeparate(Ee[Z],Ee[z],Ee[J],Ee[xt]),I=Z,A=z,T=J,d=xt),(Q.equals(y)===!1||Pt!==_)&&(i.blendColor(Q.r,Q.g,Q.b,Pt),y.copy(Q),_=Pt),x=E,b=!1}function un(E,N){E.side===Rn?Gt(i.CULL_FACE):Mt(i.CULL_FACE);let Z=E.side===dn;N&&(Z=!Z),Zt(Z),E.blending===$r&&E.transparent===!1?Pe(ir):Pe(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let z=E.stencilWrite;o.setTest(z),z&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Qe(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(E){R!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),R=E)}function Je(E){E!==ad?(Mt(i.CULL_FACE),E!==L&&(E===$h?i.cullFace(i.BACK):E===od?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),L=E}function Ve(E){E!==D&&(U&&i.lineWidth(E),D=E)}function Qe(E,N,Z){E?(Mt(i.POLYGON_OFFSET_FILL),(O!==N||k!==Z)&&(O=N,k=Z,a.getReversed()&&(N=-N,Z=-Z),i.polygonOffset(N,Z))):Gt(i.POLYGON_OFFSET_FILL)}function tn(E){E?Mt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function sn(E){E===void 0&&(E=i.TEXTURE0+B-1),rt!==E&&(i.activeTexture(E),rt=E)}function W(E,N,Z){Z===void 0&&(rt===null?Z=i.TEXTURE0+B-1:Z=rt);let z=dt[Z];z===void 0&&(z={type:void 0,texture:void 0},dt[Z]=z),(z.type!==E||z.texture!==N)&&(rt!==Z&&(i.activeTexture(Z),rt=Z),i.bindTexture(E,N||kt[E]),z.type=E,z.texture=N)}function De(){let E=dt[rt];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function he(){try{i.compressedTexImage2D(...arguments)}catch(E){qt("WebGLState:",E)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(E){qt("WebGLState:",E)}}function X(){try{i.texSubImage2D(...arguments)}catch(E){qt("WebGLState:",E)}}function pt(){try{i.texSubImage3D(...arguments)}catch(E){qt("WebGLState:",E)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch(E){qt("WebGLState:",E)}}function mt(){try{i.compressedTexSubImage3D(...arguments)}catch(E){qt("WebGLState:",E)}}function C(){try{i.texStorage2D(...arguments)}catch(E){qt("WebGLState:",E)}}function M(){try{i.texStorage3D(...arguments)}catch(E){qt("WebGLState:",E)}}function F(){try{i.texImage2D(...arguments)}catch(E){qt("WebGLState:",E)}}function it(){try{i.texImage3D(...arguments)}catch(E){qt("WebGLState:",E)}}function K(E){return f[E]!==void 0?f[E]:i.getParameter(E)}function ot(E,N){f[E]!==N&&(i.pixelStorei(E,N),f[E]=N)}function ct(E){ht.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),ht.copy(E))}function q(E){yt.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),yt.copy(E))}function j(E,N){let Z=c.get(N);Z===void 0&&(Z=new WeakMap,c.set(N,Z));let z=Z.get(E);z===void 0&&(z=i.getUniformBlockIndex(N,E.name),i.uniformBlockBinding(N,z,z),Z.set(E,z))}function ut(E,N,Z){let et=c.get(N).get(E);l[et]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,et,Z),l[et]=Z)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},rt=null,dt={},u={},l={},p=new WeakMap,g=[],v=null,m=!1,x=null,w=null,I=null,A=null,S=null,T=null,d=null,y=new zt(0,0,0),_=0,b=!1,R=null,L=null,D=null,O=null,k=null,ht.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Gt,bindFramebuffer:Re,getBoundFramebuffer:Ht,drawBuffers:re,useProgram:ae,setBlending:Pe,setMaterial:un,setFlipSided:Zt,setCullFace:Je,setLineWidth:Ve,setPolygonOffset:Qe,setScissorTest:tn,activeTexture:sn,bindTexture:W,unbindTexture:De,compressedTexImage2D:he,compressedTexImage3D:G,texImage2D:F,texImage3D:it,pixelStorei:ot,getParameter:K,updateUBOMapping:j,uniformBlockBinding:ut,texStorage2D:C,texStorage3D:M,texSubImage2D:X,texSubImage3D:pt,compressedTexSubImage2D:ft,compressedTexSubImage3D:mt,scissor:ct,viewport:q,reset:wt}}function y_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $t,h=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,v=new FinalizationRegistry(C=>g.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,M){return m?new OffscreenCanvas(C,M):Sa("canvas")}function w(C,M,F){let it=1,K=mt(C);if((K.width>F||K.height>F)&&(it=F/Math.max(K.width,K.height)),it<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ot=Math.floor(it*K.width),ct=Math.floor(it*K.height);u===void 0&&(u=x(ot,ct));let q=M?x(ot,ct):u;return q.width=ot,q.height=ct,q.getContext("2d").drawImage(C,0,0,ot,ct),Xt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ot+"x"+ct+")."),q}else return"data"in C&&Xt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function I(C){return C.type===On&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function A(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(C,M,F,it,K,ot=!1){if(C!==null){if(i[C]!==void 0)return i[C];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ct;it&&(ct=t.get("EXT_texture_norm16"),ct||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=M;if(M===i.RED&&(F===i.FLOAT&&(q=i.R32F),F===i.HALF_FLOAT&&(q=i.R16F),F===i.UNSIGNED_BYTE&&(q=i.R8),F===i.UNSIGNED_SHORT&&ct&&(q=ct.R16_EXT),F===i.SHORT&&ct&&(q=ct.R16_SNORM_EXT)),M===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.R8UI),F===i.UNSIGNED_SHORT&&(q=i.R16UI),F===i.UNSIGNED_INT&&(q=i.R32UI),F===i.BYTE&&(q=i.R8I),F===i.SHORT&&(q=i.R16I),F===i.INT&&(q=i.R32I)),M===i.RG&&(F===i.FLOAT&&(q=i.RG32F),F===i.HALF_FLOAT&&(q=i.RG16F),F===i.UNSIGNED_BYTE&&(q=i.RG8),F===i.UNSIGNED_SHORT&&ct&&(q=ct.RG16_EXT),F===i.SHORT&&ct&&(q=ct.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RG8UI),F===i.UNSIGNED_SHORT&&(q=i.RG16UI),F===i.UNSIGNED_INT&&(q=i.RG32UI),F===i.BYTE&&(q=i.RG8I),F===i.SHORT&&(q=i.RG16I),F===i.INT&&(q=i.RG32I)),M===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(q=i.RGB16UI),F===i.UNSIGNED_INT&&(q=i.RGB32UI),F===i.BYTE&&(q=i.RGB8I),F===i.SHORT&&(q=i.RGB16I),F===i.INT&&(q=i.RGB32I)),M===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),F===i.UNSIGNED_INT&&(q=i.RGBA32UI),F===i.BYTE&&(q=i.RGBA8I),F===i.SHORT&&(q=i.RGBA16I),F===i.INT&&(q=i.RGBA32I)),M===i.RGB&&(F===i.UNSIGNED_SHORT&&ct&&(q=ct.RGB16_EXT),F===i.SHORT&&ct&&(q=ct.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),M===i.RGBA){let j=ot?Ma:fe.getTransfer(K);F===i.FLOAT&&(q=i.RGBA32F),F===i.HALF_FLOAT&&(q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(q=j===we?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&ct&&(q=ct.RGBA16_EXT),F===i.SHORT&&ct&&(q=ct.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function d(C,M){let F;return C?M===null||M===Ci||M===rr?F=i.DEPTH24_STENCIL8:M===On?F=i.DEPTH32F_STENCIL8:M===Yr&&(F=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ci||M===rr?F=i.DEPTH_COMPONENT24:M===On?F=i.DEPTH_COMPONENT32F:M===Yr&&(F=i.DEPTH_COMPONENT16),F}function y(C,M){return I(C)===!0||C.isFramebufferTexture&&C.minFilter!==We&&C.minFilter!==Nn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function _(C){let M=new WeakRef(C);n.get(C).__ref=M,g.add(M),v.register(C,M,M)}function b(C){let M=n.get(C).__ref;M!==void 0&&(g.delete(M),v.unregister(M))}function R(C){D(C.target)}function L(C){O(C.target)}function D(C){C.removeEventListener("dispose",R),b(C),B(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function O(C){C.removeEventListener("dispose",L),b(C),Y(C)}function k(){for(let C of g){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?O(M):D(M))}g.clear(),f.clear()}function B(C){let M=n.get(C);if(M.__webglInit===void 0)return;let F=C.source,it=p.get(F);if(it){let K=it[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&U(C),Object.keys(it).length===0&&p.delete(F)}n.remove(C)}function U(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let F=C.source,it=p.get(F);delete it[M.__cacheKey],a.memory.textures--}function Y(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let F=C.depthTexture;if(F&&F.renderTarget===C&&D(F),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let ot=0;ot<M.__webglFramebuffer[K].length;ot++)i.deleteFramebuffer(M.__webglFramebuffer[K][ot]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let it=C.textures;for(let K=0,ot=it.length;K<ot;K++){let ct=n.get(it[K]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(it[K])}n.remove(C)}let V=0;function rt(){V=0}function dt(){return V}function bt(C){V=C}function Lt(){let C=V;return C>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function ht(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function yt(C,M){let F=n.get(C);if(C.isVideoTexture&&pt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&F.__version!==C.version){let it=C.image;if(it===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(F,C,M);return}}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+M)}function At(C,M){let F=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){Pe(F,C,M);return}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+M)}function kt(C,M){let F=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){Pe(F,C,M);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+M)}function Mt(C,M){let F=n.get(C);if(C.version>0&&F.__version!==C.version){un(F,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+M)}let Gt={[Es]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[dl]:i.MIRRORED_REPEAT},Re={[We]:i.NEAREST,[Hl]:i.NEAREST_MIPMAP_NEAREST,[ou]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[Cd]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Ht={[Dd]:i.NEVER,[pu]:i.ALWAYS,[Nd]:i.LESS,[fu]:i.LEQUAL,[Ud]:i.EQUAL,[du]:i.GEQUAL,[Fd]:i.GREATER,[Od]:i.NOTEQUAL};function re(C,M){let F=M.magFilter,it=M.minFilter;if(M.type===On&&M.format!==Vi&&M.format!==Xi&&t.has("OES_texture_float_linear")===!1&&((F!==We||it!==We&&it!==Hl)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=We,it=it!==We&&it!==Nn&&M.mipmaps.length>0?Hl:We),i.texParameteri(C,i.TEXTURE_WRAP_S,Gt[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Gt[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Gt[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Re[F]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Re[it]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ht[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===We||M.minFilter!==ou&&M.minFilter!==gi||M.type===On&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ae(C,M){let F=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",R),_(M));let it=M.source,K=p.get(it);K===void 0&&(K={},p.set(it,K));let ot=ht(M);if(ot!==C.__cacheKey){K[ot]===void 0&&(K[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),K[ot].usedTimes++;let ct=K[C.__cacheKey];ct!==void 0&&(K[C.__cacheKey].usedTimes--,ct.usedTimes===0&&U(M)),C.__cacheKey=ot,C.__webglTexture=K[ot].texture}return F}function Wt(C,M,F){return Math.floor(Math.floor(C/F)/M)}function Ee(C,M,F,it){let ot=C.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,F,it,M.data);else{ot.sort((wt,E)=>wt.start-E.start);let ct=0;for(let wt=1;wt<ot.length;wt++){let E=ot[ct],N=ot[wt],Z=E.start+E.count,z=Wt(N.start,M.width,4),et=Wt(E.start,M.width,4);N.start<=Z+1&&z===et&&Wt(N.start+N.count-1,M.width,4)===z?E.count=Math.max(E.count,N.start+N.count-E.start):(++ct,ot[ct]=N)}ot.length=ct+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let wt=0,E=ot.length;wt<E;wt++){let N=ot[wt],Z=Math.floor(N.start/4),z=Math.ceil(N.count/4),et=Z%M.width,J=Math.floor(Z/M.width),xt=z,Q=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,J),e.texSubImage2D(i.TEXTURE_2D,0,et,J,xt,Q,F,it,M.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function Pe(C,M,F){let it=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(it=i.TEXTURE_3D);let K=ae(C,M),ot=M.source;e.bindTexture(it,C.__webglTexture,i.TEXTURE0+F);let ct=n.get(ot);if(ot.version!==ct.__version||K===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Q=fe.getPrimaries(fe.workingColorSpace),Pt=M.colorSpace===Ii?null:fe.getPrimaries(M.colorSpace),Ct=M.colorSpace===Ii||Q===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let j=w(M.image,!1,s.maxTextureSize);j=ft(M,j);let ut=r.convert(M.format,M.colorSpace),wt=r.convert(M.type),E=T(M.internalFormat,ut,wt,M.normalized,M.colorSpace,M.isVideoTexture);re(it,M);let N,Z=M.mipmaps,z=M.isVideoTexture!==!0,et=ct.__version===void 0||K===!0,J=ot.dataReady,xt=y(M,j);if(M.isDepthTexture)E=d(M.format===Xi,M.type),et&&(z?e.texStorage2D(i.TEXTURE_2D,1,E,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,E,j.width,j.height,0,ut,wt,null));else if(M.isDataTexture)if(Z.length>0){z&&et&&e.texStorage2D(i.TEXTURE_2D,xt,E,Z[0].width,Z[0].height);for(let Q=0,Pt=Z.length;Q<Pt;Q++)N=Z[Q],z?J&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,N.width,N.height,ut,wt,N.data):e.texImage2D(i.TEXTURE_2D,Q,E,N.width,N.height,0,ut,wt,N.data);M.generateMipmaps=!1}else z?(et&&e.texStorage2D(i.TEXTURE_2D,xt,E,j.width,j.height),J&&Ee(M,j,ut,wt)):e.texImage2D(i.TEXTURE_2D,0,E,j.width,j.height,0,ut,wt,j.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){z&&et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,E,Z[0].width,Z[0].height,j.depth);for(let Q=0,Pt=Z.length;Q<Pt;Q++)if(N=Z[Q],M.format!==Pi)if(ut!==null)if(z){if(J)if(M.layerUpdates.size>0){let Ct=bu(N.width,N.height,M.format,M.type);for(let _t of M.layerUpdates){let Jt=N.data.subarray(_t*Ct/N.data.BYTES_PER_ELEMENT,(_t+1)*Ct/N.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,_t,N.width,N.height,1,ut,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,N.width,N.height,j.depth,ut,N.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,E,N.width,N.height,j.depth,0,N.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?J&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,N.width,N.height,j.depth,ut,wt,N.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,E,N.width,N.height,j.depth,0,ut,wt,N.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{z&&et&&e.texStorage2D(i.TEXTURE_2D,xt,E,Z[0].width,Z[0].height);for(let Q=0,Pt=Z.length;Q<Pt;Q++)N=Z[Q],M.format!==Pi?ut!==null?z?J&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,N.width,N.height,ut,N.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,E,N.width,N.height,0,N.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?J&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,N.width,N.height,ut,wt,N.data):e.texImage2D(i.TEXTURE_2D,Q,E,N.width,N.height,0,ut,wt,N.data)}else if(M.isDataArrayTexture)if(z){if(et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,E,j.width,j.height,j.depth),J)if(M.layerUpdates.size>0){let Q=bu(j.width,j.height,M.format,M.type);for(let Pt of M.layerUpdates){let Ct=j.data.subarray(Pt*Q/j.data.BYTES_PER_ELEMENT,(Pt+1)*Q/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,j.width,j.height,1,ut,wt,Ct)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ut,wt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,E,j.width,j.height,j.depth,0,ut,wt,j.data);else if(M.isData3DTexture)z?(et&&e.texStorage3D(i.TEXTURE_3D,xt,E,j.width,j.height,j.depth),J&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ut,wt,j.data)):e.texImage3D(i.TEXTURE_3D,0,E,j.width,j.height,j.depth,0,ut,wt,j.data);else if(M.isFramebufferTexture){if(et)if(z)e.texStorage2D(i.TEXTURE_2D,xt,E,j.width,j.height);else{let Q=j.width,Pt=j.height;for(let Ct=0;Ct<xt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,E,Q,Pt,0,ut,wt,null),Q>>=1,Pt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Q=i.canvas;if(Q.getAttribute("content")!=="drawable"&&Q.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==Q){Q.appendChild(j),f.add(M),Q.onpaint=Jt=>{let Ge=Jt.changedElements;for(let ye of f)Ge.includes(ye.image)&&(ye.needsUpdate=!0)},Q.requestPaint();return}let Pt;try{Pt=Q.getElementImageDefaultSize(j)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;Q.requestPaint();return}let Ct=Math.ceil(Pt.width),_t=Math.ceil(Pt.height);if(Ct===0||_t===0)return;(et||C.__width!==Ct||C.__height!==_t)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,_t,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ct,C.__height=_t),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ct,height:_t}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Z.length>0){if(z&&et){let Q=mt(Z[0]);e.texStorage2D(i.TEXTURE_2D,xt,E,Q.width,Q.height)}for(let Q=0,Pt=Z.length;Q<Pt;Q++)N=Z[Q],z?J&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,ut,wt,N):e.texImage2D(i.TEXTURE_2D,Q,E,ut,wt,N);M.generateMipmaps=!1}else if(z){if(et){let Q=mt(j);e.texStorage2D(i.TEXTURE_2D,xt,E,Q.width,Q.height)}J&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,wt,j)}else e.texImage2D(i.TEXTURE_2D,0,E,ut,wt,j);I(M)&&M.mipmapsAutoUpdate===!0&&A(it),ct.__version=ot.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function un(C,M,F){if(M.image.length!==6)return;let it=ae(C,M),K=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+F);let ot=n.get(K);if(K.version!==ot.__version||it===!0){e.activeTexture(i.TEXTURE0+F);let ct=fe.getPrimaries(fe.workingColorSpace),q=M.colorSpace===Ii?null:fe.getPrimaries(M.colorSpace),j=M.colorSpace===Ii||ct===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ut=M.isCompressedTexture||M.image[0].isCompressedTexture,wt=M.image[0]&&M.image[0].isDataTexture,E=[];for(let _t=0;_t<6;_t++)!ut&&!wt?E[_t]=w(M.image[_t],!0,s.maxCubemapSize):E[_t]=wt?M.image[_t].image:M.image[_t],E[_t]=ft(M,E[_t]);let N=E[0],Z=r.convert(M.format,M.colorSpace),z=r.convert(M.type),et=T(M.internalFormat,Z,z,M.normalized,M.colorSpace),J=M.isVideoTexture!==!0,xt=ot.__version===void 0||it===!0,Q=K.dataReady,Pt=y(M,N);re(i.TEXTURE_CUBE_MAP,M);let Ct;if(M.isDepthTexture){if(et=d(M.format===Xi,M.type),xt)if(J)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,et,N.width,N.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,et,N.width,N.height,0,Z,z,null)}else if(ut){J&&xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,et,N.width,N.height);for(let _t=0;_t<6;_t++){Ct=E[_t].mipmaps;for(let Jt=0;Jt<Ct.length;Jt++){let Ge=Ct[Jt];M.format!==Pi?Z!==null?J?Q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,0,0,Ge.width,Ge.height,Z,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,et,Ge.width,Ge.height,0,Ge.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,0,0,Ge.width,Ge.height,Z,z,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,et,Ge.width,Ge.height,0,Z,z,Ge.data)}}}else{if(Ct=M.mipmaps,J&&xt){Ct.length>0&&Pt++;let _t=mt(E[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,et,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(wt){J?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,E[_t].width,E[_t].height,Z,z,E[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,et,E[_t].width,E[_t].height,0,Z,z,E[_t].data);for(let Jt=0;Jt<Ct.length;Jt++){let ye=Ct[Jt].image[_t].image;J?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,0,0,ye.width,ye.height,Z,z,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,et,ye.width,ye.height,0,Z,z,ye.data)}}else{J?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Z,z,E[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,et,Z,z,E[_t]);for(let Jt=0;Jt<Ct.length;Jt++){let Ge=Ct[Jt];J?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,0,0,Z,z,Ge.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,et,Z,z,Ge.image[_t])}}}I(M)&&M.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),ot.__version=K.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Zt(C,M,F,it,K,ot){let ct=r.convert(F.format,F.colorSpace),q=r.convert(F.type),j=T(F.internalFormat,ct,q,F.normalized,F.colorSpace),ut=n.get(M),wt=n.get(F);if(wt.__renderTarget=M,!ut.__hasExternalTextures){let E=Math.max(1,M.width>>ot),N=Math.max(1,M.height>>ot);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,ot,j,E,N,M.depth,0,ct,q,null):e.texImage2D(K,ot,j,E,N,0,ct,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),X(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,K,wt.__webglTexture,0,G(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,K,wt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(C,M,F){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let it=M.depthTexture,K=it&&it.isDepthTexture?it.type:null,ot=d(M.stencilBuffer,K),ct=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;X(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,G(M),ot,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,G(M),ot,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ot,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,C)}else{let it=M.textures;for(let K=0;K<it.length;K++){let ot=it[K],ct=r.convert(ot.format,ot.colorSpace),q=r.convert(ot.type),j=T(ot.internalFormat,ct,q,ot.normalized,ot.colorSpace);X(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,G(M),j,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,G(M),j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(C,M,F){let it=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(M.depthTexture);K.__renderTarget=M;let ot=it?M.depthTexture.image[0]:M.depthTexture.image;(!K.__webglTexture||ot.width!==M.width||ot.height!==M.height)&&(ot.width=M.width,ot.height=M.height,M.depthTexture.needsUpdate=!0),it?Mt(M.depthTexture,0):yt(M.depthTexture,0);let ct=K.__webglTexture,q=G(M),j=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,ut=M.depthTexture.format===Xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Vi)X(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,j,ct,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ut,j,ct,0);else if(M.depthTexture.format===Xi)X(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,j,ct,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ut,j,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(C){let M=n.get(C),F=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let it=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),it){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,it.removeEventListener("dispose",K)};it.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=it}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(F)for(let it=0;it<6;it++)Ve(M.__webglFramebuffer[it],C,it);else C.texture.mipmaps.length>0?Ve(M.__webglFramebuffer[0],C,0):Ve(M.__webglFramebuffer,C,0);else if(F){M.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[it]),M.__webglDepthbuffer[it]===void 0)M.__webglDepthbuffer[it]=i.createRenderbuffer(),Je(M.__webglDepthbuffer[it],C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ot)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Je(M.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(C,M,F){let it=n.get(C);M!==void 0&&Zt(it.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Qe(C)}function sn(C){let M=C.texture,F=n.get(C),it=n.get(M);C.addEventListener("dispose",L),_(C);let K=C.textures,ot=C.isWebGLCubeRenderTarget===!0,ct=K.length>1;if(ct||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=M.version,a.memory.textures++),ot){F.__webglFramebuffer=[];for(let q=0;q<6;q++)if(M.mipmaps.length>0){F.__webglFramebuffer[q]=[];for(let j=0;j<M.mipmaps.length;j++)F.__webglFramebuffer[q][j]=i.createFramebuffer()}else F.__webglFramebuffer[q]=i.createFramebuffer()}else{if(M.mipmaps.length>0){F.__webglFramebuffer=[];for(let q=0;q<M.mipmaps.length;q++)F.__webglFramebuffer[q]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ct)for(let q=0,j=K.length;q<j;q++){let ut=n.get(K[q]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&X(C)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let q=0;q<K.length;q++){let j=K[q];F.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[q]);let ut=r.convert(j.format,j.colorSpace),wt=r.convert(j.type),E=T(j.internalFormat,ut,wt,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),N=G(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,N,E,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,F.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(F.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),re(i.TEXTURE_CUBE_MAP,M);for(let q=0;q<6;q++)if(M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)Zt(F.__webglFramebuffer[q][j],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,j);else Zt(F.__webglFramebuffer[q],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);I(M)?A(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let q=0,j=K.length;q<j;q++){let ut=K[q],wt=n.get(ut),E=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(E=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(E,wt.__webglTexture),re(E,ut),Zt(F.__webglFramebuffer,C,ut,i.COLOR_ATTACHMENT0+q,E,0),I(ut)&&A(E)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,it.__webglTexture),re(q,M),M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)Zt(F.__webglFramebuffer[j],C,M,i.COLOR_ATTACHMENT0,q,j);else Zt(F.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,q,0);I(M)?A(q):M.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Qe(C)}function W(C){let M=C.textures;for(let F=0,it=M.length;F<it;F++){let K=M[F];if(I(K)&&K.mipmapsAutoUpdate===!0){let ot=S(C),ct=n.get(K).__webglTexture;e.bindTexture(ot,ct),A(ot),e.unbindTexture()}}}let De=[];function he(C){if(C.samples>0){if(X(C)===!1){let M=C.textures,F=C.width,it=C.height,K=i.COLOR_BUFFER_BIT,ot=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(C),q=M.length>1;if(q)for(let ut=0;ut<M.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ut=0;ut<M.length;ut++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ut]);let wt=n.get(M[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,F,it,0,0,F,it,K,i.NEAREST),l===!0&&(De.length=0,De.push(i.COLOR_ATTACHMENT0+ut),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&De.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let ut=0;ut<M.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ut]);let wt=n.get(M[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function G(C){return Math.min(s.maxSamples,C.samples)}function X(C){let M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function pt(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function ft(C,M){let F=C.colorSpace,it=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||F!==ba&&F!==Ii&&(fe.getTransfer(F)===we?(it!==Pi||K!==Xn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",F)),M}function mt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=rt,this.getTextureUnits=dt,this.setTextureUnits=bt,this.setTexture2D=yt,this.setTexture2DArray=At,this.setTexture3D=kt,this.setTextureCube=Mt,this.rebindTextures=tn,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Zt,this.useMultisampledRTT=X,this.dispose=k}function b_(i,t){function e(n,s=Ii){let r,a=fe.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qa)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lu)return i.BYTE;if(n===cu)return i.SHORT;if(n===Yr)return i.UNSIGNED_SHORT;if(n===Vl)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===uu)return i.ALPHA;if(n===$a)return i.RGB;if(n===Pi)return i.RGBA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===Xl)return i.RED;if(n===ql)return i.RED_INTEGER;if(n===Os)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===Yl)return i.RGBA_INTEGER;if(n===Ya||n===Za||n===Ja||n===Ka)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zl||n===Jl||n===Kl||n===jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ql||n===tc||n===ec||n===nc||n===ic||n===ja||n===sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ql||n===tc)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ec)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===nc)return r.COMPRESSED_R11_EAC;if(n===ic)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ja)return r.COMPRESSED_RG11_EAC;if(n===sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ac)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_c||n===yc||n===bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_c)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===Sc||n===Qa||n===wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function T_(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,vu(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,w,I,A){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),u(m,x),x.isMeshPhysicalMaterial&&p(m,x,A)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),v(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,w,I):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===dn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===dn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let w=t.get(x),I=w.envMap,A=w.envMapRotation;I&&(m.envMap.value=I,m.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(A)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(wp),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,w,I){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*w,m.scale.value=I*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function p(m,x,w){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===dn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){let w=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function E_(i,t,e,n){let s={},r={};function a(w,I){let A=I.program;n.uniformBlockBinding(w,A,s[w.id])}function o(w,I){let A=s[w.id];A===void 0&&(g(w),A=l(w),s[w.id]=A,w.addEventListener("dispose",m));let S=I.program;n.updateUBOMapping(w,S);let T=t.render.frame;r[w.id]!==T&&(c(w),r[w.id]=T)}function l(w){let I=i.createBuffer(),A=w.__size,S=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(w){let I=s[w.id],A=w.uniforms,S=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let T=0,d=A.length;T<d;T++){let y=A[T];if(Array.isArray(y))for(let _=0,b=y.length;_<b;_++)h(y[_],T,_,S);else h(y,T,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,I,A,S){if(u(w,I,A,S)===!0){let T=w.__offset,d=w.value;if(Array.isArray(d)){let y=0;for(let _=0;_<d.length;_++){let b=d[_],R=v(b,!0);f(b,w.__data,y),y+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,w.__data)}}function f(w,I,A){typeof w=="number"||typeof w=="boolean"?I[A]=w:w.isMatrix3?(I[A]=w.elements[0],I[A+1]=w.elements[1],I[A+2]=w.elements[2],I[A+3]=0,I[A+4]=w.elements[3],I[A+5]=w.elements[4],I[A+6]=w.elements[5],I[A+7]=0,I[A+8]=w.elements[6],I[A+9]=w.elements[7],I[A+10]=w.elements[8],I[A+11]=0):ArrayBuffer.isView(w)?I.set(w.subarray(0,I.length-A),A):w.toArray(I,A)}function u(w,I,A,S){let T=w.value,d=I+"_"+A;if(Array.isArray(T)){S[d]===void 0&&(S[d]=[]);let y=S[d],_=!1;for(let b=0;b<T.length;b++)p(T[b],y,b)===!0&&(_=!0);return _}return p(T,S,d)}function p(w,I,A){if(I[A]===void 0)return typeof w=="number"||typeof w=="boolean"?I[A]=w:ArrayBuffer.isView(w)?I[A]=w.slice():I[A]=w.clone(),!0;{let S=I[A];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return I[A]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(S.equals(w)===!1)return S.copy(w),!0}}return!1}function g(w){let I=w.uniforms,A=0,S=16;for(let d=0,y=I.length;d<y;d++){let _=Array.isArray(I[d])?I[d]:[I[d]];for(let b=0,R=_.length;b<R;b++){let L=_[b],D=Array.isArray(L.value)?L.value:[L.value],O=Array.isArray(I[d])||Array.isArray(L.value),k=A;for(let U=0,Y=D.length;U<Y;U++){let V=D[U],rt=v(V,O),dt=A%S,bt=dt%rt.boundary,Lt=dt+bt;A+=bt,Lt!==0&&S-Lt<rt.storage&&(A+=S-Lt),U===0&&(k=A),A+=rt.storage}let B=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new B((A-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}let T=A%S;return T>0&&(A+=S-T),w.__size=A,w.__cache={},this}function v(w,I){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=16,A.storage=48):w.isMatrix4?(A.boundary=16,A.storage=64):w.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(A.boundary=16,A.storage=w.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",w),I===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(w){let I=w.target;I.removeEventListener("dispose",m),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function x(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:x}}function R_(){return qi===null&&(qi=new Ra(A_,16,16,Os,kn),qi.name="DFG_LUT",qi.minFilter=Nn,qi.magFilter=Nn,qi.wrapS=zi,qi.wrapT=zi,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var V0,G0,W0,X0,q0,$0,Y0,Z0,J0,K0,j0,Q0,tg,eg,ng,ig,sg,rg,ag,og,lg,cg,hg,ug,fg,dg,pg,mg,gg,xg,vg,_g,yg,bg,Mg,Sg,wg,Tg,Eg,Ag,Rg,Cg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,Og,kg,Bg,zg,Hg,Vg,Gg,Wg,Xg,qg,$g,Yg,Zg,Jg,Kg,jg,Qg,tx,ex,nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,vx,_x,yx,bx,Mx,Sx,wx,Tx,Ex,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nx,Ux,Fx,Ox,kx,Bx,zx,Hx,Vx,Gx,Wx,Xx,qx,$x,Yx,Zx,Jx,Kx,jx,Qx,tv,ev,nv,iv,sv,rv,av,ov,lv,cv,hv,uv,fv,dv,pv,mv,gv,xv,vv,_v,yv,ee,or,Cc,bv,Zd,Mv,Pu,Rt,$i,Ac,wv,mp,Jd,Pv,Iv,gp,xp,Lv,Dv,Nv,Jr,Xv,vp,_p,yp,bp,Mp,Sp,Kd,jd,Qd,tp,ep,Iu,Lu,Du,Ru,Zr,N1,U1,sp,B1,Rc,X1,$1,Z1,K1,Q1,n_,Uu,Fu,h_,p_,m_,g_,x_,dp,eo,Cu,M_,S_,Ou,ku,w_,wp,A_,qi,Ic,fs=bs(()=>{Au();Au();V0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G0=`#ifdef USE_ALPHAHASH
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
#endif`,W0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,X0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y0=`#ifdef USE_AOMAP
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
#endif`,Z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J0=`#ifdef USE_BATCHING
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
#endif`,K0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eg=`#ifdef USE_IRIDESCENCE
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
#endif`,ng=`#ifdef USE_BUMPMAP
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ug=`#define PI 3.141592653589793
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
} // validated`,fg=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_g=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rg=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dg=`#ifdef USE_ANISOTROPY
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
#endif`,Ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kg=`PhysicalMaterial material;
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
#endif`,Bg=`uniform sampler2D dfgLUT;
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
}`,zg=`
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kg=`#if defined( USE_POINTS_UV )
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
#endif`,jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ex=`#if defined( USE_MORPHCOLORS )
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
#endif`,nx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ix=`#ifdef USE_MORPHTARGETS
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
#endif`,sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hx=`#ifdef USE_NORMALMAP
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
#endif`,ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,px=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ex=`float getShadowMask() {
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
}`,Ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Px=`#ifdef USE_SKINNING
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
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#ifdef USE_TRANSMISSION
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vx=`uniform sampler2D t2D;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`uniform float backgroundBlurriness;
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`#include <common>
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
}`,Yx=`#if DEPTH_PACKING == 3200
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
}`,Zx=`#define DISTANCE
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
}`,Jx=`#define DISTANCE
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`uniform float scale;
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
}`,tv=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define LAMBERT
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
}`,rv=`#define MATCAP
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
}`,av=`#define MATCAP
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
}`,ov=`#define NORMAL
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
}`,lv=`#define NORMAL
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
}`,cv=`#define PHONG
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
}`,hv=`#define PHONG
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
}`,uv=`#define STANDARD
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
}`,fv=`#define STANDARD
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
}`,dv=`#define TOON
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
}`,pv=`#define TOON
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
}`,mv=`uniform float size;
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
}`,gv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,vv=`uniform vec3 color;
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
}`,_v=`uniform float rotation;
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
}`,yv=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:V0,alphahash_pars_fragment:G0,alphamap_fragment:W0,alphamap_pars_fragment:X0,alphatest_fragment:q0,alphatest_pars_fragment:$0,aomap_fragment:Y0,aomap_pars_fragment:Z0,batching_pars_vertex:J0,batching_vertex:K0,begin_vertex:j0,beginnormal_vertex:Q0,bsdfs:tg,iridescence_fragment:eg,bumpmap_pars_fragment:ng,clipping_planes_fragment:ig,clipping_planes_pars_fragment:sg,clipping_planes_pars_vertex:rg,clipping_planes_vertex:ag,color_fragment:og,color_pars_fragment:lg,color_pars_vertex:cg,color_vertex:hg,common:ug,defaultnormal_vertex:fg,displacementmap_pars_vertex:dg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:xg,colorspace_pars_fragment:vg,envmap_fragment:_g,envmap_common_pars_fragment:yg,envmap_pars_fragment:bg,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Dg,envmap_vertex:Sg,fog_vertex:wg,fog_pars_vertex:Tg,fog_fragment:Eg,fog_pars_fragment:Ag,gradientmap_pars_fragment:Rg,lightmap_pars_fragment:Cg,lights_lambert_fragment:Pg,lights_lambert_pars_fragment:Ig,lights_pars_begin:Lg,lights_toon_fragment:Ng,lights_toon_pars_fragment:Ug,lights_phong_fragment:Fg,lights_phong_pars_fragment:Og,lights_physical_fragment:kg,lights_physical_pars_fragment:Bg,lights_fragment_begin:zg,lights_fragment_maps:Hg,lights_fragment_end:Vg,lightprobes_pars_fragment:Gg,logdepthbuf_fragment:Wg,logdepthbuf_pars_fragment:Xg,logdepthbuf_pars_vertex:qg,logdepthbuf_vertex:$g,map_fragment:Yg,map_pars_fragment:Zg,map_particle_fragment:Jg,map_particle_pars_fragment:Kg,metalnessmap_fragment:jg,metalnessmap_pars_fragment:Qg,morphinstance_vertex:tx,morphcolor_vertex:ex,morphnormal_vertex:nx,morphtarget_pars_vertex:ix,morphtarget_vertex:sx,normal_fragment_begin:rx,normal_fragment_maps:ax,normal_pars_fragment:ox,normal_pars_vertex:lx,normal_vertex:cx,normalmap_pars_fragment:hx,clearcoat_normal_fragment_begin:ux,clearcoat_normal_fragment_maps:fx,clearcoat_pars_fragment:dx,iridescence_pars_fragment:px,opaque_fragment:mx,packing:gx,premultiplied_alpha_fragment:xx,project_vertex:vx,dithering_fragment:_x,dithering_pars_fragment:yx,roughnessmap_fragment:bx,roughnessmap_pars_fragment:Mx,shadowmap_pars_fragment:Sx,shadowmap_pars_vertex:wx,shadowmap_vertex:Tx,shadowmask_pars_fragment:Ex,skinbase_vertex:Ax,skinning_pars_vertex:Rx,skinning_vertex:Cx,skinnormal_vertex:Px,specularmap_fragment:Ix,specularmap_pars_fragment:Lx,tonemapping_fragment:Dx,tonemapping_pars_fragment:Nx,transmission_fragment:Ux,transmission_pars_fragment:Fx,uv_pars_fragment:Ox,uv_pars_vertex:kx,uv_vertex:Bx,worldpos_vertex:zx,background_vert:Hx,background_frag:Vx,backgroundCube_vert:Gx,backgroundCube_frag:Wx,cube_vert:Xx,cube_frag:qx,depth_vert:$x,depth_frag:Yx,distance_vert:Zx,distance_frag:Jx,equirect_vert:Kx,equirect_frag:jx,linedashed_vert:Qx,linedashed_frag:tv,meshbasic_vert:ev,meshbasic_frag:nv,meshlambert_vert:iv,meshlambert_frag:sv,meshmatcap_vert:rv,meshmatcap_frag:av,meshnormal_vert:ov,meshnormal_frag:lv,meshphong_vert:cv,meshphong_frag:hv,meshphysical_vert:uv,meshphysical_frag:fv,meshtoon_vert:dv,meshtoon_frag:pv,points_vert:mv,points_frag:gv,shadow_vert:xv,shadow_frag:vv,sprite_vert:_v,sprite_frag:yv},or=class extends Ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ls(5,5,5),r=new _e({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:ir});r.uniforms.tEquirect.value=e;let a=new Te(s,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=Nn),new hs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Cc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new hs(1,10,null),this._boxMesh=new Te(new ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===us||t.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$d(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};bv=256,Zd=256,Mv=512,Pu=class{constructor(t){this._cubeMapGenerator=new Cc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ec(6/r),16),bv),o=Math.min(2*a,Zd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Pc(a,!1,!1),n.texture.minFilter=Nn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Sv());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===us||t.mapping===Fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ec(s),Zd),Mv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Rt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},$i={basic:{uniforms:Cn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Cn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Cn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Cn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Cn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Cn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Cn([Rt.points,Rt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Cn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Cn([Rt.common,Rt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Cn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Cn([Rt.sprite,Rt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:Cn([Rt.common,Rt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:Cn([Rt.lights,Rt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};$i.physical={uniforms:Cn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};Ac={r:0,b:0,g:0},wv=new te,mp=new Kt;mp.set(-1,0,0,0,1,0,0,0,1);Jd=256,Pv=3,Iv=20,gp=256,xp=16,Lv=3,Dv=new $,Nv=new zt,Jr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Dv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Nv));let m=new hs(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Jd,Ec(t))}_fromTexture(t,e){t.mapping===us||t.mapping===Fs?this._setSize(t.image.length===0?Jd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Pc(t,!1,!1),n=Math.log2(t)-Pv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Uv(),this._integrationMaterial=Fv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/xp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Lv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(gp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ov());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};Xv={[Qh]:"LINEAR_TONE_MAPPING",[tu]:"REINHARD_TONE_MAPPING",[eu]:"CINEON_TONE_MAPPING",[nu]:"ACES_FILMIC_TONE_MAPPING",[su]:"AGX_TONE_MAPPING",[ru]:"NEUTRAL_TONE_MAPPING",[iu]:"CUSTOM_TONE_MAPPING"};vp=new xn,_p=new os(1,1),yp=new Ia(1),bp=new wa,Mp=new vl,Sp=new Pa,Kd=[],jd=[],Qd=new Float32Array(16),tp=new Float32Array(9),ep=new Float32Array(4);Iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=f1(e.type)}},Lu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L1(e.type)}},Du=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ru=/(\w+)(\])?(\[|\.)?/g;Zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);D1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};N1=37297,U1=0;sp=new Kt;B1={[Qh]:"Linear",[tu]:"Reinhard",[eu]:"Cineon",[nu]:"ACESFilmic",[su]:"AgX",[ru]:"Neutral",[iu]:"Custom"};Rc=new $;X1=/^[ \t]*#include +<([\w\d./]+)>/gm;$1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Z1={[Ga]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};K1={[Fs]:"ENVMAP_MODE_REFRACTION"};Q1={[jh]:"ENVMAP_BLENDING_MULTIPLY",[Ad]:"ENVMAP_BLENDING_MIX",[Rd]:"ENVMAP_BLENDING_ADD"};n_=0,Uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fu(t),e.set(t,n)),n}},Fu=class{constructor(t){this.id=n_++,this.code=t,this.usedTimes=0}};h_=0;p_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m_=`uniform sampler2D shadow_pass;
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
}`,g_=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],x_=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],dp=new te,eo=new $,Cu=new $;M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new La(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _e({vertexShader:M_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ku=class extends Gi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new Ou,x={},w=e.getContextAttributes(),I=null,A=null,S=[],T=[],d=new $t,y=null,_=null,b=new Dn;b.viewport=new Ae;let R=new Dn;R.viewport=new Ae;let L=[b,R],D=new Bl,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let yt=S[ht];return yt===void 0&&(yt=new zr,S[ht]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(ht){let yt=S[ht];return yt===void 0&&(yt=new zr,S[ht]=yt),yt.getGripSpace()},this.getHand=function(ht){let yt=S[ht];return yt===void 0&&(yt=new zr,S[ht]=yt),yt.getHandSpace()};function B(ht){let yt=T.indexOf(ht.inputSource);if(yt===-1)return;let At=S[yt];At!==void 0&&(At.update(ht.inputSource,ht.frame,c||a),At.dispatchEvent({type:ht.type,data:ht.inputSource}))}function U(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Y);for(let ht=0;ht<S.length;ht++){let yt=T[ht];yt!==null&&(T[ht]=null,S[ht].disconnect(yt))}O=null,k=null,m.reset();for(let ht in x)delete x[ht];if(t.setRenderTarget(I),p=null,u=null,f=null,s=null,A=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(d.width,d.height,!1),_!==null){let ht=_.camera;ht.fov=_.fov,ht.zoom=_.zoom,ht.updateProjectionMatrix(),_=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){r=ht,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){o=ht,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ht){c=ht},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ht){if(s=ht,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Y),w.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(d),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,kt=null,Mt=null;w.depth&&(Mt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=w.stencil?Xi:Vi,kt=w.stencil?rr:Ci);let Gt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new Ye(u.textureWidth,u.textureHeight,{format:Pi,type:Xn,depthTexture:new os(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let At={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new Ye(p.framebufferWidth,p.framebufferHeight,{format:Pi,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(ht){for(let yt=0;yt<ht.removed.length;yt++){let At=ht.removed[yt],kt=T.indexOf(At);kt>=0&&(T[kt]=null,S[kt].disconnect(At))}for(let yt=0;yt<ht.added.length;yt++){let At=ht.added[yt],kt=T.indexOf(At);if(kt===-1){for(let Gt=0;Gt<S.length;Gt++)if(Gt>=T.length){T.push(At),kt=Gt;break}else if(T[Gt]===null){T[Gt]=At,kt=Gt;break}if(kt===-1)break}let Mt=S[kt];Mt&&Mt.connect(At)}}function V(ht,yt){yt===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(yt.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(s===null)return;let yt=ht.near,At=ht.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),D.near=R.near=b.near=yt,D.far=R.far=b.far=At,(O!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=ht.layers.mask|6,b.layers.mask=D.layers.mask&-5,R.layers.mask=D.layers.mask&-3;let kt=ht.parent,Mt=D.cameras;V(D,kt);for(let Gt=0;Gt<Mt.length;Gt++)V(Mt[Gt],kt);D.projectionMatrix.copy(b.projectionMatrix),D.projectionMatrixInverse.copy(b.projectionMatrixInverse),_===null&&ht.isPerspectiveCamera&&(_={camera:ht,fov:ht.fov,zoom:ht.zoom}),rt(ht,D,kt)};function rt(ht,yt,At){At===null?ht.matrix.copy(yt.matrixWorld):(ht.matrix.copy(At.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(yt.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(yt.projectionMatrix),ht.projectionMatrixInverse.copy(yt.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=ml*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ht){l=ht,u!==null&&(u.fixedFoveation=ht),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ht)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(ht){return x[ht]};let dt=null;function bt(ht,yt){if(h=yt.getViewerPose(c||a),g=yt,h!==null){let At=h.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let kt=!1;At.length!==D.cameras.length&&(D.cameras.length=0,kt=!0);for(let Ht=0;Ht<At.length;Ht++){let re=At[Ht],ae=null;if(p!==null)ae=p.getViewport(re);else{let Ee=f.getViewSubImage(u,re);ae=Ee.viewport,Ht===0&&(t.setRenderTargetTextures(A,Ee.colorTexture,Ee.depthStencilTexture),t.setRenderTarget(A))}let Wt=L[Ht];Wt===void 0&&(Wt=new Dn,Wt.layers.enable(Ht),Wt.viewport=new Ae,L[Ht]=Wt),Wt.matrix.fromArray(re.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(re.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ae.x,ae.y,ae.width,ae.height),Ht===0&&(D.matrix.copy(Wt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),kt===!0&&D.cameras.push(Wt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Ht=f.getDepthInformation(At[0]);Ht&&Ht.isValid&&Ht.texture&&m.init(Ht,s.renderState)}if(Mt&&Mt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Ht=0;Ht<At.length;Ht++){let re=At[Ht].camera;if(re){let ae=x[re];ae||(ae=new La,x[re]=ae);let Wt=f.getCameraImage(re);ae.sourceTexture=Wt}}}}for(let At=0;At<S.length;At++){let kt=T[At],Mt=S[At];kt!==null&&Mt!==void 0&&Mt.update(kt,yt,c||a)}dt&&dt(ht,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),g=null}let Lt=new pp;Lt.setAnimationLoop(bt),this.setAnimationLoop=function(ht){dt=ht},this.dispose=function(){}}},w_=new te,wp=new Kt;wp.set(-1,0,0,0,1,0,0,0,1);A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;Ic=class{constructor(t={}){let{canvas:e=Bd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Xn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=p,m=new Set([Yl,$l,ql]),x=new Set([Xn,Ci,Yr,rr,Gl,Wl]),w=new Uint32Array(4),I=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,T=null,d=[],y=[],_=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,R=!1,L=null,D=null,O=null,k=null;this._outputColorSpace=an;let B=0,U=0,Y=null,V=-1,rt=null,dt=new Ae,bt=new Ae,Lt=null,ht=new zt(0),yt=0,At=e.width,kt=e.height,Mt=1,Gt=null,Re=null,Ht=new Ae(0,0,At,kt),re=new Ae(0,0,At,kt),ae=!1,Wt=new Rs,Ee=new _l,Pe=!1,un=!1,Zt=new te,Je=new $,Ve=new Ae,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tn=!1;function sn(){return Y===null?Mt:1}let W=n;function De(P,H){return e.getContext(P,H)}let he,G,X,pt,ft,mt,C,M,F,it,K,ot,ct,q,j,ut,wt,E,N,Z,z,et,J;try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",_t,!1),W===null){let H="webgl2";if(W=De(H,P),W===null)throw De(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(P){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),qt("WebGLRenderer: "+P.message),P}function xt(){he=new Bv(W),he.init(),z=new b_(W,he),G=new Rv(W,he,t,z),X=new __(W,he),G.reversedDepthBuffer&&u&&X.buffers.depth.setReversed(!0),D=W.createFramebuffer(),O=W.createFramebuffer(),k=W.createFramebuffer(),pt=new Vv(W),ft=new r_,mt=new y_(W,he,X,ft,G,z,pt),C=new kv(b),M=new H0(W),et=new Ev(W,M),F=new zv(W,M,pt,et),it=new Wv(W,F,M,et,pt),E=new Gv(W,G,mt),j=new Cv(ft),K=new s_(b,C,he,G,et,j),ot=new T_(b,ft),ct=new o_,q=new d_(he),wt=new Tv(b,C,X,it,g,l),ut=new v_(b,it,G),J=new E_(W,pt,G,X),N=new Av(W,he,pt),Z=new Hv(W,he,pt),pt.programs=K.programs,b.capabilities=G,b.extensions=he,b.properties=ft,b.renderLists=ct,b.shadowMap=ut,b.state=X,b.info=pt}v!==Xn&&(_=new qv(v,e.width,e.height,o,s,r));let Q=new ku(b,W);this.xr=Q,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let P=he.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=he.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(P){P===void 0||P===Mt||(Mt=P,this.setSize(At,kt,!1))},this.getSize=function(P){return P.set(At,kt)},this.setSize=function(P,H,lt=!0){if(Q.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=P,kt=H,e.width=Math.floor(P*Mt),e.height=Math.floor(H*Mt),lt===!0&&(e.style.width=P+"px",e.style.height=H+"px"),_!==null&&_.setSize(e.width,e.height),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(At*Mt,kt*Mt).floor()},this.setDrawingBufferSize=function(P,H,lt){At=P,kt=H,Mt=lt,e.width=Math.floor(P*lt),e.height=Math.floor(H*lt),_!==null&&_.setSize(e.width,e.height),this.setViewport(0,0,P,H)},this.setEffects=function(P){if(v===Xn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let H=0;H<P.length;H++)if(P[H].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(dt)},this.getViewport=function(P){return P.copy(Ht)},this.setViewport=function(P,H,lt,tt){P.isVector4?Ht.set(P.x,P.y,P.z,P.w):Ht.set(P,H,lt,tt),X.viewport(dt.copy(Ht).multiplyScalar(sn()).round())},this.getScissor=function(P){return P.copy(re)},this.setScissor=function(P,H,lt,tt){P.isVector4?re.set(P.x,P.y,P.z,P.w):re.set(P,H,lt,tt),X.scissor(bt.copy(re).multiplyScalar(sn()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(P){X.setScissorTest(ae=P)},this.setOpaqueSort=function(P){Gt=P},this.setTransparentSort=function(P){Re=P},this.getClearColor=function(P){return P.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,lt=!0){let tt=0;if(P){let st=!1;if(Y!==null){let Tt=Y.texture.format;st=m.has(Tt)}if(st){let Tt=Y.texture.type,Ft=x.has(Tt),Et=wt.getClearColor(),It=wt.getClearAlpha(),Vt=Et.r,Yt=Et.g,ue=Et.b;Ft?(w[0]=Vt,w[1]=Yt,w[2]=ue,w[3]=It,W.clearBufferuiv(W.COLOR,0,w)):(I[0]=Vt,I[1]=Yt,I[2]=ue,I[3]=It,W.clearBufferiv(W.COLOR,0,I))}else tt|=W.COLOR_BUFFER_BIT}H&&(tt|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(tt|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&W.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),L=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),_!==null&&_.dispose(),wt.dispose(),ct.dispose(),q.dispose(),mt.dispose(),ft.dispose(),C.dispose(),it.dispose(),F.dispose(),et.dispose(),J.dispose(),K.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",ts),Q.removeEventListener("sessionend",li),ci.stop()};function Pt(P){P.preventDefault(),gu("WebGLRenderer: Context Lost."),R=!0}function Ct(){gu("WebGLRenderer: Context Restored."),R=!1;let P=pt.autoReset,H=ut.enabled,lt=ut.autoUpdate,tt=ut.needsUpdate,st=ut.type;xt(),pt.autoReset=P,ut.enabled=H,ut.autoUpdate=lt,ut.needsUpdate=tt,ut.type=st}function _t(P){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Jt(P){let H=P.target;H.removeEventListener("dispose",Jt),Ge(H)}function Ge(P){ye(P),ft.remove(P)}function ye(P){let H=ft.get(P).programs;H!==void 0&&(H.forEach(function(lt){K.releaseProgram(lt)}),(P.isShaderMaterial||P.isNodeMaterial)&&K.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,lt,tt,st,Tt){H===null&&(H=Qe);let Ft=st.isMesh&&st.matrixWorld.determinantAffine()<0,Et=Gm(P,H,lt,tt,st);X.setMaterial(tt,Ft);let It=lt.index,Vt=1;if(tt.wireframe===!0){if(It=F.getWireframeAttribute(lt),It===void 0)return;Vt=2}let Yt=lt.drawRange,ue=lt.attributes.position,Bt=Yt.start*Vt,oe=(Yt.start+Yt.count)*Vt;Tt!==null&&(Bt=Math.max(Bt,Tt.start*Vt),oe=Math.min(oe,(Tt.start+Tt.count)*Vt)),It!==null?(Bt=Math.max(Bt,0),oe=Math.min(oe,It.count)):ue!=null&&(Bt=Math.max(Bt,0),oe=Math.min(oe,ue.count));let $e=oe-Bt;if($e<0||$e===1/0)return;et.setup(st,tt,Et,lt,It);let Ue,Ie=N;if(It!==null&&(Ue=M.get(It),Ie=Z,Ie.setIndex(Ue)),st.isMesh)tt.wireframe===!0?(X.setLineWidth(tt.wireframeLinewidth*sn()),Ie.setMode(W.LINES)):Ie.setMode(W.TRIANGLES);else if(st.isLine){let Mn=tt.linewidth;Mn===void 0&&(Mn=1),X.setLineWidth(Mn*sn()),st.isLineSegments?Ie.setMode(W.LINES):st.isLineLoop?Ie.setMode(W.LINE_LOOP):Ie.setMode(W.LINE_STRIP)}else st.isPoints?Ie.setMode(W.POINTS):st.isSprite&&Ie.setMode(W.TRIANGLES);if(st.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Ie.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let Mn=st._multiDrawStarts,Ot=st._multiDrawCounts,Ln=st._multiDrawCount,be=It?M.get(It).bytesPerElement:1,Zs=ft.get(tt).currentProgram.getUniforms();for(let Sn=0;Sn<Ln;Sn++)Zs.setValue(W,"_gl_DrawID",Sn),Ie.render(Mn[Sn]/be,Ot[Sn])}else if(st.isInstancedMesh)Ie.renderInstances(Bt,$e,st.count);else if(lt.isInstancedBufferGeometry){let Mn=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Ot=Math.min(lt.instanceCount,Mn);Ie.renderInstances(Bt,$e,Ot)}else Ie.render(Bt,$e)};function Ne(P,H,lt,tt){L!==null&&P.isNodeMaterial&&L.setObject(tt,P),Pe===!0&&j.setState(P,lt,!1),P.transparent===!0&&P.side===Rn&&P.forceSinglePass===!1?(P.side=dn,P.needsUpdate=!0,fa(P,H,tt),P.side=Ns,P.needsUpdate=!0,fa(P,H,tt),P.side=Rn):fa(P,H,tt)}this.compile=function(P,H,lt=null){lt===null&&(lt=P),L!==null&&L.renderStart(P,H,lt),T=q.get(lt),T.init(H),y.push(T),lt.traverseVisible(function(st){st.isLight&&st.layers.test(H.layers)&&(T.pushLight(st),st.castShadow&&T.pushShadow(st))}),P!==lt&&P.traverseVisible(function(st){st.isLight&&st.layers.test(H.layers)&&(T.pushLight(st),st.castShadow&&T.pushShadow(st))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),un=this.localClippingEnabled,Pe=j.init(this.clippingPlanes,un),Pe===!0&&j.setGlobalState(this.clippingPlanes,H),L!==null&&ut.render(T.state.shadowsArray,lt,H);let tt=new Set;return P.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Tt=st.material;if(Tt)if(Array.isArray(Tt))for(let Ft=0;Ft<Tt.length;Ft++){let Et=Tt[Ft];Ne(Et,lt,H,st),tt.add(Et)}else Ne(Tt,lt,H,st),tt.add(Tt)}),T=y.pop(),L!==null&&L.renderEnd(),tt},this.compileAsync=function(P,H,lt=null){let tt=this.compile(P,H,lt);return new Promise(st=>{function Tt(){if(tt.forEach(function(Ft){let It=ft.get(Ft).currentProgram;(It===void 0||It.isReady())&&tt.delete(Ft)}),tt.size===0){st(P);return}setTimeout(Tt,10)}he.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let oi=null;function bn(P){oi&&oi(P)}function ts(){ci.stop()}function li(){ci.start()}let ci=new pp;ci.setAnimationLoop(bn),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(P){oi=P,Q.setAnimationLoop(P),P===null?ci.stop():ci.start()},Q.addEventListener("sessionstart",ts),Q.addEventListener("sessionend",li),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(P,H);let lt=Q.enabled===!0&&Q.isPresenting===!0,tt=_!==null&&(Y===null||lt)&&_.begin(b,Y);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(H),H=Q.getCamera()),P.isScene===!0&&P.onBeforeRender(b,P,H,Y),T=q.get(P,y.length),T.init(H),T.state.textureUnits=mt.getTextureUnits(),y.push(T),Zt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ee.setFromArrayCamera(H):Wt.setFromProjectionMatrix(Zt,ui,H.reversedDepth),un=this.localClippingEnabled,Pe=j.init(this.clippingPlanes,un),S=ct.get(P,d.length),S.init(),d.push(S),this.info.render.frame++,Q.enabled===!0&&Q.isPresenting===!0){let Ft=b.xr.getDepthSensingMesh();Ft!==null&&Ys(Ft,H,-1/0,b.sortObjects)}Ys(P,H,0,b.sortObjects),S.finish(),L!==null&&L.updateLights(T.state.lightsArray),b.sortObjects===!0&&S.sort(Gt,Re),tn=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,tn&&wt.addToRenderList(S,P),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&j.beginShadows();let st=T.state.shadowsArray;if(ut.render(st,P,H),Pe===!0&&j.endShadows(),(tt&&_.hasRenderPass())===!1){let Ft=S.opaque,Et=S.transmissive;if(T.setupLights(),H.isArrayCamera){let It=H.cameras;if(Et.length>0)for(let Vt=0,Yt=It.length;Vt<Yt;Vt++){let ue=It[Vt];dh(Ft,Et,P,ue)}tn&&wt.render(P);for(let Vt=0,Yt=It.length;Vt<Yt;Vt++){let ue=It[Vt];To(S,P,ue,ue.viewport)}}else Et.length>0&&dh(Ft,Et,P,H),tn&&wt.render(P),To(S,P,H)}Y!==null&&U===0&&(mt.updateMultisampleRenderTarget(Y),mt.updateRenderTargetMipmap(Y)),tt&&_.end(b),P.isScene===!0&&P.onAfterRender(b,P,H),et.resetDefaultState(),V=-1,rt=null,y.pop(),y.length>0?(T=y[y.length-1],mt.setTextureUnits(T.state.textureUnits),Pe===!0&&j.setGlobalState(b.clippingPlanes,T.state.camera)):T=null,d.pop(),d.length>0?S=d[d.length-1]:S=null,L!==null&&L.renderEnd()};function Ys(P,H,lt,tt){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)lt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)T.pushLight(P),P.castShadow&&T.pushShadow(P);else if(P.isSprite){let Ft=H.isArrayCamera?Ee:Wt;if(!P.frustumCulled||P.intersectsFrustum(Ft)){tt&&Ve.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Zt);let Et=it.update(P),It=P.material;It.visible&&S.push(P,Et,It,lt,Ve.z,null,H)}}else if(P.isMesh||P.isLine||P.isPoints){let Ft=H.isArrayCamera?Ee:Wt;if(!P.frustumCulled||P.intersectsFrustum(Ft)){let Et=it.update(P),It=P.material;if(tt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ve.copy(P.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Ve.copy(Et.boundingSphere.center)),Ve.applyMatrix4(P.matrixWorld).applyMatrix4(Zt)),Array.isArray(It)){let Vt=Et.groups;for(let Yt=0,ue=Vt.length;Yt<ue;Yt++){let Bt=Vt[Yt],oe=It[Bt.materialIndex];oe&&oe.visible&&S.push(P,Et,oe,lt,Ve.z,Bt,H)}}else It.visible&&S.push(P,Et,It,lt,Ve.z,null,H)}}}let Tt=P.children;for(let Ft=0,Et=Tt.length;Ft<Et;Ft++)Ys(Tt[Ft],H,lt,tt)}function To(P,H,lt,tt){let{opaque:st,transmissive:Tt,transparent:Ft}=P;T.setupLightsView(lt),Pe===!0&&j.setGlobalState(b.clippingPlanes,lt),tt&&X.viewport(dt.copy(tt)),st.length>0&&_s(st,H,lt),Tt.length>0&&_s(Tt,H,lt),Ft.length>0&&_s(Ft,H,lt),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function dh(P,H,lt,tt){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[tt.id]===void 0){let Bt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[tt.id]=new Ye(1,1,{generateMipmaps:!0,type:Bt?kn:Xn,minFilter:gi,samples:Math.max(4,G.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let Tt=T.state.transmissionRenderTarget[tt.id],Ft=tt.viewport||dt;Tt.setSize(Ft.z*b.transmissionResolutionScale,Ft.w*b.transmissionResolutionScale);let Et=b.getRenderTarget(),It=b.getActiveCubeFace(),Vt=b.getActiveMipmapLevel();b.setRenderTarget(Tt),b.getClearColor(ht),yt=b.getClearAlpha(),yt<1&&b.setClearColor(16777215,.5),b.clear(),tn&&wt.render(lt);let Yt=b.toneMapping;b.toneMapping=mi;let ue=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),T.setupLightsView(tt),Pe===!0&&j.setGlobalState(b.clippingPlanes,tt),_s(P,lt,tt),mt.updateMultisampleRenderTarget(Tt),mt.updateRenderTargetMipmap(Tt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let oe=0,$e=H.length;oe<$e;oe++){let Ue=H[oe],{object:Ie,geometry:Mn,material:Ot,group:Ln}=Ue;if(Ot.side===Rn&&Ie.layers.test(tt.layers)){let be=Ot.side;Ot.side=dn,Ot.needsUpdate=!0,Eo(Ie,lt,tt,Mn,Ot,Ln),Ot.side=be,Ot.needsUpdate=!0,Bt=!0}}Bt===!0&&(mt.updateMultisampleRenderTarget(Tt),mt.updateRenderTargetMipmap(Tt))}b.setRenderTarget(Et,It,Vt),b.setClearColor(ht,yt),ue!==void 0&&(tt.viewport=ue),b.toneMapping=Yt}function _s(P,H,lt){let tt=H.isScene===!0?H.overrideMaterial:null;for(let st=0,Tt=P.length;st<Tt;st++){let Ft=P[st],{object:Et,geometry:It,group:Vt}=Ft,Yt=Ft.material;Yt.allowOverride===!0&&tt!==null&&(Yt=tt),Et.layers.test(lt.layers)&&Eo(Et,H,lt,It,Yt,Vt)}}function Eo(P,H,lt,tt,st,Tt){L!==null&&st.isNodeMaterial&&L.setObject(P,st),P.onBeforeRender(b,H,lt,tt,st,Tt),P.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),st.onBeforeRender(b,H,lt,tt,P,Tt),st.transparent===!0&&st.side===Rn&&st.forceSinglePass===!1?(st.side=dn,st.needsUpdate=!0,b.renderBufferDirect(lt,H,tt,st,P,Tt),st.side=Ns,st.needsUpdate=!0,b.renderBufferDirect(lt,H,tt,st,P,Tt),st.side=Rn):b.renderBufferDirect(lt,H,tt,st,P,Tt),P.onAfterRender(b,H,lt,tt,st,Tt)}function bf(P){let H=0;for(let lt of P)lt.texture!==null&&H++;return H}function fa(P,H,lt){H.isScene!==!0&&(H=Qe);let tt=ft.get(P),st=T.state.lights,Tt=T.state.shadowsArray,Ft=st.state.version,Et=K.getParameters(P,st.state,Tt,H,lt,T.state.lightProbeGridArray),It=K.getProgramCacheKey(Et),Vt=tt.programs;tt.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?H.environment:null,tt.fog=H.fog;let Yt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;tt.envMap=C.get(P.envMap||tt.environment,Yt),tt.envMapRotation=tt.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,Vt===void 0&&(P.addEventListener("dispose",Jt),Vt=new Map,tt.programs=Vt,tt.programVariants=new Map);let ue=Vt.get(It);if(ue!==void 0){if(tt.currentProgram===ue&&tt.lightsStateVersion===Ft)return Sf(P,Et),ue}else Et.uniforms=K.getUniforms(P),L!==null&&P.isNodeMaterial&&L.build(P,lt,Et),P.onBeforeCompile(Et,b),ue=K.acquireProgram(Et,It),Vt.set(It,ue),tt.uniforms=Et.uniforms;let Bt=tt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Bt.clippingPlanes=j.uniform),Sf(P,Et),tt.needsLights=Xm(P),tt.lightsStateVersion=Ft,tt.needsLights&&(Bt.ambientLightColor.value=st.state.ambient,Bt.sunLights.value=st.state.sun,Bt.sunLightShadows.value=st.state.sunShadow,Bt.directionalLights.value=st.state.directional,Bt.directionalLightShadows.value=st.state.directionalShadow,Bt.spotLights.value=st.state.spot,Bt.spotLightShadows.value=st.state.spotShadow,Bt.rectAreaLights.value=st.state.rectArea,Bt.ltc_1.value=st.state.rectAreaLTC1,Bt.ltc_2.value=st.state.rectAreaLTC2,Bt.pointLights.value=st.state.point,Bt.pointLightShadows.value=st.state.pointShadow,Bt.hemisphereLights.value=st.state.hemi,Bt.sunShadowMatrix.value=st.state.sunShadowMatrix,Bt.sunShadowCascade.value=st.state.sunShadowCascade,Bt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Bt.spotLightMatrix.value=st.state.spotLightMatrix,Bt.spotLightMap.value=st.state.spotLightMap,Bt.pointShadowMatrix.value=st.state.pointShadowMatrix),tt.numLightProbeGrids=bf(T.state.lightProbeGridArray),tt.currentProgram=ue,tt.uniformsList=null,ue}function Vm(P,H,lt,tt,st){let Tt=ft.get(P),Ft=Tt.currentProgram.id+","+tt+","+st,Et=Tt.programVariants.get(Ft);return Et===void 0?(Et=fa(P,H,lt),Tt.programVariants.set(Ft,Et)):(Tt.currentProgram=Et,Tt.uniformsList=null,Tt.outputColorSpace=tt,Tt.toneMapping=st),Et}function Mf(P){if(P.uniformsList===null){let H=P.currentProgram.getUniforms();P.uniformsList=Zr.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function Sf(P,H){let lt=ft.get(P);lt.outputColorSpace=H.outputColorSpace,lt.batching=H.batching,lt.batchingColor=H.batchingColor,lt.instancing=H.instancing,lt.instancingColor=H.instancingColor,lt.instancingMorph=H.instancingMorph,lt.skinning=H.skinning,lt.morphTargets=H.morphTargets,lt.morphNormals=H.morphNormals,lt.morphColors=H.morphColors,lt.morphTargetsCount=H.morphTargetsCount,lt.numClippingPlanes=H.numClippingPlanes,lt.numIntersection=H.numClipIntersection,lt.vertexAlphas=H.vertexAlphas,lt.vertexTangents=H.vertexTangents,lt.toneMapping=H.toneMapping}function Gm(P,H,lt,tt,st){H.isScene!==!0&&(H=Qe),mt.resetTextureUnits();let Tt=H.fog,Ft=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?H.environment:null,Et=Y===null?b.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:fe.workingColorSpace,It=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Vt=C.get(tt.envMap||Ft,It),Yt=tt.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ue=!!lt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Bt=!!lt.morphAttributes.position,oe=!!lt.morphAttributes.normal,$e=!!lt.morphAttributes.color,Ue=mi;tt.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ue=b.toneMapping);let Ie=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Mn=Ie!==void 0?Ie.length:0,Ot=ft.get(tt),Ln=T.state.lights;if(Pe===!0&&(un===!0||P!==rt)){let Oe=P===rt&&tt.id===V;j.setState(tt,P,Oe)}let be=!1,Zs=!1;tt.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==Ln.state.version||st.isBatchedMesh&&Ot.batching===!1||!st.isBatchedMesh&&Ot.batching===!0||st.isBatchedMesh&&Ot.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Ot.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Ot.instancing===!1||!st.isInstancedMesh&&Ot.instancing===!0||st.isSkinnedMesh&&Ot.skinning===!1||!st.isSkinnedMesh&&Ot.skinning===!0||st.isInstancedMesh&&Ot.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Ot.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Ot.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Ot.instancingMorph===!1&&st.morphTexture!==null||Ot.envMap!==Vt||tt.fog===!0&&Ot.fog!==Tt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==j.numPlanes||Ot.numIntersection!==j.numIntersection)||Ot.vertexAlphas!==Yt||Ot.vertexTangents!==ue||Ot.morphTargets!==Bt||Ot.morphNormals!==oe||Ot.morphColors!==$e||Ot.morphTargetsCount!==Mn||Ot.numLightProbeGrids!==bf(T.state.lightProbeGridArray)?be=!0:(Ot.outputColorSpace!==Et||Ot.toneMapping!==Ue)&&(Zs=!0):(be=!0,Ot.__version=tt.version);let Sn=Ot.currentProgram;(be===!0||Zs===!0)&&(Sn=Zs===!0?Vm(tt,H,st,Et,Ue):fa(tt,H,st),L&&tt.isNodeMaterial&&L.onUpdateProgram(tt,Sn,Ot));let Ao=!1,ys=!1,Js=!1,xe=Sn.getUniforms(),fn=Ot.uniforms;if(X.useProgram(Sn.program)&&(Ao=!0,ys=!0,Js=!0),tt.id!==V&&(V=tt.id,ys=!0),Ao||rt!==P){X.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),xe.setValue(W,"projectionMatrix",P.projectionMatrix),xe.setValue(W,"viewMatrix",P.matrixWorldInverse);let rn=xe.map.cameraPosition;rn!==void 0&&rn.setValue(W,Je.setFromMatrixPosition(P.matrixWorld)),G.logarithmicDepthBuffer&&xe.setValue(W,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&xe.setValue(W,"isOrthographic",P.isOrthographicCamera===!0),rt!==P&&(rt=P,ys=!0,Js=!0)}if(Ot.needsLights&&(Ln.state.sunShadowMap.length>0&&xe.setValue(W,"sunShadowMap",Ln.state.sunShadowMap,mt),Ln.state.directionalShadowMap.length>0&&xe.setValue(W,"directionalShadowMap",Ln.state.directionalShadowMap,mt),Ln.state.spotShadowMap.length>0&&xe.setValue(W,"spotShadowMap",Ln.state.spotShadowMap,mt),Ln.state.pointShadowMap.length>0&&xe.setValue(W,"pointShadowMap",Ln.state.pointShadowMap,mt)),st.isSkinnedMesh){xe.setOptional(W,st,"bindMatrix"),xe.setOptional(W,st,"bindMatrixInverse");let Oe=st.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),xe.setValue(W,"boneTexture",Oe.boneTexture,mt))}st.isBatchedMesh&&(xe.setOptional(W,st,"batchingTexture"),xe.setValue(W,"batchingTexture",st._matricesTexture,mt),xe.setOptional(W,st,"batchingIdTexture"),xe.setValue(W,"batchingIdTexture",st._indirectTexture,mt),xe.setOptional(W,st,"batchingColorTexture"),st._colorsTexture!==null&&xe.setValue(W,"batchingColorTexture",st._colorsTexture,mt));let yi=lt.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&E.update(st,lt,Sn),(ys||Ot.receiveShadow!==st.receiveShadow)&&(Ot.receiveShadow=st.receiveShadow,xe.setValue(W,"receiveShadow",st.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&H.environment!==null&&(fn.envMapIntensity.value=H.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=R_()),ys){if(xe.setValue(W,"toneMappingExposure",b.toneMappingExposure),Ot.needsLights&&Wm(fn,Js),Tt&&tt.fog===!0&&ot.refreshFogUniforms(fn,Tt),ot.refreshMaterialUniforms(fn,tt,Mt,kt,T.state.transmissionRenderTarget[P.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Oe=A,rn=0;for(let Oi of T.state.lightProbeGridArray)Oi.texture!==null&&(Oe.textures[rn]=Oi.texture,Oe.min[rn]=Oi.boundingBox.min,Oe.max[rn]=Oi.boundingBox.max,Oe.resolution[rn]=Oi.resolution,Oe.intensity[rn]=Oi.intensity,rn++);for(let Oi in Oe)Oe[Oi].length=rn;fn.probesSH.value=Oe.textures,fn.probesMin.value=Oe.min,fn.probesMax.value=Oe.max,fn.probesResolution.value=Oe.resolution,fn.probesIntensity.value=Oe.intensity}Zr.upload(W,Mf(Ot),fn,mt)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Zr.upload(W,Mf(Ot),fn,mt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&xe.setValue(W,"center",st.center),xe.setValue(W,"modelViewMatrix",st.modelViewMatrix),xe.setValue(W,"normalMatrix",st.normalMatrix),xe.setValue(W,"modelMatrix",st.matrixWorld),tt.uniformsGroups!==void 0){let Oe=tt.uniformsGroups;for(let rn=0,Oi=Oe.length;rn<Oi;rn++){let Tf=Oe[rn];J.update(Tf,Sn),J.bind(Tf,Sn)}}return Sn}function Wm(P,H){P.ambientLightColor.needsUpdate=H,P.sunLights.needsUpdate=H,P.sunLightShadows.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function Xm(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(P,H,lt){let tt=ft.get(P);tt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),ft.get(P.texture).__webglTexture=H,ft.get(P.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:lt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){let lt=ft.get(P);lt.__webglFramebuffer=H,lt.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(P,H=0,lt=0){Y=P,B=H,U=lt;let tt=null,st=!1,Tt=!1;if(P){let Et=ft.get(P);if(Et.__useDefaultFramebuffer!==void 0){X.bindFramebuffer(W.FRAMEBUFFER,Et.__webglFramebuffer),dt.copy(P.viewport),bt.copy(P.scissor),Lt=P.scissorTest,X.viewport(dt),X.scissor(bt),X.setScissorTest(Lt),V=-1;return}else if(Et.__webglFramebuffer===void 0)mt.setupRenderTarget(P);else if(Et.__hasExternalTextures)mt.rebindTextures(P,ft.get(P.texture).__webglTexture,ft.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Yt=P.depthTexture;if(Et.__boundDepthTexture!==Yt){if(Yt!==null&&ft.has(Yt)&&(P.width!==Yt.image.width||P.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(P)}}let It=P.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Tt=!0);let Vt=ft.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Vt[H])?tt=Vt[H][lt]:tt=Vt[H],st=!0):P.samples>0&&mt.useMultisampledRTT(P)===!1?tt=ft.get(P).__webglMultisampledFramebuffer:Array.isArray(Vt)?tt=Vt[lt]:tt=Vt,dt.copy(P.viewport),bt.copy(P.scissor),Lt=P.scissorTest}else dt.copy(Ht).multiplyScalar(Mt).round(),bt.copy(re).multiplyScalar(Mt).round(),Lt=ae;if(lt!==0&&(tt=D),X.bindFramebuffer(W.FRAMEBUFFER,tt)&&X.drawBuffers(P,tt),X.viewport(dt),X.scissor(bt),X.setScissorTest(Lt),st){let Et=ft.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+H,Et.__webglTexture,lt)}else if(Tt){let Et=H;for(let It=0;It<P.textures.length;It++){let Vt=ft.get(P.textures[It]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+It,Vt.__webglTexture,lt,Et)}}else if(P!==null&&lt!==0){let Et=ft.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Et.__webglTexture,lt)}V=-1};function wf(P){let H=ft.get(P);return(H.__readFormat!==P.format||H.__readType!==P.type)&&(H.__readFormat=P.format,H.__readType=P.type,H.__formatReadable=G.textureFormatReadable(P.format),H.__typeReadable=G.textureTypeReadable(P.type)),H}this.readRenderTargetPixels=function(P,H,lt,tt,st,Tt,Ft,Et=0){if(!(P&&P.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=ft.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ft!==void 0&&(It=It[Ft]),Array.isArray(It)&&(It=It[0]),It){let Vt=X.getBoundFramebuffer(W.READ_FRAMEBUFFER);X.bindFramebuffer(W.READ_FRAMEBUFFER,It);try{let Yt=P.textures[Et],ue=Yt.format,Bt=Yt.type;P.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Et);let oe=wf(Yt);if(oe.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-tt&&lt>=0&&lt<=P.height-st&&W.readPixels(H,lt,tt,st,z.convert(ue),z.convert(Bt),Tt)}finally{X.bindFramebuffer(W.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(P,H,lt,tt,st,Tt,Ft,Et=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=ft.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ft!==void 0&&(It=It[Ft]),Array.isArray(It)&&(It=It[0]),It)if(H>=0&&H<=P.width-tt&&lt>=0&&lt<=P.height-st){let Vt=X.getBoundFramebuffer(W.READ_FRAMEBUFFER);X.bindFramebuffer(W.READ_FRAMEBUFFER,It);let Yt=P.textures[Et],ue=Yt.format,Bt=Yt.type;P.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Et);let oe=wf(Yt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,$e),W.bufferData(W.PIXEL_PACK_BUFFER,Tt.byteLength,W.STREAM_READ),W.readPixels(H,lt,tt,st,z.convert(ue),z.convert(Bt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),X.bindFramebuffer(W.READ_FRAMEBUFFER,Vt);let Ue=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Hd(W,Ue,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,$e),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Tt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer($e),W.deleteSync(Ue),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,lt=0){let tt=Math.pow(2,-lt),st=Math.floor(P.image.width*tt),Tt=Math.floor(P.image.height*tt),Ft=H!==null?H.x:0,Et=H!==null?H.y:0;mt.setTexture2D(P,0),X.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,lt,0,0,Ft,Et,st,Tt),X.unbindTexture()},this.copyTextureToTexture=function(P,H,lt=null,tt=null,st=0,Tt=0){let Ft,Et,It,Vt,Yt,ue,Bt,oe,$e,Ue=P.isCompressedTexture?P.mipmaps[Tt]:P.image;if(lt!==null)Ft=lt.max.x-lt.min.x,Et=lt.max.y-lt.min.y,It=lt.isBox3?lt.max.z-lt.min.z:1,Vt=lt.min.x,Yt=lt.min.y,ue=lt.isBox3?lt.min.z:0;else{let xe=Math.pow(2,-st);Ft=Math.floor(P.width*xe),Et=Math.floor(P.height*xe),P.isDataArrayTexture?It=Ue.depth:P.isData3DTexture?It=Math.floor(Ue.depth*xe):It=1,Vt=0,Yt=0,ue=0}tt!==null?(Bt=tt.x,oe=tt.y,$e=tt.z):(Bt=0,oe=0,$e=0);let Ie=z.convert(H.format),Mn=z.convert(H.type),Ot;H.isData3DTexture?(mt.setTexture3D(H,0),Ot=W.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(mt.setTexture2DArray(H,0),Ot=W.TEXTURE_2D_ARRAY):(mt.setTexture2D(H,0),Ot=W.TEXTURE_2D),X.activeTexture(W.TEXTURE0),X.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,H.flipY),X.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),X.pixelStorei(W.UNPACK_ALIGNMENT,H.unpackAlignment);let Ln=X.getParameter(W.UNPACK_ROW_LENGTH),be=X.getParameter(W.UNPACK_IMAGE_HEIGHT),Zs=X.getParameter(W.UNPACK_SKIP_PIXELS),Sn=X.getParameter(W.UNPACK_SKIP_ROWS),Ao=X.getParameter(W.UNPACK_SKIP_IMAGES);X.pixelStorei(W.UNPACK_ROW_LENGTH,Ue.width),X.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ue.height),X.pixelStorei(W.UNPACK_SKIP_PIXELS,Vt),X.pixelStorei(W.UNPACK_SKIP_ROWS,Yt),X.pixelStorei(W.UNPACK_SKIP_IMAGES,ue);let ys=P.isDataArrayTexture||P.isData3DTexture,Js=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){let xe=ft.get(P),fn=ft.get(H),yi=ft.get(xe.__renderTarget),Oe=ft.get(fn.__renderTarget);X.bindFramebuffer(W.READ_FRAMEBUFFER,yi.__webglFramebuffer),X.bindFramebuffer(W.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let rn=0;rn<It;rn++)ys&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ft.get(P).__webglTexture,st,ue+rn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ft.get(H).__webglTexture,Tt,$e+rn)),W.blitFramebuffer(Vt,Yt,Vt+Ft,Yt+Et,Bt,oe,Bt+Ft,oe+Et,W.DEPTH_BUFFER_BIT,W.NEAREST);X.bindFramebuffer(W.READ_FRAMEBUFFER,null),X.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(st!==0||P.isRenderTargetTexture||ft.has(P)){let xe=ft.get(P),fn=ft.get(H);X.bindFramebuffer(W.READ_FRAMEBUFFER,O),X.bindFramebuffer(W.DRAW_FRAMEBUFFER,k);for(let yi=0;yi<It;yi++)ys?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,xe.__webglTexture,st,ue+yi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,xe.__webglTexture,st),Js?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,fn.__webglTexture,Tt,$e+yi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,fn.__webglTexture,Tt),st!==0?W.blitFramebuffer(Vt,Yt,Vt+Ft,Yt+Et,Bt,oe,Bt+Ft,oe+Et,W.COLOR_BUFFER_BIT,W.NEAREST):Js?W.copyTexSubImage3D(Ot,Tt,Bt,oe,$e+yi,Vt,Yt,Ft,Et):W.copyTexSubImage2D(Ot,Tt,Bt,oe,Vt,Yt,Ft,Et);X.bindFramebuffer(W.READ_FRAMEBUFFER,null),X.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Js?P.isDataTexture||P.isData3DTexture?W.texSubImage3D(Ot,Tt,Bt,oe,$e,Ft,Et,It,Ie,Mn,Ue.data):H.isCompressedArrayTexture?W.compressedTexSubImage3D(Ot,Tt,Bt,oe,$e,Ue.width,Ue.height,It,Ie,Ue.data):W.texSubImage3D(Ot,Tt,Bt,oe,$e,Ft,Et,It,Ie,Mn,Ue):P.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Tt,Bt,oe,Ft,Et,Ie,Mn,Ue.data):P.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Tt,Bt,oe,Ue.width,Ue.height,Ie,Ue.data):W.texSubImage2D(W.TEXTURE_2D,Tt,Bt,oe,Ft,Et,Ie,Mn,Ue);X.pixelStorei(W.UNPACK_ROW_LENGTH,Ln),X.pixelStorei(W.UNPACK_IMAGE_HEIGHT,be),X.pixelStorei(W.UNPACK_SKIP_PIXELS,Zs),X.pixelStorei(W.UNPACK_SKIP_ROWS,Sn),X.pixelStorei(W.UNPACK_SKIP_IMAGES,Ao),Tt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&W.generateMipmap(Ot),X.unbindTexture()},this.initRenderTarget=function(P){ft.get(P).__webglFramebuffer===void 0&&mt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?mt.setTextureCube(P,0):P.isData3DTexture?mt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?mt.setTexture2DArray(P,0):mt.setTexture2D(P,0),X.unbindTexture()},this.resetState=function(){B=0,U=0,Y=null,X.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}});function Vu(i){let t=I_.exec(String(i||""));if(!t)return null;let e=t.slice(1).map((s,r)=>r>4&&r<9?s:+s),n=e.slice(9);return n.some(s=>s<2||s>10)||n.reduce((s,r)=>s+r,0)>24?null:{body:e[0],pods:e[1],tail:e[2],pattern:e[3],num:e[4],a:e[5],b:e[6],c:e[7],glow:e[8],speed:n[0],accel:n[1],handling:n[2],shield:n[3]}}function hr(i,t){let e=Vu(i);return e&&{id:"custom",custom:e,code:i,name:t||"Your ship",from:"Built by you",speed:e.speed/10,accel:e.accel/10,handling:e.handling/10,shield:e.shield/10,c:["#"+e.a,"#"+e.b,"#"+e.c],glow:"#"+e.glow}}function Cp(i){let t=D_.exec(String(i||""));if(!t)return null;let e=t[1].slice(1).split(".").map(Number);if(e.some((s,r)=>s>=Rp[r][2]))return null;let n={a:t[2],b:t[3]};return Rp.forEach(([s],r)=>{n[s]=e[r]}),n}function ro(i,t=96,e=""){let n=Cp(i)||Cp(L_),s="pv"+ ++N_,r="#"+Hu[n.skin],a=Fc(Hu[n.skin],.84),o=Fc(Hu[n.skin],.62),l="#"+Ap[n.hairc],c=Fc(Ap[n.hairc],.75),h="#"+n.a,f="#"+n.b,u=Fc(n.a,.8),p="#17130f",g=[["#e9b48a","#c96f45","#8d3f25"],["#2a1114","#a33a1c","#ff8a2a"],["#9fcbe6","#4f86ba","#e9f4fb"],["#1b1f3a","#3c3f86","#f0e0c8"],["#f0d24a","#d99a1e","#b8641a"],["#0f3d33","#1f8a4c","#b8f03a"]][n.bg],v=`<rect width="200" height="200" fill="${g[0]}"/><circle cx="150" cy="58" r="44" fill="${g[2]}" opacity=".85"/><path d="M0 128l34-26 26 14 40-38 30 34 24-14 46 36v66H0z" fill="${g[1]}"/>`,m=`<path d="M22 200c2-34 26-48 56-52h44c30 4 54 18 56 52z" fill="${h}"/><path d="M122 148c30 4 54 18 56 52h-34c2-22-6-40-22-52z" fill="${u}"/>`+["",`<path d="M60 151l22 49h-20L44 158zM140 151l-22 49h20l18-42z" fill="${f}"/>`,`<path d="M34 172h132v14H27z" fill="${f}"/>`,`<path d="M100 150v50H22c2-34 26-48 56-52z" fill="${f}"/>`][n.suit],x=`<path d="M82 122h36v26a18 14 0 0 1-36 0z" fill="${a}"/><path d="M72 146c6 14 50 14 56 0l6 8c-8 20-60 20-68 0z" fill="${f}"/>`,w=`<ellipse cx="59" cy="92" rx="8" ry="12" fill="${a}"/><ellipse cx="141" cy="92" rx="8" ry="12" fill="${a}"/><path d="M60 78c0-28 16-44 40-44s40 16 40 44c0 38-16 58-40 58S60 116 60 78z" fill="${r}"/><path d="M118 38c14 6 22 20 22 40 0 38-16 58-40 58 20-10 30-34 30-60 0-14-4-28-12-38z" fill="${a}"/><path d="M100 84v16h8" fill="none" stroke="${o}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,I=(L,D)=>[`<circle cx="${L}" cy="82" r="5.5" fill="${p}"/>`,`<ellipse cx="${L}" cy="82" rx="9" ry="7.5" fill="#fff"/><circle cx="${L+1}" cy="82" r="4.5" fill="${p}"/>`,`<path d="M${L-9} 81h18a9 7 0 0 1-18 0z" fill="#fff"/><circle cx="${L+1}" cy="83.5" r="3.8" fill="${p}"/><path d="M${L-10} 80h20" stroke="${p}" stroke-width="4" stroke-linecap="round"/>`,`<path d="M${L-8} 84q8-9 16 0" fill="none" stroke="${p}" stroke-width="5" stroke-linecap="round"/>`,`<ellipse cx="${L}" cy="82" rx="9" ry="7.5" fill="#fff"/><circle cx="${L+1}" cy="82" r="4.5" fill="${p}"/><path d="M${L-9} ${D?78:73}L${L+9} ${D?73:78}" stroke="${p}" stroke-width="0"/><path d="M${L+(D?9:-9)} 77l${D?6:-6}-5" stroke="${p}" stroke-width="4" stroke-linecap="round"/>`][n.eyes],A=n.eyes===3?"":`<path d="M72 ${n.eyes===2?72:67}q9-5 18 0M110 ${n.eyes===2?72:67}q9-5 18 0" fill="none" stroke="${n.hair?c:o}" stroke-width="5" stroke-linecap="round"/>`,S=[`<path d="M88 114q12 9 24 0" fill="none" stroke="${p}" stroke-width="4.5" stroke-linecap="round"/>`,`<path d="M85 111h30c-2 13-28 13-30 0z" fill="${p}"/><path d="M88 111h24v4H88z" fill="#fff"/>`,`<path d="M88 115h24" stroke="${p}" stroke-width="4.5" stroke-linecap="round"/>`,`<path d="M88 114q14 6 25-4" fill="none" stroke="${p}" stroke-width="4.5" stroke-linecap="round"/>`,`<path d="M90 117q10-8 20 0" fill="none" stroke="${p}" stroke-width="4.5" stroke-linecap="round"/>`][n.mouth],T=["",`<path d="M82 107q9-7 18-2 9-5 18 2-9 3-18 1-9 2-18-1z" fill="${l}"/>`,`<path d="M61 88c2 34 18 50 39 50s37-16 39-50c-5 12-9 16-15 17-8-5-40-5-48 0-6-1-10-5-15-17zm27 25q12 8 24 0 2 10-12 10t-12-10z" fill="${l}"/>`,`<path d="M90 124h20l-4 14q-6 5-12 0z" fill="${l}"/>`][n.beard],d=["",`<path d="M57 80c-3-34 18-52 45-52 26 0 45 18 41 52-4-14-9-22-16-26-20 6-42 2-56-2-7 6-12 16-14 28z" fill="${l}"/>`,`<path d="M56 74c-2-30 16-46 44-46 16 0 26 4 34 12 8 8 10 20 9 34-6-16-10-22-18-28-24 14-50 12-69 28z" fill="${l}"/>`,`<path d="M88 12h24l4 34H84z" fill="${l}"/><path d="M60 72c2-12 8-24 16-30l4 6c-8 6-14 14-20 24zm80 0c-2-12-8-24-16-30l-4 6c8 6 14 14 20 24z" fill="${c}"/>`,`<path d="M50 132c-8-60-2-106 50-106s58 46 50 106c-4 6-14 6-18 2 6-22 6-46 0-72-22 6-42 4-62-4-8 24-8 50-2 76-4 4-14 4-18-2z" fill="${l}"/>`,`<g fill="${l}"><circle cx="64" cy="54" r="17"/><circle cx="82" cy="38" r="18"/><circle cx="104" cy="34" r="18"/><circle cx="124" cy="42" r="18"/><circle cx="138" cy="58" r="16"/><circle cx="56" cy="72" r="13"/><circle cx="144" cy="74" r="13"/></g>`,`<path d="M57 78c-3-34 18-50 43-50s46 16 43 50c-6-14-10-20-16-24H73c-6 4-10 10-16 24z" fill="${l}"/><circle cx="100" cy="18" r="15" fill="${c}"/>`,`<path d="M58 70l4-26 10 6 4-20 14 12 10-22 10 22 14-12 4 20 10-6 4 26c-8-12-16-16-24-18-12 4-24 4-36 0-8 2-16 6-24 18z" fill="${l}"/>`,`<path d="M60 66c4-22 20-32 40-32s36 10 40 32c-10-12-20-16-40-16s-30 4-40 16z" fill="${l}" opacity=".75"/>`][n.hair],y=["",`<g fill="none" stroke="${p}" stroke-width="4"><circle cx="81" cy="83" r="13" fill="#fff" fill-opacity=".25"/><circle cx="119" cy="83" r="13" fill="#fff" fill-opacity=".25"/><path d="M94 82q6-5 12 0"/></g>`,`<path d="M66 74h68v10c0 9-8 13-16 13-10 0-12-9-18-9s-8 9-18 9c-8 0-16-4-16-13z" fill="${p}"/><path d="M73 79h14l-6 9q-7-1-8-9z" fill="#fff" opacity=".35"/>`,`<path d="M124 66l-8 34" stroke="${o}" stroke-width="4.5" stroke-linecap="round"/><path d="M117 74l8 3M114 84l8 3M112 93l8 3" stroke="${o}" stroke-width="3" stroke-linecap="round"/>`,`<g fill="${o}"><circle cx="74" cy="98" r="2.5"/><circle cx="82" cy="101" r="2.5"/><circle cx="78" cy="105" r="2.5"/><circle cx="126" cy="98" r="2.5"/><circle cx="118" cy="101" r="2.5"/><circle cx="122" cy="105" r="2.5"/></g>`,`<path d="M62 92c-8 14 2 26 22 26" fill="none" stroke="${p}" stroke-width="4"/><circle cx="58" cy="90" r="10" fill="${f}"/><rect x="82" y="113" width="12" height="9" rx="4" fill="${p}"/>`][n.extra],_=["",`<path d="M52 72c0-34 20-52 48-52s48 18 48 52l-10 4c-22-8-54-8-76 0z" fill="${h}"/><path d="M100 20c28 0 48 18 48 52l-10 4c-6-2-12-4-18-5 2-22-6-42-20-51z" fill="${u}"/><rect x="66" y="42" width="30" height="20" rx="9" fill="${f}"/><rect x="104" y="42" width="30" height="20" rx="9" fill="${f}"/><path d="M50 60h100v9H50z" fill="${p}" opacity=".55"/>`,`<path d="M46 96c-2-48 20-78 54-78s56 30 54 78c0 10-4 22-8 28l-14 4c6-16 8-34 6-52-24-8-52-8-76 0-2 18 0 36 6 52l-14-4c-4-6-8-18-8-28z" fill="${h}"/><path d="M92 18h16v52H92z" fill="${f}"/><path d="M60 76c24-8 56-8 80 0v7c-24-8-56-8-80 0z" fill="${p}"/>`,`<path d="M44 92c0-46 22-76 56-76s56 30 56 76c0 32-20 56-56 56S44 124 44 92z" fill="${h}"/><path d="M100 16c34 0 56 30 56 76 0 32-20 56-56 56 26-10 38-32 38-60 0-32-14-60-38-72z" fill="${u}"/><path d="M54 78c10-16 82-16 92 0 3 22-4 34-14 38-18 6-46 6-64 0-10-4-17-16-14-38z" fill="${p}"/><path d="M62 82c8-9 26-12 38-12L78 112c-12-3-18-14-16-30z" fill="${f}" opacity=".8"/><path d="M84 128h32v6H84z" fill="${f}"/>`,`<circle cx="100" cy="86" r="66" fill="#dff1f7" opacity=".2"/><circle cx="100" cy="86" r="66" fill="none" stroke="#eef7fa" stroke-width="5"/><path d="M56 62c6-16 18-26 32-30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/><path d="M62 144h76l6 12H56z" fill="${h}"/>`][n.helmet],b=n.helmet===3,R=n.helmet===1||n.helmet===2;return`<svg viewBox="0 0 200 200" width="${t}" height="${t}" role="img" aria-label="${e?e.replace(/[&<>"]/g,""):"Pilot portrait"}"><clipPath id="${s}"><rect width="200" height="200" rx="0"/></clipPath><g clip-path="url(#${s})">${v}${n.hair===4&&!b,""}${m}${x}${b?_:`${R&&n.hair===4?d:""}${w}${T}${I(81,0)}${I(119,1)}${A}${S}${R?"":d}${y}${_}`}</g></svg>`}var I_,Hu,Ap,Rp,L_,D_,Fc,N_,Oc,ao=bs(()=>{I_=/^1\.([0-3])\.([0-4])\.([0-5])\.([0-6])\.(\d{1,2})\.([0-9a-f]{6})\.([0-9a-f]{6})\.([0-9a-f]{6})\.([0-9a-f]{6})\.(\d{1,2})\.(\d{1,2})\.(\d{1,2})\.(\d{1,2})$/;Hu=["f7d7bf","eec09c","d9a077","b97b50","8f5a37","63402a","9fd8c4","a9a4e0"],Ap=["1b1614","4a2f20","8a5a33","d9a94e","b8492a","b9bcc4","ff5f9e","2ec4d6"],Rp=[["skin","Skin",8],["hair","Hair",9],["hairc","Hair colour",8],["eyes","Eyes",5],["mouth","Mouth",5],["beard","Facial hair",4],["extra","Extra",6],["helmet","Headgear",5],["suit","Suit",4],["bg","Backdrop",6]],L_="1.1.1.1.0.0.0.0.0.0.0.ff4a1c.17181c",D_=/^1((?:\.\d{1,2}){10})\.([0-9a-f]{6})\.([0-9a-f]{6})$/;Fc=(i,t)=>"#"+[0,2,4].map(e=>Math.round(Math.max(0,Math.min(255,parseInt(i.slice(e,e+2),16)*t))).toString(16).padStart(2,"0")).join(""),N_=0;Oc=i=>{let t=Math.floor(Math.sqrt(Math.max(0,i)/120))+1;return{level:t,from:120*(t-1)**2,to:120*t*t}}});function U_(i,t,e){let n=[],s=i.length,r=i.def.rocks===void 0?1:i.def.rocks;for(let a of t){let o=a.b-a.a;for(let l of o>560?[.42,.6]:[.5]){let c=a.a+o*l;n.push({s:c,x:a.mid(c)+(e()<.5?-1:1)*3.4,r:1.7+e()*.5})}}for(let a=330;a<s-300&&r;a+=(85+e()*105)/Math.max(.25,r)){if(Math.abs(i.scalar(i.k,a))>.003||t.some(h=>a>h.a-60&&a<h.b+60))continue;let o=i.scalar(i.w,a),l=e()<.5?-1:1,c=1.6+e()*1.6;n.push({s:a,x:l*(o-c-e()*o*.55),r:c})}return n}var Pn,Qr,$n,oo,Pp,pe,qn,Bs,kc=bs(()=>{ao();Pn=[{id:"cadet",name:"Cadet",v:100,a:40,ai:.9,note:"360 km/h. Forgiving rivals."},{id:"pro",name:"Pro",v:126,a:50,ai:.95,note:"450 km/h. Learn the airbrakes."},{id:"apex",name:"Apex",v:152,a:62,ai:.985,note:"550 km/h. Bring a controller."},{id:"cruise",name:"Cruise",v:62,a:28,ai:.84,note:"220 km/h. Relaxed, with time to think."}],Qr=[3,0,1,2],$n=[{id:"kestrel",glow:"#ff7a3a",name:"Kestrel",from:"Lisbon Yard",speed:.55,accel:.6,handling:.7,shield:.55,c:["#f2efe8","#ff4a1c","#17181c"]},{id:"oortworks",glow:"#ffd23a",name:"Oortworks",from:"Tromso Yard",speed:.95,accel:.4,handling:.35,shield:.5,c:["#1d2a6b","#f7c81e","#e9ecf5"]},{id:"mamba",glow:"#a8ff4a",name:"Mamba Nine",from:"Nairobi Yard",speed:.45,accel:.95,handling:.9,shield:.25,c:["#0f3d33","#b8f03a","#0b1413"]},{id:"taiga",glow:"#ff5a78",name:"Taiga Heavy",from:"Harbin Yard",speed:.7,accel:.35,handling:.4,shield:1,c:["#c01f3c","#ffe9dc","#2a0d14"]}],oo={turbo:{name:"Turbo",ico:"M4 20 14 4v9h8L12 29v-9z"},lance:{name:"Lance",ico:"M15 2l5 8v11l5 6H5l5-6V10z"},mines:{name:"Mines",ico:"M15 7a8 8 0 1 0 .01 0zM15 1v5M15 24v5M1 15h5M24 15h5M5 5l4 4M21 21l4 4M25 5l-4 4M9 21l-4 4"},shield:{name:"Shield",ico:"M15 2l11 4v9c0 7-5 11-11 14C9 26 4 22 4 15V6z"},wave:{name:"Gravity wave",ico:"M2 21c5 0 5-12 10-12s4 12 9 12 4-6 7-6M2 28h26"}},Pp=Object.keys(oo),pe=(i,t,e)=>i<t?t:i>e?e:i,qn=1.25;Bs=class{constructor(t,{cls:e=0,team:n=0,laps:s=3,trial:r=!1,assist:a=.45,rnd:o=Math.random,roster:l=null,pid:c=0,sim:h=0,ship:f="",rivals:u=7,couch:p=!1}={}){Object.assign(this,{track:t,cls:Pn[e],clsIndex:e,laps:s,trial:r,assist:a,rnd:o}),this.time=0,this.state="grid",this.count=3.6,this.events=[],this.missiles=[],this.mines=[],this.waves=[],this.finished=[],this.online=!!l&&!p,this.pid=c,this.sim=h,this.inbox=[],this.outbox=[],this.seq=0;let g=l?l.length:r?1:1+u;this.ships=[];for(let v=0;v<g;v++){let m=l&&l[v],x=m?m.pid===c:v===g-1,w=m?m.team:x?n:(v+(v>=4?1:0)+n+1)%4,I=m?!m.pid:!x,A=I?null:hr(m?m.ship:f);this.ships.push({id:v,me:x,team:A||$n[w],teamIndex:w,bot:I,pid:m?m.pid:0,own:m?p||x||I&&h===c:!0,human:!I&&(x||p),net:null,out:!1,name:x&&!p?"You":m&&m.pid?m.name:$n[w].name+" "+(v<4?"A":"B"),dist:-14-v*9,x:v%2?5.5:-5.5,h:qn,vs:0,vx:0,vh:0,psi:0,steer:0,abL:0,abR:0,thrust:0,boostT:0,stun:0,shieldT:0,inv:0,wreckT:0,energy:100,item:null,lap:0,lapStart:0,laps:[],rank:v+1,finish:0,tds:0,slamT:0,slamBy:null,slid:0,shove:0,roll:0,pitch:0,scrape:0,air:0,spin:0,ai:{lane:(this.rnd()*2-1)*.5,skill:1.012-v*.012,fire:0,wob:this.rnd()*9},in:{thrust:0,steer:0,abL:0,abR:0}})}this.me=this.ships.find(v=>v.me),this.placePads()}placePads(){let t=this.track,e=t.length;this.boosts=[],this.pads=[];let n=7+(t.def.points?t.def.points.length*17+Math.abs(t.def.points[0].x):t.def.id.length*13),s=()=>(n=n*16807%2147483647,n/2147483647),r=o=>Math.abs(t.scalar(t.k,o))<.0022&&Math.abs(t.scalar(t.k,o+50))<.005;for(let o=240,l=0;o<e-230;o+=20){if(!r(o))continue;let c=t.scalar(t.w,o);if(l%2===0){let h=(s()*2-1)*(c-6);this.boosts.push({s:o,x:h}),this.boosts.push({s:o+26,x:pe(h+(s()-.5)*5,-c+5,c-5)}),o+=150}else if(this.trial)o+=60;else{for(let h of[-.62,0,.62])this.pads.push({s:o,x:h*(c-2),off:0});o+=170}l++}this.pit=t.def.pit.map(o=>t.wrap(o));let a=(o,l)=>{let c=t.scalar(t.w,l),h=t.ext[o.side];return o.sg*(c+t.scalar(h.gap,l)+t.scalar(h.cw,l)/2)};this.cuts=t.splits.map(o=>({...o,mid:l=>a(o,l)}));for(let o of this.cuts)this.boosts.push({s:o.b-175,x:a(o,o.b-175)});this.rocks=t.rocks||(t.rocks=U_(t,this.cuts,s))}emit(t,e,n){this.events.push({type:t,ship:e,...n})}update(t){this.events.length=0;for(let n of this.inbox.splice(0))n();let e=Math.max(1,Math.ceil(t*(this.hz||100)));for(let n=0;n<e;n++)this.step(t/e)}step(t){if(this.state==="grid"){let n=Math.ceil(this.count);this.count-=t;let s=Math.ceil(this.count);s!==n&&s>=1&&s<=3&&this.emit("count",this.me,{n:s}),this.count<=0&&(this.state="race",this.emit("go",this.me))}else this.time+=t;let e=this.state!=="grid";for(let n of this.ships){if(!n.own){this.follow(n,t);continue}(!n.human||n.finish||n.out||n.asleep)&&this.think(n,t),this.move(n,t,e)}e&&(this.collide(),this.weapons(t),this.order())}follow(t,e){let n=t.net;if(!n)return;let s=Math.max(0,this.time-n.n),r=Math.min(s,.7),a=1-Math.exp(-e*9),o=s>1.2;t.vs=o?t.vs*Math.exp(-e*1.5):n.vs,t.vx=n.vx;let l=n.dist+n.vs*r,c=pe(n.x+n.vx*Math.min(r,.18),-80,80);if(!o){t.dist+=t.vs*e;let p=l-t.dist;Math.abs(p)>45?(t.dist=l,t.x=c):t.dist+=p*a}let[h,f]=this.track.bounds(t.dist,c);t.x=pe(t.x+(c-t.x)*a,h+1.8,f-1.8),t.h+=(n.h-t.h)*a,t.psi+=(n.psi-t.psi)*a,t.steer+=(n.steer-t.steer)*a,t.thrust=n.th,t.energy=n.en,t.roll+=(pe(t.steer*.62+n.ab*.28,-.95,.95)-t.roll)*a,t.pitch*=1-a;let u=n.fl;t.boostT=u&1?.2:0,t.shieldT=u&2?2:0,t.wreckT=u&4?.3:0,t.scrape=u&8?1:0,t.inv=u&16?.2:0,t.stun=u&32?.5:0,t.spin=u&36?t.spin+e*9:0,t.lap=Math.max(t.lap,Math.min(this.laps,Math.floor(t.dist/this.track.length)))}owner(t){return t.bot?this.sim:t.pid}receive(t){let e=a=>typeof a=="number"&&isFinite(a),n=this.ships,s=a=>a&&!a.own&&this.owner(a)===t.f;if(!e(t.n))return;if(t.t==="s"&&Array.isArray(t.s)){for(let a of t.s){if(!Array.isArray(a)||a.length<12||!a.every(e))continue;let o=n[a[0]];!s(o)||o.net&&o.net.n>t.n||(o.net={n:Math.min(t.n,this.time+.05),dist:a[1],x:a[2],h:pe(a[3],0,60),vs:pe(a[4],-50,320),vx:a[5],psi:pe(a[6],-1.2,1.2),steer:pe(a[7],-1,1),ab:pe(a[8],-1,1),th:pe(a[9],0,1),fl:a[10]|0,en:pe(a[11],0,100)})}return}if(t.t!=="e")return;let r=n[t.i];s(r)&&this.inbox.push(()=>{let a=n[t.by]||null,o=pe(this.time-t.n,0,1);t.k==="fire"&&oo[t.item]&&e(t.d)&&e(t.x)&&e(t.v)&&this.launch(r,t.item,{d:t.d,x:t.x,v:pe(t.v,0,400),id:String(t.id),to:n[t.to]||null,age:o}),t.k==="hit"&&(this.emit("hit",r,{by:a,kind:t.kind,real:!!t.real}),this.spend(t.kind,t.id,r)),t.k==="wreck"&&(t.td&&a&&this.credit(a),r.spin=0,this.emit("wreck",r,{by:a,td:t.td&&a?1:0})),t.k==="fin"&&e(t.time)&&(!r.finish||r.fake)&&(r.fake=!1,r.finish=t.time,r.item=null,r.laps=Array.isArray(t.laps)?t.laps.filter(e).slice(0,9):[],this.finished.push(r),this.emit("finish",r,{lap:0}))})}spend(t,e,n){if(t==="wave")for(let s of this.waves)s.id===e&&s.hit.add(n);else for(let s of[this.missiles,this.mines])for(let r of s)r.id===e&&(r.t=0)}assign(t){this.sim=t;for(let e of this.ships)e.bot&&e.own!==(t===this.pid)&&(e.own=t===this.pid,e.net=null)}gone(t){for(let e of this.ships)e.pid===t&&!e.bot&&!e.me&&(e.bot=!0,e.own=this.sim===this.pid,e.net=null,e.wreckT=Math.min(e.wreckT,.3))}detach(){this.away=!0,this.outbox.length=0;for(let t of this.ships)!t.me&&!t.own&&(t.stand=!t.bot,t.bot=!0,t.own=!0,t.net=null,t.temp=!0)}attach(t,e){this.away=!1,this.sim=e,this.outbox.length=0;for(let n of this.ships)if(!n.me){n.stand&&t.includes(n.pid)&&(n.bot=!1),n.stand=!1;let s=n.bot&&e===this.pid;(!s||n.temp)&&n.temp&&n.finish&&n.fake&&(n.finish=0,n.fake=!1),n.temp=!1,n.own!==s&&(n.own=s,n.net=null)}this.replay()}here(t){for(let e of this.ships)e.pid===t&&!e.me&&(e.bot=!1,e.own=!1,e.net=null,e.fake&&(e.finish=0,e.fake=!1));this.replay()}replay(){for(let t of this.ships)t.own&&t.finish&&!t.fake&&this.outbox.push({k:"fin",i:t.id,time:t.finish,laps:t.laps})}offline(){for(let t of this.ships)t.me||(t.own||(t.net=null),t.bot=!0,t.own=!0);this.online=!1,this.outbox.length=0}tell(t){this.online&&!this.away&&this.outbox.push(t)}think(t,e){let n=this.track,s=t.ai,r=t.in,a=Math.max(20,t.vs),o=n.scalar(n.w,t.dist),l=n.scalar(n.k,t.dist+a*.55),c=n.scalar(n.k,t.dist+a*.12),h=pe(l*95,-.62,.62)*o+s.lane*o*.55+Math.sin(this.time*.35+s.wob)*1.5;if(!t.finish){for(let S of this.ships){if(S===t||S.wreckT)continue;let T=S.dist-t.dist;T>0&&T<26&&S.vs<t.vs+3&&Math.abs(S.x-t.x)<4.5&&(h=S.x+(t.x>=S.x?6:-6))}for(let S of this.mines){let T=n.gap(t.dist,S.dist);T>0&&T<70&&Math.abs(S.x-h)<4&&t.id%3&&(h=S.x+(t.x>=S.x?5:-5))}if(!t.item)for(let S of this.pads){let T=n.gap(t.dist,S.s);T>10&&T<110&&!S.off&&Math.abs(S.x-t.x)<7&&(h=S.x)}for(let S of this.boosts){let T=n.gap(t.dist,S.s);T>5&&T<120&&Math.abs(S.x-t.x)<6&&t.id%2===0&&(h=S.x)}}for(let S of this.rocks){let T=n.gap(t.dist,S.s);T>0&&T<95&&Math.abs(S.x-h)<S.r+3&&(h=S.x+(h>=S.x?1:-1)*(S.r+3.4))}let f=null,u=n.wrap(t.dist);for(let S of this.cuts)u>S.a-80&&u<S.b-90&&(f=S,s.at!==S&&(s.at=S,s.cut=!t.finish&&this.rnd()<.42));if(!f)s.at=null;else if(s.cut&&(u>f.a-30||n.inLane(t.dist,t.x))){let S=f.mid(pe(u+a*.7,f.a+60,f.b-40));h=S;for(let T of this.rocks){let d=n.gap(t.dist,T.s);d>0&&d<95&&Math.abs(T.x-S)<7&&(h=T.x+(S>=T.x?1:-1)*(T.r+3.2))}}let p=!1;if(s.ram=Math.max(0,(s.ram||0)-e),!t.finish&&this.state==="race"){if(!s.ram&&this.clsIndex&&this.rnd()<e*[0,.35,.6][this.clsIndex])for(let S of this.ships){let T=S.dist-t.dist,d=S.x-t.x;if(S!==t&&!S.wreckT&&!S.inv&&Math.abs(T)<7&&Math.abs(d)>3.6&&Math.abs(d)<10&&n.inLane(S.dist,S.x)===n.inLane(t.dist,t.x)){let[y,_]=n.bounds(S.dist,S.x);if((d>0?_-S.x:S.x-y)<9){s.ram=.7,s.prey=S;break}}}s.ram&&s.prey&&!s.prey.wreckT&&Math.abs(s.prey.dist-t.dist)<9&&(p=!0,h=s.prey.x+Math.sign(s.prey.x-t.x)*3)}let[g,v]=n.bounds(t.dist,t.x),[m,x]=n.bounds(t.dist+a*.5,s.cut&&f?h:t.x);h=s.cut&&f?pe(h,m+3,x-3):pe(h,Math.max(g,m)+3,Math.min(v,x)-3),s.cut&&f||(h=pe(h,-o+(f?4.8:3.4),o-(f?4.8:3.4)));let w=pe((h-t.x)/(a*(p?.3:f?.55:.75)),-.36,.36)+c*a/6.2,I=c*a,A=this.yawMax(t);if(r.steer=pe((w-t.psi)*4+I/A,-1,1),r.abR=I>A*.85?.8:0,r.abL=I<-A*.85?.8:0,r.thrust=t.finish?.55:1,!(t.finish||t.out||this.state!=="race")&&t.item&&(s.fire-=e,s.fire<=0)){let S=t.item,T=this.target(t,170),d=this.ships.some(_=>_!==t&&_.dist<t.dist-12&&_.dist>t.dist-90);(S==="lance"?T&&Math.abs(l)<.006:S==="wave"?T:S==="mines"?d:S==="turbo"?Math.abs(l)<.003:t.energy<75||s.fire<-5)?this.use(t):s.fire<-9&&(t.item=null)}}yawMax(t){return(1.02+.3*t.team.handling)*(.94+.06*this.cls.v/100)}move(t,e,n){let s=this.track,r=t.team,a=t.in;if(t.inv=Math.max(0,t.inv-e),t.shieldT=Math.max(0,t.shieldT-e),t.slamT=Math.max(0,t.slamT-e),t.slid=Math.max(0,t.slid-e),t.shove=Math.max(0,t.shove-e),t.stun=Math.max(0,t.stun-e),t.boostT=Math.max(0,t.boostT-e),t.scrape=Math.max(0,t.scrape-e*4),t.wreckT>0){t.wreckT-=e,t.spin+=e*13*(.3+t.vs/this.cls.v);let U=s.scalar(s.k,t.dist),Y=t.vs/Math.max(.4,1-U*t.x);n&&(t.dist+=Y*e),t.vs*=Math.exp(-e*1.25),t.vx*=Math.exp(-e*1.5),t.x+=t.vx*e;let[V,rt]=s.bounds(t.dist,t.x);if((t.x<V+2||t.x>rt-2)&&(t.x=pe(t.x,V+2,rt-2),t.vx*=-.5),t.vh-=30*e,t.h+=t.vh*e,t.h<.9&&(t.h=.9,t.vh<-2&&this.emit("tumble",t,{}),t.vh=Math.abs(t.vh)*.55),t.wreckT<=0){t.wreckT=0,t.energy=60;{let[dt,bt]=s.bounds(t.dist,t.x);t.x=(dt+bt)/2}t.psi=0,t.vx=t.vh=0,t.rockT=2,t.h=qn+5,t.vs=this.cls.v*.4,t.inv=2.5,this.emit("respawn",t)}return}let o=1-Math.exp(-e*9);t.steer+=(a.steer-t.steer)*o,t.abL+=(a.abL-t.abL)*o,t.abR+=(a.abR-t.abR)*o,t.thrust+=((n?a.thrust:0)-t.thrust)*(1-Math.exp(-e*6));let l=s.scalar(s.k,t.dist),c=s.scalar(s.kn,t.dist),h=s.scalar(s.w,t.dist),f=Math.cos(t.psi),u=Math.sin(t.psi),p=t.vs*f+t.vx*u,g=-t.vs*u+t.vx*f,v=this.cls.v*(.965+.07*r.speed),m=this.cls.a*(.75+.5*r.accel),x=t.thrust;if(t.bot){let U=this.online||!this.me||this.ships.some(rt=>rt.human&&!rt.me)?this.ships.reduce((rt,dt)=>!dt.bot&&!dt.finish&&(!rt||dt.dist>rt.dist)?dt:rt,null):this.me,Y=U?U.dist-t.dist:0,V=!U||U.finish?0:pe(Y/2200,-.075,.05);v*=this.cls.ai*t.ai.skill*(1+V)}t.boostT>0&&(v*=1.3,m*=2.8,x=Math.max(x,1)),t.stun>0&&(x*=.25);let w=p/v;p+=m*(x-Math.sign(w)*w*w)*e-p*.05*e,p-=p*(.16*(t.abL+t.abR)+1.1*Math.min(t.abL,t.abR))*e;let I=t.h>3.2,A=Math.exp(-(I||t.slid?1.6:5.6+1.8*r.handling)*e);p+=Math.abs(g)*(1-A)*.12,g*=A,g+=(t.abR-t.abL)*26*e*pe(p/60,0,1),t.vs=p*f-g*u,t.vx=p*u+g*f;let S=t.vs/Math.max(.4,1-l*t.x),T=l*S,d=pe(p/25,0,1),y=(t.steer*this.yawMax(t)+(t.abR-t.abL)*.62)*d*(t.stun>0?.6:t.slid?.5:1);if(t.human&&!t.finish){let U=t.assist===void 0?this.assist:t.assist;y+=T*U*.95,y+=(T/6.5*U-t.psi)*U*2.2*(1-.7*Math.abs(t.steer))}t.psi=pe(t.psi+(y-T)*e,-1.1,1.1);let _=t.vs,b=s.floor(t.dist,t.x);t.vs+=T*t.vx*e,t.vx-=T*_*e,n&&(t.dist+=S*e),t.x+=t.vx*e;let R=pe((s.floor(t.dist,t.x)-b)/e,-40,40);t.vh-=pe(R-(t.gv||0),-6,6),t.gv=R;let L=t.h<qn*1.7,D=-34-Math.max(0,t.h-2)*7-c*S*S;L&&(D+=34*(qn*1.7-t.h)/(qn*.7)+Math.max(0,qn-t.h)*420-t.vh*13),t.vh+=D*e,t.h+=t.vh*e,t.h<.45&&(t.h=.45,t.vh<0&&(t.vh*=-.2)),t.h>3?t.air+=e:(t.air>.35&&this.emit("land",t,{air:t.air}),t.air=0);let[O,k]=s.bounds(t.dist,t.x);if(t.x<O+2||t.x>k-2){let U=t.x>k-2?1:-1,Y=t.x;t.x=U>0?k-2:O+2,k-O<4&&(t.x=(k+O)/2);let V=Math.max(0,t.vx*U)+pe((Math.abs(Y-t.x)-.35)*14,0,26);if(V>.2){if(n&&t.slamT&&V>(t.human?10:t.bot?6:8.5)&&this.takedown(t))return;t.vx=-U*V*.32,t.vs*=1-pe(V*.006,0,.3)-.35*e,t.psi-=pe(t.psi*U,0,1)*U*(V>6?.55:.12),V>6&&n?(this.hurt(t,V*.32,null),this.emit("wall",t,{hit:V,side:U})):t.scrape<.5&&this.emit("scrape",t,{side:U}),t.scrape=1,t.side=U}}if(t.rockT=Math.max(0,(t.rockT||0)-e),n&&!t.rockT&&t.h<3.6)for(let U of this.rocks){let Y=s.gap(U.s,t.dist);if(Math.abs(Y)>U.r+3.4)continue;let V=t.x-U.x;if(Math.abs(V)>U.r+1.5)continue;if(t.slamT&&this.takedown(t))return;let rt=V>=0?-1:1,dt=Math.abs(V)<U.r*.75;t.rockT=.5,t.x=pe(U.x-rt*(U.r+1.7),O+2,k-2),t.vx=-rt*9,t.vs*=dt?.45:.72,t.boostT=0,t.vh+=4,this.hurt(t,dt?17:9,null),this.emit("wall",t,{hit:dt?26:15,side:rt,rock:1});break}if(n){let U=s.length,Y=s.wrap(t.dist),V=S*e+.01;if(t.h<3){for(let Lt of this.boosts)Math.abs(Lt.x-t.x)<4&&Math.abs(s.gap(Lt.s,Y))<5+V&&t.boostT<.5&&(t.boostT=.75,this.emit("boost",t));if(!t.item&&!t.finish)for(let Lt of this.pads)!Lt.off&&Math.abs(Lt.x-t.x)<3.4&&Math.abs(s.gap(Lt.s,Y))<3+V&&(Lt.off=1.2,this.give(t));let[dt,bt]=this.pit;t.pit=Y>dt&&Y<bt&&t.x>h*.25,t.pit&&(t.energy=Math.min(100,t.energy+34*e))}let rt=Math.floor(t.dist/U);if(rt>t.lap&&t.dist>0){let dt=this.time-t.lapStart;t.laps.push(dt),t.lapStart=this.time,t.lap=rt,rt>=this.laps&&!t.finish&&!t.out?(t.finish=this.time,t.fake=(this.away||this.online&&!!t.pid)&&!t.me,t.item=null,this.finished.push(t),this.tell({k:"fin",i:t.id,time:t.finish,laps:t.laps}),this.emit("finish",t,{lap:dt})):t.finish||this.emit("lap",t,{lap:dt}),this.trial&&!t.finish&&(t.item="turbo")}}let B=1-Math.exp(-e*7);t.roll+=(pe(t.steer*.62+(t.abR-t.abL)*.28,-.95,.95)-t.roll)*B,t.pitch+=(pe(t.vh*.02,-.3,.3)-t.pitch)*B,t.spin=t.stun>0?t.spin+e*9:0}give(t){let e=t.rank<=2,n=this.rnd(),s=e?{turbo:2,lance:1.6,mines:3,shield:3,wave:.2}:t.rank>=6?{turbo:3.5,lance:3,mines:.6,shield:1.2,wave:1.8}:{turbo:2.6,lance:3,mines:1.6,shield:1.8,wave:.8},r=0,a=0;for(let o of Pp)r+=s[o];for(let o of Pp)if(a+=s[o]/r,n<=a){t.item=o;break}t.item||(t.item="turbo"),t.ai.fire=1+this.rnd()*3,this.emit("pickup",t)}target(t,e){let n=null,s=e;for(let r of this.ships){let a=r.dist-t.dist;r!==t&&!r.wreckT&&!r.finish&&a>6&&a<s&&(s=a,n=r)}return n}use(t){let e=t.item;if(!e||t.wreckT||t.finish||this.state!=="race")return;t.item=null,e==="turbo"&&(t.boostT=2),e==="shield"&&(t.shieldT=6);let n=e==="lance"?this.target(t,320):null,s=t.id+"-"+this.pid+"-"+this.seq++;this.tell({k:"fire",i:t.id,item:e,d:t.dist,x:t.x,v:t.vs,id:s,to:n?n.id:-1}),this.launch(t,e,{d:t.dist,x:t.x,v:t.vs,id:s,to:n,age:0})}launch(t,e,{d:n,x:s,v:r,id:a,to:o,age:l}){if(e==="lance"){let c=Math.max(60,r)+75;this.missiles.push({id:a,dist:n+5+c*l,x:s,h:1.4,v:c,own:t,to:o,t:3.6-l})}if(e==="mines")for(let c=0;c<3;c++)this.mines.push({id:a+"."+c,dist:n-9-c*10,x:s+(c-1)*1.4,own:t,arm:.5-l,t:34-l,ph:c});if(e==="wave"){let c=Math.max(90,r)+95;this.waves.push({id:a,dist:n+14+c*l,own:t,v:c,t:2.6-l,hit:new Set([t])})}this.emit("fire",t,{item:e})}absorb(t){!t.item||t.wreckT||t.finish||(t.item=null,t.energy=Math.min(100,t.energy+18),this.emit("absorb",t))}hurt(t,e,n){return t.inv||t.shieldT||t.wreckT||t.finish?!1:(t.energy-=e*(1.25-.55*t.team.shield)*(t.human?1:.55),t.energy<=0&&this.wreck(t,n,0),!0)}wreck(t,e,n){t.energy=0,t.wreckT=2.4,t.item=null,t.boostT=0,t.vs*=.7,t.vx*=.4,t.vh=8,t.spin=0,t.slamT=0,n&&e&&this.credit(e),this.emit("wreck",t,{by:e,td:n}),this.tell({k:"wreck",i:t.id,by:e?e.id:-1,td:n})}takedown(t){return t.inv||t.shieldT||t.wreckT||t.finish||!t.slamBy?!1:(this.wreck(t,t.slamBy,1),!0)}credit(t){t.tds++,t.own&&!t.wreckT&&!t.finish&&(t.energy=Math.min(100,t.energy+25),t.boostT=Math.max(t.boostT,1.1))}strike(t,e,n,s,r,a){let o=!(t.inv||t.shieldT||t.wreckT);o&&(t.vs*=n,t.stun=.75,t.boostT=0,t.vh+=7,this.hurt(t,e,s)),this.emit("hit",t,{by:s,kind:r,real:o}),this.tell({k:"hit",i:t.id,by:s?s.id:-1,kind:r,id:a,real:o?1:0})}weapons(t){let e=this.track;for(let n of this.pads)n.off&&(n.off=Math.max(0,n.off-t));for(let n of this.missiles){n.t-=t;let s=n.dist;n.dist+=n.v*t;let[r,a]=e.bounds(n.dist,n.x),o=n.to&&!n.to.wreckT&&n.to.dist>n.dist-4?n.to.x:n.x;n.x=pe(n.x+pe(o-n.x,-20*t,20*t),r+.5,a-.5);for(let l of this.ships)l.own&&l!==n.own&&!l.wreckT&&n.t>0&&l.dist>s-3&&l.dist<n.dist+3&&Math.abs(l.x-n.x)<2.8&&(this.strike(l,26,.5,n.own,"lance",n.id),n.t=0)}this.missiles=this.missiles.filter(n=>n.t>0);for(let n of this.mines)if(n.t-=t,n.arm-=t,n.arm<0)for(let s of this.ships)s.own&&!s.wreckT&&!s.finish&&n.t>0&&Math.abs(s.x-n.x)<2.7&&Math.abs(e.gap(s.dist,n.dist))<3.2&&(this.strike(s,20,.6,n.own,"mines",n.id),n.t=0);this.mines=this.mines.filter(n=>n.t>0);for(let n of this.waves){n.t-=t,n.dist+=n.v*t;for(let s of this.ships)s.own&&!n.hit.has(s)&&!s.wreckT&&!s.finish&&s.dist>n.own.dist&&s.dist<n.dist&&(n.hit.add(s),this.strike(s,16,.62,n.own,"wave",n.id),s.vh+=12)}this.waves=this.waves.filter(n=>n.t>0)}collide(){let t=this.ships;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n];if(s.wreckT||r.wreckT)continue;let a=r.dist-s.dist;if(Math.abs(a)>7)continue;let o=r.x-s.x;if(Math.abs(o)>3.4||Math.abs(s.h-r.h)>2.4)continue;let l=(3.4-Math.abs(o))*.5,c=o>=0?1:-1,h=(s.vx-r.vx)*c,f=s.own,u=r.own;if(f&&(s.x-=l*c*.6),u&&(r.x+=l*c*.6),h>0&&(f&&(s.vx-=c*h*.8),u&&(r.vx+=c*h*.8)),f&&(s.vx-=c*1.2),u&&(r.vx+=c*1.2),h>3&&!s.shove&&!r.shove){let p=s.vx*c,g=-r.vx*c,[v,m,x]=p>=g?[s,r,c]:[r,s,-c],w=x>0?v.abR:v.abL;s.shove=r.shove=.4,m.own&&!m.shieldT&&!m.inv&&(m.vx+=x*pe(4+h*.75+w*5,0,19),m.slid=.5,m.slamT=2.2,m.slamBy=v,m.psi+=x*.05),v.own&&(v.vx-=x*h*.25),this.emit("slam",m,{by:v,hit:h})}if(Math.abs(a)>4){let[p,g]=a>0?[r,s]:[s,r];if(g.vs>p.vs){let v=(g.vs-p.vs)*.4;g.own&&(g.vs-=v),p.own&&(p.vs+=v*.8)}}(s.human||r.human)&&h>2.5&&this.emit("bump",s.human?s:r,{side:s.human?c:-c,hit:h,other:s.human?r:s})}}order(){let t=this.ships.slice().sort((e,n)=>e.finish&&n.finish?e.finish-n.finish:e.finish?-1:n.finish?1:n.dist-e.dist);t.forEach((e,n)=>{e.rank=n+1}),this.ranking=t}results(){this.order();let t=this.track.length*this.laps;return this.ranking.map(e=>({ship:e,time:e.finish||this.time+(t-e.dist)/(this.cls.v*.9),est:!e.finish,best:e.laps.length?Math.min(...e.laps):0}))}}});function H_(i){return Wu[i]?Wu[i]:Wu[i]=new Promise(t=>{let e=new Image,n=s=>{let r=new xn(s);r.wrapS=r.wrapT=Es,r.anisotropy=Ce?1:8,r.colorSpace=i.endsWith("_c")?an:Ii,r.minFilter=gi,r.needsUpdate=!0,r.userData.keep=!0,t(r)};e.onload=()=>n(e),e.onerror=()=>{let s=document.createElement("canvas");s.width=s.height=4;let r=s.getContext("2d");r.fillStyle=i.endsWith("_n")?"rgb(128,128,255)":"#887766",r.fillRect(0,0,4,4),n(s)},e.src=z_(i)})}var Ce,Wu,z_,Np,ho=bs(()=>{fs();Ce=!!window.__tv&&!/[?&]full/.test(location.search)&&(/[?&]lite/.test(location.search)||/Tizen|SMART-TV|SmartTV|Web0S|\bTV\b/i.test(navigator.userAgent)||(()=>{try{return localStorage.getItem("perigee.lite")==="1"}catch{return!1}})()),Wu={},z_=i=>window.PERIGEE_TEX&&window.PERIGEE_TEX[i]||"tex/"+i+".jpg";Np=async i=>{let t={};return await Promise.all(i.map(async e=>{t[e]=await H_(e)})),t}});async function Yu(){let i=new AbortController,t=setTimeout(()=>i.abort(),8e3);try{let n=await(await fetch(pn+"/races",{signal:i.signal,cache:"no-store"})).json();return Array.isArray(n)?n.filter(s=>s&&/^\d{6}$/.test(s.code)):[]}finally{clearTimeout(t)}}var pr,pn,Vs,$u,Yc,Zc=bs(()=>{pr=typeof window<"u"&&(window.__server||/^https?:$/.test(location.protocol)&&location.host)||"perigee.benshelock.workers.dev",pn=(typeof window<"u"&&/^(localhost|127\.)/.test(pr)?"http://":"https://")+pr;Vs=i=>Math.round(i*100)/100,$u=i=>Math.round(i*1e3)/1e3,Yc=class{constructor(t,e=globalThis.WebSocket){this.on=t,this.WS=e,this.id=0,this.room=null,this.ws=null,this.off=0,this.rtt=0,this.racing=!1,this.done=!1}get live(){return!!this.ws&&this.ws.readyState===1}now(){return Date.now()+this.off}connect(t,e,n,s,r,a={}){this.close(),this.who={host:t,name:n,team:s,extra:a},this.open(t,e,n,s,r)}look(t){Object.assign(this.who,{name:t.name,team:t.team}),Object.assign(this.who.extra,{ship:t.ship,pilot:t.pilot}),this.send({t:"set",...t})}retry(){this.trying=!0,this.until=Date.now()+4e4,this.on({t:"drop"}),this.again(200)}again(t){clearTimeout(this.rt),this.rt=setTimeout(()=>{if(this.trying){if(Date.now()>this.until){this.fail("Could not get back into the race.");return}this.open(this.who.host,this.code,this.who.name,this.who.team,!1,!0)}},t)}fail(t){this.trying=!1,this.racing=!1,this.stop(),this.on({t:"lost",why:t})}open(t,e,n,s,r,a){let o=/^(localhost|127\.|192\.168\.|10\.)/.test(t),l=new URLSearchParams({v:"3",name:n,team:s,public:r?1:0,u:this.who.extra.u||"",title:this.who.extra.title||"",ship:this.who.extra.ship||"",pilot:this.who.extra.pilot||""});a&&(l.set("id",this.id),l.set("key",this.key),l.set("done",this.done?1:0));let c;try{c=this.ws=new this.WS(`${o?"ws":"wss"}://${t}/ws/${e||"new"}?${l}`)}catch{this.ws=null,a?this.again(1500):this.on({t:"lost",why:"Could not reach the server."});return}this.best=1e9,this.opened=!1;let h="",f=!1,u=p=>{if(this.ws===c){if(clearInterval(this.timer),clearTimeout(this.wait),h&&a){this.fail(h);return}if(a&&!f){this.ws=null,this.again(1500);return}if(this.racing&&this.id&&this.key){this.ws=null,this.retry();return}this.stop(),this.on({t:"lost",why:p})}};this.lose=u,this.heard=Date.now(),this.beat=Date.now(),this.wait=setTimeout(()=>{if(!f){let p=c;u("The server did not answer. Check your connection.");try{p.close()}catch{}}},a?6e3:1e4),c.onopen=()=>{this.opened=!0;for(let p=0;p<5;p++)setTimeout(()=>this.ping(),p*150);this.timer=setInterval(()=>this.ping(),2e3)},c.onmessage=p=>{let g;try{g=JSON.parse(p.data)}catch{return}if(this.ws===c){if(this.heard=Date.now(),g.t==="pong"){let v=Date.now()-g.c;this.rtt=v,this.best=Math.min(this.best+2,1e9),v<=this.best&&(this.best=v,this.off=g.s+v/2-Date.now());return}if(g.t==="no"){h=g.why;return}g.t==="you"&&(this.id=g.id,this.key=g.key,f=!0,clearTimeout(this.wait)),g.t==="lobby"&&(this.room=g,this.code=g.code,this.trying&&(this.trying=!1,this.on({t:"resumed"}))),g.t==="start"&&(this.racing=!0,this.done=!1),this.on(g)}},c.onclose=()=>u(h||(this.id?"Connection to the room was lost.":"Could not reach the server. Check your connection and the server address.")),c.onerror=()=>{}}ping(){let t=Date.now(),e=t-this.beat<3500;if(this.beat=t,e&&t-this.heard>7e3&&this.ws&&this.opened){let n=this.ws;this.lose("Connection to the room was lost.");try{n.close()}catch{}return}this.send({t:"ping",c:Date.now()})}send(t){t.t==="done"&&(this.done=!0),t.t==="back"&&(this.racing=!1),this.live&&this.ws.send(JSON.stringify(t))}stop(){clearTimeout(this.rt),this.trying=!1,this.racing=!1,clearInterval(this.timer),clearTimeout(this.wait),this.ws=null,this.id=0,this.room=null}close(){let t=this.ws;if(this.stop(),t)try{t.close(1e3)}catch{}}tick(t,e){if(!this.live)return;for(let s of t.outbox)this.send({t:"e",n:$u(t.time),...s});if(t.outbox.length=0,(this.acc=(this.acc||0)+e)<1/15)return;this.acc%=1/15;let n=t.ships.filter(s=>s.own).map(s=>[s.id,Vs(s.dist),Vs(s.x),Vs(s.h),Vs(s.vs),Vs(s.vx),$u(s.psi),Vs(s.steer),Vs(s.abR-s.abL),Vs(s.thrust),(s.boostT>0?1:0)|(s.shieldT>0?2:0)|(s.wreckT>0?4:0)|(s.scrape>.6?8:0)|(s.inv>0?16:0)|(s.stun>0?32:0),Math.round(s.energy)]);n.length&&this.send({t:"s",n:$u(t.time),s:n})}}});var ia,In,po,Ws,Xs,qs,mo,Qp,tm,cy,hy,uy,fy,em,dy,py,my,gy,nm,Fw,im=bs(()=>{ia=function(i,t){let s=i,r=po[t],a=null,o=0,l=null,c=[],h={},f=function(d,y){o=s*4+17,a=(function(_){let b=new Array(_);for(let R=0;R<_;R+=1){b[R]=new Array(_);for(let L=0;L<_;L+=1)b[R][L]=null}return b})(o),u(0,0),u(o-7,0),u(0,o-7),v(),g(),x(d,y),s>=7&&m(d),l==null&&(l=A(s,r,c)),w(l,y)},u=function(d,y){for(let _=-1;_<=7;_+=1)if(!(d+_<=-1||o<=d+_))for(let b=-1;b<=7;b+=1)y+b<=-1||o<=y+b||(0<=_&&_<=6&&(b==0||b==6)||0<=b&&b<=6&&(_==0||_==6)||2<=_&&_<=4&&2<=b&&b<=4?a[d+_][y+b]=!0:a[d+_][y+b]=!1)},p=function(){let d=0,y=0;for(let _=0;_<8;_+=1){f(!0,_);let b=Xs.getLostPoint(h);(_==0||d>b)&&(d=b,y=_)}return y},g=function(){for(let d=8;d<o-8;d+=1)a[d][6]==null&&(a[d][6]=d%2==0);for(let d=8;d<o-8;d+=1)a[6][d]==null&&(a[6][d]=d%2==0)},v=function(){let d=Xs.getPatternPosition(s);for(let y=0;y<d.length;y+=1)for(let _=0;_<d.length;_+=1){let b=d[y],R=d[_];if(a[b][R]==null)for(let L=-2;L<=2;L+=1)for(let D=-2;D<=2;D+=1)L==-2||L==2||D==-2||D==2||L==0&&D==0?a[b+L][R+D]=!0:a[b+L][R+D]=!1}},m=function(d){let y=Xs.getBCHTypeNumber(s);for(let _=0;_<18;_+=1){let b=!d&&(y>>_&1)==1;a[Math.floor(_/3)][_%3+o-8-3]=b}for(let _=0;_<18;_+=1){let b=!d&&(y>>_&1)==1;a[_%3+o-8-3][Math.floor(_/3)]=b}},x=function(d,y){let _=r<<3|y,b=Xs.getBCHTypeInfo(_);for(let R=0;R<15;R+=1){let L=!d&&(b>>R&1)==1;R<6?a[R][8]=L:R<8?a[R+1][8]=L:a[o-15+R][8]=L}for(let R=0;R<15;R+=1){let L=!d&&(b>>R&1)==1;R<8?a[8][o-R-1]=L:R<9?a[8][15-R-1+1]=L:a[8][15-R-1]=L}a[o-8][8]=!d},w=function(d,y){let _=-1,b=o-1,R=7,L=0,D=Xs.getMaskFunction(y);for(let O=o-1;O>0;O-=2)for(O==6&&(O-=1);;){for(let k=0;k<2;k+=1)if(a[b][O-k]==null){let B=!1;L<d.length&&(B=(d[L]>>>R&1)==1),D(b,O-k)&&(B=!B),a[b][O-k]=B,R-=1,R==-1&&(L+=1,R=7)}if(b+=_,b<0||o<=b){b-=_,_=-_;break}}},I=function(d,y){let _=0,b=0,R=0,L=new Array(y.length),D=new Array(y.length);for(let U=0;U<y.length;U+=1){let Y=y[U].dataCount,V=y[U].totalCount-Y;b=Math.max(b,Y),R=Math.max(R,V),L[U]=new Array(Y);for(let Lt=0;Lt<L[U].length;Lt+=1)L[U][Lt]=255&d.getBuffer()[Lt+_];_+=Y;let rt=Xs.getErrorCorrectPolynomial(V),bt=mo(L[U],rt.getLength()-1).mod(rt);D[U]=new Array(rt.getLength()-1);for(let Lt=0;Lt<D[U].length;Lt+=1){let ht=Lt+bt.getLength()-D[U].length;D[U][Lt]=ht>=0?bt.getAt(ht):0}}let O=0;for(let U=0;U<y.length;U+=1)O+=y[U].totalCount;let k=new Array(O),B=0;for(let U=0;U<b;U+=1)for(let Y=0;Y<y.length;Y+=1)U<L[Y].length&&(k[B]=L[Y][U],B+=1);for(let U=0;U<R;U+=1)for(let Y=0;Y<y.length;Y+=1)U<D[Y].length&&(k[B]=D[Y][U],B+=1);return k},A=function(d,y,_){let b=Qp.getRSBlocks(d,y),R=tm();for(let D=0;D<_.length;D+=1){let O=_[D];R.put(O.getMode(),4),R.put(O.getLength(),Xs.getLengthInBits(O.getMode(),d)),O.write(R)}let L=0;for(let D=0;D<b.length;D+=1)L+=b[D].dataCount;if(R.getLengthInBits()>L*8)throw"code length overflow. ("+R.getLengthInBits()+">"+L*8+")";for(R.getLengthInBits()+4<=L*8&&R.put(0,4);R.getLengthInBits()%8!=0;)R.putBit(!1);for(;!(R.getLengthInBits()>=L*8||(R.put(236,8),R.getLengthInBits()>=L*8));)R.put(17,8);return I(R,b)};h.addData=function(d,y){y=y||"Byte";let _=null;switch(y){case"Numeric":_=cy(d);break;case"Alphanumeric":_=hy(d);break;case"Byte":_=uy(d);break;case"Kanji":_=fy(d);break;default:throw"mode:"+y}c.push(_),l=null},h.isDark=function(d,y){if(d<0||o<=d||y<0||o<=y)throw d+","+y;return a[d][y]},h.getModuleCount=function(){return o},h.make=function(){if(s<1){let d=1;for(;d<40;d++){let y=Qp.getRSBlocks(d,r),_=tm();for(let R=0;R<c.length;R++){let L=c[R];_.put(L.getMode(),4),_.put(L.getLength(),Xs.getLengthInBits(L.getMode(),d)),L.write(_)}let b=0;for(let R=0;R<y.length;R++)b+=y[R].dataCount;if(_.getLengthInBits()<=b*8)break}s=d}f(!1,p())},h.createTableTag=function(d,y){d=d||2,y=typeof y>"u"?d*4:y;let _="";_+='<table style="',_+=" border-width: 0px; border-style: none;",_+=" border-collapse: collapse;",_+=" padding: 0px; margin: "+y+"px;",_+='">',_+="<tbody>";for(let b=0;b<h.getModuleCount();b+=1){_+="<tr>";for(let R=0;R<h.getModuleCount();R+=1)_+='<td style="',_+=" border-width: 0px; border-style: none;",_+=" border-collapse: collapse;",_+=" padding: 0px; margin: 0px;",_+=" width: "+d+"px;",_+=" height: "+d+"px;",_+=" background-color: ",_+=h.isDark(b,R)?"#000000":"#ffffff",_+=";",_+='"/>';_+="</tr>"}return _+="</tbody>",_+="</table>",_},h.createSvgTag=function(d,y,_,b){let R={};typeof arguments[0]=="object"&&(R=arguments[0],d=R.cellSize,y=R.margin,_=R.alt,b=R.title),d=d||2,y=typeof y>"u"?d*4:y,_=typeof _=="string"?{text:_}:_||{},_.text=_.text||null,_.id=_.text?_.id||"qrcode-description":null,b=typeof b=="string"?{text:b}:b||{},b.text=b.text||null,b.id=b.text?b.id||"qrcode-title":null;let L=h.getModuleCount()*d+y*2,D,O,k,B,U="",Y;for(Y="l"+d+",0 0,"+d+" -"+d+",0 0,-"+d+"z ",U+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',U+=R.scalable?"":' width="'+L+'px" height="'+L+'px"',U+=' viewBox="0 0 '+L+" "+L+'" ',U+=' preserveAspectRatio="xMinYMin meet"',U+=b.text||_.text?' role="img" aria-labelledby="'+S([b.id,_.id].join(" ").trim())+'"':"",U+=">",U+=b.text?'<title id="'+S(b.id)+'">'+S(b.text)+"</title>":"",U+=_.text?'<description id="'+S(_.id)+'">'+S(_.text)+"</description>":"",U+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',U+='<path d="',k=0;k<h.getModuleCount();k+=1)for(B=k*d+y,D=0;D<h.getModuleCount();D+=1)h.isDark(k,D)&&(O=D*d+y,U+="M"+O+","+B+Y);return U+='" stroke="transparent" fill="black"/>',U+="</svg>",U},h.createDataURL=function(d,y){d=d||2,y=typeof y>"u"?d*4:y;let _=h.getModuleCount()*d+y*2,b=y,R=_-y;return gy(_,_,function(L,D){if(b<=L&&L<R&&b<=D&&D<R){let O=Math.floor((L-b)/d),k=Math.floor((D-b)/d);return h.isDark(k,O)?0:1}else return 1})},h.createImgTag=function(d,y,_){d=d||2,y=typeof y>"u"?d*4:y;let b=h.getModuleCount()*d+y*2,R="";return R+="<img",R+=' src="',R+=h.createDataURL(d,y),R+='"',R+=' width="',R+=b,R+='"',R+=' height="',R+=b,R+='"',_&&(R+=' alt="',R+=S(_),R+='"'),R+="/>",R};let S=function(d){let y="";for(let _=0;_<d.length;_+=1){let b=d.charAt(_);switch(b){case"<":y+="&lt;";break;case">":y+="&gt;";break;case"&":y+="&amp;";break;case'"':y+="&quot;";break;default:y+=b;break}}return y},T=function(d){d=typeof d>"u"?2:d;let _=h.getModuleCount()*1+d*2,b=d,R=_-d,L,D,O,k,B,U={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Y={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},V="";for(L=0;L<_;L+=2){for(O=Math.floor((L-b)/1),k=Math.floor((L+1-b)/1),D=0;D<_;D+=1)B="\u2588",b<=D&&D<R&&b<=L&&L<R&&h.isDark(O,Math.floor((D-b)/1))&&(B=" "),b<=D&&D<R&&b<=L+1&&L+1<R&&h.isDark(k,Math.floor((D-b)/1))?B+=" ":B+="\u2588",V+=d<1&&L+1>=R?Y[B]:U[B];V+=`
`}return _%2&&d>0?V.substring(0,V.length-_-1)+Array(_+1).join("\u2580"):V.substring(0,V.length-1)};return h.createASCII=function(d,y){if(d=d||1,d<2)return T(y);d-=1,y=typeof y>"u"?d*2:y;let _=h.getModuleCount()*d+y*2,b=y,R=_-y,L,D,O,k,B=Array(d+1).join("\u2588\u2588"),U=Array(d+1).join("  "),Y="",V="";for(L=0;L<_;L+=1){for(O=Math.floor((L-b)/d),V="",D=0;D<_;D+=1)k=1,b<=D&&D<R&&b<=L&&L<R&&h.isDark(O,Math.floor((D-b)/d))&&(k=0),V+=k?B:U;for(O=0;O<d;O+=1)Y+=V+`
`}return Y.substring(0,Y.length-1)},h.renderTo2dContext=function(d,y){y=y||2;let _=h.getModuleCount();for(let b=0;b<_;b++)for(let R=0;R<_;R++)d.fillStyle=h.isDark(b,R)?"black":"white",d.fillRect(R*y,b*y,y,y)},h};ia.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};ia.createStringToBytes=function(i,t){let e=(function(){let s=py(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),f=r(),u=String.fromCharCode(l<<8|c),p=h<<8|f;o[u]=p,a+=1}if(a!=t)throw a+" != "+t;return o})(),n=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};In={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},po={L:1,M:0,Q:3,H:2},Ws={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Xs=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^n},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return i[a-1]},s.getMaskFunction=function(a){switch(a){case Ws.PATTERN000:return function(o,l){return(o+l)%2==0};case Ws.PATTERN001:return function(o,l){return o%2==0};case Ws.PATTERN010:return function(o,l){return l%3==0};case Ws.PATTERN011:return function(o,l){return(o+l)%3==0};case Ws.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case Ws.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case Ws.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case Ws.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=mo([1],0);for(let l=0;l<a;l+=1)o=o.multiply(mo([1,qs.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case In.MODE_NUMBER:return 10;case In.MODE_ALPHA_NUM:return 9;case In.MODE_8BIT_BYTE:return 8;case In.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case In.MODE_NUMBER:return 12;case In.MODE_ALPHA_NUM:return 11;case In.MODE_8BIT_BYTE:return 16;case In.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case In.MODE_NUMBER:return 14;case In.MODE_ALPHA_NUM:return 13;case In.MODE_8BIT_BYTE:return 16;case In.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1){let p=0,g=a.isDark(f,u);for(let v=-1;v<=1;v+=1)if(!(f+v<0||o<=f+v))for(let m=-1;m<=1;m+=1)u+m<0||o<=u+m||v==0&&m==0||g==a.isDark(f+v,u+m)&&(p+=1);p>5&&(l+=3+p-5)}for(let f=0;f<o-1;f+=1)for(let u=0;u<o-1;u+=1){let p=0;a.isDark(f,u)&&(p+=1),a.isDark(f+1,u)&&(p+=1),a.isDark(f,u+1)&&(p+=1),a.isDark(f+1,u+1)&&(p+=1),(p==0||p==4)&&(l+=3)}for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(f,u)&&!a.isDark(f,u+1)&&a.isDark(f,u+2)&&a.isDark(f,u+3)&&a.isDark(f,u+4)&&!a.isDark(f,u+5)&&a.isDark(f,u+6)&&(l+=40);for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(u,f)&&!a.isDark(u+1,f)&&a.isDark(u+2,f)&&a.isDark(u+3,f)&&a.isDark(u+4,f)&&!a.isDark(u+5,f)&&a.isDark(u+6,f)&&(l+=40);let c=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1)a.isDark(u,f)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},s})(),qs=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),mo=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let a=0;a<i.length-s;a+=1)r[a]=i[a+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=qs.gexp(qs.glog(n.getAt(a))+qs.glog(s.getAt(o)));return mo(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=qs.glog(n.getAt(0))-qs.glog(s.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=qs.gexp(qs.glog(s.getAt(o))+r);return mo(a,0).mod(s)},n},Qp=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},n=function(s,r){switch(r){case po.L:return i[(s-1)*4+0];case po.M:return i[(s-1)*4+1];case po.Q:return i[(s-1)*4+2];case po.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=n(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],f=a[c*3+1],u=a[c*3+2];for(let p=0;p<h;p+=1)l.push(t(f,u))}return l},e})(),tm=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},cy=function(i){let t=In.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},hy=function(i){let t=In.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},uy=function(i){let t=In.MODE_8BIT_BYTE,e=i,n=ia.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},s},fy=function(i){let t=In.MODE_KANJI,e=i,n=ia.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},em=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},dy=function(){let i=0,t=0,e=0,n="",s={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(i=i<<8|o&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)n+="="}},s.toString=function(){return n},s},py=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),s+=6}let o=n>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},my=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,h,f){s[h*e+c]=f},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let h=2,f=o(h);c.writeByte(h);let u=0;for(;f.length-u>255;)c.writeByte(255),c.writeBytes(f,u,255),u+=255;c.writeByte(f.length-u),c.writeBytes(f,u,f.length-u),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,f=0,u=0,p={};return p.write=function(g,v){if(g>>>v)throw"length over";for(;f+v>=8;)h.writeByte(255&(g<<f|u)),v-=8-f,g>>>=8-f,u=0,f=0;u=g<<f|u,f=f+v},p.flush=function(){f>0&&h.writeByte(u)},p},o=function(c){let h=1<<c,f=(1<<c)+1,u=c+1,p=l();for(let w=0;w<h;w+=1)p.add(String.fromCharCode(w));p.add(String.fromCharCode(h)),p.add(String.fromCharCode(f));let g=em(),v=a(g);v.write(h,u);let m=0,x=String.fromCharCode(s[m]);for(m+=1;m<s.length;){let w=String.fromCharCode(s[m]);m+=1,p.contains(x+w)?x=x+w:(v.write(p.indexOf(x),u),p.size()<4095&&(p.size()==1<<u&&(u+=1),p.add(x+w)),x=w)}return v.write(p.indexOf(x),u),v.write(f,u),v.flush(),g.toByteArray()},l=function(){let c={},h=0,f={};return f.add=function(u){if(f.contains(u))throw"dup key:"+u;c[u]=h,h+=1},f.size=function(){return h},f.indexOf=function(u){return c[u]},f.contains=function(u){return typeof c[u]<"u"},f};return r},gy=function(i,t,e){let n=my(i,t);for(let o=0;o<t;o+=1)for(let l=0;l<i;l+=1)n.setPixel(l,o,e(l,o));let s=em();n.write(s);let r=dy(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},nm=ia,Fw=ia.stringToBytes});var rm={};$m(rm,{TV:()=>_y});async function _y(i,t){let{set:e,sound:n,renderer:s,scene:r,camera:a,tracks:o,esc:l,fmt:c,ORD:h}=i,f=document.querySelector("#tv"),u=E=>f.querySelector(E),p=new Map,g=$,v="lobby",m=3,x=2,w=2,I="",A=0,S=0,T=Ce?.6:1,d=0,y=!1,_=[],b=0,R=!1,L=0,D=!0,O=null,k={n:0,t:0,all:0,frames:0},B=()=>o.find(e.track)||o.list[0],U=()=>[...p.values()],Y=()=>U().find(E=>!E.gone)||null,V=E=>hr(E.ship,E.name)||$n[E.team]||$n[0],rt=(E,N)=>Lt.send({...N,to:E.id}),dt=()=>{let E=Y();Lt.send({t:"st",s:v,paused:y,lead:E?E.id:0,track:B().name,cls:Pn[m].name,help:xy[w],rivals:Math.min(x,8-Math.max(1,p.size)),players:U().filter(N=>!N.gone).map(N=>({id:N.id,name:N.name,ink:sa[N.slot]}))})},bt=()=>[0,1,2,3].find(E=>!U().some(N=>N.slot===E)),Lt=new Zu(E=>{let N=E.id&&p.get(E.id);if(E.t==="in"){if(N&&E.v.length>=6){let[Z,z,et,J,xt,Q]=E.v;N.in={steer:Math.max(-1,Math.min(1,Z||0)),abL:Math.max(0,Math.min(1,z||0)),abR:Math.max(0,Math.min(1,et||0)),thrust:Math.max(0,Math.min(1,J||0))},N.use!==void 0&&xt!==N.use&&(N.fire=1),N.abs!==void 0&&Q!==N.abs&&(N.soak=1),N.use=xt,N.abs=Q}return}if(E.t==="tv"){D=!0,I=E.code;for(let Z of E.pads)p.has(Z.id)||ht(Z);for(let Z of U())E.pads.some(z=>z.id===Z.id)||yt(Z);F(),dt();return}if(E.t==="off"){D=!1,F();return}if(E.t==="join"){N?(Object.assign(N,E,{gone:0}),N.shipObj&&(N.shipObj.asleep=!1)):ht(E),n.sfx("pickup"),F(),dt();return}if(E.t==="set"&&N){N.name=E.name,N.team=E.team,N.ship=E.ship,N.pilot=E.pilot,v==="lobby"&&Mt(),F(),dt();return}if(E.t==="left"&&N){yt(N),F(),dt();return}E.t==="do"&&N&&N===Y()&&At(E.k,E.v)}),ht=E=>{let N=bt();N!==void 0&&(p.set(E.id,{...E,slot:N,in:{steer:0,abL:0,abR:0,thrust:0},gone:0}),v==="lobby"&&Mt())},yt=E=>{E.gone=Date.now(),E.shipObj&&(E.shipObj.asleep=!0),v==="lobby"&&setTimeout(()=>{E.gone&&Date.now()-E.gone>3500&&v==="lobby"&&(p.delete(E.id),Mt(),F(),dt())},4e3)};function At(E,N){if(!R){if(v==="lobby"){if(E==="track"&&(e.track=o.step(e.track,N<0?-1:1),L=.6),E==="cls"&&(m=Qr[(Qr.indexOf(m)+(N<0?3:1))%4]),E==="help"&&(w=(w+(N<0?2:1))%3),E==="riv"&&(x=sm[(sm.indexOf(x)+(N<0?3:1))%4]),E==="start"){Re();return}n.sfx("move"),F(),dt();return}E==="again"&&v==="results"&&Re(),E==="lobby"&&Gt(),E==="pause"&&v==="race"&&(y=!y,n.engine(!1,0,0,0,0),F(),dt())}}let kt=(E,N)=>{R=!0;let Z=document.querySelector("#veil");Z.querySelector("span").textContent=E,Z.className="",setTimeout(()=>{try{N()}catch(z){console.error(z)}S=performance.now(),k.n=0,setTimeout(()=>{Z.className="off",R=!1},60)},400)};function Mt(){let E=U().filter(z=>!z.gone),N=E.length?E.map(V):$n.slice(0,3),Z=N.length;O=N.map((z,et)=>({id:et,me:!1,team:z,dist:-16-Math.abs(et-(Z-1)/2)*2.4,x:(et-(Z-1)/2)*5.6,h:qn+.4,psi:0,roll:0,pitch:0,steer:0,thrust:.25,boostT:0,shieldT:0,wreckT:0,spin:0,vs:0,stun:0,inv:0})),i.showField(O,O[0]),Ee()}function Gt(){v="lobby",y=!1;for(let E of U())E.shipObj=null,E.gone&&p.delete(E.id);kt("Docking",()=>{i.W.id!==e.track&&i.loadWorld(e.track),Mt(),n.play("menu"),F(),dt()})}function Re(){let E=U().filter(N=>!N.gone);if(!(!E.length||R)){for(let N of U())N.gone&&p.delete(N.id);kt(B().name,()=>{i.W.id!==e.track&&i.loadWorld(e.track);let N=E.map(et=>({pid:et.id,name:et.name,team:et.team,ship:et.ship}));for(let et=N.length-1;et>0;et--){let J=Math.floor(Math.random()*(et+1));[N[et],N[J]]=[N[J],N[et]]}let Z=[...Array(Math.min(x,8-N.length))].map((et,J)=>({pid:0,team:J%4,name:""})),z=i.startCouch({cls:m,laps:i.W.def.laps,assist:[0,.45,.8][w],roster:[...Z,...N],pid:N[0].pid});z.hz=Ce?60:100,z.count=4.6,v="race",y=!1,b=0,k.n=k.all=k.frames=0,_=E.sort((et,J)=>et.slot-J.slot).map(et=>{let J=et.shipObj=z.ships.find(xt=>xt.pid===et.id);return et.fire=et.soak=0,et.wrecks=0,{p:et,s:J,lit:1,cam:{x:J.x,psi:0,h:0,d:9,fov:60,roll:0,shake:0,t:0},msgT:0,hit:0,last:{}}}),Ee(),F(),dt()})}}function Ht(){let E=i.race;v="results",y=!1,n.engine(!1,0,0,0,0),E.order();for(let N of _)rt(N.p,{t:"res",track:i.W.id,name:i.W.def.name,cls:m,pos:N.s.rank,n:E.ships.length,ms:Math.round(N.s.finish*1e3),best:Math.round((N.s.laps.length?Math.min(...N.s.laps):0)*1e3),tds:N.s.tds,wrecks:N.p.wrecks});d=k.frames?Math.round(1e3/(k.all/k.frames)):0,F(),dt()}let re=E=>E<2?[[0,0,1,1]]:E===2?[[0,0,1,.5],[0,.5,1,.5]]:[[0,0,.5,.5],[.5,0,.5,.5],[0,.5,.5,.5],[.5,.5,.5,.5]],ae=0,Wt=0;function Ee(){let E=e.gfx?1080:720,N=Math.min(1,E/innerHeight)*T;ae=Math.max(320,Math.round(innerWidth*N/2)*2),Wt=Math.max(180,Math.round(innerHeight*N/2)*2),s.setPixelRatio(1),s.setSize(ae,Wt,!1);let Z=re(v==="lobby"?1:_.length)[0];t.size(Math.round(ae*Z[2]),Math.round(Wt*Z[3]));let z=Wt*Z[3]*.9;for(let et of[i.R,i.show])et&&(et.sparks.u.k.value=z,et.dust.u.k.value=z);i.W.sky.stars.material.uniforms.px.value=Math.max(1,Wt/1e3)}addEventListener("resize",Ee);function Pe(E){if(R||y||v!=="race"){k.t=k.n=0;return}if(E>1500||(k.t+=E,k.n++,k.all+=E,k.frames++,k.t<900||k.n<4))return;let N=k.t/k.n,Z=T;if(k.t=k.n=0,!(k.frames<8)){if(N>30?T=Math.max(.28,T*Math.max(.55,Math.sqrt(26/N))):Ce&&N<18.5&&k.frames>200&&T<1&&!k.top&&(T=Math.min(1,T*1.15),k.up=1),N>30&&k.up&&(k.top=1),!Ce&&N>45&&T<.45){e.gfx&&(e.gfx=0,t.quality=0);try{localStorage.setItem("perigee.lite","1")}catch{}}T!==Z&&Ee()}}let un=[0,1,2,3].map(()=>new g),Zt=(E,N)=>{let Z=i.W,z=[Math.round(E[0]*ae),Math.round((1-E[1]-E[3])*Wt),Math.round(E[2]*ae),Math.round(E[3]*Wt)];if(N&&(Z.sun.intensity=Z.th.sunPow*.55*(.1+.9*N.lit)),Z.dust.u.cam.value.copy(a.position),Z.sky.group.position.copy(a.position),a.aspect=z[2]/z[3],a.updateProjectionMatrix(),a.updateMatrixWorld(),Ce)for(let et of Z.ter.group.children)et.userData.far&&(et.visible=et.geometry.boundingSphere.center.distanceTo(a.position)-et.geometry.boundingSphere.radius<850);t.render(r,a,z)},Je=null,Ve=new te,Qe=new g,tn=new g,sn=new g;function W(E){if(!Ce)return;if(!Je){let Z=document.createElement("canvas");Z.width=Z.height=64;let z=Z.getContext("2d"),et=z.createRadialGradient(32,32,3,32,32,32);et.addColorStop(0,"rgba(0,0,0,.8)"),et.addColorStop(1,"rgba(0,0,0,0)"),z.fillStyle=et,z.fillRect(0,0,64,64),Je=new Fn(new pi(5.4,9).rotateX(-Math.PI/2),new As({map:new Ri(Z),transparent:!0,depthWrite:!1}),8),Je.frustumCulled=!1,r.add(Je)}let N=0;for(let Z of E){if(Z.wreckT||N>7)continue;let z=i.W.track.frame(Z.dist);Qe.set(...z.r).normalize(),he.set(...z.u).normalize(),tn.set(...z.t).normalize().negate(),i.W.track.point(Z.dist,Z.x,.14,sn),Ve.makeBasis(Qe,he,tn).setPosition(sn),Je.setMatrixAt(N++,Ve)}Je.count=N,Je.instanceMatrix.needsUpdate=!0}let De=new g,he=new g;function G(E){let N=i.W;if(!N)return;if(N.u.time.value=A,t.out.uniforms.tm.value=A*60%100,v==="lobby"&&O){let J=N.track,xt=Math.sin(A*.16)*.5,Q=O.length;i.eyes(null),J.point(-16+11.5+Q*1.5,xt*6+2,2.7,a.position),he.set(...J.frame(-16).u),a.up.copy(he),J.point(-16,4.4+Q*.7,1.7,De),a.lookAt(De),a.fov=48,a.clearViewOffset(),N.dust.u.k.value=0,t.out.uniforms.sp.value=0,t.out.uniforms.hit.value=0,W(O),i.drawField(i.show,O,A,E),Zt([0,0,1,1],{lit:1});return}let Z=i.race;if(!Z)return;let z=re(_.length),et=[];_.forEach((J,xt)=>{a.aspect=z[xt][2]*ae/(z[xt][3]*Wt),t.out.uniforms.sp.value=J.sp||0,i.raceCamera(E||.016,A,J.s,J.cam,0),J.sp=t.out.uniforms.sp.value,J.hit*=Math.exp(-E*3.5),et.push([a.position.clone(),a.quaternion.clone(),a.fov,N.dust.u.vel.value.clone(),N.dust.u.k.value]),un[xt].copy(a.position);let Q=N.track,Pt=Math.floor(Q.wrap(J.s.dist)/Q.ds/Q.sunStep)%Q.sunAt.length;J.lit+=(Q.sunAt[Pt]*Q.cave(Q.wrap(J.s.dist),J.s.x)-J.lit)*(1-Math.exp(-(E||1)*8))}),N.lit=_[0].lit,i.eyes(un.slice(0,_.length)),i.drawField(i.R,Z.ships,A,E),i.R.pads.update(Z.time),W(Z.ships),_.forEach((J,xt)=>{let[Q,Pt,Ct,_t,Jt]=et[xt];a.position.copy(Q),a.quaternion.copy(Pt),a.fov=Ct,N.dust.u.vel.value.copy(_t),N.dust.u.k.value=Jt,t.out.uniforms.sp.value=J.sp,t.out.uniforms.hit.value=J.hit,Zt(z[xt],J)}),_.length===3&&(s.setRenderTarget(null),s.setScissor(ae/2,0,ae/2,Wt/2),s.setScissorTest(!0),s.setClearColor("#000"),s.clear(),s.setScissorTest(!1))}let X=new zt("#ffb060"),pt=new zt("#fff"),ft=new g,mt=(E,N,Z=2)=>{E.msgT=Z;let z=E.el&&E.el.querySelector(".ms");z&&(z.textContent=N,z.className="ms on")},C=(E,N)=>rt(E.p,{t:"buzz",ms:N});function M(){let E=i.race,N=i.R,Z=i.W.track;for(let z of E.events){if(z.type==="count"){n.sfx("count"),_.forEach(_t=>mt(_t,String(z.n),.9));continue}if(z.type==="go"){n.sfx("go"),_.forEach(_t=>{mt(_t,"Go",1),C(_t,120)});continue}let et=z.ship,J=_.find(_t=>_t.s===et),xt=z.by&&_.find(_t=>_t.s===z.by),Q=Math.min(..._.map(_t=>Math.abs(_t.s.dist-et.dist))),Pt=J?.9:Math.max(0,1-Q/140)*.6,Ct=Q<260;if(Ct){Z.point(et.dist,et.x,et.h,De);let _t=Z.frame(et.dist);he.set(..._t.u),ft.set(..._t.t).multiplyScalar(et.vs*.7)}switch(z.type){case"wall":n.sfx("wall",Pt*Math.min(1,(z.hit||10)/14)),J&&(J.cam.shake+=.35,C(J,70)),Ct&&N.sparks.burst(De,ft,he,X,14,14,.6,.5);break;case"bump":n.sfx("bump",Pt),J&&(J.cam.shake+=.14,C(J,35));break;case"slam":n.sfx("slam",J||xt?.8:Pt),J&&(J.cam.shake+=.5,C(J,110)),xt&&C(xt,60),Ct&&N.sparks.burst(De,ft,he,X,16,15,.6,.5);break;case"boost":n.sfx("boost",Pt),J&&C(J,40);break;case"pickup":J&&n.sfx("pickup",.7);break;case"absorb":J&&n.sfx("absorb");break;case"fire":n.sfx(z.item,Pt);break;case"hit":n.sfx(z.real?"hit":"bump",Pt),Ct&&z.real&&N.sparks.burst(De,ft,he,X,36,24,1.2,.8),J&&z.real&&(J.cam.shake+=.9,J.hit=1,C(J,220),mt(J,z.by&&z.by!==et?z.by.name+" hit you":"Your own mine")),xt&&xt!==J&&z.real&&mt(xt,"Hit "+et.name);break;case"wreck":n.sfx("wreck",Math.max(Pt,J?1:0)),Ct&&N.sparks.burst(De,ft,he,X,70,32,2.2,1.2),J&&(J.p.wrecks++,J.cam.shake+=1.6,J.hit=1,C(J,450),mt(J,z.td&&z.by?z.by.name+" took you out":"Wrecked",2.4)),xt&&xt!==J&&(mt(xt,(z.td?"Takedown! ":"Wrecked ")+et.name,2.6),z.td&&n.sfx("takedown"),C(xt,160));break;case"land":J&&(n.sfx("land",.6),J.cam.shake+=.2);break;case"lap":J&&(n.sfx("lap",.7),mt(J,et.lap===E.laps-1?"Final lap":c(z.lap),2));break;case"finish":J&&(n.sfx("finish"),mt(J,h[et.rank],60),C(J,250),b||(b=E.time+45));break;default:}}}function F(){if(f.className=v+(v==="race"?" n"+_.length:""),v==="lobby"){let z=Y(),et=B(),J=U();f.innerHTML=`<div class="lob"><h1>Perigee</h1>${I&&D?`<div class="how"><div class="qr">${vy(`${pn}/pad?c=${I}`)}</div><div><p class="big">Point your phone\u2019s camera here</p><p>or open <b>${l(pn.replace(/^https?:\/\//,""))}/pad</b><br>and enter</p><p class="code">${l(I)}</p></div></div>`:`<p class="big">${D?"Getting a code":"Reconnecting"}</p>`}<div class="slots">${[0,1,2,3].map(xt=>{let Q=J.find(Pt=>Pt.slot===xt);return Q?`<div class="slot on" style="border-color:${sa[xt]}">${Q.pilot?ro(Q.pilot,44):`<i style="background:${sa[xt]}"></i>`}<b>${l(Q.name)}</b></div>`:'<div class="slot">Free</div>'}).join("")}</div></div><div class="pickd"><svg viewBox="0 0 220 220"><path fill="none" stroke="#f5f1e8" stroke-width="7" stroke-linejoin="round" d="${i.mapPath()}"/></svg><div><b>${l(et.name)}</b><p>${Pn[m].name} class, ${et.laps} lap${et.laps>1?"s":""}, ${Math.min(x,8-Math.max(1,J.length))||"no"} computer rivals</p><p>${z?`${l(z.name)} picks the race and starts it`:"Up to four players"}</p></div></div>${d?`<p class="fps">Last race: ${d} frames a second, picture ${ae} \xD7 ${Wt}${Ce?", light graphics":""}</p>`:""}`;return}let E=re(_.length);if(v==="race"){f.innerHTML=_.map((z,et)=>`<div class="view" style="left:${E[et][0]*100}%;top:${E[et][1]*100}%;width:${E[et][2]*100}%;height:${E[et][3]*100}%"><div class="ps"></div><div class="lp"></div><div class="nm" style="background:${sa[z.p.slot]}">${l(z.p.name)}</div><div class="sp"></div><div class="en"><i></i></div><div class="it"></div><div class="ms"></div></div>`).join("")+`<canvas class="map m${_.length}" width="220" height="220"></canvas>${y?'<div class="pau"><b>Paused</b></div>':""}`,_.forEach((z,et)=>{z.el=f.children[et],z.last={}});return}let N=i.race,Z=new Map(_.map(z=>[z.s,z.p]));f.innerHTML=`<div class="res"><h1>${l(_.length>1||N.ships.length>1?N.results()[0].ship.name+" wins":"Finished")}</h1><table><tr><th></th><th>${l(i.W.def.name)}</th><th>Time</th><th>Best lap</th><th>Takedowns</th></tr>${N.results().map((z,et)=>{let J=Z.get(z.ship);return`<tr${J?` style="background:${sa[J.slot]};color:#0b0b0d"`:""}><td>${et+1}</td><td>${l(z.ship.name)}</td><td>${z.ship.finish?c(z.time):J?"Out of time":"Still racing"}</td><td>${c(z.best)}</td><td>${z.ship.tds||""}</td></tr>`}).join("")}</table><p>${Y()?l(Y().name)+" can race again or change the track":""}</p></div>`}let it={turbo:"Turbo",lance:"Missile",mines:"Mines",shield:"Shield",wave:"Gravity wave"},K=0,ot=null,ct=null;function q(E){let N=i.race;for(let Z of _){let z=Z.s,et=Z.last,J=Z.el,xt=(Q,Pt,Ct)=>{et[Q]!==Pt&&(et[Q]=Pt,Ct(Pt))};J&&(xt("r",z.rank,Q=>{J.children[0].innerHTML=`${Q}<i>/${N.ships.length}</i>`}),xt("l",Math.min(N.laps,z.lap+1),Q=>{J.children[1].textContent=`Lap ${Q} of ${N.laps}`}),xt("v",Math.round(Math.abs(z.vs)*.36)*10,Q=>{J.children[3].textContent=Q}),xt("e",Math.round(z.energy/2)*2,Q=>{J.children[4].firstChild.style.width=Q+"%",J.children[4].className=Q<30?"en low":"en"}),xt("i",z.item,Q=>{J.children[5].textContent=Q?it[Q]||Q:"",rt(Z.p,{t:"item",v:Q?it[Q]||Q:""})}),Z.msgT>0&&(Z.msgT-=E)<=0&&(J.children[6].className="ms"))}if((K+=E)>(Ce?.3:.12)){K=0;let Z=u(".map");if(!Z)return;let z=Z.getContext("2d");ct!==i.W&&(ct=i.W,ot=new Path2D(i.mapPath())),z.clearRect(0,0,220,220),z.lineJoin="round",z.strokeStyle="rgba(0,0,0,.6)",z.lineWidth=14,z.stroke(ot),z.strokeStyle="#f5f1e8",z.lineWidth=6,z.stroke(ot);let et=(J,xt,Q)=>{i.W.track.point(J.dist,J.x,0,De);let Pt=i.mapPts.at(De.x,De.z);z.beginPath(),z.arc(Pt[0],Pt[1],xt,0,7),z.fillStyle=Q,z.fill(),z.strokeStyle="#0b0b0d",z.lineWidth=3,z.stroke()};for(let J of N.ships)J.human||et(J,7,"#8d8a86");for(let J of _)et(J.s,12,sa[J.p.slot])}}function j(E){A+=E,i.input.poll(E);let N=i.input.hit,Z=i.input.nav;if(Object.keys(N).length&&n.start(),R||(v==="lobby"?(Z.left&&At("track",-1),Z.right&&At("track",1),N.a&&Y()&&Re()):v==="results"?(N.a&&Re(),(N.b||N.back)&&Gt()):(N.menu||y&&N.a)&&At("pause")),L>0&&(L-=E)<=0&&v==="lobby"&&i.W.id!==e.track&&kt(B().name,()=>{i.loadWorld(e.track),Mt(),F()}),v==="race"&&!R&&!y){let z=i.race;for(let xt of _){let Q=xt.p,Pt=xt.s;Q.fire&&(Q.fire=0,Pt.finish||z.use(Pt)),Q.soak&&(Q.soak=0,Pt.finish||z.absorb(Pt)),!Q.gone&&!Pt.finish&&!Pt.out&&Object.assign(Pt.in,Q.in)}z.update(E),M();let et=_.filter(xt=>!xt.s.finish&&!xt.s.out);b&&z.time>b&&et.forEach(xt=>{xt.s.out=!0}),!et.length||_.every(xt=>xt.s.finish||xt.s.out)?(ut+=E,ut>3&&(ut=0,Ht())):ut=0,_.every(xt=>xt.p.gone)&&!y&&(y=!0,F());let J=_.reduce((xt,Q)=>xt+Q.s.vs/z.cls.v,0)/_.length;n.engine(!0,J,_[0].s.thrust,_.some(xt=>xt.s.boostT>0),Math.max(..._.map(xt=>xt.s.scrape)))}(!R||v!=="race")&&G(y?0:E),v==="race"&&!R&&q(E)}let ut=0,wt=E=>{requestAnimationFrame(wt);let N=E-S;S=E,!(N<=0)&&(Pe(N),j(Math.min(.075,N/1e3)))};addEventListener("keydown",E=>{n.start(),(E.keyCode===10009||E.key==="XF86Back")&&v!=="lobby"&&(E.preventDefault(),Gt())}),addEventListener("click",()=>n.start()),Mt(),F(),G(0),n.play("menu"),document.querySelector("#veil").className="off",o.refresh().then(()=>{o.find(e.track)||(e.track="rust"),v==="lobby"&&F()}),S=performance.now(),window.__ready=!0,window.__test?window.__tvg={G:i,P:p,tick:j,frame:G,command:At,get mode(){return v},get views(){return _},get code(){return I},get busy(){return R},results:Ht,size:Ee,get wh(){return[ae,Wt,T]}}:requestAnimationFrame(wt)}var sm,xy,sa,Zu,vy,am=bs(()=>{fs();im();Zc();kc();ho();ao();sm=[0,2,4,7],xy=["Off","Some","Strong"],sa=["#ff5a2a","#2ec4d6","#f7c81e","#b8f03a"],Zu=class{constructor(t){this.on=t,this.key="",this.code="",this.open()}open(){let t=/^(localhost|127\.|192\.168\.|10\.)/.test(pr),e;try{e=this.ws=new WebSocket(`${t?"ws":"wss"}://${pr}/tvws/${this.code||"new"}?tv=${this.key}`)}catch{this.again();return}e.onmessage=n=>{if(this.ws!==e)return;let s=n.data,r=s.indexOf("I");if(r>0&&r<4&&s.charCodeAt(0)<58){this.on({t:"in",id:+s.slice(0,r),v:s.slice(r+1).split(",").map(Number)});return}let a;try{a=JSON.parse(s)}catch{return}if(a.t==="no"){this.code=this.key="";return}a.t==="tv"&&(this.code=a.code,this.key=a.key),this.on(a)},e.onclose=()=>{this.ws===e&&(this.on({t:"off"}),this.again())},clearInterval(this.iv),this.iv=setInterval(()=>this.send({t:"ping"}),25e3)}again(){this.ws=null,clearTimeout(this.rt),this.rt=setTimeout(()=>this.open(),1500)}send(t){this.ws&&this.ws.readyState===1&&this.ws.send(JSON.stringify(t))}},vy=i=>{let t=nm(0,"M");t.addData(i),t.make();let e=t.getModuleCount(),n="";for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.isDark(s,r)&&(n+=`M${r} ${s}h1v1h-1z`);return`<svg viewBox="-3 -3 ${e+6} ${e+6}" shape-rendering="crispEdges"><path fill="#fff" d="M-3-3h${e+6}v${e+6}h-${e+6}z"/><path d="${n}"/></svg>`}});fs();var cr=Math.PI/180,ks=[{id:"rust",theme:"rust",name:"Rust Canyon",place:"Red desert world, late afternoon",laps:3,lift:2,pit:[-250,-104],splits:[{seg:1,elev:5},{seg:5,elev:9,tun:1}],segs:[{L:619.2,w:14},{L:456,y:116,b:10,p:2},{L:248.1,p:10.26,b:0},{L:146,y:-48,b:-14,p:0},{L:276.2,b:0,tun:1},{L:670,y:168,b:12,p:-4},{L:337.1,p:-6,b:0},{L:163,y:-53,b:-15,p:3},{L:395.6,b:0},{L:237,y:88,b:14,p:0},{L:397.6,p:-3,b:0},{L:265,y:89,b:16,p:0},{L:209.2,b:0}]},{id:"cinder",theme:"cinder",name:"Cinder Rift",place:"Volcanic moon, lava below",laps:3,lift:2,pit:[-250,-104],splits:[{seg:1,elev:6},{seg:5,elev:-6,tun:1}],segs:[{L:436.7,w:13},{L:381,y:-96,b:-10},{L:431.9,p:-15.96,b:0},{L:124,y:41,b:14,p:0},{L:236.2,b:0},{L:559,y:-157,b:-12,p:4},{L:449.8,b:0,tun:1},{L:117,y:40,b:12,p:8},{L:339.9,p:-7,b:0},{L:351,y:-104,b:-16,p:0},{L:629.3,b:0,p:4},{L:292,y:-84,b:-15,p:0},{L:229.7,b:0}]},{id:"glass",theme:"glass",name:"Glass Gorge",place:"Frozen moon of a ringed giant",laps:3,lift:2,pit:[-250,-104],splits:[{seg:1,elev:7,tun:1},{seg:7,elev:6}],segs:[{L:436.8,w:14},{L:552,y:138,b:12,p:3},{L:458.2,b:0,p:-3.54},{L:209,y:-61,b:-14,p:-6},{L:349.4,b:0,p:0},{L:309,y:90,b:14},{L:593.1,b:0,tun:1},{L:604,y:151,b:10,p:-5},{L:293.4,b:0,p:0},{L:203,y:-57,b:-15,p:4},{L:614.9,b:0},{L:358,y:99,b:16,p:0},{L:262.8,b:0}]}],Tp=(i,t=.3)=>{let e=1/(1-t);return i<t?e*i*i/(2*t):i>1-t?1-e*(1-i)*(1-i)/(2*t):e*(i-t/2)},Li=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),io=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],zu=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Uc=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},Nc=(i,t,e)=>{let n=Math.cos(e),s=Math.sin(e),r=io(t,i),a=zu(t,i)*(1-n);return[0,1,2].map(o=>i[o]*n+r[o]*s+t[o]*a)};function Bu(i){let t=[],e=[0,0,0],n=0,s=0,r=0,a=0,o=i[0].w||13,l=0;for(let c of i){let h=Math.max(4,Math.round(c.L/2)),f=c.L/h,u=n+(c.y||0)*cr,p=c.p===void 0?s:c.p*cr,g=c.cork||c.b===void 0?r:c.b*cr,v=c.w||o,m=x=>{let w=Tp(x),I=n+(u-n)*w,A=s+(p-s)*Li(0,1,x),S=[Math.sin(I)*Math.cos(A),Math.sin(A),-Math.cos(I)*Math.cos(A)],T=[Math.cos(I),0,Math.sin(I)],d=io(T,S);if(c.loop){let _=c.loop*cr,b=Uc([0,1,2].map(L=>T[L]*Math.cos(_)+S[L]*Math.sin(_))),R=Math.PI*2*Tp(x,.35);S=Nc(S,b,R),d=Nc(d,b,R)}let y=a+(c.cork?r+c.cork*cr*Li(0,1,x):r+(g-r)*Li(0,.5,x));return{T:S,N:Nc(d,S,y)}};for(let x=0;x<h;x++){let w=m(x/h),I=m((x+.5)/h);t.push({p:e,T:w.T,N:w.N,s:l,w:o+(v-o)*Li(0,1,x/h),tun:c.tun?1:0,loop:c.loop?1:0,cork:c.cork?1:0}),e=[e[0]+I.T[0]*f,e[1]+I.T[1]*f,e[2]+I.T[2]*f],l+=f}n=u,s=p,r=g,o=v,c.cork&&(a+=c.cork*cr)}return{out:t,end:e,len:l}}function C_(i,t){let e=s=>s[0][0]*(s[1][1]*s[2][2]-s[1][2]*s[2][1])-s[0][1]*(s[1][0]*s[2][2]-s[1][2]*s[2][0])+s[0][2]*(s[1][0]*s[2][1]-s[1][1]*s[2][0]),n=e(i);return[0,1,2].map(s=>e(i.map((r,a)=>r.map((o,l)=>l===s?t[a]:o)))/n)}function Ep(i){let t=i.length,e=48,n=[],s=o=>i[(o%t+t)%t],r=["x","y","z","w"];for(let o=0;o<t;o++)for(let l=0;l<e;l++){let c=l/e,h=(1-c)**3/6,f=(3*c**3-6*c*c+4)/6,u=(-3*c**3+3*c*c+3*c+1)/6,p=c**3/6,g=-((1-c)**2)/2,v=(3*c*c-4*c)/2,m=(-3*c*c+2*c+1)/2,x=c*c/2,w=1-c,I=3*c-2,A=1-3*c,S=c,T={u:o+c};for(let y of r){let[_,b,R,L]=[s(o-1)[y]||0,s(o)[y]||0,s(o+1)[y]||0,s(o+2)[y]||0];T[y]=h*_+f*b+u*R+p*L,T[y+"1"]=g*_+v*b+m*R+x*L,T[y+"2"]=w*_+I*b+A*R+S*L}let d=Math.hypot(T.x1,T.z1)||1e-6;T.k=(T.x1*T.z2-T.z1*T.x2)/d**3,T.tun=s(Math.round(T.u)).tun?1:0,n.push(T)}let a=0;return n.forEach((o,l)=>{o.s=a;let c=n[(l+1)%n.length];a+=Math.hypot(c.x-o.x,c.y-o.y,c.z-o.z)}),{raw:n,len:a,SUB:e}}function P_(i){let{raw:t,len:e}=Ep(i.points),n=t.length,s=e/n,r=Math.max(1,Math.round(26/s)),a=t.map(l=>Math.max(-16,Math.min(16,l.k*2300))*cr);return{out:t.map((l,c)=>{let h=0;for(let g=-r;g<=r;g++)h+=a[(c+g+n)%n];h/=r*2+1;let f=Uc([l.x1,l.y1,l.z1]),u=Math.hypot(f[0],f[2])||1,p=[-f[2]/u,0,f[0]/u];return{p:[l.x,l.y,l.z],T:f,N:Nc(io(p,f),f,h),s:l.s,w:Math.max(9,Math.min(19,l.w||14)),tun:l.tun,loop:0,cork:0}}),end:[0,0,0],len:e,raw:t}}var so=class{constructor(t){if(this.def=t,t.points){let o=P_(t);this.raw=o.raw,this.sample(o.out,o.end,o.len,o.out[0].p),this.buildSplits(t);return}let e=t.segs.map(o=>({...o})),n=e.map((o,l)=>[l,"L"]).filter(([o])=>!e[o].y&&!e[o].loop&&!e[o].cork);n.push([t.lift,"p"]);for(let o=0;o<20;o++){let l=Bu(e).end;if(Math.hypot(...l)<.02)break;let c=n.map(([u,p])=>{let g=p==="L"?1:.1;e[u][p]+=g;let v=Bu(e).end;return e[u][p]-=g,v.map((m,x)=>(m-l[x])/g*(p==="L"?1:.06))}),h=[0,1,2].map(u=>[0,1,2].map(p=>c.reduce((g,v)=>g+v[u]*v[p],u===p?1e-4:0))),f=C_(h,l.map(u=>-u));n.forEach(([u,p],g)=>{e[u][p]+=(c[g][0]*f[0]+c[g][1]*f[1]+c[g][2]*f[2])*(p==="L"?1:.06)})}this.segs=e;let{out:s,end:r,len:a}=Bu(e);this.sample(s,r,a,r),this.buildSplits(t)}sample(t,e,n,s){this.residual=Math.hypot(...e);let r=this.n=Math.round(n/2);this.length=n,this.ds=n/r;let a=()=>new Float32Array(r*3),o=()=>new Float32Array(r);Object.assign(this,{P:a(),T:a(),U:a(),R:a(),k:o(),kn:o(),w:o(),tun:o(),loop:o(),cork:o()});let l=0;for(let u=0;u<r;u++){let p=u*this.ds;for(;l<t.length-1&&t[l+1].s<=p;)l++;let g=t[l],v=t[(l+1)%t.length],m=l+1<t.length?t[l+1].s:n,x=(p-g.s)/(m-g.s),w=(y,_)=>[0,1,2].map(b=>y[b]+(_[b]-y[b])*x),I=l+1<t.length?v.p:s,A=w(g.p,I).map((y,_)=>y-e[_]*(p/n)),S=Uc(w(g.T,v.T)),T=w(g.N,v.N),d=Uc(io(S,T));T=io(d,S),this.P.set(A,u*3),this.T.set(S,u*3),this.U.set(T,u*3),this.R.set(d,u*3),this.w[u]=g.w+((l+1<t.length?v.w:t[0].w)-g.w)*x,this.tun[u]=g.tun,this.loop[u]=g.loop,this.cork[u]=g.cork}let c=o(),h=o(),f=(u,p)=>(p=(p%r+r)%r*3,[u[p],u[p+1],u[p+2]]);for(let u=0;u<r;u++){let p=f(this.T,u-1),g=f(this.T,u+1),v=[0,1,2].map(m=>(g[m]-p[m])/(2*this.ds));c[u]=zu(v,f(this.R,u)),h[u]=zu(v,f(this.U,u))}for(let u=0;u<r;u++){let p=0,g=0;for(let v=-4;v<=4;v++){let m=(u+v+r)%r;p+=c[m],g+=h[m]}this.k[u]=p/9,this.kn[u]=g/9}this._f={p:[0,0,0],t:[0,0,0],u:[0,0,0],r:[0,0,0]}}buildSplits(t){let e=this.n,n=()=>new Float32Array(e);this.ext=[0,1].map(()=>({gap:n(),cw:n(),el:n()})),this.splits=[];let s;if(this.segs){let r=0,a=this.segs.map(l=>{let c=r;return r+=l.L,c}),o=this.length/r;s=(t.splits||[]).map(l=>{let c=this.segs[l.seg];return{...l,from:a[l.seg]*o,to:(a[l.seg]+c.L)*o,right:c.y>0}})}else s=t.points.map((r,a)=>r.cut?this.bend(a,r):null).filter(Boolean);for(let r of s){let a=r.from-215,o=r.to+150,l=o-a,c=r.right?1:0,h=this.ext[c],f=r.w||13;this.splits.push({turn:r.turn,peak:r.peak,point:r.point,a,b:o,side:c,sg:c?1:-1,tun:r.tun?[a+270,o-230]:null,gapA:a+95,gapB:o-60});for(let u=0;u<e;u++){let p=this.wrap(u*this.ds-a);if(p>l)continue;let g=l-p;h.cw[u]=f*Math.min(Li(0,80,p),Li(0,70,g)),h.gap[u]=21*Math.min(Li(80,250,p),Li(50,200,g)),h.el[u]=(r.elev||0)*Math.min(Li(170,270,p),Li(120,220,g))}}}bend(t,e){let n=this.n,s=this.raw[t*(this.raw.length/this.def.points.length)].s,r=Math.round(s/this.ds),a=u=>this.k[(u%n+n)%n],o=r;for(let u=r-55;u<=r+55;u++)Math.abs(a(u))>Math.abs(a(o))&&(o=u);let l=Math.sign(a(o))||1,c=o,h=o,f=0;for(;a(c-1)*l>.0011&&o-c<n/3;)c--;for(;a(h+1)*l>.0011&&h-o<n/3;)h++;for(let u=c;u<=h;u++)f+=Math.abs(a(u))*this.ds;return{from:c*this.ds,to:h*this.ds,right:l>0,turn:f,peak:Math.abs(a(o)),elev:e.cel||0,tun:e.ctun?1:0,point:t}}bounds(t,e){let n=this.scalar(this.w,t),s=-n,r=n;for(let a of[0,1]){let o=this.ext[a],l=this.scalar(o.cw,t);if(l<.05)continue;let c=this.scalar(o.gap,t),h=a?e:-e,f,u;c<2?(f=-n,u=n+c+l):h>n+c/2?(f=n+c,u=n+c+l):(f=-n,u=n),a?(r=u,f>0&&(s=f)):(s=-u,f>0&&(r=-f))}return[s,r]}inLane(t,e){let n=this.scalar(this.w,t);for(let s of[0,1]){let r=this.scalar(this.ext[s].gap,t);if(r>2&&(s?e:-e)>n+r/2)return s?1:-1}return 0}floor(t,e){let n=this.ext[e>0?1:0],s=this.scalar(n.el,t);if(!s)return 0;let r=this.scalar(this.w,t),a=this.scalar(n.gap,t);return s*Li(r,r+Math.max(1,a),Math.abs(e))}wrap(t){let e=this.length;return(t%e+e)%e}gap(t,e){let n=this.length,s=this.wrap(e-t);return s>n/2?s-n:s}scalar(t,e){let n=this.wrap(e)/this.ds,s=Math.floor(n)%this.n,r=n-Math.floor(n),a=(s+1)%this.n;return t[s]+(t[a]-t[s])*r}frame(t,e=this._f){let n=this.wrap(t)/this.ds,s=Math.floor(n)%this.n,r=n-Math.floor(n),a=s*3,o=(s+1)%this.n*3;for(let l=0;l<3;l++)e.p[l]=this.P[a+l]+(this.P[o+l]-this.P[a+l])*r,e.t[l]=this.T[a+l]+(this.T[o+l]-this.T[a+l])*r,e.u[l]=this.U[a+l]+(this.U[o+l]-this.U[a+l])*r,e.r[l]=this.R[a+l]+(this.R[o+l]-this.R[a+l])*r;return e}point(t,e,n,s){let r=this.frame(t);return n+=this.floor(t,e),s.set(r.p[0]+r.r[0]*e+r.u[0]*n,r.p[1]+r.r[1]*e+r.u[1]*n,r.p[2]+r.r[2]*e+r.u[2]*n),s}};kc();fs();var Ke=i=>new zt(i),Di=$,Ip={rust:{neb:["#2a1710","#5a2c18","#a8603a"],nebAmt:.2,day:1,zen:"#6f6f86",hor:"#f0c49c",sun:"#ffe0b8",sunDir:[.55,.92,-.42],sunPow:5,disc:1,sunFog:"#ffb070",tex:["cliff","sand"],wallTint:"#ffffff",wallK:1.7,gndTint:"#ffc9a4",gndK:2.5,fog:"#d2a384",fogD:.00135,skyAmb:"#a9a6bb",gndAmb:"#b06a44",ambK:1.25,wallH:74,terrace:1,rocks:760,dust:"#e2b08a",accent:"#ff5a1c",light:"#ffe2b8",struct:["#e8dccb","#ff5a1c","#3b302b"],eg:1,planet:{dir:[-.5,.42,-.78],r:.13,cols:["#d8b49a","#9a6a52","#6a4436","#f0dcc8"],band:0,warp:2,atm:"#f0c09a",haze:.55},moon:{dir:[.35,.6,-.7],r:.035,cols:["#cbb8a8","#8a7466","#5e4c42","#e8dccf"],band:0,warp:2,atm:"#e8c4a4",haze:.5}},cinder:{neb:["#0c0506","#38110d","#8a2c10"],nebAmt:.6,day:.75,zen:"#1c0c0e",hor:"#9a4424",sun:"#ffb487",sunDir:[-.5,.8,-.45],sunPow:5.2,disc:1,sunFog:"#ff6a24",tex:["basalt","ash"],wallTint:"#d8c8c4",wallK:4.2,gndTint:"#b09c98",gndK:1.7,sat:.7,fog:"#5e2214",fogD:.0019,skyAmb:"#8c7078",gndAmb:"#b04a20",ambK:1.3,wallH:88,rocks:760,dust:"#7a5a52",lava:1,accent:"#ffb11f",light:"#ffc27a",struct:["#8a7f7c","#ffb11f","#241f20"],eg:.8,bloom:.85,planet:{dir:[-.35,.36,-.86],r:.3,cols:["#e0a070","#a8502c","#5a2418","#f8d8a8"],band:7,warp:.9,atm:"#ff8a4a",haze:.5},moon:{dir:[.6,.4,-.65],r:.06,cols:["#7a4a3c","#4a2a24","#2e1a16","#a87a64"],band:0,warp:2.4,atm:"#ff8a5a",haze:.35}},glass:{neb:["#050a1c","#1b2f6a","#7a6ac8"],nebAmt:.9,day:.42,zen:"#0e2350",hor:"#7fb4d8",sun:"#fff0e0",sunDir:[.5,.85,.5],sunPow:5,disc:1,sunFog:"#cfe4ff",tex:["icewall","snow"],wallTint:"#8fc4e8",wallK:1.05,gndTint:"#dcecfa",gndK:.95,sat:.12,fog:"#7da6c8",fogD:.00135,skyAmb:"#7fb0dc",gndAmb:"#7a9ab8",ambK:1.05,wallH:82,rocks:700,dust:"#e4f0fa",ice:1,accent:"#ff3d6e",light:"#e4f6ff",struct:["#e4ecf5","#ff3d6e","#2c3a5a"],eg:.9,bloom:.85,planet:{dir:[.28,.34,-.9],r:.33,cols:["#f4e4cc","#c8a88a","#8a7a9a","#fff6e8"],band:9,warp:.6,ring:1,ringCol:["#f0e2cf","#a08cb0"],atm:"#cfe0ff",tilt:-.55,haze:.5},moon:{dir:[-.7,.45,-.4],r:.07,cols:["#cfe0f0","#8aa4c0","#5a708c","#ffffff"],band:0,warp:2,atm:"#d8ecff",haze:.25}}},Gu=`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n3(p);p=p*2.03+7.1;a*=.5;}return s;}`;function Lp(i,t,e){let n=new on,s=new Di(...t.sunDir).normalize(),r=new _e({side:dn,depthWrite:!1,uniforms:{a:{value:Ke(t.neb[0])},b:{value:Ke(t.neb[1])},c:{value:Ke(t.neb[2])},amt:{value:t.nebAmt},sd:{value:s},sc:{value:Ke(t.sun)},disc:{value:t.disc},zen:{value:Ke(t.zen)},hor:{value:Ke(t.hor)},fogC:{value:Ke(t.fog)},sf:{value:Ke(t.sunFog)},day:{value:t.day}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Gu+`varying vec3 d;uniform vec3 a,b,c,sd,sc;uniform vec3 zen,hor,fogC,sf;uniform float amt,disc,day;void main(){vec3 v=normalize(d);
      vec3 q=v*2.1+vec3(3.1,1.7,9.2);float w=fbm(q*1.3);float n=fbm(q+w*1.7);float m=fbm(q*2.4-w*2.+4.);
      float cloud=smoothstep(.36,.78,n);float dust=smoothstep(.42,.7,m);
      vec3 col=mix(a*.5,b,cloud*amt)+c*pow(cloud,2.2)*smoothstep(.35,.75,w)*amt*1.15;col*=1.-dust*.72;
      float s=max(dot(v,sd),0.);col+=sc*(pow(s,14.)*.22+pow(s,180.)*1.1*disc);
      vec3 g=v*210.;float st=h31(floor(g));vec3 f=fract(g)-.5;col+=step(.9972,st)*smoothstep(.32,.0,length(f))*(.35+fract(st*7919.)*1.4);
      float e=max(v.y,0.);float air=mix(day,1.,exp(-e*7.));vec3 sky=mix(hor,zen,pow(e,.5));float wisp=fbm(vec3(v.xz/(e+.22)*1.7,2.));sky*=.86+.34*wisp;sky=mix(fogC,sky,smoothstep(0.,.16,v.y));
      col=mix(col,sky,air);col+=sf*(pow(s,5.)*.32+pow(s,40.)*.5)*air+sc*(pow(s,300.)*2.+smoothstep(.9994,.9997,s)*22.)*disc;
      gl_FragColor=vec4(col+(h31(d*991.)-.5)*.004,1.);}`}),a=new Te(new ls(100,100,100),r),o=new Ei;o.add(a);let l=d=>new or(d,{type:kn,generateMipmaps:!0,minFilter:gi}),c=l(e>0?1024:512);new hs(.1,1e3,c).update(i,o);let f=2600,u=new Float32Array(f*3),p=new Float32Array(f),g=new Di;for(let d=0;d<f;d++)g.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(9e3),g.toArray(u,d*3),p[d]=.7+Math.pow(Math.random(),7)*3.2;let v=new ve;v.setAttribute("position",new le(u,3)),v.setAttribute("sz",new le(p,1));let m=new Cs(v,new _e({uniforms:{px:{value:1},dim:{value:Math.max(0,1-t.day*1.15)}},depthWrite:!1,transparent:!0,blending:Us,vertexShader:"attribute float sz;uniform float px;varying float b,el;void main(){b=sz;el=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=(1.+sz)*px;}",fragmentShader:"varying float b,el;uniform float dim;void main(){float r=length(gl_PointCoord-.5)*2.;float k=smoothstep(1.,.1,r);gl_FragColor=vec4(vec3(1.,.97,.92)*k*b*.55*dim*smoothstep(.02,.35,el),1.);}"}));m.frustumCulled=!1,m.renderOrder=-10,n.add(m);let x=(d,y)=>{let _=new on,b=new Di(...d.dir).normalize(),R=y*d.r;_.position.copy(b).multiplyScalar(y);let L=F_(i,d,e),D=new _e({depthWrite:!1,uniforms:{t:{value:L},sd:{value:s},sc:{value:Ke(t.sun)},atm:{value:Ke(d.atm)},star:{value:d.star||0},ring:{value:d.ring||0},rn:{value:new Di(0,1,0)},R:{value:R},hz:{value:d.haze||0},zen:{value:Ke(t.zen)},hor:{value:Ke(t.hor)}},vertexShader:"varying vec2 u;varying vec3 n,w,o;void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;o=mat3(modelMatrix)*position;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec2 u;varying vec3 n,w,o;uniform sampler2D t;uniform vec3 sd,sc,atm,rn;uniform vec3 zen,hor;uniform float star,ring,R,hz;void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);
        vec3 c=texture2D(t,u).rgb;c*=c;float nv=max(dot(N,V),0.),l=dot(N,sd);
        if(star>.5){vec3 e=c*(.42+1.25*c*c)*(.35+.9*pow(nv+1e-4,.7));gl_FragColor=vec4(e+atm*pow(1.-nv,3.)*.8,1.);return;}
        float d=smoothstep(-.12,.75,l);
        if(ring>.5){float k=dot(sd,rn);float tt=-dot(o,rn)/k;vec3 h=o+sd*tt;float rr=length(h)/R;if(tt>0.)d*=1.-.7*smoothstep(1.3,1.4,rr)*smoothstep(2.35,2.25,rr);}
        vec3 col=c*sc*d*1.9+c*.012;col+=atm*pow(1.-nv,3.2)*smoothstep(-.25,.5,l)*1.1;float e=max(-V.y,0.);col=mix(col,mix(hor,zen,pow(e,.5)),clamp(hz+exp(-e*9.),0.,1.));gl_FragColor=vec4(col,1.);}`}),O=new Te(new Xr(R,96,64),D);O.renderOrder=-8;let k=new Te(new Xr(R*(d.star?1.28:1.06),64,40),new _e({side:dn,depthWrite:!1,transparent:!0,blending:Us,uniforms:{sd:{value:s},atm:{value:Ke(d.atm)},star:{value:d.star||0}},vertexShader:"varying vec3 n,w;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"varying vec3 n,w;uniform vec3 sd,atm;uniform float star;void main(){float k=max(dot(normalize(n),normalize(w-cameraPosition)),0.);float l=star>.5?1.:smoothstep(-.35,.6,dot(normalize(n),sd));gl_FragColor=vec4(atm*pow(k,star>.5?3.2:2.)*l*(star>.5?.9:1.7),1.);}"}));k.renderOrder=-9;let B=new on;if(B.rotation.set(.32,.4,d.tilt||.2),B.add(O,k),_.add(B),d.ring){let U=new Fa(R*1.32,R*2.35,160,1);U.rotateX(-Math.PI/2);let Y=new _e({side:Rn,transparent:!0,depthWrite:!1,uniforms:{sd:{value:s},sc:{value:Ke(t.sun)},a:{value:Ke(d.ringCol[0])},b:{value:Ke(d.ringCol[1])},R:{value:R}},vertexShader:"varying vec3 o;varying vec3 w;void main(){o=position;w=mat3(modelMatrix)*position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Gu+`varying vec3 o,w;uniform vec3 sd,sc,a,b;uniform float R;void main(){float r=length(o)/R;float x=(r-1.32)/1.03;
          float n=n3(vec3(r*26.,0.,1.))*.5+n3(vec3(r*83.,3.,1.))*.3+n3(vec3(r*210.,9.,1.))*.2;float al=smoothstep(0.,.05,x)*smoothstep(1.,.93,x)*smoothstep(.22,.62,n);al*=1.-.85*smoothstep(.015,.0,abs(x-.62));
          float tt=dot(w,sd);float sh=length(w-sd*tt)/R;float lit=tt<0.?smoothstep(.93,1.05,sh):1.;gl_FragColor=vec4(mix(b,a,n)*sc*lit*1.25,al*${d.haze?".55":".9"});}`}),V=new Te(U,Y);V.renderOrder=-7,B.add(V),B.updateMatrixWorld(!0),D.uniforms.rn.value.set(0,1,0).transformDirection(B.matrixWorld)}return _.userData.spin=O,_};n.add(x(t.planet,8e3),x(t.moon,8600));let w=new Ei;w.background=c.texture,w.add(n);let I=l(256);new hs(1,2e4,I).update(i,w),w.remove(n);let S=new Jr(i),T=S.fromCubemap(I.texture);return S.dispose(),r.dispose(),a.geometry.dispose(),T.texture.userData.k=t.day>.9?.55:1.3,{group:n,stars:m,background:c.texture,cube:I.texture,env:T.texture,sunDir:s,dispose(){c.dispose(),I.dispose(),T.dispose(),co(n)}}}function F_(i,t,e){let n=e>0?2048:1024,s=new Ye(n,n/2,{generateMipmaps:!0,minFilter:gi,depthBuffer:!1});s.texture.wrapS=Es,s.texture.anisotropy=4;let r=new _e({depthTest:!1,uniforms:{c:{value:t.cols.map(Ke)},band:{value:t.band},warp:{value:t.warp}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Gu+`varying vec2 u;uniform vec3 c[4];uniform float band,warp;void main(){float th=u.x*6.28318,ph=(u.y-.5)*3.14159;
      vec3 v=vec3(cos(ph)*cos(th),sin(ph),cos(ph)*sin(th));vec3 s=band>.5?v*vec3(1.6,7.,1.6):v*2.6;float w=fbm(s+4.);float w2=fbm(s*2.+w*2.*warp+9.);
      float k=band>.5?.5+.5*sin(v.y*band*3.1+(w-.5)*4.*warp+(w2-.5)*2.*warp):smoothstep(.25,.75,w2+(w-.5)*.6);
      vec3 col=mix(c[1],c[0],k);col=mix(col,c[2],smoothstep(.52,.72,fbm(s*1.7+w2*warp+20.))*.8);col=mix(col,c[3],smoothstep(.6,.78,w2)*.7);
      col*=.8+.4*fbm(v*22.+w*3.);gl_FragColor=vec4(sqrt(col),1.);}`}),a=new Ei;return a.add(new Te(new pi(2,2),r)),i.setRenderTarget(s),i.render(a,new cs),i.setRenderTarget(null),r.dispose(),s.texture}function co(i){i.traverse(t=>{t.geometry&&t.geometry.dispose();for(let e of[].concat(t.material||[])){for(let n in e)e[n]&&e[n].isTexture&&!e[n].isCubeTexture&&n!=="envMap"&&e[n].dispose();e.dispose()}t.isInstancedMesh&&t.dispose()})}var ur=class{constructor(){this.p=[],this.n=[],this.c=[],this.g=[]}add(t,e,n,s=0){let r=t.index?t.toNonIndexed():t.clone();e&&r.applyMatrix4(e);let a=Ke(n),o=r.attributes.position.array,l=r.attributes.normal.array;for(let c=0;c<o.length;c++)this.p.push(o[c]),this.n.push(l[c]);for(let c=0;c<o.length/3;c++)this.c.push(a.r,a.g,a.b),this.g.push(s);return t.dispose(),r.dispose(),this}box(t,e,n,s,r,a,o,l,c=0,h=0,f=0){return this.add(new ls(t,e,n),new te().compose(new Di(s,r,a),new En().setFromEuler(new Un(f,c,h)),new Di(1,1,1)),o,l)}geo(){let t=new ve;return t.setAttribute("position",new jt(this.p,3)),t.setAttribute("normal",new jt(this.n,3)),t.setAttribute("color",new jt(this.c,3)),t.setAttribute("glow",new jt(this.g,1)),t}};function O_(i){return new _e({uniforms:{env:i.env,sd:i.sd,sc:i.sc,lit:i.lit,time:i.time,fogC:i.fogC,sunF:i.sunF,fogD:i.fogD},vertexShader:`attribute vec3 color;attribute float glow;varying vec3 K,N,O,P;varying float G;void main(){K=color;G=glow;O=position;mat4 m=modelMatrix;
      #ifdef USE_INSTANCING
      m=m*instanceMatrix;
      #endif
      vec4 q=m*vec4(position,1.);P=q.xyz;N=normalize(mat3(m)*normal);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`precision highp float;varying vec3 K,N,O,P;varying float G;uniform samplerCube env;uniform vec3 sd,sc,lit,fogC,sunF;uniform float time,fogD;
      float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      void main(){vec3 n=normalize(N),V=normalize(cameraPosition-P);vec3 c=K;vec3 em=vec3(0.);
        if(G>.01)em=K*G*2.4;else if(G<-.5){vec2 q=vec2(O.x+O.z*1.0,O.y)*vec2(.16,.22)*(-G);vec2 i=floor(q),f=fract(q);float fw=max(fwidth(q.x),fwidth(q.y));float far=smoothstep(.25,.8,fw);
          float win=step(.18,f.x)*step(f.x,.82)*step(.3,f.y)*step(f.y,.7);float on=step(.62,h2(i));em=lit*mix(win*on,.1,far)*1.5;c*=mix(1.-win*.6,.8,far);}
        float F=.04+.5*pow(1.-max(dot(n,V),0.),5.);
        vec3 o=c*(sc*max(dot(n,sd),0.)*.3183+textureLod(env,n,6.).rgb*1.4+lit*.02)+textureLod(env,reflect(-V,n),3.).rgb*F+em;vec3 d=P-cameraPosition;float r=length(d);d/=r;float sn=max(dot(d,sd),0.);o=mix(o,fogC+sunF*pow(sn,5.)*.55,1.-exp(-r*fogD));gl_FragColor=vec4(o,1.);}`})}function lo(i,t,e,n,s=1,r=new te){let a=i.frame(t),o=new Di;i.point(t,e,n,o);let l=new Di(...a.r).normalize(),c=new Di(...a.u).normalize(),h=new Di(...a.t).normalize();return r.makeBasis(l.multiplyScalar(s),c.multiplyScalar(s),h.multiplyScalar(-s)),r.setPosition(o)}function Dp(i,t,e,n,s){let r=new on,a=O_(n),[o,l,c]=t.struct,h=i.length,f=i.w[0],u=(_,b)=>{let R=new Fn(_,a,b.length);b.forEach((L,D)=>R.setMatrixAt(D,L)),R.frustumCulled=!1,r.add(R)},p=new ur;p.box(.5,1.5,.5,0,.5,0,c).box(.36,.22,.36,0,1.35,0,t.accent,1.1).box(.8,.3,.8,0,0,0,o);let g=[];for(let _=6;_<h;_+=26){let b=new Set,R=i.scalar(i.w,_);for(let L of[0,-R-60,R+60])for(let D of i.bounds(_,L)){let O=Math.round(D);b.has(O)||(b.add(O),g.push(lo(i,_,D+(D>0?.3:-.3),0)))}}u(p.geo(),g);let v=new ur;for(let _ of[1,-1])v.box(.25,5,.25,_*2.4,2,.2,c);v.box(6.2,2.6,.3,0,3.6,0,"#0c0b0c");for(let _ of[-1.6,.2])v.box(1.9,.5,.12,_+.6,4.15,.22,t.accent,1,0,-.75).box(1.9,.5,.12,_+.6,3.05,.22,t.accent,1,0,.75);let m=[];for(let _=60;_<h;_+=34){let b=i.scalar(i.k,_);if(Math.abs(b)<.0036||i.scalar(i.tun,_)>0)continue;let R=b>0?-1:1,L=lo(i,_,R*(i.scalar(i.w,_)+3),.6);b<0&&L.multiply(new te().makeRotationZ(Math.PI).setPosition(0,7.2,0)),m.push(L)}m.length&&u(v.geo(),m);let x=new ur;x.box(3.2,.3,.9,0,0,0,c).box(2.8,.16,.6,0,-.2,0,t.light,1.5);let w=[];for(let[_,b]of s.lamps)w.push(lo(i,_,b.xc(_),b.H-1.1));w.length&&u(x.geo(),w);let I=new ur,A=f+3;I.box(2.6,24,5,-A,7,0,o,-1.4).box(2.6,24,5,A,7,0,o,-1.4).box(A*2+8,5.4,4,0,17,0,l).box(A*2+12,1,6,0,20.3,0,c).box(A*2-3,.3,.6,0,14.1,0,t.light,1.2);for(let _ of[1,-1]){I.box(26,1.4,2,_*(A+11),22,0,c,0,0,_*.42);for(let b=0;b<4;b++)I.box(1,1,60,_*(A+2),1+b*2.6,36,b%2?c:o).box(.3,.3,60,_*(A+1.4),1.7+b*2.6,36,b%2?t.accent:t.light,.8)}let S=new Te(I.geo(),a);S.applyMatrix4(lo(i,0,0,0)),r.add(S);for(let _ of i.splits){let b=_.gapA+95,R=i.ext[_.side],L=i.scalar(i.w,b),D=i.scalar(R.gap,b),O=i.scalar(R.cw,b),k=new ur;for(let U of[1,-1])k.box(.6,10,.8,U*(O/2+.6),4,0,c).box(.25,8,.25,U*(O/2+.2),4.4,.4,t.accent,1.3);k.box(O+2.4,.5,.9,0,6.9,0,c);let B=new Te(k.geo(),a);B.applyMatrix4(lo(i,b,_.sg*(L+D+O/2),0)),r.add(B),_.sign={s:b,x:_.sg*(L+D+O/2),w:O}}let T=new Va(Ke(t.sun),t.sunPow*.55);T.position.copy(e.sunDir).multiplyScalar(100),r.add(T),r.add(new za(Ke(t.skyAmb),Ke(t.gndAmb),1.6));let d=11,y=()=>(d=d*16807%2147483647)/2147483647;return r.add(B_(i,t,y)),{group:r,sunL:T}}var k_=[["TETHER","Hold on."],["Null-G Cola","It never settles"],["OORT FREIGHT","Worth the wait"],["Lagrange 5","Homes that stay put"],["PERIGEE LEAGUE","Season nine"],["Helio+","Drink the sun"],["HARD VACUUM","Suits since 2071"],["SHORT CUT","Mind the rocks"]];function B_(i,t,e){let n=document.createElement("canvas");n.width=1024,n.height=1024;let s=n.getContext("2d"),r=[[t.accent,"#0d0d10"],["#f4f0e6","#0d0d10"],["#0d0d10","#f4f0e6"],[t.struct[2],"#f4f0e6"]];k_.forEach(([w,I],A)=>{let S=A*128,[T,d]=r[A%4];s.fillStyle=T,s.fillRect(0,S,1024,128),s.fillStyle=d,s.font="900 86px Archivo",s.fontStretch="expanded",s.textBaseline="middle";let y=s.measureText(w).width,_=Math.min(1,640/y);if(s.save(),s.translate(110,S+68),s.scale(_,1),s.fillText(w,0,0),s.restore(),A%2)s.beginPath(),s.arc(56,S+64,34,0,7),s.fill(),s.fillStyle=T,s.beginPath(),s.arc(66,S+56,20,0,7),s.fill(),s.fillStyle=d;else for(let b=0;b<3;b++)s.fillRect(24+b*24,S+30+b*10,14,68-b*20);s.font="600 32px Archivo",s.fontStretch="normal",s.fillText(I,770,S+68,240)});let a=new Ri(n);a.colorSpace=an,a.anisotropy=8;let o=[],l=[],c=[],h=new Di,f=i.length,u=0,p=0,g=(w,I,A,S,T,d,y,_)=>{[[w,I,A],[d,S,A],[d,S,T],[w,I,T]].forEach(D=>{i.point(D[0],D[1],D[2],h),o.push(h.x,h.y,h.z)});let R=1-y/8,L=R-1/8;l.push(..._?[1,L,0,L,0,R,1,R]:[0,L,1,L,1,R,0,R]),c.push(u,u+1,u+2,u,u+2,u+3),u+=4},v=i.w[0];g(-2.3,-(v+4),14.7,v+4,19.3,-2.3,4,!1);for(let w of i.splits){let I=w.sign;g(I.s-.6,I.x-I.w/2-1,7.2,I.x+I.w/2+1,9.4,I.s-.6,7,!1)}for(let w=260;w<f-140;w+=330+e()*160){if(i.scalar(i.tun,w)||i.scalar(i.tun,w+40)||i.ext[0].cw[Math.floor(w/i.ds)]||i.ext[1].cw[Math.floor(w/i.ds)])continue;let I=i.scalar(i.w,w)+2.4,A=e()<.5?-1:1;g(w,A*I,3.4,A*(I+6),3.4+4.6,w+28,p%7,A<0),p++}let m=new ve;m.setAttribute("position",new jt(o,3)),m.setAttribute("uv",new jt(l,2)),m.setIndex(c);let x=new Te(m,new As({map:a,side:Rn,color:new zt(.7,.7,.7)}));return x.frustumCulled=!1,x}fs();ho();var Yn=$,ta=i=>new zt(i),Bc=(i,t,e)=>i<t?t:i>e?e:i,Yi=(i,t,e)=>i+(t-i)*e,zs=(i,t,e)=>(e=Bc((e-i)/(t-i),0,1),e*e*(3-2*e)),xi=(i,t,e)=>{let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295};function si(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),a=i-n,o=t-s,l=e-r;a=a*a*(3-2*a),o=o*o*(3-2*o),l=l*l*(3-2*l);let c=(h,f,u)=>h+(f-h)*u;return c(c(c(xi(n,s,r),xi(n+1,s,r),a),c(xi(n,s+1,r),xi(n+1,s+1,r),a),o),c(c(xi(n,s,r+1),xi(n+1,s,r+1),a),c(xi(n,s+1,r+1),xi(n+1,s+1,r+1),a),o),l)}var Hs=(i,t,e)=>si(i,t,e)*.55+si(i*2.1+5,t*2.1,e*2.1)*.29+si(i*4.3,t*4.3+9,e*4.3)*.16,uo=(i,t,e)=>{let n=1-Math.abs(si(i,t,e)*2-1),s=1-Math.abs(si(i*2.2+3,t*2.2,e*2.2)*2-1);return n*n*.65+s*s*.35},Fp=`
uniform sampler2D wc,wn,gc,gn,rc,rn,ck;uniform samplerCube env;uniform vec3 sd,sc,skyA,gndA,fogC,sunF,acc,accE,lit,wt,gt,lavaC;uniform float fogD,time,lava,ice,sat,terr,L,per;
vec3 tint(vec3 c,vec3 t){float l=dot(c,vec3(.3,.59,.11));return mix(vec3(l),c,sat)*t;}
vec3 hazed(vec3 c,vec3 P){vec3 d=P-cameraPosition;float r=length(d);d/=r;float hgt=exp(-max(P.y-cameraPosition.y,0.)*.006);float f=1.-exp(-r*fogD*mix(.55,1.,hgt));f=clamp(f,0.,1.);float s=max(dot(d,sd),0.);return mix(c,fogC+sunF*(pow(s,5.)*.55+pow(s,40.)*.6),f);}
vec3 bump(vec3 N,vec3 P,vec2 uv,vec3 t,float k){vec3 q0=dFdx(P),q1=dFdy(P);vec2 a=dFdx(uv),b=dFdy(uv);vec3 p1=cross(q1,N),p0=cross(N,q0);vec3 T=p1*a.x+p0*b.x,B=p1*a.y+p0*b.y;float m=max(dot(T,T),dot(B,B));if(m<1e-12)return N;float i=inversesqrt(m);vec2 n=(t.xy*2.-1.)*k;return normalize(T*i*n.x+B*i*n.y+N*sqrt(max(.05,1.-dot(n,n))));}
vec3 shade(vec3 alb,vec3 n,vec3 V,vec3 P,vec2 bk,float occ,float gls){
 float ndl=max(dot(n,sd),0.);float ao=bk.y*mix(.45,1.,occ);vec3 amb=mix(gndA,skyA,n.y*.5+.5)*ao;
 amb+=sc*gndA*.10*(1.-bk.x)*ao; vec3 c=alb*(sc*ndl*bk.x*mix(.6,1.,occ)*.3183+amb);
 if(gls>.0){vec3 R=reflect(-V,n);float F=.04+.96*pow(1.-max(dot(n,V),0.),5.);c+=textureLod(env,R,2.5).rgb*F*gls*ao;c+=sc*pow(max(dot(R,sd),0.),70.)*bk.x*gls*.5;}
 return c;}
`,V_="attribute vec4 dat;attribute vec2 bake;attribute vec2 auv;uniform vec2 waves[3];uniform float L;varying vec4 D;varying vec2 K,Q;varying vec3 N,P;varying float W;";function Op(i,t,e,n){let s=(r,a=1)=>ta(r).multiplyScalar(a);return{wc:{value:e[i.tex[0]+"_c"]},wn:{value:e[i.tex[0]+"_n"]},gc:{value:e[i.tex[1]+"_c"]},gn:{value:e[i.tex[1]+"_n"]},rc:{value:e.rubble_c},rn:{value:e.rubble_n},ck:{value:e.crack},env:{value:t.cube},sd:{value:t.sunDir},sc:{value:s(i.sun,i.sunPow)},skyA:{value:s(i.skyAmb,i.ambK||1)},gndA:{value:s(i.gndAmb,i.ambK||1)},fogC:{value:s(i.fog)},sunF:{value:s(i.sunFog)},acc:{value:ta(i.accent)},accE:{value:s(i.accent,i.eg||1)},lit:{value:ta(i.light)},wt:{value:s(i.wallTint,i.wallK||1)},gt:{value:s(i.gndTint,i.gndK||1)},lavaC:{value:ta("#ff5a12")},fogD:{value:i.fogD},time:{value:0},lava:{value:i.lava||0},ice:{value:i.ice||0},sat:{value:i.sat===void 0?1:i.sat},terr:{value:0},L:{value:n.length},per:{value:Math.round(n.length/48)*48/n.length},hull:{value:ta(i.struct[2])},line:{value:ta("#16130f")},gloss:{value:.3},ships:{value:[...Array(8)].map(()=>new Ae(-999,0,0,0))},shipC:{value:[...Array(8)].map(()=>new zt(1,1,1))},waves:{value:[0,0,0].map(()=>new $t(-9999,0))},pit:{value:new $t(...n.def.pit.map(r=>n.wrap(r)))}}}var kp=`uniform vec3 sd,sc,skyA,gndA,fogC,sunF,wt,gt,lavaC;uniform float fogD,lava;varying vec3 Lt,Fg,Em;varying float F;
void lite(vec3 P,vec3 n,vec2 bk){float ndl=max(dot(n,sd),0.);Lt=sc*ndl*bk.x*.27+(mix(gndA,skyA,n.y*.5+.5)+sc*gndA*.1*(1.-bk.x))*bk.y*.82;vec3 d=P-cameraPosition;float r=length(d);d/=r;F=1.-exp(-r*fogD*mix(.55,1.,exp(-max(P.y-cameraPosition.y,0.)*.006)));Fg=fogC+sunF*pow(max(dot(d,sd),0.),5.)*.6;}`,Bp="uniform float sat;varying vec3 Lt,Fg,Em;varying float F;vec3 tint(vec3 c,vec3 t){return mix(vec3(dot(c,vec3(.3,.59,.11))),c,sat)*t;}",G_=i=>new _e({uniforms:i,vertexShader:`attribute vec4 dat;attribute vec2 bake,auv;uniform float per;${kp}varying vec4 D;varying vec2 U;void main(){D=dat;vec3 p=position;lite(p,normalize(normal),bake);Em=lavaC*lava*(dat.z<.5?.5*exp(-max(dat.w,0.)*.45):1.1*exp(-max(dat.w,0.)*.17));U=dat.z<.5?vec2(dat.y,dat.x*per)/7.:auv/13.;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`precision highp float;uniform sampler2D gc,wc;uniform vec3 gt,wt,acc,accE;uniform float per,L;${Bp}varying vec4 D;varying vec2 U;void main(){vec3 a,e=Em;
   if(D.z<.5){vec3 g=texture2D(gc,U).rgb;a=tint(g,gt)*.95;e*=g*2.;float s=D.x*per,w=D.w,m=step(1.5,w)*step(w,2.1)*step(mod(s,12.),8.5);a=mix(a,acc*.9,m);e+=accE*m*.3;float sf=D.x>L*.5?D.x-L:D.x;if(abs(sf)<4.5)a=mix(vec3(.04),vec3(.85),mod(floor((sf+4.5)/1.5)+floor((D.y+40.)/1.5),2.));}
   else{vec3 c=texture2D(wc,U).rgb,k=texture2D(wc,U*.19+.31).rgb;a=tint(c*k*(1.6/max(k.r+k.g+k.b,.06)*1.1+.6),wt);a=mix(a,tint(c,wt),.45);e*=c*2.2;}
   gl_FragColor=vec4(mix(a*Lt+e,Fg,F),1.);}`}),W_=i=>new _e({uniforms:i,vertexShader:`attribute vec3 inst;${kp}varying vec2 U;void main(){vec4 q=instanceMatrix*vec4(position,1.);vec3 n=normalize(mat3(instanceMatrix)*normal),w=abs(normal),o=position*inst.z/5.5;lite(q.xyz,n,inst.xy);Em=vec3(0.);U=w.x>w.y?(w.x>w.z?o.zy:o.xy):(w.y>w.z?o.xz:o.xy);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`precision highp float;uniform sampler2D wc;uniform vec3 wt;${Bp}varying vec2 U;void main(){gl_FragColor=vec4(mix(tint(texture2D(wc,U).rgb,wt)*Lt,Fg,F),1.);}`}),X_=i=>Ce?G_(i):new _e({uniforms:i,vertexShader:V_+"attribute vec3 up;void main(){D=dat;K=bake;Q=auv;N=normal;vec3 p=position;W=0.;if(dat.z<.5){for(int i=0;i<3;i++){float d=dat.x-waves[i].x;d-=L*floor(d/L+.5);W+=exp(-d*d/90.)*waves[i].y;}p.y+=W*5.;}P=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;varying vec4 D;varying vec2 K,Q;varying vec3 N,P;varying float W;${Fp}uniform vec4 ships[8];uniform vec3 shipC[8];uniform vec2 pit;
  float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float bx(float v,float a,float b,float f){return smoothstep(a-f,a+f,v)-smoothstep(b-f,b+f,v);}
  void main(){vec3 n=normalize(N),V=normalize(cameraPosition-P);vec2 bk=K;vec3 em=vec3(0.),c;float s=D.x*per,x=D.y;float macro=texture2D(gc,P.xz/170.).g;macro=clamp((macro/max(textureLod(gc,vec2(.5),9.).g,.02)-1.)*1.6+.5,0.,1.);
   if(D.z<.5){
    float ed=D.w,fx=fwidth(x),fs=fwidth(s);vec2 uv=vec2(x,s)/7.;vec3 g=texture2D(gc,uv).rgb,g2=texture2D(gc,uv*.23+.37).rgb,gN=texture2D(gn,uv).rgb;vec3 r=texture2D(rc,uv*1.3).rgb,rN=texture2D(rn,uv*1.3).rgb;
    float rag=texture2D(rn,uv*.31).b;float rub=smoothstep(4.6,.4,ed+(rag-.6)*7.+(macro-.5)*3.);
    vec3 a=tint(g*.55+g2*.45,gt);a*=.72+.56*macro;float ln=smoothstep(.5,4.,ed);
    float groove=.5+.5*sin(x*2.1+sin(s*.05)*1.2);a*=1.-.16*ln*groove*groove;
    a=mix(a,tint(r,mix(wt,gt,.5))*1.05,rub);vec3 nt=mix(gN,rN,rub);
    float worn=smoothstep(.25,.62,texture2D(rn,uv*.7+.2).b+macro*.25);
    float mark=bx(ed,1.5,2.0,fx)*bx(mod(s,12.),0.,8.5,fs)*worn;float bend=smoothstep(.0026,.0042,abs(D.z<.5?Q.x:0.));
    float ar=bx(mod(s-ed*.9,16.),0.,5.,fs+fx)*bx(ed,2.6,5.,fx)*step(Q.x*x,0.)*bend*worn;a=mix(a,acc*.9,clamp(mark+ar*.85,0.,1.));em+=accE*mark*.35;
    float occ=nt.b;n=bump(n,P,uv,nt,1.15*(1.-mark*.5));
    if(lava>0.){float cr=texture2D(ck,vec2(x,s)/11.).r;float zone=smoothstep(5.,.2,ed)*smoothstep(.45,.75,macro+rag*.3)+smoothstep(.72,.9,macro)*.5;float hot=smoothstep(.42,.12,cr)*zone;a*=1.-.5*zone;em+=lavaC*hot*(2.6+.9*sin(time*1.3+s*.2+x))+vec3(1.,.55,.12)*pow(hot,4.)*2.5;}
    float pitA=step(pit.x,D.x)*step(D.x,pit.y)*smoothstep(3.6,3.7,x)*smoothstep(1.2,1.5,ed);if(pitA>0.){float q=mod(s+abs(x-9.)*1.4-time*30.,10.);em+=vec3(.25,1.,.62)*pitA*(.06+.5*bx(q,0.,4.,fs+fx));}
    float sf=D.x>L*.5?D.x-L:D.x;if(abs(sf)<4.5){float k=mod(floor((sf+4.5)/1.5)+floor((x+40.)/1.5),2.);a=mix(a,mix(vec3(.03),vec3(.85),k),.8*worn+.1);}
    if(sf<-8.&&sf>-90.){float q=mod(-sf-9.5,9.);float l=bx(abs(abs(x)-5.5),2.1,2.3,fx)*step(q,6.)+bx(q,0.,.24,fs)*step(abs(abs(x)-5.5),2.25);a=mix(a,vec3(.9),clamp(l,0.,1.)*.8*worn);}
    for(int i=0;i<8;i++){float ds=D.x-ships[i].x;ds-=L*floor(ds/L+.5);if(abs(ds)<16.){float dx=x-ships[i].y,hh=ships[i].z;float sh=exp(-(ds*ds*.075+dx*dx*.42)/(1.+hh*.35));bk.x*=1.-.85*sh;bk.y*=1.-.6*sh/(1.+hh*.12);float b=ds+4.6;em+=shipC[i]*ships[i].w*exp(-(b*b*.09+dx*dx*.35))*(.5/(1.+hh*.3));}}
    c=shade(a,n,V,P,bk,occ,.10+ice*.5*(1.-rub));em+=accE*W*1.2;
   }else{
    vec2 uv=Q/13.;vec3 w=texture2D(wc,uv).rgb,w2=texture2D(wc,uv*.19+.31).rgb,wN=texture2D(wn,uv).rgb,wM=texture2D(wn,uv*.19+.31).rgb;
    vec3 nb=bump(n,P,uv*.19,wM,1.1);nb=bump(nb,P,uv,wN,1.25);float occ=wN.b*mix(.6,1.,wM.b);
    vec3 a=tint(w*.6+w2*.4,wt);float band=sin(P.y*.21+macro*3.)*.5+.5;a*=mix(1.,.72+.5*band,terr);a*=.8+.4*macro;
    float led=smoothstep(.62,.86,nb.y*.5+n.y*.5+(wM.b-.6)*.35);vec2 gu=P.xz/8.;vec3 g=tint(texture2D(gc,gu).rgb,gt)*(.85+.3*macro);a=mix(a,g,led);vec3 gN=texture2D(gn,gu).rgb;nb=normalize(mix(nb,normalize(n+vec3(gN.x-.5,0.,gN.y-.5)*.9),led*.8));
    float foot=smoothstep(3.5,0.,D.w+(wM.b-.6)*4.);vec3 r=texture2D(rc,P.xz/5.+P.y*.13).rgb;a=mix(a,tint(r,mix(wt,gt,.5)),foot*.85);
    c=shade(a,nb,V,P,bk,occ,ice*(1.-led)*1.1+.03);
    if(ice>0.){float thin=pow(1.-max(dot(n,V),0.),2.);c+=vec3(.05,.24,.42)*bk.y*(.22+.5*thin)*(1.-led);}
    if(lava>0.){float gw=exp(-max(D.w,0.)*.16)*smoothstep(.4,.75,macro+.15);c+=a*lavaC*gw*1.5;float vein=smoothstep(.2,.05,texture2D(ck,uv*.6).r)*smoothstep(.62,.8,macro)*exp(-D.w*.05);em+=lavaC*vein*2.2;}
   }
   gl_FragColor=vec4(hazed(c+em,P),1.);}`}),q_=i=>Ce?W_(i):new _e({uniforms:i,vertexShader:"attribute vec3 inst;varying vec3 N,P,O,ON;varying vec3 B;void main(){O=position*inst.z;ON=normal;B=inst;vec4 q=instanceMatrix*vec4(position,1.);P=q.xyz;N=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`precision highp float;varying vec3 N,P,O,ON,B;${Fp}void main(){vec3 n=normalize(N),V=normalize(cameraPosition-P);vec3 w=pow(abs(normalize(ON)),vec3(4.));vec2 uv=w.x>w.y?(w.x>w.z?O.zy:O.xy):(w.y>w.z?O.xz:O.xy);uv/=5.5;vec3 a=tint(texture2D(wc,uv).rgb,wt),t=texture2D(wn,uv).rgb;n=bump(n,P,uv,t,1.1);
   float led=smoothstep(.55,.95,n.y);a=mix(a,tint(texture2D(gc,P.xz/6.).rgb,gt),led*.65);vec3 c=shade(a,n,V,P,B.xy,t.b,ice*.9+.04);if(ice>0.)c+=vec3(.05,.24,.42)*B.y*.25;gl_FragColor=vec4(hazed(c,P),1.);}`});function Up(i,t,e=1){let n=new nr(1,i),s=n.attributes.position,r=new Yn;for(let a=0;a<s.count;a++){r.fromBufferAttribute(s,a).normalize();let o=.74+.5*Hs(r.x*1.6+t*9,r.y*1.6,r.z*1.6);for(let l=0;l<7;l++){let c=xi(l,t,1)-.5,h=xi(l,t,2)-.5,f=xi(l,t,3)-.5,u=Math.hypot(c,h,f)||1,p=(r.x*c+r.y*h+r.z*f)/u*o,g=.62+xi(l,t,4)*.2;p>g&&(o*=Yi(1,g/p,.85*e))}o+=(uo(r.x*4+t,r.y*4,r.z*4)-.4)*.09*e,s.setXYZ(a,r.x*o,r.y*o,r.z*o)}return n.computeVertexNormals(),n}function zp(i,t,e){let n=new on,s=i.n,r=2,a=Math.floor(s/r),o={p:[0,0,0],t:[0,0,0],u:[0,0,0],r:[0,0,0]},l=[0,1.6,3.6,6,8.2,9.8,11.2,12.8,14.6,17,20,24,29,36,46,60,80],c=l.length,h=9,f=5,u=7,p=h+2*(f+u+c),g=(a+1)*p,v=new Float32Array(g*3),m=new Float32Array(g*3),x=new Float32Array(g*4),w=new Float32Array(g*2),I=new Float32Array(g*2),A=new Uint8Array((a+1)*2),S=new Yn,T=new Yn,d=(G,X)=>{let pt=G/i.length*6.28318*4,ft=si(Math.cos(pt)*3+X*40,Math.sin(pt)*3,2.5),mt=si(Math.cos(pt)*9+X*11,Math.sin(pt)*9,7.5);return t.wallH*(i.def.wall||1)*(.42+.85*ft+.3*(mt-.5))},y=G=>{let X=0;for(let pt=-36;pt<=36;pt+=6){let ft=i.k[(G+pt+s)%s];Math.abs(ft)>Math.abs(X)&&(X=ft)}return X},_=(G,X,pt,ft,mt,C,M,F,it,K,ot,ct)=>{let q=X*p+G;v[q*3]=pt,v[q*3+1]=ft,v[q*3+2]=mt,m[q*3+1]=1,x[q*4]=C,x[q*4+1]=M,x[q*4+2]=F,x[q*4+3]=it,w[q*2]=K,w[q*2+1]=ot};for(let G=0;G<=a;G++){let X=G*r%(a*r),pt=X*i.ds,ft=G===a?i.length:pt,mt=i.w[X],C=i.k[X];i.frame(pt,o),T.set(o.r[0],0,o.r[2]).normalize();let M=i.ext,F=[M[0].cw[X]>.05,M[1].cw[X]>.05];A[G*2]=F[0],A[G*2+1]=F[1];let it=-mt-(F[0]&&M[0].gap[X]<2?M[0].gap[X]+M[0].cw[X]:0),K=mt+(F[1]&&M[1].gap[X]<2?M[1].gap[X]+M[1].cw[X]:0);for(let ot=0;ot<h;ot++){let ct=ot/(h-1)*2-1,q=Math.sign(ct)*Math.abs(ct)**.8*mt;i.point(pt,q,0,S);let j=(si(S.x/5,1,S.z/5)-.5)*.18;_(ot,G,S.x,S.y+j-.05,S.z,ft,q,0,Math.min(q-it,K-q),C,0)}for(let ot of[0,1]){let ct=ot?1:-1,q=h+ot*(f+u+c),j=M[ot],ut=j.gap[X],wt=j.cw[X],E=mt,N=mt+ut,Z=N+wt,z=ut>=2;for(let ye=0;ye<f;ye++){let Ne=N+ye/(f-1)*wt;i.point(pt,ct*Ne,0,S),_(q+ye,G,S.x,S.y-.05+(si(S.x/5,1,S.z/5)-.5)*.18,S.z,ft,ct*Ne,0,z?Math.min(Ne-N,Z-Ne):Z-Ne,C,0)}let et=Math.min(ut*2.1,40)*(.7+.6*si(ft/45,ot*7,3)),J=0;for(let ye=0;ye<u;ye++){let Ne=ye/(u-1),oi=Yi(E,N,Ne),bn=Math.min(1,Math.sin(Ne*Math.PI)*1.9)**.75;i.point(pt,ct*oi,0,S);let ts=S.y,li=z?et*bn:0,ci=z?zs(2,14,ut)*(ye>0&&ye<u-1?1:0):0,Ys=(uo(S.x/16,(ts+li)/16,S.z/16)-.45)*5*ci;S.addScaledVector(T,ct*Ys),li*=1+(Hs(S.x/12,li/12,S.z/12)-.5)*.7*ci,J+=ye?Math.hypot((N-E)/(u-1),li-x[(G*p+q+f+ye-1)*4+3]):0,_(q+f+ye,G,S.x,ts+li-.05,S.z,ft,ct*oi,1,li,ft,J)}let xt=y(X)*ct,Q=xt>0?Math.max(14,.82/xt-Z):999,Pt=d(pt,ot),Ct=l[c-1],_t=Math.min(1,Q/Ct);J=0;let Jt=0,Ge=0;for(let ye=0;ye<c;ye++){let Ne=l[ye],oi=Ne<=10?Ne*Math.min(1,Q/30):Yi(10*Math.min(1,Q/30),Q>=Ct?Ct:Q,(Ne-10)/(Ct-10)),bn=Ne<7?Ne*Ne*.085:Yi(4.2,Pt,Bc((Ne-7)/22,0,1)**.85);Ne>29&&(bn=Pt+(Ne-29)*.12),i.point(pt,ct*Z,0,S);let ts=S.y;if(S.addScaledVector(T,ct*oi),ye){let li=zs(1,9,Ne),ci=Hs(S.x/26,(ts+bn)/34,S.z/26)-.5,Ys=uo(S.x/9,(ts+bn)/13,S.z/9)-.42,To=(ci*15+Ys*4.2)*li*Math.min(1,Q/60);if(S.addScaledVector(T,ct*Math.max(To,-oi*.45)),bn+=li*(si(S.x/18,4,S.z/18)-.5)*(Ne>26?14:5)+(Ne<7?(si(S.x/2.4,0,S.z/2.4)-.3)*.9:0),t.terrace&&Ne>9&&Ne<30){let _s=bn/11,Eo=_s-Math.floor(_s);bn=(Math.floor(_s)+zs(.25,.95,Eo))*11}bn=Math.max(bn,Jt-3)}J+=Math.hypot(oi-Ge,bn-Jt),Ge=oi,Jt=bn,_(q+f+u+ye,G,S.x,ts+bn-.05,S.z,ft,ct*(Z+oi),1,bn,ft,J)}}}let b=1e9,R=-1e9,L=1e9,D=-1e9;for(let G=0;G<g;G++)b=Math.min(b,v[G*3]),R=Math.max(R,v[G*3]),L=Math.min(L,v[G*3+2]),D=Math.max(D,v[G*3+2]);let O=6;b-=60,L-=60;let k=Math.ceil((R+60-b)/O),B=Math.ceil((D+60-L)/O),U=new Float32Array(k*B).fill(-1e4);for(let G=0;G<=a;G++)for(let X=0;X<p;X++){let pt=G*p+X,ft=Math.floor((v[pt*3]-b)/O),mt=Math.floor((v[pt*3+2]-L)/O),C=v[pt*3+1],M=mt*k+ft;if(C>U[M]&&(U[M]=C),x[pt*4+2]>.5&&x[pt*4+3]>12)for(let F of[M+1,M-1,M+k,M-k])C-3>U[F]&&(U[F]=C-3)}let Y=(G,X)=>{let pt=(G-b)/O-.5,ft=(X-L)/O-.5,mt=Math.floor(pt),C=Math.floor(ft);if(mt<0||C<0||mt>=k-1||C>=B-1)return-1e4;let M=pt-mt,F=ft-C,it=C*k+mt;return Yi(Yi(U[it],U[it+1],M),Yi(U[it+k],U[it+k+1],M),F)},V=e.sd.value,rt=Math.hypot(V.x,V.z),dt=V.x/rt,bt=V.z/rt,Lt=V.y/rt,ht=[0,1,2,3,4,5].map(G=>[Math.cos(G*1.0472+.3),Math.sin(G*1.0472+.3)]),yt=(G,X,pt)=>{let ft=1;for(let C=11;C<420;C+=C<60?7:16){let M=Y(G+dt*C,pt+bt*C);if(M>-5e3){let F=X+1+Lt*C-M;if(ft=Math.min(ft,F/(C*.07+1)+.5),ft<=0)break}}let mt=0;for(let[C,M]of ht){let F=0;for(let it of[12,22,38,65]){let K=Y(G+C*it,pt+M*it);K>-5e3&&(F=Math.max(F,(K-X-1)/it))}mt+=1-F/Math.sqrt(1+F*F)}return[Bc(ft,0,1),Bc(mt/6*1.25+.06,.1,1)]},At=[];{let G=-1;for(let X=0;X<=s;X++){let pt=X<s&&i.tun[X]>.5;pt&&G<0&&(G=X),!pt&&G>=0&&(At.push({a:G*i.ds+8,b:X*i.ds-8,hw:ft=>i.scalar(i.w,ft),xc:()=>0,H:12.5,x:0}),G=-1)}}for(let G of i.splits)if(G.tun){let X=i.ext[G.side];At.push({a:G.tun[0],b:G.tun[1],hw:pt=>i.scalar(X.cw,pt)/2,xc:pt=>G.sg*(i.scalar(i.w,pt)+i.scalar(X.gap,pt)+i.scalar(X.cw,pt)/2),H:9,x:G.sg,lane:1})}let kt=(G,X)=>{let pt=1;for(let ft of At){if(ft.lane?i.inLane(G,X)!==ft.x:i.inLane(G,X))continue;let mt=Math.min(G-ft.a,ft.b-G);mt>-6&&(pt=Math.min(pt,1-zs(-6,20,mt)))}return pt};for(let G=0;G<g;G++){let X=yt(v[G*3],v[G*3+1],v[G*3+2]),pt=x[G*4+2]<.5||x[G*4+3]<9?kt(x[G*4],x[G*4+1]):1;I[G*2]=X[0]*pt,I[G*2+1]=Yi(.46,X[1],pt)}for(let G=0;G<p;G++){let X=G,pt=a*p+G;I[pt*2]=I[X*2],I[pt*2+1]=I[X*2+1]}i.sunAt=new Float32Array(a+1);for(let G=0;G<=a;G++)i.sunAt[G]=I[(G*p+(h>>1))*2];i.sunStep=r,i.cave=kt;let Mt={position:new le(v,3),up:new le(m,3),dat:new le(x,4),auv:new le(w,2),bake:new le(I,2)},Gt=Ce?3:1,Re=(G,X)=>{let pt=Math.min(Gt,a-G)*p,ft=(mt,C,M)=>{let F=Ce&&(C-1)%2===0?2:1;for(let it=mt;it<mt+C-1;it+=F){let K=G*p+it,ot=K+F,ct=K+pt,q=ct+F;M?X.push(K,ct,ot,ot,ct,q):X.push(K,ot,ct,ot,q,ct)}};ft(0,h,!1);for(let mt of[0,1]){let C=h+mt*(f+u+c),M=!mt,F=Math.min(a,G+Gt);if(A[G*2+mt]||A[F*2+mt]){ft(C,f,M);let it=i.ext[mt].gap[G*r%s],K=i.ext[mt].gap[F*r%s];(it>.01||K>.01)&&ft(C+f,u,M)}ft(C+f+u,c,M)}},Ht=[];for(let G=0;G<a;G+=Gt)Re(G,Ht);let re=new ve;re.setAttribute("position",Mt.position),re.setIndex(Ht),re.computeVertexNormals(),Mt.normal=re.attributes.normal;{let G=Mt.normal.array;for(let X=0;X<p;X++){let pt=X*3,ft=(a*p+X)*3,mt=G[pt]+G[ft],C=G[pt+1]+G[ft+1],M=G[pt+2]+G[ft+2],F=Math.hypot(mt,C,M)||1;for(let it of[pt,ft])G[it]=mt/F,G[it+1]=C/F,G[it+2]=M/F}}let ae=X_(e),Wt=Ce?42:40;for(let G=0;G<a;G+=Wt){let X=[];for(let M=G;M<Math.min(a,G+Wt);M+=Gt)Re(M,X);let pt=new ve;for(let M in Mt)pt.setAttribute(M,Mt[M]);pt.setIndex(X);let ft=new fi,mt=new Yn;for(let M of X)ft.expandByPoint(mt.fromArray(v,M*3));pt.boundingSphere=ft.getBoundingSphere(new di),pt.boundingSphere.radius+=6;let C=new Te(pt,ae);C.userData.far=1,n.add(C)}let Ee=(G,X,pt,ft,mt)=>{let C=[],M=[],F=[],it=[],K=[];for(let q=0;q<G;q++)for(let j=0;j<X;j++){let ut=pt(q,j);C.push(ut.p.x,ut.p.y,ut.p.z),M.push(ut.s,ut.x||0,1,ut.h),F.push(ut.u,ut.v),it.push(ut.l[0],ut.l[1])}for(let q=0;q<G-1;q++)for(let j=0;j<X-1;j++){let ut=q*X+j,wt=ut+1,E=ut+X,N=E+1;ft?K.push(ut,E,wt,wt,E,N):K.push(ut,wt,E,wt,N,E)}let ot=new ve;ot.setAttribute("position",new jt(C,3)),ot.setAttribute("dat",new jt(M,4)),ot.setAttribute("auv",new jt(F,2)),ot.setAttribute("bake",new jt(it,2)),ot.setAttribute("up",new jt(new Float32Array(C.length),3)),ot.setIndex(K),ot.computeVertexNormals(),ot.computeBoundingSphere();let ct=new Te(ot,ae);return n.add(ct),ct},Pe=[];for(let G of At){let X=Math.ceil((G.b-G.a)/4)+1,pt=19,ft=G.lane?1.2:2,mt=(F,it,K,ot)=>{let ct=G.hw(F)+ft,q=-Math.cos(it)*ct*K,j=Math.sin(it)**.8*G.H*K-.6;return i.frame(F,o),i.point(F,G.xc(F),0,ot),ot.x+=o.r[0]*q,ot.y+=j,ot.z+=o.r[2]*q,q};Ee(X,pt,(F,it)=>{let K=Math.min(G.a+F*4,G.b),ot=Math.PI*it/(pt-1),ct=new Yn;mt(K,ot,1,ct);let q=1+.17*uo(ct.x/7,ct.y/7,ct.z/7)+.1*Hs(ct.x/14,ct.y/14,ct.z/14)*(it&&it<pt-1?1:0);mt(K,ot,q,ct);let j=Math.min(K-G.a,G.b-K),ut=1-zs(0,26,j),wt=Math.exp(-(((K-G.a)%28-14)**2)/60);return{p:ct,s:K,h:40,u:K,v:ot*(G.H+6),l:[0,.2+.4*ut*ut+.3*wt]}},!0);for(let F=G.a+14;F<G.b-6;F+=28)Pe.push([F,G]);for(let F of[0,1]){let it=F?G.b:G.a,K=F?-1:1,ot=8,ct=G.lane?17:40;i.frame(it,o);let q=new Yn(o.t[0],0,o.t[2]).normalize().multiplyScalar(K),j=new Yn;i.point(it,G.xc(it),2,j),Ee(ot,pt,(ut,wt)=>{let E=Math.PI*wt/(pt-1),N=new Yn,Z=ut/(ot-1);mt(it,E,1.06,N);let z=N.clone().sub(j);z.y=Math.max(z.y,-1),z.normalize(),N.addScaledVector(z,Z*Z*ct*.6+Z*ct*.4);let et=ut?(uo(N.x/9,N.y/9,N.z/9)-.35)*5.5+Hs(N.x/20,N.y/20,N.z/20)*5-2:0;N.addScaledVector(q,Z*7-et-(ut?.6:0));let J=yt(N.x-q.x*9,N.y,N.z-q.z*9);return{p:N,s:it,h:20+Z*20,u:Math.cos(E)*(12+Z*ct),v:Math.sin(E)*(12+Z*ct),l:[J[0],Math.max(.3,J[1])]}},!!F)}let C=13,M=G.lane?16:52;Ee(X,C,(F,it)=>{let K=Math.min(G.a+F*4,G.b),ot=it/(C-1)*2-1,ct=new Yn;i.frame(K,o),i.point(K,G.xc(K),0,ct),ct.x+=o.r[0]*ot*(G.hw(K)+M),ct.z+=o.r[2]*ot*(G.hw(K)+M);let q=G.H+(G.lane?5:16)+(G.lane?4:14)*(1-ot*ot)+Hs(ct.x/22,3,ct.z/22)*(G.lane?5:16);ct.y+=q;let j=yt(ct.x,ct.y+4,ct.z);return{p:ct,s:K,h:q,u:K,v:ot*M,l:[Math.max(j[0],.2),Math.max(j[1],.5)]}},!1)}let un=23,Zt=()=>(un=un*16807%2147483647)/2147483647;for(let G=i.def.arches===!1?1e9:380;G<i.length-260;G+=300+Zt()*260){if(i.ext[0].cw[Math.floor(G/i.ds)]>0||i.ext[1].cw[Math.floor(G/i.ds)]>0||At.some(ot=>G>ot.a-70&&G<ot.b+70))continue;let X=i.scalar(i.w,G),pt=X+13+Zt()*5,ft=19+Zt()*13,mt=2.6+Zt()*2.6,C=(Zt()-.5)*26,M=Zt()*50;i.frame(G,o);let F=new Yn,it=new Yn(o.t[0],0,o.t[2]).normalize(),K=new Yn(o.r[0],0,o.r[2]).normalize();i.point(G,0,0,F),Ee(22,11,(ot,ct)=>{let q=Math.PI*(ot/21),j=ct/10*Math.PI*2,ut=F.clone(),wt=mt*(1+1.7*Math.abs(Math.cos(q))**3),E=-Math.cos(q),N=Math.sin(q),Z=wt*(.75+.7*Hs(ot*.55+M,Math.cos(j)*1.2,Math.sin(j)*1.2));ut.addScaledVector(K,E*pt+E*Math.cos(j)*Z),ut.y+=N**.85*ft-3+N*Math.cos(j)*Z,ut.addScaledVector(it,Math.sin(j)*Z*1.25+Math.cos(q)*C);let z=yt(ut.x,ut.y+2,ut.z);return{p:ut,s:G,h:20,u:ot*3,v:ct/10*mt*6,l:[Math.max(z[0],.15),Math.max(.4,z[1])]}},!0)}{let G=Ce?52:26,X=900,pt=Math.ceil((R-b+X*2)/G),ft=Math.ceil((D-L+X*2)/G),mt=[];for(let C=0;C<s;C+=16)mt.push([i.P[C*3],i.P[C*3+1],i.P[C*3+2]]);Ee(ft,pt,(C,M)=>{let F=b-X+M*G,it=L-X+C*G,K=1e9;for(let q=-4;q<=4;q++)for(let j=-4;j<=4;j++){let ut=Y(F+q*6.2,it+j*6.2);ut>-5e3&&(K=Math.min(K,ut))}let ot;if(K<1e8)ot=K-5;else{let q=1e12,j=0;for(let E of mt){let N=(E[0]-F)**2+(E[2]-it)**2;N<q&&(q=N,j=E[1])}q=Math.sqrt(q);let ut=Hs(F/190,2,it/190),wt=zs(.52,.6,ut)*70+zs(.6,.68,ut)*50;ot=j+t.wallH*.95+(si(F/60,5,it/60)-.5)*20+wt*zs(120,420,q)}let ct=K<1e8?[.6,.7]:yt(F,ot+3,it);return{p:new Yn(F,ot,it),s:0,h:60,u:F,v:it,l:[Math.max(ct[0],.3),Math.max(ct[1],.7)]}},!0)}let Je=q_(e),Ve=(G,X)=>{let pt=new Fn(G,Je,X.length),ft=new Float32Array(X.length*3),mt=new te,C=new En;return X.forEach((M,F)=>{C.setFromEuler(new Un(M.a*2,M.a*7,M.a*4)),pt.setMatrixAt(F,mt.compose(M.p,C,new Yn(M.r,M.r*M.f,M.r))),ft.set([M.l[0],M.l[1],M.r],F*3)}),G.setAttribute("inst",new Ai(ft,3)),pt.frustumCulled=!1,n.add(pt),pt},Qe=(G,X)=>{let pt=i.scalar(i.w,G),ft=i.ext[X>0?1:0];return pt+i.scalar(ft.gap,G)+i.scalar(ft.cw,G)},tn=[[],[],[]],sn=(G,X)=>(i.point(G,X,0,S),S.clone());for(let G of i.rocks||[]){let X=sn(G.s,G.x),pt=yt(X.x,X.y+1,X.z),ft=kt(G.s,G.x);X.y+=G.r*.35,tn[tn[0].length%3].push({p:X,r:G.r*1.18,f:.95,a:G.s%7,l:[pt[0]*ft,Yi(.3,pt[1],ft)]})}let W=Math.round(t.rocks*(Ce?.35:e.quality?1:.6));for(let G=0;G<W;G++){let X=Zt()*i.length,pt=Zt()<.5?-1:1;if(At.some(F=>X>F.a-8&&X<F.b+8))continue;let ft=1+Zt()**2.6*7,mt=ft*.95+.6+Zt()*5,C=sn(X,pt*Qe(X,pt));i.frame(X,o),C.x+=o.r[0]*pt*mt,C.z+=o.r[2]*pt*mt;let M=yt(C.x,C.y+ft,C.z);C.y+=Math.min(mt,7)**2*.085+ft*.25,tn[ft>3.4?0:1+G%2].push({p:C,r:ft,f:.7+Zt()*.4,a:Zt()*6,l:M})}tn.forEach((G,X)=>Ve(Up(Ce?1:X?2:4,X+1),G));let De=[],he=Ce?1:Math.round(1700*(e.quality?1:.5));for(let G=0;G<he;G++){let X=Zt()*i.length,pt=Zt()<.5?-1:1,ft=Qe(X,pt),mt=pt*(ft-Zt()**2.2*ft*.9+1.6),C=Math.abs(mt)>ft-2?.2+Zt()**2*.8:.08+Zt()**3*.24,M=sn(X,mt),F=yt(M.x,M.y+.5,M.z),it=kt(X,mt);M.y+=C*.2,De.push({p:M,r:C,f:.6+Zt()*.4,a:Zt()*6,l:[F[0]*it,Yi(.2,F[1],it)]})}return Ve(Up(1,9,.6),De),{group:n,light:yt,lamps:Pe,tubes:At,cave:kt,edges:Qe}}ho();fs();fs();function Vp(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Hp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][u]);let g=Hp(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Hp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?On:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new le(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,p=h.count;u<p;u++)for(let g=0;g<e;g++){let v=h.getComponent(u,g);o.setComponent(u+f,g,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var $_=new Float64Array(1),xw=new Int32Array($_.buffer);function Gp(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let S=0;S<r;S++)a[3*S+0]=s.getX(S),a[3*S+1]=s.getY(S),a[3*S+2]=s.getZ(S)}let o=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let S=0;S<c;S++){let T=9*S,d=a[T+0],y=a[T+1],_=a[T+2],b=a[T+3],R=a[T+4],L=a[T+5],D=a[T+6],O=a[T+7],k=a[T+8],B=D-b,U=O-R,Y=k-L,V=d-b,rt=y-R,dt=_-L,bt=U*dt-Y*rt,Lt=Y*V-B*dt,ht=B*rt-U*V,yt=1/(Math.sqrt(bt*bt+Lt*Lt+ht*ht)||1);h[3*S+0]=bt*yt,h[3*S+1]=Lt*yt,h[3*S+2]=ht*yt}let f=new Int32Array(r),u=new Float64Array(r*3),p=1;for(;p<r*2;)p<<=1;let g=p-1,v=new Int32Array(p),m=0;for(let S=0;S<r;S++){let T=3*S,d=Math.trunc(a[T+0]*l),y=Math.trunc(a[T+1]*l),_=Math.trunc(a[T+2]*l),b=(Math.imul(d,73856093)^Math.imul(y,19349663)^Math.imul(_,83492791))&g;for(;;){let R=v[b];if(R===0){let D=3*m;u[D+0]=d,u[D+1]=y,u[D+2]=_,v[b]=m+1,f[S]=m++;break}let L=3*(R-1);if(u[L+0]===d&&u[L+1]===y&&u[L+2]===_){f[S]=R-1;break}b=b+1&g}}let x=new Int32Array(m+1);for(let S=0;S<r;S++)x[f[S]+1]++;for(let S=0;S<m;S++)x[S+1]+=x[S];let w=new Int32Array(r),I=x.slice(0,m);for(let S=0;S<c;S++){let T=3*S;w[I[f[T+0]]++]=S,w[I[f[T+1]]++]=S,w[I[f[T+2]]++]=S}let A=new Float32Array(r*3);for(let S=0;S<c;S++){let T=3*S,d=h[T+0],y=h[T+1],_=h[T+2];for(let b=0;b<3;b++){let R=T+b,L=f[R],D=0,O=0,k=0;for(let U=x[L],Y=x[L+1];U<Y;U++){let V=3*w[U],rt=h[V+0],dt=h[V+1],bt=h[V+2];d*rt+y*dt+_*bt>o&&(D+=rt,O+=dt,k+=bt)}let B=1/(Math.sqrt(D*D+O*O+k*k)||1);A[3*R+0]=D*B,A[3*R+1]=O*B,A[3*R+2]=k*B}}return n.setAttribute("normal",new le(A,3,!1)),n}var Xp=i=>.5+i/6.4,qp=i=>.5-i/10.5,ea=[.02,.02],ds=[.98,.02],Zn=[.02,.98];function $p(i,t,e){let n=new ve;n.setAttribute("position",new jt(i,3)),n.setIndex(t),n=n.toNonIndexed(),n=Gp(n,.72);let s=n.attributes.position,r=new Float32Array(s.count*2);for(let a=0;a<s.count;a++)e?(r[a*2]=e[0],r[a*2+1]=e[1]):(r[a*2]=Xp(s.getX(a)),r[a*2+1]=qp(s.getZ(a)));return n.setAttribute("uv",new le(r,2)),n}function Be(i,t,e=22){let n=[],s=[];i.forEach(([r,a,o,l,c=0,h=0,f=2.4])=>{for(let u=0;u<e;u++){let p=u/e*Math.PI*2,g=Math.cos(p),v=Math.sin(p),m=2/f;n.push(h+Math.sign(g)*Math.abs(g)**m*a,c+Math.sign(v)*Math.abs(v)**m*(v>0?o:l),r)}});for(let r=0;r<i.length-1;r++)for(let a=0;a<e;a++){let o=r*e+a,l=r*e+(a+1)%e,c=o+e,h=l+e;s.push(o,l,c,l,h,c)}for(let[r,a]of[[0,1],[i.length-1,0]]){let o=n.length/3,l=i[r];n.push(l[5]||0,l[4]||0,l[0]);for(let c=0;c<e;c++){let h=r*e+c,f=r*e+(c+1)%e;s.push(...a?[o,f,h]:[o,h,f])}}return $p(n,s,t)}function Fe(i,t,e,n,s=.35){let r=[],a=new $(...t).normalize();for(let c of[1,-1])i.forEach((h,f)=>{let u=e*c*(f===1||f===2?s:1)*(f<2?.35:1);r.push(h[0]+a.x*u,h[1]+a.y*u,h[2]+a.z*u)});let o=[0,1,2,0,2,3,4,6,5,4,7,6];for(let c=0;c<4;c++){let h=(c+1)%4;o.push(c,c+4,h,h,c+4,h+4)}let l=c=>new $(r[c*3],r[c*3+1],r[c*3+2]);if(l(1).sub(l(0)).cross(l(2).sub(l(0))).dot(a)<0)for(let c=0;c<o.length;c+=3)[o[c+1],o[c+2]]=[o[c+2],o[c+1]];return $p(r,o,n)}var ce=i=>[1,-1].map(i),vi=(i,t,e,n)=>Be([[e-1,n*.9,n*.9,n*.9,t,i,2],[e-.35,n*1.12,n*1.12,n*1.12,t,i,2],[e+.25,n,n,n,t,i,2],[e+.2,n*.74,n*.74,n*.74,t,i,2],[e-.4,n*.6,n*.6,n*.6,t,i,2]],ea,18),Y_={kestrel:()=>({parts:[Be([[-4.3,.06,.05,.05,-.1],[-3.4,.24,.16,.12,-.06],[-1.9,.46,.36,.2,0],[-.3,.66,.62,.28,.02],[1.2,.74,.66,.32,.04],[2.7,.58,.46,.3,.06],[3.1,.5,.36,.26,.06]]),Be([[-1.75,.1,.05,.1,.36],[-1,.3,.24,.2,.42],[-.1,.34,.33,.2,.48],[.9,.16,.2,.2,.56]],ds,16),...ce(i=>Be([[-2.7,.05,.04,.04,-.22,i*1.95],[-1.6,.24,.16,.16,-.18,i*1.9],[.4,.36,.3,.24,-.1,i*1.72],[2.3,.34,.3,.24,-.06,i*1.62],[2.9,.24,.2,.18,-.06,i*1.6]])),...ce(i=>Fe([[i*.5,.06,-.6],[i*1.7,-.12,.1],[i*1.6,-.08,2.1],[i*.55,.06,2.3]],[0,1,0],.11,null,.8)),...ce(i=>Fe([[i*1.62,.1,1.2],[i*2.02,1.12,2.5],[i*2.08,1.14,3.2],[i*1.62,.1,2.7]],[1,-.4*i,0],.07)),Fe([[-2.02,1.06,2.55],[2.02,1.06,2.55],[2.05,1.12,3.1],[-2.05,1.12,3.1]],[0,1,0],.045,Zn,1),...ce(i=>vi(i*1.62,-.06,3,.24)),vi(0,.08,3.2,.36)],eng:[[0,.08,3.4,.34],[1.62,-.06,3.2,.21],[-1.62,-.06,3.2,.21]]}),oortworks:()=>({parts:[Be([[-5,.04,.04,.04,-.08],[-3.6,.2,.16,.12,-.05],[-1.4,.42,.34,.22,0],[.8,.6,.56,.3,.04],[2.4,.7,.62,.36,.06],[3.2,.56,.48,.34,.08]]),Be([[-.6,.08,.05,.1,.36],[.2,.27,.27,.2,.42],[1.1,.28,.32,.2,.5],[2.1,.12,.16,.2,.58]],ds,16),...ce(i=>Fe([[i*.35,0,-1.7],[i*2.35,-.3,1.75],[i*2.4,-.28,2.6],[i*.5,.02,2.7]],[0,1,0],.15,null,.4)),...ce(i=>Be([[.5,.05,.05,.05,-.28,i*2.42],[1.4,.17,.14,.26,-.26,i*2.42],[2.6,.17,.18,.28,-.24,i*2.42],[3.1,.08,.1,.12,-.22,i*2.42]],Zn,14)),Fe([[0,.5,1],[0,1.75,2.75],[0,1.78,3.45],[0,.5,3.1]],[1,0,0],.1),...ce(i=>Fe([[i*.02,1.62,2.7],[i*.95,1.5,3],[i*.95,1.52,3.4],[i*.02,1.66,3.4]],[0,1,0],.05,Zn)),...ce(i=>vi(i*.42,.06,3.3,.33))],eng:[[.42,.06,3.5,.3],[-.42,.06,3.5,.3]]}),mamba:()=>({parts:[...ce(i=>Be([[-3.9,.05,.04,.04,-.2,i*.86],[-2.7,.24,.15,.13,-.16,i*.92],[-.8,.4,.3,.22,-.08,i*1.02],[1.2,.5,.42,.3,-.02,i*1.06],[2.4,.42,.36,.28,0,i*1.02],[2.8,.34,.28,.24,0,i*1]])),Be([[-1.3,.2,.06,.08,.02],[-.3,.62,.34,.2,.06],[1.2,.72,.52,.26,.08],[2.5,.5,.36,.2,.08]]),Be([[-.75,.12,.05,.1,.22],[0,.36,.3,.2,.3],[.8,.36,.34,.2,.42],[1.7,.16,.16,.2,.46]],ds,16),...ce(i=>Fe([[i*1.3,-.02,-.4],[i*2.3,-.36,1.2],[i*2.35,-.36,1.9],[i*1.35,0,2]],[.2*i,1,0],.1)),...ce(i=>Fe([[i*1,.32,1.1],[i*1.32,1.05,2.4],[i*1.36,1.05,3],[i*1,.3,2.6]],[1,-.3*i,0],.07,Zn)),Fe([[-.9,-.12,-2],[.9,-.12,-2],[.95,-.12,-1.6],[-.95,-.12,-1.6]],[0,1,0],.05,Zn,1),...ce(i=>vi(i*1.02,.02,2.9,.3))],eng:[[1.02,.02,3.1,.28],[-1.02,.02,3.1,.28]]}),taiga:()=>({parts:[Be([[-3.7,.42,.06,.06,-.16,0,4],[-2.6,.72,.24,.18,-.1,0,3.6],[-.8,.9,.5,.3,-.02,0,3.4],[1.4,1,.68,.38,.02,0,3.4],[2.8,.86,.56,.36,.04,0,3.4],[3.1,.76,.46,.3,.04,0,3.4]]),Be([[-1.7,.2,.05,.1,.3,0,3],[-.9,.44,.28,.2,.36,0,3],[.1,.42,.32,.2,.46,0,3],[.9,.24,.16,.2,.56,0,3]],ds,16),...ce(i=>Be([[-2,.34,.12,.14,-.2,i*1.72,4],[-1.2,.52,.34,.26,-.14,i*1.76,4],[1.6,.56,.44,.3,-.08,i*1.72,4],[2.6,.46,.36,.28,-.06,i*1.66,4]])),...ce(i=>Fe([[i*.6,.1,-1],[i*1.6,0,-.6],[i*1.6,0,2],[i*.6,.1,2.2]],[0,1,0],.16,ea,1)),...ce(i=>Fe([[i*1.72,.25,1.1],[i*1.8,.95,1.9],[i*1.8,.95,3.1],[i*1.72,.25,2.5]],[1,0,0],.09)),Fe([[-1.85,.9,2.1],[1.85,.9,2.1],[1.85,1.02,3.1],[-1.85,1.02,3.1]],[0,1,0],.07,Zn,1),...ce(i=>vi(i*1.7,-.06,2.8,.34)),...ce(i=>vi(i*.42,.1,3.1,.3))],eng:[[1.7,-.06,3,.31],[-1.7,-.06,3,.31],[.42,.1,3.3,.27],[-.42,.1,3.3,.27]]})},Z_=[()=>({parts:[Be([[-4.3,.06,.05,.05,-.1],[-3.4,.24,.16,.12,-.06],[-1.9,.46,.36,.2,0],[-.3,.66,.62,.28,.02],[1.2,.74,.66,.32,.04],[2.7,.58,.46,.3,.06],[3.1,.5,.36,.26,.06]]),Be([[-1.75,.1,.05,.1,.36],[-1,.3,.24,.2,.42],[-.1,.34,.33,.2,.48],[.9,.16,.2,.2,.56]],ds,16),vi(0,.08,3.2,.36)],eng:[[0,.08,3.4,.34]],top:.6}),()=>({parts:[Be([[-5,.04,.04,.04,-.08],[-3.6,.2,.16,.12,-.05],[-1.4,.42,.34,.22,0],[.8,.6,.56,.3,.04],[2.4,.7,.62,.36,.06],[3.2,.56,.48,.34,.08]]),Be([[-.6,.08,.05,.1,.36],[.2,.27,.27,.2,.42],[1.1,.28,.32,.2,.5],[2.1,.12,.16,.2,.58]],ds,16),...ce(i=>vi(i*.42,.06,3.3,.33))],eng:[[.42,.06,3.5,.3],[-.42,.06,3.5,.3]],top:.6}),()=>({parts:[...ce(i=>Be([[-3.9,.05,.04,.04,-.2,i*.86],[-2.7,.24,.15,.13,-.16,i*.92],[-.8,.4,.3,.22,-.08,i*1.02],[1.2,.5,.42,.3,-.02,i*1.06],[2.4,.42,.36,.28,0,i*1.02],[2.8,.34,.28,.24,0,i*1]])),Be([[-1.3,.2,.06,.08,.02],[-.3,.62,.34,.2,.06],[1.2,.72,.52,.26,.08],[2.5,.5,.36,.2,.08]]),Be([[-.75,.12,.05,.1,.22],[0,.36,.3,.2,.3],[.8,.36,.34,.2,.42],[1.7,.16,.16,.2,.46]],ds,16),Fe([[-.9,-.12,-2],[.9,-.12,-2],[.95,-.12,-1.6],[-.95,-.12,-1.6]],[0,1,0],.05,Zn,1),...ce(i=>vi(i*1.02,.02,2.9,.3))],eng:[[1.02,.02,3.1,.28],[-1.02,.02,3.1,.28]],top:.42}),()=>({parts:[Be([[-3.7,.42,.06,.06,-.16,0,4],[-2.6,.72,.24,.18,-.1,0,3.6],[-.8,.9,.5,.3,-.02,0,3.4],[1.4,1,.68,.38,.02,0,3.4],[2.8,.86,.56,.36,.04,0,3.4],[3.1,.76,.46,.3,.04,0,3.4]]),Be([[-1.7,.2,.05,.1,.3,0,3],[-.9,.44,.28,.2,.36,0,3],[.1,.42,.32,.2,.46,0,3],[.9,.24,.16,.2,.56,0,3]],ds,16),...ce(i=>vi(i*.42,.1,3.1,.3))],eng:[[.42,.1,3.3,.27],[-.42,.1,3.3,.27]],top:.62})],J_=[()=>({parts:[],eng:[]}),()=>({parts:[...ce(i=>Be([[-2.7,.05,.04,.04,-.22,i*2],[-1.6,.24,.16,.16,-.18,i*1.98],[.4,.36,.3,.24,-.1,i*1.9],[2.3,.34,.3,.24,-.06,i*1.84],[2.9,.24,.2,.18,-.06,i*1.82]])),...ce(i=>Fe([[i*.5,.06,-.6],[i*1.9,-.12,.1],[i*1.8,-.08,2.1],[i*.55,.06,2.3]],[0,1,0],.11,null,.8)),...ce(i=>vi(i*1.84,-.06,3,.24))],eng:[[1.84,-.06,3.2,.21],[-1.84,-.06,3.2,.21]]}),()=>({parts:[...ce(i=>Fe([[i*.35,0,-1.7],[i*2.35,-.3,1.75],[i*2.4,-.28,2.6],[i*.5,.02,2.7]],[0,1,0],.15,null,.4)),...ce(i=>Be([[.5,.05,.05,.05,-.28,i*2.42],[1.4,.17,.14,.26,-.26,i*2.42],[2.6,.17,.18,.28,-.24,i*2.42],[3.1,.08,.1,.12,-.22,i*2.42]],Zn,14))],eng:[]}),()=>({parts:[...ce(i=>Fe([[i*.3,.02,-2.6],[i*1.7,.06,-1.9],[i*1.75,.06,-1.5],[i*.4,.02,-1.7]],[0,1,0],.07,Zn)),...ce(i=>Fe([[i*.5,0,.6],[i*2.3,-.36,1.6],[i*2.35,-.36,2.3],[i*.6,.02,2.4]],[.2*i,1,0],.11))],eng:[]}),()=>({parts:[...ce(i=>Be([[-2,.34,.12,.14,-.2,i*1.86,4],[-1.2,.5,.34,.26,-.14,i*1.9,4],[1.6,.54,.44,.3,-.08,i*1.88,4],[2.6,.44,.36,.28,-.06,i*1.82,4]])),...ce(i=>Fe([[i*.5,.1,-1],[i*1.7,0,-.6],[i*1.7,0,2],[i*.5,.1,2.2]],[0,1,0],.16,ea,1)),...ce(i=>vi(i*1.86,-.06,2.8,.34))],eng:[[1.86,-.06,3,.31],[-1.86,-.06,3,.31]]})],K_=(i,t,e,n)=>{let s=new Oa(i,t,10,34).scale(1,.78,2.6).translate(0,e,n),r=s.toNonIndexed(),a=new Float32Array(r.attributes.position.count*2);for(let o=0;o<a.length;o+=2)a[o]=Zn[0],a[o+1]=Zn[1];return r.setAttribute("uv",new le(a,2)),r},j_=[()=>[],i=>ce(t=>Fe([[t*.42,i-.2,1.1],[t*.98,i+.72,2.5],[t*1.02,i+.74,3.2],[t*.42,i-.2,2.8]],[1,-.5*t,0],.08)),i=>[Fe([[0,i-.15,.8],[0,i+1.15,2.7],[0,i+1.18,3.4],[0,i-.15,3]],[1,0,0],.1),...ce(t=>Fe([[t*.02,i+1.02,2.7],[t*.95,i+.9,3],[t*.95,i+.92,3.4],[t*.02,i+1.06,3.4]],[0,1,0],.05,Zn))],i=>[...ce(t=>Fe([[t*.45,i-.25,1.6],[t*.6,i+.5,2.1],[t*.6,i+.5,3],[t*.45,i-.25,2.7]],[1,0,0],.07,ea,1)),Fe([[-1.95,i+.46,2],[1.95,i+.46,2],[1.95,i+.6,3.05],[-1.95,i+.6,3.05]],[0,1,0],.07,Zn,1),...ce(t=>Fe([[t*1.95,i+.2,2],[t*1.95,i+.85,2.3],[t*1.95,i+.85,3.05],[t*1.95,i+.2,3]],[1,0,0],.05))],i=>ce(t=>Fe([[t*.1,i-.2,1.3],[t*1.5,i+.85,2.7],[t*1.55,i+.88,3.3],[t*.1,i-.2,2.8]],[.75*t,-1,0],.08)),i=>[K_(1.35,.1,i+.2,2.3),...ce(t=>Fe([[t*.3,i-.1,2],[t*1.3,i+.2,2.1],[t*1.3,i+.2,2.6],[t*.3,i-.1,2.6]],[0,1,0],.06,ea))]];function Q_(i){let t=Z_[i.body](),e=J_[i.pods](),n=j_[i.tail](t.top);return{parts:[...t.parts,...e.parts,...n].map(r=>{for(let a of Object.keys(r.attributes))["position","normal","uv"].includes(a)||r.deleteAttribute(a);return r}),eng:[...t.eng,...e.eng]}}function ty(i,t,e,n,s){let r="#"+e.a,a="#"+e.b,o="#"+e.c;i.fillStyle=r,i.fillRect(0,0,t,t),i.fillStyle=a;let l=(c,h)=>{for(let f of[1,-1])i.fillStyle=c,i.beginPath(),h.forEach(([u,p],g)=>i[g?"lineTo":"moveTo"](n(u*f),s(p))),i.fill()};if(e.pattern===1&&(l(a,[[0,-5.2],[1.4,-5.2],[1.4,-2.2],[0,-1.7]]),l(o,[[0,-1.6],[1.4,-2.1],[1.4,-1.85],[0,-1.35]]),l(a,[[1.45,1.6],[2.6,1.6],[2.6,3.6],[1.45,3.6]])),e.pattern===2&&(l(a,[[.1,-5.2],[.34,-5.2],[.34,3.6],[.1,3.6]]),l(a,[[1.7,-4],[2.05,-4],[2.05,3.6],[1.7,3.6]]),l(o,[[.4,-5.2],[.46,-5.2],[.46,3.6],[.4,3.6]])),e.pattern===3)for(let c=0;c<4;c++){let h=-3.2+c*1.7;l(c%2?o:a,[[0,h],[2.6,h+1.5],[2.6,h+2.1],[0,h+.6]])}if(e.pattern===4&&(i.fillStyle=a,i.fillRect(t/2,0,t/2,t),i.fillStyle=o,i.fillRect(t/2-7,0,14,t)),e.pattern===5){let c=t/22;for(let h=0;h<22;h++)for(let f=11;f<22;f++)(h+f)%2&&i.fillRect(h*c,f*c,c,c);l(o,[[0,.05],[2.8,.05],[2.8,.25],[0,.25]])}if(e.pattern===6)for(let c=0;c<13;c++){let h=-4.8+c*.68;l(a,[[0,h],[.9,h-.3],[2.6,h+.1],[2.6,h+.36],[.9,h],[0,h+.32]])}return o}function ey(i,t){let n=document.createElement("canvas");n.width=1024,n.height=1024;let s=n.getContext("2d"),[r,a,o]=i.c,l=m=>Xp(m)*1024,c=m=>(1-qp(m))*1024;s.fillStyle=r,s.fillRect(0,0,1024,1024);let h=i.custom,f=h&&ty(s,1024,h,l,c),u=(m,x)=>{for(let w of[1,-1])s.fillStyle=m,s.beginPath(),x.forEach(([I,A],S)=>s[S?"lineTo":"moveTo"](l(I*w),c(A))),s.fill()};if(i.id==="kestrel"&&(u(a,[[0,-4.4],[.7,-4.4],[.7,-2.6],[0,-2.1]]),u(a,[[1.2,.2],[2.4,-.6],[2.4,.6],[1.2,1.4]]),u(o,[[1.2,1.6],[2.4,.8],[2.4,1.1],[1.2,1.9]]),u(a,[[0,1.2],[.9,1.9],[.9,2.4],[0,1.7]]),u(a,[[1.5,2.4],[2.4,2.4],[2.4,3.4],[1.5,3.4]])),i.id==="oortworks"&&(u(a,[[0,-5.2],[.5,-5.2],[.5,-3],[0,-3]]),u(o,[[0,-2.8],[.5,-2.8],[.5,-2.5],[0,-2.5]]),u(a,[[.7,-.6],[2.6,2.6],[2,2.6],[.55,.3]]),u(o,[[.55,.7],[1.7,2.6],[1.4,2.6],[.5,1.1]])),i.id==="mamba"){for(let m=0;m<7;m++)u(a,[[.4,-3.4+m*.95],[1.7,-3.9+m*.95],[1.7,-3.55+m*.95],[.4,-3.05+m*.95]]);u(o,[[0,.8],[.35,.8],[.35,3],[0,3]]),u(a,[[1.9,0],[2.6,0],[2.6,2.4],[1.9,2.4]])}i.id==="taiga"&&(u(a,[[0,-4],[1,-4],[1,-2.7],[0,-2.7]]),u(a,[[.62,-2.4],[.82,-2.4],[.82,3.2],[.62,3.2]]),u(a,[[1.2,-.7],[2.4,-.7],[2.4,.3],[1.2,.3]]),u(o,[[1.2,.5],[2.4,.5],[2.4,.75],[1.2,.75]])),s.fillStyle=i.id==="taiga"||i.id==="kestrel"?o:a,s.textAlign="center",s.textBaseline="middle",s.font="900 78px Archivo";let p=h?null:{kestrel:[0,2],oortworks:[0,2.6],mamba:[0,2.1],taiga:[0,1.7]}[i.id];!h&&i.id!=="mamba"&&s.fillText(String(t),l(p[0]),c(p[1])),h&&(s.fillStyle=f,s.strokeStyle=r,s.lineWidth=16,s.lineJoin="round",s.strokeText(String(h.num),l(0),c(1.9)),s.fillText(String(h.num),l(0),c(1.9)),t=h.num),s.font="900 40px Archivo";for(let m of[1,-1])s.fillText(String(t),l(m*1.72),c(1.7));s.strokeStyle="rgba(10,10,14,.34)",s.lineWidth=2;for(let m of[-2.4,-1.1,.35,1.45,2.3])s.beginPath(),s.moveTo(0,c(m)),s.lineTo(1024,c(m)),s.stroke();for(let m of[1,-1])s.beginPath(),s.moveTo(l(m*.4),c(-2.4)),s.lineTo(l(m*.52),c(3)),s.stroke(),s.beginPath(),s.moveTo(l(m*1.72),c(-1)),s.lineTo(l(m*1.72),c(1.4)),s.stroke();let g=(m,x)=>{s.fillStyle=x,s.fillRect(m[0]*1024-26,(1-m[1])*1024-26,52,52)};g(ea,"#1b1c20"),g(ds,"#050608"),g(Zn,a);let v=new Ri(n);return v.colorSpace=an,v.anisotropy=8,v}var Wp={};function Xu(i,t,e){let n=i.custom,s=n?[n.body,n.pods,n.tail].join("."):i.id,r=Wp[s]||(Wp[s]=(()=>{let l=n?Q_(n):Y_[i.id](),c=Vp(l.parts);return l.parts.forEach(h=>h.dispose()),{g:c,eng:l.eng}})()),a=new Ps({map:ey(i,t),roughness:.3,metalness:.12,envMap:e,envMapIntensity:e&&e.userData.k||1.2}),o=new Te(r.g,a);return o.userData.eng=r.eng,o.userData.keepGeo=!0,o}fs();ho();var fr=$,zc=i=>new zt(i),fo={transparent:!0,depthWrite:!1,blending:Us};function ny(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,.62)"),e.addColorStop(.45,"rgba(255,255,255,.16)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new Ri(i)}var Hc=class{constructor(t){let e=new Wr(1,.04,1,14,8,!0);e.rotateX(-Math.PI/2),e.translate(0,0,.5),this.col=new Ai(new Float32Array(t*4),4),e.setAttribute("col",this.col),this.u={time:{value:0}},this.mesh=new Fn(e,new _e({...fo,side:Rn,uniforms:this.u,vertexShader:"attribute vec4 col;varying vec4 K;varying float z,f;void main(){K=col;z=position.z;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*mat3(instanceMatrix)*normal);f=abs(dot(n,normalize(-q.xyz)));gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec4 K;varying float z,f;uniform float time;void main(){float zz=clamp(1.-z,0.,1.);float a=pow(zz+1e-4,1.6)*pow(max(f,1e-4),1.2)*K.w;float d=.75+.25*sin(z*34.-time*90.);vec3 c=mix(K.rgb,vec3(1.),pow(zz+1e-4,5.)*.85);gl_FragColor=vec4(c*a*d*2.6,1.);}"}),t),this.mesh.frustumCulled=!1,this.n=0,this.max=t}begin(t){this.n=0,this.u.time.value=t}add(t,e,n){this.n>=this.max||(this.mesh.setMatrixAt(this.n,t),this.col.setXYZW(this.n++,e.r,e.g,e.b,n))}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.col.needsUpdate=!0}},Vc=class{constructor(t=700){this.max=t,this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t),this.q=[];let e=this.g=new ve;e.setAttribute("position",new le(this.p,3)),e.setAttribute("col",new le(this.c,4)),e.setAttribute("sz",new le(this.s,1)),this.u={map:{value:ny()},k:{value:400}},this.mesh=new Cs(e,new _e({...fo,uniforms:this.u,vertexShader:"attribute vec4 col;attribute float sz;uniform float k;varying vec4 K;void main(){K=col;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(sz*k/max(.5,-q.z),480.);}",fragmentShader:"uniform sampler2D map;varying vec4 K;void main(){gl_FragColor=vec4(K.rgb*K.a*texture2D(map,gl_PointCoord).a,1.);}"})),this.mesh.frustumCulled=!1,this.live=[]}spark(t,e,n,s,r,a=1.5,o=null){this.live.length>this.max-90&&this.live.shift(),this.live.push({p:t.clone(),v:e.clone(),c:n,size:s,life:r,t:r,drag:a,g:o})}burst(t,e,n,s,r,a,o=.5,l=.6){let c=new fr;for(let h=0;h<r;h++)c.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(a*(.3+Math.random())).addScaledVector(n,a*.4).add(e),this.spark(t,c,s,o*(.5+Math.random()),l*(.4+Math.random()*.8))}begin(t){this.n=0;for(let e of this.live)e.t-=t,e.p.addScaledVector(e.v,t),e.v.multiplyScalar(Math.exp(-e.drag*t));this.live=this.live.filter(e=>e.t>0);for(let e of this.live){let n=e.t/e.life;this.dot(e.p,e.c,n*n*2.2,e.size*(.4+.6*n))}}dot(t,e,n,s){let r=this.n;r>=this.max||(this.n++,t.toArray(this.p,r*3),this.c[r*4]=e.r,this.c[r*4+1]=e.g,this.c[r*4+2]=e.b,this.c[r*4+3]=n,this.s[r]=s)}end(){this.g.setDrawRange(0,this.n);for(let t of["position","col","sz"])this.g.attributes[t].needsUpdate=!0}},Gc=class{constructor(t,e){this.max=t,this.live=[],this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t);let n=this.g=new ve;n.setAttribute("position",new le(this.p,3)),n.setAttribute("col",new le(this.c,4)),n.setAttribute("sz",new le(this.s,1)),this.u={map:{value:e},k:{value:400}},this.mesh=new Cs(n,new _e({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:"attribute vec4 col;attribute float sz;uniform float k;varying vec4 K;varying float r;void main(){K=col;r=sz*7.;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(sz*k/max(2.,-q.z),230.);K.a*=smoothstep(1.5,6.,-q.z);}",fragmentShader:"uniform sampler2D map;varying vec4 K;varying float r;void main(){vec2 p=gl_PointCoord-.5;float c=cos(r),s=sin(r);p=mat2(c,-s,s,c)*p;float n=.75+.25*sin(p.x*14.+r)*sin(p.y*11.-r*2.);float a=texture2D(map,gl_PointCoord).a;gl_FragColor=vec4(K.rgb,min(1.,a*1.6)*K.a*n);}"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}puff(t,e,n,s,r,a){this.live.length>=this.max&&this.live.shift(),this.live.push({p:t.clone(),v:e.clone(),c:n,size:s,life:r,t:r,a})}update(t){let e=0;for(let n of this.live)n.t-=t,n.p.addScaledVector(n.v,t),n.v.multiplyScalar(Math.exp(-t*2.2));this.live=this.live.filter(n=>n.t>0);for(let n of this.live){let s=1-n.t/n.life;n.p.toArray(this.p,e*3),this.c.set([n.c.r,n.c.g,n.c.b,n.a*Math.min(1,s*8)*(1-s)**1.4],e*4),this.s[e++]=n.size*(.5+2.2*Math.sqrt(s))}this.g.setDrawRange(0,e);for(let n of["position","col","sz"])this.g.attributes[n].needsUpdate=!0}},Wc=class{constructor(t,e=26){this.n=t,this.len=e;let n=this.pos=new Float32Array(t*e*6),s=this.col=new Float32Array(t*e*8),r=[];for(let o=0;o<t;o++)for(let l=0;l<e-1;l++){let c=(o*e+l)*2;r.push(c,c+1,c+2,c+1,c+3,c+2)}let a=this.g=new ve;a.setAttribute("position",new le(n,3)),a.setAttribute("col",new le(s,4)),a.setIndex(r),this.mesh=new Te(a,new _e({...fo,side:Rn,vertexShader:"attribute vec4 col;varying vec4 K;varying float e;void main(){K=col;e=mod(float(gl_VertexID),2.)*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec4 K;varying float e;void main(){float k=1.-e*e;gl_FragColor=vec4(K.rgb*K.a*k*k,1.);}"})),this.mesh.frustumCulled=!1,this.h=[...Array(t)].map(()=>[]),this.acc=0}push(t,e,n){let s=this.h[t];s.unshift([e.clone(),n.clone()]),s.length>this.len-1&&s.pop()}set(t,e,n,s,r,a){let o=this.h[t],l=this.len;for(let c=0;c<l;c++){let h=c===0?[e,n]:o[Math.min(c-1,o.length-1)]||[e,n],f=(t*l+c)*2,u=a*(1-c/l*.55),p=r*(1-c/(l-1))**1.5;for(let g of[0,1]){let v=(f+g)*3,m=g?u:-u;this.pos[v]=h[0].x+h[1].x*m,this.pos[v+1]=h[0].y+h[1].y*m,this.pos[v+2]=h[0].z+h[1].z*m;let x=(f+g)*4;this.col[x]=s.r,this.col[x+1]=s.g,this.col[x+2]=s.b,this.col[x+3]=p}}}clear(t){this.h[t]=[]}end(){this.g.attributes.position.needsUpdate=!0,this.g.attributes.col.needsUpdate=!0}};function Yp(i=260,t="#ffffff"){let e=new ve,n=new Float32Array(i*6),s=new Float32Array(i*2);for(let o=0;o<i;o++){let l=[Math.random(),Math.random(),Math.random()];n.set(l,o*6),n.set(l,o*6+3),s[o*2+1]=1}e.setAttribute("position",new le(n,3)),e.setAttribute("e",new le(s,1));let r={cam:{value:new fr},vel:{value:new fr},c:{value:zc(t)},k:{value:0}},a=new Ca(e,new _e({...fo,uniforms:r,vertexShader:"attribute float e;uniform vec3 cam,vel;varying float a;void main(){vec3 B=vec3(120.);vec3 q=mod(position*B-cam,B)-B*.5;float d=length(q);a=(1.-e*.9)*smoothstep(60.,30.,d)*smoothstep(3.,12.,d);gl_Position=projectionMatrix*viewMatrix*vec4(cam+q+vel*e,1.);}",fragmentShader:"uniform vec3 c;uniform float k;varying float a;void main(){gl_FragColor=vec4(c*a*k,1.);}"}));return a.frustumCulled=!1,{mesh:a,u:r}}function qu(i,t,e){let n=new pi(1,1,1,6);n.rotateX(-Math.PI/2);let s={time:{value:0},a:{value:zc(e.accent)},b:{value:zc("#ffffff")}},r=(c,h,f,u)=>{let p=new Ai(new Float32Array(c.length).fill(1),1),g=n.clone();g.setAttribute("st",p);let v=new Fn(g,new _e({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:s,vertexShader:"attribute float st;varying vec2 v;varying float S;void main(){v=uv;S=st;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;varying float S;uniform float time;uniform vec3 a,b;"+u}),Math.max(1,c.length)),m=new te,x=new fr;return c.forEach((w,I)=>{let A=i.frame(w.s);i.point(w.s,w.x,.07,x);let S=new fr(...A.r).normalize(),T=new fr(...A.u).normalize(),d=new fr(...A.t).normalize();m.makeBasis(S.multiplyScalar(h),T,d.multiplyScalar(-f)).setPosition(i.point(w.s,w.x,.07,x)),v.setMatrixAt(I,m)}),v.count=c.length,v.frustumCulled=!1,v.renderOrder=1,{m:v,st:p}},a=r(t.boosts,6.4,11,"void main(){float y=v.y-abs(v.x-.5)*.55;float c=fract(y*3.-time*2.6);float g=smoothstep(.0,.06,c)*smoothstep(.55,.49,c);float e=step(.035,v.x)*step(v.x,.965);float edge=1.-e;gl_FragColor=vec4(mix(vec3(.01),a*(1.2+2.6*v.y),g*e)+a*edge*2.,.94);}"),o=r(t.pads,5,5,"void main(){vec2 q=(v-.5)*2.;float d=max(abs(q.x),abs(q.y));float ring=smoothstep(.98,.95,d)*smoothstep(.76,.8,d);float r=abs(q.x)+abs(q.y);float p=fract(r*1.4+time*1.3);float dia=smoothstep(.0,.05,p)*smoothstep(.4,.34,p)*step(d,.72);float al=step(d,.98);gl_FragColor=vec4(mix(vec3(.015),b*1.7,max(ring,dia))*mix(.12,1.,S),al*.92);}"),l=new on;return l.add(a.m,o.m),{group:l,update(c){s.time.value=c,t.pads.forEach((h,f)=>{o.st.array[f]=h.off?0:1}),o.st.needsUpdate=!0}}}function Zp(i){return new Te(new nr(1,4),new _e({...fo,uniforms:{c:{value:zc(i)},k:{value:1},time:{value:0}},vertexShader:"varying vec3 n,q,o;void main(){o=position;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);q=p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,q,o;uniform vec3 c;uniform float k,time;void main(){float f=pow(clamp(1.-dot(n,normalize(-q)),1e-4,1.),2.2);float b=smoothstep(.9,1.,sin(o.z*9.+time*9.));gl_FragColor=vec4(c*(f*1.6+b*.25)*k,1.);}"}))}var dr=class{constructor(t,e){this.r=t,this.quality=e,this.cam=new cs,this.sc=new Ei,this.quad=new Te(new pi(2,2)),this.quad.frustumCulled=!1,this.sc.add(this.quad);let n="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",s=(r,a)=>new _e({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:n,fragmentShader:"varying vec2 u;"+a});this.down=s({t:{value:null},px:{value:new $t},th:{value:1}},"uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i/2)*2.-1.,mod(float(i),2.)*2.-1.);vec3 s=clamp(texture2D(t,u+o*px).rgb,0.,9.);if(!(s.r+s.g+s.b>=0.))s=vec3(0.);c+=s;}c*=.25;if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th*.75,th*1.7,l);}gl_FragColor=vec4(c,1.);}"),this.blur=s({t:{value:null},d:{value:new $t}},"uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.385).rgb+texture2D(t,u-d*1.385).rgb)*.316;c+=(texture2D(t,u+d*3.231).rgb+texture2D(t,u-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}"),this.out=s({t:{value:null},b1:{value:null},b2:{value:null},bl:{value:1},bg:{value:1},sp:{value:0},hit:{value:0},asp:{value:2},tm:{value:0},fade:{value:0}},`uniform sampler2D t,b1,b2;uniform float bg,bl,sp,hit,asp,tm,fade;
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      void main(){vec2 q=u-.5;float r=dot(q,q)*2.;vec2 d=q*r*(.010*sp+.02*hit);vec3 c;c.r=texture2D(t,u-d).r;c.g=texture2D(t,u).g;c.b=texture2D(t,u+d).b;
        if(sp>.05){vec3 s=vec3(0.);for(int i=1;i<5;i++)s+=texture2D(t,u-q*r*.028*sp*float(i)).rgb;c=mix(c,s*.25,clamp(r*1.5*sp,0.,.75));}
        if(bl>0.)c+=(texture2D(b1,u).rgb*.42+texture2D(b2,u).rgb*.55)*bl*bg;
        c*=1.-r*.3;c=aces(c*.92);c=mix(c,vec3(.75,.05,.02),hit*r*.55);c=pow(c,vec3(1./2.2));
        float n=fract(sin(dot(gl_FragCoord.xy+tm,vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.016;gl_FragColor=vec4(c*(1.-fade),1.);}`),Ce&&(this.out=Object.assign(s({},"uniform sampler2D t;uniform float hit;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec2 q=u-.5;float r=dot(q,q)*2.;vec3 c=aces(texture2D(t,u).rgb*(1.-r*.3)*.95);gl_FragColor=vec4(pow(mix(c,vec3(.75,.05,.02),hit*r*.55),vec3(1./2.2)),1.);}"),{uniforms:this.out.uniforms})),this.sized=!1}size(t,e){this.dispose();let n=kn,s={type:n,depthBuffer:!1};if(this.rt=new Ye(t,e,Ce&&!this.wide?{type:qa,format:$a}:{type:n,samples:this.quality>0?4:0}),Ce){if(!this.wide){let o=this.r.getContext();this.r.setRenderTarget(this.rt),o.checkFramebufferStatus(o.FRAMEBUFFER)!==o.FRAMEBUFFER_COMPLETE&&(this.wide=!0,this.rt.dispose(),this.rt=new Ye(t,e,{type:n})),this.r.setRenderTarget(null)}return}let r=[t>>2,e>>2].map(o=>Math.max(4,o)),a=[t>>4,e>>4].map(o=>Math.max(4,o));this.a=[new Ye(...r,s),new Ye(...r,s)],this.b=[new Ye(...a,s),new Ye(...a,s)],this.out.uniforms.asp.value=t/e}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}render(t,e,n){let s=this.r,r=this.out.uniforms;if(s.setRenderTarget(this.rt),s.clear(),s.render(t,e),this.quality>0){let a=this.down.uniforms,o=this.blur.uniforms,l=this.a,c=this.b;a.t.value=this.rt.texture,a.px.value.set(1/this.rt.width,1/this.rt.height),a.th.value=.95,this.pass(this.down,l[0]);let h=f=>{o.t.value=f[0].texture,o.d.value.set(1/f[0].width,0),this.pass(this.blur,f[1]),o.t.value=f[1].texture,o.d.value.set(0,1/f[0].height),this.pass(this.blur,f[0])};h(l),a.t.value=l[0].texture,a.px.value.set(1/l[0].width,1/l[0].height),a.th.value=0,this.pass(this.down,c[0]),h(c),h(c),r.b1.value=l[0].texture,r.b2.value=c[0].texture,r.bl.value=1}else r.bl.value=0;r.t.value=this.rt.texture,n&&(s.setRenderTarget(null),s.setViewport(...n),s.setScissor(...n),s.setScissorTest(!0)),this.pass(this.out,null),n&&s.setScissorTest(!1)}dispose(){for(let t of[this.rt,...this.a||[],...this.b||[]])t&&t.dispose()}};var Xc=(i,t,e)=>Math.max(t,Math.min(e,i)),je=window.PerigeeNative,iy=["a","b","x","y","lb","rb","menu","view","up","down","left","right","back"],qc=class{constructor(t){this.set=t,this.tilt=0,this.rawTilt=0,this.hasTilt=!1,this.pad=null,this.mode="tilt",this.held={},this.hit={},this.ax={lx:0,ly:0,rx:0,lt:0,rt:0},this.keys={},this.keyHit={},this.touch={l:!1,r:!1,s:0},this.touchHit={},this.menuHeld={},this.prev={},addEventListener("keydown",e=>{e.target.tagName!=="INPUT"&&(this.keys[e.code]||(this.keyHit[e.code]=1),this.keys[e.code]=1,/Arrow|Space/.test(e.code)&&e.preventDefault(),e.repeat||(this.mode="keys"))}),addEventListener("keyup",e=>{this.keys[e.code]=0}),je||addEventListener("deviceorientation",e=>{if(e.beta===null)return;let n=e.beta*Math.PI/180,s=e.gamma*Math.PI/180,r=screen.orientation&&screen.orientation.angle||0,a=-Math.cos(n)*Math.sin(s),o=Math.sin(n);this.hasTilt=!0,this.rawTilt=Math.asin(Xc(r===90?o:r===270?-o:-a,-1,1))})}ask(){try{!je&&window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission&&DeviceOrientationEvent.requestPermission().catch(()=>{})}catch{}}calibrate(){this.set.zero=Xc(this.rawTilt,-.6,.6)}poll(t){let e={},n={lx:0,ly:0,rx:0,lt:0,rt:0},s=null,r={};if(je){let f=je.poll().split("|");this.rawTilt=+f[0],this.hasTilt=f[1]==="1",n={lx:+f[2],ly:+f[3],rx:+f[4],lt:+f[5],rt:+f[6]};let u=+f[7],p=+f[8];iy.forEach((g,v)=>{u>>v&1&&(e[g]=1),p>>v&1&&(r[g]=1)}),s=f.slice(9).join("|")||null}else if(navigator.getGamepads){let f=null;try{f=[...navigator.getGamepads()].find(u=>u&&u.connected&&u.buttons.length>9)}catch{}if(f){let u=p=>f.buttons[p]?f.buttons[p].value||+f.buttons[p].pressed:0;s=f.id,n={lx:f.axes[0]||0,ly:f.axes[1]||0,rx:f.axes[2]||0,lt:u(6),rt:u(7)},[["a",0],["b",1],["x",2],["y",3],["lb",4],["rb",5],["view",8],["menu",9],["up",12],["down",13],["left",14],["right",15]].forEach(([p,g])=>{u(g)>.5&&(e[p]=1)});for(let p in e)this.prev[p]||(r[p]=1)}}this.prev=e,this.pad=s;let a=f=>Math.abs(f)<.12?0:(f-Math.sign(f)*.12)/.88;for(let f of["lx","ly","rx"])n[f]=a(n[f]);(Object.keys(e).some(f=>f!=="back")||Math.abs(n.lx)>.25||Math.abs(n.ly)>.25||n.rt>.3||n.lt>.3)&&(this.mode="pad");let o=this.keys,l=this.keyHit;(l.Enter||l.Space)&&(r.a=1),l.Escape&&(r.b=1,r.menu=1),(l.KeyX||l.Space)&&(r.x=1),l.KeyC&&(r.y=1),l.KeyB&&(r.b=1),l.KeyP&&(r.menu=1);for(let[f,u]of[["up","ArrowUp"],["down","ArrowDown"],["left","ArrowLeft"],["right","ArrowRight"]])l[u]&&(r[f]=1),o[u]&&(e[f]=1);this.keyHit={},Object.assign(r,this.touchHit),this.touchHit={};let c={up:n.ly<-.55,down:n.ly>.55,left:n.lx<-.55,right:n.lx>.55};this.nav={};for(let f in c){let u=c[f]||e[f],p=this.menuHeld[f]||0;(r[f]||u&&!p)&&(this.nav[f]=1);let g=u?p+t:0;u&&g>.42&&Math.floor(g/.13)>Math.floor(p/.13)&&(this.nav[f]=1),this.menuHeld[f]=g}this.held=e,this.hit=r,this.ax=n;let h=this.rawTilt-(this.set.zero||0);this.tilt+=(h-this.tilt)*(1-Math.exp(-t*22))}drive(){let t=this.keys,e=this.set,n=this.mode==="pad",s=this.mode==="keys",r={thrust:0,steer:0,abL:0,abR:0};if(n){let a=this.ax.lx+(this.held.right?1:0)-(this.held.left?1:0);a=Xc(a,-1,1),r.steer=Math.sign(a)*Math.abs(a)**1.5,r.thrust=Math.max(this.ax.rt,this.held.a?1:0),e.auto&&(r.thrust=1),r.abL=this.held.lb?1:0,r.abR=this.held.rb?1:0,this.ax.lt>.1&&(r.abL=Math.max(r.abL,this.ax.lt),r.abR=Math.max(r.abR,this.ax.lt),r.thrust*=1-this.ax.lt*.8)}else if(s)r.steer=(t.ArrowRight||t.KeyD?1:0)-(t.ArrowLeft||t.KeyA?1:0),r.thrust=t.ArrowUp||t.KeyW?1:0,r.abL=t.KeyQ?1:0,r.abR=t.KeyE?1:0;else{let a=[.62,.46,.33,.24][e.sens]||.4,o=this.tilt,l=.022,c=Math.abs(o)<l?0:(o-Math.sign(o)*l)/a;c=Xc(c,-1,1);let h=this.touch,f=h.l&&h.r;r.thrust=f?.1:1,e.steer===1?(r.steer=f?0:(h.r?1:0)-(h.l?1:0),r.abL=r.abR=f?1:0):(r.steer=Math.sign(c)*Math.abs(c)**1.25,r.abL=h.l?1:0,r.abR=h.r?1:0)}return r}buzz(t,e=1){if(this.set.buzz)try{je?je.buzz(t,Math.round(e*100),this.mode==="pad"):this.mode!=="pad"&&navigator.vibrate&&navigator.vibrate(t)}catch{}}lock(t){try{je&&je.lockRotation(t)}catch{}}share(t){try{if(je)return je.share(t),!0;if(navigator.share)return navigator.share({text:t}).catch(()=>{}),!0}catch{}return!1}open(t){try{je?je.open(t):window.open(t,"_blank")}catch{}}fromStore(){try{return!!(je&&je.fromStore&&je.fromStore())}catch{return!1}}link(){try{return je&&je.link?je.link():""}catch{return""}}quit(){try{je&&je.quit()}catch{}}},Ni=!!je;var sy={rust:{bpm:172,root:41,chords:[[0,3,7,10],[-4,0,3,7],[-2,2,5,9],[-5,-1,2,7]],arp:[0,7,12,15,7,12,19,12],kick:[0,10],snare:[4,12],ghost:[7,15],bass:[[0,3],[6,2],[10,4]],lead:[[0,19,6],[6,17,4],[10,15,6],[16,14,8],[26,10,5]],bright:1},cinder:{bpm:142,root:40,chords:[[0,7,12,15],[1,8,13,17],[0,7,12,15],[-2,5,10,13]],arp:[0,0,12,0,1,0,13,7],kick:[0,4,8,12],snare:[4,12],ghost:[14],bass:[[2,2],[3,1],[6,2],[10,2],[11,1],[14,2]],lead:[[0,12,3],[4,13,3],[8,12,6],[16,19,4],[22,17,8]],bright:.7},glass:{bpm:174,root:38,chords:[[0,7,10,14],[3,7,10,17],[-4,3,7,12],[-2,5,9,12]],arp:[0,14,10,7,14,19,10,22],kick:[0,10],snare:[4,12],ghost:[9],bass:[[0,6],[8,2],[10,5]],lead:[[0,26,10],[12,24,4],[16,22,8],[24,19,8]],bright:1.2},menu:{bpm:112,root:41,chords:[[0,7,10,15],[-4,3,7,12],[-2,5,10,14],[0,5,10,12]],arp:[0,7,12,19,15,12,7,10],kick:[0,7,10],snare:[8],ghost:[],bass:[[0,6],[10,4]],lead:[[0,22,12],[16,19,12]],bright:.6,soft:1}},na=i=>440*2**((i-69)/12);async function ry(i,t=32e3){let e=i.soft?8:24,n=60/i.bpm/4,s=n*16,r=e*s,a=2.5,o=new OfflineAudioContext(2,Math.ceil((r+a)*t),t),l=o.createDynamicsCompressor();l.threshold.value=-14,l.ratio.value=4,l.connect(o.destination);let c=o.createGain();c.gain.value=i.soft?.45:.95,c.connect(l);let h=o.createGain();h.connect(l);let f=o.createDelay(1),u=o.createGain(),p=o.createGain();f.delayTime.value=n*3,u.gain.value=.42,p.gain.value=.5,f.connect(u),u.connect(f),f.connect(p),p.connect(h);let g=o.createBuffer(1,t,t),v=g.getChannelData(0);for(let _=0;_<t;_++)v[_]=Math.random()*2-1;let m=(_,b,R,L,D)=>{let O=o.createGain();return O.gain.setValueAtTime(1e-4,_),O.gain.linearRampToValueAtTime(R,_+b),O.gain.exponentialRampToValueAtTime(8e-4,_+b+L),O.connect(D),O},x=(_,b,R,L,D,O=0)=>{let k=o.createOscillator();return k.type=_,k.frequency.setValueAtTime(b,R),k.detune.value=O,k.connect(D),k.start(R),k.stop(R+L+.05),k},w=(_,b,R,L,D,O)=>{let k=o.createBufferSource();k.buffer=g,k.loop=!0;let B=o.createBiquadFilter();B.type=R,B.frequency.value=L,B.Q.value=D,k.connect(B),B.connect(O),k.start(_,Math.random()*.7),k.stop(_+b+.05)},I=_=>{x("sine",165,_,.32,m(_,.002,1,.3,c)).frequency.exponentialRampToValueAtTime(44,_+.09),w(_,.02,"highpass",2500,.5,m(_,.001,.25,.02,c)),h.gain.setValueAtTime(.38,_),h.gain.linearRampToValueAtTime(1,_+n*2.6)},A=(_,b)=>{w(_,.2,"bandpass",2100,.6,m(_,.001,.85*b,.16,c)),x("triangle",205,_,.12,m(_,.001,.5*b,.1,c)).frequency.exponentialRampToValueAtTime(150,_+.08)},S=(_,b,R)=>w(_,R,"highpass",8200,.8,m(_,.001,.2*b,R,c));for(let _=0;_<e;_++){let b=_*s,R=Math.floor(_/4)%6,L=!i.soft&&R===3,D=R>=4||i.soft,O=i.chords[(i.soft?_>>1:_)%4],k=_%8===7;if(!L||_%4===3)for(let B of i.kick)I(b+B*n);if(!L){for(let B of i.snare)A(b+B*n,1);for(let B of i.ghost)A(b+B*n,.28)}if(k)for(let B=10;B<16;B++)A(b+B*n,.25+(B-10)*.12);if(!i.soft)for(let B=0;B<16;B++)(!L||B%4===2)&&S(b+B*n,B%4===2?1:.42,B%4===2?.11:.035);if(!L)for(let[B,U]of i.bass){let Y=b+B*n,V=U*n,rt=na(i.root-12+O[0]),dt=o.createBiquadFilter();dt.type="lowpass",dt.Q.value=i.soft?2:7;let bt=(i.soft?300:480+900*((_*7+B)%5)/5)*i.bright;dt.frequency.setValueAtTime(bt*1.8,Y),dt.frequency.exponentialRampToValueAtTime(Math.max(90,bt*.32),Y+V);let Lt=o.createGain();Lt.gain.setValueAtTime(0,Y),Lt.gain.linearRampToValueAtTime(.3,Y+.008),Lt.gain.setValueAtTime(.3,Y+V*.8),Lt.gain.linearRampToValueAtTime(0,Y+V),dt.connect(Lt),Lt.connect(h),x("sawtooth",rt,Y,V,dt,-14),x("sawtooth",rt,Y,V,dt,13),x("square",rt/2,Y,V,dt)}if(R>=1||i.soft)for(let B=0;B<16;B++){if(i.soft&&B%2)continue;let U=b+B*n,Y=i.root+24+O[0]+i.arp[(B+_%2*3)%8],V=o.createBiquadFilter();V.type="lowpass",V.Q.value=5;let rt=(L?700+_%4*700:1700)*i.bright;V.frequency.setValueAtTime(rt*2,U),V.frequency.exponentialRampToValueAtTime(rt*.4,U+.13);let dt=o.createStereoPanner();dt.pan.value=B%2?.45:-.45;let bt=m(U,.004,.085,.16,dt);dt.connect(h),dt.connect(f),V.connect(bt),x("sawtooth",na(Y),U,.18,V),x("square",na(Y),U,.18,V,9)}if(L||D||R===2){let B=o.createBiquadFilter();B.type="lowpass",B.frequency.setValueAtTime(500*i.bright,b),B.frequency.linearRampToValueAtTime(1500*i.bright,b+s);let U=o.createGain();U.gain.setValueAtTime(0,b),U.gain.linearRampToValueAtTime(.05,b+.12),U.gain.setValueAtTime(.05,b+s*.9),U.gain.linearRampToValueAtTime(0,b+s*1.08),B.connect(U),U.connect(h);for(let Y of O)for(let V of[-11,10])x("sawtooth",na(i.root+12+Y),b,s*1.08,B,V)}if((D||L)&&_%2===0)for(let[B,U,Y]of i.lead){let V=b+B*n,rt=o.createBiquadFilter();rt.type="lowpass",rt.frequency.value=2600*i.bright;let dt=m(V,.02,.095,Y*n*1.2,h);dt.connect(f),rt.connect(dt),x("sawtooth",na(i.root+12+U),V,Y*n*1.2,rt,-7),x("sawtooth",na(i.root+12+U),V,Y*n*1.2,rt,7)}}let T=await o.startRendering(),d=Math.round(r*t),y=new AudioBuffer({numberOfChannels:2,length:d,sampleRate:t});for(let _=0;_<2;_++){let b=T.getChannelData(_),R=y.getChannelData(_);R.set(b.subarray(0,d));for(let L=d;L<b.length;L++)R[L-d]+=b[L]}return y}var $c=class{constructor(t){this.vol=t,this.cache={}}start(){if(this.c){this.c.state==="suspended"&&!this.held&&this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t({latencyHint:"interactive"});this.master=e.createDynamicsCompressor(),this.master.threshold.value=-10,this.master.ratio.value=6,this.master.connect(e.destination),this.mus=e.createGain(),this.fx=e.createGain(),this.mus.connect(this.master),this.fx.connect(this.master),this.voice=e.createGain(),this.voice.gain.value=1.2,this.voice.connect(this.master),this.setVol(this.vol);let n=this.nb=e.createBuffer(1,e.sampleRate*2,e.sampleRate),s=n.getChannelData(0);for(let l=0;l<s.length;l++)s[l]=Math.random()*2-1;let r=this.eng={g:e.createGain(),lp:e.createBiquadFilter(),o:[],wind:e.createGain(),wf:e.createBiquadFilter(),sc:e.createGain()};r.g.gain.value=0,r.lp.type="lowpass",r.lp.Q.value=3,r.lp.connect(r.g),r.g.connect(this.fx);for(let[l,c,h]of[["sawtooth",1,.3],["sawtooth",1.507,.2],["triangle",3.01,.22],["sine",.5,.5]]){let f=e.createOscillator(),u=e.createGain();f.type=l,u.gain.value=h,f.connect(u),u.connect(r.lp),f.start(),r.o.push([f,c])}let a=l=>{let c=e.createBufferSource();c.buffer=n,c.loop=!0,c.connect(l),c.start()};r.wind.gain.value=0,r.wf.type="bandpass",r.wf.Q.value=.7,r.wf.connect(r.wind),r.wind.connect(this.fx),a(r.wf);let o=e.createBiquadFilter();o.type="bandpass",o.frequency.value=3100,o.Q.value=1.4,o.connect(r.sc),r.sc.gain.value=0,r.sc.connect(this.fx),a(o),this.want&&this.play(this.want)}setVol(t){this.vol=t,this.c&&(this.mus.gain.value=t.music/10*.6*(this.low?.5:1),this.fx.gain.value=t.fx/10*.8)}duck(t){this.low=t,this.setVol(this.vol)}hold(t){this.held=t,this.c&&(t?this.c.suspend():this.c.resume())}async play(t){if(this.want=t,!this.c)return;if(!this.cache[t]){if(t!=="menu")for(let r in this.cache)r!=="menu"&&delete this.cache[r];this.cache[t]=ry(sy[t]).catch(()=>null)}let e=await this.cache[t];if(this.want!==t||!e||this.now===t)return;this.stopMusic(),this.now=t;let n=this.src=this.c.createBufferSource(),s=this.sg=this.c.createGain();n.buffer=e,n.loop=!0,n.connect(s),s.connect(this.mus),s.gain.setValueAtTime(0,this.c.currentTime),s.gain.linearRampToValueAtTime(1,this.c.currentTime+.4),n.start()}stopMusic(){if(this.src){let t=this.c.currentTime;this.sg.gain.cancelScheduledValues(t),this.sg.gain.setTargetAtTime(0,t,.15),this.src.stop(t+.8),this.src=null,this.now=null}}engine(t,e,n,s,r){if(!this.c)return;let a=this.eng,o=this.c.currentTime,l=.06,c=46+e*105+(s?34:0);for(let[h,f]of a.o)h.frequency.setTargetAtTime(c*f,o,l);a.lp.frequency.setTargetAtTime(260+e*1500+n*700+(s?1800:0),o,l),a.g.gain.setTargetAtTime(t?.12+n*.1+(s?.06:0):0,o,l),a.wf.frequency.setTargetAtTime(300+e*1500,o,l),a.wind.gain.setTargetAtTime(t?e*e*.24:0,o,l),a.sc.gain.setTargetAtTime(t?r*.2:0,o,.02)}n(t,e,n,s,r,a=0,o=.8,l=0){let c=this.c,h=c.currentTime+l,f=c.createBufferSource(),u=c.createBiquadFilter(),p=c.createGain(),g=c.createStereoPanner();f.buffer=this.nb,u.type=e,u.Q.value=o,u.frequency.setValueAtTime(n,h),u.frequency.exponentialRampToValueAtTime(s,h+t),p.gain.setValueAtTime(r,h),p.gain.exponentialRampToValueAtTime(.001,h+t),g.pan.value=a,f.connect(u),u.connect(p),p.connect(g),g.connect(this.fx),f.start(h,Math.random()),f.stop(h+t)}o(t,e,n,s,r,a=0,o=0){let l=this.c,c=l.currentTime+a,h=l.createOscillator(),f=l.createGain(),u=l.createStereoPanner();h.type=e,h.frequency.setValueAtTime(n,c),h.frequency.exponentialRampToValueAtTime(s,c+t),f.gain.setValueAtTime(1e-4,c),f.gain.linearRampToValueAtTime(r,c+.006),f.gain.exponentialRampToValueAtTime(.001,c+t),u.pan.value=o,h.connect(f),f.connect(u),u.connect(this.fx),h.start(c),h.stop(c+t+.02)}sfx(t,e=1,n=0){if(!this.c||this.c.state!=="running"||e<.03)return;let s={move:()=>this.o(.05,"square",620,560,.08),ok:()=>{this.o(.07,"square",520,520,.1),this.o(.14,"square",1040,1040,.1,.06)},back:()=>this.o(.1,"square",420,300,.09),count:()=>this.o(.22,"square",440,440,.22),go:()=>{this.o(.6,"square",880,880,.24),this.o(.6,"sawtooth",440,440,.16)},boost:()=>{this.n(.7,"bandpass",500,5200,.6*e,n),this.o(.5,"sawtooth",110,520,.2*e,0,n)},pickup:()=>{for(let r=0;r<3;r++)this.o(.1,"triangle",660*1.26**r,660*1.26**r,.24,r*.05)},absorb:()=>this.o(.4,"triangle",380,1200,.25),wall:()=>{this.n(.28,"lowpass",1700,120,1*e,n),this.o(.18,"sine",130,48,.7*e,0,n)},bump:()=>{this.n(.14,"bandpass",900,300,.7*e,n),this.o(.12,"sine",170,70,.4*e,0,n)},slam:()=>{this.n(.22,"lowpass",2600,200,.9*e,n),this.o(.22,"square",190,60,.35*e,0,n)},takedown:()=>{this.o(.5,"sawtooth",220,880,.2),this.o(.7,"square",330,660,.14,.12),this.o(.9,"sine",110,40,.8)},land:()=>{this.o(.25,"sine",100,38,.6*e),this.n(.2,"lowpass",700,120,.35*e)},lance:()=>{this.n(.9,"bandpass",3200,500,.6*e,n,2),this.o(.5,"sawtooth",900,120,.2*e,0,n)},mines:()=>{for(let r=0;r<3;r++)this.o(.09,"square",240,150,.2*e,r*.08,n)},shield:()=>{this.o(.7,"sine",300,900,.3*e),this.o(.7,"sine",303,910,.3*e)},wave:()=>{this.o(1.4,"sine",90,28,.9*e,0,n),this.n(1.2,"lowpass",900,90,.8*e,n)},turbo:()=>{this.n(1.4,"bandpass",300,6200,.8*e,n),this.o(1.1,"sawtooth",80,640,.24*e,0,n)},hit:()=>{this.n(.7,"lowpass",3800,90,1.1*e,n),this.o(.5,"sine",120,32,.9*e,0,n)},wreck:()=>{this.n(1.6,"lowpass",4600,60,1.3*e,n),this.o(1.1,"sine",95,24,1*e,0,n)},lap:()=>{this.o(.12,"square",784,784,.16),this.o(.3,"square",1175,1175,.16,.1)},finish:()=>{[0,4,7,12].forEach((r,a)=>this.o(.5,"square",523*2**(r/12),523*2**(r/12),.15,a*.11))},warn:()=>{this.o(.09,"square",980,980,.12),this.o(.09,"square",980,980,.12,.14)},by:()=>this.n(.5,"bandpass",1900,500,.4*e,n,1.5)}[t];s&&s()}};Zc();var Jp=(i,t,e)=>Math.max(t,Math.min(e,i)),Jc=class{constructor(t,e,n){this.net=t,this.sound=e,this.note=n,this.on=!1,this.mic=!0,this.peers=new Map,this.muted=new Set,this.servers=null,this.early=[]}async start(){if(!(this.on||this.busy)){this.busy=!0;try{if(!navigator.mediaDevices||!window.RTCPeerConnection)throw new Error("none");if(this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:1}}),!this.net.live){this.stream.getTracks().forEach(t=>t.stop());return}this.track=this.stream.getAudioTracks()[0],this.mic=!0,this.on=!0,this.sound.start(),this.sound.duck(!0),this.net.send({t:"voice",on:1})}catch(t){this.note(t.name==="NotAllowedError"?"Voice needs the microphone. Allow it for Perigee in your phone\u2019s settings.":t.message==="none"?"Voice chat isn\u2019t supported on this phone.":"Could not open the microphone.")}finally{this.busy=!1}}}stop(){if(this.on){this.on=!1,this.net.send({t:"voice",on:0});for(let t of[...this.peers.keys()])this.drop(t);this.stream&&this.stream.getTracks().forEach(t=>t.stop()),this.stream=this.track=null,this.servers=null,this.early=[],this.sound.duck(!1)}}setMic(t){this.mic=t,this.apply()}hush(t){this.asleep=t,this.apply()}apply(){this.track&&(this.track.enabled=this.mic&&!this.asleep)}sync(t,e){if(!this.on||!this.servers)return;let n=this.net.id,s=new Set(t.filter(r=>r.voice&&r.id!==n&&!e(r.u)).map(r=>r.id));for(let r of[...this.peers.keys()])s.has(r)||this.drop(r);for(let r of s)!this.peers.has(r)&&n<r&&this.peer(r,!0);this.want=s;for(let r of this.early.splice(0))this.signal(r)}peer(t,e){let n=new RTCPeerConnection({iceServers:this.servers}),s={pc:n,near:!0,level:0,queue:[]};return this.peers.set(t,s),s.sender=n.addTrack(this.track,this.stream),n.onicecandidate=r=>{r.candidate&&this.net.send({t:"rtc",to:t,d:{c:r.candidate.toJSON()}})},n.ontrack=r=>this.hear(s,r.streams[0]||new MediaStream([r.track])),n.onconnectionstatechange=()=>{if(this.peers.get(t)===s){if(n.connectionState==="connected"){s.ok=!0;try{let r=s.sender.getParameters();r.encodings&&r.encodings[0]&&(r.encodings[0].maxBitrate=24e3,s.sender.setParameters(r).catch(()=>{}))}catch{}}n.connectionState==="failed"&&(s.ok=!1,this.net.id<t?(this.drop(t),setTimeout(()=>{this.on&&this.want&&this.want.has(t)&&!this.peers.has(t)&&this.peer(t,!0)},3e3)):this.drop(t))}},e&&n.createOffer().then(r=>n.setLocalDescription(r)).then(()=>this.net.send({t:"rtc",to:t,d:{s:n.localDescription}})).catch(()=>this.drop(t)),s}async signal(t){if(!this.on)return;if(!this.servers||!this.want){this.early.length<60&&this.early.push(t);return}if(!this.want.has(t.f))return;let e=t.d||{},n=this.peers.get(t.f);try{if(e.s&&e.s.type==="offer")n&&this.drop(t.f),n=this.peer(t.f,!1),await n.pc.setRemoteDescription(e.s),await n.pc.setLocalDescription(await n.pc.createAnswer()),this.net.send({t:"rtc",to:t.f,d:{s:n.pc.localDescription}});else if(e.s&&n)await n.pc.setRemoteDescription(e.s);else if(e.c&&n){if(!n.pc.remoteDescription){n.queue.push(e.c);return}await n.pc.addIceCandidate(e.c)}if(n&&n.pc.remoteDescription)for(let s of n.queue.splice(0))await n.pc.addIceCandidate(s)}catch{}}hear(t,e){let n=this.sound.c;t.el=new Audio,t.el.srcObject=e,t.el.muted=!0,t.el.play().catch(()=>{}),n&&(t.src=n.createMediaStreamSource(e),t.gain=n.createGain(),t.gain.gain.value=0,t.pan=n.createStereoPanner(),t.an=n.createAnalyser(),t.an.fftSize=256,t.buf=new Uint8Array(128),t.src.connect(t.an),t.src.connect(t.gain),t.gain.connect(t.pan),t.pan.connect(this.sound.voice))}drop(t){let e=this.peers.get(t);if(e){this.peers.delete(t),e.pc.onconnectionstatechange=null;try{e.pc.close()}catch{}e.src&&(e.src.disconnect(),e.gain.disconnect(),e.pan.disconnect()),e.el&&(e.el.srcObject=null)}}update(t){if(!this.on)return;let e=this.sound.c?this.sound.c.currentTime:0;for(let[n,s]of this.peers){let r=t(n),a=r?r.d:0,o=s.near?a<320:a<260;if(o!==s.near&&(s.near=o,s.sender.replaceTrack(o?this.track:null).catch(()=>{})),s.gain){let l=this.muted.has(n)?0:r?Jp(1-(a-25)/200,0,1)**1.4:1;s.gain.gain.setTargetAtTime(l*1.5,e,.08),s.pan.pan.setTargetAtTime(r?Jp(r.x/16,-.85,.85):0,e,.08),s.an.getByteTimeDomainData(s.buf);let c=0;for(let h of s.buf)c=Math.max(c,Math.abs(h-128));s.level=Math.max(c/128,s.level*.8)}}}talking(t){let e=this.peers.get(t);return!!e&&e.level>.06&&!this.muted.has(t)}};Zc();kc();var Gs=(i,t,e,n)=>(i=+i,Number.isFinite(i)?Math.min(e,Math.max(t,i)):n),ay=["rust","cinder","glass"];function Kp(i){if(!i||!Array.isArray(i.points)||i.points.length<6||i.points.length>60)return null;let t={theme:ay.includes(i.theme)?i.theme:"rust",laps:Math.round(Gs(i.laps,1,6,3)),wall:Gs(i.wall,.5,1.6,1),rocks:Gs(i.rocks,0,2,1),arches:i.arches!==!1,pit:[-250,-104]};return t.points=i.points.map(e=>{let n={x:Math.round(Gs(e.x,-4e3,4e3,0)),z:Math.round(Gs(e.z,-4e3,4e3,0)),y:Math.round(Gs(e.y,-200,300,0)),w:Math.round(Gs(e.w,10,18,14))};return e.tun&&(n.tun=1),e.cut&&(n.cut=1,e.ctun&&(n.ctun=1),n.cel=Math.round(Gs(e.cel,-8,10,6))),n}),t}ao();var Bn={get(i,t){try{let e=JSON.parse(localStorage.getItem("perigee."+i));return e===null?t:e}catch{return t}},set(i,t){try{t===null?localStorage.removeItem("perigee."+i):localStorage.setItem("perigee."+i,JSON.stringify(t))}catch{}}},oy=()=>{let i=crypto.getRandomValues(new Uint8Array(16));return Array.from(i,t=>t.toString(16).padStart(2,"0")).join("")},Kc=class{constructor(t,e){this.native=t,this.changed=e,this.me=Bn.get("me",null),this.tok=t?Bn.get("tok",""):""}async call(t,e){let n={};this.tok&&(n.Authorization="Bearer "+this.tok),e&&(n["Content-Type"]="application/json",this.native&&(e={...e,app:1}));let s=new AbortController,r=setTimeout(()=>s.abort(),12e3),a,o={};try{a=await fetch(pn+"/api/"+t,{method:e?"POST":"GET",headers:n,body:e&&JSON.stringify(e),signal:s.signal,cache:"no-store"});try{o=await a.json()}catch{}}catch{let c=new Error("Can\u2019t reach the server. Check your connection.");throw c.off=!0,c}finally{clearTimeout(r)}if(!a.ok){let l=new Error(o.error||"Something went wrong. Try again.");throw l.status=a.status,a.status>=500&&(l.off=!0),l}return o}set(t){this.me=t||null,Bn.set("me",this.me),t||(this.tok="",Bn.set("tok",null)),this.changed()}took(t){return t.token&&(this.tok=t.token,Bn.set("tok",t.token)),this.set(t.user),t}async version(){return(await fetch(pn+"/version.json",{cache:"no-store"})).json()}async sync(){if(!(this.native&&!this.tok))try{let{user:t}=await this.call("me");(t||this.me)&&this.set(t),t&&await this.flush()}catch{}}async out(){try{await this.call("logout",{})}catch{}Bn.set("queue",null),this.set(null)}get ship(){return this.me&&Vu(this.me.ship)?this.me.ship:""}get pilot(){return this.me&&this.me.pilot||""}push(t){this.me&&(Object.assign(this.me,t),this.want={...this.want,...t},clearTimeout(this.pt),this.pt=setTimeout(async()=>{let e=this.want;this.want=null;try{this.set((await this.call("me",e)).user)}catch{}},1400))}async result(t){if(!this.me)return null;let e=Bn.get("queue",[]);return e.push({...t,id:oy(),at:Date.now(),who:this.me.username}),Bn.set("queue",e.slice(-40)),this.flush()}async flush(){let t=Bn.get("queue",[]),e=this.me?t.filter(n=>n.who===this.me.username):[];if(!e.length||this.busy)return null;this.busy=!0;try{let n=await this.call("results",{list:e.map(({who:r,...a})=>a)}),s=new Set(e.map(r=>r.id));return Bn.set("queue",Bn.get("queue",[]).filter(r=>!s.has(r.id))),this.me&&(this.me.stats.xp=n.xp),n}catch(n){return n.off||Bn.set("queue",t.filter(s=>!e.includes(s))),null}finally{this.busy=!1}}},ly={rust:"Red desert world",cinder:"Volcanic moon",glass:"Frozen moon"},jp=i=>{let t=Kp(i);return t&&/^(t\d+-\d+|draft)$/.test(i.id)?{...t,id:i.id,name:String(i.name||"Track").slice(0,22),place:`${ly[t.theme]}, built by ${String(i.by||"you").slice(0,14)}`,custom:1,len:i.len}:null},mn={list:[...ks],extra:{},use(i){this.list=[...ks,...i.map(jp).filter(Boolean)]},load(){this.use(Bn.get("tracks",[]))},async refresh(){let i=new AbortController,t=setTimeout(()=>i.abort(),9e3);try{let e=await fetch(pn+"/api/tracks",{signal:i.signal});if(!e.ok)return;let{tracks:n}=await e.json();Array.isArray(n)&&(Bn.set("tracks",n),this.use(n))}catch{}finally{clearTimeout(t)}},add(i){let t=jp(i);return t&&(this.extra[t.id]=t),t},find(i){return this.list.find(t=>t.id===i)||this.extra[i]||null},step(i,t){let e=this.extra.draft&&i==="draft"?[this.extra.draft,...this.list]:this.list,n=Math.max(0,e.findIndex(s=>s.id===i));return e[(n+t+e.length)%e.length].id},draft(){let i=Bn.get("draft",null);return i?this.add({...i,id:"draft",by:"you"}):null}};ao();var Nt=i=>document.querySelector(i),Qi=$,ze=(i,t,e)=>Math.max(t,Math.min(e,i)),vn=i=>{if(!i||!isFinite(i))return"\u2013";let t=Math.round(i*100);return Math.floor(t/6e3)+":"+String(Math.floor(t/100)%60).padStart(2,"0")+"."+String(t%100).padStart(2,"0")},om=["Comet","Falcon","Rocket","Drifter","Nova","Badger","Vapour","Lynx","Meteor","Kestrel","Bandit","Orbit","Tempest","Jackal","Pulsar","Osprey","Maverick","Quasar","Viper","Zephyr"];function Em(){return om[Math.floor(Math.random()*om.length)]+" "+(10+Math.floor(Math.random()*90))}var gs={get(i,t){try{let e=JSON.parse(localStorage.getItem("perigee."+i));return e===null?t:e}catch{return t}},set(i,t){try{localStorage.setItem("perigee."+i,JSON.stringify(t))}catch{}}},at=Object.assign({track:"",cls:0,team:0,mode:0,sens:1,steer:0,zero:0,assist:1,auto:!1,view:0,music:7,fx:8,buzz:!0,gfx:1,name:Em(),title:"",pub:1,replay:!0,terms:0,uid:"",blocked:[]},gs.get("set",{})),ri=()=>gs.set("set",{...at,track:at.track==="draft"?"rust":at.track});mn.load();mn.find(at.track)||(at.track=(ks[at.circuit]||ks[0]).id);delete at.circuit;var lh=()=>mn.find(at.track)||ks[0],me=new Kc(Ni,()=>zy()),Am=()=>me.ship?[...$n,hr(me.ship)]:$n,pf=()=>Am()[at.team]||$n[at.team=0],fh=()=>({name:at.name,team:at.team<4?at.team:0,ship:at.team===4?me.ship:"",pilot:me.pilot});at.uid||(at.uid=Array.from(crypto.getRandomValues(new Uint8Array(16)),i=>i.toString(16).padStart(2,"0")).join(""),ri());var Ui=null,lm=!1,Ju=0;async function Rm(){if(!(!Ni||Dt.fromStore()||Date.now()-Ju<18e5)){Ju=Date.now();try{let i=await me.version();i&&i.code>9&&(Ui=i,ge==="home"&&St("home"))}catch{Ju=0}}}var yr=i=>!!i&&at.blocked.includes(i),Dt=new qc(at),Qt=new $c(at),yy=Nt("#gl"),ji=new Ic({canvas:yy,antialias:!1,powerPreference:"high-performance",alpha:!1,depth:!1});ji.toneMapping=mi;var ie=new Dn(60,2,.5,22e3),hn=new dr(ji,at.gfx),gr=1,xs=()=>{let i=innerWidth,t=innerHeight,e=at.gfx?1080:720,n=Math.min(devicePixelRatio||1,e/Math.min(i,t))*gr;ji.setPixelRatio(n),ji.setSize(i,t,!1),hn.size(Math.round(i*n),Math.round(t*n)),ie.aspect=i/t,ie.updateProjectionMatrix(),vt&&(vt.sky.stars.material.uniforms.px.value=Math.max(1,n*.8)),xr&&(xr.u.k.value=t*n*.9);for(let s of[gt,nn])s&&s.dust&&(s.dust.u.k.value=t*n*.9)},vt=null,nt=null,gt=null,xr=null,nn=null,Vn=!1,ai=new Ei,nh=null;function vs(i){if(vt){for(let h in nh)nh[h].dispose();la(),ai.remove(vt.root),co(vt.root),vt.sky.dispose()}let t=mn.find(i)||ks[0],e=Ip[t.theme],n=new so(t),s=Lp(ji,e,at.gfx),r=new on,a=Op(e,s,nh,n);a.quality=at.gfx,r.add(s.group),new Bs(n,{trial:!0});let o=zp(n,e,a),l=Dp(n,e,s,a,o);r.add(o.group,l.group);let c=Yp(Ce?1:at.gfx?320:150,e.dust);r.add(c.mesh),ai.add(r),ai.background=s.background,ai.fog=new Ea(e.fog,e.fogD*.62),vt={id:i,def:t,th:e,track:n,sky:s,root:r,u:a,ter:o,sun:l.sunL,dust:c,lit:1,dustC:new zt(e.dust)},document.documentElement.style.setProperty("--acc",e.accent),hn.out.uniforms.bg.value=e.bloom||1,Ty(),xs()}var Cm=i=>i.glowC||(i.glowC=new zt(i.glow)),ih=new zt("#fff"),by=new zt("#ff3020"),zn=new zt("#ffb060");function _o(i){let t=new on;xr=new Vc;let e=new Gc(Ce?34:at.gfx?190:90,xr.u.map.value),n=new Hc(40),s=new Wc(i.length),r=i.map(c=>{let h=Xu(c.team,c.me?9:c.id+11,vt.sky.env);return h.matrixAutoUpdate=!1,t.add(h),h}),a=i.map(()=>{let c=Zp(vt.th.light);return c.visible=!1,c.matrixAutoUpdate=!1,t.add(c),c}),o=new Fn(new Ua(.75,0),new Ps({color:"#25262b",roughness:.4,metalness:.6,envMap:vt.sky.env}),48);o.frustumCulled=!1;let l=new Fn(new Da(.28,2.4,8).rotateX(-Math.PI/2),new Ps({color:"#f2efe8",roughness:.4,envMap:vt.sky.env}),16);return l.frustumCulled=!1,t.add(e.mesh,n.mesh,s.mesh,xr.mesh,o,l),ai.add(t),xs(),{g:t,dust:e,flames:n,trails:s,models:r,shields:a,rock:o,lance:l,sparks:xr,tacc:0}}function cm(i){i&&(ai.remove(i.g),i.models.forEach(t=>{t.material.map.dispose(),t.material.dispose(),i.g.remove(t)}),i.sparks.u.map.value.dispose(),co(i.g))}function la(){gt&&(ai.remove(gt.pads.group),co(gt.pads.group),gt.ghost&&(ai.remove(gt.ghost),gt.ghost.material.map.dispose(),gt.ghost.material.dispose()),cm(gt)),gt=null,nt=null,nn&&cm(nn),nn=null}function Ki(){la();let t={id:0,me:!0,team:pf(),teamIndex:at.team,dist:-14,x:0,h:qn+.5,psi:0,roll:0,pitch:0,steer:0,thrust:.25,boostT:0,shieldT:0,wreckT:0,spin:0,vs:0,stun:0};nn=_o([t]),nn.ship=t}var Pm=()=>"best."+vt.def.id+"."+Pn[at.cls].id;function mf(i=null){la(),Ze.clear();let t=!i&&at.mode===1;bo=!i&&!t&&vt.id==="draft"&&!Ji,ca=!!i,Dm=i?i.at:0,nt=i?new Bs(vt.track,{cls:i.cls,laps:vt.def.laps,assist:[0,.45,.8][at.assist],roster:i.roster,pid:Ut.id,sim:Ut.room?Ut.room.sim:i.sim}):new Bs(vt.track,{cls:at.cls,team:at.team,ship:fh().ship,laps:t?3:bo?9999:vt.def.laps,trial:t,rivals:vt.id==="draft"?Ji:7,assist:[0,.45,.8][at.assist]}),t&&(nt.me.item="turbo"),gt=_o(nt.ships),gt.pads=qu(vt.track,nt,vt.th),ai.add(gt.pads.group),gt.cam={x:nt.me.x,psi:0,h:0,d:9,fov:60,roll:0,shake:0,t:0},gt.hit=0,gt.wrecks=0,gt.best=vt.id==="draft"?0:gs.get(Pm(),0),gt.rec=[],gt.recT=0,gt.ending=0,t&&(gt.gd=vt.id==="draft"?null:gs.get("ghost."+vt.def.id+"."+Pn[at.cls].id,null),gt.gd&&(gt.ghost=Xu(hr(gt.gd.ship)||$n[gt.gd.team]||$n[0],0,vt.sky.env),Object.assign(gt.ghost.material,{transparent:!0,opacity:.32,depthWrite:!1}),gt.ghost.matrixAutoUpdate=!1,gt.ghost.visible=!1,ai.add(gt.ghost))),document.body.classList.toggle("trial",t||bo),Nt("#hud").hidden=!1,Nt("#msg").className="",Nt("#big").textContent="",_n={},Gn=!1,Kn.n=0,i&&(nt.count=(i.at-Ut.now())/1e3),Ay(),Qt.play(vt.def.theme),Dt.lock(!0),St(null),sf()}function sf(){Nt("#hint").textContent=Dt.mode==="pad"?"RT thrust   LB and RB airbrakes   X use item   B absorb it":Dt.mode==="keys"?"Arrows steer and thrust   Q and E airbrakes   X use item":at.steer===1?"Hold the left or right side to steer. Hold both to brake.":"Tilt to steer. Hold a lower corner to airbrake into bends."}var jn=new te,aa=new te,rf=new En,se=new Qi,Fi=new Qi,Xe=new Qi,ms=new Qi,Ku=new Qi,oa=new Qi,yn=new Qi,af=new Un;function of(i,t,e){let n=vt.track.frame(i.dist);Fi.set(...n.r).normalize(),Xe.set(...n.u).normalize(),ms.set(...n.t).normalize(),vt.track.point(i.dist,i.x,i.h+Math.sin(e*2.1+i.id*2)*.06,se);let s=Math.cos(i.psi),r=Math.sin(i.psi);Ku.copy(ms).multiplyScalar(s).addScaledVector(Fi,r),oa.copy(Ku).negate(),yn.copy(Ku).cross(Xe),jn.makeBasis(yn,Xe,oa);let a=Math.atan((vt.track.floor(i.dist+3,i.x)-vt.track.floor(i.dist-3,i.x))/6);rf.setFromEuler(af.set(i.pitch+a+(i.stun?Math.sin(i.spin*2.2)*.12*i.stun:0),0,-i.roll+(i.stun?Math.sin(i.spin*1.7)*.5*i.stun:0),"YXZ")),jn.multiply(aa.makeRotationFromQuaternion(rf)),jn.setPosition(se),i.wreckT&&jn.multiply(aa.makeRotationFromEuler(af.set(i.spin*.8,i.spin*.45,i.spin*1.25,"XYZ"))),t.matrix.copy(jn),t.matrixWorldNeedsUpdate=!0}var ch=null,jc=i=>{if(!ch)return ie.position.distanceTo(i);let t=1e9;for(let e of ch)t=Math.min(t,e.distanceTo(i));return t},My=new zt(.05,.045,.045),Sy=new zt,_i=new Qi,n2=new Qi,Le=new Qi;function sh(i,t,e,n){let s=i.sparks,r=nt?nt.cls.v:100;s.begin(n),i.flames.begin(e),i.tacc+=n;let a=i.tacc>.022;a&&(i.tacc=0);for(let o=0;o<8;o++){let l=t[o],c=vt.u.ships.value[o];if(!l||l.wreckT){if(c.set(-9999,0,0,0),!l)continue;let w=i.models[o];w.visible=!0,of(l,w,e),c.set(vt.track.wrap(l.dist),l.x,Math.max(0,l.h-qn),.5),vt.u.shipC.value[o].copy(zn),n&&jc(se)<260&&(_i.copy(se),Le.copy(ms).multiplyScalar(l.vs*.5).addScaledVector(Xe,5+Math.random()*7),Math.random()<n*40&&i.dust.puff(_i,Le,My,3.4+Math.random()*2,1.2,.6),Math.random()<n*60&&(Le.x+=(Math.random()-.5)*22,Le.y+=Math.random()*14,Le.z+=(Math.random()-.5)*22,s.spark(_i,Le,zn,1,.6)),s.dot(se,zn,.8+Math.random()*.8,6)),i.shields[o].visible=!1,i.trails.clear(o),i.trails.set(o,yn.set(0,-9e4,0),Fi,ih,0,0);continue}let h=i.models[o];h.visible=!(l.me&&nt&&at.view===2&&!l.finish)&&!(l.inv>0&&!l.me&&Math.sin(e*40)>.4)&&!(l.me&&l.inv>0&&Math.sin(e*40)>.7),of(l,h,e),Ze.on&&o!==Ze.plan.v&&jc(se)<(o===Ze.plan.by?4.5:9)&&(h.visible=!1),nt&&!Ze.on&&!ch&&!l.me&&l.dist<nt.me.dist&&jc(se)<7.5&&(h.visible=!1);let f=.25+.75*l.thrust,u=l.boostT>0?1:0,p=Cm(l.team),g=l.vs/r;c.set(vt.track.wrap(l.dist),l.x,Math.max(0,l.h-qn),f*.55+u*1.6),vt.u.shipC.value[o].copy(u?zn:p);let v=jc(se),m=l.me&&nt&&at.view===2&&!l.finish;if(!m)for(let w of h.userData.eng){_i.set(w[0],w[1],w[2]).applyMatrix4(jn);let I=(.7+2.6*f*(.3+g))*(1+u*1.4)*(.9+Math.random()*.2),A=w[3]*(1+u*.35);v<260&&(aa.makeTranslation(w[0],w[1],w[2]-.35).multiply(new te().makeScale(A,A,I)),aa.premultiply(jn),i.flames.add(aa,u?zn:p,.6+f*.5+u*.5)),s.dot(_i,u?zn:p,(.3+.55*f+u*.7)*(v>90?1.5:1),(w[3]*5+u)*(1+Math.min(v,300)*.006))}if(v<170&&g>.12&&l.h<3&&Math.random()<n*(l.me?46:22)*Math.min(1,g*1.4)){let[w,I]=vt.track.bounds(l.dist,l.x),A=ze(1-Math.min(l.x-w,I-l.x)/6,0,1),S=.35+.65*vt.lit;vt.track.point(l.dist-2.5-Math.random()*2,l.x+(Math.random()-.5)*3.4,.35,_i),Le.copy(ms).multiplyScalar(l.vs*(l.me?.86:.45)).addScaledVector(Fi,(Math.random()-.5)*12),Le.y+=2+Math.random()*4,i.dust.puff(_i,Le,Sy.copy(vt.dustC).multiplyScalar(S*.75).clone(),2.6+A*2+Math.random(),.9+Math.random()*.6,.3+A*.25+(u?.12:0))}yn.setFromMatrixColumn(jn,0),_i.set(0,.05,3.6).applyMatrix4(jn),a&&i.trails.push(o,_i,yn),i.trails.set(o,_i,yn,u?zn:p,m?0:ze(g-.35,0,1)*(.42+u*.8),.32+u*.35);let x=i.shields[o];if(x.visible=l.shieldT>0&&!m,x.visible&&(x.matrix.copy(jn).multiply(aa.makeScale(3.1,1.9,5)),x.matrixWorldNeedsUpdate=!0,x.material.uniforms.time.value=e,x.material.uniforms.k.value=l.shieldT<1.2?.5+.5*Math.sin(e*26):1),l.scrape>.6&&Math.random()<n*90){let w=l.side||Math.sign(l.x);vt.track.point(l.dist-.5+Math.random()*3,l.x+w*2,.8,_i),Le.copy(ms).multiplyScalar(l.vs*.55).addScaledVector(Fi,-w*(6+Math.random()*16)).addScaledVector(Xe,4+Math.random()*14),s.spark(_i,Le,zn,.5,.45)}}if(nt){let o=0;for(let l of nt.mines){if(o>47)break;vt.track.point(l.dist,l.x,1.1+Math.sin(e*3+l.ph)*.12,se);let c=l.arm>0?.3:1;jn.compose(se,rf.setFromEuler(af.set(e*1.5,e*2,0)),oa.set(1,1,1).multiplyScalar(1-Math.max(0,l.arm))),i.rock.setMatrixAt(o++,jn),s.dot(se,by,(.9+.8*Math.sin(e*9+l.ph))*c,3.4)}i.rock.count=o,i.rock.instanceMatrix.needsUpdate=!0,o=0;for(let l of nt.missiles){if(o>15)break;let c=vt.track.frame(l.dist);Fi.set(...c.r),Xe.set(...c.u),oa.set(...c.t).negate(),vt.track.point(l.dist,l.x,l.h,se),jn.makeBasis(Fi,Xe,oa).setPosition(se),i.lance.setMatrixAt(o++,jn),s.dot(se,zn,1.8,3.2),Math.random()<n*80&&(Le.copy(oa).multiplyScalar(-l.v*.4),s.spark(se,Le,zn,1.5,.35))}i.lance.count=o,i.lance.instanceMatrix.needsUpdate=!0;for(let l=0;l<3;l++){let c=nt.waves[l];vt.u.waves.value[l].set(c?vt.track.wrap(c.dist):-9999,c?Math.min(1,c.t*1.6):0)}}else i.rock.count=i.lance.count=0,vt.u.waves.value.forEach(o=>o.set(-9999,0));i.flames.end(),i.trails.end(),s.end(),i.dust.update(n)}function Im(i,t,e=nt.me,n=gt.cam,s=at.view){let r=vt.track,a=e.vs/nt.cls.v,o=f=>1-Math.exp(-i*f);n.x+=(e.x-n.x)*o(9),n.psi+=(e.psi-n.psi)*o(5),n.h+=(e.h-qn-n.h)*o(7),n.roll+=(e.steer*.075-n.roll)*o(4),n.shake*=Math.exp(-i*5);let l=e.boostT>0?1:0;n.fov+=(54+a*17*Math.min(1,nt.cls.v/100)+l*13-n.fov)*o(4),n.d+=((s===1?12.5:8.6)+a*1.6+l*1.4-n.d)*o(3.5);let c=r.frame(e.dist-n.d*.35);if(Xe.set(...c.u).normalize(),e.finish||e.out){n.t+=i;let f=.5+n.t*.35,u=r.frame(e.dist);Fi.set(...u.r),ms.set(...u.t),r.point(e.dist,e.x,e.h,se),ie.position.copy(se).addScaledVector(ms,Math.cos(f)*11).addScaledVector(Fi,Math.sin(f)*9).addScaledVector(Xe,3.2);let p=r.scalar(r.w,e.dist);ie.up.copy(Xe),ie.lookAt(se),n.fov=52}else s===2?(r.point(e.dist+1.2,e.x,e.h+.85,ie.position),r.point(e.dist+40,e.x+Math.sin(n.psi)*40,1.6+(e.h-qn)*.8+e.pitch*8,yn),ie.up.copy(Xe),ie.lookAt(yn),ie.rotateZ(-e.roll*.35)):(r.point(e.dist-n.d,n.x-Math.sin(n.psi)*n.d*.55,(s?4.6:3.35)+n.h*.85,ie.position),r.point(e.dist+16,n.x+Math.sin(n.psi)*11,1+n.h*.6,yn),ie.up.copy(Xe),ie.lookAt(yn),ie.rotateZ(-n.roll));let h=n.shake+(l?.05:0)+a*a*.012;h>.004&&(ie.position.addScaledVector(ie.up,(Math.random()-.5)*h),ie.rotateZ((Math.random()-.5)*h*.05)),ie.fov=n.fov,ie.clearViewOffset(),ie.updateProjectionMatrix(),vt.dust.u.vel.value.set(...r.frame(e.dist).t).multiplyScalar(e.vs*.035*(1+l*.8)),vt.dust.u.k.value=ze(a*.5,0,.6),hn.out.uniforms.sp.value+=((e.finish?0:ze(a-.55,0,.5)*.9+l*.9)-hn.out.uniforms.sp.value)*o(5)}var hm=["dist","x","h","psi","roll","pitch","steer","thrust","boostT","shieldT","wreckT","spin","vs","scrape","side"],Ze={buf:[],on:!1,ease:1,plan:null,clear(){this.buf=[],this.on=!1,this.plan=null,this.ease=1,document.body.classList.remove("replay")},record(){if(!(!nt||nt.online||nt.trial||!at.replay)){for(this.buf.push({t:nt.time,s:nt.ships.map(i=>hm.map(t=>i[t]||0))});this.buf.length>2&&this.buf[0].t<nt.time-4;)this.buf.shift();this.plan&&nt.time>this.plan.t+.95&&this.play()}},arm(i){nt.online||!at.replay||this.plan||nt.me.finish||(this.plan={t:nt.time,v:i.ship.id,by:i.by.id})},play(){let i=this.buf;if(i.length<20||nt.me.finish||nt.me.wreckT||ge){this.plan=null;return}this.on=!0,this.at=Math.max(i[0].t,this.plan.t-1.5),this.end=i[i.length-1].t,this.i=0,this.hit=!1,this.ships=nt.ships.map(t=>({...t,me:!1,stun:0,inv:0})),this.side=0,this.cam=null,Nt("#rpn").textContent=nt.ships[this.plan.v].name,document.body.classList.add("replay"),gt.ships0=null;for(let t=0;t<8;t++)gt.trails.clear(t);gt.sparks.live=[],gt.dust.live=[],Qt.sfx("by",1)},stop(){if(this.on){this.on=!1,this.plan=null,this.ease=.25,document.body.classList.remove("replay");for(let i=0;i<8;i++)gt.trails.clear(i);gt.sparks.live=[],gt.dust.live=[],this.buf=[],gt.cam.t=0,Kn.n=0}},step(i){let t=this.plan,e=this.at-t.t,n=e>-.22&&e<.5?.26:.75,s=this.buf;if(this.at+=i*n,this.at>=this.end)return this.stop(),0;for(;this.i<s.length-2&&s[this.i+1].t<=this.at;)this.i++;let r=s[this.i],a=s[this.i+1],o=ze((this.at-r.t)/Math.max(1e-4,a.t-r.t),0,1);if(this.ships.forEach((l,c)=>hm.forEach((h,f)=>{let u=r.s[c][f],p=a.s[c][f];l[h]=f>13||h==="spin"&&p<u||h==="dist"&&Math.abs(p-u)>30?p:u+(p-u)*o,h==="wreckT"&&!u&&(l[h]=0)})),!this.hit&&this.at>=t.t){this.hit=!0;let l=this.ships[t.v];vt.track.point(l.dist,l.x,l.h,se);let c=vt.track.frame(l.dist);Xe.set(...c.u),Le.set(...c.t).multiplyScalar(l.vs*.5),gt.sparks.burst(se.clone(),Le.clone(),Xe.clone(),zn,110,26,1.6,1.4);for(let h=0;h<14;h++)yn.copy(Le).multiplyScalar(.6),yn.x+=(Math.random()-.5)*20,yn.y+=Math.random()*12,yn.z+=(Math.random()-.5)*20,gt.dust.puff(se,yn,vt.dustC,5,1.8,.55);Qt.sfx("wreck",.9),Qt.sfx("slam",.8),Dt.buzz(200,.9)}return i*n},camera(i){let t=this.ships[this.plan.v],e=this.ships[this.plan.by],n=vt.track,[s,r]=n.bounds(t.dist,t.x);this.side||(this.side=t.x-s>r-t.x?-1:1);let a=12-ze((this.at-this.plan.t+1.5)*2.4,0,6),o=t.dist+a,[l,c]=n.bounds(o,t.x),h={d:o,x:ze(t.x+this.side*7.5,l+1,c-1),h:2+Math.max(0,t.h-1.5)*.4},f=this.cam||(this.cam={...h}),u=1-Math.exp(-i*5);f.d=Math.max(h.d-6,f.d+(h.d-f.d)*(1-Math.exp(-i*14))),f.x+=(h.x-f.x)*u,f.h+=(h.h-f.h)*u,n.point(f.d,f.x,f.h,ie.position);let p=ze(1-Math.abs(e.dist-t.dist)/22,0,1)*.35;n.point(t.dist+(e.dist-t.dist)*p,t.x+(e.x-t.x)*p,t.h*.8+.3,yn),Xe.set(...n.frame(t.dist).u),ie.up.copy(Xe),ie.lookAt(yn);let g=this.hit?Math.max(0,.3-(this.at-this.plan.t)*.5):0;ie.position.addScaledVector(Xe,(Math.random()-.5)*g),ie.fov=50,ie.clearViewOffset(),ie.updateProjectionMatrix(),vt.dust.u.k.value=0,hn.out.uniforms.sp.value=.15}};addEventListener("pointerdown",()=>Ze.stop());function wy(i){let t=nn.ship,e=vt.track,n=e.frame(t.dist),s=.62+Math.sin(i*.12)*.4;Fi.set(...n.r),Xe.set(...n.u),ms.set(...n.t),e.point(t.dist,t.x,t.h,se),ie.position.copy(se).addScaledVector(ms,-Math.cos(s)*9.4).addScaledVector(Fi,Math.sin(s)*8).addScaledVector(Xe,2.1+Math.sin(i*.17)*.4),ie.up.copy(Xe),ie.lookAt(se.addScaledVector(Xe,.3)),ie.fov=ge==="setup"?54:44;let r=innerWidth,a=innerHeight;ie.setViewOffset(r,a,-r*(ge==="setup"?.26:.2),ge==="setup"?a*.04:-a*.04,r,a),ie.updateProjectionMatrix(),vt.dust.u.k.value=0,hn.out.uniforms.sp.value=0}var _n={},$s=(i,t,e)=>{_n[i]!==e&&(_n[i]=e,Nt(t).textContent=e)},lf=0;function Hn(i,t=1.7){Nt("#msg").textContent=i,Nt("#msg").className="on",lf=t}function ju(i){let t=Nt("#big");t.textContent=i,t.className="",t.offsetWidth,t.className="pop"}var Mo=null,hh=null;function Ty(){hh=null;let i=vt.track,t=[],e=[];for(let f=0;f<i.n;f+=8)t.push(i.P[f*3]),e.push(i.P[f*3+2]);let n=Math.min(...t),s=Math.max(...t),r=Math.min(...e),a=Math.max(...e),o=190/Math.max(s-n,a-r),l=(220-(s-n)*o)/2,c=(220-(a-r)*o)/2,h=(f,u)=>[(f-n)*o+l,(u-r)*o+c];Mo={at:h,path:t.map((f,u)=>h(f,e[u]))}}var gf=()=>"M"+Mo.path.map(i=>i.map(t=>t.toFixed(1)).join(" ")).join("L")+"Z"+vt.track.splits.map(i=>{let t=[];for(let e=i.gapA;e<=i.gapB;e+=20){let n=vt.track.ext[i.side];vt.track.point(e,i.sg*(vt.track.scalar(vt.track.w,e)+vt.track.scalar(n.gap,e)*1.6),0,se),t.push(Mo.at(se.x,se.z).map(s=>s.toFixed(1)).join(" "))}return"M"+t.join("L")}).join(""),um=0;function Ey(i){let t=nt.me,e=nt.laps;document.body.classList.toggle("pad",Dt.mode!=="tilt"),$s("pos","#pos b",String(t.rank)),$s("of","#pos i","/"+nt.ships.length),$s("lap","#lap",bo?"Lap "+(t.lap+1):"Lap "+ze(t.lap+1,1,e)+" of "+e),$s("time","#time b",vn(t.finish||nt.time)==="\u2013"?"0:00.00":vn(t.finish||nt.time));let n=t.laps.length?Math.min(...t.laps):0;$s("best","#time span",n?"Best lap "+vn(n):gt.best?"Best "+vn(gt.best):""),$s("spd","#spd b",String(Math.round(Math.abs(t.vs)*3.6)));let s=Math.round(t.energy);_n.en!==s&&(_n.en=s,Nt("#en i").style.transform=`scaleX(${s/100})`);let r=t.pit?"pit":s<30?"low":"";if(_n.ec!==r&&(_n.ec=r,Nt("#en").className=r),_n.item!==t.item){_n.item=t.item;let l=Nt("#item");l.className=t.item?"has":"",Nt("#item path").setAttribute("d",t.item?oo[t.item].ico:""),Nt("#item span").textContent=t.item?oo[t.item].name:""}let a=at.steer===1?["Steer left","Steer right"]:["Left airbrake","Right airbrake"];$s("zl","#zl span",a[0]),$s("zr","#zr span",a[1]);let o=nt.missiles.some(l=>l.to===t&&l.dist<t.dist);if(_n.inc!==o&&(_n.inc=o,Nt("#warn").className=o?"on":"",o&&Qt.sfx("warn")),lf>0&&(lf-=i)<=0&&(Nt("#msg").className=""),(um+=i)>.05){um=0;let l=Nt("#map").getContext("2d");l.clearRect(0,0,220,220),l.lineJoin="round";let c=new Path2D(hh||(hh=gf()));l.strokeStyle="rgba(0,0,0,.55)",l.lineWidth=13,l.stroke(c),l.strokeStyle="#f5f1e8",l.lineWidth=6,l.stroke(c);for(let h of nt.ships)!h.wreckT&&h!==t&&fm(l,h,8,"#0b0b0d","#f5f1e8");fm(l,t,13,vt.th.accent,"#0b0b0d")}}function fm(i,t,e,n,s){vt.track.point(t.dist,t.x,0,se);let r=Mo.at(se.x,se.z);i.beginPath(),i.arc(r[0],r[1],e,0,7),i.fillStyle=n,i.fill(),i.strokeStyle=s,i.lineWidth=3,i.stroke()}var xf=[];function Ay(){let i=Nt("#tags");i.textContent="",xf=nt.online?nt.ships.filter(t=>t.pid&&!t.me).map(t=>{let e=document.createElement("b"),n=Ut.room&&Ut.room.players.find(s=>s.id===t.pid);return n&&yr(n.u)&&(t.name="Blocked player"),e.textContent=t.name,i.append(e),{s:t,e}}):[]}function Ry(){for(let{s:i,e:t}of xf){let e=i.dist-nt.me.dist,n=!i.bot&&!i.wreckT&&e>-4&&e<320&&nt.me.id!==i.id,s=n;n&&(vt.track.point(i.dist,i.x,i.h+2.6,se),se.project(ie),s=se.z<1&&Math.abs(se.x)<1.1&&Math.abs(se.y)<1.1,s&&(t.style.transform=`translate(${((se.x+1)/2*innerWidth).toFixed(1)}px,${((1-se.y)/2*innerHeight).toFixed(1)}px) translate(-50%,-100%)`)),t.hidden===s&&(t.hidden=!s);let r=Se.on&&Se.talking(i.pid);t.talk!==r&&(t.talk=r,t.className=r?"talk":"")}}var yo=["","1st","2nd","3rd","4th","5th","6th","7th","8th"];function Cy(){let i=nt.me;for(let t of nt.events){let e=t.ship,n=e===i,s=Math.abs(e.dist-i.dist),r=n?1:ze(1-s/140,0,1)*.7,a=n?0:ze((e.x-i.x)/12,-1,1),o=s<320;if(o){vt.track.point(e.dist,e.x,e.h,se);let f=vt.track.frame(e.dist);Xe.set(...f.u),Le.set(...f.t).multiplyScalar(e.vs*.7)}let l=se.clone(),c=Xe.clone(),h=Le.clone();switch(t.type){case"count":ju(t.n),Qt.sfx("count");break;case"go":ju("Go"),Qt.sfx("go"),Nt("#hint").textContent="",Dt.buzz(60);break;case"wall":if(Qt.sfx("wall",r*ze(t.hit/22,.35,1),a),o&&(vt.track.point(e.dist,e.x+t.side*2,.9,l),gt.sparks.burst(l,h,c,zn,22,16,.6,.6)),o&&t.rock)for(let f=0;f<9;f++)Le.copy(c).multiplyScalar(4+Math.random()*8).addScaledVector(h,.3),Le.x+=(Math.random()-.5)*16,Le.z+=(Math.random()-.5)*16,gt.dust.puff(l,Le,vt.dustC,5,1.3,.5);n&&(gt.cam.shake+=ze(t.hit*.03,.1,.7),gt.hit=Math.max(gt.hit,ze(t.hit/40,0,.5)),Dt.buzz(ze(t.hit*5,40,160),.8));break;case"scrape":n&&Dt.buzz(25,.4);break;case"bump":Qt.sfx("bump",ze(t.hit/9,.3,1)),gt.cam.shake+=.14,Dt.buzz(40,.6),o&&gt.sparks.burst(l,h,c,ih,8,10,.4,.4);break;case"slam":{let f=t.by===i;(n||f)&&(Qt.sfx("slam",ze(t.hit/14,.4,1),f?ze((e.x-i.x)/6,-1,1):0),gt.cam.shake+=n?.5:.25,Dt.buzz(n?120:70,.9)),o&&gt.sparks.burst(l,h,c,zn,18,15,.6,.5);break}case"tumble":if(o)for(let f=0;f<4;f++)Le.copy(h).multiplyScalar(.4),Le.x+=(Math.random()-.5)*12,Le.y+=Math.random()*7,Le.z+=(Math.random()-.5)*12,gt.dust.puff(l,Le,vt.dustC,4,1.1,.5);break;case"boost":Qt.sfx("boost",r,a),n&&Dt.buzz(45,.5);break;case"pickup":n&&(Qt.sfx("pickup"),Dt.buzz(20,.4));break;case"absorb":n&&Qt.sfx("absorb");break;case"fire":Qt.sfx(t.item,r,a),n&&Dt.buzz(70,.7);break;case"hit":o&&t.kind!=="wave"&&gt.sparks.burst(l,h,c,t.real?zn:ih,40,24,1.3,.8),Qt.sfx(t.real?"hit":"bump",r,a),n?t.real?(gt.cam.shake+=.9,gt.hit=1,Dt.buzz(260,1),Hn(t.by&&t.by!==i?t.by.name+" hit you":"Your own mine")):Hn("Blocked"):t.by===i&&t.real&&Hn("Hit "+e.name);break;case"wreck":o&&(gt.sparks.burst(l,h,c,zn,80,34,2.4,1.2),gt.sparks.burst(l,h,c,ih,30,18,3,.7)),Qt.sfx("wreck",r,a),n?(gt.wrecks++,gt.cam.shake+=1.6,gt.hit=1,Dt.buzz(500,1),Hn(t.td&&t.by?t.by.name+" took you out":"Wrecked",2.4)):t.by===i&&(t.td?(Hn("Takedown! "+e.name,2.6),Qt.sfx("takedown"),Dt.buzz(180,1),Ze.arm(t)):Hn("Wrecked "+e.name));break;case"land":n&&(Qt.sfx("land",ze(t.air,.4,1)),gt.cam.shake+=ze(t.air*.3,.1,.5),Dt.buzz(60,.6));break;case"lap":n&&(Qt.sfx("lap"),pm(t.lap),e.lap===nt.laps-1?Hn("Final lap",2):Hn(vn(t.lap),2));break;case"finish":n&&(pm(t.lap),Qt.sfx("finish"),ju(nt.trial?vn(e.finish):yo[e.rank]),Nt("#big").className="",Dt.buzz(200,.8),gt.ending=3.4,nt.online&&Ut.send({t:"done"}),Lm());break}}}var ps="",bo=!1,Ji=0;async function Lm(){if(ps="",!me.me||vt.id==="draft")return;let i=nt.me,t=i.laps.length?Math.min(...i.laps):0,e=Oc(me.me.stats.xp).level,n=vt.def.name;ps="Saving your result",dm();let s=await me.result({track:vt.id,cls:nt.clsIndex,mode:nt.trial?"trial":nt.online?"online":"race",pos:i.rank,n:nt.ships.length,ms:Math.round(i.finish*1e3),best:Math.round(t*1e3),tds:i.tds,wrecks:gt?gt.wrecks:0}),r=s&&s.beat[s.beat.length-1],a=s?Oc(s.xp).level:e;ps=s?r&&r.rank===1?`Track record on ${n}!`:r?`Your lap is ranked ${r.rank} on ${n}`:a>e?"":"Saved to your account":"Offline. Your result will be sent later.",a>e&&(ps=(ps?ps.replace(/!$/,"")+". ":"")+`You\u2019ve reached level ${a}`),dm()}var dm=()=>{let i=Nt("#news");i&&(i.textContent=ps)};function pm(i){(!gt.best||i<gt.best)&&(gt.best=i,gt.newBest=!0,vt.id!=="draft"&&gs.set(Pm(),+i.toFixed(3))),nt.trial&&vt.id!=="draft"&&(!gt.gd||i<gt.gd.t)&&(gt.gd={team:at.team,ship:fh().ship,t:i,d:gt.rec},gs.set("ghost."+vt.def.id+"."+Pn[at.cls].id,gt.gd)),gt.rec=[],gt.recT=0}function Py(i){let t=nt.me;if(!nt.trial||nt.state!=="race"||t.finish){gt.ghost&&(gt.ghost.visible=!1);return}let e=nt.time-t.lapStart;if(t.dist>0||gt.rec.length)for(;gt.rec.length<=e*10;)gt.rec.push([+vt.track.wrap(t.dist).toFixed(1),+t.x.toFixed(2),+t.h.toFixed(2),+t.psi.toFixed(3)]);if(gt.ghost&&gt.gd){let n=e*10,s=Math.floor(n),r=gt.gd.d[s],a=gt.gd.d[s+1];if(gt.ghost.visible=!!(r&&a),r&&a){let o=n-s,l=vt.track.gap(r[0],a[0]);of({id:0,dist:r[0]+l*o,x:r[1]+(a[1]-r[1])*o,h:r[2]+(a[2]-r[2])*o,psi:r[3]+(a[3]-r[3])*o,roll:0,pitch:0,stun:0,spin:0},gt.ghost,nt.time)}}}var ge=null,He=0,qe=[],Gn=!1,rh="home",mm=i=>`<s data-d="${i}"><svg viewBox="0 0 16 16"><path d="${i<0?"M12 1v14L3 8z":"M4 1v14l9-7z"}"/></svg></s>`,Iy=(i,t)=>`<button class="row opt" data-i="${t}"><span>${i.label}</span><span class="v">${mm(-1)}<b></b>${mm(1)}</span></button>`,Qc=(i,t)=>e=>{at[i]=(at[i]+e+t)%t},gm=i=>()=>{at[i]=!at[i]},Me=i=>String(i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),th={label:"Ship",val:()=>pf().name,chg:i=>{let t=Am().length;at.team=(Math.min(at.team,t-1)+i+t)%t,_r||Ki()}};var ne="",Jn="",ca=!1,Dm=0;var Ut=new Yc(By),Qn=null,cf=-99,xm=["Dust Devils","Midnight Canyon","Full Throttle","The Rockslide","Slipstream","No Brakes Club","Lava Lamp","Cold Front","Redline","Last Orders"],Ly=()=>xm[Math.floor(Math.random()*xm.length)],Zi={},Qu=0,hf="";function ra(i,t,e,n,s,r){Zi={title:i,value:t||"",max:e,done:n,from:s,hint:r},St("edit");let a=Nt("#ed");a.focus(),a.select()}var go=i=>i==="room"&&!(Ut.live&&Ut.room)?"online":i,uf=i=>{at.name=i||Em(),me.push({name:at.name})},tf={label:"Pilot name",val:()=>at.name,chg:()=>uf(""),act:()=>ra("Pilot name",at.name,14,uf,"online","Everyone in your races sees this. The arrows pick one at random.")},Nm=i=>i&&i.pilot&&!yr(i.u)?ro(i.pilot,26):"",Dy=i=>{let t=i.me?{pilot:me.pilot}:Ut.room&&Ut.room.players.find(e=>e.id===i.pid);return nt&&nt.online?Nm(t):""},vm=i=>yr(i.u)?"Blocked player":i.name,Se=new Jc(Ny(),Qt,i=>{ne=i,ge==="room"&&St("room")});function Ny(){return{get id(){return Ut.id},get live(){return Ut.live},send:i=>Ut.send(i)}}function ff(){Ut.room&&Se.sync(Ut.room.players,yr)}function Uy(i){if(!nt||!nt.online||ge==="results"||nt.me.finish||nt.state!=="race")return null;let t=nt.ships.find(e=>e.pid===i);return t&&!t.finish?{d:Math.abs(t.dist-nt.me.dist),x:t.x-nt.me.x}:null}function Um(){Se.setMic(!Se.mic),Hn(Se.mic?"Mic on":"Mic off",1)}function vr(i,t=!1,e=""){if(!at.terms){hf=i,St("terms");return}Jn=i,ne="",Se.muted.clear(),St("wait");let n=fh();ah=i||at.track==="draft"?"":at.track,Ut.connect(pr,i,n.name,n.team,t,{u:at.uid,title:e,ship:n.ship,pilot:n.pilot})}var ah="",oh=()=>Ut.look(fh());async function Fy(){try{Qn=await Yu()}catch{Qn="off"}ge==="online"&&Fm()}function Fm(){let i=Nt("#rl");if(!i)return;let t=7,e=qe[He]&&qe[He].code;if(qe.length=t,Qn===null){i.innerHTML='<p class="sub">Looking for races\u2026</p>';return}if(Qn==="off"){i.innerHTML='<p class="sub">Can\u2019t reach the race server. Check your connection.</p>';return}let n=Qn;Qn=Qn.filter(s=>!yr(s.u));for(let s of Qn.slice(0,8))qe.push({code:s.code,act:()=>vr(s.code)});i.innerHTML=Qn.length?Qn.slice(0,8).map((s,r)=>{let a=s.n>=s.max,o={name:Me(s.tname||"A canyon")},l=Pn[s.cls]||Pn[0];return`<button class="row race" data-i="${t+r}"><b>${Me(s.title||s.host)}</b><span>${+s.n||1}/${+s.max||8}</span><i>${o.name}, ${l.name}</i><i>${a?"Full":s.phase==="race"?"Racing, join the next":s.auto?"Starts in "+Math.ceil(s.auto/1e3)+"s":"Waiting for racers"}</i></button>`}).join(""):'<p class="sub">No open races right now. Tap Quick race to start one, and others will see it here.</p>',He>=t&&(He=Math.max(t-1,qe.findIndex(s=>s.code&&s.code===e))),Wn()}async function Oy(){let i=Array.isArray(Qn)?Qn:[];try{i=await Yu()}catch{Qn="off",Fm();return}if(ge!=="online")return;let t=i.find(e=>e.phase==="lobby"&&e.n<e.max)||i.find(e=>e.n<e.max);t?vr(t.code):vr("",!0,"")}function ky(){let i=`Race me in Perigee. Room code ${Ut.room.code}: ${pn}/?c=${Ut.room.code}`;if(!Dt.share(i)){let t=()=>{Nt(".room .note").textContent="Invite copied. Paste it to your friends."},e=()=>{Nt(".room .note").textContent="Tell your friends the room code, or send them "+pn+"/?c="+Ut.room.code};try{navigator.clipboard.writeText(i).then(t,e)}catch{e()}}}function By(i){if(i.t==="s"||i.t==="e"){nt&&nt.online&&!Vn&&nt.receive(i);return}if(i.t==="rtc"){Se.signal(i);return}if(i.t==="ice"){Se.servers=i.servers,ff();return}if(i.t==="gone"){if(nt&&nt.online){let t=nt.ships.find(e=>e.pid===i.id);t&&!t.bot&&!t.finish&&Hn(i.drop?t.name+" lost connection":t.name+" left the race",2.5),nt.gone(i.id)}return}if(i.t==="here"){if(nt&&nt.online){let t=nt.ships.find(e=>e.pid===i.id);t&&!t.me&&(nt.here(i.id),Hn(t.name+" is back",2))}return}if(i.t==="drop"){nt&&nt.online&&(nt.detach(),Hn("Connection dropped. Reconnecting",40));return}if(i.t==="resumed"){Se.on&&Ut.send({t:"voice",on:1}),nt&&nt.online&&(nt.attach(Ut.room.players.map(t=>t.id),Ut.room.sim),Hn("Back in the race",2));return}if(i.t==="track"){mn.add(i.def);return}if(i.t==="start"){ne="",wo(i.tname,()=>{at.track=i.track,at.cls=i.cls,vt.id!==i.track&&vs(i.track),Ut.live||Ut.trying?(mf(i),Ut.trying&&nt.detach()):(Ki(),St("online"))});return}if(i.t==="lost"){Se.stop(),ne=i.why,nt&&nt.online?(nt.offline(),Hn("Could not reconnect. Racing the computer now",5)):(["wait","room","player","report"].includes(ge)||Vn)&&(Vn||St("online"));return}if(i.t==="lobby"){if(ff(),nt){nt.online&&nt.assign(i.sim);return}if(ah){let t=ah;ah="",i.host===Ut.id&&t!==i.track&&i.players.length===1&&Ut.send({t:"room",track:t,cls:at.cls,fill:i.fill})}if((at.track!==i.track||vt.id!==i.track)&&mn.find(i.track)&&(at.track=i.track,_r=.35),at.cls=i.cls,Vn)return;if(ge==="wait")i.players.some(t=>t.id===Ut.id&&t.name==="Pilot"&&at.name!=="Pilot")&&(ne="That name isn\u2019t allowed, so you\u2019re Pilot for now."),St("room");else if(ge==="room"){let t=qe[He]&&qe[He].label,e=Nt(".list").scrollTop;St("room"),He=Math.max(0,qe.findIndex(n=>n.label===t)),Wn(),Nt(".list").scrollTop=e}}}function ef(){Dt.lock(!1),Nt("#hud").hidden=!0,Gn=!1,Ut.send({t:"back"}),wo("Docking",()=>{Ut.room&&Ut.room.track!==vt.id&&mn.find(Ut.room.track)&&(at.track=Ut.room.track,vs(at.track)),Ki(),Qt.play("menu"),Ut.live||Ut.close(),St(Ut.live&&Ut.room?"room":"online")})}function vf(i){let t=new URLSearchParams(String(i).replace(/^[^?]*\??/,"")),e=t.get("c"),n=t.get("l");if(Ut.close(),ne="",n){_f(n);return}/^\d{6}$/.test(e||"")?vr(e):St(at.terms?"online":"terms")}function zy(){if(me.me?(at.name=me.me.name,me.ship&&!gs.get("flown",0)&&(gs.set("flown",1),at.team=4,nn&&!nt&&!Vn&&Ki())):at.team===4&&(at.team=0,nn&&!nt&&!Vn&&Ki()),ri(),["account","home"].includes(ge)){let i=He;St(ge),He=Math.min(i,qe.length-1),Wn()}ge==="setup"&&nn&&at.team===4&&Ki(),Ut.room&&ge==="room"&&oh()}async function _f(i){let t=String(i).toUpperCase().replace(/[^A-Z0-9]/g,"");ne="Signing in",St("account");try{let e=await me.call("link/look",{code:t});Om=t,df=e,St("confirm")}catch(e){ne=e.message,St("account")}}var Om="",df=null;async function mr(i,t="account"){if(!Ni){location.href={build:"/admin#build/new",tracks:"/admin#tracks",admin:"/admin"}[i]||"/account#"+i;return}ne="Opening the website",St(t);try{let{code:e}=await me.call("link",{});ne="",Dt.open(`${pn}/account#l=${e}&t=${i}`)}catch(e){ne=e.message}St(t)}async function _m(i){let t=Nt("#au").value.trim(),e=Nt("#ap").value,n=Nt("#an"),s=i?Nt("#ae").value.trim():"";if(!t||!e||i&&!s){n.textContent="Fill in every box.";return}if(i&&!Nt("#ak").checked){n.textContent="Tick the box to agree first.";return}n.textContent=i?"Creating your account":"Signing in";try{let r=me.took(await me.call(i?"signup":"login",{username:t,password:e,...i?{email:s,name:at.name,agree:!0}:{}}));ne="",i&&(ne="You\u2019re in. Check your email for a link to confirm your address."),St("account"),me.flush()}catch(r){Nt("#an")&&(Nt("#an").textContent=r.message)}}var km={account:()=>{let i=me.me,t=()=>{ne="",St("home")};if(!i)return{shade:1,html:`<div class="scr"><div><h2>Account</h2><p class="lead" style="margin-top:12px;max-width:34em">Optional and free. Build your own pilot and ship, keep your stats, and set track records.</p><p class="note bad">${Me(ne)}</p></div><div class="menu">ROWS</div></div>`,rows:Ni?[{label:"Create an account",act:()=>St("signup")},{label:"Sign in",act:()=>St("signin")},{label:"Use a code from the website",act:()=>ra("Sign-in code","",9,s=>{s&&setTimeout(()=>_f(s),0)},"account","On the website, open your account, then Settings, then \u201CGet a code\u201D.")},{label:"Back",act:t}]:[{label:"Create an account",act:()=>{location.href="/account#new"}},{label:"Sign in",act:()=>{location.href="/account"}},{label:"Back",act:t}],back:t};let e=i.stats,n=Oc(e.xp);return{shade:1,html:`<div class="scr"><div class="split"><div class="list">ROWS</div><div class="me"><div class="top">${ro(i.pilot,96,i.name)}<div><h2>${Me(i.name)}</h2><p>Level ${n.level}</p><u><i style="width:${(e.xp-n.from)/(n.to-n.from)*100}%"></i></u></div></div><div class="six">${[[e.races,"Races"],[e.wins,"Wins"],[e.tds,"Takedowns"],[Math.round(e.dist/1e3),"km flown"],[e.podiums,"Podiums"],[e.records,"Records"]].map(([s,r])=>`<p><b>${(+s).toLocaleString("en-GB")}</b>${r}</p>`).join("")}</div><p class="note bad">${Me(ne)}</p></div></div></div>`,rows:[{label:"Build your ship",act:()=>mr("ship")},{label:"Build your pilot",act:()=>mr("pilot")},{label:"All stats and laps",act:()=>mr("stats")},{label:"Sign out",act:async()=>{ne="",await me.out(),St("account")}},{label:"Delete account",act:()=>mr("delete")},{label:"Back",act:t}],back:t}},confirm:()=>({shade:1,html:`<div class="scr"><div><h2>Sign in as ${Me(df.name)}?</h2><p class="lead" style="margin-top:12px">Username ${Me(df.username)}. Only continue if this is your own account.</p></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Yes, sign in",cls:"go",act:async()=>{try{me.took(await me.call("link/use",{code:Om})),ne=""}catch(i){ne=i.message}St("account")}},{label:"No",act:()=>{ne="",St("account")}}],back:()=>St("account")}),signin:()=>({shade:1,html:'<div class="scr"><h2>Sign in</h2><div class="duo"><label>Username<input id="au" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="16"></label><label>Password<input id="ap" type="password" autocomplete="current-password" maxlength="100"></label></div><p class="note bad" id="an" role="alert"></p><div class="menu flat">ROWS</div></div>',rows:[{label:"Sign in",cls:"go",act:()=>_m(!1)},{label:"Forgotten it?",act:()=>Dt.open(pn+"/account#forgot")},{label:"Back",act:()=>St("account")}],back:()=>St("account")}),signup:()=>({shade:1,html:'<div class="scr"><h2>Join Perigee</h2><div class="duo tri"><label>Username<input id="au" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="16"></label><label>Email<input id="ae" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" maxlength="254"></label><label>Password, 8 or more<input id="ap" type="password" autocomplete="new-password" maxlength="100"></label></div><label class="agree"><input id="ak" type="checkbox"><span>I\u2019m 13 or over and I agree to the terms and privacy policy.</span></label><p class="note bad" id="an" role="alert">Everyone can see your username, so don\u2019t use your real name. Your email stays private and is only for resetting your password.</p><div class="menu flat">ROWS</div></div>',rows:[{label:"Create account",cls:"go",act:()=>_m(!0)},{label:"Read the terms",act:()=>Dt.open(pn+"/terms")},{label:"Back",act:()=>St("account")}],back:()=>St("account")}),staff:()=>({shade:1,html:`<div class="scr"><div><h2>${me.me&&me.me.role>1?"Admin":"Track builder"}</h2><p class="lead" style="margin-top:10px">These open in your browser. Tracks you publish are here when you come back.</p><p class="note bad">${Me(ne)}</p></div><div class="menu">ROWS</div></div>`,rows:[{label:"Build a new track",act:()=>mr("build","staff")},{label:"Edit tracks",act:()=>mr("tracks","staff")},...me.me&&me.me.role>1?[{label:"Users, reports and rooms",act:()=>mr("admin","staff")}]:[],{label:"Back",act:()=>{ne="",St("home")}}],back:()=>{ne="",St("home")}}),update:()=>({shade:1,html:`<div class="scr"><div><h2>Update ready</h2><p class="lead" style="margin-top:12px">Perigee ${Me(Ui.name)}</p><ul class="news">${(Ui.notes||[]).slice(0,4).map(i=>`<li>${Me(i)}</li>`).join("")}</ul><p class="note">It downloads in your browser. Open it when it\u2019s finished and tap Update. Your settings and account stay as they are.</p></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Update now",cls:"go",act:()=>Dt.open(pn+"/Perigee.apk?v="+(+Ui.code||0))},{label:"Later",act:()=>St("home")}],back:()=>St("home")}),home:()=>({html:`<div class="scr home${Ui?" tight":""}"><div><h1>Perigee</h1><p class="sub">Anti-gravity racing, a long way up.</p></div><div class="menu">ROWS</div>${me.me&&me.me.role?`<button class="row adm" data-i="${Ui?6:5}">${me.me.role>1?"Admin":"Track builder"}</button>`:""}</div>`,rows:[...Ui?[{label:"Update to version "+Me(Ui.name),act:()=>St("update")}]:[],{label:"Race",act:()=>{at.mode=0,St("setup")}},{label:"Online",act:()=>{ne="",St(at.terms?"online":"terms")}},{label:"Time trial",act:()=>{at.mode=1,St("setup")}},{label:me.me?"Account: "+Me(me.me.name):"Account",act:()=>{ne="",St("account")}},{label:"Settings",act:()=>{rh="home",St("settings")}},...me.me&&me.me.role?[{label:"Admin",ext:1,act:()=>{ne="",St("staff")}}]:[]],back:()=>{Ni&&Dt.quit()}}),setup:()=>({html:`<div class="scr setup"><h2>${at.mode?"Time trial":"Race"}</h2><div class="menu">ROWS</div><p class="note"></p></div><svg class="outline" viewBox="0 0 220 220"><path fill="none" stroke="#f5f1e8" stroke-width="7" stroke-linejoin="round" d="${gf()}"/></svg><div class="stats"></div>`,rows:[{label:"Track",val:()=>lh().name,chg:i=>{at.track=mn.step(at.track,i),_r=.45}},{label:"Class",val:()=>Pn[at.cls].name,chg:i=>{at.cls=Qr[(Qr.indexOf(at.cls)+i+4)%4]}},th,...at.track==="draft"&&!at.mode?[{label:"Rivals",val:()=>Ji?Ji+" computer"+(Ji>1?"s":""):"None",chg:i=>{Ji=(Ji+i+8)%8}}]:[],{label:"Start",cls:"go wide",act:()=>{ri(),eh()}}],upd:()=>{let i=pf(),t=lh(),e=gs.get("best."+t.id+"."+Pn[at.cls].id,0);Nt(".note").textContent=t.id==="draft"&&!at.mode?Ji?`A ${t.laps}-lap race against ${Ji===1?"one computer ship":Ji+" computer ships"}.`:"The track is all yours, for as long as you like.":[t.place+". ",Pn[at.cls].note+" ",i.from+". ",t.place+". "+(vt.id===t.id?(vt.track.length/1e3).toFixed(1)+" km, "+(at.mode?3:t.laps)+" laps. ":"")][Math.min(3,He)]+(e?"Your best lap: "+vn(e):""),Nt(".stats").innerHTML=`<p class="x">${i.name}</p>`+[["Top speed","speed"],["Thrust","accel"],["Handling","handling"],["Shield","shield"]].map(([n,s])=>`<div>${n}<u><i style="width:${i[s]*100}%"></i></u></div>`).join("")},back:()=>St("home")}),online:()=>({shade:1,html:`<div class="scr"><h2>Online</h2><div class="split room"><div class="list">ROWS</div><div class="races"><p class="hd">Races to join</p><div id="rl"></div><p class="note bad">${Me(ne)}</p></div></div></div>`,rows:[{label:"Quick race",cls:"go",act:Oy},{label:"Host a race",act:()=>{ne="",St("host")}},{label:"Enter a room code",act:()=>{Jn="",St("join")}},{label:"Play on a TV",act:()=>{ne="",St("tvhelp")}},tf,th,{label:"Back",act:()=>St("home")}],live:()=>{ti-cf>3.5&&(cf=ti,Fy())},back:()=>St("home")}),tvhelp:()=>({shade:1,html:`<div class="scr"><div><h2>Play on a TV</h2><ol class="news"><li>On the TV\u2019s web browser, or a laptop plugged into it, open <b>${pn.replace(/^https?:\/\//,"")}/tv</b></li><li>Point your phone\u2019s camera at the square on the TV, or enter its code here.</li><li>Up to four phones can join. Tilt to steer, and watch the TV.</li></ol></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Enter the TV\u2019s code",cls:"go",act:()=>ra("TV code","",6,i=>{let t=i.toUpperCase().replace(/[^A-Z0-9]/g,"");t&&(Ni?Dt.open(pn+"/pad?c="+t):location.href="/pad?c="+t)},"tvhelp","Five letters and numbers, shown on the TV.")},{label:"Back",act:()=>St("online")}],back:()=>St("online")}),host:()=>({shade:1,html:'<div class="scr"><h2>Host a race</h2><div class="split"><div class="list">ROWS</div><p class="lead" id="hn"></p></div></div>',rows:[{label:"Open the room",cls:"go",act:()=>vr("",!!at.pub,at.title)},{label:"Room name",val:()=>at.title||at.name+"\u2019s race",chg:()=>{at.title=Ly()},act:()=>ra("Room name",at.title,24,i=>{at.title=i},"host","Leave it empty to use your own name.")},{label:"Who can join",val:()=>at.pub?"Anyone":"Invite only",chg:()=>{at.pub=at.pub?0:1}},{label:"Back",act:()=>St("online")}],upd:()=>{Nt("#hn").textContent=at.pub?"Shows in the list of races for everyone to join. Voice chat is off.":"Only people with the invite or room code can join. Voice chat is available."},back:()=>St("online")}),edit:()=>({shade:1,html:`<div class="scr"><div class="edit"><label for="ed">${Me(Zi.title)}</label><input id="ed" maxlength="${Zi.max}" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" value="${Me(Zi.value)}"><p class="note">${Me(Zi.hint||"")}</p></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Save",cls:"go",act:()=>{let i=Nt("#ed").value.replace(/[^\p{L}\p{N} '_.!\-]/gu,"").replace(/\s+/g," ").trim().slice(0,Zi.max);Zi.done(i),ri(),St(go(Zi.from))}},{label:"Cancel",act:()=>St(go(Zi.from))}],back:()=>St(go(Zi.from))}),terms:()=>({shade:1,html:'<div class="scr"><h2>Before you race online</h2><p class="lead">Keep names and voice chat friendly. No abuse, hate, sexual content or cheating. You can block or report anyone from the room, and people who break the rules can be banned. You need to be 13 or over.</p><div class="menu flat">ROWS</div></div>',rows:[{label:"Agree and continue",cls:"go",act:()=>{at.terms=1,ri();let i=hf;hf="",i?vr(i):St("online")}},{label:"Read the full terms",act:()=>Dt.open(pn+"/terms")},{label:"Back",act:()=>St("home")}],back:()=>St("home")}),player:()=>{let i=(Ut.room?Ut.room.players:[]).find(e=>e.id===Qu)||{id:0,name:"Player",u:""},t=yr(i.u);return{shade:1,html:`<div class="scr"><h2>${Me(vm(i))}</h2><p class="note">${Me(ne)}</p><div class="menu">ROWS</div></div>`,rows:[...i.voice?[{label:Se.muted.has(i.id)?"Unmute voice":"Mute voice",act:()=>{Se.muted.has(i.id)?Se.muted.delete(i.id):Se.muted.add(i.id),St("player")}}]:[],{label:t?"Unblock player":"Block player",act:()=>{at.blocked=t?at.blocked.filter(e=>e!==i.u):[...at.blocked,i.u].slice(-200),ri(),ne=t?"Unblocked.":"Blocked. Their name is hidden, you won\u2019t hear them, and rooms they host won\u2019t show in your list.",ff(),St("player")}},{label:"Report player",act:()=>{ne="",St("report")}},{label:"Back",act:()=>{ne="",St(go("room"))}}],back:()=>{ne="",St(go("room"))}}},report:()=>{let i=t=>()=>{Ut.send({t:"report",id:Qu,why:t}),ne="Reported. Thank you. You can block them too.",St("player")};return{shade:1,html:'<div class="scr"><h2>What\u2019s wrong?</h2><div class="menu">ROWS</div></div>',rows:[{label:"Offensive name",act:i("name")},{label:"Abusive voice chat",act:i("voice")},{label:"Offensive room name",act:i("room")},{label:"Cheating",act:i("cheat")},{label:"Cancel",act:()=>St("player")}],back:()=>St("player")}},join:()=>({shade:1,cols:5,html:'<div class="scr"><h2>Room code</h2><p class="code" aria-live="polite"></p><div class="pad10">ROWS</div></div>',rows:[..."1234567890"].map(i=>({label:i,cls:"key",act:()=>{Jn.length<6&&(Jn+=i),Jn.length===6&&vr(Jn)}})).concat([{label:"Delete",cls:"key w2",act:()=>{Jn=Jn.slice(0,-1)}},{label:"Back",cls:"key w2",act:()=>St("online")}]),upd:()=>{Nt(".code").textContent=(Jn+"\u2013\u2013\u2013\u2013\u2013\u2013").slice(0,6).replace(/(...)/,"$1 ")},back:()=>{Jn?(Jn=Jn.slice(0,-1),Wn()):St("online")}}),wait:()=>({shade:1,html:`<div class="scr"><h2>Connecting</h2><p class="lead">${Jn?"Joining room "+Me(Jn):"Opening a room"}</p><div class="menu flat">ROWS</div></div>`,rows:[{label:"Cancel",act:()=>{Ut.close(),St("online")}}],back:()=>{Ut.close(),St("online")}}),room:()=>{let i=Ut.room,t=i.host===Ut.id,e=i.phase!=="lobby",n=o=>l=>{let c={t:"room",track:i.track,cls:i.cls,fill:i.fill};c[o]=o==="fill"?1-c[o]:o==="track"?mn.step(i.track,l):(c[o]+l+3)%3,Ut.send(c)},s=[...t?[{label:"Start race",cls:"go",act:()=>Ut.send({t:"go"})},{label:"Track",val:()=>i.tname,chg:n("track")},{label:"Class",val:()=>Pn[i.cls].name,chg:n("cls")},{label:"Computer rivals",val:()=>i.fill?"Fill the grid":"None",chg:n("fill")}]:[],{...th,chg:o=>{th.chg(o),oh()}},...i.pub?[]:[{label:"Voice chat",val:()=>Se.on?"On":"Off",chg:async()=>{Se.on?Se.stop():await Se.start(),ge==="room"&&Wn()}}],{...tf,chg:()=>{tf.chg(),oh()},act:()=>ra("Pilot name",at.name,14,o=>{uf(o),oh()},"room")},...t?[{label:"Room name",act:()=>ra("Room name",at.title||i.title,24,o=>{at.title=o,Ut.send({t:"room",track:i.track,cls:i.cls,fill:i.fill,title:o})},"room")}]:[],{label:"Invite friends",act:ky},{label:"Leave room",act:()=>{Se.stop(),Ut.close(),ne="",St("online")}}],r=s.length,a=i.players.map(o=>({label:o.name,ext:1,act:()=>{o.id!==Ut.id&&(Qu=o.id,ne="",St("player"))}}));return{shade:1,html:`<div class="scr"><div class="split room"><div class="list">ROWS</div><div class="side"><p class="hd">${Me(yr((i.players.find(o=>o.id===i.host)||{}).u)?"Room":i.title)}</p><p class="code">${Me(i.code.replace(/(...)/,"$1 "))}</p><div class="ppl">${i.players.map((o,l)=>`<button class="row who${o.id===Ut.id?" me":""}" data-i="${r+l}"><b>${Nm(o)}${Me(vm(o))}</b><span>${o.voice?'<svg class="mic" viewBox="0 0 24 24" aria-label="Voice on"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V22h2v-3.1A7 7 0 0 0 19 12z"/></svg>':""}${o.racing?"Racing":o.id===i.host?"Host":o.ship?"Own ship":$n[o.team]?$n[o.team].name:""}</span></button>`).join("")}</div><p class="note bad">${Me(ne)}</p><p class="note" id="rn">${e?"A race is still running. The next one can start when everyone has finished.":t?i.players.length<2?i.pub?"Your race is in the public list. Wait for others, or start now against the computer.":"Private room. Send the invite. Tap a player to mute, block or report.":"":`${Me(i.tname)}, ${Pn[i.cls].name} class. Waiting for the host to start.`}</p></div></div></div>`,rows:[...s,...a],live:()=>{let o=Ut.room;if(o&&o.auto&&o.phase==="lobby"){let l="Starts by itself in "+Math.max(0,Math.ceil((o.auto-Ut.now())/1e3))+" seconds";Nt("#rn").textContent!==l&&(Nt("#rn").textContent=l)}},back:()=>{Se.stop(),Ut.close(),ne="",St("online")}}},settings:()=>({shade:1,html:'<div class="scr"><h2>Settings</h2><div class="split"><div class="list">ROWS</div><div><p style="margin-bottom:10px">Tilt right now</p><div class="live"><i></i></div><p id="padn" class="sub" style="margin-top:18px"></p></div></div></div>',rows:[{label:"Phone steering",val:()=>["Tilt","Touch"][at.steer],chg:Qc("steer",2)},{label:"Tilt response",val:()=>["Gentle","Normal","Quick","Twitchy"][at.sens],chg:Qc("sens",4)},{label:"Tilt centre",val:()=>Math.abs(at.zero)<.01?"Level":Math.round(at.zero*57)+"\xB0 offset",chg:()=>{at.zero=0},act:()=>Dt.calibrate(),tip:"Hold the phone how you like to play, then tap here."},{label:"Steering assist",val:()=>["Off","Light","Strong"][at.assist],chg:Qc("assist",3)},{label:"Controller auto-thrust",val:()=>at.auto?"On":"Off",chg:gm("auto")},{label:"Camera",val:()=>["Close","Far","Nose"][at.view],chg:Qc("view",3)},{label:"Music",val:()=>at.music||"Off",chg:i=>{at.music=ze(at.music+i,0,10),Qt.setVol(at)}},{label:"Effects",val:()=>at.fx||"Off",chg:i=>{at.fx=ze(at.fx+i,0,10),Qt.setVol(at)}},{label:"Takedown replays",val:()=>at.replay?"On":"Off",chg:gm("replay")},{label:"Vibration",val:()=>at.buzz?"On":"Off",chg:i=>{at.buzz=!at.buzz,Dt.buzz(60)}},{label:"Graphics",val:()=>["Fast","Full"][at.gfx],chg:i=>{at.gfx=1-at.gfx,gr=1,hn.dispose(),hn=new dr(ji,at.gfx),hn.out.uniforms.bg.value=vt.th.bloom||1,xs()}},{label:"Controls guide",act:()=>St("controls")},{label:"Done",cls:"go",act:()=>ym()}],live:()=>{Nt(".live i").style.left=ze(50+(Dt.rawTilt-at.zero)/.9*50,0,100)+"%";let i=(Dt.pad?"Controller connected: "+Dt.pad.replace(/\(.*/,""):"No controller connected. Pair it in Android\u2019s Bluetooth settings, or plug it in by USB.")+(Dt.hasTilt?"":" No tilt sensor found yet.");Nt("#padn").textContent!==i&&(Nt("#padn").textContent=i)},back:()=>ym()}),controls:()=>({shade:1,html:'<div class="scr"><h2>Controls</h2><div class="split" style="grid-template-columns:1fr 1fr"><div class="keys"><h3>Phone</h3><b>Tilt</b><span>Steer, like a wheel</span><b>Lower corners</b><span>Left and right airbrakes. Hold both to brake</span><b>Round button</b><span>Use the item you picked up</span><b>Green cross</b><span>Turn it into energy instead</span><b>Thrust</b><span>Automatic</span></div><div class="keys"><h3>Xbox controller</h3><b>Left stick</b><span>Steer</span><b>RT or A</b><span>Thrust</span><b>LB, RB</b><span>Airbrakes</span><b>LT</b><span>Brake</span><b>X</b><span>Use item</span><b>B</b><span>Absorb it as energy</span><b>Y</b><span>Change camera</span><b>Menu</b><span>Pause</span></div></div><div class="menu">ROWS</div></div>',rows:[{label:"Back",cls:"go",act:()=>St("settings")}],back:()=>St("settings")}),pause:()=>({shade:1,html:`<div class="scr"><h2>${ca?"Still racing":"Paused"}</h2><div class="menu">ROWS</div></div>`,rows:ca?[{label:"Resume",act:xo},{label:"Set tilt centre here",act:()=>{Dt.calibrate(),ri(),xo()}},{label:"Settings",act:()=>{rh="pause",St("settings")}},{label:"Leave race",act:ef}]:[{label:"Resume",act:xo},{label:"Set tilt centre here",act:()=>{Dt.calibrate(),ri(),xo()}},{label:"Restart",act:()=>eh()},{label:"Settings",act:()=>{rh="pause",St("settings")}},{label:"Leave race",act:vo}],back:xo}),results:()=>{let i=nt.results(),t=nt.me;if(ca){let e=()=>`<tr><th></th><th>${Me(vt.def.name)}</th><th>Time</th><th>Best lap</th><th>Takedowns</th></tr>`+nt.results().map((s,r)=>`<tr${s.ship.me?' class="me"':""}><td>${r+1}</td><td>${Dy(s.ship)}${Me(s.ship.me?at.name:s.ship.name)}</td><td>${s.ship.finish?vn(s.time):s.ship.out?"Out of time":"Racing"}</td><td>${vn(s.best)}</td><td>${s.ship.tds||""}</td></tr>`).join(""),n=0;return{shade:1,html:`<div class="scr"><div class="split"><div><table class="tbl">${e()}</table></div><div style="display:flex;flex-direction:column;justify-content:space-between"><div><h2 id="rk">${yo[t.rank]}</h2><p class="sub">${t.out?"The race closed 60 seconds after the winner.":gt.newBest?"New best lap: "+vn(gt.best):""}</p><p class="sub" id="news">${Me(ps)}</p></div><div class="menu">ROWS</div></div></div></div>`,rows:[{label:Ut.live?"Back to room":"Done",act:ef},{label:"Main menu",act:vo}],back:ef,live:()=>{ti-n>.5&&nt&&(n=ti,Nt(".tbl").innerHTML=e(),Nt("#rk").textContent=yo[nt.me.rank])}}}return{shade:1,html:`<div class="scr"><div class="split"><div><table class="tbl"><tr><th></th><th>${Me(vt.def.name)}</th><th>Time</th><th>Best lap</th>${nt.trial?"":"<th>Takedowns</th>"}</tr>${nt.trial?t.laps.map((e,n)=>`<tr${e===Math.min(...t.laps)?' class="me"':""}><td>${n+1}</td><td>Lap</td><td>${vn(e)}</td><td></td></tr>`).join(""):i.map((e,n)=>`<tr${e.ship.me?' class="me"':""}><td>${n+1}</td><td>${Me(e.ship.me?at.name:e.ship.name)}</td><td>${vn(e.time)}</td><td>${vn(e.best)}</td><td>${e.ship.tds||""}</td></tr>`).join("")}</table></div><div style="display:flex;flex-direction:column;justify-content:space-between"><div><h2>${nt.trial?vn(t.finish):yo[t.rank]}</h2><p class="sub">${gt.newBest?"New best lap: "+vn(gt.best):"Your best lap: "+vn(gt.best)}</p><p class="sub" id="news">${Me(ps)}</p></div><div class="menu">ROWS</div></div></div></div>`,rows:[{label:"Race again",act:()=>eh()},{label:"Next track",act:()=>{at.track=mn.step(at.track,1),ri(),eh()}},{label:"Menu",act:vo}],back:vo}}};function ym(){ri(),nt&&(nt.assist=[0,.45,.8][at.assist]),St(rh)}var gn=null,_r=0;function St(i){i==="home"&&Ui&&!lm&&(lm=!0,i="update"),i==="online"&&Ui&&9<Ui.min&&(ne="",i="update"),ge=i,i==="online"&&(cf=-99);let t=Nt("#ui");if(!i){t.innerHTML="",t.className="",t.hidden=!0,gn=null,qe=[];return}gn=km[i](),qe=gn.rows,He=i==="setup"?qe.length-1:0,t.hidden=!1,t.className=gn.shade?"shade":"",t.innerHTML=gn.html.replace("ROWS",()=>qe.filter(e=>!e.ext).map((e,n)=>e.val?Iy(e,n):`<button class="row ${e.cls||""}" data-i="${n}">${e.label}</button>`).join("")),Wn()}function Wn(i){document.querySelectorAll("#ui .row").forEach((t,e)=>{t.classList.toggle("on",e===He);let n=qe[e];n.val&&(t.querySelector("b").textContent=n.val()),i&&e===He&&t.scrollIntoView({block:"nearest"})}),gn&&gn.upd&&gn.upd()}var uh=i=>{let t=qe[He];t&&t.chg&&(t.chg(i),Qt.sfx("move"),ri(),ge&&Wn())},yf=()=>{let i=qe[He];if(i)if(Qt.sfx("ok"),i.act){let t=ge;i.act(),ge&&(i.val||ge===t&&gn.cols)&&Wn()}else i.chg&&uh(1)};Nt("#ui").addEventListener("click",i=>{let t=i.target.closest(".row");if(!t)return;Dt.mode==="pad"&&(Dt.mode="tilt"),He=+t.dataset.i;let e=i.target.closest("s");Wn(),e&&qe[He].chg?uh(+e.dataset.d):yf()});function Hy(){let i=Dt.nav,t=Dt.hit;if(gn){if(gn.cols){let e=(i.right?1:0)-(i.left?1:0)+(i.down?gn.cols:0)-(i.up?gn.cols:0);e&&(He=ze(He+e,0,qe.length-1),Qt.sfx("move"),Wn())}else(i.up||i.down)&&(He=(He+(i.down?1:-1)+qe.length)%qe.length,Qt.sfx("move"),Wn(!0));i.left&&uh(-1),i.right&&uh(1),t.a||t.menu&&ge!=="pause"&&ge!=="home"?(Dt.hit={},yf()):(t.b||t.back||t.menu&&ge==="pause")&&(Dt.hit={},Qt.sfx("back"),gn.back&&gn.back())}}function ha(){if(!(!nt||Gn||nt.me.finish||nt.me.out||Vn)){if(ca){ge||(Nt("#hud").hidden=!0,St("pause"));return}Gn=!0,Nt("#hud").hidden=!0,Qt.engine(!1,0,0,0,0),St("pause")}}function xo(){Gn=!1,Nt("#hud").hidden=!1,St(null),Kn.n=0}function vo(){Se.stop(),Ut.close(),Dt.lock(!1),Nt("#hud").hidden=!0,Gn=!1,wo("Docking",()=>{vt.id!==at.track&&vs(at.track),Ki(),Qt.play("menu"),St("home")})}function eh(){wo(lh().name,()=>{vt.id!==at.track&&(vs(at.track),hh=null),mf()})}function wo(i,t){Vn=!0;let e=Nt("#veil");e.querySelector("span").textContent=i,e.className="",Nt("#ui").hidden=!0,setTimeout(()=>{t(),So(),requestAnimationFrame(()=>{e.className="off",Vn=!1,ua=performance.now(),Kn.n=0})},380)}for(let[i,t]of[["#zl","l"],["#zr","r"]]){let e=Nt(i),n=()=>{Dt.touch[t]=!1,e.classList.remove("on")};e.addEventListener("pointerdown",s=>{Dt.mode="tilt";try{e.setPointerCapture(s.pointerId)}catch{}Dt.touch[t]=!0,e.classList.add("on")});for(let s of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(s,n)}Nt("#item").addEventListener("pointerdown",()=>{Dt.touchHit.x=1});Nt("#absorb").addEventListener("pointerdown",()=>{Dt.touchHit.b=1});Nt("#mic").addEventListener("pointerdown",Um);Nt("#pauseB").addEventListener("click",()=>{Dt.mode=Dt.mode==="pad"?"tilt":Dt.mode,ha()});addEventListener("keydown",i=>{ge==="join"&&/^\d$/.test(i.key)&&(qe["1234567890".indexOf(i.key)].act(),ge==="join"&&Wn())});Ni&&document.body.classList.add("app");Nt("#turn").addEventListener("click",async()=>{try{await document.documentElement.requestFullscreen({navigationUI:"hide"}),await screen.orientation.lock("landscape")}catch{Nt("#turn").style.display="none"}});addEventListener("contextmenu",i=>i.preventDefault());var Bm=()=>{Qt.start(),Dt.ask()};addEventListener("pointerdown",Bm);addEventListener("keydown",Bm);document.addEventListener("visibilitychange",()=>{Se.hush(document.hidden),document.hidden?(ha(),Qt.hold(!0)):(Qt.hold(!1),ua=performance.now())});window.perigeePause=()=>{Se.hush(!0),ha(),Qt.hold(!0)};var bm=0;window.perigeeResume=()=>{me.sync(),Rm(),mn.refresh().then(()=>{ge==="setup"&&Wn()}),clearTimeout(bm),bm=setTimeout(()=>{nt&&!nt.me.finish&&innerWidth>innerHeight&&Dt.lock(!0)},1500),Se.hush(!1),Qt.hold(!1),ua=performance.now()};addEventListener("resize",()=>xs());var ua=0,ti=0,Mm=9,Sm=0,Kn={n:0,t:0};function Vy(i){if(Gn||Vn||!nt)return;if(Kn.n++,Kn.n<40){Kn.t=0;return}if(Kn.t+=i,Kn.n<130)return;let t=Kn.t/90;Kn.n=39,Kn.t=0,t>20.5&&gr>.5?(gr=Math.max(.5,gr*(t>30?.72:.85)),xs(),Kn.n=0):t>24&&at.gfx&&(at.gfx=0,gr=.8,hn.dispose(),hn=new dr(ji,0),hn.out.uniforms.bg.value=vt.th.bloom||1,xs(),ri(),Kn.n=0)}var nf=!1,wm=0,Tm=0;function zm(i){if((innerWidth!==wm||innerHeight!==Tm)&&(wm=innerWidth,Tm=innerHeight,xs()),ti+=i,Dt.poll(i),Dt.pad&&!nf&&!nt&&ti>1&&Qt.sfx("pickup"),!Dt.pad&&nf&&Dt.mode==="pad"&&(Dt.mode="tilt",nt&&!Gn&&ha()),nf=!!Dt.pad,Object.keys(Dt.hit).length&&Qt.start(),Se.on&&(Sm+=i)>.12){Sm=0,Se.update(Uy);let t=Se.mic?"on":"off";_n.mic!==t&&(_n.mic=t,Nt("#mic").className=t)}if(_n.mic!==void 0&&!Se.on&&(_n.mic=void 0,Nt("#mic").className=""),ge&&(Hy(),gn&&gn.live&&gn.live()),!nt&&!Vn&&(Mm+=i)>.5){Mm=0;let t=Dt.link();t&&vf(t)}if(_r>0&&(_r-=i)<=0&&(_r=0,vt.id!==at.track)){let t=He,e=ge;!nt&&e&&wo(lh().name,()=>{vs(at.track),Ki(),St(e==="room"&&!Ut.live?"online":e==="wait"&&Ut.room?"room":e),He=Math.min(t,qe.length-1),Wn()})}if(Ze.on&&nt&&!Gn&&!Vn)if(Object.keys(Dt.hit).some(t=>t!=="up"&&t!=="down"))Dt.hit={},Ze.stop();else{So(i);return}if(nt&&!Gn&&!Vn){if(Ze.ease<1&&(Ze.ease=Math.min(1,Ze.ease+i*.9),i*=Ze.ease),!ge){Dt.hit.up&&Se.on&&Um();let t=Dt.hit;(t.menu||t.back)&&ha(),nt.me.out&&(t.x=t.b=0),t.x&&nt.use(nt.me),t.b&&nt.absorb(nt.me),(t.y||t.view)&&(at.view=(at.view+1)%3,ri()),nt.state==="grid"&&_n.mode!==Dt.mode&&(_n.mode=Dt.mode,sf())}if(!Gn){let t=nt.online&&(Ut.live||Ut.trying),e=t?(Ut.now()-Dm)/1e3:0;t&&nt.state==="grid"&&Math.abs(nt.count+e)>.1&&(nt.count=-e),t&&nt.state==="grid"&&e<-4?Nt("#hint").textContent="Waiting for everyone":t&&nt.state==="grid"&&Nt("#hint").textContent==="Waiting for everyone"&&sf(),!nt.me.finish&&!nt.me.out&&Object.assign(nt.me.in,ge?{steer:0,thrust:0,abL:0,abR:0}:Dt.drive()),nt.update(i),t&&nt.state==="race"&&(nt.time=e),Cy(),nt.state==="race"&&Ze.record(),nt.online&&Ut.tick(nt,i),nt.online&&!nt.me.finish&&!nt.me.out&&nt.ships.some(n=>n.pid&&!n.bot&&n.finish&&nt.time>n.finish+60)&&(nt.me.out=!0,nt.me.item=null,Hn("Out of time",3),Ut.send({t:"done"}),Lm(),gt.ending=2.5),Py(i),gt.ending&&(gt.ending-=i)<=0&&(gt.ending=0,Nt("#hud").hidden=!0,Dt.lock(!1),St("results"))}}So(i)}function So(i=0){if(vt){vt.u.time.value=ti;{let t=nt?nt.me:nn&&nn.ship;if(t){let e=vt.track,n=Math.floor(e.wrap(t.dist)/e.ds/e.sunStep)%e.sunAt.length,s=e.cave(e.wrap(t.dist),t.x),r=e.sunAt[n]*s;vt.lit+=(r-vt.lit)*(i?1-Math.exp(-i*8):1),vt.sun.intensity=vt.th.sunPow*.55*(.1+.9*vt.lit)}}if(nt&&gt){let t=nt.me;if(Ze.on&&!Gn){let e=Ze.step(i);Ze.on&&(Ze.camera(i||.016),sh(gt,Ze.ships,ti,e))}else(!Gn||i===0)&&(Im(i||.016,ti),sh(gt,nt.ships,ti,Gn?0:i),gt.pads.update(nt.time+ti*0));Nt("#hud").hidden||(Ey(i),xf.length&&Ry()),gt.hit*=Math.exp(-i*3.5),hn.out.uniforms.hit.value=gt.hit,Qt.engine(!Gn&&!ge&&!Ze.on,t.vs/nt.cls.v,t.thrust,t.boostT>0,t.scrape)}else nn&&(xr=nn.sparks,wy(ti),sh(nn,[nn.ship],ti,i),Qt.engine(!1,0,0,0,0),hn.out.uniforms.hit.value=0);vt.dust.u.cam.value.copy(ie.position),vt.sky.group.position.copy(ie.position),hn.out.uniforms.tm.value=ti*60%100,ie.updateMatrixWorld(),hn.render(ai,ie)}}function Hm(i){if(requestAnimationFrame(Hm),Vn&&!nt&&!nn)return;let t=i-ua;ua=i,!(t<=0)&&(Vy(t),zm(Math.min(t/1e3,.05)))}var Gy={get W(){return vt},get race(){return nt},get R(){return gt},get show(){return nn},get scale(){return gr},set:at,sound:Qt,input:Dt,renderer:ji,scene:ai,camera:ie,tracks:mn,loadWorld:vs,clearRace:la,makeField:_o,drawField:sh,raceCamera:Im,glowC:Cm,fmt:vn,ORD:yo,esc:Me,get mapPts(){return Mo},mapPath:gf,eyes(i){ch=i},showField(i,t){la(),nn=_o(i),nn.ship=t},startCouch(i){return la(),Ze.clear(),ca=bo=!1,nt=new Bs(vt.track,{...i,couch:!0}),gt=_o(nt.ships),gt.pads=qu(vt.track,nt,vt.th),ai.add(gt.pads.group),gt.hit=0,gt.wrecks=0,Qt.play(vt.def.theme),nt}};async function Wy(){try{await Promise.race([Promise.all([document.fonts.load("900 40px Archivo"),document.fonts.load("500 16px Archivo")]),new Promise(t=>setTimeout(t,2500))])}catch{}if(nh=await Np(["cliff_c","cliff_n","basalt_c","basalt_n","icewall_c","icewall_n","sand_c","sand_n","ash_c","ash_n","snow_c","snow_n","rubble_c","rubble_n","crack"]),await new Promise(t=>setTimeout(t,60)),window.__tv){at.gfx=Ce?0:1,hn.dispose(),hn=new dr(ji,at.gfx),mn.find(at.track)||(at.track="rust"),vs(at.track),xs=()=>{};let{TV:t}=await Promise.resolve().then(()=>(am(),rm));await t(Gy,hn);return}let i=!Ni&&new URLSearchParams(location.search).get("draft")&&mn.draft();if(i&&(at.track="draft"),vs(at.track),Ki(),St("home"),Ni&&Qt.start(),Qt.play("menu"),So(),!Ni&&/^http/.test(location.protocol)){let t=new URLSearchParams(location.search).get("c");t&&vf("?c="+t)}me.sync(),Rm(),mn.refresh().then(()=>{mn.find(at.track)||(at.track="rust"),ge==="setup"&&Wn()}),i&&(at.mode=0,St("setup")),Nt("#veil").className="off",ua=performance.now(),window.__test||requestAnimationFrame(Hm),window.__ready=!0}window.__test&&(window.__g={sound:Qt,N:Ut,A:me,tracks:mn,useCode:_f,get want(){return _r},S:km,V:Se,RP:Ze,openLink:vf,get rows(){return qe},get list(){return Qn},act:yf,get loading(){return Vn},get race(){return nt},get R(){return gt},get W(){return vt},set:at,input:Dt,tick:zm,go:St,startRace:mf,loadWorld:vs,showcase:Ki,frameOnce:So,resize:xs,pause:ha,toMenu:vo,get screenId(){return ge},renderer:ji,camera:ie,get focus(){return He},rec:()=>gt.rec});Wy().catch(i=>{Nt("#veil span").textContent="Could not start: "+i.message+". Update Android System WebView in the Play Store and try again.",console.error(i)});})();
