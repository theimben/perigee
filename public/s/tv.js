(()=>{var x0=Object.create;var Lh=Object.defineProperty;var v0=Object.getOwnPropertyDescriptor;var _0=Object.getOwnPropertyNames;var y0=Object.getPrototypeOf,b0=Object.prototype.hasOwnProperty;var M0=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var as=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var w0=(i,t)=>{for(var e in t)Lh(i,e,{get:t[e],enumerable:!0})},S0=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of _0(t))!b0.call(i,s)&&s!==e&&Lh(i,s,{get:()=>t[s],enumerable:!(n=v0(t,s))||n.enumerable});return i};var T0=(i,t,e)=>(e=i!=null?x0(y0(i)):{},S0(t||!i||!i.__esModule?Lh(e,"default",{value:i,enumerable:!0}):e,i));function E0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function R0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lp(){let i=Ba("canvas");return i.style.display="block",i}function Uu(...i){let t="THREE."+i.shift();Xr?Xr("log",t,...i):console.log(t,...i)}function cp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Gt(...i){i=cp(i);let t="THREE."+i.shift();if(Xr)Xr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=cp(i);let t="THREE."+i.shift();if(Xr)Xr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qi(...i){let t=i.join(" ");t in Zf||(Zf[t]=!0,Gt(...i))}function hp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function go(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function C0(i,t){return(i%t+t)%t}function Nh(i,t,e){return(1-e)*i+e*t}function Wc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ku(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function P0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ku(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function I0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ku(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function L0(){let i={enabled:!0,workingColorSpace:Fa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?Oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fa]:{primaries:t,whitePoint:n,transfer:Oa,toXYZ:Kf,fromXYZ:jf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:Kf,fromXYZ:jf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Fh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}function Vh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Jh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ir.fromArray(i,r);let o=s.x*Math.abs(ir.x)+s.y*Math.abs(ir.y)+s.z*Math.abs(ir.z),l=t.dot(ir),c=e.dot(ir),h=n.dot(ir);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Z0(i,t,e,n,s,r,a,o){let l;if(t.side===gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===zs,o),l===null)return null;hl.copy(o),hl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(hl);return c<e.near||c>e.far?null:{distance:c,point:hl.clone(),object:i}}function ul(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,il),i.getVertexAttribute("position",l,sl),i.getVertexAttribute("position",c,rl);let h=Z0(i,t,e,n,il,sl,rl,fd);if(h){let f=new J;Ga.getBarycoord(fd,il,sl,rl,f),s&&(i.getVertexAttribute("uv",o,al),i.getVertexAttribute("uv",l,ol),i.getVertexAttribute("uv",c,ll),h.uv=new qt().addScaledVector(al,f.x).addScaledVector(ol,f.y).addScaledVector(ll,f.z)),r&&(i.getVertexAttribute("uv1",o,al),i.getVertexAttribute("uv1",l,ol),i.getVertexAttribute("uv1",c,ll),h.uv1=new qt().addScaledVector(al,f.x).addScaledVector(ol,f.y).addScaledVector(ll,f.z)),a&&(i.getVertexAttribute("normal",o,cd),i.getVertexAttribute("normal",l,hd),i.getVertexAttribute("normal",c,ud),h.normal=new J().addScaledVector(cd,f.x).addScaledVector(hd,f.y).addScaledVector(ud,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new J,materialIndex:0};Ga.getNormal(il,sl,rl,u.normal),h.face=u,h.barycoord=f}return h}function ml(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Bl.fromBufferAttribute(o,s),zl.fromBufferAttribute(o,r),e.distanceSqToSegment(Bl,zl,nu,xd)>n)return;nu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(nu);if(!(c<t.near||c>t.far))return{distance:c,point:xd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function bd(i,t,e,n,s,r,a){let o=lu.distanceSqToPoint(i);if(o<e){let l=new J;lu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function ur(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Md(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Md(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Nn(i){let t={};for(let e=0;e<i.length;e++){let n=ur(i[e]);for(let s in n)t[s]=n[s]}return t}function Md(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function j0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}function Br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function vl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function pp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function eg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ng(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=pp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=eg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function wd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Sd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function zu(i,t,e,n){let s=ug(n);switch(e){case Pu:return i*t;case cc:return i*t/s.components*s.byteLength;case hc:return i*t/s.components*s.byteLength;case Gs:return i*t*2/s.components*s.byteLength;case uc:return i*t*2/s.components*s.byteLength;case lo:return i*t*3/s.components*s.byteLength;case Li:return i*t*4/s.components*s.byteLength;case fc:return i*t*4/s.components*s.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pc:case gc:return Math.max(i,16)*Math.max(t,8)/4;case dc:case mc:return Math.max(i,8)*Math.max(t,8)/2;case xc:case vc:case yc:case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _c:case po:case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fc:case Oc:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zc:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mo:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ug(i){switch(i){case Zn:case Au:return{byteLength:1,components:1};case ea:case Ru:case Gn:return{byteLength:2,components:1};case oc:case lc:return{byteLength:2,components:4};case Ii:case ac:case Vn:return{byteLength:4,components:1};case Cu:case oo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Cd,fu,Pd,so,Id,Qr,zs,gn,hn,lr,ta,Hs,du,pu,Ld,cr,Dd,Nd,Ud,kd,Fd,Od,Bd,zd,mu,gu,Hd,Vd,Gd,Wd,Xd,qd,$d,Yd,Zd,Sl,Tl,El,Gr,Al,Rl,Cl,Pl,xu,Jd,Kd,mi,vu,_u,yu,bu,Mu,wu,Su,Tu,xs,Vs,ro,ao,Ls,Xi,Il,Xe,rc,Eu,zn,jd,gi,Zn,Au,Ru,ea,ac,Ii,Vn,Gn,oc,lc,hr,Cu,oo,Pu,lo,Li,$i,Ji,cc,hc,Gs,uc,fc,co,ho,uo,fo,dc,pc,mc,gc,xc,vc,_c,yc,bc,po,Mc,wc,Sc,Tc,Ec,Ac,Rc,Cc,Pc,Ic,Lc,Dc,Nc,Uc,kc,Fc,Oc,Bc,zc,Hc,mo,Vc,ka,Ll,Ml,su,ru,au,ou,Qd,Gc,tp,Di,ln,Fa,Oa,Ce,wl,ep,np,ip,sp,Iu,rp,ap,Lu,Du,op,Nu,ui,Wr,A0,Zf,Xr,up,Yi,In,Dh,Dl,Hu,qt,mn,Vu,J,Uh,Jf,Gu,Kt,kh,Kf,jf,pe,Rr,Nl,D0,qr,N0,Oh,wn,Wu,Pe,Ul,Ke,za,kl,sc,$t,Cr,Si,U0,k0,Rs,qo,ri,Qf,td,Sn,Ha,F0,ed,Pr,os,$o,Ca,O0,B0,nd,id,sd,rd,z0,Ir,Bh,zh,Hh,Dn,We,H0,$r,fp,Ti,er,Lt,Ln,Va,Ci,Ei,ls,Gh,cs,Lr,Dr,ad,Wh,Xh,qh,$h,Yh,Zh,Ga,fi,hs,Ai,Yo,Nr,Ur,kr,Cs,Ps,nr,Pa,Zo,Jo,ir,V0,nn,Ko,G0,ee,Yr,Zr,Zt,W0,Ia,Kh,di,X0,hi,jh,Fr,ai,La,Gi,jo,Qo,ye,Qh,q0,$0,Ri,Y0,Zi,us,tu,tl,el,Jr,Ds,od,sr,nl,ld,il,sl,rl,cd,hd,ud,al,ol,ll,eu,cl,fd,hl,ge,Wa,Hn,Or,dd,fl,pd,J0,Da,Na,cn,rr,K0,dl,Ns,md,Fl,Ol,Bl,zl,gd,Ua,pl,nu,xd,Hl,vd,_d,Xa,Vl,yd,lu,gl,xl,Us,qa,Pi,ds,$a,Ya,ps,Kr,Za,Ja,ar,Ka,pi,ja,jr,or,dp,Q0,tg,xe,Gl,ks,Wl,Xl,Fs,ql,$l,Yl,Zl,oi,Os,Jl,Kl,jl,Qa,Bs,Ql,tc,mp,ec,to,eo,iu,Td,Ed,nc,_l,yl,Wi,ms,Is,Ad,Rd,Bn,no,cu,io,zr,Hr,gs,ic,Ou,ig,Bu,sg,rg,ag,og,lg,cg,hg,bl,hu,Be,Lb,Xu,uu,qu=as(()=>{Cd=0,fu=1,Pd=2,so=1,Id=2,Qr=3,zs=0,gn=1,hn=2,lr=0,ta=1,Hs=2,du=3,pu=4,Ld=5,cr=100,Dd=101,Nd=102,Ud=103,kd=104,Fd=200,Od=201,Bd=202,zd=203,mu=204,gu=205,Hd=206,Vd=207,Gd=208,Wd=209,Xd=210,qd=211,$d=212,Yd=213,Zd=214,Sl=0,Tl=1,El=2,Gr=3,Al=4,Rl=5,Cl=6,Pl=7,xu=0,Jd=1,Kd=2,mi=0,vu=1,_u=2,yu=3,bu=4,Mu=5,wu=6,Su=7,Tu=300,xs=301,Vs=302,ro=303,ao=304,Ls=1e3,Xi=1001,Il=1002,Xe=1003,rc=1004,Eu=1005,zn=1006,jd=1007,gi=1008,Zn=1009,Au=1010,Ru=1011,ea=1012,ac=1013,Ii=1014,Vn=1015,Gn=1016,oc=1017,lc=1018,hr=1020,Cu=35902,oo=35899,Pu=1021,lo=1022,Li=1023,$i=1026,Ji=1027,cc=1028,hc=1029,Gs=1030,uc=1031,fc=1033,co=33776,ho=33777,uo=33778,fo=33779,dc=35840,pc=35841,mc=35842,gc=35843,xc=36196,vc=37492,_c=37496,yc=37488,bc=37489,po=37490,Mc=37491,wc=37808,Sc=37809,Tc=37810,Ec=37811,Ac=37812,Rc=37813,Cc=37814,Pc=37815,Ic=37816,Lc=37817,Dc=37818,Nc=37819,Uc=37820,kc=37821,Fc=36492,Oc=36494,Bc=36495,zc=36283,Hc=36284,mo=36285,Vc=36286,ka=2300,Ll=2301,Ml=2302,su=2303,ru=2400,au=2401,ou=2402,Qd=3200,Gc=0,tp=1,Di="",ln="srgb",Fa="srgb-linear",Oa="linear",Ce="srgb",wl=7680,ep=519,np=512,ip=513,sp=514,Iu=515,rp=516,ap=517,Lu=518,Du=519,op=35044,Nu="300 es",ui=2e3,Wr=2001;A0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(A0.Float16Array=Float16Array);Zf={},Xr=null;up={[Sl]:Sl,[El]:Cl,[Al]:Al,[Gr]:Rl,[Tl]:Tl,[Cl]:El,[Pl]:Pl,[Rl]:Gr},Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dh=Math.PI/180,Dl=180/Math.PI;Hu=class Hu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hu.prototype.isVector2=!0;qt=Hu,mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],m=r[a+1],d=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==m||h!==d){let x=l*u+c*m+h*d+f*_;x<0&&(u=-u,m=-m,d=-d,_=-_,x=-x);let g=1-o;if(x<.9995){let M=Math.acos(x),C=Math.sin(M);g=Math.sin(g*M)/C,o=Math.sin(o*M)/C,l=l*g+u*o,c=c*g+m*o,h=h*g+d*o,f=f*g+_*o}else{l=l*g+u*o,c=c*g+m*o,h=h*g+d*o,f=f*g+_*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],m=r[a+2],d=r[a+3];return t[e]=o*d+h*f+l*m-c*u,t[e+1]=l*d+h*u+c*f-o*m,t[e+2]=c*d+h*m+o*u-l*f,t[e+3]=h*d-o*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),m=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*m*d,this._y=c*m*f-u*h*d,this._z=c*h*d+u*m*f,this._w=c*h*f-u*m*d;break;case"YXZ":this._x=u*h*f+c*m*d,this._y=c*m*f-u*h*d,this._z=c*h*d-u*m*f,this._w=c*h*f+u*m*d;break;case"ZXY":this._x=u*h*f-c*m*d,this._y=c*m*f+u*h*d,this._z=c*h*d+u*m*f,this._w=c*h*f-u*m*d;break;case"ZYX":this._x=u*h*f-c*m*d,this._y=c*m*f+u*h*d,this._z=c*h*d-u*m*f,this._w=c*h*f+u*m*d;break;case"YZX":this._x=u*h*f+c*m*d,this._y=c*m*f+u*h*d,this._z=c*h*d-u*m*f,this._w=c*h*f-u*m*d;break;case"XZY":this._x=u*h*f-c*m*d,this._y=c*m*f-u*h*d,this._z=c*h*d+u*m*f,this._w=c*h*f+u*m*d;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vu=class Vu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uh.copy(this).projectOnVector(t),this.sub(Uh)}reflect(t){return this.sub(Uh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vu.prototype.isVector3=!0;J=Vu,Uh=new J,Jf=new mn,Gu=class Gu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],d=n[8],_=s[0],x=s[3],g=s[6],M=s[1],C=s[4],E=s[7],T=s[2],w=s[5],p=s[8];return r[0]=a*_+o*M+l*T,r[3]=a*x+o*C+l*w,r[6]=a*g+o*E+l*p,r[1]=c*_+h*M+f*T,r[4]=c*x+h*C+f*w,r[7]=c*g+h*E+f*p,r[2]=u*_+m*M+d*T,r[5]=u*x+m*C+d*w,r[8]=u*g+m*E+d*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,m=c*r-a*l,d=e*f+n*u+s*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=m*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kh.makeScale(t,e)),this}rotate(t){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kh.makeRotation(-t)),this}translate(t,e){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gu.prototype.isMatrix3=!0;Kt=Gu,kh=new Kt,Kf=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jf=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pe=L0();Nl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rr===void 0&&(Rr=Ba("canvas")),Rr.width=t.width,Rr.height=t.height;let s=Rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ba("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fs(e[n]/255)*255):e[n]=fs(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},D0=0,qr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=go(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fh(s[a].image)):r.push(Fh(s[a]))}else r=Fh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};N0=0,Oh=new J,wn=class i extends Yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xi,s=Xi,r=zn,a=gi,o=Li,l=Zn,c=i.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=go(),this.name="",this.source=new qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oh).x}get height(){return this.source.getSize(Oh).y}get depth(){return this.source.getSize(Oh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ls:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ls:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Tu;wn.DEFAULT_ANISOTROPY=1;Wu=class Wu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],d=l[9],_=l[2],x=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(d-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(d+x)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,E=(m+1)/2,T=(g+1)/2,w=(h+u)/4,p=(f+_)/4,y=(d+x)/4;return C>E&&C>T?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=w/n,r=p/n):E>T?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=w/s,r=y/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=p/r,s=y/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-d)*(x-d)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(x-d)/M,this.y=(f-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wu.prototype.isVector4=!0;Pe=Wu,Ul=class extends Yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends Ul{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},za=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},kl=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},sc=class sc{constructor(t,e,n,s,r,a,o,l,c,h,f,u,m,d,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,m,d,_,x)}set(t,e,n,s,r,a,o,l,c,h,f,u,m,d,_,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=m,g[7]=d,g[11]=_,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cr.setFromMatrixColumn(t,0).length(),r=1/Cr.setFromMatrixColumn(t,1).length(),a=1/Cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*f,d=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+d*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=d+m*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,m=l*f,d=c*h,_=c*f;e[0]=u+_*o,e[4]=d*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-d,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,m=l*f,d=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=d+m*o,e[1]=m+d*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,m=a*f,d=o*h,_=o*f;e[0]=l*h,e[4]=d*c-m,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=m*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,m=a*c,d=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=d*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+d,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,m=a*c,d=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=m*f-d,e[2]=d*f-m,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(U0,t,k0)}lookAt(t,e,n){let s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Rs.crossVectors(n,ri),Rs.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Rs.crossVectors(n,ri)),Rs.normalize(),qo.crossVectors(ri,Rs),s[0]=Rs.x,s[4]=qo.x,s[8]=ri.x,s[1]=Rs.y,s[5]=qo.y,s[9]=ri.y,s[2]=Rs.z,s[6]=qo.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],d=n[2],_=n[6],x=n[10],g=n[14],M=n[3],C=n[7],E=n[11],T=n[15],w=s[0],p=s[4],y=s[8],S=s[12],b=s[1],A=s[5],P=s[9],I=s[13],O=s[2],z=s[6],B=s[10],L=s[14],K=s[3],H=s[7],rt=s[11],mt=s[15];return r[0]=a*w+o*b+l*O+c*K,r[4]=a*p+o*A+l*z+c*H,r[8]=a*y+o*P+l*B+c*rt,r[12]=a*S+o*I+l*L+c*mt,r[1]=h*w+f*b+u*O+m*K,r[5]=h*p+f*A+u*z+m*H,r[9]=h*y+f*P+u*B+m*rt,r[13]=h*S+f*I+u*L+m*mt,r[2]=d*w+_*b+x*O+g*K,r[6]=d*p+_*A+x*z+g*H,r[10]=d*y+_*P+x*B+g*rt,r[14]=d*S+_*I+x*L+g*mt,r[3]=M*w+C*b+E*O+T*K,r[7]=M*p+C*A+E*z+T*H,r[11]=M*y+C*P+E*B+T*rt,r[15]=M*S+C*I+E*L+T*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],d=t[3],_=t[7],x=t[11],g=t[15],M=l*m-c*u,C=o*m-c*f,E=o*u-l*f,T=a*m-c*h,w=a*u-l*h,p=a*f-o*h;return e*(_*M-x*C+g*E)-n*(d*M-x*T+g*w)+s*(d*C-_*T+g*p)-r*(d*E-_*w+x*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],d=t[12],_=t[13],x=t[14],g=t[15],M=e*o-n*a,C=e*l-s*a,E=e*c-r*a,T=n*l-s*o,w=n*c-r*o,p=s*c-r*l,y=h*_-f*d,S=h*x-u*d,b=h*g-m*d,A=f*x-u*_,P=f*g-m*_,I=u*g-m*x,O=M*I-C*P+E*A+T*b-w*S+p*y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return t[0]=(o*I-l*P+c*A)*z,t[1]=(s*P-n*I-r*A)*z,t[2]=(_*p-x*w+g*T)*z,t[3]=(u*w-f*p-m*T)*z,t[4]=(l*b-a*I-c*S)*z,t[5]=(e*I-s*b+r*S)*z,t[6]=(x*E-d*p-g*C)*z,t[7]=(h*p-u*E+m*C)*z,t[8]=(a*P-o*b+c*y)*z,t[9]=(n*b-e*P-r*y)*z,t[10]=(d*w-_*E+g*M)*z,t[11]=(f*E-h*w-m*M)*z,t[12]=(o*S-a*A-l*y)*z,t[13]=(e*A-n*S+s*y)*z,t[14]=(_*C-d*T-x*M)*z,t[15]=(h*T-f*C+u*M)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,m=r*h,d=r*f,_=a*h,x=a*f,g=o*f,M=l*c,C=l*h,E=l*f,T=n.x,w=n.y,p=n.z;return s[0]=(1-(_+g))*T,s[1]=(m+E)*T,s[2]=(d-C)*T,s[3]=0,s[4]=(m-E)*w,s[5]=(1-(u+g))*w,s[6]=(x+M)*w,s[7]=0,s[8]=(d+C)*p,s[9]=(x-M)*p,s[10]=(1-(u+_))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Cr.set(s[0],s[1],s[2]).length(),o=Cr.set(s[4],s[5],s[6]).length(),l=Cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Si.copy(this);let c=1/a,h=1/o,f=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=f,Si.elements[9]*=f,Si.elements[10]*=f,e.setFromRotationMatrix(Si),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ui,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),d,_;if(l)d=r/(a-r),_=a*r/(a-r);else if(o===ui)d=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Wr)d=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ui,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),d,_;if(l)d=1/(a-r),_=a/(a-r);else if(o===ui)d=-2/(a-r),_=-(a+r)/(a-r);else if(o===Wr)d=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};sc.prototype.isMatrix4=!0;$t=sc,Cr=new J,Si=new $t,U0=new J(0,0,0),k0=new J(1,1,1),Rs=new J,qo=new J,ri=new J,Qf=new $t,td=new mn,Sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return td.setFromEuler(this),this.setFromQuaternion(td,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";Ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},F0=0,ed=new J,Pr=new mn,os=new $t,$o=new J,Ca=new J,O0=new J,B0=new mn,nd=new J(1,0,0),id=new J(0,1,0),sd=new J(0,0,1),rd={type:"added"},z0={type:"removed"},Ir={type:"childadded",child:null},Bh={type:"childremoved",child:null},zh=!0,Hh=!0,Dn=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new Sn,n=new mn,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Kt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=zh,this.matrixWorldAutoUpdate=Hh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.premultiply(Pr),this}rotateX(t){return this.rotateOnAxis(nd,t)}rotateY(t){return this.rotateOnAxis(id,t)}rotateZ(t){return this.rotateOnAxis(sd,t)}translateOnAxis(t,e){return ed.copy(t).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nd,t)}translateY(t){return this.translateOnAxis(id,t)}translateZ(t){return this.translateOnAxis(sd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$o.copy(t):$o.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(Ca,$o,this.up):os.lookAt($o,Ca,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(os),this.quaternion.premultiply(Pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rd),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(z0),Bh.child=t,this.dispatchEvent(Bh),Bh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rd),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,t,O0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,B0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hh=t}};Dn.DEFAULT_UP=new J(0,1,0);We=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},H0={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,n),g=this._getHandJoint(c,_);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,d=.005;c.inputState.pinching&&u>m+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(H0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},er={h:0,s:0,l:0};Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=C0(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Vh(a,r,t+1/3),this.g=Vh(a,r,t),this.b=Vh(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=fp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return pe.workingToColorSpace(Ln.copy(this),t),Math.round(me(Ln.r*255,0,255))*65536+Math.round(me(Ln.g*255,0,255))*256+Math.round(me(Ln.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=ln){pe.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(er),Ti.s===0&&(Ti.h=er.h),er.s===0&&(er.h=Ti.h);let n=Nh(Ti.h,er.h,e),s=Nh(Ti.s,er.s,e),r=Nh(Ti.l,er.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Lt;Lt.NAMES=fp;Va=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ci=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ei=new J,ls=new J,Gh=new J,cs=new J,Lr=new J,Dr=new J,ad=new J,Wh=new J,Xh=new J,qh=new J,$h=new Pe,Yh=new Pe,Zh=new Pe,Ga=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ei.subVectors(t,e),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ei.subVectors(s,e),ls.subVectors(n,e),Gh.subVectors(t,e);let a=Ei.dot(Ei),o=Ei.dot(ls),l=Ei.dot(Gh),c=ls.dot(ls),h=ls.dot(Gh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-o*h)*u,d=(a*h-o*l)*u;return r.set(1-m-d,d,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(a,cs.y),l.addScaledVector(o,cs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return $h.setScalar(0),Yh.setScalar(0),Zh.setScalar(0),$h.fromBufferAttribute(t,e),Yh.fromBufferAttribute(t,n),Zh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector($h,r.x),a.addScaledVector(Yh,r.y),a.addScaledVector(Zh,r.z),a}static isFrontFacing(t,e,n,s){return Ei.subVectors(n,e),ls.subVectors(t,e),Ei.cross(ls).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Ei.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Lr.subVectors(s,n),Dr.subVectors(r,n),Wh.subVectors(t,n);let l=Lr.dot(Wh),c=Dr.dot(Wh);if(l<=0&&c<=0)return e.copy(n);Xh.subVectors(t,s);let h=Lr.dot(Xh),f=Dr.dot(Xh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Lr,a);qh.subVectors(t,r);let m=Lr.dot(qh),d=Dr.dot(qh);if(d>=0&&m<=d)return e.copy(r);let _=m*c-l*d;if(_<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Dr,o);let x=h*d-m*f;if(x<=0&&f-h>=0&&m-d>=0)return ad.subVectors(r,s),o=(f-h)/(f-h+(m-d)),e.copy(s).addScaledVector(ad,o);let g=1/(x+_+u);return a=_*g,o=u*g,e.copy(n).addScaledVector(Lr,a).addScaledVector(Dr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fi=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ai):Ai.fromBufferAttribute(r,a),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yo.copy(n.boundingBox)),Yo.applyMatrix4(t.matrixWorld),this.union(Yo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Pa),Zo.subVectors(this.max,Pa),Nr.subVectors(t.a,Pa),Ur.subVectors(t.b,Pa),kr.subVectors(t.c,Pa),!Jh(V0,Nr,Ur,kr,Zo)))return!1;Cs.subVectors(Ur,Nr),Ps.subVectors(kr,Ur),nr.subVectors(Nr,kr);let e=[0,-Cs.z,Cs.y,0,-Ps.z,Ps.y,0,-nr.z,nr.y,Cs.z,0,-Cs.x,Ps.z,0,-Ps.x,nr.z,0,-nr.x,-Cs.y,Cs.x,0,-Ps.y,Ps.x,0,-nr.y,nr.x,0];return Jh(e,Nr,Ur,kr,Zo)?(Jo.crossVectors(Cs,Ps),e=[Jo.x,Jo.y,Jo.z],Jh(e,Nr,Ur,kr,Zo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hs=[new J,new J,new J,new J,new J,new J,new J,new J],Ai=new J,Yo=new fi,Nr=new J,Ur=new J,kr=new J,Cs=new J,Ps=new J,nr=new J,Pa=new J,Zo=new J,Jo=new J,ir=new J,V0=[1,0,0,0,1,0,0,0,1];nn=new J,Ko=new qt,G0=0,ee=class extends Yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:G0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=op,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=t!==void 0?ku(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ko.fromBufferAttribute(this,e),Ko.applyMatrix3(t),this.setXY(e,Ko.x,Ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):P0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):I0(t,this.array)}},Yr=class extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Zr=class extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Zt=class extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},W0=new fi,Ia=new J,Kh=new J,di=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):W0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ia.subVectors(t,this.center);let e=Ia.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ia,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ia.copy(t.center).add(Kh)),this.expandByPoint(Ia.copy(t.center).sub(Kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},X0=0,hi=new $t,jh=new Dn,Fr=new J,ai=new fi,La=new fi,Gi=new J,jo=new J,Qo=new J,ye=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=go(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(E0(t)?Zr:Yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,n){return hi.makeTranslation(t,e,n),this.applyMatrix4(hi),this}scale(t,e,n){return hi.makeScale(t,e,n),this.applyMatrix4(hi),this}lookAt(t){return jh.lookAt(t),jh.updateMatrix(),this.applyMatrix4(jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(jo.addVectors(this.boundingBox.min,ai.min),Qo.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(jo),this.boundingBox.expandByPoint(Qo)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];La.setFromBufferAttribute(o),this.morphTargetsRelative?(jo.addVectors(ai.min,La.min),Qo.addVectors(ai.max,La.max),ai.expandByPoint(jo),ai.expandByPoint(Qo)):(ai.expandByPoint(La.min),ai.expandByPoint(La.max))}ai.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Gi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Gi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gi.fromBufferAttribute(o,c),l&&(Fr.fromBufferAttribute(t,c),Gi.add(Fr)),s=Math.max(s,n.distanceToSquared(Gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let S=0;S<n.count;S++)o[S]=new J,l[S]=new J;let h=new J,f=new J,u=new J,m=new qt,d=new qt,_=new qt,x=new J,g=new J;function M(S,b,A){c[S]=c[b]=c[A]=1,h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,b),u.fromBufferAttribute(n,A),m.fromBufferAttribute(r,S),d.fromBufferAttribute(r,b),_.fromBufferAttribute(r,A),f.sub(h),u.sub(h),d.sub(m),_.sub(m);let P=1/(d.x*_.y-_.x*d.y);isFinite(P)&&(x.copy(f).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(P),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-_.x).multiplyScalar(P),o[S].add(x),o[b].add(x),o[A].add(x),l[S].add(g),l[b].add(g),l[A].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let S=0,b=C.length;S<b;++S){let A=C[S],P=A.start,I=A.count;for(let O=P,z=Math.min(t.count,P+I);O<z;O+=3)M(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let E=new J,T=new J,w=new J,p=new J;function y(S){w.fromBufferAttribute(s,S),p.copy(w);let b=o[S];E.copy(b),E.sub(w.multiplyScalar(w.dot(b))).normalize(),E.lengthSq()===0&&(Math.abs(p.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(p,E).normalize()),T.crossVectors(p,b);let P=T.dot(l[S])<0?-1:1;a.setXYZW(S,E.x,E.y,E.z,P)}for(let S=0,b=n.count;S<b;++S)c[S]&&y(S);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new J,r=new J,a=new J,o=new J,l=new J,c=new J,h=new J,f=new J;if(t)for(let u=0,m=t.count;u<m;u+=3){let d=t.getX(u+0),_=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,x),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gi.fromBufferAttribute(t,e),Gi.normalize(),t.setXYZ(e,Gi.x,Gi.y,Gi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),m=0,d=0;for(let _=0,x=l.length;_<x;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let g=0;g<h;g++)u[d++]=c[m++]}return new ee(u,h,f)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qh=new J,q0=new J,$0=new Kt,Ri=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Qh.subVectors(n,e).cross(q0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Qh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$0.getNormalMatrix(t),s=this.coplanarPoint(Qh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Y0=0,Zi=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=go(),this.name="",this.type="Material",this.blending=ta,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mu,this.blendDst=gu,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wl,this.stencilZFail=wl,this.stencilZPass=wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},us=new J,tu=new J,tl=new J,el=new J,Jr=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tu.copy(t).add(e).multiplyScalar(.5),tl.copy(e).sub(t).normalize(),el.copy(this.origin).sub(tu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(tl),o=el.dot(this.direction),l=-el.dot(tl),c=el.lengthSq(),h=Math.abs(1-a*a),f,u,m,d;if(h>0)if(f=a*l-o,u=a*o-l,d=r*h,f>=0)if(u>=-d)if(u<=d){let _=1/h;f*=_,u*=_,m=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(tu).addScaledVector(tl,u),m}intersectSphere(t,e){if(t.radius<0)return null;us.subVectors(t.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,m=t.z-a.z,d=e.x-a.x,_=e.y-a.y,x=e.z-a.z,g=n.x-a.x,M=n.y-a.y,C=n.z-a.z,E=Math.abs(l),T=Math.abs(c),w=Math.abs(h),p,y,S,b,A,P,I,O,z,B,L,K;if(E>=T&&E>=w?(S=l,P=f,z=d,K=g,l>=0?(p=c,y=h,b=u,A=m,I=_,O=x,B=M,L=C):(p=h,y=c,b=m,A=u,I=x,O=_,B=C,L=M)):T>=w?(S=c,P=u,z=_,K=M,c>=0?(p=h,y=l,b=m,A=f,I=x,O=d,B=C,L=g):(p=l,y=h,b=f,A=m,I=d,O=x,B=g,L=C)):(S=h,P=m,z=x,K=C,h>=0?(p=l,y=c,b=f,A=u,I=d,O=_,B=g,L=M):(p=c,y=l,b=u,A=f,I=_,O=d,B=M,L=g)),S===0)return null;let H=p/S,rt=y/S,mt=1/S,vt=b-H*P,wt=A-rt*P,ut=I-H*z,_t=O-rt*z,Rt=B-H*K,kt=L-rt*K,Mt=Rt*_t-kt*ut,Ht=vt*kt-wt*Rt,Ee=ut*wt-_t*vt;if(s){if(Mt<0||Ht<0||Ee<0)return null}else if((Mt<0||Ht<0||Ee<0)&&(Mt>0||Ht>0||Ee>0))return null;let Ot=Mt+Ht+Ee;if(Ot===0)return null;let ae=mt*(Mt*P+Ht*z+Ee*K);return(Ot>0?ae<0:ae>0)?null:this.at(ae/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ds=class extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},od=new $t,sr=new Jr,nl=new di,ld=new J,il=new J,sl=new J,rl=new J,cd=new J,hd=new J,ud=new J,al=new qt,ol=new qt,ll=new qt,eu=new Pe,cl=new Pe,fd=new J,hl=new J,ge=class extends Dn{constructor(t=new ye,e=new Ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){cl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(eu.fromBufferAttribute(a[c],e),o?cl.addScaledVector(eu,f):cl.addScaledVector(eu.sub(n),f))}n.add(cl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(r),sr.copy(t.ray).recast(t.near),!(nl.containsPoint(sr.origin)===!1&&(sr.intersectSphere(nl,ld)===null||sr.origin.distanceToSquared(ld)>(t.far-t.near)**2))&&(od.copy(r).invert(),sr.copy(t.ray).applyMatrix4(od),!(n.boundingBox!==null&&sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,sr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,_=u.length;d<_;d++){let x=u[d],g=a[x.materialIndex],M=Math.max(x.start,m.start),C=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let E=M,T=C;E<T;E+=3){let w=o.getX(E),p=o.getX(E+1),y=o.getX(E+2);s=ul(this,g,t,n,c,h,f,w,p,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let x=d,g=_;x<g;x+=3){let M=o.getX(x),C=o.getX(x+1),E=o.getX(x+2);s=ul(this,a,t,n,c,h,f,M,C,E),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,_=u.length;d<_;d++){let x=u[d],g=a[x.materialIndex],M=Math.max(x.start,m.start),C=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let E=M,T=C;E<T;E+=3){let w=E,p=E+1,y=E+2;s=ul(this,g,t,n,c,h,f,w,p,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let x=d,g=_;x<g;x+=3){let M=x,C=x+1,E=x+2;s=ul(this,a,t,n,c,h,f,M,C,E),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};Wa=class extends wn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Xe,h=Xe,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hn=class extends ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Or=new $t,dd=new $t,fl=[],pd=new fi,J0=new $t,Da=new ge,Na=new di,cn=class extends ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,J0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Or),pd.copy(t.boundingBox).applyMatrix4(Or),this.boundingBox.union(pd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Or),Na.copy(t.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(Na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Da.geometry=this.geometry,Da.material=this.material,Da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(n),t.ray.intersectsSphere(Na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Or),dd.multiplyMatrices(n,Or),Da.matrixWorld=dd,Da.raycast(t,fl);for(let a=0,o=fl.length;a<o;a++){let l=fl[a];l.instanceId=r,l.object=this,e.push(l)}fl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wa(new Float32Array(s*this.count),s,this.count,cc,Vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},rr=new di,K0=new qt(.5,.5),dl=new J,Ns=class{constructor(t=new Ri,e=new Ri,n=new Ri,s=new Ri,r=new Ri,a=new Ri){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ui,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],d=r[8],_=r[9],x=r[10],g=r[11],M=r[12],C=r[13],E=r[14],T=r[15];if(s[0].setComponents(c-a,m-h,g-d,T-M).normalize(),s[1].setComponents(c+a,m+h,g+d,T+M).normalize(),s[2].setComponents(c+o,m+f,g+_,T+C).normalize(),s[3].setComponents(c-o,m-f,g-_,T-C).normalize(),n)s[4].setComponents(l,u,x,E).normalize(),s[5].setComponents(c-l,m-u,g-x,T-E).normalize();else if(s[4].setComponents(c-l,m-u,g-x,T-E).normalize(),e===ui)s[5].setComponents(c+l,m+u,g+x,T+E).normalize();else if(e===Wr)s[5].setComponents(l,u,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(t){rr.center.set(0,0,0);let e=K0.distanceTo(t.center);return rr.radius=.7071067811865476+e,rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(dl.x=s.normal.x>0?t.max.x:t.min.x,dl.y=s.normal.y>0?t.max.y:t.min.y,dl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},md=new $t,Fl=class i{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ns),n[s].setFromProjectionMatrix(md,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Ol=class extends Zi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Bl=new J,zl=new J,gd=new $t,Ua=new Jr,pl=new di,nu=new J,xd=new J,Hl=class extends Dn{constructor(t=new ye,e=new Ol){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Bl.fromBufferAttribute(e,s-1),zl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Bl.distanceTo(zl);t.setAttribute("lineDistance",new Zt(n,1))}else Gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(s),pl.radius+=r,t.ray.intersectsSphere(pl)===!1)return;gd.copy(s).invert(),Ua.copy(t.ray).applyMatrix4(gd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let _=m,x=d-1;_<x;_+=c){let g=h.getX(_),M=h.getX(_+1),C=ml(this,t,Ua,l,g,M,_);C&&e.push(C)}if(this.isLineLoop){let _=h.getX(d-1),x=h.getX(m),g=ml(this,t,Ua,l,_,x,d-1);g&&e.push(g)}}else{let m=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let _=m,x=d-1;_<x;_+=c){let g=ml(this,t,Ua,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=ml(this,t,Ua,l,d-1,m,d-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};vd=new J,_d=new J,Xa=class extends Hl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)vd.fromBufferAttribute(e,s),_d.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+vd.distanceTo(_d);t.setAttribute("lineDistance",new Zt(n,1))}else Gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Vl=class extends Zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yd=new $t,lu=new Jr,gl=new di,xl=new J,Us=class extends Dn{constructor(t=new ye,e=new Vl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(s),gl.radius+=r,t.ray.intersectsSphere(gl)===!1)return;yd.copy(s).invert(),lu.copy(t.ray).applyMatrix4(yd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let d=u,_=m;d<_;d++){let x=c.getX(d);xl.fromBufferAttribute(f,x),bd(xl,x,l,s,t,e,this)}}else{let u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let d=u,_=m;d<_;d++)xl.fromBufferAttribute(f,d),bd(xl,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};qa=class extends wn{constructor(t=[],e=xs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pi=class extends wn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ds=class extends wn{constructor(t,e,n=Ii,s,r,a,o=Xe,l=Xe,c,h=$i,f=1){if(h!==$i&&h!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$a=class extends ds{constructor(t,e=Ii,n=xs,s,r,a=Xe,o=Xe,l,c=$i){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ya=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ps=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,m=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2));function d(_,x,g,M,C,E,T,w,p,y,S){let b=E/p,A=T/y,P=E/2,I=T/2,O=w/2,z=p+1,B=y+1,L=0,K=0,H=new J;for(let rt=0;rt<B;rt++){let mt=rt*A-I;for(let vt=0;vt<z;vt++){let wt=vt*b-P;H[_]=wt*M,H[x]=mt*C,H[g]=O,c.push(H.x,H.y,H.z),H[_]=0,H[x]=0,H[g]=w>0?1:-1,h.push(H.x,H.y,H.z),f.push(vt/p),f.push(1-rt/y),L+=1}}for(let rt=0;rt<y;rt++)for(let mt=0;mt<p;mt++){let vt=u+mt+z*rt,wt=u+mt+z*(rt+1),ut=u+(mt+1)+z*(rt+1),_t=u+(mt+1)+z*rt;l.push(vt,wt,_t),l.push(wt,ut,_t),K+=6}o.addGroup(m,K,S),m+=K,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Kr=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],d=0,_=[],x=n/2,g=0;M(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(m,2));function M(){let E=new J,T=new J,w=0,p=(e-t)/n;for(let y=0;y<=r;y++){let S=[],b=y/r,A=b*(e-t)+t;for(let P=0;P<=s;P++){let I=P/s,O=I*l+o,z=Math.sin(O),B=Math.cos(O);T.x=A*z,T.y=-b*n+x,T.z=A*B,f.push(T.x,T.y,T.z),E.set(z,p,B).normalize(),u.push(E.x,E.y,E.z),m.push(I,1-b),S.push(d++)}_.push(S)}for(let y=0;y<s;y++)for(let S=0;S<r;S++){let b=_[S][y],A=_[S+1][y],P=_[S+1][y+1],I=_[S][y+1];(t>0||S!==0)&&(h.push(b,A,I),w+=3),(e>0||S!==r-1)&&(h.push(A,P,I),w+=3)}c.addGroup(g,w,0),g+=w}function C(E){let T=d,w=new qt,p=new J,y=0,S=E===!0?t:e,b=E===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,x*b,0),u.push(0,b,0),m.push(.5,.5),d++;let A=d;for(let P=0;P<=s;P++){let O=P/s*l+o,z=Math.cos(O),B=Math.sin(O);p.x=S*B,p.y=x*b,p.z=S*z,f.push(p.x,p.y,p.z),u.push(0,b,0),w.x=z*.5+.5,w.y=B*.5*b+.5,m.push(w.x,w.y),d++}for(let P=0;P<s;P++){let I=T+P,O=A+P;E===!0?h.push(O,O+1,I):h.push(O+1,O,I),y+=3}c.addGroup(g,y,E===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Za=class i extends Kr{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ja=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let C=new J,E=new J,T=new J;for(let w=0;w<e.length;w+=3)m(e[w+0],C),m(e[w+1],E),m(e[w+2],T),l(C,E,T,M)}function l(M,C,E,T){let w=T+1,p=[];for(let y=0;y<=w;y++){p[y]=[];let S=M.clone().lerp(E,y/w),b=C.clone().lerp(E,y/w),A=w-y;for(let P=0;P<=A;P++)P===0&&y===w?p[y][P]=S:p[y][P]=S.clone().lerp(b,P/A)}for(let y=0;y<w;y++)for(let S=0;S<2*(w-y)-1;S++){let b=Math.floor(S/2);S%2===0?(u(p[y][b+1]),u(p[y+1][b]),u(p[y][b])):(u(p[y][b+1]),u(p[y+1][b+1]),u(p[y+1][b]))}}function c(M){let C=new J;for(let E=0;E<r.length;E+=3)C.x=r[E+0],C.y=r[E+1],C.z=r[E+2],C.normalize().multiplyScalar(M),r[E+0]=C.x,r[E+1]=C.y,r[E+2]=C.z}function h(){let M=new J;for(let C=0;C<r.length;C+=3){M.x=r[C+0],M.y=r[C+1],M.z=r[C+2];let E=x(M)/2/Math.PI+.5,T=g(M)/Math.PI+.5;a.push(E,1-T)}d(),f()}function f(){for(let M=0;M<a.length;M+=6){let C=a[M+0],E=a[M+2],T=a[M+4],w=Math.max(C,E,T),p=Math.min(C,E,T);w>.9&&p<.1&&(C<.2&&(a[M+0]+=1),E<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function m(M,C){let E=M*3;C.x=t[E+0],C.y=t[E+1],C.z=t[E+2]}function d(){let M=new J,C=new J,E=new J,T=new J,w=new qt,p=new qt,y=new qt;for(let S=0,b=0;S<r.length;S+=9,b+=6){M.set(r[S+0],r[S+1],r[S+2]),C.set(r[S+3],r[S+4],r[S+5]),E.set(r[S+6],r[S+7],r[S+8]),w.set(a[b+0],a[b+1]),p.set(a[b+2],a[b+3]),y.set(a[b+4],a[b+5]),T.copy(M).add(C).add(E).divideScalar(3);let A=x(T);_(w,b+0,M,A),_(p,b+2,C,A),_(y,b+4,E,A)}}function _(M,C,E,T){T<0&&M.x===1&&(a[C]=M.x-1),E.x===0&&E.z===0&&(a[C]=T/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},ar=class i extends Ja{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ka=class i extends Ja{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},pi=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,m=[],d=[],_=[],x=[];for(let g=0;g<h;g++){let M=g*u-a;for(let C=0;C<c;C++){let E=C*f-r;d.push(E,-M,0),_.push(0,0,1),x.push(C/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let C=M+c*g,E=M+c*(g+1),T=M+1+c*(g+1),w=M+1+c*g;m.push(C,E,w),m.push(E,T,w)}this.setIndex(m),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ja=class i extends ye{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,m=new J,d=new qt;for(let _=0;_<=s;_++){for(let x=0;x<=n;x++){let g=r+x/n*a;m.x=f*Math.cos(g),m.y=f*Math.sin(g),l.push(m.x,m.y,m.z),c.push(0,0,1),d.x=(m.x/e+1)/2,d.y=(m.y/e+1)/2,h.push(d.x,d.y)}f+=u}for(let _=0;_<s;_++){let x=_*(n+1);for(let g=0;g<n;g++){let M=g+x,C=M,E=M+n+1,T=M+n+2,w=M+1;o.push(C,E,w),o.push(E,T,w)}}this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},jr=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new J,u=new J,m=[],d=[],_=[],x=[];for(let g=0;g<=n;g++){let M=[],C=g/n,E=a+C*o,T=t*Math.cos(E),w=Math.sqrt(t*t-T*T),p=0;g===0&&a===0?p=.5/e:g===n&&l===Math.PI&&(p=-.5/e);for(let y=0;y<=e;y++){let S=y/e,b=s+S*r;f.x=-w*Math.cos(b),f.y=T,f.z=w*Math.sin(b),d.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),x.push(S+p,1-C),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){let C=h[g][M+1],E=h[g][M],T=h[g+1][M],w=h[g+1][M+1];(g!==0||a>0)&&m.push(C,E,w),(g!==n-1||l<Math.PI)&&m.push(E,T,w)}this.setIndex(m),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},or=class i extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new J,m=new J,d=new J;for(let _=0;_<=n;_++){let x=a+_/n*o;for(let g=0;g<=s;g++){let M=g/s*r;m.x=(t+e*Math.cos(x))*Math.cos(M),m.y=(t+e*Math.cos(x))*Math.sin(M),m.z=e*Math.sin(x),c.push(m.x,m.y,m.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),d.subVectors(m,u).normalize(),h.push(d.x,d.y,d.z),f.push(g/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let x=1;x<=s;x++){let g=(s+1)*_+x-1,M=(s+1)*(_-1)+x-1,C=(s+1)*(_-1)+x,E=(s+1)*_+x;l.push(g,M,E),l.push(M,C,E)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};dp={clone:ur,merge:Nn},Q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xe=class extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q0,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ur(t.uniforms),this.uniformsGroups=j0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Gl=class extends xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ks=class extends Zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wl=class extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xl=class extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Fs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ql=class extends Fs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ru,endingEnd:ru}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case au:r=t,o=2*e-n;break;case ou:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case au:a=t,l=2*n-e;break;case ou:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,d=(n-e)/(s-e),_=d*d,x=_*d,g=-u*x+2*u*_-u*d,M=(1+u)*x+(-1.5-2*u)*_+(-.5+u)*d+1,C=(-1-m)*x+(1.5+m)*_+.5*d,E=m*x-m*_;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+M*a[c+T]+C*a[l+T]+E*a[f+T];return r}},$l=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Yl=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zl=class extends Fs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-e)/(s-e),_=1-d;for(let x=0;x!==o;++x)r[x]=a[c+x]*_+a[l+x]*d;return r}let u=o*2,m=t-1;for(let d=0;d!==o;++d){let _=a[c+d],x=a[l+d],g=m*u+d*2,M=f[g],C=f[g+1],E=t*u+d*2,T=h[E],w=h[E+1],p=ng(n,e,M,T,s);r[d]=pp(p,_,C,w,x)}return r}};oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),vl(t.settings)&&(n.settings={inTangents:Br(t.settings.inTangents,Array),outTangents:Br(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ka:e=this.InterpolantFactoryMethodDiscrete;break;case Ll:e=this.InterpolantFactoryMethodLinear;break;case Ml:e=this.InterpolantFactoryMethodSmooth;break;case su:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ka;case this.InterpolantFactoryMethodLinear:return Ll;case this.InterpolantFactoryMethodSmooth:return Ml;case this.InterpolantFactoryMethodBezier:return su}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;vl(this.settings)&&(wd(this.settings.inTangents,t),wd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;vl(this.settings)&&(Sd(this.settings.inTangents,t),Sd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&R0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ml,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,m=f+n;for(let d=0;d!==n;++d){let _=e[f+d];if(_!==e[u+d]||_!==e[m+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,vl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Ll;Os=class extends oi{constructor(t,e,n){super(t,e,n)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=ka;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;Jl=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Jl.prototype.ValueTypeName="color";Kl=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Kl.prototype.ValueTypeName="number";jl=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qa=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new jl(this.times,this.values,this.getValueSize(),t)}};Qa.prototype.ValueTypeName="quaternion";Qa.prototype.InterpolantFactoryMethodSmooth=void 0;Bs=class extends oi{constructor(t,e,n){super(t,e,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=ka;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;Ql=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Ql.prototype.ValueTypeName="vector";tc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],d=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mp=new tc,ec=class{constructor(t){this.manager=t!==void 0?t:mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ec.DEFAULT_MATERIAL_NAME="__DEFAULT";to=class extends Dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},eo=class extends to{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},iu=new $t,Td=new J,Ed=new J,nc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Td.setFromMatrixPosition(t.matrixWorld),e.position.copy(Td),Ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ed),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){iu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(iu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Wr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(iu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_l=new J,yl=new mn,Wi=new J,ms=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_l,yl,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_l,yl,Wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(_l,yl,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_l,yl,Wi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Is=new J,Ad=new qt,Rd=new qt,Bn=class extends ms{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Dl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dl*2*Math.atan(Math.tan(Dh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Is.x,Is.y).multiplyScalar(-t/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-t/Is.z)}getViewSize(t,e){return this.getViewBounds(t,Ad,Rd),e.subVectors(Rd,Ad)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},no=class extends ms{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cu=class extends nc{constructor(){super(new no(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},io=class extends to{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new cu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},zr=-90,Hr=1,gs=class extends Dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(zr,Hr,t,e);s.layers=this.layers,this.add(s);let r=new Bn(zr,Hr,t,e);r.layers=this.layers,this.add(r);let a=new Bn(zr,Hr,t,e);a.layers=this.layers,this.add(a);let o=new Bn(zr,Hr,t,e);o.layers=this.layers,this.add(o);let l=new Bn(zr,Hr,t,e);l.layers=this.layers,this.add(l);let c=new Bn(zr,Hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},ic=class extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ou="\\[\\]\\.:\\/",ig=new RegExp("["+Ou+"]","g"),Bu="[^"+Ou+"]",sg="[^"+Ou.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",Bu),ag=/(WCOD+)?/.source.replace("WCOD",sg),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bu),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bu),cg=new RegExp("^"+rg+ag+og+lg+"$"),hg=["material","materials","bones","map"],bl=["__proto__","constructor","prototype"],hu=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ig,"")}static parseTrackName(t){let e=cg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(bl.includes(n)||bl.includes(e.objectIndex)||bl.includes(s)||bl.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=hu;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Lb=new Float32Array(1),Xu=class Xu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Xu.prototype.isMatrix2=!0;uu=Xu;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Fp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _g(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let d=1;d<u.length;d++){let _=u[m],x=u[d];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++m,u[m]=x)}u.length=m+1;for(let d=0,_=u.length;d<_;d++){let x=u[d];i.bufferSubData(h,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function Yc(i,t,e){return new fr(i,{minFilter:gi,generateMipmaps:t,type:Gn,colorSpace:Fa,depthBuffer:e})}function sa(i,t,e){return new xe({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:gn,blending:lr,depthTest:!1,depthWrite:!1})}function gp(i){return sa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xp(i){return sa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function ev(){return sa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function iv(i,t,e,n,s,r){let a=new Lt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,m=new WeakMap,d=null;function _(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let p=w.mapping;(p===xs||p===Vs||p===ro||p===ao)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=x(T):w=t.get(w)}return w}function x(T){let w=T.background,p=m.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(T,p));let y=T.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==y){let S=w.image;if(!(S&&(w.isCubeTexture===!0?S.length===6&&S.includes(void 0)===!1:S.height>0)))return null;d===null&&(d=new Zu(i)),p.renderTarget=d.fromTexture(w,y,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function g(T){let w=!1,p=_(T);p===null?C(a,o):p&&p.isColor&&(C(p,1),w=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(T,w){let p=_(w);p&&p.isCubeTexture?(c===void 0&&(c=new ge(new ps(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:ur(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nv.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Op),c.material.toneMapped=pe.getTransfer(p.colorSpace)!==Ce,(h!==p||f!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,f=p.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new ge(new pi(2,2),new xe({name:"BackgroundMaterial",uniforms:ur(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=pe.getTransfer(p.colorSpace)!==Ce,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||f!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,f=p.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function C(T,w){T.getRGB(Xc,Fu(i)),e.buffers.color.setClear(Xc.r,Xc.g,Xc.b,w,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,C(a,o)},render:g,addToRenderList:M,dispose:E}}function sv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(A,P,I,O,z){let B=!1,L=f(A,O,I,P);r!==L&&(r=L,c(r.object)),B=m(A,O,I,z),B&&d(A,O,I,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,E(A,P,I,O),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function f(A,P,I,O){let z=O.wireframe===!0,B=n[P.id];B===void 0&&(B={},n[P.id]=B);let L=A.isInstancedMesh===!0?A.id:0,K=B[L];K===void 0&&(K={},B[L]=K);let H=K[I.id];H===void 0&&(H={},K[I.id]=H);let rt=H[z];return rt===void 0&&(rt=u(l()),H[z]=rt),rt}function u(A){let P=[],I=[],O=[];for(let z=0;z<e;z++)P[z]=0,I[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:O,object:A,attributes:{},index:null}}function m(A,P,I,O){let z=r.attributes,B=P.attributes,L=0,K=I.getAttributes();for(let H in K)if(K[H].location>=0){let mt=z[H],vt=B[H];if(vt===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(vt=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(vt=A.instanceColor)),mt===void 0||mt.attribute!==vt||vt&&mt.data!==vt.data)return!0;L++}return r.attributesNum!==L||r.index!==O}function d(A,P,I,O){let z={},B=P.attributes,L=0,K=I.getAttributes();for(let H in K)if(K[H].location>=0){let mt=B[H];mt===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(mt=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(mt=A.instanceColor));let vt={};vt.attribute=mt,mt&&mt.data&&(vt.data=mt.data),z[H]=vt,L++}r.attributes=z,r.attributesNum=L,r.index=O}function _(){let A=r.newAttributes;for(let P=0,I=A.length;P<I;P++)A[P]=0}function x(A){g(A,0)}function g(A,P){let I=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;I[A]=1,O[A]===0&&(i.enableVertexAttribArray(A),O[A]=1),z[A]!==P&&(i.vertexAttribDivisor(A,P),z[A]=P)}function M(){let A=r.newAttributes,P=r.enabledAttributes;for(let I=0,O=P.length;I<O;I++)P[I]!==A[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function C(A,P,I,O,z,B,L){L===!0?i.vertexAttribIPointer(A,P,I,z,B):i.vertexAttribPointer(A,P,I,O,z,B)}function E(A,P,I,O){_();let z=O.attributes,B=I.getAttributes(),L=P.defaultAttributeValues;for(let K in B){let H=B[K];if(H.location>=0){let rt=z[K];if(rt===void 0&&(K==="instanceMatrix"&&A.instanceMatrix&&(rt=A.instanceMatrix),K==="instanceColor"&&A.instanceColor&&(rt=A.instanceColor)),rt!==void 0){let mt=rt.normalized,vt=rt.itemSize,wt=t.get(rt);if(wt===void 0)continue;let ut=wt.buffer,_t=wt.type,Rt=wt.bytesPerElement,kt=_t===i.INT||_t===i.UNSIGNED_INT||rt.gpuType===ac;if(rt.isInterleavedBufferAttribute){let Mt=rt.data,Ht=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Ee=rt.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Ot=0;Ot<H.locationSize;Ot++)g(H.location+Ot,Mt.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Ot=0;Ot<H.locationSize;Ot++)x(H.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let Ot=0;Ot<H.locationSize;Ot++)C(H.location+Ot,vt/H.locationSize,_t,mt,Ht*Rt,(Ee+vt/H.locationSize*Ot)*Rt,kt)}else{if(rt.isInstancedBufferAttribute){for(let Mt=0;Mt<H.locationSize;Mt++)g(H.location+Mt,rt.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Mt=0;Mt<H.locationSize;Mt++)x(H.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let Mt=0;Mt<H.locationSize;Mt++)C(H.location+Mt,vt/H.locationSize,_t,mt,vt*Rt,vt/H.locationSize*Mt*Rt,kt)}}else if(L!==void 0){let mt=L[K];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(H.location,mt);break;case 3:i.vertexAttrib3fv(H.location,mt);break;case 4:i.vertexAttrib4fv(H.location,mt);break;default:i.vertexAttrib1fv(H.location,mt)}}}}M()}function T(){S();for(let A in n){let P=n[A];for(let I in P){let O=P[I];for(let z in O){let B=O[z];for(let L in B)h(B[L].object),delete B[L];delete O[z]}}delete n[A]}}function w(A){if(n[A.id]===void 0)return;let P=n[A.id];for(let I in P){let O=P[I];for(let z in O){let B=O[z];for(let L in B)h(B[L].object),delete B[L];delete O[z]}}delete n[A.id]}function p(A){for(let P in n){let I=n[P];for(let O in I){let z=I[O];if(z[A.id]===void 0)continue;let B=z[A.id];for(let L in B)h(B[L].object),delete B[L];delete z[A.id]}}}function y(A){for(let P in n){let I=n[P],O=A.isInstancedMesh===!0?A.id:0,z=I[O];if(z!==void 0){for(let B in z){let L=z[B];for(let K in L)h(L[K].object),delete L[K];delete z[B]}delete I[O],Object.keys(I).length===0&&delete n[P]}}}function S(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:x,disableUnusedAttributes:M}}function rv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function av(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Li&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let y=p===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Zn&&p!==Vn&&!y&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Gt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:E,maxSamples:T,samples:w}}function ov(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ri,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let d=f.clippingPlanes,_=f.clipIntersection,x=f.clipShadows,g=i.get(f);if(!s||d===null||d.length===0||r&&!x)r?h(null):c();else{let M=r?0:n,C=M*4,E=g.clippingState||null;l.value=E,E=h(d,u,C,m);for(let T=0;T!==C;++T)E[T]=e[T];g.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,d){let _=f!==null?f.length:0,x=null;if(_!==0){if(x=l.value,d!==!0||x===null){let g=m+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<g)&&(x=new Float32Array(g));for(let C=0,E=m;C!==_;++C,E+=4)a.copy(f[C]).applyMatrix4(M,o),a.normal.toArray(x,E),x[E+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}function dv(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bp}u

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
	`)}function pv(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zp}},`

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
	`)}function mv(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cv}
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
	`)}function gv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===ro||m===ao)if(t.has(u)){let d=t.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let _=new fr(d.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,d=m===ro||m===ao,_=m===xs||m===Vs;if(d||_){let x=e.get(u),g=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new ia(i)),x=d?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{let M=u.image;return d&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new ia(i)),x=d?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function o(u,m){return m===ro?u.mapping=xs:m===ao&&(u.mapping=Vs),u}function l(u){let m=0,d=6;for(let _=0;_<d;_++)u[_]!==void 0&&m++;return m===d}function c(u){let m=u.target;m.removeEventListener("dispose",c);let d=t.get(m);d!==void 0&&(t.delete(m),d.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let d=e.get(m);d!==void 0&&(e.delete(m),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function xv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qi("WebGLRenderer: "+n+" extension not supported."),s}}}function vv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let _=r.get(d);_&&(t.remove(_),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(d){let _=d.attributes;for(let x in _)t.update(_[x],i.ARRAY_BUFFER)}function f(d){let _=d.index,x=d.attributes.position,g=0;if(x===void 0)return;let M=_!==null?_.count:x.count-1,C=x.count>=65535?Zr:Yr,E=new C(Math.ceil(M/3)*6,1),T=E.array;if(_!==null){let p=_.array;g=_.version;for(let y=0,S=0;y<M;y+=3){let b=p[y+0],A=p[y+1],P=p[y+2];T[S++]=b,T[S++]=A,T[S++]=A,T[S++]=P,T[S++]=P,T[S++]=b}}else{g=x.version;for(let p=0,y=0;p<M;p+=3){let S=p+0,b=p+1,A=p+2;T[y++]=S,T[y++]=b,T[y++]=b,T[y++]=A,T[y++]=A,T[y++]=S}}E.version=g;let w=r.get(d);w&&t.remove(w),r.set(d,E)}function u(d){let _=r.get(d);if(_){let x=d.index;x!==null&&_.version<x.version&&f(d)}else f(d);return r.get(d)}function m(){for(let d in s){let _=s[d].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function _v(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*a,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let _=0;for(let x=0;x<m;x++)_+=u[x];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function bv(i,t,e){let n=new WeakMap,s=new Pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let S=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],C=0;m===!0&&(C=1),d===!0&&(C=2),_===!0&&(C=3);let E=o.attributes.position.count*C,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let w=new Float32Array(E*T*4*f),p=new za(w,E,T,f);p.type=Vn,p.needsUpdate=!0;let y=C*4;for(let b=0;b<f;b++){let A=x[b],P=g[b],I=M[b],O=E*T*4*b;for(let z=0;z<A.count;z++){let B=z*y;m===!0&&(s.fromBufferAttribute(A,z),w[O+B+0]=s.x,w[O+B+1]=s.y,w[O+B+2]=s.z,w[O+B+3]=0),d===!0&&(s.fromBufferAttribute(P,z),w[O+B+4]=s.x,w[O+B+5]=s.y,w[O+B+6]=s.z,w[O+B+7]=0),_===!0&&(s.fromBufferAttribute(I,z),w[O+B+8]=s.x,w[O+B+9]=s.y,w[O+B+10]=s.z,w[O+B+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:p,size:new qt(E,T)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let d=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Mv(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function Sv(i,t,e,n,s,r){let a=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ye;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let f=new Gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ge(h,f),m=new no(-1,1,1,-1,0,1),d=null,_=null,x=!1,g,M=null,C=[],E=!1,T=performance.now();this.setSize=function(w,p){a.setSize(w,p),o!==null&&o.setSize(w,p),l!==null&&l.setSize(w,p);for(let y=0;y<C.length;y++){let S=C[y];S.setSize&&S.setSize(w,p)}},this.setEffects=function(w){C=w,E=C.length>0&&C[0].isRenderPass===!0;let p=a.width,y=a.height;C.length>0&&o===null&&(o=new Ke(p,y,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(p,y,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&C.some(b=>b.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new ds(p,y),r===!0&&(c.format=Ji,c.type=hr)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let b=0;b<C.length;b++){let A=C[b];A.setSize&&A.setSize(p,y),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,p){if(x||w.toneMapping===mi&&C.length===0)return!1;if(M=p,p!==null){let y=p.width,S=p.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return E===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=mi,!0},this.hasRenderPass=function(){return E},this.end=function(w){w.toneMapping=g,x=!0;let p=performance.now(),y=(p-T)/1e3;T=p;let S=a,b=o;for(let A=0;A<C.length;A++){let P=C[A];P.enabled!==!1&&(P.render(w,b,S,y),P.needsSwap!==!1&&(S=b,b=b===o?l:o))}if(d!==w.outputColorSpace||_!==w.toneMapping){d=w.outputColorSpace,_=w.toneMapping,f.defines={},pe.getTransfer(d)===Ce&&(f.defines.SRGB_TRANSFER="");let A=wv[_];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=S.texture,w.setRenderTarget(M),w.render(u,m),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}function ra(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=yp[s];if(r===void 0&&(r=new Float32Array(s),yp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jc(i,t){let e=bp[t];e===void 0&&(e=new Int32Array(t),bp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function Rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function Cv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;Sp.set(n),i.uniformMatrix2fv(this.addr,!1,Sp),fn(e,n)}}function Pv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;wp.set(n),i.uniformMatrix3fv(this.addr,!1,wp),fn(e,n)}}function Iv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;Mp.set(n),i.uniformMatrix4fv(this.addr,!1,Mp),fn(e,n)}}function Lv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function Nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function kv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function Bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function Kc(i){return i.version===0&&(i.compareFunction=Du,i.needsUpdate=!0),i}function zv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Kc(Vp):r=Hp,e.setTexture2D(t||r,s)}function Hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xp,s)}function Vv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Kc(Gp):r=qp,e.setTextureCube(t||r,s)}function Gv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wp,s)}function Wv(i){switch(i){case 5126:return Tv;case 35664:return Ev;case 35665:return Av;case 35666:return Rv;case 35674:return Cv;case 35675:return Pv;case 35676:return Iv;case 5124:case 35670:return Lv;case 35667:case 35671:return Dv;case 35668:case 35672:return Nv;case 35669:case 35673:return Uv;case 5125:return kv;case 36294:return Fv;case 36295:return Ov;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Gv}}function Xv(i,t){i.uniform1fv(this.addr,t)}function qv(i,t){let e=ra(t,this.size,2);i.uniform2fv(this.addr,e)}function $v(i,t){let e=ra(t,this.size,3);i.uniform3fv(this.addr,e)}function Yv(i,t){let e=ra(t,this.size,4);i.uniform4fv(this.addr,e)}function Zv(i,t){let e=ra(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Jv(i,t){let e=ra(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Kv(i,t){let e=ra(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jv(i,t){i.uniform1iv(this.addr,t)}function Qv(i,t){i.uniform2iv(this.addr,t)}function t_(i,t){i.uniform3iv(this.addr,t)}function e_(i,t){i.uniform4iv(this.addr,t)}function n_(i,t){i.uniform1uiv(this.addr,t)}function i_(i,t){i.uniform2uiv(this.addr,t)}function s_(i,t){i.uniform3uiv(this.addr,t)}function r_(i,t){i.uniform4uiv(this.addr,t)}function a_(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Kc(Vp):a=Hp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function o_(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Xp,r[a])}function l_(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Kc(Gp):a=qp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function c_(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wp,r[a])}function h_(i){switch(i){case 5126:return Xv;case 35664:return qv;case 35665:return $v;case 35666:return Yv;case 35674:return Zv;case 35675:return Jv;case 35676:return Kv;case 5124:case 35670:return jv;case 35667:case 35671:return Qv;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}function Tp(i,t){i.seq.push(t),i.map[t.id]=t}function u_(i,t,e){let n=i.name,s=n.length;for($u.lastIndex=0;;){let r=$u.exec(n),a=$u.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tp(e,c===void 0?new Ju(o,i,t):new Ku(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new ju(o),Tp(e,f)),e=f}}}function Ep(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function p_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function m_(i){pe._getMatrix(Ap,pe.workingColorSpace,i);let t=`mat3( ${Ap.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Oa:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+p_(i.getShaderSource(t),o)}else return r}function g_(i,t){let e=m_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function v_(i,t){let e=x_[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function __(){pe.getLuminanceCoefficients(qc);let i=qc.x.toFixed(4),t=qc.y.toFixed(4),e=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function b_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function M_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function vo(i){return i!==""}function Cp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Qu(i){return i.replace(w_,S_)}function S_(i,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Qu(e)}function Ip(i){return i.replace(T_,E_)}function E_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function R_(i){return A_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function P_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":C_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function L_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":I_[i.combine]||"ENVMAP_BLENDING_NONE"}function D_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=R_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=P_(e),f=L_(e),u=y_(e),m=b_(r),d=s.createProgram(),_,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vo).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vo).join(`
`),x.length>0&&(x+=`
`)):(_=[Lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),x=[Lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?ne.tonemapping_pars_fragment:"",e.toneMapping!==mi?v_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,g_("linearToOutputTexel",e.outputColorSpace),__(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vo).join(`
`)),a=Qu(a),a=Cp(a,e),a=Pp(a,e),o=Qu(o),o=Cp(o,e),o=Pp(o,e),a=Ip(a),o=Ip(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",e.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=g+_+a,C=g+x+o,E=Ep(s,s.VERTEX_SHADER,M),T=Ep(s,s.FRAGMENT_SHADER,C);s.attachShader(d,E),s.attachShader(d,T),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function w(b){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(d)||"",P=s.getShaderInfoLog(E)||"",I=s.getShaderInfoLog(T)||"",O=A.trim(),z=P.trim(),B=I.trim(),L=!0,K=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,E,T);else{let H=Rp(s,E,"vertex"),rt=Rp(s,T,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+O+`
`+H+`
`+rt)}else O!==""?Gt("WebGLProgram: Program Info Log:",O):(z===""||B==="")&&(K=!1);K&&(b.diagnostics={runnable:L,programLog:O,vertexShader:{log:z,prefix:_},fragmentShader:{log:B,prefix:x}})}s.deleteShader(E),s.deleteShader(T),p=new na(s,d),y=M_(s,d)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(d,f_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d_++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=E,this.fragmentShader=T,this}function U_(i){return i===Gs||i===po||i===mo}function k_(i,t,e,n,s,r){let a=new Ha,o=new tf,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return l.add(p),p===0?"uv":`uv${p}`}function d(p,y,S,b,A,P){let I=b.fog,O=A.geometry,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?b.environment:null,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,L=t.get(p.envMap||z,B),K=u[p.type],H=n.precision;p.precision!==null&&(H=n.getMaxPrecision(p.precision),H!==p.precision&&Gt("WebGLProgram.getParameters:",p.precision,"not supported, using",H,"instead."));let rt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,mt=rt!==void 0?rt.length:0,vt=0;O.morphAttributes.position!==void 0&&(vt=1),O.morphAttributes.normal!==void 0&&(vt=2),O.morphAttributes.color!==void 0&&(vt=3);let wt,ut,_t,Rt;if(K){let ft=ji[K];wt=ft.vertexShader,ut=ft.fragmentShader}else{wt=p.vertexShader,ut=p.fragmentShader;let ft=o.getVertexShaderStage(p),Ct=o.getFragmentShaderStage(p);o.update(p,ft,Ct),_t=ft.id,Rt=Ct.id}let kt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Ht=A.isInstancedMesh===!0,Ee=A.isBatchedMesh===!0,Ot=!!p.map,ae=!!p.matcap,Ae=!!L,jt=Ae&&L.isPMREMTexture===!0,_e=!!p.aoMap,ce=!!p.lightMap,je=!!p.bumpMap&&p.wireframe===!1,Jt=!!p.normalMap,bn=!!p.displacementMap,Ve=!!p.emissiveMap,ke=!!p.metalnessMap,en=!!p.roughnessMap,rn=p.anisotropy>0,Y=p.clearcoat>0,Mn=p.diffuseRoughness>0,be=p.dispersion>0,te=p.retroreflectivity>0,yt=p.iridescence>0,Fe=p.sheen>0,Bt=p.transmission>0,Wt=rn&&!!p.anisotropyMap,N=Y&&!!p.clearcoatMap,v=Y&&!!p.clearcoatNormalMap,D=Y&&!!p.clearcoatRoughnessMap,X=Mn&&!!p.diffuseRoughnessMap,V=yt&&!!p.iridescenceMap,lt=yt&&!!p.iridescenceThicknessMap,ot=Fe&&!!p.sheenColorMap,$=Fe&&!!p.sheenRoughnessMap,q=!!p.specularMap,ht=!!p.specularColorMap,xt=!!p.specularIntensityMap,U=Bt&&!!p.transmissionMap,Z=Bt&&!!p.thicknessMap,tt=!!p.gradientMap,k=!!p.alphaMap,F=p.alphaTest>0,nt=!!p.alphaHash,j=!!p.extensions,G=mi;p.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(G=i.toneMapping);let Q=jt?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,dt={shaderID:K,shaderType:p.type,shaderName:p.name,vertexShader:wt,fragmentShader:ut,defines:p.defines,customVertexShaderID:_t,customFragmentShaderID:Rt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:H,batching:Ee,batchingColor:Ee&&A._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&A.instanceColor!==null,instancingMorph:Ht&&A.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ot,matcap:ae,envMap:Ae,envMapMode:Ae&&L.mapping,envMapPMREM:jt,envMapMaxLod:jt?Q.length-1:null,envMapSize:jt?Q[0].width:null,aoMap:_e,lightMap:ce,bumpMap:je,normalMap:Jt,displacementMap:bn,emissiveMap:Ve,normalMapObjectSpace:Jt&&p.normalMapType===tp,normalMapTangentSpace:Jt&&p.normalMapType===Gc,packedNormalMap:Jt&&p.normalMapType===Gc&&U_(p.normalMap.format),metalnessMap:ke,roughnessMap:en,anisotropy:rn,anisotropyMap:Wt,clearcoat:Y,clearcoatMap:N,clearcoatNormalMap:v,clearcoatRoughnessMap:D,diffuseRoughness:Mn,diffuseRoughnessMap:X,dispersion:be,retroreflection:te,iridescence:yt,iridescenceMap:V,iridescenceThicknessMap:lt,sheen:Fe,sheenColorMap:ot,sheenRoughnessMap:$,specularMap:q,specularColorMap:ht,specularIntensityMap:xt,transmission:Bt,transmissionMap:U,thicknessMap:Z,gradientMap:tt,opaque:p.transparent===!1&&p.blending===ta&&p.alphaToCoverage===!1,alphaMap:k,alphaTest:F,alphaHash:nt,combine:p.combine,mapUv:Ot&&m(p.map.channel),aoMapUv:_e&&m(p.aoMap.channel),lightMapUv:ce&&m(p.lightMap.channel),bumpMapUv:je&&m(p.bumpMap.channel),normalMapUv:Jt&&m(p.normalMap.channel),displacementMapUv:bn&&m(p.displacementMap.channel),emissiveMapUv:Ve&&m(p.emissiveMap.channel),metalnessMapUv:ke&&m(p.metalnessMap.channel),roughnessMapUv:en&&m(p.roughnessMap.channel),anisotropyMapUv:Wt&&m(p.anisotropyMap.channel),clearcoatMapUv:N&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:X&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:V&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:$&&m(p.sheenRoughnessMap.channel),specularMapUv:q&&m(p.specularMap.channel),specularColorMapUv:ht&&m(p.specularColorMap.channel),specularIntensityMapUv:xt&&m(p.specularIntensityMap.channel),transmissionMapUv:U&&m(p.transmissionMap.channel),thicknessMapUv:Z&&m(p.thicknessMap.channel),alphaMapUv:k&&m(p.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Jt||rn),vertexNormals:!!O.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!O.attributes.uv&&(Ot||k),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||O.attributes.normal===void 0&&Jt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:vt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(ft=>ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:G,decodeVideoTexture:Ot&&p.map.isVideoTexture===!0&&pe.getTransfer(p.map.colorSpace)===Ce,decodeVideoTextureEmissive:Ve&&p.emissiveMap.isVideoTexture===!0&&pe.getTransfer(p.emissiveMap.colorSpace)===Ce,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===hn,flipSided:p.side===gn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:j&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(j&&p.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function _(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let S in p.defines)y.push(S),y.push(p.defines[S]);return p.isRawShaderMaterial===!1&&(x(y,p),g(y,p)),y.push(p.customProgramCacheKey),y.join()}function x(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function g(p,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function M(p){let y=u[p.type],S;if(y){let b=ji[y];S=dp.clone(b.uniforms)}else S=p.uniforms;return S}function C(p,y){let S=h.get(y);return S!==void 0?++S.usedTimes:(S=new D_(i,y,p,s),c.push(S),h.set(y,S)),S}function E(p){if(--p.usedTimes===0){let y=c.indexOf(p);c[y]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function w(){o.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:M,acquireProgram:C,releaseProgram:E,releaseShaderCache:T,programs:c,dispose:w}}function F_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function O_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Dp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Np(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,d,_,x,g){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:m,material:d,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:x,group:g},i[t]=M):(M.id=u.id,M.object=u,M.geometry=m,M.material=d,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=x,M.group=g),t++,M}function l(u,m,d,_,x,g,M){M.reversedDepth===!0&&(x=-x);let C=o(u,m,d,_,x,g);d.transmission>0?n.push(C):d.transparent===!0?s.push(C):e.push(C)}function c(u,m,d,_,x,g){let M=o(u,m,d,_,x,g);d.transmission>0?n.unshift(M):d.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,m){e.length>1&&e.sort(u||O_),n.length>1&&n.sort(m||Dp),s.length>1&&s.sort(m||Dp)}function f(){for(let u=t,m=i.length;u<m;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function B_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Np,i.set(n,[a])):s>=r.length?(a=new Np,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function z_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new Lt};break;case"SpotLight":e={position:new J,direction:new J,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function H_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function G_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function W_(i){let t=new z_,e=H_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new $t,a=new $t;function o(c){let h=0,f=0,u=0,m=0,d=0,_=0,x=0,g=0,M=0,C=0,E=0,T=0,w=0,p=0,y=0,S=0;c.sort(G_);for(let A=0,P=c.length;A<P;A++){let I=c[A],O=I.color,z=I.intensity,B=I.distance,L=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Gs?L=I.shadow.map.texture:L=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*z,f+=O.g*z,u+=O.b*z;else if(I.isSunLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,rt=e.get(I);rt.shadowIntensity=H.intensity,rt.shadowBias=H.bias,rt.shadowNormalBias=H.normalBias,rt.shadowRadius=H.radius,rt.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[d]=rt,n.sunShadowMap[d]=L;let mt=H.getViewportCount();for(let vt=0;vt<mt;vt++)n.sunShadowMatrix[_+vt]=H.getMatrix(vt),n.sunShadowCascade[_+vt]=H._cascadeData[vt];_+=mt,d++}n.sun[m]=K,m++}else if(I.isDirectionalLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,rt=e.get(I);rt.shadowIntensity=H.intensity,rt.shadowBias=H.bias,rt.shadowNormalBias=H.normalBias,rt.shadowRadius=H.radius,rt.shadowMapSize=H.mapSize,n.directionalShadow[x]=rt,n.directionalShadowMap[x]=L,n.directionalShadowMatrix[x]=I.shadow.matrix,T++}n.directional[x]=K,x++}else if(I.isSpotLight){let K=t.get(I);K.position.setFromMatrixPosition(I.matrixWorld),K.color.copy(O).multiplyScalar(z),K.distance=B,K.coneCos=Math.cos(I.angle),K.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),K.decay=I.decay,n.spot[M]=K;let H=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,H.updateMatrices(I),I.castShadow&&S++),n.spotLightMatrix[M]=H.matrix,I.castShadow){let rt=e.get(I);rt.shadowIntensity=H.intensity,rt.shadowBias=H.bias,rt.shadowNormalBias=H.normalBias,rt.shadowRadius=H.radius,rt.shadowMapSize=H.mapSize,n.spotShadow[M]=rt,n.spotShadowMap[M]=L,p++}M++}else if(I.isRectAreaLight){let K=t.get(I);K.color.copy(O).multiplyScalar(z),K.halfWidth.set(I.width*.5,0,0),K.halfHeight.set(0,I.height*.5,0),n.rectArea[C]=K,C++}else if(I.isPointLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),K.distance=I.distance,K.decay=I.decay,I.castShadow){let H=I.shadow,rt=e.get(I);rt.shadowIntensity=H.intensity,rt.shadowBias=H.bias,rt.shadowNormalBias=H.normalBias,rt.shadowRadius=H.radius,rt.shadowMapSize=H.mapSize,rt.shadowCameraNear=H.camera.near,rt.shadowCameraFar=H.camera.far,n.pointShadow[g]=rt,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=K,g++}else if(I.isHemisphereLight){let K=t.get(I);K.skyColor.copy(I.color).multiplyScalar(z),K.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[E]=K,E++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let b=n.hash;(b.sunLength!==m||b.directionalLength!==x||b.pointLength!==g||b.spotLength!==M||b.rectAreaLength!==C||b.hemiLength!==E||b.numSunShadows!==d||b.numDirectionalShadows!==T||b.numPointShadows!==w||b.numSpotShadows!==p||b.numSpotMaps!==y)&&(n.sun.length=m,n.directional.length=x,n.spot.length=M,n.rectArea.length=C,n.point.length=g,n.hemi.length=E,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+y-S,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=S,b.sunLength=m,b.directionalLength=x,b.pointLength=g,b.spotLength=M,b.rectAreaLength=C,b.hemiLength=E,b.numSunShadows=d,b.numDirectionalShadows=T,b.numPointShadows=w,b.numSpotShadows=p,b.numSpotMaps=y,n.version=V_++)}function l(c,h){let f=0,u=0,m=0,d=0,_=0,x=0,g=h.matrixWorldInverse;for(let M=0,C=c.length;M<C;M++){let E=c[M];if(E.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(g),f++}else if(E.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(E.isSpotLight){let T=n.spot[d];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(E.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let T=n.point[m];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(g),m++}else if(E.isHemisphereLight){let T=n.hemi[x];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Up(i){let t=new W_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function X_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Up(i),t.set(s,[o])):r>=a.length?(o=new Up(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function J_(i,t,e){let n=new Ns,s=new qt,r=new qt,a=new Pe,o=new Wl,l=new Xl,c={},h=e.maxTextureSize,f={[zs]:gn,[gn]:zs,[hn]:hn},u=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:q_,fragmentShader:$_}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let d=new ye;d.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ge(d,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=so;let g=this.type;this.render=function(w,p,y){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;this.type===Id&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=so);let S=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(lr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=g!==this.type;I&&p.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=w.length;O<z;O++){let B=w[O],L=B.shadow;if(L===void 0){Gt("WebGLShadowMap:",B,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let K=L.getFrameExtents();s.multiply(K),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,L.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=H,L.map===null||I===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Qr){if(B.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Ke(s.x,s.y,{format:Gs,type:Gn,minFilter:zn,magFilter:zn,generateMipmaps:!1}),L.map.texture.name=B.name+".shadowMap",L.map.depthTexture=new ds(s.x,s.y,Vn),L.map.depthTexture.name=B.name+".shadowMapDepth",L.map.depthTexture.format=$i,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Xe,L.map.depthTexture.magFilter=Xe}else B.isPointLight?(L.map=new fr(s.x),L.map.depthTexture=new $a(s.x,Ii)):(L.map=new Ke(s.x,s.y),L.map.depthTexture=new ds(s.x,s.y,Ii)),L.map.depthTexture.name=B.name+".shadowMap",L.map.depthTexture.format=$i,this.type===so?(L.map.depthTexture.compareFunction=H?Lu:Iu,L.map.depthTexture.minFilter=zn,L.map.depthTexture.magFilter=zn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Xe,L.map.depthTexture.magFilter=Xe);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let rt=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();B.isPointLight!==!0&&L.updateMatrices(B,y);let mt=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:y.layers;for(let vt=0;vt<rt;vt++){let wt=L.getCamera(vt);if(B.isPointLight){let ut=L.camera,_t=L.matrix,Rt=B.distance||ut.far;Rt!==ut.far&&(ut.far=Rt,ut.updateProjectionMatrix()),xo.setFromMatrixPosition(B.matrixWorld),ut.position.copy(xo),Yu.copy(ut.position),Yu.add(Y_[vt]),ut.up.copy(Z_[vt]),ut.lookAt(Yu),ut.updateMatrixWorld(),_t.makeTranslation(-xo.x,-xo.y,-xo.z),kp.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),L._frustum.setFromProjectionMatrix(kp,ut.coordinateSystem,ut.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,vt),i.clear();else{vt===0&&(i.setRenderTarget(L.map),i.clear());let ut=L.getViewport(vt);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),P.viewport(a)}n=L.getFrustum(vt),E(p,y,wt,B,mt,this.type)}L.isPointLightShadow!==!0&&this.type===Qr&&M(L,y),L.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(S,b,A)};function M(w,p){let y=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ke(s.x,s.y,{format:Gs,type:Gn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,y,u,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,y,m,_,null)}function C(w,p,y,S){let b=null,A=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)b=A;else if(b=y.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let P=b.uuid,I=p.uuid,O=c[P];O===void 0&&(O={},c[P]=O);let z=O[I];z===void 0&&(z=b.clone(),O[I]=z,p.addEventListener("dispose",T)),b=z}if(b.visible=p.visible,b.wireframe=p.wireframe,S===Qr?b.side=p.shadowSide!==null?p.shadowSide:p.side:b.side=p.shadowSide!==null?p.shadowSide:f[p.side],b.alphaMap=p.alphaMap,b.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,b.map=p.map,b.clipShadows=p.clipShadows,b.clippingPlanes=p.clippingPlanes,b.clipIntersection=p.clipIntersection,b.displacementMap=p.displacementMap,b.displacementScale=p.displacementScale,b.displacementBias=p.displacementBias,b.wireframeLinewidth=p.wireframeLinewidth,b.linewidth=p.linewidth,y.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=i.properties.get(b);P.light=y}return b}function E(w,p,y,S,b,A){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Qr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let O=t.update(w),z=w.material;if(Array.isArray(z)){let B=O.groups;for(let L=0,K=B.length;L<K;L++){let H=B[L],rt=z[H.materialIndex];if(rt&&rt.visible){let mt=C(w,rt,S,A);w.onBeforeShadow(i,w,p,y,O,mt,H),i.renderBufferDirect(y,null,O,mt,w,H),w.onAfterShadow(i,w,p,y,O,mt,H)}}}else if(z.visible){let B=C(w,z,S,A);w.onBeforeShadow(i,w,p,y,O,B,null),i.renderBufferDirect(y,null,O,B,w,null),w.onAfterShadow(i,w,p,y,O,B,null)}}let I=w.children;for(let O=0,z=I.length;O<z;O++)E(I[O],p,y,S,b,A)}function T(w){w.target.removeEventListener("dispose",T);for(let y in c){let S=c[y],b=w.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}function K_(i,t){function e(){let U=!1,Z=new Pe,tt=null,k=new Pe(0,0,0,0);return{setMask:function(F){tt!==F&&!U&&(i.colorMask(F,F,F,F),tt=F)},setLocked:function(F){U=F},setClear:function(F,nt,j,G,Q){Q===!0&&(F*=G,nt*=G,j*=G),Z.set(F,nt,j,G),k.equals(Z)===!1&&(i.clearColor(F,nt,j,G),k.copy(Z))},reset:function(){U=!1,tt=null,k.set(-1,0,0,0)}}}function n(){let U=!1,Z=!1,tt=null,k=null,F=null;return{setReversed:function(nt){if(Z!==nt){let j=t.get("EXT_clip_control");nt?j.clipControlEXT(j.LOWER_LEFT_EXT,j.ZERO_TO_ONE_EXT):j.clipControlEXT(j.LOWER_LEFT_EXT,j.NEGATIVE_ONE_TO_ONE_EXT),Z=nt;let G=F;F=null,this.setClear(G)}},getReversed:function(){return Z},setTest:function(nt){nt?Mt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(nt){tt!==nt&&!U&&(i.depthMask(nt),tt=nt)},setFunc:function(nt){if(Z&&(nt=up[nt]),k!==nt){switch(nt){case Sl:i.depthFunc(i.NEVER);break;case Tl:i.depthFunc(i.ALWAYS);break;case El:i.depthFunc(i.LESS);break;case Gr:i.depthFunc(i.LEQUAL);break;case Al:i.depthFunc(i.EQUAL);break;case Rl:i.depthFunc(i.GEQUAL);break;case Cl:i.depthFunc(i.GREATER);break;case Pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}k=nt}},setLocked:function(nt){U=nt},setClear:function(nt){F!==nt&&(F=nt,Z&&(nt=1-nt),i.clearDepth(nt))},reset:function(){U=!1,tt=null,k=null,F=null,Z=!1}}}function s(){let U=!1,Z=null,tt=null,k=null,F=null,nt=null,j=null,G=null,Q=null;return{setTest:function(dt){U||(dt?Mt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(dt){Z!==dt&&!U&&(i.stencilMask(dt),Z=dt)},setFunc:function(dt,ft,Ct){(tt!==dt||k!==ft||F!==Ct)&&(i.stencilFunc(dt,ft,Ct),tt=dt,k=ft,F=Ct)},setOp:function(dt,ft,Ct){(nt!==dt||j!==ft||G!==Ct)&&(i.stencilOp(dt,ft,Ct),nt=dt,j=ft,G=Ct)},setLocked:function(dt){U=dt},setClear:function(dt){Q!==dt&&(i.clearStencil(dt),Q=dt)},reset:function(){U=!1,Z=null,tt=null,k=null,F=null,nt=null,j=null,G=null,Q=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},m=new WeakMap,d=[],_=null,x=!1,g=null,M=null,C=null,E=null,T=null,w=null,p=null,y=new Lt(0,0,0),S=0,b=!1,A=null,P=null,I=null,O=null,z=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,K=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),L=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),L=K>=2);let rt=null,mt={},vt=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),ut=new Pe().fromArray(vt),_t=new Pe().fromArray(wt);function Rt(U,Z,tt,k){let F=new Uint8Array(4),nt=i.createTexture();i.bindTexture(U,nt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let j=0;j<tt;j++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,k,0,i.RGBA,i.UNSIGNED_BYTE,F):i.texImage2D(Z+j,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,F);return nt}let kt={};kt[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(Gr),Jt(!1),bn(fu),Mt(i.CULL_FACE),ce(lr);function Mt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ht(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ee(U,Z){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[U]===Z?!1:(i.bindFramebuffer(U,Z),u[U]=Z,!0)}function Ot(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function ae(U,Z){let tt=d,k=!1;if(U){tt=m.get(Z),tt===void 0&&(tt=[],m.set(Z,tt));let F=U.textures;if(tt.length!==F.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,j=F.length;nt<j;nt++)tt[nt]=i.COLOR_ATTACHMENT0+nt;tt.length=F.length,k=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,k=!0);k&&i.drawBuffers(tt)}function Ae(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let jt={[cr]:i.FUNC_ADD,[Dd]:i.FUNC_SUBTRACT,[Nd]:i.FUNC_REVERSE_SUBTRACT};jt[Ud]=i.MIN,jt[kd]=i.MAX;let _e={[Fd]:i.ZERO,[Od]:i.ONE,[Bd]:i.SRC_COLOR,[mu]:i.SRC_ALPHA,[Xd]:i.SRC_ALPHA_SATURATE,[Gd]:i.DST_COLOR,[Hd]:i.DST_ALPHA,[zd]:i.ONE_MINUS_SRC_COLOR,[gu]:i.ONE_MINUS_SRC_ALPHA,[Wd]:i.ONE_MINUS_DST_COLOR,[Vd]:i.ONE_MINUS_DST_ALPHA,[qd]:i.CONSTANT_COLOR,[$d]:i.ONE_MINUS_CONSTANT_COLOR,[Yd]:i.CONSTANT_ALPHA,[Zd]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(U,Z,tt,k,F,nt,j,G,Q,dt){if(U===lr){x===!0&&(Ht(i.BLEND),x=!1);return}if(x===!1&&(Mt(i.BLEND),x=!0),U!==Ld){if(U!==g||dt!==b){if((M!==cr||T!==cr)&&(i.blendEquation(i.FUNC_ADD),M=cr,T=cr),dt)switch(U){case ta:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFunc(i.ONE,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",U);break}else switch(U){case ta:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case du:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pu:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",U);break}C=null,E=null,w=null,p=null,y.set(0,0,0),S=0,g=U,b=dt}return}F=F||Z,nt=nt||tt,j=j||k,(Z!==M||F!==T)&&(i.blendEquationSeparate(jt[Z],jt[F]),M=Z,T=F),(tt!==C||k!==E||nt!==w||j!==p)&&(i.blendFuncSeparate(_e[tt],_e[k],_e[nt],_e[j]),C=tt,E=k,w=nt,p=j),(G.equals(y)===!1||Q!==S)&&(i.blendColor(G.r,G.g,G.b,Q),y.copy(G),S=Q),g=U,b=!1}function je(U,Z){U.side===hn?Ht(i.CULL_FACE):Mt(i.CULL_FACE);let tt=U.side===gn;Z&&(tt=!tt),Jt(tt),U.blending===ta&&U.transparent===!1?ce(lr):ce(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let k=U.stencilWrite;o.setTest(k),k&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ke(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(U){A!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),A=U)}function bn(U){U!==Cd?(Mt(i.CULL_FACE),U!==P&&(U===fu?i.cullFace(i.BACK):U===Pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),P=U}function Ve(U){U!==I&&(L&&i.lineWidth(U),I=U)}function ke(U,Z,tt){U?(Mt(i.POLYGON_OFFSET_FILL),(O!==Z||z!==tt)&&(O=Z,z=tt,a.getReversed()&&(Z=-Z,tt=-tt),i.polygonOffset(Z,tt))):Ht(i.POLYGON_OFFSET_FILL)}function en(U){U?Mt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function rn(U){U===void 0&&(U=i.TEXTURE0+B-1),rt!==U&&(i.activeTexture(U),rt=U)}function Y(U,Z,tt){tt===void 0&&(rt===null?tt=i.TEXTURE0+B-1:tt=rt);let k=mt[tt];k===void 0&&(k={type:void 0,texture:void 0},mt[tt]=k),(k.type!==U||k.texture!==Z)&&(rt!==tt&&(i.activeTexture(tt),rt=tt),i.bindTexture(U,Z||kt[U]),k.type=U,k.texture=Z)}function Mn(){let U=mt[rt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(U){Xt("WebGLState:",U)}}function te(){try{i.compressedTexImage3D(...arguments)}catch(U){Xt("WebGLState:",U)}}function yt(){try{i.texSubImage2D(...arguments)}catch(U){Xt("WebGLState:",U)}}function Fe(){try{i.texSubImage3D(...arguments)}catch(U){Xt("WebGLState:",U)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Xt("WebGLState:",U)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Xt("WebGLState:",U)}}function N(){try{i.texStorage2D(...arguments)}catch(U){Xt("WebGLState:",U)}}function v(){try{i.texStorage3D(...arguments)}catch(U){Xt("WebGLState:",U)}}function D(){try{i.texImage2D(...arguments)}catch(U){Xt("WebGLState:",U)}}function X(){try{i.texImage3D(...arguments)}catch(U){Xt("WebGLState:",U)}}function V(U){return f[U]!==void 0?f[U]:i.getParameter(U)}function lt(U,Z){f[U]!==Z&&(i.pixelStorei(U,Z),f[U]=Z)}function ot(U){ut.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ut.copy(U))}function $(U){_t.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),_t.copy(U))}function q(U,Z){let tt=c.get(Z);tt===void 0&&(tt=new WeakMap,c.set(Z,tt));let k=tt.get(U);k===void 0&&(k=i.getUniformBlockIndex(Z,U.name),i.uniformBlockBinding(Z,k,k),tt.set(U,k))}function ht(U,Z,tt){let F=c.get(Z).get(U);l[F]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,F,tt),l[F]=tt)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},rt=null,mt={},u={},l={},m=new WeakMap,d=[],_=null,x=!1,g=null,M=null,C=null,E=null,T=null,w=null,p=null,y=new Lt(0,0,0),S=0,b=!1,A=null,P=null,I=null,O=null,z=null,ut.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Ht,bindFramebuffer:Ee,getBoundFramebuffer:Ot,drawBuffers:ae,useProgram:Ae,setBlending:ce,setMaterial:je,setFlipSided:Jt,setCullFace:bn,setLineWidth:Ve,setPolygonOffset:ke,setScissorTest:en,activeTexture:rn,bindTexture:Y,unbindTexture:Mn,compressedTexImage2D:be,compressedTexImage3D:te,texImage2D:D,texImage3D:X,pixelStorei:lt,getParameter:V,updateUBOMapping:q,uniformBlockBinding:ht,texStorage2D:N,texStorage3D:v,texSubImage2D:yt,texSubImage3D:Fe,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Wt,scissor:ot,viewport:$,reset:xt}}function j_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,f=new Set,u,m=new WeakMap,d=new Set,_=new FinalizationRegistry(N=>d.delete(N)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,v){return x?new OffscreenCanvas(N,v):Ba("canvas")}function M(N,v,D){let X=1,V=Wt(N);if((V.width>D||V.height>D)&&(X=D/Math.max(V.width,V.height)),X<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let lt=Math.floor(X*V.width),ot=Math.floor(X*V.height);u===void 0&&(u=g(lt,ot));let $=v?g(lt,ot):u;return $.width=lt,$.height=ot,$.getContext("2d").drawImage(N,0,0,lt,ot),Gt("WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+lt+"x"+ot+")."),$}else return"data"in N&&Gt("WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),N;return N}function C(N){return N.type===Vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function E(N){i.generateMipmap(N)}function T(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(N,v,D,X,V,lt=!1){if(N!==null){if(i[N]!==void 0)return i[N];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ot;X&&(ot=t.get("EXT_texture_norm16"),ot||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=v;if(v===i.RED&&(D===i.FLOAT&&($=i.R32F),D===i.HALF_FLOAT&&($=i.R16F),D===i.UNSIGNED_BYTE&&($=i.R8),D===i.UNSIGNED_SHORT&&ot&&($=ot.R16_EXT),D===i.SHORT&&ot&&($=ot.R16_SNORM_EXT)),v===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&($=i.R8UI),D===i.UNSIGNED_SHORT&&($=i.R16UI),D===i.UNSIGNED_INT&&($=i.R32UI),D===i.BYTE&&($=i.R8I),D===i.SHORT&&($=i.R16I),D===i.INT&&($=i.R32I)),v===i.RG&&(D===i.FLOAT&&($=i.RG32F),D===i.HALF_FLOAT&&($=i.RG16F),D===i.UNSIGNED_BYTE&&($=i.RG8),D===i.UNSIGNED_SHORT&&ot&&($=ot.RG16_EXT),D===i.SHORT&&ot&&($=ot.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&($=i.RG8UI),D===i.UNSIGNED_SHORT&&($=i.RG16UI),D===i.UNSIGNED_INT&&($=i.RG32UI),D===i.BYTE&&($=i.RG8I),D===i.SHORT&&($=i.RG16I),D===i.INT&&($=i.RG32I)),v===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&($=i.RGB8UI),D===i.UNSIGNED_SHORT&&($=i.RGB16UI),D===i.UNSIGNED_INT&&($=i.RGB32UI),D===i.BYTE&&($=i.RGB8I),D===i.SHORT&&($=i.RGB16I),D===i.INT&&($=i.RGB32I)),v===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&($=i.RGBA8UI),D===i.UNSIGNED_SHORT&&($=i.RGBA16UI),D===i.UNSIGNED_INT&&($=i.RGBA32UI),D===i.BYTE&&($=i.RGBA8I),D===i.SHORT&&($=i.RGBA16I),D===i.INT&&($=i.RGBA32I)),v===i.RGB&&(D===i.UNSIGNED_SHORT&&ot&&($=ot.RGB16_EXT),D===i.SHORT&&ot&&($=ot.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),v===i.RGBA){let q=lt?Oa:pe.getTransfer(V);D===i.FLOAT&&($=i.RGBA32F),D===i.HALF_FLOAT&&($=i.RGBA16F),D===i.UNSIGNED_BYTE&&($=q===Ce?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&ot&&($=ot.RGBA16_EXT),D===i.SHORT&&ot&&($=ot.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function p(N,v){let D;return N?v===null||v===Ii||v===hr?D=i.DEPTH24_STENCIL8:v===Vn?D=i.DEPTH32F_STENCIL8:v===ea&&(D=i.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ii||v===hr?D=i.DEPTH_COMPONENT24:v===Vn?D=i.DEPTH_COMPONENT32F:v===ea&&(D=i.DEPTH_COMPONENT16),D}function y(N,v){return C(N)===!0||N.isFramebufferTexture&&N.minFilter!==Xe&&N.minFilter!==zn?Math.log2(Math.max(v.width,v.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?v.mipmaps.length:1}function S(N){let v=new WeakRef(N);n.get(N).__ref=v,d.add(v),_.register(N,v,v)}function b(N){let v=n.get(N).__ref;v!==void 0&&(d.delete(v),_.unregister(v))}function A(N){I(N.target)}function P(N){O(N.target)}function I(N){N.removeEventListener("dispose",A),b(N),B(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&f.delete(N)}function O(N){N.removeEventListener("dispose",P),b(N),K(N)}function z(){for(let N of d){let v=N.deref();v!==void 0&&(v.isRenderTarget===!0?O(v):I(v))}d.clear(),f.clear()}function B(N){let v=n.get(N);if(v.__webglInit===void 0)return;let D=N.source,X=m.get(D);if(X){let V=X[v.__cacheKey];V.usedTimes--,V.usedTimes===0&&L(N),Object.keys(X).length===0&&m.delete(D)}n.remove(N)}function L(N){let v=n.get(N);i.deleteTexture(v.__webglTexture);let D=N.source,X=m.get(D);delete X[v.__cacheKey],a.memory.textures--}function K(N){let v=n.get(N);v.__depthDisposeCallback&&v.__depthDisposeCallback();let D=N.depthTexture;if(D&&D.renderTarget===N&&I(D),N.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(v.__webglFramebuffer[V]))for(let lt=0;lt<v.__webglFramebuffer[V].length;lt++)i.deleteFramebuffer(v.__webglFramebuffer[V][lt]);else i.deleteFramebuffer(v.__webglFramebuffer[V]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[V])}else{if(Array.isArray(v.__webglFramebuffer))for(let V=0;V<v.__webglFramebuffer.length;V++)i.deleteFramebuffer(v.__webglFramebuffer[V]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let V=0;V<v.__webglColorRenderbuffer.length;V++)v.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[V]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let X=N.textures;for(let V=0,lt=X.length;V<lt;V++){let ot=n.get(X[V]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),a.memory.textures--),n.remove(X[V])}n.remove(N)}let H=0;function rt(){H=0}function mt(){return H}function vt(N){H=N}function wt(){let N=H;return N>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,N}function ut(N){let v=[];return v.push(N.wrapS),v.push(N.wrapT),v.push(N.wrapR||0),v.push(N.magFilter),v.push(N.minFilter),v.push(N.anisotropy),v.push(N.internalFormat),v.push(N.format),v.push(N.type),v.push(N.generateMipmaps),v.push(N.mipmapsAutoUpdate),v.push(N.premultiplyAlpha),v.push(N.flipY),v.push(N.unpackAlignment),v.push(N.colorSpace),v.join()}function _t(N,v){let D=n.get(N);if(N.isVideoTexture&&Fe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&D.__version!==N.version){let X=N.image;if(X===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(D,N,v);return}}else N.isExternalTexture&&(D.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+v)}function Rt(N,v){let D=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&D.__version!==N.version){ce(D,N,v);return}else N.isExternalTexture&&(D.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+v)}function kt(N,v){let D=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&D.__version!==N.version){ce(D,N,v);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+v)}function Mt(N,v){let D=n.get(N);if(N.version>0&&D.__version!==N.version){je(D,N,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+v)}let Ht={[Ls]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[Il]:i.MIRRORED_REPEAT},Ee={[Xe]:i.NEAREST,[rc]:i.NEAREST_MIPMAP_NEAREST,[Eu]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[jd]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Ot={[np]:i.NEVER,[Du]:i.ALWAYS,[ip]:i.LESS,[Iu]:i.LEQUAL,[sp]:i.EQUAL,[Lu]:i.GEQUAL,[rp]:i.GREATER,[ap]:i.NOTEQUAL};function ae(N,v){let D=v.magFilter,X=v.minFilter;if(v.type===Vn&&v.format!==$i&&v.format!==Ji&&t.has("OES_texture_float_linear")===!1&&((D!==Xe||X!==Xe&&X!==rc)&&qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),D=Xe,X=X!==Xe&&X!==zn&&v.mipmaps.length>0?rc:Xe),i.texParameteri(N,i.TEXTURE_WRAP_S,Ht[v.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Ht[v.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Ht[v.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Ee[D]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Ee[X]),v.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Ot[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Xe||v.minFilter!==Eu&&v.minFilter!==gi||v.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ae(N,v){let D=!1;N.__webglInit===void 0&&(N.__webglInit=!0,v.addEventListener("dispose",A),S(v));let X=v.source,V=m.get(X);V===void 0&&(V={},m.set(X,V));let lt=ut(v);if(lt!==N.__cacheKey){V[lt]===void 0&&(V[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),V[lt].usedTimes++;let ot=V[N.__cacheKey];ot!==void 0&&(V[N.__cacheKey].usedTimes--,ot.usedTimes===0&&L(v)),N.__cacheKey=lt,N.__webglTexture=V[lt].texture}return D}function jt(N,v,D){return Math.floor(Math.floor(N/D)/v)}function _e(N,v,D,X){let lt=N.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,D,X,v.data);else{lt.sort((xt,U)=>xt.start-U.start);let ot=0;for(let xt=1;xt<lt.length;xt++){let U=lt[ot],Z=lt[xt],tt=U.start+U.count,k=jt(Z.start,v.width,4),F=jt(U.start,v.width,4);Z.start<=tt+1&&k===F&&jt(Z.start+Z.count-1,v.width,4)===k?U.count=Math.max(U.count,Z.start+Z.count-U.start):(++ot,lt[ot]=Z)}lt.length=ot+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),q=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let xt=0,U=lt.length;xt<U;xt++){let Z=lt[xt],tt=Math.floor(Z.start/4),k=Math.ceil(Z.count/4),F=tt%v.width,nt=Math.floor(tt/v.width),j=k,G=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,F),e.pixelStorei(i.UNPACK_SKIP_ROWS,nt),e.texSubImage2D(i.TEXTURE_2D,0,F,nt,j,G,D,X,v.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function ce(N,v,D){let X=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(X=i.TEXTURE_3D);let V=Ae(N,v),lt=v.source;e.bindTexture(X,N.__webglTexture,i.TEXTURE0+D);let ot=n.get(lt);if(lt.version!==ot.__version||V===!0){if(e.activeTexture(i.TEXTURE0+D),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let G=pe.getPrimaries(pe.workingColorSpace),Q=v.colorSpace===Di?null:pe.getPrimaries(v.colorSpace),dt=v.colorSpace===Di||G===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let q=M(v.image,!1,s.maxTextureSize);q=Bt(v,q);let ht=r.convert(v.format,v.colorSpace),xt=r.convert(v.type),U=w(v.internalFormat,ht,xt,v.normalized,v.colorSpace,v.isVideoTexture);ae(X,v);let Z,tt=v.mipmaps,k=v.isVideoTexture!==!0,F=ot.__version===void 0||V===!0,nt=lt.dataReady,j=y(v,q);if(v.isDepthTexture)U=p(v.format===Ji,v.type),F&&(k?e.texStorage2D(i.TEXTURE_2D,1,U,q.width,q.height):e.texImage2D(i.TEXTURE_2D,0,U,q.width,q.height,0,ht,xt,null));else if(v.isDataTexture)if(tt.length>0){k&&F&&e.texStorage2D(i.TEXTURE_2D,j,U,tt[0].width,tt[0].height);for(let G=0,Q=tt.length;G<Q;G++)Z=tt[G],k?nt&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,Z.width,Z.height,ht,xt,Z.data):e.texImage2D(i.TEXTURE_2D,G,U,Z.width,Z.height,0,ht,xt,Z.data);v.generateMipmaps=!1}else k?(F&&e.texStorage2D(i.TEXTURE_2D,j,U,q.width,q.height),nt&&_e(v,q,ht,xt)):e.texImage2D(i.TEXTURE_2D,0,U,q.width,q.height,0,ht,xt,q.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){k&&F&&e.texStorage3D(i.TEXTURE_2D_ARRAY,j,U,tt[0].width,tt[0].height,q.depth);for(let G=0,Q=tt.length;G<Q;G++)if(Z=tt[G],v.format!==Li)if(ht!==null)if(k){if(nt)if(v.layerUpdates.size>0){let dt=zu(Z.width,Z.height,v.format,v.type);for(let ft of v.layerUpdates){let Ct=Z.data.subarray(ft*dt/Z.data.BYTES_PER_ELEMENT,(ft+1)*dt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,ft,Z.width,Z.height,1,ht,Ct)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,Z.width,Z.height,q.depth,ht,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,U,Z.width,Z.height,q.depth,0,Z.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,Z.width,Z.height,q.depth,ht,xt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,G,U,Z.width,Z.height,q.depth,0,ht,xt,Z.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{k&&F&&e.texStorage2D(i.TEXTURE_2D,j,U,tt[0].width,tt[0].height);for(let G=0,Q=tt.length;G<Q;G++)Z=tt[G],v.format!==Li?ht!==null?k?nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,Z.width,Z.height,ht,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,G,U,Z.width,Z.height,0,Z.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?nt&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,Z.width,Z.height,ht,xt,Z.data):e.texImage2D(i.TEXTURE_2D,G,U,Z.width,Z.height,0,ht,xt,Z.data)}else if(v.isDataArrayTexture)if(k){if(F&&e.texStorage3D(i.TEXTURE_2D_ARRAY,j,U,q.width,q.height,q.depth),nt)if(v.layerUpdates.size>0){let G=zu(q.width,q.height,v.format,v.type);for(let Q of v.layerUpdates){let dt=q.data.subarray(Q*G/q.data.BYTES_PER_ELEMENT,(Q+1)*G/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,q.width,q.height,1,ht,xt,dt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,ht,xt,q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,q.width,q.height,q.depth,0,ht,xt,q.data);else if(v.isData3DTexture)k?(F&&e.texStorage3D(i.TEXTURE_3D,j,U,q.width,q.height,q.depth),nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,ht,xt,q.data)):e.texImage3D(i.TEXTURE_3D,0,U,q.width,q.height,q.depth,0,ht,xt,q.data);else if(v.isFramebufferTexture){if(F)if(k)e.texStorage2D(i.TEXTURE_2D,j,U,q.width,q.height);else{let G=q.width,Q=q.height;for(let dt=0;dt<j;dt++)e.texImage2D(i.TEXTURE_2D,dt,U,G,Q,0,ht,xt,null),G>>=1,Q>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let G=i.canvas;if(G.getAttribute("content")!=="drawable"&&G.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==G){G.appendChild(q),f.add(v),G.onpaint=Ct=>{let fe=Ct.changedElements;for(let Re of f)fe.includes(Re.image)&&(Re.needsUpdate=!0)},G.requestPaint();return}let Q;try{Q=G.getElementImageDefaultSize(q)}catch(Ct){if(Ct.name!=="InvalidStateError")throw Ct;G.requestPaint();return}let dt=Math.ceil(Q.width),ft=Math.ceil(Q.height);if(dt===0||ft===0)return;(F||N.__width!==dt||N.__height!==ft)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,dt,ft,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=dt,N.__height=ft),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,q,{width:dt,height:ft}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(k&&F){let G=Wt(tt[0]);e.texStorage2D(i.TEXTURE_2D,j,U,G.width,G.height)}for(let G=0,Q=tt.length;G<Q;G++)Z=tt[G],k?nt&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,ht,xt,Z):e.texImage2D(i.TEXTURE_2D,G,U,ht,xt,Z);v.generateMipmaps=!1}else if(k){if(F){let G=Wt(q);e.texStorage2D(i.TEXTURE_2D,j,U,G.width,G.height)}nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,xt,q)}else e.texImage2D(i.TEXTURE_2D,0,U,ht,xt,q);C(v)&&v.mipmapsAutoUpdate===!0&&E(X),ot.__version=lt.version,v.onUpdate&&v.onUpdate(v)}N.__version=v.version}function je(N,v,D){if(v.image.length!==6)return;let X=Ae(N,v),V=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+D);let lt=n.get(V);if(V.version!==lt.__version||X===!0){e.activeTexture(i.TEXTURE0+D);let ot=pe.getPrimaries(pe.workingColorSpace),$=v.colorSpace===Di?null:pe.getPrimaries(v.colorSpace),q=v.colorSpace===Di||ot===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let ht=v.isCompressedTexture||v.image[0].isCompressedTexture,xt=v.image[0]&&v.image[0].isDataTexture,U=[];for(let ft=0;ft<6;ft++)!ht&&!xt?U[ft]=M(v.image[ft],!0,s.maxCubemapSize):U[ft]=xt?v.image[ft].image:v.image[ft],U[ft]=Bt(v,U[ft]);let Z=U[0],tt=r.convert(v.format,v.colorSpace),k=r.convert(v.type),F=w(v.internalFormat,tt,k,v.normalized,v.colorSpace),nt=v.isVideoTexture!==!0,j=lt.__version===void 0||X===!0,G=V.dataReady,Q=y(v,Z);ae(i.TEXTURE_CUBE_MAP,v);let dt;if(v.isDepthTexture){if(F=p(v.format===Ji,v.type),j)if(nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,F,Z.width,Z.height);else for(let ft=0;ft<6;ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,F,Z.width,Z.height,0,tt,k,null)}else if(ht){nt&&j&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Q,F,Z.width,Z.height);for(let ft=0;ft<6;ft++){dt=U[ft].mipmaps;for(let Ct=0;Ct<dt.length;Ct++){let fe=dt[Ct];v.format!==Li?tt!==null?nt?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct,0,0,fe.width,fe.height,tt,fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct,F,fe.width,fe.height,0,fe.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct,0,0,fe.width,fe.height,tt,k,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct,F,fe.width,fe.height,0,tt,k,fe.data)}}}else{if(dt=v.mipmaps,nt&&j){dt.length>0&&Q++;let ft=Wt(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Q,F,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(xt){nt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,U[ft].width,U[ft].height,tt,k,U[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,F,U[ft].width,U[ft].height,0,tt,k,U[ft].data);for(let Ct=0;Ct<dt.length;Ct++){let Re=dt[Ct].image[ft].image;nt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct+1,0,0,Re.width,Re.height,tt,k,Re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct+1,F,Re.width,Re.height,0,tt,k,Re.data)}}else{nt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,tt,k,U[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,F,tt,k,U[ft]);for(let Ct=0;Ct<dt.length;Ct++){let fe=dt[Ct];nt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct+1,0,0,tt,k,fe.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct+1,F,tt,k,fe.image[ft])}}}C(v)&&v.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),lt.__version=V.version,v.onUpdate&&v.onUpdate(v)}N.__version=v.version}function Jt(N,v,D,X,V,lt){let ot=r.convert(D.format,D.colorSpace),$=r.convert(D.type),q=w(D.internalFormat,ot,$,D.normalized,D.colorSpace),ht=n.get(v),xt=n.get(D);if(xt.__renderTarget=v,!ht.__hasExternalTextures){let U=Math.max(1,v.width>>lt),Z=Math.max(1,v.height>>lt);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?e.texImage3D(V,lt,q,U,Z,v.depth,0,ot,$,null):e.texImage2D(V,lt,q,U,Z,0,ot,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),yt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,V,xt.__webglTexture,0,te(v)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,V,xt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bn(N,v,D){if(i.bindRenderbuffer(i.RENDERBUFFER,N),v.depthBuffer){let X=v.depthTexture,V=X&&X.isDepthTexture?X.type:null,lt=p(v.stencilBuffer,V),ot=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(v),lt,v.width,v.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(v),lt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,lt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,N)}else{let X=v.textures;for(let V=0;V<X.length;V++){let lt=X[V],ot=r.convert(lt.format,lt.colorSpace),$=r.convert(lt.type),q=w(lt.internalFormat,ot,$,lt.normalized,lt.colorSpace);yt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(v),q,v.width,v.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(v),q,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,q,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(N,v,D){let X=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let V=n.get(v.depthTexture);V.__renderTarget=v;let lt=X?v.depthTexture.image[0]:v.depthTexture.image;(!V.__webglTexture||lt.width!==v.width||lt.height!==v.height)&&(lt.width=v.width,lt.height=v.height,v.depthTexture.needsUpdate=!0),X?Mt(v.depthTexture,0):_t(v.depthTexture,0);let ot=V.__webglTexture,$=te(v),q=X?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,ht=v.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===$i)yt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,q,ot,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ht,q,ot,0);else if(v.depthTexture.format===Ji)yt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,q,ot,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ht,q,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(N){let v=n.get(N),D=N.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==N.depthTexture){let X=N.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),X){let V=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,X.removeEventListener("dispose",V)};X.addEventListener("dispose",V),v.__depthDisposeCallback=V}v.__boundDepthTexture=X}if(N.depthTexture&&!v.__autoAllocateDepthBuffer)if(D)for(let X=0;X<6;X++)Ve(v.__webglFramebuffer[X],N,X);else N.texture.mipmaps.length>0?Ve(v.__webglFramebuffer[0],N,0):Ve(v.__webglFramebuffer,N,0);else if(D){v.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[X]),v.__webglDepthbuffer[X]===void 0)v.__webglDepthbuffer[X]=i.createRenderbuffer(),bn(v.__webglDepthbuffer[X],N,!1);else{let V=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,lt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),bn(v.__webglDepthbuffer,N,!1);else{let V=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function en(N,v,D){let X=n.get(N);v!==void 0&&Jt(X.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&ke(N)}function rn(N){let v=N.texture,D=n.get(N),X=n.get(v);N.addEventListener("dispose",P),S(N);let V=N.textures,lt=N.isWebGLCubeRenderTarget===!0,ot=V.length>1;if(ot||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=v.version,a.memory.textures++),lt){D.__webglFramebuffer=[];for(let $=0;$<6;$++)if(v.mipmaps.length>0){D.__webglFramebuffer[$]=[];for(let q=0;q<v.mipmaps.length;q++)D.__webglFramebuffer[$][q]=i.createFramebuffer()}else D.__webglFramebuffer[$]=i.createFramebuffer()}else{if(v.mipmaps.length>0){D.__webglFramebuffer=[];for(let $=0;$<v.mipmaps.length;$++)D.__webglFramebuffer[$]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(ot)for(let $=0,q=V.length;$<q;$++){let ht=n.get(V[$]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&yt(N)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let $=0;$<V.length;$++){let q=V[$];D.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[$]);let ht=r.convert(q.format,q.colorSpace),xt=r.convert(q.type),U=w(q.internalFormat,ht,xt,q.normalized,q.colorSpace,N.isXRRenderTarget===!0),Z=te(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,U,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,D.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),bn(D.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),ae(i.TEXTURE_CUBE_MAP,v);for(let $=0;$<6;$++)if(v.mipmaps.length>0)for(let q=0;q<v.mipmaps.length;q++)Jt(D.__webglFramebuffer[$][q],N,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,q);else Jt(D.__webglFramebuffer[$],N,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);C(v)?E(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let $=0,q=V.length;$<q;$++){let ht=V[$],xt=n.get(ht),U=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(U=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,xt.__webglTexture),ae(U,ht),Jt(D.__webglFramebuffer,N,ht,i.COLOR_ATTACHMENT0+$,U,0),C(ht)&&E(U)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&($=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,X.__webglTexture),ae($,v),v.mipmaps.length>0)for(let q=0;q<v.mipmaps.length;q++)Jt(D.__webglFramebuffer[q],N,v,i.COLOR_ATTACHMENT0,$,q);else Jt(D.__webglFramebuffer,N,v,i.COLOR_ATTACHMENT0,$,0);C(v)?E($):v.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&ke(N)}function Y(N){let v=N.textures;for(let D=0,X=v.length;D<X;D++){let V=v[D];if(C(V)&&V.mipmapsAutoUpdate===!0){let lt=T(N),ot=n.get(V).__webglTexture;e.bindTexture(lt,ot),E(lt),e.unbindTexture()}}}let Mn=[];function be(N){if(N.samples>0){if(yt(N)===!1){let v=N.textures,D=N.width,X=N.height,V=i.COLOR_BUFFER_BIT,lt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(N),$=v.length>1;if($)for(let ht=0;ht<v.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let ht=0;ht<v.length;ht++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[ht]);let xt=n.get(v[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,D,X,0,0,D,X,V,i.NEAREST),l===!0&&(Mn.length=0,Mn.push(i.COLOR_ATTACHMENT0+ht),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Mn.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ht=0;ht<v.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,ot.__webglColorRenderbuffer[ht]);let xt=n.get(v[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let v=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function te(N){return Math.min(s.maxSamples,N.samples)}function yt(N){let v=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Fe(N){let v=a.render.frame;h.get(N)!==v&&(h.set(N,v),N.update())}function Bt(N,v){let D=N.colorSpace,X=N.format,V=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||D!==Fa&&D!==Di&&(pe.getTransfer(D)===Ce?(X!==Li||V!==Zn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",D)),v}function Wt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=rt,this.getTextureUnits=mt,this.setTextureUnits=vt,this.setTexture2D=_t,this.setTexture2DArray=Rt,this.setTexture3D=kt,this.setTextureCube=Mt,this.rebindTextures=en,this.setupRenderTarget=rn,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Jt,this.useMultisampledRTT=yt,this.dispose=z}function Q_(i,t){function e(n,s=Di){let r,a=pe.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Au)return i.BYTE;if(n===Ru)return i.SHORT;if(n===ea)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===Pu)return i.ALPHA;if(n===lo)return i.RGB;if(n===Li)return i.RGBA;if(n===$i)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===cc)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===Gs)return i.RG;if(n===uc)return i.RG_INTEGER;if(n===fc)return i.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===pc||n===mc||n===gc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xc||n===vc||n===_c||n===yc||n===bc||n===po||n===Mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xc||n===vc)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_c)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yc)return r.COMPRESSED_R11_EAC;if(n===bc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===po)return r.COMPRESSED_RG11_EAC;if(n===Mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wc||n===Sc||n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Uc||n===kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ic)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fc||n===Oc||n===Bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fc)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zc||n===Hc||n===mo||n===Vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function iy(i,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,Fu(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,M,C,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),f(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),u(x,g),g.isMeshPhysicalMaterial&&m(x,g,E)):g.isMeshMatcapMaterial?(r(x,g),d(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),_(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,M,C):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===gn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===gn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let M=t.get(g),C=M.envMap,E=M.envMapRotation;C&&(x.envMap.value=C,x.envMapRotation.value.setFromMatrix4(ny.makeRotationFromEuler(E)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply($p),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,M,C){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*M,x.scale.value=C*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function f(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function u(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function m(x,g,M){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function d(x,g){g.matcap&&(x.matcap.value=g.matcap)}function _(x,g){let M=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sy(i,t,e,n){let s={},r={};function a(M,C){let E=C.program;n.uniformBlockBinding(M,E,s[M.id])}function o(M,C){let E=s[M.id];E===void 0&&(d(M),E=l(M),s[M.id]=E,M.addEventListener("dispose",x));let T=C.program;n.updateUBOMapping(M,T);let w=t.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let C=i.createBuffer(),E=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(M){let C=s[M.id],E=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let w=0,p=E.length;w<p;w++){let y=E[w];if(Array.isArray(y))for(let S=0,b=y.length;S<b;S++)h(y[S],w,S,T);else h(y,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,C,E,T){if(u(M,C,E,T)===!0){let w=M.__offset,p=M.value;if(Array.isArray(p)){let y=0;for(let S=0;S<p.length;S++){let b=p[S],A=_(b,!0);f(b,M.__data,y),y+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function f(M,C,E){typeof M=="number"||typeof M=="boolean"?C[E]=M:M.isMatrix3?(C[E]=M.elements[0],C[E+1]=M.elements[1],C[E+2]=M.elements[2],C[E+3]=0,C[E+4]=M.elements[3],C[E+5]=M.elements[4],C[E+6]=M.elements[5],C[E+7]=0,C[E+8]=M.elements[6],C[E+9]=M.elements[7],C[E+10]=M.elements[8],C[E+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-E),E):M.toArray(C,E)}function u(M,C,E,T){let w=M.value,p=C+"_"+E;if(Array.isArray(w)){T[p]===void 0&&(T[p]=[]);let y=T[p],S=!1;for(let b=0;b<w.length;b++)m(w[b],y,b)===!0&&(S=!0);return S}return m(w,T,p)}function m(M,C,E){if(C[E]===void 0)return typeof M=="number"||typeof M=="boolean"?C[E]=M:ArrayBuffer.isView(M)?C[E]=M.slice():C[E]=M.clone(),!0;{let T=C[E];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return C[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function d(M){let C=M.uniforms,E=0,T=16;for(let p=0,y=C.length;p<y;p++){let S=Array.isArray(C[p])?C[p]:[C[p]];for(let b=0,A=S.length;b<A;b++){let P=S[b],I=Array.isArray(P.value)?P.value:[P.value],O=Array.isArray(C[p])||Array.isArray(P.value),z=E;for(let L=0,K=I.length;L<K;L++){let H=I[L],rt=_(H,O),mt=E%T,vt=mt%rt.boundary,wt=mt+vt;E+=vt,wt!==0&&T-wt<rt.storage&&(E+=T-wt),L===0&&(z=E),E+=rt.storage}let B=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new B((E-z)/Float32Array.BYTES_PER_ELEMENT),P.__offset=z}}let w=E%T;return w>0&&(E+=T-w),M.__size=E,M.__cache={},this}function _(M,C){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function x(M){let C=M.target;C.removeEventListener("dispose",x),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}function ay(){return Ki===null&&(Ki=new Wa(ry,16,16,Gs,Gn),Ki.name="DFG_LUT",Ki.minFilter=zn,Ki.magFilter=zn,Ki.wrapS=Xi,Ki.wrapT=Xi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var yg,bg,Mg,wg,Sg,Tg,Eg,Ag,Rg,Cg,Pg,Ig,Lg,Dg,Ng,Ug,kg,Fg,Og,Bg,zg,Hg,Vg,Gg,Wg,Xg,qg,$g,Yg,Zg,Jg,Kg,jg,Qg,tx,ex,nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,vx,_x,yx,bx,Mx,wx,Sx,Tx,Ex,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nx,Ux,kx,Fx,Ox,Bx,zx,Hx,Vx,Gx,Wx,Xx,qx,$x,Yx,Zx,Jx,Kx,jx,Qx,t1,e1,n1,i1,s1,r1,a1,o1,l1,c1,h1,u1,f1,d1,p1,m1,g1,x1,v1,_1,y1,b1,M1,w1,S1,T1,E1,A1,R1,C1,P1,I1,L1,D1,N1,U1,k1,F1,O1,B1,z1,H1,V1,G1,W1,X1,q1,$1,Y1,Z1,J1,K1,j1,ne,fr,$c,Q1,vp,tv,Zu,At,ji,Xc,nv,Op,_p,lv,cv,Bp,zp,hv,uv,fv,ia,wv,Hp,Vp,Gp,Wp,Xp,qp,yp,bp,Mp,wp,Sp,Ju,Ku,ju,$u,na,f_,d_,Ap,x_,qc,w_,T_,A_,C_,I_,N_,tf,ef,V_,q_,$_,Y_,Z_,kp,xo,Yu,ty,ey,nf,sf,ny,$p,ry,Ki,Zc,Ni=as(()=>{qu();qu();yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bg=`#ifdef USE_ALPHAHASH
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
#endif`,Mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eg=`#ifdef USE_AOMAP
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
#endif`,Ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rg=`#ifdef USE_BATCHING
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
#endif`,Cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ng=`#ifdef USE_BUMPMAP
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
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gg=`#define PI 3.141592653589793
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
} // validated`,Wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ix=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ax=`#ifdef USE_GRADIENTMAP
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
}`,ox=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ux=`#ifdef USE_ANISOTROPY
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
#endif`,fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,px=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gx=`PhysicalMaterial material;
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
#endif`,xx=`uniform sampler2D dfgLUT;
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
}`,vx=`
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
#endif`,_x=`#if defined( RE_IndirectDiffuse )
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
#endif`,yx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cx=`#if defined( USE_POINTS_UV )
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
#endif`,Px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ux=`#ifdef USE_MORPHTARGETS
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
#endif`,kx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ox=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vx=`#ifdef USE_NORMALMAP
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
#endif`,Gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s1=`float getShadowMask() {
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
}`,r1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,o1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l1=`#ifdef USE_SKINNING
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
#endif`,c1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d1=`#ifdef USE_TRANSMISSION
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
#endif`,p1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y1=`uniform sampler2D t2D;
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`uniform float backgroundBlurriness;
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`#include <common>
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
}`,E1=`#if DEPTH_PACKING == 3200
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
}`,A1=`#define DISTANCE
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
}`,R1=`#define DISTANCE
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
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`uniform float scale;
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
}`,L1=`uniform vec3 diffuse;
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
}`,D1=`#include <common>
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
}`,N1=`uniform vec3 diffuse;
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
}`,U1=`#define LAMBERT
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
}`,k1=`#define LAMBERT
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
}`,F1=`#define MATCAP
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
}`,O1=`#define MATCAP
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
}`,B1=`#define NORMAL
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
}`,z1=`#define NORMAL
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
}`,H1=`#define PHONG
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
}`,V1=`#define PHONG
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
}`,G1=`#define STANDARD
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
}`,W1=`#define STANDARD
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
}`,X1=`#define TOON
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
}`,q1=`#define TOON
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
}`,$1=`uniform float size;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,J1=`uniform vec3 color;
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
}`,K1=`uniform float rotation;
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
}`,j1=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:yg,alphahash_pars_fragment:bg,alphamap_fragment:Mg,alphamap_pars_fragment:wg,alphatest_fragment:Sg,alphatest_pars_fragment:Tg,aomap_fragment:Eg,aomap_pars_fragment:Ag,batching_pars_vertex:Rg,batching_vertex:Cg,begin_vertex:Pg,beginnormal_vertex:Ig,bsdfs:Lg,iridescence_fragment:Dg,bumpmap_pars_fragment:Ng,clipping_planes_fragment:Ug,clipping_planes_pars_fragment:kg,clipping_planes_pars_vertex:Fg,clipping_planes_vertex:Og,color_fragment:Bg,color_pars_fragment:zg,color_pars_vertex:Hg,color_vertex:Vg,common:Gg,defaultnormal_vertex:Wg,displacementmap_pars_vertex:Xg,displacementmap_vertex:qg,emissivemap_fragment:$g,emissivemap_pars_fragment:Yg,colorspace_fragment:Zg,colorspace_pars_fragment:Jg,envmap_fragment:Kg,envmap_common_pars_fragment:jg,envmap_pars_fragment:Qg,envmap_pars_vertex:tx,envmap_physical_pars_fragment:ux,envmap_vertex:ex,fog_vertex:nx,fog_pars_vertex:ix,fog_fragment:sx,fog_pars_fragment:rx,gradientmap_pars_fragment:ax,lightmap_pars_fragment:ox,lights_lambert_fragment:lx,lights_lambert_pars_fragment:cx,lights_pars_begin:hx,lights_toon_fragment:fx,lights_toon_pars_fragment:dx,lights_phong_fragment:px,lights_phong_pars_fragment:mx,lights_physical_fragment:gx,lights_physical_pars_fragment:xx,lights_fragment_begin:vx,lights_fragment_maps:_x,lights_fragment_end:yx,lightprobes_pars_fragment:bx,logdepthbuf_fragment:Mx,logdepthbuf_pars_fragment:wx,logdepthbuf_pars_vertex:Sx,logdepthbuf_vertex:Tx,map_fragment:Ex,map_pars_fragment:Ax,map_particle_fragment:Rx,map_particle_pars_fragment:Cx,metalnessmap_fragment:Px,metalnessmap_pars_fragment:Ix,morphinstance_vertex:Lx,morphcolor_vertex:Dx,morphnormal_vertex:Nx,morphtarget_pars_vertex:Ux,morphtarget_vertex:kx,normal_fragment_begin:Fx,normal_fragment_maps:Ox,normal_pars_fragment:Bx,normal_pars_vertex:zx,normal_vertex:Hx,normalmap_pars_fragment:Vx,clearcoat_normal_fragment_begin:Gx,clearcoat_normal_fragment_maps:Wx,clearcoat_pars_fragment:Xx,iridescence_pars_fragment:qx,opaque_fragment:$x,packing:Yx,premultiplied_alpha_fragment:Zx,project_vertex:Jx,dithering_fragment:Kx,dithering_pars_fragment:jx,roughnessmap_fragment:Qx,roughnessmap_pars_fragment:t1,shadowmap_pars_fragment:e1,shadowmap_pars_vertex:n1,shadowmap_vertex:i1,shadowmask_pars_fragment:s1,skinbase_vertex:r1,skinning_pars_vertex:a1,skinning_vertex:o1,skinnormal_vertex:l1,specularmap_fragment:c1,specularmap_pars_fragment:h1,tonemapping_fragment:u1,tonemapping_pars_fragment:f1,transmission_fragment:d1,transmission_pars_fragment:p1,uv_pars_fragment:m1,uv_pars_vertex:g1,uv_vertex:x1,worldpos_vertex:v1,background_vert:_1,background_frag:y1,backgroundCube_vert:b1,backgroundCube_frag:M1,cube_vert:w1,cube_frag:S1,depth_vert:T1,depth_frag:E1,distance_vert:A1,distance_frag:R1,equirect_vert:C1,equirect_frag:P1,linedashed_vert:I1,linedashed_frag:L1,meshbasic_vert:D1,meshbasic_frag:N1,meshlambert_vert:U1,meshlambert_frag:k1,meshmatcap_vert:F1,meshmatcap_frag:O1,meshnormal_vert:B1,meshnormal_frag:z1,meshphong_vert:H1,meshphong_frag:V1,meshphysical_vert:G1,meshphysical_frag:W1,meshtoon_vert:X1,meshtoon_frag:q1,points_vert:$1,points_frag:Y1,shadow_vert:Z1,shadow_frag:J1,sprite_vert:K1,sprite_frag:j1},fr=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ps(5,5,5),r=new xe({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:lr});r.uniforms.tEquirect.value=e;let a=new ge(s,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=zn),new gs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},$c=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new gs(1,10,null),this._boxMesh=new ge(new ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xs||t.mapping===Vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Q1=256,vp=256,tv=512,Zu=class{constructor(t){this._cubeMapGenerator=new $c(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Wc(6/r),16),Q1),o=Math.min(2*a,vp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Yc(a,!1,!1),n.texture.minFilter=zn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ev());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xs||t.mapping===Vs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Wc(s),vp),tv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};At={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},ji={basic:{uniforms:Nn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Nn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Nn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Nn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Nn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Lt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Nn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Nn([At.points,At.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Nn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Nn([At.common,At.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Nn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Nn([At.sprite,At.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:Nn([At.common,At.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:Nn([At.lights,At.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};ji.physical={uniforms:Nn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};Xc={r:0,b:0,g:0},nv=new $t,Op=new Kt;Op.set(-1,0,0,0,1,0,0,0,1);_p=256,lv=3,cv=20,Bp=256,zp=16,hv=3,uv=new J,fv=new Lt,ia=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $c(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=uv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,d=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(fv));let x=new gs(n,s,h);return x.position.copy(o),x.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=d,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_p,Wc(t))}_fromTexture(t,e){t.mapping===xs||t.mapping===Vs?this._setSize(t.image.length===0?_p:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Yc(t,!1,!1),n=Math.log2(t)-lv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dv(),this._integrationMaterial=pv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-hv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=mv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};wv={[vu]:"LINEAR_TONE_MAPPING",[_u]:"REINHARD_TONE_MAPPING",[yu]:"CINEON_TONE_MAPPING",[bu]:"ACES_FILMIC_TONE_MAPPING",[wu]:"AGX_TONE_MAPPING",[Su]:"NEUTRAL_TONE_MAPPING",[Mu]:"CUSTOM_TONE_MAPPING"};Hp=new wn,Vp=new ds(1,1),Gp=new $a(1),Wp=new za,Xp=new kl,qp=new qa,yp=[],bp=[],Mp=new Float32Array(16),wp=new Float32Array(9),Sp=new Float32Array(4);Ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wv(e.type)}},Ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h_(e.type)}},ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},$u=/(\w+)(\])?(\[|\.)?/g;na=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);u_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};f_=37297,d_=0;Ap=new Kt;x_={[vu]:"Linear",[_u]:"Reinhard",[yu]:"Cineon",[bu]:"ACESFilmic",[wu]:"AgX",[Su]:"Neutral",[Mu]:"Custom"};qc=new J;w_=/^[ \t]*#include +<([\w\d./]+)>/gm;T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;A_={[so]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};C_={[Vs]:"ENVMAP_MODE_REFRACTION"};I_={[xu]:"ENVMAP_BLENDING_MULTIPLY",[Jd]:"ENVMAP_BLENDING_MIX",[Kd]:"ENVMAP_BLENDING_ADD"};N_=0,tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ef(t),e.set(t,n)),n}},ef=class{constructor(t){this.id=N_++,this.code=t,this.usedTimes=0}};V_=0;q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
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
}`,Y_=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Z_=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],kp=new $t,xo=new J,Yu=new J;ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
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

}`,nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xe({vertexShader:ty,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sf=class extends Yi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,d=null,_=typeof XRWebGLBinding<"u",x=new nf,g={},M=e.getContextAttributes(),C=null,E=null,T=[],w=[],p=new qt,y=null,S=null,b=new Bn;b.viewport=new Pe;let A=new Bn;A.viewport=new Pe;let P=[b,A],I=new ic,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let _t=T[ut];return _t===void 0&&(_t=new $r,T[ut]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(ut){let _t=T[ut];return _t===void 0&&(_t=new $r,T[ut]=_t),_t.getGripSpace()},this.getHand=function(ut){let _t=T[ut];return _t===void 0&&(_t=new $r,T[ut]=_t),_t.getHandSpace()};function B(ut){let _t=w.indexOf(ut.inputSource);if(_t===-1)return;let Rt=T[_t];Rt!==void 0&&(Rt.update(ut.inputSource,ut.frame,c||a),Rt.dispatchEvent({type:ut.type,data:ut.inputSource}))}function L(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",K);for(let ut=0;ut<T.length;ut++){let _t=w[ut];_t!==null&&(w[ut]=null,T[ut].disconnect(_t))}O=null,z=null,x.reset();for(let ut in g)delete g[ut];if(t.setRenderTarget(C),m=null,u=null,f=null,s=null,E=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(p.width,p.height,!1),S!==null){let ut=S.camera;ut.fov=S.fov,ut.zoom=S.zoom,ut.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){o=ut,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ut){c=ut},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",L),s.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(p),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,kt=null,Mt=null;M.depth&&(Mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=M.stencil?Ji:$i,kt=M.stencil?hr:Ii);let Ht={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new Ke(u.textureWidth,u.textureHeight,{format:Li,type:Zn,depthTexture:new ds(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Rt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new Ke(m.framebufferWidth,m.framebufferHeight,{format:Li,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(ut){for(let _t=0;_t<ut.removed.length;_t++){let Rt=ut.removed[_t],kt=w.indexOf(Rt);kt>=0&&(w[kt]=null,T[kt].disconnect(Rt))}for(let _t=0;_t<ut.added.length;_t++){let Rt=ut.added[_t],kt=w.indexOf(Rt);if(kt===-1){for(let Ht=0;Ht<T.length;Ht++)if(Ht>=w.length){w.push(Rt),kt=Ht;break}else if(w[Ht]===null){w[Ht]=Rt,kt=Ht;break}if(kt===-1)break}let Mt=T[kt];Mt&&Mt.connect(Rt)}}function H(ut,_t){_t===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(_t.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let _t=ut.near,Rt=ut.far;x.texture!==null&&(x.depthNear>0&&(_t=x.depthNear),x.depthFar>0&&(Rt=x.depthFar)),I.near=A.near=b.near=_t,I.far=A.far=b.far=Rt,(O!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,z=I.far),I.layers.mask=ut.layers.mask|6,b.layers.mask=I.layers.mask&-5,A.layers.mask=I.layers.mask&-3;let kt=ut.parent,Mt=I.cameras;H(I,kt);for(let Ht=0;Ht<Mt.length;Ht++)H(Mt[Ht],kt);I.projectionMatrix.copy(b.projectionMatrix),I.projectionMatrixInverse.copy(b.projectionMatrixInverse),S===null&&ut.isPerspectiveCamera&&(S={camera:ut,fov:ut.fov,zoom:ut.zoom}),rt(ut,I,kt)};function rt(ut,_t,Rt){Rt===null?ut.matrix.copy(_t.matrixWorld):(ut.matrix.copy(Rt.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(_t.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(_t.projectionMatrix),ut.projectionMatrixInverse.copy(_t.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=Dl*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(ut){l=ut,u!==null&&(u.fixedFoveation=ut),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ut)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(ut){return g[ut]};let mt=null;function vt(ut,_t){if(h=_t.getViewerPose(c||a),d=_t,h!==null){let Rt=h.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let kt=!1;Rt.length!==I.cameras.length&&(I.cameras.length=0,kt=!0);for(let Ot=0;Ot<Rt.length;Ot++){let ae=Rt[Ot],Ae=null;if(m!==null)Ae=m.getViewport(ae);else{let _e=f.getViewSubImage(u,ae);Ae=_e.viewport,Ot===0&&(t.setRenderTargetTextures(E,_e.colorTexture,_e.depthStencilTexture),t.setRenderTarget(E))}let jt=P[Ot];jt===void 0&&(jt=new Bn,jt.layers.enable(Ot),jt.viewport=new Pe,P[Ot]=jt),jt.matrix.fromArray(ae.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(ae.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Ot===0&&(I.matrix.copy(jt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),kt===!0&&I.cameras.push(jt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Ot=f.getDepthInformation(Rt[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(Ot,s.renderState)}if(Mt&&Mt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Ot=0;Ot<Rt.length;Ot++){let ae=Rt[Ot].camera;if(ae){let Ae=g[ae];Ae||(Ae=new Ya,g[ae]=Ae);let jt=f.getCameraImage(ae);Ae.sourceTexture=jt}}}}for(let Rt=0;Rt<T.length;Rt++){let kt=w[Rt],Mt=T[Rt];kt!==null&&Mt!==void 0&&Mt.update(kt,_t,c||a)}mt&&mt(ut,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),d=null}let wt=new Fp;wt.setAnimationLoop(vt),this.setAnimationLoop=function(ut){mt=ut},this.dispose=function(){}}},ny=new $t,$p=new Kt;$p.set(-1,0,0,0,1,0,0,0,1);ry=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;Zc=class{constructor(t={}){let{canvas:e=lp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Zn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let _=m,x=new Set([fc,uc,hc]),g=new Set([Zn,Ii,ea,hr,oc,lc]),M=new Uint32Array(4),C=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,p=[],y=[],S=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1,P=null,I=null,O=null,z=null;this._outputColorSpace=ln;let B=0,L=0,K=null,H=-1,rt=null,mt=new Pe,vt=new Pe,wt=null,ut=new Lt(0),_t=0,Rt=e.width,kt=e.height,Mt=1,Ht=null,Ee=null,Ot=new Pe(0,0,Rt,kt),ae=new Pe(0,0,Rt,kt),Ae=!1,jt=new Ns,_e=new Fl,ce=!1,je=!1,Jt=new $t,bn=new J,Ve=new Pe,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},en=!1;function rn(){return K===null?Mt:1}let Y=n;function Mn(R,W){return e.getContext(R,W)}let be,te,yt,Fe,Bt,Wt,N,v,D,X,V,lt,ot,$,q,ht,xt,U,Z,tt,k,F,nt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),Y===null){let W="webgl2";if(Y=Mn(W,R),Y===null)throw Mn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}j()}catch(R){throw e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Xt("WebGLRenderer: "+R.message),R}function j(){be=new xv(Y),be.init(),k=new Q_(Y,be),te=new av(Y,be,t,k),yt=new K_(Y,be),te.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),I=Y.createFramebuffer(),O=Y.createFramebuffer(),z=Y.createFramebuffer(),Fe=new yv(Y),Bt=new F_,Wt=new j_(Y,be,yt,Bt,te,k,Fe),N=new gv(b),v=new _g(Y),F=new sv(Y,v),D=new vv(Y,v,Fe,F),X=new Mv(Y,D,v,F,Fe),U=new bv(Y,te,Wt),q=new ov(Bt),V=new k_(b,N,be,te,F,q),lt=new iy(b,Bt),ot=new B_,$=new X_(be),xt=new iv(b,N,yt,X,d,l),ht=new J_(b,X,te),nt=new sy(Y,Fe,te,yt),Z=new rv(Y,be,Fe),tt=new _v(Y,be,Fe),Fe.programs=V.programs,b.capabilities=te,b.extensions=be,b.properties=Bt,b.renderLists=ot,b.shadowMap=ht,b.state=yt,b.info=Fe}_!==Zn&&(S=new Sv(_,e.width,e.height,o,s,r));let G=new sf(b,Y);this.xr=G,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let R=be.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=be.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(R){R===void 0||R===Mt||(Mt=R,this.setSize(Rt,kt,!1))},this.getSize=function(R){return R.set(Rt,kt)},this.setSize=function(R,W,ct=!0){if(G.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=R,kt=W,e.width=Math.floor(R*Mt),e.height=Math.floor(W*Mt),ct===!0&&(e.style.width=R+"px",e.style.height=W+"px"),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(Rt*Mt,kt*Mt).floor()},this.setDrawingBufferSize=function(R,W,ct){Rt=R,kt=W,Mt=ct,e.width=Math.floor(R*ct),e.height=Math.floor(W*ct),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(_===Zn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(mt)},this.getViewport=function(R){return R.copy(Ot)},this.setViewport=function(R,W,ct,it){R.isVector4?Ot.set(R.x,R.y,R.z,R.w):Ot.set(R,W,ct,it),yt.viewport(mt.copy(Ot).multiplyScalar(rn()).round())},this.getScissor=function(R){return R.copy(ae)},this.setScissor=function(R,W,ct,it){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,W,ct,it),yt.scissor(vt.copy(ae).multiplyScalar(rn()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(R){yt.setScissorTest(Ae=R)},this.setOpaqueSort=function(R){Ht=R},this.setTransparentSort=function(R){Ee=R},this.getClearColor=function(R){return R.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,ct=!0){let it=0;if(R){let at=!1;if(K!==null){let St=K.texture.format;at=x.has(St)}if(at){let St=K.texture.type,Nt=g.has(St),Tt=xt.getClearColor(),Pt=xt.getClearAlpha(),zt=Tt.r,Yt=Tt.g,de=Tt.b;Nt?(M[0]=zt,M[1]=Yt,M[2]=de,M[3]=Pt,Y.clearBufferuiv(Y.COLOR,0,M)):(C[0]=zt,C[1]=Yt,C[2]=de,C[3]=Pt,Y.clearBufferiv(Y.COLOR,0,C))}else it|=Y.COLOR_BUFFER_BIT}W&&(it|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(it|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&Y.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),S!==null&&S.dispose(),xt.dispose(),ot.dispose(),$.dispose(),Wt.dispose(),Bt.dispose(),N.dispose(),X.dispose(),D.dispose(),F.dispose(),nt.dispose(),V.dispose(),G.dispose(),G.removeEventListener("sessionstart",Ch),G.removeEventListener("sessionend",Ar),zi.stop()};function Q(R){R.preventDefault(),Uu("WebGLRenderer: Context Lost."),A=!0}function dt(){Uu("WebGLRenderer: Context Restored."),A=!1;let R=Fe.autoReset,W=ht.enabled,ct=ht.autoUpdate,it=ht.needsUpdate,at=ht.type;j(),Fe.autoReset=R,ht.enabled=W,ht.autoUpdate=ct,ht.needsUpdate=it,ht.type=at}function ft(R){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ct(R){let W=R.target;W.removeEventListener("dispose",Ct),fe(W)}function fe(R){Re(R),Bt.remove(R)}function Re(R){let W=Bt.get(R).programs;W!==void 0&&(W.forEach(function(ct){V.releaseProgram(ct)}),(R.isShaderMaterial||R.isNodeMaterial)&&V.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,ct,it,at,St){W===null&&(W=ke);let Nt=at.isMesh&&at.matrixWorld.determinantAffine()<0,Tt=Ra(R,W,ct,it,at);yt.setMaterial(it,Nt);let Pt=ct.index,zt=1;if(it.wireframe===!0){if(Pt=D.getWireframeAttribute(ct),Pt===void 0)return;zt=2}let Yt=ct.drawRange,de=ct.attributes.position,Ft=Yt.start*zt,le=(Yt.start+Yt.count)*zt;St!==null&&(Ft=Math.max(Ft,St.start*zt),le=Math.min(le,(St.start+St.count)*zt)),Pt!==null?(Ft=Math.max(Ft,0),le=Math.min(le,Pt.count)):de!=null&&(Ft=Math.max(Ft,0),le=Math.min(le,de.count));let Je=le-Ft;if(Je<0||Je===1/0)return;F.setup(at,it,Tt,ct,Pt);let Ne,Ie=Z;if(Pt!==null&&(Ne=v.get(Pt),Ie=tt,Ie.setIndex(Ne)),at.isMesh)it.wireframe===!0?(yt.setLineWidth(it.wireframeLinewidth*rn()),Ie.setMode(Y.LINES)):Ie.setMode(Y.TRIANGLES);else if(at.isLine){let Cn=it.linewidth;Cn===void 0&&(Cn=1),yt.setLineWidth(Cn*rn()),at.isLineSegments?Ie.setMode(Y.LINES):at.isLineLoop?Ie.setMode(Y.LINE_LOOP):Ie.setMode(Y.LINE_STRIP)}else at.isPoints?Ie.setMode(Y.POINTS):at.isSprite&&Ie.setMode(Y.TRIANGLES);if(at.isBatchedMesh)if(be.get("WEBGL_multi_draw"))Ie.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let Cn=at._multiDrawStarts,Ut=at._multiDrawCounts,On=at._multiDrawCount,we=Pt?v.get(Pt).bytesPerElement:1,Qs=Bt.get(it).currentProgram.getUniforms();for(let Pn=0;Pn<On;Pn++)Qs.setValue(Y,"_gl_DrawID",Pn),Ie.render(Cn[Pn]/we,Ut[Pn])}else if(at.isInstancedMesh)Ie.renderInstances(Ft,Je,at.count);else if(ct.isInstancedBufferGeometry){let Cn=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Ut=Math.min(ct.instanceCount,Cn);Ie.renderInstances(Ft,Je,Ut)}else Ie.render(Ft,Je)};function bi(R,W,ct,it){P!==null&&R.isNodeMaterial&&P.setObject(it,R),ce===!0&&q.setState(R,ct,!1),R.transparent===!0&&R.side===hn&&R.forceSinglePass===!1?(R.side=gn,R.needsUpdate=!0,Hi(R,W,it),R.side=zs,R.needsUpdate=!0,Hi(R,W,it),R.side=hn):Hi(R,W,it)}this.compile=function(R,W,ct=null){ct===null&&(ct=R),P!==null&&P.renderStart(R,W,ct),w=$.get(ct),w.init(W),y.push(w),ct.traverseVisible(function(at){at.isLight&&at.layers.test(W.layers)&&(w.pushLight(at),at.castShadow&&w.pushShadow(at))}),R!==ct&&R.traverseVisible(function(at){at.isLight&&at.layers.test(W.layers)&&(w.pushLight(at),at.castShadow&&w.pushShadow(at))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),je=this.localClippingEnabled,ce=q.init(this.clippingPlanes,je),ce===!0&&q.setGlobalState(this.clippingPlanes,W),P!==null&&ht.render(w.state.shadowsArray,ct,W);let it=new Set;return R.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let St=at.material;if(St)if(Array.isArray(St))for(let Nt=0;Nt<St.length;Nt++){let Tt=St[Nt];bi(Tt,ct,W,at),it.add(Tt)}else bi(St,ct,W,at),it.add(St)}),w=y.pop(),P!==null&&P.renderEnd(),it},this.compileAsync=function(R,W,ct=null){let it=this.compile(R,W,ct);return new Promise(at=>{function St(){if(it.forEach(function(Nt){let Pt=Bt.get(Nt).currentProgram;(Pt===void 0||Pt.isReady())&&it.delete(Nt)}),it.size===0){at(R);return}setTimeout(St,10)}be.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Tr=null;function Er(R){Tr&&Tr(R)}function Ch(){zi.stop()}function Ar(){zi.start()}let zi=new Fp;zi.setAnimationLoop(Er),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(R){Tr=R,G.setAnimationLoop(R),R===null?zi.stop():zi.start()},G.addEventListener("sessionstart",Ch),G.addEventListener("sessionend",Ar),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;P!==null&&P.renderStart(R,W);let ct=G.enabled===!0&&G.isPresenting===!0,it=S!==null&&(K===null||ct)&&S.begin(b,K);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(G.cameraAutoUpdate===!0&&G.updateCamera(W),W=G.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,W,K),w=$.get(R,y.length),w.init(W),w.state.textureUnits=Wt.getTextureUnits(),y.push(w),Jt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?_e.setFromArrayCamera(W):jt.setFromProjectionMatrix(Jt,ui,W.reversedDepth),je=this.localClippingEnabled,ce=q.init(this.clippingPlanes,je),T=ot.get(R,p.length),T.init(),p.push(T),this.info.render.frame++,G.enabled===!0&&G.isPresenting===!0){let Nt=b.xr.getDepthSensingMesh();Nt!==null&&Ge(Nt,W,-1/0,b.sortObjects)}Ge(R,W,0,b.sortObjects),T.finish(),P!==null&&P.updateLights(w.state.lightsArray),b.sortObjects===!0&&T.sort(Ht,Ee),en=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,en&&xt.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),ce===!0&&q.beginShadows();let at=w.state.shadowsArray;if(ht.render(at,R,W),ce===!0&&q.endShadows(),(it&&S.hasRenderPass())===!1){let Nt=T.opaque,Tt=T.transmissive;if(w.setupLights(),W.isArrayCamera){let Pt=W.cameras;if(Tt.length>0)for(let zt=0,Yt=Pt.length;zt<Yt;zt++){let de=Pt[zt];Mi(Nt,Tt,R,de)}en&&xt.render(R);for(let zt=0,Yt=Pt.length;zt<Yt;zt++){let de=Pt[zt];De(T,R,de,de.viewport)}}else Tt.length>0&&Mi(Nt,Tt,R,W),en&&xt.render(R),De(T,R,W)}K!==null&&L===0&&(Wt.updateMultisampleRenderTarget(K),Wt.updateRenderTargetMipmap(K)),it&&S.end(b),R.isScene===!0&&R.onAfterRender(b,R,W),F.resetDefaultState(),H=-1,rt=null,y.pop(),y.length>0?(w=y[y.length-1],Wt.setTextureUnits(w.state.textureUnits),ce===!0&&q.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,P!==null&&P.renderEnd()};function Ge(R,W,ct,it){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)ct=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let Nt=W.isArrayCamera?_e:jt;if(!R.frustumCulled||R.intersectsFrustum(Nt)){it&&Ve.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Jt);let Tt=X.update(R),Pt=R.material;Pt.visible&&T.push(R,Tt,Pt,ct,Ve.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){let Nt=W.isArrayCamera?_e:jt;if(!R.frustumCulled||R.intersectsFrustum(Nt)){let Tt=X.update(R),Pt=R.material;if(it&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ve.copy(R.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Ve.copy(Tt.boundingSphere.center)),Ve.applyMatrix4(R.matrixWorld).applyMatrix4(Jt)),Array.isArray(Pt)){let zt=Tt.groups;for(let Yt=0,de=zt.length;Yt<de;Yt++){let Ft=zt[Yt],le=Pt[Ft.materialIndex];le&&le.visible&&T.push(R,Tt,le,ct,Ve.z,Ft,W)}}else Pt.visible&&T.push(R,Tt,Pt,ct,Ve.z,null,W)}}}let St=R.children;for(let Nt=0,Tt=St.length;Nt<Tt;Nt++)Ge(St[Nt],W,ct,it)}function De(R,W,ct,it){let{opaque:at,transmissive:St,transparent:Nt}=R;w.setupLightsView(ct),ce===!0&&q.setGlobalState(b.clippingPlanes,ct),it&&yt.viewport(mt.copy(it)),at.length>0&&an(at,W,ct),St.length>0&&an(St,W,ct),Nt.length>0&&an(Nt,W,ct),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Mi(R,W,ct,it){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[it.id]===void 0){let Ft=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[it.id]=new Ke(1,1,{generateMipmaps:!0,type:Ft?Gn:Zn,minFilter:gi,samples:Math.max(4,te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let St=w.state.transmissionRenderTarget[it.id],Nt=it.viewport||mt;St.setSize(Nt.z*b.transmissionResolutionScale,Nt.w*b.transmissionResolutionScale);let Tt=b.getRenderTarget(),Pt=b.getActiveCubeFace(),zt=b.getActiveMipmapLevel();b.setRenderTarget(St),b.getClearColor(ut),_t=b.getClearAlpha(),_t<1&&b.setClearColor(16777215,.5),b.clear(),en&&xt.render(ct);let Yt=b.toneMapping;b.toneMapping=mi;let de=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),w.setupLightsView(it),ce===!0&&q.setGlobalState(b.clippingPlanes,it),an(R,ct,it),Wt.updateMultisampleRenderTarget(St),Wt.updateRenderTargetMipmap(St),be.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let le=0,Je=W.length;le<Je;le++){let Ne=W[le],{object:Ie,geometry:Cn,material:Ut,group:On}=Ne;if(Ut.side===hn&&Ie.layers.test(it.layers)){let we=Ut.side;Ut.side=gn,Ut.needsUpdate=!0,rs(Ie,ct,it,Cn,Ut,On),Ut.side=we,Ut.needsUpdate=!0,Ft=!0}}Ft===!0&&(Wt.updateMultisampleRenderTarget(St),Wt.updateRenderTargetMipmap(St))}b.setRenderTarget(Tt,Pt,zt),b.setClearColor(ut,_t),de!==void 0&&(it.viewport=de),b.toneMapping=Yt}function an(R,W,ct){let it=W.isScene===!0?W.overrideMaterial:null;for(let at=0,St=R.length;at<St;at++){let Nt=R[at],{object:Tt,geometry:Pt,group:zt}=Nt,Yt=Nt.material;Yt.allowOverride===!0&&it!==null&&(Yt=it),Tt.layers.test(ct.layers)&&rs(Tt,W,ct,Pt,Yt,zt)}}function rs(R,W,ct,it,at,St){P!==null&&at.isNodeMaterial&&P.setObject(R,at),R.onBeforeRender(b,W,ct,it,at,St),R.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),at.onBeforeRender(b,W,ct,it,R,St),at.transparent===!0&&at.side===hn&&at.forceSinglePass===!1?(at.side=gn,at.needsUpdate=!0,b.renderBufferDirect(ct,W,it,at,R,St),at.side=zs,at.needsUpdate=!0,b.renderBufferDirect(ct,W,it,at,R,St),at.side=hn):b.renderBufferDirect(ct,W,it,at,R,St),R.onAfterRender(b,W,ct,it,at,St)}function ci(R){let W=0;for(let ct of R)ct.texture!==null&&W++;return W}function Hi(R,W,ct){W.isScene!==!0&&(W=ke);let it=Bt.get(R),at=w.state.lights,St=w.state.shadowsArray,Nt=at.state.version,Tt=V.getParameters(R,at.state,St,W,ct,w.state.lightProbeGridArray),Pt=V.getProgramCacheKey(Tt),zt=it.programs;it.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,it.fog=W.fog;let Yt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;it.envMap=N.get(R.envMap||it.environment,Yt),it.envMapRotation=it.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,zt===void 0&&(R.addEventListener("dispose",Ct),zt=new Map,it.programs=zt,it.programVariants=new Map);let de=zt.get(Pt);if(de!==void 0){if(it.currentProgram===de&&it.lightsStateVersion===Nt)return Ph(R,Tt),de}else Tt.uniforms=V.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,ct,Tt),R.onBeforeCompile(Tt,b),de=V.acquireProgram(Tt,Pt),zt.set(Pt,de),it.uniforms=Tt.uniforms;let Ft=it.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ft.clippingPlanes=q.uniform),Ph(R,Tt),it.needsLights=g0(R),it.lightsStateVersion=Nt,it.needsLights&&(Ft.ambientLightColor.value=at.state.ambient,Ft.sunLights.value=at.state.sun,Ft.sunLightShadows.value=at.state.sunShadow,Ft.directionalLights.value=at.state.directional,Ft.directionalLightShadows.value=at.state.directionalShadow,Ft.spotLights.value=at.state.spot,Ft.spotLightShadows.value=at.state.spotShadow,Ft.rectAreaLights.value=at.state.rectArea,Ft.ltc_1.value=at.state.rectAreaLTC1,Ft.ltc_2.value=at.state.rectAreaLTC2,Ft.pointLights.value=at.state.point,Ft.pointLightShadows.value=at.state.pointShadow,Ft.hemisphereLights.value=at.state.hemi,Ft.sunShadowMatrix.value=at.state.sunShadowMatrix,Ft.sunShadowCascade.value=at.state.sunShadowCascade,Ft.directionalShadowMatrix.value=at.state.directionalShadowMatrix,Ft.spotLightMatrix.value=at.state.spotLightMatrix,Ft.spotLightMap.value=at.state.spotLightMap,Ft.pointShadowMatrix.value=at.state.pointShadowMatrix),it.numLightProbeGrids=ci(w.state.lightProbeGridArray),it.currentProgram=de,it.uniformsList=null,de}function Aa(R,W,ct,it,at){let St=Bt.get(R),Nt=St.currentProgram.id+","+it+","+at,Tt=St.programVariants.get(Nt);return Tt===void 0?(Tt=Hi(R,W,ct),St.programVariants.set(Nt,Tt)):(St.currentProgram=Tt,St.uniformsList=null,St.outputColorSpace=it,St.toneMapping=at),Tt}function Wo(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=na.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Ph(R,W){let ct=Bt.get(R);ct.outputColorSpace=W.outputColorSpace,ct.batching=W.batching,ct.batchingColor=W.batchingColor,ct.instancing=W.instancing,ct.instancingColor=W.instancingColor,ct.instancingMorph=W.instancingMorph,ct.skinning=W.skinning,ct.morphTargets=W.morphTargets,ct.morphNormals=W.morphNormals,ct.morphColors=W.morphColors,ct.morphTargetsCount=W.morphTargetsCount,ct.numClippingPlanes=W.numClippingPlanes,ct.numIntersection=W.numClipIntersection,ct.vertexAlphas=W.vertexAlphas,ct.vertexTangents=W.vertexTangents,ct.toneMapping=W.toneMapping}function Ra(R,W,ct,it,at){W.isScene!==!0&&(W=ke),Wt.resetTextureUnits();let St=W.fog,Nt=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?W.environment:null,Tt=K===null?b.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:pe.workingColorSpace,Pt=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,zt=N.get(it.envMap||Nt,Pt),Yt=it.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,de=!!ct.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Ft=!!ct.morphAttributes.position,le=!!ct.morphAttributes.normal,Je=!!ct.morphAttributes.color,Ne=mi;it.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ne=b.toneMapping);let Ie=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Cn=Ie!==void 0?Ie.length:0,Ut=Bt.get(it),On=w.state.lights;if(ce===!0&&(je===!0||R!==rt)){let Oe=R===rt&&it.id===H;q.setState(it,R,Oe)}let we=!1,Qs=!1;it.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==On.state.version||at.isBatchedMesh&&Ut.batching===!1||!at.isBatchedMesh&&Ut.batching===!0||at.isBatchedMesh&&Ut.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&Ut.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&Ut.instancing===!1||!at.isInstancedMesh&&Ut.instancing===!0||at.isSkinnedMesh&&Ut.skinning===!1||!at.isSkinnedMesh&&Ut.skinning===!0||at.isInstancedMesh&&Ut.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Ut.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Ut.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Ut.instancingMorph===!1&&at.morphTexture!==null||Ut.envMap!==zt||it.fog===!0&&Ut.fog!==St||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==q.numPlanes||Ut.numIntersection!==q.numIntersection)||Ut.vertexAlphas!==Yt||Ut.vertexTangents!==de||Ut.morphTargets!==Ft||Ut.morphNormals!==le||Ut.morphColors!==Je||Ut.morphTargetsCount!==Cn||Ut.numLightProbeGrids!==ci(w.state.lightProbeGridArray)?we=!0:(Ut.outputColorSpace!==Tt||Ut.toneMapping!==Ne)&&(Qs=!0):(we=!0,Ut.__version=it.version);let Pn=Ut.currentProgram;(we===!0||Qs===!0)&&(Pn=Qs===!0?Aa(it,W,at,Tt,Ne):Hi(it,W,at),P&&it.isNodeMaterial&&P.onUpdateProgram(it,Pn,Ut));let Xo=!1,As=!1,tr=!1,Me=Pn.getUniforms(),pn=Ut.uniforms;if(yt.useProgram(Pn.program)&&(Xo=!0,As=!0,tr=!0),it.id!==H&&(H=it.id,As=!0),Xo||rt!==R){yt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Me.setValue(Y,"projectionMatrix",R.projectionMatrix),Me.setValue(Y,"viewMatrix",R.matrixWorldInverse);let on=Me.map.cameraPosition;on!==void 0&&on.setValue(Y,bn.setFromMatrixPosition(R.matrixWorld)),te.logarithmicDepthBuffer&&Me.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Me.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),rt!==R&&(rt=R,As=!0,tr=!0)}if(Ut.needsLights&&(On.state.sunShadowMap.length>0&&Me.setValue(Y,"sunShadowMap",On.state.sunShadowMap,Wt),On.state.directionalShadowMap.length>0&&Me.setValue(Y,"directionalShadowMap",On.state.directionalShadowMap,Wt),On.state.spotShadowMap.length>0&&Me.setValue(Y,"spotShadowMap",On.state.spotShadowMap,Wt),On.state.pointShadowMap.length>0&&Me.setValue(Y,"pointShadowMap",On.state.pointShadowMap,Wt)),at.isSkinnedMesh){Me.setOptional(Y,at,"bindMatrix"),Me.setOptional(Y,at,"bindMatrixInverse");let Oe=at.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Me.setValue(Y,"boneTexture",Oe.boneTexture,Wt))}at.isBatchedMesh&&(Me.setOptional(Y,at,"batchingTexture"),Me.setValue(Y,"batchingTexture",at._matricesTexture,Wt),Me.setOptional(Y,at,"batchingIdTexture"),Me.setValue(Y,"batchingIdTexture",at._indirectTexture,Wt),Me.setOptional(Y,at,"batchingColorTexture"),at._colorsTexture!==null&&Me.setValue(Y,"batchingColorTexture",at._colorsTexture,Wt));let wi=ct.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&U.update(at,ct,Pn),(As||Ut.receiveShadow!==at.receiveShadow)&&(Ut.receiveShadow=at.receiveShadow,Me.setValue(Y,"receiveShadow",at.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&W.environment!==null&&(pn.envMapIntensity.value=W.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=ay()),As){if(Me.setValue(Y,"toneMappingExposure",b.toneMappingExposure),Ut.needsLights&&Ih(pn,tr),St&&it.fog===!0&&lt.refreshFogUniforms(pn,St),lt.refreshMaterialUniforms(pn,it,Mt,kt,w.state.transmissionRenderTarget[R.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Oe=E,on=0;for(let Vi of w.state.lightProbeGridArray)Vi.texture!==null&&(Oe.textures[on]=Vi.texture,Oe.min[on]=Vi.boundingBox.min,Oe.max[on]=Vi.boundingBox.max,Oe.resolution[on]=Vi.resolution,Oe.intensity[on]=Vi.intensity,on++);for(let Vi in Oe)Oe[Vi].length=on;pn.probesSH.value=Oe.textures,pn.probesMin.value=Oe.min,pn.probesMax.value=Oe.max,pn.probesResolution.value=Oe.resolution,pn.probesIntensity.value=Oe.intensity}na.upload(Y,Wo(Ut),pn,Wt)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(na.upload(Y,Wo(Ut),pn,Wt),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Me.setValue(Y,"center",at.center),Me.setValue(Y,"modelViewMatrix",at.modelViewMatrix),Me.setValue(Y,"normalMatrix",at.normalMatrix),Me.setValue(Y,"modelMatrix",at.matrixWorld),it.uniformsGroups!==void 0){let Oe=it.uniformsGroups;for(let on=0,Vi=Oe.length;on<Vi;on++){let Yf=Oe[on];nt.update(Yf,Pn),nt.bind(Yf,Pn)}}return Pn}function Ih(R,W){R.ambientLightColor.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function g0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(R,W,ct){let it=Bt.get(R);it.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),Bt.get(R.texture).__webglTexture=W,Bt.get(R.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:ct,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let ct=Bt.get(R);ct.__webglFramebuffer=W,ct.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,ct=0){K=R,B=W,L=ct;let it=null,at=!1,St=!1;if(R){let Tt=Bt.get(R);if(Tt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(Y.FRAMEBUFFER,Tt.__webglFramebuffer),mt.copy(R.viewport),vt.copy(R.scissor),wt=R.scissorTest,yt.viewport(mt),yt.scissor(vt),yt.setScissorTest(wt),H=-1;return}else if(Tt.__webglFramebuffer===void 0)Wt.setupRenderTarget(R);else if(Tt.__hasExternalTextures)Wt.rebindTextures(R,Bt.get(R.texture).__webglTexture,Bt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Yt=R.depthTexture;if(Tt.__boundDepthTexture!==Yt){if(Yt!==null&&Bt.has(Yt)&&(R.width!==Yt.image.width||R.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(R)}}let Pt=R.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(St=!0);let zt=Bt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(zt[W])?it=zt[W][ct]:it=zt[W],at=!0):R.samples>0&&Wt.useMultisampledRTT(R)===!1?it=Bt.get(R).__webglMultisampledFramebuffer:Array.isArray(zt)?it=zt[ct]:it=zt,mt.copy(R.viewport),vt.copy(R.scissor),wt=R.scissorTest}else mt.copy(Ot).multiplyScalar(Mt).round(),vt.copy(ae).multiplyScalar(Mt).round(),wt=Ae;if(ct!==0&&(it=I),yt.bindFramebuffer(Y.FRAMEBUFFER,it)&&yt.drawBuffers(R,it),yt.viewport(mt),yt.scissor(vt),yt.setScissorTest(wt),at){let Tt=Bt.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+W,Tt.__webglTexture,ct)}else if(St){let Tt=W;for(let Pt=0;Pt<R.textures.length;Pt++){let zt=Bt.get(R.textures[Pt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Pt,zt.__webglTexture,ct,Tt)}}else if(R!==null&&ct!==0){let Tt=Bt.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Tt.__webglTexture,ct)}H=-1};function $f(R){let W=Bt.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=te.textureFormatReadable(R.format),W.__typeReadable=te.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,ct,it,at,St,Nt,Tt=0){if(!(R&&R.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let zt=yt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);yt.bindFramebuffer(Y.READ_FRAMEBUFFER,Pt);try{let Yt=R.textures[Tt],de=Yt.format,Ft=Yt.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Tt);let le=$f(Yt);if(le.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-it&&ct>=0&&ct<=R.height-at&&Y.readPixels(W,ct,it,at,k.convert(de),k.convert(Ft),St)}finally{yt.bindFramebuffer(Y.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(R,W,ct,it,at,St,Nt,Tt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(W>=0&&W<=R.width-it&&ct>=0&&ct<=R.height-at){let zt=yt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);yt.bindFramebuffer(Y.READ_FRAMEBUFFER,Pt);let Yt=R.textures[Tt],de=Yt.format,Ft=Yt.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Tt);let le=$f(Yt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Je),Y.bufferData(Y.PIXEL_PACK_BUFFER,St.byteLength,Y.STREAM_READ),Y.readPixels(W,ct,it,at,k.convert(de),k.convert(Ft),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(Y.READ_FRAMEBUFFER,zt);let Ne=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await hp(Y,Ne,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Je),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,St),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Je),Y.deleteSync(Ne),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,ct=0){let it=Math.pow(2,-ct),at=Math.floor(R.image.width*it),St=Math.floor(R.image.height*it),Nt=W!==null?W.x:0,Tt=W!==null?W.y:0;Wt.setTexture2D(R,0),yt.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ct,0,0,Nt,Tt,at,St),yt.unbindTexture()},this.copyTextureToTexture=function(R,W,ct=null,it=null,at=0,St=0){let Nt,Tt,Pt,zt,Yt,de,Ft,le,Je,Ne=R.isCompressedTexture?R.mipmaps[St]:R.image;if(ct!==null)Nt=ct.max.x-ct.min.x,Tt=ct.max.y-ct.min.y,Pt=ct.isBox3?ct.max.z-ct.min.z:1,zt=ct.min.x,Yt=ct.min.y,de=ct.isBox3?ct.min.z:0;else{let Me=Math.pow(2,-at);Nt=Math.floor(R.width*Me),Tt=Math.floor(R.height*Me),R.isDataArrayTexture?Pt=Ne.depth:R.isData3DTexture?Pt=Math.floor(Ne.depth*Me):Pt=1,zt=0,Yt=0,de=0}it!==null?(Ft=it.x,le=it.y,Je=it.z):(Ft=0,le=0,Je=0);let Ie=k.convert(W.format),Cn=k.convert(W.type),Ut;W.isData3DTexture?(Wt.setTexture3D(W,0),Ut=Y.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Wt.setTexture2DArray(W,0),Ut=Y.TEXTURE_2D_ARRAY):(Wt.setTexture2D(W,0),Ut=Y.TEXTURE_2D),yt.activeTexture(Y.TEXTURE0),yt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,W.flipY),yt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),yt.pixelStorei(Y.UNPACK_ALIGNMENT,W.unpackAlignment);let On=yt.getParameter(Y.UNPACK_ROW_LENGTH),we=yt.getParameter(Y.UNPACK_IMAGE_HEIGHT),Qs=yt.getParameter(Y.UNPACK_SKIP_PIXELS),Pn=yt.getParameter(Y.UNPACK_SKIP_ROWS),Xo=yt.getParameter(Y.UNPACK_SKIP_IMAGES);yt.pixelStorei(Y.UNPACK_ROW_LENGTH,Ne.width),yt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ne.height),yt.pixelStorei(Y.UNPACK_SKIP_PIXELS,zt),yt.pixelStorei(Y.UNPACK_SKIP_ROWS,Yt),yt.pixelStorei(Y.UNPACK_SKIP_IMAGES,de);let As=R.isDataArrayTexture||R.isData3DTexture,tr=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Me=Bt.get(R),pn=Bt.get(W),wi=Bt.get(Me.__renderTarget),Oe=Bt.get(pn.__renderTarget);yt.bindFramebuffer(Y.READ_FRAMEBUFFER,wi.__webglFramebuffer),yt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let on=0;on<Pt;on++)As&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Bt.get(R).__webglTexture,at,de+on),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Bt.get(W).__webglTexture,St,Je+on)),Y.blitFramebuffer(zt,Yt,zt+Nt,Yt+Tt,Ft,le,Ft+Nt,le+Tt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);yt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),yt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(at!==0||R.isRenderTargetTexture||Bt.has(R)){let Me=Bt.get(R),pn=Bt.get(W);yt.bindFramebuffer(Y.READ_FRAMEBUFFER,O),yt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,z);for(let wi=0;wi<Pt;wi++)As?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Me.__webglTexture,at,de+wi):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Me.__webglTexture,at),tr?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,pn.__webglTexture,St,Je+wi):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,pn.__webglTexture,St),at!==0?Y.blitFramebuffer(zt,Yt,zt+Nt,Yt+Tt,Ft,le,Ft+Nt,le+Tt,Y.COLOR_BUFFER_BIT,Y.NEAREST):tr?Y.copyTexSubImage3D(Ut,St,Ft,le,Je+wi,zt,Yt,Nt,Tt):Y.copyTexSubImage2D(Ut,St,Ft,le,zt,Yt,Nt,Tt);yt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),yt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else tr?R.isDataTexture||R.isData3DTexture?Y.texSubImage3D(Ut,St,Ft,le,Je,Nt,Tt,Pt,Ie,Cn,Ne.data):W.isCompressedArrayTexture?Y.compressedTexSubImage3D(Ut,St,Ft,le,Je,Ne.width,Ne.height,Pt,Ie,Ne.data):Y.texSubImage3D(Ut,St,Ft,le,Je,Nt,Tt,Pt,Ie,Cn,Ne):R.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,St,Ft,le,Nt,Tt,Ie,Cn,Ne.data):R.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,St,Ft,le,Ne.width,Ne.height,Ie,Ne.data):Y.texSubImage2D(Y.TEXTURE_2D,St,Ft,le,Nt,Tt,Ie,Cn,Ne);yt.pixelStorei(Y.UNPACK_ROW_LENGTH,On),yt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,we),yt.pixelStorei(Y.UNPACK_SKIP_PIXELS,Qs),yt.pixelStorei(Y.UNPACK_SKIP_ROWS,Pn),yt.pixelStorei(Y.UNPACK_SKIP_IMAGES,Xo),St===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&Y.generateMipmap(Ut),yt.unbindTexture()},this.initRenderTarget=function(R){Bt.get(R).__webglFramebuffer===void 0&&Wt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Wt.setTextureCube(R,0):R.isData3DTexture?Wt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Wt.setTexture2DArray(R,0):Wt.setTexture2D(R,0),yt.unbindTexture()},this.resetState=function(){B=0,L=0,K=null,yt.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}});function cf(i){let t=hy.exec(String(i||""));if(!t)return null;let e=t.slice(1).map((s,r)=>r>4&&r<9?s:+s),n=e.slice(9);return n.some(s=>s<2||s>10)||n.reduce((s,r)=>s+r,0)>24?null:{body:e[0],pods:e[1],tail:e[2],pattern:e[3],num:e[4],a:e[5],b:e[6],c:e[7],glow:e[8],speed:n[0],accel:n[1],handling:n[2],shield:n[3]}}function pr(i,t){let e=cf(i);return e&&{id:"custom",custom:e,code:i,name:t||"Your ship",from:"Built by you",speed:e.speed/10,accel:e.accel/10,handling:e.handling/10,shield:e.shield/10,c:["#"+e.a,"#"+e.b,"#"+e.c],glow:"#"+e.glow}}function jp(i){let t=fy.exec(String(i||""));if(!t)return null;let e=t[1].slice(1).split(".").map(Number);if(e.some((s,r)=>s>=Kp[r][2]))return null;let n={a:t[2],b:t[3]};return Kp.forEach(([s],r)=>{n[s]=e[r]}),n}function bo(i,t=96,e=""){let n=jp(i)||jp(uy),s="pv"+ ++dy,r="#"+lf[n.skin],a=th(lf[n.skin],.84),o=th(lf[n.skin],.62),l="#"+Jp[n.hairc],c=th(Jp[n.hairc],.75),h="#"+n.a,f="#"+n.b,u=th(n.a,.8),m="#17130f",d=[["#e9b48a","#c96f45","#8d3f25"],["#2a1114","#a33a1c","#ff8a2a"],["#9fcbe6","#4f86ba","#e9f4fb"],["#1b1f3a","#3c3f86","#f0e0c8"],["#f0d24a","#d99a1e","#b8641a"],["#0f3d33","#1f8a4c","#b8f03a"]][n.bg],_=`<rect width="200" height="200" fill="${d[0]}"/><circle cx="150" cy="58" r="44" fill="${d[2]}" opacity=".85"/><path d="M0 128l34-26 26 14 40-38 30 34 24-14 46 36v66H0z" fill="${d[1]}"/>`,x=`<path d="M22 200c2-34 26-48 56-52h44c30 4 54 18 56 52z" fill="${h}"/><path d="M122 148c30 4 54 18 56 52h-34c2-22-6-40-22-52z" fill="${u}"/>`+["",`<path d="M60 151l22 49h-20L44 158zM140 151l-22 49h20l18-42z" fill="${f}"/>`,`<path d="M34 172h132v14H27z" fill="${f}"/>`,`<path d="M100 150v50H22c2-34 26-48 56-52z" fill="${f}"/>`][n.suit],g=`<path d="M82 122h36v26a18 14 0 0 1-36 0z" fill="${a}"/><path d="M72 146c6 14 50 14 56 0l6 8c-8 20-60 20-68 0z" fill="${f}"/>`,M=`<ellipse cx="59" cy="92" rx="8" ry="12" fill="${a}"/><ellipse cx="141" cy="92" rx="8" ry="12" fill="${a}"/><path d="M60 78c0-28 16-44 40-44s40 16 40 44c0 38-16 58-40 58S60 116 60 78z" fill="${r}"/><path d="M118 38c14 6 22 20 22 40 0 38-16 58-40 58 20-10 30-34 30-60 0-14-4-28-12-38z" fill="${a}"/><path d="M100 84v16h8" fill="none" stroke="${o}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,C=(P,I)=>[`<circle cx="${P}" cy="82" r="5.5" fill="${m}"/>`,`<ellipse cx="${P}" cy="82" rx="9" ry="7.5" fill="#fff"/><circle cx="${P+1}" cy="82" r="4.5" fill="${m}"/>`,`<path d="M${P-9} 81h18a9 7 0 0 1-18 0z" fill="#fff"/><circle cx="${P+1}" cy="83.5" r="3.8" fill="${m}"/><path d="M${P-10} 80h20" stroke="${m}" stroke-width="4" stroke-linecap="round"/>`,`<path d="M${P-8} 84q8-9 16 0" fill="none" stroke="${m}" stroke-width="5" stroke-linecap="round"/>`,`<ellipse cx="${P}" cy="82" rx="9" ry="7.5" fill="#fff"/><circle cx="${P+1}" cy="82" r="4.5" fill="${m}"/><path d="M${P-9} ${I?78:73}L${P+9} ${I?73:78}" stroke="${m}" stroke-width="0"/><path d="M${P+(I?9:-9)} 77l${I?6:-6}-5" stroke="${m}" stroke-width="4" stroke-linecap="round"/>`][n.eyes],E=n.eyes===3?"":`<path d="M72 ${n.eyes===2?72:67}q9-5 18 0M110 ${n.eyes===2?72:67}q9-5 18 0" fill="none" stroke="${n.hair?c:o}" stroke-width="5" stroke-linecap="round"/>`,T=[`<path d="M88 114q12 9 24 0" fill="none" stroke="${m}" stroke-width="4.5" stroke-linecap="round"/>`,`<path d="M85 111h30c-2 13-28 13-30 0z" fill="${m}"/><path d="M88 111h24v4H88z" fill="#fff"/>`,`<path d="M88 115h24" stroke="${m}" stroke-width="4.5" stroke-linecap="round"/>`,`<path d="M88 114q14 6 25-4" fill="none" stroke="${m}" stroke-width="4.5" stroke-linecap="round"/>`,`<path d="M90 117q10-8 20 0" fill="none" stroke="${m}" stroke-width="4.5" stroke-linecap="round"/>`][n.mouth],w=["",`<path d="M82 107q9-7 18-2 9-5 18 2-9 3-18 1-9 2-18-1z" fill="${l}"/>`,`<path d="M61 88c2 34 18 50 39 50s37-16 39-50c-5 12-9 16-15 17-8-5-40-5-48 0-6-1-10-5-15-17zm27 25q12 8 24 0 2 10-12 10t-12-10z" fill="${l}"/>`,`<path d="M90 124h20l-4 14q-6 5-12 0z" fill="${l}"/>`][n.beard],p=["",`<path d="M57 80c-3-34 18-52 45-52 26 0 45 18 41 52-4-14-9-22-16-26-20 6-42 2-56-2-7 6-12 16-14 28z" fill="${l}"/>`,`<path d="M56 74c-2-30 16-46 44-46 16 0 26 4 34 12 8 8 10 20 9 34-6-16-10-22-18-28-24 14-50 12-69 28z" fill="${l}"/>`,`<path d="M88 12h24l4 34H84z" fill="${l}"/><path d="M60 72c2-12 8-24 16-30l4 6c-8 6-14 14-20 24zm80 0c-2-12-8-24-16-30l-4 6c8 6 14 14 20 24z" fill="${c}"/>`,`<path d="M50 132c-8-60-2-106 50-106s58 46 50 106c-4 6-14 6-18 2 6-22 6-46 0-72-22 6-42 4-62-4-8 24-8 50-2 76-4 4-14 4-18-2z" fill="${l}"/>`,`<g fill="${l}"><circle cx="64" cy="54" r="17"/><circle cx="82" cy="38" r="18"/><circle cx="104" cy="34" r="18"/><circle cx="124" cy="42" r="18"/><circle cx="138" cy="58" r="16"/><circle cx="56" cy="72" r="13"/><circle cx="144" cy="74" r="13"/></g>`,`<path d="M57 78c-3-34 18-50 43-50s46 16 43 50c-6-14-10-20-16-24H73c-6 4-10 10-16 24z" fill="${l}"/><circle cx="100" cy="18" r="15" fill="${c}"/>`,`<path d="M58 70l4-26 10 6 4-20 14 12 10-22 10 22 14-12 4 20 10-6 4 26c-8-12-16-16-24-18-12 4-24 4-36 0-8 2-16 6-24 18z" fill="${l}"/>`,`<path d="M60 66c4-22 20-32 40-32s36 10 40 32c-10-12-20-16-40-16s-30 4-40 16z" fill="${l}" opacity=".75"/>`][n.hair],y=["",`<g fill="none" stroke="${m}" stroke-width="4"><circle cx="81" cy="83" r="13" fill="#fff" fill-opacity=".25"/><circle cx="119" cy="83" r="13" fill="#fff" fill-opacity=".25"/><path d="M94 82q6-5 12 0"/></g>`,`<path d="M66 74h68v10c0 9-8 13-16 13-10 0-12-9-18-9s-8 9-18 9c-8 0-16-4-16-13z" fill="${m}"/><path d="M73 79h14l-6 9q-7-1-8-9z" fill="#fff" opacity=".35"/>`,`<path d="M124 66l-8 34" stroke="${o}" stroke-width="4.5" stroke-linecap="round"/><path d="M117 74l8 3M114 84l8 3M112 93l8 3" stroke="${o}" stroke-width="3" stroke-linecap="round"/>`,`<g fill="${o}"><circle cx="74" cy="98" r="2.5"/><circle cx="82" cy="101" r="2.5"/><circle cx="78" cy="105" r="2.5"/><circle cx="126" cy="98" r="2.5"/><circle cx="118" cy="101" r="2.5"/><circle cx="122" cy="105" r="2.5"/></g>`,`<path d="M62 92c-8 14 2 26 22 26" fill="none" stroke="${m}" stroke-width="4"/><circle cx="58" cy="90" r="10" fill="${f}"/><rect x="82" y="113" width="12" height="9" rx="4" fill="${m}"/>`][n.extra],S=["",`<path d="M52 72c0-34 20-52 48-52s48 18 48 52l-10 4c-22-8-54-8-76 0z" fill="${h}"/><path d="M100 20c28 0 48 18 48 52l-10 4c-6-2-12-4-18-5 2-22-6-42-20-51z" fill="${u}"/><rect x="66" y="42" width="30" height="20" rx="9" fill="${f}"/><rect x="104" y="42" width="30" height="20" rx="9" fill="${f}"/><path d="M50 60h100v9H50z" fill="${m}" opacity=".55"/>`,`<path d="M46 96c-2-48 20-78 54-78s56 30 54 78c0 10-4 22-8 28l-14 4c6-16 8-34 6-52-24-8-52-8-76 0-2 18 0 36 6 52l-14-4c-4-6-8-18-8-28z" fill="${h}"/><path d="M92 18h16v52H92z" fill="${f}"/><path d="M60 76c24-8 56-8 80 0v7c-24-8-56-8-80 0z" fill="${m}"/>`,`<path d="M44 92c0-46 22-76 56-76s56 30 56 76c0 32-20 56-56 56S44 124 44 92z" fill="${h}"/><path d="M100 16c34 0 56 30 56 76 0 32-20 56-56 56 26-10 38-32 38-60 0-32-14-60-38-72z" fill="${u}"/><path d="M54 78c10-16 82-16 92 0 3 22-4 34-14 38-18 6-46 6-64 0-10-4-17-16-14-38z" fill="${m}"/><path d="M62 82c8-9 26-12 38-12L78 112c-12-3-18-14-16-30z" fill="${f}" opacity=".8"/><path d="M84 128h32v6H84z" fill="${f}"/>`,`<circle cx="100" cy="86" r="66" fill="#dff1f7" opacity=".2"/><circle cx="100" cy="86" r="66" fill="none" stroke="#eef7fa" stroke-width="5"/><path d="M56 62c6-16 18-26 32-30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/><path d="M62 144h76l6 12H56z" fill="${h}"/>`][n.helmet],b=n.helmet===3,A=n.helmet===1||n.helmet===2;return`<svg viewBox="0 0 200 200" width="${t}" height="${t}" role="img" aria-label="${e?e.replace(/[&<>"]/g,""):"Pilot portrait"}"><clipPath id="${s}"><rect width="200" height="200" rx="0"/></clipPath><g clip-path="url(#${s})">${_}${n.hair===4&&!b,""}${x}${g}${b?S:`${A&&n.hair===4?p:""}${M}${w}${C(81,0)}${C(119,1)}${E}${T}${A?"":p}${y}${S}`}</g></svg>`}var hy,lf,Jp,Kp,uy,fy,th,dy,eh,Mo=as(()=>{hy=/^1\.([0-3])\.([0-4])\.([0-5])\.([0-6])\.(\d{1,2})\.([0-9a-f]{6})\.([0-9a-f]{6})\.([0-9a-f]{6})\.([0-9a-f]{6})\.(\d{1,2})\.(\d{1,2})\.(\d{1,2})\.(\d{1,2})$/;lf=["f7d7bf","eec09c","d9a077","b97b50","8f5a37","63402a","9fd8c4","a9a4e0"],Jp=["1b1614","4a2f20","8a5a33","d9a94e","b8492a","b9bcc4","ff5f9e","2ec4d6"],Kp=[["skin","Skin",8],["hair","Hair",9],["hairc","Hair colour",8],["eyes","Eyes",5],["mouth","Mouth",5],["beard","Facial hair",4],["extra","Extra",6],["helmet","Headgear",5],["suit","Suit",4],["bg","Backdrop",6]],uy="1.1.1.1.0.0.0.0.0.0.0.ff4a1c.17181c",fy=/^1((?:\.\d{1,2}){10})\.([0-9a-f]{6})\.([0-9a-f]{6})$/;th=(i,t)=>"#"+[0,2,4].map(e=>Math.round(Math.max(0,Math.min(255,parseInt(i.slice(e,e+2),16)*t))).toString(16).padStart(2,"0")).join(""),dy=0;eh=i=>{let t=Math.floor(Math.sqrt(Math.max(0,i)/120))+1;return{level:t,from:120*(t-1)**2,to:120*t*t}}});function my(i,t,e){let n=[],s=i.length,r=i.def.rocks===void 0?1:i.def.rocks;for(let a of t){let o=a.b-a.a;for(let l of o>560?[.42,.6]:[.5]){let c=a.a+o*l;n.push({s:c,x:a.mid(c)+(e()<.5?-1:1)*3.4,r:1.7+e()*.5})}}for(let a=330;a<s-300&&r;a+=(85+e()*105)/Math.max(.25,r)){if(Math.abs(i.scalar(i.k,a))>.003||t.some(h=>a>h.a-60&&a<h.b+60)||i.nearJump(a,40,130))continue;let o=i.scalar(i.w,a),l=e()<.5?-1:1,c=1.6+e()*1.6;n.push({s:a,x:l*(o-c-e()*o*.55),r:c})}for(let a of i.hops){let o=a.s+34,l=i.scalar(i.w,o),c=e()<.5?-1:1;for(let h=-l+2.4;h<l-1;h+=5.2)h*c<l-9&&n.push({s:o+(e()-.5)*5,x:h,r:1.9+e()*.5})}return n.map((a,o)=>({...a,id:o}))}function nh(i,t,e,n={}){if(i.bomb){if(t>=oa)return null;let a=Math.max(0,t)/oa;return n.x=i.x+i.side*34*(1-a),n.h=95*(1-a**1.5)+i.r*.4,n}if(t>=wo)return null;let s=Math.max(0,t);if(s<aa){let a=s/aa,o=16*(1-a*a);return n.x=i.side*(e+o),n.h=gy(o)+i.r*.5+1.6*Math.abs(Math.sin(a*9))*(1-a),n}let r=(s-aa)/(wo-aa);return n.x=i.side*e+(i.x-i.side*e)*(1-(1-r)**2),n.h=i.r*.4+3*Math.abs(Math.sin(r*Math.PI*2.5))*(1-r),n}var Un,la,Jn,So,Qp,Qt,xn,py,hf,gy,aa,wo,oa,Ws,To=as(()=>{Mo();Un=[{id:"cadet",name:"Cadet",v:100,a:40,ai:.9,note:"360 km/h. Forgiving rivals."},{id:"pro",name:"Pro",v:126,a:50,ai:.95,note:"450 km/h. Learn the airbrakes."},{id:"apex",name:"Apex",v:152,a:62,ai:.985,note:"550 km/h. Bring a controller."},{id:"cruise",name:"Cruise",v:62,a:28,ai:.84,note:"220 km/h. Relaxed, with time to think."}],la=[3,0,1,2],Jn=[{id:"kestrel",glow:"#ff7a3a",name:"Kestrel",from:"Lisbon Yard",speed:.55,accel:.6,handling:.7,shield:.55,c:["#f2efe8","#ff4a1c","#17181c"]},{id:"oortworks",glow:"#ffd23a",name:"Oortworks",from:"Tromso Yard",speed:.95,accel:.4,handling:.35,shield:.5,c:["#1d2a6b","#f7c81e","#e9ecf5"]},{id:"mamba",glow:"#a8ff4a",name:"Mamba Nine",from:"Nairobi Yard",speed:.45,accel:.95,handling:.9,shield:.25,c:["#0f3d33","#b8f03a","#0b1413"]},{id:"taiga",glow:"#ff5a78",name:"Taiga Heavy",from:"Harbin Yard",speed:.7,accel:.35,handling:.4,shield:1,c:["#c01f3c","#ffe9dc","#2a0d14"]}],So={turbo:{name:"Turbo",ico:"M4 20 14 4v9h8L12 29v-9z"},lance:{name:"Lance",ico:"M15 2l5 8v11l5 6H5l5-6V10z"},mines:{name:"Mines",ico:"M15 7a8 8 0 1 0 .01 0zM15 1v5M15 24v5M1 15h5M24 15h5M5 5l4 4M21 21l4 4M25 5l-4 4M9 21l-4 4"},shield:{name:"Shield",ico:"M15 2l11 4v9c0 7-5 11-11 14C9 26 4 22 4 15V6z"},wave:{name:"Gravity wave",ico:"M2 21c5 0 5-12 10-12s4 12 9 12 4-6 7-6M2 28h26"}},Qp=Object.keys(So),Qt=(i,t,e)=>i<t?t:i>e?e:i,xn=1.25,py={},hf=30;gy=i=>i<7?i*i*.085:4.2+42*((i-7)/22)**.85,aa=1.3,wo=2.8,oa=1.9;Ws=class{constructor(t,{cls:e=0,team:n=0,laps:s=3,trial:r=!1,assist:a=.45,rnd:o=Math.random,roster:l=null,pid:c=0,sim:h=0,ship:f="",rivals:u=7,couch:m=!1,falls:d=!0}={}){Object.assign(this,{track:t,cls:Un[e],clsIndex:e,laps:s,trial:r,assist:a,rnd:o}),this.time=0,this.state="grid",this.count=3.6,this.events=[],this.missiles=[],this.mines=[],this.waves=[],this.finished=[],this.online=!!l&&!m,this.pid=c,this.sim=h,this.inbox=[],this.outbox=[],this.seq=0;let _=l?l.length:r?1:1+u;this.ships=[];for(let x=0;x<_;x++){let g=l&&l[x],M=g?g.pid===c:x===_-1,C=g?g.team:M?n:(x+(x>=4?1:0)+n+1)%4,E=g?!g.pid:!M,T=E?null:pr(g?g.ship:f);this.ships.push({id:x,me:M,team:T||Jn[C],teamIndex:C,bot:E,pid:g?g.pid:0,own:g?m||M||E&&h===c:!0,human:!E&&(M||m),net:null,out:!1,name:M&&!m?"You":g&&g.pid?g.name:Jn[C].name+" "+(x<4?"A":"B"),dist:-14-x*9,x:x%2?5.5:-5.5,h:xn,vs:0,vx:0,vh:0,psi:0,steer:0,abL:0,abR:0,thrust:0,boostT:0,stun:0,shieldT:0,inv:0,wreckT:0,energy:100,item:null,lap:0,lapStart:0,laps:[],rank:x+1,finish:0,tds:0,slamT:0,slamBy:null,slid:0,shove:0,roll:0,pitch:0,scrape:0,air:0,spin:0,ai:{lane:(this.rnd()*2-1)*.5,skill:1.012-x*.012,fire:0,wob:this.rnd()*9},in:{thrust:0,steer:0,abL:0,abR:0}})}this.me=this.ships.find(x=>x.me),this.placePads(),this.broken=new Set,this.falls=d&&!r,this.fallT=5,this.fallN=0}placePads(){let t=this.track,e=t.length;this.boosts=[],this.pads=[];let n=7+(t.def.points?t.def.points.length*17+Math.abs(t.def.points[0].x):t.def.id.length*13),s=()=>(n=n*16807%2147483647,n/2147483647),r=o=>Math.abs(t.scalar(t.k,o))<.0022&&Math.abs(t.scalar(t.k,o+50))<.005;for(let o=240,l=0;o<e-230;o+=20){if(!r(o)||t.nearJump(o,30,100))continue;let c=t.scalar(t.w,o);if(l%2===0){let h=(s()*2-1)*(c-6);this.boosts.push({s:o,x:h}),this.boosts.push({s:o+26,x:Qt(h+(s()-.5)*5,-c+5,c-5)}),o+=150}else if(this.trial)o+=60;else{for(let h of[-.62,0,.62])this.pads.push({s:o,x:h*(c-2),off:0});o+=170}l++}this.pit=t.def.pit.map(o=>t.wrap(o));let a=(o,l)=>{let c=t.scalar(t.w,l),h=t.ext[o.side];return o.sg*(c+t.scalar(h.gap,l)+t.scalar(h.cw,l)/2)};this.cuts=t.splits.map(o=>({...o,mid:l=>a(o,l)}));for(let o of this.cuts)this.boosts.push({s:o.b-175,x:a(o,o.b-175)});this.rings=[];for(let o of t.jumps){let l=t.scalar(t.w,o.s);for(let c of[-.55,0,.55])this.boosts.push({s:o.s-30,x:c*l});this.rings.push({s:o.s+(o.drop?50:36),x:(s()*2-1)*(l-7),h:o.drop?17.6:11.6})}for(let o of t.hops)this.boosts.push({s:o.s-44,x:o.x});t.rocks=t.rocks||my(t,this.cuts,s),this.rocks=t.rocks.slice()}emit(t,e,n){this.events.push({type:t,ship:e,...n})}update(t){this.events.length=0;for(let n of this.inbox.splice(0))n();let e=Math.max(1,Math.ceil(t*(this.hz||100)));for(let n=0;n<e;n++)this.step(t/e)}step(t){if(this.state==="grid"){let n=Math.ceil(this.count);this.count-=t;let s=Math.ceil(this.count);s!==n&&s>=1&&s<=3&&this.emit("count",this.me,{n:s}),this.count<=0&&(this.state="race",this.emit("go",this.me))}else this.time+=t;let e=this.state!=="grid";for(let n of this.ships){if(!n.own){this.follow(n,t);continue}(!n.human||n.finish||n.out||n.asleep)&&this.think(n,t),this.move(n,t,e)}e&&(this.collide(),this.weapons(t),this.order(),this.falls&&(!this.online||this.away||this.sim===this.pid)&&this.nature(t))}follow(t,e){let n=t.net;if(!n)return;let s=Math.max(0,this.time-n.n),r=Math.min(s,.7),a=1-Math.exp(-e*9),o=s>1.2;t.vs=o?t.vs*Math.exp(-e*1.5):n.vs,t.vx=n.vx;let l=this.track,c=l.rise(t.dist),h=n.dist+n.vs*r,f=Qt(n.x+n.vx*Math.min(r,.18),-80,80);if(!o){t.dist+=t.vs*e;let _=h-t.dist;Math.abs(_)>45?(t.dist=h,t.x=f):t.dist+=_*a}let[u,m]=this.track.bounds(t.dist,f);t.x=Qt(t.x+(f-t.x)*a,u+1.8,m-1.8);{let _=l.rise(t.dist),x=t.h+c;if(n.fl&64){let M=n.y+n.vh*r-hf/2*r*r;t.h=Math.max(.45,x+(M-x)*Math.min(1,a*1.6)-_),t.fly||(t.fly=!0,t.flyT=0,this.emit("jump",t,{})),t.flyT+=e}else _<-1||_<c-1?t.h=x-_:(t.fly&&(t.fly=null,this.emit("land",t,{air:t.flyT})),t.h+=(n.h-t.h)*a);let g=n.fl&128?1:n.fl&256?-1:0;g&&!t.trick&&(t.trick=g,t.tk=0),t.trick&&(t.tk+=e/.62,t.tk>=1&&!g&&(t.trick=0))}t.psi+=(n.psi-t.psi)*a,t.steer+=(n.steer-t.steer)*a,t.thrust=n.th,t.energy=n.en,t.roll+=(Qt(t.steer*.62+n.ab*.28,-.95,.95)-t.roll)*a,t.pitch*=1-a;let d=n.fl;t.boostT=d&1?.2:0,t.shieldT=d&2?2:0,t.wreckT=d&4?.3:0,t.scrape=d&8?1:0,t.inv=d&16?.2:0,t.stun=d&32?.5:0,t.spin=d&36?t.spin+e*9:0,t.lap=Math.max(t.lap,Math.min(this.laps,Math.floor(t.dist/this.track.length)))}owner(t){return t.bot?this.sim:t.pid}receive(t){let e=a=>typeof a=="number"&&isFinite(a),n=this.ships,s=a=>a&&!a.own&&this.owner(a)===t.f;if(!e(t.n))return;if(t.t==="s"&&Array.isArray(t.s)){for(let a of t.s){if(!Array.isArray(a)||a.length<13||!a.every(e))continue;let o=n[a[0]];!s(o)||o.net&&o.net.n>t.n||(o.net={n:Math.min(t.n,this.time+.05),dist:a[1],x:a[2],y:Qt(a[3],-30,90),h:Qt(a[3]-this.track.rise(a[1]),.45,60),vh:Qt(a[12],-60,60),vs:Qt(a[4],-50,320),vx:a[5],psi:Qt(a[6],-1.2,1.2),steer:Qt(a[7],-1,1),ab:Qt(a[8],-1,1),th:Qt(a[9],0,1),fl:a[10]|0,en:Qt(a[11],0,100)})}return}if(t.t!=="e")return;if(t.k==="fall"||t.k==="rocks"){if(t.f!==this.sim)return;let a=Array.isArray(t.v)?t.v.slice(0,24):[];this.inbox.push(()=>{if(Array.isArray(t.b))for(let o of t.b.slice(0,200))this.remove(o);for(let o of a)this.loosen(o)});return}let r=n[t.i];s(r)&&this.inbox.push(()=>{let a=n[t.by]||null,o=Qt(this.time-t.n,0,1);if(t.k==="fire"&&So[t.item]&&e(t.d)&&e(t.x)&&e(t.v)&&this.launch(r,t.item,{d:t.d,x:t.x,v:Qt(t.v,0,400),id:String(t.id),to:n[t.to]||null,age:o}),t.k==="hit"&&(this.emit("hit",r,{by:a,kind:t.kind,real:!!t.real}),this.spend(t.kind,t.id,r)),t.k==="wreck"&&(t.td&&a&&this.credit(a),r.spin=0,this.emit("wreck",r,{by:a,td:t.td&&a?1:0})),t.k==="rock"&&e(t.q)){let l=this.rocks.find(c=>c.id===t.q);l&&this.smash(l,r,!0)}t.k==="fin"&&e(t.time)&&(!r.finish||r.fake)&&(r.fake=!1,r.finish=t.time,r.item=null,r.laps=Array.isArray(t.laps)?t.laps.filter(e).slice(0,9):[],this.finished.push(r),this.emit("finish",r,{lap:0}))})}spend(t,e,n){if(t==="wave")for(let s of this.waves)s.id===e&&s.hit.add(n);else for(let s of[this.missiles,this.mines])for(let r of s)r.id===e&&(r.t=0)}assign(t){this.sim=t;for(let e of this.ships)e.bot&&e.own!==(t===this.pid)&&(e.own=t===this.pid,e.net=null)}gone(t){for(let e of this.ships)e.pid===t&&!e.bot&&!e.me&&(e.bot=!0,e.own=this.sim===this.pid,e.net=null,e.wreckT=Math.min(e.wreckT,.3))}detach(){this.away=!0,this.outbox.length=0;for(let t of this.ships)!t.me&&!t.own&&(t.stand=!t.bot,t.bot=!0,t.own=!0,t.net=null,t.temp=!0)}attach(t,e){this.away=!1,this.sim=e,this.outbox.length=0;for(let n of this.ships)if(!n.me){n.stand&&t.includes(n.pid)&&(n.bot=!1),n.stand=!1;let s=n.bot&&e===this.pid;(!s||n.temp)&&n.temp&&n.finish&&n.fake&&(n.finish=0,n.fake=!1),n.temp=!1,n.own!==s&&(n.own=s,n.net=null)}this.rocks=this.rocks.filter(n=>!n.solo),this.replay()}here(t){for(let e of this.ships)e.pid===t&&!e.me&&(e.bot=!1,e.own=!1,e.net=null,e.fake&&(e.finish=0,e.fake=!1));this.replay(),this.sim===this.pid&&this.tell({k:"rocks",i:this.me.id,b:[...this.broken],v:this.rocks.filter(e=>e.fall).map(e=>this.pack(e))})}replay(){for(let t of this.ships)t.own&&t.finish&&!t.fake&&this.outbox.push({k:"fin",i:t.id,time:t.finish,laps:t.laps})}offline(){for(let t of this.ships)t.me||(t.own||(t.net=null),t.bot=!0,t.own=!0);this.online=!1,this.outbox.length=0}tell(t){this.online&&!this.away&&this.outbox.push(t)}think(t,e){let n=this.track,s=t.ai,r=t.in,a=Math.max(20,t.vs),o=n.scalar(n.w,t.dist),l=n.scalar(n.k,t.dist+a*.55),c=n.scalar(n.k,t.dist+a*.12),h=Qt(l*95,-.62,.62)*o+s.lane*o*.55+Math.sin(this.time*.35+s.wob)*1.5;if(!t.finish){for(let w of this.ships){if(w===t||w.wreckT)continue;let p=w.dist-t.dist;p>0&&p<26&&w.vs<t.vs+3&&Math.abs(w.x-t.x)<4.5&&(h=w.x+(t.x>=w.x?6:-6))}for(let w of this.mines){let p=n.gap(t.dist,w.dist);p>0&&p<70&&Math.abs(w.x-h)<4&&t.id%3&&(h=w.x+(t.x>=w.x?5:-5))}if(!t.item)for(let w of this.pads){let p=n.gap(t.dist,w.s);p>10&&p<110&&!w.off&&Math.abs(w.x-t.x)<7&&(h=w.x)}for(let w of this.rings){let p=n.gap(t.dist,w.s);p>5&&p<130&&t.id%3!==1&&(h=w.x+s.lane*3)}for(let w of this.boosts){let p=n.gap(t.dist,w.s);p>5&&p<120&&Math.abs(w.x-t.x)<6&&t.id%2===0&&(h=w.x)}}let f=null;for(let w of n.hops){let p=n.gap(t.dist,w.s);p>-4&&p<130&&(t.id+w.s|0)%2===0&&Math.abs(w.x-t.x)<13&&(f=w,h=w.x)}!f&&!t.fly&&(h=this.dodge(t,h,-o+3.4,o-3.4));let u=null,m=n.wrap(t.dist);for(let w of this.cuts)m>w.a-80&&m<w.b-90&&(u=w,s.at!==w&&(s.at=w,s.cut=!t.finish&&this.rnd()<.42));if(!u)s.at=null;else if(s.cut&&(m>u.a-30||n.inLane(t.dist,t.x))){let w=u.mid(Qt(m+a*.7,u.a+60,u.b-40));h=w;for(let p of this.rocks){let y=n.gap(t.dist,p.s);y>0&&y<95&&Math.abs(p.x-w)<7&&(h=p.x+(w>=p.x?1:-1)*(p.r+3.2))}}let d=!1;if(s.ram=Math.max(0,(s.ram||0)-e),!t.finish&&this.state==="race"){if(!s.ram&&this.clsIndex&&this.rnd()<e*[0,.25,.45][this.clsIndex])for(let w of this.ships){let p=w.dist-t.dist,y=w.x-t.x;if(w!==t&&!w.wreckT&&!w.inv&&Math.abs(p)<7&&Math.abs(y)>3.6&&Math.abs(y)<10&&n.inLane(w.dist,w.x)===n.inLane(t.dist,t.x)){let[S,b]=n.bounds(w.dist,w.x);if((y>0?b-w.x:w.x-S)<9){s.ram=.7,s.prey=w;break}}}s.ram&&s.prey&&!s.prey.wreckT&&Math.abs(s.prey.dist-t.dist)<9&&(d=!0,h=s.prey.x+Math.sign(s.prey.x-t.x)*3)}let[_,x]=n.bounds(t.dist,t.x),[g,M]=n.bounds(t.dist+a*.5,s.cut&&u?h:t.x);h=s.cut&&u?Qt(h,g+3,M-3):Qt(h,Math.max(_,g)+3,Math.min(x,M)-3),s.cut&&u||(h=Qt(h,-o+(u?4.8:3.4),o-(u?4.8:3.4)));let C=Qt((h-t.x)/(a*(d?.3:u?.55:.75)),-.36,.36)+c*a/6.2,E=c*a,T=this.yawMax(t);if(r.steer=Qt((C-t.psi)*4+E/T,-1,1),r.abR=E>T*.85?.8:0,r.abL=E<-T*.85?.8:0,r.thrust=t.finish?.55:1,!(t.finish||t.out||this.state!=="race")&&t.item&&(s.fire-=e,s.fire<=0)){let w=t.item,p=this.target(t,170),y=this.ships.some(b=>b!==t&&b.dist<t.dist-12&&b.dist>t.dist-90);(w==="lance"?p&&Math.abs(l)<.006:w==="wave"?p:w==="mines"?y:w==="turbo"?Math.abs(l)<.003:t.energy<75||s.fire<-5)?this.use(t):s.fire<-9&&(t.item=null)}}dodge(t,e,n,s){let r=[];for(let l of this.rocks){let c=this.track.gap(t.dist,l.s);c>0&&c<100&&Math.abs(l.x)<s+4&&r.push(l)}if(!r.length)return e;let a=e,o=1e9;for(let l of[e,...r.flatMap(c=>[c.x-c.r-3.4,c.x+c.r+3.4])]){if(l!==e&&(l<n||l>s))continue;let c=Math.abs(l-e)+Math.abs(l-t.x)*.3;for(let h of r)Math.abs(h.x-l)<h.r+2.9&&(c+=40);c<o&&(o=c,a=l)}return a}yawMax(t){return(1.02+.3*t.team.handling)*(.94+.06*this.cls.v/100)}move(t,e,n){let s=this.track,r=t.team,a=t.in;if(t.inv=Math.max(0,t.inv-e),t.shieldT=Math.max(0,t.shieldT-e),t.slamT=Math.max(0,t.slamT-e),t.slid=Math.max(0,t.slid-e),t.shove=Math.max(0,t.shove-e),t.stun=Math.max(0,t.stun-e),t.boostT=Math.max(0,t.boostT-e),t.scrape=Math.max(0,t.scrape-e*4),t.wreckT>0){let L=s.rise(t.dist);t.fly=null,t.trick=0,t.wreckT-=e,t.spin+=e*13*(.3+t.vs/this.cls.v);let K=s.scalar(s.k,t.dist),H=t.vs/Math.max(.4,1-K*t.x);n&&(t.dist+=H*e),t.vs*=Math.exp(-e*1.25),t.vx*=Math.exp(-e*1.5),t.x+=t.vx*e;let[rt,mt]=s.bounds(t.dist,t.x);if((t.x<rt+2||t.x>mt-2)&&(t.x=Qt(t.x,rt+2,mt-2),t.vx*=-.5),t.h=Math.max(.9,t.h+L-s.rise(t.dist)),t.vh-=30*e,t.h+=t.vh*e,t.h<.9&&(t.h=.9,t.vh<-2&&this.emit("tumble",t,{}),t.vh=Math.abs(t.vh)*.55),t.wreckT<=0){t.wreckT=0,t.energy=60,this.clear(t);{let[vt,wt]=s.bounds(t.dist,t.x);t.x=(vt+wt)/2}t.psi=0,t.vx=t.vh=0,t.rockT=2,t.h=xn+5,t.vs=this.cls.v*.4,t.inv=2.5,this.emit("respawn",t)}return}let o=1-Math.exp(-e*9);t.steer+=(a.steer-t.steer)*o,t.abL+=(a.abL-t.abL)*o,t.abR+=(a.abR-t.abR)*o,t.thrust+=((n?a.thrust:0)-t.thrust)*(1-Math.exp(-e*6));let l=s.scalar(s.k,t.dist),c=s.scalar(s.kn,t.dist),h=s.scalar(s.w,t.dist),f=Math.cos(t.psi),u=Math.sin(t.psi),m=t.vs*f+t.vx*u,d=-t.vs*u+t.vx*f,_=this.cls.v*(.965+.07*r.speed)*(t.power||1),x=this.cls.a*(.75+.5*r.accel)*(t.push||1),g=t.thrust;if(t.bot){let L=this.online||!this.me||this.ships.some(rt=>rt.human&&!rt.me)?this.ships.reduce((rt,mt)=>!mt.bot&&!mt.finish&&(!rt||mt.dist>rt.dist)?mt:rt,null):this.me,K=L?L.dist-t.dist:0,H=!L||L.finish?0:this.pack?Qt((K+6)/420,-.16,.13):Qt(K/2200,-.075,.05);_*=this.cls.ai*t.ai.skill*(1+H)}t.boostT>0&&(_*=1.3,x*=2.8,g=Math.max(g,1)),t.stun>0&&(g*=.25);let M=m/_;m+=x*(g-Math.sign(M)*M*M)*e-m*.05*e,m-=m*(.16*(t.abL+t.abR)+1.1*Math.min(t.abL,t.abR))*e;let C=t.h>3.2,E=Math.exp(-(t.fly?3.2:C||t.slid?1.6:5.6+1.8*r.handling)*e);m+=Math.abs(d)*(1-E)*.12,d*=E,d+=(t.abR-t.abL)*26*e*Qt(m/60,0,1),t.vs=m*f-d*u,t.vx=m*u+d*f;let T=t.vs/Math.max(.4,1-l*t.x),w=l*T,p=Qt(m/25,0,1),y=(t.steer*this.yawMax(t)+(t.abR-t.abL)*.62)*p*(t.stun>0?.6:t.slid?.5:1);if(t.human&&!t.finish){let L=t.assist===void 0?this.assist:t.assist;y+=w*L*.95,y+=(w/6.5*L-t.psi)*L*2.2*(1-.7*Math.abs(t.steer))}t.psi=Qt(t.psi+(y-w)*e,-1.1,1.1);let S=t.vs,b=s.lane(t.dist,t.x),A=t.dist;t.vs+=w*t.vx*e,t.vx-=w*S*e,n&&(t.dist+=T*e),t.x+=t.vx*e;let P=Qt((s.lane(t.dist,t.x)-b)/e,-40,40);if(t.vh-=Qt(P-(t.gv||0),-6,6),t.gv=P,n&&(s.jumps.length||s.hops.length)&&this.leap(t,a,A,T,e))return;let I=t.h<xn*1.7;if(!t.fly){let L=-34-Math.max(0,t.h-2)*7-c*T*T;I&&(L+=34*(xn*1.7-t.h)/(xn*.7)+Math.max(0,xn-t.h)*420-t.vh*13),t.vh+=L*e,t.h+=t.vh*e}t.h<.45&&(t.h=.45,t.vh<0&&(t.vh*=-.2)),t.h>3?t.air+=e:(t.air>.35&&this.emit("land",t,{air:t.air}),t.air=0);let[O,z]=s.bounds(t.dist,t.x);if(t.x<O+2||t.x>z-2){let L=t.x>z-2?1:-1,K=t.x;t.x=L>0?z-2:O+2,z-O<4&&(t.x=(z+O)/2);let H=Math.max(0,t.vx*L)+Qt((Math.abs(K-t.x)-.35)*14,0,26);if(H>.2){if(n&&t.slamT&&H>(t.human?10:t.bot?6:8.5)&&this.takedown(t))return;t.vx=-L*H*.32,t.vs*=1-Qt(H*.006,0,.3)-.35*e,t.psi-=Qt(t.psi*L,0,1)*L*(H>6?.55:.12),H>6&&n?(this.hurt(t,H*.32,null),this.emit("wall",t,{hit:H,side:L})):t.scrape<.5&&this.emit("scrape",t,{side:L}),t.scrape=1,t.side=L}}if(t.rockT=Math.max(0,(t.rockT||0)-e),n&&!t.rockT&&t.h<6)for(let L of this.rocks){let K=s.gap(L.s,t.dist);if(Math.abs(K)>L.r+3.4)continue;let H=L.fall?nh(L,this.time-L.n,h,py):null,rt=H?H.x:L.x,mt=H?H.h:0,vt=t.x-rt;if(Math.abs(vt)>L.r+1.5||t.h-mt>L.r+1.5||mt-t.h>L.r+1)continue;let wt=t.slamT>.8&&!t.inv&&!t.shieldT,ut=Math.abs(vt)<L.r*.75,_t=t.shieldT>0;if(this.smash(L,t),wt&&this.takedown(t))return;t.rockT=.15,_t||(t.vs*=t.boostT>0?ut?.8:.92:ut?.58:.8,t.vx+=(vt>=0?1:-1)*(ut?4:7),t.vh+=4,this.hurt(t,ut?15:8,null));break}if(n){let L=s.length,K=s.wrap(t.dist),H=T*e+.01;if(t.h<3){for(let wt of this.boosts)Math.abs(wt.x-t.x)<4&&Math.abs(s.gap(wt.s,K))<5+H&&t.boostT<.5&&(t.boostT=.75,this.emit("boost",t));if(!t.item&&!t.finish)for(let wt of this.pads)!wt.off&&Math.abs(wt.x-t.x)<3.4&&Math.abs(s.gap(wt.s,K))<3+H&&(wt.off=1.2,this.give(t));let[mt,vt]=this.pit;t.pit=K>mt&&K<vt&&t.x>h*.25,t.pit&&(t.energy=Math.min(100,t.energy+34*e))}let rt=Math.floor(t.dist/L);if(rt>t.lap&&t.dist>0){let mt=this.time-t.lapStart;t.laps.push(mt),t.lapStart=this.time,t.lap=rt,rt>=this.laps&&!t.finish&&!t.out?(t.finish=this.time,t.fake=(this.away||this.online&&!!t.pid)&&!t.me,t.item=null,this.finished.push(t),this.tell({k:"fin",i:t.id,time:t.finish,laps:t.laps}),this.emit("finish",t,{lap:mt})):t.finish||this.emit("lap",t,{lap:mt}),this.ships.length===1&&(this.rocks=s.rocks.concat(this.rocks.filter(vt=>vt.fall)),this.broken.clear()),this.trial&&!t.finish&&(t.item="turbo")}}let B=1-Math.exp(-e*7);t.roll+=(Qt(t.steer*.62+(t.abR-t.abL)*.28,-.95,.95)-t.roll)*B,t.pitch+=(Qt(t.vh*(t.fly?.014:.02),-.3,.3)-t.pitch)*B,t.spin=t.stun>0?t.spin+e*9:0}leap(t,e,n,s,r){let a=this.track,o=a.rise(n),l=a.rise(t.dist),c=a.lip(n,t.dist);if(!c&&!t.fly&&t.h<5.2)for(let h of a.hops){if(Math.abs(t.x-h.x)>h.hw)continue;let f=a.gap(h.s,t.dist);if(f<-h.L||f>s*r+.5)continue;let u=h.h*Math.max(0,Math.min(1,1+f/h.L))**1.3;f>0?(c=h,t.h=Math.max(t.h,xn+h.h)):t.h<xn+u&&(t.h=xn+u,t.vh=Math.max(t.vh,0))}if(c){let h=t.h<4.6||t.fly&&t.h<6||c.hop;if(c.hop||(t.h+=o-l),h){c.gap&&(t.vs=Math.max(t.vs,32));let f=Qt(Math.max(c.T,((c.gap||0)+14)/Math.max(30,s)),0,2.2),u=(hf/2*f*f-c.h)/f;t.vh=Math.max(t.vh,u),t.trick=t.tk=0,t.flyT=0,this.emit("jump",t,{hop:c.hop}),t.bot&&!t.finish&&this.rnd()<.35&&(t.trick=this.rnd()<.5?-1:1)}t.fly=c,t.flyT===void 0&&(t.flyT=0)}else if(t.fly)t.h+=o-l;else if(o<-3&&l<-3)return this.fallen(t),t.wreckT>0;if(!t.fly)return!1;t.flyT+=r,t.air=0,t.vh-=hf*r,t.h+=t.vh*r;for(let h of this.rings)h.s!==t.ring&&Math.abs(t.x-h.x)<5.4&&Math.abs(t.h+l-h.h)<5.6&&a.gap(n,h.s)>=0&&a.gap(h.s,t.dist)>0&&(t.ring=h.s,t.boostT=Math.max(t.boostT,1),t.energy=Math.min(100,t.energy+12),this.emit("ring",t,{q:h}));if(!t.trick&&t.human&&!t.finish&&t.flyT>.06){let h=e.abL>.6,f=e.abR>.6;t.trick=h!==f?f?1:-1:Math.abs(e.steer)>.96?Math.sign(e.steer):0,t.trick&&(t.tk=0,this.emit("roll",t))}return t.trick&&(t.tk=Math.min(1,t.tk+r/.62)),t.h+l<-4&&l<0?(this.fallen(t),t.wreckT>0):(t.vh<0&&l>-1&&t.h<xn*1.5&&(this.emit("land",t,{air:t.flyT}),t.vh*=.3,t.fly=null,t.ring=null,t.trick&&t.tk>.94&&(t.boostT=Math.max(t.boostT,.9),t.tricks=(t.tricks||0)+1,this.emit("trick",t)),t.trick=0),!1)}fallen(t){if(!(t.slamT&&t.slamBy&&this.takedown(t))){if(t.inv||t.shieldT||t.finish||t.out){this.clear(t),t.h=xn+5,t.vh=0,t.vs=Math.max(t.vs,this.cls.v*.4);return}this.wreck(t,null,0)}}clear(t){t.fly=null,t.trick=0;for(let e of this.track.jumps){let n=this.track.gap(e.s,t.dist);e.gap&&n>-12&&n<e.gap+12&&(t.dist+=e.gap+14-n)}}smash(t,e,n){if(!this.rocks.includes(t))return;let s=t.fall?nh(t,this.time-t.n,this.track.scalar(this.track.w,t.s),{}):null;this.remove(t.id),this.emit("smash",e,{q:t,x:s?s.x:t.x,h:s?s.h:t.r*.4}),n||this.tell({k:"rock",i:e.id,q:t.id})}remove(t){this.broken.add(t),this.rocks=this.rocks.filter(e=>e.id!==t)}pack(t){return[t.id,+t.s.toFixed(1),+t.x.toFixed(2),+t.r.toFixed(2),t.side,t.bomb?1:0,+t.n.toFixed(2)]}loosen(t){if(!Array.isArray(t)||t.length<7||!t.every(n=>typeof n=="number"&&isFinite(n))||this.broken.has(t[0])||this.rocks.some(n=>n.id===t[0])||this.rocks.length>400)return;let e={id:t[0],s:this.track.wrap(t[1]),x:Qt(t[2],-20,20),r:Qt(t[3],1,4),side:t[4]<0?-1:1,bomb:!!t[5],n:t[6],fall:1,solo:this.away};this.rocks.push(e),this.emit("fall",this.me,{q:e})}nature(t){if((this.fallT-=t)>0)return;let e=this.track,n=e.length,s=e.def.rocks===void 0?1:e.def.rocks;if(!s){this.fallT=60;return}if(this.fallT=(2.6+this.rnd()*3.6)/Math.max(.4,s),this.rocks.filter(a=>a.fall).length>13)return;let r=this.ships.filter(a=>!a.finish&&!a.out&&!a.wreckT).flatMap(a=>a.bot?[a]:[a,a,a,a]);if(r.length){for(let a=0;a<8;a++){let o=r[Math.floor(this.rnd()*r.length)],l=e.wrap(o.dist+Math.max(45,o.vs)*(2.7+this.rnd()*1.1)),c=e.scalar(e.w,l);if(l<130||l>n-270||Math.abs(e.scalar(e.k,l))>.0055||e.ext[0].cw[Math.floor(l/e.ds)%e.n]>.05||e.ext[1].cw[Math.floor(l/e.ds)%e.n]>.05||e.nearJump(l,25,120)||[-24,0,24].some(f=>e.scalar(e.tun,l+f)>0)||this.rocks.some(f=>Math.abs(e.gap(f.s,l))<24))continue;let h=this.pack({id:1e3+this.pid*1e3+this.fallN++,s:l,x:(this.rnd()*2-1)*(c-4),r:2+this.rnd()*1.3,side:this.rnd()<.5?-1:1,bomb:e.def.theme==="cinder"&&this.rnd()<.6,n:this.time});this.loosen(h),this.tell({k:"fall",i:this.me?this.me.id:0,v:[h]});return}this.fallT=.7}}give(t){let e=t.rank<=2,n=this.rnd(),s=e?{turbo:2,lance:1.6,mines:3,shield:3,wave:.2}:t.rank>=6?{turbo:3.5,lance:3,mines:.6,shield:1.2,wave:1.8}:{turbo:2.6,lance:3,mines:1.6,shield:1.8,wave:.8},r=0,a=0;for(let o of Qp)r+=s[o];for(let o of Qp)if(a+=s[o]/r,n<=a){t.item=o;break}t.item||(t.item="turbo"),t.ai.fire=1+this.rnd()*3,this.emit("pickup",t)}target(t,e){let n=null,s=e;for(let r of this.ships){let a=r.dist-t.dist;r!==t&&!r.wreckT&&!r.finish&&a>6&&a<s&&(s=a,n=r)}return n}use(t){let e=t.item;if(!e||t.wreckT||t.finish||this.state!=="race")return;t.item=null,e==="turbo"&&(t.boostT=2),e==="shield"&&(t.shieldT=6);let n=e==="lance"?this.target(t,320):null,s=t.id+"-"+this.pid+"-"+this.seq++;this.tell({k:"fire",i:t.id,item:e,d:t.dist,x:t.x,v:t.vs,id:s,to:n?n.id:-1}),this.launch(t,e,{d:t.dist,x:t.x,v:t.vs,id:s,to:n,age:0})}launch(t,e,{d:n,x:s,v:r,id:a,to:o,age:l}){if(e==="lance"){let c=Math.max(60,r)+75;this.missiles.push({id:a,dist:n+5+c*l,x:s,h:1.4,v:c,own:t,to:o,t:3.6-l})}if(e==="mines")for(let c=0;c<3;c++)this.mines.push({id:a+"."+c,dist:n-9-c*10,x:s+(c-1)*1.4,own:t,arm:.5-l,t:34-l,ph:c});if(e==="wave"){let c=Math.max(90,r)+95;this.waves.push({id:a,dist:n+14+c*l,own:t,v:c,t:2.6-l,hit:new Set([t])})}this.emit("fire",t,{item:e})}absorb(t){!t.item||t.wreckT||t.finish||(t.item=null,t.energy=Math.min(100,t.energy+18),this.emit("absorb",t))}hurt(t,e,n){return t.inv||t.shieldT||t.wreckT||t.finish?!1:(t.energy-=e*(1.25-.55*t.team.shield)*(t.human?1:.55),t.energy<=0&&this.wreck(t,n,0),!0)}wreck(t,e,n){t.energy=0,t.wreckT=2.4,t.item=null,t.boostT=0,t.vs*=.7,t.vx*=.4,t.vh=8,t.spin=0,t.slamT=0,n&&e&&this.credit(e),e&&e!==t&&(e.kos=(e.kos||0)+1),this.emit("wreck",t,{by:e,td:n}),this.tell({k:"wreck",i:t.id,by:e?e.id:-1,td:n})}takedown(t){return t.inv||t.shieldT||t.wreckT||t.finish||!t.slamBy?!1:(this.wreck(t,t.slamBy,1),!0)}credit(t){t.tds++,t.own&&!t.wreckT&&!t.finish&&(t.energy=Math.min(100,t.energy+25),t.boostT=Math.max(t.boostT,1.1))}strike(t,e,n,s,r,a){let o=!(t.inv||t.shieldT||t.wreckT);o&&(t.vs*=n,t.stun=.75,t.boostT=0,t.vh+=7,this.hurt(t,e,s)),this.emit("hit",t,{by:s,kind:r,real:o}),this.tell({k:"hit",i:t.id,by:s?s.id:-1,kind:r,id:a,real:o?1:0})}weapons(t){let e=this.track;for(let n of this.pads)n.off&&(n.off=Math.max(0,n.off-t));for(let n of this.missiles){n.t-=t;let s=n.dist;n.dist+=n.v*t;let[r,a]=e.bounds(n.dist,n.x),o=n.to&&!n.to.wreckT&&n.to.dist>n.dist-4?n.to.x:n.x;if(n.x=Qt(n.x+Qt(o-n.x,-20*t,20*t),r+.5,a-.5),n.own.own&&n.t>0){for(let l of this.rocks)if(!l.fall||this.time-l.n>wo){let c=e.gap(s,l.s);c>0&&c<n.dist-s+1&&Math.abs(l.x-n.x)<l.r+.6&&this.smash(l,n.own)}}for(let l of this.ships)l.own&&l!==n.own&&!l.wreckT&&n.t>0&&l.dist>s-3&&l.dist<n.dist+3&&Math.abs(l.x-n.x)<2.8&&(this.strike(l,26,.5,n.own,"lance",n.id),n.t=0)}this.missiles=this.missiles.filter(n=>n.t>0);for(let n of this.mines)if(n.t-=t,n.arm-=t,n.arm<0)for(let s of this.ships)s.own&&!s.wreckT&&!s.finish&&s.h<4.5&&n.t>0&&Math.abs(s.x-n.x)<2.7&&Math.abs(e.gap(s.dist,n.dist))<3.2&&(this.strike(s,20,.6,n.own,"mines",n.id),n.t=0);this.mines=this.mines.filter(n=>n.t>0);for(let n of this.waves){n.t-=t,n.dist+=n.v*t;for(let s of this.ships)if(s.own&&!n.hit.has(s)&&!s.wreckT&&!s.finish&&s.dist>n.own.dist&&s.dist<n.dist){if(n.hit.add(s),s.fly&&s.h>3)continue;this.strike(s,16,.62,n.own,"wave",n.id),s.vh+=12}}this.waves=this.waves.filter(n=>n.t>0)}collide(){let t=this.ships;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n];if(s.wreckT||r.wreckT)continue;let a=r.dist-s.dist;if(Math.abs(a)>7)continue;let o=r.x-s.x;if(Math.abs(o)>3.4||Math.abs(s.h-r.h+this.track.rise(s.dist)-this.track.rise(r.dist))>2.4)continue;let l=(3.4-Math.abs(o))*.5,c=o>=0?1:-1,h=(s.vx-r.vx)*c,f=s.own,u=r.own;if(f&&(s.x-=l*c*.6),u&&(r.x+=l*c*.6),h>0&&(f&&(s.vx-=c*h*.8),u&&(r.vx+=c*h*.8)),f&&(s.vx-=c*1.2),u&&(r.vx+=c*1.2),h>3&&!s.shove&&!r.shove){let m=s.vx*c,d=-r.vx*c,[_,x,g]=m>=d?[s,r,c]:[r,s,-c],M=g>0?_.abR:_.abL;s.shove=r.shove=.4,x.own&&!x.shieldT&&!x.inv&&(x.vx+=g*Qt(4+h*.75+M*5,0,19),x.slid=.5,x.slamT=1.7,x.slamBy=_,x.psi+=g*.05),_.own&&(_.vx-=g*h*.25),this.emit("slam",x,{by:_,hit:h})}if(Math.abs(a)>4){let[m,d]=a>0?[r,s]:[s,r];if(d.vs>m.vs){let _=(d.vs-m.vs)*.4;d.own&&(d.vs-=_),m.own&&(m.vs+=_*.8)}}(s.human||r.human)&&h>2.5&&this.emit("bump",s.human?s:r,{side:s.human?c:-c,hit:h,other:s.human?r:s})}}order(){let t=this.ships.slice().sort((e,n)=>e.finish&&n.finish?e.finish-n.finish:e.finish?-1:n.finish?1:n.dist-e.dist);t.forEach((e,n)=>{e.rank=n+1}),this.ranking=t}results(){this.order();let t=this.track.length*this.laps;return this.ranking.map(e=>({ship:e,time:e.finish||this.time+(t-e.dist)/(this.cls.v*.9),est:!e.finish,best:e.laps.length?Math.min(...e.laps):0}))}}});function My(i){return df[i]?df[i]:df[i]=new Promise(t=>{let e=new Image,n=s=>{let r=new wn(s);r.wrapS=r.wrapT=Ls,r.anisotropy=ie?1:8,r.colorSpace=i.endsWith("_c")?ln:Di,r.minFilter=gi,r.needsUpdate=!0,r.userData.keep=!0,t(r)};e.onload=()=>n(e),e.onerror=()=>{let s=document.createElement("canvas");s.width=s.height=4;let r=s.getContext("2d");r.fillStyle=i.endsWith("_n")?"rgb(128,128,255)":"#887766",r.fillRect(0,0,4,4),n(s)},e.src=by(i)})}var ie,df,by,rm,ua=as(()=>{Ni();ie=!!window.__tv&&!/[?&]full/.test(location.search)&&(/[?&]lite/.test(location.search)||/Tizen|SMART-TV|SmartTV|Web0S|\bTV\b/i.test(navigator.userAgent)||(()=>{try{return localStorage.getItem("perigee.lite")==="1"}catch{return!1}})()),df={},by=i=>window.PERIGEE_TEX&&window.PERIGEE_TEX[i]||"tex/"+i+".jpg";rm=async i=>{let t={};return await Promise.all(i.map(async e=>{t[e]=await My(e)})),t}});async function xf(){let i=new AbortController,t=setTimeout(()=>i.abort(),8e3);try{let n=await(await fetch(vn+"/races",{signal:i.signal,cache:"no-store"})).json();return Array.isArray(n)?n.filter(s=>s&&/^\d{6}$/.test(s.code)):[]}finally{clearTimeout(t)}}var vr,vn,ys,gf,ph,mh=as(()=>{vr=typeof window<"u"&&(window.__server||/^https?:$/.test(location.protocol)&&location.host)||"perigee.benshelock.workers.dev",vn=(typeof window<"u"&&/^(localhost|127\.)/.test(vr)?"http://":"https://")+vr;ys=i=>Math.round(i*100)/100,gf=i=>Math.round(i*1e3)/1e3,ph=class{constructor(t,e=globalThis.WebSocket){this.on=t,this.WS=e,this.id=0,this.room=null,this.ws=null,this.off=0,this.rtt=0,this.racing=!1,this.done=!1}get live(){return!!this.ws&&this.ws.readyState===1}now(){return Date.now()+this.off}connect(t,e,n,s,r,a={}){this.close(),this.who={host:t,name:n,team:s,extra:a},this.open(t,e,n,s,r)}look(t){Object.assign(this.who,{name:t.name,team:t.team}),Object.assign(this.who.extra,{ship:t.ship,pilot:t.pilot}),this.send({t:"set",...t})}retry(){this.trying=!0,this.until=Date.now()+4e4,this.on({t:"drop"}),this.again(200)}again(t){clearTimeout(this.rt),this.rt=setTimeout(()=>{if(this.trying){if(Date.now()>this.until){this.fail("Could not get back into the race.");return}this.open(this.who.host,this.code,this.who.name,this.who.team,!1,!0)}},t)}fail(t){this.trying=!1,this.racing=!1,this.stop(),this.on({t:"lost",why:t})}open(t,e,n,s,r,a){let o=/^(localhost|127\.|192\.168\.|10\.)/.test(t),l=new URLSearchParams({v:"4",name:n,team:s,public:r?1:0,u:this.who.extra.u||"",title:this.who.extra.title||"",ship:this.who.extra.ship||"",pilot:this.who.extra.pilot||""});a&&(l.set("id",this.id),l.set("key",this.key),l.set("done",this.done?1:0));let c;try{c=this.ws=new this.WS(`${o?"ws":"wss"}://${t}/ws/${e||"new"}?${l}`)}catch{this.ws=null,a?this.again(1500):this.on({t:"lost",why:"Could not reach the server."});return}this.best=1e9,this.opened=!1;let h="",f=!1,u=m=>{if(this.ws===c){if(clearInterval(this.timer),clearTimeout(this.wait),h&&a){this.fail(h);return}if(a&&!f){this.ws=null,this.again(1500);return}if(this.racing&&this.id&&this.key){this.ws=null,this.retry();return}this.stop(),this.on({t:"lost",why:m})}};this.lose=u,this.heard=Date.now(),this.beat=Date.now(),this.wait=setTimeout(()=>{if(!f){let m=c;u("The server did not answer. Check your connection.");try{m.close()}catch{}}},a?6e3:1e4),c.onopen=()=>{this.opened=!0;for(let m=0;m<5;m++)setTimeout(()=>this.ping(),m*150);this.timer=setInterval(()=>this.ping(),2e3)},c.onmessage=m=>{let d;try{d=JSON.parse(m.data)}catch{return}if(this.ws===c){if(this.heard=Date.now(),d.t==="pong"){let _=Date.now()-d.c;this.rtt=_,this.best=Math.min(this.best+2,1e9),_<=this.best&&(this.best=_,this.off=d.s+_/2-Date.now());return}if(d.t==="no"){h=d.why;return}d.t==="you"&&(this.id=d.id,this.key=d.key,f=!0,clearTimeout(this.wait)),d.t==="lobby"&&(this.room=d,this.code=d.code,this.trying&&(this.trying=!1,this.on({t:"resumed"}))),d.t==="start"&&(this.racing=!0,this.done=!1),this.on(d)}},c.onclose=()=>u(h||(this.id?"Connection to the room was lost.":"Could not reach the server. Check your connection and the server address.")),c.onerror=()=>{}}ping(){let t=Date.now(),e=t-this.beat<3500;if(this.beat=t,e&&t-this.heard>7e3&&this.ws&&this.opened){let n=this.ws;this.lose("Connection to the room was lost.");try{n.close()}catch{}return}this.send({t:"ping",c:Date.now()})}send(t){t.t==="done"&&(this.done=!0),t.t==="back"&&(this.racing=!1),this.live&&this.ws.send(JSON.stringify(t))}stop(){clearTimeout(this.rt),this.trying=!1,this.racing=!1,clearInterval(this.timer),clearTimeout(this.wait),this.ws=null,this.id=0,this.room=null}close(){let t=this.ws;if(this.stop(),t)try{t.close(1e3)}catch{}}tick(t,e){if(!this.live)return;for(let s of t.outbox)this.send({t:"e",n:gf(t.time),...s});if(t.outbox.length=0,(this.acc=(this.acc||0)+e)<1/15)return;this.acc%=1/15;let n=t.ships.filter(s=>s.own).map(s=>[s.id,ys(s.dist),ys(s.x),ys(s.h+t.track.rise(s.dist)),ys(s.vs),ys(s.vx),gf(s.psi),ys(s.steer),ys(s.abR-s.abL),ys(s.thrust),(s.boostT>0?1:0)|(s.shieldT>0?2:0)|(s.wreckT>0?4:0)|(s.scrape>.6?8:0)|(s.inv>0?16:0)|(s.stun>0?32:0)|(s.fly?64:0)|(s.trick>0?128:s.trick<0?256:0),Math.round(s.energy),ys(s.vh)]);n.length&&this.send({t:"s",n:gf(t.time),s:n})}}});var xa,_f=as(()=>{xa=class{constructor(t){this.lock=null,this.v=null;let e=()=>{document.visibilityState==="visible"&&this.ask()};document.addEventListener("visibilitychange",e);for(let n of["pointerdown","keydown"])addEventListener(n,()=>{this.ask(),this.sound()});if(t){let n=this.v=document.createElement("video");Object.assign(n,{src:t,loop:!0,muted:!0,playsInline:!0,autoplay:!0}),n.setAttribute("playsinline",""),n.setAttribute("title","Perigee"),n.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;object-fit:fill;z-index:-1;pointer-events:none;background:#0b0b0d",document.body.prepend(n),setInterval(()=>{this.ask();try{let s=window.webapis;s&&s.appcommon&&s.appcommon.setScreenSaver(s.appcommon.AppCommonScreenSaverState.SCREEN_SAVER_OFF)}catch{}},2e4)}this.ask()}async ask(){if(this.v&&this.v.paused){let t=this.v.play();t&&t.catch&&t.catch(()=>{})}if(!(this.lock||this.busy||!navigator.wakeLock)){this.busy=!0,setTimeout(()=>{this.busy=!1},4e3);try{(this.lock=await navigator.wakeLock.request("screen")).addEventListener("release",()=>{this.lock=null})}catch{}this.busy=!1}}sound(){if(this.v&&this.v.muted){this.v.muted=!1,this.v.volume=1;let t=this.v.play();t&&t.catch&&t.catch(()=>{this.v.muted=!0,this.ask()})}}get how(){return this.lock?"lock":this.v&&!this.v.paused?"video":""}}});var va,kn,Po,Ys,Zs,Js,Io,Sm,Tm,Yy,Zy,Jy,Ky,Em,jy,Qy,tb,eb,Am,P2,Rm=as(()=>{va=function(i,t){let s=i,r=Po[t],a=null,o=0,l=null,c=[],h={},f=function(p,y){o=s*4+17,a=(function(S){let b=new Array(S);for(let A=0;A<S;A+=1){b[A]=new Array(S);for(let P=0;P<S;P+=1)b[A][P]=null}return b})(o),u(0,0),u(o-7,0),u(0,o-7),_(),d(),g(p,y),s>=7&&x(p),l==null&&(l=E(s,r,c)),M(l,y)},u=function(p,y){for(let S=-1;S<=7;S+=1)if(!(p+S<=-1||o<=p+S))for(let b=-1;b<=7;b+=1)y+b<=-1||o<=y+b||(0<=S&&S<=6&&(b==0||b==6)||0<=b&&b<=6&&(S==0||S==6)||2<=S&&S<=4&&2<=b&&b<=4?a[p+S][y+b]=!0:a[p+S][y+b]=!1)},m=function(){let p=0,y=0;for(let S=0;S<8;S+=1){f(!0,S);let b=Zs.getLostPoint(h);(S==0||p>b)&&(p=b,y=S)}return y},d=function(){for(let p=8;p<o-8;p+=1)a[p][6]==null&&(a[p][6]=p%2==0);for(let p=8;p<o-8;p+=1)a[6][p]==null&&(a[6][p]=p%2==0)},_=function(){let p=Zs.getPatternPosition(s);for(let y=0;y<p.length;y+=1)for(let S=0;S<p.length;S+=1){let b=p[y],A=p[S];if(a[b][A]==null)for(let P=-2;P<=2;P+=1)for(let I=-2;I<=2;I+=1)P==-2||P==2||I==-2||I==2||P==0&&I==0?a[b+P][A+I]=!0:a[b+P][A+I]=!1}},x=function(p){let y=Zs.getBCHTypeNumber(s);for(let S=0;S<18;S+=1){let b=!p&&(y>>S&1)==1;a[Math.floor(S/3)][S%3+o-8-3]=b}for(let S=0;S<18;S+=1){let b=!p&&(y>>S&1)==1;a[S%3+o-8-3][Math.floor(S/3)]=b}},g=function(p,y){let S=r<<3|y,b=Zs.getBCHTypeInfo(S);for(let A=0;A<15;A+=1){let P=!p&&(b>>A&1)==1;A<6?a[A][8]=P:A<8?a[A+1][8]=P:a[o-15+A][8]=P}for(let A=0;A<15;A+=1){let P=!p&&(b>>A&1)==1;A<8?a[8][o-A-1]=P:A<9?a[8][15-A-1+1]=P:a[8][15-A-1]=P}a[o-8][8]=!p},M=function(p,y){let S=-1,b=o-1,A=7,P=0,I=Zs.getMaskFunction(y);for(let O=o-1;O>0;O-=2)for(O==6&&(O-=1);;){for(let z=0;z<2;z+=1)if(a[b][O-z]==null){let B=!1;P<p.length&&(B=(p[P]>>>A&1)==1),I(b,O-z)&&(B=!B),a[b][O-z]=B,A-=1,A==-1&&(P+=1,A=7)}if(b+=S,b<0||o<=b){b-=S,S=-S;break}}},C=function(p,y){let S=0,b=0,A=0,P=new Array(y.length),I=new Array(y.length);for(let L=0;L<y.length;L+=1){let K=y[L].dataCount,H=y[L].totalCount-K;b=Math.max(b,K),A=Math.max(A,H),P[L]=new Array(K);for(let wt=0;wt<P[L].length;wt+=1)P[L][wt]=255&p.getBuffer()[wt+S];S+=K;let rt=Zs.getErrorCorrectPolynomial(H),vt=Io(P[L],rt.getLength()-1).mod(rt);I[L]=new Array(rt.getLength()-1);for(let wt=0;wt<I[L].length;wt+=1){let ut=wt+vt.getLength()-I[L].length;I[L][wt]=ut>=0?vt.getAt(ut):0}}let O=0;for(let L=0;L<y.length;L+=1)O+=y[L].totalCount;let z=new Array(O),B=0;for(let L=0;L<b;L+=1)for(let K=0;K<y.length;K+=1)L<P[K].length&&(z[B]=P[K][L],B+=1);for(let L=0;L<A;L+=1)for(let K=0;K<y.length;K+=1)L<I[K].length&&(z[B]=I[K][L],B+=1);return z},E=function(p,y,S){let b=Sm.getRSBlocks(p,y),A=Tm();for(let I=0;I<S.length;I+=1){let O=S[I];A.put(O.getMode(),4),A.put(O.getLength(),Zs.getLengthInBits(O.getMode(),p)),O.write(A)}let P=0;for(let I=0;I<b.length;I+=1)P+=b[I].dataCount;if(A.getLengthInBits()>P*8)throw"code length overflow. ("+A.getLengthInBits()+">"+P*8+")";for(A.getLengthInBits()+4<=P*8&&A.put(0,4);A.getLengthInBits()%8!=0;)A.putBit(!1);for(;!(A.getLengthInBits()>=P*8||(A.put(236,8),A.getLengthInBits()>=P*8));)A.put(17,8);return C(A,b)};h.addData=function(p,y){y=y||"Byte";let S=null;switch(y){case"Numeric":S=Yy(p);break;case"Alphanumeric":S=Zy(p);break;case"Byte":S=Jy(p);break;case"Kanji":S=Ky(p);break;default:throw"mode:"+y}c.push(S),l=null},h.isDark=function(p,y){if(p<0||o<=p||y<0||o<=y)throw p+","+y;return a[p][y]},h.getModuleCount=function(){return o},h.make=function(){if(s<1){let p=1;for(;p<40;p++){let y=Sm.getRSBlocks(p,r),S=Tm();for(let A=0;A<c.length;A++){let P=c[A];S.put(P.getMode(),4),S.put(P.getLength(),Zs.getLengthInBits(P.getMode(),p)),P.write(S)}let b=0;for(let A=0;A<y.length;A++)b+=y[A].dataCount;if(S.getLengthInBits()<=b*8)break}s=p}f(!1,m())},h.createTableTag=function(p,y){p=p||2,y=typeof y>"u"?p*4:y;let S="";S+='<table style="',S+=" border-width: 0px; border-style: none;",S+=" border-collapse: collapse;",S+=" padding: 0px; margin: "+y+"px;",S+='">',S+="<tbody>";for(let b=0;b<h.getModuleCount();b+=1){S+="<tr>";for(let A=0;A<h.getModuleCount();A+=1)S+='<td style="',S+=" border-width: 0px; border-style: none;",S+=" border-collapse: collapse;",S+=" padding: 0px; margin: 0px;",S+=" width: "+p+"px;",S+=" height: "+p+"px;",S+=" background-color: ",S+=h.isDark(b,A)?"#000000":"#ffffff",S+=";",S+='"/>';S+="</tr>"}return S+="</tbody>",S+="</table>",S},h.createSvgTag=function(p,y,S,b){let A={};typeof arguments[0]=="object"&&(A=arguments[0],p=A.cellSize,y=A.margin,S=A.alt,b=A.title),p=p||2,y=typeof y>"u"?p*4:y,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-description":null,b=typeof b=="string"?{text:b}:b||{},b.text=b.text||null,b.id=b.text?b.id||"qrcode-title":null;let P=h.getModuleCount()*p+y*2,I,O,z,B,L="",K;for(K="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",L+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',L+=A.scalable?"":' width="'+P+'px" height="'+P+'px"',L+=' viewBox="0 0 '+P+" "+P+'" ',L+=' preserveAspectRatio="xMinYMin meet"',L+=b.text||S.text?' role="img" aria-labelledby="'+T([b.id,S.id].join(" ").trim())+'"':"",L+=">",L+=b.text?'<title id="'+T(b.id)+'">'+T(b.text)+"</title>":"",L+=S.text?'<description id="'+T(S.id)+'">'+T(S.text)+"</description>":"",L+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',L+='<path d="',z=0;z<h.getModuleCount();z+=1)for(B=z*p+y,I=0;I<h.getModuleCount();I+=1)h.isDark(z,I)&&(O=I*p+y,L+="M"+O+","+B+K);return L+='" stroke="transparent" fill="black"/>',L+="</svg>",L},h.createDataURL=function(p,y){p=p||2,y=typeof y>"u"?p*4:y;let S=h.getModuleCount()*p+y*2,b=y,A=S-y;return eb(S,S,function(P,I){if(b<=P&&P<A&&b<=I&&I<A){let O=Math.floor((P-b)/p),z=Math.floor((I-b)/p);return h.isDark(z,O)?0:1}else return 1})},h.createImgTag=function(p,y,S){p=p||2,y=typeof y>"u"?p*4:y;let b=h.getModuleCount()*p+y*2,A="";return A+="<img",A+=' src="',A+=h.createDataURL(p,y),A+='"',A+=' width="',A+=b,A+='"',A+=' height="',A+=b,A+='"',S&&(A+=' alt="',A+=T(S),A+='"'),A+="/>",A};let T=function(p){let y="";for(let S=0;S<p.length;S+=1){let b=p.charAt(S);switch(b){case"<":y+="&lt;";break;case">":y+="&gt;";break;case"&":y+="&amp;";break;case'"':y+="&quot;";break;default:y+=b;break}}return y},w=function(p){p=typeof p>"u"?2:p;let S=h.getModuleCount()*1+p*2,b=p,A=S-p,P,I,O,z,B,L={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},K={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},H="";for(P=0;P<S;P+=2){for(O=Math.floor((P-b)/1),z=Math.floor((P+1-b)/1),I=0;I<S;I+=1)B="\u2588",b<=I&&I<A&&b<=P&&P<A&&h.isDark(O,Math.floor((I-b)/1))&&(B=" "),b<=I&&I<A&&b<=P+1&&P+1<A&&h.isDark(z,Math.floor((I-b)/1))?B+=" ":B+="\u2588",H+=p<1&&P+1>=A?K[B]:L[B];H+=`
`}return S%2&&p>0?H.substring(0,H.length-S-1)+Array(S+1).join("\u2580"):H.substring(0,H.length-1)};return h.createASCII=function(p,y){if(p=p||1,p<2)return w(y);p-=1,y=typeof y>"u"?p*2:y;let S=h.getModuleCount()*p+y*2,b=y,A=S-y,P,I,O,z,B=Array(p+1).join("\u2588\u2588"),L=Array(p+1).join("  "),K="",H="";for(P=0;P<S;P+=1){for(O=Math.floor((P-b)/p),H="",I=0;I<S;I+=1)z=1,b<=I&&I<A&&b<=P&&P<A&&h.isDark(O,Math.floor((I-b)/p))&&(z=0),H+=z?B:L;for(O=0;O<p;O+=1)K+=H+`
`}return K.substring(0,K.length-1)},h.renderTo2dContext=function(p,y){y=y||2;let S=h.getModuleCount();for(let b=0;b<S;b++)for(let A=0;A<S;A++)p.fillStyle=h.isDark(b,A)?"black":"white",p.fillRect(A*y,b*y,y,y)},h};va.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};va.createStringToBytes=function(i,t){let e=(function(){let s=Qy(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),f=r(),u=String.fromCharCode(l<<8|c),m=h<<8|f;o[u]=m,a+=1}if(a!=t)throw a+" != "+t;return o})(),n=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};kn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Po={L:1,M:0,Q:3,H:2},Ys={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Zs=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^n},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return i[a-1]},s.getMaskFunction=function(a){switch(a){case Ys.PATTERN000:return function(o,l){return(o+l)%2==0};case Ys.PATTERN001:return function(o,l){return o%2==0};case Ys.PATTERN010:return function(o,l){return l%3==0};case Ys.PATTERN011:return function(o,l){return(o+l)%3==0};case Ys.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case Ys.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case Ys.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case Ys.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=Io([1],0);for(let l=0;l<a;l+=1)o=o.multiply(Io([1,Js.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case kn.MODE_NUMBER:return 10;case kn.MODE_ALPHA_NUM:return 9;case kn.MODE_8BIT_BYTE:return 8;case kn.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case kn.MODE_NUMBER:return 12;case kn.MODE_ALPHA_NUM:return 11;case kn.MODE_8BIT_BYTE:return 16;case kn.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case kn.MODE_NUMBER:return 14;case kn.MODE_ALPHA_NUM:return 13;case kn.MODE_8BIT_BYTE:return 16;case kn.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1){let m=0,d=a.isDark(f,u);for(let _=-1;_<=1;_+=1)if(!(f+_<0||o<=f+_))for(let x=-1;x<=1;x+=1)u+x<0||o<=u+x||_==0&&x==0||d==a.isDark(f+_,u+x)&&(m+=1);m>5&&(l+=3+m-5)}for(let f=0;f<o-1;f+=1)for(let u=0;u<o-1;u+=1){let m=0;a.isDark(f,u)&&(m+=1),a.isDark(f+1,u)&&(m+=1),a.isDark(f,u+1)&&(m+=1),a.isDark(f+1,u+1)&&(m+=1),(m==0||m==4)&&(l+=3)}for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(f,u)&&!a.isDark(f,u+1)&&a.isDark(f,u+2)&&a.isDark(f,u+3)&&a.isDark(f,u+4)&&!a.isDark(f,u+5)&&a.isDark(f,u+6)&&(l+=40);for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(u,f)&&!a.isDark(u+1,f)&&a.isDark(u+2,f)&&a.isDark(u+3,f)&&a.isDark(u+4,f)&&!a.isDark(u+5,f)&&a.isDark(u+6,f)&&(l+=40);let c=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1)a.isDark(u,f)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},s})(),Js=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),Io=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let a=0;a<i.length-s;a+=1)r[a]=i[a+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=Js.gexp(Js.glog(n.getAt(a))+Js.glog(s.getAt(o)));return Io(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=Js.glog(n.getAt(0))-Js.glog(s.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=Js.gexp(Js.glog(s.getAt(o))+r);return Io(a,0).mod(s)},n},Sm=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},n=function(s,r){switch(r){case Po.L:return i[(s-1)*4+0];case Po.M:return i[(s-1)*4+1];case Po.Q:return i[(s-1)*4+2];case Po.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=n(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],f=a[c*3+1],u=a[c*3+2];for(let m=0;m<h;m+=1)l.push(t(f,u))}return l},e})(),Tm=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},Yy=function(i){let t=kn.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},Zy=function(i){let t=kn.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},Jy=function(i){let t=kn.MODE_8BIT_BYTE,e=i,n=va.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},s},Ky=function(i){let t=kn.MODE_KANJI,e=i,n=va.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},Em=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},jy=function(){let i=0,t=0,e=0,n="",s={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(i=i<<8|o&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)n+="="}},s.toString=function(){return n},s},Qy=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),s+=6}let o=n>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},tb=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,h,f){s[h*e+c]=f},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let h=2,f=o(h);c.writeByte(h);let u=0;for(;f.length-u>255;)c.writeByte(255),c.writeBytes(f,u,255),u+=255;c.writeByte(f.length-u),c.writeBytes(f,u,f.length-u),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,f=0,u=0,m={};return m.write=function(d,_){if(d>>>_)throw"length over";for(;f+_>=8;)h.writeByte(255&(d<<f|u)),_-=8-f,d>>>=8-f,u=0,f=0;u=d<<f|u,f=f+_},m.flush=function(){f>0&&h.writeByte(u)},m},o=function(c){let h=1<<c,f=(1<<c)+1,u=c+1,m=l();for(let M=0;M<h;M+=1)m.add(String.fromCharCode(M));m.add(String.fromCharCode(h)),m.add(String.fromCharCode(f));let d=Em(),_=a(d);_.write(h,u);let x=0,g=String.fromCharCode(s[x]);for(x+=1;x<s.length;){let M=String.fromCharCode(s[x]);x+=1,m.contains(g+M)?g=g+M:(_.write(m.indexOf(g),u),m.size()<4095&&(m.size()==1<<u&&(u+=1),m.add(g+M)),g=M)}return _.write(m.indexOf(g),u),_.write(f,u),_.flush(),d.toByteArray()},l=function(){let c={},h=0,f={};return f.add=function(u){if(f.contains(u))throw"dup key:"+u;c[u]=h,h+=1},f.size=function(){return h},f.indexOf=function(u){return c[u]},f.contains=function(u){return typeof c[u]<"u"},f};return r},eb=function(i,t,e){let n=tb(i,t);for(let o=0;o<t;o+=1)for(let l=0;l<i;l+=1)n.setPixel(l,o,e(l,o));let s=Em();n.write(s);let r=jy(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},Am=va,P2=va.stringToBytes});var Pm={};w0(Pm,{TV:()=>sb});async function sb(i,t){let e=new xa("/s/awake.mp4"),{set:n,sound:s,renderer:r,scene:a,camera:o,tracks:l,esc:c,fmt:h,ORD:f}=i,u=document.querySelector("#tv"),m=k=>u.querySelector(k),d=new Map,_=J,x=!1,g="lobby",M=3,C=2,E=2,T="",w=0,p=0,y=ie?.6:1,S=0,b=!1,A=[],P=0,I=!1,O=0,z=!0,B=null,L={n:0,t:0,all:0,frames:0},K=()=>l.find(n.track)||l.list[0],H=()=>[...d.values()],rt=()=>H().find(k=>!k.gone)||null,mt=k=>pr(k.ship,k.name)||Jn[k.team]||Jn[0],vt=(k,F)=>_t.send({...F,to:k.id}),wt=()=>{let k=rt();_t.send({t:"st",s:g,paused:b,lead:k?k.id:0,track:K().name,cls:Un[M].name,help:nb[E],rivals:Math.min(C,8-Math.max(1,d.size)),players:H().filter(F=>!F.gone).map(F=>({id:F.id,name:F.name,ink:_a[F.slot]}))})},ut=()=>[0,1,2,3].find(k=>!H().some(F=>F.slot===k)),_t=new yf(k=>{let F=k.id&&d.get(k.id);if(k.t==="in"){if(F&&k.v.length>=6){let[nt,j,G,Q,dt,ft]=k.v;F.in={steer:Math.max(-1,Math.min(1,nt||0)),abL:Math.max(0,Math.min(1,j||0)),abR:Math.max(0,Math.min(1,G||0)),thrust:Math.max(0,Math.min(1,Q||0))},F.use!==void 0&&dt!==F.use&&(F.fire=1),F.abs!==void 0&&ft!==F.abs&&(F.soak=1),F.use=dt,F.abs=ft}return}if(k.t==="tv"){z=!0,T=k.code;for(let nt of k.pads)d.has(nt.id)||Rt(nt);for(let nt of H())k.pads.some(j=>j.id===nt.id)||kt(nt);V(),wt();return}if(k.t==="off"){z=!1,V();return}if(k.t==="join"){F?(Object.assign(F,k,{gone:0}),F.shipObj&&(F.shipObj.asleep=!1)):Rt(k),s.sfx("pickup"),V(),wt();return}if(k.t==="set"&&F){F.name=k.name,F.team=k.team,F.ship=k.ship,F.pilot=k.pilot,g==="lobby"&&Ee(),V(),wt();return}if(k.t==="left"&&F){kt(F),V(),wt();return}k.t==="do"&&F&&F===rt()&&Mt(k.k,k.v)}),Rt=k=>{let F=ut();F!==void 0&&(d.set(k.id,{...k,slot:F,in:{steer:0,abL:0,abR:0,thrust:0},gone:0}),g==="lobby"&&Ee())},kt=k=>{k.gone=Date.now(),k.shipObj&&(k.shipObj.asleep=!0),g==="lobby"&&setTimeout(()=>{k.gone&&Date.now()-k.gone>3500&&g==="lobby"&&(d.delete(k.id),Ee(),V(),wt())},4e3)};function Mt(k,F){if(!I){if(g==="lobby"){if(k==="track"&&(n.track=l.step(n.track,F<0?-1:1),O=.6),k==="cls"&&(M=la[(la.indexOf(M)+(F<0?3:1))%4]),k==="help"&&(E=(E+(F<0?2:1))%3),k==="riv"&&(C=Cm[(Cm.indexOf(C)+(F<0?3:1))%4]),k==="start"){ae();return}s.sfx("move"),V(),wt();return}k==="again"&&g==="results"&&ae(),k==="lobby"&&Ot(),k==="pause"&&g==="race"&&(b=!b,s.engine(!1,0,0,0,0),V(),wt())}}let Ht=(k,F)=>{I=!0;let nt=document.querySelector("#veil");nt.querySelector("span").textContent=k,nt.className="",setTimeout(()=>{try{F()}catch(j){console.error(j)}p=performance.now(),L.n=0,setTimeout(()=>{nt.className="off",I=!1},60)},400)};function Ee(){let k=H().filter(j=>!j.gone),F=k.length?k.map(mt):Jn.slice(0,3),nt=F.length;B=F.map((j,G)=>({id:G,me:!1,team:j,dist:-16-Math.abs(G-(nt-1)/2)*2.4,x:(G-(nt-1)/2)*5.6,h:xn+.4,psi:0,roll:0,pitch:0,steer:0,thrust:.25,boostT:0,shieldT:0,wreckT:0,spin:0,vs:0,stun:0,inv:0})),i.showField(B,B[0]),je()}function Ot(){g="lobby",b=!1;for(let k of H())k.shipObj=null,k.gone&&d.delete(k.id);Ht("Docking",()=>{i.W.id!==n.track&&i.loadWorld(n.track),Ee(),s.play("menu"),V(),wt()})}function ae(){let k=H().filter(F=>!F.gone);if(!(!k.length||I)){for(let F of H())F.gone&&d.delete(F.id);Ht(K().name,()=>{i.W.id!==n.track&&i.loadWorld(n.track);let F=k.map(G=>({pid:G.id,name:G.name,team:G.team,ship:G.ship}));for(let G=F.length-1;G>0;G--){let Q=Math.floor(Math.random()*(G+1));[F[G],F[Q]]=[F[Q],F[G]]}let nt=[...Array(Math.min(C,8-F.length))].map((G,Q)=>({pid:0,team:Q%4,name:""})),j=i.startCouch({cls:M,laps:i.W.def.laps,assist:[0,.45,.8][E],roster:[...nt,...F],pid:F[0].pid});j.hz=ie?60:100,j.count=4.6,g="race",b=!1,P=0,L.n=L.all=L.frames=0,A=k.sort((G,Q)=>G.slot-Q.slot).map(G=>{let Q=G.shipObj=j.ships.find(dt=>dt.pid===G.id);return G.fire=G.soak=0,G.wrecks=0,{p:G,s:Q,lit:1,cam:{x:Q.x,psi:0,h:0,d:9,fov:60,roll:0,shake:0,t:0},msgT:0,hit:0,last:{}}}),je(),V(),wt()})}}function Ae(){let k=i.race;g="results",b=!1,s.engine(!1,0,0,0,0),k.order();for(let F of A)vt(F.p,{t:"res",track:i.W.id,name:i.W.def.name,cls:M,pos:F.s.rank,n:k.ships.length,ms:Math.round(F.s.finish*1e3),best:Math.round((F.s.laps.length?Math.min(...F.s.laps):0)*1e3),tds:F.s.tds,wrecks:F.p.wrecks});S=L.frames?Math.round(1e3/(L.all/L.frames)):0,V(),wt()}let jt=k=>k<2?[[0,0,1,1]]:k===2?[[0,0,1,.5],[0,.5,1,.5]]:[[0,0,.5,.5],[.5,0,.5,.5],[0,.5,.5,.5],[.5,.5,.5,.5]],_e=0,ce=0;function je(){let k=n.gfx?1080:720,F=Math.min(1,k/innerHeight)*y;_e=Math.max(320,Math.round(innerWidth*F/2)*2),ce=Math.max(180,Math.round(innerHeight*F/2)*2),r.setPixelRatio(1),r.setSize(_e,ce,!1);let nt=jt(g==="lobby"?1:A.length)[0];t.size(Math.round(_e*nt[2]),Math.round(ce*nt[3]));let j=ce*nt[3]*.9;for(let G of[i.R,i.show])G&&(G.sparks.u.k.value=j,G.dust.u.k.value=j);i.W.sky.stars.material.uniforms.px.value=Math.max(1,ce/1e3)}addEventListener("resize",je);function Jt(k){if(I||b||g!=="race"){L.t=L.n=0;return}if(k>1500||(L.t+=k,L.n++,L.all+=k,L.frames++,L.t<900||L.n<4))return;let F=L.t/L.n,nt=y;if(L.t=L.n=0,!(L.frames<8)){if(F>30?y=Math.max(.28,y*Math.max(.55,Math.sqrt(26/F))):ie&&F<18.5&&L.frames>200&&y<1&&!L.top&&(y=Math.min(1,y*1.15),L.up=1),F>30&&L.up&&(L.top=1),!ie&&F>45&&y<.45){n.gfx&&(n.gfx=0,t.quality=0);try{localStorage.setItem("perigee.lite","1")}catch{}}y!==nt&&je()}}let bn=[0,1,2,3].map(()=>new _),Ve=(k,F)=>{let nt=i.W,j=[Math.round(k[0]*_e),Math.round((1-k[1]-k[3])*ce),Math.round(k[2]*_e),Math.round(k[3]*ce)];if(F&&(nt.sun.intensity=nt.th.sunPow*.55*(.1+.9*F.lit)),nt.dust.u.cam.value.copy(o.position),nt.sky.group.position.copy(o.position),o.aspect=j[2]/j[3],o.updateProjectionMatrix(),o.updateMatrixWorld(),ie)for(let G of nt.ter.group.children)G.userData.far&&(G.visible=G.geometry.boundingSphere.center.distanceTo(o.position)-G.geometry.boundingSphere.radius<850);t.render(a,o,j)},ke=null,en=new $t,rn=new _,Y=new _,Mn=new _;function be(k){if(!ie)return;if(!ke){let nt=document.createElement("canvas");nt.width=nt.height=64;let j=nt.getContext("2d"),G=j.createRadialGradient(32,32,3,32,32,32);G.addColorStop(0,"rgba(0,0,0,.8)"),G.addColorStop(1,"rgba(0,0,0,0)"),j.fillStyle=G,j.fillRect(0,0,64,64),ke=new cn(new pi(5.4,9).rotateX(-Math.PI/2),new Ds({map:new Pi(nt),transparent:!0,depthWrite:!1}),8),ke.frustumCulled=!1,a.add(ke)}let F=0;for(let nt of k){if(nt.wreckT||F>7)continue;let j=i.W.track.frame(nt.dist);rn.set(...j.r).normalize(),yt.set(...j.u).normalize(),Y.set(...j.t).normalize().negate(),i.W.track.point(nt.dist,nt.x,.14,Mn),en.makeBasis(rn,yt,Y).setPosition(Mn),ke.setMatrixAt(F++,en)}ke.count=F,ke.instanceMatrix.needsUpdate=!0}let te=new _,yt=new _;function Fe(k){let F=i.W;if(!F)return;if(F.u.time.value=w,t.out.uniforms.tm.value=w*60%100,g==="lobby"&&B){let Q=F.track,dt=Math.sin(w*.16)*.5,ft=B.length;i.eyes(null),Q.point(-16+11.5+ft*1.5,dt*6+2,2.7,o.position),yt.set(...Q.frame(-16).u),o.up.copy(yt),Q.point(-16,4.4+ft*.7,1.7,te),o.lookAt(te),o.fov=48,o.clearViewOffset(),F.dust.u.k.value=0,t.out.uniforms.sp.value=0,t.out.uniforms.hit.value=0,be(B),i.drawField(i.show,B,w,k),Ve([0,0,1,1],{lit:1});return}let nt=i.race;if(!nt)return;let j=jt(A.length),G=[];A.forEach((Q,dt)=>{o.aspect=j[dt][2]*_e/(j[dt][3]*ce),t.out.uniforms.sp.value=Q.sp||0,i.raceCamera(k||.016,w,Q.s,Q.cam,0),Q.sp=t.out.uniforms.sp.value,Q.hit*=Math.exp(-k*3.5),G.push([o.position.clone(),o.quaternion.clone(),o.fov,F.dust.u.vel.value.clone(),F.dust.u.k.value]),bn[dt].copy(o.position);let ft=F.track,Ct=Math.floor(ft.wrap(Q.s.dist)/ft.ds/ft.sunStep)%ft.sunAt.length;Q.lit+=(ft.sunAt[Ct]*ft.cave(ft.wrap(Q.s.dist),Q.s.x)-Q.lit)*(1-Math.exp(-(k||1)*8))}),F.lit=A[0].lit,i.eyes(bn.slice(0,A.length)),i.drawField(i.R,nt.ships,w,k),i.R.pads.update(nt.time),be(nt.ships),A.forEach((Q,dt)=>{let[ft,Ct,fe,Re,bi]=G[dt];o.position.copy(ft),o.quaternion.copy(Ct),o.fov=fe,F.dust.u.vel.value.copy(Re),F.dust.u.k.value=bi,t.out.uniforms.sp.value=Q.sp,t.out.uniforms.hit.value=Q.hit,Ve(j[dt],Q)}),A.length===3&&(r.setRenderTarget(null),r.setScissor(_e/2,0,_e/2,ce/2),r.setScissorTest(!0),r.setClearColor("#000"),r.clear(),r.setScissorTest(!1))}let Bt=new Lt("#ffb060"),Wt=new Lt("#fff"),N=new _,v=(k,F,nt=2)=>{k.msgT=nt;let j=k.el&&k.el.querySelector(".ms");j&&(j.textContent=F,j.className="ms on")},D=(k,F)=>vt(k.p,{t:"buzz",ms:F});function X(){let k=i.race,F=i.R,nt=i.W.track;for(let j of k.events){if(j.type==="count"){s.sfx("count"),A.forEach(Re=>v(Re,String(j.n),.9));continue}if(j.type==="go"){s.sfx("go"),A.forEach(Re=>{v(Re,"Go",1),D(Re,120)});continue}if(i.shared(j))continue;let G=j.ship,Q=A.find(Re=>Re.s===G),dt=j.by&&A.find(Re=>Re.s===j.by),ft=Math.min(...A.map(Re=>Math.abs(Re.s.dist-G.dist))),Ct=Q?.9:Math.max(0,1-ft/140)*.6,fe=ft<260;if(fe){nt.point(G.dist,G.x,G.h,te);let Re=nt.frame(G.dist);yt.set(...Re.u),N.set(...Re.t).multiplyScalar(G.vs*.7)}switch(j.type){case"wall":s.sfx("wall",Ct*Math.min(1,(j.hit||10)/14)),Q&&(Q.cam.shake+=.35,D(Q,70)),fe&&F.sparks.burst(te,N,yt,Bt,14,14,.6,.5);break;case"smash":Q&&(Q.cam.shake+=.8,Q.hit=Math.max(Q.hit,G.shieldT?.1:.45),D(Q,150));break;case"jump":Q&&(s.sfx("jump",.7),D(Q,50),Q.p.told||(Q.p.told=1,v(Q,"Hold a side in the air: barrel roll",2.6)));break;case"roll":Q&&s.sfx("roll",.8);break;case"ring":Q&&(s.sfx("ring",.8),D(Q,50));break;case"trick":Q&&(s.sfx("trick",.8),v(Q,"Barrel roll! Boost",1.4),D(Q,80));break;case"bump":s.sfx("bump",Ct),Q&&(Q.cam.shake+=.14,D(Q,35));break;case"slam":s.sfx("slam",Q||dt?.8:Ct),Q&&(Q.cam.shake+=.5,D(Q,110)),dt&&D(dt,60),fe&&F.sparks.burst(te,N,yt,Bt,16,15,.6,.5);break;case"boost":s.sfx("boost",Ct),Q&&D(Q,40);break;case"pickup":Q&&s.sfx("pickup",.7);break;case"absorb":Q&&s.sfx("absorb");break;case"fire":s.sfx(j.item,Ct);break;case"hit":s.sfx(j.real?"hit":"bump",Ct),fe&&j.real&&F.sparks.burst(te,N,yt,Bt,36,24,1.2,.8),Q&&j.real&&(Q.cam.shake+=.9,Q.hit=1,D(Q,220),v(Q,j.by&&j.by!==G?j.by.name+" hit you":"Your own mine")),dt&&dt!==Q&&j.real&&v(dt,"Hit "+G.name);break;case"wreck":s.sfx("wreck",Math.max(Ct,Q?1:0)),fe&&F.sparks.burst(te,N,yt,Bt,70,32,2.2,1.2),Q&&(Q.p.wrecks++,Q.cam.shake+=1.6,Q.hit=1,D(Q,450),v(Q,j.td&&j.by?j.by.name+" took you out":"Wrecked",2.4)),dt&&dt!==Q&&(v(dt,(j.td?"Takedown! ":"Wrecked ")+G.name,2.6),j.td&&s.sfx("takedown"),D(dt,160));break;case"land":Q&&(s.sfx("land",.6),Q.cam.shake+=.2);break;case"lap":Q&&(s.sfx("lap",.7),v(Q,G.lap===k.laps-1?"Final lap":h(j.lap),2));break;case"finish":Q&&(s.sfx("finish"),v(Q,f[G.rank],60),D(Q,250),P||(P=k.time+45));break;default:}}}function V(){if(u.className=g+(g==="race"?" n"+A.length:""),g==="lobby"){let j=rt(),G=K(),Q=H();u.innerHTML=`<div class="lob"><h1>Perigee</h1>${T&&z?`<div class="how"><div class="qr">${ib(`${vn}/pad?c=${T}`)}</div><div><p class="big">Point your phone\u2019s camera here</p><p>or open <b>${c(vn.replace(/^https?:\/\//,""))}/pad</b><br>and enter</p><p class="code">${c(T)}</p></div></div>${x?"":'<p class="okp">Press OK on the remote to fill the screen</p>'}`:`<p class="big">${z?"Getting a code":"Reconnecting"}</p>`}<div class="slots">${[0,1,2,3].map(dt=>{let ft=Q.find(Ct=>Ct.slot===dt);return ft?`<div class="slot on" style="border-color:${_a[dt]}">${ft.pilot?bo(ft.pilot,44):`<i style="background:${_a[dt]}"></i>`}<b>${c(ft.name)}</b></div>`:'<div class="slot">Free</div>'}).join("")}</div></div><div class="pickd"><svg viewBox="0 0 220 220"><path fill="none" stroke="#f5f1e8" stroke-width="7" stroke-linejoin="round" d="${i.mapPath()}"/></svg><div><b>${c(G.name)}</b><p>${Un[M].name} class, ${G.laps} lap${G.laps>1?"s":""}, ${Math.min(C,8-Math.max(1,Q.length))||"no"} computer rivals</p><p>${j?`${c(j.name)} picks the race and starts it`:"Up to four players"}</p></div></div>${S?`<p class="fps">Last race: ${S} frames a second, picture ${_e} \xD7 ${ce}${ie?", light graphics":""}${e.how?"":", screen may sleep"}</p>`:""}`;return}let k=jt(A.length);if(g==="race"){u.innerHTML=A.map((j,G)=>`<div class="view" style="left:${k[G][0]*100}%;top:${k[G][1]*100}%;width:${k[G][2]*100}%;height:${k[G][3]*100}%"><div class="ps"></div><div class="lp"></div><div class="nm" style="background:${_a[j.p.slot]}">${c(j.p.name)}</div><div class="sp"></div><div class="en"><i></i></div><div class="it"></div><div class="ms"></div></div>`).join("")+`<canvas class="map m${A.length}" width="220" height="220"></canvas>${b?'<div class="pau"><b>Paused</b></div>':""}`,A.forEach((j,G)=>{j.el=u.children[G],j.last={}});return}let F=i.race,nt=new Map(A.map(j=>[j.s,j.p]));u.innerHTML=`<div class="res"><h1>${c(A.length>1||F.ships.length>1?F.results()[0].ship.name+" wins":"Finished")}</h1><table><tr><th></th><th>${c(i.W.def.name)}</th><th>Time</th><th>Best lap</th><th>Takedowns</th></tr>${F.results().map((j,G)=>{let Q=nt.get(j.ship);return`<tr${Q?` style="background:${_a[Q.slot]};color:#0b0b0d"`:""}><td>${G+1}</td><td>${c(j.ship.name)}</td><td>${j.ship.finish?h(j.time):Q?"Out of time":"Still racing"}</td><td>${h(j.best)}</td><td>${j.ship.tds||""}</td></tr>`}).join("")}</table><p>${rt()?c(rt().name)+" can race again or change the track":""}</p></div>`}let lt={turbo:"Turbo",lance:"Missile",mines:"Mines",shield:"Shield",wave:"Gravity wave"},ot=0,$=null,q=null;function ht(k){let F=i.race;for(let nt of A){let j=nt.s,G=nt.last,Q=nt.el,dt=(ft,Ct,fe)=>{G[ft]!==Ct&&(G[ft]=Ct,fe(Ct))};Q&&(dt("r",j.rank,ft=>{Q.children[0].innerHTML=`${ft}<i>/${F.ships.length}</i>`}),dt("l",Math.min(F.laps,j.lap+1),ft=>{Q.children[1].textContent=`Lap ${ft} of ${F.laps}`}),dt("v",Math.round(Math.abs(j.vs)*.36)*10,ft=>{Q.children[3].textContent=ft}),dt("e",Math.round(j.energy/2)*2,ft=>{Q.children[4].firstChild.style.width=ft+"%",Q.children[4].className=ft<30?"en low":"en"}),dt("i",j.item,ft=>{Q.children[5].textContent=ft?lt[ft]||ft:"",vt(nt.p,{t:"item",v:ft?lt[ft]||ft:""})}),nt.msgT>0&&(nt.msgT-=k)<=0&&(Q.children[6].className="ms"))}if((ot+=k)>(ie?.3:.12)){ot=0;let nt=m(".map");if(!nt)return;let j=nt.getContext("2d");q!==i.W&&(q=i.W,$=new Path2D(i.mapPath())),j.clearRect(0,0,220,220),j.lineJoin="round",j.strokeStyle="rgba(0,0,0,.6)",j.lineWidth=14,j.stroke($),j.strokeStyle="#f5f1e8",j.lineWidth=6,j.stroke($);let G=(Q,dt,ft)=>{i.W.track.point(Q.dist,Q.x,0,te);let Ct=i.mapPts.at(te.x,te.z);j.beginPath(),j.arc(Ct[0],Ct[1],dt,0,7),j.fillStyle=ft,j.fill(),j.strokeStyle="#0b0b0d",j.lineWidth=3,j.stroke()};for(let Q of F.ships)Q.human||G(Q,7,"#8d8a86");for(let Q of A)G(Q.s,12,_a[Q.p.slot])}}function xt(k){w+=k,i.input.poll(k);let F=i.input.hit,nt=i.input.nav;if(Object.keys(F).length&&s.start(),I||(g==="lobby"?(nt.left&&Mt("track",-1),nt.right&&Mt("track",1),F.a&&rt()&&ae()):g==="results"?(F.a&&ae(),(F.b||F.back)&&Ot()):(F.menu||b&&F.a)&&Mt("pause")),O>0&&(O-=k)<=0&&g==="lobby"&&i.W.id!==n.track&&Ht(K().name,()=>{i.loadWorld(n.track),Ee(),V()}),g==="race"&&!I&&!b){let j=i.race;for(let dt of A){let ft=dt.p,Ct=dt.s;ft.fire&&(ft.fire=0,Ct.finish||j.use(Ct)),ft.soak&&(ft.soak=0,Ct.finish||j.absorb(Ct)),!ft.gone&&!Ct.finish&&!Ct.out&&Object.assign(Ct.in,ft.in)}j.update(k),X();let G=A.filter(dt=>!dt.s.finish&&!dt.s.out);P&&j.time>P&&G.forEach(dt=>{dt.s.out=!0}),!G.length||A.every(dt=>dt.s.finish||dt.s.out)?(U+=k,U>3&&(U=0,Ae())):U=0,A.every(dt=>dt.p.gone)&&!b&&(b=!0,V());let Q=A.reduce((dt,ft)=>dt+ft.s.vs/j.cls.v,0)/A.length;s.engine(!0,Q,A[0].s.thrust,A.some(dt=>dt.s.boostT>0),Math.max(...A.map(dt=>dt.s.scrape)))}(!I||g!=="race")&&Fe(b?0:k),g==="race"&&!I&&ht(k)}let U=0,Z=k=>{requestAnimationFrame(Z);let F=k-p;p=k,!(F<=0)&&(Jt(F),xt(Math.min(.075,F/1e3)))};addEventListener("keydown",k=>{s.start(),(k.keyCode===10009||k.key==="XF86Back")&&g!=="lobby"&&(k.preventDefault(),Ot())}),addEventListener("click",()=>s.start());let tt=()=>{let k=document.documentElement,F=k.requestFullscreen||k.webkitRequestFullscreen;if(!(x||!F||document.fullscreenElement||document.webkitFullscreenElement)){x=!0;try{let nt=F.call(k);nt&&nt.catch&&nt.catch(()=>{})}catch{}}};addEventListener("click",tt),addEventListener("keydown",k=>{k.key==="Enter"&&tt()}),Ee(),V(),Fe(0),s.play("menu"),document.querySelector("#veil").className="off",l.refresh().then(()=>{l.find(n.track)||(n.track=l.list[0].id),g==="lobby"&&V()}),p=performance.now(),window.__ready=!0,window.__test?window.__tvg={G:i,P:d,tick:xt,frame:Fe,command:Mt,get mode(){return g},get views(){return A},get code(){return T},get busy(){return I},results:Ae,size:je,get wh(){return[_e,ce,y]}}:requestAnimationFrame(Z)}var Cm,nb,_a,yf,ib,Im=as(()=>{Ni();Rm();mh();To();ua();Mo();_f();Cm=[0,2,4,7],nb=["Off","Some","Strong"],_a=["#ff5a2a","#2ec4d6","#f7c81e","#b8f03a"],yf=class{constructor(t){this.on=t,this.key="",this.code="",this.open()}open(){let t=/^(localhost|127\.|192\.168\.|10\.)/.test(vr),e;try{e=this.ws=new WebSocket(`${t?"ws":"wss"}://${vr}/tvws/${this.code||"new"}?tv=${this.key}`)}catch{this.again();return}e.onmessage=n=>{if(this.ws!==e)return;let s=n.data,r=s.indexOf("I");if(r>0&&r<4&&s.charCodeAt(0)<58){this.on({t:"in",id:+s.slice(0,r),v:s.slice(r+1).split(",").map(Number)});return}let a;try{a=JSON.parse(s)}catch{return}if(a.t==="no"){this.code=this.key="";return}a.t==="tv"&&(this.code=a.code,this.key=a.key),this.on(a)},e.onclose=()=>{this.ws===e&&(this.on({t:"off"}),this.again())},clearInterval(this.iv),this.iv=setInterval(()=>this.send({t:"ping"}),25e3)}again(){this.ws=null,clearTimeout(this.rt),this.rt=setTimeout(()=>this.open(),1500)}send(t){this.ws&&this.ws.readyState===1&&this.ws.send(JSON.stringify(t))}},ib=i=>{let t=Am(0,"M");t.addData(i),t.make();let e=t.getModuleCount(),n="";for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.isDark(s,r)&&(n+=`M${r} ${s}h1v1h-1z`);return`<svg viewBox="-3 -3 ${e+6} ${e+6}" shape-rendering="crispEdges"><path fill="#fff" d="M-3-3h${e+6}v${e+6}h-${e+6}z"/><path d="${n}"/></svg>`}});Ni();var dr=Math.PI/180,Ui=[{id:"canyon",theme:"rust",name:"Rust Canyon",place:"Red desert world, late afternoon",laps:3,lift:2,pit:[-250,-104],splits:[{seg:1,elev:5},{seg:5,elev:9,tun:1}],jumps:[{seg:2,at:345,type:"drop"},{seg:6,at:235,type:"gap"},{seg:8,at:120,type:"hop"},{seg:10,at:130,type:"gap"}],segs:[{L:528.2,w:15},{L:461,y:100,b:10,p:2,w:14},{L:562.4,p:9.68,b:0},{L:213,y:-53,b:-14,p:0},{L:270.2,b:0,tun:1,w:12},{L:697,y:175,b:12,p:-4,w:14},{L:607.5,p:-6,b:0,w:16},{L:312,y:-48,b:-15,p:3,w:11.5},{L:245,b:0},{L:520,y:94,b:15,p:0,w:16},{L:408.7,p:-3,b:0},{L:516,y:92,b:16,p:0,w:13},{L:346.2,b:0,w:15}]},{id:"rift",theme:"cinder",name:"Cinder Rift",place:"Volcanic moon, lava below",laps:3,lift:2,pit:[-250,-104],splits:[{seg:1,elev:6},{seg:5,elev:-6,tun:1}],jumps:[{seg:2,at:230,type:"gap"},{seg:0,at:280,type:"hop"},{seg:8,at:110,type:"gap"},{seg:10,at:110,type:"gap"},{seg:10,at:380,type:"gap"}],segs:[{L:672.8,w:14},{L:435,y:-109,b:-10},{L:421.5,p:-12.53,b:0},{L:338,y:66,b:14,p:0,w:11.5},{L:217.3,b:0,w:14},{L:664,y:-168,b:-12,p:4},{L:381.9,b:0,tun:1,w:12},{L:273,y:43,b:14,p:7,w:14},{L:341.1,p:-6,b:0},{L:657,y:-98,b:-16,p:0,w:16},{L:627.1,b:0,p:4},{L:464,y:-94,b:-15,p:0,w:13},{L:371.8,b:0,w:14}]},{id:"gorge",theme:"glass",name:"Glass Gorge",place:"Frozen moon of a ringed giant",laps:3,lift:2,pit:[-250,-104],splits:[{seg:1,elev:7,tun:1},{seg:7,elev:6}],jumps:[{seg:2,at:230,type:"gap"},{seg:4,at:230,type:"drop"},{seg:8,at:220,type:"hop"},{seg:10,at:110,type:"gap"},{seg:10,at:390,type:"hop"}],segs:[{L:481.2,w:15},{L:562,y:140,b:12,p:3,w:14},{L:423,b:0,p:-5.01},{L:321,y:-75,b:-14,p:-6,w:12},{L:384.8,b:0,p:0,w:15},{L:401,y:100,b:14},{L:456.3,b:0,tun:1,w:12},{L:602,y:150,b:10,p:-5,w:14},{L:390.6,b:0,p:0},{L:332,y:-84,b:-15,p:5,w:11.5},{L:561.5,b:0,w:16},{L:538,y:129,b:16,p:0,w:14},{L:277.2,b:0,w:15}]}],of={rust:{now:"canyon",name:"Rust Canyon (first layout)",len:4420},cinder:{now:"rift",name:"Cinder Rift (first layout)",len:4577},glass:{now:"gorge",name:"Glass Gorge (first layout)",len:5244}},oy=["gap","drop","hop"],Yp=(i,t=.3)=>{let e=1/(1-t);return i<t?e*i*i/(2*t):i>1-t?1-e*(1-i)*(1-i)/(2*t):e*(i-t/2)},xi=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),_o=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],af=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Qc=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},jc=(i,t,e)=>{let n=Math.cos(e),s=Math.sin(e),r=_o(t,i),a=af(t,i)*(1-n);return[0,1,2].map(o=>i[o]*n+r[o]*s+t[o]*a)};function rf(i){let t=[],e=[0,0,0],n=0,s=0,r=0,a=0,o=i[0].w||13,l=0;for(let c of i){let h=Math.max(4,Math.round(c.L/2)),f=c.L/h,u=n+(c.y||0)*dr,m=c.p===void 0?s:c.p*dr,d=c.cork||c.b===void 0?r:c.b*dr,_=c.w||o,x=g=>{let M=Yp(g),C=n+(u-n)*M,E=s+(m-s)*xi(0,1,g),T=[Math.sin(C)*Math.cos(E),Math.sin(E),-Math.cos(C)*Math.cos(E)],w=[Math.cos(C),0,Math.sin(C)],p=_o(w,T);if(c.loop){let S=c.loop*dr,b=Qc([0,1,2].map(P=>w[P]*Math.cos(S)+T[P]*Math.sin(S))),A=Math.PI*2*Yp(g,.35);T=jc(T,b,A),p=jc(p,b,A)}let y=a+(c.cork?r+c.cork*dr*xi(0,1,g):r+(d-r)*xi(0,.5,g));return{T,N:jc(p,T,y)}};for(let g=0;g<h;g++){let M=x(g/h),C=x((g+.5)/h);t.push({p:e,T:M.T,N:M.N,s:l,w:o+(_-o)*xi(0,1,g/h),tun:c.tun?1:0,loop:c.loop?1:0,cork:c.cork?1:0}),e=[e[0]+C.T[0]*f,e[1]+C.T[1]*f,e[2]+C.T[2]*f],l+=f}n=u,s=m,r=d,o=_,c.cork&&(a+=c.cork*dr)}return{out:t,end:e,len:l}}function ly(i,t){let e=s=>s[0][0]*(s[1][1]*s[2][2]-s[1][2]*s[2][1])-s[0][1]*(s[1][0]*s[2][2]-s[1][2]*s[2][0])+s[0][2]*(s[1][0]*s[2][1]-s[1][1]*s[2][0]),n=e(i);return[0,1,2].map(s=>e(i.map((r,a)=>r.map((o,l)=>l===s?t[a]:o)))/n)}function Zp(i){let t=i.length,e=48,n=[],s=o=>i[(o%t+t)%t],r=["x","y","z","w"];for(let o=0;o<t;o++)for(let l=0;l<e;l++){let c=l/e,h=(1-c)**3/6,f=(3*c**3-6*c*c+4)/6,u=(-3*c**3+3*c*c+3*c+1)/6,m=c**3/6,d=-((1-c)**2)/2,_=(3*c*c-4*c)/2,x=(-3*c*c+2*c+1)/2,g=c*c/2,M=1-c,C=3*c-2,E=1-3*c,T=c,w={u:o+c};for(let y of r){let[S,b,A,P]=[s(o-1)[y]||0,s(o)[y]||0,s(o+1)[y]||0,s(o+2)[y]||0];w[y]=h*S+f*b+u*A+m*P,w[y+"1"]=d*S+_*b+x*A+g*P,w[y+"2"]=M*S+C*b+E*A+T*P}let p=Math.hypot(w.x1,w.z1)||1e-6;w.k=(w.x1*w.z2-w.z1*w.x2)/p**3,w.tun=s(Math.round(w.u)).tun?1:0,n.push(w)}let a=0;return n.forEach((o,l)=>{o.s=a;let c=n[(l+1)%n.length];a+=Math.hypot(c.x-o.x,c.y-o.y,c.z-o.z)}),{raw:n,len:a,SUB:e}}function cy(i){let{raw:t,len:e}=Zp(i.points),n=t.length,s=e/n,r=Math.max(1,Math.round(26/s)),a=t.map(l=>Math.max(-16,Math.min(16,l.k*2300))*dr);return{out:t.map((l,c)=>{let h=0;for(let d=-r;d<=r;d++)h+=a[(c+d+n)%n];h/=r*2+1;let f=Qc([l.x1,l.y1,l.z1]),u=Math.hypot(f[0],f[2])||1,m=[-f[2]/u,0,f[0]/u];return{p:[l.x,l.y,l.z],T:f,N:jc(_o(m,f),f,h),s:l.s,w:Math.max(9,Math.min(19,l.w||14)),tun:l.tun,loop:0,cork:0}}),end:[0,0,0],len:e,raw:t}}var yo=class{constructor(t){if(this.def=t,t.points){let o=cy(t);this.raw=o.raw,this.sample(o.out,o.end,o.len,o.out[0].p),this.buildSplits(t),this.buildJumps(t);return}let e=t.segs.map(o=>({...o})),n=e.map((o,l)=>[l,"L"]).filter(([o])=>!e[o].y&&!e[o].loop&&!e[o].cork);n.push([t.lift,"p"]);for(let o=0;o<20;o++){let l=rf(e).end;if(Math.hypot(...l)<.02)break;let c=n.map(([u,m])=>{let d=m==="L"?1:.1;e[u][m]+=d;let _=rf(e).end;return e[u][m]-=d,_.map((x,g)=>(x-l[g])/d*(m==="L"?1:.06))}),h=[0,1,2].map(u=>[0,1,2].map(m=>c.reduce((d,_)=>d+_[u]*_[m],u===m?1e-4:0))),f=ly(h,l.map(u=>-u));n.forEach(([u,m],d)=>{e[u][m]+=(c[d][0]*f[0]+c[d][1]*f[1]+c[d][2]*f[2])*(m==="L"?1:.06)})}this.segs=e;let{out:s,end:r,len:a}=rf(e);this.sample(s,r,a,r),this.buildSplits(t),this.buildJumps(t)}sample(t,e,n,s){this.residual=Math.hypot(...e);let r=this.n=Math.round(n/2);this.length=n,this.ds=n/r;let a=()=>new Float32Array(r*3),o=()=>new Float32Array(r);Object.assign(this,{P:a(),T:a(),U:a(),R:a(),k:o(),kn:o(),w:o(),tun:o(),loop:o(),cork:o()});let l=0;for(let u=0;u<r;u++){let m=u*this.ds;for(;l<t.length-1&&t[l+1].s<=m;)l++;let d=t[l],_=t[(l+1)%t.length],x=l+1<t.length?t[l+1].s:n,g=(m-d.s)/(x-d.s),M=(y,S)=>[0,1,2].map(b=>y[b]+(S[b]-y[b])*g),C=l+1<t.length?_.p:s,E=M(d.p,C).map((y,S)=>y-e[S]*(m/n)),T=Qc(M(d.T,_.T)),w=M(d.N,_.N),p=Qc(_o(T,w));w=_o(p,T),this.P.set(E,u*3),this.T.set(T,u*3),this.U.set(w,u*3),this.R.set(p,u*3),this.w[u]=d.w+((l+1<t.length?_.w:t[0].w)-d.w)*g,this.tun[u]=d.tun,this.loop[u]=d.loop,this.cork[u]=d.cork}let c=o(),h=o(),f=(u,m)=>(m=(m%r+r)%r*3,[u[m],u[m+1],u[m+2]]);for(let u=0;u<r;u++){let m=f(this.T,u-1),d=f(this.T,u+1),_=[0,1,2].map(x=>(d[x]-m[x])/(2*this.ds));c[u]=af(_,f(this.R,u)),h[u]=af(_,f(this.U,u))}for(let u=0;u<r;u++){let m=0,d=0;for(let _=-4;_<=4;_++){let x=(u+_+r)%r;m+=c[x],d+=h[x]}this.k[u]=m/9,this.kn[u]=d/9}this._f={p:[0,0,0],t:[0,0,0],u:[0,0,0],r:[0,0,0]}}buildSplits(t){let e=this.n,n=()=>new Float32Array(e);this.ext=[0,1].map(()=>({gap:n(),cw:n(),el:n()})),this.splits=[];let s;if(this.segs){let r=0,a=this.segs.map(l=>{let c=r;return r+=l.L,c}),o=this.length/r;s=(t.splits||[]).map(l=>{let c=this.segs[l.seg];return{...l,from:a[l.seg]*o,to:(a[l.seg]+c.L)*o,right:c.y>0}})}else s=t.points.map((r,a)=>r.cut?this.bend(a,r):null).filter(Boolean);for(let r of s){let a=r.from-215,o=r.to+150,l=o-a,c=r.right?1:0,h=this.ext[c],f=r.w||13;this.splits.push({turn:r.turn,peak:r.peak,point:r.point,a,b:o,side:c,sg:c?1:-1,tun:r.tun?[a+270,o-230]:null,gapA:a+95,gapB:o-60});for(let u=0;u<e;u++){let m=this.wrap(u*this.ds-a);if(m>l)continue;let d=l-m;h.cw[u]=f*Math.min(xi(0,80,m),xi(0,70,d)),h.gap[u]=21*Math.min(xi(80,250,m),xi(50,200,d)),h.el[u]=(r.elev||0)*Math.min(xi(170,270,m),xi(120,220,d))}}}buildJumps(t){let e;if(this.segs){let s=0,r=this.segs.map(o=>{let l=s;return s+=o.L,l}),a=this.length/s;e=(t.jumps||[]).map(o=>({...o,s:(r[o.seg]+o.at)*a}))}else e=t.points.map((s,r)=>s.jump?{type:oy[s.jump-1]||"gap",s:this.raw[r*(this.raw.length/t.points.length)].s,x:r%2?4:-4,point:r}:null).filter(Boolean);this.jumps=[],this.hops=[];let n=s=>Math.round(s/this.ds/6)*6*this.ds;for(let s of e.sort((r,a)=>r.s-a.s)){if(s.type==="hop"){this.hops.push({s:this.wrap(s.s),x:s.x||0,hw:4.4,L:22,h:3.4,T:1.1,point:s.point,hop:1});continue}let r=s.type==="drop";this.jumps.push({s:n(this.wrap(s.s)),L:r?150:50,h:r?14:6.5,gap:r?0:24*this.ds,depth:20,T:r?1.55:1.45,drop:r,point:s.point})}}rise(t){for(let e of this.jumps){let n=this.gap(e.s,t);if(!(n<-e.L||n>=e.gap&&n>.001)){if(n<=.001){let s=1+Math.min(0,n)/e.L;return e.h*(e.drop?xi(0,.86,s):s**1.5)}return-e.depth*Math.min(1,n/3,(e.gap-n)/3)}}return 0}lip(t,e){for(let n of this.jumps)if(this.gap(t,n.s)>=0&&this.gap(n.s,e)>.001&&e-t<60)return n;return null}nearJump(t,e=20,n=150){for(let s of this.jumps){let r=this.gap(s.s,t);if(r>-s.L-e&&r<s.gap+n)return!0}for(let s of this.hops){let r=this.gap(s.s,t);if(r>-s.L-e&&r<Math.min(70,n))return!0}return!1}bend(t,e){let n=this.n,s=this.raw[t*(this.raw.length/this.def.points.length)].s,r=Math.round(s/this.ds),a=u=>this.k[(u%n+n)%n],o=r;for(let u=r-55;u<=r+55;u++)Math.abs(a(u))>Math.abs(a(o))&&(o=u);let l=Math.sign(a(o))||1,c=o,h=o,f=0;for(;a(c-1)*l>.0011&&o-c<n/3;)c--;for(;a(h+1)*l>.0011&&h-o<n/3;)h++;for(let u=c;u<=h;u++)f+=Math.abs(a(u))*this.ds;return{from:c*this.ds,to:h*this.ds,right:l>0,turn:f,peak:Math.abs(a(o)),elev:e.cel||0,tun:e.ctun?1:0,point:t}}bounds(t,e){let n=this.scalar(this.w,t),s=-n,r=n;for(let a of[0,1]){let o=this.ext[a],l=this.scalar(o.cw,t);if(l<.05)continue;let c=this.scalar(o.gap,t),h=a?e:-e,f,u;c<2?(f=-n,u=n+c+l):h>n+c/2?(f=n+c,u=n+c+l):(f=-n,u=n),a?(r=u,f>0&&(s=f)):(s=-u,f>0&&(r=-f))}return[s,r]}inLane(t,e){let n=this.scalar(this.w,t);for(let s of[0,1]){let r=this.scalar(this.ext[s].gap,t);if(r>2&&(s?e:-e)>n+r/2)return s?1:-1}return 0}floor(t,e){return this.lane(t,e)+(this.jumps.length?this.rise(t):0)}over(t,e,n,s){return this.point(t,e,n-Math.min(0,this.rise(t)),s)}high(t,e,n,s){return this.point(t,e,n-this.rise(t),s)}lane(t,e){let n=this.ext[e>0?1:0],s=this.scalar(n.el,t);if(!s)return 0;let r=this.scalar(this.w,t),a=this.scalar(n.gap,t);return s*xi(r,r+Math.max(1,a),Math.abs(e))}wrap(t){let e=this.length;return(t%e+e)%e}gap(t,e){let n=this.length,s=this.wrap(e-t);return s>n/2?s-n:s}scalar(t,e){let n=this.wrap(e)/this.ds,s=Math.floor(n)%this.n,r=n-Math.floor(n),a=(s+1)%this.n;return t[s]+(t[a]-t[s])*r}frame(t,e=this._f){let n=this.wrap(t)/this.ds,s=Math.floor(n)%this.n,r=n-Math.floor(n),a=s*3,o=(s+1)%this.n*3;for(let l=0;l<3;l++)e.p[l]=this.P[a+l]+(this.P[o+l]-this.P[a+l])*r,e.t[l]=this.T[a+l]+(this.T[o+l]-this.T[a+l])*r,e.u[l]=this.U[a+l]+(this.U[o+l]-this.U[a+l])*r,e.r[l]=this.R[a+l]+(this.R[o+l]-this.R[a+l])*r;return e}point(t,e,n,s){let r=this.frame(t);return n+=this.floor(t,e),s.set(r.p[0]+r.r[0]*e+r.u[0]*n,r.p[1]+r.r[1]*e+r.u[1]*n,r.p[2]+r.r[2]*e+r.u[2]*n),s}};To();Ni();Ni();var Eo=J,mr=i=>new Lt(i),tm="uniform vec3 fogC;uniform float fogD;varying vec3 P;vec3 haze(vec3 c){return mix(c,fogC,1.-exp(-distance(P,cameraPosition)*fogD));}";function uf(i,t){let e=[],n=[],s=[],r=new Eo;i.forEach((o,l)=>{for(let c of[0,1])t(o,c,r),e.push(r.x,r.y,r.z),n.push(c,o.v);if(l){let c=l*2-2;s.push(c,c+1,c+2,c+1,c+3,c+2)}});let a=new ye;return a.setAttribute("position",new Zt(e,3)),a.setAttribute("uv",new Zt(n,2)),a.setIndex(s),a}function em(i,t,e,n,{Builder:s,basis:r}){let a=new We;if(!i.jumps.length&&!i.hops.length)return a;let o=e.sc.value.clone().multiplyScalar(.2).add(e.skyA.value.clone().multiplyScalar(.6)),l=new xe({side:hn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{time:e.time,fogC:e.fogC,fogD:e.fogD,acc:{value:mr(t.accent)},lit:{value:mr(t.light)},day:{value:o},base:{value:mr(t.struct[2])}},vertexShader:"attribute vec2 size;varying vec2 v,z;varying vec3 P;void main(){v=uv;z=size;P=position;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}",fragmentShader:`precision highp float;${tm}uniform vec3 acc,lit,day,base;uniform float time;varying vec2 v,z;
      void main(){float x=(v.x-.5)*z.x,y=v.y,ed=z.x*.5-abs(x);float px=fwidth(y)+fwidth(x)+.001;vec3 c=base*day*1.4*(.8+.2*step(.06,fract(y/3.)));
       float cell=z.x>12.?z.x/3.:z.x,xx=z.x>12.?mod(x+z.x*.5,cell)-cell*.5:x;float q=fract((y+abs(xx)*.9)/7.-time*1.6);float ch=smoothstep(0.,.03+px*.1,q)*smoothstep(.42,.38,q)*smoothstep(cell*.42,cell*.42-.3,abs(xx));
       float on=smoothstep(z.y-46.,z.y-34.,y);c=mix(c,acc*(day+.75),ch*on);float rim=step(ed,.55)*step(fract(y/2.4),.5);c=mix(c,vec3(.95)*day,rim);float lip=smoothstep(z.y-1.7,z.y-1.4,y);c=mix(c,lit*2.6,lip);gl_FragColor=vec4(haze(c),1.);}`}),c=(d,_,x)=>{let g=d.attributes.position.count,M=new Float32Array(g*2);for(let C=0;C<g;C++)M.set([_,x],C*2);d.setAttribute("size",new ee(M,2)),a.add(new ge(d,l))},[h,f,u]=t.struct,m=[];for(let d of i.jumps){let _=Math.min(d.L,62),x=[];for(let E=-_;E<0;E+=2)x.push({s:d.s+E,v:_+E});x.push({s:d.s,v:_});let g=i.scalar(i.w,d.s)-.9;c(uf(x,(E,T,w)=>i.point(E.s,T?g:-g,.1,w)),g*2,_);let M=new s;M.box(g*2,1.1,.7,0,-.55,.2,u).box(g*2,.22,.2,0,-.3,-.2,t.accent,1.2);for(let E of[1,-1])M.box(1.5,17,1.8,E*(g+1.7),5,0,u,0,0,E*-.12).box(.4,13,.4,E*(g+.95),6.2,.9,t.accent,1.5,0,E*-.12).box(2.4,1.2,2.6,E*(g+2.7),13.6,0,h).box(1.6,.4,.4,E*(g+2.7),13.6,1.4,t.light,1.6);let C=new ge(M.geo(),n);if(C.applyMatrix4(r(i,d.s,0,0)),a.add(C),d.gap){let E=new s,T=i.scalar(i.w,d.s+d.gap)-.9;E.box(T*2,.5,1.4,0,-.1,0,u).box(T*2,.14,.5,0,.2,.2,t.light,1.1);let w=new ge(E.geo(),n);w.applyMatrix4(r(i,d.s+d.gap+.8,0,0)),a.add(w);let p=[];for(let S=0;S<=8;S++)p.push({s:d.s-5+S*(d.gap+10)/8,v:S*(d.gap+10)/8});let y=g+32;m.push([uf(p,(S,b,A)=>i.high(S.s,b?y:-y,-d.depth+5.5,A)),y*2,d.gap+10])}}if(m.length){let d=t.lava?0:t.ice?1:2,_=new xe({side:hn,uniforms:{time:e.time,fogC:e.fogC,fogD:e.fogD,ck:e.ck,day:{value:o},k:{value:d},deep:{value:mr(["#1a0703","#062844","#2a130b"][d])},top:{value:mr(["#ff5a12","#7fd0ff","#b0704a"][d])}},vertexShader:"attribute vec2 size;varying vec2 v;varying vec3 P;void main(){v=vec2((uv.x-.5)*size.x,uv.y);P=position;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}",fragmentShader:`precision highp float;${tm}uniform sampler2D ck;uniform float time,k;uniform vec3 day,deep,top;varying vec2 v;void main(){vec2 f=v+vec2(time*1.7,sin(time*.4+v.x*.1)*1.5);float a=texture2D(ck,f/19.).r,b=texture2D(ck,f/47.+.3-time*.004).r;vec3 c;
        if(k<.5){float h=smoothstep(.5,.06,a)+smoothstep(.55,.15,b)*.8;c=deep+top*(.35+h*1.9)+vec3(1.,.62,.15)*pow(clamp(h,0.,1.4),4.)*1.6;}
        else if(k<1.5){float h=smoothstep(.42,.1,a)*.6+smoothstep(.5,.2,b)*.35;c=mix(deep,top,.12+h)*(day+.35);}
        else{float h=.5+.5*sin(v.x*.13+time*.5+b*5.)*sin(v.y*.17-time*.3+a*2.);c=mix(deep,top,.18+.5*h)*(day+.12);}
        gl_FragColor=vec4(haze(c),1.);}`});for(let[x,g,M]of m){let C=x.attributes.position.count,E=new Float32Array(C*2);for(let T=0;T<C;T++)E.set([g,M],T*2);x.setAttribute("size",new ee(E,2)),a.add(new ge(x,_))}}for(let d of i.hops){let _=[],x=T=>d.h*Math.max(0,1+T/d.L)**1.3;for(let T=0;T<=8;T++){let w=-d.L+d.L*T/8;_.push({s:d.s+w,v:d.L+w,d:w})}c(uf(_,(T,w,p)=>i.point(T.s,d.x+(w?d.hw:-d.hw),x(T.d)+.16,p)),d.hw*2,d.L);let M=new s,C=6;for(let T of[1,-1]){for(let w=0;w<C;w++){let p=-d.L*(1-(w+.5)/C),y=x(p);M.box(.5,y+.5,d.L/C+.1,T*(d.hw+.1),y/2-.1,-p,u)}M.box(.7,4.6,.7,T*(d.hw+.5),2.1,0,h).box(.34,1.2,.34,T*(d.hw+.5),5,0,t.accent,1.6)}M.box(d.hw*2,d.h,.4,0,d.h/2-.1,.1,u).box(d.hw*2,.3,.3,0,d.h-.3,-.2,t.accent,1.2);let E=new ge(M.geo(),n);E.applyMatrix4(r(i,d.s,d.x,0)),a.add(E)}return a}var ih=class{constructor(t,e,n){let s=t.rings,r=new or(4.6,.3,8,40);this.list=s,this.k=s.map(()=>0),this.col=new Hn(new Float32Array(s.length||1),1),r.setAttribute("k",this.col),this.u={time:{value:0},acc:{value:mr(n.accent)},lit:{value:mr(n.light)}},this.mesh=new cn(r,new xe({uniforms:this.u,vertexShader:"attribute float k;varying float a,q;void main(){a=atan(position.y,position.x);q=k;vec3 p=position*(1.+k*.35);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);}",fragmentShader:"uniform float time;uniform vec3 acc,lit;varying float a,q;void main(){float s=smoothstep(.35,.65,fract(a*1.2732-time*1.1));gl_FragColor=vec4(mix(acc,lit,s)*(1.7+1.2*s+q*5.),1.);}"}),Math.max(1,s.length)),this.mesh.count=s.length,this.mesh.frustumCulled=!1;let a=new $t,o=new Eo,l=new Eo,c=new Eo,h=new Eo;s.forEach((f,u)=>{let m=e.frame(f.s);l.set(...m.r).normalize(),c.set(...m.u).normalize(),h.set(...m.t).normalize().negate(),e.high(f.s,f.x,f.h,o),a.makeBasis(l,c,h).setPosition(o),this.mesh.setMatrixAt(u,a)})}take(t){let e=this.list.findIndex(n=>n.s===t.s);e>=0&&(this.k[e]=1)}update(t,e){this.u.time.value=t;let n=!1;this.k=this.k.map((s,r)=>(s&&(n=!0),s=Math.max(0,s-e*2.2),this.col.array[r]=s,s)),n&&(this.col.needsUpdate=!0)}};var Qe=i=>new Lt(i),ki=J,nm={rust:{neb:["#2a1710","#5a2c18","#a8603a"],nebAmt:.2,day:1,zen:"#6f6f86",hor:"#f0c49c",sun:"#ffe0b8",sunDir:[.55,.92,-.42],sunPow:5,disc:1,sunFog:"#ffb070",tex:["cliff","sand"],wallTint:"#ffffff",wallK:1.7,gndTint:"#ffc9a4",gndK:2.5,fog:"#d2a384",fogD:.00135,skyAmb:"#a9a6bb",gndAmb:"#b06a44",ambK:1.25,wallH:74,terrace:1,rocks:760,dust:"#e2b08a",accent:"#ff5a1c",light:"#ffe2b8",struct:["#e8dccb","#ff5a1c","#3b302b"],eg:1,planet:{dir:[-.5,.42,-.78],r:.13,cols:["#d8b49a","#9a6a52","#6a4436","#f0dcc8"],band:0,warp:2,atm:"#f0c09a",haze:.55},moon:{dir:[.35,.6,-.7],r:.035,cols:["#cbb8a8","#8a7466","#5e4c42","#e8dccf"],band:0,warp:2,atm:"#e8c4a4",haze:.5}},cinder:{neb:["#0c0506","#38110d","#8a2c10"],nebAmt:.6,day:.75,zen:"#1c0c0e",hor:"#9a4424",sun:"#ffb487",sunDir:[-.5,.8,-.45],sunPow:5.2,disc:1,sunFog:"#ff6a24",tex:["basalt","ash"],wallTint:"#d8c8c4",wallK:4.2,gndTint:"#b09c98",gndK:1.7,sat:.7,fog:"#5e2214",fogD:.0019,skyAmb:"#8c7078",gndAmb:"#b04a20",ambK:1.3,wallH:88,rocks:760,dust:"#7a5a52",lava:1,accent:"#ffb11f",light:"#ffc27a",struct:["#8a7f7c","#ffb11f","#241f20"],eg:.8,bloom:.85,planet:{dir:[-.35,.36,-.86],r:.3,cols:["#e0a070","#a8502c","#5a2418","#f8d8a8"],band:7,warp:.9,atm:"#ff8a4a",haze:.5},moon:{dir:[.6,.4,-.65],r:.06,cols:["#7a4a3c","#4a2a24","#2e1a16","#a87a64"],band:0,warp:2.4,atm:"#ff8a5a",haze:.35}},glass:{neb:["#050a1c","#1b2f6a","#7a6ac8"],nebAmt:.9,day:.42,zen:"#0e2350",hor:"#7fb4d8",sun:"#fff0e0",sunDir:[.5,.85,.5],sunPow:5,disc:1,sunFog:"#cfe4ff",tex:["icewall","snow"],wallTint:"#8fc4e8",wallK:1.05,gndTint:"#dcecfa",gndK:.95,sat:.12,fog:"#7da6c8",fogD:.00135,skyAmb:"#7fb0dc",gndAmb:"#7a9ab8",ambK:1.05,wallH:82,rocks:700,dust:"#e4f0fa",ice:1,accent:"#ff3d6e",light:"#e4f6ff",struct:["#e4ecf5","#ff3d6e","#2c3a5a"],eg:.9,bloom:.85,planet:{dir:[.28,.34,-.9],r:.33,cols:["#f4e4cc","#c8a88a","#8a7a9a","#fff6e8"],band:9,warp:.6,ring:1,ringCol:["#f0e2cf","#a08cb0"],atm:"#cfe0ff",tilt:-.55,haze:.5},moon:{dir:[-.7,.45,-.4],r:.07,cols:["#cfe0f0","#8aa4c0","#5a708c","#ffffff"],band:0,warp:2,atm:"#d8ecff",haze:.25}}},ff=`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n3(p);p=p*2.03+7.1;a*=.5;}return s;}`;function im(i,t,e){let n=new We,s=new ki(...t.sunDir).normalize(),r=new xe({side:gn,depthWrite:!1,uniforms:{a:{value:Qe(t.neb[0])},b:{value:Qe(t.neb[1])},c:{value:Qe(t.neb[2])},amt:{value:t.nebAmt},sd:{value:s},sc:{value:Qe(t.sun)},disc:{value:t.disc},zen:{value:Qe(t.zen)},hor:{value:Qe(t.hor)},fogC:{value:Qe(t.fog)},sf:{value:Qe(t.sunFog)},day:{value:t.day}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:ff+`varying vec3 d;uniform vec3 a,b,c,sd,sc;uniform vec3 zen,hor,fogC,sf;uniform float amt,disc,day;void main(){vec3 v=normalize(d);
      vec3 q=v*2.1+vec3(3.1,1.7,9.2);float w=fbm(q*1.3);float n=fbm(q+w*1.7);float m=fbm(q*2.4-w*2.+4.);
      float cloud=smoothstep(.36,.78,n);float dust=smoothstep(.42,.7,m);
      vec3 col=mix(a*.5,b,cloud*amt)+c*pow(cloud,2.2)*smoothstep(.35,.75,w)*amt*1.15;col*=1.-dust*.72;
      float s=max(dot(v,sd),0.);col+=sc*(pow(s,14.)*.22+pow(s,180.)*1.1*disc);
      vec3 g=v*210.;float st=h31(floor(g));vec3 f=fract(g)-.5;col+=step(.9972,st)*smoothstep(.32,.0,length(f))*(.35+fract(st*7919.)*1.4);
      float e=max(v.y,0.);float air=mix(day,1.,exp(-e*7.));vec3 sky=mix(hor,zen,pow(e,.5));float wisp=fbm(vec3(v.xz/(e+.22)*1.7,2.));sky*=.86+.34*wisp;sky=mix(fogC,sky,smoothstep(0.,.16,v.y));
      col=mix(col,sky,air);col+=sf*(pow(s,5.)*.32+pow(s,40.)*.5)*air+sc*(pow(s,300.)*2.+smoothstep(.9994,.9997,s)*22.)*disc;
      gl_FragColor=vec4(col+(h31(d*991.)-.5)*.004,1.);}`}),a=new ge(new ps(100,100,100),r),o=new Ci;o.add(a);let l=p=>new fr(p,{type:Gn,generateMipmaps:!0,minFilter:gi}),c=l(e>0?1024:512);new gs(.1,1e3,c).update(i,o);let f=2600,u=new Float32Array(f*3),m=new Float32Array(f),d=new ki;for(let p=0;p<f;p++)d.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(9e3),d.toArray(u,p*3),m[p]=.7+Math.pow(Math.random(),7)*3.2;let _=new ye;_.setAttribute("position",new ee(u,3)),_.setAttribute("sz",new ee(m,1));let x=new Us(_,new xe({uniforms:{px:{value:1},dim:{value:Math.max(0,1-t.day*1.15)}},depthWrite:!1,transparent:!0,blending:Hs,vertexShader:"attribute float sz;uniform float px;varying float b,el;void main(){b=sz;el=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=(1.+sz)*px;}",fragmentShader:"varying float b,el;uniform float dim;void main(){float r=length(gl_PointCoord-.5)*2.;float k=smoothstep(1.,.1,r);gl_FragColor=vec4(vec3(1.,.97,.92)*k*b*.55*dim*smoothstep(.02,.35,el),1.);}"}));x.frustumCulled=!1,x.renderOrder=-10,n.add(x);let g=(p,y)=>{let S=new We,b=new ki(...p.dir).normalize(),A=y*p.r;S.position.copy(b).multiplyScalar(y);let P=xy(i,p,e),I=new xe({depthWrite:!1,uniforms:{t:{value:P},sd:{value:s},sc:{value:Qe(t.sun)},atm:{value:Qe(p.atm)},star:{value:p.star||0},ring:{value:p.ring||0},rn:{value:new ki(0,1,0)},R:{value:A},hz:{value:p.haze||0},zen:{value:Qe(t.zen)},hor:{value:Qe(t.hor)}},vertexShader:"varying vec2 u;varying vec3 n,w,o;void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;o=mat3(modelMatrix)*position;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec2 u;varying vec3 n,w,o;uniform sampler2D t;uniform vec3 sd,sc,atm,rn;uniform vec3 zen,hor;uniform float star,ring,R,hz;void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);
        vec3 c=texture2D(t,u).rgb;c*=c;float nv=max(dot(N,V),0.),l=dot(N,sd);
        if(star>.5){vec3 e=c*(.42+1.25*c*c)*(.35+.9*pow(nv+1e-4,.7));gl_FragColor=vec4(e+atm*pow(1.-nv,3.)*.8,1.);return;}
        float d=smoothstep(-.12,.75,l);
        if(ring>.5){float k=dot(sd,rn);float tt=-dot(o,rn)/k;vec3 h=o+sd*tt;float rr=length(h)/R;if(tt>0.)d*=1.-.7*smoothstep(1.3,1.4,rr)*smoothstep(2.35,2.25,rr);}
        vec3 col=c*sc*d*1.9+c*.012;col+=atm*pow(1.-nv,3.2)*smoothstep(-.25,.5,l)*1.1;float e=max(-V.y,0.);col=mix(col,mix(hor,zen,pow(e,.5)),clamp(hz+exp(-e*9.),0.,1.));gl_FragColor=vec4(col,1.);}`}),O=new ge(new jr(A,96,64),I);O.renderOrder=-8;let z=new ge(new jr(A*(p.star?1.28:1.06),64,40),new xe({side:gn,depthWrite:!1,transparent:!0,blending:Hs,uniforms:{sd:{value:s},atm:{value:Qe(p.atm)},star:{value:p.star||0}},vertexShader:"varying vec3 n,w;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"varying vec3 n,w;uniform vec3 sd,atm;uniform float star;void main(){float k=max(dot(normalize(n),normalize(w-cameraPosition)),0.);float l=star>.5?1.:smoothstep(-.35,.6,dot(normalize(n),sd));gl_FragColor=vec4(atm*pow(k,star>.5?3.2:2.)*l*(star>.5?.9:1.7),1.);}"}));z.renderOrder=-9;let B=new We;if(B.rotation.set(.32,.4,p.tilt||.2),B.add(O,z),S.add(B),p.ring){let L=new ja(A*1.32,A*2.35,160,1);L.rotateX(-Math.PI/2);let K=new xe({side:hn,transparent:!0,depthWrite:!1,uniforms:{sd:{value:s},sc:{value:Qe(t.sun)},a:{value:Qe(p.ringCol[0])},b:{value:Qe(p.ringCol[1])},R:{value:A}},vertexShader:"varying vec3 o;varying vec3 w;void main(){o=position;w=mat3(modelMatrix)*position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:ff+`varying vec3 o,w;uniform vec3 sd,sc,a,b;uniform float R;void main(){float r=length(o)/R;float x=(r-1.32)/1.03;
          float n=n3(vec3(r*26.,0.,1.))*.5+n3(vec3(r*83.,3.,1.))*.3+n3(vec3(r*210.,9.,1.))*.2;float al=smoothstep(0.,.05,x)*smoothstep(1.,.93,x)*smoothstep(.22,.62,n);al*=1.-.85*smoothstep(.015,.0,abs(x-.62));
          float tt=dot(w,sd);float sh=length(w-sd*tt)/R;float lit=tt<0.?smoothstep(.93,1.05,sh):1.;gl_FragColor=vec4(mix(b,a,n)*sc*lit*1.25,al*${p.haze?".55":".9"});}`}),H=new ge(L,K);H.renderOrder=-7,B.add(H),B.updateMatrixWorld(!0),I.uniforms.rn.value.set(0,1,0).transformDirection(B.matrixWorld)}return S.userData.spin=O,S};n.add(g(t.planet,8e3),g(t.moon,8600));let M=new Ci;M.background=c.texture,M.add(n);let C=l(256);new gs(1,2e4,C).update(i,M),M.remove(n);let T=new ia(i),w=T.fromCubemap(C.texture);return T.dispose(),r.dispose(),a.geometry.dispose(),w.texture.userData.k=t.day>.9?.55:1.3,{group:n,stars:x,background:c.texture,cube:C.texture,env:w.texture,sunDir:s,dispose(){c.dispose(),C.dispose(),w.dispose(),ha(n)}}}function xy(i,t,e){let n=e>0?2048:1024,s=new Ke(n,n/2,{generateMipmaps:!0,minFilter:gi,depthBuffer:!1});s.texture.wrapS=Ls,s.texture.anisotropy=4;let r=new xe({depthTest:!1,uniforms:{c:{value:t.cols.map(Qe)},band:{value:t.band},warp:{value:t.warp}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:ff+`varying vec2 u;uniform vec3 c[4];uniform float band,warp;void main(){float th=u.x*6.28318,ph=(u.y-.5)*3.14159;
      vec3 v=vec3(cos(ph)*cos(th),sin(ph),cos(ph)*sin(th));vec3 s=band>.5?v*vec3(1.6,7.,1.6):v*2.6;float w=fbm(s+4.);float w2=fbm(s*2.+w*2.*warp+9.);
      float k=band>.5?.5+.5*sin(v.y*band*3.1+(w-.5)*4.*warp+(w2-.5)*2.*warp):smoothstep(.25,.75,w2+(w-.5)*.6);
      vec3 col=mix(c[1],c[0],k);col=mix(col,c[2],smoothstep(.52,.72,fbm(s*1.7+w2*warp+20.))*.8);col=mix(col,c[3],smoothstep(.6,.78,w2)*.7);
      col*=.8+.4*fbm(v*22.+w*3.);gl_FragColor=vec4(sqrt(col),1.);}`}),a=new Ci;return a.add(new ge(new pi(2,2),r)),i.setRenderTarget(s),i.render(a,new ms),i.setRenderTarget(null),r.dispose(),s.texture}function ha(i){i.traverse(t=>{t.geometry&&t.geometry.dispose();for(let e of[].concat(t.material||[])){for(let n in e)e[n]&&e[n].isTexture&&!e[n].isCubeTexture&&n!=="envMap"&&e[n].dispose();e.dispose()}t.isInstancedMesh&&t.dispose()})}var Xs=class{constructor(){this.p=[],this.n=[],this.c=[],this.g=[]}add(t,e,n,s=0){let r=t.index?t.toNonIndexed():t.clone();e&&r.applyMatrix4(e);let a=Qe(n),o=r.attributes.position.array,l=r.attributes.normal.array;for(let c=0;c<o.length;c++)this.p.push(o[c]),this.n.push(l[c]);for(let c=0;c<o.length/3;c++)this.c.push(a.r,a.g,a.b),this.g.push(s);return t.dispose(),r.dispose(),this}box(t,e,n,s,r,a,o,l,c=0,h=0,f=0){return this.add(new ps(t,e,n),new $t().compose(new ki(s,r,a),new mn().setFromEuler(new Sn(f,c,h)),new ki(1,1,1)),o,l)}geo(){let t=new ye;return t.setAttribute("position",new Zt(this.p,3)),t.setAttribute("normal",new Zt(this.n,3)),t.setAttribute("color",new Zt(this.c,3)),t.setAttribute("glow",new Zt(this.g,1)),t}};function vy(i){return new xe({uniforms:{env:i.env,sd:i.sd,sc:i.sc,lit:i.lit,time:i.time,fogC:i.fogC,sunF:i.sunF,fogD:i.fogD},vertexShader:`attribute vec3 color;attribute float glow;varying vec3 K,N,O,P;varying float G;void main(){K=color;G=glow;O=position;mat4 m=modelMatrix;
      #ifdef USE_INSTANCING
      m=m*instanceMatrix;
      #endif
      vec4 q=m*vec4(position,1.);P=q.xyz;N=normalize(mat3(m)*normal);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`precision highp float;varying vec3 K,N,O,P;varying float G;uniform samplerCube env;uniform vec3 sd,sc,lit,fogC,sunF;uniform float time,fogD;
      float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      void main(){vec3 n=normalize(N),V=normalize(cameraPosition-P);vec3 c=K;vec3 em=vec3(0.);
        if(G>.01)em=K*G*2.4;else if(G<-.5){vec2 q=vec2(O.x+O.z*1.0,O.y)*vec2(.16,.22)*(-G);vec2 i=floor(q),f=fract(q);float fw=max(fwidth(q.x),fwidth(q.y));float far=smoothstep(.25,.8,fw);
          float win=step(.18,f.x)*step(f.x,.82)*step(.3,f.y)*step(f.y,.7);float on=step(.62,h2(i));em=lit*mix(win*on,.1,far)*1.5;c*=mix(1.-win*.6,.8,far);}
        float F=.04+.5*pow(1.-max(dot(n,V),0.),5.);
        vec3 o=c*(sc*max(dot(n,sd),0.)*.3183+textureLod(env,n,6.).rgb*1.4+lit*.02)+textureLod(env,reflect(-V,n),3.).rgb*F+em;vec3 d=P-cameraPosition;float r=length(d);d/=r;float sn=max(dot(d,sd),0.);o=mix(o,fogC+sunF*pow(sn,5.)*.55,1.-exp(-r*fogD));gl_FragColor=vec4(o,1.);}`})}function ca(i,t,e,n,s=1,r=new $t){let a=i.frame(t),o=new ki;i.point(t,e,n,o);let l=new ki(...a.r).normalize(),c=new ki(...a.u).normalize(),h=new ki(...a.t).normalize();return r.makeBasis(l.multiplyScalar(s),c.multiplyScalar(s),h.multiplyScalar(-s)),r.setPosition(o)}function sm(i,t,e,n,s){let r=new We,a=vy(n),[o,l,c]=t.struct,h=i.length,f=i.w[0],u=(S,b)=>{let A=new cn(S,a,b.length);b.forEach((P,I)=>A.setMatrixAt(I,P)),A.frustumCulled=!1,r.add(A)},m=new Xs;m.box(.5,1.5,.5,0,.5,0,c).box(.36,.22,.36,0,1.35,0,t.accent,1.1).box(.8,.3,.8,0,0,0,o);let d=[];for(let S=6;S<h;S+=26){if(i.rise(S)<-1)continue;let b=new Set,A=i.scalar(i.w,S);for(let P of[0,-A-60,A+60])for(let I of i.bounds(S,P)){let O=Math.round(I);b.has(O)||(b.add(O),d.push(ca(i,S,I+(I>0?.3:-.3),0)))}}u(m.geo(),d);let _=new Xs;for(let S of[1,-1])_.box(.25,5,.25,S*2.4,2,.2,c);_.box(6.2,2.6,.3,0,3.6,0,"#0c0b0c");for(let S of[-1.6,.2])_.box(1.9,.5,.12,S+.6,4.15,.22,t.accent,1,0,-.75).box(1.9,.5,.12,S+.6,3.05,.22,t.accent,1,0,.75);let x=[];for(let S=60;S<h;S+=34){let b=i.scalar(i.k,S);if(Math.abs(b)<.0036||i.scalar(i.tun,S)>0||i.rise(S)<-1)continue;let A=b>0?-1:1,P=ca(i,S,A*(i.scalar(i.w,S)+3),.6);b<0&&P.multiply(new $t().makeRotationZ(Math.PI).setPosition(0,7.2,0)),x.push(P)}x.length&&u(_.geo(),x);let g=new Xs;g.box(3.2,.3,.9,0,0,0,c).box(2.8,.16,.6,0,-.2,0,t.light,1.5);let M=[];for(let[S,b]of s.lamps)M.push(ca(i,S,b.xc(S),b.H-1.1));M.length&&u(g.geo(),M);let C=new Xs,E=f+3;C.box(2.6,24,5,-E,7,0,o,-1.4).box(2.6,24,5,E,7,0,o,-1.4).box(E*2+8,5.4,4,0,17,0,l).box(E*2+12,1,6,0,20.3,0,c).box(E*2-3,.3,.6,0,14.1,0,t.light,1.2);for(let S of[1,-1]){C.box(26,1.4,2,S*(E+11),22,0,c,0,0,S*.42);for(let b=0;b<4;b++)C.box(1,1,60,S*(E+2),1+b*2.6,36,b%2?c:o).box(.3,.3,60,S*(E+1.4),1.7+b*2.6,36,b%2?t.accent:t.light,.8)}let T=new ge(C.geo(),a);T.applyMatrix4(ca(i,0,0,0)),r.add(T);for(let S of i.splits){let b=S.gapA+95,A=i.ext[S.side],P=i.scalar(i.w,b),I=i.scalar(A.gap,b),O=i.scalar(A.cw,b),z=new Xs;for(let L of[1,-1])z.box(.6,10,.8,L*(O/2+.6),4,0,c).box(.25,8,.25,L*(O/2+.2),4.4,.4,t.accent,1.3);z.box(O+2.4,.5,.9,0,6.9,0,c);let B=new ge(z.geo(),a);B.applyMatrix4(ca(i,b,S.sg*(P+I+O/2),0)),r.add(B),S.sign={s:b,x:S.sg*(P+I+O/2),w:O}}let w=new io(Qe(t.sun),t.sunPow*.55);w.position.copy(e.sunDir).multiplyScalar(100),r.add(w),r.add(new eo(Qe(t.skyAmb),Qe(t.gndAmb),1.6)),r.add(em(i,t,n,a,{Builder:Xs,basis:ca}));let p=11,y=()=>(p=p*16807%2147483647)/2147483647;return r.add(yy(i,t,y)),{group:r,sunL:w}}var _y=[["TETHER","Hold on."],["Null-G Cola","It never settles"],["OORT FREIGHT","Worth the wait"],["Lagrange 5","Homes that stay put"],["PERIGEE LEAGUE","Season nine"],["Helio+","Drink the sun"],["HARD VACUUM","Suits since 2071"],["SHORT CUT","Mind the rocks"]];function yy(i,t,e){let n=document.createElement("canvas");n.width=1024,n.height=1024;let s=n.getContext("2d"),r=[[t.accent,"#0d0d10"],["#f4f0e6","#0d0d10"],["#0d0d10","#f4f0e6"],[t.struct[2],"#f4f0e6"]];_y.forEach(([M,C],E)=>{let T=E*128,[w,p]=r[E%4];s.fillStyle=w,s.fillRect(0,T,1024,128),s.fillStyle=p,s.font="900 86px Archivo",s.fontStretch="expanded",s.textBaseline="middle";let y=s.measureText(M).width,S=Math.min(1,640/y);if(s.save(),s.translate(110,T+68),s.scale(S,1),s.fillText(M,0,0),s.restore(),E%2)s.beginPath(),s.arc(56,T+64,34,0,7),s.fill(),s.fillStyle=w,s.beginPath(),s.arc(66,T+56,20,0,7),s.fill(),s.fillStyle=p;else for(let b=0;b<3;b++)s.fillRect(24+b*24,T+30+b*10,14,68-b*20);s.font="600 32px Archivo",s.fontStretch="normal",s.fillText(C,770,T+68,240)});let a=new Pi(n);a.colorSpace=ln,a.anisotropy=8;let o=[],l=[],c=[],h=new ki,f=i.length,u=0,m=0,d=(M,C,E,T,w,p,y,S)=>{[[M,C,E],[p,T,E],[p,T,w],[M,C,w]].forEach(I=>{i.point(I[0],I[1],I[2],h),o.push(h.x,h.y,h.z)});let A=1-y/8,P=A-1/8;l.push(...S?[1,P,0,P,0,A,1,A]:[0,P,1,P,1,A,0,A]),c.push(u,u+1,u+2,u,u+2,u+3),u+=4},_=i.w[0];d(-2.3,-(_+4),14.7,_+4,19.3,-2.3,4,!1);for(let M of i.splits){let C=M.sign;d(C.s-.6,C.x-C.w/2-1,7.2,C.x+C.w/2+1,9.4,C.s-.6,7,!1)}for(let M=260;M<f-140;M+=330+e()*160){if(i.scalar(i.tun,M)||i.scalar(i.tun,M+40)||i.ext[0].cw[Math.floor(M/i.ds)]||i.ext[1].cw[Math.floor(M/i.ds)]||i.rise(M)<-1||i.rise(M+28)<-1)continue;let C=i.scalar(i.w,M)+2.4,E=e()<.5?-1:1;d(M,E*C,3.4,E*(C+6),3.4+4.6,M+28,m%7,E>0),m++}let x=new ye;x.setAttribute("position",new Zt(o,3)),x.setAttribute("uv",new Zt(l,2)),x.setIndex(c);let g=new ge(x,new Ds({map:a,side:hn,color:new Lt(.7,.7,.7)}));return g.frustumCulled=!1,g}Ni();ua();var Kn=J,fa=i=>new Lt(i),sh=(i,t,e)=>i<t?t:i>e?e:i,Qi=(i,t,e)=>i+(t-i)*e,qs=(i,t,e)=>(e=sh((e-i)/(t-i),0,1),e*e*(3-2*e)),vi=(i,t,e)=>{let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295};function li(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),a=i-n,o=t-s,l=e-r;a=a*a*(3-2*a),o=o*o*(3-2*o),l=l*l*(3-2*l);let c=(h,f,u)=>h+(f-h)*u;return c(c(c(vi(n,s,r),vi(n+1,s,r),a),c(vi(n,s+1,r),vi(n+1,s+1,r),a),o),c(c(vi(n,s,r+1),vi(n+1,s,r+1),a),c(vi(n,s+1,r+1),vi(n+1,s+1,r+1),a),o),l)}var $s=(i,t,e)=>li(i,t,e)*.55+li(i*2.1+5,t*2.1,e*2.1)*.29+li(i*4.3,t*4.3+9,e*4.3)*.16,Ao=(i,t,e)=>{let n=1-Math.abs(li(i,t,e)*2-1),s=1-Math.abs(li(i*2.2+3,t*2.2,e*2.2)*2-1);return n*n*.65+s*s*.35},am=`
uniform sampler2D wc,wn,gc,gn,rc,rn,ck;uniform samplerCube env;uniform vec3 sd,sc,skyA,gndA,fogC,sunF,acc,accE,lit,wt,gt,lavaC;uniform float fogD,time,lava,ice,sat,terr,L,per;
vec3 tint(vec3 c,vec3 t){float l=dot(c,vec3(.3,.59,.11));return mix(vec3(l),c,sat)*t;}
vec3 hazed(vec3 c,vec3 P){vec3 d=P-cameraPosition;float r=length(d);d/=r;float hgt=exp(-max(P.y-cameraPosition.y,0.)*.006);float f=1.-exp(-r*fogD*mix(.55,1.,hgt));f=clamp(f,0.,1.);float s=max(dot(d,sd),0.);return mix(c,fogC+sunF*(pow(s,5.)*.55+pow(s,40.)*.6),f);}
vec3 bump(vec3 N,vec3 P,vec2 uv,vec3 t,float k){vec3 q0=dFdx(P),q1=dFdy(P);vec2 a=dFdx(uv),b=dFdy(uv);vec3 p1=cross(q1,N),p0=cross(N,q0);vec3 T=p1*a.x+p0*b.x,B=p1*a.y+p0*b.y;float m=max(dot(T,T),dot(B,B));if(m<1e-12)return N;float i=inversesqrt(m);vec2 n=(t.xy*2.-1.)*k;return normalize(T*i*n.x+B*i*n.y+N*sqrt(max(.05,1.-dot(n,n))));}
vec3 shade(vec3 alb,vec3 n,vec3 V,vec3 P,vec2 bk,float occ,float gls){
 float ndl=max(dot(n,sd),0.);float ao=bk.y*mix(.45,1.,occ);vec3 amb=mix(gndA,skyA,n.y*.5+.5)*ao;
 amb+=sc*gndA*.10*(1.-bk.x)*ao; vec3 c=alb*(sc*ndl*bk.x*mix(.6,1.,occ)*.3183+amb);
 if(gls>.0){vec3 R=reflect(-V,n);float F=.04+.96*pow(1.-max(dot(n,V),0.),5.);c+=textureLod(env,R,2.5).rgb*F*gls*ao;c+=sc*pow(max(dot(R,sd),0.),70.)*bk.x*gls*.5;}
 return c;}
`,wy="attribute vec4 dat;attribute vec2 bake;attribute vec2 auv;uniform vec2 waves[3];uniform float L;varying vec4 D;varying vec2 K,Q;varying vec3 N,P;varying float W;";function om(i,t,e,n){let s=(r,a=1)=>fa(r).multiplyScalar(a);return{wc:{value:e[i.tex[0]+"_c"]},wn:{value:e[i.tex[0]+"_n"]},gc:{value:e[i.tex[1]+"_c"]},gn:{value:e[i.tex[1]+"_n"]},rc:{value:e.rubble_c},rn:{value:e.rubble_n},ck:{value:e.crack},env:{value:t.cube},sd:{value:t.sunDir},sc:{value:s(i.sun,i.sunPow)},skyA:{value:s(i.skyAmb,i.ambK||1)},gndA:{value:s(i.gndAmb,i.ambK||1)},fogC:{value:s(i.fog)},sunF:{value:s(i.sunFog)},acc:{value:fa(i.accent)},accE:{value:s(i.accent,i.eg||1)},lit:{value:fa(i.light)},wt:{value:s(i.wallTint,i.wallK||1)},gt:{value:s(i.gndTint,i.gndK||1)},lavaC:{value:fa("#ff5a12")},fogD:{value:i.fogD},time:{value:0},lava:{value:i.lava||0},ice:{value:i.ice||0},sat:{value:i.sat===void 0?1:i.sat},terr:{value:0},L:{value:n.length},per:{value:Math.round(n.length/48)*48/n.length},hull:{value:fa(i.struct[2])},line:{value:fa("#16130f")},gloss:{value:.3},ships:{value:[...Array(8)].map(()=>new Pe(-999,0,0,0))},shipC:{value:[...Array(8)].map(()=>new Lt(1,1,1))},waves:{value:[0,0,0].map(()=>new qt(-9999,0))},pit:{value:new qt(...n.def.pit.map(r=>n.wrap(r)))}}}var lm=`uniform vec3 sd,sc,skyA,gndA,fogC,sunF,wt,gt,lavaC;uniform float fogD,lava;varying vec3 Lt,Fg,Em;varying float F;
void lite(vec3 P,vec3 n,vec2 bk){float ndl=max(dot(n,sd),0.);Lt=sc*ndl*bk.x*.27+(mix(gndA,skyA,n.y*.5+.5)+sc*gndA*.1*(1.-bk.x))*bk.y*.82;vec3 d=P-cameraPosition;float r=length(d);d/=r;F=1.-exp(-r*fogD*mix(.55,1.,exp(-max(P.y-cameraPosition.y,0.)*.006)));Fg=fogC+sunF*pow(max(dot(d,sd),0.),5.)*.6;}`,cm="uniform float sat;varying vec3 Lt,Fg,Em;varying float F;vec3 tint(vec3 c,vec3 t){return mix(vec3(dot(c,vec3(.3,.59,.11))),c,sat)*t;}",Sy=i=>new xe({uniforms:i,vertexShader:`attribute vec4 dat;attribute vec2 bake,auv;uniform float per;${lm}varying vec4 D;varying vec2 U;void main(){D=dat;vec3 p=position;lite(p,normalize(normal),bake);Em=lavaC*lava*(dat.z<.5?.5*exp(-max(dat.w,0.)*.45):1.1*exp(-max(dat.w,0.)*.17));U=dat.z<.5?vec2(dat.y,dat.x*per)/7.:auv/13.;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`precision highp float;uniform sampler2D gc,wc;uniform vec3 gt,wt,acc,accE;uniform float per,L;${cm}varying vec4 D;varying vec2 U;void main(){vec3 a,e=Em;
   if(D.z<.5){vec3 g=texture2D(gc,U).rgb;a=tint(g,gt)*.95;e*=g*2.;float s=D.x*per,w=D.w,m=step(1.5,w)*step(w,2.1)*step(mod(s,12.),8.5);a=mix(a,acc*.9,m);e+=accE*m*.3;float sf=D.x>L*.5?D.x-L:D.x;if(abs(sf)<4.5)a=mix(vec3(.04),vec3(.85),mod(floor((sf+4.5)/1.5)+floor((D.y+40.)/1.5),2.));}
   else{vec3 c=texture2D(wc,U).rgb,k=texture2D(wc,U*.19+.31).rgb;a=tint(c*k*(1.6/max(k.r+k.g+k.b,.06)*1.1+.6),wt);a=mix(a,tint(c,wt),.45);e*=c*2.2;}
   gl_FragColor=vec4(mix(a*Lt+e,Fg,F),1.);}`}),Ty=i=>new xe({uniforms:i,vertexShader:`attribute vec3 inst;${lm}varying vec2 U;void main(){vec4 q=instanceMatrix*vec4(position,1.);vec3 n=normalize(mat3(instanceMatrix)*normal),w=abs(normal),o=position*inst.z/5.5;lite(q.xyz,n,inst.xy);Em=vec3(0.);U=w.x>w.y?(w.x>w.z?o.zy:o.xy):(w.y>w.z?o.xz:o.xy);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`precision highp float;uniform sampler2D wc;uniform vec3 wt;${cm}varying vec2 U;void main(){gl_FragColor=vec4(mix(tint(texture2D(wc,U).rgb,wt)*Lt,Fg,F),1.);}`}),Ey=i=>ie?Sy(i):new xe({uniforms:i,vertexShader:wy+"attribute vec3 up;void main(){D=dat;K=bake;Q=auv;N=normal;vec3 p=position;W=0.;if(dat.z<.5){for(int i=0;i<3;i++){float d=dat.x-waves[i].x;d-=L*floor(d/L+.5);W+=exp(-d*d/90.)*waves[i].y;}p.y+=W*5.;}P=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;varying vec4 D;varying vec2 K,Q;varying vec3 N,P;varying float W;${am}uniform vec4 ships[8];uniform vec3 shipC[8];uniform vec2 pit;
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
   gl_FragColor=vec4(hazed(c+em,P),1.);}`}),Ay=i=>ie?Ty(i):new xe({uniforms:i,vertexShader:"attribute vec3 inst;varying vec3 N,P,O,ON;varying vec3 B;void main(){O=position*inst.z;ON=normal;B=inst;vec4 q=instanceMatrix*vec4(position,1.);P=q.xyz;N=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`precision highp float;varying vec3 N,P,O,ON,B;${am}void main(){vec3 n=normalize(N),V=normalize(cameraPosition-P);vec3 w=pow(abs(normalize(ON)),vec3(4.));vec2 uv=w.x>w.y?(w.x>w.z?O.zy:O.xy):(w.y>w.z?O.xz:O.xy);uv/=5.5;vec3 a=tint(texture2D(wc,uv).rgb,wt),t=texture2D(wn,uv).rgb;n=bump(n,P,uv,t,1.1);
   float led=smoothstep(.55,.95,n.y);a=mix(a,tint(texture2D(gc,P.xz/6.).rgb,gt),led*.65);vec3 c=shade(a,n,V,P,B.xy,t.b,ice*.9+.04);if(ice>0.)c+=vec3(.05,.24,.42)*B.y*.25;gl_FragColor=vec4(hazed(c,P),1.);}`});function Ro(i,t,e=1){let n=new ar(1,i),s=n.attributes.position,r=new Kn;for(let a=0;a<s.count;a++){r.fromBufferAttribute(s,a).normalize();let o=.74+.5*$s(r.x*1.6+t*9,r.y*1.6,r.z*1.6);for(let l=0;l<7;l++){let c=vi(l,t,1)-.5,h=vi(l,t,2)-.5,f=vi(l,t,3)-.5,u=Math.hypot(c,h,f)||1,m=(r.x*c+r.y*h+r.z*f)/u*o,d=.62+vi(l,t,4)*.2;m>d&&(o*=Qi(1,d/m,.85*e))}o+=(Ao(r.x*4+t,r.y*4,r.z*4)-.4)*.09*e,s.setXYZ(a,r.x*o,r.y*o,r.z*o)}return n.computeVertexNormals(),n}function hm(i,t,e){let n=new We,s=i.n,r=2,a=Math.floor(s/r),o={p:[0,0,0],t:[0,0,0],u:[0,0,0],r:[0,0,0]},l=[0,1.6,3.6,6,8.2,9.8,11.2,12.8,14.6,17,20,24,29,36,46,60,80],c=l.length,h=9,f=5,u=7,m=h+2*(f+u+c),d=(a+1)*m,_=new Float32Array(d*3),x=new Float32Array(d*3),g=new Float32Array(d*4),M=new Float32Array(d*2),C=new Float32Array(d*2),E=new Uint8Array((a+1)*2),T=new Kn,w=new Kn,p=(v,D)=>{let X=v/i.length*6.28318*4,V=li(Math.cos(X)*3+D*40,Math.sin(X)*3,2.5),lt=li(Math.cos(X)*9+D*11,Math.sin(X)*9,7.5);return t.wallH*(i.def.wall||1)*(.42+.85*V+.3*(lt-.5))},y=v=>{let D=0;for(let X=-36;X<=36;X+=6){let V=i.k[(v+X+s)%s];Math.abs(V)>Math.abs(D)&&(D=V)}return D},S=(v,D,X,V,lt,ot,$,q,ht,xt,U,Z)=>{let tt=D*m+v;_[tt*3]=X,_[tt*3+1]=V,_[tt*3+2]=lt,x[tt*3+1]=1,g[tt*4]=ot,g[tt*4+1]=$,g[tt*4+2]=q,g[tt*4+3]=ht,M[tt*2]=xt,M[tt*2+1]=U};for(let v=0;v<=a;v++){let D=v*r%(a*r),X=D*i.ds,V=v===a?i.length:X,lt=i.w[D],ot=i.k[D];i.frame(X,o),w.set(o.r[0],0,o.r[2]).normalize();let $=i.rise(X)<-1,q=i.ext,ht=[q[0].cw[D]>.05,q[1].cw[D]>.05];E[v*2]=ht[0],E[v*2+1]=ht[1];let xt=-lt-(ht[0]&&q[0].gap[D]<2?q[0].gap[D]+q[0].cw[D]:0),U=lt+(ht[1]&&q[1].gap[D]<2?q[1].gap[D]+q[1].cw[D]:0);for(let Z=0;Z<h;Z++){let tt=Z/(h-1)*2-1,k=Math.sign(tt)*Math.abs(tt)**.8*lt;i.point(X,k,0,T);let F=(li(T.x/5,1,T.z/5)-.5)*.18;$?S(Z,v,T.x+F*9,T.y+F*14,T.z,V,k,1,14,V,k):S(Z,v,T.x,T.y+F-.05,T.z,V,k,0,Math.min(k-xt,U-k),ot,0)}for(let Z of[0,1]){let tt=Z?1:-1,k=h+Z*(f+u+c),F=q[Z],nt=F.gap[D],j=F.cw[D],G=lt,Q=lt+nt,dt=Q+j,ft=nt>=2;for(let Ge=0;Ge<f;Ge++){let De=Q+Ge/(f-1)*j;i.point(X,tt*De,0,T),S(k+Ge,v,T.x,T.y-.05+(li(T.x/5,1,T.z/5)-.5)*.18,T.z,V,tt*De,0,ft?Math.min(De-Q,dt-De):dt-De,ot,0)}let Ct=Math.min(nt*2.1,40)*(.7+.6*li(V/45,Z*7,3)),fe=0;for(let Ge=0;Ge<u;Ge++){let De=Ge/(u-1),Mi=Qi(G,Q,De),an=Math.min(1,Math.sin(De*Math.PI)*1.9)**.75;i.point(X,tt*Mi,0,T);let rs=T.y,ci=ft?Ct*an:0,Hi=ft?qs(2,14,nt)*(Ge>0&&Ge<u-1?1:0):0,Aa=(Ao(T.x/16,(rs+ci)/16,T.z/16)-.45)*5*Hi;T.addScaledVector(w,tt*Aa),ci*=1+($s(T.x/12,ci/12,T.z/12)-.5)*.7*Hi,fe+=Ge?Math.hypot((Q-G)/(u-1),ci-g[(v*m+k+f+Ge-1)*4+3]):0,S(k+f+Ge,v,T.x,rs+ci-.05,T.z,V,tt*Mi,1,ci,V,fe)}let Re=y(D)*tt,bi=Re>0?Math.max(14,.82/Re-dt):999,Tr=p(X,Z),Er=l[c-1],Ch=Math.min(1,bi/Er);fe=0;let Ar=0,zi=0;for(let Ge=0;Ge<c;Ge++){let De=l[Ge],Mi=De<=10?De*Math.min(1,bi/30):Qi(10*Math.min(1,bi/30),bi>=Er?Er:bi,(De-10)/(Er-10)),an=De<7?De*De*.085:Qi(4.2,Tr,sh((De-7)/22,0,1)**.85);De>29&&(an=Tr+(De-29)*.12),i.point(X,tt*dt,0,T);let rs=T.y;if(T.addScaledVector(w,tt*Mi),Ge){let ci=qs(1,9,De),Hi=$s(T.x/26,(rs+an)/34,T.z/26)-.5,Aa=Ao(T.x/9,(rs+an)/13,T.z/9)-.42,Wo=(Hi*15+Aa*4.2)*ci*Math.min(1,bi/60);if(T.addScaledVector(w,tt*Math.max(Wo,-Mi*.45)),an+=ci*(li(T.x/18,4,T.z/18)-.5)*(De>26?14:5)+(De<7?(li(T.x/2.4,0,T.z/2.4)-.3)*.9:0),t.terrace&&De>9&&De<30){let Ra=an/11,Ih=Ra-Math.floor(Ra);an=(Math.floor(Ra)+qs(.25,.95,Ih))*11}an=Math.max(an,Ar-3)}fe+=Math.hypot(Mi-zi,an-Ar),zi=Mi,Ar=an,S(k+f+u+Ge,v,T.x,rs+an-.05,T.z,V,tt*(dt+Mi),1,an,V,fe)}}}let b=1e9,A=-1e9,P=1e9,I=-1e9;for(let v=0;v<d;v++)b=Math.min(b,_[v*3]),A=Math.max(A,_[v*3]),P=Math.min(P,_[v*3+2]),I=Math.max(I,_[v*3+2]);let O=6;b-=60,P-=60;let z=Math.ceil((A+60-b)/O),B=Math.ceil((I+60-P)/O),L=new Float32Array(z*B).fill(-1e4);for(let v=0;v<=a;v++)for(let D=0;D<m;D++){let X=v*m+D,V=Math.floor((_[X*3]-b)/O),lt=Math.floor((_[X*3+2]-P)/O),ot=_[X*3+1],$=lt*z+V;if(ot>L[$]&&(L[$]=ot),g[X*4+2]>.5&&g[X*4+3]>12)for(let q of[$+1,$-1,$+z,$-z])ot-3>L[q]&&(L[q]=ot-3)}let K=(v,D)=>{let X=(v-b)/O-.5,V=(D-P)/O-.5,lt=Math.floor(X),ot=Math.floor(V);if(lt<0||ot<0||lt>=z-1||ot>=B-1)return-1e4;let $=X-lt,q=V-ot,ht=ot*z+lt;return Qi(Qi(L[ht],L[ht+1],$),Qi(L[ht+z],L[ht+z+1],$),q)},H=e.sd.value,rt=Math.hypot(H.x,H.z),mt=H.x/rt,vt=H.z/rt,wt=H.y/rt,ut=[0,1,2,3,4,5].map(v=>[Math.cos(v*1.0472+.3),Math.sin(v*1.0472+.3)]),_t=(v,D,X)=>{let V=1;for(let ot=11;ot<420;ot+=ot<60?7:16){let $=K(v+mt*ot,X+vt*ot);if($>-5e3){let q=D+1+wt*ot-$;if(V=Math.min(V,q/(ot*.07+1)+.5),V<=0)break}}let lt=0;for(let[ot,$]of ut){let q=0;for(let ht of[12,22,38,65]){let xt=K(v+ot*ht,X+$*ht);xt>-5e3&&(q=Math.max(q,(xt-D-1)/ht))}lt+=1-q/Math.sqrt(1+q*q)}return[sh(V,0,1),sh(lt/6*1.25+.06,.1,1)]},Rt=[];{let v=-1;for(let D=0;D<=s;D++){let X=D<s&&i.tun[D]>.5;X&&v<0&&(v=D),!X&&v>=0&&(Rt.push({a:v*i.ds+8,b:D*i.ds-8,hw:V=>i.scalar(i.w,V),xc:()=>0,H:12.5,x:0}),v=-1)}}for(let v of i.splits)if(v.tun){let D=i.ext[v.side];Rt.push({a:v.tun[0],b:v.tun[1],hw:X=>i.scalar(D.cw,X)/2,xc:X=>v.sg*(i.scalar(i.w,X)+i.scalar(D.gap,X)+i.scalar(D.cw,X)/2),H:9,x:v.sg,lane:1})}let kt=(v,D)=>{let X=1;for(let V of Rt){if(V.lane?i.inLane(v,D)!==V.x:i.inLane(v,D))continue;let lt=Math.min(v-V.a,V.b-v);lt>-6&&(X=Math.min(X,1-qs(-6,20,lt)))}return X};for(let v=0;v<d;v++){let D=_t(_[v*3],_[v*3+1],_[v*3+2]),X=g[v*4+2]<.5||g[v*4+3]<9?kt(g[v*4],g[v*4+1]):1;C[v*2]=D[0]*X,C[v*2+1]=Qi(.46,D[1],X)}for(let v=0;v<m;v++){let D=v,X=a*m+v;C[X*2]=C[D*2],C[X*2+1]=C[D*2+1]}i.sunAt=new Float32Array(a+1);for(let v=0;v<=a;v++)i.sunAt[v]=C[(v*m+(h>>1))*2];i.sunStep=r,i.cave=kt;let Mt={position:new ee(_,3),up:new ee(x,3),dat:new ee(g,4),auv:new ee(M,2),bake:new ee(C,2)},Ht=ie?3:1,Ee=(v,D)=>{let X=Math.min(Ht,a-v)*m,V=(lt,ot,$)=>{let q=ie&&(ot-1)%2===0?2:1;for(let ht=lt;ht<lt+ot-1;ht+=q){let xt=v*m+ht,U=xt+q,Z=xt+X,tt=Z+q;$?D.push(xt,Z,U,U,Z,tt):D.push(xt,U,Z,U,tt,Z)}};V(0,h,!1);for(let lt of[0,1]){let ot=h+lt*(f+u+c),$=!lt,q=Math.min(a,v+Ht);if(E[v*2+lt]||E[q*2+lt]){V(ot,f,$);let ht=i.ext[lt].gap[v*r%s],xt=i.ext[lt].gap[q*r%s];(ht>.01||xt>.01)&&V(ot+f,u,$)}V(ot+f+u,c,$)}},Ot=[];for(let v=0;v<a;v+=Ht)Ee(v,Ot);let ae=new ye;ae.setAttribute("position",Mt.position),ae.setIndex(Ot),ae.computeVertexNormals(),Mt.normal=ae.attributes.normal;{let v=Mt.normal.array;for(let D=0;D<m;D++){let X=D*3,V=(a*m+D)*3,lt=v[X]+v[V],ot=v[X+1]+v[V+1],$=v[X+2]+v[V+2],q=Math.hypot(lt,ot,$)||1;for(let ht of[X,V])v[ht]=lt/q,v[ht+1]=ot/q,v[ht+2]=$/q}}let Ae=Ey(e),jt=ie?42:40;for(let v=0;v<a;v+=jt){let D=[];for(let $=v;$<Math.min(a,v+jt);$+=Ht)Ee($,D);let X=new ye;for(let $ in Mt)X.setAttribute($,Mt[$]);X.setIndex(D);let V=new fi,lt=new Kn;for(let $ of D)V.expandByPoint(lt.fromArray(_,$*3));X.boundingSphere=V.getBoundingSphere(new di),X.boundingSphere.radius+=6;let ot=new ge(X,Ae);ot.userData.far=1,n.add(ot)}let _e=(v,D,X,V,lt)=>{let ot=[],$=[],q=[],ht=[],xt=[];for(let tt=0;tt<v;tt++)for(let k=0;k<D;k++){let F=X(tt,k);ot.push(F.p.x,F.p.y,F.p.z),$.push(F.s,F.x||0,1,F.h),q.push(F.u,F.v),ht.push(F.l[0],F.l[1])}for(let tt=0;tt<v-1;tt++)for(let k=0;k<D-1;k++){let F=tt*D+k,nt=F+1,j=F+D,G=j+1;V?xt.push(F,j,nt,nt,j,G):xt.push(F,nt,j,nt,G,j)}let U=new ye;U.setAttribute("position",new Zt(ot,3)),U.setAttribute("dat",new Zt($,4)),U.setAttribute("auv",new Zt(q,2)),U.setAttribute("bake",new Zt(ht,2)),U.setAttribute("up",new Zt(new Float32Array(ot.length),3)),U.setIndex(xt),U.computeVertexNormals(),U.computeBoundingSphere();let Z=new ge(U,Ae);return n.add(Z),Z},ce=[];for(let v of Rt){let D=Math.ceil((v.b-v.a)/4)+1,X=19,V=v.lane?1.2:2,lt=(q,ht,xt,U)=>{let Z=v.hw(q)+V,tt=-Math.cos(ht)*Z*xt,k=Math.sin(ht)**.8*v.H*xt-.6;return i.frame(q,o),i.point(q,v.xc(q),0,U),U.x+=o.r[0]*tt,U.y+=k,U.z+=o.r[2]*tt,tt};_e(D,X,(q,ht)=>{let xt=Math.min(v.a+q*4,v.b),U=Math.PI*ht/(X-1),Z=new Kn;lt(xt,U,1,Z);let tt=1+.17*Ao(Z.x/7,Z.y/7,Z.z/7)+.1*$s(Z.x/14,Z.y/14,Z.z/14)*(ht&&ht<X-1?1:0);lt(xt,U,tt,Z);let k=Math.min(xt-v.a,v.b-xt),F=1-qs(0,26,k),nt=Math.exp(-(((xt-v.a)%28-14)**2)/60);return{p:Z,s:xt,h:40,u:xt,v:U*(v.H+6),l:[0,.2+.4*F*F+.3*nt]}},!0);for(let q=v.a+14;q<v.b-6;q+=28)ce.push([q,v]);for(let q of[0,1]){let ht=q?v.b:v.a,xt=q?-1:1,U=8,Z=v.lane?17:40;i.frame(ht,o);let tt=new Kn(o.t[0],0,o.t[2]).normalize().multiplyScalar(xt),k=new Kn;i.point(ht,v.xc(ht),2,k),_e(U,X,(F,nt)=>{let j=Math.PI*nt/(X-1),G=new Kn,Q=F/(U-1);lt(ht,j,1.06,G);let dt=G.clone().sub(k);dt.y=Math.max(dt.y,-1),dt.normalize(),G.addScaledVector(dt,Q*Q*Z*.6+Q*Z*.4);let ft=F?(Ao(G.x/9,G.y/9,G.z/9)-.35)*5.5+$s(G.x/20,G.y/20,G.z/20)*5-2:0;G.addScaledVector(tt,Q*7-ft-(F?.6:0));let Ct=_t(G.x-tt.x*9,G.y,G.z-tt.z*9);return{p:G,s:ht,h:20+Q*20,u:Math.cos(j)*(12+Q*Z),v:Math.sin(j)*(12+Q*Z),l:[Ct[0],Math.max(.3,Ct[1])]}},!!q)}let ot=13,$=v.lane?16:52;_e(D,ot,(q,ht)=>{let xt=Math.min(v.a+q*4,v.b),U=ht/(ot-1)*2-1,Z=new Kn;i.frame(xt,o),i.point(xt,v.xc(xt),0,Z),Z.x+=o.r[0]*U*(v.hw(xt)+$),Z.z+=o.r[2]*U*(v.hw(xt)+$);let tt=v.H+(v.lane?5:16)+(v.lane?4:14)*(1-U*U)+$s(Z.x/22,3,Z.z/22)*(v.lane?5:16);Z.y+=tt;let k=_t(Z.x,Z.y+4,Z.z);return{p:Z,s:xt,h:tt,u:xt,v:U*$,l:[Math.max(k[0],.2),Math.max(k[1],.5)]}},!1)}let je=23,Jt=()=>(je=je*16807%2147483647)/2147483647;for(let v=i.def.arches===!1?1e9:380;v<i.length-260;v+=300+Jt()*260){if(i.ext[0].cw[Math.floor(v/i.ds)]>0||i.ext[1].cw[Math.floor(v/i.ds)]>0||Rt.some(U=>v>U.a-70&&v<U.b+70)||i.nearJump(v,10,130))continue;let D=i.scalar(i.w,v),X=D+13+Jt()*5,V=19+Jt()*13,lt=2.6+Jt()*2.6,ot=(Jt()-.5)*26,$=Jt()*50;i.frame(v,o);let q=new Kn,ht=new Kn(o.t[0],0,o.t[2]).normalize(),xt=new Kn(o.r[0],0,o.r[2]).normalize();i.point(v,0,0,q),_e(22,11,(U,Z)=>{let tt=Math.PI*(U/21),k=Z/10*Math.PI*2,F=q.clone(),nt=lt*(1+1.7*Math.abs(Math.cos(tt))**3),j=-Math.cos(tt),G=Math.sin(tt),Q=nt*(.75+.7*$s(U*.55+$,Math.cos(k)*1.2,Math.sin(k)*1.2));F.addScaledVector(xt,j*X+j*Math.cos(k)*Q),F.y+=G**.85*V-3+G*Math.cos(k)*Q,F.addScaledVector(ht,Math.sin(k)*Q*1.25+Math.cos(tt)*ot);let dt=_t(F.x,F.y+2,F.z);return{p:F,s:v,h:20,u:U*3,v:Z/10*lt*6,l:[Math.max(dt[0],.15),Math.max(.4,dt[1])]}},!0)}{let v=ie?52:26,D=900,X=Math.ceil((A-b+D*2)/v),V=Math.ceil((I-P+D*2)/v),lt=[];for(let ot=0;ot<s;ot+=16)lt.push([i.P[ot*3],i.P[ot*3+1],i.P[ot*3+2]]);_e(V,X,(ot,$)=>{let q=b-D+$*v,ht=P-D+ot*v,xt=1e9;for(let tt=-4;tt<=4;tt++)for(let k=-4;k<=4;k++){let F=K(q+tt*6.2,ht+k*6.2);F>-5e3&&(xt=Math.min(xt,F))}let U;if(xt<1e8)U=xt-5;else{let tt=1e12,k=0;for(let j of lt){let G=(j[0]-q)**2+(j[2]-ht)**2;G<tt&&(tt=G,k=j[1])}tt=Math.sqrt(tt);let F=$s(q/190,2,ht/190),nt=qs(.52,.6,F)*70+qs(.6,.68,F)*50;U=k+t.wallH*.95+(li(q/60,5,ht/60)-.5)*20+nt*qs(120,420,tt)}let Z=xt<1e8?[.6,.7]:_t(q,U+3,ht);return{p:new Kn(q,U,ht),s:0,h:60,u:q,v:ht,l:[Math.max(Z[0],.3),Math.max(Z[1],.7)]}},!0)}let bn=Ay(e),Ve=(v,D)=>{let X=new cn(v,bn,D.length),V=new Float32Array(D.length*3),lt=new $t,ot=new mn;return D.forEach(($,q)=>{ot.setFromEuler(new Sn($.a*2,$.a*7,$.a*4)),X.setMatrixAt(q,lt.compose($.p,ot,new Kn($.r,$.r*$.f,$.r))),V.set([$.l[0],$.l[1],$.r],q*3)}),v.setAttribute("inst",new Hn(V,3)),X.frustumCulled=!1,n.add(X),X},ke=(v,D)=>{let X=i.scalar(i.w,v),V=i.ext[D>0?1:0];return X+i.scalar(V.gap,v)+i.scalar(V.cw,v)},en=[[],[],[]],rn=new Map,Y=(v,D)=>(i.point(v,D,0,T),T.clone());for(let v of i.rocks||[]){let D=Y(v.s,v.x),X=_t(D.x,D.y+1,D.z),V=kt(v.s,v.x);D.y+=v.r*.35;let lt=v.id%3;rn.set(v.id,[lt,en[lt].length]),en[lt].push({p:D,r:v.r*1.18,f:.95,a:v.s%7,l:[X[0]*V,Qi(.3,X[1],V)]})}let Mn=Math.round(t.rocks*(ie?.35:e.quality?1:.6));for(let v=0;v<Mn;v++){let D=Jt()*i.length,X=Jt()<.5?-1:1;if(Rt.some(q=>D>q.a-8&&D<q.b+8))continue;let V=1+Jt()**2.6*7,lt=V*.95+.6+Jt()*5,ot=Y(D,X*ke(D,X));i.frame(D,o),ot.x+=o.r[0]*X*lt,ot.z+=o.r[2]*X*lt;let $=_t(ot.x,ot.y+V,ot.z);ot.y+=Math.min(lt,7)**2*.085+V*.25,en[V>3.4?0:1+v%2].push({p:ot,r:V,f:.7+Jt()*.4,a:Jt()*6,l:$})}let be=en.map((v,D)=>Ve(Ro(ie?1:D?2:4,D+1),v)),te=new Map,yt=new $t().makeScale(0,0,0),Fe=v=>{let D=rn.get(v);if(!D||te.has(v))return;let X=new $t;be[D[0]].getMatrixAt(D[1],X),te.set(v,X),be[D[0]].setMatrixAt(D[1],yt),be[D[0]].instanceMatrix.needsUpdate=!0},Bt=()=>{for(let[v,D]of te){let X=rn.get(v);be[X[0]].setMatrixAt(X[1],D),be[X[0]].instanceMatrix.needsUpdate=!0}te.clear()},Wt=[],N=ie?1:Math.round(1700*(e.quality?1:.5));for(let v=0;v<N;v++){let D=Jt()*i.length,X=Jt()<.5?-1:1,V=ke(D,X),lt=X*(V-Jt()**2.2*V*.9+1.6),ot=Math.abs(lt)>V-2?.2+Jt()**2*.8:.08+Jt()**3*.24,$=Y(D,lt),q=_t($.x,$.y+.5,$.z),ht=kt(D,lt);$.y+=ot*.2,Wt.push({p:$,r:ot,f:.6+Jt()*.4,a:Jt()*6,l:[q[0]*ht,Qi(.2,q[1],ht)]})}return Ve(Ro(1,9,.6),Wt),{group:n,at:K,light:_t,lamps:ce,tubes:Rt,cave:kt,edges:ke,hide:Fe,mend:Bt,rockMat:bn}}ua();Ni();Ni();function fm(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ye;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,m=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let m=i[u].index;for(let d=0;d<m.count;++d)f.push(m.getX(d)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=um(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let m=[];for(let _=0;_<a[h].length;++_)m.push(a[h][_][u]);let d=um(m);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function um(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Vn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ee(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,m=h.count;u<m;u++)for(let d=0;d<e;d++){let _=h.getComponent(u,d);o.setComponent(u+f,d,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Ry=new Float64Array(1),r2=new Int32Array(Ry.buffer);function dm(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let T=0;T<r;T++)a[3*T+0]=s.getX(T),a[3*T+1]=s.getY(T),a[3*T+2]=s.getZ(T)}let o=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let T=0;T<c;T++){let w=9*T,p=a[w+0],y=a[w+1],S=a[w+2],b=a[w+3],A=a[w+4],P=a[w+5],I=a[w+6],O=a[w+7],z=a[w+8],B=I-b,L=O-A,K=z-P,H=p-b,rt=y-A,mt=S-P,vt=L*mt-K*rt,wt=K*H-B*mt,ut=B*rt-L*H,_t=1/(Math.sqrt(vt*vt+wt*wt+ut*ut)||1);h[3*T+0]=vt*_t,h[3*T+1]=wt*_t,h[3*T+2]=ut*_t}let f=new Int32Array(r),u=new Float64Array(r*3),m=1;for(;m<r*2;)m<<=1;let d=m-1,_=new Int32Array(m),x=0;for(let T=0;T<r;T++){let w=3*T,p=Math.trunc(a[w+0]*l),y=Math.trunc(a[w+1]*l),S=Math.trunc(a[w+2]*l),b=(Math.imul(p,73856093)^Math.imul(y,19349663)^Math.imul(S,83492791))&d;for(;;){let A=_[b];if(A===0){let I=3*x;u[I+0]=p,u[I+1]=y,u[I+2]=S,_[b]=x+1,f[T]=x++;break}let P=3*(A-1);if(u[P+0]===p&&u[P+1]===y&&u[P+2]===S){f[T]=A-1;break}b=b+1&d}}let g=new Int32Array(x+1);for(let T=0;T<r;T++)g[f[T]+1]++;for(let T=0;T<x;T++)g[T+1]+=g[T];let M=new Int32Array(r),C=g.slice(0,x);for(let T=0;T<c;T++){let w=3*T;M[C[f[w+0]]++]=T,M[C[f[w+1]]++]=T,M[C[f[w+2]]++]=T}let E=new Float32Array(r*3);for(let T=0;T<c;T++){let w=3*T,p=h[w+0],y=h[w+1],S=h[w+2];for(let b=0;b<3;b++){let A=w+b,P=f[A],I=0,O=0,z=0;for(let L=g[P],K=g[P+1];L<K;L++){let H=3*M[L],rt=h[H+0],mt=h[H+1],vt=h[H+2];p*rt+y*mt+S*vt>o&&(I+=rt,O+=mt,z+=vt)}let B=1/(Math.sqrt(I*I+O*O+z*z)||1);E[3*A+0]=I*B,E[3*A+1]=O*B,E[3*A+2]=z*B}}return n.setAttribute("normal",new ee(E,3,!1)),n}var mm=i=>.5+i/6.4,gm=i=>.5-i/10.5,da=[.02,.02],_s=[.98,.02],jn=[.02,.98];function xm(i,t,e){let n=new ye;n.setAttribute("position",new Zt(i,3)),n.setIndex(t),n=n.toNonIndexed(),n=dm(n,.72);let s=n.attributes.position,r=new Float32Array(s.count*2);for(let a=0;a<s.count;a++)e?(r[a*2]=e[0],r[a*2+1]=e[1]):(r[a*2]=mm(s.getX(a)),r[a*2+1]=gm(s.getZ(a)));return n.setAttribute("uv",new ee(r,2)),n}function ze(i,t,e=22){let n=[],s=[];i.forEach(([r,a,o,l,c=0,h=0,f=2.4])=>{for(let u=0;u<e;u++){let m=u/e*Math.PI*2,d=Math.cos(m),_=Math.sin(m),x=2/f;n.push(h+Math.sign(d)*Math.abs(d)**x*a,c+Math.sign(_)*Math.abs(_)**x*(_>0?o:l),r)}});for(let r=0;r<i.length-1;r++)for(let a=0;a<e;a++){let o=r*e+a,l=r*e+(a+1)%e,c=o+e,h=l+e;s.push(o,l,c,l,h,c)}for(let[r,a]of[[0,1],[i.length-1,0]]){let o=n.length/3,l=i[r];n.push(l[5]||0,l[4]||0,l[0]);for(let c=0;c<e;c++){let h=r*e+c,f=r*e+(c+1)%e;s.push(...a?[o,f,h]:[o,h,f])}}return xm(n,s,t)}function Ue(i,t,e,n,s=.35){let r=[],a=new J(...t).normalize();for(let c of[1,-1])i.forEach((h,f)=>{let u=e*c*(f===1||f===2?s:1)*(f<2?.35:1);r.push(h[0]+a.x*u,h[1]+a.y*u,h[2]+a.z*u)});let o=[0,1,2,0,2,3,4,6,5,4,7,6];for(let c=0;c<4;c++){let h=(c+1)%4;o.push(c,c+4,h,h,c+4,h+4)}let l=c=>new J(r[c*3],r[c*3+1],r[c*3+2]);if(l(1).sub(l(0)).cross(l(2).sub(l(0))).dot(a)<0)for(let c=0;c<o.length;c+=3)[o[c+1],o[c+2]]=[o[c+2],o[c+1]];return xm(r,o,n)}var he=i=>[1,-1].map(i),_i=(i,t,e,n)=>ze([[e-1,n*.9,n*.9,n*.9,t,i,2],[e-.35,n*1.12,n*1.12,n*1.12,t,i,2],[e+.25,n,n,n,t,i,2],[e+.2,n*.74,n*.74,n*.74,t,i,2],[e-.4,n*.6,n*.6,n*.6,t,i,2]],da,18),Cy={kestrel:()=>({parts:[ze([[-4.3,.06,.05,.05,-.1],[-3.4,.24,.16,.12,-.06],[-1.9,.46,.36,.2,0],[-.3,.66,.62,.28,.02],[1.2,.74,.66,.32,.04],[2.7,.58,.46,.3,.06],[3.1,.5,.36,.26,.06]]),ze([[-1.75,.1,.05,.1,.36],[-1,.3,.24,.2,.42],[-.1,.34,.33,.2,.48],[.9,.16,.2,.2,.56]],_s,16),...he(i=>ze([[-2.7,.05,.04,.04,-.22,i*1.95],[-1.6,.24,.16,.16,-.18,i*1.9],[.4,.36,.3,.24,-.1,i*1.72],[2.3,.34,.3,.24,-.06,i*1.62],[2.9,.24,.2,.18,-.06,i*1.6]])),...he(i=>Ue([[i*.5,.06,-.6],[i*1.7,-.12,.1],[i*1.6,-.08,2.1],[i*.55,.06,2.3]],[0,1,0],.11,null,.8)),...he(i=>Ue([[i*1.62,.1,1.2],[i*2.02,1.12,2.5],[i*2.08,1.14,3.2],[i*1.62,.1,2.7]],[1,-.4*i,0],.07)),Ue([[-2.02,1.06,2.55],[2.02,1.06,2.55],[2.05,1.12,3.1],[-2.05,1.12,3.1]],[0,1,0],.045,jn,1),...he(i=>_i(i*1.62,-.06,3,.24)),_i(0,.08,3.2,.36)],eng:[[0,.08,3.4,.34],[1.62,-.06,3.2,.21],[-1.62,-.06,3.2,.21]]}),oortworks:()=>({parts:[ze([[-5,.04,.04,.04,-.08],[-3.6,.2,.16,.12,-.05],[-1.4,.42,.34,.22,0],[.8,.6,.56,.3,.04],[2.4,.7,.62,.36,.06],[3.2,.56,.48,.34,.08]]),ze([[-.6,.08,.05,.1,.36],[.2,.27,.27,.2,.42],[1.1,.28,.32,.2,.5],[2.1,.12,.16,.2,.58]],_s,16),...he(i=>Ue([[i*.35,0,-1.7],[i*2.35,-.3,1.75],[i*2.4,-.28,2.6],[i*.5,.02,2.7]],[0,1,0],.15,null,.4)),...he(i=>ze([[.5,.05,.05,.05,-.28,i*2.42],[1.4,.17,.14,.26,-.26,i*2.42],[2.6,.17,.18,.28,-.24,i*2.42],[3.1,.08,.1,.12,-.22,i*2.42]],jn,14)),Ue([[0,.5,1],[0,1.75,2.75],[0,1.78,3.45],[0,.5,3.1]],[1,0,0],.1),...he(i=>Ue([[i*.02,1.62,2.7],[i*.95,1.5,3],[i*.95,1.52,3.4],[i*.02,1.66,3.4]],[0,1,0],.05,jn)),...he(i=>_i(i*.42,.06,3.3,.33))],eng:[[.42,.06,3.5,.3],[-.42,.06,3.5,.3]]}),mamba:()=>({parts:[...he(i=>ze([[-3.9,.05,.04,.04,-.2,i*.86],[-2.7,.24,.15,.13,-.16,i*.92],[-.8,.4,.3,.22,-.08,i*1.02],[1.2,.5,.42,.3,-.02,i*1.06],[2.4,.42,.36,.28,0,i*1.02],[2.8,.34,.28,.24,0,i*1]])),ze([[-1.3,.2,.06,.08,.02],[-.3,.62,.34,.2,.06],[1.2,.72,.52,.26,.08],[2.5,.5,.36,.2,.08]]),ze([[-.75,.12,.05,.1,.22],[0,.36,.3,.2,.3],[.8,.36,.34,.2,.42],[1.7,.16,.16,.2,.46]],_s,16),...he(i=>Ue([[i*1.3,-.02,-.4],[i*2.3,-.36,1.2],[i*2.35,-.36,1.9],[i*1.35,0,2]],[.2*i,1,0],.1)),...he(i=>Ue([[i*1,.32,1.1],[i*1.32,1.05,2.4],[i*1.36,1.05,3],[i*1,.3,2.6]],[1,-.3*i,0],.07,jn)),Ue([[-.9,-.12,-2],[.9,-.12,-2],[.95,-.12,-1.6],[-.95,-.12,-1.6]],[0,1,0],.05,jn,1),...he(i=>_i(i*1.02,.02,2.9,.3))],eng:[[1.02,.02,3.1,.28],[-1.02,.02,3.1,.28]]}),taiga:()=>({parts:[ze([[-3.7,.42,.06,.06,-.16,0,4],[-2.6,.72,.24,.18,-.1,0,3.6],[-.8,.9,.5,.3,-.02,0,3.4],[1.4,1,.68,.38,.02,0,3.4],[2.8,.86,.56,.36,.04,0,3.4],[3.1,.76,.46,.3,.04,0,3.4]]),ze([[-1.7,.2,.05,.1,.3,0,3],[-.9,.44,.28,.2,.36,0,3],[.1,.42,.32,.2,.46,0,3],[.9,.24,.16,.2,.56,0,3]],_s,16),...he(i=>ze([[-2,.34,.12,.14,-.2,i*1.72,4],[-1.2,.52,.34,.26,-.14,i*1.76,4],[1.6,.56,.44,.3,-.08,i*1.72,4],[2.6,.46,.36,.28,-.06,i*1.66,4]])),...he(i=>Ue([[i*.6,.1,-1],[i*1.6,0,-.6],[i*1.6,0,2],[i*.6,.1,2.2]],[0,1,0],.16,da,1)),...he(i=>Ue([[i*1.72,.25,1.1],[i*1.8,.95,1.9],[i*1.8,.95,3.1],[i*1.72,.25,2.5]],[1,0,0],.09)),Ue([[-1.85,.9,2.1],[1.85,.9,2.1],[1.85,1.02,3.1],[-1.85,1.02,3.1]],[0,1,0],.07,jn,1),...he(i=>_i(i*1.7,-.06,2.8,.34)),...he(i=>_i(i*.42,.1,3.1,.3))],eng:[[1.7,-.06,3,.31],[-1.7,-.06,3,.31],[.42,.1,3.3,.27],[-.42,.1,3.3,.27]]})},Py=[()=>({parts:[ze([[-4.3,.06,.05,.05,-.1],[-3.4,.24,.16,.12,-.06],[-1.9,.46,.36,.2,0],[-.3,.66,.62,.28,.02],[1.2,.74,.66,.32,.04],[2.7,.58,.46,.3,.06],[3.1,.5,.36,.26,.06]]),ze([[-1.75,.1,.05,.1,.36],[-1,.3,.24,.2,.42],[-.1,.34,.33,.2,.48],[.9,.16,.2,.2,.56]],_s,16),_i(0,.08,3.2,.36)],eng:[[0,.08,3.4,.34]],top:.6}),()=>({parts:[ze([[-5,.04,.04,.04,-.08],[-3.6,.2,.16,.12,-.05],[-1.4,.42,.34,.22,0],[.8,.6,.56,.3,.04],[2.4,.7,.62,.36,.06],[3.2,.56,.48,.34,.08]]),ze([[-.6,.08,.05,.1,.36],[.2,.27,.27,.2,.42],[1.1,.28,.32,.2,.5],[2.1,.12,.16,.2,.58]],_s,16),...he(i=>_i(i*.42,.06,3.3,.33))],eng:[[.42,.06,3.5,.3],[-.42,.06,3.5,.3]],top:.6}),()=>({parts:[...he(i=>ze([[-3.9,.05,.04,.04,-.2,i*.86],[-2.7,.24,.15,.13,-.16,i*.92],[-.8,.4,.3,.22,-.08,i*1.02],[1.2,.5,.42,.3,-.02,i*1.06],[2.4,.42,.36,.28,0,i*1.02],[2.8,.34,.28,.24,0,i*1]])),ze([[-1.3,.2,.06,.08,.02],[-.3,.62,.34,.2,.06],[1.2,.72,.52,.26,.08],[2.5,.5,.36,.2,.08]]),ze([[-.75,.12,.05,.1,.22],[0,.36,.3,.2,.3],[.8,.36,.34,.2,.42],[1.7,.16,.16,.2,.46]],_s,16),Ue([[-.9,-.12,-2],[.9,-.12,-2],[.95,-.12,-1.6],[-.95,-.12,-1.6]],[0,1,0],.05,jn,1),...he(i=>_i(i*1.02,.02,2.9,.3))],eng:[[1.02,.02,3.1,.28],[-1.02,.02,3.1,.28]],top:.42}),()=>({parts:[ze([[-3.7,.42,.06,.06,-.16,0,4],[-2.6,.72,.24,.18,-.1,0,3.6],[-.8,.9,.5,.3,-.02,0,3.4],[1.4,1,.68,.38,.02,0,3.4],[2.8,.86,.56,.36,.04,0,3.4],[3.1,.76,.46,.3,.04,0,3.4]]),ze([[-1.7,.2,.05,.1,.3,0,3],[-.9,.44,.28,.2,.36,0,3],[.1,.42,.32,.2,.46,0,3],[.9,.24,.16,.2,.56,0,3]],_s,16),...he(i=>_i(i*.42,.1,3.1,.3))],eng:[[.42,.1,3.3,.27],[-.42,.1,3.3,.27]],top:.62})],Iy=[()=>({parts:[],eng:[]}),()=>({parts:[...he(i=>ze([[-2.7,.05,.04,.04,-.22,i*2],[-1.6,.24,.16,.16,-.18,i*1.98],[.4,.36,.3,.24,-.1,i*1.9],[2.3,.34,.3,.24,-.06,i*1.84],[2.9,.24,.2,.18,-.06,i*1.82]])),...he(i=>Ue([[i*.5,.06,-.6],[i*1.9,-.12,.1],[i*1.8,-.08,2.1],[i*.55,.06,2.3]],[0,1,0],.11,null,.8)),...he(i=>_i(i*1.84,-.06,3,.24))],eng:[[1.84,-.06,3.2,.21],[-1.84,-.06,3.2,.21]]}),()=>({parts:[...he(i=>Ue([[i*.35,0,-1.7],[i*2.35,-.3,1.75],[i*2.4,-.28,2.6],[i*.5,.02,2.7]],[0,1,0],.15,null,.4)),...he(i=>ze([[.5,.05,.05,.05,-.28,i*2.42],[1.4,.17,.14,.26,-.26,i*2.42],[2.6,.17,.18,.28,-.24,i*2.42],[3.1,.08,.1,.12,-.22,i*2.42]],jn,14))],eng:[]}),()=>({parts:[...he(i=>Ue([[i*.3,.02,-2.6],[i*1.7,.06,-1.9],[i*1.75,.06,-1.5],[i*.4,.02,-1.7]],[0,1,0],.07,jn)),...he(i=>Ue([[i*.5,0,.6],[i*2.3,-.36,1.6],[i*2.35,-.36,2.3],[i*.6,.02,2.4]],[.2*i,1,0],.11))],eng:[]}),()=>({parts:[...he(i=>ze([[-2,.34,.12,.14,-.2,i*1.86,4],[-1.2,.5,.34,.26,-.14,i*1.9,4],[1.6,.54,.44,.3,-.08,i*1.88,4],[2.6,.44,.36,.28,-.06,i*1.82,4]])),...he(i=>Ue([[i*.5,.1,-1],[i*1.7,0,-.6],[i*1.7,0,2],[i*.5,.1,2.2]],[0,1,0],.16,da,1)),...he(i=>_i(i*1.86,-.06,2.8,.34))],eng:[[1.86,-.06,3,.31],[-1.86,-.06,3,.31]]})],Ly=(i,t,e,n)=>{let s=new or(i,t,10,34).scale(1,.78,2.6).translate(0,e,n),r=s.toNonIndexed(),a=new Float32Array(r.attributes.position.count*2);for(let o=0;o<a.length;o+=2)a[o]=jn[0],a[o+1]=jn[1];return r.setAttribute("uv",new ee(a,2)),r},Dy=[()=>[],i=>he(t=>Ue([[t*.42,i-.2,1.1],[t*.98,i+.72,2.5],[t*1.02,i+.74,3.2],[t*.42,i-.2,2.8]],[1,-.5*t,0],.08)),i=>[Ue([[0,i-.15,.8],[0,i+1.15,2.7],[0,i+1.18,3.4],[0,i-.15,3]],[1,0,0],.1),...he(t=>Ue([[t*.02,i+1.02,2.7],[t*.95,i+.9,3],[t*.95,i+.92,3.4],[t*.02,i+1.06,3.4]],[0,1,0],.05,jn))],i=>[...he(t=>Ue([[t*.45,i-.25,1.6],[t*.6,i+.5,2.1],[t*.6,i+.5,3],[t*.45,i-.25,2.7]],[1,0,0],.07,da,1)),Ue([[-1.95,i+.46,2],[1.95,i+.46,2],[1.95,i+.6,3.05],[-1.95,i+.6,3.05]],[0,1,0],.07,jn,1),...he(t=>Ue([[t*1.95,i+.2,2],[t*1.95,i+.85,2.3],[t*1.95,i+.85,3.05],[t*1.95,i+.2,3]],[1,0,0],.05))],i=>he(t=>Ue([[t*.1,i-.2,1.3],[t*1.5,i+.85,2.7],[t*1.55,i+.88,3.3],[t*.1,i-.2,2.8]],[.75*t,-1,0],.08)),i=>[Ly(1.35,.1,i+.2,2.3),...he(t=>Ue([[t*.3,i-.1,2],[t*1.3,i+.2,2.1],[t*1.3,i+.2,2.6],[t*.3,i-.1,2.6]],[0,1,0],.06,da))]];function Ny(i){let t=Py[i.body](),e=Iy[i.pods](),n=Dy[i.tail](t.top);return{parts:[...t.parts,...e.parts,...n].map(r=>{for(let a of Object.keys(r.attributes))["position","normal","uv"].includes(a)||r.deleteAttribute(a);return r}),eng:[...t.eng,...e.eng]}}function Uy(i,t,e,n,s){let r="#"+e.a,a="#"+e.b,o="#"+e.c;i.fillStyle=r,i.fillRect(0,0,t,t),i.fillStyle=a;let l=(c,h)=>{for(let f of[1,-1])i.fillStyle=c,i.beginPath(),h.forEach(([u,m],d)=>i[d?"lineTo":"moveTo"](n(u*f),s(m))),i.fill()};if(e.pattern===1&&(l(a,[[0,-5.2],[1.4,-5.2],[1.4,-2.2],[0,-1.7]]),l(o,[[0,-1.6],[1.4,-2.1],[1.4,-1.85],[0,-1.35]]),l(a,[[1.45,1.6],[2.6,1.6],[2.6,3.6],[1.45,3.6]])),e.pattern===2&&(l(a,[[.1,-5.2],[.34,-5.2],[.34,3.6],[.1,3.6]]),l(a,[[1.7,-4],[2.05,-4],[2.05,3.6],[1.7,3.6]]),l(o,[[.4,-5.2],[.46,-5.2],[.46,3.6],[.4,3.6]])),e.pattern===3)for(let c=0;c<4;c++){let h=-3.2+c*1.7;l(c%2?o:a,[[0,h],[2.6,h+1.5],[2.6,h+2.1],[0,h+.6]])}if(e.pattern===4&&(i.fillStyle=a,i.fillRect(t/2,0,t/2,t),i.fillStyle=o,i.fillRect(t/2-7,0,14,t)),e.pattern===5){let c=t/22;for(let h=0;h<22;h++)for(let f=11;f<22;f++)(h+f)%2&&i.fillRect(h*c,f*c,c,c);l(o,[[0,.05],[2.8,.05],[2.8,.25],[0,.25]])}if(e.pattern===6)for(let c=0;c<13;c++){let h=-4.8+c*.68;l(a,[[0,h],[.9,h-.3],[2.6,h+.1],[2.6,h+.36],[.9,h],[0,h+.32]])}return o}function ky(i,t){let n=document.createElement("canvas");n.width=1024,n.height=1024;let s=n.getContext("2d"),[r,a,o]=i.c,l=x=>mm(x)*1024,c=x=>(1-gm(x))*1024;s.fillStyle=r,s.fillRect(0,0,1024,1024);let h=i.custom,f=h&&Uy(s,1024,h,l,c),u=(x,g)=>{for(let M of[1,-1])s.fillStyle=x,s.beginPath(),g.forEach(([C,E],T)=>s[T?"lineTo":"moveTo"](l(C*M),c(E))),s.fill()};if(i.id==="kestrel"&&(u(a,[[0,-4.4],[.7,-4.4],[.7,-2.6],[0,-2.1]]),u(a,[[1.2,.2],[2.4,-.6],[2.4,.6],[1.2,1.4]]),u(o,[[1.2,1.6],[2.4,.8],[2.4,1.1],[1.2,1.9]]),u(a,[[0,1.2],[.9,1.9],[.9,2.4],[0,1.7]]),u(a,[[1.5,2.4],[2.4,2.4],[2.4,3.4],[1.5,3.4]])),i.id==="oortworks"&&(u(a,[[0,-5.2],[.5,-5.2],[.5,-3],[0,-3]]),u(o,[[0,-2.8],[.5,-2.8],[.5,-2.5],[0,-2.5]]),u(a,[[.7,-.6],[2.6,2.6],[2,2.6],[.55,.3]]),u(o,[[.55,.7],[1.7,2.6],[1.4,2.6],[.5,1.1]])),i.id==="mamba"){for(let x=0;x<7;x++)u(a,[[.4,-3.4+x*.95],[1.7,-3.9+x*.95],[1.7,-3.55+x*.95],[.4,-3.05+x*.95]]);u(o,[[0,.8],[.35,.8],[.35,3],[0,3]]),u(a,[[1.9,0],[2.6,0],[2.6,2.4],[1.9,2.4]])}i.id==="taiga"&&(u(a,[[0,-4],[1,-4],[1,-2.7],[0,-2.7]]),u(a,[[.62,-2.4],[.82,-2.4],[.82,3.2],[.62,3.2]]),u(a,[[1.2,-.7],[2.4,-.7],[2.4,.3],[1.2,.3]]),u(o,[[1.2,.5],[2.4,.5],[2.4,.75],[1.2,.75]])),s.fillStyle=i.id==="taiga"||i.id==="kestrel"?o:a,s.textAlign="center",s.textBaseline="middle",s.font="900 78px Archivo";let m=h?null:{kestrel:[0,2],oortworks:[0,2.6],mamba:[0,2.1],taiga:[0,1.7]}[i.id];!h&&i.id!=="mamba"&&s.fillText(String(t),l(m[0]),c(m[1])),h&&(s.fillStyle=f,s.strokeStyle=r,s.lineWidth=16,s.lineJoin="round",s.strokeText(String(h.num),l(0),c(1.9)),s.fillText(String(h.num),l(0),c(1.9)),t=h.num),s.font="900 40px Archivo";for(let x of[1,-1])s.fillText(String(t),l(x*1.72),c(1.7));s.strokeStyle="rgba(10,10,14,.34)",s.lineWidth=2;for(let x of[-2.4,-1.1,.35,1.45,2.3])s.beginPath(),s.moveTo(0,c(x)),s.lineTo(1024,c(x)),s.stroke();for(let x of[1,-1])s.beginPath(),s.moveTo(l(x*.4),c(-2.4)),s.lineTo(l(x*.52),c(3)),s.stroke(),s.beginPath(),s.moveTo(l(x*1.72),c(-1)),s.lineTo(l(x*1.72),c(1.4)),s.stroke();let d=(x,g)=>{s.fillStyle=g,s.fillRect(x[0]*1024-26,(1-x[1])*1024-26,52,52)};d(da,"#1b1c20"),d(_s,"#050608"),d(jn,a);let _=new Pi(n);return _.colorSpace=ln,_.anisotropy=8,_}var pm={};function pf(i,t,e){let n=i.custom,s=n?[n.body,n.pods,n.tail].join("."):i.id,r=pm[s]||(pm[s]=(()=>{let l=n?Ny(n):Cy[i.id](),c=fm(l.parts);return l.parts.forEach(h=>h.dispose()),{g:c,eng:l.eng}})()),a=new ks({map:ky(i,t),roughness:.3,metalness:.12,envMap:e,envMapIntensity:e&&e.userData.k||1.2}),o=new ge(r.g,a);return o.userData.eng=r.eng,o.userData.keepGeo=!0,o}Ni();ua();var gr=J,rh=i=>new Lt(i),Co={transparent:!0,depthWrite:!1,blending:Hs};function Fy(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,.62)"),e.addColorStop(.45,"rgba(255,255,255,.16)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new Pi(i)}var ah=class{constructor(t){let e=new Kr(1,.04,1,14,8,!0);e.rotateX(-Math.PI/2),e.translate(0,0,.5),this.col=new Hn(new Float32Array(t*4),4),e.setAttribute("col",this.col),this.u={time:{value:0}},this.mesh=new cn(e,new xe({...Co,side:hn,uniforms:this.u,vertexShader:"attribute vec4 col;varying vec4 K;varying float z,f;void main(){K=col;z=position.z;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*mat3(instanceMatrix)*normal);f=abs(dot(n,normalize(-q.xyz)));gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec4 K;varying float z,f;uniform float time;void main(){float zz=clamp(1.-z,0.,1.);float a=pow(zz+1e-4,1.6)*pow(max(f,1e-4),1.2)*K.w;float d=.75+.25*sin(z*34.-time*90.);vec3 c=mix(K.rgb,vec3(1.),pow(zz+1e-4,5.)*.85);gl_FragColor=vec4(c*a*d*2.6,1.);}"}),t),this.mesh.frustumCulled=!1,this.n=0,this.max=t}begin(t){this.n=0,this.u.time.value=t}add(t,e,n){this.n>=this.max||(this.mesh.setMatrixAt(this.n,t),this.col.setXYZW(this.n++,e.r,e.g,e.b,n))}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.col.needsUpdate=!0}},oh=class{constructor(t=700){this.max=t,this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t),this.q=[];let e=this.g=new ye;e.setAttribute("position",new ee(this.p,3)),e.setAttribute("col",new ee(this.c,4)),e.setAttribute("sz",new ee(this.s,1)),this.u={map:{value:Fy()},k:{value:400}},this.mesh=new Us(e,new xe({...Co,uniforms:this.u,vertexShader:"attribute vec4 col;attribute float sz;uniform float k;varying vec4 K;void main(){K=col;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(sz*k/max(.5,-q.z),480.);}",fragmentShader:"uniform sampler2D map;varying vec4 K;void main(){gl_FragColor=vec4(K.rgb*K.a*texture2D(map,gl_PointCoord).a,1.);}"})),this.mesh.frustumCulled=!1,this.live=[]}spark(t,e,n,s,r,a=1.5,o=null){this.live.length>this.max-90&&this.live.shift(),this.live.push({p:t.clone(),v:e.clone(),c:n,size:s,life:r,t:r,drag:a,g:o})}burst(t,e,n,s,r,a,o=.5,l=.6){let c=new gr;for(let h=0;h<r;h++)c.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(a*(.3+Math.random())).addScaledVector(n,a*.4).add(e),this.spark(t,c,s,o*(.5+Math.random()),l*(.4+Math.random()*.8))}begin(t){this.n=0;for(let e of this.live)e.t-=t,e.p.addScaledVector(e.v,t),e.v.multiplyScalar(Math.exp(-e.drag*t));this.live=this.live.filter(e=>e.t>0);for(let e of this.live){let n=e.t/e.life;this.dot(e.p,e.c,n*n*2.2,e.size*(.4+.6*n))}}dot(t,e,n,s){let r=this.n;r>=this.max||(this.n++,t.toArray(this.p,r*3),this.c[r*4]=e.r,this.c[r*4+1]=e.g,this.c[r*4+2]=e.b,this.c[r*4+3]=n,this.s[r]=s)}end(){this.g.setDrawRange(0,this.n);for(let t of["position","col","sz"])this.g.attributes[t].needsUpdate=!0}},lh=class{constructor(t,e){this.max=t,this.live=[],this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t);let n=this.g=new ye;n.setAttribute("position",new ee(this.p,3)),n.setAttribute("col",new ee(this.c,4)),n.setAttribute("sz",new ee(this.s,1)),this.u={map:{value:e},k:{value:400}},this.mesh=new Us(n,new xe({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:"attribute vec4 col;attribute float sz;uniform float k;varying vec4 K;varying float r;void main(){K=col;r=sz*7.;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(sz*k/max(2.,-q.z),230.);K.a*=smoothstep(1.5,6.,-q.z);}",fragmentShader:"uniform sampler2D map;varying vec4 K;varying float r;void main(){vec2 p=gl_PointCoord-.5;float c=cos(r),s=sin(r);p=mat2(c,-s,s,c)*p;float n=.75+.25*sin(p.x*14.+r)*sin(p.y*11.-r*2.);float a=texture2D(map,gl_PointCoord).a;gl_FragColor=vec4(K.rgb,min(1.,a*1.6)*K.a*n);}"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}puff(t,e,n,s,r,a){this.live.length>=this.max&&this.live.shift(),this.live.push({p:t.clone(),v:e.clone(),c:n,size:s,life:r,t:r,a})}update(t){let e=0;for(let n of this.live)n.t-=t,n.p.addScaledVector(n.v,t),n.v.multiplyScalar(Math.exp(-t*2.2));this.live=this.live.filter(n=>n.t>0);for(let n of this.live){let s=1-n.t/n.life;n.p.toArray(this.p,e*3),this.c.set([n.c.r,n.c.g,n.c.b,n.a*Math.min(1,s*8)*(1-s)**1.4],e*4),this.s[e++]=n.size*(.5+2.2*Math.sqrt(s))}this.g.setDrawRange(0,e);for(let n of["position","col","sz"])this.g.attributes[n].needsUpdate=!0}},ch=class{constructor(t,e=26){this.n=t,this.len=e;let n=this.pos=new Float32Array(t*e*6),s=this.col=new Float32Array(t*e*8),r=[];for(let o=0;o<t;o++)for(let l=0;l<e-1;l++){let c=(o*e+l)*2;r.push(c,c+1,c+2,c+1,c+3,c+2)}let a=this.g=new ye;a.setAttribute("position",new ee(n,3)),a.setAttribute("col",new ee(s,4)),a.setIndex(r),this.mesh=new ge(a,new xe({...Co,side:hn,vertexShader:"attribute vec4 col;varying vec4 K;varying float e;void main(){K=col;e=mod(float(gl_VertexID),2.)*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec4 K;varying float e;void main(){float k=1.-e*e;gl_FragColor=vec4(K.rgb*K.a*k*k,1.);}"})),this.mesh.frustumCulled=!1,this.h=[...Array(t)].map(()=>[]),this.acc=0}push(t,e,n){let s=this.h[t];s.unshift([e.clone(),n.clone()]),s.length>this.len-1&&s.pop()}set(t,e,n,s,r,a){let o=this.h[t],l=this.len;for(let c=0;c<l;c++){let h=c===0?[e,n]:o[Math.min(c-1,o.length-1)]||[e,n],f=(t*l+c)*2,u=a*(1-c/l*.55),m=r*(1-c/(l-1))**1.5;for(let d of[0,1]){let _=(f+d)*3,x=d?u:-u;this.pos[_]=h[0].x+h[1].x*x,this.pos[_+1]=h[0].y+h[1].y*x,this.pos[_+2]=h[0].z+h[1].z*x;let g=(f+d)*4;this.col[g]=s.r,this.col[g+1]=s.g,this.col[g+2]=s.b,this.col[g+3]=m}}}clear(t){this.h[t]=[]}end(){this.g.attributes.position.needsUpdate=!0,this.g.attributes.col.needsUpdate=!0}};function vm(i=260,t="#ffffff"){let e=new ye,n=new Float32Array(i*6),s=new Float32Array(i*2);for(let o=0;o<i;o++){let l=[Math.random(),Math.random(),Math.random()];n.set(l,o*6),n.set(l,o*6+3),s[o*2+1]=1}e.setAttribute("position",new ee(n,3)),e.setAttribute("e",new ee(s,1));let r={cam:{value:new gr},vel:{value:new gr},c:{value:rh(t)},k:{value:0}},a=new Xa(e,new xe({...Co,uniforms:r,vertexShader:"attribute float e;uniform vec3 cam,vel;varying float a;void main(){vec3 B=vec3(120.);vec3 q=mod(position*B-cam,B)-B*.5;float d=length(q);a=(1.-e*.9)*smoothstep(60.,30.,d)*smoothstep(3.,12.,d);gl_Position=projectionMatrix*viewMatrix*vec4(cam+q+vel*e,1.);}",fragmentShader:"uniform vec3 c;uniform float k;varying float a;void main(){gl_FragColor=vec4(c*a*k,1.);}"}));return a.frustumCulled=!1,{mesh:a,u:r}}function mf(i,t,e){let n=new pi(1,1,1,6);n.rotateX(-Math.PI/2);let s={time:{value:0},a:{value:rh(e.accent)},b:{value:rh("#ffffff")}},r=(c,h,f,u)=>{let m=new Hn(new Float32Array(c.length).fill(1),1),d=n.clone();d.setAttribute("st",m);let _=new cn(d,new xe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:s,vertexShader:"attribute float st;varying vec2 v;varying float S;void main(){v=uv;S=st;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;varying float S;uniform float time;uniform vec3 a,b;"+u}),Math.max(1,c.length)),x=new $t,g=new gr;return c.forEach((M,C)=>{let E=i.frame(M.s);i.point(M.s,M.x,.07,g);let T=new gr(...E.r).normalize(),w=new gr(...E.u).normalize(),p=new gr(...E.t).normalize();x.makeBasis(T.multiplyScalar(h),w,p.multiplyScalar(-f)).setPosition(i.point(M.s,M.x,.07,g)),_.setMatrixAt(C,x)}),_.count=c.length,_.frustumCulled=!1,_.renderOrder=1,{m:_,st:m}},a=r(t.boosts,6.4,11,"void main(){float y=v.y-abs(v.x-.5)*.55;float c=fract(y*3.-time*2.6);float g=smoothstep(.0,.06,c)*smoothstep(.55,.49,c);float e=step(.035,v.x)*step(v.x,.965);float edge=1.-e;gl_FragColor=vec4(mix(vec3(.01),a*(1.2+2.6*v.y),g*e)+a*edge*2.,.94);}"),o=r(t.pads,5,5,"void main(){vec2 q=(v-.5)*2.;float d=max(abs(q.x),abs(q.y));float ring=smoothstep(.98,.95,d)*smoothstep(.76,.8,d);float r=abs(q.x)+abs(q.y);float p=fract(r*1.4+time*1.3);float dia=smoothstep(.0,.05,p)*smoothstep(.4,.34,p)*step(d,.72);float al=step(d,.98);gl_FragColor=vec4(mix(vec3(.015),b*1.7,max(ring,dia))*mix(.12,1.,S),al*.92);}"),l=new We;return l.add(a.m,o.m),{group:l,update(c){s.time.value=c,t.pads.forEach((h,f)=>{o.st.array[f]=h.off?0:1}),o.st.needsUpdate=!0}}}function _m(i){return new ge(new ar(1,4),new xe({...Co,uniforms:{c:{value:rh(i)},k:{value:1},time:{value:0}},vertexShader:"varying vec3 n,q,o;void main(){o=position;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);q=p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,q,o;uniform vec3 c;uniform float k,time;void main(){float f=pow(clamp(1.-dot(n,normalize(-q)),1e-4,1.),2.2);float b=smoothstep(.9,1.,sin(o.z*9.+time*9.));gl_FragColor=vec4(c*(f*1.6+b*.25)*k,1.);}"}))}var xr=class{constructor(t,e){this.r=t,this.quality=e,this.cam=new ms,this.sc=new Ci,this.quad=new ge(new pi(2,2)),this.quad.frustumCulled=!1,this.sc.add(this.quad);let n="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",s=(r,a)=>new xe({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:n,fragmentShader:"varying vec2 u;"+a});this.down=s({t:{value:null},px:{value:new qt},th:{value:1}},"uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i/2)*2.-1.,mod(float(i),2.)*2.-1.);vec3 s=clamp(texture2D(t,u+o*px).rgb,0.,9.);if(!(s.r+s.g+s.b>=0.))s=vec3(0.);c+=s;}c*=.25;if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th*.75,th*1.7,l);}gl_FragColor=vec4(c,1.);}"),this.blur=s({t:{value:null},d:{value:new qt}},"uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.385).rgb+texture2D(t,u-d*1.385).rgb)*.316;c+=(texture2D(t,u+d*3.231).rgb+texture2D(t,u-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}"),this.out=s({t:{value:null},b1:{value:null},b2:{value:null},bl:{value:1},bg:{value:1},sp:{value:0},hit:{value:0},asp:{value:2},tm:{value:0},fade:{value:0}},`uniform sampler2D t,b1,b2;uniform float bg,bl,sp,hit,asp,tm,fade;
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      void main(){vec2 q=u-.5;float r=dot(q,q)*2.;vec2 d=q*r*(.010*sp+.02*hit);vec3 c;c.r=texture2D(t,u-d).r;c.g=texture2D(t,u).g;c.b=texture2D(t,u+d).b;
        if(sp>.05){vec3 s=vec3(0.);for(int i=1;i<5;i++)s+=texture2D(t,u-q*r*.028*sp*float(i)).rgb;c=mix(c,s*.25,clamp(r*1.5*sp,0.,.75));}
        if(bl>0.)c+=(texture2D(b1,u).rgb*.42+texture2D(b2,u).rgb*.55)*bl*bg;
        c*=1.-r*.3;c=aces(c*.92);c=mix(c,vec3(.75,.05,.02),hit*r*.55);c=pow(c,vec3(1./2.2));
        float n=fract(sin(dot(gl_FragCoord.xy+tm,vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.016;gl_FragColor=vec4(c*(1.-fade),1.);}`),ie&&(this.out=Object.assign(s({},"uniform sampler2D t;uniform float hit;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec2 q=u-.5;float r=dot(q,q)*2.;vec3 c=aces(texture2D(t,u).rgb*(1.-r*.3)*.95);gl_FragColor=vec4(pow(mix(c,vec3(.75,.05,.02),hit*r*.55),vec3(1./2.2)),1.);}"),{uniforms:this.out.uniforms})),this.sized=!1}size(t,e){this.dispose();let n=Gn,s={type:n,depthBuffer:!1};if(this.rt=new Ke(t,e,ie&&!this.wide?{type:oo,format:lo}:{type:n,samples:this.quality>0?4:0}),ie){if(!this.wide){let o=this.r.getContext();this.r.setRenderTarget(this.rt),o.checkFramebufferStatus(o.FRAMEBUFFER)!==o.FRAMEBUFFER_COMPLETE&&(this.wide=!0,this.rt.dispose(),this.rt=new Ke(t,e,{type:n})),this.r.setRenderTarget(null)}return}let r=[t>>2,e>>2].map(o=>Math.max(4,o)),a=[t>>4,e>>4].map(o=>Math.max(4,o));this.a=[new Ke(...r,s),new Ke(...r,s)],this.b=[new Ke(...a,s),new Ke(...a,s)],this.out.uniforms.asp.value=t/e}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}render(t,e,n){let s=this.r,r=this.out.uniforms;if(s.setRenderTarget(this.rt),s.clear(),s.render(t,e),this.quality>0){let a=this.down.uniforms,o=this.blur.uniforms,l=this.a,c=this.b;a.t.value=this.rt.texture,a.px.value.set(1/this.rt.width,1/this.rt.height),a.th.value=.95,this.pass(this.down,l[0]);let h=f=>{o.t.value=f[0].texture,o.d.value.set(1/f[0].width,0),this.pass(this.blur,f[1]),o.t.value=f[1].texture,o.d.value.set(0,1/f[0].height),this.pass(this.blur,f[0])};h(l),a.t.value=l[0].texture,a.px.value.set(1/l[0].width,1/l[0].height),a.th.value=0,this.pass(this.down,c[0]),h(c),h(c),r.b1.value=l[0].texture,r.b2.value=c[0].texture,r.bl.value=1}else r.bl.value=0;r.t.value=this.rt.texture,n&&(s.setRenderTarget(null),s.setViewport(...n),s.setScissor(...n),s.setScissorTest(!0)),this.pass(this.out,null),n&&s.setScissorTest(!1)}dispose(){for(let t of[this.rt,...this.a||[],...this.b||[]])t&&t.dispose()}};Ni();To();ua();var pa=J,Oy=new Lt("#ffb060"),By=new Lt("#fff"),ma=new Lt("#ff5a18"),zy=new Lt(.06,.05,.05),hh=class{constructor(t,e,n,s){Object.assign(this,{ter:t,track:e,dust:n,live:[],max:ie?36:s?150:80});let r=(a,o)=>{this.attr=new Hn(new Float32Array(o*3).fill(1),3),a.setAttribute("inst",this.attr);let l=new cn(a,t.rockMat,o);return l.frustumCulled=!1,l.count=0,l};this.big=r(Ro(ie?1:3,4),18),this.bits=r(Ro(ie?0:1,7),this.max),this.group=new We,this.group.add(this.big,this.bits),this.M=new $t,this.Q=new mn,this.E=new Sn,this.p=new pa,this.v=new pa,this.s=new pa,this.o={}}reset(t){this.race=t,this.live=[],this.seen=new Map,this.gone=0,this.ter.mend(),this.big.count=this.bits.count=0}shade(t,e,n){let s=this.ter.light(t.x,t.y+1,t.z),r=this.ter.cave(e,n);return[s[0]*r,Math.max(.3,s[1]*r)]}smash(t,e,n){let{q:s,ship:r}=t,a=this.track,o=this.p;if(s.fall||this.ter.hide(s.id),!n)return;a.point(s.s,t.x,t.h+.6,o);let l=this.shade(o,s.s,t.x),c=ie?9:26,h=a.frame(s.s);for(let m=0;m<c;m++){this.live.length>=this.max&&this.live.shift();let d=Math.random()*6.28,_=Math.random();this.live.push({s:s.s+(Math.random()-.5)*s.r,x:t.x+(Math.random()-.5)*s.r*1.5,h:t.h+Math.random()*s.r*1.3,vs:r.vs*(.5+Math.random()*.75)+Math.cos(d)*8,vx:Math.sin(d)*(5+_*15),vh:5+Math.random()*15,r:s.r*(.12+Math.random()**2*.34),a:d,w:3+Math.random()*9,t:1.5+Math.random()*.9,l})}let f=new pa(...h.t).multiplyScalar(r.vs*.6),u=new pa(...h.u);e.sparks.burst(o,f,u,Oy,ie?14:44,24,1.1,.7),e.sparks.burst(o,f,u,By,ie?4:12,12,3.2,.35),s.bomb&&e.sparks.burst(o,f,u,ma,ie?8:30,20,2.2,1);for(let m=0;m<(ie?5:16);m++)this.v.copy(f).multiplyScalar(.3+Math.random()*.6),this.v.x+=(Math.random()-.5)*24,this.v.y+=Math.random()*14,this.v.z+=(Math.random()-.5)*24,e.dust.puff(o,this.v,this.dust,s.r*2+Math.random()*2,1.5,.6)}puffs(t,e,n,s,r,a=this.dust){for(let o=0;o<e;o++)this.v.set((Math.random()-.5)*n,Math.random()*n*.6,(Math.random()-.5)*n),r.dust.puff(t,this.v,a,s*(.7+Math.random()*.6),1.5,.55)}update(t,e,n,s){let r=this.race,a=this.track,{M:o,Q:l,E:c,p:h,s:f}=this;if(!r)return;if(r.broken.size<this.gone&&this.ter.mend(),r.broken.size!==this.gone)for(let d of r.broken)d<1e3&&this.ter.hide(d);this.gone=r.broken.size;let u=0,m=this.big.geometry.attributes.inst;for(let d of r.rocks){if(!d.fall||u>17)continue;let _=r.time-d.n,x=a.scalar(a.w,d.s),g=nh(d,_,x,this.o),M=g?g.x:d.x,C=g?g.h:d.r*.35;a.point(d.s,M,C,h);let E=this.seen.get(d.id);E||this.seen.set(d.id,E={a:d.id%7,l:this.shade(a.point(d.s,d.x,1,this.v),d.s,d.x)});let T=n(h),w=d.bomb?oa:wo;if(g&&t&&(E.a+=t*(d.bomb?5:9/d.r)*-d.side),l.setFromEuler(c.set(d.id*1.3,d.id*2.1,E.a)),o.compose(h,l,f.set(d.r*1.15,d.r*1.08,d.r*1.15)),this.big.setMatrixAt(u,o),m.setXYZ(u++,E.l[0],E.l[1],d.r),g&&t&&T<420?d.bomb?(e.sparks.dot(h,ma,2.2,d.r*6),Math.random()<t*50&&(this.v.set((Math.random()-.5)*6,8,(Math.random()-.5)*6),e.sparks.spark(h,this.v,ma,d.r*1.4,.9)),Math.random()<t*30&&(this.v.set(0,5,0),e.dust.puff(h,this.v,zy,d.r*2,1.4,.5)),a.point(d.s,d.x,.5,this.v),e.sparks.dot(this.v,ma,.5+.5*Math.sin(_*22),9)):Math.random()<t*(ie?16:48)&&this.puffs(h,1,9,d.r*1.8,e):d.bomb&&T<300&&e.sparks.dot(h,ma,.5*Math.max(0,1-(_-oa)/9),d.r*4),!E.hit&&_>(d.bomb?oa:aa)&&(E.hit=1,_<w+.4)){if(T<420&&(this.puffs(h,ie?5:16,d.bomb?26:16,d.r*2,e),d.bomb)){let p=a.frame(d.s);e.sparks.burst(h,this.v.set(0,0,0).clone(),new pa(...p.u),ma,ie?16:60,24,1.8,1)}s(d.bomb?"blast":"thud",d)}}if(this.big.count=u,this.big.instanceMatrix.needsUpdate=!0,m.needsUpdate=!0,this.live.length||this.bits.count){let d=this.bits.geometry.attributes.inst;u=0;for(let _ of this.live){_.t-=t,_.vh-=34*t,_.s+=_.vs*t,_.x+=_.vx*t;let x=_.r0===void 0?a.rise(_.s):_.r0,g=a.rise(_.s);_.r0=g,_.h+=_.vh*t+x-g,_.vs*=Math.exp(-t*.7),_.h<_.r*.4&&(_.h=_.r*.4,_.vh=Math.abs(_.vh)*.42,_.vs*=.72,_.vx*=.7,_.w*=.7),_.a+=_.w*t}this.live=this.live.filter(_=>_.t>0);for(let _ of this.live){a.point(_.s,_.x,_.h,h);let x=_.r*Math.min(1,_.t*3)*Math.max(0,Math.min(1,(n(h)-4)/9));l.setFromEuler(c.set(_.a,_.a*.7,_.a*1.3)),o.compose(h,l,f.set(x,x*.8,x)),this.bits.setMatrixAt(u,o),d.setXYZ(u++,_.l[0],_.l[1],_.r*2)}this.bits.count=u,this.bits.instanceMatrix.needsUpdate=!0,d.needsUpdate=!0}}};var uh=(i,t,e)=>Math.max(t,Math.min(e,i)),tn=window.PerigeeNative,Hy=["a","b","x","y","lb","rb","menu","view","up","down","left","right","back"],fh=class{constructor(t){this.set=t,this.tilt=0,this.rawTilt=0,this.hasTilt=!1,this.pad=null,this.mode="tilt",this.held={},this.hit={},this.ax={lx:0,ly:0,rx:0,lt:0,rt:0},this.keys={},this.keyHit={},this.touch={l:!1,r:!1,s:0},this.touchHit={},this.menuHeld={},this.prev={},addEventListener("keydown",e=>{e.target.tagName!=="INPUT"&&(this.keys[e.code]||(this.keyHit[e.code]=1),this.keys[e.code]=1,/Arrow|Space/.test(e.code)&&e.preventDefault(),e.repeat||(this.mode="keys"))}),addEventListener("keyup",e=>{this.keys[e.code]=0}),tn||addEventListener("deviceorientation",e=>{if(e.beta===null)return;let n=e.beta*Math.PI/180,s=e.gamma*Math.PI/180,r=screen.orientation&&screen.orientation.angle||0,a=-Math.cos(n)*Math.sin(s),o=Math.sin(n);this.hasTilt=!0,this.rawTilt=Math.asin(uh(r===90?o:r===270?-o:-a,-1,1))})}ask(){try{!tn&&window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission&&DeviceOrientationEvent.requestPermission().catch(()=>{})}catch{}}calibrate(){this.set.zero=uh(this.rawTilt,-.6,.6)}poll(t){let e={},n={lx:0,ly:0,rx:0,lt:0,rt:0},s=null,r={};if(tn){let f=tn.poll().split("|");this.rawTilt=+f[0],this.hasTilt=f[1]==="1",n={lx:+f[2],ly:+f[3],rx:+f[4],lt:+f[5],rt:+f[6]};let u=+f[7],m=+f[8];Hy.forEach((d,_)=>{u>>_&1&&(e[d]=1),m>>_&1&&(r[d]=1)}),s=f.slice(9).join("|")||null}else if(navigator.getGamepads){let f=null;try{f=[...navigator.getGamepads()].find(u=>u&&u.connected&&u.buttons.length>9)}catch{}if(f){let u=m=>f.buttons[m]?f.buttons[m].value||+f.buttons[m].pressed:0;s=f.id,n={lx:f.axes[0]||0,ly:f.axes[1]||0,rx:f.axes[2]||0,lt:u(6),rt:u(7)},[["a",0],["b",1],["x",2],["y",3],["lb",4],["rb",5],["view",8],["menu",9],["up",12],["down",13],["left",14],["right",15]].forEach(([m,d])=>{u(d)>.5&&(e[m]=1)});for(let m in e)this.prev[m]||(r[m]=1)}}this.prev=e,this.pad=s;let a=f=>Math.abs(f)<.12?0:(f-Math.sign(f)*.12)/.88;for(let f of["lx","ly","rx"])n[f]=a(n[f]);(Object.keys(e).some(f=>f!=="back")||Math.abs(n.lx)>.25||Math.abs(n.ly)>.25||n.rt>.3||n.lt>.3)&&(this.mode="pad");let o=this.keys,l=this.keyHit;(l.Enter||l.Space)&&(r.a=1),l.Escape&&(r.b=1,r.menu=1),(l.KeyX||l.Space)&&(r.x=1),l.KeyC&&(r.y=1),l.KeyB&&(r.b=1),l.KeyP&&(r.menu=1);for(let[f,u]of[["up","ArrowUp"],["down","ArrowDown"],["left","ArrowLeft"],["right","ArrowRight"]])l[u]&&(r[f]=1),o[u]&&(e[f]=1);this.keyHit={},Object.assign(r,this.touchHit),this.touchHit={};let c={up:n.ly<-.55,down:n.ly>.55,left:n.lx<-.55,right:n.lx>.55};this.nav={};for(let f in c){let u=c[f]||e[f],m=this.menuHeld[f]||0;(r[f]||u&&!m)&&(this.nav[f]=1);let d=u?m+t:0;u&&d>.42&&Math.floor(d/.13)>Math.floor(m/.13)&&(this.nav[f]=1),this.menuHeld[f]=d}this.held=e,this.hit=r,this.ax=n;let h=this.rawTilt-(this.set.zero||0);this.tilt+=(h-this.tilt)*(1-Math.exp(-t*22))}drive(){let t=this.keys,e=this.set,n=this.mode==="pad",s=this.mode==="keys",r={thrust:0,steer:0,abL:0,abR:0};if(n){let a=this.ax.lx+(this.held.right?1:0)-(this.held.left?1:0);a=uh(a,-1,1),r.steer=Math.sign(a)*Math.abs(a)**1.5,r.thrust=Math.max(this.ax.rt,this.held.a?1:0),e.auto&&(r.thrust=1),r.abL=this.held.lb?1:0,r.abR=this.held.rb?1:0,this.ax.lt>.1&&(r.abL=Math.max(r.abL,this.ax.lt),r.abR=Math.max(r.abR,this.ax.lt),r.thrust*=1-this.ax.lt*.8)}else if(s)r.steer=(t.ArrowRight||t.KeyD?1:0)-(t.ArrowLeft||t.KeyA?1:0),r.thrust=t.ArrowUp||t.KeyW?1:0,r.abL=t.KeyQ?1:0,r.abR=t.KeyE?1:0;else{let a=[.62,.46,.33,.24][e.sens]||.4,o=this.tilt,l=.022,c=Math.abs(o)<l?0:(o-Math.sign(o)*l)/a;c=uh(c,-1,1);let h=this.touch,f=h.l&&h.r;r.thrust=f?.1:1,e.steer===1?(r.steer=f?0:(h.r?1:0)-(h.l?1:0),r.abL=r.abR=f?1:0):(r.steer=Math.sign(c)*Math.abs(c)**1.25,r.abL=h.l?1:0,r.abR=h.r?1:0)}return r}buzz(t,e=1){if(this.set.buzz)try{tn?tn.buzz(t,Math.round(e*100),this.mode==="pad"):this.mode!=="pad"&&navigator.vibrate&&navigator.vibrate(t)}catch{}}lock(t){try{tn&&tn.lockRotation(t)}catch{}}share(t){try{if(tn)return tn.share(t),!0;if(navigator.share)return navigator.share({text:t}).catch(()=>{}),!0}catch{}return!1}open(t){try{tn?tn.open(t):window.open(t,"_blank")}catch{}}fromStore(){try{return!!(tn&&tn.fromStore&&tn.fromStore())}catch{return!1}}link(){try{return tn&&tn.link?tn.link():""}catch{return""}}quit(){try{tn&&tn.quit()}catch{}}},Fi=!!tn;var Vy={rust:{bpm:172,root:41,chords:[[0,3,7,10],[-4,0,3,7],[-2,2,5,9],[-5,-1,2,7]],arp:[0,7,12,15,7,12,19,12],kick:[0,10],snare:[4,12],ghost:[7,15],bass:[[0,3],[6,2],[10,4]],lead:[[0,19,6],[6,17,4],[10,15,6],[16,14,8],[26,10,5]],bright:1},cinder:{bpm:142,root:40,chords:[[0,7,12,15],[1,8,13,17],[0,7,12,15],[-2,5,10,13]],arp:[0,0,12,0,1,0,13,7],kick:[0,4,8,12],snare:[4,12],ghost:[14],bass:[[2,2],[3,1],[6,2],[10,2],[11,1],[14,2]],lead:[[0,12,3],[4,13,3],[8,12,6],[16,19,4],[22,17,8]],bright:.7},glass:{bpm:174,root:38,chords:[[0,7,10,14],[3,7,10,17],[-4,3,7,12],[-2,5,9,12]],arp:[0,14,10,7,14,19,10,22],kick:[0,10],snare:[4,12],ghost:[9],bass:[[0,6],[8,2],[10,5]],lead:[[0,26,10],[12,24,4],[16,22,8],[24,19,8]],bright:1.2},menu:{bpm:112,root:41,chords:[[0,7,10,15],[-4,3,7,12],[-2,5,10,14],[0,5,10,12]],arp:[0,7,12,19,15,12,7,10],kick:[0,7,10],snare:[8],ghost:[],bass:[[0,6],[10,4]],lead:[[0,22,12],[16,19,12]],bright:.6,soft:1}},ga=i=>440*2**((i-69)/12);async function Gy(i,t=32e3){let e=i.soft?8:24,n=60/i.bpm/4,s=n*16,r=e*s,a=2.5,o=new OfflineAudioContext(2,Math.ceil((r+a)*t),t),l=o.createDynamicsCompressor();l.threshold.value=-14,l.ratio.value=4,l.connect(o.destination);let c=o.createGain();c.gain.value=i.soft?.45:.95,c.connect(l);let h=o.createGain();h.connect(l);let f=o.createDelay(1),u=o.createGain(),m=o.createGain();f.delayTime.value=n*3,u.gain.value=.42,m.gain.value=.5,f.connect(u),u.connect(f),f.connect(m),m.connect(h);let d=o.createBuffer(1,t,t),_=d.getChannelData(0);for(let S=0;S<t;S++)_[S]=Math.random()*2-1;let x=(S,b,A,P,I)=>{let O=o.createGain();return O.gain.setValueAtTime(1e-4,S),O.gain.linearRampToValueAtTime(A,S+b),O.gain.exponentialRampToValueAtTime(8e-4,S+b+P),O.connect(I),O},g=(S,b,A,P,I,O=0)=>{let z=o.createOscillator();return z.type=S,z.frequency.setValueAtTime(b,A),z.detune.value=O,z.connect(I),z.start(A),z.stop(A+P+.05),z},M=(S,b,A,P,I,O)=>{let z=o.createBufferSource();z.buffer=d,z.loop=!0;let B=o.createBiquadFilter();B.type=A,B.frequency.value=P,B.Q.value=I,z.connect(B),B.connect(O),z.start(S,Math.random()*.7),z.stop(S+b+.05)},C=S=>{g("sine",165,S,.32,x(S,.002,1,.3,c)).frequency.exponentialRampToValueAtTime(44,S+.09),M(S,.02,"highpass",2500,.5,x(S,.001,.25,.02,c)),h.gain.setValueAtTime(.38,S),h.gain.linearRampToValueAtTime(1,S+n*2.6)},E=(S,b)=>{M(S,.2,"bandpass",2100,.6,x(S,.001,.85*b,.16,c)),g("triangle",205,S,.12,x(S,.001,.5*b,.1,c)).frequency.exponentialRampToValueAtTime(150,S+.08)},T=(S,b,A)=>M(S,A,"highpass",8200,.8,x(S,.001,.2*b,A,c));for(let S=0;S<e;S++){let b=S*s,A=Math.floor(S/4)%6,P=!i.soft&&A===3,I=A>=4||i.soft,O=i.chords[(i.soft?S>>1:S)%4],z=S%8===7;if(!P||S%4===3)for(let B of i.kick)C(b+B*n);if(!P){for(let B of i.snare)E(b+B*n,1);for(let B of i.ghost)E(b+B*n,.28)}if(z)for(let B=10;B<16;B++)E(b+B*n,.25+(B-10)*.12);if(!i.soft)for(let B=0;B<16;B++)(!P||B%4===2)&&T(b+B*n,B%4===2?1:.42,B%4===2?.11:.035);if(!P)for(let[B,L]of i.bass){let K=b+B*n,H=L*n,rt=ga(i.root-12+O[0]),mt=o.createBiquadFilter();mt.type="lowpass",mt.Q.value=i.soft?2:7;let vt=(i.soft?300:480+900*((S*7+B)%5)/5)*i.bright;mt.frequency.setValueAtTime(vt*1.8,K),mt.frequency.exponentialRampToValueAtTime(Math.max(90,vt*.32),K+H);let wt=o.createGain();wt.gain.setValueAtTime(0,K),wt.gain.linearRampToValueAtTime(.3,K+.008),wt.gain.setValueAtTime(.3,K+H*.8),wt.gain.linearRampToValueAtTime(0,K+H),mt.connect(wt),wt.connect(h),g("sawtooth",rt,K,H,mt,-14),g("sawtooth",rt,K,H,mt,13),g("square",rt/2,K,H,mt)}if(A>=1||i.soft)for(let B=0;B<16;B++){if(i.soft&&B%2)continue;let L=b+B*n,K=i.root+24+O[0]+i.arp[(B+S%2*3)%8],H=o.createBiquadFilter();H.type="lowpass",H.Q.value=5;let rt=(P?700+S%4*700:1700)*i.bright;H.frequency.setValueAtTime(rt*2,L),H.frequency.exponentialRampToValueAtTime(rt*.4,L+.13);let mt=o.createStereoPanner();mt.pan.value=B%2?.45:-.45;let vt=x(L,.004,.085,.16,mt);mt.connect(h),mt.connect(f),H.connect(vt),g("sawtooth",ga(K),L,.18,H),g("square",ga(K),L,.18,H,9)}if(P||I||A===2){let B=o.createBiquadFilter();B.type="lowpass",B.frequency.setValueAtTime(500*i.bright,b),B.frequency.linearRampToValueAtTime(1500*i.bright,b+s);let L=o.createGain();L.gain.setValueAtTime(0,b),L.gain.linearRampToValueAtTime(.05,b+.12),L.gain.setValueAtTime(.05,b+s*.9),L.gain.linearRampToValueAtTime(0,b+s*1.08),B.connect(L),L.connect(h);for(let K of O)for(let H of[-11,10])g("sawtooth",ga(i.root+12+K),b,s*1.08,B,H)}if((I||P)&&S%2===0)for(let[B,L,K]of i.lead){let H=b+B*n,rt=o.createBiquadFilter();rt.type="lowpass",rt.frequency.value=2600*i.bright;let mt=x(H,.02,.095,K*n*1.2,h);mt.connect(f),rt.connect(mt),g("sawtooth",ga(i.root+12+L),H,K*n*1.2,rt,-7),g("sawtooth",ga(i.root+12+L),H,K*n*1.2,rt,7)}}let w=await o.startRendering(),p=Math.round(r*t),y=new AudioBuffer({numberOfChannels:2,length:p,sampleRate:t});for(let S=0;S<2;S++){let b=w.getChannelData(S),A=y.getChannelData(S);A.set(b.subarray(0,p));for(let P=p;P<b.length;P++)A[P-p]+=b[P]}return y}var dh=class{constructor(t){this.vol=t,this.cache={}}start(){if(this.c){this.c.state==="suspended"&&!this.held&&this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t({latencyHint:"interactive"});this.master=e.createDynamicsCompressor(),this.master.threshold.value=-10,this.master.ratio.value=6,this.master.connect(e.destination),this.mus=e.createGain(),this.fx=e.createGain(),this.mus.connect(this.master),this.fx.connect(this.master),this.voice=e.createGain(),this.voice.gain.value=1.2,this.voice.connect(this.master),this.setVol(this.vol);let n=this.nb=e.createBuffer(1,e.sampleRate*2,e.sampleRate),s=n.getChannelData(0);for(let l=0;l<s.length;l++)s[l]=Math.random()*2-1;let r=this.eng={g:e.createGain(),lp:e.createBiquadFilter(),o:[],wind:e.createGain(),wf:e.createBiquadFilter(),sc:e.createGain()};r.g.gain.value=0,r.lp.type="lowpass",r.lp.Q.value=3,r.lp.connect(r.g),r.g.connect(this.fx);for(let[l,c,h]of[["sawtooth",1,.3],["sawtooth",1.507,.2],["triangle",3.01,.22],["sine",.5,.5]]){let f=e.createOscillator(),u=e.createGain();f.type=l,u.gain.value=h,f.connect(u),u.connect(r.lp),f.start(),r.o.push([f,c])}let a=l=>{let c=e.createBufferSource();c.buffer=n,c.loop=!0,c.connect(l),c.start()};r.wind.gain.value=0,r.wf.type="bandpass",r.wf.Q.value=.7,r.wf.connect(r.wind),r.wind.connect(this.fx),a(r.wf);let o=e.createBiquadFilter();o.type="bandpass",o.frequency.value=3100,o.Q.value=1.4,o.connect(r.sc),r.sc.gain.value=0,r.sc.connect(this.fx),a(o),this.want&&this.play(this.want)}setVol(t){this.vol=t,this.c&&(this.mus.gain.value=t.music/10*.6*(this.low?.5:1),this.fx.gain.value=t.fx/10*.8)}duck(t){this.low=t,this.setVol(this.vol)}hold(t){this.held=t,this.c&&(t?this.c.suspend():this.c.resume())}async play(t){if(this.want=t,!this.c)return;if(!this.cache[t]){if(t!=="menu")for(let r in this.cache)r!=="menu"&&delete this.cache[r];this.cache[t]=Gy(Vy[t]).catch(()=>null)}let e=await this.cache[t];if(this.want!==t||!e||this.now===t)return;this.stopMusic(),this.now=t;let n=this.src=this.c.createBufferSource(),s=this.sg=this.c.createGain();n.buffer=e,n.loop=!0,n.connect(s),s.connect(this.mus),s.gain.setValueAtTime(0,this.c.currentTime),s.gain.linearRampToValueAtTime(1,this.c.currentTime+.4),n.start()}stopMusic(){if(this.src){let t=this.c.currentTime;this.sg.gain.cancelScheduledValues(t),this.sg.gain.setTargetAtTime(0,t,.15),this.src.stop(t+.8),this.src=null,this.now=null}}engine(t,e,n,s,r){if(!this.c)return;let a=this.eng,o=this.c.currentTime,l=.06,c=46+e*105+(s?34:0);for(let[h,f]of a.o)h.frequency.setTargetAtTime(c*f,o,l);a.lp.frequency.setTargetAtTime(260+e*1500+n*700+(s?1800:0),o,l),a.g.gain.setTargetAtTime(t?.12+n*.1+(s?.06:0):0,o,l),a.wf.frequency.setTargetAtTime(300+e*1500,o,l),a.wind.gain.setTargetAtTime(t?e*e*.24:0,o,l),a.sc.gain.setTargetAtTime(t?r*.2:0,o,.02)}n(t,e,n,s,r,a=0,o=.8,l=0){let c=this.c,h=c.currentTime+l,f=c.createBufferSource(),u=c.createBiquadFilter(),m=c.createGain(),d=c.createStereoPanner();f.buffer=this.nb,u.type=e,u.Q.value=o,u.frequency.setValueAtTime(n,h),u.frequency.exponentialRampToValueAtTime(s,h+t),m.gain.setValueAtTime(r,h),m.gain.exponentialRampToValueAtTime(.001,h+t),d.pan.value=a,f.connect(u),u.connect(m),m.connect(d),d.connect(this.fx),f.start(h,Math.random()),f.stop(h+t)}o(t,e,n,s,r,a=0,o=0){let l=this.c,c=l.currentTime+a,h=l.createOscillator(),f=l.createGain(),u=l.createStereoPanner();h.type=e,h.frequency.setValueAtTime(n,c),h.frequency.exponentialRampToValueAtTime(s,c+t),f.gain.setValueAtTime(1e-4,c),f.gain.linearRampToValueAtTime(r,c+.006),f.gain.exponentialRampToValueAtTime(.001,c+t),u.pan.value=o,h.connect(f),f.connect(u),u.connect(this.fx),h.start(c),h.stop(c+t+.02)}sfx(t,e=1,n=0){if(!this.c||this.c.state!=="running"||e<.03)return;let s={move:()=>this.o(.05,"square",620,560,.08),ok:()=>{this.o(.07,"square",520,520,.1),this.o(.14,"square",1040,1040,.1,.06)},back:()=>this.o(.1,"square",420,300,.09),count:()=>this.o(.22,"square",440,440,.22),go:()=>{this.o(.6,"square",880,880,.24),this.o(.6,"sawtooth",440,440,.16)},boost:()=>{this.n(.7,"bandpass",500,5200,.6*e,n),this.o(.5,"sawtooth",110,520,.2*e,0,n)},pickup:()=>{for(let r=0;r<3;r++)this.o(.1,"triangle",660*1.26**r,660*1.26**r,.24,r*.05)},absorb:()=>this.o(.4,"triangle",380,1200,.25),wall:()=>{this.n(.28,"lowpass",1700,120,1*e,n),this.o(.18,"sine",130,48,.7*e,0,n)},bump:()=>{this.n(.14,"bandpass",900,300,.7*e,n),this.o(.12,"sine",170,70,.4*e,0,n)},slam:()=>{this.n(.22,"lowpass",2600,200,.9*e,n),this.o(.22,"square",190,60,.35*e,0,n)},takedown:()=>{this.o(.5,"sawtooth",220,880,.2),this.o(.7,"square",330,660,.14,.12),this.o(.9,"sine",110,40,.8)},land:()=>{this.o(.25,"sine",100,38,.6*e),this.n(.2,"lowpass",700,120,.35*e)},lance:()=>{this.n(.9,"bandpass",3200,500,.6*e,n,2),this.o(.5,"sawtooth",900,120,.2*e,0,n)},mines:()=>{for(let r=0;r<3;r++)this.o(.09,"square",240,150,.2*e,r*.08,n)},shield:()=>{this.o(.7,"sine",300,900,.3*e),this.o(.7,"sine",303,910,.3*e)},wave:()=>{this.o(1.4,"sine",90,28,.9*e,0,n),this.n(1.2,"lowpass",900,90,.8*e,n)},turbo:()=>{this.n(1.4,"bandpass",300,6200,.8*e,n),this.o(1.1,"sawtooth",80,640,.24*e,0,n)},hit:()=>{this.n(.7,"lowpass",3800,90,1.1*e,n),this.o(.5,"sine",120,32,.9*e,0,n)},wreck:()=>{this.n(1.6,"lowpass",4600,60,1.3*e,n),this.o(1.1,"sine",95,24,1*e,0,n)},lap:()=>{this.o(.12,"square",784,784,.16),this.o(.3,"square",1175,1175,.16,.1)},finish:()=>{[0,4,7,12].forEach((r,a)=>this.o(.5,"square",523*2**(r/12),523*2**(r/12),.15,a*.11))},smash:()=>{this.n(.16,"highpass",1800,3600,.7*e,n,.6),this.n(.75,"lowpass",2600,90,1.2*e,n),this.o(.5,"sine",120,30,1*e,0,n);for(let r=0;r<5;r++)this.n(.07,"bandpass",900+Math.random()*1600,500,.35*e,n,2,.18+r*.08+Math.random()*.05)},rumble:()=>{this.n(1.5,"lowpass",160,420,1.3*e,n,1.2);for(let r=0;r<6;r++)this.n(.12,"lowpass",700,160,.7*e,n,1,.1+r*.2+Math.random()*.08)},thud:()=>{this.o(.4,"sine",90,28,1*e,0,n),this.n(.4,"lowpass",900,90,.9*e,n)},bomb:()=>{this.o(1.7,"sawtooth",1500,220,.1*e,0,n),this.n(1.7,"bandpass",2600,500,.4*e,n,1.5)},blast:()=>{this.n(1.1,"lowpass",3600,60,1.3*e,n),this.o(.8,"sine",105,26,1.1*e,0,n)},jump:()=>{this.n(.9,"bandpass",420,2600,.6*e,n,.9),this.o(.45,"triangle",180,560,.24*e,0,n)},roll:()=>this.n(.55,"bandpass",900,3400,.45*e,n,2.2),ring:()=>{[0,7,12,19].forEach((r,a)=>this.o(.34,"triangle",659*2**(r/12),659*2**(r/12),.2*e,a*.045,n))},trick:()=>{[0,4,7,12,16].forEach((r,a)=>this.o(.16,"square",523*2**(r/12),523*2**(r/12),.1,a*.04)),this.n(.7,"bandpass",500,5200,.4*e,n)},warn:()=>{this.o(.09,"square",980,980,.12),this.o(.09,"square",980,980,.12,.14)},by:()=>this.n(.5,"bandpass",1900,500,.4*e,n,1.5)}[t];s&&s()}};mh();var ym=(i,t,e)=>Math.max(t,Math.min(e,i)),gh=class{constructor(t,e,n){this.net=t,this.sound=e,this.note=n,this.on=!1,this.mic=!0,this.peers=new Map,this.muted=new Set,this.servers=null,this.early=[]}async start(){if(!(this.on||this.busy)){this.busy=!0;try{if(!navigator.mediaDevices||!window.RTCPeerConnection)throw new Error("none");if(this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:1}}),!this.net.live){this.stream.getTracks().forEach(t=>t.stop());return}this.track=this.stream.getAudioTracks()[0],this.mic=!0,this.on=!0,this.sound.start(),this.sound.duck(!0),this.net.send({t:"voice",on:1})}catch(t){this.note(t.name==="NotAllowedError"?"Voice needs the microphone. Allow it for Perigee in your phone\u2019s settings.":t.message==="none"?"Voice chat isn\u2019t supported on this phone.":"Could not open the microphone.")}finally{this.busy=!1}}}stop(){if(this.on){this.on=!1,this.net.send({t:"voice",on:0});for(let t of[...this.peers.keys()])this.drop(t);this.stream&&this.stream.getTracks().forEach(t=>t.stop()),this.stream=this.track=null,this.servers=null,this.early=[],this.sound.duck(!1)}}setMic(t){this.mic=t,this.apply()}hush(t){this.asleep=t,this.apply()}apply(){this.track&&(this.track.enabled=this.mic&&!this.asleep)}sync(t,e){if(!this.on||!this.servers)return;let n=this.net.id,s=new Set(t.filter(r=>r.voice&&r.id!==n&&!e(r.u)).map(r=>r.id));for(let r of[...this.peers.keys()])s.has(r)||this.drop(r);for(let r of s)!this.peers.has(r)&&n<r&&this.peer(r,!0);this.want=s;for(let r of this.early.splice(0))this.signal(r)}peer(t,e){let n=new RTCPeerConnection({iceServers:this.servers}),s={pc:n,near:!0,level:0,queue:[]};return this.peers.set(t,s),s.sender=n.addTrack(this.track,this.stream),n.onicecandidate=r=>{r.candidate&&this.net.send({t:"rtc",to:t,d:{c:r.candidate.toJSON()}})},n.ontrack=r=>this.hear(s,r.streams[0]||new MediaStream([r.track])),n.onconnectionstatechange=()=>{if(this.peers.get(t)===s){if(n.connectionState==="connected"){s.ok=!0;try{let r=s.sender.getParameters();r.encodings&&r.encodings[0]&&(r.encodings[0].maxBitrate=24e3,s.sender.setParameters(r).catch(()=>{}))}catch{}}n.connectionState==="failed"&&(s.ok=!1,this.net.id<t?(this.drop(t),setTimeout(()=>{this.on&&this.want&&this.want.has(t)&&!this.peers.has(t)&&this.peer(t,!0)},3e3)):this.drop(t))}},e&&n.createOffer().then(r=>n.setLocalDescription(r)).then(()=>this.net.send({t:"rtc",to:t,d:{s:n.localDescription}})).catch(()=>this.drop(t)),s}async signal(t){if(!this.on)return;if(!this.servers||!this.want){this.early.length<60&&this.early.push(t);return}if(!this.want.has(t.f))return;let e=t.d||{},n=this.peers.get(t.f);try{if(e.s&&e.s.type==="offer")n&&this.drop(t.f),n=this.peer(t.f,!1),await n.pc.setRemoteDescription(e.s),await n.pc.setLocalDescription(await n.pc.createAnswer()),this.net.send({t:"rtc",to:t.f,d:{s:n.pc.localDescription}});else if(e.s&&n)await n.pc.setRemoteDescription(e.s);else if(e.c&&n){if(!n.pc.remoteDescription){n.queue.push(e.c);return}await n.pc.addIceCandidate(e.c)}if(n&&n.pc.remoteDescription)for(let s of n.queue.splice(0))await n.pc.addIceCandidate(s)}catch{}}hear(t,e){let n=this.sound.c;t.el=new Audio,t.el.srcObject=e,t.el.muted=!0,t.el.play().catch(()=>{}),n&&(t.src=n.createMediaStreamSource(e),t.gain=n.createGain(),t.gain.gain.value=0,t.pan=n.createStereoPanner(),t.an=n.createAnalyser(),t.an.fftSize=256,t.buf=new Uint8Array(128),t.src.connect(t.an),t.src.connect(t.gain),t.gain.connect(t.pan),t.pan.connect(this.sound.voice))}drop(t){let e=this.peers.get(t);if(e){this.peers.delete(t),e.pc.onconnectionstatechange=null;try{e.pc.close()}catch{}e.src&&(e.src.disconnect(),e.gain.disconnect(),e.pan.disconnect()),e.el&&(e.el.srcObject=null)}}update(t){if(!this.on)return;let e=this.sound.c?this.sound.c.currentTime:0;for(let[n,s]of this.peers){let r=t(n),a=r?r.d:0,o=s.near?a<320:a<260;if(o!==s.near&&(s.near=o,s.sender.replaceTrack(o?this.track:null).catch(()=>{})),s.gain){let l=this.muted.has(n)?0:r?ym(1-(a-25)/200,0,1)**1.4:1;s.gain.gain.setTargetAtTime(l*1.5,e,.08),s.pan.pan.setTargetAtTime(r?ym(r.x/16,-.85,.85):0,e,.08),s.an.getByteTimeDomainData(s.buf);let c=0;for(let h of s.buf)c=Math.max(c,Math.abs(h-128));s.level=Math.max(c/128,s.level*.8)}}}talking(t){let e=this.peers.get(t);return!!e&&e.level>.06&&!this.muted.has(t)}};mh();To();var bs=(i,t,e,n)=>(i=+i,Number.isFinite(i)?Math.min(e,Math.max(t,i)):n),Wy=["rust","cinder","glass"];function bm(i){if(!i||!Array.isArray(i.points)||i.points.length<6||i.points.length>60)return null;let t={theme:Wy.includes(i.theme)?i.theme:"rust",laps:Math.round(bs(i.laps,1,6,3)),wall:bs(i.wall,.5,1.6,1),rocks:bs(i.rocks,0,2,1),arches:i.arches!==!1,pit:[-250,-104]};return t.points=i.points.map(e=>{let n={x:Math.round(bs(e.x,-4e3,4e3,0)),z:Math.round(bs(e.z,-4e3,4e3,0)),y:Math.round(bs(e.y,-200,300,0)),w:Math.round(bs(e.w,10,18,14))};if(e.tun&&(n.tun=1),e.jump){let s=Math.round(bs(e.jump,0,3,0));s&&(n.jump=s)}return e.cut&&(n.cut=1,e.ctun&&(n.ctun=1),n.cel=Math.round(bs(e.cel,-8,10,6))),n}),t}Mo();var Wn={get(i,t){try{let e=JSON.parse(localStorage.getItem("perigee."+i));return e===null?t:e}catch{return t}},set(i,t){try{t===null?localStorage.removeItem("perigee."+i):localStorage.setItem("perigee."+i,JSON.stringify(t))}catch{}}},Xy=()=>{let i=crypto.getRandomValues(new Uint8Array(16));return Array.from(i,t=>t.toString(16).padStart(2,"0")).join("")},xh=class{constructor(t,e){this.native=t,this.changed=e,this.me=Wn.get("me",null),this.tok=t?Wn.get("tok",""):""}async call(t,e){let n={};this.tok&&(n.Authorization="Bearer "+this.tok),e&&(n["Content-Type"]="application/json",this.native&&(e={...e,app:1}));let s=new AbortController,r=setTimeout(()=>s.abort(),12e3),a,o={};try{a=await fetch(vn+"/api/"+t,{method:e?"POST":"GET",headers:n,body:e&&JSON.stringify(e),signal:s.signal,cache:"no-store"});try{o=await a.json()}catch{}}catch{let c=new Error("Can\u2019t reach the server. Check your connection.");throw c.off=!0,c}finally{clearTimeout(r)}if(!a.ok){let l=new Error(o.error||"Something went wrong. Try again.");throw l.status=a.status,a.status>=500&&(l.off=!0),l}return o}set(t){this.me=t||null,Wn.set("me",this.me),t||(this.tok="",Wn.set("tok",null)),this.changed()}took(t){return t.token&&(this.tok=t.token,Wn.set("tok",t.token)),this.set(t.user),t}async version(){return(await fetch(vn+"/version.json",{cache:"no-store"})).json()}async sync(){if(!(this.native&&!this.tok))try{let{user:t}=await this.call("me");(t||this.me)&&this.set(t),t&&await this.flush()}catch{}}async out(){try{await this.call("logout",{})}catch{}Wn.set("queue",null),this.set(null)}get ship(){return this.me&&cf(this.me.ship)?this.me.ship:""}get pilot(){return this.me&&this.me.pilot||""}push(t){this.me&&(Object.assign(this.me,t),this.want={...this.want,...t},clearTimeout(this.pt),this.pt=setTimeout(async()=>{let e=this.want;this.want=null;try{this.set((await this.call("me",e)).user)}catch{}},1400))}async result(t){if(!this.me)return null;let e=Wn.get("queue",[]);return e.push({...t,id:Xy(),at:Date.now(),who:this.me.username}),Wn.set("queue",e.slice(-40)),this.flush()}async flush(){let t=Wn.get("queue",[]),e=this.me?t.filter(n=>n.who===this.me.username):[];if(!e.length||this.busy)return null;this.busy=!0;try{let n=await this.call("results",{list:e.map(({who:r,...a})=>a)}),s=new Set(e.map(r=>r.id));return Wn.set("queue",Wn.get("queue",[]).filter(r=>!s.has(r.id))),this.me&&(this.me.stats.xp=n.xp),n}catch(n){return n.off||Wn.set("queue",t.filter(s=>!e.includes(s))),null}finally{this.busy=!1}}},qy={rust:"Red desert world",cinder:"Volcanic moon",glass:"Frozen moon"},Mm=i=>{let t=bm(i);return t&&/^(t\d+-\d+|draft)$/.test(i.id)?{...t,id:i.id,name:String(i.name||"Track").slice(0,22),place:`${qy[t.theme]}, built by ${String(i.by||"you").slice(0,14)}`,custom:1,len:i.len}:null},_n={list:[...Ui],extra:{},use(i){this.list=[...Ui,...i.map(Mm).filter(Boolean)]},load(){this.use(Wn.get("tracks",[]))},async refresh(){let i=new AbortController,t=setTimeout(()=>i.abort(),9e3);try{let e=await fetch(vn+"/api/tracks",{signal:i.signal});if(!e.ok)return;let{tracks:n}=await e.json();Array.isArray(n)&&(Wn.set("tracks",n),this.use(n))}catch{}finally{clearTimeout(t)}},add(i){let t=Mm(i);return t&&(this.extra[t.id]=t),t},find(i){return this.list.find(t=>t.id===i)||this.extra[i]||null},step(i,t){let e=this.extra.draft&&i==="draft"?[this.extra.draft,...this.list]:this.list,n=Math.max(0,e.findIndex(s=>s.id===i));return e[(n+t+e.length)%e.length].id},draft(){let i=Wn.get("draft",null);return i?this.add({...i,id:"draft",by:"you"}):null}};Mo();var $y=i=>{i=String(i||"").trim();let t=/[?&]c=([a-z0-9]{5})(?:[&#]|$)/i.exec(i)||/^([a-z0-9]{5})$/i.exec(i);return t?t[1].toUpperCase():""},vf=()=>!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia);function wm(){return new Promise(i=>{let t=document.createElement("div");t.id="scan",t.innerHTML='<style>#scan{position:fixed;inset:0;z-index:60;background:#0b0b0d;color:#f5f1e8;font-family:Archivo,sans-serif;touch-action:none}#scan video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}#scan i{position:absolute;left:50%;top:50%;width:min(56vmin,320px);height:min(56vmin,320px);transform:translate(-50%,-50%);box-shadow:0 0 0 200vmax rgba(8,8,10,.55);outline:4px solid #f5f1e8}#scan p{position:absolute;left:20px;right:20px;bottom:max(22px,env(safe-area-inset-bottom));margin:0;text-align:center;font-weight:800;font-size:18px;line-height:1.3;text-shadow:0 1px 8px #000}#scan button{position:absolute;right:max(16px,env(safe-area-inset-right));top:max(16px,env(safe-area-inset-top));min-height:48px;padding:0 20px;border:0;background:#f5f1e8;color:#0b0b0d;font:900 18px Archivo,sans-serif}</style><video muted playsinline autoplay></video><i hidden></i><p role="status">Starting the camera</p><button type="button">Close</button>',document.body.append(t);let e=t.querySelector("video"),n=c=>{t.querySelector("p").textContent=c},s=null,r=!1,a=0,o=c=>{if(!r){if(r=!0,clearTimeout(a),s)for(let h of s.getTracks())h.stop();t.remove(),removeEventListener("scanclose",l),i(c||null)}},l=()=>o(null);t.querySelector("button").onclick=l,addEventListener("scanclose",l),(async()=>{try{s=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}}})}catch(x){n(x&&(x.name==="NotAllowedError"||x.name==="SecurityError")?"The camera is switched off for Perigee. Allow it in your phone\u2019s settings, or type the code instead.":"Can\u2019t open a camera on this phone. Type the code instead.");return}if(r){for(let x of s.getTracks())x.stop();return}e.srcObject=s;try{await e.play()}catch{}t.querySelector("i").hidden=!1,n("Point at the square on the TV");let c=(await import("jsqr")).default,h=null;try{window.BarcodeDetector&&(await window.BarcodeDetector.getSupportedFormats()).includes("qr_code")&&(h=new window.BarcodeDetector({formats:["qr_code"]}))}catch{h=null}let f=document.createElement("canvas"),u=f.getContext("2d",{willReadFrequently:!0}),m=0,d=0,_=async()=>{if(r)return;let x="";if(m++,e.videoWidth)try{if(h&&m%3){let M=await h.detect(e);x=M.length?M[0].rawValue:""}else{let M=Math.min(1,720/Math.max(e.videoWidth,e.videoHeight));f.width=Math.round(e.videoWidth*M),f.height=Math.round(e.videoHeight*M),u.drawImage(e,0,0,f.width,f.height);let C=c(u.getImageData(0,0,f.width,f.height).data,f.width,f.height,{inversionAttempts:m%2?"dontInvert":"attemptBoth"});x=C?C.data:""}}catch{h=null}let g=$y(x);if(g){try{navigator.vibrate&&navigator.vibrate(60)}catch{}o(g);return}x&&!d++&&n("That isn\u2019t a Perigee code. Point at the square on the TV"),a=setTimeout(_,120)};_()})()})}_f();var It=i=>document.querySelector(i),ss=J,Le=(i,t,e)=>Math.max(t,Math.min(e,i)),Tn=i=>{if(!i||!isFinite(i))return"\u2013";let t=Math.round(i*100);return Math.floor(t/6e3)+":"+String(Math.floor(t/100)%60).padStart(2,"0")+"."+String(t%100).padStart(2,"0")},Lm=["Comet","Falcon","Rocket","Drifter","Nova","Badger","Vapour","Lynx","Meteor","Kestrel","Bandit","Orbit","Tempest","Jackal","Pulsar","Osprey","Maverick","Quasar","Viper","Zephyr"];function jm(){return Lm[Math.floor(Math.random()*Lm.length)]+" "+(10+Math.floor(Math.random()*90))}var Ss={get(i,t){try{let e=JSON.parse(localStorage.getItem("perigee."+i));return e===null?t:e}catch{return t}},set(i,t){try{localStorage.setItem("perigee."+i,JSON.stringify(t))}catch{}}},st=Object.assign({track:"",cls:0,team:0,mode:0,sens:1,steer:0,zero:0,assist:1,auto:!1,view:0,music:7,fx:8,buzz:!0,gfx:1,name:jm(),title:"",pub:1,replay:!0,terms:0,uid:"",blocked:[]},Ss.get("set",{})),si=()=>Ss.set("set",{...st,track:st.track==="draft"?Ui[0].id:st.track});of[st.track]&&(st.track=of[st.track].now);_n.load();_n.find(st.track)||(st.track=(Ui[st.circuit]||Ui[0]).id);delete st.circuit;var Th=()=>_n.find(st.track)||Ui[0],ve=new xh(Fi,()=>Eb()),Qm=()=>ve.ship?[...Jn,pr(ve.ship)]:Jn,zf=()=>Qm()[st.team]||Jn[st.team=0],Rh=()=>({name:st.name,team:st.team<4?st.team:0,ship:st.team===4?ve.ship:"",pilot:ve.pilot});st.uid||(st.uid=Array.from(crypto.getRandomValues(new Uint8Array(16)),i=>i.toString(16).padStart(2,"0")).join(""),si());var Oi=null,Dm=!1,bf=0;async function t0(){if(!(!Fi||Et.fromStore()||Date.now()-bf<18e5)){bf=Date.now();try{let i=await ve.version();i&&i.code>13&&(Oi=i,ue==="home"&&bt("home"))}catch{bf=0}}}var Sr=i=>!!i&&st.blocked.includes(i),Et=new fh(st),Vt=new dh(st),rb=It("#gl"),is=new Zc({canvas:rb,antialias:!1,powerPreference:"high-performance",alpha:!1,depth:!1});is.toneMapping=mi;var re=new Bn(60,2,.5,22e3),dn=new xr(is,st.gfx),yr=1,Ts=()=>{let i=innerWidth,t=innerHeight,e=st.gfx?1080:720,n=Math.min(devicePixelRatio||1,e/Math.min(i,t))*yr;is.setPixelRatio(n),is.setSize(i,t,!1),dn.size(Math.round(i*n),Math.round(t*n)),re.aspect=i/t,re.updateProjectionMatrix(),gt&&(gt.sky.stars.material.uniforms.px.value=Math.max(1,n*.8)),br&&(br.u.k.value=t*n*.9);for(let s of[pt,sn])s&&s.dust&&(s.dust.u.k.value=t*n*.9)},gt=null,et=null,pt=null,br=null,sn=null,qn=!1,Fn=new Ci,yh=null;function Es(i){if(gt){for(let f in yh)yh[f].dispose();wa(),Fn.remove(gt.root),ha(gt.root),gt.sky.dispose()}let t=_n.find(i)||Ui[0],e=nm[t.theme],n=new yo(t),s=im(is,e,st.gfx),r=new We,a=om(e,s,yh,n);a.quality=st.gfx,r.add(s.group),new Ws(n,{trial:!0});let o=hm(n,e,a),l=sm(n,e,s,a,o),c=new hh(o,n,new Lt(e.dust),st.gfx);r.add(o.group,l.group,c.group);let h=vm(ie?1:st.gfx?320:150,e.dust);r.add(h.mesh),Fn.add(r),Fn.background=s.background,Fn.fog=new Va(e.fog,e.fogD*.62),gt={id:i,def:t,th:e,track:n,sky:s,root:r,u:a,ter:o,rub:c,sun:l.sunL,dust:h,lit:1,dustC:new Lt(e.dust)},document.documentElement.style.setProperty("--acc",e.accent),dn.out.uniforms.bg.value=e.bloom||1,ub(),Ts()}var e0=i=>i.glowC||(i.glowC=new Lt(i.glow)),Uo=new Lt("#fff"),ab=new Lt("#ff3020"),Xn=new Lt("#ffb060");function Oo(i){let t=new We;br=new oh;let e=new lh(ie?34:st.gfx?190:90,br.u.map.value),n=new ah(40),s=new ch(i.length),r=i.map(c=>{let h=pf(c.team,c.me?9:c.id+11,gt.sky.env);return h.matrixAutoUpdate=!1,t.add(h),h}),a=i.map(()=>{let c=_m(gt.th.light);return c.visible=!1,c.matrixAutoUpdate=!1,t.add(c),c}),o=new cn(new Ka(.75,0),new ks({color:"#25262b",roughness:.4,metalness:.6,envMap:gt.sky.env}),48);o.frustumCulled=!1;let l=new cn(new Za(.28,2.4,8).rotateX(-Math.PI/2),new ks({color:"#f2efe8",roughness:.4,envMap:gt.sky.env}),16);return l.frustumCulled=!1,t.add(e.mesh,n.mesh,s.mesh,br.mesh,o,l),Fn.add(t),Ts(),{g:t,dust:e,flames:n,trails:s,models:r,shields:a,rock:o,lance:l,sparks:br,tacc:0}}function Nm(i){i&&(Fn.remove(i.g),i.models.forEach(t=>{t.material.map.dispose(),t.material.dispose(),i.g.remove(t)}),i.sparks.u.map.value.dispose(),ha(i.g))}function wa(){pt&&(Fn.remove(pt.rings.mesh),ha(pt.rings.mesh),Fn.remove(pt.pads.group),ha(pt.pads.group),pt.ghost&&(Fn.remove(pt.ghost),pt.ghost.material.map.dispose(),pt.ghost.material.dispose()),Nm(pt)),pt=null,et=null,sn&&Nm(sn),sn=null}function ns(){wa();let t={id:0,me:!0,team:zf(),teamIndex:st.team,dist:-14,x:0,h:xn+.5,psi:0,roll:0,pitch:0,steer:0,thrust:.25,boostT:0,shieldT:0,wreckT:0,spin:0,vs:0,stun:0};sn=Oo([t]),sn.ship=t}var n0=()=>"best."+gt.def.id+"."+Un[st.cls].id;function Hf(i=null){wa(),$e.clear();let t=!i&&st.mode===1;zo=!i&&!t&&gt.id==="draft"&&!es,Sa=!!i,o0=i?i.at:0,et=i?new Ws(gt.track,{cls:i.cls,laps:gt.def.laps,assist:[0,.45,.8][st.assist],roster:i.roster,pid:Dt.id,sim:Dt.room?Dt.room.sim:i.sim}):new Ws(gt.track,{cls:st.cls,team:st.team,ship:Rh().ship,laps:t?3:zo?9999:gt.def.laps,trial:t,rivals:gt.id==="draft"?es:7,assist:[0,.45,.8][st.assist]}),t&&(et.me.item="turbo"),pt=Oo(et.ships),pt.pads=mf(gt.track,et,gt.th),Fn.add(pt.pads.group),i0(),pt.cam={x:et.me.x,psi:0,h:0,d:9,fov:60,roll:0,shake:0,t:0},pt.hit=0,pt.wrecks=0,pt.best=gt.id==="draft"?0:Ss.get(n0(),0),pt.rec=[],pt.recT=0,pt.ending=0,t&&(pt.gd=gt.id==="draft"?null:Ss.get("ghost."+gt.def.id+"."+Un[st.cls].id,null),pt.gd&&(pt.ghost=pf(pr(pt.gd.ship)||Jn[pt.gd.team]||Jn[0],0,gt.sky.env),Object.assign(pt.ghost.material,{transparent:!0,opacity:.32,depthWrite:!1}),pt.ghost.matrixAutoUpdate=!1,pt.ghost.visible=!1,Fn.add(pt.ghost))),document.body.classList.toggle("trial",t||zo),It("#hud").hidden=!1,It("#msg").className="",It("#big").textContent="",An={},$n=!1,ti.n=0,i&&(et.count=(i.at-Dt.now())/1e3),db(),Vt.play(gt.def.theme),Et.lock(!0),bt(null),Rf()}var i0=()=>{pt.rings=new ih(et,gt.track,gt.th),Fn.add(pt.rings.mesh),gt.rub.reset(et)};function Rf(){It("#hint").textContent=Et.mode==="pad"?"RT thrust   LB and RB airbrakes   X use item   B absorb it":Et.mode==="keys"?"Arrows steer and thrust   Q and E airbrakes   X use item":st.steer===1?"Hold the left or right side to steer. Hold both to brake.":"Tilt to steer. Hold a lower corner to airbrake into bends."}var ei=new $t,ba=new $t,Cf=new mn,oe=new ss,Bi=new ss,Ye=new ss,ws=new ss,Mf=new ss,Ma=new ss,Rn=new ss,Pf=new Sn;function If(i,t,e){let n=gt.track.frame(i.dist);Bi.set(...n.r).normalize(),Ye.set(...n.u).normalize(),ws.set(...n.t).normalize(),gt.track.point(i.dist,i.x,i.h+Math.sin(e*2.1+i.id*2)*.06,oe);let s=Math.cos(i.psi),r=Math.sin(i.psi);Mf.copy(ws).multiplyScalar(s).addScaledVector(Bi,r),Ma.copy(Mf).negate(),Rn.copy(Mf).cross(Ye),ei.makeBasis(Rn,Ye,Ma);let a=gt.track.floor(i.dist,i.x),o=(gt.track.floor(i.dist+3,i.x)-a)/3,l=(a-gt.track.floor(i.dist-3,i.x))/3,c=i.fly||i.h>4?0:Le(Math.atan(Math.abs(o)<Math.abs(l)?o:l),-.35,.35),h=i.trick?i.trick*6.28318*(i.tk*i.tk*(3-2*i.tk)):0;Cf.setFromEuler(Pf.set(i.pitch+c+(i.stun?Math.sin(i.spin*2.2)*.12*i.stun:0),0,-i.roll-h+(i.stun?Math.sin(i.spin*1.7)*.5*i.stun:0),"YXZ")),ei.multiply(ba.makeRotationFromQuaternion(Cf)),ei.setPosition(oe),i.wreckT&&ei.multiply(ba.makeRotationFromEuler(Pf.set(i.spin*.8,i.spin*.45,i.spin*1.25,"XYZ"))),t.matrix.copy(ei),t.matrixWorldNeedsUpdate=!0}var Lf=i=>{let t=js?et.ships.filter(n=>n.human):[et.me],e=1e9;for(let n of t)e=Math.min(e,Math.abs(gt.track.gap(n.dist,i)));return Le(1.15-e/330,0,1)},Df=(i,t)=>js?0:Le((t-et.me.x)/24,-1,1),ob=(i,t)=>{let e=Lf(t.s);!e||$e.on||(Vt.sfx(i,e,Df(t.s,t.x)),!js&&e>.55&&(pt.cam.shake+=(t.bomb?.5:.25)*e,Et.buzz(t.bomb?90:50,.5)))};function s0(i){if(i.type==="fall")return Vt.sfx(i.q.bomb?"bomb":"rumble",Lf(i.q.s)*.9,Df(i.q.s,i.q.side*30)),!0;if(i.type==="smash"){let t=Lf(i.q.s);gt.rub.smash(i,pt,t>0),Vt.sfx("smash",t*(i.ship.me||js&&i.ship.human?1:.7),Df(i.q.s,i.x))}return i.type==="ring"&&(i.ship.me||i.ship.human)&&pt.rings.take(i.q),!1}var js=null,Lo=i=>{if(!js)return re.position.distanceTo(i);let t=1e9;for(let e of js)t=Math.min(t,e.distanceTo(i));return t},lb=new Lt(.05,.045,.045),cb=new Lt,yi=new ss,eT=new ss,qe=new ss;function bh(i,t,e,n){let s=i.sparks,r=et?et.cls.v:100;s.begin(n),i.flames.begin(e),i.tacc+=n;let a=i.tacc>.022;a&&(i.tacc=0);for(let o=0;o<8;o++){let l=t[o],c=gt.u.ships.value[o];if(!l||l.wreckT){if(c.set(-9999,0,0,0),!l)continue;let M=i.models[o];M.visible=!0,If(l,M,e),c.set(gt.track.wrap(l.dist),l.x,Math.max(0,l.h-xn),.5),gt.u.shipC.value[o].copy(Xn),n&&Lo(oe)<260&&(yi.copy(oe),qe.copy(ws).multiplyScalar(l.vs*.5).addScaledVector(Ye,5+Math.random()*7),Math.random()<n*40&&i.dust.puff(yi,qe,lb,3.4+Math.random()*2,1.2,.6),Math.random()<n*60&&(qe.x+=(Math.random()-.5)*22,qe.y+=Math.random()*14,qe.z+=(Math.random()-.5)*22,s.spark(yi,qe,Xn,1,.6)),s.dot(oe,Xn,.8+Math.random()*.8,6)),i.shields[o].visible=!1,i.trails.clear(o),i.trails.set(o,Rn.set(0,-9e4,0),Bi,Uo,0,0);continue}let h=i.models[o];h.visible=!(l.me&&et&&st.view===2&&!l.finish)&&!(l.inv>0&&!l.me&&Math.sin(e*40)>.4)&&!(l.me&&l.inv>0&&Math.sin(e*40)>.7),If(l,h,e),$e.on&&o!==$e.plan.v&&Lo(oe)<(o===$e.plan.by?4.5:9)&&(h.visible=!1),et&&!$e.on&&!js&&!l.me&&l.dist<et.me.dist&&Lo(oe)<7.5&&(h.visible=!1);let f=.25+.75*l.thrust,u=l.boostT>0?1:0,m=e0(l.team),d=l.vs/r;c.set(gt.track.wrap(l.dist),l.x,Math.max(0,l.h-xn),f*.55+u*1.6),gt.u.shipC.value[o].copy(u?Xn:m);let _=Lo(oe),x=l.me&&et&&st.view===2&&!l.finish;if(!x)for(let M of h.userData.eng){yi.set(M[0],M[1],M[2]).applyMatrix4(ei);let C=(.7+2.6*f*(.3+d))*(1+u*.9)*(.9+Math.random()*.2),E=M[3]*(1+u*.35);_<260&&(ba.makeTranslation(M[0],M[1],M[2]-.35).multiply(new $t().makeScale(E,E,C)),ba.premultiply(ei),i.flames.add(ba,u?Xn:m,.6+f*.5+u*.05)),s.dot(yi,u?Xn:m,(.3+.55*f+u*.12)*(_>90?1.5:1),(M[3]*5+u*.4)*(1+Math.min(_,300)*.006))}if(_<170&&d>.12&&l.h<3&&Math.random()<n*(l.me?46:22)*Math.min(1,d*1.4)){let[M,C]=gt.track.bounds(l.dist,l.x),E=Le(1-Math.min(l.x-M,C-l.x)/6,0,1),T=.35+.65*gt.lit;gt.track.point(l.dist-2.5-Math.random()*2,l.x+(Math.random()-.5)*3.4,.35,yi),qe.copy(ws).multiplyScalar(l.vs*(l.me?.86:.45)).addScaledVector(Bi,(Math.random()-.5)*12),qe.y+=2+Math.random()*4,i.dust.puff(yi,qe,cb.copy(gt.dustC).multiplyScalar(T*.75).clone(),2.6+E*2+Math.random(),.9+Math.random()*.6,.3+E*.25+(u?.12:0))}Rn.setFromMatrixColumn(ei,0),yi.set(0,.05,3.6).applyMatrix4(ei),a&&i.trails.push(o,yi,Rn),i.trails.set(o,yi,Rn,u?Xn:m,x?0:Le(d-.35,0,1)*(.36+u*.1),.3+u*.1);let g=i.shields[o];if(g.visible=l.shieldT>0&&!x,g.visible&&(g.matrix.copy(ei).multiply(ba.makeScale(3.1,1.9,5)),g.matrixWorldNeedsUpdate=!0,g.material.uniforms.time.value=e,g.material.uniforms.k.value=l.shieldT<1.2?.5+.5*Math.sin(e*26):1),l.scrape>.6&&Math.random()<n*90){let M=l.side||Math.sign(l.x);gt.track.point(l.dist-.5+Math.random()*3,l.x+M*2,.8,yi),qe.copy(ws).multiplyScalar(l.vs*.55).addScaledVector(Bi,-M*(6+Math.random()*16)).addScaledVector(Ye,4+Math.random()*14),s.spark(yi,qe,Xn,.5,.45)}}if(et){gt.rub.update(n,i,Lo,ob),i.rings&&i.rings.update(e,n);let o=0;for(let l of et.mines){if(o>47)break;gt.track.over(l.dist,l.x,1.1+Math.sin(e*3+l.ph)*.12,oe);let c=l.arm>0?.3:1;ei.compose(oe,Cf.setFromEuler(Pf.set(e*1.5,e*2,0)),Ma.set(1,1,1).multiplyScalar(1-Math.max(0,l.arm))),i.rock.setMatrixAt(o++,ei),s.dot(oe,ab,(.9+.8*Math.sin(e*9+l.ph))*c,3.4)}i.rock.count=o,i.rock.instanceMatrix.needsUpdate=!0,o=0;for(let l of et.missiles){if(o>15)break;let c=gt.track.frame(l.dist);Bi.set(...c.r),Ye.set(...c.u),Ma.set(...c.t).negate(),gt.track.over(l.dist,l.x,l.h,oe),ei.makeBasis(Bi,Ye,Ma).setPosition(oe),i.lance.setMatrixAt(o++,ei),s.dot(oe,Xn,1.8,3.2),Math.random()<n*80&&(qe.copy(Ma).multiplyScalar(-l.v*.4),s.spark(oe,qe,Xn,1.5,.35))}i.lance.count=o,i.lance.instanceMatrix.needsUpdate=!0;for(let l=0;l<3;l++){let c=et.waves[l];gt.u.waves.value[l].set(c?gt.track.wrap(c.dist):-9999,c?Math.min(1,c.t*1.6):0)}}else i.rock.count=i.lance.count=0,gt.u.waves.value.forEach(o=>o.set(-9999,0));i.flames.end(),i.trails.end(),s.end(),i.dust.update(n)}function r0(i,t,e=et.me,n=pt.cam,s=st.view){let r=gt.track,a=e.vs/et.cls.v,o=m=>1-Math.exp(-i*m);n.x+=(e.x-n.x)*o(9),n.psi+=(e.psi-n.psi)*o(5);let l=r.rise(e.dist),c=e.h-xn+l;n.y===void 0&&(n.y=n.ly=c),n.y+=(c-n.y)*o(e.fly?9:13),n.h=Math.max(0,n.y),n.roll+=(e.steer*.075-n.roll)*o(4),n.shake*=Math.exp(-i*5);let h=e.boostT>0?1:0;n.fov+=(54+a*17*Math.min(1,et.cls.v/100)+h*13-n.fov)*o(4),n.d+=((s===1?12.5:8.6)+a*1.6+h*1.4-n.d)*o(3.5);let f=r.frame(e.dist-n.d*.35);if(Ye.set(...f.u).normalize(),e.finish||e.out){n.t+=i;let m=.5+n.t*.35,d=r.frame(e.dist);Bi.set(...d.r),ws.set(...d.t),r.point(e.dist,e.x,e.h,oe),re.position.copy(oe).addScaledVector(ws,Math.cos(m)*11).addScaledVector(Bi,Math.sin(m)*9).addScaledVector(Ye,3.2);let _=r.scalar(r.w,e.dist);re.up.copy(Ye),re.lookAt(oe),n.fov=52}else if(s===2)r.high(e.dist+1.2,e.x,e.h+l+.85,re.position),r.high(e.dist+40,e.x+Math.sin(n.psi)*40,1.6+c*.8+e.pitch*8,Rn),re.up.copy(Ye),re.lookAt(Rn),re.rotateZ(-e.roll*.35);else{let m=e.dist-n.d;n.ly+=(n.y*.6+Math.max(0,r.rise(e.dist+16))*.35-n.ly)*o(8),r.high(m,n.x-Math.sin(n.psi)*n.d*.55,Math.max((s?4.6:3.35)+n.y*.88+(e.fly?.6:0),r.rise(m)+1.6),re.position),r.high(e.dist+16,n.x+Math.sin(n.psi)*11,1+n.ly,Rn),re.up.copy(Ye),re.lookAt(Rn),re.rotateZ(-n.roll)}let u=n.shake+(h?.05:0)+a*a*.012;u>.004&&(re.position.addScaledVector(re.up,(Math.random()-.5)*u),re.rotateZ((Math.random()-.5)*u*.05)),re.fov=n.fov,re.clearViewOffset(),re.updateProjectionMatrix(),gt.dust.u.vel.value.set(...r.frame(e.dist).t).multiplyScalar(e.vs*.035*(1+h*.8)),gt.dust.u.k.value=Le(a*.5,0,.6),dn.out.uniforms.sp.value+=((e.finish?0:Le(a-.55,0,.5)*.9+h*.5)-dn.out.uniforms.sp.value)*o(5)}var Um=["dist","x","h","psi","roll","pitch","steer","thrust","boostT","shieldT","wreckT","spin","vs","scrape","side","trick","tk"],$e={buf:[],on:!1,ease:1,plan:null,clear(){this.buf=[],this.on=!1,this.plan=null,this.ease=1,document.body.classList.remove("replay")},record(){if(!(!et||et.online||et.trial||!st.replay)){for(this.buf.push({t:et.time,s:et.ships.map(i=>Um.map(t=>t==="h"?i.h+gt.track.rise(i.dist):i[t]||0))});this.buf.length>2&&this.buf[0].t<et.time-4;)this.buf.shift();this.plan&&et.time>this.plan.t+.95&&this.play()}},arm(i){et.online||!st.replay||this.plan||et.me.finish||(this.plan={t:et.time,v:i.ship.id,by:i.by.id})},play(){let i=this.buf;if(i.length<20||et.me.finish||et.me.wreckT||ue){this.plan=null;return}this.on=!0,this.at=Math.max(i[0].t,this.plan.t-1.5),this.end=i[i.length-1].t,this.i=0,this.hit=!1,this.ships=et.ships.map(t=>({...t,me:!1,stun:0,inv:0})),this.side=0,this.cam=null,It("#rpn").textContent=et.ships[this.plan.v].name,document.body.classList.add("replay"),pt.ships0=null;for(let t=0;t<8;t++)pt.trails.clear(t);pt.sparks.live=[],pt.dust.live=[],Vt.sfx("by",1)},stop(){if(this.on){this.on=!1,this.plan=null,this.ease=.25,document.body.classList.remove("replay");for(let i=0;i<8;i++)pt.trails.clear(i);pt.sparks.live=[],pt.dust.live=[],this.buf=[],pt.cam.t=0,ti.n=0}},step(i){let t=this.plan,e=this.at-t.t,n=e>-.22&&e<.5?.26:.75,s=this.buf;if(this.at+=i*n,this.at>=this.end)return this.stop(),0;for(;this.i<s.length-2&&s[this.i+1].t<=this.at;)this.i++;let r=s[this.i],a=s[this.i+1],o=Le((this.at-r.t)/Math.max(1e-4,a.t-r.t),0,1);this.ships.forEach((l,c)=>Um.forEach((h,f)=>{let u=r.s[c][f],m=a.s[c][f];l[h]=f>13||h==="spin"&&m<u||h==="dist"&&Math.abs(m-u)>30?m:u+(m-u)*o,h==="wreckT"&&!u&&(l[h]=0)}));for(let l of this.ships)l.h=Math.max(.4,l.h-gt.track.rise(l.dist)),l.fly=l.h>4;if(!this.hit&&this.at>=t.t){this.hit=!0;let l=this.ships[t.v];gt.track.point(l.dist,l.x,l.h,oe);let c=gt.track.frame(l.dist);Ye.set(...c.u),qe.set(...c.t).multiplyScalar(l.vs*.5),pt.sparks.burst(oe.clone(),qe.clone(),Ye.clone(),Xn,110,26,1.6,1.4);for(let h=0;h<14;h++)Rn.copy(qe).multiplyScalar(.6),Rn.x+=(Math.random()-.5)*20,Rn.y+=Math.random()*12,Rn.z+=(Math.random()-.5)*20,pt.dust.puff(oe,Rn,gt.dustC,5,1.8,.55);Vt.sfx("wreck",.9),Vt.sfx("slam",.8),Et.buzz(200,.9)}return i*n},camera(i){let t=this.ships[this.plan.v],e=this.ships[this.plan.by],n=gt.track,[s,r]=n.bounds(t.dist,t.x);this.side||(this.side=t.x-s>r-t.x?-1:1);let a=12-Le((this.at-this.plan.t+1.5)*2.4,0,6),o=t.dist+a,[l,c]=n.bounds(o,t.x),h={d:o,x:Le(t.x+this.side*7.5,l+1,c-1),h:2+Math.max(0,t.h+n.rise(t.dist)-1.5)*.6},f=this.cam||(this.cam={...h}),u=1-Math.exp(-i*5);f.d=Math.max(h.d-6,f.d+(h.d-f.d)*(1-Math.exp(-i*14))),f.x+=(h.x-f.x)*u,f.h+=(h.h-f.h)*u,n.high(f.d,f.x,Math.max(f.h,n.rise(f.d)+1.5),re.position);let m=Le(1-Math.abs(e.dist-t.dist)/22,0,1)*.35;n.high(t.dist+(e.dist-t.dist)*m,t.x+(e.x-t.x)*m,(t.h+n.rise(t.dist))*.9+.3,Rn),Ye.set(...n.frame(t.dist).u),re.up.copy(Ye),re.lookAt(Rn);let d=this.hit?Math.max(0,.3-(this.at-this.plan.t)*.5):0;re.position.addScaledVector(Ye,(Math.random()-.5)*d),re.fov=50,re.clearViewOffset(),re.updateProjectionMatrix(),gt.dust.u.k.value=0,dn.out.uniforms.sp.value=.15}};addEventListener("pointerdown",()=>$e.stop());function hb(i){let t=sn.ship,e=gt.track,n=e.frame(t.dist),s=.62+Math.sin(i*.12)*.4;Bi.set(...n.r),Ye.set(...n.u),ws.set(...n.t),e.point(t.dist,t.x,t.h,oe),re.position.copy(oe).addScaledVector(ws,-Math.cos(s)*9.4).addScaledVector(Bi,Math.sin(s)*8).addScaledVector(Ye,2.1+Math.sin(i*.17)*.4),re.up.copy(Ye),re.lookAt(oe.addScaledVector(Ye,.3)),re.fov=["setup","garage"].includes(ue)?54:44;let r=innerWidth,a=innerHeight;re.setViewOffset(r,a,-r*(["setup","garage"].includes(ue)?.26:.2),ue==="garage"?a*.2:ue==="setup"?a*.04:-a*.04,r,a),re.updateProjectionMatrix(),gt.dust.u.k.value=0,dn.out.uniforms.sp.value=0}var An={},Ks=(i,t,e)=>{An[i]!==e&&(An[i]=e,It(t).textContent=e)},Nf=0;function En(i,t=1.7){It("#msg").textContent=i,It("#msg").className="on",Nf=t}function wf(i){let t=It("#big");t.textContent=i,t.className="",t.offsetWidth,t.className="pop"}var Ho=null,Eh=null;function ub(){Eh=null;let i=gt.track,t=[],e=[];for(let f=0;f<i.n;f+=8)t.push(i.P[f*3]),e.push(i.P[f*3+2]);let n=Math.min(...t),s=Math.max(...t),r=Math.min(...e),a=Math.max(...e),o=190/Math.max(s-n,a-r),l=(220-(s-n)*o)/2,c=(220-(a-r)*o)/2,h=(f,u)=>[(f-n)*o+l,(u-r)*o+c];Ho={at:h,path:t.map((f,u)=>h(f,e[u]))}}var Vf=()=>"M"+Ho.path.map(i=>i.map(t=>t.toFixed(1)).join(" ")).join("L")+"Z"+gt.track.splits.map(i=>{let t=[];for(let e=i.gapA;e<=i.gapB;e+=20){let n=gt.track.ext[i.side];gt.track.point(e,i.sg*(gt.track.scalar(gt.track.w,e)+gt.track.scalar(n.gap,e)*1.6),0,oe),t.push(Ho.at(oe.x,oe.z).map(s=>s.toFixed(1)).join(" "))}return"M"+t.join("L")}).join(""),km=0;function fb(i){let t=et.me,e=et.laps;document.body.classList.toggle("pad",Et.mode!=="tilt"),Ks("pos","#pos b",String(t.rank)),Ks("of","#pos i","/"+et.ships.length),Ks("lap","#lap",zo?"Lap "+(t.lap+1):"Lap "+Le(t.lap+1,1,e)+" of "+e),Ks("time","#time b",Tn(t.finish||et.time)==="\u2013"?"0:00.00":Tn(t.finish||et.time));let n=t.laps.length?Math.min(...t.laps):0;Ks("best","#time span",n?"Best lap "+Tn(n):pt.best?"Best "+Tn(pt.best):""),Ks("spd","#spd b",String(Math.round(Math.abs(t.vs)*3.6)));let s=Math.round(t.energy);An.en!==s&&(An.en=s,It("#en i").style.transform=`scaleX(${s/100})`);let r=t.pit?"pit":s<30?"low":"";if(An.ec!==r&&(An.ec=r,It("#en").className=r),An.item!==t.item){An.item=t.item;let l=It("#item");l.className=t.item?"has":"",It("#item path").setAttribute("d",t.item?So[t.item].ico:""),It("#item span").textContent=t.item?So[t.item].name:""}let a=st.steer===1?["Steer left","Steer right"]:["Left airbrake","Right airbrake"];Ks("zl","#zl span",a[0]),Ks("zr","#zr span",a[1]);let o=et.missiles.some(l=>l.to===t&&l.dist<t.dist);if(An.inc!==o&&(An.inc=o,It("#warn").className=o?"on":"",o&&Vt.sfx("warn")),Nf>0&&(Nf-=i)<=0&&(It("#msg").className=""),(km+=i)>.05){km=0;let l=It("#map").getContext("2d");l.clearRect(0,0,220,220),l.lineJoin="round";let c=new Path2D(Eh||(Eh=Vf()));l.strokeStyle="rgba(0,0,0,.55)",l.lineWidth=13,l.stroke(c),l.strokeStyle="#f5f1e8",l.lineWidth=6,l.stroke(c);for(let h of et.ships)!h.wreckT&&h!==t&&Fm(l,h,8,"#0b0b0d","#f5f1e8");Fm(l,t,13,gt.th.accent,"#0b0b0d")}}function Fm(i,t,e,n,s){gt.track.point(t.dist,t.x,0,oe);let r=Ho.at(oe.x,oe.z);i.beginPath(),i.arc(r[0],r[1],e,0,7),i.fillStyle=n,i.fill(),i.strokeStyle=s,i.lineWidth=3,i.stroke()}var Gf=[];function db(){let i=It("#tags");i.textContent="",Gf=et.online?et.ships.filter(t=>t.pid&&!t.me).map(t=>{let e=document.createElement("b"),n=Dt.room&&Dt.room.players.find(s=>s.id===t.pid);return n&&Sr(n.u)&&(t.name="Blocked player"),e.textContent=t.name,i.append(e),{s:t,e}}):[]}function pb(){for(let{s:i,e:t}of Gf){let e=i.dist-et.me.dist,n=!i.bot&&!i.wreckT&&e>-4&&e<320&&et.me.id!==i.id,s=n;n&&(gt.track.point(i.dist,i.x,i.h+2.6,oe),oe.project(re),s=oe.z<1&&Math.abs(oe.x)<1.1&&Math.abs(oe.y)<1.1,s&&(t.style.transform=`translate(${((oe.x+1)/2*innerWidth).toFixed(1)}px,${((1-oe.y)/2*innerHeight).toFixed(1)}px) translate(-50%,-100%)`)),t.hidden===s&&(t.hidden=!s);let r=Te.on&&Te.talking(i.pid);t.talk!==r&&(t.talk=r,t.className=r?"talk":"")}}var Bo=["","1st","2nd","3rd","4th","5th","6th","7th","8th"];function mb(){let i=et.me;for(let t of et.events){if(s0(t))continue;let e=t.ship,n=e===i,s=Math.abs(e.dist-i.dist),r=n?1:Le(1-s/140,0,1)*.7,a=n?0:Le((e.x-i.x)/12,-1,1),o=s<320;if(o){gt.track.point(e.dist,e.x,e.h,oe);let f=gt.track.frame(e.dist);Ye.set(...f.u),qe.set(...f.t).multiplyScalar(e.vs*.7)}let l=oe.clone(),c=Ye.clone(),h=qe.clone();switch(t.type){case"count":wf(t.n),Vt.sfx("count");break;case"go":wf("Go"),Vt.sfx("go"),It("#hint").textContent="",Et.buzz(60);break;case"wall":Vt.sfx("wall",r*Le(t.hit/22,.35,1),a),o&&(gt.track.point(e.dist,e.x+t.side*2,.9,l),pt.sparks.burst(l,h,c,Xn,22,16,.6,.6)),n&&(pt.cam.shake+=Le(t.hit*.03,.1,.7),pt.hit=Math.max(pt.hit,Le(t.hit/40,0,.5)),Et.buzz(Le(t.hit*5,40,160),.8));break;case"smash":n&&(pt.cam.shake+=.9,pt.hit=Math.max(pt.hit,e.shieldT?.1:.45),Et.buzz(170,1));break;case"jump":Vt.sfx("jump",r,a),n&&(Et.buzz(60,.5),st.flown||(st.flown=1,si(),En(Et.mode==="pad"?"LB or RB in the air: barrel roll":"Hold a corner in the air: barrel roll",3)));break;case"roll":n&&Vt.sfx("roll");break;case"ring":n&&(Vt.sfx("ring"),Et.buzz(50,.6));break;case"trick":n&&(Vt.sfx("trick"),En("Barrel roll! Boost",1.4),Et.buzz(80,.7),o&&pt.sparks.burst(l,h,c,Uo,18,14,.6,.5));break;case"scrape":n&&Et.buzz(25,.4);break;case"bump":Vt.sfx("bump",Le(t.hit/9,.3,1)),pt.cam.shake+=.14,Et.buzz(40,.6),o&&pt.sparks.burst(l,h,c,Uo,8,10,.4,.4);break;case"slam":{let f=t.by===i;(n||f)&&(Vt.sfx("slam",Le(t.hit/14,.4,1),f?Le((e.x-i.x)/6,-1,1):0),pt.cam.shake+=n?.5:.25,Et.buzz(n?120:70,.9)),o&&pt.sparks.burst(l,h,c,Xn,18,15,.6,.5);break}case"tumble":if(o)for(let f=0;f<4;f++)qe.copy(h).multiplyScalar(.4),qe.x+=(Math.random()-.5)*12,qe.y+=Math.random()*7,qe.z+=(Math.random()-.5)*12,pt.dust.puff(l,qe,gt.dustC,4,1.1,.5);break;case"boost":Vt.sfx("boost",r,a),n&&Et.buzz(45,.5);break;case"pickup":n&&(Vt.sfx("pickup"),Et.buzz(20,.4));break;case"absorb":n&&Vt.sfx("absorb");break;case"fire":Vt.sfx(t.item,r,a),n&&Et.buzz(70,.7);break;case"hit":o&&t.kind!=="wave"&&pt.sparks.burst(l,h,c,t.real?Xn:Uo,40,24,1.3,.8),Vt.sfx(t.real?"hit":"bump",r,a),n?t.real?(pt.cam.shake+=.9,pt.hit=1,Et.buzz(260,1),En(t.by&&t.by!==i?t.by.name+" hit you":"Your own mine")):En("Blocked"):t.by===i&&t.real&&En("Hit "+e.name);break;case"wreck":o&&(pt.sparks.burst(l,h,c,Xn,80,34,2.4,1.2),pt.sparks.burst(l,h,c,Uo,30,18,3,.7)),Vt.sfx("wreck",r,a),n?(pt.wrecks++,pt.cam.shake+=1.6,pt.hit=1,Et.buzz(500,1),En(t.td&&t.by?t.by.name+" took you out":"Wrecked",2.4)):t.by===i&&(t.td?(En("Takedown! "+e.name,2.6),Vt.sfx("takedown"),Et.buzz(180,1),$e.arm(t)):En("Wrecked "+e.name));break;case"land":n&&(Vt.sfx("land",Le(t.air,.4,1)),pt.cam.shake+=Le(t.air*.3,.1,.5),Et.buzz(60,.6));break;case"lap":n&&(Vt.sfx("lap"),Bm(t.lap),e.lap===et.laps-1?En("Final lap",2):En(Tn(t.lap),2));break;case"finish":n&&(Bm(t.lap),Vt.sfx("finish"),wf(et.trial?Tn(e.finish):Bo[e.rank]),It("#big").className="",Et.buzz(200,.8),pt.ending=3.4,et.online&&Dt.send({t:"done"}),a0());break}}}var Ms="",zo=!1,es=0;async function a0(){if(Ms="",!ve.me||gt.id==="draft")return;let i=et.me,t=i.laps.length?Math.min(...i.laps):0,e=eh(ve.me.stats.xp).level,n=gt.def.name;Ms="Saving your result",Om();let s=await ve.result({track:gt.id,cls:et.clsIndex,mode:et.trial?"trial":et.online?"online":"race",pos:i.rank,n:et.ships.length,ms:Math.round(i.finish*1e3),best:Math.round(t*1e3),tds:i.tds,wrecks:pt?pt.wrecks:0}),r=s&&s.beat[s.beat.length-1],a=s?eh(s.xp).level:e;Ms=s?r&&r.rank===1?`Track record on ${n}!`:r?`Your lap is ranked ${r.rank} on ${n}`:a>e?"":"Saved to your account":"Offline. Your result will be sent later.",a>e&&(Ms=(Ms?Ms.replace(/!$/,"")+". ":"")+`You\u2019ve reached level ${a}`),Om()}var Om=()=>{let i=It("#news");i&&(i.textContent=Ms)};function Bm(i){(!pt.best||i<pt.best)&&(pt.best=i,pt.newBest=!0,gt.id!=="draft"&&Ss.set(n0(),+i.toFixed(3))),et.trial&&gt.id!=="draft"&&(!pt.gd||i<pt.gd.t)&&(pt.gd={team:st.team,ship:Rh().ship,t:i,d:pt.rec},Ss.set("ghost."+gt.def.id+"."+Un[st.cls].id,pt.gd)),pt.rec=[],pt.recT=0}function gb(i){let t=et.me;if(!et.trial||et.state!=="race"||t.finish){pt.ghost&&(pt.ghost.visible=!1);return}let e=et.time-t.lapStart;if(t.dist>0||pt.rec.length)for(;pt.rec.length<=e*10;)pt.rec.push([+gt.track.wrap(t.dist).toFixed(1),+t.x.toFixed(2),+(t.h+gt.track.rise(t.dist)).toFixed(2),+t.psi.toFixed(3)]);if(pt.ghost&&pt.gd){let n=e*10,s=Math.floor(n),r=pt.gd.d[s],a=pt.gd.d[s+1];if(pt.ghost.visible=!!(r&&a),r&&a){let o=n-s,l=gt.track.gap(r[0],a[0]),c=r[0]+l*o;If({id:0,dist:c,x:r[1]+(a[1]-r[1])*o,h:r[2]+(a[2]-r[2])*o-gt.track.rise(c),psi:r[3]+(a[3]-r[3])*o,roll:0,pitch:0,stun:0,spin:0},pt.ghost,et.time)}}}var ue=null,He=0,Ze=[],$n=!1,Mh="home",zm=i=>`<s data-d="${i}"><svg viewBox="0 0 16 16"><path d="${i<0?"M12 1v14L3 8z":"M4 1v14l9-7z"}"/></svg></s>`,xb=(i,t)=>`<button class="row opt" data-i="${t}"><span>${i.label}</span><span class="v">${zm(-1)}<b></b>${zm(1)}</span></button>`,vh=(i,t)=>e=>{st[i]=(st[i]+e+t)%t},Hm=i=>()=>{st[i]=!st[i]},Se=i=>String(i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),_h={label:"Ship",val:()=>zf().name,chg:i=>{let t=Qm().length;st.team=(Math.min(st.team,t-1)+i+t)%t,wr||ns()}};var se="",Qn="",Sa=!1,o0=0;var Dt=new ph(Tb),ni=null,Uf=-99,Vm=["Dust Devils","Midnight Canyon","Full Throttle","The Rockslide","Slipstream","No Brakes Club","Lava Lamp","Cold Front","Redline","Last Orders"],vb=()=>Vm[Math.floor(Math.random()*Vm.length)],ts={},Sf=0,kf="";function ya(i,t,e,n,s,r){ts={title:i,value:t||"",max:e,done:n,from:s,hint:r},bt("edit");let a=It("#ed");a.focus(),a.select()}var Do=i=>i==="room"&&!(Dt.live&&Dt.room)?"online":i,Ff=i=>{st.name=i||jm(),ve.push({name:st.name})},Tf={label:"Pilot name",val:()=>st.name,chg:()=>Ff(""),act:()=>ya("Pilot name",st.name,14,Ff,"online","Everyone in your races sees this. The arrows pick one at random.")},l0=i=>i&&i.pilot&&!Sr(i.u)?bo(i.pilot,26):"",_b=i=>{let t=i.me?{pilot:ve.pilot}:Dt.room&&Dt.room.players.find(e=>e.id===i.pid);return et&&et.online?l0(t):""},Gm=i=>Sr(i.u)?"Blocked player":i.name,Te=new gh(yb(),Vt,i=>{se=i,ue==="room"&&bt("room")});function yb(){return{get id(){return Dt.id},get live(){return Dt.live},send:i=>Dt.send(i)}}function Of(){Dt.room&&Te.sync(Dt.room.players,Sr)}function bb(i){if(!et||!et.online||ue==="results"||et.me.finish||et.state!=="race")return null;let t=et.ships.find(e=>e.pid===i);return t&&!t.finish?{d:Math.abs(t.dist-et.me.dist),x:t.x-et.me.x}:null}function c0(){Te.setMic(!Te.mic),En(Te.mic?"Mic on":"Mic off",1)}function Mr(i,t=!1,e=""){if(!st.terms){kf=i,bt("terms");return}Qn=i,se="",Te.muted.clear(),bt("wait");let n=Rh();wh=i||st.track==="draft"?"":st.track,Dt.connect(vr,i,n.name,n.team,t,{u:st.uid,title:e,ship:n.ship,pilot:n.pilot})}var wh="",Sh=()=>Dt.look(Rh());async function Mb(){try{ni=await xf()}catch{ni="off"}ue==="online"&&h0()}function h0(){let i=It("#rl");if(!i)return;let t=7,e=Ze[He]&&Ze[He].code;if(Ze.length=t,ni===null){i.innerHTML='<p class="sub">Looking for races\u2026</p>';return}if(ni==="off"){i.innerHTML='<p class="sub">Can\u2019t reach the race server. Check your connection.</p>';return}let n=ni;ni=ni.filter(s=>!Sr(s.u));for(let s of ni.slice(0,8))Ze.push({code:s.code,act:()=>Mr(s.code)});i.innerHTML=ni.length?ni.slice(0,8).map((s,r)=>{let a=s.n>=s.max,o={name:Se(s.tname||"A canyon")},l=Un[s.cls]||Un[0];return`<button class="row race" data-i="${t+r}"><b>${Se(s.title||s.host)}</b><span>${+s.n||1}/${+s.max||8}</span><i>${o.name}, ${l.name}</i><i>${a?"Full":s.phase==="race"?"Racing, join the next":s.auto?"Starts in "+Math.ceil(s.auto/1e3)+"s":"Waiting for racers"}</i></button>`}).join(""):'<p class="sub">No open races right now. Tap Quick race to start one, and others will see it here.</p>',He>=t&&(He=Math.max(t-1,Ze.findIndex(s=>s.code&&s.code===e))),Yn()}async function wb(){let i=Array.isArray(ni)?ni:[];try{i=await xf()}catch{ni="off",h0();return}if(ue!=="online")return;let t=i.find(e=>e.phase==="lobby"&&e.n<e.max)||i.find(e=>e.n<e.max);t?Mr(t.code):Mr("",!0,"")}function Sb(){let i=`Race me in Perigee. Room code ${Dt.room.code}: ${vn}/?c=${Dt.room.code}`;if(!Et.share(i)){let t=()=>{It(".room .note").textContent="Invite copied. Paste it to your friends."},e=()=>{It(".room .note").textContent="Tell your friends the room code, or send them "+vn+"/?c="+Dt.room.code};try{navigator.clipboard.writeText(i).then(t,e)}catch{e()}}}function Tb(i){if(i.t==="s"||i.t==="e"){et&&et.online&&!qn&&et.receive(i);return}if(i.t==="rtc"){Te.signal(i);return}if(i.t==="ice"){Te.servers=i.servers,Of();return}if(i.t==="gone"){if(et&&et.online){let t=et.ships.find(e=>e.pid===i.id);t&&!t.bot&&!t.finish&&En(i.drop?t.name+" lost connection":t.name+" left the race",2.5),et.gone(i.id)}return}if(i.t==="here"){if(et&&et.online){let t=et.ships.find(e=>e.pid===i.id);t&&!t.me&&(et.here(i.id),En(t.name+" is back",2))}return}if(i.t==="drop"){et&&et.online&&(et.detach(),En("Connection dropped. Reconnecting",40));return}if(i.t==="resumed"){Te.on&&Dt.send({t:"voice",on:1}),et&&et.online&&(et.attach(Dt.room.players.map(t=>t.id),Dt.room.sim),En("Back in the race",2));return}if(i.t==="track"){_n.add(i.def);return}if(i.t==="start"){se="",Go(i.tname,()=>{st.track=i.track,st.cls=i.cls,gt.id!==i.track&&Es(i.track),Dt.live||Dt.trying?(Hf(i),Dt.trying&&et.detach()):(ns(),bt("online"))});return}if(i.t==="lost"){Te.stop(),se=i.why,et&&et.online?(et.offline(),En("Could not reconnect. Racing the computer now",5)):(["wait","room","player","report"].includes(ue)||qn)&&(qn||bt("online"));return}if(i.t==="lobby"){if(Of(),et){et.online&&et.assign(i.sim);return}if(wh){let t=wh;wh="",i.host===Dt.id&&t!==i.track&&i.players.length===1&&Dt.send({t:"room",track:t,cls:st.cls,fill:i.fill})}if((st.track!==i.track||gt.id!==i.track)&&_n.find(i.track)&&(st.track=i.track,wr=.35),st.cls=i.cls,qn)return;if(ue==="wait")i.players.some(t=>t.id===Dt.id&&t.name==="Pilot"&&st.name!=="Pilot")&&(se="That name isn\u2019t allowed, so you\u2019re Pilot for now."),bt("room");else if(ue==="room"){let t=Ze[He]&&Ze[He].label,e=It(".list").scrollTop;bt("room"),He=Math.max(0,Ze.findIndex(n=>n.label===t)),Yn(),It(".list").scrollTop=e}}}function Ef(){Et.lock(!1),It("#hud").hidden=!0,$n=!1,Dt.send({t:"back"}),Go("Docking",()=>{Dt.room&&Dt.room.track!==gt.id&&_n.find(Dt.room.track)&&(st.track=Dt.room.track,Es(st.track)),ns(),Vt.play("menu"),Dt.live||Dt.close(),bt(Dt.live&&Dt.room?"room":"online")})}function Wf(i){let t=new URLSearchParams(String(i).replace(/^[^?]*\??/,"")),e=t.get("c"),n=t.get("l");if(Dt.close(),se="",n){Xf(n);return}/^\d{6}$/.test(e||"")?Mr(e):bt(st.terms?"online":"terms")}function Eb(){if(ve.me?(st.name=ve.me.name,ve.ship&&!Ss.get("flown",0)&&(Ss.set("flown",1),st.team=4,sn&&!et&&!qn&&ns())):st.team===4&&(st.team=0,sn&&!et&&!qn&&ns()),si(),["account","home"].includes(ue)){let i=He;bt(ue),He=Math.min(i,Ze.length-1),Yn()}ue==="setup"&&sn&&st.team===4&&ns(),Dt.room&&ue==="room"&&Sh()}async function Xf(i){let t=String(i).toUpperCase().replace(/[^A-Z0-9]/g,"");se="Signing in",bt("account");try{let e=await ve.call("link/look",{code:t});u0=t,Bf=e,bt("confirm")}catch(e){se=e.message,bt("account")}}var u0="",Bf=null;async function _r(i,t="account"){if(!Fi){location.href={build:"/admin#build/new",tracks:"/admin#tracks",admin:"/admin"}[i]||"/account#"+i;return}se="Opening the website",bt(t);try{let{code:e}=await ve.call("link",{});se="",Et.open(`${vn}/account#l=${e}&t=${i}`)}catch(e){se=e.message}bt(t)}async function Wm(i){let t=It("#au").value.trim(),e=It("#ap").value,n=It("#an"),s=i?It("#ae").value.trim():"";if(!t||!e||i&&!s){n.textContent="Fill in every box.";return}if(i&&!It("#ak").checked){n.textContent="Tick the box to agree first.";return}n.textContent=i?"Creating your account":"Signing in";try{let r=ve.took(await ve.call(i?"signup":"login",{username:t,password:e,...i?{email:s,name:st.name,agree:!0}:{}}));se="",i&&(se="You\u2019re in. Check your email for a link to confirm your address."),bt("account"),ve.flush()}catch(r){It("#an")&&(It("#an").textContent=r.message)}}var Xm=i=>{Fi?Et.open(vn+"/pad?c="+i):location.href="/pad?c="+i},f0={account:()=>{let i=ve.me,t=()=>{se="",bt("home")};if(!i)return{shade:1,html:`<div class="scr"><div><h2>Account</h2><p class="lead" style="margin-top:12px;max-width:34em">Optional and free. Build your own pilot and ship, keep your stats, and set track records.</p><p class="note bad">${Se(se)}</p></div><div class="menu">ROWS</div></div>`,rows:Fi?[{label:"Create an account",act:()=>bt("signup")},{label:"Sign in",act:()=>bt("signin")},{label:"Use a code from the website",act:()=>ya("Sign-in code","",9,s=>{s&&setTimeout(()=>Xf(s),0)},"account","On the website, open your account, then Settings, then \u201CGet a code\u201D.")},{label:"Back",act:t}]:[{label:"Create an account",act:()=>{location.href="/account#new"}},{label:"Sign in",act:()=>{location.href="/account"}},{label:"Back",act:t}],back:t};let e=i.stats,n=eh(e.xp);return{shade:1,html:`<div class="scr"><div class="split"><div class="list">ROWS</div><div class="me"><div class="top">${bo(i.pilot,96,i.name)}<div><h2>${Se(i.name)}</h2><p>Level ${n.level}</p><u><i style="width:${(e.xp-n.from)/(n.to-n.from)*100}%"></i></u></div></div><div class="six">${[[e.races,"Races"],[e.wins,"Wins"],[e.tds,"Takedowns"],[Math.round(e.dist/1e3),"km flown"],[e.podiums,"Podiums"],[e.records,"Records"]].map(([s,r])=>`<p><b>${(+s).toLocaleString("en-GB")}</b>${r}</p>`).join("")}</div><p class="note bad">${Se(se)}</p></div></div></div>`,rows:[{label:"Build your ship",act:()=>_r("ship")},{label:"Build your pilot",act:()=>_r("pilot")},{label:"All stats and laps",act:()=>_r("stats")},{label:"Sign out",act:async()=>{se="",await ve.out(),bt("account")}},{label:"Delete account",act:()=>_r("delete")},{label:"Back",act:t}],back:t}},confirm:()=>({shade:1,html:`<div class="scr"><div><h2>Sign in as ${Se(Bf.name)}?</h2><p class="lead" style="margin-top:12px">Username ${Se(Bf.username)}. Only continue if this is your own account.</p></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Yes, sign in",cls:"go",act:async()=>{try{ve.took(await ve.call("link/use",{code:u0})),se=""}catch(i){se=i.message}bt("account")}},{label:"No",act:()=>{se="",bt("account")}}],back:()=>bt("account")}),signin:()=>({shade:1,html:'<div class="scr"><h2>Sign in</h2><div class="duo"><label>Username<input id="au" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="16"></label><label>Password<input id="ap" type="password" autocomplete="current-password" maxlength="100"></label></div><p class="note bad" id="an" role="alert"></p><div class="menu flat">ROWS</div></div>',rows:[{label:"Sign in",cls:"go",act:()=>Wm(!1)},{label:"Forgotten it?",act:()=>Et.open(vn+"/account#forgot")},{label:"Back",act:()=>bt("account")}],back:()=>bt("account")}),signup:()=>({shade:1,html:'<div class="scr"><h2>Join Perigee</h2><div class="duo tri"><label>Username<input id="au" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="16"></label><label>Email<input id="ae" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" maxlength="254"></label><label>Password, 8 or more<input id="ap" type="password" autocomplete="new-password" maxlength="100"></label></div><label class="agree"><input id="ak" type="checkbox"><span>I\u2019m 13 or over and I agree to the terms and privacy policy.</span></label><p class="note bad" id="an" role="alert">Everyone can see your username, so don\u2019t use your real name. Your email stays private and is only for resetting your password.</p><div class="menu flat">ROWS</div></div>',rows:[{label:"Create account",cls:"go",act:()=>Wm(!0)},{label:"Read the terms",act:()=>Et.open(vn+"/terms")},{label:"Back",act:()=>bt("account")}],back:()=>bt("account")}),staff:()=>({shade:1,html:`<div class="scr"><div><h2>${ve.me&&ve.me.role>1?"Admin":"Track builder"}</h2><p class="lead" style="margin-top:10px">These open in your browser. Tracks you publish are here when you come back.</p><p class="note bad">${Se(se)}</p></div><div class="menu">ROWS</div></div>`,rows:[{label:"Build a new track",act:()=>_r("build","staff")},{label:"Edit tracks",act:()=>_r("tracks","staff")},...ve.me&&ve.me.role>1?[{label:"Users, reports and rooms",act:()=>_r("admin","staff")}]:[],{label:"Back",act:()=>{se="",bt("home")}}],back:()=>{se="",bt("home")}}),update:()=>({shade:1,html:`<div class="scr"><div><h2>Update ready</h2><p class="lead" style="margin-top:12px">Perigee ${Se(Oi.name)}</p><ul class="news">${(Oi.notes||[]).slice(0,4).map(i=>`<li>${Se(i)}</li>`).join("")}</ul><p class="note">It downloads in your browser. Open it when it\u2019s finished and tap Update. Your settings and account stay as they are.</p></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Update now",cls:"go",act:()=>Et.open(vn+"/Perigee.apk?v="+(+Oi.code||0))},{label:"Later",act:()=>bt("home")}],back:()=>bt("home")}),home:()=>({html:`<div class="scr home${Oi?" tight":""}"><div><h1>Perigee</h1><p class="sub">Anti-gravity racing, a long way up.</p></div><div class="menu">ROWS</div>${ve.me&&ve.me.role?`<button class="row adm" data-i="${Oi?6:5}">${ve.me.role>1?"Admin":"Track builder"}</button>`:""}</div>`,rows:[...Oi?[{label:"Update to version "+Se(Oi.name),act:()=>bt("update")}]:[],{label:"Race",act:()=>{st.mode=0,bt("setup")}},{label:"Online",act:()=>{se="",bt(st.terms?"online":"terms")}},{label:"Time trial",act:()=>{st.mode=1,bt("setup")}},{label:ve.me?"Account: "+Se(ve.me.name):"Account",act:()=>{se="",bt("account")}},{label:"Settings",act:()=>{Mh="home",bt("settings")}},...ve.me&&ve.me.role?[{label:"Admin",ext:1,act:()=>{se="",bt("staff")}}]:[]],back:()=>{Fi&&Et.quit()}}),setup:()=>({html:`<div class="scr setup"><h2>${st.mode?"Time trial":"Race"}</h2><div class="menu">ROWS</div><p class="note"></p></div><svg class="outline" viewBox="0 0 220 220"><path fill="none" stroke="#f5f1e8" stroke-width="7" stroke-linejoin="round" d="${Vf()}"/></svg><div class="stats"></div>`,rows:[{label:"Track",val:()=>Th().name,chg:i=>{st.track=_n.step(st.track,i),wr=.45}},{label:"Class",val:()=>Un[st.cls].name,chg:i=>{st.cls=la[(la.indexOf(st.cls)+i+4)%4]}},_h,...st.track==="draft"&&!st.mode?[{label:"Rivals",val:()=>es?es+" computer"+(es>1?"s":""):"None",chg:i=>{es=(es+i+8)%8}}]:[],{label:"Start",cls:"go wide",act:()=>{si(),Fo()}}],upd:()=>{let i=zf(),t=Th(),e=Ss.get("best."+t.id+"."+Un[st.cls].id,0);It(".note").textContent=t.id==="draft"&&!st.mode?es?`A ${t.laps}-lap race against ${es===1?"one computer ship":es+" computer ships"}.`:"The track is all yours, for as long as you like.":[t.place+". ",Un[st.cls].note+" ",i.from+". ",t.place+". "+(gt.id===t.id?(gt.track.length/1e3).toFixed(1)+" km, "+(st.mode?3:t.laps)+" laps. ":"")][Math.min(3,He)]+(e?"Your best lap: "+Tn(e):""),It(".stats").innerHTML=`<p class="x">${i.name}</p>`+[["Top speed","speed"],["Thrust","accel"],["Handling","handling"],["Shield","shield"]].map(([n,s])=>`<div>${n}<u><i style="width:${i[s]*100}%"></i></u></div>`).join("")},back:()=>bt("home")}),online:()=>({shade:1,html:`<div class="scr"><h2>Online</h2><div class="split room"><div class="list">ROWS</div><div class="races"><p class="hd">Races to join</p><div id="rl"></div><p class="note bad">${Se(se)}</p></div></div></div>`,rows:[{label:"Quick race",cls:"go",act:wb},{label:"Host a race",act:()=>{se="",bt("host")}},{label:"Enter a room code",act:()=>{Qn="",bt("join")}},{label:"Play on a TV",act:()=>{se="",bt("tvhelp")}},Tf,_h,{label:"Back",act:()=>bt("home")}],live:()=>{ii-Uf>3.5&&(Uf=ii,Mb())},back:()=>bt("home")}),tvhelp:()=>({shade:1,html:`<div class="scr"><div><h2>Play on a TV</h2><ol class="news"><li>On the TV\u2019s web browser, or a laptop plugged into it, open <b>${vn.replace(/^https?:\/\//,"")}/tv</b></li><li>Scan the square on the TV, or enter its code.</li><li>Up to four phones can join. Tilt to steer, and watch the TV.</li></ol></div><div class="menu flat">ROWS</div></div>`,rows:[...vf()?[{label:"Scan the TV",cls:"go",act:async()=>{let i=await wm();i&&Xm(i)}}]:[],{label:"Enter the code",cls:vf()?"":"go",act:()=>ya("TV code","",6,i=>{let t=i.toUpperCase().replace(/[^A-Z0-9]/g,"");t&&Xm(t)},"tvhelp","Five letters and numbers, shown on the TV.")},{label:"Back",act:()=>bt("online")}],back:()=>bt("online")}),host:()=>({shade:1,html:'<div class="scr"><h2>Host a race</h2><div class="split"><div class="list">ROWS</div><p class="lead" id="hn"></p></div></div>',rows:[{label:"Open the room",cls:"go",act:()=>Mr("",!!st.pub,st.title)},{label:"Room name",val:()=>st.title||st.name+"\u2019s race",chg:()=>{st.title=vb()},act:()=>ya("Room name",st.title,24,i=>{st.title=i},"host","Leave it empty to use your own name.")},{label:"Who can join",val:()=>st.pub?"Anyone":"Invite only",chg:()=>{st.pub=st.pub?0:1}},{label:"Back",act:()=>bt("online")}],upd:()=>{It("#hn").textContent=st.pub?"Shows in the list of races for everyone to join. Voice chat is off.":"Only people with the invite or room code can join. Voice chat is available."},back:()=>bt("online")}),edit:()=>({shade:1,html:`<div class="scr"><div class="edit"><label for="ed">${Se(ts.title)}</label><input id="ed" maxlength="${ts.max}" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" value="${Se(ts.value)}"><p class="note">${Se(ts.hint||"")}</p></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Save",cls:"go",act:()=>{let i=It("#ed").value.replace(/[^\p{L}\p{N} '_.!\-]/gu,"").replace(/\s+/g," ").trim().slice(0,ts.max);ts.done(i),si(),bt(Do(ts.from))}},{label:"Cancel",act:()=>bt(Do(ts.from))}],back:()=>bt(Do(ts.from))}),terms:()=>({shade:1,html:'<div class="scr"><h2>Before you race online</h2><p class="lead">Keep names and voice chat friendly. No abuse, hate, sexual content or cheating. You can block or report anyone from the room, and people who break the rules can be banned. You need to be 13 or over.</p><div class="menu flat">ROWS</div></div>',rows:[{label:"Agree and continue",cls:"go",act:()=>{st.terms=1,si();let i=kf;kf="",i?Mr(i):bt("online")}},{label:"Read the full terms",act:()=>Et.open(vn+"/terms")},{label:"Back",act:()=>bt("home")}],back:()=>bt("home")}),player:()=>{let i=(Dt.room?Dt.room.players:[]).find(e=>e.id===Sf)||{id:0,name:"Player",u:""},t=Sr(i.u);return{shade:1,html:`<div class="scr"><h2>${Se(Gm(i))}</h2><p class="note">${Se(se)}</p><div class="menu">ROWS</div></div>`,rows:[...i.voice?[{label:Te.muted.has(i.id)?"Unmute voice":"Mute voice",act:()=>{Te.muted.has(i.id)?Te.muted.delete(i.id):Te.muted.add(i.id),bt("player")}}]:[],{label:t?"Unblock player":"Block player",act:()=>{st.blocked=t?st.blocked.filter(e=>e!==i.u):[...st.blocked,i.u].slice(-200),si(),se=t?"Unblocked.":"Blocked. Their name is hidden, you won\u2019t hear them, and rooms they host won\u2019t show in your list.",Of(),bt("player")}},{label:"Report player",act:()=>{se="",bt("report")}},{label:"Back",act:()=>{se="",bt(Do("room"))}}],back:()=>{se="",bt(Do("room"))}}},report:()=>{let i=t=>()=>{Dt.send({t:"report",id:Sf,why:t}),se="Reported. Thank you. You can block them too.",bt("player")};return{shade:1,html:'<div class="scr"><h2>What\u2019s wrong?</h2><div class="menu">ROWS</div></div>',rows:[{label:"Offensive name",act:i("name")},{label:"Abusive voice chat",act:i("voice")},{label:"Offensive room name",act:i("room")},{label:"Cheating",act:i("cheat")},{label:"Cancel",act:()=>bt("player")}],back:()=>bt("player")}},join:()=>({shade:1,cols:5,html:'<div class="scr"><h2>Room code</h2><p class="code" aria-live="polite"></p><div class="pad10">ROWS</div></div>',rows:[..."1234567890"].map(i=>({label:i,cls:"key",act:()=>{Qn.length<6&&(Qn+=i),Qn.length===6&&Mr(Qn)}})).concat([{label:"Delete",cls:"key w2",act:()=>{Qn=Qn.slice(0,-1)}},{label:"Back",cls:"key w2",act:()=>bt("online")}]),upd:()=>{It(".code").textContent=(Qn+"\u2013\u2013\u2013\u2013\u2013\u2013").slice(0,6).replace(/(...)/,"$1 ")},back:()=>{Qn?(Qn=Qn.slice(0,-1),Yn()):bt("online")}}),wait:()=>({shade:1,html:`<div class="scr"><h2>Connecting</h2><p class="lead">${Qn?"Joining room "+Se(Qn):"Opening a room"}</p><div class="menu flat">ROWS</div></div>`,rows:[{label:"Cancel",act:()=>{Dt.close(),bt("online")}}],back:()=>{Dt.close(),bt("online")}}),room:()=>{let i=Dt.room,t=i.host===Dt.id,e=i.phase!=="lobby",n=o=>l=>{let c={t:"room",track:i.track,cls:i.cls,fill:i.fill};c[o]=o==="fill"?1-c[o]:o==="track"?_n.step(i.track,l):(c[o]+l+3)%3,Dt.send(c)},s=[...t?[{label:"Start race",cls:"go",act:()=>Dt.send({t:"go"})},{label:"Track",val:()=>i.tname,chg:n("track")},{label:"Class",val:()=>Un[i.cls].name,chg:n("cls")},{label:"Computer rivals",val:()=>i.fill?"Fill the grid":"None",chg:n("fill")}]:[],{..._h,chg:o=>{_h.chg(o),Sh()}},...i.pub?[]:[{label:"Voice chat",val:()=>Te.on?"On":"Off",chg:async()=>{Te.on?Te.stop():await Te.start(),ue==="room"&&Yn()}}],{...Tf,chg:()=>{Tf.chg(),Sh()},act:()=>ya("Pilot name",st.name,14,o=>{Ff(o),Sh()},"room")},...t?[{label:"Room name",act:()=>ya("Room name",st.title||i.title,24,o=>{st.title=o,Dt.send({t:"room",track:i.track,cls:i.cls,fill:i.fill,title:o})},"room")}]:[],{label:"Invite friends",act:Sb},{label:"Leave room",act:()=>{Te.stop(),Dt.close(),se="",bt("online")}}],r=s.length,a=i.players.map(o=>({label:o.name,ext:1,act:()=>{o.id!==Dt.id&&(Sf=o.id,se="",bt("player"))}}));return{shade:1,html:`<div class="scr"><div class="split room"><div class="list">ROWS</div><div class="side"><p class="hd">${Se(Sr((i.players.find(o=>o.id===i.host)||{}).u)?"Room":i.title)}</p><p class="code">${Se(i.code.replace(/(...)/,"$1 "))}</p><div class="ppl">${i.players.map((o,l)=>`<button class="row who${o.id===Dt.id?" me":""}" data-i="${r+l}"><b>${l0(o)}${Se(Gm(o))}</b><span>${o.voice?'<svg class="mic" viewBox="0 0 24 24" aria-label="Voice on"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V22h2v-3.1A7 7 0 0 0 19 12z"/></svg>':""}${o.racing?"Racing":o.id===i.host?"Host":o.ship?"Own ship":Jn[o.team]?Jn[o.team].name:""}</span></button>`).join("")}</div><p class="note bad">${Se(se)}</p><p class="note" id="rn">${e?"A race is still running. The next one can start when everyone has finished.":t?i.players.length<2?i.pub?"Your race is in the public list. Wait for others, or start now against the computer.":"Private room. Send the invite. Tap a player to mute, block or report.":"":`${Se(i.tname)}, ${Un[i.cls].name} class. Waiting for the host to start.`}</p></div></div></div>`,rows:[...s,...a],live:()=>{let o=Dt.room;if(o&&o.auto&&o.phase==="lobby"){let l="Starts by itself in "+Math.max(0,Math.ceil((o.auto-Dt.now())/1e3))+" seconds";It("#rn").textContent!==l&&(It("#rn").textContent=l)}},back:()=>{Te.stop(),Dt.close(),se="",bt("online")}}},settings:()=>({shade:1,html:'<div class="scr"><h2>Settings</h2><div class="split"><div class="list">ROWS</div><div><p style="margin-bottom:10px">Tilt right now</p><div class="live"><i></i></div><p id="padn" class="sub" style="margin-top:18px"></p></div></div></div>',rows:[{label:"Phone steering",val:()=>["Tilt","Touch"][st.steer],chg:vh("steer",2)},{label:"Tilt response",val:()=>["Gentle","Normal","Quick","Twitchy"][st.sens],chg:vh("sens",4)},{label:"Tilt centre",val:()=>Math.abs(st.zero)<.01?"Level":Math.round(st.zero*57)+"\xB0 offset",chg:()=>{st.zero=0},act:()=>Et.calibrate(),tip:"Hold the phone how you like to play, then tap here."},{label:"Steering assist",val:()=>["Off","Light","Strong"][st.assist],chg:vh("assist",3)},{label:"Controller auto-thrust",val:()=>st.auto?"On":"Off",chg:Hm("auto")},{label:"Camera",val:()=>["Close","Far","Nose"][st.view],chg:vh("view",3)},{label:"Music",val:()=>st.music||"Off",chg:i=>{st.music=Le(st.music+i,0,10),Vt.setVol(st)}},{label:"Effects",val:()=>st.fx||"Off",chg:i=>{st.fx=Le(st.fx+i,0,10),Vt.setVol(st)}},{label:"Takedown replays",val:()=>st.replay?"On":"Off",chg:Hm("replay")},{label:"Vibration",val:()=>st.buzz?"On":"Off",chg:i=>{st.buzz=!st.buzz,Et.buzz(60)}},{label:"Graphics",val:()=>["Fast","Full"][st.gfx],chg:i=>{st.gfx=1-st.gfx,yr=1,dn.dispose(),dn=new xr(is,st.gfx),dn.out.uniforms.bg.value=gt.th.bloom||1,Ts()}},{label:"Controls guide",act:()=>bt("controls")},{label:"Done",cls:"go",act:()=>qm()}],live:()=>{It(".live i").style.left=Le(50+(Et.rawTilt-st.zero)/.9*50,0,100)+"%";let i=(Et.pad?"Controller connected: "+Et.pad.replace(/\(.*/,""):"No controller connected. Pair it in Android\u2019s Bluetooth settings, or plug it in by USB.")+(Et.hasTilt?"":" No tilt sensor found yet.");It("#padn").textContent!==i&&(It("#padn").textContent=i)},back:()=>qm()}),controls:()=>({shade:1,html:'<div class="scr"><h2>Controls</h2><div class="split" style="grid-template-columns:1fr 1fr"><div class="keys"><h3>Phone</h3><b>Tilt</b><span>Steer, like a wheel</span><b>Lower corners</b><span>Left and right airbrakes. Hold both to brake</span><b>Round button</b><span>Use the item you picked up</span><b>Green cross</b><span>Turn it into energy instead</span><b>In a jump</b><span>Hold a corner to barrel roll for a boost</span><b>Thrust</b><span>Automatic</span></div><div class="keys"><h3>Xbox controller</h3><b>Left stick</b><span>Steer</span><b>RT or A</b><span>Thrust</span><b>LB, RB</b><span>Airbrakes. In a jump, barrel roll for a boost</span><b>LT</b><span>Brake</span><b>X</b><span>Use item</span><b>B</b><span>Absorb it as energy</span><b>Y</b><span>Change camera</span><b>Menu</b><span>Pause</span></div></div><div class="menu">ROWS</div></div>',rows:[{label:"Back",cls:"go",act:()=>bt("settings")}],back:()=>bt("settings")}),pause:()=>({shade:1,html:`<div class="scr"><h2>${Sa?"Still racing":"Paused"}</h2><div class="menu">ROWS</div></div>`,rows:Sa?[{label:"Resume",act:No},{label:"Set tilt centre here",act:()=>{Et.calibrate(),si(),No()}},{label:"Settings",act:()=>{Mh="pause",bt("settings")}},{label:"Leave race",act:Ef}]:[{label:"Resume",act:No},{label:"Set tilt centre here",act:()=>{Et.calibrate(),si(),No()}},{label:"Restart",act:()=>Fo()},{label:"Settings",act:()=>{Mh="pause",bt("settings")}},{label:"Leave race",act:ko}],back:No}),results:()=>{let i=et.results(),t=et.me;if(Sa){let e=()=>`<tr><th></th><th>${Se(gt.def.name)}</th><th>Time</th><th>Best lap</th><th>Takedowns</th></tr>`+et.results().map((s,r)=>`<tr${s.ship.me?' class="me"':""}><td>${r+1}</td><td>${_b(s.ship)}${Se(s.ship.me?st.name:s.ship.name)}</td><td>${s.ship.finish?Tn(s.time):s.ship.out?"Out of time":"Racing"}</td><td>${Tn(s.best)}</td><td>${s.ship.tds||""}</td></tr>`).join(""),n=0;return{shade:1,html:`<div class="scr"><div class="split"><div><table class="tbl">${e()}</table></div><div style="display:flex;flex-direction:column;justify-content:space-between"><div><h2 id="rk">${Bo[t.rank]}</h2><p class="sub">${t.out?"The race closed 60 seconds after the winner.":pt.newBest?"New best lap: "+Tn(pt.best):""}</p><p class="sub" id="news">${Se(Ms)}</p></div><div class="menu">ROWS</div></div></div></div>`,rows:[{label:Dt.live?"Back to room":"Done",act:Ef},{label:"Main menu",act:ko}],back:Ef,live:()=>{ii-n>.5&&et&&(n=ii,It(".tbl").innerHTML=e(),It("#rk").textContent=Bo[et.me.rank])}}}return{shade:1,html:`<div class="scr"><div class="split"><div><table class="tbl"><tr><th></th><th>${Se(gt.def.name)}</th><th>Time</th><th>Best lap</th>${et.trial?"":"<th>Takedowns</th>"}</tr>${et.trial?t.laps.map((e,n)=>`<tr${e===Math.min(...t.laps)?' class="me"':""}><td>${n+1}</td><td>Lap</td><td>${Tn(e)}</td><td></td></tr>`).join(""):i.map((e,n)=>`<tr${e.ship.me?' class="me"':""}><td>${n+1}</td><td>${Se(e.ship.me?st.name:e.ship.name)}</td><td>${Tn(e.time)}</td><td>${Tn(e.best)}</td><td>${e.ship.tds||""}</td></tr>`).join("")}</table></div><div style="display:flex;flex-direction:column;justify-content:space-between"><div><h2>${et.trial?Tn(t.finish):Bo[t.rank]}</h2><p class="sub">${pt.newBest?"New best lap: "+Tn(pt.best):"Your best lap: "+Tn(pt.best)}</p><p class="sub" id="news">${Se(Ms)}</p></div><div class="menu">ROWS</div></div></div></div>`,rows:[{label:"Race again",act:()=>Fo()},{label:"Next track",act:()=>{st.track=_n.step(st.track,1),si(),Fo()}},{label:"Menu",act:ko}],back:ko}}};function qm(){si(),et&&(et.assist=[0,.45,.8][st.assist]),bt(Mh)}var yn=null,wr=0;function bt(i){i==="home"&&Oi&&!Dm&&(Dm=!0,i="update"),i==="online"&&Oi&&13<Oi.min&&(se="",i="update"),ue=i,i==="online"&&(Uf=-99);let t=It("#ui");if(!i){t.innerHTML="",t.className="",t.hidden=!0,yn=null,Ze=[];return}yn=f0[i](),Ze=yn.rows,He=i==="setup"?Ze.length-1:0,t.hidden=!1,t.className=yn.shade?"shade":"",t.innerHTML=yn.html.replace("ROWS",()=>Ze.filter(e=>!e.ext).map((e,n)=>e.val?xb(e,n):`<button class="row ${e.cls||""}" data-i="${n}">${e.label}</button>`).join("")),Yn()}function Yn(i){document.querySelectorAll("#ui .row").forEach((t,e)=>{t.classList.toggle("on",e===He);let n=Ze[e];n.val&&(t.querySelector("b").textContent=n.val()),i&&e===He&&t.scrollIntoView({block:"nearest"})}),yn&&yn.upd&&yn.upd()}var Ah=i=>{let t=Ze[He];t&&t.chg&&(t.chg(i),Vt.sfx("move"),si(),ue&&Yn())},qf=()=>{let i=Ze[He];if(i)if(Vt.sfx("ok"),i.act){let t=ue;i.act(),ue&&(i.val||ue===t&&yn.cols)&&Yn()}else i.chg&&Ah(1)};It("#ui").addEventListener("click",i=>{let t=i.target.closest(".row");if(!t)return;Et.mode==="pad"&&(Et.mode="tilt"),He=+t.dataset.i;let e=i.target.closest("s");Yn(),e&&Ze[He].chg?Ah(+e.dataset.d):qf()});function Ab(){let i=Et.nav,t=Et.hit;if(yn){if(yn.cols){let e=(i.right?1:0)-(i.left?1:0)+(i.down?yn.cols:0)-(i.up?yn.cols:0);e&&(He=Le(He+e,0,Ze.length-1),Vt.sfx("move"),Yn())}else(i.up||i.down)&&(He=(He+(i.down?1:-1)+Ze.length)%Ze.length,Vt.sfx("move"),Yn(!0));i.left&&Ah(-1),i.right&&Ah(1),t.a||t.menu&&ue!=="pause"&&ue!=="home"?(Et.hit={},qf()):(t.b||t.back||t.menu&&ue==="pause")&&(Et.hit={},Vt.sfx("back"),yn.back&&yn.back())}}function Ta(){if(!(!et||$n||et.me.finish||et.me.out||qn)){if(Sa){ue||(It("#hud").hidden=!0,bt("pause"));return}$n=!0,It("#hud").hidden=!0,Vt.engine(!1,0,0,0,0),bt("pause")}}function No(){$n=!1,It("#hud").hidden=!1,bt(null),ti.n=0}function ko(){Te.stop(),Dt.close(),Et.lock(!1),It("#hud").hidden=!0,$n=!1,Go("Docking",()=>{gt.id!==st.track&&Es(st.track),ns(),Vt.play("menu"),bt("home")})}function Fo(){Go(Th().name,()=>{gt.id!==st.track&&(Es(st.track),Eh=null),Hf()})}function Go(i,t){qn=!0;let e=It("#veil");e.querySelector("span").textContent=i,e.className="",It("#ui").hidden=!0,setTimeout(()=>{t(),Vo(),requestAnimationFrame(()=>{e.className="off",qn=!1,Ea=performance.now(),ti.n=0})},380)}for(let[i,t]of[["#zl","l"],["#zr","r"]]){let e=It(i),n=()=>{Et.touch[t]=!1,e.classList.remove("on")};e.addEventListener("pointerdown",s=>{Et.mode="tilt";try{e.setPointerCapture(s.pointerId)}catch{}Et.touch[t]=!0,e.classList.add("on")});for(let s of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(s,n)}It("#item").addEventListener("pointerdown",()=>{Et.touchHit.x=1});It("#absorb").addEventListener("pointerdown",()=>{Et.touchHit.b=1});It("#mic").addEventListener("pointerdown",c0);It("#pauseB").addEventListener("click",()=>{Et.mode=Et.mode==="pad"?"tilt":Et.mode,Ta()});addEventListener("keydown",i=>{ue==="join"&&/^\d$/.test(i.key)&&(Ze["1234567890".indexOf(i.key)].act(),ue==="join"&&Yn())});Fi?document.body.classList.add("app"):window.__tv||new xa;It("#turn").addEventListener("click",async()=>{try{await document.documentElement.requestFullscreen({navigationUI:"hide"}),await screen.orientation.lock("landscape")}catch{It("#turn").style.display="none"}});addEventListener("contextmenu",i=>i.preventDefault());var d0=()=>{Vt.start(),Et.ask()};addEventListener("pointerdown",d0);addEventListener("keydown",d0);document.addEventListener("visibilitychange",()=>{Te.hush(document.hidden),document.hidden?(Ta(),Vt.hold(!0)):(Vt.hold(!1),Ea=performance.now())});window.perigeePause=()=>{Te.hush(!0),Ta(),Vt.hold(!0)};var $m=0;window.perigeeResume=()=>{ve.sync(),t0(),_n.refresh().then(()=>{ue==="setup"&&Yn()}),clearTimeout($m),$m=setTimeout(()=>{et&&!et.me.finish&&innerWidth>innerHeight&&Et.lock(!0)},1500),Te.hush(!1),Vt.hold(!1),Ea=performance.now()};addEventListener("resize",()=>Ts());var Ea=0,ii=0,Ym=9,Zm=0,ti={n:0,t:0};function Rb(i){if($n||qn||!et)return;if(ti.n++,ti.n<40){ti.t=0;return}if(ti.t+=i,ti.n<130)return;let t=ti.t/90;ti.n=39,ti.t=0,t>20.5&&yr>.5?(yr=Math.max(.5,yr*(t>30?.72:.85)),Ts(),ti.n=0):t>24&&st.gfx&&(st.gfx=0,yr=.8,dn.dispose(),dn=new xr(is,0),dn.out.uniforms.bg.value=gt.th.bloom||1,Ts(),si(),ti.n=0)}var Af=!1,Jm=0,Km=0;function p0(i){if((innerWidth!==Jm||innerHeight!==Km)&&(Jm=innerWidth,Km=innerHeight,Ts()),ii+=i,Et.poll(i),Et.pad&&!Af&&!et&&ii>1&&Vt.sfx("pickup"),!Et.pad&&Af&&Et.mode==="pad"&&(Et.mode="tilt",et&&!$n&&Ta()),Af=!!Et.pad,Object.keys(Et.hit).length&&Vt.start(),Te.on&&(Zm+=i)>.12){Zm=0,Te.update(bb);let t=Te.mic?"on":"off";An.mic!==t&&(An.mic=t,It("#mic").className=t)}if(An.mic!==void 0&&!Te.on&&(An.mic=void 0,It("#mic").className=""),document.getElementById("scan")){let t=Et.hit;(t.b||t.back)&&dispatchEvent(new Event("scanclose")),Et.hit={},Et.nav={}}if(ue&&(Ab(),yn&&yn.live&&yn.live()),!et&&!qn&&(Ym+=i)>.5){Ym=0;let t=Et.link();t&&Wf(t)}if(wr>0&&(wr-=i)<=0&&(wr=0,gt.id!==st.track)){let t=He,e=ue;!et&&e&&Go(Th().name,()=>{Es(st.track),ns(),bt(e==="room"&&!Dt.live?"online":e==="wait"&&Dt.room?"room":e),He=Math.min(t,Ze.length-1),Yn()})}if($e.on&&et&&!$n&&!qn)if(Object.keys(Et.hit).some(t=>t!=="up"&&t!=="down"))Et.hit={},$e.stop();else{Vo(i);return}if(et&&!$n&&!qn){if($e.ease<1&&($e.ease=Math.min(1,$e.ease+i*.9),i*=$e.ease),!ue){Et.hit.up&&Te.on&&c0();let t=Et.hit;(t.menu||t.back)&&Ta(),et.me.out&&(t.x=t.b=0),t.x&&et.use(et.me),t.b&&et.absorb(et.me),(t.y||t.view)&&(st.view=(st.view+1)%3,si()),et.state==="grid"&&An.mode!==Et.mode&&(An.mode=Et.mode,Rf())}if(!$n){let t=et.online&&(Dt.live||Dt.trying),e=t?(Dt.now()-o0)/1e3:0;t&&et.state==="grid"&&Math.abs(et.count+e)>.1&&(et.count=-e),t&&et.state==="grid"&&e<-4?It("#hint").textContent="Waiting for everyone":t&&et.state==="grid"&&It("#hint").textContent==="Waiting for everyone"&&Rf(),!et.me.finish&&!et.me.out&&Object.assign(et.me.in,ue?{steer:0,thrust:0,abL:0,abR:0}:Et.drive()),et.update(i),t&&et.state==="race"&&(et.time=e),mb(),et.state==="race"&&$e.record(),et.online&&Dt.tick(et,i),et.online&&!et.me.finish&&!et.me.out&&et.ships.some(n=>n.pid&&!n.bot&&n.finish&&et.time>n.finish+60)&&(et.me.out=!0,et.me.item=null,En("Out of time",3),Dt.send({t:"done"}),a0(),pt.ending=2.5),gb(i),pt.ending&&(pt.ending-=i)<=0&&(pt.ending=0,It("#hud").hidden=!0,Et.lock(!1),bt("results"))}}Vo(i)}function Vo(i=0){if(gt){gt.u.time.value=ii;{let t=et?et.me:sn&&sn.ship;if(t){let e=gt.track,n=Math.floor(e.wrap(t.dist)/e.ds/e.sunStep)%e.sunAt.length,s=e.cave(e.wrap(t.dist),t.x),r=e.sunAt[n]*s;gt.lit+=(r-gt.lit)*(i?1-Math.exp(-i*8):1),gt.sun.intensity=gt.th.sunPow*.55*(.1+.9*gt.lit)}}if(et&&pt){let t=et.me;if($e.on&&!$n){let e=$e.step(i);$e.on&&($e.camera(i||.016),bh(pt,$e.ships,ii,e))}else(!$n||i===0)&&(r0(i||.016,ii),bh(pt,et.ships,ii,$n?0:i),pt.pads.update(et.time+ii*0));It("#hud").hidden||(fb(i),Gf.length&&pb()),pt.hit*=Math.exp(-i*3.5),dn.out.uniforms.hit.value=pt.hit,Vt.engine(!$n&&!ue&&!$e.on,t.vs/et.cls.v,t.thrust,t.boostT>0,t.scrape)}else sn&&(br=sn.sparks,hb(ii),bh(sn,[sn.ship],ii,i),Vt.engine(!1,0,0,0,0),dn.out.uniforms.hit.value=0);gt.dust.u.cam.value.copy(re.position),gt.sky.group.position.copy(re.position),dn.out.uniforms.tm.value=ii*60%100,re.updateMatrixWorld(),dn.render(Fn,re)}}function m0(i){if(requestAnimationFrame(m0),qn&&!et&&!sn)return;let t=i-Ea;Ea=i,!(t<=0)&&(Rb(t),p0(Math.min(t/1e3,.05)))}var Cb={get W(){return gt},get race(){return et},get R(){return pt},get show(){return sn},get scale(){return yr},set:st,sound:Vt,input:Et,renderer:is,scene:Fn,camera:re,tracks:_n,loadWorld:Es,clearRace:wa,makeField:Oo,drawField:bh,raceCamera:r0,shared:s0,glowC:e0,fmt:Tn,ORD:Bo,esc:Se,get mapPts(){return Ho},mapPath:Vf,eyes(i){js=i},showField(i,t){wa(),sn=Oo(i),sn.ship=t},startCouch(i){return wa(),$e.clear(),Sa=zo=!1,et=new Ws(gt.track,{...i,couch:!0}),pt=Oo(et.ships),pt.pads=mf(gt.track,et,gt.th),Fn.add(pt.pads.group),i0(),pt.hit=0,pt.wrecks=0,Vt.play(gt.def.theme),et}};async function Pb(){try{await Promise.race([Promise.all([document.fonts.load("900 40px Archivo"),document.fonts.load("500 16px Archivo")]),new Promise(t=>setTimeout(t,2500))])}catch{}if(yh=await rm(["cliff_c","cliff_n","basalt_c","basalt_n","icewall_c","icewall_n","sand_c","sand_n","ash_c","ash_n","snow_c","snow_n","rubble_c","rubble_n","crack"]),await new Promise(t=>setTimeout(t,60)),window.__tv){st.gfx=ie?0:1,dn.dispose(),dn=new xr(is,st.gfx),_n.find(st.track)||(st.track=Ui[0].id),Es(st.track),Ts=()=>{};let{TV:t}=await Promise.resolve().then(()=>(Im(),Pm));await t(Cb,dn);return}let i=!Fi&&new URLSearchParams(location.search).get("draft")&&_n.draft();if(i&&(st.track="draft"),Es(st.track),ns(),bt("home"),Fi&&Vt.start(),Vt.play("menu"),Vo(),!Fi&&/^http/.test(location.protocol)){let t=new URLSearchParams(location.search).get("c");t&&Wf("?c="+t)}ve.sync(),t0(),_n.refresh().then(()=>{_n.find(st.track)||(st.track=Ui[0].id),ue==="setup"&&Yn()}),i&&(st.mode=0,bt("setup")),It("#veil").className="off",Ea=performance.now(),window.__test||requestAnimationFrame(m0),window.__ready=!0}window.__test&&(window.__g={sound:Vt,N:Dt,A:ve,tracks:_n,useCode:Xf,get want(){return wr},S:f0,begin:Fo,scene:Fn,V:Te,RP:$e,openLink:Wf,get rows(){return Ze},get list(){return ni},act:qf,get loading(){return qn},get race(){return et},get R(){return pt},get W(){return gt},set:st,input:Et,tick:p0,go:bt,startRace:Hf,loadWorld:Es,showcase:ns,frameOnce:Vo,resize:Ts,pause:Ta,toMenu:ko,get screenId(){return ue},renderer:is,camera:re,get focus(){return He},rec:()=>pt.rec});Pb().catch(i=>{It("#veil span").textContent="Could not start: "+i.message+". Update Android System WebView in the Play Store and try again.",console.error(i)});})();
