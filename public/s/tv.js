(()=>{var E0=Object.create;var Hh=Object.defineProperty;var A0=Object.getOwnPropertyDescriptor;var R0=Object.getOwnPropertyNames;var C0=Object.getPrototypeOf,P0=Object.prototype.hasOwnProperty;var I0=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var us=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var L0=(i,t)=>{for(var e in t)Hh(i,e,{get:t[e],enumerable:!0})},D0=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of R0(t))!P0.call(i,s)&&s!==e&&Hh(i,s,{get:()=>t[s],enumerable:!(n=A0(t,s))||n.enumerable});return i};var N0=(i,t,e)=>(e=i!=null?E0(C0(i)):{},D0(t||!i||!i.__esModule?Hh(e,"default",{value:i,enumerable:!0}):e,i));function k0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function F0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xp(){let i=qa("canvas");return i.style.display="block",i}function Wu(...i){let t="THREE."+i.shift();Jr?Jr("log",t,...i):console.log(t,...i)}function vp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=vp(i);let t="THREE."+i.shift();if(Jr)Jr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=vp(i);let t="THREE."+i.shift();if(Jr)Jr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Zi(...i){let t=i.join(" ");t in sd||(sd[t]=!0,Zt(...i))}function yp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function wo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function O0(i,t){return(i%t+t)%t}function Gh(i,t,e){return(1-e)*i+e*t}function Qc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Xu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function B0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Xu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function z0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Xu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function H0(){let i={enabled:!0,workingColorSpace:Wa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Pe&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pe&&(s.r=$r(s.r),s.g=$r(s.g),s.b=$r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?Xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wa]:{primaries:t,whitePoint:n,transfer:Xa,toXYZ:ad,fromXYZ:od,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:ad,fromXYZ:od,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}function xs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function qh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}function Kh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function ru(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hr.fromArray(i,r);let o=s.x*Math.abs(hr.x)+s.y*Math.abs(hr.y)+s.z*Math.abs(hr.z),l=t.dot(hr),c=e.dot(hr),h=n.dot(hr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function sg(i,t,e,n,s,r,a,o){let l;if(t.side===_n?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===qs,o),l===null)return null;yl.copy(o),yl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yl);return c<e.near||c>e.far?null:{distance:c,point:yl.clone(),object:i}}function _l(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,fl),i.getVertexAttribute("position",l,dl),i.getVertexAttribute("position",c,pl);let h=sg(i,t,e,n,fl,dl,pl,bd);if(h){let f=new K;Ja.getBarycoord(bd,fl,dl,pl,f),s&&(i.getVertexAttribute("uv",o,ml),i.getVertexAttribute("uv",l,gl),i.getVertexAttribute("uv",c,xl),h.uv=new Kt().addScaledVector(ml,f.x).addScaledVector(gl,f.y).addScaledVector(xl,f.z)),r&&(i.getVertexAttribute("uv1",o,ml),i.getVertexAttribute("uv1",l,gl),i.getVertexAttribute("uv1",c,xl),h.uv1=new Kt().addScaledVector(ml,f.x).addScaledVector(gl,f.y).addScaledVector(xl,f.z)),a&&(i.getVertexAttribute("normal",o,vd),i.getVertexAttribute("normal",l,yd),i.getVertexAttribute("normal",c,_d),h.normal=new K().addScaledVector(vd,f.x).addScaledVector(yd,f.y).addScaledVector(_d,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new K,materialIndex:0};Ja.getNormal(fl,dl,pl,u.normal),h.face=u,h.barycoord=f}return h}function Sl(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Yl.fromBufferAttribute(o,s),Zl.fromBufferAttribute(o,r),e.distanceSqToSegment(Yl,Zl,uu,Ed)>n)return;uu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(uu);if(!(c<t.near||c>t.far))return{distance:c,point:Ed.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function Pd(i,t,e,n,s,r,a){let o=xu.distanceSqToPoint(i);if(o<e){let l=new K;xu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function vr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Id(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Id(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Bn(i){let t={};for(let e=0;e<i.length;e++){let n=vr(i[e]);for(let s in n)t[s]=n[s]}return t}function Id(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function og(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}function Wr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Al(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function wp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function hg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ug(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=wp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=hg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Ld(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Dd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Zu(i,t,e,n){let s=_g(n);switch(e){case Bu:return i*t;case vc:return i*t/s.components*s.byteLength;case yc:return i*t/s.components*s.byteLength;case Zs:return i*t*2/s.components*s.byteLength;case _c:return i*t*2/s.components*s.byteLength;case go:return i*t*3/s.components*s.byteLength;case Ui:return i*t*4/s.components*s.byteLength;case bc:return i*t*4/s.components*s.byteLength;case xo:case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yo:case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:case Tc:return Math.max(i,16)*Math.max(t,8)/4;case Mc:case Sc:return Math.max(i,8)*Math.max(t,8)/2;case Ec:case Ac:case Cc:case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rc:case bo:case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qc:case $c:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zc:case Jc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Mo:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _g(i){switch(i){case ei:case Uu:return{byteLength:1,components:1};case aa:case Fu:case Jn:return{byteLength:2,components:1};case gc:case xc:return{byteLength:2,components:4};case ki:case mc:case Zn:return{byteLength:4,components:1};case Ou:case mo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Od,bu,Bd,uo,zd,sa,qs,_n,pn,mr,ra,$s,Mu,wu,Hd,gr,Vd,Gd,Wd,Xd,qd,$d,Yd,Zd,Su,Tu,Jd,Kd,jd,Qd,tp,ep,np,ip,sp,Dl,Nl,kl,Yr,Ul,Fl,Ol,Bl,Eu,rp,ap,_i,Au,Ru,Cu,Pu,Iu,Lu,Du,Nu,Ms,Ys,fo,po,Os,Yi,zl,Ye,pc,ku,$n,op,bi,ei,Uu,Fu,aa,mc,ki,Zn,Jn,gc,xc,xr,Ou,mo,Bu,go,Ui,Ji,Qi,vc,yc,Zs,_c,bc,xo,vo,yo,_o,Mc,wc,Sc,Tc,Ec,Ac,Rc,Cc,Pc,bo,Ic,Lc,Dc,Nc,kc,Uc,Fc,Oc,Bc,zc,Hc,Vc,Gc,Wc,Xc,qc,$c,Yc,Zc,Jc,Mo,Kc,Ga,Hl,Il,du,pu,mu,gu,lp,jc,cp,Fi,fn,Wa,Xa,Pe,Ll,hp,up,fp,dp,zu,pp,mp,Hu,Vu,gp,Gu,gi,Zr,U0,sd,Jr,_p,Ki,Un,Vh,Vl,Ju,Kt,yn,Ku,K,Wh,rd,ju,ne,Xh,ad,od,ve,Dr,Gl,V0,Kr,G0,$h,En,Qu,Ie,Wl,tn,$a,Xl,dc,jt,Nr,Ri,W0,X0,Ns,el,hi,ld,cd,An,Ya,q0,hd,kr,fs,nl,Ua,$0,Y0,ud,fd,dd,pd,Z0,Ur,Yh,Zh,Jh,On,$e,J0,jr,bp,Ci,lr,kt,Fn,Za,Di,Pi,ds,jh,ps,Fr,Or,md,Qh,tu,eu,nu,iu,su,Ja,xi,ms,Ii,il,Br,zr,Hr,ks,Us,cr,Fa,sl,rl,hr,K0,an,al,j0,re,Qr,ta,te,Q0,Oa,au,vi,tg,mi,ou,Vr,ui,Ba,qi,ol,ll,we,lu,eg,ng,Li,ig,ji,gs,cu,cl,hl,ea,Bs,gd,ur,ul,xd,fl,dl,pl,vd,yd,_d,ml,gl,xl,hu,vl,bd,yl,_e,Ka,Yn,Gr,Md,bl,wd,rg,za,Ha,dn,fr,ag,Ml,zs,Sd,ql,$l,Yl,Zl,Td,Va,wl,uu,Ed,Jl,Ad,Rd,ja,Kl,Cd,xu,Tl,El,Hs,Qa,Ni,vs,to,eo,ys,na,no,io,dr,so,yi,ro,ia,pr,Mp,lg,cg,be,jl,Vs,Ql,tc,Gs,ec,nc,ic,sc,fi,Ws,rc,ac,oc,ao,Xs,lc,cc,Sp,hc,oo,lo,fu,Nd,kd,uc,Rl,Cl,$i,_s,Fs,Ud,Fd,qn,co,vu,ho,Xr,qr,bs,fc,$u,fg,Yu,dg,pg,mg,gg,xg,vg,yg,Pl,yu,Ge,Hb,tf,_u,ef=us(()=>{Od=0,bu=1,Bd=2,uo=1,zd=2,sa=3,qs=0,_n=1,pn=2,mr=0,ra=1,$s=2,Mu=3,wu=4,Hd=5,gr=100,Vd=101,Gd=102,Wd=103,Xd=104,qd=200,$d=201,Yd=202,Zd=203,Su=204,Tu=205,Jd=206,Kd=207,jd=208,Qd=209,tp=210,ep=211,np=212,ip=213,sp=214,Dl=0,Nl=1,kl=2,Yr=3,Ul=4,Fl=5,Ol=6,Bl=7,Eu=0,rp=1,ap=2,_i=0,Au=1,Ru=2,Cu=3,Pu=4,Iu=5,Lu=6,Du=7,Nu=300,Ms=301,Ys=302,fo=303,po=304,Os=1e3,Yi=1001,zl=1002,Ye=1003,pc=1004,ku=1005,$n=1006,op=1007,bi=1008,ei=1009,Uu=1010,Fu=1011,aa=1012,mc=1013,ki=1014,Zn=1015,Jn=1016,gc=1017,xc=1018,xr=1020,Ou=35902,mo=35899,Bu=1021,go=1022,Ui=1023,Ji=1026,Qi=1027,vc=1028,yc=1029,Zs=1030,_c=1031,bc=1033,xo=33776,vo=33777,yo=33778,_o=33779,Mc=35840,wc=35841,Sc=35842,Tc=35843,Ec=36196,Ac=37492,Rc=37496,Cc=37488,Pc=37489,bo=37490,Ic=37491,Lc=37808,Dc=37809,Nc=37810,kc=37811,Uc=37812,Fc=37813,Oc=37814,Bc=37815,zc=37816,Hc=37817,Vc=37818,Gc=37819,Wc=37820,Xc=37821,qc=36492,$c=36494,Yc=36495,Zc=36283,Jc=36284,Mo=36285,Kc=36286,Ga=2300,Hl=2301,Il=2302,du=2303,pu=2400,mu=2401,gu=2402,lp=3200,jc=0,cp=1,Fi="",fn="srgb",Wa="srgb-linear",Xa="linear",Pe="srgb",Ll=7680,hp=519,up=512,fp=513,dp=514,zu=515,pp=516,mp=517,Hu=518,Vu=519,gp=35044,Gu="300 es",gi=2e3,Zr=2001;U0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(U0.Float16Array=Float16Array);sd={},Jr=null;_p={[Dl]:Dl,[kl]:Ol,[Ul]:Ul,[Yr]:Fl,[Nl]:Nl,[Ol]:kl,[Bl]:Bl,[Fl]:Yr},Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vh=Math.PI/180,Vl=180/Math.PI;Ju=class Ju{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ju.prototype.isVector2=!0;Kt=Ju,yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],m=r[a+1],p=r[a+2],y=r[a+3];if(f!==y||l!==u||c!==m||h!==p){let g=l*u+c*m+h*p+f*y;g<0&&(u=-u,m=-m,p=-p,y=-y,g=-g);let x=1-o;if(g<.9995){let b=Math.acos(g),P=Math.sin(b);x=Math.sin(x*b)/P,o=Math.sin(o*b)/P,l=l*x+u*o,c=c*x+m*o,h=h*x+p*o,f=f*x+y*o}else{l=l*x+u*o,c=c*x+m*o,h=h*x+p*o,f=f*x+y*o;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],m=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*m-c*u,t[e+1]=l*p+h*u+c*f-o*m,t[e+2]=c*p+h*m+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),m=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*m*p,this._y=c*m*f-u*h*p,this._z=c*h*p+u*m*f,this._w=c*h*f-u*m*p;break;case"YXZ":this._x=u*h*f+c*m*p,this._y=c*m*f-u*h*p,this._z=c*h*p-u*m*f,this._w=c*h*f+u*m*p;break;case"ZXY":this._x=u*h*f-c*m*p,this._y=c*m*f+u*h*p,this._z=c*h*p+u*m*f,this._w=c*h*f-u*m*p;break;case"ZYX":this._x=u*h*f-c*m*p,this._y=c*m*f+u*h*p,this._z=c*h*p-u*m*f,this._w=c*h*f+u*m*p;break;case"YZX":this._x=u*h*f+c*m*p,this._y=c*m*f+u*h*p,this._z=c*h*p-u*m*f,this._w=c*h*f-u*m*p;break;case"XZY":this._x=u*h*f-c*m*p,this._y=c*m*f-u*h*p,this._z=c*h*p+u*m*f,this._w=c*h*f+u*m*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ku=class Ku{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wh.copy(this).projectOnVector(t),this.sub(Wh)}reflect(t){return this.sub(Wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ku.prototype.isVector3=!0;K=Ku,Wh=new K,rd=new yn,ju=class ju{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],p=n[8],y=s[0],g=s[3],x=s[6],b=s[1],P=s[4],E=s[7],T=s[2],S=s[5],d=s[8];return r[0]=a*y+o*b+l*T,r[3]=a*g+o*P+l*S,r[6]=a*x+o*E+l*d,r[1]=c*y+h*b+f*T,r[4]=c*g+h*P+f*S,r[7]=c*x+h*E+f*d,r[2]=u*y+m*b+p*T,r[5]=u*g+m*P+p*S,r[8]=u*x+m*E+p*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,m=c*r-a*l,p=e*f+n*u+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=m*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xh.makeScale(t,e)),this}rotate(t){return Zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xh.makeRotation(-t)),this}translate(t,e){return Zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ju.prototype.isMatrix3=!0;ne=ju,Xh=new ne,ad=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),od=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ve=H0();Gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Dr===void 0&&(Dr=qa("canvas")),Dr.width=t.width,Dr.height=t.height;let s=Dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Dr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xs(e[n]/255)*255):e[n]=xs(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},V0=0,Kr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=wo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qh(s[a].image)):r.push(qh(s[a]))}else r=qh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};G0=0,$h=new K,En=class i extends Ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yi,s=Yi,r=$n,a=bi,o=Ui,l=ei,c=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=wo(),this.name="",this.source=new Kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($h).x}get height(){return this.source.getSize($h).y}get depth(){return this.source.getSize($h).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Os:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Os:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Nu;En.DEFAULT_ANISOTROPY=1;Qu=class Qu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ye(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],p=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+m+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,E=(m+1)/2,T=(x+1)/2,S=(h+u)/4,d=(f+y)/4,M=(p+g)/4;return P>E&&P>T?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=S/n,r=d/n):E>T?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=S/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=d/r,s=M/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(f-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+m+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qu.prototype.isVector4=!0;Ie=Qu,Wl=class extends Ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Kr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Wl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$a=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Xl=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},dc=class dc{constructor(t,e,n,s,r,a,o,l,c,h,f,u,m,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,m,p,y,g)}set(t,e,n,s,r,a,o,l,c,h,f,u,m,p,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=m,x[7]=p,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Nr.setFromMatrixColumn(t,0).length(),r=1/Nr.setFromMatrixColumn(t,1).length(),a=1/Nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*f,p=o*h,y=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+p*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=p+m*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,m=l*f,p=c*h,y=c*f;e[0]=u+y*o,e[4]=p*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-p,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,m=l*f,p=c*h,y=c*f;e[0]=u-y*o,e[4]=-a*f,e[8]=p+m*o,e[1]=m+p*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,m=a*f,p=o*h,y=o*f;e[0]=l*h,e[4]=p*c-m,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=m*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,m=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-u*f,e[8]=p*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+p,e[10]=u-y*f}else if(t.order==="XZY"){let u=a*l,m=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=a*h,e[9]=m*f-p,e[2]=p*f-m,e[6]=o*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(W0,t,X0)}lookAt(t,e,n){let s=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Ns.crossVectors(n,hi),Ns.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Ns.crossVectors(n,hi)),Ns.normalize(),el.crossVectors(hi,Ns),s[0]=Ns.x,s[4]=el.x,s[8]=hi.x,s[1]=Ns.y,s[5]=el.y,s[9]=hi.y,s[2]=Ns.z,s[6]=el.z,s[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],p=n[2],y=n[6],g=n[10],x=n[14],b=n[3],P=n[7],E=n[11],T=n[15],S=s[0],d=s[4],M=s[8],w=s[12],_=s[1],A=s[5],C=s[9],I=s[13],F=s[2],O=s[6],B=s[10],k=s[14],W=s[3],V=s[7],it=s[11],pt=s[15];return r[0]=a*S+o*_+l*F+c*W,r[4]=a*d+o*A+l*O+c*V,r[8]=a*M+o*C+l*B+c*it,r[12]=a*w+o*I+l*k+c*pt,r[1]=h*S+f*_+u*F+m*W,r[5]=h*d+f*A+u*O+m*V,r[9]=h*M+f*C+u*B+m*it,r[13]=h*w+f*I+u*k+m*pt,r[2]=p*S+y*_+g*F+x*W,r[6]=p*d+y*A+g*O+x*V,r[10]=p*M+y*C+g*B+x*it,r[14]=p*w+y*I+g*k+x*pt,r[3]=b*S+P*_+E*F+T*W,r[7]=b*d+P*A+E*O+T*V,r[11]=b*M+P*C+E*B+T*it,r[15]=b*w+P*I+E*k+T*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],p=t[3],y=t[7],g=t[11],x=t[15],b=l*m-c*u,P=o*m-c*f,E=o*u-l*f,T=a*m-c*h,S=a*u-l*h,d=a*f-o*h;return e*(y*b-g*P+x*E)-n*(p*b-g*T+x*S)+s*(p*P-y*T+x*d)-r*(p*E-y*S+g*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],p=t[12],y=t[13],g=t[14],x=t[15],b=e*o-n*a,P=e*l-s*a,E=e*c-r*a,T=n*l-s*o,S=n*c-r*o,d=s*c-r*l,M=h*y-f*p,w=h*g-u*p,_=h*x-m*p,A=f*g-u*y,C=f*x-m*y,I=u*x-m*g,F=b*I-P*C+E*A+T*_-S*w+d*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return t[0]=(o*I-l*C+c*A)*O,t[1]=(s*C-n*I-r*A)*O,t[2]=(y*d-g*S+x*T)*O,t[3]=(u*S-f*d-m*T)*O,t[4]=(l*_-a*I-c*w)*O,t[5]=(e*I-s*_+r*w)*O,t[6]=(g*E-p*d-x*P)*O,t[7]=(h*d-u*E+m*P)*O,t[8]=(a*C-o*_+c*M)*O,t[9]=(n*_-e*C-r*M)*O,t[10]=(p*S-y*E+x*b)*O,t[11]=(f*E-h*S-m*b)*O,t[12]=(o*w-a*A-l*M)*O,t[13]=(e*A-n*w+s*M)*O,t[14]=(y*P-p*T-g*b)*O,t[15]=(h*T-f*P+u*b)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,m=r*h,p=r*f,y=a*h,g=a*f,x=o*f,b=l*c,P=l*h,E=l*f,T=n.x,S=n.y,d=n.z;return s[0]=(1-(y+x))*T,s[1]=(m+E)*T,s[2]=(p-P)*T,s[3]=0,s[4]=(m-E)*S,s[5]=(1-(u+x))*S,s[6]=(g+b)*S,s[7]=0,s[8]=(p+P)*d,s[9]=(g-b)*d,s[10]=(1-(u+y))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Nr.set(s[0],s[1],s[2]).length(),o=Nr.set(s[4],s[5],s[6]).length(),l=Nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ri.copy(this);let c=1/a,h=1/o,f=1/l;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=f,Ri.elements[9]*=f,Ri.elements[10]*=f,e.setFromRotationMatrix(Ri),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=gi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===gi)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Zr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=gi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===gi)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Zr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};dc.prototype.isMatrix4=!0;jt=dc,Nr=new K,Ri=new jt,W0=new K(0,0,0),X0=new K(1,1,1),Ns=new K,el=new K,hi=new K,ld=new jt,cd=new yn,An=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ld.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ld,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cd.setFromEuler(this),this.setFromQuaternion(cd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";Ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},q0=0,hd=new K,kr=new yn,fs=new jt,nl=new K,Ua=new K,$0=new K,Y0=new yn,ud=new K(1,0,0),fd=new K(0,1,0),dd=new K(0,0,1),pd={type:"added"},Z0={type:"removed"},Ur={type:"childadded",child:null},Yh={type:"childremoved",child:null},Zh=!0,Jh=!0,On=class i extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=wo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new An,n=new yn,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new ne}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Zh,this.matrixWorldAutoUpdate=Jh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis(ud,t)}rotateY(t){return this.rotateOnAxis(fd,t)}rotateZ(t){return this.rotateOnAxis(dd,t)}translateOnAxis(t,e){return hd.copy(t).applyQuaternion(this.quaternion),this.position.add(hd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ud,t)}translateY(t){return this.translateOnAxis(fd,t)}translateZ(t){return this.translateOnAxis(dd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nl.copy(t):nl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(Ua,nl,this.up):fs.lookAt(nl,Ua,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),kr.setFromRotationMatrix(fs),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pd),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Z0),Yh.child=t,this.dispatchEvent(Yh),Yh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pd),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,t,$0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,Y0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jh=t}};On.DEFAULT_UP=new K(0,1,0);$e=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},J0={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,p=.005;c.inputState.pinching&&u>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(J0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},bp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},lr={h:0,s:0,l:0};kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=O0(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Kh(a,r,t+1/3),this.g=Kh(a,r,t),this.b=Kh(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=bp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return ve.workingToColorSpace(Fn.copy(this),t),Math.round(ye(Fn.r*255,0,255))*65536+Math.round(ye(Fn.g*255,0,255))*256+Math.round(ye(Fn.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(Fn.copy(this),e);let n=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=fn){ve.workingToColorSpace(Fn.copy(this),t);let e=Fn.r,n=Fn.g,s=Fn.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(lr),Ci.s===0&&(Ci.h=lr.h),lr.s===0&&(lr.h=Ci.h);let n=Gh(Ci.h,lr.h,e),s=Gh(Ci.s,lr.s,e),r=Gh(Ci.l,lr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new kt;kt.NAMES=bp;Za=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Di=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pi=new K,ds=new K,jh=new K,ps=new K,Fr=new K,Or=new K,md=new K,Qh=new K,tu=new K,eu=new K,nu=new Ie,iu=new Ie,su=new Ie,Ja=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pi.subVectors(t,e),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pi.subVectors(s,e),ds.subVectors(n,e),jh.subVectors(t,e);let a=Pi.dot(Pi),o=Pi.dot(ds),l=Pi.dot(jh),c=ds.dot(ds),h=ds.dot(jh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-m-p,p,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(a,ps.y),l.addScaledVector(o,ps.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return nu.setScalar(0),iu.setScalar(0),su.setScalar(0),nu.fromBufferAttribute(t,e),iu.fromBufferAttribute(t,n),su.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(nu,r.x),a.addScaledVector(iu,r.y),a.addScaledVector(su,r.z),a}static isFrontFacing(t,e,n,s){return Pi.subVectors(n,e),ds.subVectors(t,e),Pi.cross(ds).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Pi.cross(ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Fr.subVectors(s,n),Or.subVectors(r,n),Qh.subVectors(t,n);let l=Fr.dot(Qh),c=Or.dot(Qh);if(l<=0&&c<=0)return e.copy(n);tu.subVectors(t,s);let h=Fr.dot(tu),f=Or.dot(tu);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Fr,a);eu.subVectors(t,r);let m=Fr.dot(eu),p=Or.dot(eu);if(p>=0&&m<=p)return e.copy(r);let y=m*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Or,o);let g=h*p-m*f;if(g<=0&&f-h>=0&&m-p>=0)return md.subVectors(r,s),o=(f-h)/(f-h+(m-p)),e.copy(s).addScaledVector(md,o);let x=1/(g+y+u);return a=y*x,o=u*x,e.copy(n).addScaledVector(Fr,a).addScaledVector(Or,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xi=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ii):Ii.fromBufferAttribute(r,a),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),il.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),il.copy(n.boundingBox)),il.applyMatrix4(t.matrixWorld),this.union(il)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fa),sl.subVectors(this.max,Fa),Br.subVectors(t.a,Fa),zr.subVectors(t.b,Fa),Hr.subVectors(t.c,Fa),!ru(K0,Br,zr,Hr,sl)))return!1;ks.subVectors(zr,Br),Us.subVectors(Hr,zr),cr.subVectors(Br,Hr);let e=[0,-ks.z,ks.y,0,-Us.z,Us.y,0,-cr.z,cr.y,ks.z,0,-ks.x,Us.z,0,-Us.x,cr.z,0,-cr.x,-ks.y,ks.x,0,-Us.y,Us.x,0,-cr.y,cr.x,0];return ru(e,Br,zr,Hr,sl)?(rl.crossVectors(ks,Us),e=[rl.x,rl.y,rl.z],ru(e,Br,zr,Hr,sl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ms=[new K,new K,new K,new K,new K,new K,new K,new K],Ii=new K,il=new xi,Br=new K,zr=new K,Hr=new K,ks=new K,Us=new K,cr=new K,Fa=new K,sl=new K,rl=new K,hr=new K,K0=[1,0,0,0,1,0,0,0,1];an=new K,al=new Kt,j0=0,re=class extends Ki{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gp,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=t!==void 0?Xu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)al.fromBufferAttribute(this,e),al.applyMatrix3(t),this.setXY(e,al.x,al.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):B0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):z0(t,this.array)}},Qr=class extends re{constructor(t,e,n){super(new Uint16Array(t),e,n)}},ta=class extends re{constructor(t,e,n){super(new Uint32Array(t),e,n)}},te=class extends re{constructor(t,e,n){super(new Float32Array(t),e,n)}},Q0=new xi,Oa=new K,au=new K,vi=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Q0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Oa.subVectors(t,this.center);let e=Oa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Oa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(au.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Oa.copy(t.center).add(au)),this.expandByPoint(Oa.copy(t.center).sub(au))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tg=0,mi=new jt,ou=new On,Vr=new K,ui=new xi,Ba=new xi,qi=new K,ol=new K,ll=new K,we=class i extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=wo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(k0(t)?ta:Qr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,n){return mi.makeTranslation(t,e,n),this.applyMatrix4(mi),this}scale(t,e,n){return mi.makeScale(t,e,n),this.applyMatrix4(mi),this}lookAt(t){return ou.lookAt(t),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(ol.addVectors(this.boundingBox.min,ui.min),ll.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(ol),this.boundingBox.expandByPoint(ll)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ba.setFromBufferAttribute(o),this.morphTargetsRelative?(ol.addVectors(ui.min,Ba.min),ll.addVectors(ui.max,Ba.max),ui.expandByPoint(ol),ui.expandByPoint(ll)):(ui.expandByPoint(Ba.min),ui.expandByPoint(Ba.max))}ui.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qi.fromBufferAttribute(o,c),l&&(Vr.fromBufferAttribute(t,c),qi.add(Vr)),s=Math.max(s,n.distanceToSquared(qi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new re(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new K,l[w]=new K;let h=new K,f=new K,u=new K,m=new Kt,p=new Kt,y=new Kt,g=new K,x=new K;function b(w,_,A){c[w]=c[_]=c[A]=1,h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,_),u.fromBufferAttribute(n,A),m.fromBufferAttribute(r,w),p.fromBufferAttribute(r,_),y.fromBufferAttribute(r,A),f.sub(h),u.sub(h),p.sub(m),y.sub(m);let C=1/(p.x*y.y-y.x*p.y);isFinite(C)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(u,-p.y).multiplyScalar(C),x.copy(u).multiplyScalar(p.x).addScaledVector(f,-y.x).multiplyScalar(C),o[w].add(g),o[_].add(g),o[A].add(g),l[w].add(x),l[_].add(x),l[A].add(x))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let w=0,_=P.length;w<_;++w){let A=P[w],C=A.start,I=A.count;for(let F=C,O=Math.min(t.count,C+I);F<O;F+=3)b(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let E=new K,T=new K,S=new K,d=new K;function M(w){S.fromBufferAttribute(s,w),d.copy(S);let _=o[w];E.copy(_),E.sub(S.multiplyScalar(S.dot(_))).normalize(),E.lengthSq()===0&&(Math.abs(d.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(d,E).normalize()),T.crossVectors(d,_);let C=T.dot(l[w])<0?-1:1;a.setXYZW(w,E.x,E.y,E.z,C)}for(let w=0,_=n.count;w<_;++w)c[w]&&M(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new K,r=new K,a=new K,o=new K,l=new K,c=new K,h=new K,f=new K;if(t)for(let u=0,m=t.count;u<m;u+=3){let p=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qi.fromBufferAttribute(t,e),qi.normalize(),t.setXYZ(e,qi.x,qi.y,qi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),m=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*h;for(let x=0;x<h;x++)u[p++]=c[m++]}return new re(u,h,f)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},lu=new K,eg=new K,ng=new ne,Li=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=lu.subVectors(n,e).cross(eg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(lu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ng.getNormalMatrix(t),s=this.coplanarPoint(lu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ig=0,ji=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=wo(),this.name="",this.type="Material",this.blending=ra,this.side=qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Su,this.blendDst=Tu,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ll,this.stencilZFail=Ll,this.stencilZPass=Ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Li().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},gs=new K,cu=new K,cl=new K,hl=new K,ea=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gs.copy(this.origin).addScaledVector(this.direction,e),gs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){cu.copy(t).add(e).multiplyScalar(.5),cl.copy(e).sub(t).normalize(),hl.copy(this.origin).sub(cu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(cl),o=hl.dot(this.direction),l=-hl.dot(cl),c=hl.lengthSq(),h=Math.abs(1-a*a),f,u,m,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let y=1/h;f*=y,u*=y,m=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(cu).addScaledVector(cl,u),m}intersectSphere(t,e){if(t.radius<0)return null;gs.subVectors(t.center,this.origin);let n=gs.dot(this.direction),s=gs.dot(gs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gs)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,m=t.z-a.z,p=e.x-a.x,y=e.y-a.y,g=e.z-a.z,x=n.x-a.x,b=n.y-a.y,P=n.z-a.z,E=Math.abs(l),T=Math.abs(c),S=Math.abs(h),d,M,w,_,A,C,I,F,O,B,k,W;if(E>=T&&E>=S?(w=l,C=f,O=p,W=x,l>=0?(d=c,M=h,_=u,A=m,I=y,F=g,B=b,k=P):(d=h,M=c,_=m,A=u,I=g,F=y,B=P,k=b)):T>=S?(w=c,C=u,O=y,W=b,c>=0?(d=h,M=l,_=m,A=f,I=g,F=p,B=P,k=x):(d=l,M=h,_=f,A=m,I=p,F=g,B=x,k=P)):(w=h,C=m,O=g,W=P,h>=0?(d=l,M=c,_=f,A=u,I=p,F=y,B=x,k=b):(d=c,M=l,_=u,A=f,I=y,F=p,B=b,k=x)),w===0)return null;let V=d/w,it=M/w,pt=1/w,bt=_-V*C,Rt=A-it*C,ot=I-V*O,Mt=F-it*O,Pt=B-V*W,zt=k-it*W,St=Pt*Mt-zt*ot,Xt=bt*zt-Rt*Pt,De=ot*Rt-Mt*bt;if(s){if(St<0||Xt<0||De<0)return null}else if((St<0||Xt<0||De<0)&&(St>0||Xt>0||De>0))return null;let Vt=St+Xt+De;if(Vt===0)return null;let fe=pt*(St*C+Xt*O+De*W);return(Vt>0?fe<0:fe>0)?null:this.at(fe/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bs=class extends ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gd=new jt,ur=new ea,ul=new vi,xd=new K,fl=new K,dl=new K,pl=new K,vd=new K,yd=new K,_d=new K,ml=new Kt,gl=new Kt,xl=new Kt,hu=new Ie,vl=new Ie,bd=new K,yl=new K,_e=class extends On{constructor(t=new we,e=new Bs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){vl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(hu.fromBufferAttribute(a[c],e),o?vl.addScaledVector(hu,f):vl.addScaledVector(hu.sub(n),f))}n.add(vl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(r),ur.copy(t.ray).recast(t.near),!(ul.containsPoint(ur.origin)===!1&&(ur.intersectSphere(ul,xd)===null||ur.origin.distanceToSquared(xd)>(t.far-t.near)**2))&&(gd.copy(r).invert(),ur.copy(t.ray).applyMatrix4(gd),!(n.boundingBox!==null&&ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ur)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=u.length;p<y;p++){let g=u[p],x=a[g.materialIndex],b=Math.max(g.start,m.start),P=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let E=b,T=P;E<T;E+=3){let S=o.getX(E),d=o.getX(E+1),M=o.getX(E+2);s=_l(this,x,t,n,c,h,f,S,d,M),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let g=p,x=y;g<x;g+=3){let b=o.getX(g),P=o.getX(g+1),E=o.getX(g+2);s=_l(this,a,t,n,c,h,f,b,P,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=u.length;p<y;p++){let g=u[p],x=a[g.materialIndex],b=Math.max(g.start,m.start),P=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let E=b,T=P;E<T;E+=3){let S=E,d=E+1,M=E+2;s=_l(this,x,t,n,c,h,f,S,d,M),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let g=p,x=y;g<x;g+=3){let b=g,P=g+1,E=g+2;s=_l(this,a,t,n,c,h,f,b,P,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};Ka=class extends En{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ye,h=Ye,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yn=class extends re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gr=new jt,Md=new jt,bl=[],wd=new xi,rg=new jt,za=new _e,Ha=new vi,dn=class extends _e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),wd.copy(t.boundingBox).applyMatrix4(Gr),this.boundingBox.union(wd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),Ha.copy(t.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(Ha)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(za.geometry=this.geometry,za.material=this.material,za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ha.copy(this.boundingSphere),Ha.applyMatrix4(n),t.ray.intersectsSphere(Ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),Md.multiplyMatrices(n,Gr),za.matrixWorld=Md,za.raycast(t,bl);for(let a=0,o=bl.length;a<o;a++){let l=bl[a];l.instanceId=r,l.object=this,e.push(l)}bl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ka(new Float32Array(s*this.count),s,this.count,vc,Zn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fr=new vi,ag=new Kt(.5,.5),Ml=new K,zs=class{constructor(t=new Li,e=new Li,n=new Li,s=new Li,r=new Li,a=new Li){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],p=r[8],y=r[9],g=r[10],x=r[11],b=r[12],P=r[13],E=r[14],T=r[15];if(s[0].setComponents(c-a,m-h,x-p,T-b).normalize(),s[1].setComponents(c+a,m+h,x+p,T+b).normalize(),s[2].setComponents(c+o,m+f,x+y,T+P).normalize(),s[3].setComponents(c-o,m-f,x-y,T-P).normalize(),n)s[4].setComponents(l,u,g,E).normalize(),s[5].setComponents(c-l,m-u,x-g,T-E).normalize();else if(s[4].setComponents(c-l,m-u,x-g,T-E).normalize(),e===gi)s[5].setComponents(c+l,m+u,x+g,T+E).normalize();else if(e===Zr)s[5].setComponents(l,u,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(t){fr.center.set(0,0,0);let e=ag.distanceTo(t.center);return fr.radius=.7071067811865476+e,fr.applyMatrix4(t.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ml.x=s.normal.x>0?t.max.x:t.min.x,Ml.y=s.normal.y>0?t.max.y:t.min.y,Ml.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sd=new jt,ql=class i{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zs),n[s].setFromProjectionMatrix(Sd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new zs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},$l=class extends ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Yl=new K,Zl=new K,Td=new jt,Va=new ea,wl=new vi,uu=new K,Ed=new K,Jl=class extends On{constructor(t=new we,e=new $l){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Yl.fromBufferAttribute(e,s-1),Zl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Yl.distanceTo(Zl);t.setAttribute("lineDistance",new te(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(s),wl.radius+=r,t.ray.intersectsSphere(wl)===!1)return;Td.copy(s).invert(),Va.copy(t.ray).applyMatrix4(Td);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let y=m,g=p-1;y<g;y+=c){let x=h.getX(y),b=h.getX(y+1),P=Sl(this,t,Va,l,x,b,y);P&&e.push(P)}if(this.isLineLoop){let y=h.getX(p-1),g=h.getX(m),x=Sl(this,t,Va,l,y,g,p-1);x&&e.push(x)}}else{let m=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let y=m,g=p-1;y<g;y+=c){let x=Sl(this,t,Va,l,y,y+1,y);x&&e.push(x)}if(this.isLineLoop){let y=Sl(this,t,Va,l,p-1,m,p-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Ad=new K,Rd=new K,ja=class extends Jl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ad.fromBufferAttribute(e,s),Rd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ad.distanceTo(Rd);t.setAttribute("lineDistance",new te(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Kl=class extends ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cd=new jt,xu=new ea,Tl=new vi,El=new K,Hs=class extends On{constructor(t=new we,e=new Kl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,t.ray.intersectsSphere(Tl)===!1)return;Cd.copy(s).invert(),xu.copy(t.ray).applyMatrix4(Cd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let p=u,y=m;p<y;p++){let g=c.getX(p);El.fromBufferAttribute(f,g),Pd(El,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let p=u,y=m;p<y;p++)El.fromBufferAttribute(f,p),Pd(El,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Qa=class extends En{constructor(t=[],e=Ms,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ni=class extends En{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vs=class extends En{constructor(t,e,n=ki,s,r,a,o=Ye,l=Ye,c,h=Ji,f=1){if(h!==Ji&&h!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},to=class extends vs{constructor(t,e=ki,n=Ms,s,r,a=Ye,o=Ye,l,c=Ji){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},eo=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ys=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,m=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(f,2));function p(y,g,x,b,P,E,T,S,d,M,w){let _=E/d,A=T/M,C=E/2,I=T/2,F=S/2,O=d+1,B=M+1,k=0,W=0,V=new K;for(let it=0;it<B;it++){let pt=it*A-I;for(let bt=0;bt<O;bt++){let Rt=bt*_-C;V[y]=Rt*b,V[g]=pt*P,V[x]=F,c.push(V.x,V.y,V.z),V[y]=0,V[g]=0,V[x]=S>0?1:-1,h.push(V.x,V.y,V.z),f.push(bt/d),f.push(1-it/M),k+=1}}for(let it=0;it<M;it++)for(let pt=0;pt<d;pt++){let bt=u+pt+O*it,Rt=u+pt+O*(it+1),ot=u+(pt+1)+O*(it+1),Mt=u+(pt+1)+O*it;l.push(bt,Rt,Mt),l.push(Rt,ot,Mt),W+=6}o.addGroup(m,W,w),m+=W,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},na=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],p=0,y=[],g=n/2,x=0;b(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(h),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(m,2));function b(){let E=new K,T=new K,S=0,d=(e-t)/n;for(let M=0;M<=r;M++){let w=[],_=M/r,A=_*(e-t)+t;for(let C=0;C<=s;C++){let I=C/s,F=I*l+o,O=Math.sin(F),B=Math.cos(F);T.x=A*O,T.y=-_*n+g,T.z=A*B,f.push(T.x,T.y,T.z),E.set(O,d,B).normalize(),u.push(E.x,E.y,E.z),m.push(I,1-_),w.push(p++)}y.push(w)}for(let M=0;M<s;M++)for(let w=0;w<r;w++){let _=y[w][M],A=y[w+1][M],C=y[w+1][M+1],I=y[w][M+1];(t>0||w!==0)&&(h.push(_,A,I),S+=3),(e>0||w!==r-1)&&(h.push(A,C,I),S+=3)}c.addGroup(x,S,0),x+=S}function P(E){let T=p,S=new Kt,d=new K,M=0,w=E===!0?t:e,_=E===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,g*_,0),u.push(0,_,0),m.push(.5,.5),p++;let A=p;for(let C=0;C<=s;C++){let F=C/s*l+o,O=Math.cos(F),B=Math.sin(F);d.x=w*B,d.y=g*_,d.z=w*O,f.push(d.x,d.y,d.z),u.push(0,_,0),S.x=O*.5+.5,S.y=B*.5*_+.5,m.push(S.x,S.y),p++}for(let C=0;C<s;C++){let I=T+C,F=A+C;E===!0?h.push(F,F+1,I):h.push(F+1,F,I),M+=3}c.addGroup(x,M,E===!0?1:2),x+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},no=class i extends na{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},io=class i extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let P=new K,E=new K,T=new K;for(let S=0;S<e.length;S+=3)m(e[S+0],P),m(e[S+1],E),m(e[S+2],T),l(P,E,T,b)}function l(b,P,E,T){let S=T+1,d=[];for(let M=0;M<=S;M++){d[M]=[];let w=b.clone().lerp(E,M/S),_=P.clone().lerp(E,M/S),A=S-M;for(let C=0;C<=A;C++)C===0&&M===S?d[M][C]=w:d[M][C]=w.clone().lerp(_,C/A)}for(let M=0;M<S;M++)for(let w=0;w<2*(S-M)-1;w++){let _=Math.floor(w/2);w%2===0?(u(d[M][_+1]),u(d[M+1][_]),u(d[M][_])):(u(d[M][_+1]),u(d[M+1][_+1]),u(d[M+1][_]))}}function c(b){let P=new K;for(let E=0;E<r.length;E+=3)P.x=r[E+0],P.y=r[E+1],P.z=r[E+2],P.normalize().multiplyScalar(b),r[E+0]=P.x,r[E+1]=P.y,r[E+2]=P.z}function h(){let b=new K;for(let P=0;P<r.length;P+=3){b.x=r[P+0],b.y=r[P+1],b.z=r[P+2];let E=g(b)/2/Math.PI+.5,T=x(b)/Math.PI+.5;a.push(E,1-T)}p(),f()}function f(){for(let b=0;b<a.length;b+=6){let P=a[b+0],E=a[b+2],T=a[b+4],S=Math.max(P,E,T),d=Math.min(P,E,T);S>.9&&d<.1&&(P<.2&&(a[b+0]+=1),E<.2&&(a[b+2]+=1),T<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function m(b,P){let E=b*3;P.x=t[E+0],P.y=t[E+1],P.z=t[E+2]}function p(){let b=new K,P=new K,E=new K,T=new K,S=new Kt,d=new Kt,M=new Kt;for(let w=0,_=0;w<r.length;w+=9,_+=6){b.set(r[w+0],r[w+1],r[w+2]),P.set(r[w+3],r[w+4],r[w+5]),E.set(r[w+6],r[w+7],r[w+8]),S.set(a[_+0],a[_+1]),d.set(a[_+2],a[_+3]),M.set(a[_+4],a[_+5]),T.copy(b).add(P).add(E).divideScalar(3);let A=g(T);y(S,_+0,b,A),y(d,_+2,P,A),y(M,_+4,E,A)}}function y(b,P,E,T){T<0&&b.x===1&&(a[P]=b.x-1),E.x===0&&E.z===0&&(a[P]=T/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function x(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},dr=class i extends io{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},so=class i extends io{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},yi=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,m=[],p=[],y=[],g=[];for(let x=0;x<h;x++){let b=x*u-a;for(let P=0;P<c;P++){let E=P*f-r;p.push(E,-b,0),y.push(0,0,1),g.push(P/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let b=0;b<o;b++){let P=b+c*x,E=b+c*(x+1),T=b+1+c*(x+1),S=b+1+c*x;m.push(P,E,S),m.push(E,T,S)}this.setIndex(m),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(y,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ro=class i extends we{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,m=new K,p=new Kt;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let x=r+g/n*a;m.x=f*Math.cos(x),m.y=f*Math.sin(x),l.push(m.x,m.y,m.z),c.push(0,0,1),p.x=(m.x/e+1)/2,p.y=(m.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let y=0;y<s;y++){let g=y*(n+1);for(let x=0;x<n;x++){let b=x+g,P=b,E=b+n+1,T=b+n+2,S=b+1;o.push(P,E,S),o.push(E,T,S)}}this.setIndex(o),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ia=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new K,u=new K,m=[],p=[],y=[],g=[];for(let x=0;x<=n;x++){let b=[],P=x/n,E=a+P*o,T=t*Math.cos(E),S=Math.sqrt(t*t-T*T),d=0;x===0&&a===0?d=.5/e:x===n&&l===Math.PI&&(d=-.5/e);for(let M=0;M<=e;M++){let w=M/e,_=s+w*r;f.x=-S*Math.cos(_),f.y=T,f.z=S*Math.sin(_),p.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),g.push(w+d,1-P),b.push(c++)}h.push(b)}for(let x=0;x<n;x++)for(let b=0;b<e;b++){let P=h[x][b+1],E=h[x][b],T=h[x+1][b],S=h[x+1][b+1];(x!==0||a>0)&&m.push(P,E,S),(x!==n-1||l<Math.PI)&&m.push(E,T,S)}this.setIndex(m),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(y,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},pr=class i extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new K,m=new K,p=new K;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let x=0;x<=s;x++){let b=x/s*r;m.x=(t+e*Math.cos(g))*Math.cos(b),m.y=(t+e*Math.cos(g))*Math.sin(b),m.z=e*Math.sin(g),c.push(m.x,m.y,m.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),p.subVectors(m,u).normalize(),h.push(p.x,p.y,p.z),f.push(x/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let x=(s+1)*y+g-1,b=(s+1)*(y-1)+g-1,P=(s+1)*(y-1)+g,E=(s+1)*y+g;l.push(x,b,E),l.push(b,P,E)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};Mp={clone:vr,merge:Bn},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=og(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},jl=class extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vs=class extends ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jc,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ql=class extends ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tc=class extends ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Gs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ec=class extends Gs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pu,endingEnd:pu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mu:r=t,o=2*e-n;break;case gu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mu:a=t,l=2*n-e;break;case gu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,p=(n-e)/(s-e),y=p*p,g=y*p,x=-u*g+2*u*y-u*p,b=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*p+1,P=(-1-m)*g+(1.5+m)*y+.5*p,E=m*g-m*y;for(let T=0;T!==o;++T)r[T]=x*a[h+T]+b*a[c+T]+P*a[l+T]+E*a[f+T];return r}},nc=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},ic=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sc=class extends Gs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),y=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*p;return r}let u=o*2,m=t-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],x=m*u+p*2,b=f[x],P=f[x+1],E=t*u+p*2,T=h[E],S=h[E+1],d=ug(n,e,b,T,s);r[p]=wp(d,y,P,S,g)}return r}};fi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wr(e,this.TimeBufferType),this.values=Wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wr(t.times,Array),values:Wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Al(t.settings)&&(n.settings={inTangents:Wr(t.settings.inTangents,Array),outTangents:Wr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ga:e=this.InterpolantFactoryMethodDiscrete;break;case Hl:e=this.InterpolantFactoryMethodLinear;break;case Il:e=this.InterpolantFactoryMethodSmooth;break;case du:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ga;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Il;case this.InterpolantFactoryMethodBezier:return du}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Al(this.settings)&&(Ld(this.settings.inTangents,t),Ld(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Al(this.settings)&&(Dd(this.settings.inTangents,t),Dd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&F0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Il,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,m=f+n;for(let p=0;p!==n;++p){let y=e[f+p];if(y!==e[u+p]||y!==e[m+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Al(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Hl;Ws=class extends fi{constructor(t,e,n){super(t,e,n)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Ga;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;rc=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};rc.prototype.ValueTypeName="color";ac=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};ac.prototype.ValueTypeName="number";oc=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ao=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;Xs=class extends fi{constructor(t,e,n){super(t,e,n)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Ga;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;lc=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};lc.prototype.ValueTypeName="vector";cc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],p=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sp=new cc,hc=class{constructor(t){this.manager=t!==void 0?t:Sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};hc.DEFAULT_MATERIAL_NAME="__DEFAULT";oo=class extends On{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},lo=class extends oo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fu=new jt,Nd=new K,kd=new K,uc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Nd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nd),kd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){fu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(fu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Zr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(fu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Rl=new K,Cl=new yn,$i=new K,_s=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rl,Cl,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,$i.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Rl,Cl,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,$i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fs=new K,Ud=new Kt,Fd=new Kt,qn=class extends _s{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vl*2*Math.atan(Math.tan(Vh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,Ud,Fd),e.subVectors(Fd,Ud)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},co=class extends _s{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vu=class extends uc{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ho=class extends oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new vu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Xr=-90,qr=1,bs=class extends On{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qn(Xr,qr,t,e);s.layers=this.layers,this.add(s);let r=new qn(Xr,qr,t,e);r.layers=this.layers,this.add(r);let a=new qn(Xr,qr,t,e);a.layers=this.layers,this.add(a);let o=new qn(Xr,qr,t,e);o.layers=this.layers,this.add(o);let l=new qn(Xr,qr,t,e);l.layers=this.layers,this.add(l);let c=new qn(Xr,qr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fc=class extends qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},$u="\\[\\]\\.:\\/",fg=new RegExp("["+$u+"]","g"),Yu="[^"+$u+"]",dg="[^"+$u.replace("\\.","")+"]",pg=/((?:WC+[\/:])*)/.source.replace("WC",Yu),mg=/(WCOD+)?/.source.replace("WCOD",dg),gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),vg=new RegExp("^"+pg+mg+gg+xg+"$"),yg=["material","materials","bones","map"],Pl=["__proto__","constructor","prototype"],yu=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fg,"")}static parseTrackName(t){let e=vg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pl.includes(n)||Pl.includes(e.objectIndex)||Pl.includes(s)||Pl.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=yu;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Hb=new Float32Array(1),tf=class tf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};tf.prototype.isMatrix2=!0;_u=tf;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function qp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rg(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let p=1;p<u.length;p++){let y=u[m],g=u[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++m,u[m]=g)}u.length=m+1;for(let p=0,y=u.length;p<y;p++){let g=u[p];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function ih(i,t,e){return new yr(i,{minFilter:bi,generateMipmaps:t,type:Jn,colorSpace:Wa,depthBuffer:e})}function ca(i,t,e){return new be({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:_n,blending:mr,depthTest:!1,depthWrite:!1})}function Tp(i){return ca(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ep(i){return ca(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function hv(){return ca("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function fv(i,t,e,n,s,r){let a=new kt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,m=new WeakMap,p=null;function y(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let d=S.mapping;(d===Ms||d===Ys||d===fo||d===po)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(T):S=t.get(S)}return S}function g(T){let S=T.background,d=m.get(T);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},m.set(T,d));let M=T.backgroundBlurriness;if(d.texture!==S||d.version!==S.pmremVersion||d.blurriness!==M){let w=S.image;if(!(w&&(S.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;p===null&&(p=new rf(i)),d.renderTarget=p.fromTexture(S,M,d.renderTarget),d.texture!==S&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),S.addEventListener("dispose",d.onTextureDispose),d.texture=S),d.version=S.pmremVersion,d.blurriness=M}return d.renderTarget.texture}function x(T){let S=!1,d=y(T);d===null?P(a,o):d&&d.isColor&&(P(d,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(T,S){let d=y(S);d&&d.isCubeTexture?(c===void 0&&(c=new _e(new ys(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:vr(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(uv.makeRotationFromEuler(S.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($p),c.material.toneMapped=ve.getTransfer(d.colorSpace)!==Pe,(h!==d||f!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,f=d.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new _e(new yi(2,2),new be({name:"BackgroundMaterial",uniforms:vr(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ve.getTransfer(d.colorSpace)!==Pe,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||f!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,f=d.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function P(T,S){T.getRGB(th,qu(i)),e.buffers.color.setClear(th.r,th.g,th.b,S,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,P(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,P(a,o)},render:x,addToRenderList:b,dispose:E}}function dv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(A,C,I,F,O){let B=!1,k=f(A,F,I,C);r!==k&&(r=k,c(r.object)),B=m(A,F,I,O),B&&p(A,F,I,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,E(A,C,I,F),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function f(A,C,I,F){let O=F.wireframe===!0,B=n[C.id];B===void 0&&(B={},n[C.id]=B);let k=A.isInstancedMesh===!0?A.id:0,W=B[k];W===void 0&&(W={},B[k]=W);let V=W[I.id];V===void 0&&(V={},W[I.id]=V);let it=V[O];return it===void 0&&(it=u(l()),V[O]=it),it}function u(A){let C=[],I=[],F=[];for(let O=0;O<e;O++)C[O]=0,I[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:F,object:A,attributes:{},index:null}}function m(A,C,I,F){let O=r.attributes,B=C.attributes,k=0,W=I.getAttributes();for(let V in W)if(W[V].location>=0){let pt=O[V],bt=B[V];if(bt===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(bt=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(bt=A.instanceColor)),pt===void 0||pt.attribute!==bt||bt&&pt.data!==bt.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function p(A,C,I,F){let O={},B=C.attributes,k=0,W=I.getAttributes();for(let V in W)if(W[V].location>=0){let pt=B[V];pt===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(pt=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(pt=A.instanceColor));let bt={};bt.attribute=pt,pt&&pt.data&&(bt.data=pt.data),O[V]=bt,k++}r.attributes=O,r.attributesNum=k,r.index=F}function y(){let A=r.newAttributes;for(let C=0,I=A.length;C<I;C++)A[C]=0}function g(A){x(A,0)}function x(A,C){let I=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;I[A]=1,F[A]===0&&(i.enableVertexAttribArray(A),F[A]=1),O[A]!==C&&(i.vertexAttribDivisor(A,C),O[A]=C)}function b(){let A=r.newAttributes,C=r.enabledAttributes;for(let I=0,F=C.length;I<F;I++)C[I]!==A[I]&&(i.disableVertexAttribArray(I),C[I]=0)}function P(A,C,I,F,O,B,k){k===!0?i.vertexAttribIPointer(A,C,I,O,B):i.vertexAttribPointer(A,C,I,F,O,B)}function E(A,C,I,F){y();let O=F.attributes,B=I.getAttributes(),k=C.defaultAttributeValues;for(let W in B){let V=B[W];if(V.location>=0){let it=O[W];if(it===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(it=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(it=A.instanceColor)),it!==void 0){let pt=it.normalized,bt=it.itemSize,Rt=t.get(it);if(Rt===void 0)continue;let ot=Rt.buffer,Mt=Rt.type,Pt=Rt.bytesPerElement,zt=Mt===i.INT||Mt===i.UNSIGNED_INT||it.gpuType===mc;if(it.isInterleavedBufferAttribute){let St=it.data,Xt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,De=it.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Vt=0;Vt<V.locationSize;Vt++)x(V.location+Vt,St.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Vt=0;Vt<V.locationSize;Vt++)g(V.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Vt=0;Vt<V.locationSize;Vt++)P(V.location+Vt,bt/V.locationSize,Mt,pt,Xt*Pt,(De+bt/V.locationSize*Vt)*Pt,zt)}else{if(it.isInstancedBufferAttribute){for(let St=0;St<V.locationSize;St++)x(V.location+St,it.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let St=0;St<V.locationSize;St++)g(V.location+St);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let St=0;St<V.locationSize;St++)P(V.location+St,bt/V.locationSize,Mt,pt,bt*Pt,bt/V.locationSize*St*Pt,zt)}}else if(k!==void 0){let pt=k[W];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(V.location,pt);break;case 3:i.vertexAttrib3fv(V.location,pt);break;case 4:i.vertexAttrib4fv(V.location,pt);break;default:i.vertexAttrib1fv(V.location,pt)}}}}b()}function T(){w();for(let A in n){let C=n[A];for(let I in C){let F=C[I];for(let O in F){let B=F[O];for(let k in B)h(B[k].object),delete B[k];delete F[O]}}delete n[A]}}function S(A){if(n[A.id]===void 0)return;let C=n[A.id];for(let I in C){let F=C[I];for(let O in F){let B=F[O];for(let k in B)h(B[k].object),delete B[k];delete F[O]}}delete n[A.id]}function d(A){for(let C in n){let I=n[C];for(let F in I){let O=I[F];if(O[A.id]===void 0)continue;let B=O[A.id];for(let k in B)h(B[k].object),delete B[k];delete O[A.id]}}}function M(A){for(let C in n){let I=n[C],F=A.isInstancedMesh===!0?A.id:0,O=I[F];if(O!==void 0){for(let B in O){let k=O[B];for(let W in k)h(k[W].object),delete k[W];delete O[B]}delete I[F],Object.keys(I).length===0&&delete n[C]}}}function w(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function pv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function mv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Ui&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let M=d===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==ei&&d!==Zn&&!M&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:E,maxSamples:T,samples:S}}function gv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Li,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let p=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,x=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,P=b*4,E=x.clippingState||null;l.value=E,E=h(p,u,P,m);for(let T=0;T!==P;++T)E[T]=e[T];x.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,p){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let x=m+y*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<x)&&(g=new Float32Array(x));for(let P=0,E=m;P!==y;++P,E+=4)a.copy(f[P]).applyMatrix4(b,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function Mv(){return ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yp}u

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
	`)}function wv(){return ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zp}},`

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
	`)}function Sv(){return ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vv}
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
	`)}function Tv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===fo||m===po)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let y=new yr(p.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,p=m===fo||m===po,y=m===Ms||m===Ys;if(p||y){let g=e.get(u),x=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new la(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return p&&b&&b.height>0||y&&b&&l(b)?(n===null&&(n=new la(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,m){return m===fo?u.mapping=Ms:m===po&&(u.mapping=Ys),u}function l(u){let m=0,p=6;for(let y=0;y<p;y++)u[y]!==void 0&&m++;return m===p}function c(u){let m=u.target;m.removeEventListener("dispose",c);let p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Ev(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zi("WebGLRenderer: "+n+" extension not supported."),s}}}function Av(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function f(p){let y=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let b=y!==null?y.count:g.count-1,P=g.count>=65535?ta:Qr,E=new P(Math.ceil(b/3)*6,1),T=E.array;if(y!==null){let d=y.array;x=y.version;for(let M=0,w=0;M<b;M+=3){let _=d[M+0],A=d[M+1],C=d[M+2];T[w++]=_,T[w++]=A,T[w++]=A,T[w++]=C,T[w++]=C,T[w++]=_}}else{x=g.version;for(let d=0,M=0;d<b;d+=3){let w=d+0,_=d+1,A=d+2;T[M++]=w,T[M++]=_,T[M++]=_,T[M++]=A,T[M++]=A,T[M++]=w}}E.version=x;let S=r.get(p);S&&t.remove(S),r.set(p,E)}function u(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&f(p)}else f(p);return r.get(p)}function m(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Rv(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*a,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let y=0;for(let g=0;g<m;g++)y+=u[g];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Cv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pv(i,t,e){let n=new WeakMap,s=new Ie;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let w=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],P=0;m===!0&&(P=1),p===!0&&(P=2),y===!0&&(P=3);let E=o.attributes.position.count*P,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let S=new Float32Array(E*T*4*f),d=new $a(S,E,T,f);d.type=Zn,d.needsUpdate=!0;let M=P*4;for(let _=0;_<f;_++){let A=g[_],C=x[_],I=b[_],F=E*T*4*_;for(let O=0;O<A.count;O++){let B=O*M;m===!0&&(s.fromBufferAttribute(A,O),S[F+B+0]=s.x,S[F+B+1]=s.y,S[F+B+2]=s.z,S[F+B+3]=0),p===!0&&(s.fromBufferAttribute(C,O),S[F+B+4]=s.x,S[F+B+5]=s.y,S[F+B+6]=s.z,S[F+B+7]=0),y===!0&&(s.fromBufferAttribute(I,O),S[F+B+8]=s.x,S[F+B+9]=s.y,S[F+B+10]=s.z,S[F+B+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:d,size:new Kt(E,T)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let p=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Iv(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function Dv(i,t,e,n,s,r){let a=new tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new we;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));let f=new jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new _e(h,f),m=new co(-1,1,1,-1,0,1),p=null,y=null,g=!1,x,b=null,P=[],E=!1,T=performance.now();this.setSize=function(S,d){a.setSize(S,d),o!==null&&o.setSize(S,d),l!==null&&l.setSize(S,d);for(let M=0;M<P.length;M++){let w=P[M];w.setSize&&w.setSize(S,d)}},this.setEffects=function(S){P=S,E=P.length>0&&P[0].isRenderPass===!0;let d=a.width,M=a.height;P.length>0&&o===null&&(o=new tn(d,M,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new tn(d,M,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&P.some(_=>_.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new vs(d,M),r===!0&&(c.format=Qi,c.type=xr)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let _=0;_<P.length;_++){let A=P[_];A.setSize&&A.setSize(d,M),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(S,d){if(g||S.toneMapping===_i&&P.length===0)return!1;if(b=d,d!==null){let M=d.width,w=d.height;(a.width!==M||a.height!==w)&&this.setSize(M,w)}return E===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=_i,!0},this.hasRenderPass=function(){return E},this.end=function(S){S.toneMapping=x,g=!0;let d=performance.now(),M=(d-T)/1e3;T=d;let w=a,_=o;for(let A=0;A<P.length;A++){let C=P[A];C.enabled!==!1&&(C.render(S,_,w,M),C.needsSwap!==!1&&(w=_,_=_===o?l:o))}if(p!==S.outputColorSpace||y!==S.toneMapping){p=S.outputColorSpace,y=S.toneMapping,f.defines={},ve.getTransfer(p)===Pe&&(f.defines.SRGB_TRANSFER="");let A=Lv[y];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,S.setRenderTarget(b),S.render(u,m),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}function ha(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cp[s];if(r===void 0&&(r=new Float32Array(s),Cp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rh(i,t){let e=Pp[t];e===void 0&&(e=new Int32Array(t),Pp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Nv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2fv(this.addr,t),gn(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;i.uniform3fv(this.addr,t),gn(e,t)}}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4fv(this.addr,t),gn(e,t)}}function Ov(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Dp.set(n),i.uniformMatrix2fv(this.addr,!1,Dp),gn(e,n)}}function Bv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Lp.set(n),i.uniformMatrix3fv(this.addr,!1,Lp),gn(e,n)}}function zv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Ip.set(n),i.uniformMatrix4fv(this.addr,!1,Ip),gn(e,n)}}function Hv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2iv(this.addr,t),gn(e,t)}}function Gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3iv(this.addr,t),gn(e,t)}}function Wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4iv(this.addr,t),gn(e,t)}}function Xv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2uiv(this.addr,t),gn(e,t)}}function $v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3uiv(this.addr,t),gn(e,t)}}function Yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4uiv(this.addr,t),gn(e,t)}}function ah(i){return i.version===0&&(i.compareFunction=Vu,i.needsUpdate=!0),i}function Zv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ah(Kp):r=Jp,e.setTexture2D(t||r,s)}function Jv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||tm,s)}function Kv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ah(jp):r=em,e.setTextureCube(t||r,s)}function jv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qp,s)}function Qv(i){switch(i){case 5126:return Nv;case 35664:return kv;case 35665:return Uv;case 35666:return Fv;case 35674:return Ov;case 35675:return Bv;case 35676:return zv;case 5124:case 35670:return Hv;case 35667:case 35671:return Vv;case 35668:case 35672:return Gv;case 35669:case 35673:return Wv;case 5125:return Xv;case 36294:return qv;case 36295:return $v;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return jv}}function ty(i,t){i.uniform1fv(this.addr,t)}function ey(i,t){let e=ha(t,this.size,2);i.uniform2fv(this.addr,e)}function ny(i,t){let e=ha(t,this.size,3);i.uniform3fv(this.addr,e)}function iy(i,t){let e=ha(t,this.size,4);i.uniform4fv(this.addr,e)}function sy(i,t){let e=ha(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ry(i,t){let e=ha(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ay(i,t){let e=ha(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function oy(i,t){i.uniform1iv(this.addr,t)}function ly(i,t){i.uniform2iv(this.addr,t)}function cy(i,t){i.uniform3iv(this.addr,t)}function hy(i,t){i.uniform4iv(this.addr,t)}function uy(i,t){i.uniform1uiv(this.addr,t)}function fy(i,t){i.uniform2uiv(this.addr,t)}function dy(i,t){i.uniform3uiv(this.addr,t)}function py(i,t){i.uniform4uiv(this.addr,t)}function my(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ah(Kp):a=Jp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function gy(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||tm,r[a])}function xy(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ah(jp):a=em;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function vy(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Qp,r[a])}function yy(i){switch(i){case 5126:return ty;case 35664:return ey;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return ay;case 5124:case 35670:return oy;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return fy;case 36295:return dy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return xy;case 36289:case 36303:case 36311:case 36292:return vy}}function Np(i,t){i.seq.push(t),i.map[t.id]=t}function _y(i,t,e){let n=i.name,s=n.length;for(nf.lastIndex=0;;){let r=nf.exec(n),a=nf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Np(e,c===void 0?new af(o,i,t):new of(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new lf(o),Np(e,f)),e=f}}}function kp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function wy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Sy(i){ve._getMatrix(Up,ve.workingColorSpace,i);let t=`mat3( ${Up.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case Xa:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+wy(i.getShaderSource(t),o)}else return r}function Ty(i,t){let e=Sy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Ay(i,t){let e=Ey[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Ry(){ve.getLuminanceCoefficients(eh);let i=eh.x.toFixed(4),t=eh.y.toFixed(4),e=eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function Py(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Iy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function To(i){return i!==""}function Op(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function cf(i){return i.replace(Ly,Dy)}function Dy(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cf(e)}function zp(i){return i.replace(Ny,ky)}function ky(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Fy(i){return Uy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function By(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Oy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Hy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zy[i.combine]||"ENVMAP_BLENDING_NONE"}function Vy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Fy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=By(e),f=Hy(e),u=Cy(e),m=Py(r),p=s.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(To).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(To).join(`
`),g.length>0&&(g+=`
`)):(y=[Hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),g=[Hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?ae.tonemapping_pars_fragment:"",e.toneMapping!==_i?Ay("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Ty("linearToOutputTexel",e.outputColorSpace),Ry(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(To).join(`
`)),a=cf(a),a=Op(a,e),a=Bp(a,e),o=cf(o),o=Op(o,e),o=Bp(o,e),a=zp(a),o=zp(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=x+y+a,P=x+g+o,E=kp(s,s.VERTEX_SHADER,b),T=kp(s,s.FRAGMENT_SHADER,P);s.attachShader(p,E),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(_){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(E)||"",I=s.getShaderInfoLog(T)||"",F=A.trim(),O=C.trim(),B=I.trim(),k=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,E,T);else{let V=Fp(s,E,"vertex"),it=Fp(s,T,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+F+`
`+V+`
`+it)}else F!==""?Zt("WebGLProgram: Program Info Log:",F):(O===""||B==="")&&(W=!1);W&&(_.diagnostics={runnable:k,programLog:F,vertexShader:{log:O,prefix:y},fragmentShader:{log:B,prefix:g}})}s.deleteShader(E),s.deleteShader(T),d=new oa(s,p),M=Iy(s,p)}let d;this.getUniforms=function(){return d===void 0&&S(this),d};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(p,by)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=My++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=T,this}function Wy(i){return i===Zs||i===bo||i===Mo}function Xy(i,t,e,n,s,r){let a=new Ya,o=new hf,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(d){return l.add(d),d===0?"uv":`uv${d}`}function p(d,M,w,_,A,C){let I=_.fog,F=A.geometry,O=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?_.environment:null,B=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,k=t.get(d.envMap||O,B),W=u[d.type],V=n.precision;d.precision!==null&&(V=n.getMaxPrecision(d.precision),V!==d.precision&&Zt("WebGLProgram.getParameters:",d.precision,"not supported, using",V,"instead."));let it=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,pt=it!==void 0?it.length:0,bt=0;F.morphAttributes.position!==void 0&&(bt=1),F.morphAttributes.normal!==void 0&&(bt=2),F.morphAttributes.color!==void 0&&(bt=3);let Rt,ot,Mt,Pt;if(W){let Y=es[W];Rt=Y.vertexShader,ot=Y.fragmentShader}else{Rt=d.vertexShader,ot=d.fragmentShader;let Y=o.getVertexShaderStage(d),dt=o.getFragmentShaderStage(d);o.update(d,Y,dt),Mt=Y.id,Pt=dt.id}let zt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Xt=A.isInstancedMesh===!0,De=A.isBatchedMesh===!0,Vt=!!d.map,fe=!!d.matcap,Ee=!!k,ie=Ee&&k.isPMREMTexture===!0,Ne=!!d.aoMap,ge=!!d.lightMap,ke=!!d.bumpMap&&d.wireframe===!1,Yt=!!d.normalMap,Ln=!!d.displacementMap,je=!!d.emissiveMap,en=!!d.metalnessMap,rn=!!d.roughnessMap,ln=d.anisotropy>0,$=d.clearcoat>0,Tn=d.diffuseRoughness>0,Se=d.dispersion>0,Ae=d.retroreflectivity>0,wt=d.iridescence>0,Xe=d.sheen>0,Bt=d.transmission>0,Gt=ln&&!!d.anisotropyMap,L=$&&!!d.clearcoatMap,v=$&&!!d.clearcoatNormalMap,N=$&&!!d.clearcoatRoughnessMap,H=Tn&&!!d.diffuseRoughnessMap,q=wt&&!!d.iridescenceMap,nt=wt&&!!d.iridescenceThicknessMap,rt=Xe&&!!d.sheenColorMap,z=Xe&&!!d.sheenRoughnessMap,X=!!d.specularMap,ct=!!d.specularColorMap,xt=!!d.specularIntensityMap,D=Bt&&!!d.transmissionMap,J=Bt&&!!d.thicknessMap,j=!!d.gradientMap,ht=!!d.alphaMap,ft=d.alphaTest>0,vt=!!d.alphaHash,Lt=!!d.extensions,U=_i;d.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(U=i.toneMapping);let Z=ie?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,at={shaderID:W,shaderType:d.type,shaderName:d.name,vertexShader:Rt,fragmentShader:ot,defines:d.defines,customVertexShaderID:Mt,customFragmentShaderID:Pt,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:V,batching:De,batchingColor:De&&A._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&A.instanceColor!==null,instancingMorph:Xt&&A.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Vt,matcap:fe,envMap:Ee,envMapMode:Ee&&k.mapping,envMapPMREM:ie,envMapMaxLod:ie?Z.length-1:null,envMapSize:ie?Z[0].width:null,aoMap:Ne,lightMap:ge,bumpMap:ke,normalMap:Yt,displacementMap:Ln,emissiveMap:je,normalMapObjectSpace:Yt&&d.normalMapType===cp,normalMapTangentSpace:Yt&&d.normalMapType===jc,packedNormalMap:Yt&&d.normalMapType===jc&&Wy(d.normalMap.format),metalnessMap:en,roughnessMap:rn,anisotropy:ln,anisotropyMap:Gt,clearcoat:$,clearcoatMap:L,clearcoatNormalMap:v,clearcoatRoughnessMap:N,diffuseRoughness:Tn,diffuseRoughnessMap:H,dispersion:Se,retroreflection:Ae,iridescence:wt,iridescenceMap:q,iridescenceThicknessMap:nt,sheen:Xe,sheenColorMap:rt,sheenRoughnessMap:z,specularMap:X,specularColorMap:ct,specularIntensityMap:xt,transmission:Bt,transmissionMap:D,thicknessMap:J,gradientMap:j,opaque:d.transparent===!1&&d.blending===ra&&d.alphaToCoverage===!1,alphaMap:ht,alphaTest:ft,alphaHash:vt,combine:d.combine,mapUv:Vt&&m(d.map.channel),aoMapUv:Ne&&m(d.aoMap.channel),lightMapUv:ge&&m(d.lightMap.channel),bumpMapUv:ke&&m(d.bumpMap.channel),normalMapUv:Yt&&m(d.normalMap.channel),displacementMapUv:Ln&&m(d.displacementMap.channel),emissiveMapUv:je&&m(d.emissiveMap.channel),metalnessMapUv:en&&m(d.metalnessMap.channel),roughnessMapUv:rn&&m(d.roughnessMap.channel),anisotropyMapUv:Gt&&m(d.anisotropyMap.channel),clearcoatMapUv:L&&m(d.clearcoatMap.channel),clearcoatNormalMapUv:v&&m(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&m(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:H&&m(d.diffuseRoughnessMap.channel),iridescenceMapUv:q&&m(d.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&m(d.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&m(d.sheenColorMap.channel),sheenRoughnessMapUv:z&&m(d.sheenRoughnessMap.channel),specularMapUv:X&&m(d.specularMap.channel),specularColorMapUv:ct&&m(d.specularColorMap.channel),specularIntensityMapUv:xt&&m(d.specularIntensityMap.channel),transmissionMapUv:D&&m(d.transmissionMap.channel),thicknessMapUv:J&&m(d.thicknessMap.channel),alphaMapUv:ht&&m(d.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Yt||ln),vertexNormals:!!F.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!F.attributes.uv&&(Vt||ht),fog:!!I,useFog:d.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||F.attributes.normal===void 0&&Yt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:St,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:bt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Y=>Y.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:U,decodeVideoTexture:Vt&&d.map.isVideoTexture===!0&&ve.getTransfer(d.map.colorSpace)===Pe,decodeVideoTextureEmissive:je&&d.emissiveMap.isVideoTexture===!0&&ve.getTransfer(d.emissiveMap.colorSpace)===Pe,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===pn,flipSided:d.side===_n,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Lt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&d.extensions.multiDraw===!0||De)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function y(d){let M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(let w in d.defines)M.push(w),M.push(d.defines[w]);return d.isRawShaderMaterial===!1&&(g(M,d),x(M,d)),M.push(d.customProgramCacheKey),M.join()}function g(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function x(d,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function b(d){let M=u[d.type],w;if(M){let _=es[M];w=Mp.clone(_.uniforms)}else w=d.uniforms;return w}function P(d,M){let w=h.get(M);return w!==void 0?++w.usedTimes:(w=new Vy(i,M,d,s),c.push(w),h.set(M,w)),w}function E(d){if(--d.usedTimes===0){let M=c.indexOf(d);c[M]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function T(d){o.remove(d)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:b,acquireProgram:P,releaseProgram:E,releaseShaderCache:T,programs:c,dispose:S}}function qy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $y(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Vp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,p,y,g,x){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:m,material:p,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:x},i[t]=b):(b.id=u.id,b.object=u,b.geometry=m,b.material=p,b.materialVariant=a(u),b.groupOrder=y,b.renderOrder=u.renderOrder,b.z=g,b.group=x),t++,b}function l(u,m,p,y,g,x,b){b.reversedDepth===!0&&(g=-g);let P=o(u,m,p,y,g,x);p.transmission>0?n.push(P):p.transparent===!0?s.push(P):e.push(P)}function c(u,m,p,y,g,x){let b=o(u,m,p,y,g,x);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,m){e.length>1&&e.sort(u||$y),n.length>1&&n.sort(m||Vp),s.length>1&&s.sort(m||Vp)}function f(){for(let u=t,m=i.length;u<m;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Yy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Gp,i.set(n,[a])):s>=r.length?(a=new Gp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new kt};break;case"SpotLight":e={position:new K,direction:new K,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function Jy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function jy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qy(i){let t=new Zy,e=Jy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new K,r=new jt,a=new jt;function o(c){let h=0,f=0,u=0,m=0,p=0,y=0,g=0,x=0,b=0,P=0,E=0,T=0,S=0,d=0,M=0,w=0;c.sort(jy);for(let A=0,C=c.length;A<C;A++){let I=c[A],F=I.color,O=I.intensity,B=I.distance,k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Zs?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*O,f+=F.g*O,u+=F.b*O;else if(I.isSunLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,it=e.get(I);it.shadowIntensity=V.intensity,it.shadowBias=V.bias,it.shadowNormalBias=V.normalBias,it.shadowRadius=V.radius,it.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=it,n.sunShadowMap[p]=k;let pt=V.getViewportCount();for(let bt=0;bt<pt;bt++)n.sunShadowMatrix[y+bt]=V.getMatrix(bt),n.sunShadowCascade[y+bt]=V._cascadeData[bt];y+=pt,p++}n.sun[m]=W,m++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,it=e.get(I);it.shadowIntensity=V.intensity,it.shadowBias=V.bias,it.shadowNormalBias=V.normalBias,it.shadowRadius=V.radius,it.shadowMapSize=V.mapSize,n.directionalShadow[g]=it,n.directionalShadowMap[g]=k,n.directionalShadowMatrix[g]=I.shadow.matrix,T++}n.directional[g]=W,g++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(F).multiplyScalar(O),W.distance=B,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[b]=W;let V=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,V.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[b]=V.matrix,I.castShadow){let it=e.get(I);it.shadowIntensity=V.intensity,it.shadowBias=V.bias,it.shadowNormalBias=V.normalBias,it.shadowRadius=V.radius,it.shadowMapSize=V.mapSize,n.spotShadow[b]=it,n.spotShadowMap[b]=k,d++}b++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(F).multiplyScalar(O),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[P]=W,P++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let V=I.shadow,it=e.get(I);it.shadowIntensity=V.intensity,it.shadowBias=V.bias,it.shadowNormalBias=V.normalBias,it.shadowRadius=V.radius,it.shadowMapSize=V.mapSize,it.shadowCameraNear=V.camera.near,it.shadowCameraFar=V.camera.far,n.pointShadow[x]=it,n.pointShadowMap[x]=k,n.pointShadowMatrix[x]=I.shadow.matrix,S++}n.point[x]=W,x++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(O),W.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[E]=W,E++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let _=n.hash;(_.sunLength!==m||_.directionalLength!==g||_.pointLength!==x||_.spotLength!==b||_.rectAreaLength!==P||_.hemiLength!==E||_.numSunShadows!==p||_.numDirectionalShadows!==T||_.numPointShadows!==S||_.numSpotShadows!==d||_.numSpotMaps!==M)&&(n.sun.length=m,n.directional.length=g,n.spot.length=b,n.rectArea.length=P,n.point.length=x,n.hemi.length=E,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,_.sunLength=m,_.directionalLength=g,_.pointLength=x,_.spotLength=b,_.rectAreaLength=P,_.hemiLength=E,_.numSunShadows=p,_.numDirectionalShadows=T,_.numPointShadows=S,_.numSpotShadows=d,_.numSpotMaps=M,n.version=Ky++)}function l(c,h){let f=0,u=0,m=0,p=0,y=0,g=0,x=h.matrixWorldInverse;for(let b=0,P=c.length;b<P;b++){let E=c[b];if(E.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(x),f++}else if(E.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),u++}else if(E.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),p++}else if(E.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(E.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){let T=n.point[m];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(x),m++}else if(E.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function Wp(i){let t=new Qy(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function t_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Wp(i),t.set(s,[o])):r>=a.length?(o=new Wp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function r_(i,t,e){let n=new zs,s=new Kt,r=new Kt,a=new Ie,o=new Ql,l=new tc,c={},h=e.maxTextureSize,f={[qs]:_n,[_n]:qs,[pn]:pn},u=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:e_,fragmentShader:n_}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let p=new we;p.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new _e(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uo;let x=this.type;this.render=function(S,d,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===zd&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=uo);let w=i.getRenderTarget(),_=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),C=i.state;C.setBlending(mr),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=x!==this.type;I&&d.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(O=>O.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,O=S.length;F<O;F++){let B=S[F],k=B.shadow;if(k===void 0){Zt("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let W=k.getFrameExtents();s.multiply(W),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,k.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===sa){if(B.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new tn(s.x,s.y,{format:Zs,type:Jn,minFilter:$n,magFilter:$n,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new vs(s.x,s.y,Zn),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=Ji,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ye,k.map.depthTexture.magFilter=Ye}else B.isPointLight?(k.map=new yr(s.x),k.map.depthTexture=new to(s.x,ki)):(k.map=new tn(s.x,s.y),k.map.depthTexture=new vs(s.x,s.y,ki)),k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=Ji,this.type===uo?(k.map.depthTexture.compareFunction=V?Hu:zu,k.map.depthTexture.minFilter=$n,k.map.depthTexture.magFilter=$n):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ye,k.map.depthTexture.magFilter=Ye);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let it=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();B.isPointLight!==!0&&k.updateMatrices(B,M);let pt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let bt=0;bt<it;bt++){let Rt=k.getCamera(bt);if(B.isPointLight){let ot=k.camera,Mt=k.matrix,Pt=B.distance||ot.far;Pt!==ot.far&&(ot.far=Pt,ot.updateProjectionMatrix()),So.setFromMatrixPosition(B.matrixWorld),ot.position.copy(So),sf.copy(ot.position),sf.add(i_[bt]),ot.up.copy(s_[bt]),ot.lookAt(sf),ot.updateMatrixWorld(),Mt.makeTranslation(-So.x,-So.y,-So.z),Xp.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Xp,ot.coordinateSystem,ot.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(k.map),i.clear());let ot=k.getViewport(bt);a.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),C.viewport(a)}n=k.getFrustum(bt),E(d,M,Rt,B,pt,this.type)}k.isPointLightShadow!==!0&&this.type===sa&&b(k,M),k.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(w,_,A)};function b(S,d){let M=t.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new tn(s.x,s.y,{format:Zs,type:Jn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(d,null,M,u,y,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(d,null,M,m,y,null)}function P(S,d,M,w){let _=null,A=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)_=A;else if(_=M.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let C=_.uuid,I=d.uuid,F=c[C];F===void 0&&(F={},c[C]=F);let O=F[I];O===void 0&&(O=_.clone(),F[I]=O,d.addEventListener("dispose",T)),_=O}if(_.visible=d.visible,_.wireframe=d.wireframe,w===sa?_.side=d.shadowSide!==null?d.shadowSide:d.side:_.side=d.shadowSide!==null?d.shadowSide:f[d.side],_.alphaMap=d.alphaMap,_.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,_.map=d.map,_.clipShadows=d.clipShadows,_.clippingPlanes=d.clippingPlanes,_.clipIntersection=d.clipIntersection,_.displacementMap=d.displacementMap,_.displacementScale=d.displacementScale,_.displacementBias=d.displacementBias,_.wireframeLinewidth=d.wireframeLinewidth,_.linewidth=d.linewidth,M.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let C=i.properties.get(_);C.light=M}return _}function E(S,d,M,w,_,A){if(S.visible===!1)return;if(S.layers.test(_)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===sa)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let F=t.update(S),O=S.material;if(Array.isArray(O)){let B=F.groups;for(let k=0,W=B.length;k<W;k++){let V=B[k],it=O[V.materialIndex];if(it&&it.visible){let pt=P(S,it,w,A);S.onBeforeShadow(i,S,d,M,F,pt,V),i.renderBufferDirect(M,null,F,pt,S,V),S.onAfterShadow(i,S,d,M,F,pt,V)}}}else if(O.visible){let B=P(S,O,w,A);S.onBeforeShadow(i,S,d,M,F,B,null),i.renderBufferDirect(M,null,F,B,S,null),S.onAfterShadow(i,S,d,M,F,B,null)}}let I=S.children;for(let F=0,O=I.length;F<O;F++)E(I[F],d,M,w,_,A)}function T(S){S.target.removeEventListener("dispose",T);for(let M in c){let w=c[M],_=S.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}function a_(i,t){function e(){let D=!1,J=new Ie,j=null,ht=new Ie(0,0,0,0);return{setMask:function(ft){j!==ft&&!D&&(i.colorMask(ft,ft,ft,ft),j=ft)},setLocked:function(ft){D=ft},setClear:function(ft,vt,Lt,U,Z){Z===!0&&(ft*=U,vt*=U,Lt*=U),J.set(ft,vt,Lt,U),ht.equals(J)===!1&&(i.clearColor(ft,vt,Lt,U),ht.copy(J))},reset:function(){D=!1,j=null,ht.set(-1,0,0,0)}}}function n(){let D=!1,J=!1,j=null,ht=null,ft=null;return{setReversed:function(vt){if(J!==vt){let Lt=t.get("EXT_clip_control");vt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),J=vt;let U=ft;ft=null,this.setClear(U)}},getReversed:function(){return J},setTest:function(vt){vt?St(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(vt){j!==vt&&!D&&(i.depthMask(vt),j=vt)},setFunc:function(vt){if(J&&(vt=_p[vt]),ht!==vt){switch(vt){case Dl:i.depthFunc(i.NEVER);break;case Nl:i.depthFunc(i.ALWAYS);break;case kl:i.depthFunc(i.LESS);break;case Yr:i.depthFunc(i.LEQUAL);break;case Ul:i.depthFunc(i.EQUAL);break;case Fl:i.depthFunc(i.GEQUAL);break;case Ol:i.depthFunc(i.GREATER);break;case Bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=vt}},setLocked:function(vt){D=vt},setClear:function(vt){ft!==vt&&(ft=vt,J&&(vt=1-vt),i.clearDepth(vt))},reset:function(){D=!1,j=null,ht=null,ft=null,J=!1}}}function s(){let D=!1,J=null,j=null,ht=null,ft=null,vt=null,Lt=null,U=null,Z=null;return{setTest:function(at){D||(at?St(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(at){J!==at&&!D&&(i.stencilMask(at),J=at)},setFunc:function(at,Y,dt){(j!==at||ht!==Y||ft!==dt)&&(i.stencilFunc(at,Y,dt),j=at,ht=Y,ft=dt)},setOp:function(at,Y,dt){(vt!==at||Lt!==Y||U!==dt)&&(i.stencilOp(at,Y,dt),vt=at,Lt=Y,U=dt)},setLocked:function(at){D=at},setClear:function(at){Z!==at&&(i.clearStencil(at),Z=at)},reset:function(){D=!1,J=null,j=null,ht=null,ft=null,vt=null,Lt=null,U=null,Z=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},m=new WeakMap,p=[],y=null,g=!1,x=null,b=null,P=null,E=null,T=null,S=null,d=null,M=new kt(0,0,0),w=0,_=!1,A=null,C=null,I=null,F=null,O=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,W=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=W>=2);let it=null,pt={},bt=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),ot=new Ie().fromArray(bt),Mt=new Ie().fromArray(Rt);function Pt(D,J,j,ht){let ft=new Uint8Array(4),vt=i.createTexture();i.bindTexture(D,vt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<j;Lt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(J+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return vt}let zt={};zt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(i.DEPTH_TEST),a.setFunc(Yr),Yt(!1),Ln(bu),St(i.CULL_FACE),ge(mr);function St(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Xt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function De(D,J){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===J&&u[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),u[i.DRAW_FRAMEBUFFER]=J,u[i.READ_FRAMEBUFFER]=J,!0):u[D]===J?!1:(i.bindFramebuffer(D,J),u[D]=J,!0)}function Vt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function fe(D,J){let j=p,ht=!1;if(D){j=m.get(J),j===void 0&&(j=[],m.set(J,j));let ft=D.textures;if(j.length!==ft.length||j[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Lt=ft.length;vt<Lt;vt++)j[vt]=i.COLOR_ATTACHMENT0+vt;j.length=ft.length,ht=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,ht=!0);ht&&i.drawBuffers(j)}function Ee(D){return y!==D?(i.useProgram(D),y=D,!0):!1}let ie={[gr]:i.FUNC_ADD,[Vd]:i.FUNC_SUBTRACT,[Gd]:i.FUNC_REVERSE_SUBTRACT};ie[Wd]=i.MIN,ie[Xd]=i.MAX;let Ne={[qd]:i.ZERO,[$d]:i.ONE,[Yd]:i.SRC_COLOR,[Su]:i.SRC_ALPHA,[tp]:i.SRC_ALPHA_SATURATE,[jd]:i.DST_COLOR,[Jd]:i.DST_ALPHA,[Zd]:i.ONE_MINUS_SRC_COLOR,[Tu]:i.ONE_MINUS_SRC_ALPHA,[Qd]:i.ONE_MINUS_DST_COLOR,[Kd]:i.ONE_MINUS_DST_ALPHA,[ep]:i.CONSTANT_COLOR,[np]:i.ONE_MINUS_CONSTANT_COLOR,[ip]:i.CONSTANT_ALPHA,[sp]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(D,J,j,ht,ft,vt,Lt,U,Z,at){if(D===mr){g===!0&&(Xt(i.BLEND),g=!1);return}if(g===!1&&(St(i.BLEND),g=!0),D!==Hd){if(D!==x||at!==_){if((b!==gr||T!==gr)&&(i.blendEquation(i.FUNC_ADD),b=gr,T=gr),at)switch(D){case ra:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $s:i.blendFunc(i.ONE,i.ONE);break;case Mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",D);break}else switch(D){case ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mu:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wu:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",D);break}P=null,E=null,S=null,d=null,M.set(0,0,0),w=0,x=D,_=at}return}ft=ft||J,vt=vt||j,Lt=Lt||ht,(J!==b||ft!==T)&&(i.blendEquationSeparate(ie[J],ie[ft]),b=J,T=ft),(j!==P||ht!==E||vt!==S||Lt!==d)&&(i.blendFuncSeparate(Ne[j],Ne[ht],Ne[vt],Ne[Lt]),P=j,E=ht,S=vt,d=Lt),(U.equals(M)===!1||Z!==w)&&(i.blendColor(U.r,U.g,U.b,Z),M.copy(U),w=Z),x=D,_=!1}function ke(D,J){D.side===pn?Xt(i.CULL_FACE):St(i.CULL_FACE);let j=D.side===_n;J&&(j=!j),Yt(j),D.blending===ra&&D.transparent===!1?ge(mr):ge(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ht=D.stencilWrite;o.setTest(ht),ht&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),en(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(D){A!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),A=D)}function Ln(D){D!==Od?(St(i.CULL_FACE),D!==C&&(D===bu?i.cullFace(i.BACK):D===Bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),C=D}function je(D){D!==I&&(k&&i.lineWidth(D),I=D)}function en(D,J,j){D?(St(i.POLYGON_OFFSET_FILL),(F!==J||O!==j)&&(F=J,O=j,a.getReversed()&&(J=-J,j=-j),i.polygonOffset(J,j))):Xt(i.POLYGON_OFFSET_FILL)}function rn(D){D?St(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function ln(D){D===void 0&&(D=i.TEXTURE0+B-1),it!==D&&(i.activeTexture(D),it=D)}function $(D,J,j){j===void 0&&(it===null?j=i.TEXTURE0+B-1:j=it);let ht=pt[j];ht===void 0&&(ht={type:void 0,texture:void 0},pt[j]=ht),(ht.type!==D||ht.texture!==J)&&(it!==j&&(i.activeTexture(j),it=j),i.bindTexture(D,J||zt[D]),ht.type=D,ht.texture=J)}function Tn(){let D=pt[it];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Se(){try{i.compressedTexImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Ae(){try{i.compressedTexImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function wt(){try{i.texSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Xe(){try{i.texSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function L(){try{i.texStorage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function v(){try{i.texStorage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function N(){try{i.texImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function H(){try{i.texImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function q(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function nt(D,J){f[D]!==J&&(i.pixelStorei(D,J),f[D]=J)}function rt(D){ot.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ot.copy(D))}function z(D){Mt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Mt.copy(D))}function X(D,J){let j=c.get(J);j===void 0&&(j=new WeakMap,c.set(J,j));let ht=j.get(D);ht===void 0&&(ht=i.getUniformBlockIndex(J,D.name),i.uniformBlockBinding(J,ht,ht),j.set(D,ht))}function ct(D,J,j){let ft=c.get(J).get(D);l[ft]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,j),l[ft]=j)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},it=null,pt={},u={},l={},m=new WeakMap,p=[],y=null,g=!1,x=null,b=null,P=null,E=null,T=null,S=null,d=null,M=new kt(0,0,0),w=0,_=!1,A=null,C=null,I=null,F=null,O=null,ot.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Xt,bindFramebuffer:De,getBoundFramebuffer:Vt,drawBuffers:fe,useProgram:Ee,setBlending:ge,setMaterial:ke,setFlipSided:Yt,setCullFace:Ln,setLineWidth:je,setPolygonOffset:en,setScissorTest:rn,activeTexture:ln,bindTexture:$,unbindTexture:Tn,compressedTexImage2D:Se,compressedTexImage3D:Ae,texImage2D:N,texImage3D:H,pixelStorei:nt,getParameter:q,updateUBOMapping:X,uniformBlockBinding:ct,texStorage2D:L,texStorage3D:v,texSubImage2D:wt,texSubImage3D:Xe,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Gt,scissor:rt,viewport:z,reset:xt}}function o_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,f=new Set,u,m=new WeakMap,p=new Set,y=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,v){return g?new OffscreenCanvas(L,v):qa("canvas")}function b(L,v,N){let H=1,q=Gt(L);if((q.width>N||q.height>N)&&(H=N/Math.max(q.width,q.height)),H<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let nt=Math.floor(H*q.width),rt=Math.floor(H*q.height);u===void 0&&(u=x(nt,rt));let z=v?x(nt,rt):u;return z.width=nt,z.height=rt,z.getContext("2d").drawImage(L,0,0,nt,rt),Zt("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+nt+"x"+rt+")."),z}else return"data"in L&&Zt("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),L;return L}function P(L){return L.type===Zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function E(L){i.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,v,N,H,q,nt=!1){if(L!==null){if(i[L]!==void 0)return i[L];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let rt;H&&(rt=t.get("EXT_texture_norm16"),rt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=v;if(v===i.RED&&(N===i.FLOAT&&(z=i.R32F),N===i.HALF_FLOAT&&(z=i.R16F),N===i.UNSIGNED_BYTE&&(z=i.R8),N===i.UNSIGNED_SHORT&&rt&&(z=rt.R16_EXT),N===i.SHORT&&rt&&(z=rt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(z=i.R8UI),N===i.UNSIGNED_SHORT&&(z=i.R16UI),N===i.UNSIGNED_INT&&(z=i.R32UI),N===i.BYTE&&(z=i.R8I),N===i.SHORT&&(z=i.R16I),N===i.INT&&(z=i.R32I)),v===i.RG&&(N===i.FLOAT&&(z=i.RG32F),N===i.HALF_FLOAT&&(z=i.RG16F),N===i.UNSIGNED_BYTE&&(z=i.RG8),N===i.UNSIGNED_SHORT&&rt&&(z=rt.RG16_EXT),N===i.SHORT&&rt&&(z=rt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(z=i.RG8UI),N===i.UNSIGNED_SHORT&&(z=i.RG16UI),N===i.UNSIGNED_INT&&(z=i.RG32UI),N===i.BYTE&&(z=i.RG8I),N===i.SHORT&&(z=i.RG16I),N===i.INT&&(z=i.RG32I)),v===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(z=i.RGB8UI),N===i.UNSIGNED_SHORT&&(z=i.RGB16UI),N===i.UNSIGNED_INT&&(z=i.RGB32UI),N===i.BYTE&&(z=i.RGB8I),N===i.SHORT&&(z=i.RGB16I),N===i.INT&&(z=i.RGB32I)),v===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),N===i.UNSIGNED_INT&&(z=i.RGBA32UI),N===i.BYTE&&(z=i.RGBA8I),N===i.SHORT&&(z=i.RGBA16I),N===i.INT&&(z=i.RGBA32I)),v===i.RGB&&(N===i.UNSIGNED_SHORT&&rt&&(z=rt.RGB16_EXT),N===i.SHORT&&rt&&(z=rt.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(z=i.R11F_G11F_B10F)),v===i.RGBA){let X=nt?Xa:ve.getTransfer(q);N===i.FLOAT&&(z=i.RGBA32F),N===i.HALF_FLOAT&&(z=i.RGBA16F),N===i.UNSIGNED_BYTE&&(z=X===Pe?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&rt&&(z=rt.RGBA16_EXT),N===i.SHORT&&rt&&(z=rt.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function d(L,v){let N;return L?v===null||v===ki||v===xr?N=i.DEPTH24_STENCIL8:v===Zn?N=i.DEPTH32F_STENCIL8:v===aa&&(N=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ki||v===xr?N=i.DEPTH_COMPONENT24:v===Zn?N=i.DEPTH_COMPONENT32F:v===aa&&(N=i.DEPTH_COMPONENT16),N}function M(L,v){return P(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ye&&L.minFilter!==$n?Math.log2(Math.max(v.width,v.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?v.mipmaps.length:1}function w(L){let v=new WeakRef(L);n.get(L).__ref=v,p.add(v),y.register(L,v,v)}function _(L){let v=n.get(L).__ref;v!==void 0&&(p.delete(v),y.unregister(v))}function A(L){I(L.target)}function C(L){F(L.target)}function I(L){L.removeEventListener("dispose",A),_(L),B(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function F(L){L.removeEventListener("dispose",C),_(L),W(L)}function O(){for(let L of p){let v=L.deref();v!==void 0&&(v.isRenderTarget===!0?F(v):I(v))}p.clear(),f.clear()}function B(L){let v=n.get(L);if(v.__webglInit===void 0)return;let N=L.source,H=m.get(N);if(H){let q=H[v.__cacheKey];q.usedTimes--,q.usedTimes===0&&k(L),Object.keys(H).length===0&&m.delete(N)}n.remove(L)}function k(L){let v=n.get(L);i.deleteTexture(v.__webglTexture);let N=L.source,H=m.get(N);delete H[v.__cacheKey],a.memory.textures--}function W(L){let v=n.get(L);v.__depthDisposeCallback&&v.__depthDisposeCallback();let N=L.depthTexture;if(N&&N.renderTarget===L&&I(N),L.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(v.__webglFramebuffer[q]))for(let nt=0;nt<v.__webglFramebuffer[q].length;nt++)i.deleteFramebuffer(v.__webglFramebuffer[q][nt]);else i.deleteFramebuffer(v.__webglFramebuffer[q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[q])}else{if(Array.isArray(v.__webglFramebuffer))for(let q=0;q<v.__webglFramebuffer.length;q++)i.deleteFramebuffer(v.__webglFramebuffer[q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let q=0;q<v.__webglColorRenderbuffer.length;q++)v.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let H=L.textures;for(let q=0,nt=H.length;q<nt;q++){let rt=n.get(H[q]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),a.memory.textures--),n.remove(H[q])}n.remove(L)}let V=0;function it(){V=0}function pt(){return V}function bt(L){V=L}function Rt(){let L=V;return L>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,L}function ot(L){let v=[];return v.push(L.wrapS),v.push(L.wrapT),v.push(L.wrapR||0),v.push(L.magFilter),v.push(L.minFilter),v.push(L.anisotropy),v.push(L.internalFormat),v.push(L.format),v.push(L.type),v.push(L.generateMipmaps),v.push(L.mipmapsAutoUpdate),v.push(L.premultiplyAlpha),v.push(L.flipY),v.push(L.unpackAlignment),v.push(L.colorSpace),v.join()}function Mt(L,v){let N=n.get(L);if(L.isVideoTexture&&Xe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&N.__version!==L.version){let H=L.image;if(H===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(N,L,v);return}}else L.isExternalTexture&&(N.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+v)}function Pt(L,v){let N=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&N.__version!==L.version){ge(N,L,v);return}else L.isExternalTexture&&(N.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+v)}function zt(L,v){let N=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&N.__version!==L.version){ge(N,L,v);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+v)}function St(L,v){let N=n.get(L);if(L.version>0&&N.__version!==L.version){ke(N,L,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+v)}let Xt={[Os]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[zl]:i.MIRRORED_REPEAT},De={[Ye]:i.NEAREST,[pc]:i.NEAREST_MIPMAP_NEAREST,[ku]:i.NEAREST_MIPMAP_LINEAR,[$n]:i.LINEAR,[op]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Vt={[up]:i.NEVER,[Vu]:i.ALWAYS,[fp]:i.LESS,[zu]:i.LEQUAL,[dp]:i.EQUAL,[Hu]:i.GEQUAL,[pp]:i.GREATER,[mp]:i.NOTEQUAL};function fe(L,v){let N=v.magFilter,H=v.minFilter;if(v.type===Zn&&v.format!==Ji&&v.format!==Qi&&t.has("OES_texture_float_linear")===!1&&((N!==Ye||H!==Ye&&H!==pc)&&Zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=Ye,H=H!==Ye&&H!==$n&&v.mipmaps.length>0?pc:Ye),i.texParameteri(L,i.TEXTURE_WRAP_S,Xt[v.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Xt[v.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Xt[v.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,De[N]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,De[H]),v.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Vt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ye||v.minFilter!==ku&&v.minFilter!==bi||v.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ee(L,v){let N=!1;L.__webglInit===void 0&&(L.__webglInit=!0,v.addEventListener("dispose",A),w(v));let H=v.source,q=m.get(H);q===void 0&&(q={},m.set(H,q));let nt=ot(v);if(nt!==L.__cacheKey){q[nt]===void 0&&(q[nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),q[nt].usedTimes++;let rt=q[L.__cacheKey];rt!==void 0&&(q[L.__cacheKey].usedTimes--,rt.usedTimes===0&&k(v)),L.__cacheKey=nt,L.__webglTexture=q[nt].texture}return N}function ie(L,v,N){return Math.floor(Math.floor(L/N)/v)}function Ne(L,v,N,H){let nt=L.updateRanges;if(nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,N,H,v.data);else{nt.sort((xt,D)=>xt.start-D.start);let rt=0;for(let xt=1;xt<nt.length;xt++){let D=nt[rt],J=nt[xt],j=D.start+D.count,ht=ie(J.start,v.width,4),ft=ie(D.start,v.width,4);J.start<=j+1&&ht===ft&&ie(J.start+J.count-1,v.width,4)===ht?D.count=Math.max(D.count,J.start+J.count-D.start):(++rt,nt[rt]=J)}nt.length=rt+1;let z=e.getParameter(i.UNPACK_ROW_LENGTH),X=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let xt=0,D=nt.length;xt<D;xt++){let J=nt[xt],j=Math.floor(J.start/4),ht=Math.ceil(J.count/4),ft=j%v.width,vt=Math.floor(j/v.width),Lt=ht,U=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,ft,vt,Lt,U,N,H,v.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,X),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function ge(L,v,N){let H=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(H=i.TEXTURE_3D);let q=Ee(L,v),nt=v.source;e.bindTexture(H,L.__webglTexture,i.TEXTURE0+N);let rt=n.get(nt);if(nt.version!==rt.__version||q===!0){if(e.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let U=ve.getPrimaries(ve.workingColorSpace),Z=v.colorSpace===Fi?null:ve.getPrimaries(v.colorSpace),at=v.colorSpace===Fi||U===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let X=b(v.image,!1,s.maxTextureSize);X=Bt(v,X);let ct=r.convert(v.format,v.colorSpace),xt=r.convert(v.type),D=S(v.internalFormat,ct,xt,v.normalized,v.colorSpace,v.isVideoTexture);fe(H,v);let J,j=v.mipmaps,ht=v.isVideoTexture!==!0,ft=rt.__version===void 0||q===!0,vt=nt.dataReady,Lt=M(v,X);if(v.isDepthTexture)D=d(v.format===Qi,v.type),ft&&(ht?e.texStorage2D(i.TEXTURE_2D,1,D,X.width,X.height):e.texImage2D(i.TEXTURE_2D,0,D,X.width,X.height,0,ct,xt,null));else if(v.isDataTexture)if(j.length>0){ht&&ft&&e.texStorage2D(i.TEXTURE_2D,Lt,D,j[0].width,j[0].height);for(let U=0,Z=j.length;U<Z;U++)J=j[U],ht?vt&&e.texSubImage2D(i.TEXTURE_2D,U,0,0,J.width,J.height,ct,xt,J.data):e.texImage2D(i.TEXTURE_2D,U,D,J.width,J.height,0,ct,xt,J.data);v.generateMipmaps=!1}else ht?(ft&&e.texStorage2D(i.TEXTURE_2D,Lt,D,X.width,X.height),vt&&Ne(v,X,ct,xt)):e.texImage2D(i.TEXTURE_2D,0,D,X.width,X.height,0,ct,xt,X.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ht&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,D,j[0].width,j[0].height,X.depth);for(let U=0,Z=j.length;U<Z;U++)if(J=j[U],v.format!==Ui)if(ct!==null)if(ht){if(vt)if(v.layerUpdates.size>0){let at=Zu(J.width,J.height,v.format,v.type);for(let Y of v.layerUpdates){let dt=J.data.subarray(Y*at/J.data.BYTES_PER_ELEMENT,(Y+1)*at/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,Y,J.width,J.height,1,ct,dt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,J.width,J.height,X.depth,ct,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,U,D,J.width,J.height,X.depth,0,J.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,J.width,J.height,X.depth,ct,xt,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,U,D,J.width,J.height,X.depth,0,ct,xt,J.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ht&&ft&&e.texStorage2D(i.TEXTURE_2D,Lt,D,j[0].width,j[0].height);for(let U=0,Z=j.length;U<Z;U++)J=j[U],v.format!==Ui?ct!==null?ht?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,U,0,0,J.width,J.height,ct,J.data):e.compressedTexImage2D(i.TEXTURE_2D,U,D,J.width,J.height,0,J.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?vt&&e.texSubImage2D(i.TEXTURE_2D,U,0,0,J.width,J.height,ct,xt,J.data):e.texImage2D(i.TEXTURE_2D,U,D,J.width,J.height,0,ct,xt,J.data)}else if(v.isDataArrayTexture)if(ht){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,D,X.width,X.height,X.depth),vt)if(v.layerUpdates.size>0){let U=Zu(X.width,X.height,v.format,v.type);for(let Z of v.layerUpdates){let at=X.data.subarray(Z*U/X.data.BYTES_PER_ELEMENT,(Z+1)*U/X.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,X.width,X.height,1,ct,xt,at)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,ct,xt,X.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,X.width,X.height,X.depth,0,ct,xt,X.data);else if(v.isData3DTexture)ht?(ft&&e.texStorage3D(i.TEXTURE_3D,Lt,D,X.width,X.height,X.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,ct,xt,X.data)):e.texImage3D(i.TEXTURE_3D,0,D,X.width,X.height,X.depth,0,ct,xt,X.data);else if(v.isFramebufferTexture){if(ft)if(ht)e.texStorage2D(i.TEXTURE_2D,Lt,D,X.width,X.height);else{let U=X.width,Z=X.height;for(let at=0;at<Lt;at++)e.texImage2D(i.TEXTURE_2D,at,D,U,Z,0,ct,xt,null),U>>=1,Z>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let U=i.canvas;if(U.getAttribute("content")!=="drawable"&&U.setAttribute("content","drawable"),X.hasAttribute("drawable")||X.setAttribute("drawable",""),X.parentNode!==U){U.appendChild(X),f.add(v),U.onpaint=dt=>{let ut=dt.changedElements;for(let Dt of f)ut.includes(Dt.image)&&(Dt.needsUpdate=!0)},U.requestPaint();return}let Z;try{Z=U.getElementImageDefaultSize(X)}catch(dt){if(dt.name!=="InvalidStateError")throw dt;U.requestPaint();return}let at=Math.ceil(Z.width),Y=Math.ceil(Z.height);if(at===0||Y===0)return;(ft||L.__width!==at||L.__height!==Y)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,at,Y,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=at,L.__height=Y),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,X,{width:at,height:Y}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(j.length>0){if(ht&&ft){let U=Gt(j[0]);e.texStorage2D(i.TEXTURE_2D,Lt,D,U.width,U.height)}for(let U=0,Z=j.length;U<Z;U++)J=j[U],ht?vt&&e.texSubImage2D(i.TEXTURE_2D,U,0,0,ct,xt,J):e.texImage2D(i.TEXTURE_2D,U,D,ct,xt,J);v.generateMipmaps=!1}else if(ht){if(ft){let U=Gt(X);e.texStorage2D(i.TEXTURE_2D,Lt,D,U.width,U.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,xt,X)}else e.texImage2D(i.TEXTURE_2D,0,D,ct,xt,X);P(v)&&v.mipmapsAutoUpdate===!0&&E(H),rt.__version=nt.version,v.onUpdate&&v.onUpdate(v)}L.__version=v.version}function ke(L,v,N){if(v.image.length!==6)return;let H=Ee(L,v),q=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+N);let nt=n.get(q);if(q.version!==nt.__version||H===!0){e.activeTexture(i.TEXTURE0+N);let rt=ve.getPrimaries(ve.workingColorSpace),z=v.colorSpace===Fi?null:ve.getPrimaries(v.colorSpace),X=v.colorSpace===Fi||rt===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let ct=v.isCompressedTexture||v.image[0].isCompressedTexture,xt=v.image[0]&&v.image[0].isDataTexture,D=[];for(let Y=0;Y<6;Y++)!ct&&!xt?D[Y]=b(v.image[Y],!0,s.maxCubemapSize):D[Y]=xt?v.image[Y].image:v.image[Y],D[Y]=Bt(v,D[Y]);let J=D[0],j=r.convert(v.format,v.colorSpace),ht=r.convert(v.type),ft=S(v.internalFormat,j,ht,v.normalized,v.colorSpace),vt=v.isVideoTexture!==!0,Lt=nt.__version===void 0||H===!0,U=q.dataReady,Z=M(v,J);fe(i.TEXTURE_CUBE_MAP,v);let at;if(v.isDepthTexture){if(ft=d(v.format===Qi,v.type),Lt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,J.width,J.height);else for(let Y=0;Y<6;Y++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,ft,J.width,J.height,0,j,ht,null)}else if(ct){vt&&Lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Z,ft,J.width,J.height);for(let Y=0;Y<6;Y++){at=D[Y].mipmaps;for(let dt=0;dt<at.length;dt++){let ut=at[dt];v.format!==Ui?j!==null?vt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,dt,0,0,ut.width,ut.height,j,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,dt,ft,ut.width,ut.height,0,ut.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,dt,0,0,ut.width,ut.height,j,ht,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,dt,ft,ut.width,ut.height,0,j,ht,ut.data)}}}else{if(at=v.mipmaps,vt&&Lt){at.length>0&&Z++;let Y=Gt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Z,ft,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(xt){vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,D[Y].width,D[Y].height,j,ht,D[Y].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,ft,D[Y].width,D[Y].height,0,j,ht,D[Y].data);for(let dt=0;dt<at.length;dt++){let Dt=at[dt].image[Y].image;vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,dt+1,0,0,Dt.width,Dt.height,j,ht,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,dt+1,ft,Dt.width,Dt.height,0,j,ht,Dt.data)}}else{vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,j,ht,D[Y]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,ft,j,ht,D[Y]);for(let dt=0;dt<at.length;dt++){let ut=at[dt];vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,dt+1,0,0,j,ht,ut.image[Y]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,dt+1,ft,j,ht,ut.image[Y])}}}P(v)&&v.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),nt.__version=q.version,v.onUpdate&&v.onUpdate(v)}L.__version=v.version}function Yt(L,v,N,H,q,nt){let rt=r.convert(N.format,N.colorSpace),z=r.convert(N.type),X=S(N.internalFormat,rt,z,N.normalized,N.colorSpace),ct=n.get(v),xt=n.get(N);if(xt.__renderTarget=v,!ct.__hasExternalTextures){let D=Math.max(1,v.width>>nt),J=Math.max(1,v.height>>nt);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?e.texImage3D(q,nt,X,D,J,v.depth,0,rt,z,null):e.texImage2D(q,nt,X,D,J,0,rt,z,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),wt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,q,xt.__webglTexture,0,Ae(v)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,q,xt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ln(L,v,N){if(i.bindRenderbuffer(i.RENDERBUFFER,L),v.depthBuffer){let H=v.depthTexture,q=H&&H.isDepthTexture?H.type:null,nt=d(v.stencilBuffer,q),rt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(v),nt,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(v),nt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,nt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,L)}else{let H=v.textures;for(let q=0;q<H.length;q++){let nt=H[q],rt=r.convert(nt.format,nt.colorSpace),z=r.convert(nt.type),X=S(nt.internalFormat,rt,z,nt.normalized,nt.colorSpace);wt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(v),X,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(v),X,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,X,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function je(L,v,N){let H=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=n.get(v.depthTexture);q.__renderTarget=v;let nt=H?v.depthTexture.image[0]:v.depthTexture.image;(!q.__webglTexture||nt.width!==v.width||nt.height!==v.height)&&(nt.width=v.width,nt.height=v.height,v.depthTexture.needsUpdate=!0),H?St(v.depthTexture,0):Mt(v.depthTexture,0);let rt=q.__webglTexture,z=Ae(v),X=H?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,ct=v.depthTexture.format===Qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ji)wt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,X,rt,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,X,rt,0);else if(v.depthTexture.format===Qi)wt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,X,rt,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,X,rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function en(L){let v=n.get(L),N=L.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==L.depthTexture){let H=L.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),H){let q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,H.removeEventListener("dispose",q)};H.addEventListener("dispose",q),v.__depthDisposeCallback=q}v.__boundDepthTexture=H}if(L.depthTexture&&!v.__autoAllocateDepthBuffer)if(N)for(let H=0;H<6;H++)je(v.__webglFramebuffer[H],L,H);else L.texture.mipmaps.length>0?je(v.__webglFramebuffer[0],L,0):je(v.__webglFramebuffer,L,0);else if(N){v.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[H]),v.__webglDepthbuffer[H]===void 0)v.__webglDepthbuffer[H]=i.createRenderbuffer(),Ln(v.__webglDepthbuffer[H],L,!1);else{let q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=v.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,nt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ln(v.__webglDepthbuffer,L,!1);else{let q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(L,v,N){let H=n.get(L);v!==void 0&&Yt(H.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&en(L)}function ln(L){let v=L.texture,N=n.get(L),H=n.get(v);L.addEventListener("dispose",C),w(L);let q=L.textures,nt=L.isWebGLCubeRenderTarget===!0,rt=q.length>1;if(rt||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=v.version,a.memory.textures++),nt){N.__webglFramebuffer=[];for(let z=0;z<6;z++)if(v.mipmaps.length>0){N.__webglFramebuffer[z]=[];for(let X=0;X<v.mipmaps.length;X++)N.__webglFramebuffer[z][X]=i.createFramebuffer()}else N.__webglFramebuffer[z]=i.createFramebuffer()}else{if(v.mipmaps.length>0){N.__webglFramebuffer=[];for(let z=0;z<v.mipmaps.length;z++)N.__webglFramebuffer[z]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(rt)for(let z=0,X=q.length;z<X;z++){let ct=n.get(q[z]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&wt(L)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let z=0;z<q.length;z++){let X=q[z];N.__webglColorRenderbuffer[z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[z]);let ct=r.convert(X.format,X.colorSpace),xt=r.convert(X.type),D=S(X.internalFormat,ct,xt,X.normalized,X.colorSpace,L.isXRRenderTarget===!0),J=Ae(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,D,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,N.__webglColorRenderbuffer[z])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Ln(N.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),fe(i.TEXTURE_CUBE_MAP,v);for(let z=0;z<6;z++)if(v.mipmaps.length>0)for(let X=0;X<v.mipmaps.length;X++)Yt(N.__webglFramebuffer[z][X],L,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,X);else Yt(N.__webglFramebuffer[z],L,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);P(v)?E(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(rt){for(let z=0,X=q.length;z<X;z++){let ct=q[z],xt=n.get(ct),D=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(D=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,xt.__webglTexture),fe(D,ct),Yt(N.__webglFramebuffer,L,ct,i.COLOR_ATTACHMENT0+z,D,0),P(ct)&&E(D)}e.unbindTexture()}else{let z=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,H.__webglTexture),fe(z,v),v.mipmaps.length>0)for(let X=0;X<v.mipmaps.length;X++)Yt(N.__webglFramebuffer[X],L,v,i.COLOR_ATTACHMENT0,z,X);else Yt(N.__webglFramebuffer,L,v,i.COLOR_ATTACHMENT0,z,0);P(v)?E(z):v.mipmaps.length>0&&i.texParameteri(z,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&en(L)}function $(L){let v=L.textures;for(let N=0,H=v.length;N<H;N++){let q=v[N];if(P(q)&&q.mipmapsAutoUpdate===!0){let nt=T(L),rt=n.get(q).__webglTexture;e.bindTexture(nt,rt),E(nt),e.unbindTexture()}}}let Tn=[];function Se(L){if(L.samples>0){if(wt(L)===!1){let v=L.textures,N=L.width,H=L.height,q=i.COLOR_BUFFER_BIT,nt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=n.get(L),z=v.length>1;if(z)for(let ct=0;ct<v.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let ct=0;ct<v.length;ct++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,rt.__webglColorRenderbuffer[ct]);let xt=n.get(v[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,N,H,0,0,N,H,q,i.NEAREST),l===!0&&(Tn.length=0,Tn.push(i.COLOR_ATTACHMENT0+ct),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Tn.push(nt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),z)for(let ct=0;ct<v.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,rt.__webglColorRenderbuffer[ct]);let xt=n.get(v[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let v=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Ae(L){return Math.min(s.maxSamples,L.samples)}function wt(L){let v=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Xe(L){let v=a.render.frame;h.get(L)!==v&&(h.set(L,v),L.update())}function Bt(L,v){let N=L.colorSpace,H=L.format,q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||N!==Wa&&N!==Fi&&(ve.getTransfer(N)===Pe?(H!==Ui||q!==ei)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",N)),v}function Gt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Rt,this.resetTextureUnits=it,this.getTextureUnits=pt,this.setTextureUnits=bt,this.setTexture2D=Mt,this.setTexture2DArray=Pt,this.setTexture3D=zt,this.setTextureCube=St,this.rebindTextures=rn,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=en,this.setupFrameBufferTexture=Yt,this.useMultisampledRTT=wt,this.dispose=O}function l_(i,t){function e(n,s=Fi){let r,a=ve.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uu)return i.BYTE;if(n===Fu)return i.SHORT;if(n===aa)return i.UNSIGNED_SHORT;if(n===mc)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===Bu)return i.ALPHA;if(n===go)return i.RGB;if(n===Ui)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===vc)return i.RED;if(n===yc)return i.RED_INTEGER;if(n===Zs)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===bc)return i.RGBA_INTEGER;if(n===xo||n===vo||n===yo||n===_o)if(a===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===wc||n===Sc||n===Tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===Ac||n===Rc||n===Cc||n===Pc||n===bo||n===Ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ec||n===Ac)return a===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cc)return r.COMPRESSED_R11_EAC;if(n===Pc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===bo)return r.COMPRESSED_RG11_EAC;if(n===Ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Lc||n===Dc||n===Nc||n===kc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qc||n===$c||n===Yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qc)return a===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zc||n===Jc||n===Mo||n===Kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function f_(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,qu(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,b,P,E){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),u(g,x),x.isMeshPhysicalMaterial&&m(g,x,E)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,b,P):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===_n&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===_n&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let b=t.get(x),P=b.envMap,E=b.envMapRotation;P&&(g.envMap.value=P,g.envMapRotation.value.setFromMatrix4(u_.makeRotationFromEuler(E)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(nm),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,b,P){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*b,g.scale.value=P*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function u(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function m(g,x,b){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===_n&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let b=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d_(i,t,e,n){let s={},r={};function a(b,P){let E=P.program;n.uniformBlockBinding(b,E,s[b.id])}function o(b,P){let E=s[b.id];E===void 0&&(p(b),E=l(b),s[b.id]=E,b.addEventListener("dispose",g));let T=P.program;n.updateUBOMapping(b,T);let S=t.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let P=i.createBuffer(),E=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function c(b){let P=s[b.id],E=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let S=0,d=E.length;S<d;S++){let M=E[S];if(Array.isArray(M))for(let w=0,_=M.length;w<_;w++)h(M[w],S,w,T);else h(M,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,P,E,T){if(u(b,P,E,T)===!0){let S=b.__offset,d=b.value;if(Array.isArray(d)){let M=0;for(let w=0;w<d.length;w++){let _=d[w],A=y(_,!0);f(_,b.__data,M),M+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,b.__data)}}function f(b,P,E){typeof b=="number"||typeof b=="boolean"?P[E]=b:b.isMatrix3?(P[E]=b.elements[0],P[E+1]=b.elements[1],P[E+2]=b.elements[2],P[E+3]=0,P[E+4]=b.elements[3],P[E+5]=b.elements[4],P[E+6]=b.elements[5],P[E+7]=0,P[E+8]=b.elements[6],P[E+9]=b.elements[7],P[E+10]=b.elements[8],P[E+11]=0):ArrayBuffer.isView(b)?P.set(b.subarray(0,P.length-E),E):b.toArray(P,E)}function u(b,P,E,T){let S=b.value,d=P+"_"+E;if(Array.isArray(S)){T[d]===void 0&&(T[d]=[]);let M=T[d],w=!1;for(let _=0;_<S.length;_++)m(S[_],M,_)===!0&&(w=!0);return w}return m(S,T,d)}function m(b,P,E){if(P[E]===void 0)return typeof b=="number"||typeof b=="boolean"?P[E]=b:ArrayBuffer.isView(b)?P[E]=b.slice():P[E]=b.clone(),!0;{let T=P[E];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return P[E]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function p(b){let P=b.uniforms,E=0,T=16;for(let d=0,M=P.length;d<M;d++){let w=Array.isArray(P[d])?P[d]:[P[d]];for(let _=0,A=w.length;_<A;_++){let C=w[_],I=Array.isArray(C.value)?C.value:[C.value],F=Array.isArray(P[d])||Array.isArray(C.value),O=E;for(let k=0,W=I.length;k<W;k++){let V=I[k],it=y(V,F),pt=E%T,bt=pt%it.boundary,Rt=pt+bt;E+=bt,Rt!==0&&T-Rt<it.storage&&(E+=T-Rt),k===0&&(O=E),E+=it.storage}let B=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new B((E-O)/Float32Array.BYTES_PER_ELEMENT),C.__offset=O}}let S=E%T;return S>0&&(E+=T-S),b.__size=E,b.__cache={},this}function y(b,P){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=16,E.storage=48):b.isMatrix4?(E.boundary=16,E.storage=64):b.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(E.boundary=16,E.storage=b.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",b),P===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(b){let P=b.target;P.removeEventListener("dispose",g),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function x(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:x}}function m_(){return ts===null&&(ts=new Ka(p_,16,16,Zs,Jn),ts.name="DFG_LUT",ts.minFilter=$n,ts.magFilter=$n,ts.wrapS=Yi,ts.wrapT=Yi,ts.generateMipmaps=!1,ts.needsUpdate=!0),ts}var Cg,Pg,Ig,Lg,Dg,Ng,kg,Ug,Fg,Og,Bg,zg,Hg,Vg,Gg,Wg,Xg,qg,$g,Yg,Zg,Jg,Kg,jg,Qg,tx,ex,nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,vx,yx,_x,bx,Mx,wx,Sx,Tx,Ex,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nx,kx,Ux,Fx,Ox,Bx,zx,Hx,Vx,Gx,Wx,Xx,qx,$x,Yx,Zx,Jx,Kx,jx,Qx,t1,e1,n1,i1,s1,r1,a1,o1,l1,c1,h1,u1,f1,d1,p1,m1,g1,x1,v1,y1,_1,b1,M1,w1,S1,T1,E1,A1,R1,C1,P1,I1,L1,D1,N1,k1,U1,F1,O1,B1,z1,H1,V1,G1,W1,X1,q1,$1,Y1,Z1,J1,K1,j1,Q1,tv,ev,nv,iv,sv,rv,av,ov,ae,yr,nh,lv,Ap,cv,rf,Ct,es,th,uv,$p,Rp,xv,vv,Yp,Zp,yv,_v,bv,la,Lv,Jp,Kp,jp,Qp,tm,em,Cp,Pp,Ip,Lp,Dp,af,of,lf,nf,oa,by,My,Up,Ey,eh,Ly,Ny,Uy,Oy,zy,Gy,hf,uf,Ky,e_,n_,i_,s_,Xp,So,sf,c_,h_,ff,df,u_,nm,p_,ts,sh,Oi=us(()=>{ef();ef();Cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pg=`#ifdef USE_ALPHAHASH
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
#endif`,Ig=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kg=`#ifdef USE_AOMAP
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
#endif`,Ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fg=`#ifdef USE_BATCHING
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
#endif`,Og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vg=`#ifdef USE_IRIDESCENCE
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
#endif`,Gg=`#ifdef USE_BUMPMAP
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jg=`#define PI 3.141592653589793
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
} // validated`,Qg=`vec3 transformedNormal = objectNormal;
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
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ax=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,px=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mx=`#ifdef USE_GRADIENTMAP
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
}`,gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_x=`#ifdef USE_ANISOTROPY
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
#endif`,bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tx=`PhysicalMaterial material;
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
#endif`,Ex=`uniform sampler2D dfgLUT;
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
}`,Ax=`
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
#endif`,Rx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Px=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ox=`#if defined( USE_POINTS_UV )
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
#endif`,Bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`#ifdef USE_MORPHTARGETS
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
#endif`,Xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kx=`#ifdef USE_NORMALMAP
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
#endif`,jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d1=`float getShadowMask() {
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
}`,p1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m1=`#ifdef USE_SKINNING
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
#endif`,g1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x1=`#ifdef USE_SKINNING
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
#endif`,v1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C1=`uniform sampler2D t2D;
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
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I1=`uniform float backgroundBlurriness;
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`#include <common>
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
}`,k1=`#if DEPTH_PACKING == 3200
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
}`,U1=`#define DISTANCE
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
}`,F1=`#define DISTANCE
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z1=`uniform float scale;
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
}`,H1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,G1=`uniform vec3 diffuse;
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
}`,W1=`#define LAMBERT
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
}`,X1=`#define LAMBERT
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
}`,q1=`#define MATCAP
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
}`,$1=`#define MATCAP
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
}`,Y1=`#define NORMAL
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
}`,Z1=`#define NORMAL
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
}`,J1=`#define PHONG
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
}`,K1=`#define PHONG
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
}`,j1=`#define STANDARD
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
}`,Q1=`#define STANDARD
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
}`,tv=`#define TOON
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
}`,ev=`#define TOON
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
}`,nv=`uniform float size;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 color;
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
}`,av=`uniform float rotation;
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
}`,ov=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Cg,alphahash_pars_fragment:Pg,alphamap_fragment:Ig,alphamap_pars_fragment:Lg,alphatest_fragment:Dg,alphatest_pars_fragment:Ng,aomap_fragment:kg,aomap_pars_fragment:Ug,batching_pars_vertex:Fg,batching_vertex:Og,begin_vertex:Bg,beginnormal_vertex:zg,bsdfs:Hg,iridescence_fragment:Vg,bumpmap_pars_fragment:Gg,clipping_planes_fragment:Wg,clipping_planes_pars_fragment:Xg,clipping_planes_pars_vertex:qg,clipping_planes_vertex:$g,color_fragment:Yg,color_pars_fragment:Zg,color_pars_vertex:Jg,color_vertex:Kg,common:jg,defaultnormal_vertex:Qg,displacementmap_pars_vertex:tx,displacementmap_vertex:ex,emissivemap_fragment:nx,emissivemap_pars_fragment:ix,colorspace_fragment:sx,colorspace_pars_fragment:rx,envmap_fragment:ax,envmap_common_pars_fragment:ox,envmap_pars_fragment:lx,envmap_pars_vertex:cx,envmap_physical_pars_fragment:_x,envmap_vertex:hx,fog_vertex:ux,fog_pars_vertex:fx,fog_fragment:dx,fog_pars_fragment:px,gradientmap_pars_fragment:mx,lightmap_pars_fragment:gx,lights_lambert_fragment:xx,lights_lambert_pars_fragment:vx,lights_pars_begin:yx,lights_toon_fragment:bx,lights_toon_pars_fragment:Mx,lights_phong_fragment:wx,lights_phong_pars_fragment:Sx,lights_physical_fragment:Tx,lights_physical_pars_fragment:Ex,lights_fragment_begin:Ax,lights_fragment_maps:Rx,lights_fragment_end:Cx,lightprobes_pars_fragment:Px,logdepthbuf_fragment:Ix,logdepthbuf_pars_fragment:Lx,logdepthbuf_pars_vertex:Dx,logdepthbuf_vertex:Nx,map_fragment:kx,map_pars_fragment:Ux,map_particle_fragment:Fx,map_particle_pars_fragment:Ox,metalnessmap_fragment:Bx,metalnessmap_pars_fragment:zx,morphinstance_vertex:Hx,morphcolor_vertex:Vx,morphnormal_vertex:Gx,morphtarget_pars_vertex:Wx,morphtarget_vertex:Xx,normal_fragment_begin:qx,normal_fragment_maps:$x,normal_pars_fragment:Yx,normal_pars_vertex:Zx,normal_vertex:Jx,normalmap_pars_fragment:Kx,clearcoat_normal_fragment_begin:jx,clearcoat_normal_fragment_maps:Qx,clearcoat_pars_fragment:t1,iridescence_pars_fragment:e1,opaque_fragment:n1,packing:i1,premultiplied_alpha_fragment:s1,project_vertex:r1,dithering_fragment:a1,dithering_pars_fragment:o1,roughnessmap_fragment:l1,roughnessmap_pars_fragment:c1,shadowmap_pars_fragment:h1,shadowmap_pars_vertex:u1,shadowmap_vertex:f1,shadowmask_pars_fragment:d1,skinbase_vertex:p1,skinning_pars_vertex:m1,skinning_vertex:g1,skinnormal_vertex:x1,specularmap_fragment:v1,specularmap_pars_fragment:y1,tonemapping_fragment:_1,tonemapping_pars_fragment:b1,transmission_fragment:M1,transmission_pars_fragment:w1,uv_pars_fragment:S1,uv_pars_vertex:T1,uv_vertex:E1,worldpos_vertex:A1,background_vert:R1,background_frag:C1,backgroundCube_vert:P1,backgroundCube_frag:I1,cube_vert:L1,cube_frag:D1,depth_vert:N1,depth_frag:k1,distance_vert:U1,distance_frag:F1,equirect_vert:O1,equirect_frag:B1,linedashed_vert:z1,linedashed_frag:H1,meshbasic_vert:V1,meshbasic_frag:G1,meshlambert_vert:W1,meshlambert_frag:X1,meshmatcap_vert:q1,meshmatcap_frag:$1,meshnormal_vert:Y1,meshnormal_frag:Z1,meshphong_vert:J1,meshphong_frag:K1,meshphysical_vert:j1,meshphysical_frag:Q1,meshtoon_vert:tv,meshtoon_frag:ev,points_vert:nv,points_frag:iv,shadow_vert:sv,shadow_frag:rv,sprite_vert:av,sprite_frag:ov},yr=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ys(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:mr});r.uniforms.tEquirect.value=e;let a=new _e(s,r),o=e.minFilter;return e.minFilter===bi&&(e.minFilter=$n),new bs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},nh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new bs(1,10,null),this._boxMesh=new _e(new ys(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ms||t.mapping===Ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};lv=256,Ap=256,cv=512,rf=class{constructor(t){this._cubeMapGenerator=new nh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Qc(6/r),16),lv),o=Math.min(2*a,Ap),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ih(a,!1,!1),n.texture.minFilter=$n);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=hv());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ms||t.mapping===Ys?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Qc(s),Ap),cv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ih(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Ct={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},es={basic:{uniforms:Bn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Bn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Bn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Bn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Bn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new kt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Bn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Bn([Ct.points,Ct.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Bn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Bn([Ct.common,Ct.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Bn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Bn([Ct.sprite,Ct.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Bn([Ct.common,Ct.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Bn([Ct.lights,Ct.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};es.physical={uniforms:Bn([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};th={r:0,b:0,g:0},uv=new jt,$p=new ne;$p.set(-1,0,0,0,1,0,0,0,1);Rp=256,xv=3,vv=20,Yp=256,Zp=16,yv=3,_v=new K,bv=new kt,la=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=_v}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(bv));let g=new bs(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rp,Qc(t))}_fromTexture(t,e){t.mapping===Ms||t.mapping===Ys?this._setSize(t.image.length===0?Rp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ih(t,!1,!1),n=Math.log2(t)-xv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ih(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Mv(),this._integrationMaterial=wv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-yv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Yp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Sv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};Lv={[Au]:"LINEAR_TONE_MAPPING",[Ru]:"REINHARD_TONE_MAPPING",[Cu]:"CINEON_TONE_MAPPING",[Pu]:"ACES_FILMIC_TONE_MAPPING",[Lu]:"AGX_TONE_MAPPING",[Du]:"NEUTRAL_TONE_MAPPING",[Iu]:"CUSTOM_TONE_MAPPING"};Jp=new En,Kp=new vs(1,1),jp=new to(1),Qp=new $a,tm=new Xl,em=new Qa,Cp=[],Pp=[],Ip=new Float32Array(16),Lp=new Float32Array(9),Dp=new Float32Array(4);af=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qv(e.type)}},of=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yy(e.type)}},lf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},nf=/(\w+)(\])?(\[|\.)?/g;oa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);_y(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};by=37297,My=0;Up=new ne;Ey={[Au]:"Linear",[Ru]:"Reinhard",[Cu]:"Cineon",[Pu]:"ACESFilmic",[Lu]:"AgX",[Du]:"Neutral",[Iu]:"Custom"};eh=new K;Ly=/^[ \t]*#include +<([\w\d./]+)>/gm;Ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Uy={[uo]:"SHADOWMAP_TYPE_PCF",[sa]:"SHADOWMAP_TYPE_VSM"};Oy={[Ys]:"ENVMAP_MODE_REFRACTION"};zy={[Eu]:"ENVMAP_BLENDING_MULTIPLY",[rp]:"ENVMAP_BLENDING_MIX",[ap]:"ENVMAP_BLENDING_ADD"};Gy=0,hf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uf(t),e.set(t,n)),n}},uf=class{constructor(t){this.id=Gy++,this.code=t,this.usedTimes=0}};Ky=0;e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n_=`uniform sampler2D shadow_pass;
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
}`,i_=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],s_=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Xp=new jt,So=new K,sf=new K;c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h_=`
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

}`,ff=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new eo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new be({vertexShader:c_,fragmentShader:h_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},df=class extends Ki{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,p=null,y=typeof XRWebGLBinding<"u",g=new ff,x={},b=e.getContextAttributes(),P=null,E=null,T=[],S=[],d=new Kt,M=null,w=null,_=new qn;_.viewport=new Ie;let A=new qn;A.viewport=new Ie;let C=[_,A],I=new fc,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let Mt=T[ot];return Mt===void 0&&(Mt=new jr,T[ot]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(ot){let Mt=T[ot];return Mt===void 0&&(Mt=new jr,T[ot]=Mt),Mt.getGripSpace()},this.getHand=function(ot){let Mt=T[ot];return Mt===void 0&&(Mt=new jr,T[ot]=Mt),Mt.getHandSpace()};function B(ot){let Mt=S.indexOf(ot.inputSource);if(Mt===-1)return;let Pt=T[Mt];Pt!==void 0&&(Pt.update(ot.inputSource,ot.frame,c||a),Pt.dispatchEvent({type:ot.type,data:ot.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",W);for(let ot=0;ot<T.length;ot++){let Mt=S[ot];Mt!==null&&(S[ot]=null,T[ot].disconnect(Mt))}F=null,O=null,g.reset();for(let ot in x)delete x[ot];if(t.setRenderTarget(P),m=null,u=null,f=null,s=null,E=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(d.width,d.height,!1),w!==null){let ot=w.camera;ot.fov=w.fov,ot.zoom=w.zoom,ot.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){o=ot,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",W),b.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(d),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,zt=null,St=null;b.depth&&(St=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=b.stencil?Qi:Ji,zt=b.stencil?xr:ki);let Xt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Xt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new tn(u.textureWidth,u.textureHeight,{format:Ui,type:ei,depthTexture:new vs(u.textureWidth,u.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Pt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new tn(m.framebufferWidth,m.framebufferHeight,{format:Ui,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(ot){for(let Mt=0;Mt<ot.removed.length;Mt++){let Pt=ot.removed[Mt],zt=S.indexOf(Pt);zt>=0&&(S[zt]=null,T[zt].disconnect(Pt))}for(let Mt=0;Mt<ot.added.length;Mt++){let Pt=ot.added[Mt],zt=S.indexOf(Pt);if(zt===-1){for(let Xt=0;Xt<T.length;Xt++)if(Xt>=S.length){S.push(Pt),zt=Xt;break}else if(S[Xt]===null){S[Xt]=Pt,zt=Xt;break}if(zt===-1)break}let St=T[zt];St&&St.connect(Pt)}}function V(ot,Mt){Mt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(Mt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let Mt=ot.near,Pt=ot.far;g.texture!==null&&(g.depthNear>0&&(Mt=g.depthNear),g.depthFar>0&&(Pt=g.depthFar)),I.near=A.near=_.near=Mt,I.far=A.far=_.far=Pt,(F!==I.near||O!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,O=I.far),I.layers.mask=ot.layers.mask|6,_.layers.mask=I.layers.mask&-5,A.layers.mask=I.layers.mask&-3;let zt=ot.parent,St=I.cameras;V(I,zt);for(let Xt=0;Xt<St.length;Xt++)V(St[Xt],zt);I.projectionMatrix.copy(_.projectionMatrix),I.projectionMatrixInverse.copy(_.projectionMatrixInverse),w===null&&ot.isPerspectiveCamera&&(w={camera:ot,fov:ot.fov,zoom:ot.zoom}),it(ot,I,zt)};function it(ot,Mt,Pt){Pt===null?ot.matrix.copy(Mt.matrixWorld):(ot.matrix.copy(Pt.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(Mt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(Mt.projectionMatrix),ot.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=Vl*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(ot){l=ot,u!==null&&(u.fixedFoveation=ot),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ot)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(ot){return x[ot]};let pt=null;function bt(ot,Mt){if(h=Mt.getViewerPose(c||a),p=Mt,h!==null){let Pt=h.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let zt=!1;Pt.length!==I.cameras.length&&(I.cameras.length=0,zt=!0);for(let Vt=0;Vt<Pt.length;Vt++){let fe=Pt[Vt],Ee=null;if(m!==null)Ee=m.getViewport(fe);else{let Ne=f.getViewSubImage(u,fe);Ee=Ne.viewport,Vt===0&&(t.setRenderTargetTextures(E,Ne.colorTexture,Ne.depthStencilTexture),t.setRenderTarget(E))}let ie=C[Vt];ie===void 0&&(ie=new qn,ie.layers.enable(Vt),ie.viewport=new Ie,C[Vt]=ie),ie.matrix.fromArray(fe.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(fe.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Vt===0&&(I.matrix.copy(ie.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),zt===!0&&I.cameras.push(ie)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Vt=f.getDepthInformation(Pt[0]);Vt&&Vt.isValid&&Vt.texture&&g.init(Vt,s.renderState)}if(St&&St.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let Vt=0;Vt<Pt.length;Vt++){let fe=Pt[Vt].camera;if(fe){let Ee=x[fe];Ee||(Ee=new eo,x[fe]=Ee);let ie=f.getCameraImage(fe);Ee.sourceTexture=ie}}}}for(let Pt=0;Pt<T.length;Pt++){let zt=S[Pt],St=T[Pt];zt!==null&&St!==void 0&&St.update(zt,Mt,c||a)}pt&&pt(ot,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),p=null}let Rt=new qp;Rt.setAnimationLoop(bt),this.setAnimationLoop=function(ot){pt=ot},this.dispose=function(){}}},u_=new jt,nm=new ne;nm.set(-1,0,0,0,1,0,0,0,1);p_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ts=null;sh=class{constructor(t={}){let{canvas:e=xp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=ei}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=m,g=new Set([bc,_c,yc]),x=new Set([ei,ki,aa,xr,gc,xc]),b=new Uint32Array(4),P=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,d=[],M=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1,C=null,I=null,F=null,O=null;this._outputColorSpace=fn;let B=0,k=0,W=null,V=-1,it=null,pt=new Ie,bt=new Ie,Rt=null,ot=new kt(0),Mt=0,Pt=e.width,zt=e.height,St=1,Xt=null,De=null,Vt=new Ie(0,0,Pt,zt),fe=new Ie(0,0,Pt,zt),Ee=!1,ie=new zs,Ne=new ql,ge=!1,ke=!1,Yt=new jt,Ln=new K,je=new Ie,en={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function ln(){return W===null?St:1}let $=n;function Tn(R,G){return e.getContext(R,G)}let Se,Ae,wt,Xe,Bt,Gt,L,v,N,H,q,nt,rt,z,X,ct,xt,D,J,j,ht,ft,vt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",at,!1),e.addEventListener("webglcontextcreationerror",Y,!1),$===null){let G="webgl2";if($=Tn(G,R),$===null)throw Tn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Lt()}catch(R){throw e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",at,!1),e.removeEventListener("webglcontextcreationerror",Y,!1),Jt("WebGLRenderer: "+R.message),R}function Lt(){Se=new Ev($),Se.init(),ht=new l_($,Se),Ae=new mv($,Se,t,ht),wt=new a_($,Se),Ae.reversedDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),I=$.createFramebuffer(),F=$.createFramebuffer(),O=$.createFramebuffer(),Xe=new Cv($),Bt=new qy,Gt=new o_($,Se,wt,Bt,Ae,ht,Xe),L=new Tv(_),v=new Rg($),ft=new dv($,v),N=new Av($,v,Xe,ft),H=new Iv($,N,v,ft,Xe),D=new Pv($,Ae,Gt),X=new gv(Bt),q=new Xy(_,L,Se,Ae,ft,X),nt=new f_(_,Bt),rt=new Yy,z=new t_(Se),xt=new fv(_,L,wt,H,p,l),ct=new r_(_,H,Ae),vt=new d_($,Xe,Ae,wt),J=new pv($,Se,Xe),j=new Rv($,Se,Xe),Xe.programs=q.programs,_.capabilities=Ae,_.extensions=Se,_.properties=Bt,_.renderLists=rt,_.shadowMap=ct,_.state=wt,_.info=Xe}y!==ei&&(w=new Dv(y,e.width,e.height,o,s,r));let U=new df(_,$);this.xr=U,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let R=Se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(R){R===void 0||R===St||(St=R,this.setSize(Pt,zt,!1))},this.getSize=function(R){return R.set(Pt,zt)},this.setSize=function(R,G,lt=!0){if(U.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=R,zt=G,e.width=Math.floor(R*St),e.height=Math.floor(G*St),lt===!0&&(e.style.width=R+"px",e.style.height=G+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(Pt*St,zt*St).floor()},this.setDrawingBufferSize=function(R,G,lt){Pt=R,zt=G,St=lt,e.width=Math.floor(R*lt),e.height=Math.floor(G*lt),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(y===ei){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(pt)},this.getViewport=function(R){return R.copy(Vt)},this.setViewport=function(R,G,lt,et){R.isVector4?Vt.set(R.x,R.y,R.z,R.w):Vt.set(R,G,lt,et),wt.viewport(pt.copy(Vt).multiplyScalar(ln()).round())},this.getScissor=function(R){return R.copy(fe)},this.setScissor=function(R,G,lt,et){R.isVector4?fe.set(R.x,R.y,R.z,R.w):fe.set(R,G,lt,et),wt.scissor(bt.copy(fe).multiplyScalar(ln()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(R){wt.setScissorTest(Ee=R)},this.setOpaqueSort=function(R){Xt=R},this.setTransparentSort=function(R){De=R},this.getClearColor=function(R){return R.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,lt=!0){let et=0;if(R){let st=!1;if(W!==null){let Tt=W.texture.format;st=g.has(Tt)}if(st){let Tt=W.texture.type,Ft=x.has(Tt),Et=xt.getClearColor(),It=xt.getClearAlpha(),qt=Et.r,Qt=Et.g,xe=Et.b;Ft?(b[0]=qt,b[1]=Qt,b[2]=xe,b[3]=It,$.clearBufferuiv($.COLOR,0,b)):(P[0]=qt,P[1]=Qt,P[2]=xe,P[3]=It,$.clearBufferiv($.COLOR,0,P))}else et|=$.COLOR_BUFFER_BIT}G&&(et|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(et|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&$.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),C=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",at,!1),e.removeEventListener("webglcontextcreationerror",Y,!1),w!==null&&w.dispose(),xt.dispose(),rt.dispose(),z.dispose(),Gt.dispose(),Bt.dispose(),L.dispose(),H.dispose(),N.dispose(),ft.dispose(),vt.dispose(),q.dispose(),U.dispose(),U.removeEventListener("sessionstart",cn),U.removeEventListener("sessionend",Ls),Gi.stop()};function Z(R){R.preventDefault(),Wu("WebGLRenderer: Context Lost."),A=!0}function at(){Wu("WebGLRenderer: Context Restored."),A=!1;let R=Xe.autoReset,G=ct.enabled,lt=ct.autoUpdate,et=ct.needsUpdate,st=ct.type;Lt(),Xe.autoReset=R,ct.enabled=G,ct.autoUpdate=lt,ct.needsUpdate=et,ct.type=st}function Y(R){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function dt(R){let G=R.target;G.removeEventListener("dispose",dt),ut(G)}function ut(R){Dt(R),Bt.remove(R)}function Dt(R){let G=Bt.get(R).programs;G!==void 0&&(G.forEach(function(lt){q.releaseProgram(lt)}),(R.isShaderMaterial||R.isNodeMaterial)&&q.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,lt,et,st,Tt){G===null&&(G=en);let Ft=st.isMesh&&st.matrixWorld.determinantAffine()<0,Et=ka(R,G,lt,et,st);wt.setMaterial(et,Ft);let It=lt.index,qt=1;if(et.wireframe===!0){if(It=N.getWireframeAttribute(lt),It===void 0)return;qt=2}let Qt=lt.drawRange,xe=lt.attributes.position,Ht=Qt.start*qt,de=(Qt.start+Qt.count)*qt;Tt!==null&&(Ht=Math.max(Ht,Tt.start*qt),de=Math.min(de,(Tt.start+Tt.count)*qt)),It!==null?(Ht=Math.max(Ht,0),de=Math.min(de,It.count)):xe!=null&&(Ht=Math.max(Ht,0),de=Math.min(de,xe.count));let Qe=de-Ht;if(Qe<0||Qe===1/0)return;ft.setup(st,et,Et,lt,It);let Be,Ue=J;if(It!==null&&(Be=v.get(It),Ue=j,Ue.setIndex(Be)),st.isMesh)et.wireframe===!0?(wt.setLineWidth(et.wireframeLinewidth*ln()),Ue.setMode($.LINES)):Ue.setMode($.TRIANGLES);else if(st.isLine){let Nn=et.linewidth;Nn===void 0&&(Nn=1),wt.setLineWidth(Nn*ln()),st.isLineSegments?Ue.setMode($.LINES):st.isLineLoop?Ue.setMode($.LINE_LOOP):Ue.setMode($.LINE_STRIP)}else st.isPoints?Ue.setMode($.POINTS):st.isSprite&&Ue.setMode($.TRIANGLES);if(st.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))Ue.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let Nn=st._multiDrawStarts,Ot=st._multiDrawCounts,Xn=st._multiDrawCount,Ce=It?v.get(It).bytesPerElement:1,ar=Bt.get(et).currentProgram.getUniforms();for(let kn=0;kn<Xn;kn++)ar.setValue($,"_gl_DrawID",kn),Ue.render(Nn[kn]/Ce,Ot[kn])}else if(st.isInstancedMesh)Ue.renderInstances(Ht,Qe,st.count);else if(lt.isInstancedBufferGeometry){let Nn=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Ot=Math.min(lt.instanceCount,Nn);Ue.renderInstances(Ht,Qe,Ot)}else Ue.render(Ht,Qe)};function Ut(R,G,lt,et){C!==null&&R.isNodeMaterial&&C.setObject(et,R),ge===!0&&X.setState(R,lt,!1),R.transparent===!0&&R.side===pn&&R.forceSinglePass===!1?(R.side=_n,R.needsUpdate=!0,Wi(R,G,et),R.side=qs,R.needsUpdate=!0,Wi(R,G,et),R.side=pn):Wi(R,G,et)}this.compile=function(R,G,lt=null){lt===null&&(lt=R),C!==null&&C.renderStart(R,G,lt),S=z.get(lt),S.init(G),M.push(S),lt.traverseVisible(function(st){st.isLight&&st.layers.test(G.layers)&&(S.pushLight(st),st.castShadow&&S.pushShadow(st))}),R!==lt&&R.traverseVisible(function(st){st.isLight&&st.layers.test(G.layers)&&(S.pushLight(st),st.castShadow&&S.pushShadow(st))}),S.setupLights(),C!==null&&C.updateLights(S.state.lightsArray),ke=this.localClippingEnabled,ge=X.init(this.clippingPlanes,ke),ge===!0&&X.setGlobalState(this.clippingPlanes,G),C!==null&&ct.render(S.state.shadowsArray,lt,G);let et=new Set;return R.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Tt=st.material;if(Tt)if(Array.isArray(Tt))for(let Ft=0;Ft<Tt.length;Ft++){let Et=Tt[Ft];Ut(Et,lt,G,st),et.add(Et)}else Ut(Tt,lt,G,st),et.add(Tt)}),S=M.pop(),C!==null&&C.renderEnd(),et},this.compileAsync=function(R,G,lt=null){let et=this.compile(R,G,lt);return new Promise(st=>{function Tt(){if(et.forEach(function(Ft){let It=Bt.get(Ft).currentProgram;(It===void 0||It.isReady())&&et.delete(Ft)}),et.size===0){st(R);return}setTimeout(Tt,10)}Se.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Me=null;function Dn(R){Me&&Me(R)}function cn(){Gi.stop()}function Ls(){Gi.start()}let Gi=new qp;Gi.setAnimationLoop(Dn),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(R){Me=R,U.setAnimationLoop(R),R===null?Gi.stop():Gi.start()},U.addEventListener("sessionstart",cn),U.addEventListener("sessionend",Ls),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;C!==null&&C.renderStart(R,G);let lt=U.enabled===!0&&U.isPresenting===!0,et=w!==null&&(W===null||lt)&&w.begin(_,W);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(U.cameraAutoUpdate===!0&&U.updateCamera(G),G=U.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,G,W),S=z.get(R,M.length),S.init(G),S.state.textureUnits=Gt.getTextureUnits(),M.push(S),Yt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Ne.setFromArrayCamera(G):ie.setFromProjectionMatrix(Yt,gi,G.reversedDepth),ke=this.localClippingEnabled,ge=X.init(this.clippingPlanes,ke),T=rt.get(R,d.length),T.init(),d.push(T),this.info.render.frame++,U.enabled===!0&&U.isPresenting===!0){let Ft=_.xr.getDepthSensingMesh();Ft!==null&&qe(Ft,G,-1/0,_.sortObjects)}qe(R,G,0,_.sortObjects),T.finish(),C!==null&&C.updateLights(S.state.lightsArray),_.sortObjects===!0&&T.sort(Xt,De),rn=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1,rn&&xt.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),ge===!0&&X.beginShadows();let st=S.state.shadowsArray;if(ct.render(st,R,G),ge===!0&&X.endShadows(),(et&&w.hasRenderPass())===!1){let Ft=T.opaque,Et=T.transmissive;if(S.setupLights(),G.isArrayCamera){let It=G.cameras;if(Et.length>0)for(let qt=0,Qt=It.length;qt<Qt;qt++){let xe=It[qt];Ei(Ft,Et,R,xe)}rn&&xt.render(R);for(let qt=0,Qt=It.length;qt<Qt;qt++){let xe=It[qt];Oe(T,R,xe,xe.viewport)}}else Et.length>0&&Ei(Ft,Et,R,G),rn&&xt.render(R),Oe(T,R,G)}W!==null&&k===0&&(Gt.updateMultisampleRenderTarget(W),Gt.updateRenderTargetMipmap(W)),et&&w.end(_),R.isScene===!0&&R.onAfterRender(_,R,G),ft.resetDefaultState(),V=-1,it=null,M.pop(),M.length>0?(S=M[M.length-1],Gt.setTextureUnits(S.state.textureUnits),ge===!0&&X.setGlobalState(_.clippingPlanes,S.state.camera)):S=null,d.pop(),d.length>0?T=d[d.length-1]:T=null,C!==null&&C.renderEnd()};function qe(R,G,lt,et){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)lt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let Ft=G.isArrayCamera?Ne:ie;if(!R.frustumCulled||R.intersectsFrustum(Ft)){et&&je.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Yt);let Et=H.update(R),It=R.material;It.visible&&T.push(R,Et,It,lt,je.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){let Ft=G.isArrayCamera?Ne:ie;if(!R.frustumCulled||R.intersectsFrustum(Ft)){let Et=H.update(R),It=R.material;if(et&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),je.copy(R.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),je.copy(Et.boundingSphere.center)),je.applyMatrix4(R.matrixWorld).applyMatrix4(Yt)),Array.isArray(It)){let qt=Et.groups;for(let Qt=0,xe=qt.length;Qt<xe;Qt++){let Ht=qt[Qt],de=It[Ht.materialIndex];de&&de.visible&&T.push(R,Et,de,lt,je.z,Ht,G)}}else It.visible&&T.push(R,Et,It,lt,je.z,null,G)}}}let Tt=R.children;for(let Ft=0,Et=Tt.length;Ft<Et;Ft++)qe(Tt[Ft],G,lt,et)}function Oe(R,G,lt,et){let{opaque:st,transmissive:Tt,transparent:Ft}=R;S.setupLightsView(lt),ge===!0&&X.setGlobalState(_.clippingPlanes,lt),et&&wt.viewport(pt.copy(et)),st.length>0&&hn(st,G,lt),Tt.length>0&&hn(Tt,G,lt),Ft.length>0&&hn(Ft,G,lt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Ei(R,G,lt,et){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[et.id]===void 0){let Ht=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[et.id]=new tn(1,1,{generateMipmaps:!0,type:Ht?Jn:ei,minFilter:bi,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Tt=S.state.transmissionRenderTarget[et.id],Ft=et.viewport||pt;Tt.setSize(Ft.z*_.transmissionResolutionScale,Ft.w*_.transmissionResolutionScale);let Et=_.getRenderTarget(),It=_.getActiveCubeFace(),qt=_.getActiveMipmapLevel();_.setRenderTarget(Tt),_.getClearColor(ot),Mt=_.getClearAlpha(),Mt<1&&_.setClearColor(16777215,.5),_.clear(),rn&&xt.render(lt);let Qt=_.toneMapping;_.toneMapping=_i;let xe=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),S.setupLightsView(et),ge===!0&&X.setGlobalState(_.clippingPlanes,et),hn(R,lt,et),Gt.updateMultisampleRenderTarget(Tt),Gt.updateRenderTargetMipmap(Tt),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let de=0,Qe=G.length;de<Qe;de++){let Be=G[de],{object:Ue,geometry:Nn,material:Ot,group:Xn}=Be;if(Ot.side===pn&&Ue.layers.test(et.layers)){let Ce=Ot.side;Ot.side=_n,Ot.needsUpdate=!0,hs(Ue,lt,et,Nn,Ot,Xn),Ot.side=Ce,Ot.needsUpdate=!0,Ht=!0}}Ht===!0&&(Gt.updateMultisampleRenderTarget(Tt),Gt.updateRenderTargetMipmap(Tt))}_.setRenderTarget(Et,It,qt),_.setClearColor(ot,Mt),xe!==void 0&&(et.viewport=xe),_.toneMapping=Qt}function hn(R,G,lt){let et=G.isScene===!0?G.overrideMaterial:null;for(let st=0,Tt=R.length;st<Tt;st++){let Ft=R[st],{object:Et,geometry:It,group:qt}=Ft,Qt=Ft.material;Qt.allowOverride===!0&&et!==null&&(Qt=et),Et.layers.test(lt.layers)&&hs(Et,G,lt,It,Qt,qt)}}function hs(R,G,lt,et,st,Tt){C!==null&&st.isNodeMaterial&&C.setObject(R,st),R.onBeforeRender(_,G,lt,et,st,Tt),R.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),st.onBeforeRender(_,G,lt,et,R,Tt),st.transparent===!0&&st.side===pn&&st.forceSinglePass===!1?(st.side=_n,st.needsUpdate=!0,_.renderBufferDirect(lt,G,et,st,R,Tt),st.side=qs,st.needsUpdate=!0,_.renderBufferDirect(lt,G,et,st,R,Tt),st.side=pn):_.renderBufferDirect(lt,G,et,st,R,Tt),R.onAfterRender(_,G,lt,et,st,Tt)}function pi(R){let G=0;for(let lt of R)lt.texture!==null&&G++;return G}function Wi(R,G,lt){G.isScene!==!0&&(G=en);let et=Bt.get(R),st=S.state.lights,Tt=S.state.shadowsArray,Ft=st.state.version,Et=q.getParameters(R,st.state,Tt,G,lt,S.state.lightProbeGridArray),It=q.getProgramCacheKey(Et),qt=et.programs;et.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,et.fog=G.fog;let Qt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;et.envMap=L.get(R.envMap||et.environment,Qt),et.envMapRotation=et.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,qt===void 0&&(R.addEventListener("dispose",dt),qt=new Map,et.programs=qt,et.programVariants=new Map);let xe=qt.get(It);if(xe!==void 0){if(et.currentProgram===xe&&et.lightsStateVersion===Ft)return Bh(R,Et),xe}else Et.uniforms=q.getUniforms(R),C!==null&&R.isNodeMaterial&&C.build(R,lt,Et),R.onBeforeCompile(Et,_),xe=q.acquireProgram(Et,It),qt.set(It,xe),et.uniforms=Et.uniforms;let Ht=et.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ht.clippingPlanes=X.uniform),Bh(R,Et),et.needsLights=T0(R),et.lightsStateVersion=Ft,et.needsLights&&(Ht.ambientLightColor.value=st.state.ambient,Ht.sunLights.value=st.state.sun,Ht.sunLightShadows.value=st.state.sunShadow,Ht.directionalLights.value=st.state.directional,Ht.directionalLightShadows.value=st.state.directionalShadow,Ht.spotLights.value=st.state.spot,Ht.spotLightShadows.value=st.state.spotShadow,Ht.rectAreaLights.value=st.state.rectArea,Ht.ltc_1.value=st.state.rectAreaLTC1,Ht.ltc_2.value=st.state.rectAreaLTC2,Ht.pointLights.value=st.state.point,Ht.pointLightShadows.value=st.state.pointShadow,Ht.hemisphereLights.value=st.state.hemi,Ht.sunShadowMatrix.value=st.state.sunShadowMatrix,Ht.sunShadowCascade.value=st.state.sunShadowCascade,Ht.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Ht.spotLightMatrix.value=st.state.spotLightMatrix,Ht.spotLightMap.value=st.state.spotLightMap,Ht.pointShadowMatrix.value=st.state.pointShadowMatrix),et.numLightProbeGrids=pi(S.state.lightProbeGridArray),et.currentProgram=xe,et.uniformsList=null,xe}function Na(R,G,lt,et,st){let Tt=Bt.get(R),Ft=Tt.currentProgram.id+","+et+","+st,Et=Tt.programVariants.get(Ft);return Et===void 0?(Et=Wi(R,G,lt),Tt.programVariants.set(Ft,Et)):(Tt.currentProgram=Et,Tt.uniformsList=null,Tt.outputColorSpace=et,Tt.toneMapping=st),Et}function Qo(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=oa.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Bh(R,G){let lt=Bt.get(R);lt.outputColorSpace=G.outputColorSpace,lt.batching=G.batching,lt.batchingColor=G.batchingColor,lt.instancing=G.instancing,lt.instancingColor=G.instancingColor,lt.instancingMorph=G.instancingMorph,lt.skinning=G.skinning,lt.morphTargets=G.morphTargets,lt.morphNormals=G.morphNormals,lt.morphColors=G.morphColors,lt.morphTargetsCount=G.morphTargetsCount,lt.numClippingPlanes=G.numClippingPlanes,lt.numIntersection=G.numClipIntersection,lt.vertexAlphas=G.vertexAlphas,lt.vertexTangents=G.vertexTangents,lt.toneMapping=G.toneMapping}function ka(R,G,lt,et,st){G.isScene!==!0&&(G=en),Gt.resetTextureUnits();let Tt=G.fog,Ft=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?G.environment:null,Et=W===null?_.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ve.workingColorSpace,It=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,qt=L.get(et.envMap||Ft,It),Qt=et.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,xe=!!lt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Ht=!!lt.morphAttributes.position,de=!!lt.morphAttributes.normal,Qe=!!lt.morphAttributes.color,Be=_i;et.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Be=_.toneMapping);let Ue=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Nn=Ue!==void 0?Ue.length:0,Ot=Bt.get(et),Xn=S.state.lights;if(ge===!0&&(ke===!0||R!==it)){let Ve=R===it&&et.id===V;X.setState(et,R,Ve)}let Ce=!1,ar=!1;et.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==Xn.state.version||st.isBatchedMesh&&Ot.batching===!1||!st.isBatchedMesh&&Ot.batching===!0||st.isBatchedMesh&&Ot.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Ot.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Ot.instancing===!1||!st.isInstancedMesh&&Ot.instancing===!0||st.isSkinnedMesh&&Ot.skinning===!1||!st.isSkinnedMesh&&Ot.skinning===!0||st.isInstancedMesh&&Ot.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Ot.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Ot.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Ot.instancingMorph===!1&&st.morphTexture!==null||Ot.envMap!==qt||et.fog===!0&&Ot.fog!==Tt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==X.numPlanes||Ot.numIntersection!==X.numIntersection)||Ot.vertexAlphas!==Qt||Ot.vertexTangents!==xe||Ot.morphTargets!==Ht||Ot.morphNormals!==de||Ot.morphColors!==Qe||Ot.morphTargetsCount!==Nn||Ot.numLightProbeGrids!==pi(S.state.lightProbeGridArray)?Ce=!0:(Ot.outputColorSpace!==Et||Ot.toneMapping!==Be)&&(ar=!0):(Ce=!0,Ot.__version=et.version);let kn=Ot.currentProgram;(Ce===!0||ar===!0)&&(kn=ar===!0?Na(et,G,st,Et,Be):Wi(et,G,st),C&&et.isNodeMaterial&&C.onUpdateProgram(et,kn,Ot));let tl=!1,Ds=!1,or=!1,Te=kn.getUniforms(),vn=Ot.uniforms;if(wt.useProgram(kn.program)&&(tl=!0,Ds=!0,or=!0),et.id!==V&&(V=et.id,Ds=!0),tl||it!==R){wt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Te.setValue($,"projectionMatrix",R.projectionMatrix),Te.setValue($,"viewMatrix",R.matrixWorldInverse);let un=Te.map.cameraPosition;un!==void 0&&un.setValue($,Ln.setFromMatrixPosition(R.matrixWorld)),Ae.logarithmicDepthBuffer&&Te.setValue($,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Te.setValue($,"isOrthographic",R.isOrthographicCamera===!0),it!==R&&(it=R,Ds=!0,or=!0)}if(Ot.needsLights&&(Xn.state.sunShadowMap.length>0&&Te.setValue($,"sunShadowMap",Xn.state.sunShadowMap,Gt),Xn.state.directionalShadowMap.length>0&&Te.setValue($,"directionalShadowMap",Xn.state.directionalShadowMap,Gt),Xn.state.spotShadowMap.length>0&&Te.setValue($,"spotShadowMap",Xn.state.spotShadowMap,Gt),Xn.state.pointShadowMap.length>0&&Te.setValue($,"pointShadowMap",Xn.state.pointShadowMap,Gt)),st.isSkinnedMesh){Te.setOptional($,st,"bindMatrix"),Te.setOptional($,st,"bindMatrixInverse");let Ve=st.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),Te.setValue($,"boneTexture",Ve.boneTexture,Gt))}st.isBatchedMesh&&(Te.setOptional($,st,"batchingTexture"),Te.setValue($,"batchingTexture",st._matricesTexture,Gt),Te.setOptional($,st,"batchingIdTexture"),Te.setValue($,"batchingIdTexture",st._indirectTexture,Gt),Te.setOptional($,st,"batchingColorTexture"),st._colorsTexture!==null&&Te.setValue($,"batchingColorTexture",st._colorsTexture,Gt));let Ai=lt.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&D.update(st,lt,kn),(Ds||Ot.receiveShadow!==st.receiveShadow)&&(Ot.receiveShadow=st.receiveShadow,Te.setValue($,"receiveShadow",st.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&G.environment!==null&&(vn.envMapIntensity.value=G.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=m_()),Ds){if(Te.setValue($,"toneMappingExposure",_.toneMappingExposure),Ot.needsLights&&zh(vn,or),Tt&&et.fog===!0&&nt.refreshFogUniforms(vn,Tt),nt.refreshMaterialUniforms(vn,et,St,zt,S.state.transmissionRenderTarget[R.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Ve=E,un=0;for(let Xi of S.state.lightProbeGridArray)Xi.texture!==null&&(Ve.textures[un]=Xi.texture,Ve.min[un]=Xi.boundingBox.min,Ve.max[un]=Xi.boundingBox.max,Ve.resolution[un]=Xi.resolution,Ve.intensity[un]=Xi.intensity,un++);for(let Xi in Ve)Ve[Xi].length=un;vn.probesSH.value=Ve.textures,vn.probesMin.value=Ve.min,vn.probesMax.value=Ve.max,vn.probesResolution.value=Ve.resolution,vn.probesIntensity.value=Ve.intensity}oa.upload($,Qo(Ot),vn,Gt)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(oa.upload($,Qo(Ot),vn,Gt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Te.setValue($,"center",st.center),Te.setValue($,"modelViewMatrix",st.modelViewMatrix),Te.setValue($,"normalMatrix",st.normalMatrix),Te.setValue($,"modelMatrix",st.matrixWorld),et.uniformsGroups!==void 0){let Ve=et.uniformsGroups;for(let un=0,Xi=Ve.length;un<Xi;un++){let id=Ve[un];vt.update(id,kn),vt.bind(id,kn)}}return kn}function zh(R,G){R.ambientLightColor.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function T0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(R,G,lt){let et=Bt.get(R);et.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),Bt.get(R.texture).__webglTexture=G,Bt.get(R.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:lt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let lt=Bt.get(R);lt.__webglFramebuffer=G,lt.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,lt=0){W=R,B=G,k=lt;let et=null,st=!1,Tt=!1;if(R){let Et=Bt.get(R);if(Et.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer($.FRAMEBUFFER,Et.__webglFramebuffer),pt.copy(R.viewport),bt.copy(R.scissor),Rt=R.scissorTest,wt.viewport(pt),wt.scissor(bt),wt.setScissorTest(Rt),V=-1;return}else if(Et.__webglFramebuffer===void 0)Gt.setupRenderTarget(R);else if(Et.__hasExternalTextures)Gt.rebindTextures(R,Bt.get(R.texture).__webglTexture,Bt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Qt=R.depthTexture;if(Et.__boundDepthTexture!==Qt){if(Qt!==null&&Bt.has(Qt)&&(R.width!==Qt.image.width||R.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(R)}}let It=R.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Tt=!0);let qt=Bt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[G])?et=qt[G][lt]:et=qt[G],st=!0):R.samples>0&&Gt.useMultisampledRTT(R)===!1?et=Bt.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?et=qt[lt]:et=qt,pt.copy(R.viewport),bt.copy(R.scissor),Rt=R.scissorTest}else pt.copy(Vt).multiplyScalar(St).round(),bt.copy(fe).multiplyScalar(St).round(),Rt=Ee;if(lt!==0&&(et=I),wt.bindFramebuffer($.FRAMEBUFFER,et)&&wt.drawBuffers(R,et),wt.viewport(pt),wt.scissor(bt),wt.setScissorTest(Rt),st){let Et=Bt.get(R.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+G,Et.__webglTexture,lt)}else if(Tt){let Et=G;for(let It=0;It<R.textures.length;It++){let qt=Bt.get(R.textures[It]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+It,qt.__webglTexture,lt,Et)}}else if(R!==null&&lt!==0){let Et=Bt.get(R.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Et.__webglTexture,lt)}V=-1};function nd(R){let G=Bt.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=Ae.textureFormatReadable(R.format),G.__typeReadable=Ae.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,lt,et,st,Tt,Ft,Et=0){if(!(R&&R.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(It=It[Ft]),Array.isArray(It)&&(It=It[0]),It){let qt=wt.getBoundFramebuffer($.READ_FRAMEBUFFER);wt.bindFramebuffer($.READ_FRAMEBUFFER,It);try{let Qt=R.textures[Et],xe=Qt.format,Ht=Qt.type;R.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Et);let de=nd(Qt);if(de.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-et&&lt>=0&&lt<=R.height-st&&$.readPixels(G,lt,et,st,ht.convert(xe),ht.convert(Ht),Tt)}finally{wt.bindFramebuffer($.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(R,G,lt,et,st,Tt,Ft,Et=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(It=It[Ft]),Array.isArray(It)&&(It=It[0]),It)if(G>=0&&G<=R.width-et&&lt>=0&&lt<=R.height-st){let qt=wt.getBoundFramebuffer($.READ_FRAMEBUFFER);wt.bindFramebuffer($.READ_FRAMEBUFFER,It);let Qt=R.textures[Et],xe=Qt.format,Ht=Qt.type;R.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Et);let de=nd(Qt);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Qe),$.bufferData($.PIXEL_PACK_BUFFER,Tt.byteLength,$.STREAM_READ),$.readPixels(G,lt,et,st,ht.convert(xe),ht.convert(Ht),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer($.READ_FRAMEBUFFER,qt);let Be=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await yp($,Be,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Qe),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Tt),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Qe),$.deleteSync(Be),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,lt=0){let et=Math.pow(2,-lt),st=Math.floor(R.image.width*et),Tt=Math.floor(R.image.height*et),Ft=G!==null?G.x:0,Et=G!==null?G.y:0;Gt.setTexture2D(R,0),wt.activeTexture($.TEXTURE0),$.copyTexSubImage2D($.TEXTURE_2D,lt,0,0,Ft,Et,st,Tt),wt.unbindTexture()},this.copyTextureToTexture=function(R,G,lt=null,et=null,st=0,Tt=0){let Ft,Et,It,qt,Qt,xe,Ht,de,Qe,Be=R.isCompressedTexture?R.mipmaps[Tt]:R.image;if(lt!==null)Ft=lt.max.x-lt.min.x,Et=lt.max.y-lt.min.y,It=lt.isBox3?lt.max.z-lt.min.z:1,qt=lt.min.x,Qt=lt.min.y,xe=lt.isBox3?lt.min.z:0;else{let Te=Math.pow(2,-st);Ft=Math.floor(R.width*Te),Et=Math.floor(R.height*Te),R.isDataArrayTexture?It=Be.depth:R.isData3DTexture?It=Math.floor(Be.depth*Te):It=1,qt=0,Qt=0,xe=0}et!==null?(Ht=et.x,de=et.y,Qe=et.z):(Ht=0,de=0,Qe=0);let Ue=ht.convert(G.format),Nn=ht.convert(G.type),Ot;G.isData3DTexture?(Gt.setTexture3D(G,0),Ot=$.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Gt.setTexture2DArray(G,0),Ot=$.TEXTURE_2D_ARRAY):(Gt.setTexture2D(G,0),Ot=$.TEXTURE_2D),wt.activeTexture($.TEXTURE0),wt.pixelStorei($.UNPACK_FLIP_Y_WEBGL,G.flipY),wt.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),wt.pixelStorei($.UNPACK_ALIGNMENT,G.unpackAlignment);let Xn=wt.getParameter($.UNPACK_ROW_LENGTH),Ce=wt.getParameter($.UNPACK_IMAGE_HEIGHT),ar=wt.getParameter($.UNPACK_SKIP_PIXELS),kn=wt.getParameter($.UNPACK_SKIP_ROWS),tl=wt.getParameter($.UNPACK_SKIP_IMAGES);wt.pixelStorei($.UNPACK_ROW_LENGTH,Be.width),wt.pixelStorei($.UNPACK_IMAGE_HEIGHT,Be.height),wt.pixelStorei($.UNPACK_SKIP_PIXELS,qt),wt.pixelStorei($.UNPACK_SKIP_ROWS,Qt),wt.pixelStorei($.UNPACK_SKIP_IMAGES,xe);let Ds=R.isDataArrayTexture||R.isData3DTexture,or=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let Te=Bt.get(R),vn=Bt.get(G),Ai=Bt.get(Te.__renderTarget),Ve=Bt.get(vn.__renderTarget);wt.bindFramebuffer($.READ_FRAMEBUFFER,Ai.__webglFramebuffer),wt.bindFramebuffer($.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let un=0;un<It;un++)Ds&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Bt.get(R).__webglTexture,st,xe+un),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Bt.get(G).__webglTexture,Tt,Qe+un)),$.blitFramebuffer(qt,Qt,qt+Ft,Qt+Et,Ht,de,Ht+Ft,de+Et,$.DEPTH_BUFFER_BIT,$.NEAREST);wt.bindFramebuffer($.READ_FRAMEBUFFER,null),wt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(st!==0||R.isRenderTargetTexture||Bt.has(R)){let Te=Bt.get(R),vn=Bt.get(G);wt.bindFramebuffer($.READ_FRAMEBUFFER,F),wt.bindFramebuffer($.DRAW_FRAMEBUFFER,O);for(let Ai=0;Ai<It;Ai++)Ds?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Te.__webglTexture,st,xe+Ai):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Te.__webglTexture,st),or?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,vn.__webglTexture,Tt,Qe+Ai):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,vn.__webglTexture,Tt),st!==0?$.blitFramebuffer(qt,Qt,qt+Ft,Qt+Et,Ht,de,Ht+Ft,de+Et,$.COLOR_BUFFER_BIT,$.NEAREST):or?$.copyTexSubImage3D(Ot,Tt,Ht,de,Qe+Ai,qt,Qt,Ft,Et):$.copyTexSubImage2D(Ot,Tt,Ht,de,qt,Qt,Ft,Et);wt.bindFramebuffer($.READ_FRAMEBUFFER,null),wt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else or?R.isDataTexture||R.isData3DTexture?$.texSubImage3D(Ot,Tt,Ht,de,Qe,Ft,Et,It,Ue,Nn,Be.data):G.isCompressedArrayTexture?$.compressedTexSubImage3D(Ot,Tt,Ht,de,Qe,Be.width,Be.height,It,Ue,Be.data):$.texSubImage3D(Ot,Tt,Ht,de,Qe,Ft,Et,It,Ue,Nn,Be):R.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Tt,Ht,de,Ft,Et,Ue,Nn,Be.data):R.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Tt,Ht,de,Be.width,Be.height,Ue,Be.data):$.texSubImage2D($.TEXTURE_2D,Tt,Ht,de,Ft,Et,Ue,Nn,Be);wt.pixelStorei($.UNPACK_ROW_LENGTH,Xn),wt.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ce),wt.pixelStorei($.UNPACK_SKIP_PIXELS,ar),wt.pixelStorei($.UNPACK_SKIP_ROWS,kn),wt.pixelStorei($.UNPACK_SKIP_IMAGES,tl),Tt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&$.generateMipmap(Ot),wt.unbindTexture()},this.initRenderTarget=function(R){Bt.get(R).__webglFramebuffer===void 0&&Gt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Gt.setTextureCube(R,0):R.isData3DTexture?Gt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Gt.setTexture2DArray(R,0):Gt.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){B=0,k=0,W=null,wt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}}});function vf(i){let t=y_.exec(String(i||""));if(!t)return null;let e=t.slice(1).map((s,r)=>r>4&&r<9?s:+s),n=e.slice(9);return n.some(s=>s<2||s>10)||n.reduce((s,r)=>s+r,0)>24?null:{body:e[0],pods:e[1],tail:e[2],pattern:e[3],num:e[4],a:e[5],b:e[6],c:e[7],glow:e[8],speed:n[0],accel:n[1],handling:n[2],shield:n[3]}}function br(i,t){let e=vf(i);return e&&{id:"custom",custom:e,code:i,name:t||"Your ship",from:"Built by you",speed:e.speed/10,accel:e.accel/10,handling:e.handling/10,shield:e.shield/10,c:["#"+e.a,"#"+e.b,"#"+e.c],glow:"#"+e.glow}}function om(i){let t=b_.exec(String(i||""));if(!t)return null;let e=t[1].slice(1).split(".").map(Number);if(e.some((s,r)=>s>=am[r][2]))return null;let n={a:t[2],b:t[3]};return am.forEach(([s],r)=>{n[s]=e[r]}),n}function Ro(i,t=96,e=""){let n=om(i)||om(__),s="pv"+ ++M_,r="#"+xf[n.skin],a=ch(xf[n.skin],.84),o=ch(xf[n.skin],.62),l="#"+rm[n.hairc],c=ch(rm[n.hairc],.75),h="#"+n.a,f="#"+n.b,u=ch(n.a,.8),m="#17130f",p=[["#e9b48a","#c96f45","#8d3f25"],["#2a1114","#a33a1c","#ff8a2a"],["#9fcbe6","#4f86ba","#e9f4fb"],["#1b1f3a","#3c3f86","#f0e0c8"],["#f0d24a","#d99a1e","#b8641a"],["#0f3d33","#1f8a4c","#b8f03a"]][n.bg],y=`<rect width="200" height="200" fill="${p[0]}"/><circle cx="150" cy="58" r="44" fill="${p[2]}" opacity=".85"/><path d="M0 128l34-26 26 14 40-38 30 34 24-14 46 36v66H0z" fill="${p[1]}"/>`,g=`<path d="M22 200c2-34 26-48 56-52h44c30 4 54 18 56 52z" fill="${h}"/><path d="M122 148c30 4 54 18 56 52h-34c2-22-6-40-22-52z" fill="${u}"/>`+["",`<path d="M60 151l22 49h-20L44 158zM140 151l-22 49h20l18-42z" fill="${f}"/>`,`<path d="M34 172h132v14H27z" fill="${f}"/>`,`<path d="M100 150v50H22c2-34 26-48 56-52z" fill="${f}"/>`][n.suit],x=`<path d="M82 122h36v26a18 14 0 0 1-36 0z" fill="${a}"/><path d="M72 146c6 14 50 14 56 0l6 8c-8 20-60 20-68 0z" fill="${f}"/>`,b=`<ellipse cx="59" cy="92" rx="8" ry="12" fill="${a}"/><ellipse cx="141" cy="92" rx="8" ry="12" fill="${a}"/><path d="M60 78c0-28 16-44 40-44s40 16 40 44c0 38-16 58-40 58S60 116 60 78z" fill="${r}"/><path d="M118 38c14 6 22 20 22 40 0 38-16 58-40 58 20-10 30-34 30-60 0-14-4-28-12-38z" fill="${a}"/><path d="M100 84v16h8" fill="none" stroke="${o}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,P=(C,I)=>[`<circle cx="${C}" cy="82" r="5.5" fill="${m}"/>`,`<ellipse cx="${C}" cy="82" rx="9" ry="7.5" fill="#fff"/><circle cx="${C+1}" cy="82" r="4.5" fill="${m}"/>`,`<path d="M${C-9} 81h18a9 7 0 0 1-18 0z" fill="#fff"/><circle cx="${C+1}" cy="83.5" r="3.8" fill="${m}"/><path d="M${C-10} 80h20" stroke="${m}" stroke-width="4" stroke-linecap="round"/>`,`<path d="M${C-8} 84q8-9 16 0" fill="none" stroke="${m}" stroke-width="5" stroke-linecap="round"/>`,`<ellipse cx="${C}" cy="82" rx="9" ry="7.5" fill="#fff"/><circle cx="${C+1}" cy="82" r="4.5" fill="${m}"/><path d="M${C-9} ${I?78:73}L${C+9} ${I?73:78}" stroke="${m}" stroke-width="0"/><path d="M${C+(I?9:-9)} 77l${I?6:-6}-5" stroke="${m}" stroke-width="4" stroke-linecap="round"/>`][n.eyes],E=n.eyes===3?"":`<path d="M72 ${n.eyes===2?72:67}q9-5 18 0M110 ${n.eyes===2?72:67}q9-5 18 0" fill="none" stroke="${n.hair?c:o}" stroke-width="5" stroke-linecap="round"/>`,T=[`<path d="M88 114q12 9 24 0" fill="none" stroke="${m}" stroke-width="4.5" stroke-linecap="round"/>`,`<path d="M85 111h30c-2 13-28 13-30 0z" fill="${m}"/><path d="M88 111h24v4H88z" fill="#fff"/>`,`<path d="M88 115h24" stroke="${m}" stroke-width="4.5" stroke-linecap="round"/>`,`<path d="M88 114q14 6 25-4" fill="none" stroke="${m}" stroke-width="4.5" stroke-linecap="round"/>`,`<path d="M90 117q10-8 20 0" fill="none" stroke="${m}" stroke-width="4.5" stroke-linecap="round"/>`][n.mouth],S=["",`<path d="M82 107q9-7 18-2 9-5 18 2-9 3-18 1-9 2-18-1z" fill="${l}"/>`,`<path d="M61 88c2 34 18 50 39 50s37-16 39-50c-5 12-9 16-15 17-8-5-40-5-48 0-6-1-10-5-15-17zm27 25q12 8 24 0 2 10-12 10t-12-10z" fill="${l}"/>`,`<path d="M90 124h20l-4 14q-6 5-12 0z" fill="${l}"/>`][n.beard],d=["",`<path d="M57 80c-3-34 18-52 45-52 26 0 45 18 41 52-4-14-9-22-16-26-20 6-42 2-56-2-7 6-12 16-14 28z" fill="${l}"/>`,`<path d="M56 74c-2-30 16-46 44-46 16 0 26 4 34 12 8 8 10 20 9 34-6-16-10-22-18-28-24 14-50 12-69 28z" fill="${l}"/>`,`<path d="M88 12h24l4 34H84z" fill="${l}"/><path d="M60 72c2-12 8-24 16-30l4 6c-8 6-14 14-20 24zm80 0c-2-12-8-24-16-30l-4 6c8 6 14 14 20 24z" fill="${c}"/>`,`<path d="M50 132c-8-60-2-106 50-106s58 46 50 106c-4 6-14 6-18 2 6-22 6-46 0-72-22 6-42 4-62-4-8 24-8 50-2 76-4 4-14 4-18-2z" fill="${l}"/>`,`<g fill="${l}"><circle cx="64" cy="54" r="17"/><circle cx="82" cy="38" r="18"/><circle cx="104" cy="34" r="18"/><circle cx="124" cy="42" r="18"/><circle cx="138" cy="58" r="16"/><circle cx="56" cy="72" r="13"/><circle cx="144" cy="74" r="13"/></g>`,`<path d="M57 78c-3-34 18-50 43-50s46 16 43 50c-6-14-10-20-16-24H73c-6 4-10 10-16 24z" fill="${l}"/><circle cx="100" cy="18" r="15" fill="${c}"/>`,`<path d="M58 70l4-26 10 6 4-20 14 12 10-22 10 22 14-12 4 20 10-6 4 26c-8-12-16-16-24-18-12 4-24 4-36 0-8 2-16 6-24 18z" fill="${l}"/>`,`<path d="M60 66c4-22 20-32 40-32s36 10 40 32c-10-12-20-16-40-16s-30 4-40 16z" fill="${l}" opacity=".75"/>`][n.hair],M=["",`<g fill="none" stroke="${m}" stroke-width="4"><circle cx="81" cy="83" r="13" fill="#fff" fill-opacity=".25"/><circle cx="119" cy="83" r="13" fill="#fff" fill-opacity=".25"/><path d="M94 82q6-5 12 0"/></g>`,`<path d="M66 74h68v10c0 9-8 13-16 13-10 0-12-9-18-9s-8 9-18 9c-8 0-16-4-16-13z" fill="${m}"/><path d="M73 79h14l-6 9q-7-1-8-9z" fill="#fff" opacity=".35"/>`,`<path d="M124 66l-8 34" stroke="${o}" stroke-width="4.5" stroke-linecap="round"/><path d="M117 74l8 3M114 84l8 3M112 93l8 3" stroke="${o}" stroke-width="3" stroke-linecap="round"/>`,`<g fill="${o}"><circle cx="74" cy="98" r="2.5"/><circle cx="82" cy="101" r="2.5"/><circle cx="78" cy="105" r="2.5"/><circle cx="126" cy="98" r="2.5"/><circle cx="118" cy="101" r="2.5"/><circle cx="122" cy="105" r="2.5"/></g>`,`<path d="M62 92c-8 14 2 26 22 26" fill="none" stroke="${m}" stroke-width="4"/><circle cx="58" cy="90" r="10" fill="${f}"/><rect x="82" y="113" width="12" height="9" rx="4" fill="${m}"/>`][n.extra],w=["",`<path d="M52 72c0-34 20-52 48-52s48 18 48 52l-10 4c-22-8-54-8-76 0z" fill="${h}"/><path d="M100 20c28 0 48 18 48 52l-10 4c-6-2-12-4-18-5 2-22-6-42-20-51z" fill="${u}"/><rect x="66" y="42" width="30" height="20" rx="9" fill="${f}"/><rect x="104" y="42" width="30" height="20" rx="9" fill="${f}"/><path d="M50 60h100v9H50z" fill="${m}" opacity=".55"/>`,`<path d="M46 96c-2-48 20-78 54-78s56 30 54 78c0 10-4 22-8 28l-14 4c6-16 8-34 6-52-24-8-52-8-76 0-2 18 0 36 6 52l-14-4c-4-6-8-18-8-28z" fill="${h}"/><path d="M92 18h16v52H92z" fill="${f}"/><path d="M60 76c24-8 56-8 80 0v7c-24-8-56-8-80 0z" fill="${m}"/>`,`<path d="M44 92c0-46 22-76 56-76s56 30 56 76c0 32-20 56-56 56S44 124 44 92z" fill="${h}"/><path d="M100 16c34 0 56 30 56 76 0 32-20 56-56 56 26-10 38-32 38-60 0-32-14-60-38-72z" fill="${u}"/><path d="M54 78c10-16 82-16 92 0 3 22-4 34-14 38-18 6-46 6-64 0-10-4-17-16-14-38z" fill="${m}"/><path d="M62 82c8-9 26-12 38-12L78 112c-12-3-18-14-16-30z" fill="${f}" opacity=".8"/><path d="M84 128h32v6H84z" fill="${f}"/>`,`<circle cx="100" cy="86" r="66" fill="#dff1f7" opacity=".2"/><circle cx="100" cy="86" r="66" fill="none" stroke="#eef7fa" stroke-width="5"/><path d="M56 62c6-16 18-26 32-30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/><path d="M62 144h76l6 12H56z" fill="${h}"/>`][n.helmet],_=n.helmet===3,A=n.helmet===1||n.helmet===2;return`<svg viewBox="0 0 200 200" width="${t}" height="${t}" role="img" aria-label="${e?e.replace(/[&<>"]/g,""):"Pilot portrait"}"><clipPath id="${s}"><rect width="200" height="200" rx="0"/></clipPath><g clip-path="url(#${s})">${y}${n.hair===4&&!_,""}${g}${x}${_?w:`${A&&n.hair===4?d:""}${b}${S}${P(81,0)}${P(119,1)}${E}${T}${A?"":d}${M}${w}`}</g></svg>`}var y_,xf,rm,am,__,b_,ch,M_,hh,Co=us(()=>{y_=/^1\.([0-3])\.([0-4])\.([0-5])\.([0-6])\.(\d{1,2})\.([0-9a-f]{6})\.([0-9a-f]{6})\.([0-9a-f]{6})\.([0-9a-f]{6})\.(\d{1,2})\.(\d{1,2})\.(\d{1,2})\.(\d{1,2})$/;xf=["f7d7bf","eec09c","d9a077","b97b50","8f5a37","63402a","9fd8c4","a9a4e0"],rm=["1b1614","4a2f20","8a5a33","d9a94e","b8492a","b9bcc4","ff5f9e","2ec4d6"],am=[["skin","Skin",8],["hair","Hair",9],["hairc","Hair colour",8],["eyes","Eyes",5],["mouth","Mouth",5],["beard","Facial hair",4],["extra","Extra",6],["helmet","Headgear",5],["suit","Suit",4],["bg","Backdrop",6]],__="1.1.1.1.0.0.0.0.0.0.0.ff4a1c.17181c",b_=/^1((?:\.\d{1,2}){10})\.([0-9a-f]{6})\.([0-9a-f]{6})$/;ch=(i,t)=>"#"+[0,2,4].map(e=>Math.round(Math.max(0,Math.min(255,parseInt(i.slice(e,e+2),16)*t))).toString(16).padStart(2,"0")).join(""),M_=0;hh=i=>{let t=Math.floor(Math.sqrt(Math.max(0,i)/120))+1;return{level:t,from:120*(t-1)**2,to:120*t*t}}});function S_(i,t,e){let n=[],s=i.length,r=i.def.rocks===void 0?1:i.def.rocks;for(let a of t){let o=a.b-a.a;for(let l of o>560?[.42,.6]:[.5]){let c=a.a+o*l;n.push({s:c,x:a.mid(c)+(e()<.5?-1:1)*3.4,r:1.7+e()*.5})}}for(let a=330;a<s-300&&r;a+=(85+e()*105)/Math.max(.25,r)){if(Math.abs(i.scalar(i.k,a))>.003||t.some(h=>a>h.a-60&&a<h.b+60)||i.nearJump(a,40,130))continue;let o=i.scalar(i.w,a),l=e()<.5?-1:1,c=1.6+e()*1.6;n.push({s:a,x:l*(o-c-e()*o*.55),r:c})}for(let a of i.hops){let o=a.s+34,l=i.scalar(i.w,o),c=e()<.5?-1:1;for(let h=-l+2.4;h<l-1;h+=5.2)h*c<l-9&&n.push({s:o+(e()-.5)*5,x:h,r:1.9+e()*.5})}return n.map((a,o)=>({...a,id:o}))}function uh(i,t,e,n={}){if(i.bomb){if(t>=fa)return null;let a=Math.max(0,t)/fa;return n.x=i.x+i.side*34*(1-a),n.h=95*(1-a**1.5)+i.r*.4,n}if(t>=Po)return null;let s=Math.max(0,t);if(s<ua){let a=s/ua,o=16*(1-a*a);return n.x=i.side*(e+o),n.h=T_(o)+i.r*.5+1.6*Math.abs(Math.sin(a*9))*(1-a),n}let r=(s-ua)/(Po-ua);return n.x=i.side*e+(i.x-i.side*e)*(1-(1-r)**2),n.h=i.r*.4+3*Math.abs(Math.sin(r*Math.PI*2.5))*(1-r),n}var zn,da,ni,Io,lm,se,bn,w_,yf,T_,ua,Po,fa,Js,Lo=us(()=>{Co();zn=[{id:"cadet",name:"Cadet",v:100,a:40,ai:.9,note:"360 km/h. Forgiving rivals."},{id:"pro",name:"Pro",v:126,a:50,ai:.95,note:"450 km/h. Learn the airbrakes."},{id:"apex",name:"Apex",v:152,a:62,ai:.985,note:"550 km/h. Bring a controller."},{id:"cruise",name:"Cruise",v:62,a:28,ai:.84,note:"220 km/h. Relaxed, with time to think."}],da=[3,0,1,2],ni=[{id:"kestrel",glow:"#ff7a3a",name:"Kestrel",from:"Lisbon Yard",speed:.55,accel:.6,handling:.7,shield:.55,c:["#f2efe8","#ff4a1c","#17181c"]},{id:"oortworks",glow:"#ffd23a",name:"Oortworks",from:"Tromso Yard",speed:.95,accel:.4,handling:.35,shield:.5,c:["#1d2a6b","#f7c81e","#e9ecf5"]},{id:"mamba",glow:"#a8ff4a",name:"Mamba Nine",from:"Nairobi Yard",speed:.45,accel:.95,handling:.9,shield:.25,c:["#0f3d33","#b8f03a","#0b1413"]},{id:"taiga",glow:"#ff5a78",name:"Taiga Heavy",from:"Harbin Yard",speed:.7,accel:.35,handling:.4,shield:1,c:["#c01f3c","#ffe9dc","#2a0d14"]}],Io={turbo:{name:"Turbo",ico:"M4 20 14 4v9h8L12 29v-9z"},lance:{name:"Lance",ico:"M15 2l5 8v11l5 6H5l5-6V10z"},mines:{name:"Mines",ico:"M15 7a8 8 0 1 0 .01 0zM15 1v5M15 24v5M1 15h5M24 15h5M5 5l4 4M21 21l4 4M25 5l-4 4M9 21l-4 4"},shield:{name:"Shield",ico:"M15 2l11 4v9c0 7-5 11-11 14C9 26 4 22 4 15V6z"},wave:{name:"Gravity wave",ico:"M2 21c5 0 5-12 10-12s4 12 9 12 4-6 7-6M2 28h26"}},lm=Object.keys(Io),se=(i,t,e)=>i<t?t:i>e?e:i,bn=1.25,w_={},yf=30;T_=i=>i<7?i*i*.085:4.2+42*((i-7)/22)**.85,ua=1.3,Po=2.8,fa=1.9;Js=class{constructor(t,{cls:e=0,team:n=0,laps:s=3,trial:r=!1,assist:a=.45,rnd:o=Math.random,roster:l=null,pid:c=0,sim:h=0,ship:f="",rivals:u=7,couch:m=!1,falls:p=!0}={}){Object.assign(this,{track:t,cls:zn[e],clsIndex:e,laps:s,trial:r,assist:a,rnd:o}),this.time=0,this.state="grid",this.count=3.6,this.events=[],this.missiles=[],this.mines=[],this.waves=[],this.finished=[],this.online=!!l&&!m,this.pid=c,this.sim=h,this.inbox=[],this.outbox=[],this.seq=0;let y=l?l.length:r?1:1+u;this.ships=[];for(let g=0;g<y;g++){let x=l&&l[g],b=x?x.pid===c:g===y-1,P=x?x.team:b?n:(g+(g>=4?1:0)+n+1)%4,E=x?!x.pid:!b,T=E?null:br(x?x.ship:f);this.ships.push({id:g,me:b,team:T||ni[P],teamIndex:P,bot:E,pid:x?x.pid:0,own:x?m||b||E&&h===c:!0,human:!E&&(b||m),net:null,out:!1,name:b&&!m?"You":x&&x.pid?x.name:ni[P].name+" "+(g<4?"A":"B"),dist:-14-g*9,x:g%2?5.5:-5.5,h:bn,vs:0,vx:0,vh:0,psi:0,steer:0,abL:0,abR:0,thrust:0,boostT:0,stun:0,shieldT:0,inv:0,wreckT:0,energy:100,item:null,lap:0,lapStart:0,laps:[],rank:g+1,finish:0,tds:0,slamT:0,slamBy:null,slid:0,shove:0,roll:0,pitch:0,scrape:0,air:0,spin:0,ai:{lane:(this.rnd()*2-1)*.5,skill:1.012-g*.012,fire:0,wob:this.rnd()*9},in:{thrust:0,steer:0,abL:0,abR:0}})}this.me=this.ships.find(g=>g.me),this.placePads(),this.broken=new Set,this.falls=p&&!r,this.fallT=5,this.fallN=0}placePads(){let t=this.track,e=t.length;this.boosts=[],this.pads=[];let n=7+(t.def.points?t.def.points.length*17+Math.abs(t.def.points[0].x):t.def.id.length*13),s=()=>(n=n*16807%2147483647,n/2147483647),r=o=>Math.abs(t.scalar(t.k,o))<.0022&&Math.abs(t.scalar(t.k,o+50))<.005;for(let o=240,l=0;o<e-230;o+=20){if(!r(o)||t.nearJump(o,30,100))continue;let c=t.scalar(t.w,o);if(l%2===0){let h=(s()*2-1)*(c-6);this.boosts.push({s:o,x:h}),this.boosts.push({s:o+26,x:se(h+(s()-.5)*5,-c+5,c-5)}),o+=150}else if(this.trial)o+=60;else{for(let h of[-.62,0,.62])this.pads.push({s:o,x:h*(c-2),off:0});o+=170}l++}this.pit=t.def.pit.map(o=>t.wrap(o));let a=(o,l)=>{let c=t.scalar(t.w,l),h=t.ext[o.side];return o.sg*(c+t.scalar(h.gap,l)+t.scalar(h.cw,l)/2)};this.cuts=t.splits.map(o=>({...o,mid:l=>a(o,l)}));for(let o of this.cuts)this.boosts.push({s:o.b-175,x:a(o,o.b-175)});this.rings=[];for(let o of t.jumps){let l=t.scalar(t.w,o.s);for(let c of[-.55,0,.55])this.boosts.push({s:o.s-30,x:c*l});this.rings.push({s:o.s+(o.drop?50:36),x:(s()*2-1)*(l-7),h:o.drop?17.6:11.6})}for(let o of t.hops)this.boosts.push({s:o.s-44,x:o.x});t.rocks=t.rocks||S_(t,this.cuts,s),this.rocks=t.rocks.slice()}emit(t,e,n){this.events.push({type:t,ship:e,...n})}update(t){this.events.length=0;for(let n of this.inbox.splice(0))n();let e=Math.max(1,Math.ceil(t*(this.hz||100)));for(let n=0;n<e;n++)this.step(t/e)}step(t){if(this.state==="grid"){let n=Math.ceil(this.count);this.count-=t;let s=Math.ceil(this.count);s!==n&&s>=1&&s<=3&&this.emit("count",this.me,{n:s}),this.count<=0&&(this.state="race",this.emit("go",this.me))}else this.time+=t;let e=this.state!=="grid";for(let n of this.ships){if(!n.own){this.follow(n,t);continue}(!n.human||n.finish||n.out||n.asleep)&&this.think(n,t),this.move(n,t,e)}e&&(this.collide(),this.weapons(t),this.order(),this.falls&&(!this.online||this.away||this.sim===this.pid)&&this.nature(t))}follow(t,e){let n=t.net;if(!n)return;let s=Math.max(0,this.time-n.n),r=Math.min(s,.7),a=1-Math.exp(-e*9),o=s>1.2;t.vs=o?t.vs*Math.exp(-e*1.5):n.vs,t.vx=n.vx;let l=this.track,c=l.rise(t.dist),h=n.dist+n.vs*r,f=se(n.x+n.vx*Math.min(r,.18),-80,80);if(!o){t.dist+=t.vs*e;let y=h-t.dist;Math.abs(y)>45?(t.dist=h,t.x=f):t.dist+=y*a}let[u,m]=this.track.bounds(t.dist,f);t.x=se(t.x+(f-t.x)*a,u+1.8,m-1.8);{let y=l.rise(t.dist),g=t.h+c;if(n.fl&64){let b=n.y+n.vh*r-yf/2*r*r;t.h=Math.max(.45,g+(b-g)*Math.min(1,a*1.6)-y),t.fly||(t.fly=!0,t.flyT=0,this.emit("jump",t,{})),t.flyT+=e}else y<-1||y<c-1?t.h=g-y:(t.fly&&(t.fly=null,this.emit("land",t,{air:t.flyT})),t.h+=(n.h-t.h)*a);let x=n.fl&128?1:n.fl&256?-1:0;x&&!t.trick&&(t.trick=x,t.tk=0),t.trick&&(t.tk+=e/.62,t.tk>=1&&!x&&(t.trick=0))}t.psi+=(n.psi-t.psi)*a,t.steer+=(n.steer-t.steer)*a,t.thrust=n.th,t.energy=n.en,t.roll+=(se(t.steer*.62+n.ab*.28,-.95,.95)-t.roll)*a,t.pitch*=1-a;let p=n.fl;t.boostT=p&1?.2:0,t.shieldT=p&2?2:0,t.wreckT=p&4?.3:0,t.scrape=p&8?1:0,t.inv=p&16?.2:0,t.stun=p&32?.5:0,t.spin=p&36?t.spin+e*9:0,t.lap=Math.max(t.lap,Math.min(this.laps,Math.floor(t.dist/this.track.length)))}owner(t){return t.bot?this.sim:t.pid}receive(t){let e=a=>typeof a=="number"&&isFinite(a),n=this.ships,s=a=>a&&!a.own&&this.owner(a)===t.f;if(!e(t.n))return;if(t.t==="s"&&Array.isArray(t.s)){for(let a of t.s){if(!Array.isArray(a)||a.length<13||!a.every(e))continue;let o=n[a[0]];!s(o)||o.net&&o.net.n>t.n||(o.net={n:Math.min(t.n,this.time+.05),dist:a[1],x:a[2],y:se(a[3],-30,90),h:se(a[3]-this.track.rise(a[1]),.45,60),vh:se(a[12],-60,60),vs:se(a[4],-50,320),vx:a[5],psi:se(a[6],-1.2,1.2),steer:se(a[7],-1,1),ab:se(a[8],-1,1),th:se(a[9],0,1),fl:a[10]|0,en:se(a[11],0,100)})}return}if(t.t!=="e")return;if(t.k==="fall"||t.k==="rocks"){if(t.f!==this.sim)return;let a=Array.isArray(t.v)?t.v.slice(0,24):[];this.inbox.push(()=>{if(Array.isArray(t.b))for(let o of t.b.slice(0,200))this.remove(o);for(let o of a)this.loosen(o)});return}let r=n[t.i];s(r)&&this.inbox.push(()=>{let a=n[t.by]||null,o=se(this.time-t.n,0,1);if(t.k==="fire"&&Io[t.item]&&e(t.d)&&e(t.x)&&e(t.v)&&this.launch(r,t.item,{d:t.d,x:t.x,v:se(t.v,0,400),id:String(t.id),to:n[t.to]||null,age:o}),t.k==="hit"&&(this.emit("hit",r,{by:a,kind:t.kind,real:!!t.real}),this.spend(t.kind,t.id,r)),t.k==="wreck"&&(t.td&&a&&this.credit(a),r.spin=0,this.emit("wreck",r,{by:a,td:t.td&&a?1:0})),t.k==="rock"&&e(t.q)){let l=this.rocks.find(c=>c.id===t.q);l&&this.smash(l,r,!0)}t.k==="fin"&&e(t.time)&&(!r.finish||r.fake)&&(r.fake=!1,r.finish=t.time,r.item=null,r.laps=Array.isArray(t.laps)?t.laps.filter(e).slice(0,9):[],this.finished.push(r),this.emit("finish",r,{lap:0}))})}spend(t,e,n){if(t==="wave")for(let s of this.waves)s.id===e&&s.hit.add(n);else for(let s of[this.missiles,this.mines])for(let r of s)r.id===e&&(r.t=0)}assign(t){this.sim=t;for(let e of this.ships)e.bot&&e.own!==(t===this.pid)&&(e.own=t===this.pid,e.net=null)}gone(t){for(let e of this.ships)e.pid===t&&!e.bot&&!e.me&&(e.bot=!0,e.own=this.sim===this.pid,e.net=null,e.wreckT=Math.min(e.wreckT,.3))}detach(){this.away=!0,this.outbox.length=0;for(let t of this.ships)!t.me&&!t.own&&(t.stand=!t.bot,t.bot=!0,t.own=!0,t.net=null,t.temp=!0)}attach(t,e){this.away=!1,this.sim=e,this.outbox.length=0;for(let n of this.ships)if(!n.me){n.stand&&t.includes(n.pid)&&(n.bot=!1),n.stand=!1;let s=n.bot&&e===this.pid;(!s||n.temp)&&n.temp&&n.finish&&n.fake&&(n.finish=0,n.fake=!1),n.temp=!1,n.own!==s&&(n.own=s,n.net=null)}this.rocks=this.rocks.filter(n=>!n.solo),this.replay()}here(t){for(let e of this.ships)e.pid===t&&!e.me&&(e.bot=!1,e.own=!1,e.net=null,e.fake&&(e.finish=0,e.fake=!1));this.replay(),this.sim===this.pid&&this.tell({k:"rocks",i:this.me.id,b:[...this.broken],v:this.rocks.filter(e=>e.fall).map(e=>this.pack(e))})}replay(){for(let t of this.ships)t.own&&t.finish&&!t.fake&&this.outbox.push({k:"fin",i:t.id,time:t.finish,laps:t.laps})}offline(){for(let t of this.ships)t.me||(t.own||(t.net=null),t.bot=!0,t.own=!0);this.online=!1,this.outbox.length=0}tell(t){this.online&&!this.away&&this.outbox.push(t)}think(t,e){let n=this.track,s=t.ai,r=t.in,a=Math.max(20,t.vs),o=n.scalar(n.w,t.dist),l=n.scalar(n.k,t.dist+a*.55),c=n.scalar(n.k,t.dist+a*.12),h=se(l*95,-.62,.62)*o+s.lane*o*.55+Math.sin(this.time*.35+s.wob)*1.5;if(!t.finish){for(let S of this.ships){if(S===t||S.wreckT)continue;let d=S.dist-t.dist;d>0&&d<26&&S.vs<t.vs+3&&Math.abs(S.x-t.x)<4.5&&(h=S.x+(t.x>=S.x?6:-6))}for(let S of this.mines){let d=n.gap(t.dist,S.dist);d>0&&d<70&&Math.abs(S.x-h)<4&&t.id%3&&(h=S.x+(t.x>=S.x?5:-5))}if(!t.item)for(let S of this.pads){let d=n.gap(t.dist,S.s);d>10&&d<110&&!S.off&&Math.abs(S.x-t.x)<7&&(h=S.x)}for(let S of this.rings){let d=n.gap(t.dist,S.s);d>5&&d<130&&t.id%3!==1&&(h=S.x+s.lane*3)}for(let S of this.boosts){let d=n.gap(t.dist,S.s);d>5&&d<120&&Math.abs(S.x-t.x)<6&&t.id%2===0&&(h=S.x)}}let f=null;for(let S of n.hops){let d=n.gap(t.dist,S.s);d>-4&&d<130&&(t.id+S.s|0)%2===0&&Math.abs(S.x-t.x)<13&&(f=S,h=S.x)}!f&&!t.fly&&(h=this.dodge(t,h,-o+3.4,o-3.4));let u=null,m=n.wrap(t.dist);for(let S of this.cuts)m>S.a-80&&m<S.b-90&&(u=S,s.at!==S&&(s.at=S,s.cut=!t.finish&&this.rnd()<.42));if(!u)s.at=null;else if(s.cut&&(m>u.a-30||n.inLane(t.dist,t.x))){let S=u.mid(se(m+a*.7,u.a+60,u.b-40));h=S;for(let d of this.rocks){let M=n.gap(t.dist,d.s);M>0&&M<95&&Math.abs(d.x-S)<7&&(h=d.x+(S>=d.x?1:-1)*(d.r+3.2))}}let p=!1;if(s.ram=Math.max(0,(s.ram||0)-e),!t.finish&&this.state==="race"){if(!s.ram&&this.clsIndex&&this.rnd()<e*[0,.25,.45][this.clsIndex])for(let S of this.ships){let d=S.dist-t.dist,M=S.x-t.x;if(S!==t&&!S.wreckT&&!S.inv&&Math.abs(d)<7&&Math.abs(M)>3.6&&Math.abs(M)<10&&n.inLane(S.dist,S.x)===n.inLane(t.dist,t.x)){let[w,_]=n.bounds(S.dist,S.x);if((M>0?_-S.x:S.x-w)<9){s.ram=.7,s.prey=S;break}}}s.ram&&s.prey&&!s.prey.wreckT&&Math.abs(s.prey.dist-t.dist)<9&&(p=!0,h=s.prey.x+Math.sign(s.prey.x-t.x)*3)}let[y,g]=n.bounds(t.dist,t.x),[x,b]=n.bounds(t.dist+a*.5,s.cut&&u?h:t.x);h=s.cut&&u?se(h,x+3,b-3):se(h,Math.max(y,x)+3,Math.min(g,b)-3),s.cut&&u||(h=se(h,-o+(u?4.8:3.4),o-(u?4.8:3.4)));let P=se((h-t.x)/(a*(p?.3:u?.55:.75)),-.36,.36)+c*a/6.2,E=c*a,T=this.yawMax(t);if(r.steer=se((P-t.psi)*4+E/T,-1,1),r.abR=E>T*.85?.8:0,r.abL=E<-T*.85?.8:0,r.thrust=t.finish?.55:1,!(t.finish||t.out||this.state!=="race")&&t.item&&(s.fire-=e,s.fire<=0)){let S=t.item,d=this.target(t,170),M=this.ships.some(_=>_!==t&&_.dist<t.dist-12&&_.dist>t.dist-90);(S==="lance"?d&&Math.abs(l)<.006:S==="wave"?d:S==="mines"?M:S==="turbo"?Math.abs(l)<.003:t.energy<75||s.fire<-5)?this.use(t):s.fire<-9&&(t.item=null)}}dodge(t,e,n,s){let r=[];for(let l of this.rocks){let c=this.track.gap(t.dist,l.s);c>0&&c<100&&Math.abs(l.x)<s+4&&r.push(l)}if(!r.length)return e;let a=e,o=1e9;for(let l of[e,...r.flatMap(c=>[c.x-c.r-3.4,c.x+c.r+3.4])]){if(l!==e&&(l<n||l>s))continue;let c=Math.abs(l-e)+Math.abs(l-t.x)*.3;for(let h of r)Math.abs(h.x-l)<h.r+2.9&&(c+=40);c<o&&(o=c,a=l)}return a}yawMax(t){return(1.02+.3*t.team.handling)*(.94+.06*this.cls.v/100)}move(t,e,n){let s=this.track,r=t.team,a=t.in;if(t.inv=Math.max(0,t.inv-e),t.shieldT=Math.max(0,t.shieldT-e),t.slamT=Math.max(0,t.slamT-e),t.slid=Math.max(0,t.slid-e),t.shove=Math.max(0,t.shove-e),t.stun=Math.max(0,t.stun-e),t.boostT=Math.max(0,t.boostT-e),t.scrape=Math.max(0,t.scrape-e*4),t.wreckT>0){let k=s.rise(t.dist);t.fly=null,t.trick=0,t.wreckT-=e,t.spin+=e*13*(.3+t.vs/this.cls.v);let W=s.scalar(s.k,t.dist),V=t.vs/Math.max(.4,1-W*t.x);n&&(t.dist+=V*e),t.vs*=Math.exp(-e*1.25),t.vx*=Math.exp(-e*1.5),t.x+=t.vx*e;let[it,pt]=s.bounds(t.dist,t.x);if((t.x<it+2||t.x>pt-2)&&(t.x=se(t.x,it+2,pt-2),t.vx*=-.5),t.h=Math.max(.9,t.h+k-s.rise(t.dist)),t.vh-=30*e,t.h+=t.vh*e,t.h<.9&&(t.h=.9,t.vh<-2&&this.emit("tumble",t,{}),t.vh=Math.abs(t.vh)*.55),t.wreckT<=0){t.wreckT=0,t.energy=60,this.clear(t);{let[bt,Rt]=s.bounds(t.dist,t.x);t.x=(bt+Rt)/2}t.psi=0,t.vx=t.vh=0,t.rockT=2,t.h=bn+5,t.vs=this.cls.v*.4,t.inv=2.5,this.emit("respawn",t)}return}let o=1-Math.exp(-e*9);t.steer+=(a.steer-t.steer)*o,t.abL+=(a.abL-t.abL)*o,t.abR+=(a.abR-t.abR)*o,t.thrust+=((n?a.thrust:0)-t.thrust)*(1-Math.exp(-e*6));let l=s.scalar(s.k,t.dist),c=s.scalar(s.kn,t.dist),h=s.scalar(s.w,t.dist),f=Math.cos(t.psi),u=Math.sin(t.psi),m=t.vs*f+t.vx*u,p=-t.vs*u+t.vx*f,y=this.cls.v*(.965+.07*r.speed)*(t.power||1),g=this.cls.a*(.75+.5*r.accel)*(t.push||1),x=t.thrust;if(t.bot){let k=this.online||!this.me||this.ships.some(it=>it.human&&!it.me)?this.ships.reduce((it,pt)=>!pt.bot&&!pt.finish&&(!it||pt.dist>it.dist)?pt:it,null):this.me,W=k?k.dist-t.dist:0,V=!k||k.finish?0:this.pack?se((W+6)/420,-.16,.13):se(W/2200,-.075,.05);y*=this.cls.ai*t.ai.skill*(1+V)}t.boostT>0&&(y*=1.3,g*=2.8,x=Math.max(x,1)),t.stun>0&&(x*=.25);let b=m/y;m+=g*(x-Math.sign(b)*b*b)*e-m*.05*e,m-=m*(.16*(t.abL+t.abR)+1.1*Math.min(t.abL,t.abR))*e;let P=t.h>3.2,E=Math.exp(-(t.fly?3.2:P||t.slid?1.6:5.6+1.8*r.handling)*e);m+=Math.abs(p)*(1-E)*.12,p*=E,p+=(t.abR-t.abL)*26*e*se(m/60,0,1),t.vs=m*f-p*u,t.vx=m*u+p*f;let T=t.vs/Math.max(.4,1-l*t.x),S=l*T,d=se(m/25,0,1),M=(t.steer*this.yawMax(t)+(t.abR-t.abL)*.62)*d*(t.stun>0?.6:t.slid?.5:1);if(t.human&&!t.finish){let k=t.assist===void 0?this.assist:t.assist;M+=S*k*.95,M+=(S/6.5*k-t.psi)*k*2.2*(1-.7*Math.abs(t.steer))}t.psi=se(t.psi+(M-S)*e,-1.1,1.1);let w=t.vs,_=s.lane(t.dist,t.x),A=t.dist;t.vs+=S*t.vx*e,t.vx-=S*w*e,n&&(t.dist+=T*e),t.x+=t.vx*e;let C=se((s.lane(t.dist,t.x)-_)/e,-40,40);if(t.vh-=se(C-(t.gv||0),-6,6),t.gv=C,n&&(s.jumps.length||s.hops.length)&&this.leap(t,a,A,T,e))return;let I=t.h<bn*1.7;if(!t.fly){let k=-34-Math.max(0,t.h-2)*7-c*T*T;I&&(k+=34*(bn*1.7-t.h)/(bn*.7)+Math.max(0,bn-t.h)*420-t.vh*13),t.vh+=k*e,t.h+=t.vh*e}t.h<.45&&(t.h=.45,t.vh<0&&(t.vh*=-.2)),t.h>3?t.air+=e:(t.air>.35&&this.emit("land",t,{air:t.air}),t.air=0);let[F,O]=s.bounds(t.dist,t.x);if(t.x<F+2||t.x>O-2){let k=t.x>O-2?1:-1,W=t.x;t.x=k>0?O-2:F+2,O-F<4&&(t.x=(O+F)/2);let V=Math.max(0,t.vx*k)+se((Math.abs(W-t.x)-.35)*14,0,26);if(V>.2){if(n&&t.slamT&&V>(t.human?10:t.bot?6:8.5)&&this.takedown(t))return;t.vx=-k*V*.32,t.vs*=1-se(V*.006,0,.3)-.35*e,t.psi-=se(t.psi*k,0,1)*k*(V>6?.55:.12),V>6&&n?(this.hurt(t,V*.32,null),this.emit("wall",t,{hit:V,side:k})):t.scrape<.5&&this.emit("scrape",t,{side:k}),t.scrape=1,t.side=k}}if(t.rockT=Math.max(0,(t.rockT||0)-e),n&&!t.rockT&&t.h<6)for(let k of this.rocks){let W=s.gap(k.s,t.dist);if(Math.abs(W)>k.r+3.4)continue;let V=k.fall?uh(k,this.time-k.n,h,w_):null,it=V?V.x:k.x,pt=V?V.h:0,bt=t.x-it;if(Math.abs(bt)>k.r+1.5||t.h-pt>k.r+1.5||pt-t.h>k.r+1)continue;let Rt=t.slamT>.8&&!t.inv&&!t.shieldT,ot=Math.abs(bt)<k.r*.75,Mt=t.shieldT>0;if(this.smash(k,t),Rt&&this.takedown(t))return;t.rockT=.15,Mt||(t.vs*=t.boostT>0?ot?.8:.92:ot?.58:.8,t.vx+=(bt>=0?1:-1)*(ot?4:7),t.vh+=4,this.hurt(t,ot?15:8,null));break}if(n){let k=s.length,W=s.wrap(t.dist),V=T*e+.01;if(t.h<3){for(let Rt of this.boosts)Math.abs(Rt.x-t.x)<4&&Math.abs(s.gap(Rt.s,W))<5+V&&t.boostT<.5&&(t.boostT=.75,this.emit("boost",t));if(!t.item&&!t.finish)for(let Rt of this.pads)!Rt.off&&Math.abs(Rt.x-t.x)<3.4&&Math.abs(s.gap(Rt.s,W))<3+V&&(Rt.off=1.2,this.give(t));let[pt,bt]=this.pit;t.pit=W>pt&&W<bt&&t.x>h*.25,t.pit&&(t.energy=Math.min(100,t.energy+34*e))}let it=Math.floor(t.dist/k);if(it>t.lap&&t.dist>0){let pt=this.time-t.lapStart;t.laps.push(pt),t.lapStart=this.time,t.lap=it,it>=this.laps&&!t.finish&&!t.out?(t.finish=this.time,t.fake=(this.away||this.online&&!!t.pid)&&!t.me,t.item=null,this.finished.push(t),this.tell({k:"fin",i:t.id,time:t.finish,laps:t.laps}),this.emit("finish",t,{lap:pt})):t.finish||this.emit("lap",t,{lap:pt}),this.ships.length===1&&(this.rocks=s.rocks.concat(this.rocks.filter(bt=>bt.fall)),this.broken.clear()),this.trial&&!t.finish&&(t.item="turbo")}}let B=1-Math.exp(-e*7);t.roll+=(se(t.steer*.62+(t.abR-t.abL)*.28,-.95,.95)-t.roll)*B,t.pitch+=(se(t.vh*(t.fly?.014:.02),-.3,.3)-t.pitch)*B,t.spin=t.stun>0?t.spin+e*9:0}leap(t,e,n,s,r){let a=this.track,o=a.rise(n),l=a.rise(t.dist),c=a.lip(n,t.dist);if(!c&&!t.fly&&t.h<5.2)for(let h of a.hops){if(Math.abs(t.x-h.x)>h.hw)continue;let f=a.gap(h.s,t.dist);if(f<-h.L||f>s*r+.5)continue;let u=h.h*Math.max(0,Math.min(1,1+f/h.L))**1.3;f>0?(c=h,t.h=Math.max(t.h,bn+h.h)):t.h<bn+u&&(t.h=bn+u,t.vh=Math.max(t.vh,0))}if(c){let h=t.h<4.6||t.fly&&t.h<6||c.hop;if(c.hop||(t.h+=o-l),h){c.gap&&(t.vs=Math.max(t.vs,32));let f=se(Math.max(c.T,((c.gap||0)+14)/Math.max(30,s)),0,2.2),u=(yf/2*f*f-c.h)/f;t.vh=Math.max(t.vh,u),t.trick=t.tk=0,t.flyT=0,this.emit("jump",t,{hop:c.hop}),t.bot&&!t.finish&&this.rnd()<.35&&(t.trick=this.rnd()<.5?-1:1)}t.fly=c,t.flyT===void 0&&(t.flyT=0)}else if(t.fly)t.h+=o-l;else if(o<-3&&l<-3)return this.fallen(t),t.wreckT>0;if(!t.fly)return!1;t.flyT+=r,t.air=0,t.vh-=yf*r,t.h+=t.vh*r;for(let h of this.rings)h.s!==t.ring&&Math.abs(t.x-h.x)<5.4&&Math.abs(t.h+l-h.h)<5.6&&a.gap(n,h.s)>=0&&a.gap(h.s,t.dist)>0&&(t.ring=h.s,t.boostT=Math.max(t.boostT,1),t.energy=Math.min(100,t.energy+12),this.emit("ring",t,{q:h}));if(!t.trick&&t.human&&!t.finish&&t.flyT>.06){let h=e.abL>.6,f=e.abR>.6;t.trick=h!==f?f?1:-1:Math.abs(e.steer)>.96?Math.sign(e.steer):0,t.trick&&(t.tk=0,this.emit("roll",t))}return t.trick&&(t.tk=Math.min(1,t.tk+r/.62)),t.h+l<-4&&l<0?(this.fallen(t),t.wreckT>0):(t.vh<0&&l>-1&&t.h<bn*1.5&&(this.emit("land",t,{air:t.flyT}),t.vh*=.3,t.fly=null,t.ring=null,t.trick&&t.tk>.94&&(t.boostT=Math.max(t.boostT,.9),t.tricks=(t.tricks||0)+1,this.emit("trick",t)),t.trick=0),!1)}fallen(t){if(!(t.slamT&&t.slamBy&&this.takedown(t))){if(t.inv||t.shieldT||t.finish||t.out){this.clear(t),t.h=bn+5,t.vh=0,t.vs=Math.max(t.vs,this.cls.v*.4);return}this.wreck(t,null,0)}}clear(t){t.fly=null,t.trick=0;for(let e of this.track.jumps){let n=this.track.gap(e.s,t.dist);e.gap&&n>-12&&n<e.gap+12&&(t.dist+=e.gap+14-n)}}smash(t,e,n){if(!this.rocks.includes(t))return;let s=t.fall?uh(t,this.time-t.n,this.track.scalar(this.track.w,t.s),{}):null;this.remove(t.id),this.emit("smash",e,{q:t,x:s?s.x:t.x,h:s?s.h:t.r*.4}),n||this.tell({k:"rock",i:e.id,q:t.id})}remove(t){this.broken.add(t),this.rocks=this.rocks.filter(e=>e.id!==t)}pack(t){return[t.id,+t.s.toFixed(1),+t.x.toFixed(2),+t.r.toFixed(2),t.side,t.bomb?1:0,+t.n.toFixed(2)]}loosen(t){if(!Array.isArray(t)||t.length<7||!t.every(n=>typeof n=="number"&&isFinite(n))||this.broken.has(t[0])||this.rocks.some(n=>n.id===t[0])||this.rocks.length>400)return;let e={id:t[0],s:this.track.wrap(t[1]),x:se(t[2],-20,20),r:se(t[3],1,4),side:t[4]<0?-1:1,bomb:!!t[5],n:t[6],fall:1,solo:this.away};this.rocks.push(e),this.emit("fall",this.me,{q:e})}nature(t){if((this.fallT-=t)>0)return;let e=this.track,n=e.length,s=e.def.rocks===void 0?1:e.def.rocks;if(!s){this.fallT=60;return}if(this.fallT=(2.6+this.rnd()*3.6)/Math.max(.4,s),this.rocks.filter(a=>a.fall).length>13)return;let r=this.ships.filter(a=>!a.finish&&!a.out&&!a.wreckT).flatMap(a=>a.bot?[a]:[a,a,a,a]);if(r.length){for(let a=0;a<8;a++){let o=r[Math.floor(this.rnd()*r.length)],l=e.wrap(o.dist+Math.max(45,o.vs)*(2.7+this.rnd()*1.1)),c=e.scalar(e.w,l);if(l<130||l>n-270||Math.abs(e.scalar(e.k,l))>.0055||e.ext[0].cw[Math.floor(l/e.ds)%e.n]>.05||e.ext[1].cw[Math.floor(l/e.ds)%e.n]>.05||e.nearJump(l,25,120)||[-24,0,24].some(f=>e.scalar(e.tun,l+f)>0)||this.rocks.some(f=>Math.abs(e.gap(f.s,l))<24))continue;let h=this.pack({id:1e3+this.pid*1e3+this.fallN++,s:l,x:(this.rnd()*2-1)*(c-4),r:2+this.rnd()*1.3,side:this.rnd()<.5?-1:1,bomb:e.def.theme==="cinder"&&this.rnd()<.6,n:this.time});this.loosen(h),this.tell({k:"fall",i:this.me?this.me.id:0,v:[h]});return}this.fallT=.7}}give(t){let e=t.rank<=2,n=this.rnd(),s=e?{turbo:2,lance:1.6,mines:3,shield:3,wave:.2}:t.rank>=6?{turbo:3.5,lance:3,mines:.6,shield:1.2,wave:1.8}:{turbo:2.6,lance:3,mines:1.6,shield:1.8,wave:.8},r=0,a=0;for(let o of lm)r+=s[o];for(let o of lm)if(a+=s[o]/r,n<=a){t.item=o;break}t.item||(t.item="turbo"),t.ai.fire=1+this.rnd()*3,this.emit("pickup",t)}target(t,e){let n=null,s=e;for(let r of this.ships){let a=r.dist-t.dist;r!==t&&!r.wreckT&&!r.finish&&a>6&&a<s&&(s=a,n=r)}return n}use(t){let e=t.item;if(!e||t.wreckT||t.finish||this.state!=="race")return;t.item=null,e==="turbo"&&(t.boostT=2),e==="shield"&&(t.shieldT=6);let n=e==="lance"?this.target(t,320):null,s=t.id+"-"+this.pid+"-"+this.seq++;this.tell({k:"fire",i:t.id,item:e,d:t.dist,x:t.x,v:t.vs,id:s,to:n?n.id:-1}),this.launch(t,e,{d:t.dist,x:t.x,v:t.vs,id:s,to:n,age:0})}launch(t,e,{d:n,x:s,v:r,id:a,to:o,age:l}){if(e==="lance"){let c=Math.max(60,r)+75;this.missiles.push({id:a,dist:n+5+c*l,x:s,h:1.4,v:c,own:t,to:o,t:3.6-l})}if(e==="mines")for(let c=0;c<3;c++)this.mines.push({id:a+"."+c,dist:n-9-c*10,x:s+(c-1)*1.4,own:t,arm:.5-l,t:34-l,ph:c});if(e==="wave"){let c=Math.max(90,r)+95;this.waves.push({id:a,dist:n+14+c*l,own:t,v:c,t:2.6-l,hit:new Set([t])})}this.emit("fire",t,{item:e})}absorb(t){!t.item||t.wreckT||t.finish||(t.item=null,t.energy=Math.min(100,t.energy+18),this.emit("absorb",t))}hurt(t,e,n){return t.inv||t.shieldT||t.wreckT||t.finish?!1:(t.energy-=e*(1.25-.55*t.team.shield)*(t.human?1:.55),t.energy<=0&&this.wreck(t,n,0),!0)}wreck(t,e,n){t.energy=0,t.wreckT=2.4,t.item=null,t.boostT=0,t.vs*=.7,t.vx*=.4,t.vh=8,t.spin=0,t.slamT=0,n&&e&&this.credit(e),e&&e!==t&&(e.kos=(e.kos||0)+1),this.emit("wreck",t,{by:e,td:n}),this.tell({k:"wreck",i:t.id,by:e?e.id:-1,td:n})}takedown(t){return t.inv||t.shieldT||t.wreckT||t.finish||!t.slamBy?!1:(this.wreck(t,t.slamBy,1),!0)}credit(t){t.tds++,t.own&&!t.wreckT&&!t.finish&&(t.energy=Math.min(100,t.energy+25),t.boostT=Math.max(t.boostT,1.1))}strike(t,e,n,s,r,a){let o=!(t.inv||t.shieldT||t.wreckT);o&&(t.vs*=n,t.stun=.75,t.boostT=0,t.vh+=7,this.hurt(t,e,s)),this.emit("hit",t,{by:s,kind:r,real:o}),this.tell({k:"hit",i:t.id,by:s?s.id:-1,kind:r,id:a,real:o?1:0})}weapons(t){let e=this.track;for(let n of this.pads)n.off&&(n.off=Math.max(0,n.off-t));for(let n of this.missiles){n.t-=t;let s=n.dist;n.dist+=n.v*t;let[r,a]=e.bounds(n.dist,n.x),o=n.to&&!n.to.wreckT&&n.to.dist>n.dist-4?n.to.x:n.x;if(n.x=se(n.x+se(o-n.x,-20*t,20*t),r+.5,a-.5),n.own.own&&n.t>0){for(let l of this.rocks)if(!l.fall||this.time-l.n>Po){let c=e.gap(s,l.s);c>0&&c<n.dist-s+1&&Math.abs(l.x-n.x)<l.r+.6&&this.smash(l,n.own)}}for(let l of this.ships)l.own&&l!==n.own&&!l.wreckT&&n.t>0&&l.dist>s-3&&l.dist<n.dist+3&&Math.abs(l.x-n.x)<2.8&&(this.strike(l,26,.5,n.own,"lance",n.id),n.t=0)}this.missiles=this.missiles.filter(n=>n.t>0);for(let n of this.mines)if(n.t-=t,n.arm-=t,n.arm<0)for(let s of this.ships)s.own&&!s.wreckT&&!s.finish&&s.h<4.5&&n.t>0&&Math.abs(s.x-n.x)<2.7&&Math.abs(e.gap(s.dist,n.dist))<3.2&&(this.strike(s,20,.6,n.own,"mines",n.id),n.t=0);this.mines=this.mines.filter(n=>n.t>0);for(let n of this.waves){n.t-=t,n.dist+=n.v*t;for(let s of this.ships)if(s.own&&!n.hit.has(s)&&!s.wreckT&&!s.finish&&s.dist>n.own.dist&&s.dist<n.dist){if(n.hit.add(s),s.fly&&s.h>3)continue;this.strike(s,16,.62,n.own,"wave",n.id),s.vh+=12}}this.waves=this.waves.filter(n=>n.t>0)}collide(){let t=this.ships;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n];if(s.wreckT||r.wreckT)continue;let a=r.dist-s.dist;if(Math.abs(a)>7)continue;let o=r.x-s.x;if(Math.abs(o)>3.4||Math.abs(s.h-r.h+this.track.rise(s.dist)-this.track.rise(r.dist))>2.4)continue;let l=(3.4-Math.abs(o))*.5,c=o>=0?1:-1,h=(s.vx-r.vx)*c,f=s.own,u=r.own;if(f&&(s.x-=l*c*.6),u&&(r.x+=l*c*.6),h>0&&(f&&(s.vx-=c*h*.8),u&&(r.vx+=c*h*.8)),f&&(s.vx-=c*1.2),u&&(r.vx+=c*1.2),h>3&&!s.shove&&!r.shove){let m=s.vx*c,p=-r.vx*c,[y,g,x]=m>=p?[s,r,c]:[r,s,-c],b=x>0?y.abR:y.abL;s.shove=r.shove=.4,g.own&&!g.shieldT&&!g.inv&&(g.vx+=x*se(4+h*.75+b*5,0,19),g.slid=.5,g.slamT=1.7,g.slamBy=y,g.psi+=x*.05),y.own&&(y.vx-=x*h*.25),this.emit("slam",g,{by:y,hit:h})}if(Math.abs(a)>4){let[m,p]=a>0?[r,s]:[s,r];if(p.vs>m.vs){let y=(p.vs-m.vs)*.4;p.own&&(p.vs-=y),m.own&&(m.vs+=y*.8)}}(s.human||r.human)&&h>2.5&&this.emit("bump",s.human?s:r,{side:s.human?c:-c,hit:h,other:s.human?r:s})}}order(){let t=this.ships.slice().sort((e,n)=>e.finish&&n.finish?e.finish-n.finish:e.finish?-1:n.finish?1:n.dist-e.dist);t.forEach((e,n)=>{e.rank=n+1}),this.ranking=t}results(){this.order();let t=this.track.length*this.laps;return this.ranking.map(e=>({ship:e,time:e.finish||this.time+(t-e.dist)/(this.cls.v*.9),est:!e.finish,best:e.laps.length?Math.min(...e.laps):0}))}}});function I_(i){return Mf[i]?Mf[i]:Mf[i]=new Promise(t=>{let e=new Image,n=s=>{let r=new En(s);r.wrapS=r.wrapT=Os,r.anisotropy=oe?1:8,r.colorSpace=i.endsWith("_c")?fn:Fi,r.minFilter=bi,r.needsUpdate=!0,r.userData.keep=!0,t(r)};e.onload=()=>n(e),e.onerror=()=>{let s=document.createElement("canvas");s.width=s.height=4;let r=s.getContext("2d");r.fillStyle=i.endsWith("_n")?"rgb(128,128,255)":"#887766",r.fillRect(0,0,4,4),n(s)},e.src=P_(i)})}var oe,Mf,P_,pm,ga=us(()=>{Oi();oe=!!window.__tv&&!/[?&]full/.test(location.search)&&(/[?&]lite/.test(location.search)||/Tizen|SMART-TV|SmartTV|Web0S|\bTV\b/i.test(navigator.userAgent)||(()=>{try{return localStorage.getItem("perigee.lite")==="1"}catch{return!1}})()),Mf={},P_=i=>window.PERIGEE_TEX&&window.PERIGEE_TEX[i]||"tex/"+i+".jpg";pm=async i=>{let t={};return await Promise.all(i.map(async e=>{t[e]=await I_(e)})),t}});async function Ef(){let i=new AbortController,t=setTimeout(()=>i.abort(),8e3);try{let n=await(await fetch(Rn+"/races",{signal:i.signal,cache:"no-store"})).json();return Array.isArray(n)?n.filter(s=>s&&/^\d{6}$/.test(s.code)):[]}finally{clearTimeout(t)}}var ss,Rn,Ts,Tf,wh,Fo=us(()=>{ss=typeof window<"u"&&(window.__server||/^https?:$/.test(location.protocol)&&location.host)||"perigee.benshelock.workers.dev",Rn=(typeof window<"u"&&/^(localhost|127\.)/.test(ss)?"http://":"https://")+ss;Ts=i=>Math.round(i*100)/100,Tf=i=>Math.round(i*1e3)/1e3,wh=class{constructor(t,e=globalThis.WebSocket){this.on=t,this.WS=e,this.id=0,this.room=null,this.ws=null,this.off=0,this.rtt=0,this.racing=!1,this.done=!1}get live(){return!!this.ws&&this.ws.readyState===1}now(){return Date.now()+this.off}connect(t,e,n,s,r,a={}){this.close(),this.who={host:t,name:n,team:s,extra:a},this.open(t,e,n,s,r)}look(t){Object.assign(this.who,{name:t.name,team:t.team}),Object.assign(this.who.extra,{ship:t.ship,pilot:t.pilot}),this.send({t:"set",...t})}retry(){this.trying=!0,this.until=Date.now()+4e4,this.on({t:"drop"}),this.again(200)}again(t){clearTimeout(this.rt),this.rt=setTimeout(()=>{if(this.trying){if(Date.now()>this.until){this.fail("Could not get back into the race.");return}this.open(this.who.host,this.code,this.who.name,this.who.team,!1,!0)}},t)}fail(t){this.trying=!1,this.racing=!1,this.stop(),this.on({t:"lost",why:t})}open(t,e,n,s,r,a){let o=/^(localhost|127\.|192\.168\.|10\.)/.test(t),l=new URLSearchParams({v:"4",name:n,team:s,public:r?1:0,u:this.who.extra.u||"",title:this.who.extra.title||"",ship:this.who.extra.ship||"",pilot:this.who.extra.pilot||""});a&&(l.set("id",this.id),l.set("key",this.key),l.set("done",this.done?1:0));let c;try{c=this.ws=new this.WS(`${o?"ws":"wss"}://${t}/ws/${e||"new"}?${l}`)}catch{this.ws=null,a?this.again(1500):this.on({t:"lost",why:"Could not reach the server."});return}this.best=1e9,this.opened=!1;let h="",f=!1,u=m=>{if(this.ws===c){if(clearInterval(this.timer),clearTimeout(this.wait),h&&a){this.fail(h);return}if(a&&!f){this.ws=null,this.again(1500);return}if(this.racing&&this.id&&this.key){this.ws=null,this.retry();return}this.stop(),this.on({t:"lost",why:m})}};this.lose=u,this.heard=Date.now(),this.beat=Date.now(),this.wait=setTimeout(()=>{if(!f){let m=c;u("The server did not answer. Check your connection.");try{m.close()}catch{}}},a?6e3:1e4),c.onopen=()=>{this.opened=!0;for(let m=0;m<5;m++)setTimeout(()=>this.ping(),m*150);this.timer=setInterval(()=>this.ping(),2e3)},c.onmessage=m=>{let p;try{p=JSON.parse(m.data)}catch{return}if(this.ws===c){if(this.heard=Date.now(),p.t==="pong"){let y=Date.now()-p.c;this.rtt=y,this.best=Math.min(this.best+2,1e9),y<=this.best&&(this.best=y,this.off=p.s+y/2-Date.now());return}if(p.t==="no"){h=p.why;return}p.t==="you"&&(this.id=p.id,this.key=p.key,f=!0,clearTimeout(this.wait)),p.t==="lobby"&&(this.room=p,this.code=p.code,this.trying&&(this.trying=!1,this.on({t:"resumed"}))),p.t==="start"&&(this.racing=!0,this.done=!1),this.on(p)}},c.onclose=()=>u(h||(this.id?"Connection to the room was lost.":"Could not reach the server. Check your connection and the server address.")),c.onerror=()=>{}}ping(){let t=Date.now(),e=t-this.beat<3500;if(this.beat=t,e&&t-this.heard>7e3&&this.ws&&this.opened){let n=this.ws;this.lose("Connection to the room was lost.");try{n.close()}catch{}return}this.send({t:"ping",c:Date.now()})}send(t){t.t==="done"&&(this.done=!0),t.t==="back"&&(this.racing=!1),this.live&&this.ws.send(JSON.stringify(t))}stop(){clearTimeout(this.rt),this.trying=!1,this.racing=!1,clearInterval(this.timer),clearTimeout(this.wait),this.ws=null,this.id=0,this.room=null}close(){let t=this.ws;if(this.stop(),t)try{t.close(1e3)}catch{}}tick(t,e){if(!this.live)return;for(let s of t.outbox)this.send({t:"e",n:Tf(t.time),...s});if(t.outbox.length=0,(this.acc=(this.acc||0)+e)<1/15)return;this.acc%=1/15;let n=t.ships.filter(s=>s.own).map(s=>[s.id,Ts(s.dist),Ts(s.x),Ts(s.h+t.track.rise(s.dist)),Ts(s.vs),Ts(s.vx),Tf(s.psi),Ts(s.steer),Ts(s.abR-s.abL),Ts(s.thrust),(s.boostT>0?1:0)|(s.shieldT>0?2:0)|(s.wreckT>0?4:0)|(s.scrape>.6?8:0)|(s.inv>0?16:0)|(s.stun>0?32:0)|(s.fly?64:0)|(s.trick>0?128:s.trick<0?256:0),Math.round(s.energy),Ts(s.vh)]);n.length&&this.send({t:"s",n:Tf(t.time),s:n})}}});var Ma,Cf=us(()=>{Ma=class{constructor(t){this.lock=null,this.v=null;let e=()=>{document.visibilityState==="visible"&&this.ask()};document.addEventListener("visibilitychange",e);for(let n of["pointerdown","keydown"])addEventListener(n,()=>{this.ask(),this.sound()});if(t){let n=this.v=document.createElement("video");Object.assign(n,{src:t,loop:!0,muted:!0,playsInline:!0,autoplay:!0}),n.setAttribute("playsinline",""),n.setAttribute("title","Perigee"),n.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;object-fit:fill;z-index:-1;pointer-events:none;background:#0b0b0d",document.body.prepend(n),setInterval(()=>{this.ask();try{let s=window.webapis;s&&s.appcommon&&s.appcommon.setScreenSaver(s.appcommon.AppCommonScreenSaverState.SCREEN_SAVER_OFF)}catch{}},2e4)}this.ask()}async ask(){if(this.v&&this.v.paused){let t=this.v.play();t&&t.catch&&t.catch(()=>{})}if(!(this.lock||this.busy||!navigator.wakeLock)){this.busy=!0,setTimeout(()=>{this.busy=!1},4e3);try{(this.lock=await navigator.wakeLock.request("screen")).addEventListener("release",()=>{this.lock=null})}catch{}this.busy=!1}}sound(){if(this.v&&this.v.muted){this.v.muted=!1,this.v.volume=1;let t=this.v.play();t&&t.catch&&t.catch(()=>{this.v.muted=!0,this.ask()})}}get how(){return this.lock?"lock":this.v&&!this.v.paused?"video":""}}});var wa,Hn,Oo,tr,er,nr,Bo,Dm,Nm,nb,ib,sb,rb,km,ab,ob,lb,cb,Um,H2,Fm=us(()=>{wa=function(i,t){let s=i,r=Oo[t],a=null,o=0,l=null,c=[],h={},f=function(d,M){o=s*4+17,a=(function(w){let _=new Array(w);for(let A=0;A<w;A+=1){_[A]=new Array(w);for(let C=0;C<w;C+=1)_[A][C]=null}return _})(o),u(0,0),u(o-7,0),u(0,o-7),y(),p(),x(d,M),s>=7&&g(d),l==null&&(l=E(s,r,c)),b(l,M)},u=function(d,M){for(let w=-1;w<=7;w+=1)if(!(d+w<=-1||o<=d+w))for(let _=-1;_<=7;_+=1)M+_<=-1||o<=M+_||(0<=w&&w<=6&&(_==0||_==6)||0<=_&&_<=6&&(w==0||w==6)||2<=w&&w<=4&&2<=_&&_<=4?a[d+w][M+_]=!0:a[d+w][M+_]=!1)},m=function(){let d=0,M=0;for(let w=0;w<8;w+=1){f(!0,w);let _=er.getLostPoint(h);(w==0||d>_)&&(d=_,M=w)}return M},p=function(){for(let d=8;d<o-8;d+=1)a[d][6]==null&&(a[d][6]=d%2==0);for(let d=8;d<o-8;d+=1)a[6][d]==null&&(a[6][d]=d%2==0)},y=function(){let d=er.getPatternPosition(s);for(let M=0;M<d.length;M+=1)for(let w=0;w<d.length;w+=1){let _=d[M],A=d[w];if(a[_][A]==null)for(let C=-2;C<=2;C+=1)for(let I=-2;I<=2;I+=1)C==-2||C==2||I==-2||I==2||C==0&&I==0?a[_+C][A+I]=!0:a[_+C][A+I]=!1}},g=function(d){let M=er.getBCHTypeNumber(s);for(let w=0;w<18;w+=1){let _=!d&&(M>>w&1)==1;a[Math.floor(w/3)][w%3+o-8-3]=_}for(let w=0;w<18;w+=1){let _=!d&&(M>>w&1)==1;a[w%3+o-8-3][Math.floor(w/3)]=_}},x=function(d,M){let w=r<<3|M,_=er.getBCHTypeInfo(w);for(let A=0;A<15;A+=1){let C=!d&&(_>>A&1)==1;A<6?a[A][8]=C:A<8?a[A+1][8]=C:a[o-15+A][8]=C}for(let A=0;A<15;A+=1){let C=!d&&(_>>A&1)==1;A<8?a[8][o-A-1]=C:A<9?a[8][15-A-1+1]=C:a[8][15-A-1]=C}a[o-8][8]=!d},b=function(d,M){let w=-1,_=o-1,A=7,C=0,I=er.getMaskFunction(M);for(let F=o-1;F>0;F-=2)for(F==6&&(F-=1);;){for(let O=0;O<2;O+=1)if(a[_][F-O]==null){let B=!1;C<d.length&&(B=(d[C]>>>A&1)==1),I(_,F-O)&&(B=!B),a[_][F-O]=B,A-=1,A==-1&&(C+=1,A=7)}if(_+=w,_<0||o<=_){_-=w,w=-w;break}}},P=function(d,M){let w=0,_=0,A=0,C=new Array(M.length),I=new Array(M.length);for(let k=0;k<M.length;k+=1){let W=M[k].dataCount,V=M[k].totalCount-W;_=Math.max(_,W),A=Math.max(A,V),C[k]=new Array(W);for(let Rt=0;Rt<C[k].length;Rt+=1)C[k][Rt]=255&d.getBuffer()[Rt+w];w+=W;let it=er.getErrorCorrectPolynomial(V),bt=Bo(C[k],it.getLength()-1).mod(it);I[k]=new Array(it.getLength()-1);for(let Rt=0;Rt<I[k].length;Rt+=1){let ot=Rt+bt.getLength()-I[k].length;I[k][Rt]=ot>=0?bt.getAt(ot):0}}let F=0;for(let k=0;k<M.length;k+=1)F+=M[k].totalCount;let O=new Array(F),B=0;for(let k=0;k<_;k+=1)for(let W=0;W<M.length;W+=1)k<C[W].length&&(O[B]=C[W][k],B+=1);for(let k=0;k<A;k+=1)for(let W=0;W<M.length;W+=1)k<I[W].length&&(O[B]=I[W][k],B+=1);return O},E=function(d,M,w){let _=Dm.getRSBlocks(d,M),A=Nm();for(let I=0;I<w.length;I+=1){let F=w[I];A.put(F.getMode(),4),A.put(F.getLength(),er.getLengthInBits(F.getMode(),d)),F.write(A)}let C=0;for(let I=0;I<_.length;I+=1)C+=_[I].dataCount;if(A.getLengthInBits()>C*8)throw"code length overflow. ("+A.getLengthInBits()+">"+C*8+")";for(A.getLengthInBits()+4<=C*8&&A.put(0,4);A.getLengthInBits()%8!=0;)A.putBit(!1);for(;!(A.getLengthInBits()>=C*8||(A.put(236,8),A.getLengthInBits()>=C*8));)A.put(17,8);return P(A,_)};h.addData=function(d,M){M=M||"Byte";let w=null;switch(M){case"Numeric":w=nb(d);break;case"Alphanumeric":w=ib(d);break;case"Byte":w=sb(d);break;case"Kanji":w=rb(d);break;default:throw"mode:"+M}c.push(w),l=null},h.isDark=function(d,M){if(d<0||o<=d||M<0||o<=M)throw d+","+M;return a[d][M]},h.getModuleCount=function(){return o},h.make=function(){if(s<1){let d=1;for(;d<40;d++){let M=Dm.getRSBlocks(d,r),w=Nm();for(let A=0;A<c.length;A++){let C=c[A];w.put(C.getMode(),4),w.put(C.getLength(),er.getLengthInBits(C.getMode(),d)),C.write(w)}let _=0;for(let A=0;A<M.length;A++)_+=M[A].dataCount;if(w.getLengthInBits()<=_*8)break}s=d}f(!1,m())},h.createTableTag=function(d,M){d=d||2,M=typeof M>"u"?d*4:M;let w="";w+='<table style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: "+M+"px;",w+='">',w+="<tbody>";for(let _=0;_<h.getModuleCount();_+=1){w+="<tr>";for(let A=0;A<h.getModuleCount();A+=1)w+='<td style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: 0px;",w+=" width: "+d+"px;",w+=" height: "+d+"px;",w+=" background-color: ",w+=h.isDark(_,A)?"#000000":"#ffffff",w+=";",w+='"/>';w+="</tr>"}return w+="</tbody>",w+="</table>",w},h.createSvgTag=function(d,M,w,_){let A={};typeof arguments[0]=="object"&&(A=arguments[0],d=A.cellSize,M=A.margin,w=A.alt,_=A.title),d=d||2,M=typeof M>"u"?d*4:M,w=typeof w=="string"?{text:w}:w||{},w.text=w.text||null,w.id=w.text?w.id||"qrcode-description":null,_=typeof _=="string"?{text:_}:_||{},_.text=_.text||null,_.id=_.text?_.id||"qrcode-title":null;let C=h.getModuleCount()*d+M*2,I,F,O,B,k="",W;for(W="l"+d+",0 0,"+d+" -"+d+",0 0,-"+d+"z ",k+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',k+=A.scalable?"":' width="'+C+'px" height="'+C+'px"',k+=' viewBox="0 0 '+C+" "+C+'" ',k+=' preserveAspectRatio="xMinYMin meet"',k+=_.text||w.text?' role="img" aria-labelledby="'+T([_.id,w.id].join(" ").trim())+'"':"",k+=">",k+=_.text?'<title id="'+T(_.id)+'">'+T(_.text)+"</title>":"",k+=w.text?'<description id="'+T(w.id)+'">'+T(w.text)+"</description>":"",k+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',k+='<path d="',O=0;O<h.getModuleCount();O+=1)for(B=O*d+M,I=0;I<h.getModuleCount();I+=1)h.isDark(O,I)&&(F=I*d+M,k+="M"+F+","+B+W);return k+='" stroke="transparent" fill="black"/>',k+="</svg>",k},h.createDataURL=function(d,M){d=d||2,M=typeof M>"u"?d*4:M;let w=h.getModuleCount()*d+M*2,_=M,A=w-M;return cb(w,w,function(C,I){if(_<=C&&C<A&&_<=I&&I<A){let F=Math.floor((C-_)/d),O=Math.floor((I-_)/d);return h.isDark(O,F)?0:1}else return 1})},h.createImgTag=function(d,M,w){d=d||2,M=typeof M>"u"?d*4:M;let _=h.getModuleCount()*d+M*2,A="";return A+="<img",A+=' src="',A+=h.createDataURL(d,M),A+='"',A+=' width="',A+=_,A+='"',A+=' height="',A+=_,A+='"',w&&(A+=' alt="',A+=T(w),A+='"'),A+="/>",A};let T=function(d){let M="";for(let w=0;w<d.length;w+=1){let _=d.charAt(w);switch(_){case"<":M+="&lt;";break;case">":M+="&gt;";break;case"&":M+="&amp;";break;case'"':M+="&quot;";break;default:M+=_;break}}return M},S=function(d){d=typeof d>"u"?2:d;let w=h.getModuleCount()*1+d*2,_=d,A=w-d,C,I,F,O,B,k={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},W={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},V="";for(C=0;C<w;C+=2){for(F=Math.floor((C-_)/1),O=Math.floor((C+1-_)/1),I=0;I<w;I+=1)B="\u2588",_<=I&&I<A&&_<=C&&C<A&&h.isDark(F,Math.floor((I-_)/1))&&(B=" "),_<=I&&I<A&&_<=C+1&&C+1<A&&h.isDark(O,Math.floor((I-_)/1))?B+=" ":B+="\u2588",V+=d<1&&C+1>=A?W[B]:k[B];V+=`
`}return w%2&&d>0?V.substring(0,V.length-w-1)+Array(w+1).join("\u2580"):V.substring(0,V.length-1)};return h.createASCII=function(d,M){if(d=d||1,d<2)return S(M);d-=1,M=typeof M>"u"?d*2:M;let w=h.getModuleCount()*d+M*2,_=M,A=w-M,C,I,F,O,B=Array(d+1).join("\u2588\u2588"),k=Array(d+1).join("  "),W="",V="";for(C=0;C<w;C+=1){for(F=Math.floor((C-_)/d),V="",I=0;I<w;I+=1)O=1,_<=I&&I<A&&_<=C&&C<A&&h.isDark(F,Math.floor((I-_)/d))&&(O=0),V+=O?B:k;for(F=0;F<d;F+=1)W+=V+`
`}return W.substring(0,W.length-1)},h.renderTo2dContext=function(d,M){M=M||2;let w=h.getModuleCount();for(let _=0;_<w;_++)for(let A=0;A<w;A++)d.fillStyle=h.isDark(_,A)?"black":"white",d.fillRect(A*M,_*M,M,M)},h};wa.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};wa.createStringToBytes=function(i,t){let e=(function(){let s=ob(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),f=r(),u=String.fromCharCode(l<<8|c),m=h<<8|f;o[u]=m,a+=1}if(a!=t)throw a+" != "+t;return o})(),n=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};Hn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Oo={L:1,M:0,Q:3,H:2},tr={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},er=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^n},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return i[a-1]},s.getMaskFunction=function(a){switch(a){case tr.PATTERN000:return function(o,l){return(o+l)%2==0};case tr.PATTERN001:return function(o,l){return o%2==0};case tr.PATTERN010:return function(o,l){return l%3==0};case tr.PATTERN011:return function(o,l){return(o+l)%3==0};case tr.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case tr.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case tr.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case tr.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=Bo([1],0);for(let l=0;l<a;l+=1)o=o.multiply(Bo([1,nr.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case Hn.MODE_NUMBER:return 10;case Hn.MODE_ALPHA_NUM:return 9;case Hn.MODE_8BIT_BYTE:return 8;case Hn.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case Hn.MODE_NUMBER:return 12;case Hn.MODE_ALPHA_NUM:return 11;case Hn.MODE_8BIT_BYTE:return 16;case Hn.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case Hn.MODE_NUMBER:return 14;case Hn.MODE_ALPHA_NUM:return 13;case Hn.MODE_8BIT_BYTE:return 16;case Hn.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1){let m=0,p=a.isDark(f,u);for(let y=-1;y<=1;y+=1)if(!(f+y<0||o<=f+y))for(let g=-1;g<=1;g+=1)u+g<0||o<=u+g||y==0&&g==0||p==a.isDark(f+y,u+g)&&(m+=1);m>5&&(l+=3+m-5)}for(let f=0;f<o-1;f+=1)for(let u=0;u<o-1;u+=1){let m=0;a.isDark(f,u)&&(m+=1),a.isDark(f+1,u)&&(m+=1),a.isDark(f,u+1)&&(m+=1),a.isDark(f+1,u+1)&&(m+=1),(m==0||m==4)&&(l+=3)}for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(f,u)&&!a.isDark(f,u+1)&&a.isDark(f,u+2)&&a.isDark(f,u+3)&&a.isDark(f,u+4)&&!a.isDark(f,u+5)&&a.isDark(f,u+6)&&(l+=40);for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(u,f)&&!a.isDark(u+1,f)&&a.isDark(u+2,f)&&a.isDark(u+3,f)&&a.isDark(u+4,f)&&!a.isDark(u+5,f)&&a.isDark(u+6,f)&&(l+=40);let c=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1)a.isDark(u,f)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},s})(),nr=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),Bo=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let a=0;a<i.length-s;a+=1)r[a]=i[a+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=nr.gexp(nr.glog(n.getAt(a))+nr.glog(s.getAt(o)));return Bo(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=nr.glog(n.getAt(0))-nr.glog(s.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=nr.gexp(nr.glog(s.getAt(o))+r);return Bo(a,0).mod(s)},n},Dm=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},n=function(s,r){switch(r){case Oo.L:return i[(s-1)*4+0];case Oo.M:return i[(s-1)*4+1];case Oo.Q:return i[(s-1)*4+2];case Oo.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=n(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],f=a[c*3+1],u=a[c*3+2];for(let m=0;m<h;m+=1)l.push(t(f,u))}return l},e})(),Nm=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},nb=function(i){let t=Hn.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},ib=function(i){let t=Hn.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},sb=function(i){let t=Hn.MODE_8BIT_BYTE,e=i,n=wa.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},s},rb=function(i){let t=Hn.MODE_KANJI,e=i,n=wa.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},km=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},ab=function(){let i=0,t=0,e=0,n="",s={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(i=i<<8|o&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)n+="="}},s.toString=function(){return n},s},ob=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),s+=6}let o=n>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},lb=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,h,f){s[h*e+c]=f},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let h=2,f=o(h);c.writeByte(h);let u=0;for(;f.length-u>255;)c.writeByte(255),c.writeBytes(f,u,255),u+=255;c.writeByte(f.length-u),c.writeBytes(f,u,f.length-u),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,f=0,u=0,m={};return m.write=function(p,y){if(p>>>y)throw"length over";for(;f+y>=8;)h.writeByte(255&(p<<f|u)),y-=8-f,p>>>=8-f,u=0,f=0;u=p<<f|u,f=f+y},m.flush=function(){f>0&&h.writeByte(u)},m},o=function(c){let h=1<<c,f=(1<<c)+1,u=c+1,m=l();for(let b=0;b<h;b+=1)m.add(String.fromCharCode(b));m.add(String.fromCharCode(h)),m.add(String.fromCharCode(f));let p=km(),y=a(p);y.write(h,u);let g=0,x=String.fromCharCode(s[g]);for(g+=1;g<s.length;){let b=String.fromCharCode(s[g]);g+=1,m.contains(x+b)?x=x+b:(y.write(m.indexOf(x),u),m.size()<4095&&(m.size()==1<<u&&(u+=1),m.add(x+b)),x=b)}return y.write(m.indexOf(x),u),y.write(f,u),y.flush(),p.toByteArray()},l=function(){let c={},h=0,f={};return f.add=function(u){if(f.contains(u))throw"dup key:"+u;c[u]=h,h+=1},f.size=function(){return h},f.indexOf=function(u){return c[u]},f.contains=function(u){return typeof c[u]<"u"},f};return r},cb=function(i,t,e){let n=lb(i,t);for(let o=0;o<t;o+=1)for(let l=0;l<i;l+=1)n.setPixel(l,o,e(l,o));let s=km();n.write(s);let r=ab(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},Um=wa,H2=wa.stringToBytes});var Bm={};L0(Bm,{TV:()=>fb});async function fb(i,t){let e=new Ma("/s/awake.mp4"),{set:n,sound:s,renderer:r,scene:a,camera:o,tracks:l,esc:c,fmt:h,ORD:f}=i,u=document.querySelector("#tv"),m=U=>u.querySelector(U),p=new Map,y=K,g="",x=()=>"",b="lobby",P=3,E=2,T=2,S="",d=0,M=0,w=oe?.6:1,_=0,A=!1,C=[],I=0,F=!1,O=0,B=!0,k=null,W={n:0,t:0,all:0,frames:0},V=()=>l.find(n.track)||l.list[0],it=()=>[...p.values()],pt=()=>it().find(U=>!U.gone)||null,bt=U=>br(U.ship,U.name)||ni[U.team]||ni[0],Rt=(U,Z)=>Pt.send({...Z,to:U.id}),ot=()=>{let U=pt();Pt.send({t:"st",s:b,paused:A,lead:U?U.id:0,track:V().name,cls:zn[P].name,help:hb[T],rivals:Math.min(E,8-Math.max(1,p.size)),players:it().filter(Z=>!Z.gone).map(Z=>({id:Z.id,name:Z.name,ink:Sa[Z.slot]}))})},Mt=()=>[0,1,2,3].find(U=>!it().some(Z=>Z.slot===U)),Pt=new Pf(U=>{let Z=U.id&&p.get(U.id);if(U.t==="in"){if(Z&&U.v.length>=6){let[at,Y,dt,ut,Dt,Ut]=U.v;Z.in={steer:Math.max(-1,Math.min(1,at||0)),abL:Math.max(0,Math.min(1,Y||0)),abR:Math.max(0,Math.min(1,dt||0)),thrust:Math.max(0,Math.min(1,ut||0))},Z.use!==void 0&&Dt!==Z.use&&(Z.fire=1),Z.abs!==void 0&&Ut!==Z.abs&&(Z.soak=1),Z.use=Dt,Z.abs=Ut}return}if(U.t==="tv"){B=!0,S=U.code;for(let at of U.pads)p.has(at.id)||zt(at);for(let at of it())U.pads.some(Y=>Y.id===at.id)||St(at);z(),ot();return}if(U.t==="off"){B=!1,z();return}if(U.t==="join"){Z?(Object.assign(Z,U,{gone:0}),Z.shipObj&&(Z.shipObj.asleep=!1)):zt(U),s.sfx("pickup"),z(),ot();return}if(U.t==="set"&&Z){Z.name=U.name,Z.team=U.team,Z.ship=U.ship,Z.pilot=U.pilot,b==="lobby"&&Vt(),z(),ot();return}if(U.t==="left"&&Z){St(Z),z(),ot();return}U.t==="do"&&Z&&Z===pt()&&Xt(U.k,U.v)}),zt=U=>{let Z=Mt();Z!==void 0&&(p.set(U.id,{...U,slot:Z,in:{steer:0,abL:0,abR:0,thrust:0},gone:0}),b==="lobby"&&Vt())},St=U=>{U.gone=Date.now(),U.shipObj&&(U.shipObj.asleep=!0),b==="lobby"&&setTimeout(()=>{U.gone&&Date.now()-U.gone>3500&&b==="lobby"&&(p.delete(U.id),Vt(),z(),ot())},4e3)};function Xt(U,Z){if(!F){if(b==="lobby"){if(U==="track"&&(n.track=l.step(n.track,Z<0?-1:1),O=.6),U==="cls"&&(P=da[(da.indexOf(P)+(Z<0?3:1))%4]),U==="help"&&(T=(T+(Z<0?2:1))%3),U==="riv"&&(E=Om[(Om.indexOf(E)+(Z<0?3:1))%4]),U==="start"){Ee();return}s.sfx("move"),z(),ot();return}U==="again"&&b==="results"&&Ee(),U==="lobby"&&fe(),U==="pause"&&b==="race"&&(A=!A,s.engine(!1,0,0,0,0),z(),ot())}}let De=(U,Z)=>{F=!0;let at=document.querySelector("#veil");at.querySelector("span").textContent=U,at.className="",setTimeout(()=>{try{Z()}catch(Y){console.error(Y)}M=performance.now(),W.n=0,setTimeout(()=>{at.className="off",F=!1},60)},400)};function Vt(){let U=it().filter(Y=>!Y.gone),Z=U.length?U.map(bt):ni.slice(0,3),at=Z.length;k=Z.map((Y,dt)=>({id:dt,me:!1,team:Y,dist:-16-Math.abs(dt-(at-1)/2)*2.4,x:(dt-(at-1)/2)*5.6,h:bn+.4,psi:0,roll:0,pitch:0,steer:0,thrust:.25,boostT:0,shieldT:0,wreckT:0,spin:0,vs:0,stun:0,inv:0})),i.showField(k,k[0]),Yt()}function fe(){b="lobby",A=!1;for(let U of it())U.shipObj=null,U.gone&&p.delete(U.id);De("Docking",()=>{i.W.id!==n.track&&i.loadWorld(n.track),Vt(),s.play("menu"),z(),ot()})}function Ee(){let U=it().filter(Z=>!Z.gone);if(!(!U.length||F)){for(let Z of it())Z.gone&&p.delete(Z.id);De(V().name,()=>{i.W.id!==n.track&&i.loadWorld(n.track);let Z=U.map(dt=>({pid:dt.id,name:dt.name,team:dt.team,ship:dt.ship}));for(let dt=Z.length-1;dt>0;dt--){let ut=Math.floor(Math.random()*(dt+1));[Z[dt],Z[ut]]=[Z[ut],Z[dt]]}let at=[...Array(Math.min(E,8-Z.length))].map((dt,ut)=>({pid:0,team:ut%4,name:""})),Y=i.startCouch({cls:P,laps:i.W.def.laps,assist:[0,.45,.8][T],roster:[...at,...Z],pid:Z[0].pid});Y.hz=oe?60:100,Y.count=4.6,b="race",A=!1,I=0,W.n=W.all=W.frames=0,C=U.sort((dt,ut)=>dt.slot-ut.slot).map(dt=>{let ut=dt.shipObj=Y.ships.find(Dt=>Dt.pid===dt.id);return dt.fire=dt.soak=0,dt.wrecks=0,{p:dt,s:ut,lit:1,cam:{x:ut.x,psi:0,h:0,d:9,fov:60,roll:0,shake:0,t:0},msgT:0,hit:0,last:{}}}),Yt(),z(),ot()})}}function ie(){let U=i.race;b="results",A=!1,s.engine(!1,0,0,0,0),U.order();for(let Z of C)Rt(Z.p,{t:"res",track:i.W.id,name:i.W.def.name,cls:P,pos:Z.s.rank,n:U.ships.length,ms:Math.round(Z.s.finish*1e3),best:Math.round((Z.s.laps.length?Math.min(...Z.s.laps):0)*1e3),tds:Z.s.tds,wrecks:Z.p.wrecks});_=W.frames?Math.round(1e3/(W.all/W.frames)):0,z(),ot()}let Ne=U=>U<2?[[0,0,1,1]]:U===2?[[0,0,1,.5],[0,.5,1,.5]]:[[0,0,.5,.5],[.5,0,.5,.5],[0,.5,.5,.5],[.5,.5,.5,.5]],ge=0,ke=0;function Yt(){let U=n.gfx?1080:720,Z=Math.min(1,U/innerHeight)*w;ge=Math.max(320,Math.round(innerWidth*Z/2)*2),ke=Math.max(180,Math.round(innerHeight*Z/2)*2),r.setPixelRatio(1),r.setSize(ge,ke,!1);let at=Ne(b==="lobby"?1:C.length)[0];t.size(Math.round(ge*at[2]),Math.round(ke*at[3]));let Y=ke*at[3]*.9;for(let dt of[i.R,i.show])dt&&(dt.sparks.u.k.value=Y,dt.dust.u.k.value=Y);i.W.sky.stars.material.uniforms.px.value=Math.max(1,ke/1e3)}addEventListener("resize",Yt);function Ln(U){if(F||A||b!=="race"){W.t=W.n=0;return}if(U>1500||(W.t+=U,W.n++,W.all+=U,W.frames++,W.t<900||W.n<4))return;let Z=W.t/W.n,at=w;if(W.t=W.n=0,!(W.frames<8)){if(Z>30?w=Math.max(.28,w*Math.max(.55,Math.sqrt(26/Z))):oe&&Z<18.5&&W.frames>200&&w<1&&!W.top&&(w=Math.min(1,w*1.15),W.up=1),Z>30&&W.up&&(W.top=1),!oe&&Z>45&&w<.45){n.gfx&&(n.gfx=0,t.quality=0);try{localStorage.setItem("perigee.lite","1")}catch{}}w!==at&&Yt()}}let je='<svg viewBox="0 0 24 24"><path d="M3 3h7v3H6v4H3zM14 3h7v7h-3V6h-4zM3 14h3v4h4v3H3zM18 14h3v7h-7v-3h4z"/></svg>',en=()=>document.fullscreenElement||document.webkitFullscreenElement,rn=[0,1,2,3].map(()=>new y),ln=(U,Z)=>{let at=i.W,Y=[Math.round(U[0]*ge),Math.round((1-U[1]-U[3])*ke),Math.round(U[2]*ge),Math.round(U[3]*ke)];if(Z&&(at.sun.intensity=at.th.sunPow*.55*(.1+.9*Z.lit)),at.dust.u.cam.value.copy(o.position),at.sky.group.position.copy(o.position),o.aspect=Y[2]/Y[3],o.updateProjectionMatrix(),o.updateMatrixWorld(),oe)for(let dt of at.ter.group.children)dt.userData.far&&(dt.visible=dt.geometry.boundingSphere.center.distanceTo(o.position)-dt.geometry.boundingSphere.radius<850);t.render(a,o,Y)},$=null,Tn=new jt,Se=new y,Ae=new y,wt=new y;function Xe(U){if(!oe)return;if(!$){let at=document.createElement("canvas");at.width=at.height=64;let Y=at.getContext("2d"),dt=Y.createRadialGradient(32,32,3,32,32,32);dt.addColorStop(0,"rgba(0,0,0,.8)"),dt.addColorStop(1,"rgba(0,0,0,0)"),Y.fillStyle=dt,Y.fillRect(0,0,64,64),$=new dn(new yi(5.4,9).rotateX(-Math.PI/2),new Bs({map:new Ni(at),transparent:!0,depthWrite:!1}),8),$.frustumCulled=!1,a.add($)}let Z=0;for(let at of U){if(at.wreckT||Z>7)continue;let Y=i.W.track.frame(at.dist);Se.set(...Y.r).normalize(),Gt.set(...Y.u).normalize(),Ae.set(...Y.t).normalize().negate(),i.W.track.point(at.dist,at.x,.14,wt),Tn.makeBasis(Se,Gt,Ae).setPosition(wt),$.setMatrixAt(Z++,Tn)}$.count=Z,$.instanceMatrix.needsUpdate=!0}let Bt=new y,Gt=new y;function L(U){let Z=i.W;if(!Z)return;if(Z.u.time.value=d,t.out.uniforms.tm.value=d*60%100,b==="lobby"&&k){let ut=Z.track,Dt=Math.sin(d*.16)*.5,Ut=k.length;i.eyes(null),ut.point(-16+11.5+Ut*1.5,Dt*6+2,2.7,o.position),Gt.set(...ut.frame(-16).u),o.up.copy(Gt),ut.point(-16,4.4+Ut*.7,1.7,Bt),o.lookAt(Bt),o.fov=48,o.clearViewOffset(),Z.dust.u.k.value=0,t.out.uniforms.sp.value=0,t.out.uniforms.hit.value=0,Xe(k),i.drawField(i.show,k,d,U),ln([0,0,1,1],{lit:1});return}let at=i.race;if(!at)return;let Y=Ne(C.length),dt=[];C.forEach((ut,Dt)=>{o.aspect=Y[Dt][2]*ge/(Y[Dt][3]*ke),t.out.uniforms.sp.value=ut.sp||0,i.raceCamera(U||.016,d,ut.s,ut.cam,0),ut.sp=t.out.uniforms.sp.value,ut.hit*=Math.exp(-U*3.5),dt.push([o.position.clone(),o.quaternion.clone(),o.fov,Z.dust.u.vel.value.clone(),Z.dust.u.k.value]),rn[Dt].copy(o.position);let Ut=Z.track,Me=Math.floor(Ut.wrap(ut.s.dist)/Ut.ds/Ut.sunStep)%Ut.sunAt.length;ut.lit+=(Ut.sunAt[Me]*Ut.cave(Ut.wrap(ut.s.dist),ut.s.x)-ut.lit)*(1-Math.exp(-(U||1)*8))}),Z.lit=C[0].lit,i.eyes(rn.slice(0,C.length)),i.drawField(i.R,at.ships,d,U),i.R.pads.update(at.time),Xe(at.ships),C.forEach((ut,Dt)=>{let[Ut,Me,Dn,cn,Ls]=dt[Dt];o.position.copy(Ut),o.quaternion.copy(Me),o.fov=Dn,Z.dust.u.vel.value.copy(cn),Z.dust.u.k.value=Ls,t.out.uniforms.sp.value=ut.sp,t.out.uniforms.hit.value=ut.hit,ln(Y[Dt],ut)}),C.length===3&&(r.setRenderTarget(null),r.setScissor(ge/2,0,ge/2,ke/2),r.setScissorTest(!0),r.setClearColor("#000"),r.clear(),r.setScissorTest(!1))}let v=new kt("#ffb060"),N=new kt("#fff"),H=new y,q=(U,Z,at=2)=>{U.msgT=at;let Y=U.el&&U.el.querySelector(".ms");Y&&(Y.textContent=Z,Y.className="ms on")},nt=(U,Z)=>Rt(U.p,{t:"buzz",ms:Z});function rt(){let U=i.race,Z=i.R,at=i.W.track;for(let Y of U.events){if(Y.type==="count"){s.sfx("count"),C.forEach(cn=>q(cn,String(Y.n),.9));continue}if(Y.type==="go"){s.sfx("go"),C.forEach(cn=>{q(cn,"Go",1),nt(cn,120)});continue}if(i.shared(Y))continue;let dt=Y.ship,ut=C.find(cn=>cn.s===dt),Dt=Y.by&&C.find(cn=>cn.s===Y.by),Ut=Math.min(...C.map(cn=>Math.abs(cn.s.dist-dt.dist))),Me=ut?.9:Math.max(0,1-Ut/140)*.6,Dn=Ut<260;if(Dn){at.point(dt.dist,dt.x,dt.h,Bt);let cn=at.frame(dt.dist);Gt.set(...cn.u),H.set(...cn.t).multiplyScalar(dt.vs*.7)}switch(Y.type){case"wall":s.sfx("wall",Me*Math.min(1,(Y.hit||10)/14)),ut&&(ut.cam.shake+=.35,nt(ut,70)),Dn&&Z.sparks.burst(Bt,H,Gt,v,14,14,.6,.5);break;case"smash":ut&&(ut.cam.shake+=.8,ut.hit=Math.max(ut.hit,dt.shieldT?.1:.45),nt(ut,150));break;case"jump":ut&&(s.sfx("jump",.7),nt(ut,50),ut.p.told||(ut.p.told=1,q(ut,"Hold a side in the air: barrel roll",2.6)));break;case"roll":ut&&s.sfx("roll",.8);break;case"ring":ut&&(s.sfx("ring",.8),nt(ut,50));break;case"trick":ut&&(s.sfx("trick",.8),q(ut,"Barrel roll! Boost",1.4),nt(ut,80));break;case"bump":s.sfx("bump",Me),ut&&(ut.cam.shake+=.14,nt(ut,35));break;case"slam":s.sfx("slam",ut||Dt?.8:Me),ut&&(ut.cam.shake+=.5,nt(ut,110)),Dt&&nt(Dt,60),Dn&&Z.sparks.burst(Bt,H,Gt,v,16,15,.6,.5);break;case"boost":s.sfx("boost",Me),ut&&nt(ut,40);break;case"pickup":ut&&s.sfx("pickup",.7);break;case"absorb":ut&&s.sfx("absorb");break;case"fire":s.sfx(Y.item,Me);break;case"hit":s.sfx(Y.real?"hit":"bump",Me),Dn&&Y.real&&Z.sparks.burst(Bt,H,Gt,v,36,24,1.2,.8),ut&&Y.real&&(ut.cam.shake+=.9,ut.hit=1,nt(ut,220),q(ut,Y.by&&Y.by!==dt?Y.by.name+" hit you":"Your own mine")),Dt&&Dt!==ut&&Y.real&&q(Dt,"Hit "+dt.name);break;case"wreck":s.sfx("wreck",Math.max(Me,ut?1:0)),Dn&&Z.sparks.burst(Bt,H,Gt,v,70,32,2.2,1.2),ut&&(ut.p.wrecks++,ut.cam.shake+=1.6,ut.hit=1,nt(ut,450),q(ut,Y.td&&Y.by?Y.by.name+" took you out":"Wrecked",2.4)),Dt&&Dt!==ut&&(q(Dt,(Y.td?"Takedown! ":"Wrecked ")+dt.name,2.6),Y.td&&s.sfx("takedown"),nt(Dt,160));break;case"land":ut&&(s.sfx("land",.6),ut.cam.shake+=.2);break;case"lap":ut&&(s.sfx("lap",.7),q(ut,dt.lap===U.laps-1?"Final lap":h(Y.lap),2));break;case"finish":ut&&(s.sfx("finish"),q(ut,f[dt.rank],60),nt(ut,250),I||(I=U.time+45));break;default:}}}function z(){if(u.className=b+(b==="race"?" n"+C.length:""),b==="lobby"){let Y=pt(),dt=V(),ut=it();u.innerHTML=`<div class="lob"><h1>Perigee</h1>${S&&B?`<div class="how"><div class="qr">${ub(`${Rn}/t/${S}`.toUpperCase())}</div><div><p class="big">Point your phone\u2019s camera here</p><p>or open <b>${c(Rn.replace(/^https?:\/\//,""))}/pad</b><br>and enter</p><p class="code">${c(S)}</p></div></div>${x()}`:`<p class="big">${B?"Getting a code":"Reconnecting"}</p>`}<div class="slots">${[0,1,2,3].map(Dt=>{let Ut=ut.find(Me=>Me.slot===Dt);return Ut?`<div class="slot on" style="border-color:${Sa[Dt]}">${Ut.pilot?Ro(Ut.pilot,44):`<i style="background:${Sa[Dt]}"></i>`}<b>${c(Ut.name)}</b></div>`:'<div class="slot">Free</div>'}).join("")}</div></div><div class="pickd"><svg viewBox="0 0 220 220"><path fill="none" stroke="#f5f1e8" stroke-width="7" stroke-linejoin="round" d="${i.mapPath()}"/></svg><div><b>${c(dt.name)}</b><p>${zn[P].name} class, ${dt.laps} lap${dt.laps>1?"s":""}, ${Math.min(E,8-Math.max(1,ut.length))||"no"} computer rivals</p><p>${Y?`${c(Y.name)} picks the race and starts it`:"Up to four players"}</p></div></div>${_?`<p class="fps">Last race: ${_} frames a second, picture ${ge} \xD7 ${ke}${oe?", light graphics":""}${e.how?"":", screen may sleep"}</p>`:""}`;return}let U=Ne(C.length);if(b==="race"){u.innerHTML=C.map((Y,dt)=>`<div class="view" style="left:${U[dt][0]*100}%;top:${U[dt][1]*100}%;width:${U[dt][2]*100}%;height:${U[dt][3]*100}%"><div class="ps"></div><div class="lp"></div><div class="nm" style="background:${Sa[Y.p.slot]}">${c(Y.p.name)}</div><div class="sp"></div><div class="en"><i></i></div><div class="it"></div><div class="ms"></div></div>`).join("")+`<canvas class="map m${C.length}" width="220" height="220"></canvas>${A?`<div class="pau"><b>Paused</b>${x()}</div>`:""}`,C.forEach((Y,dt)=>{Y.el=u.children[dt],Y.last={}});return}let Z=i.race,at=new Map(C.map(Y=>[Y.s,Y.p]));u.innerHTML=`<div class="res"><h1>${c(C.length>1||Z.ships.length>1?Z.results()[0].ship.name+" wins":"Finished")}</h1><table><tr><th></th><th>${c(i.W.def.name)}</th><th>Time</th><th>Best lap</th><th>Takedowns</th></tr>${Z.results().map((Y,dt)=>{let ut=at.get(Y.ship);return`<tr${ut?` style="background:${Sa[ut.slot]};color:#0b0b0d"`:""}><td>${dt+1}</td><td>${c(Y.ship.name)}</td><td>${Y.ship.finish?h(Y.time):ut?"Out of time":"Still racing"}</td><td>${h(Y.best)}</td><td>${Y.ship.tds||""}</td></tr>`}).join("")}</table><p>${pt()?c(pt().name)+" can race again or change the track":""}</p>${x()}</div>`}let X={turbo:"Turbo",lance:"Missile",mines:"Mines",shield:"Shield",wave:"Gravity wave"},ct=0,xt=null,D=null;function J(U){let Z=i.race;for(let at of C){let Y=at.s,dt=at.last,ut=at.el,Dt=(Ut,Me,Dn)=>{dt[Ut]!==Me&&(dt[Ut]=Me,Dn(Me))};ut&&(Dt("r",Y.rank,Ut=>{ut.children[0].innerHTML=`${Ut}<i>/${Z.ships.length}</i>`}),Dt("l",Math.min(Z.laps,Y.lap+1),Ut=>{ut.children[1].textContent=`Lap ${Ut} of ${Z.laps}`}),Dt("v",Math.round(Math.abs(Y.vs)*.36)*10,Ut=>{ut.children[3].textContent=Ut}),Dt("e",Math.round(Y.energy/2)*2,Ut=>{ut.children[4].firstChild.style.width=Ut+"%",ut.children[4].className=Ut<30?"en low":"en"}),Dt("i",Y.item,Ut=>{ut.children[5].textContent=Ut?X[Ut]||Ut:"",Rt(at.p,{t:"item",v:Ut?X[Ut]||Ut:""})}),at.msgT>0&&(at.msgT-=U)<=0&&(ut.children[6].className="ms"))}for(let at of C){let Y=at.s.rank+","+Math.min(Z.laps,at.s.lap+1);at.said!==Y&&(at.said=Y,Rt(at.p,{t:"pos",v:at.s.rank,n:Z.ships.length,lap:Math.min(Z.laps,at.s.lap+1),laps:Z.laps}))}if((ct+=U)>(oe?.3:.12)){ct=0;let at=m(".map");if(!at)return;let Y=at.getContext("2d");D!==i.W&&(D=i.W,xt=new Path2D(i.mapPath())),Y.clearRect(0,0,220,220),Y.lineJoin="round",Y.strokeStyle="rgba(0,0,0,.6)",Y.lineWidth=14,Y.stroke(xt),Y.strokeStyle="#f5f1e8",Y.lineWidth=6,Y.stroke(xt);let dt=(ut,Dt,Ut)=>{i.W.track.point(ut.dist,ut.x,0,Bt);let Me=i.mapPts.at(Bt.x,Bt.z);Y.beginPath(),Y.arc(Me[0],Me[1],Dt,0,7),Y.fillStyle=Ut,Y.fill(),Y.strokeStyle="#0b0b0d",Y.lineWidth=3,Y.stroke()};for(let ut of Z.ships)ut.human||dt(ut,7,"#8d8a86");for(let ut of C)dt(ut.s,12,Sa[ut.p.slot])}}function j(U){d+=U,i.input.poll(U);let Z=i.input.hit,at=i.input.nav;if(Object.keys(Z).length&&s.start(),F||(b==="lobby"?(at.left&&Xt("track",-1),at.right&&Xt("track",1),Z.a&&pt()&&Ee()):b==="results"?(Z.a&&Ee(),(Z.b||Z.back)&&fe()):(Z.menu||A&&Z.a)&&Xt("pause")),O>0&&(O-=U)<=0&&b==="lobby"&&i.W.id!==n.track&&De(V().name,()=>{i.loadWorld(n.track),Vt(),z()}),b==="race"&&!F&&!A){let Y=i.race;for(let Dt of C){let Ut=Dt.p,Me=Dt.s;Ut.fire&&(Ut.fire=0,Me.finish||Y.use(Me)),Ut.soak&&(Ut.soak=0,Me.finish||Y.absorb(Me)),!Ut.gone&&!Me.finish&&!Me.out&&Object.assign(Me.in,Ut.in)}Y.update(U),rt();let dt=C.filter(Dt=>!Dt.s.finish&&!Dt.s.out);I&&Y.time>I&&dt.forEach(Dt=>{Dt.s.out=!0}),!dt.length||C.every(Dt=>Dt.s.finish||Dt.s.out)?(ht+=U,ht>3&&(ht=0,ie())):ht=0,C.every(Dt=>Dt.p.gone)&&!A&&(A=!0,z());let ut=C.reduce((Dt,Ut)=>Dt+Ut.s.vs/Y.cls.v,0)/C.length;s.engine(!0,ut,C[0].s.thrust,C.some(Dt=>Dt.s.boostT>0),Math.max(...C.map(Dt=>Dt.s.scrape)))}(!F||b!=="race")&&L(A?0:U),b==="race"&&!F&&J(U)}let ht=0,ft=U=>{requestAnimationFrame(ft);let Z=U-M;M=U,!(Z<=0)&&(Ln(Z),j(Math.min(.075,Z/1e3)))};addEventListener("keydown",U=>{s.start(),(U.keyCode===10009||U.key==="XF86Back")&&b!=="lobby"&&(U.preventDefault(),fe())}),addEventListener("click",()=>s.start()),x=()=>en()?"":`<button class="fsb">${je}Full screen</button>${g?`<p class="okp">${g}</p>`:""}`,u.addEventListener("click",U=>{U.target.closest(".fsb")&&(U.stopPropagation(),Lt())});for(let U of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(U,()=>{g="",z(),Yt()});let vt=()=>{g="This TV\u2019s browser won\u2019t allow it. Look for full screen in the browser\u2019s own menu.",z()},Lt=()=>{let U=document.documentElement,Z=U.requestFullscreen||U.webkitRequestFullscreen;if(!en()){if(!Z){vt();return}try{let at=Z.call(U);at&&at.catch&&at.catch(vt)}catch{vt()}}};addEventListener("keydown",U=>{U.key==="Enter"&&!en()&&!g&&Lt()}),Vt(),z(),L(0),s.play("menu"),document.querySelector("#veil").className="off",l.refresh().then(()=>{l.find(n.track)||(n.track=l.list[0].id),b==="lobby"&&z()}),M=performance.now(),window.__ready=!0,window.__test?window.__tvg={G:i,P:p,tick:j,frame:L,command:Xt,get mode(){return b},get views(){return C},get code(){return S},get busy(){return F},results:ie,size:Yt,get wh(){return[ge,ke,w]}}:requestAnimationFrame(ft)}var Om,hb,Sa,Pf,ub,zm=us(()=>{Oi();Fm();Fo();Lo();ga();Co();Cf();Om=[0,2,4,7],hb=["Off","Some","Strong"],Sa=["#ff5a2a","#2ec4d6","#f7c81e","#b8f03a"],Pf=class{constructor(t){this.on=t,this.key="",this.code="",this.open()}open(){let t=/^(localhost|127\.|192\.168\.|10\.)/.test(ss),e;try{e=this.ws=new WebSocket(`${t?"ws":"wss"}://${ss}/tvws/${this.code||"new"}?tv=${this.key}`)}catch{this.again();return}e.onmessage=n=>{if(this.ws!==e)return;let s=n.data,r=s.indexOf("I");if(r>0&&r<4&&s.charCodeAt(0)<58){this.on({t:"in",id:+s.slice(0,r),v:s.slice(r+1).split(",").map(Number)});return}let a;try{a=JSON.parse(s)}catch{return}if(a.t==="no"){this.code=this.key="";return}a.t==="tv"&&(this.code=a.code,this.key=a.key),this.on(a)},e.onclose=()=>{this.ws===e&&(this.on({t:"off"}),this.again())},clearInterval(this.iv),this.iv=setInterval(()=>this.send({t:"ping"}),25e3)}again(){this.ws=null,clearTimeout(this.rt),this.rt=setTimeout(()=>this.open(),1500)}send(t){this.ws&&this.ws.readyState===1&&this.ws.send(JSON.stringify(t))}},ub=i=>{let t=Um(0,"L");t.addData(i,"Alphanumeric"),t.make();let e=t.getModuleCount(),n="";for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.isDark(s,r)&&(n+=`M${r} ${s}h1v1h-1z`);return`<svg viewBox="-3 -3 ${e+6} ${e+6}" shape-rendering="crispEdges"><path fill="#fff" d="M-3-3h${e+6}v${e+6}h-${e+6}z"/><path d="${n}"/></svg>`}});Oi();var _r=Math.PI/180,Bi=[{id:"canyon",theme:"rust",name:"Rust Canyon",place:"Red desert world, late afternoon",laps:3,lift:2,pit:[-250,-104],splits:[{seg:1,elev:5},{seg:5,elev:9,tun:1}],jumps:[{seg:2,at:345,type:"drop"},{seg:6,at:235,type:"gap"},{seg:8,at:120,type:"hop"},{seg:10,at:130,type:"gap"}],segs:[{L:528.2,w:15},{L:461,y:100,b:10,p:2,w:14},{L:562.4,p:9.68,b:0},{L:213,y:-53,b:-14,p:0},{L:270.2,b:0,tun:1,w:12},{L:697,y:175,b:12,p:-4,w:14},{L:607.5,p:-6,b:0,w:16},{L:312,y:-48,b:-15,p:3,w:11.5},{L:245,b:0},{L:520,y:94,b:15,p:0,w:16},{L:408.7,p:-3,b:0},{L:516,y:92,b:16,p:0,w:13},{L:346.2,b:0,w:15}]},{id:"rift",theme:"cinder",name:"Cinder Rift",place:"Volcanic moon, lava below",laps:3,lift:2,pit:[-250,-104],splits:[{seg:1,elev:6},{seg:5,elev:-6,tun:1}],jumps:[{seg:2,at:230,type:"gap"},{seg:0,at:280,type:"hop"},{seg:8,at:110,type:"gap"},{seg:10,at:110,type:"gap"},{seg:10,at:380,type:"gap"}],segs:[{L:672.8,w:14},{L:435,y:-109,b:-10},{L:421.5,p:-12.53,b:0},{L:338,y:66,b:14,p:0,w:11.5},{L:217.3,b:0,w:14},{L:664,y:-168,b:-12,p:4},{L:381.9,b:0,tun:1,w:12},{L:273,y:43,b:14,p:7,w:14},{L:341.1,p:-6,b:0},{L:657,y:-98,b:-16,p:0,w:16},{L:627.1,b:0,p:4},{L:464,y:-94,b:-15,p:0,w:13},{L:371.8,b:0,w:14}]},{id:"gorge",theme:"glass",name:"Glass Gorge",place:"Frozen moon of a ringed giant",laps:3,lift:2,pit:[-250,-104],splits:[{seg:1,elev:7,tun:1},{seg:7,elev:6}],jumps:[{seg:2,at:230,type:"gap"},{seg:4,at:230,type:"drop"},{seg:8,at:220,type:"hop"},{seg:10,at:110,type:"gap"},{seg:10,at:390,type:"hop"}],segs:[{L:481.2,w:15},{L:562,y:140,b:12,p:3,w:14},{L:423,b:0,p:-5.01},{L:321,y:-75,b:-14,p:-6,w:12},{L:384.8,b:0,p:0,w:15},{L:401,y:100,b:14},{L:456.3,b:0,tun:1,w:12},{L:602,y:150,b:10,p:-5,w:14},{L:390.6,b:0,p:0},{L:332,y:-84,b:-15,p:5,w:11.5},{L:561.5,b:0,w:16},{L:538,y:129,b:16,p:0,w:14},{L:277.2,b:0,w:15}]}],gf={rust:{now:"canyon",name:"Rust Canyon (first layout)",len:4420},cinder:{now:"rift",name:"Cinder Rift (first layout)",len:4577},glass:{now:"gorge",name:"Glass Gorge (first layout)",len:5244}},g_=["gap","drop","hop"],im=(i,t=.3)=>{let e=1/(1-t);return i<t?e*i*i/(2*t):i>1-t?1-e*(1-i)*(1-i)/(2*t):e*(i-t/2)},Mi=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),Eo=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],mf=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],lh=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},oh=(i,t,e)=>{let n=Math.cos(e),s=Math.sin(e),r=Eo(t,i),a=mf(t,i)*(1-n);return[0,1,2].map(o=>i[o]*n+r[o]*s+t[o]*a)};function pf(i){let t=[],e=[0,0,0],n=0,s=0,r=0,a=0,o=i[0].w||13,l=0;for(let c of i){let h=Math.max(4,Math.round(c.L/2)),f=c.L/h,u=n+(c.y||0)*_r,m=c.p===void 0?s:c.p*_r,p=c.cork||c.b===void 0?r:c.b*_r,y=c.w||o,g=x=>{let b=im(x),P=n+(u-n)*b,E=s+(m-s)*Mi(0,1,x),T=[Math.sin(P)*Math.cos(E),Math.sin(E),-Math.cos(P)*Math.cos(E)],S=[Math.cos(P),0,Math.sin(P)],d=Eo(S,T);if(c.loop){let w=c.loop*_r,_=lh([0,1,2].map(C=>S[C]*Math.cos(w)+T[C]*Math.sin(w))),A=Math.PI*2*im(x,.35);T=oh(T,_,A),d=oh(d,_,A)}let M=a+(c.cork?r+c.cork*_r*Mi(0,1,x):r+(p-r)*Mi(0,.5,x));return{T,N:oh(d,T,M)}};for(let x=0;x<h;x++){let b=g(x/h),P=g((x+.5)/h);t.push({p:e,T:b.T,N:b.N,s:l,w:o+(y-o)*Mi(0,1,x/h),tun:c.tun?1:0,loop:c.loop?1:0,cork:c.cork?1:0}),e=[e[0]+P.T[0]*f,e[1]+P.T[1]*f,e[2]+P.T[2]*f],l+=f}n=u,s=m,r=p,o=y,c.cork&&(a+=c.cork*_r)}return{out:t,end:e,len:l}}function x_(i,t){let e=s=>s[0][0]*(s[1][1]*s[2][2]-s[1][2]*s[2][1])-s[0][1]*(s[1][0]*s[2][2]-s[1][2]*s[2][0])+s[0][2]*(s[1][0]*s[2][1]-s[1][1]*s[2][0]),n=e(i);return[0,1,2].map(s=>e(i.map((r,a)=>r.map((o,l)=>l===s?t[a]:o)))/n)}function sm(i){let t=i.length,e=48,n=[],s=o=>i[(o%t+t)%t],r=["x","y","z","w"];for(let o=0;o<t;o++)for(let l=0;l<e;l++){let c=l/e,h=(1-c)**3/6,f=(3*c**3-6*c*c+4)/6,u=(-3*c**3+3*c*c+3*c+1)/6,m=c**3/6,p=-((1-c)**2)/2,y=(3*c*c-4*c)/2,g=(-3*c*c+2*c+1)/2,x=c*c/2,b=1-c,P=3*c-2,E=1-3*c,T=c,S={u:o+c};for(let M of r){let[w,_,A,C]=[s(o-1)[M]||0,s(o)[M]||0,s(o+1)[M]||0,s(o+2)[M]||0];S[M]=h*w+f*_+u*A+m*C,S[M+"1"]=p*w+y*_+g*A+x*C,S[M+"2"]=b*w+P*_+E*A+T*C}let d=Math.hypot(S.x1,S.z1)||1e-6;S.k=(S.x1*S.z2-S.z1*S.x2)/d**3,S.tun=s(Math.round(S.u)).tun?1:0,n.push(S)}let a=0;return n.forEach((o,l)=>{o.s=a;let c=n[(l+1)%n.length];a+=Math.hypot(c.x-o.x,c.y-o.y,c.z-o.z)}),{raw:n,len:a,SUB:e}}function v_(i){let{raw:t,len:e}=sm(i.points),n=t.length,s=e/n,r=Math.max(1,Math.round(26/s)),a=t.map(l=>Math.max(-16,Math.min(16,l.k*2300))*_r);return{out:t.map((l,c)=>{let h=0;for(let p=-r;p<=r;p++)h+=a[(c+p+n)%n];h/=r*2+1;let f=lh([l.x1,l.y1,l.z1]),u=Math.hypot(f[0],f[2])||1,m=[-f[2]/u,0,f[0]/u];return{p:[l.x,l.y,l.z],T:f,N:oh(Eo(m,f),f,h),s:l.s,w:Math.max(9,Math.min(19,l.w||14)),tun:l.tun,loop:0,cork:0}}),end:[0,0,0],len:e,raw:t}}var Ao=class{constructor(t){if(this.def=t,t.points){let o=v_(t);this.raw=o.raw,this.sample(o.out,o.end,o.len,o.out[0].p),this.buildSplits(t),this.buildJumps(t);return}let e=t.segs.map(o=>({...o})),n=e.map((o,l)=>[l,"L"]).filter(([o])=>!e[o].y&&!e[o].loop&&!e[o].cork);n.push([t.lift,"p"]);for(let o=0;o<20;o++){let l=pf(e).end;if(Math.hypot(...l)<.02)break;let c=n.map(([u,m])=>{let p=m==="L"?1:.1;e[u][m]+=p;let y=pf(e).end;return e[u][m]-=p,y.map((g,x)=>(g-l[x])/p*(m==="L"?1:.06))}),h=[0,1,2].map(u=>[0,1,2].map(m=>c.reduce((p,y)=>p+y[u]*y[m],u===m?1e-4:0))),f=x_(h,l.map(u=>-u));n.forEach(([u,m],p)=>{e[u][m]+=(c[p][0]*f[0]+c[p][1]*f[1]+c[p][2]*f[2])*(m==="L"?1:.06)})}this.segs=e;let{out:s,end:r,len:a}=pf(e);this.sample(s,r,a,r),this.buildSplits(t),this.buildJumps(t)}sample(t,e,n,s){this.residual=Math.hypot(...e);let r=this.n=Math.round(n/2);this.length=n,this.ds=n/r;let a=()=>new Float32Array(r*3),o=()=>new Float32Array(r);Object.assign(this,{P:a(),T:a(),U:a(),R:a(),k:o(),kn:o(),w:o(),tun:o(),loop:o(),cork:o()});let l=0;for(let u=0;u<r;u++){let m=u*this.ds;for(;l<t.length-1&&t[l+1].s<=m;)l++;let p=t[l],y=t[(l+1)%t.length],g=l+1<t.length?t[l+1].s:n,x=(m-p.s)/(g-p.s),b=(M,w)=>[0,1,2].map(_=>M[_]+(w[_]-M[_])*x),P=l+1<t.length?y.p:s,E=b(p.p,P).map((M,w)=>M-e[w]*(m/n)),T=lh(b(p.T,y.T)),S=b(p.N,y.N),d=lh(Eo(T,S));S=Eo(d,T),this.P.set(E,u*3),this.T.set(T,u*3),this.U.set(S,u*3),this.R.set(d,u*3),this.w[u]=p.w+((l+1<t.length?y.w:t[0].w)-p.w)*x,this.tun[u]=p.tun,this.loop[u]=p.loop,this.cork[u]=p.cork}let c=o(),h=o(),f=(u,m)=>(m=(m%r+r)%r*3,[u[m],u[m+1],u[m+2]]);for(let u=0;u<r;u++){let m=f(this.T,u-1),p=f(this.T,u+1),y=[0,1,2].map(g=>(p[g]-m[g])/(2*this.ds));c[u]=mf(y,f(this.R,u)),h[u]=mf(y,f(this.U,u))}for(let u=0;u<r;u++){let m=0,p=0;for(let y=-4;y<=4;y++){let g=(u+y+r)%r;m+=c[g],p+=h[g]}this.k[u]=m/9,this.kn[u]=p/9}this._f={p:[0,0,0],t:[0,0,0],u:[0,0,0],r:[0,0,0]}}buildSplits(t){let e=this.n,n=()=>new Float32Array(e);this.ext=[0,1].map(()=>({gap:n(),cw:n(),el:n()})),this.splits=[];let s;if(this.segs){let r=0,a=this.segs.map(l=>{let c=r;return r+=l.L,c}),o=this.length/r;s=(t.splits||[]).map(l=>{let c=this.segs[l.seg];return{...l,from:a[l.seg]*o,to:(a[l.seg]+c.L)*o,right:c.y>0}})}else s=t.points.map((r,a)=>r.cut?this.bend(a,r):null).filter(Boolean);for(let r of s){let a=r.from-215,o=r.to+150,l=o-a,c=r.right?1:0,h=this.ext[c],f=r.w||13;this.splits.push({turn:r.turn,peak:r.peak,point:r.point,a,b:o,side:c,sg:c?1:-1,tun:r.tun?[a+270,o-230]:null,gapA:a+95,gapB:o-60});for(let u=0;u<e;u++){let m=this.wrap(u*this.ds-a);if(m>l)continue;let p=l-m;h.cw[u]=f*Math.min(Mi(0,80,m),Mi(0,70,p)),h.gap[u]=21*Math.min(Mi(80,250,m),Mi(50,200,p)),h.el[u]=(r.elev||0)*Math.min(Mi(170,270,m),Mi(120,220,p))}}}buildJumps(t){let e;if(this.segs){let s=0,r=this.segs.map(o=>{let l=s;return s+=o.L,l}),a=this.length/s;e=(t.jumps||[]).map(o=>({...o,s:(r[o.seg]+o.at)*a}))}else e=t.points.map((s,r)=>s.jump?{type:g_[s.jump-1]||"gap",s:this.raw[r*(this.raw.length/t.points.length)].s,x:r%2?4:-4,point:r}:null).filter(Boolean);this.jumps=[],this.hops=[];let n=s=>Math.round(s/this.ds/6)*6*this.ds;for(let s of e.sort((r,a)=>r.s-a.s)){if(s.type==="hop"){this.hops.push({s:this.wrap(s.s),x:s.x||0,hw:4.4,L:22,h:3.4,T:1.1,point:s.point,hop:1});continue}let r=s.type==="drop";this.jumps.push({s:n(this.wrap(s.s)),L:r?150:50,h:r?14:6.5,gap:r?0:24*this.ds,depth:20,T:r?1.55:1.45,drop:r,point:s.point})}}rise(t){for(let e of this.jumps){let n=this.gap(e.s,t);if(!(n<-e.L||n>=e.gap&&n>.001)){if(n<=.001){let s=1+Math.min(0,n)/e.L;return e.h*(e.drop?Mi(0,.86,s):s**1.5)}return-e.depth*Math.min(1,n/3,(e.gap-n)/3)}}return 0}lip(t,e){for(let n of this.jumps)if(this.gap(t,n.s)>=0&&this.gap(n.s,e)>.001&&e-t<60)return n;return null}nearJump(t,e=20,n=150){for(let s of this.jumps){let r=this.gap(s.s,t);if(r>-s.L-e&&r<s.gap+n)return!0}for(let s of this.hops){let r=this.gap(s.s,t);if(r>-s.L-e&&r<Math.min(70,n))return!0}return!1}bend(t,e){let n=this.n,s=this.raw[t*(this.raw.length/this.def.points.length)].s,r=Math.round(s/this.ds),a=u=>this.k[(u%n+n)%n],o=r;for(let u=r-55;u<=r+55;u++)Math.abs(a(u))>Math.abs(a(o))&&(o=u);let l=Math.sign(a(o))||1,c=o,h=o,f=0;for(;a(c-1)*l>.0011&&o-c<n/3;)c--;for(;a(h+1)*l>.0011&&h-o<n/3;)h++;for(let u=c;u<=h;u++)f+=Math.abs(a(u))*this.ds;return{from:c*this.ds,to:h*this.ds,right:l>0,turn:f,peak:Math.abs(a(o)),elev:e.cel||0,tun:e.ctun?1:0,point:t}}bounds(t,e){let n=this.scalar(this.w,t),s=-n,r=n;for(let a of[0,1]){let o=this.ext[a],l=this.scalar(o.cw,t);if(l<.05)continue;let c=this.scalar(o.gap,t),h=a?e:-e,f,u;c<2?(f=-n,u=n+c+l):h>n+c/2?(f=n+c,u=n+c+l):(f=-n,u=n),a?(r=u,f>0&&(s=f)):(s=-u,f>0&&(r=-f))}return[s,r]}inLane(t,e){let n=this.scalar(this.w,t);for(let s of[0,1]){let r=this.scalar(this.ext[s].gap,t);if(r>2&&(s?e:-e)>n+r/2)return s?1:-1}return 0}floor(t,e){return this.lane(t,e)+(this.jumps.length?this.rise(t):0)}over(t,e,n,s){return this.point(t,e,n-Math.min(0,this.rise(t)),s)}high(t,e,n,s){return this.point(t,e,n-this.rise(t),s)}lane(t,e){let n=this.ext[e>0?1:0],s=this.scalar(n.el,t);if(!s)return 0;let r=this.scalar(this.w,t),a=this.scalar(n.gap,t);return s*Mi(r,r+Math.max(1,a),Math.abs(e))}wrap(t){let e=this.length;return(t%e+e)%e}gap(t,e){let n=this.length,s=this.wrap(e-t);return s>n/2?s-n:s}scalar(t,e){let n=this.wrap(e)/this.ds,s=Math.floor(n)%this.n,r=n-Math.floor(n),a=(s+1)%this.n;return t[s]+(t[a]-t[s])*r}frame(t,e=this._f){let n=this.wrap(t)/this.ds,s=Math.floor(n)%this.n,r=n-Math.floor(n),a=s*3,o=(s+1)%this.n*3;for(let l=0;l<3;l++)e.p[l]=this.P[a+l]+(this.P[o+l]-this.P[a+l])*r,e.t[l]=this.T[a+l]+(this.T[o+l]-this.T[a+l])*r,e.u[l]=this.U[a+l]+(this.U[o+l]-this.U[a+l])*r,e.r[l]=this.R[a+l]+(this.R[o+l]-this.R[a+l])*r;return e}point(t,e,n,s){let r=this.frame(t);return n+=this.floor(t,e),s.set(r.p[0]+r.r[0]*e+r.u[0]*n,r.p[1]+r.r[1]*e+r.u[1]*n,r.p[2]+r.r[2]*e+r.u[2]*n),s}};Lo();Oi();Oi();var Do=K,Mr=i=>new kt(i),cm="uniform vec3 fogC;uniform float fogD;varying vec3 P;vec3 haze(vec3 c){return mix(c,fogC,1.-exp(-distance(P,cameraPosition)*fogD));}";function _f(i,t){let e=[],n=[],s=[],r=new Do;i.forEach((o,l)=>{for(let c of[0,1])t(o,c,r),e.push(r.x,r.y,r.z),n.push(c,o.v);if(l){let c=l*2-2;s.push(c,c+1,c+2,c+1,c+3,c+2)}});let a=new we;return a.setAttribute("position",new te(e,3)),a.setAttribute("uv",new te(n,2)),a.setIndex(s),a}function hm(i,t,e,n,{Builder:s,basis:r}){let a=new $e;if(!i.jumps.length&&!i.hops.length)return a;let o=e.sc.value.clone().multiplyScalar(.2).add(e.skyA.value.clone().multiplyScalar(.6)),l=new be({side:pn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{time:e.time,fogC:e.fogC,fogD:e.fogD,acc:{value:Mr(t.accent)},lit:{value:Mr(t.light)},day:{value:o},base:{value:Mr(t.struct[2])}},vertexShader:"attribute vec2 size;varying vec2 v,z;varying vec3 P;void main(){v=uv;z=size;P=position;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}",fragmentShader:`precision highp float;${cm}uniform vec3 acc,lit,day,base;uniform float time;varying vec2 v,z;
      void main(){float x=(v.x-.5)*z.x,y=v.y,ed=z.x*.5-abs(x);float px=fwidth(y)+fwidth(x)+.001;vec3 c=base*day*1.4*(.8+.2*step(.06,fract(y/3.)));
       float cell=z.x>12.?z.x/3.:z.x,xx=z.x>12.?mod(x+z.x*.5,cell)-cell*.5:x;float q=fract((y+abs(xx)*.9)/7.-time*1.6);float ch=smoothstep(0.,.03+px*.1,q)*smoothstep(.42,.38,q)*smoothstep(cell*.42,cell*.42-.3,abs(xx));
       float on=smoothstep(z.y-46.,z.y-34.,y);c=mix(c,acc*(day+.75),ch*on);float rim=step(ed,.55)*step(fract(y/2.4),.5);c=mix(c,vec3(.95)*day,rim);float lip=smoothstep(z.y-1.7,z.y-1.4,y);c=mix(c,lit*2.6,lip);gl_FragColor=vec4(haze(c),1.);}`}),c=(p,y,g)=>{let x=p.attributes.position.count,b=new Float32Array(x*2);for(let P=0;P<x;P++)b.set([y,g],P*2);p.setAttribute("size",new re(b,2)),a.add(new _e(p,l))},[h,f,u]=t.struct,m=[];for(let p of i.jumps){let y=Math.min(p.L,62),g=[];for(let E=-y;E<0;E+=2)g.push({s:p.s+E,v:y+E});g.push({s:p.s,v:y});let x=i.scalar(i.w,p.s)-.9;c(_f(g,(E,T,S)=>i.point(E.s,T?x:-x,.1,S)),x*2,y);let b=new s;b.box(x*2,1.1,.7,0,-.55,.2,u).box(x*2,.22,.2,0,-.3,-.2,t.accent,1.2);for(let E of[1,-1])b.box(1.5,17,1.8,E*(x+1.7),5,0,u,0,0,E*-.12).box(.4,13,.4,E*(x+.95),6.2,.9,t.accent,1.5,0,E*-.12).box(2.4,1.2,2.6,E*(x+2.7),13.6,0,h).box(1.6,.4,.4,E*(x+2.7),13.6,1.4,t.light,1.6);let P=new _e(b.geo(),n);if(P.applyMatrix4(r(i,p.s,0,0)),a.add(P),p.gap){let E=new s,T=i.scalar(i.w,p.s+p.gap)-.9;E.box(T*2,.5,1.4,0,-.1,0,u).box(T*2,.14,.5,0,.2,.2,t.light,1.1);let S=new _e(E.geo(),n);S.applyMatrix4(r(i,p.s+p.gap+.8,0,0)),a.add(S);let d=[];for(let w=0;w<=8;w++)d.push({s:p.s-5+w*(p.gap+10)/8,v:w*(p.gap+10)/8});let M=x+32;m.push([_f(d,(w,_,A)=>i.high(w.s,_?M:-M,-p.depth+5.5,A)),M*2,p.gap+10])}}if(m.length){let p=t.lava?0:t.ice?1:2,y=new be({side:pn,uniforms:{time:e.time,fogC:e.fogC,fogD:e.fogD,ck:e.ck,day:{value:o},k:{value:p},deep:{value:Mr(["#1a0703","#062844","#2a130b"][p])},top:{value:Mr(["#ff5a12","#7fd0ff","#b0704a"][p])}},vertexShader:"attribute vec2 size;varying vec2 v;varying vec3 P;void main(){v=vec2((uv.x-.5)*size.x,uv.y);P=position;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}",fragmentShader:`precision highp float;${cm}uniform sampler2D ck;uniform float time,k;uniform vec3 day,deep,top;varying vec2 v;void main(){vec2 f=v+vec2(time*1.7,sin(time*.4+v.x*.1)*1.5);float a=texture2D(ck,f/19.).r,b=texture2D(ck,f/47.+.3-time*.004).r;vec3 c;
        if(k<.5){float h=smoothstep(.5,.06,a)+smoothstep(.55,.15,b)*.8;c=deep+top*(.35+h*1.9)+vec3(1.,.62,.15)*pow(clamp(h,0.,1.4),4.)*1.6;}
        else if(k<1.5){float h=smoothstep(.42,.1,a)*.6+smoothstep(.5,.2,b)*.35;c=mix(deep,top,.12+h)*(day+.35);}
        else{float h=.5+.5*sin(v.x*.13+time*.5+b*5.)*sin(v.y*.17-time*.3+a*2.);c=mix(deep,top,.18+.5*h)*(day+.12);}
        gl_FragColor=vec4(haze(c),1.);}`});for(let[g,x,b]of m){let P=g.attributes.position.count,E=new Float32Array(P*2);for(let T=0;T<P;T++)E.set([x,b],T*2);g.setAttribute("size",new re(E,2)),a.add(new _e(g,y))}}for(let p of i.hops){let y=[],g=T=>p.h*Math.max(0,1+T/p.L)**1.3;for(let T=0;T<=8;T++){let S=-p.L+p.L*T/8;y.push({s:p.s+S,v:p.L+S,d:S})}c(_f(y,(T,S,d)=>i.point(T.s,p.x+(S?p.hw:-p.hw),g(T.d)+.16,d)),p.hw*2,p.L);let b=new s,P=6;for(let T of[1,-1]){for(let S=0;S<P;S++){let d=-p.L*(1-(S+.5)/P),M=g(d);b.box(.5,M+.5,p.L/P+.1,T*(p.hw+.1),M/2-.1,-d,u)}b.box(.7,4.6,.7,T*(p.hw+.5),2.1,0,h).box(.34,1.2,.34,T*(p.hw+.5),5,0,t.accent,1.6)}b.box(p.hw*2,p.h,.4,0,p.h/2-.1,.1,u).box(p.hw*2,.3,.3,0,p.h-.3,-.2,t.accent,1.2);let E=new _e(b.geo(),n);E.applyMatrix4(r(i,p.s,p.x,0)),a.add(E)}return a}var fh=class{constructor(t,e,n){let s=t.rings,r=new pr(4.6,.3,8,40);this.list=s,this.k=s.map(()=>0),this.col=new Yn(new Float32Array(s.length||1),1),r.setAttribute("k",this.col),this.u={time:{value:0},acc:{value:Mr(n.accent)},lit:{value:Mr(n.light)}},this.mesh=new dn(r,new be({uniforms:this.u,vertexShader:"attribute float k;varying float a,q;void main(){a=atan(position.y,position.x);q=k;vec3 p=position*(1.+k*.35);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);}",fragmentShader:"uniform float time;uniform vec3 acc,lit;varying float a,q;void main(){float s=smoothstep(.35,.65,fract(a*1.2732-time*1.1));gl_FragColor=vec4(mix(acc,lit,s)*(1.7+1.2*s+q*5.),1.);}"}),Math.max(1,s.length)),this.mesh.count=s.length,this.mesh.frustumCulled=!1;let a=new jt,o=new Do,l=new Do,c=new Do,h=new Do;s.forEach((f,u)=>{let m=e.frame(f.s);l.set(...m.r).normalize(),c.set(...m.u).normalize(),h.set(...m.t).normalize().negate(),e.high(f.s,f.x,f.h,o),a.makeBasis(l,c,h).setPosition(o),this.mesh.setMatrixAt(u,a)})}take(t){let e=this.list.findIndex(n=>n.s===t.s);e>=0&&(this.k[e]=1)}update(t,e){this.u.time.value=t;let n=!1;this.k=this.k.map((s,r)=>(s&&(n=!0),s=Math.max(0,s-e*2.2),this.col.array[r]=s,s)),n&&(this.col.needsUpdate=!0)}};var nn=i=>new kt(i),zi=K,um={rust:{neb:["#2a1710","#5a2c18","#a8603a"],nebAmt:.2,day:1,zen:"#6f6f86",hor:"#f0c49c",sun:"#ffe0b8",sunDir:[.55,.92,-.42],sunPow:5,disc:1,sunFog:"#ffb070",tex:["cliff","sand"],wallTint:"#ffffff",wallK:1.7,gndTint:"#ffc9a4",gndK:2.5,fog:"#d2a384",fogD:.00135,skyAmb:"#a9a6bb",gndAmb:"#b06a44",ambK:1.25,wallH:74,terrace:1,rocks:760,dust:"#e2b08a",accent:"#ff5a1c",light:"#ffe2b8",struct:["#e8dccb","#ff5a1c","#3b302b"],eg:1,planet:{dir:[-.5,.42,-.78],r:.13,cols:["#d8b49a","#9a6a52","#6a4436","#f0dcc8"],band:0,warp:2,atm:"#f0c09a",haze:.55},moon:{dir:[.35,.6,-.7],r:.035,cols:["#cbb8a8","#8a7466","#5e4c42","#e8dccf"],band:0,warp:2,atm:"#e8c4a4",haze:.5}},cinder:{neb:["#0c0506","#38110d","#8a2c10"],nebAmt:.6,day:.75,zen:"#1c0c0e",hor:"#9a4424",sun:"#ffb487",sunDir:[-.5,.8,-.45],sunPow:5.2,disc:1,sunFog:"#ff6a24",tex:["basalt","ash"],wallTint:"#d8c8c4",wallK:4.2,gndTint:"#b09c98",gndK:1.7,sat:.7,fog:"#5e2214",fogD:.0019,skyAmb:"#8c7078",gndAmb:"#b04a20",ambK:1.3,wallH:88,rocks:760,dust:"#7a5a52",lava:1,accent:"#ffb11f",light:"#ffc27a",struct:["#8a7f7c","#ffb11f","#241f20"],eg:.8,bloom:.85,planet:{dir:[-.35,.36,-.86],r:.3,cols:["#e0a070","#a8502c","#5a2418","#f8d8a8"],band:7,warp:.9,atm:"#ff8a4a",haze:.5},moon:{dir:[.6,.4,-.65],r:.06,cols:["#7a4a3c","#4a2a24","#2e1a16","#a87a64"],band:0,warp:2.4,atm:"#ff8a5a",haze:.35}},glass:{neb:["#050a1c","#1b2f6a","#7a6ac8"],nebAmt:.9,day:.42,zen:"#0e2350",hor:"#7fb4d8",sun:"#fff0e0",sunDir:[.5,.85,.5],sunPow:5,disc:1,sunFog:"#cfe4ff",tex:["icewall","snow"],wallTint:"#8fc4e8",wallK:1.05,gndTint:"#dcecfa",gndK:.95,sat:.12,fog:"#7da6c8",fogD:.00135,skyAmb:"#7fb0dc",gndAmb:"#7a9ab8",ambK:1.05,wallH:82,rocks:700,dust:"#e4f0fa",ice:1,accent:"#ff3d6e",light:"#e4f6ff",struct:["#e4ecf5","#ff3d6e","#2c3a5a"],eg:.9,bloom:.85,planet:{dir:[.28,.34,-.9],r:.33,cols:["#f4e4cc","#c8a88a","#8a7a9a","#fff6e8"],band:9,warp:.6,ring:1,ringCol:["#f0e2cf","#a08cb0"],atm:"#cfe0ff",tilt:-.55,haze:.5},moon:{dir:[-.7,.45,-.4],r:.07,cols:["#cfe0f0","#8aa4c0","#5a708c","#ffffff"],band:0,warp:2,atm:"#d8ecff",haze:.25}}},bf=`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n3(p);p=p*2.03+7.1;a*=.5;}return s;}`;function fm(i,t,e){let n=new $e,s=new zi(...t.sunDir).normalize(),r=new be({side:_n,depthWrite:!1,uniforms:{a:{value:nn(t.neb[0])},b:{value:nn(t.neb[1])},c:{value:nn(t.neb[2])},amt:{value:t.nebAmt},sd:{value:s},sc:{value:nn(t.sun)},disc:{value:t.disc},zen:{value:nn(t.zen)},hor:{value:nn(t.hor)},fogC:{value:nn(t.fog)},sf:{value:nn(t.sunFog)},day:{value:t.day}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:bf+`varying vec3 d;uniform vec3 a,b,c,sd,sc;uniform vec3 zen,hor,fogC,sf;uniform float amt,disc,day;void main(){vec3 v=normalize(d);
      vec3 q=v*2.1+vec3(3.1,1.7,9.2);float w=fbm(q*1.3);float n=fbm(q+w*1.7);float m=fbm(q*2.4-w*2.+4.);
      float cloud=smoothstep(.36,.78,n);float dust=smoothstep(.42,.7,m);
      vec3 col=mix(a*.5,b,cloud*amt)+c*pow(cloud,2.2)*smoothstep(.35,.75,w)*amt*1.15;col*=1.-dust*.72;
      float s=max(dot(v,sd),0.);col+=sc*(pow(s,14.)*.22+pow(s,180.)*1.1*disc);
      vec3 g=v*210.;float st=h31(floor(g));vec3 f=fract(g)-.5;col+=step(.9972,st)*smoothstep(.32,.0,length(f))*(.35+fract(st*7919.)*1.4);
      float e=max(v.y,0.);float air=mix(day,1.,exp(-e*7.));vec3 sky=mix(hor,zen,pow(e,.5));float wisp=fbm(vec3(v.xz/(e+.22)*1.7,2.));sky*=.86+.34*wisp;sky=mix(fogC,sky,smoothstep(0.,.16,v.y));
      col=mix(col,sky,air);col+=sf*(pow(s,5.)*.32+pow(s,40.)*.5)*air+sc*(pow(s,300.)*2.+smoothstep(.9994,.9997,s)*22.)*disc;
      gl_FragColor=vec4(col+(h31(d*991.)-.5)*.004,1.);}`}),a=new _e(new ys(100,100,100),r),o=new Di;o.add(a);let l=d=>new yr(d,{type:Jn,generateMipmaps:!0,minFilter:bi}),c=l(e>0?1024:512);new bs(.1,1e3,c).update(i,o);let f=2600,u=new Float32Array(f*3),m=new Float32Array(f),p=new zi;for(let d=0;d<f;d++)p.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(9e3),p.toArray(u,d*3),m[d]=.7+Math.pow(Math.random(),7)*3.2;let y=new we;y.setAttribute("position",new re(u,3)),y.setAttribute("sz",new re(m,1));let g=new Hs(y,new be({uniforms:{px:{value:1},dim:{value:Math.max(0,1-t.day*1.15)}},depthWrite:!1,transparent:!0,blending:$s,vertexShader:"attribute float sz;uniform float px;varying float b,el;void main(){b=sz;el=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=(1.+sz)*px;}",fragmentShader:"varying float b,el;uniform float dim;void main(){float r=length(gl_PointCoord-.5)*2.;float k=smoothstep(1.,.1,r);gl_FragColor=vec4(vec3(1.,.97,.92)*k*b*.55*dim*smoothstep(.02,.35,el),1.);}"}));g.frustumCulled=!1,g.renderOrder=-10,n.add(g);let x=(d,M)=>{let w=new $e,_=new zi(...d.dir).normalize(),A=M*d.r;w.position.copy(_).multiplyScalar(M);let C=E_(i,d,e),I=new be({depthWrite:!1,uniforms:{t:{value:C},sd:{value:s},sc:{value:nn(t.sun)},atm:{value:nn(d.atm)},star:{value:d.star||0},ring:{value:d.ring||0},rn:{value:new zi(0,1,0)},R:{value:A},hz:{value:d.haze||0},zen:{value:nn(t.zen)},hor:{value:nn(t.hor)}},vertexShader:"varying vec2 u;varying vec3 n,w,o;void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;o=mat3(modelMatrix)*position;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec2 u;varying vec3 n,w,o;uniform sampler2D t;uniform vec3 sd,sc,atm,rn;uniform vec3 zen,hor;uniform float star,ring,R,hz;void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);
        vec3 c=texture2D(t,u).rgb;c*=c;float nv=max(dot(N,V),0.),l=dot(N,sd);
        if(star>.5){vec3 e=c*(.42+1.25*c*c)*(.35+.9*pow(nv+1e-4,.7));gl_FragColor=vec4(e+atm*pow(1.-nv,3.)*.8,1.);return;}
        float d=smoothstep(-.12,.75,l);
        if(ring>.5){float k=dot(sd,rn);float tt=-dot(o,rn)/k;vec3 h=o+sd*tt;float rr=length(h)/R;if(tt>0.)d*=1.-.7*smoothstep(1.3,1.4,rr)*smoothstep(2.35,2.25,rr);}
        vec3 col=c*sc*d*1.9+c*.012;col+=atm*pow(1.-nv,3.2)*smoothstep(-.25,.5,l)*1.1;float e=max(-V.y,0.);col=mix(col,mix(hor,zen,pow(e,.5)),clamp(hz+exp(-e*9.),0.,1.));gl_FragColor=vec4(col,1.);}`}),F=new _e(new ia(A,96,64),I);F.renderOrder=-8;let O=new _e(new ia(A*(d.star?1.28:1.06),64,40),new be({side:_n,depthWrite:!1,transparent:!0,blending:$s,uniforms:{sd:{value:s},atm:{value:nn(d.atm)},star:{value:d.star||0}},vertexShader:"varying vec3 n,w;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"varying vec3 n,w;uniform vec3 sd,atm;uniform float star;void main(){float k=max(dot(normalize(n),normalize(w-cameraPosition)),0.);float l=star>.5?1.:smoothstep(-.35,.6,dot(normalize(n),sd));gl_FragColor=vec4(atm*pow(k,star>.5?3.2:2.)*l*(star>.5?.9:1.7),1.);}"}));O.renderOrder=-9;let B=new $e;if(B.rotation.set(.32,.4,d.tilt||.2),B.add(F,O),w.add(B),d.ring){let k=new ro(A*1.32,A*2.35,160,1);k.rotateX(-Math.PI/2);let W=new be({side:pn,transparent:!0,depthWrite:!1,uniforms:{sd:{value:s},sc:{value:nn(t.sun)},a:{value:nn(d.ringCol[0])},b:{value:nn(d.ringCol[1])},R:{value:A}},vertexShader:"varying vec3 o;varying vec3 w;void main(){o=position;w=mat3(modelMatrix)*position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:bf+`varying vec3 o,w;uniform vec3 sd,sc,a,b;uniform float R;void main(){float r=length(o)/R;float x=(r-1.32)/1.03;
          float n=n3(vec3(r*26.,0.,1.))*.5+n3(vec3(r*83.,3.,1.))*.3+n3(vec3(r*210.,9.,1.))*.2;float al=smoothstep(0.,.05,x)*smoothstep(1.,.93,x)*smoothstep(.22,.62,n);al*=1.-.85*smoothstep(.015,.0,abs(x-.62));
          float tt=dot(w,sd);float sh=length(w-sd*tt)/R;float lit=tt<0.?smoothstep(.93,1.05,sh):1.;gl_FragColor=vec4(mix(b,a,n)*sc*lit*1.25,al*${d.haze?".55":".9"});}`}),V=new _e(k,W);V.renderOrder=-7,B.add(V),B.updateMatrixWorld(!0),I.uniforms.rn.value.set(0,1,0).transformDirection(B.matrixWorld)}return w.userData.spin=F,w};n.add(x(t.planet,8e3),x(t.moon,8600));let b=new Di;b.background=c.texture,b.add(n);let P=l(256);new bs(1,2e4,P).update(i,b),b.remove(n);let T=new la(i),S=T.fromCubemap(P.texture);return T.dispose(),r.dispose(),a.geometry.dispose(),S.texture.userData.k=t.day>.9?.55:1.3,{group:n,stars:g,background:c.texture,cube:P.texture,env:S.texture,sunDir:s,dispose(){c.dispose(),P.dispose(),S.dispose(),ma(n)}}}function E_(i,t,e){let n=e>0?2048:1024,s=new tn(n,n/2,{generateMipmaps:!0,minFilter:bi,depthBuffer:!1});s.texture.wrapS=Os,s.texture.anisotropy=4;let r=new be({depthTest:!1,uniforms:{c:{value:t.cols.map(nn)},band:{value:t.band},warp:{value:t.warp}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:bf+`varying vec2 u;uniform vec3 c[4];uniform float band,warp;void main(){float th=u.x*6.28318,ph=(u.y-.5)*3.14159;
      vec3 v=vec3(cos(ph)*cos(th),sin(ph),cos(ph)*sin(th));vec3 s=band>.5?v*vec3(1.6,7.,1.6):v*2.6;float w=fbm(s+4.);float w2=fbm(s*2.+w*2.*warp+9.);
      float k=band>.5?.5+.5*sin(v.y*band*3.1+(w-.5)*4.*warp+(w2-.5)*2.*warp):smoothstep(.25,.75,w2+(w-.5)*.6);
      vec3 col=mix(c[1],c[0],k);col=mix(col,c[2],smoothstep(.52,.72,fbm(s*1.7+w2*warp+20.))*.8);col=mix(col,c[3],smoothstep(.6,.78,w2)*.7);
      col*=.8+.4*fbm(v*22.+w*3.);gl_FragColor=vec4(sqrt(col),1.);}`}),a=new Di;return a.add(new _e(new yi(2,2),r)),i.setRenderTarget(s),i.render(a,new _s),i.setRenderTarget(null),r.dispose(),s.texture}function ma(i){i.traverse(t=>{t.geometry&&t.geometry.dispose();for(let e of[].concat(t.material||[])){for(let n in e)e[n]&&e[n].isTexture&&!e[n].isCubeTexture&&n!=="envMap"&&e[n].dispose();e.dispose()}t.isInstancedMesh&&t.dispose()})}var Ks=class{constructor(){this.p=[],this.n=[],this.c=[],this.g=[]}add(t,e,n,s=0){let r=t.index?t.toNonIndexed():t.clone();e&&r.applyMatrix4(e);let a=nn(n),o=r.attributes.position.array,l=r.attributes.normal.array;for(let c=0;c<o.length;c++)this.p.push(o[c]),this.n.push(l[c]);for(let c=0;c<o.length/3;c++)this.c.push(a.r,a.g,a.b),this.g.push(s);return t.dispose(),r.dispose(),this}box(t,e,n,s,r,a,o,l,c=0,h=0,f=0){return this.add(new ys(t,e,n),new jt().compose(new zi(s,r,a),new yn().setFromEuler(new An(f,c,h)),new zi(1,1,1)),o,l)}geo(){let t=new we;return t.setAttribute("position",new te(this.p,3)),t.setAttribute("normal",new te(this.n,3)),t.setAttribute("color",new te(this.c,3)),t.setAttribute("glow",new te(this.g,1)),t}};function A_(i){return new be({uniforms:{env:i.env,sd:i.sd,sc:i.sc,lit:i.lit,time:i.time,fogC:i.fogC,sunF:i.sunF,fogD:i.fogD},vertexShader:`attribute vec3 color;attribute float glow;varying vec3 K,N,O,P;varying float G;void main(){K=color;G=glow;O=position;mat4 m=modelMatrix;
      #ifdef USE_INSTANCING
      m=m*instanceMatrix;
      #endif
      vec4 q=m*vec4(position,1.);P=q.xyz;N=normalize(mat3(m)*normal);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`precision highp float;varying vec3 K,N,O,P;varying float G;uniform samplerCube env;uniform vec3 sd,sc,lit,fogC,sunF;uniform float time,fogD;
      float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      void main(){vec3 n=normalize(N),V=normalize(cameraPosition-P);vec3 c=K;vec3 em=vec3(0.);
        if(G>.01)em=K*G*2.4;else if(G<-.5){vec2 q=vec2(O.x+O.z*1.0,O.y)*vec2(.16,.22)*(-G);vec2 i=floor(q),f=fract(q);float fw=max(fwidth(q.x),fwidth(q.y));float far=smoothstep(.25,.8,fw);
          float win=step(.18,f.x)*step(f.x,.82)*step(.3,f.y)*step(f.y,.7);float on=step(.62,h2(i));em=lit*mix(win*on,.1,far)*1.5;c*=mix(1.-win*.6,.8,far);}
        float F=.04+.5*pow(1.-max(dot(n,V),0.),5.);
        vec3 o=c*(sc*max(dot(n,sd),0.)*.3183+textureLod(env,n,6.).rgb*1.4+lit*.02)+textureLod(env,reflect(-V,n),3.).rgb*F+em;vec3 d=P-cameraPosition;float r=length(d);d/=r;float sn=max(dot(d,sd),0.);o=mix(o,fogC+sunF*pow(sn,5.)*.55,1.-exp(-r*fogD));gl_FragColor=vec4(o,1.);}`})}function pa(i,t,e,n,s=1,r=new jt){let a=i.frame(t),o=new zi;i.point(t,e,n,o);let l=new zi(...a.r).normalize(),c=new zi(...a.u).normalize(),h=new zi(...a.t).normalize();return r.makeBasis(l.multiplyScalar(s),c.multiplyScalar(s),h.multiplyScalar(-s)),r.setPosition(o)}function dm(i,t,e,n,s){let r=new $e,a=A_(n),[o,l,c]=t.struct,h=i.length,f=i.w[0],u=(w,_)=>{let A=new dn(w,a,_.length);_.forEach((C,I)=>A.setMatrixAt(I,C)),A.frustumCulled=!1,r.add(A)},m=new Ks;m.box(.5,1.5,.5,0,.5,0,c).box(.36,.22,.36,0,1.35,0,t.accent,1.1).box(.8,.3,.8,0,0,0,o);let p=[];for(let w=6;w<h;w+=26){if(i.rise(w)<-1)continue;let _=new Set,A=i.scalar(i.w,w);for(let C of[0,-A-60,A+60])for(let I of i.bounds(w,C)){let F=Math.round(I);_.has(F)||(_.add(F),p.push(pa(i,w,I+(I>0?.3:-.3),0)))}}u(m.geo(),p);let y=new Ks;for(let w of[1,-1])y.box(.25,5,.25,w*2.4,2,.2,c);y.box(6.2,2.6,.3,0,3.6,0,"#0c0b0c");for(let w of[-1.6,.2])y.box(1.9,.5,.12,w+.6,4.15,.22,t.accent,1,0,-.75).box(1.9,.5,.12,w+.6,3.05,.22,t.accent,1,0,.75);let g=[];for(let w=60;w<h;w+=34){let _=i.scalar(i.k,w);if(Math.abs(_)<.0036||i.scalar(i.tun,w)>0||i.rise(w)<-1)continue;let A=_>0?-1:1,C=pa(i,w,A*(i.scalar(i.w,w)+3),.6);_<0&&C.multiply(new jt().makeRotationZ(Math.PI).setPosition(0,7.2,0)),g.push(C)}g.length&&u(y.geo(),g);let x=new Ks;x.box(3.2,.3,.9,0,0,0,c).box(2.8,.16,.6,0,-.2,0,t.light,1.5);let b=[];for(let[w,_]of s.lamps)b.push(pa(i,w,_.xc(w),_.H-1.1));b.length&&u(x.geo(),b);let P=new Ks,E=f+3;P.box(2.6,24,5,-E,7,0,o,-1.4).box(2.6,24,5,E,7,0,o,-1.4).box(E*2+8,5.4,4,0,17,0,l).box(E*2+12,1,6,0,20.3,0,c).box(E*2-3,.3,.6,0,14.1,0,t.light,1.2);for(let w of[1,-1]){P.box(26,1.4,2,w*(E+11),22,0,c,0,0,w*.42);for(let _=0;_<4;_++)P.box(1,1,60,w*(E+2),1+_*2.6,36,_%2?c:o).box(.3,.3,60,w*(E+1.4),1.7+_*2.6,36,_%2?t.accent:t.light,.8)}let T=new _e(P.geo(),a);T.applyMatrix4(pa(i,0,0,0)),r.add(T);for(let w of i.splits){let _=w.gapA+95,A=i.ext[w.side],C=i.scalar(i.w,_),I=i.scalar(A.gap,_),F=i.scalar(A.cw,_),O=new Ks;for(let k of[1,-1])O.box(.6,10,.8,k*(F/2+.6),4,0,c).box(.25,8,.25,k*(F/2+.2),4.4,.4,t.accent,1.3);O.box(F+2.4,.5,.9,0,6.9,0,c);let B=new _e(O.geo(),a);B.applyMatrix4(pa(i,_,w.sg*(C+I+F/2),0)),r.add(B),w.sign={s:_,x:w.sg*(C+I+F/2),w:F}}let S=new ho(nn(t.sun),t.sunPow*.55);S.position.copy(e.sunDir).multiplyScalar(100),r.add(S),r.add(new lo(nn(t.skyAmb),nn(t.gndAmb),1.6)),r.add(hm(i,t,n,a,{Builder:Ks,basis:pa}));let d=11,M=()=>(d=d*16807%2147483647)/2147483647;return r.add(C_(i,t,M)),{group:r,sunL:S}}var R_=[["TETHER","Hold on."],["Null-G Cola","It never settles"],["OORT FREIGHT","Worth the wait"],["Lagrange 5","Homes that stay put"],["PERIGEE LEAGUE","Season nine"],["Helio+","Drink the sun"],["HARD VACUUM","Suits since 2071"],["SHORT CUT","Mind the rocks"]];function C_(i,t,e){let n=document.createElement("canvas");n.width=1024,n.height=1024;let s=n.getContext("2d"),r=[[t.accent,"#0d0d10"],["#f4f0e6","#0d0d10"],["#0d0d10","#f4f0e6"],[t.struct[2],"#f4f0e6"]];R_.forEach(([b,P],E)=>{let T=E*128,[S,d]=r[E%4];s.fillStyle=S,s.fillRect(0,T,1024,128),s.fillStyle=d,s.font="900 86px Archivo",s.fontStretch="expanded",s.textBaseline="middle";let M=s.measureText(b).width,w=Math.min(1,640/M);if(s.save(),s.translate(110,T+68),s.scale(w,1),s.fillText(b,0,0),s.restore(),E%2)s.beginPath(),s.arc(56,T+64,34,0,7),s.fill(),s.fillStyle=S,s.beginPath(),s.arc(66,T+56,20,0,7),s.fill(),s.fillStyle=d;else for(let _=0;_<3;_++)s.fillRect(24+_*24,T+30+_*10,14,68-_*20);s.font="600 32px Archivo",s.fontStretch="normal",s.fillText(P,770,T+68,240)});let a=new Ni(n);a.colorSpace=fn,a.anisotropy=8;let o=[],l=[],c=[],h=new zi,f=i.length,u=0,m=0,p=(b,P,E,T,S,d,M,w)=>{[[b,P,E],[d,T,E],[d,T,S],[b,P,S]].forEach(I=>{i.point(I[0],I[1],I[2],h),o.push(h.x,h.y,h.z)});let A=1-M/8,C=A-1/8;l.push(...w?[1,C,0,C,0,A,1,A]:[0,C,1,C,1,A,0,A]),c.push(u,u+1,u+2,u,u+2,u+3),u+=4},y=i.w[0];p(-2.3,-(y+4),14.7,y+4,19.3,-2.3,4,!1);for(let b of i.splits){let P=b.sign;p(P.s-.6,P.x-P.w/2-1,7.2,P.x+P.w/2+1,9.4,P.s-.6,7,!1)}for(let b=260;b<f-140;b+=330+e()*160){if(i.scalar(i.tun,b)||i.scalar(i.tun,b+40)||i.ext[0].cw[Math.floor(b/i.ds)]||i.ext[1].cw[Math.floor(b/i.ds)]||i.rise(b)<-1||i.rise(b+28)<-1)continue;let P=i.scalar(i.w,b)+2.4,E=e()<.5?-1:1;p(b,E*P,3.4,E*(P+6),3.4+4.6,b+28,m%7,E>0),m++}let g=new we;g.setAttribute("position",new te(o,3)),g.setAttribute("uv",new te(l,2)),g.setIndex(c);let x=new _e(g,new Bs({map:a,side:pn,color:new kt(.7,.7,.7)}));return x.frustumCulled=!1,x}Oi();ga();var ii=K,xa=i=>new kt(i),dh=(i,t,e)=>i<t?t:i>e?e:i,ns=(i,t,e)=>i+(t-i)*e,js=(i,t,e)=>(e=dh((e-i)/(t-i),0,1),e*e*(3-2*e)),wi=(i,t,e)=>{let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295};function di(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),a=i-n,o=t-s,l=e-r;a=a*a*(3-2*a),o=o*o*(3-2*o),l=l*l*(3-2*l);let c=(h,f,u)=>h+(f-h)*u;return c(c(c(wi(n,s,r),wi(n+1,s,r),a),c(wi(n,s+1,r),wi(n+1,s+1,r),a),o),c(c(wi(n,s,r+1),wi(n+1,s,r+1),a),c(wi(n,s+1,r+1),wi(n+1,s+1,r+1),a),o),l)}var Qs=(i,t,e)=>di(i,t,e)*.55+di(i*2.1+5,t*2.1,e*2.1)*.29+di(i*4.3,t*4.3+9,e*4.3)*.16,No=(i,t,e)=>{let n=1-Math.abs(di(i,t,e)*2-1),s=1-Math.abs(di(i*2.2+3,t*2.2,e*2.2)*2-1);return n*n*.65+s*s*.35},mm=`
uniform sampler2D wc,wn,gc,gn,rc,rn,ck;uniform samplerCube env;uniform vec3 sd,sc,skyA,gndA,fogC,sunF,acc,accE,lit,wt,gt,lavaC;uniform float fogD,time,lava,ice,sat,terr,L,per;
vec3 tint(vec3 c,vec3 t){float l=dot(c,vec3(.3,.59,.11));return mix(vec3(l),c,sat)*t;}
vec3 hazed(vec3 c,vec3 P){vec3 d=P-cameraPosition;float r=length(d);d/=r;float hgt=exp(-max(P.y-cameraPosition.y,0.)*.006);float f=1.-exp(-r*fogD*mix(.55,1.,hgt));f=clamp(f,0.,1.);float s=max(dot(d,sd),0.);return mix(c,fogC+sunF*(pow(s,5.)*.55+pow(s,40.)*.6),f);}
vec3 bump(vec3 N,vec3 P,vec2 uv,vec3 t,float k){vec3 q0=dFdx(P),q1=dFdy(P);vec2 a=dFdx(uv),b=dFdy(uv);vec3 p1=cross(q1,N),p0=cross(N,q0);vec3 T=p1*a.x+p0*b.x,B=p1*a.y+p0*b.y;float m=max(dot(T,T),dot(B,B));if(m<1e-12)return N;float i=inversesqrt(m);vec2 n=(t.xy*2.-1.)*k;return normalize(T*i*n.x+B*i*n.y+N*sqrt(max(.05,1.-dot(n,n))));}
vec3 shade(vec3 alb,vec3 n,vec3 V,vec3 P,vec2 bk,float occ,float gls){
 float ndl=max(dot(n,sd),0.);float ao=bk.y*mix(.45,1.,occ);vec3 amb=mix(gndA,skyA,n.y*.5+.5)*ao;
 amb+=sc*gndA*.10*(1.-bk.x)*ao; vec3 c=alb*(sc*ndl*bk.x*mix(.6,1.,occ)*.3183+amb);
 if(gls>.0){vec3 R=reflect(-V,n);float F=.04+.96*pow(1.-max(dot(n,V),0.),5.);c+=textureLod(env,R,2.5).rgb*F*gls*ao;c+=sc*pow(max(dot(R,sd),0.),70.)*bk.x*gls*.5;}
 return c;}
`,L_="attribute vec4 dat;attribute vec2 bake;attribute vec2 auv;uniform vec2 waves[3];uniform float L;varying vec4 D;varying vec2 K,Q;varying vec3 N,P;varying float W;";function gm(i,t,e,n){let s=(r,a=1)=>xa(r).multiplyScalar(a);return{wc:{value:e[i.tex[0]+"_c"]},wn:{value:e[i.tex[0]+"_n"]},gc:{value:e[i.tex[1]+"_c"]},gn:{value:e[i.tex[1]+"_n"]},rc:{value:e.rubble_c},rn:{value:e.rubble_n},ck:{value:e.crack},env:{value:t.cube},sd:{value:t.sunDir},sc:{value:s(i.sun,i.sunPow)},skyA:{value:s(i.skyAmb,i.ambK||1)},gndA:{value:s(i.gndAmb,i.ambK||1)},fogC:{value:s(i.fog)},sunF:{value:s(i.sunFog)},acc:{value:xa(i.accent)},accE:{value:s(i.accent,i.eg||1)},lit:{value:xa(i.light)},wt:{value:s(i.wallTint,i.wallK||1)},gt:{value:s(i.gndTint,i.gndK||1)},lavaC:{value:xa("#ff5a12")},fogD:{value:i.fogD},time:{value:0},lava:{value:i.lava||0},ice:{value:i.ice||0},sat:{value:i.sat===void 0?1:i.sat},terr:{value:0},L:{value:n.length},per:{value:Math.round(n.length/48)*48/n.length},hull:{value:xa(i.struct[2])},line:{value:xa("#16130f")},gloss:{value:.3},ships:{value:[...Array(8)].map(()=>new Ie(-999,0,0,0))},shipC:{value:[...Array(8)].map(()=>new kt(1,1,1))},waves:{value:[0,0,0].map(()=>new Kt(-9999,0))},pit:{value:new Kt(...n.def.pit.map(r=>n.wrap(r)))}}}var xm=`uniform vec3 sd,sc,skyA,gndA,fogC,sunF,wt,gt,lavaC;uniform float fogD,lava;varying vec3 Lt,Fg,Em;varying float F;
void lite(vec3 P,vec3 n,vec2 bk){float ndl=max(dot(n,sd),0.);Lt=sc*ndl*bk.x*.27+(mix(gndA,skyA,n.y*.5+.5)+sc*gndA*.1*(1.-bk.x))*bk.y*.82;vec3 d=P-cameraPosition;float r=length(d);d/=r;F=1.-exp(-r*fogD*mix(.55,1.,exp(-max(P.y-cameraPosition.y,0.)*.006)));Fg=fogC+sunF*pow(max(dot(d,sd),0.),5.)*.6;}`,vm="uniform float sat;varying vec3 Lt,Fg,Em;varying float F;vec3 tint(vec3 c,vec3 t){return mix(vec3(dot(c,vec3(.3,.59,.11))),c,sat)*t;}",D_=i=>new be({uniforms:i,vertexShader:`attribute vec4 dat;attribute vec2 bake,auv;uniform float per;${xm}varying vec4 D;varying vec2 U;void main(){D=dat;vec3 p=position;lite(p,normalize(normal),bake);Em=lavaC*lava*(dat.z<.5?.5*exp(-max(dat.w,0.)*.45):1.1*exp(-max(dat.w,0.)*.17));U=dat.z<.5?vec2(dat.y,dat.x*per)/7.:auv/13.;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`precision highp float;uniform sampler2D gc,wc;uniform vec3 gt,wt,acc,accE;uniform float per,L;${vm}varying vec4 D;varying vec2 U;void main(){vec3 a,e=Em;
   if(D.z<.5){vec3 g=texture2D(gc,U).rgb;a=tint(g,gt)*.95;e*=g*2.;float s=D.x*per,w=D.w,m=step(1.5,w)*step(w,2.1)*step(mod(s,12.),8.5);a=mix(a,acc*.9,m);e+=accE*m*.3;float sf=D.x>L*.5?D.x-L:D.x;if(abs(sf)<4.5)a=mix(vec3(.04),vec3(.85),mod(floor((sf+4.5)/1.5)+floor((D.y+40.)/1.5),2.));}
   else{vec3 c=texture2D(wc,U).rgb,k=texture2D(wc,U*.19+.31).rgb;a=tint(c*k*(1.6/max(k.r+k.g+k.b,.06)*1.1+.6),wt);a=mix(a,tint(c,wt),.45);e*=c*2.2;}
   gl_FragColor=vec4(mix(a*Lt+e,Fg,F),1.);}`}),N_=i=>new be({uniforms:i,vertexShader:`attribute vec3 inst;${xm}varying vec2 U;void main(){vec4 q=instanceMatrix*vec4(position,1.);vec3 n=normalize(mat3(instanceMatrix)*normal),w=abs(normal),o=position*inst.z/5.5;lite(q.xyz,n,inst.xy);Em=vec3(0.);U=w.x>w.y?(w.x>w.z?o.zy:o.xy):(w.y>w.z?o.xz:o.xy);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`precision highp float;uniform sampler2D wc;uniform vec3 wt;${vm}varying vec2 U;void main(){gl_FragColor=vec4(mix(tint(texture2D(wc,U).rgb,wt)*Lt,Fg,F),1.);}`}),k_=i=>oe?D_(i):new be({uniforms:i,vertexShader:L_+"attribute vec3 up;void main(){D=dat;K=bake;Q=auv;N=normal;vec3 p=position;W=0.;if(dat.z<.5){for(int i=0;i<3;i++){float d=dat.x-waves[i].x;d-=L*floor(d/L+.5);W+=exp(-d*d/90.)*waves[i].y;}p.y+=W*5.;}P=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;varying vec4 D;varying vec2 K,Q;varying vec3 N,P;varying float W;${mm}uniform vec4 ships[8];uniform vec3 shipC[8];uniform vec2 pit;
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
   gl_FragColor=vec4(hazed(c+em,P),1.);}`}),U_=i=>oe?N_(i):new be({uniforms:i,vertexShader:"attribute vec3 inst;varying vec3 N,P,O,ON;varying vec3 B;void main(){O=position*inst.z;ON=normal;B=inst;vec4 q=instanceMatrix*vec4(position,1.);P=q.xyz;N=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`precision highp float;varying vec3 N,P,O,ON,B;${mm}void main(){vec3 n=normalize(N),V=normalize(cameraPosition-P);vec3 w=pow(abs(normalize(ON)),vec3(4.));vec2 uv=w.x>w.y?(w.x>w.z?O.zy:O.xy):(w.y>w.z?O.xz:O.xy);uv/=5.5;vec3 a=tint(texture2D(wc,uv).rgb,wt),t=texture2D(wn,uv).rgb;n=bump(n,P,uv,t,1.1);
   float led=smoothstep(.55,.95,n.y);a=mix(a,tint(texture2D(gc,P.xz/6.).rgb,gt),led*.65);vec3 c=shade(a,n,V,P,B.xy,t.b,ice*.9+.04);if(ice>0.)c+=vec3(.05,.24,.42)*B.y*.25;gl_FragColor=vec4(hazed(c,P),1.);}`});function ko(i,t,e=1){let n=new dr(1,i),s=n.attributes.position,r=new ii;for(let a=0;a<s.count;a++){r.fromBufferAttribute(s,a).normalize();let o=.74+.5*Qs(r.x*1.6+t*9,r.y*1.6,r.z*1.6);for(let l=0;l<7;l++){let c=wi(l,t,1)-.5,h=wi(l,t,2)-.5,f=wi(l,t,3)-.5,u=Math.hypot(c,h,f)||1,m=(r.x*c+r.y*h+r.z*f)/u*o,p=.62+wi(l,t,4)*.2;m>p&&(o*=ns(1,p/m,.85*e))}o+=(No(r.x*4+t,r.y*4,r.z*4)-.4)*.09*e,s.setXYZ(a,r.x*o,r.y*o,r.z*o)}return n.computeVertexNormals(),n}function ym(i,t,e){let n=new $e,s=i.n,r=2,a=Math.floor(s/r),o={p:[0,0,0],t:[0,0,0],u:[0,0,0],r:[0,0,0]},l=[0,1.6,3.6,6,8.2,9.8,11.2,12.8,14.6,17,20,24,29,36,46,60,80],c=l.length,h=9,f=5,u=7,m=h+2*(f+u+c),p=(a+1)*m,y=new Float32Array(p*3),g=new Float32Array(p*3),x=new Float32Array(p*4),b=new Float32Array(p*2),P=new Float32Array(p*2),E=new Uint8Array((a+1)*2),T=new ii,S=new ii,d=(v,N)=>{let H=v/i.length*6.28318*4,q=di(Math.cos(H)*3+N*40,Math.sin(H)*3,2.5),nt=di(Math.cos(H)*9+N*11,Math.sin(H)*9,7.5);return t.wallH*(i.def.wall||1)*(.42+.85*q+.3*(nt-.5))},M=v=>{let N=0;for(let H=-36;H<=36;H+=6){let q=i.k[(v+H+s)%s];Math.abs(q)>Math.abs(N)&&(N=q)}return N},w=(v,N,H,q,nt,rt,z,X,ct,xt,D,J)=>{let j=N*m+v;y[j*3]=H,y[j*3+1]=q,y[j*3+2]=nt,g[j*3+1]=1,x[j*4]=rt,x[j*4+1]=z,x[j*4+2]=X,x[j*4+3]=ct,b[j*2]=xt,b[j*2+1]=D};for(let v=0;v<=a;v++){let N=v*r%(a*r),H=N*i.ds,q=v===a?i.length:H,nt=i.w[N],rt=i.k[N];i.frame(H,o),S.set(o.r[0],0,o.r[2]).normalize();let z=i.rise(H)<-1,X=i.ext,ct=[X[0].cw[N]>.05,X[1].cw[N]>.05];E[v*2]=ct[0],E[v*2+1]=ct[1];let xt=-nt-(ct[0]&&X[0].gap[N]<2?X[0].gap[N]+X[0].cw[N]:0),D=nt+(ct[1]&&X[1].gap[N]<2?X[1].gap[N]+X[1].cw[N]:0);for(let J=0;J<h;J++){let j=J/(h-1)*2-1,ht=Math.sign(j)*Math.abs(j)**.8*nt;i.point(H,ht,0,T);let ft=(di(T.x/5,1,T.z/5)-.5)*.18;z?w(J,v,T.x+ft*9,T.y+ft*14,T.z,q,ht,1,14,q,ht):w(J,v,T.x,T.y+ft-.05,T.z,q,ht,0,Math.min(ht-xt,D-ht),rt,0)}for(let J of[0,1]){let j=J?1:-1,ht=h+J*(f+u+c),ft=X[J],vt=ft.gap[N],Lt=ft.cw[N],U=nt,Z=nt+vt,at=Z+Lt,Y=vt>=2;for(let qe=0;qe<f;qe++){let Oe=Z+qe/(f-1)*Lt;i.point(H,j*Oe,0,T),w(ht+qe,v,T.x,T.y-.05+(di(T.x/5,1,T.z/5)-.5)*.18,T.z,q,j*Oe,0,Y?Math.min(Oe-Z,at-Oe):at-Oe,rt,0)}let dt=Math.min(vt*2.1,40)*(.7+.6*di(q/45,J*7,3)),ut=0;for(let qe=0;qe<u;qe++){let Oe=qe/(u-1),Ei=ns(U,Z,Oe),hn=Math.min(1,Math.sin(Oe*Math.PI)*1.9)**.75;i.point(H,j*Ei,0,T);let hs=T.y,pi=Y?dt*hn:0,Wi=Y?js(2,14,vt)*(qe>0&&qe<u-1?1:0):0,Na=(No(T.x/16,(hs+pi)/16,T.z/16)-.45)*5*Wi;T.addScaledVector(S,j*Na),pi*=1+(Qs(T.x/12,pi/12,T.z/12)-.5)*.7*Wi,ut+=qe?Math.hypot((Z-U)/(u-1),pi-x[(v*m+ht+f+qe-1)*4+3]):0,w(ht+f+qe,v,T.x,hs+pi-.05,T.z,q,j*Ei,1,pi,q,ut)}let Dt=M(N)*j,Ut=Dt>0?Math.max(14,.82/Dt-at):999,Me=d(H,J),Dn=l[c-1],cn=Math.min(1,Ut/Dn);ut=0;let Ls=0,Gi=0;for(let qe=0;qe<c;qe++){let Oe=l[qe],Ei=Oe<=10?Oe*Math.min(1,Ut/30):ns(10*Math.min(1,Ut/30),Ut>=Dn?Dn:Ut,(Oe-10)/(Dn-10)),hn=Oe<7?Oe*Oe*.085:ns(4.2,Me,dh((Oe-7)/22,0,1)**.85);Oe>29&&(hn=Me+(Oe-29)*.12),i.point(H,j*at,0,T);let hs=T.y;if(T.addScaledVector(S,j*Ei),qe){let pi=js(1,9,Oe),Wi=Qs(T.x/26,(hs+hn)/34,T.z/26)-.5,Na=No(T.x/9,(hs+hn)/13,T.z/9)-.42,Qo=(Wi*15+Na*4.2)*pi*Math.min(1,Ut/60);if(T.addScaledVector(S,j*Math.max(Qo,-Ei*.45)),hn+=pi*(di(T.x/18,4,T.z/18)-.5)*(Oe>26?14:5)+(Oe<7?(di(T.x/2.4,0,T.z/2.4)-.3)*.9:0),t.terrace&&Oe>9&&Oe<30){let ka=hn/11,zh=ka-Math.floor(ka);hn=(Math.floor(ka)+js(.25,.95,zh))*11}hn=Math.max(hn,Ls-3)}ut+=Math.hypot(Ei-Gi,hn-Ls),Gi=Ei,Ls=hn,w(ht+f+u+qe,v,T.x,hs+hn-.05,T.z,q,j*(at+Ei),1,hn,q,ut)}}}let _=1e9,A=-1e9,C=1e9,I=-1e9;for(let v=0;v<p;v++)_=Math.min(_,y[v*3]),A=Math.max(A,y[v*3]),C=Math.min(C,y[v*3+2]),I=Math.max(I,y[v*3+2]);let F=6;_-=60,C-=60;let O=Math.ceil((A+60-_)/F),B=Math.ceil((I+60-C)/F),k=new Float32Array(O*B).fill(-1e4);for(let v=0;v<=a;v++)for(let N=0;N<m;N++){let H=v*m+N,q=Math.floor((y[H*3]-_)/F),nt=Math.floor((y[H*3+2]-C)/F),rt=y[H*3+1],z=nt*O+q;if(rt>k[z]&&(k[z]=rt),x[H*4+2]>.5&&x[H*4+3]>12)for(let X of[z+1,z-1,z+O,z-O])rt-3>k[X]&&(k[X]=rt-3)}let W=(v,N)=>{let H=(v-_)/F-.5,q=(N-C)/F-.5,nt=Math.floor(H),rt=Math.floor(q);if(nt<0||rt<0||nt>=O-1||rt>=B-1)return-1e4;let z=H-nt,X=q-rt,ct=rt*O+nt;return ns(ns(k[ct],k[ct+1],z),ns(k[ct+O],k[ct+O+1],z),X)},V=e.sd.value,it=Math.hypot(V.x,V.z),pt=V.x/it,bt=V.z/it,Rt=V.y/it,ot=[0,1,2,3,4,5].map(v=>[Math.cos(v*1.0472+.3),Math.sin(v*1.0472+.3)]),Mt=(v,N,H)=>{let q=1;for(let rt=11;rt<420;rt+=rt<60?7:16){let z=W(v+pt*rt,H+bt*rt);if(z>-5e3){let X=N+1+Rt*rt-z;if(q=Math.min(q,X/(rt*.07+1)+.5),q<=0)break}}let nt=0;for(let[rt,z]of ot){let X=0;for(let ct of[12,22,38,65]){let xt=W(v+rt*ct,H+z*ct);xt>-5e3&&(X=Math.max(X,(xt-N-1)/ct))}nt+=1-X/Math.sqrt(1+X*X)}return[dh(q,0,1),dh(nt/6*1.25+.06,.1,1)]},Pt=[];{let v=-1;for(let N=0;N<=s;N++){let H=N<s&&i.tun[N]>.5;H&&v<0&&(v=N),!H&&v>=0&&(Pt.push({a:v*i.ds+8,b:N*i.ds-8,hw:q=>i.scalar(i.w,q),xc:()=>0,H:12.5,x:0}),v=-1)}}for(let v of i.splits)if(v.tun){let N=i.ext[v.side];Pt.push({a:v.tun[0],b:v.tun[1],hw:H=>i.scalar(N.cw,H)/2,xc:H=>v.sg*(i.scalar(i.w,H)+i.scalar(N.gap,H)+i.scalar(N.cw,H)/2),H:9,x:v.sg,lane:1})}let zt=(v,N)=>{let H=1;for(let q of Pt){if(q.lane?i.inLane(v,N)!==q.x:i.inLane(v,N))continue;let nt=Math.min(v-q.a,q.b-v);nt>-6&&(H=Math.min(H,1-js(-6,20,nt)))}return H};for(let v=0;v<p;v++){let N=Mt(y[v*3],y[v*3+1],y[v*3+2]),H=x[v*4+2]<.5||x[v*4+3]<9?zt(x[v*4],x[v*4+1]):1;P[v*2]=N[0]*H,P[v*2+1]=ns(.46,N[1],H)}for(let v=0;v<m;v++){let N=v,H=a*m+v;P[H*2]=P[N*2],P[H*2+1]=P[N*2+1]}i.sunAt=new Float32Array(a+1);for(let v=0;v<=a;v++)i.sunAt[v]=P[(v*m+(h>>1))*2];i.sunStep=r,i.cave=zt;let St={position:new re(y,3),up:new re(g,3),dat:new re(x,4),auv:new re(b,2),bake:new re(P,2)},Xt=oe?3:1,De=(v,N)=>{let H=Math.min(Xt,a-v)*m,q=(nt,rt,z)=>{let X=oe&&(rt-1)%2===0?2:1;for(let ct=nt;ct<nt+rt-1;ct+=X){let xt=v*m+ct,D=xt+X,J=xt+H,j=J+X;z?N.push(xt,J,D,D,J,j):N.push(xt,D,J,D,j,J)}};q(0,h,!1);for(let nt of[0,1]){let rt=h+nt*(f+u+c),z=!nt,X=Math.min(a,v+Xt);if(E[v*2+nt]||E[X*2+nt]){q(rt,f,z);let ct=i.ext[nt].gap[v*r%s],xt=i.ext[nt].gap[X*r%s];(ct>.01||xt>.01)&&q(rt+f,u,z)}q(rt+f+u,c,z)}},Vt=[];for(let v=0;v<a;v+=Xt)De(v,Vt);let fe=new we;fe.setAttribute("position",St.position),fe.setIndex(Vt),fe.computeVertexNormals(),St.normal=fe.attributes.normal;{let v=St.normal.array;for(let N=0;N<m;N++){let H=N*3,q=(a*m+N)*3,nt=v[H]+v[q],rt=v[H+1]+v[q+1],z=v[H+2]+v[q+2],X=Math.hypot(nt,rt,z)||1;for(let ct of[H,q])v[ct]=nt/X,v[ct+1]=rt/X,v[ct+2]=z/X}}let Ee=k_(e),ie=oe?42:40;for(let v=0;v<a;v+=ie){let N=[];for(let z=v;z<Math.min(a,v+ie);z+=Xt)De(z,N);let H=new we;for(let z in St)H.setAttribute(z,St[z]);H.setIndex(N);let q=new xi,nt=new ii;for(let z of N)q.expandByPoint(nt.fromArray(y,z*3));H.boundingSphere=q.getBoundingSphere(new vi),H.boundingSphere.radius+=6;let rt=new _e(H,Ee);rt.userData.far=1,n.add(rt)}let Ne=(v,N,H,q,nt)=>{let rt=[],z=[],X=[],ct=[],xt=[];for(let j=0;j<v;j++)for(let ht=0;ht<N;ht++){let ft=H(j,ht);rt.push(ft.p.x,ft.p.y,ft.p.z),z.push(ft.s,ft.x||0,1,ft.h),X.push(ft.u,ft.v),ct.push(ft.l[0],ft.l[1])}for(let j=0;j<v-1;j++)for(let ht=0;ht<N-1;ht++){let ft=j*N+ht,vt=ft+1,Lt=ft+N,U=Lt+1;q?xt.push(ft,Lt,vt,vt,Lt,U):xt.push(ft,vt,Lt,vt,U,Lt)}let D=new we;D.setAttribute("position",new te(rt,3)),D.setAttribute("dat",new te(z,4)),D.setAttribute("auv",new te(X,2)),D.setAttribute("bake",new te(ct,2)),D.setAttribute("up",new te(new Float32Array(rt.length),3)),D.setIndex(xt),D.computeVertexNormals(),D.computeBoundingSphere();let J=new _e(D,Ee);return n.add(J),J},ge=[];for(let v of Pt){let N=Math.ceil((v.b-v.a)/4)+1,H=19,q=v.lane?1.2:2,nt=(X,ct,xt,D)=>{let J=v.hw(X)+q,j=-Math.cos(ct)*J*xt,ht=Math.sin(ct)**.8*v.H*xt-.6;return i.frame(X,o),i.point(X,v.xc(X),0,D),D.x+=o.r[0]*j,D.y+=ht,D.z+=o.r[2]*j,j};Ne(N,H,(X,ct)=>{let xt=Math.min(v.a+X*4,v.b),D=Math.PI*ct/(H-1),J=new ii;nt(xt,D,1,J);let j=1+.17*No(J.x/7,J.y/7,J.z/7)+.1*Qs(J.x/14,J.y/14,J.z/14)*(ct&&ct<H-1?1:0);nt(xt,D,j,J);let ht=Math.min(xt-v.a,v.b-xt),ft=1-js(0,26,ht),vt=Math.exp(-(((xt-v.a)%28-14)**2)/60);return{p:J,s:xt,h:40,u:xt,v:D*(v.H+6),l:[0,.2+.4*ft*ft+.3*vt]}},!0);for(let X=v.a+14;X<v.b-6;X+=28)ge.push([X,v]);for(let X of[0,1]){let ct=X?v.b:v.a,xt=X?-1:1,D=8,J=v.lane?17:40;i.frame(ct,o);let j=new ii(o.t[0],0,o.t[2]).normalize().multiplyScalar(xt),ht=new ii;i.point(ct,v.xc(ct),2,ht),Ne(D,H,(ft,vt)=>{let Lt=Math.PI*vt/(H-1),U=new ii,Z=ft/(D-1);nt(ct,Lt,1.06,U);let at=U.clone().sub(ht);at.y=Math.max(at.y,-1),at.normalize(),U.addScaledVector(at,Z*Z*J*.6+Z*J*.4);let Y=ft?(No(U.x/9,U.y/9,U.z/9)-.35)*5.5+Qs(U.x/20,U.y/20,U.z/20)*5-2:0;U.addScaledVector(j,Z*7-Y-(ft?.6:0));let dt=Mt(U.x-j.x*9,U.y,U.z-j.z*9);return{p:U,s:ct,h:20+Z*20,u:Math.cos(Lt)*(12+Z*J),v:Math.sin(Lt)*(12+Z*J),l:[dt[0],Math.max(.3,dt[1])]}},!!X)}let rt=13,z=v.lane?16:52;Ne(N,rt,(X,ct)=>{let xt=Math.min(v.a+X*4,v.b),D=ct/(rt-1)*2-1,J=new ii;i.frame(xt,o),i.point(xt,v.xc(xt),0,J),J.x+=o.r[0]*D*(v.hw(xt)+z),J.z+=o.r[2]*D*(v.hw(xt)+z);let j=v.H+(v.lane?5:16)+(v.lane?4:14)*(1-D*D)+Qs(J.x/22,3,J.z/22)*(v.lane?5:16);J.y+=j;let ht=Mt(J.x,J.y+4,J.z);return{p:J,s:xt,h:j,u:xt,v:D*z,l:[Math.max(ht[0],.2),Math.max(ht[1],.5)]}},!1)}let ke=23,Yt=()=>(ke=ke*16807%2147483647)/2147483647;for(let v=i.def.arches===!1?1e9:380;v<i.length-260;v+=300+Yt()*260){if(i.ext[0].cw[Math.floor(v/i.ds)]>0||i.ext[1].cw[Math.floor(v/i.ds)]>0||Pt.some(D=>v>D.a-70&&v<D.b+70)||i.nearJump(v,10,130))continue;let N=i.scalar(i.w,v),H=N+13+Yt()*5,q=19+Yt()*13,nt=2.6+Yt()*2.6,rt=(Yt()-.5)*26,z=Yt()*50;i.frame(v,o);let X=new ii,ct=new ii(o.t[0],0,o.t[2]).normalize(),xt=new ii(o.r[0],0,o.r[2]).normalize();i.point(v,0,0,X),Ne(22,11,(D,J)=>{let j=Math.PI*(D/21),ht=J/10*Math.PI*2,ft=X.clone(),vt=nt*(1+1.7*Math.abs(Math.cos(j))**3),Lt=-Math.cos(j),U=Math.sin(j),Z=vt*(.75+.7*Qs(D*.55+z,Math.cos(ht)*1.2,Math.sin(ht)*1.2));ft.addScaledVector(xt,Lt*H+Lt*Math.cos(ht)*Z),ft.y+=U**.85*q-3+U*Math.cos(ht)*Z,ft.addScaledVector(ct,Math.sin(ht)*Z*1.25+Math.cos(j)*rt);let at=Mt(ft.x,ft.y+2,ft.z);return{p:ft,s:v,h:20,u:D*3,v:J/10*nt*6,l:[Math.max(at[0],.15),Math.max(.4,at[1])]}},!0)}{let v=oe?52:26,N=900,H=Math.ceil((A-_+N*2)/v),q=Math.ceil((I-C+N*2)/v),nt=[];for(let rt=0;rt<s;rt+=16)nt.push([i.P[rt*3],i.P[rt*3+1],i.P[rt*3+2]]);Ne(q,H,(rt,z)=>{let X=_-N+z*v,ct=C-N+rt*v,xt=1e9;for(let j=-4;j<=4;j++)for(let ht=-4;ht<=4;ht++){let ft=W(X+j*6.2,ct+ht*6.2);ft>-5e3&&(xt=Math.min(xt,ft))}let D;if(xt<1e8)D=xt-5;else{let j=1e12,ht=0;for(let Lt of nt){let U=(Lt[0]-X)**2+(Lt[2]-ct)**2;U<j&&(j=U,ht=Lt[1])}j=Math.sqrt(j);let ft=Qs(X/190,2,ct/190),vt=js(.52,.6,ft)*70+js(.6,.68,ft)*50;D=ht+t.wallH*.95+(di(X/60,5,ct/60)-.5)*20+vt*js(120,420,j)}let J=xt<1e8?[.6,.7]:Mt(X,D+3,ct);return{p:new ii(X,D,ct),s:0,h:60,u:X,v:ct,l:[Math.max(J[0],.3),Math.max(J[1],.7)]}},!0)}let Ln=U_(e),je=(v,N)=>{let H=new dn(v,Ln,N.length),q=new Float32Array(N.length*3),nt=new jt,rt=new yn;return N.forEach((z,X)=>{rt.setFromEuler(new An(z.a*2,z.a*7,z.a*4)),H.setMatrixAt(X,nt.compose(z.p,rt,new ii(z.r,z.r*z.f,z.r))),q.set([z.l[0],z.l[1],z.r],X*3)}),v.setAttribute("inst",new Yn(q,3)),H.frustumCulled=!1,n.add(H),H},en=(v,N)=>{let H=i.scalar(i.w,v),q=i.ext[N>0?1:0];return H+i.scalar(q.gap,v)+i.scalar(q.cw,v)},rn=[[],[],[]],ln=new Map,$=(v,N)=>(i.point(v,N,0,T),T.clone());for(let v of i.rocks||[]){let N=$(v.s,v.x),H=Mt(N.x,N.y+1,N.z),q=zt(v.s,v.x);N.y+=v.r*.35;let nt=v.id%3;ln.set(v.id,[nt,rn[nt].length]),rn[nt].push({p:N,r:v.r*1.18,f:.95,a:v.s%7,l:[H[0]*q,ns(.3,H[1],q)]})}let Tn=Math.round(t.rocks*(oe?.35:e.quality?1:.6));for(let v=0;v<Tn;v++){let N=Yt()*i.length,H=Yt()<.5?-1:1;if(Pt.some(X=>N>X.a-8&&N<X.b+8))continue;let q=1+Yt()**2.6*7,nt=q*.95+.6+Yt()*5,rt=$(N,H*en(N,H));i.frame(N,o),rt.x+=o.r[0]*H*nt,rt.z+=o.r[2]*H*nt;let z=Mt(rt.x,rt.y+q,rt.z);rt.y+=Math.min(nt,7)**2*.085+q*.25,rn[q>3.4?0:1+v%2].push({p:rt,r:q,f:.7+Yt()*.4,a:Yt()*6,l:z})}let Se=rn.map((v,N)=>je(ko(oe?1:N?2:4,N+1),v)),Ae=new Map,wt=new jt().makeScale(0,0,0),Xe=v=>{let N=ln.get(v);if(!N||Ae.has(v))return;let H=new jt;Se[N[0]].getMatrixAt(N[1],H),Ae.set(v,H),Se[N[0]].setMatrixAt(N[1],wt),Se[N[0]].instanceMatrix.needsUpdate=!0},Bt=()=>{for(let[v,N]of Ae){let H=ln.get(v);Se[H[0]].setMatrixAt(H[1],N),Se[H[0]].instanceMatrix.needsUpdate=!0}Ae.clear()},Gt=[],L=oe?1:Math.round(1700*(e.quality?1:.5));for(let v=0;v<L;v++){let N=Yt()*i.length,H=Yt()<.5?-1:1,q=en(N,H),nt=H*(q-Yt()**2.2*q*.9+1.6),rt=Math.abs(nt)>q-2?.2+Yt()**2*.8:.08+Yt()**3*.24,z=$(N,nt),X=Mt(z.x,z.y+.5,z.z),ct=zt(N,nt);z.y+=rt*.2,Gt.push({p:z,r:rt,f:.6+Yt()*.4,a:Yt()*6,l:[X[0]*ct,ns(.2,X[1],ct)]})}return je(ko(1,9,.6),Gt),{group:n,at:W,light:Mt,lamps:ge,tubes:Pt,cave:zt,edges:en,hide:Xe,mend:Bt,rockMat:Ln}}ga();Oi();Oi();function bm(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new we;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,m=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let m=i[u].index;for(let p=0;p<m.count;++p)f.push(m.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=_m(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let m=[];for(let y=0;y<a[h].length;++y)m.push(a[h][y][u]);let p=_m(m);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function _m(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Zn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new re(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,m=h.count;u<m;u++)for(let p=0;p<e;p++){let y=h.getComponent(u,p);o.setComponent(u+f,p,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var F_=new Float64Array(1),p2=new Int32Array(F_.buffer);function Mm(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let T=0;T<r;T++)a[3*T+0]=s.getX(T),a[3*T+1]=s.getY(T),a[3*T+2]=s.getZ(T)}let o=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let T=0;T<c;T++){let S=9*T,d=a[S+0],M=a[S+1],w=a[S+2],_=a[S+3],A=a[S+4],C=a[S+5],I=a[S+6],F=a[S+7],O=a[S+8],B=I-_,k=F-A,W=O-C,V=d-_,it=M-A,pt=w-C,bt=k*pt-W*it,Rt=W*V-B*pt,ot=B*it-k*V,Mt=1/(Math.sqrt(bt*bt+Rt*Rt+ot*ot)||1);h[3*T+0]=bt*Mt,h[3*T+1]=Rt*Mt,h[3*T+2]=ot*Mt}let f=new Int32Array(r),u=new Float64Array(r*3),m=1;for(;m<r*2;)m<<=1;let p=m-1,y=new Int32Array(m),g=0;for(let T=0;T<r;T++){let S=3*T,d=Math.trunc(a[S+0]*l),M=Math.trunc(a[S+1]*l),w=Math.trunc(a[S+2]*l),_=(Math.imul(d,73856093)^Math.imul(M,19349663)^Math.imul(w,83492791))&p;for(;;){let A=y[_];if(A===0){let I=3*g;u[I+0]=d,u[I+1]=M,u[I+2]=w,y[_]=g+1,f[T]=g++;break}let C=3*(A-1);if(u[C+0]===d&&u[C+1]===M&&u[C+2]===w){f[T]=A-1;break}_=_+1&p}}let x=new Int32Array(g+1);for(let T=0;T<r;T++)x[f[T]+1]++;for(let T=0;T<g;T++)x[T+1]+=x[T];let b=new Int32Array(r),P=x.slice(0,g);for(let T=0;T<c;T++){let S=3*T;b[P[f[S+0]]++]=T,b[P[f[S+1]]++]=T,b[P[f[S+2]]++]=T}let E=new Float32Array(r*3);for(let T=0;T<c;T++){let S=3*T,d=h[S+0],M=h[S+1],w=h[S+2];for(let _=0;_<3;_++){let A=S+_,C=f[A],I=0,F=0,O=0;for(let k=x[C],W=x[C+1];k<W;k++){let V=3*b[k],it=h[V+0],pt=h[V+1],bt=h[V+2];d*it+M*pt+w*bt>o&&(I+=it,F+=pt,O+=bt)}let B=1/(Math.sqrt(I*I+F*F+O*O)||1);E[3*A+0]=I*B,E[3*A+1]=F*B,E[3*A+2]=O*B}}return n.setAttribute("normal",new re(E,3,!1)),n}var Sm=i=>.5+i/6.4,Tm=i=>.5-i/10.5,va=[.02,.02],Ss=[.98,.02],si=[.02,.98];function Em(i,t,e){let n=new we;n.setAttribute("position",new te(i,3)),n.setIndex(t),n=n.toNonIndexed(),n=Mm(n,.72);let s=n.attributes.position,r=new Float32Array(s.count*2);for(let a=0;a<s.count;a++)e?(r[a*2]=e[0],r[a*2+1]=e[1]):(r[a*2]=Sm(s.getX(a)),r[a*2+1]=Tm(s.getZ(a)));return n.setAttribute("uv",new re(r,2)),n}function We(i,t,e=22){let n=[],s=[];i.forEach(([r,a,o,l,c=0,h=0,f=2.4])=>{for(let u=0;u<e;u++){let m=u/e*Math.PI*2,p=Math.cos(m),y=Math.sin(m),g=2/f;n.push(h+Math.sign(p)*Math.abs(p)**g*a,c+Math.sign(y)*Math.abs(y)**g*(y>0?o:l),r)}});for(let r=0;r<i.length-1;r++)for(let a=0;a<e;a++){let o=r*e+a,l=r*e+(a+1)%e,c=o+e,h=l+e;s.push(o,l,c,l,h,c)}for(let[r,a]of[[0,1],[i.length-1,0]]){let o=n.length/3,l=i[r];n.push(l[5]||0,l[4]||0,l[0]);for(let c=0;c<e;c++){let h=r*e+c,f=r*e+(c+1)%e;s.push(...a?[o,f,h]:[o,h,f])}}return Em(n,s,t)}function ze(i,t,e,n,s=.35){let r=[],a=new K(...t).normalize();for(let c of[1,-1])i.forEach((h,f)=>{let u=e*c*(f===1||f===2?s:1)*(f<2?.35:1);r.push(h[0]+a.x*u,h[1]+a.y*u,h[2]+a.z*u)});let o=[0,1,2,0,2,3,4,6,5,4,7,6];for(let c=0;c<4;c++){let h=(c+1)%4;o.push(c,c+4,h,h,c+4,h+4)}let l=c=>new K(r[c*3],r[c*3+1],r[c*3+2]);if(l(1).sub(l(0)).cross(l(2).sub(l(0))).dot(a)<0)for(let c=0;c<o.length;c+=3)[o[c+1],o[c+2]]=[o[c+2],o[c+1]];return Em(r,o,n)}var me=i=>[1,-1].map(i),Si=(i,t,e,n)=>We([[e-1,n*.9,n*.9,n*.9,t,i,2],[e-.35,n*1.12,n*1.12,n*1.12,t,i,2],[e+.25,n,n,n,t,i,2],[e+.2,n*.74,n*.74,n*.74,t,i,2],[e-.4,n*.6,n*.6,n*.6,t,i,2]],va,18),O_={kestrel:()=>({parts:[We([[-4.3,.06,.05,.05,-.1],[-3.4,.24,.16,.12,-.06],[-1.9,.46,.36,.2,0],[-.3,.66,.62,.28,.02],[1.2,.74,.66,.32,.04],[2.7,.58,.46,.3,.06],[3.1,.5,.36,.26,.06]]),We([[-1.75,.1,.05,.1,.36],[-1,.3,.24,.2,.42],[-.1,.34,.33,.2,.48],[.9,.16,.2,.2,.56]],Ss,16),...me(i=>We([[-2.7,.05,.04,.04,-.22,i*1.95],[-1.6,.24,.16,.16,-.18,i*1.9],[.4,.36,.3,.24,-.1,i*1.72],[2.3,.34,.3,.24,-.06,i*1.62],[2.9,.24,.2,.18,-.06,i*1.6]])),...me(i=>ze([[i*.5,.06,-.6],[i*1.7,-.12,.1],[i*1.6,-.08,2.1],[i*.55,.06,2.3]],[0,1,0],.11,null,.8)),...me(i=>ze([[i*1.62,.1,1.2],[i*2.02,1.12,2.5],[i*2.08,1.14,3.2],[i*1.62,.1,2.7]],[1,-.4*i,0],.07)),ze([[-2.02,1.06,2.55],[2.02,1.06,2.55],[2.05,1.12,3.1],[-2.05,1.12,3.1]],[0,1,0],.045,si,1),...me(i=>Si(i*1.62,-.06,3,.24)),Si(0,.08,3.2,.36)],eng:[[0,.08,3.4,.34],[1.62,-.06,3.2,.21],[-1.62,-.06,3.2,.21]]}),oortworks:()=>({parts:[We([[-5,.04,.04,.04,-.08],[-3.6,.2,.16,.12,-.05],[-1.4,.42,.34,.22,0],[.8,.6,.56,.3,.04],[2.4,.7,.62,.36,.06],[3.2,.56,.48,.34,.08]]),We([[-.6,.08,.05,.1,.36],[.2,.27,.27,.2,.42],[1.1,.28,.32,.2,.5],[2.1,.12,.16,.2,.58]],Ss,16),...me(i=>ze([[i*.35,0,-1.7],[i*2.35,-.3,1.75],[i*2.4,-.28,2.6],[i*.5,.02,2.7]],[0,1,0],.15,null,.4)),...me(i=>We([[.5,.05,.05,.05,-.28,i*2.42],[1.4,.17,.14,.26,-.26,i*2.42],[2.6,.17,.18,.28,-.24,i*2.42],[3.1,.08,.1,.12,-.22,i*2.42]],si,14)),ze([[0,.5,1],[0,1.75,2.75],[0,1.78,3.45],[0,.5,3.1]],[1,0,0],.1),...me(i=>ze([[i*.02,1.62,2.7],[i*.95,1.5,3],[i*.95,1.52,3.4],[i*.02,1.66,3.4]],[0,1,0],.05,si)),...me(i=>Si(i*.42,.06,3.3,.33))],eng:[[.42,.06,3.5,.3],[-.42,.06,3.5,.3]]}),mamba:()=>({parts:[...me(i=>We([[-3.9,.05,.04,.04,-.2,i*.86],[-2.7,.24,.15,.13,-.16,i*.92],[-.8,.4,.3,.22,-.08,i*1.02],[1.2,.5,.42,.3,-.02,i*1.06],[2.4,.42,.36,.28,0,i*1.02],[2.8,.34,.28,.24,0,i*1]])),We([[-1.3,.2,.06,.08,.02],[-.3,.62,.34,.2,.06],[1.2,.72,.52,.26,.08],[2.5,.5,.36,.2,.08]]),We([[-.75,.12,.05,.1,.22],[0,.36,.3,.2,.3],[.8,.36,.34,.2,.42],[1.7,.16,.16,.2,.46]],Ss,16),...me(i=>ze([[i*1.3,-.02,-.4],[i*2.3,-.36,1.2],[i*2.35,-.36,1.9],[i*1.35,0,2]],[.2*i,1,0],.1)),...me(i=>ze([[i*1,.32,1.1],[i*1.32,1.05,2.4],[i*1.36,1.05,3],[i*1,.3,2.6]],[1,-.3*i,0],.07,si)),ze([[-.9,-.12,-2],[.9,-.12,-2],[.95,-.12,-1.6],[-.95,-.12,-1.6]],[0,1,0],.05,si,1),...me(i=>Si(i*1.02,.02,2.9,.3))],eng:[[1.02,.02,3.1,.28],[-1.02,.02,3.1,.28]]}),taiga:()=>({parts:[We([[-3.7,.42,.06,.06,-.16,0,4],[-2.6,.72,.24,.18,-.1,0,3.6],[-.8,.9,.5,.3,-.02,0,3.4],[1.4,1,.68,.38,.02,0,3.4],[2.8,.86,.56,.36,.04,0,3.4],[3.1,.76,.46,.3,.04,0,3.4]]),We([[-1.7,.2,.05,.1,.3,0,3],[-.9,.44,.28,.2,.36,0,3],[.1,.42,.32,.2,.46,0,3],[.9,.24,.16,.2,.56,0,3]],Ss,16),...me(i=>We([[-2,.34,.12,.14,-.2,i*1.72,4],[-1.2,.52,.34,.26,-.14,i*1.76,4],[1.6,.56,.44,.3,-.08,i*1.72,4],[2.6,.46,.36,.28,-.06,i*1.66,4]])),...me(i=>ze([[i*.6,.1,-1],[i*1.6,0,-.6],[i*1.6,0,2],[i*.6,.1,2.2]],[0,1,0],.16,va,1)),...me(i=>ze([[i*1.72,.25,1.1],[i*1.8,.95,1.9],[i*1.8,.95,3.1],[i*1.72,.25,2.5]],[1,0,0],.09)),ze([[-1.85,.9,2.1],[1.85,.9,2.1],[1.85,1.02,3.1],[-1.85,1.02,3.1]],[0,1,0],.07,si,1),...me(i=>Si(i*1.7,-.06,2.8,.34)),...me(i=>Si(i*.42,.1,3.1,.3))],eng:[[1.7,-.06,3,.31],[-1.7,-.06,3,.31],[.42,.1,3.3,.27],[-.42,.1,3.3,.27]]})},B_=[()=>({parts:[We([[-4.3,.06,.05,.05,-.1],[-3.4,.24,.16,.12,-.06],[-1.9,.46,.36,.2,0],[-.3,.66,.62,.28,.02],[1.2,.74,.66,.32,.04],[2.7,.58,.46,.3,.06],[3.1,.5,.36,.26,.06]]),We([[-1.75,.1,.05,.1,.36],[-1,.3,.24,.2,.42],[-.1,.34,.33,.2,.48],[.9,.16,.2,.2,.56]],Ss,16),Si(0,.08,3.2,.36)],eng:[[0,.08,3.4,.34]],top:.6}),()=>({parts:[We([[-5,.04,.04,.04,-.08],[-3.6,.2,.16,.12,-.05],[-1.4,.42,.34,.22,0],[.8,.6,.56,.3,.04],[2.4,.7,.62,.36,.06],[3.2,.56,.48,.34,.08]]),We([[-.6,.08,.05,.1,.36],[.2,.27,.27,.2,.42],[1.1,.28,.32,.2,.5],[2.1,.12,.16,.2,.58]],Ss,16),...me(i=>Si(i*.42,.06,3.3,.33))],eng:[[.42,.06,3.5,.3],[-.42,.06,3.5,.3]],top:.6}),()=>({parts:[...me(i=>We([[-3.9,.05,.04,.04,-.2,i*.86],[-2.7,.24,.15,.13,-.16,i*.92],[-.8,.4,.3,.22,-.08,i*1.02],[1.2,.5,.42,.3,-.02,i*1.06],[2.4,.42,.36,.28,0,i*1.02],[2.8,.34,.28,.24,0,i*1]])),We([[-1.3,.2,.06,.08,.02],[-.3,.62,.34,.2,.06],[1.2,.72,.52,.26,.08],[2.5,.5,.36,.2,.08]]),We([[-.75,.12,.05,.1,.22],[0,.36,.3,.2,.3],[.8,.36,.34,.2,.42],[1.7,.16,.16,.2,.46]],Ss,16),ze([[-.9,-.12,-2],[.9,-.12,-2],[.95,-.12,-1.6],[-.95,-.12,-1.6]],[0,1,0],.05,si,1),...me(i=>Si(i*1.02,.02,2.9,.3))],eng:[[1.02,.02,3.1,.28],[-1.02,.02,3.1,.28]],top:.42}),()=>({parts:[We([[-3.7,.42,.06,.06,-.16,0,4],[-2.6,.72,.24,.18,-.1,0,3.6],[-.8,.9,.5,.3,-.02,0,3.4],[1.4,1,.68,.38,.02,0,3.4],[2.8,.86,.56,.36,.04,0,3.4],[3.1,.76,.46,.3,.04,0,3.4]]),We([[-1.7,.2,.05,.1,.3,0,3],[-.9,.44,.28,.2,.36,0,3],[.1,.42,.32,.2,.46,0,3],[.9,.24,.16,.2,.56,0,3]],Ss,16),...me(i=>Si(i*.42,.1,3.1,.3))],eng:[[.42,.1,3.3,.27],[-.42,.1,3.3,.27]],top:.62})],z_=[()=>({parts:[],eng:[]}),()=>({parts:[...me(i=>We([[-2.7,.05,.04,.04,-.22,i*2],[-1.6,.24,.16,.16,-.18,i*1.98],[.4,.36,.3,.24,-.1,i*1.9],[2.3,.34,.3,.24,-.06,i*1.84],[2.9,.24,.2,.18,-.06,i*1.82]])),...me(i=>ze([[i*.5,.06,-.6],[i*1.9,-.12,.1],[i*1.8,-.08,2.1],[i*.55,.06,2.3]],[0,1,0],.11,null,.8)),...me(i=>Si(i*1.84,-.06,3,.24))],eng:[[1.84,-.06,3.2,.21],[-1.84,-.06,3.2,.21]]}),()=>({parts:[...me(i=>ze([[i*.35,0,-1.7],[i*2.35,-.3,1.75],[i*2.4,-.28,2.6],[i*.5,.02,2.7]],[0,1,0],.15,null,.4)),...me(i=>We([[.5,.05,.05,.05,-.28,i*2.42],[1.4,.17,.14,.26,-.26,i*2.42],[2.6,.17,.18,.28,-.24,i*2.42],[3.1,.08,.1,.12,-.22,i*2.42]],si,14))],eng:[]}),()=>({parts:[...me(i=>ze([[i*.3,.02,-2.6],[i*1.7,.06,-1.9],[i*1.75,.06,-1.5],[i*.4,.02,-1.7]],[0,1,0],.07,si)),...me(i=>ze([[i*.5,0,.6],[i*2.3,-.36,1.6],[i*2.35,-.36,2.3],[i*.6,.02,2.4]],[.2*i,1,0],.11))],eng:[]}),()=>({parts:[...me(i=>We([[-2,.34,.12,.14,-.2,i*1.86,4],[-1.2,.5,.34,.26,-.14,i*1.9,4],[1.6,.54,.44,.3,-.08,i*1.88,4],[2.6,.44,.36,.28,-.06,i*1.82,4]])),...me(i=>ze([[i*.5,.1,-1],[i*1.7,0,-.6],[i*1.7,0,2],[i*.5,.1,2.2]],[0,1,0],.16,va,1)),...me(i=>Si(i*1.86,-.06,2.8,.34))],eng:[[1.86,-.06,3,.31],[-1.86,-.06,3,.31]]})],H_=(i,t,e,n)=>{let s=new pr(i,t,10,34).scale(1,.78,2.6).translate(0,e,n),r=s.toNonIndexed(),a=new Float32Array(r.attributes.position.count*2);for(let o=0;o<a.length;o+=2)a[o]=si[0],a[o+1]=si[1];return r.setAttribute("uv",new re(a,2)),r},V_=[()=>[],i=>me(t=>ze([[t*.42,i-.2,1.1],[t*.98,i+.72,2.5],[t*1.02,i+.74,3.2],[t*.42,i-.2,2.8]],[1,-.5*t,0],.08)),i=>[ze([[0,i-.15,.8],[0,i+1.15,2.7],[0,i+1.18,3.4],[0,i-.15,3]],[1,0,0],.1),...me(t=>ze([[t*.02,i+1.02,2.7],[t*.95,i+.9,3],[t*.95,i+.92,3.4],[t*.02,i+1.06,3.4]],[0,1,0],.05,si))],i=>[...me(t=>ze([[t*.45,i-.25,1.6],[t*.6,i+.5,2.1],[t*.6,i+.5,3],[t*.45,i-.25,2.7]],[1,0,0],.07,va,1)),ze([[-1.95,i+.46,2],[1.95,i+.46,2],[1.95,i+.6,3.05],[-1.95,i+.6,3.05]],[0,1,0],.07,si,1),...me(t=>ze([[t*1.95,i+.2,2],[t*1.95,i+.85,2.3],[t*1.95,i+.85,3.05],[t*1.95,i+.2,3]],[1,0,0],.05))],i=>me(t=>ze([[t*.1,i-.2,1.3],[t*1.5,i+.85,2.7],[t*1.55,i+.88,3.3],[t*.1,i-.2,2.8]],[.75*t,-1,0],.08)),i=>[H_(1.35,.1,i+.2,2.3),...me(t=>ze([[t*.3,i-.1,2],[t*1.3,i+.2,2.1],[t*1.3,i+.2,2.6],[t*.3,i-.1,2.6]],[0,1,0],.06,va))]];function G_(i){let t=B_[i.body](),e=z_[i.pods](),n=V_[i.tail](t.top);return{parts:[...t.parts,...e.parts,...n].map(r=>{for(let a of Object.keys(r.attributes))["position","normal","uv"].includes(a)||r.deleteAttribute(a);return r}),eng:[...t.eng,...e.eng]}}function W_(i,t,e,n,s){let r="#"+e.a,a="#"+e.b,o="#"+e.c;i.fillStyle=r,i.fillRect(0,0,t,t),i.fillStyle=a;let l=(c,h)=>{for(let f of[1,-1])i.fillStyle=c,i.beginPath(),h.forEach(([u,m],p)=>i[p?"lineTo":"moveTo"](n(u*f),s(m))),i.fill()};if(e.pattern===1&&(l(a,[[0,-5.2],[1.4,-5.2],[1.4,-2.2],[0,-1.7]]),l(o,[[0,-1.6],[1.4,-2.1],[1.4,-1.85],[0,-1.35]]),l(a,[[1.45,1.6],[2.6,1.6],[2.6,3.6],[1.45,3.6]])),e.pattern===2&&(l(a,[[.1,-5.2],[.34,-5.2],[.34,3.6],[.1,3.6]]),l(a,[[1.7,-4],[2.05,-4],[2.05,3.6],[1.7,3.6]]),l(o,[[.4,-5.2],[.46,-5.2],[.46,3.6],[.4,3.6]])),e.pattern===3)for(let c=0;c<4;c++){let h=-3.2+c*1.7;l(c%2?o:a,[[0,h],[2.6,h+1.5],[2.6,h+2.1],[0,h+.6]])}if(e.pattern===4&&(i.fillStyle=a,i.fillRect(t/2,0,t/2,t),i.fillStyle=o,i.fillRect(t/2-7,0,14,t)),e.pattern===5){let c=t/22;for(let h=0;h<22;h++)for(let f=11;f<22;f++)(h+f)%2&&i.fillRect(h*c,f*c,c,c);l(o,[[0,.05],[2.8,.05],[2.8,.25],[0,.25]])}if(e.pattern===6)for(let c=0;c<13;c++){let h=-4.8+c*.68;l(a,[[0,h],[.9,h-.3],[2.6,h+.1],[2.6,h+.36],[.9,h],[0,h+.32]])}return o}function X_(i,t){let n=document.createElement("canvas");n.width=1024,n.height=1024;let s=n.getContext("2d"),[r,a,o]=i.c,l=g=>Sm(g)*1024,c=g=>(1-Tm(g))*1024;s.fillStyle=r,s.fillRect(0,0,1024,1024);let h=i.custom,f=h&&W_(s,1024,h,l,c),u=(g,x)=>{for(let b of[1,-1])s.fillStyle=g,s.beginPath(),x.forEach(([P,E],T)=>s[T?"lineTo":"moveTo"](l(P*b),c(E))),s.fill()};if(i.id==="kestrel"&&(u(a,[[0,-4.4],[.7,-4.4],[.7,-2.6],[0,-2.1]]),u(a,[[1.2,.2],[2.4,-.6],[2.4,.6],[1.2,1.4]]),u(o,[[1.2,1.6],[2.4,.8],[2.4,1.1],[1.2,1.9]]),u(a,[[0,1.2],[.9,1.9],[.9,2.4],[0,1.7]]),u(a,[[1.5,2.4],[2.4,2.4],[2.4,3.4],[1.5,3.4]])),i.id==="oortworks"&&(u(a,[[0,-5.2],[.5,-5.2],[.5,-3],[0,-3]]),u(o,[[0,-2.8],[.5,-2.8],[.5,-2.5],[0,-2.5]]),u(a,[[.7,-.6],[2.6,2.6],[2,2.6],[.55,.3]]),u(o,[[.55,.7],[1.7,2.6],[1.4,2.6],[.5,1.1]])),i.id==="mamba"){for(let g=0;g<7;g++)u(a,[[.4,-3.4+g*.95],[1.7,-3.9+g*.95],[1.7,-3.55+g*.95],[.4,-3.05+g*.95]]);u(o,[[0,.8],[.35,.8],[.35,3],[0,3]]),u(a,[[1.9,0],[2.6,0],[2.6,2.4],[1.9,2.4]])}i.id==="taiga"&&(u(a,[[0,-4],[1,-4],[1,-2.7],[0,-2.7]]),u(a,[[.62,-2.4],[.82,-2.4],[.82,3.2],[.62,3.2]]),u(a,[[1.2,-.7],[2.4,-.7],[2.4,.3],[1.2,.3]]),u(o,[[1.2,.5],[2.4,.5],[2.4,.75],[1.2,.75]])),s.fillStyle=i.id==="taiga"||i.id==="kestrel"?o:a,s.textAlign="center",s.textBaseline="middle",s.font="900 78px Archivo";let m=h?null:{kestrel:[0,2],oortworks:[0,2.6],mamba:[0,2.1],taiga:[0,1.7]}[i.id];!h&&i.id!=="mamba"&&s.fillText(String(t),l(m[0]),c(m[1])),h&&(s.fillStyle=f,s.strokeStyle=r,s.lineWidth=16,s.lineJoin="round",s.strokeText(String(h.num),l(0),c(1.9)),s.fillText(String(h.num),l(0),c(1.9)),t=h.num),s.font="900 40px Archivo";for(let g of[1,-1])s.fillText(String(t),l(g*1.72),c(1.7));s.strokeStyle="rgba(10,10,14,.34)",s.lineWidth=2;for(let g of[-2.4,-1.1,.35,1.45,2.3])s.beginPath(),s.moveTo(0,c(g)),s.lineTo(1024,c(g)),s.stroke();for(let g of[1,-1])s.beginPath(),s.moveTo(l(g*.4),c(-2.4)),s.lineTo(l(g*.52),c(3)),s.stroke(),s.beginPath(),s.moveTo(l(g*1.72),c(-1)),s.lineTo(l(g*1.72),c(1.4)),s.stroke();let p=(g,x)=>{s.fillStyle=x,s.fillRect(g[0]*1024-26,(1-g[1])*1024-26,52,52)};p(va,"#1b1c20"),p(Ss,"#050608"),p(si,a);let y=new Ni(n);return y.colorSpace=fn,y.anisotropy=8,y}var wm={};function wf(i,t,e){let n=i.custom,s=n?[n.body,n.pods,n.tail].join("."):i.id,r=wm[s]||(wm[s]=(()=>{let l=n?G_(n):O_[i.id](),c=bm(l.parts);return l.parts.forEach(h=>h.dispose()),{g:c,eng:l.eng}})()),a=new Vs({map:X_(i,t),roughness:.3,metalness:.12,envMap:e,envMapIntensity:e&&e.userData.k||1.2}),o=new _e(r.g,a);return o.userData.eng=r.eng,o.userData.keepGeo=!0,o}Oi();ga();var wr=K,ph=i=>new kt(i),Uo={transparent:!0,depthWrite:!1,blending:$s};function q_(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,.62)"),e.addColorStop(.45,"rgba(255,255,255,.16)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new Ni(i)}var mh=class{constructor(t){let e=new na(1,.04,1,14,8,!0);e.rotateX(-Math.PI/2),e.translate(0,0,.5),this.col=new Yn(new Float32Array(t*4),4),e.setAttribute("col",this.col),this.u={time:{value:0}},this.mesh=new dn(e,new be({...Uo,side:pn,uniforms:this.u,vertexShader:"attribute vec4 col;varying vec4 K;varying float z,f;void main(){K=col;z=position.z;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*mat3(instanceMatrix)*normal);f=abs(dot(n,normalize(-q.xyz)));gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec4 K;varying float z,f;uniform float time;void main(){float zz=clamp(1.-z,0.,1.);float a=pow(zz+1e-4,1.6)*pow(max(f,1e-4),1.2)*K.w;float d=.75+.25*sin(z*34.-time*90.);vec3 c=mix(K.rgb,vec3(1.),pow(zz+1e-4,5.)*.85);gl_FragColor=vec4(c*a*d*2.6,1.);}"}),t),this.mesh.frustumCulled=!1,this.n=0,this.max=t}begin(t){this.n=0,this.u.time.value=t}add(t,e,n){this.n>=this.max||(this.mesh.setMatrixAt(this.n,t),this.col.setXYZW(this.n++,e.r,e.g,e.b,n))}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.col.needsUpdate=!0}},gh=class{constructor(t=700){this.max=t,this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t),this.q=[];let e=this.g=new we;e.setAttribute("position",new re(this.p,3)),e.setAttribute("col",new re(this.c,4)),e.setAttribute("sz",new re(this.s,1)),this.u={map:{value:q_()},k:{value:400}},this.mesh=new Hs(e,new be({...Uo,uniforms:this.u,vertexShader:"attribute vec4 col;attribute float sz;uniform float k;varying vec4 K;void main(){K=col;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(sz*k/max(.5,-q.z),480.);}",fragmentShader:"uniform sampler2D map;varying vec4 K;void main(){gl_FragColor=vec4(K.rgb*K.a*texture2D(map,gl_PointCoord).a,1.);}"})),this.mesh.frustumCulled=!1,this.live=[]}spark(t,e,n,s,r,a=1.5,o=null){this.live.length>this.max-90&&this.live.shift(),this.live.push({p:t.clone(),v:e.clone(),c:n,size:s,life:r,t:r,drag:a,g:o})}burst(t,e,n,s,r,a,o=.5,l=.6){let c=new wr;for(let h=0;h<r;h++)c.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(a*(.3+Math.random())).addScaledVector(n,a*.4).add(e),this.spark(t,c,s,o*(.5+Math.random()),l*(.4+Math.random()*.8))}begin(t){this.n=0;for(let e of this.live)e.t-=t,e.p.addScaledVector(e.v,t),e.v.multiplyScalar(Math.exp(-e.drag*t));this.live=this.live.filter(e=>e.t>0);for(let e of this.live){let n=e.t/e.life;this.dot(e.p,e.c,n*n*2.2,e.size*(.4+.6*n))}}dot(t,e,n,s){let r=this.n;r>=this.max||(this.n++,t.toArray(this.p,r*3),this.c[r*4]=e.r,this.c[r*4+1]=e.g,this.c[r*4+2]=e.b,this.c[r*4+3]=n,this.s[r]=s)}end(){this.g.setDrawRange(0,this.n);for(let t of["position","col","sz"])this.g.attributes[t].needsUpdate=!0}},xh=class{constructor(t,e){this.max=t,this.live=[],this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t);let n=this.g=new we;n.setAttribute("position",new re(this.p,3)),n.setAttribute("col",new re(this.c,4)),n.setAttribute("sz",new re(this.s,1)),this.u={map:{value:e},k:{value:400}},this.mesh=new Hs(n,new be({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:"attribute vec4 col;attribute float sz;uniform float k;varying vec4 K;varying float r;void main(){K=col;r=sz*7.;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(sz*k/max(2.,-q.z),230.);K.a*=smoothstep(1.5,6.,-q.z);}",fragmentShader:"uniform sampler2D map;varying vec4 K;varying float r;void main(){vec2 p=gl_PointCoord-.5;float c=cos(r),s=sin(r);p=mat2(c,-s,s,c)*p;float n=.75+.25*sin(p.x*14.+r)*sin(p.y*11.-r*2.);float a=texture2D(map,gl_PointCoord).a;gl_FragColor=vec4(K.rgb,min(1.,a*1.6)*K.a*n);}"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}puff(t,e,n,s,r,a){this.live.length>=this.max&&this.live.shift(),this.live.push({p:t.clone(),v:e.clone(),c:n,size:s,life:r,t:r,a})}update(t){let e=0;for(let n of this.live)n.t-=t,n.p.addScaledVector(n.v,t),n.v.multiplyScalar(Math.exp(-t*2.2));this.live=this.live.filter(n=>n.t>0);for(let n of this.live){let s=1-n.t/n.life;n.p.toArray(this.p,e*3),this.c.set([n.c.r,n.c.g,n.c.b,n.a*Math.min(1,s*8)*(1-s)**1.4],e*4),this.s[e++]=n.size*(.5+2.2*Math.sqrt(s))}this.g.setDrawRange(0,e);for(let n of["position","col","sz"])this.g.attributes[n].needsUpdate=!0}},vh=class{constructor(t,e=26){this.n=t,this.len=e;let n=this.pos=new Float32Array(t*e*6),s=this.col=new Float32Array(t*e*8),r=[];for(let o=0;o<t;o++)for(let l=0;l<e-1;l++){let c=(o*e+l)*2;r.push(c,c+1,c+2,c+1,c+3,c+2)}let a=this.g=new we;a.setAttribute("position",new re(n,3)),a.setAttribute("col",new re(s,4)),a.setIndex(r),this.mesh=new _e(a,new be({...Uo,side:pn,vertexShader:"attribute vec4 col;varying vec4 K;varying float e;void main(){K=col;e=mod(float(gl_VertexID),2.)*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec4 K;varying float e;void main(){float k=1.-e*e;gl_FragColor=vec4(K.rgb*K.a*k*k,1.);}"})),this.mesh.frustumCulled=!1,this.h=[...Array(t)].map(()=>[]),this.acc=0}push(t,e,n){let s=this.h[t];s.unshift([e.clone(),n.clone()]),s.length>this.len-1&&s.pop()}set(t,e,n,s,r,a){let o=this.h[t],l=this.len;for(let c=0;c<l;c++){let h=c===0?[e,n]:o[Math.min(c-1,o.length-1)]||[e,n],f=(t*l+c)*2,u=a*(1-c/l*.55),m=r*(1-c/(l-1))**1.5;for(let p of[0,1]){let y=(f+p)*3,g=p?u:-u;this.pos[y]=h[0].x+h[1].x*g,this.pos[y+1]=h[0].y+h[1].y*g,this.pos[y+2]=h[0].z+h[1].z*g;let x=(f+p)*4;this.col[x]=s.r,this.col[x+1]=s.g,this.col[x+2]=s.b,this.col[x+3]=m}}}clear(t){this.h[t]=[]}end(){this.g.attributes.position.needsUpdate=!0,this.g.attributes.col.needsUpdate=!0}};function Am(i=260,t="#ffffff"){let e=new we,n=new Float32Array(i*6),s=new Float32Array(i*2);for(let o=0;o<i;o++){let l=[Math.random(),Math.random(),Math.random()];n.set(l,o*6),n.set(l,o*6+3),s[o*2+1]=1}e.setAttribute("position",new re(n,3)),e.setAttribute("e",new re(s,1));let r={cam:{value:new wr},vel:{value:new wr},c:{value:ph(t)},k:{value:0}},a=new ja(e,new be({...Uo,uniforms:r,vertexShader:"attribute float e;uniform vec3 cam,vel;varying float a;void main(){vec3 B=vec3(120.);vec3 q=mod(position*B-cam,B)-B*.5;float d=length(q);a=(1.-e*.9)*smoothstep(60.,30.,d)*smoothstep(3.,12.,d);gl_Position=projectionMatrix*viewMatrix*vec4(cam+q+vel*e,1.);}",fragmentShader:"uniform vec3 c;uniform float k;varying float a;void main(){gl_FragColor=vec4(c*a*k,1.);}"}));return a.frustumCulled=!1,{mesh:a,u:r}}function Sf(i,t,e){let n=new yi(1,1,1,6);n.rotateX(-Math.PI/2);let s={time:{value:0},a:{value:ph(e.accent)},b:{value:ph("#ffffff")}},r=(c,h,f,u)=>{let m=new Yn(new Float32Array(c.length).fill(1),1),p=n.clone();p.setAttribute("st",m);let y=new dn(p,new be({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:s,vertexShader:"attribute float st;varying vec2 v;varying float S;void main(){v=uv;S=st;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;varying float S;uniform float time;uniform vec3 a,b;"+u}),Math.max(1,c.length)),g=new jt,x=new wr;return c.forEach((b,P)=>{let E=i.frame(b.s);i.point(b.s,b.x,.07,x);let T=new wr(...E.r).normalize(),S=new wr(...E.u).normalize(),d=new wr(...E.t).normalize();g.makeBasis(T.multiplyScalar(h),S,d.multiplyScalar(-f)).setPosition(i.point(b.s,b.x,.07,x)),y.setMatrixAt(P,g)}),y.count=c.length,y.frustumCulled=!1,y.renderOrder=1,{m:y,st:m}},a=r(t.boosts,6.4,11,"void main(){float y=v.y-abs(v.x-.5)*.55;float c=fract(y*3.-time*2.6);float g=smoothstep(.0,.06,c)*smoothstep(.55,.49,c);float e=step(.035,v.x)*step(v.x,.965);float edge=1.-e;gl_FragColor=vec4(mix(vec3(.01),a*(1.2+2.6*v.y),g*e)+a*edge*2.,.94);}"),o=r(t.pads,5,5,"void main(){vec2 q=(v-.5)*2.;float d=max(abs(q.x),abs(q.y));float ring=smoothstep(.98,.95,d)*smoothstep(.76,.8,d);float r=abs(q.x)+abs(q.y);float p=fract(r*1.4+time*1.3);float dia=smoothstep(.0,.05,p)*smoothstep(.4,.34,p)*step(d,.72);float al=step(d,.98);gl_FragColor=vec4(mix(vec3(.015),b*1.7,max(ring,dia))*mix(.12,1.,S),al*.92);}"),l=new $e;return l.add(a.m,o.m),{group:l,update(c){s.time.value=c,t.pads.forEach((h,f)=>{o.st.array[f]=h.off?0:1}),o.st.needsUpdate=!0}}}function Rm(i){return new _e(new dr(1,4),new be({...Uo,uniforms:{c:{value:ph(i)},k:{value:1},time:{value:0}},vertexShader:"varying vec3 n,q,o;void main(){o=position;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);q=p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,q,o;uniform vec3 c;uniform float k,time;void main(){float f=pow(clamp(1.-dot(n,normalize(-q)),1e-4,1.),2.2);float b=smoothstep(.9,1.,sin(o.z*9.+time*9.));gl_FragColor=vec4(c*(f*1.6+b*.25)*k,1.);}"}))}var Sr=class{constructor(t,e){this.r=t,this.quality=e,this.cam=new _s,this.sc=new Di,this.quad=new _e(new yi(2,2)),this.quad.frustumCulled=!1,this.sc.add(this.quad);let n="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",s=(r,a)=>new be({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:n,fragmentShader:"varying vec2 u;"+a});this.down=s({t:{value:null},px:{value:new Kt},th:{value:1}},"uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i/2)*2.-1.,mod(float(i),2.)*2.-1.);vec3 s=clamp(texture2D(t,u+o*px).rgb,0.,9.);if(!(s.r+s.g+s.b>=0.))s=vec3(0.);c+=s;}c*=.25;if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th*.75,th*1.7,l);}gl_FragColor=vec4(c,1.);}"),this.blur=s({t:{value:null},d:{value:new Kt}},"uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.385).rgb+texture2D(t,u-d*1.385).rgb)*.316;c+=(texture2D(t,u+d*3.231).rgb+texture2D(t,u-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}"),this.out=s({t:{value:null},b1:{value:null},b2:{value:null},bl:{value:1},bg:{value:1},sp:{value:0},hit:{value:0},asp:{value:2},tm:{value:0},fade:{value:0}},`uniform sampler2D t,b1,b2;uniform float bg,bl,sp,hit,asp,tm,fade;
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      void main(){vec2 q=u-.5;float r=dot(q,q)*2.;vec2 d=q*r*(.010*sp+.02*hit);vec3 c;c.r=texture2D(t,u-d).r;c.g=texture2D(t,u).g;c.b=texture2D(t,u+d).b;
        if(sp>.05){vec3 s=vec3(0.);for(int i=1;i<5;i++)s+=texture2D(t,u-q*r*.028*sp*float(i)).rgb;c=mix(c,s*.25,clamp(r*1.5*sp,0.,.75));}
        if(bl>0.)c+=(texture2D(b1,u).rgb*.42+texture2D(b2,u).rgb*.55)*bl*bg;
        c*=1.-r*.3;c=aces(c*.92);c=mix(c,vec3(.75,.05,.02),hit*r*.55);c=pow(c,vec3(1./2.2));
        float n=fract(sin(dot(gl_FragCoord.xy+tm,vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.016;gl_FragColor=vec4(c*(1.-fade),1.);}`),oe&&(this.out=Object.assign(s({},"uniform sampler2D t;uniform float hit;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec2 q=u-.5;float r=dot(q,q)*2.;vec3 c=aces(texture2D(t,u).rgb*(1.-r*.3)*.95);gl_FragColor=vec4(pow(mix(c,vec3(.75,.05,.02),hit*r*.55),vec3(1./2.2)),1.);}"),{uniforms:this.out.uniforms})),this.sized=!1}size(t,e){this.dispose();let n=Jn,s={type:n,depthBuffer:!1};if(this.rt=new tn(t,e,oe&&!this.wide?{type:mo,format:go}:{type:n,samples:this.quality>0?4:0}),oe){if(!this.wide){let o=this.r.getContext();this.r.setRenderTarget(this.rt),o.checkFramebufferStatus(o.FRAMEBUFFER)!==o.FRAMEBUFFER_COMPLETE&&(this.wide=!0,this.rt.dispose(),this.rt=new tn(t,e,{type:n})),this.r.setRenderTarget(null)}return}let r=[t>>2,e>>2].map(o=>Math.max(4,o)),a=[t>>4,e>>4].map(o=>Math.max(4,o));this.a=[new tn(...r,s),new tn(...r,s)],this.b=[new tn(...a,s),new tn(...a,s)],this.out.uniforms.asp.value=t/e}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}render(t,e,n){let s=this.r,r=this.out.uniforms;if(s.setRenderTarget(this.rt),s.clear(),s.render(t,e),this.quality>0){let a=this.down.uniforms,o=this.blur.uniforms,l=this.a,c=this.b;a.t.value=this.rt.texture,a.px.value.set(1/this.rt.width,1/this.rt.height),a.th.value=.95,this.pass(this.down,l[0]);let h=f=>{o.t.value=f[0].texture,o.d.value.set(1/f[0].width,0),this.pass(this.blur,f[1]),o.t.value=f[1].texture,o.d.value.set(0,1/f[0].height),this.pass(this.blur,f[0])};h(l),a.t.value=l[0].texture,a.px.value.set(1/l[0].width,1/l[0].height),a.th.value=0,this.pass(this.down,c[0]),h(c),h(c),r.b1.value=l[0].texture,r.b2.value=c[0].texture,r.bl.value=1}else r.bl.value=0;r.t.value=this.rt.texture,n&&(s.setRenderTarget(null),s.setViewport(...n),s.setScissor(...n),s.setScissorTest(!0)),this.pass(this.out,null),n&&s.setScissorTest(!1)}dispose(){for(let t of[this.rt,...this.a||[],...this.b||[]])t&&t.dispose()}};Oi();Lo();ga();var ya=K,$_=new kt("#ffb060"),Y_=new kt("#fff"),_a=new kt("#ff5a18"),Z_=new kt(.06,.05,.05),yh=class{constructor(t,e,n,s){Object.assign(this,{ter:t,track:e,dust:n,live:[],max:oe?36:s?150:80});let r=(a,o)=>{this.attr=new Yn(new Float32Array(o*3).fill(1),3),a.setAttribute("inst",this.attr);let l=new dn(a,t.rockMat,o);return l.frustumCulled=!1,l.count=0,l};this.big=r(ko(oe?1:3,4),18),this.bits=r(ko(oe?0:1,7),this.max),this.group=new $e,this.group.add(this.big,this.bits),this.M=new jt,this.Q=new yn,this.E=new An,this.p=new ya,this.v=new ya,this.s=new ya,this.o={}}reset(t){this.race=t,this.live=[],this.seen=new Map,this.gone=0,this.ter.mend(),this.big.count=this.bits.count=0}shade(t,e,n){let s=this.ter.light(t.x,t.y+1,t.z),r=this.ter.cave(e,n);return[s[0]*r,Math.max(.3,s[1]*r)]}smash(t,e,n){let{q:s,ship:r}=t,a=this.track,o=this.p;if(s.fall||this.ter.hide(s.id),!n)return;a.point(s.s,t.x,t.h+.6,o);let l=this.shade(o,s.s,t.x),c=oe?9:26,h=a.frame(s.s);for(let m=0;m<c;m++){this.live.length>=this.max&&this.live.shift();let p=Math.random()*6.28,y=Math.random();this.live.push({s:s.s+(Math.random()-.5)*s.r,x:t.x+(Math.random()-.5)*s.r*1.5,h:t.h+Math.random()*s.r*1.3,vs:r.vs*(.5+Math.random()*.75)+Math.cos(p)*8,vx:Math.sin(p)*(5+y*15),vh:5+Math.random()*15,r:s.r*(.12+Math.random()**2*.34),a:p,w:3+Math.random()*9,t:1.5+Math.random()*.9,l})}let f=new ya(...h.t).multiplyScalar(r.vs*.6),u=new ya(...h.u);e.sparks.burst(o,f,u,$_,oe?14:44,24,1.1,.7),e.sparks.burst(o,f,u,Y_,oe?4:12,12,3.2,.35),s.bomb&&e.sparks.burst(o,f,u,_a,oe?8:30,20,2.2,1);for(let m=0;m<(oe?5:16);m++)this.v.copy(f).multiplyScalar(.3+Math.random()*.6),this.v.x+=(Math.random()-.5)*24,this.v.y+=Math.random()*14,this.v.z+=(Math.random()-.5)*24,e.dust.puff(o,this.v,this.dust,s.r*2+Math.random()*2,1.5,.6)}puffs(t,e,n,s,r,a=this.dust){for(let o=0;o<e;o++)this.v.set((Math.random()-.5)*n,Math.random()*n*.6,(Math.random()-.5)*n),r.dust.puff(t,this.v,a,s*(.7+Math.random()*.6),1.5,.55)}update(t,e,n,s){let r=this.race,a=this.track,{M:o,Q:l,E:c,p:h,s:f}=this;if(!r)return;if(r.broken.size<this.gone&&this.ter.mend(),r.broken.size!==this.gone)for(let p of r.broken)p<1e3&&this.ter.hide(p);this.gone=r.broken.size;let u=0,m=this.big.geometry.attributes.inst;for(let p of r.rocks){if(!p.fall||u>17)continue;let y=r.time-p.n,g=a.scalar(a.w,p.s),x=uh(p,y,g,this.o),b=x?x.x:p.x,P=x?x.h:p.r*.35;a.point(p.s,b,P,h);let E=this.seen.get(p.id);E||this.seen.set(p.id,E={a:p.id%7,l:this.shade(a.point(p.s,p.x,1,this.v),p.s,p.x)});let T=n(h),S=p.bomb?fa:Po;if(x&&t&&(E.a+=t*(p.bomb?5:9/p.r)*-p.side),l.setFromEuler(c.set(p.id*1.3,p.id*2.1,E.a)),o.compose(h,l,f.set(p.r*1.15,p.r*1.08,p.r*1.15)),this.big.setMatrixAt(u,o),m.setXYZ(u++,E.l[0],E.l[1],p.r),x&&t&&T<420?p.bomb?(e.sparks.dot(h,_a,2.2,p.r*6),Math.random()<t*50&&(this.v.set((Math.random()-.5)*6,8,(Math.random()-.5)*6),e.sparks.spark(h,this.v,_a,p.r*1.4,.9)),Math.random()<t*30&&(this.v.set(0,5,0),e.dust.puff(h,this.v,Z_,p.r*2,1.4,.5)),a.point(p.s,p.x,.5,this.v),e.sparks.dot(this.v,_a,.5+.5*Math.sin(y*22),9)):Math.random()<t*(oe?16:48)&&this.puffs(h,1,9,p.r*1.8,e):p.bomb&&T<300&&e.sparks.dot(h,_a,.5*Math.max(0,1-(y-fa)/9),p.r*4),!E.hit&&y>(p.bomb?fa:ua)&&(E.hit=1,y<S+.4)){if(T<420&&(this.puffs(h,oe?5:16,p.bomb?26:16,p.r*2,e),p.bomb)){let d=a.frame(p.s);e.sparks.burst(h,this.v.set(0,0,0).clone(),new ya(...d.u),_a,oe?16:60,24,1.8,1)}s(p.bomb?"blast":"thud",p)}}if(this.big.count=u,this.big.instanceMatrix.needsUpdate=!0,m.needsUpdate=!0,this.live.length||this.bits.count){let p=this.bits.geometry.attributes.inst;u=0;for(let y of this.live){y.t-=t,y.vh-=34*t,y.s+=y.vs*t,y.x+=y.vx*t;let g=y.r0===void 0?a.rise(y.s):y.r0,x=a.rise(y.s);y.r0=x,y.h+=y.vh*t+g-x,y.vs*=Math.exp(-t*.7),y.h<y.r*.4&&(y.h=y.r*.4,y.vh=Math.abs(y.vh)*.42,y.vs*=.72,y.vx*=.7,y.w*=.7),y.a+=y.w*t}this.live=this.live.filter(y=>y.t>0);for(let y of this.live){a.point(y.s,y.x,y.h,h);let g=y.r*Math.min(1,y.t*3)*Math.max(0,Math.min(1,(n(h)-4)/9));l.setFromEuler(c.set(y.a,y.a*.7,y.a*1.3)),o.compose(h,l,f.set(g,g*.8,g)),this.bits.setMatrixAt(u,o),p.setXYZ(u++,y.l[0],y.l[1],y.r*2)}this.bits.count=u,this.bits.instanceMatrix.needsUpdate=!0,p.needsUpdate=!0}}};var _h=(i,t,e)=>Math.max(t,Math.min(e,i)),sn=window.PerigeeNative,J_=["a","b","x","y","lb","rb","menu","view","up","down","left","right","back"],bh=class{constructor(t){this.set=t,this.tilt=0,this.rawTilt=0,this.hasTilt=!1,this.pad=null,this.mode="tilt",this.held={},this.hit={},this.ax={lx:0,ly:0,rx:0,lt:0,rt:0},this.keys={},this.keyHit={},this.touch={l:!1,r:!1,s:0},this.touchHit={},this.menuHeld={},this.prev={},addEventListener("keydown",e=>{e.target.tagName!=="INPUT"&&(this.keys[e.code]||(this.keyHit[e.code]=1),this.keys[e.code]=1,/Arrow|Space/.test(e.code)&&e.preventDefault(),e.repeat||(this.mode="keys"))}),addEventListener("keyup",e=>{this.keys[e.code]=0}),sn||addEventListener("deviceorientation",e=>{if(e.beta===null)return;let n=e.beta*Math.PI/180,s=e.gamma*Math.PI/180,r=screen.orientation&&screen.orientation.angle||0,a=-Math.cos(n)*Math.sin(s),o=Math.sin(n);this.hasTilt=!0,this.rawTilt=Math.asin(_h(r===90?o:r===270?-o:-a,-1,1))})}ask(){try{!sn&&window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission&&DeviceOrientationEvent.requestPermission().catch(()=>{})}catch{}}calibrate(){this.set.zero=_h(this.rawTilt,-.6,.6)}poll(t){let e={},n={lx:0,ly:0,rx:0,lt:0,rt:0},s=null,r={};if(sn){let f=sn.poll().split("|");this.rawTilt=+f[0],this.hasTilt=f[1]==="1",n={lx:+f[2],ly:+f[3],rx:+f[4],lt:+f[5],rt:+f[6]};let u=+f[7],m=+f[8];J_.forEach((p,y)=>{u>>y&1&&(e[p]=1),m>>y&1&&(r[p]=1)}),s=f.slice(9).join("|")||null}else if(navigator.getGamepads){let f=null;try{f=[...navigator.getGamepads()].find(u=>u&&u.connected&&u.buttons.length>9)}catch{}if(f){let u=m=>f.buttons[m]?f.buttons[m].value||+f.buttons[m].pressed:0;s=f.id,n={lx:f.axes[0]||0,ly:f.axes[1]||0,rx:f.axes[2]||0,lt:u(6),rt:u(7)},[["a",0],["b",1],["x",2],["y",3],["lb",4],["rb",5],["view",8],["menu",9],["up",12],["down",13],["left",14],["right",15]].forEach(([m,p])=>{u(p)>.5&&(e[m]=1)});for(let m in e)this.prev[m]||(r[m]=1)}}this.prev=e,this.pad=s;let a=f=>Math.abs(f)<.12?0:(f-Math.sign(f)*.12)/.88;for(let f of["lx","ly","rx"])n[f]=a(n[f]);(Object.keys(e).some(f=>f!=="back")||Math.abs(n.lx)>.25||Math.abs(n.ly)>.25||n.rt>.3||n.lt>.3)&&(this.mode="pad");let o=this.keys,l=this.keyHit;(l.Enter||l.Space)&&(r.a=1),l.Escape&&(r.b=1,r.menu=1),(l.KeyX||l.Space)&&(r.x=1),l.KeyC&&(r.y=1),l.KeyB&&(r.b=1),l.KeyP&&(r.menu=1);for(let[f,u]of[["up","ArrowUp"],["down","ArrowDown"],["left","ArrowLeft"],["right","ArrowRight"]])l[u]&&(r[f]=1),o[u]&&(e[f]=1);this.keyHit={},Object.assign(r,this.touchHit),this.touchHit={};let c={up:n.ly<-.55,down:n.ly>.55,left:n.lx<-.55,right:n.lx>.55};this.nav={};for(let f in c){let u=c[f]||e[f],m=this.menuHeld[f]||0;(r[f]||u&&!m)&&(this.nav[f]=1);let p=u?m+t:0;u&&p>.42&&Math.floor(p/.13)>Math.floor(m/.13)&&(this.nav[f]=1),this.menuHeld[f]=p}this.held=e,this.hit=r,this.ax=n;let h=this.rawTilt-(this.set.zero||0);this.tilt+=(h-this.tilt)*(1-Math.exp(-t*22))}drive(){let t=this.keys,e=this.set,n=this.mode==="pad",s=this.mode==="keys",r={thrust:0,steer:0,abL:0,abR:0};if(n){let a=this.ax.lx+(this.held.right?1:0)-(this.held.left?1:0);a=_h(a,-1,1),r.steer=Math.sign(a)*Math.abs(a)**1.5,r.thrust=Math.max(this.ax.rt,this.held.a?1:0),e.auto&&(r.thrust=1),r.abL=this.held.lb?1:0,r.abR=this.held.rb?1:0,this.ax.lt>.1&&(r.abL=Math.max(r.abL,this.ax.lt),r.abR=Math.max(r.abR,this.ax.lt),r.thrust*=1-this.ax.lt*.8)}else if(s)r.steer=(t.ArrowRight||t.KeyD?1:0)-(t.ArrowLeft||t.KeyA?1:0),r.thrust=t.ArrowUp||t.KeyW?1:0,r.abL=t.KeyQ?1:0,r.abR=t.KeyE?1:0;else{let a=[.62,.46,.33,.24][e.sens]||.4,o=this.tilt,l=.022,c=Math.abs(o)<l?0:(o-Math.sign(o)*l)/a;c=_h(c,-1,1);let h=this.touch,f=h.l&&h.r;r.thrust=f?.1:1,e.steer===1?(r.steer=f?0:(h.r?1:0)-(h.l?1:0),r.abL=r.abR=f?1:0):(r.steer=Math.sign(c)*Math.abs(c)**1.25,r.abL=h.l?1:0,r.abR=h.r?1:0)}return r}buzz(t,e=1){if(this.set.buzz)try{sn?sn.buzz(t,Math.round(e*100),this.mode==="pad"):this.mode!=="pad"&&navigator.vibrate&&navigator.vibrate(t)}catch{}}lock(t){try{sn&&sn.lockRotation(t)}catch{}}share(t){try{if(sn)return sn.share(t),!0;if(navigator.share)return navigator.share({text:t}).catch(()=>{}),!0}catch{}return!1}open(t){try{sn?sn.open(t):window.open(t,"_blank")}catch{}}fromStore(){try{return!!(sn&&sn.fromStore&&sn.fromStore())}catch{return!1}}link(){try{return sn&&sn.link?sn.link():""}catch{return""}}quit(){try{sn&&sn.quit()}catch{}}},is=!!sn;var K_={rust:{bpm:172,root:41,chords:[[0,3,7,10],[-4,0,3,7],[-2,2,5,9],[-5,-1,2,7]],arp:[0,7,12,15,7,12,19,12],kick:[0,10],snare:[4,12],ghost:[7,15],bass:[[0,3],[6,2],[10,4]],lead:[[0,19,6],[6,17,4],[10,15,6],[16,14,8],[26,10,5]],bright:1},cinder:{bpm:142,root:40,chords:[[0,7,12,15],[1,8,13,17],[0,7,12,15],[-2,5,10,13]],arp:[0,0,12,0,1,0,13,7],kick:[0,4,8,12],snare:[4,12],ghost:[14],bass:[[2,2],[3,1],[6,2],[10,2],[11,1],[14,2]],lead:[[0,12,3],[4,13,3],[8,12,6],[16,19,4],[22,17,8]],bright:.7},glass:{bpm:174,root:38,chords:[[0,7,10,14],[3,7,10,17],[-4,3,7,12],[-2,5,9,12]],arp:[0,14,10,7,14,19,10,22],kick:[0,10],snare:[4,12],ghost:[9],bass:[[0,6],[8,2],[10,5]],lead:[[0,26,10],[12,24,4],[16,22,8],[24,19,8]],bright:1.2},menu:{bpm:112,root:41,chords:[[0,7,10,15],[-4,3,7,12],[-2,5,10,14],[0,5,10,12]],arp:[0,7,12,19,15,12,7,10],kick:[0,7,10],snare:[8],ghost:[],bass:[[0,6],[10,4]],lead:[[0,22,12],[16,19,12]],bright:.6,soft:1}},ba=i=>440*2**((i-69)/12);async function j_(i,t=32e3){let e=i.soft?8:24,n=60/i.bpm/4,s=n*16,r=e*s,a=2.5,o=new OfflineAudioContext(2,Math.ceil((r+a)*t),t),l=o.createDynamicsCompressor();l.threshold.value=-14,l.ratio.value=4,l.connect(o.destination);let c=o.createGain();c.gain.value=i.soft?.45:.95,c.connect(l);let h=o.createGain();h.connect(l);let f=o.createDelay(1),u=o.createGain(),m=o.createGain();f.delayTime.value=n*3,u.gain.value=.42,m.gain.value=.5,f.connect(u),u.connect(f),f.connect(m),m.connect(h);let p=o.createBuffer(1,t,t),y=p.getChannelData(0);for(let w=0;w<t;w++)y[w]=Math.random()*2-1;let g=(w,_,A,C,I)=>{let F=o.createGain();return F.gain.setValueAtTime(1e-4,w),F.gain.linearRampToValueAtTime(A,w+_),F.gain.exponentialRampToValueAtTime(8e-4,w+_+C),F.connect(I),F},x=(w,_,A,C,I,F=0)=>{let O=o.createOscillator();return O.type=w,O.frequency.setValueAtTime(_,A),O.detune.value=F,O.connect(I),O.start(A),O.stop(A+C+.05),O},b=(w,_,A,C,I,F)=>{let O=o.createBufferSource();O.buffer=p,O.loop=!0;let B=o.createBiquadFilter();B.type=A,B.frequency.value=C,B.Q.value=I,O.connect(B),B.connect(F),O.start(w,Math.random()*.7),O.stop(w+_+.05)},P=w=>{x("sine",165,w,.32,g(w,.002,1,.3,c)).frequency.exponentialRampToValueAtTime(44,w+.09),b(w,.02,"highpass",2500,.5,g(w,.001,.25,.02,c)),h.gain.setValueAtTime(.38,w),h.gain.linearRampToValueAtTime(1,w+n*2.6)},E=(w,_)=>{b(w,.2,"bandpass",2100,.6,g(w,.001,.85*_,.16,c)),x("triangle",205,w,.12,g(w,.001,.5*_,.1,c)).frequency.exponentialRampToValueAtTime(150,w+.08)},T=(w,_,A)=>b(w,A,"highpass",8200,.8,g(w,.001,.2*_,A,c));for(let w=0;w<e;w++){let _=w*s,A=Math.floor(w/4)%6,C=!i.soft&&A===3,I=A>=4||i.soft,F=i.chords[(i.soft?w>>1:w)%4],O=w%8===7;if(!C||w%4===3)for(let B of i.kick)P(_+B*n);if(!C){for(let B of i.snare)E(_+B*n,1);for(let B of i.ghost)E(_+B*n,.28)}if(O)for(let B=10;B<16;B++)E(_+B*n,.25+(B-10)*.12);if(!i.soft)for(let B=0;B<16;B++)(!C||B%4===2)&&T(_+B*n,B%4===2?1:.42,B%4===2?.11:.035);if(!C)for(let[B,k]of i.bass){let W=_+B*n,V=k*n,it=ba(i.root-12+F[0]),pt=o.createBiquadFilter();pt.type="lowpass",pt.Q.value=i.soft?2:7;let bt=(i.soft?300:480+900*((w*7+B)%5)/5)*i.bright;pt.frequency.setValueAtTime(bt*1.8,W),pt.frequency.exponentialRampToValueAtTime(Math.max(90,bt*.32),W+V);let Rt=o.createGain();Rt.gain.setValueAtTime(0,W),Rt.gain.linearRampToValueAtTime(.3,W+.008),Rt.gain.setValueAtTime(.3,W+V*.8),Rt.gain.linearRampToValueAtTime(0,W+V),pt.connect(Rt),Rt.connect(h),x("sawtooth",it,W,V,pt,-14),x("sawtooth",it,W,V,pt,13),x("square",it/2,W,V,pt)}if(A>=1||i.soft)for(let B=0;B<16;B++){if(i.soft&&B%2)continue;let k=_+B*n,W=i.root+24+F[0]+i.arp[(B+w%2*3)%8],V=o.createBiquadFilter();V.type="lowpass",V.Q.value=5;let it=(C?700+w%4*700:1700)*i.bright;V.frequency.setValueAtTime(it*2,k),V.frequency.exponentialRampToValueAtTime(it*.4,k+.13);let pt=o.createStereoPanner();pt.pan.value=B%2?.45:-.45;let bt=g(k,.004,.085,.16,pt);pt.connect(h),pt.connect(f),V.connect(bt),x("sawtooth",ba(W),k,.18,V),x("square",ba(W),k,.18,V,9)}if(C||I||A===2){let B=o.createBiquadFilter();B.type="lowpass",B.frequency.setValueAtTime(500*i.bright,_),B.frequency.linearRampToValueAtTime(1500*i.bright,_+s);let k=o.createGain();k.gain.setValueAtTime(0,_),k.gain.linearRampToValueAtTime(.05,_+.12),k.gain.setValueAtTime(.05,_+s*.9),k.gain.linearRampToValueAtTime(0,_+s*1.08),B.connect(k),k.connect(h);for(let W of F)for(let V of[-11,10])x("sawtooth",ba(i.root+12+W),_,s*1.08,B,V)}if((I||C)&&w%2===0)for(let[B,k,W]of i.lead){let V=_+B*n,it=o.createBiquadFilter();it.type="lowpass",it.frequency.value=2600*i.bright;let pt=g(V,.02,.095,W*n*1.2,h);pt.connect(f),it.connect(pt),x("sawtooth",ba(i.root+12+k),V,W*n*1.2,it,-7),x("sawtooth",ba(i.root+12+k),V,W*n*1.2,it,7)}}let S=await o.startRendering(),d=Math.round(r*t),M=new AudioBuffer({numberOfChannels:2,length:d,sampleRate:t});for(let w=0;w<2;w++){let _=S.getChannelData(w),A=M.getChannelData(w);A.set(_.subarray(0,d));for(let C=d;C<_.length;C++)A[C-d]+=_[C]}return M}var Mh=class{constructor(t){this.vol=t,this.cache={}}start(){if(this.c){this.c.state==="suspended"&&!this.held&&this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t({latencyHint:"interactive"});this.master=e.createDynamicsCompressor(),this.master.threshold.value=-10,this.master.ratio.value=6,this.master.connect(e.destination),this.mus=e.createGain(),this.fx=e.createGain(),this.mus.connect(this.master),this.fx.connect(this.master),this.voice=e.createGain(),this.voice.gain.value=1.2,this.voice.connect(this.master),this.setVol(this.vol);let n=this.nb=e.createBuffer(1,e.sampleRate*2,e.sampleRate),s=n.getChannelData(0);for(let l=0;l<s.length;l++)s[l]=Math.random()*2-1;let r=this.eng={g:e.createGain(),lp:e.createBiquadFilter(),o:[],wind:e.createGain(),wf:e.createBiquadFilter(),sc:e.createGain()};r.g.gain.value=0,r.lp.type="lowpass",r.lp.Q.value=3,r.lp.connect(r.g),r.g.connect(this.fx);for(let[l,c,h]of[["sawtooth",1,.3],["sawtooth",1.507,.2],["triangle",3.01,.22],["sine",.5,.5]]){let f=e.createOscillator(),u=e.createGain();f.type=l,u.gain.value=h,f.connect(u),u.connect(r.lp),f.start(),r.o.push([f,c])}let a=l=>{let c=e.createBufferSource();c.buffer=n,c.loop=!0,c.connect(l),c.start()};r.wind.gain.value=0,r.wf.type="bandpass",r.wf.Q.value=.7,r.wf.connect(r.wind),r.wind.connect(this.fx),a(r.wf);let o=e.createBiquadFilter();o.type="bandpass",o.frequency.value=3100,o.Q.value=1.4,o.connect(r.sc),r.sc.gain.value=0,r.sc.connect(this.fx),a(o),this.want&&this.play(this.want)}setVol(t){this.vol=t,this.c&&(this.mus.gain.value=t.music/10*.6*(this.low?.5:1),this.fx.gain.value=t.fx/10*.8)}duck(t){this.low=t,this.setVol(this.vol)}hold(t){this.held=t,this.c&&(t?this.c.suspend():this.c.resume())}async play(t){if(this.want=t,!this.c)return;if(!this.cache[t]){if(t!=="menu")for(let r in this.cache)r!=="menu"&&delete this.cache[r];this.cache[t]=j_(K_[t]).catch(()=>null)}let e=await this.cache[t];if(this.want!==t||!e||this.now===t)return;this.stopMusic(),this.now=t;let n=this.src=this.c.createBufferSource(),s=this.sg=this.c.createGain();n.buffer=e,n.loop=!0,n.connect(s),s.connect(this.mus),s.gain.setValueAtTime(0,this.c.currentTime),s.gain.linearRampToValueAtTime(1,this.c.currentTime+.4),n.start()}stopMusic(){if(this.src){let t=this.c.currentTime;this.sg.gain.cancelScheduledValues(t),this.sg.gain.setTargetAtTime(0,t,.15),this.src.stop(t+.8),this.src=null,this.now=null}}engine(t,e,n,s,r){if(!this.c)return;let a=this.eng,o=this.c.currentTime,l=.06,c=46+e*105+(s?34:0);for(let[h,f]of a.o)h.frequency.setTargetAtTime(c*f,o,l);a.lp.frequency.setTargetAtTime(260+e*1500+n*700+(s?1800:0),o,l),a.g.gain.setTargetAtTime(t?.12+n*.1+(s?.06:0):0,o,l),a.wf.frequency.setTargetAtTime(300+e*1500,o,l),a.wind.gain.setTargetAtTime(t?e*e*.24:0,o,l),a.sc.gain.setTargetAtTime(t?r*.2:0,o,.02)}n(t,e,n,s,r,a=0,o=.8,l=0){let c=this.c,h=c.currentTime+l,f=c.createBufferSource(),u=c.createBiquadFilter(),m=c.createGain(),p=c.createStereoPanner();f.buffer=this.nb,u.type=e,u.Q.value=o,u.frequency.setValueAtTime(n,h),u.frequency.exponentialRampToValueAtTime(s,h+t),m.gain.setValueAtTime(r,h),m.gain.exponentialRampToValueAtTime(.001,h+t),p.pan.value=a,f.connect(u),u.connect(m),m.connect(p),p.connect(this.fx),f.start(h,Math.random()),f.stop(h+t)}o(t,e,n,s,r,a=0,o=0){let l=this.c,c=l.currentTime+a,h=l.createOscillator(),f=l.createGain(),u=l.createStereoPanner();h.type=e,h.frequency.setValueAtTime(n,c),h.frequency.exponentialRampToValueAtTime(s,c+t),f.gain.setValueAtTime(1e-4,c),f.gain.linearRampToValueAtTime(r,c+.006),f.gain.exponentialRampToValueAtTime(.001,c+t),u.pan.value=o,h.connect(f),f.connect(u),u.connect(this.fx),h.start(c),h.stop(c+t+.02)}sfx(t,e=1,n=0){if(!this.c||this.c.state!=="running"||e<.03)return;let s={move:()=>this.o(.05,"square",620,560,.08),ok:()=>{this.o(.07,"square",520,520,.1),this.o(.14,"square",1040,1040,.1,.06)},back:()=>this.o(.1,"square",420,300,.09),count:()=>this.o(.22,"square",440,440,.22),go:()=>{this.o(.6,"square",880,880,.24),this.o(.6,"sawtooth",440,440,.16)},boost:()=>{this.n(.7,"bandpass",500,5200,.6*e,n),this.o(.5,"sawtooth",110,520,.2*e,0,n)},pickup:()=>{for(let r=0;r<3;r++)this.o(.1,"triangle",660*1.26**r,660*1.26**r,.24,r*.05)},absorb:()=>this.o(.4,"triangle",380,1200,.25),wall:()=>{this.n(.28,"lowpass",1700,120,1*e,n),this.o(.18,"sine",130,48,.7*e,0,n)},bump:()=>{this.n(.14,"bandpass",900,300,.7*e,n),this.o(.12,"sine",170,70,.4*e,0,n)},slam:()=>{this.n(.22,"lowpass",2600,200,.9*e,n),this.o(.22,"square",190,60,.35*e,0,n)},takedown:()=>{this.o(.5,"sawtooth",220,880,.2),this.o(.7,"square",330,660,.14,.12),this.o(.9,"sine",110,40,.8)},land:()=>{this.o(.25,"sine",100,38,.6*e),this.n(.2,"lowpass",700,120,.35*e)},lance:()=>{this.n(.9,"bandpass",3200,500,.6*e,n,2),this.o(.5,"sawtooth",900,120,.2*e,0,n)},mines:()=>{for(let r=0;r<3;r++)this.o(.09,"square",240,150,.2*e,r*.08,n)},shield:()=>{this.o(.7,"sine",300,900,.3*e),this.o(.7,"sine",303,910,.3*e)},wave:()=>{this.o(1.4,"sine",90,28,.9*e,0,n),this.n(1.2,"lowpass",900,90,.8*e,n)},turbo:()=>{this.n(1.4,"bandpass",300,6200,.8*e,n),this.o(1.1,"sawtooth",80,640,.24*e,0,n)},hit:()=>{this.n(.7,"lowpass",3800,90,1.1*e,n),this.o(.5,"sine",120,32,.9*e,0,n)},wreck:()=>{this.n(1.6,"lowpass",4600,60,1.3*e,n),this.o(1.1,"sine",95,24,1*e,0,n)},lap:()=>{this.o(.12,"square",784,784,.16),this.o(.3,"square",1175,1175,.16,.1)},finish:()=>{[0,4,7,12].forEach((r,a)=>this.o(.5,"square",523*2**(r/12),523*2**(r/12),.15,a*.11))},smash:()=>{this.n(.16,"highpass",1800,3600,.7*e,n,.6),this.n(.75,"lowpass",2600,90,1.2*e,n),this.o(.5,"sine",120,30,1*e,0,n);for(let r=0;r<5;r++)this.n(.07,"bandpass",900+Math.random()*1600,500,.35*e,n,2,.18+r*.08+Math.random()*.05)},rumble:()=>{this.n(1.5,"lowpass",160,420,1.3*e,n,1.2);for(let r=0;r<6;r++)this.n(.12,"lowpass",700,160,.7*e,n,1,.1+r*.2+Math.random()*.08)},thud:()=>{this.o(.4,"sine",90,28,1*e,0,n),this.n(.4,"lowpass",900,90,.9*e,n)},bomb:()=>{this.o(1.7,"sawtooth",1500,220,.1*e,0,n),this.n(1.7,"bandpass",2600,500,.4*e,n,1.5)},blast:()=>{this.n(1.1,"lowpass",3600,60,1.3*e,n),this.o(.8,"sine",105,26,1.1*e,0,n)},jump:()=>{this.n(.9,"bandpass",420,2600,.6*e,n,.9),this.o(.45,"triangle",180,560,.24*e,0,n)},roll:()=>this.n(.55,"bandpass",900,3400,.45*e,n,2.2),ring:()=>{[0,7,12,19].forEach((r,a)=>this.o(.34,"triangle",659*2**(r/12),659*2**(r/12),.2*e,a*.045,n))},trick:()=>{[0,4,7,12,16].forEach((r,a)=>this.o(.16,"square",523*2**(r/12),523*2**(r/12),.1,a*.04)),this.n(.7,"bandpass",500,5200,.4*e,n)},warn:()=>{this.o(.09,"square",980,980,.12),this.o(.09,"square",980,980,.12,.14)},by:()=>this.n(.5,"bandpass",1900,500,.4*e,n,1.5)}[t];s&&s()}};Fo();var Cm=(i,t,e)=>Math.max(t,Math.min(e,i)),Sh=class{constructor(t,e,n){this.net=t,this.sound=e,this.note=n,this.on=!1,this.mic=!0,this.peers=new Map,this.muted=new Set,this.servers=null,this.early=[]}async start(){if(!(this.on||this.busy)){this.busy=!0;try{if(!navigator.mediaDevices||!window.RTCPeerConnection)throw new Error("none");if(this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:1}}),!this.net.live){this.stream.getTracks().forEach(t=>t.stop());return}this.track=this.stream.getAudioTracks()[0],this.mic=!0,this.on=!0,this.sound.start(),this.sound.duck(!0),this.net.send({t:"voice",on:1})}catch(t){this.note(t.name==="NotAllowedError"?"Voice needs the microphone. Allow it for Perigee in your phone\u2019s settings.":t.message==="none"?"Voice chat isn\u2019t supported on this phone.":"Could not open the microphone.")}finally{this.busy=!1}}}stop(){if(this.on){this.on=!1,this.net.send({t:"voice",on:0});for(let t of[...this.peers.keys()])this.drop(t);this.stream&&this.stream.getTracks().forEach(t=>t.stop()),this.stream=this.track=null,this.servers=null,this.early=[],this.sound.duck(!1)}}setMic(t){this.mic=t,this.apply()}hush(t){this.asleep=t,this.apply()}apply(){this.track&&(this.track.enabled=this.mic&&!this.asleep)}sync(t,e){if(!this.on||!this.servers)return;let n=this.net.id,s=new Set(t.filter(r=>r.voice&&r.id!==n&&!e(r.u)).map(r=>r.id));for(let r of[...this.peers.keys()])s.has(r)||this.drop(r);for(let r of s)!this.peers.has(r)&&n<r&&this.peer(r,!0);this.want=s;for(let r of this.early.splice(0))this.signal(r)}peer(t,e){let n=new RTCPeerConnection({iceServers:this.servers}),s={pc:n,near:!0,level:0,queue:[]};return this.peers.set(t,s),s.sender=n.addTrack(this.track,this.stream),n.onicecandidate=r=>{r.candidate&&this.net.send({t:"rtc",to:t,d:{c:r.candidate.toJSON()}})},n.ontrack=r=>this.hear(s,r.streams[0]||new MediaStream([r.track])),n.onconnectionstatechange=()=>{if(this.peers.get(t)===s){if(n.connectionState==="connected"){s.ok=!0;try{let r=s.sender.getParameters();r.encodings&&r.encodings[0]&&(r.encodings[0].maxBitrate=24e3,s.sender.setParameters(r).catch(()=>{}))}catch{}}n.connectionState==="failed"&&(s.ok=!1,this.net.id<t?(this.drop(t),setTimeout(()=>{this.on&&this.want&&this.want.has(t)&&!this.peers.has(t)&&this.peer(t,!0)},3e3)):this.drop(t))}},e&&n.createOffer().then(r=>n.setLocalDescription(r)).then(()=>this.net.send({t:"rtc",to:t,d:{s:n.localDescription}})).catch(()=>this.drop(t)),s}async signal(t){if(!this.on)return;if(!this.servers||!this.want){this.early.length<60&&this.early.push(t);return}if(!this.want.has(t.f))return;let e=t.d||{},n=this.peers.get(t.f);try{if(e.s&&e.s.type==="offer")n&&this.drop(t.f),n=this.peer(t.f,!1),await n.pc.setRemoteDescription(e.s),await n.pc.setLocalDescription(await n.pc.createAnswer()),this.net.send({t:"rtc",to:t.f,d:{s:n.pc.localDescription}});else if(e.s&&n)await n.pc.setRemoteDescription(e.s);else if(e.c&&n){if(!n.pc.remoteDescription){n.queue.push(e.c);return}await n.pc.addIceCandidate(e.c)}if(n&&n.pc.remoteDescription)for(let s of n.queue.splice(0))await n.pc.addIceCandidate(s)}catch{}}hear(t,e){let n=this.sound.c;t.el=new Audio,t.el.srcObject=e,t.el.muted=!0,t.el.play().catch(()=>{}),n&&(t.src=n.createMediaStreamSource(e),t.gain=n.createGain(),t.gain.gain.value=0,t.pan=n.createStereoPanner(),t.an=n.createAnalyser(),t.an.fftSize=256,t.buf=new Uint8Array(128),t.src.connect(t.an),t.src.connect(t.gain),t.gain.connect(t.pan),t.pan.connect(this.sound.voice))}drop(t){let e=this.peers.get(t);if(e){this.peers.delete(t),e.pc.onconnectionstatechange=null;try{e.pc.close()}catch{}e.src&&(e.src.disconnect(),e.gain.disconnect(),e.pan.disconnect()),e.el&&(e.el.srcObject=null)}}update(t){if(!this.on)return;let e=this.sound.c?this.sound.c.currentTime:0;for(let[n,s]of this.peers){let r=t(n),a=r?r.d:0,o=s.near?a<320:a<260;if(o!==s.near&&(s.near=o,s.sender.replaceTrack(o?this.track:null).catch(()=>{})),s.gain){let l=this.muted.has(n)?0:r?Cm(1-(a-25)/200,0,1)**1.4:1;s.gain.gain.setTargetAtTime(l*1.5,e,.08),s.pan.pan.setTargetAtTime(r?Cm(r.x/16,-.85,.85):0,e,.08),s.an.getByteTimeDomainData(s.buf);let c=0;for(let h of s.buf)c=Math.max(c,Math.abs(h-128));s.level=Math.max(c/128,s.level*.8)}}}talking(t){let e=this.peers.get(t);return!!e&&e.level>.06&&!this.muted.has(t)}};Fo();Lo();var Es=(i,t,e,n)=>(i=+i,Number.isFinite(i)?Math.min(e,Math.max(t,i)):n),Q_=["rust","cinder","glass"];function Pm(i){if(!i||!Array.isArray(i.points)||i.points.length<6||i.points.length>60)return null;let t={theme:Q_.includes(i.theme)?i.theme:"rust",laps:Math.round(Es(i.laps,1,6,3)),wall:Es(i.wall,.5,1.6,1),rocks:Es(i.rocks,0,2,1),arches:i.arches!==!1,pit:[-250,-104]};return t.points=i.points.map(e=>{let n={x:Math.round(Es(e.x,-4e3,4e3,0)),z:Math.round(Es(e.z,-4e3,4e3,0)),y:Math.round(Es(e.y,-200,300,0)),w:Math.round(Es(e.w,10,18,14))};if(e.tun&&(n.tun=1),e.jump){let s=Math.round(Es(e.jump,0,3,0));s&&(n.jump=s)}return e.cut&&(n.cut=1,e.ctun&&(n.ctun=1),n.cel=Math.round(Es(e.cel,-8,10,6))),n}),t}Co();var Kn={get(i,t){try{let e=JSON.parse(localStorage.getItem("perigee."+i));return e===null?t:e}catch{return t}},set(i,t){try{t===null?localStorage.removeItem("perigee."+i):localStorage.setItem("perigee."+i,JSON.stringify(t))}catch{}}},tb=()=>{let i=crypto.getRandomValues(new Uint8Array(16));return Array.from(i,t=>t.toString(16).padStart(2,"0")).join("")},Th=class{constructor(t,e){this.native=t,this.changed=e,this.me=Kn.get("me",null),this.tok=t?Kn.get("tok",""):""}async call(t,e){let n={};this.tok&&(n.Authorization="Bearer "+this.tok),e&&(n["Content-Type"]="application/json",this.native&&(e={...e,app:1}));let s=new AbortController,r=setTimeout(()=>s.abort(),12e3),a,o={};try{a=await fetch(Rn+"/api/"+t,{method:e?"POST":"GET",headers:n,body:e&&JSON.stringify(e),signal:s.signal,cache:"no-store"});try{o=await a.json()}catch{}}catch{let c=new Error("Can\u2019t reach the server. Check your connection.");throw c.off=!0,c}finally{clearTimeout(r)}if(!a.ok){let l=new Error(o.error||"Something went wrong. Try again.");throw l.status=a.status,a.status>=500&&(l.off=!0),l}return o}set(t){this.me=t||null,Kn.set("me",this.me),t||(this.tok="",Kn.set("tok",null)),this.changed()}took(t){return t.token&&(this.tok=t.token,Kn.set("tok",t.token)),this.set(t.user),t}async version(){return(await fetch(Rn+"/version.json",{cache:"no-store"})).json()}async sync(){if(!(this.native&&!this.tok))try{let{user:t}=await this.call("me");(t||this.me)&&this.set(t),t&&await this.flush()}catch{}}async out(){try{await this.call("logout",{})}catch{}Kn.set("queue",null),this.set(null)}get ship(){return this.me&&vf(this.me.ship)?this.me.ship:""}get pilot(){return this.me&&this.me.pilot||""}push(t){this.me&&(Object.assign(this.me,t),this.want={...this.want,...t},clearTimeout(this.pt),this.pt=setTimeout(async()=>{let e=this.want;this.want=null;try{this.set((await this.call("me",e)).user)}catch{}},1400))}async result(t){if(!this.me)return null;let e=Kn.get("queue",[]);return e.push({...t,id:tb(),at:Date.now(),who:this.me.username}),Kn.set("queue",e.slice(-40)),this.flush()}async flush(){let t=Kn.get("queue",[]),e=this.me?t.filter(n=>n.who===this.me.username):[];if(!e.length||this.busy)return null;this.busy=!0;try{let n=await this.call("results",{list:e.map(({who:r,...a})=>a)}),s=new Set(e.map(r=>r.id));return Kn.set("queue",Kn.get("queue",[]).filter(r=>!s.has(r.id))),this.me&&(this.me.stats.xp=n.xp),n}catch(n){return n.off||Kn.set("queue",t.filter(s=>!e.includes(s))),null}finally{this.busy=!1}}},eb={rust:"Red desert world",cinder:"Volcanic moon",glass:"Frozen moon"},Im=i=>{let t=Pm(i);return t&&/^(t\d+-\d+|draft)$/.test(i.id)?{...t,id:i.id,name:String(i.name||"Track").slice(0,22),place:`${eb[t.theme]}, built by ${String(i.by||"you").slice(0,14)}`,custom:1,len:i.len}:null},Mn={list:[...Bi],extra:{},use(i){this.list=[...Bi,...i.map(Im).filter(Boolean)]},load(){this.use(Kn.get("tracks",[]))},async refresh(){let i=new AbortController,t=setTimeout(()=>i.abort(),9e3);try{let e=await fetch(Rn+"/api/tracks",{signal:i.signal});if(!e.ok)return;let{tracks:n}=await e.json();Array.isArray(n)&&(Kn.set("tracks",n),this.use(n))}catch{}finally{clearTimeout(t)}},add(i){let t=Im(i);return t&&(this.extra[t.id]=t),t},find(i){return this.list.find(t=>t.id===i)||this.extra[i]||null},step(i,t){let e=this.extra.draft&&i==="draft"?[this.extra.draft,...this.list]:this.list,n=Math.max(0,e.findIndex(s=>s.id===i));return e[(n+t+e.length)%e.length].id},draft(){let i=Kn.get("draft",null);return i?this.add({...i,id:"draft",by:"you"}):null}};Co();var Af=i=>{i=String(i||"").trim();let t=/(?:[?&]c=|\/t\/)([a-z0-9]{5})(?:[&#]|$)/i.exec(i)||/^([a-z0-9]{5})$/i.exec(i);return t?t[1].toUpperCase():""},Rf=()=>!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia);function Lm(){return new Promise(i=>{let t=document.createElement("div");t.id="scan",t.innerHTML=`<style>#scan{position:fixed;inset:0;z-index:60;background:#0b0b0d;color:#f5f1e8;font-family:Archivo,sans-serif;touch-action:none}#scan video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}#scan i{position:absolute;left:50%;top:50%;width:min(56vmin,320px);height:min(56vmin,320px);transform:translate(-50%,-50%);box-shadow:0 0 0 200vmax rgba(8,8,10,.55);outline:4px solid #f5f1e8}#scan p{position:absolute;left:20px;right:20px;bottom:max(22px,env(safe-area-inset-bottom));margin:0;text-align:center;font-weight:800;font-size:18px;line-height:1.3;text-shadow:0 1px 8px #000}#scan .z{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(max(22px,env(safe-area-inset-bottom)) + 40px);display:flex;gap:8px}#scan .z[hidden]{display:none}#scan .z button{width:56px;height:48px;border:0;background:rgba(11,11,13,.75);color:#f5f1e8;font:900 18px Archivo,sans-serif}#scan .z button[aria-pressed=true]{background:#f5f1e8;color:#0b0b0d}#scan .x{position:absolute;right:max(16px,env(safe-area-inset-right));top:max(16px,env(safe-area-inset-top));min-height:48px;padding:0 20px;border:0;background:#f5f1e8;color:#0b0b0d;font:900 18px Archivo,sans-serif}</style><video muted playsinline autoplay></video><i hidden></i><p role="status">Starting the camera</p><div class="z" hidden>${[1,2,4].map(c=>`<button type="button" data-z="${c}" aria-label="Zoom ${c} times">${c}\xD7</button>`).join("")}</div><button type="button" class="x">Close</button>`,document.body.append(t);let e=t.querySelector("video"),n=c=>{t.querySelector("p").textContent=c},s=null,r=!1,a=0,o=c=>{if(!r){if(r=!0,clearTimeout(a),s)for(let h of s.getTracks())h.stop();t.remove(),removeEventListener("scanclose",l),i(c||null)}},l=()=>o(null);t.querySelector(".x").onclick=l,addEventListener("scanclose",l),(async()=>{try{s=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1080}}})}catch(_){n(_&&(_.name==="NotAllowedError"||_.name==="SecurityError")?"The camera is switched off for Perigee. Allow it in your phone\u2019s settings, or type the code instead.":"Can\u2019t open a camera on this phone. Type the code instead.");return}if(r){for(let _ of s.getTracks())_.stop();return}e.srcObject=s;try{await e.play()}catch{}t.querySelector("i").hidden=!1,n("Point at the square on the TV");let c=s.getVideoTracks()[0],h=c.getCapabilities?c.getCapabilities():{},f=h.zoom&&h.zoom.max>1?h.zoom:null,u=1,m=1,p=t.querySelector(".z"),y=_=>{u=Math.max(1,Math.min(8,_));let A=1;if(f){let C=Math.max(1,f.min||1);A=Math.min(f.max/C,u),c.applyConstraints({advanced:[{zoom:C*A}]}).catch(()=>{})}m=u/A,e.style.transform=`scale(${m})`;for(let C of p.children)C.setAttribute("aria-pressed",Math.abs(+C.dataset.z-u)<.3)};p.hidden=!1,p.onclick=_=>{let A=_.target.closest("button");A&&y(+A.dataset.z)},y(2);try{h.focusMode&&h.focusMode.includes("continuous")&&c.applyConstraints({advanced:[{focusMode:"continuous"}]}).catch(()=>{})}catch{}let g=0,x=1,b=_=>Math.hypot(_.touches[0].clientX-_.touches[1].clientX,_.touches[0].clientY-_.touches[1].clientY);t.addEventListener("touchstart",_=>{_.touches.length===2&&(g=b(_),x=u)}),t.addEventListener("touchmove",_=>{_.touches.length===2&&g&&y(x*b(_)/g)});let P=(await import("jsqr")).default,E=null;try{window.BarcodeDetector&&(await window.BarcodeDetector.getSupportedFormats()).includes("qr_code")&&(E=new window.BarcodeDetector({formats:["qr_code"]}))}catch{E=null}let T=document.createElement("canvas"),S=T.getContext("2d",{willReadFrequently:!0}),d=0,M=0,w=async()=>{if(r)return;let _="";if(d++,e.videoWidth)try{if(E&&d%3){let C=await E.detect(e);_=C.length?C[0].rawValue:""}else{let C=Math.min(1,[1,.45,.24][d%3]*1.15),I=Math.min(e.videoWidth,e.videoHeight),F=d%3?I*C/Math.max(1,m*.6):e.videoWidth,O=d%3?F:e.videoHeight,B=Math.min(d%3?2.5:1,(d%3?640:900)/Math.max(F,O));T.width=Math.round(F*B),T.height=Math.round(O*B),S.drawImage(e,(e.videoWidth-F)/2,(e.videoHeight-O)/2,F,O,0,0,T.width,T.height);let k=P(S.getImageData(0,0,T.width,T.height).data,T.width,T.height,{inversionAttempts:d%2?"dontInvert":"attemptBoth"});_=k?k.data:""}}catch{E=null}let A=Af(_);if(A){try{navigator.vibrate&&navigator.vibrate(60)}catch{}o(A);return}_&&!M++&&n("That isn\u2019t a Perigee code. Point at the square on the TV"),a=setTimeout(w,120)};w()})()})}Cf();Fo();var Eh=class{constructor(t,e=globalThis.WebSocket){this.on=t,this.WS=e,this.reset()}reset(){Object.assign(this,{code:"",id:0,key:"",st:null,item:"",last:null,pos:null,note:"",why:"",tries:0,use:0,soak:0,prev:"",sent:0,held:0,lost:!1})}get active(){return!!this.code}get lead(){return!!this.st&&this.st.lead===this.id}get driving(){return!!this.st&&this.st.s==="race"}join(t,e){this.leave(),this.reset(),this.code=t,this.look=e,this.open()}open(){let t=/^(localhost|127\.|192\.168\.|10\.)/.test(ss),e=new URLSearchParams({...this.look,...this.id?{id:this.id,key:this.key}:{}}),n;try{n=this.ws=new this.WS(`${t?"ws":"wss"}://${ss}/tvws/${this.code}?${e}`)}catch{this.end("Can\u2019t reach the server. Check your connection.");return}let s="";clearInterval(this.iv),this.iv=setInterval(()=>{this.driving||this.send({t:"ping",c:0})},2e4),n.onmessage=r=>{let a;try{a=JSON.parse(r.data)}catch{return}if(this.ws===n){if(a.t==="no"){s=a.why;return}if(a.t==="you"){this.id=a.id,this.key=a.key,this.tries=0,this.note="",this.lost=!1,this.on("you");return}if(a.t==="st"){let o=this.st&&this.st.s;this.st=a,o!==a.s&&a.s==="race"&&(this.item="",this.last=this.pos=null),this.on("st",o);return}a.t==="item"&&(this.item=a.v,this.on("item")),a.t==="buzz"&&this.on("buzz",Math.max(0,Math.min(600,+a.ms||0))),a.t==="pos"&&(this.pos=a,this.on("pos")),a.t==="res"&&(this.last=a,this.on("res")),(a.t==="tvgone"||a.t==="tvback")&&(this.lost=a.t==="tvgone",this.note=this.lost?"The TV has lost its connection. Waiting for it":"",this.on("note"))}},n.onclose=()=>{if(this.ws===n){if(s){this.end(s);return}if(++this.tries>25){this.end("Lost the connection to the TV.");return}if(!this.id&&this.tries>3){this.end("Can\u2019t reach the server. Check your connection.");return}this.note="Reconnecting",this.lost=!0,this.on("note"),clearTimeout(this.rt),this.rt=setTimeout(()=>{this.ws===n&&this.open()},1200)}}}end(t){this.leave(),this.reset(),this.why=t,this.on("end")}leave(){let t=this.ws;if(this.ws=null,clearInterval(this.iv),clearTimeout(this.rt),this.code="",t)try{t.close(1e3)}catch{}}send(t){this.ws&&this.ws.readyState===1&&this.ws.send(typeof t=="string"?t:JSON.stringify(t))}tell(t){this.look=t,this.send({t:"set",...t})}do(t,e=0){this.send({t:"do",k:t,v:e})}drive(t,e){if(e-this.sent<32)return;let n="I"+[t.steer,t.abL,t.abR,t.thrust].map(s=>+s.toFixed(2)).concat(this.use,this.soak).join(",");n===this.prev&&e-this.sent<220||!this.ws||this.ws.bufferedAmount>400||(this.prev=n,this.sent=e,this.send(n))}};var At=i=>document.querySelector(i),cs=K,Le=(i,t,e)=>Math.max(t,Math.min(e,i)),wn=i=>{if(!i||!isFinite(i))return"\u2013";let t=Math.round(i*100);return Math.floor(t/6e3)+":"+String(Math.floor(t/100)%60).padStart(2,"0")+"."+String(t%100).padStart(2,"0")},Hm=["Comet","Falcon","Rocket","Drifter","Nova","Badger","Vapour","Lynx","Meteor","Kestrel","Bandit","Orbit","Tempest","Jackal","Pulsar","Osprey","Maverick","Quasar","Viper","Zephyr"];function o0(){return Hm[Math.floor(Math.random()*Hm.length)]+" "+(10+Math.floor(Math.random()*90))}var Cs={get(i,t){try{let e=JSON.parse(localStorage.getItem("perigee."+i));return e===null?t:e}catch{return t}},set(i,t){try{localStorage.setItem("perigee."+i,JSON.stringify(t))}catch{}}},Q=Object.assign({track:"",cls:0,team:0,mode:0,sens:1,steer:0,zero:0,assist:1,auto:!1,view:0,music:7,fx:8,buzz:!0,gfx:1,name:o0(),title:"",pub:1,replay:!0,terms:0,uid:"",blocked:[]},Cs.get("set",{})),Vn=()=>Cs.set("set",{...Q,track:Q.track==="draft"?Bi[0].id:Q.track});gf[Q.track]&&(Q.track=gf[Q.track].now);Mn.load();Mn.find(Q.track)||(Q.track=(Bi[Q.circuit]||Bi[0]).id);delete Q.circuit;var Dh=()=>Mn.find(Q.track)||Bi[0],pe=new Th(is,()=>kb()),l0=()=>pe.ship?[...ni,br(pe.ship)]:ni,Zf=()=>l0()[Q.team]||ni[Q.team=0],sr=()=>({name:Q.name,team:Q.team<4?Q.team:0,ship:Q.team===4?pe.ship:"",pilot:pe.pilot});Q.uid||(Q.uid=Array.from(crypto.getRandomValues(new Uint8Array(16)),i=>i.toString(16).padStart(2,"0")).join(""),Vn());var Hi=null,Vm=!1,If=0;async function c0(){if(!(!is||yt.fromStore()||Date.now()-If<18e5)){If=Date.now();try{let i=await pe.version();i&&i.code>14&&(Hi=i,ee==="home"&&_t("home"))}catch{If=0}}}var Lr=i=>!!i&&Q.blocked.includes(i),yt=new bh(Q),$t=new Mh(Q),db=At("#gl"),ls=new sh({canvas:db,antialias:!1,powerPreference:"high-performance",alpha:!1,depth:!1});ls.toneMapping=_i;var he=new qn(60,2,.5,22e3),xn=new Sr(ls,Q.gfx),Rr=1,Ps=()=>{let i=innerWidth,t=innerHeight,e=Q.gfx?1080:720,n=Math.min(devicePixelRatio||1,e/Math.min(i,t))*Rr;ls.setPixelRatio(n),ls.setSize(i,t,!1),xn.size(Math.round(i*n),Math.round(t*n)),he.aspect=i/t,he.updateProjectionMatrix(),gt&&(gt.sky.stars.material.uniforms.px.value=Math.max(1,n*.8)),Cr&&(Cr.u.k.value=t*n*.9);for(let s of[mt,on])s&&s.dust&&(s.dust.u.k.value=t*n*.9)},gt=null,tt=null,mt=null,Cr=null,on=null,Qn=!1,Gn=new Di,Ah=null;function Is(i){if(gt){for(let f in Ah)Ah[f].dispose();Pa(),Gn.remove(gt.root),ma(gt.root),gt.sky.dispose()}let t=Mn.find(i)||Bi[0],e=um[t.theme],n=new Ao(t),s=fm(ls,e,Q.gfx),r=new $e,a=gm(e,s,Ah,n);a.quality=Q.gfx,r.add(s.group),new Js(n,{trial:!0});let o=ym(n,e,a),l=dm(n,e,s,a,o),c=new yh(o,n,new kt(e.dust),Q.gfx);r.add(o.group,l.group,c.group);let h=Am(oe?1:Q.gfx?320:150,e.dust);r.add(h.mesh),Gn.add(r),Gn.background=s.background,Gn.fog=new Za(e.fog,e.fogD*.62),gt={id:i,def:t,th:e,track:n,sky:s,root:r,u:a,ter:o,rub:c,sun:l.sunL,dust:h,lit:1,dustC:new kt(e.dust)},document.documentElement.style.setProperty("--acc",e.accent),xn.out.uniforms.bg.value=e.bloom||1,yb(),Ps()}var h0=i=>i.glowC||(i.glowC=new kt(i.glow)),Wo=new kt("#fff"),pb=new kt("#ff3020"),jn=new kt("#ffb060");function $o(i){let t=new $e;Cr=new gh;let e=new xh(oe?34:Q.gfx?190:90,Cr.u.map.value),n=new mh(40),s=new vh(i.length),r=i.map(c=>{let h=wf(c.team,c.me?9:c.id+11,gt.sky.env);return h.matrixAutoUpdate=!1,t.add(h),h}),a=i.map(()=>{let c=Rm(gt.th.light);return c.visible=!1,c.matrixAutoUpdate=!1,t.add(c),c}),o=new dn(new so(.75,0),new Vs({color:"#25262b",roughness:.4,metalness:.6,envMap:gt.sky.env}),48);o.frustumCulled=!1;let l=new dn(new no(.28,2.4,8).rotateX(-Math.PI/2),new Vs({color:"#f2efe8",roughness:.4,envMap:gt.sky.env}),16);return l.frustumCulled=!1,t.add(e.mesh,n.mesh,s.mesh,Cr.mesh,o,l),Gn.add(t),Ps(),{g:t,dust:e,flames:n,trails:s,models:r,shields:a,rock:o,lance:l,sparks:Cr,tacc:0}}function Gm(i){i&&(Gn.remove(i.g),i.models.forEach(t=>{t.material.map.dispose(),t.material.dispose(),i.g.remove(t)}),i.sparks.u.map.value.dispose(),ma(i.g))}function Pa(){mt&&(Gn.remove(mt.rings.mesh),ma(mt.rings.mesh),Gn.remove(mt.pads.group),ma(mt.pads.group),mt.ghost&&(Gn.remove(mt.ghost),mt.ghost.material.map.dispose(),mt.ghost.material.dispose()),Gm(mt)),mt=null,tt=null,on&&Gm(on),on=null}function os(){Pa();let t={id:0,me:!0,team:Zf(),teamIndex:Q.team,dist:-14,x:0,h:bn+.5,psi:0,roll:0,pitch:0,steer:0,thrust:.25,boostT:0,shieldT:0,wreckT:0,spin:0,vs:0,stun:0};on=$o([t]),on.ship=t}var u0=()=>"best."+gt.def.id+"."+zn[Q.cls].id;function Jf(i=null){Pa(),Je.clear();let t=!i&&Q.mode===1;Yo=!i&&!t&&gt.id==="draft"&&!as,Ia=!!i,g0=i?i.at:0,tt=i?new Js(gt.track,{cls:i.cls,laps:gt.def.laps,assist:[0,.45,.8][Q.assist],roster:i.roster,pid:Nt.id,sim:Nt.room?Nt.room.sim:i.sim}):new Js(gt.track,{cls:Q.cls,team:Q.team,ship:sr().ship,laps:t?3:Yo?9999:gt.def.laps,trial:t,rivals:gt.id==="draft"?as:7,assist:[0,.45,.8][Q.assist]}),t&&(tt.me.item="turbo"),mt=$o(tt.ships),mt.pads=Sf(gt.track,tt,gt.th),Gn.add(mt.pads.group),f0(),mt.cam={x:tt.me.x,psi:0,h:0,d:9,fov:60,roll:0,shake:0,t:0},mt.hit=0,mt.wrecks=0,mt.best=gt.id==="draft"?0:Cs.get(u0(),0),mt.rec=[],mt.recT=0,mt.ending=0,t&&(mt.gd=gt.id==="draft"?null:Cs.get("ghost."+gt.def.id+"."+zn[Q.cls].id,null),mt.gd&&(mt.ghost=wf(br(mt.gd.ship)||ni[mt.gd.team]||ni[0],0,gt.sky.env),Object.assign(mt.ghost.material,{transparent:!0,opacity:.32,depthWrite:!1}),mt.ghost.matrixAutoUpdate=!1,mt.ghost.visible=!1,Gn.add(mt.ghost))),document.body.classList.toggle("trial",t||Yo),At("#hud").hidden=!1,At("#msg").className="",At("#big").textContent="",Pn={},ti=!1,ai.n=0,i&&(tt.count=(i.at-Nt.now())/1e3),bb(),$t.play(gt.def.theme),yt.lock(!0),_t(null),Ff()}var f0=()=>{mt.rings=new fh(tt,gt.track,gt.th),Gn.add(mt.rings.mesh),gt.rub.reset(tt)};function Ff(){At("#hint").textContent=yt.mode==="pad"?"RT thrust   LB and RB airbrakes   X use item   B absorb it":yt.mode==="keys"?"Arrows steer and thrust   Q and E airbrakes   X use item":Q.steer===1?"Hold the left or right side to steer. Hold both to brake.":"Tilt to steer. Hold a lower corner to airbrake into bends."}var oi=new jt,Aa=new jt,Of=new yn,ue=new cs,Vi=new cs,Ke=new cs,Rs=new cs,Lf=new cs,Ra=new cs,In=new cs,Bf=new An;function zf(i,t,e){let n=gt.track.frame(i.dist);Vi.set(...n.r).normalize(),Ke.set(...n.u).normalize(),Rs.set(...n.t).normalize(),gt.track.point(i.dist,i.x,i.h+Math.sin(e*2.1+i.id*2)*.06,ue);let s=Math.cos(i.psi),r=Math.sin(i.psi);Lf.copy(Rs).multiplyScalar(s).addScaledVector(Vi,r),Ra.copy(Lf).negate(),In.copy(Lf).cross(Ke),oi.makeBasis(In,Ke,Ra);let a=gt.track.floor(i.dist,i.x),o=(gt.track.floor(i.dist+3,i.x)-a)/3,l=(a-gt.track.floor(i.dist-3,i.x))/3,c=i.fly||i.h>4?0:Le(Math.atan(Math.abs(o)<Math.abs(l)?o:l),-.35,.35),h=i.trick?i.trick*6.28318*(i.tk*i.tk*(3-2*i.tk)):0;Of.setFromEuler(Bf.set(i.pitch+c+(i.stun?Math.sin(i.spin*2.2)*.12*i.stun:0),0,-i.roll-h+(i.stun?Math.sin(i.spin*1.7)*.5*i.stun:0),"YXZ")),oi.multiply(Aa.makeRotationFromQuaternion(Of)),oi.setPosition(ue),i.wreckT&&oi.multiply(Aa.makeRotationFromEuler(Bf.set(i.spin*.8,i.spin*.45,i.spin*1.25,"XYZ"))),t.matrix.copy(oi),t.matrixWorldNeedsUpdate=!0}var Hf=i=>{let t=rr?tt.ships.filter(n=>n.human):[tt.me],e=1e9;for(let n of t)e=Math.min(e,Math.abs(gt.track.gap(n.dist,i)));return Le(1.15-e/330,0,1)},Vf=(i,t)=>rr?0:Le((t-tt.me.x)/24,-1,1),mb=(i,t)=>{let e=Hf(t.s);!e||Je.on||($t.sfx(i,e,Vf(t.s,t.x)),!rr&&e>.55&&(mt.cam.shake+=(t.bomb?.5:.25)*e,yt.buzz(t.bomb?90:50,.5)))};function d0(i){if(i.type==="fall")return $t.sfx(i.q.bomb?"bomb":"rumble",Hf(i.q.s)*.9,Vf(i.q.s,i.q.side*30)),!0;if(i.type==="smash"){let t=Hf(i.q.s);gt.rub.smash(i,mt,t>0),$t.sfx("smash",t*(i.ship.me||rr&&i.ship.human?1:.7),Vf(i.q.s,i.x))}return i.type==="ring"&&(i.ship.me||i.ship.human)&&mt.rings.take(i.q),!1}var rr=null,zo=i=>{if(!rr)return he.position.distanceTo(i);let t=1e9;for(let e of rr)t=Math.min(t,e.distanceTo(i));return t},gb=new kt(.05,.045,.045),xb=new kt,Ti=new cs,dT=new cs,Ze=new cs;function Rh(i,t,e,n){let s=i.sparks,r=tt?tt.cls.v:100;s.begin(n),i.flames.begin(e),i.tacc+=n;let a=i.tacc>.022;a&&(i.tacc=0);for(let o=0;o<8;o++){let l=t[o],c=gt.u.ships.value[o];if(!l||l.wreckT){if(c.set(-9999,0,0,0),!l)continue;let b=i.models[o];b.visible=!0,zf(l,b,e),c.set(gt.track.wrap(l.dist),l.x,Math.max(0,l.h-bn),.5),gt.u.shipC.value[o].copy(jn),n&&zo(ue)<260&&(Ti.copy(ue),Ze.copy(Rs).multiplyScalar(l.vs*.5).addScaledVector(Ke,5+Math.random()*7),Math.random()<n*40&&i.dust.puff(Ti,Ze,gb,3.4+Math.random()*2,1.2,.6),Math.random()<n*60&&(Ze.x+=(Math.random()-.5)*22,Ze.y+=Math.random()*14,Ze.z+=(Math.random()-.5)*22,s.spark(Ti,Ze,jn,1,.6)),s.dot(ue,jn,.8+Math.random()*.8,6)),i.shields[o].visible=!1,i.trails.clear(o),i.trails.set(o,In.set(0,-9e4,0),Vi,Wo,0,0);continue}let h=i.models[o];h.visible=!(l.me&&tt&&Q.view===2&&!l.finish)&&!(l.inv>0&&!l.me&&Math.sin(e*40)>.4)&&!(l.me&&l.inv>0&&Math.sin(e*40)>.7),zf(l,h,e),Je.on&&o!==Je.plan.v&&zo(ue)<(o===Je.plan.by?4.5:9)&&(h.visible=!1),tt&&!Je.on&&!rr&&!l.me&&l.dist<tt.me.dist&&zo(ue)<7.5&&(h.visible=!1);let f=.25+.75*l.thrust,u=l.boostT>0?1:0,m=h0(l.team),p=l.vs/r;c.set(gt.track.wrap(l.dist),l.x,Math.max(0,l.h-bn),f*.55+u*1.6),gt.u.shipC.value[o].copy(u?jn:m);let y=zo(ue),g=l.me&&tt&&Q.view===2&&!l.finish;if(!g)for(let b of h.userData.eng){Ti.set(b[0],b[1],b[2]).applyMatrix4(oi);let P=(.7+2.6*f*(.3+p))*(1+u*.9)*(.9+Math.random()*.2),E=b[3]*(1+u*.35);y<260&&(Aa.makeTranslation(b[0],b[1],b[2]-.35).multiply(new jt().makeScale(E,E,P)),Aa.premultiply(oi),i.flames.add(Aa,u?jn:m,.6+f*.5+u*.05)),s.dot(Ti,u?jn:m,(.3+.55*f+u*.12)*(y>90?1.5:1),(b[3]*5+u*.4)*(1+Math.min(y,300)*.006))}if(y<170&&p>.12&&l.h<3&&Math.random()<n*(l.me?46:22)*Math.min(1,p*1.4)){let[b,P]=gt.track.bounds(l.dist,l.x),E=Le(1-Math.min(l.x-b,P-l.x)/6,0,1),T=.35+.65*gt.lit;gt.track.point(l.dist-2.5-Math.random()*2,l.x+(Math.random()-.5)*3.4,.35,Ti),Ze.copy(Rs).multiplyScalar(l.vs*(l.me?.86:.45)).addScaledVector(Vi,(Math.random()-.5)*12),Ze.y+=2+Math.random()*4,i.dust.puff(Ti,Ze,xb.copy(gt.dustC).multiplyScalar(T*.75).clone(),2.6+E*2+Math.random(),.9+Math.random()*.6,.3+E*.25+(u?.12:0))}In.setFromMatrixColumn(oi,0),Ti.set(0,.05,3.6).applyMatrix4(oi),a&&i.trails.push(o,Ti,In),i.trails.set(o,Ti,In,u?jn:m,g?0:Le(p-.35,0,1)*(.36+u*.1),.3+u*.1);let x=i.shields[o];if(x.visible=l.shieldT>0&&!g,x.visible&&(x.matrix.copy(oi).multiply(Aa.makeScale(3.1,1.9,5)),x.matrixWorldNeedsUpdate=!0,x.material.uniforms.time.value=e,x.material.uniforms.k.value=l.shieldT<1.2?.5+.5*Math.sin(e*26):1),l.scrape>.6&&Math.random()<n*90){let b=l.side||Math.sign(l.x);gt.track.point(l.dist-.5+Math.random()*3,l.x+b*2,.8,Ti),Ze.copy(Rs).multiplyScalar(l.vs*.55).addScaledVector(Vi,-b*(6+Math.random()*16)).addScaledVector(Ke,4+Math.random()*14),s.spark(Ti,Ze,jn,.5,.45)}}if(tt){gt.rub.update(n,i,zo,mb),i.rings&&i.rings.update(e,n);let o=0;for(let l of tt.mines){if(o>47)break;gt.track.over(l.dist,l.x,1.1+Math.sin(e*3+l.ph)*.12,ue);let c=l.arm>0?.3:1;oi.compose(ue,Of.setFromEuler(Bf.set(e*1.5,e*2,0)),Ra.set(1,1,1).multiplyScalar(1-Math.max(0,l.arm))),i.rock.setMatrixAt(o++,oi),s.dot(ue,pb,(.9+.8*Math.sin(e*9+l.ph))*c,3.4)}i.rock.count=o,i.rock.instanceMatrix.needsUpdate=!0,o=0;for(let l of tt.missiles){if(o>15)break;let c=gt.track.frame(l.dist);Vi.set(...c.r),Ke.set(...c.u),Ra.set(...c.t).negate(),gt.track.over(l.dist,l.x,l.h,ue),oi.makeBasis(Vi,Ke,Ra).setPosition(ue),i.lance.setMatrixAt(o++,oi),s.dot(ue,jn,1.8,3.2),Math.random()<n*80&&(Ze.copy(Ra).multiplyScalar(-l.v*.4),s.spark(ue,Ze,jn,1.5,.35))}i.lance.count=o,i.lance.instanceMatrix.needsUpdate=!0;for(let l=0;l<3;l++){let c=tt.waves[l];gt.u.waves.value[l].set(c?gt.track.wrap(c.dist):-9999,c?Math.min(1,c.t*1.6):0)}}else i.rock.count=i.lance.count=0,gt.u.waves.value.forEach(o=>o.set(-9999,0));i.flames.end(),i.trails.end(),s.end(),i.dust.update(n)}function p0(i,t,e=tt.me,n=mt.cam,s=Q.view){let r=gt.track,a=e.vs/tt.cls.v,o=m=>1-Math.exp(-i*m);n.x+=(e.x-n.x)*o(9),n.psi+=(e.psi-n.psi)*o(5);let l=r.rise(e.dist),c=e.h-bn+l;n.y===void 0&&(n.y=n.ly=c),n.y+=(c-n.y)*o(e.fly?9:13),n.h=Math.max(0,n.y),n.roll+=(e.steer*.075-n.roll)*o(4),n.shake*=Math.exp(-i*5);let h=e.boostT>0?1:0;n.fov+=(54+a*17*Math.min(1,tt.cls.v/100)+h*13-n.fov)*o(4),n.d+=((s===1?12.5:8.6)+a*1.6+h*1.4-n.d)*o(3.5);let f=r.frame(e.dist-n.d*.35);if(Ke.set(...f.u).normalize(),e.finish||e.out){n.t+=i;let m=.5+n.t*.35,p=r.frame(e.dist);Vi.set(...p.r),Rs.set(...p.t),r.point(e.dist,e.x,e.h,ue),he.position.copy(ue).addScaledVector(Rs,Math.cos(m)*11).addScaledVector(Vi,Math.sin(m)*9).addScaledVector(Ke,3.2);let y=r.scalar(r.w,e.dist);he.up.copy(Ke),he.lookAt(ue),n.fov=52}else if(s===2)r.high(e.dist+1.2,e.x,e.h+l+.85,he.position),r.high(e.dist+40,e.x+Math.sin(n.psi)*40,1.6+c*.8+e.pitch*8,In),he.up.copy(Ke),he.lookAt(In),he.rotateZ(-e.roll*.35);else{let m=e.dist-n.d;n.ly+=(n.y*.6+Math.max(0,r.rise(e.dist+16))*.35-n.ly)*o(8),r.high(m,n.x-Math.sin(n.psi)*n.d*.55,Math.max((s?4.6:3.35)+n.y*.88+(e.fly?.6:0),r.rise(m)+1.6),he.position),r.high(e.dist+16,n.x+Math.sin(n.psi)*11,1+n.ly,In),he.up.copy(Ke),he.lookAt(In),he.rotateZ(-n.roll)}let u=n.shake+(h?.05:0)+a*a*.012;u>.004&&(he.position.addScaledVector(he.up,(Math.random()-.5)*u),he.rotateZ((Math.random()-.5)*u*.05)),he.fov=n.fov,he.clearViewOffset(),he.updateProjectionMatrix(),gt.dust.u.vel.value.set(...r.frame(e.dist).t).multiplyScalar(e.vs*.035*(1+h*.8)),gt.dust.u.k.value=Le(a*.5,0,.6),xn.out.uniforms.sp.value+=((e.finish?0:Le(a-.55,0,.5)*.9+h*.5)-xn.out.uniforms.sp.value)*o(5)}var Wm=["dist","x","h","psi","roll","pitch","steer","thrust","boostT","shieldT","wreckT","spin","vs","scrape","side","trick","tk"],Je={buf:[],on:!1,ease:1,plan:null,clear(){this.buf=[],this.on=!1,this.plan=null,this.ease=1,document.body.classList.remove("replay")},record(){if(!(!tt||tt.online||tt.trial||!Q.replay)){for(this.buf.push({t:tt.time,s:tt.ships.map(i=>Wm.map(t=>t==="h"?i.h+gt.track.rise(i.dist):i[t]||0))});this.buf.length>2&&this.buf[0].t<tt.time-4;)this.buf.shift();this.plan&&tt.time>this.plan.t+.95&&this.play()}},arm(i){tt.online||!Q.replay||this.plan||tt.me.finish||(this.plan={t:tt.time,v:i.ship.id,by:i.by.id})},play(){let i=this.buf;if(i.length<20||tt.me.finish||tt.me.wreckT||ee){this.plan=null;return}this.on=!0,this.at=Math.max(i[0].t,this.plan.t-1.5),this.end=i[i.length-1].t,this.i=0,this.hit=!1,this.ships=tt.ships.map(t=>({...t,me:!1,stun:0,inv:0})),this.side=0,this.cam=null,At("#rpn").textContent=tt.ships[this.plan.v].name,document.body.classList.add("replay"),mt.ships0=null;for(let t=0;t<8;t++)mt.trails.clear(t);mt.sparks.live=[],mt.dust.live=[],$t.sfx("by",1)},stop(){if(this.on){this.on=!1,this.plan=null,this.ease=.25,document.body.classList.remove("replay");for(let i=0;i<8;i++)mt.trails.clear(i);mt.sparks.live=[],mt.dust.live=[],this.buf=[],mt.cam.t=0,ai.n=0}},step(i){let t=this.plan,e=this.at-t.t,n=e>-.22&&e<.5?.26:.75,s=this.buf;if(this.at+=i*n,this.at>=this.end)return this.stop(),0;for(;this.i<s.length-2&&s[this.i+1].t<=this.at;)this.i++;let r=s[this.i],a=s[this.i+1],o=Le((this.at-r.t)/Math.max(1e-4,a.t-r.t),0,1);this.ships.forEach((l,c)=>Wm.forEach((h,f)=>{let u=r.s[c][f],m=a.s[c][f];l[h]=f>13||h==="spin"&&m<u||h==="dist"&&Math.abs(m-u)>30?m:u+(m-u)*o,h==="wreckT"&&!u&&(l[h]=0)}));for(let l of this.ships)l.h=Math.max(.4,l.h-gt.track.rise(l.dist)),l.fly=l.h>4;if(!this.hit&&this.at>=t.t){this.hit=!0;let l=this.ships[t.v];gt.track.point(l.dist,l.x,l.h,ue);let c=gt.track.frame(l.dist);Ke.set(...c.u),Ze.set(...c.t).multiplyScalar(l.vs*.5),mt.sparks.burst(ue.clone(),Ze.clone(),Ke.clone(),jn,110,26,1.6,1.4);for(let h=0;h<14;h++)In.copy(Ze).multiplyScalar(.6),In.x+=(Math.random()-.5)*20,In.y+=Math.random()*12,In.z+=(Math.random()-.5)*20,mt.dust.puff(ue,In,gt.dustC,5,1.8,.55);$t.sfx("wreck",.9),$t.sfx("slam",.8),yt.buzz(200,.9)}return i*n},camera(i){let t=this.ships[this.plan.v],e=this.ships[this.plan.by],n=gt.track,[s,r]=n.bounds(t.dist,t.x);this.side||(this.side=t.x-s>r-t.x?-1:1);let a=12-Le((this.at-this.plan.t+1.5)*2.4,0,6),o=t.dist+a,[l,c]=n.bounds(o,t.x),h={d:o,x:Le(t.x+this.side*7.5,l+1,c-1),h:2+Math.max(0,t.h+n.rise(t.dist)-1.5)*.6},f=this.cam||(this.cam={...h}),u=1-Math.exp(-i*5);f.d=Math.max(h.d-6,f.d+(h.d-f.d)*(1-Math.exp(-i*14))),f.x+=(h.x-f.x)*u,f.h+=(h.h-f.h)*u,n.high(f.d,f.x,Math.max(f.h,n.rise(f.d)+1.5),he.position);let m=Le(1-Math.abs(e.dist-t.dist)/22,0,1)*.35;n.high(t.dist+(e.dist-t.dist)*m,t.x+(e.x-t.x)*m,(t.h+n.rise(t.dist))*.9+.3,In),Ke.set(...n.frame(t.dist).u),he.up.copy(Ke),he.lookAt(In);let p=this.hit?Math.max(0,.3-(this.at-this.plan.t)*.5):0;he.position.addScaledVector(Ke,(Math.random()-.5)*p),he.fov=50,he.clearViewOffset(),he.updateProjectionMatrix(),gt.dust.u.k.value=0,xn.out.uniforms.sp.value=.15}};addEventListener("pointerdown",()=>Je.stop());function vb(i){let t=on.ship,e=gt.track,n=e.frame(t.dist),s=.62+Math.sin(i*.12)*.4;Vi.set(...n.r),Ke.set(...n.u),Rs.set(...n.t),e.point(t.dist,t.x,t.h,ue),he.position.copy(ue).addScaledVector(Rs,-Math.cos(s)*9.4).addScaledVector(Vi,Math.sin(s)*8).addScaledVector(Ke,2.1+Math.sin(i*.17)*.4),he.up.copy(Ke),he.lookAt(ue.addScaledVector(Ke,.3)),he.fov=["setup","garage"].includes(ee)?54:44;let r=innerWidth,a=innerHeight;he.setViewOffset(r,a,-r*(["setup","garage"].includes(ee)?.26:.2),ee==="garage"?a*.2:ee==="setup"?a*.04:-a*.04,r,a),he.updateProjectionMatrix(),gt.dust.u.k.value=0,xn.out.uniforms.sp.value=0}var Pn={},ir=(i,t,e)=>{Pn[i]!==e&&(Pn[i]=e,At(t).textContent=e)},Gf=0;function Cn(i,t=1.7){At("#msg").textContent=i,At("#msg").className="on",Gf=t}function Df(i){let t=At("#big");t.textContent=i,t.className="",t.offsetWidth,t.className="pop"}var Jo=null,Nh=null;function yb(){Nh=null;let i=gt.track,t=[],e=[];for(let f=0;f<i.n;f+=8)t.push(i.P[f*3]),e.push(i.P[f*3+2]);let n=Math.min(...t),s=Math.max(...t),r=Math.min(...e),a=Math.max(...e),o=190/Math.max(s-n,a-r),l=(220-(s-n)*o)/2,c=(220-(a-r)*o)/2,h=(f,u)=>[(f-n)*o+l,(u-r)*o+c];Jo={at:h,path:t.map((f,u)=>h(f,e[u]))}}var Kf=()=>"M"+Jo.path.map(i=>i.map(t=>t.toFixed(1)).join(" ")).join("L")+"Z"+gt.track.splits.map(i=>{let t=[];for(let e=i.gapA;e<=i.gapB;e+=20){let n=gt.track.ext[i.side];gt.track.point(e,i.sg*(gt.track.scalar(gt.track.w,e)+gt.track.scalar(n.gap,e)*1.6),0,ue),t.push(Jo.at(ue.x,ue.z).map(s=>s.toFixed(1)).join(" "))}return"M"+t.join("L")}).join(""),Xm=0;function _b(i){let t=tt.me,e=tt.laps;document.body.classList.toggle("pad",yt.mode!=="tilt"),ir("pos","#pos b",String(t.rank)),ir("of","#pos i","/"+tt.ships.length),ir("lap","#lap",Yo?"Lap "+(t.lap+1):"Lap "+Le(t.lap+1,1,e)+" of "+e),ir("time","#time b",wn(t.finish||tt.time)==="\u2013"?"0:00.00":wn(t.finish||tt.time));let n=t.laps.length?Math.min(...t.laps):0;ir("best","#time span",n?"Best lap "+wn(n):mt.best?"Best "+wn(mt.best):""),ir("spd","#spd b",String(Math.round(Math.abs(t.vs)*3.6)));let s=Math.round(t.energy);Pn.en!==s&&(Pn.en=s,At("#en i").style.transform=`scaleX(${s/100})`);let r=t.pit?"pit":s<30?"low":"";if(Pn.ec!==r&&(Pn.ec=r,At("#en").className=r),Pn.item!==t.item){Pn.item=t.item;let l=At("#item");l.className=t.item?"has":"",At("#item path").setAttribute("d",t.item?Io[t.item].ico:""),At("#item span").textContent=t.item?Io[t.item].name:""}let a=Q.steer===1?["Steer left","Steer right"]:["Left airbrake","Right airbrake"];ir("zl","#zl span",a[0]),ir("zr","#zr span",a[1]);let o=tt.missiles.some(l=>l.to===t&&l.dist<t.dist);if(Pn.inc!==o&&(Pn.inc=o,At("#warn").className=o?"on":"",o&&$t.sfx("warn")),Gf>0&&(Gf-=i)<=0&&(At("#msg").className=""),(Xm+=i)>.05){Xm=0;let l=At("#map").getContext("2d");l.clearRect(0,0,220,220),l.lineJoin="round";let c=new Path2D(Nh||(Nh=Kf()));l.strokeStyle="rgba(0,0,0,.55)",l.lineWidth=13,l.stroke(c),l.strokeStyle="#f5f1e8",l.lineWidth=6,l.stroke(c);for(let h of tt.ships)!h.wreckT&&h!==t&&qm(l,h,8,"#0b0b0d","#f5f1e8");qm(l,t,13,gt.th.accent,"#0b0b0d")}}function qm(i,t,e,n,s){gt.track.point(t.dist,t.x,0,ue);let r=Jo.at(ue.x,ue.z);i.beginPath(),i.arc(r[0],r[1],e,0,7),i.fillStyle=n,i.fill(),i.strokeStyle=s,i.lineWidth=3,i.stroke()}var jf=[];function bb(){let i=At("#tags");i.textContent="",jf=tt.online?tt.ships.filter(t=>t.pid&&!t.me).map(t=>{let e=document.createElement("b"),n=Nt.room&&Nt.room.players.find(s=>s.id===t.pid);return n&&Lr(n.u)&&(t.name="Blocked player"),e.textContent=t.name,i.append(e),{s:t,e}}):[]}function Mb(){for(let{s:i,e:t}of jf){let e=i.dist-tt.me.dist,n=!i.bot&&!i.wreckT&&e>-4&&e<320&&tt.me.id!==i.id,s=n;n&&(gt.track.point(i.dist,i.x,i.h+2.6,ue),ue.project(he),s=ue.z<1&&Math.abs(ue.x)<1.1&&Math.abs(ue.y)<1.1,s&&(t.style.transform=`translate(${((ue.x+1)/2*innerWidth).toFixed(1)}px,${((1-ue.y)/2*innerHeight).toFixed(1)}px) translate(-50%,-100%)`)),t.hidden===s&&(t.hidden=!s);let r=Re.on&&Re.talking(i.pid);t.talk!==r&&(t.talk=r,t.className=r?"talk":"")}}var Ca=["","1st","2nd","3rd","4th","5th","6th","7th","8th"];function wb(){let i=tt.me;for(let t of tt.events){if(d0(t))continue;let e=t.ship,n=e===i,s=Math.abs(e.dist-i.dist),r=n?1:Le(1-s/140,0,1)*.7,a=n?0:Le((e.x-i.x)/12,-1,1),o=s<320;if(o){gt.track.point(e.dist,e.x,e.h,ue);let f=gt.track.frame(e.dist);Ke.set(...f.u),Ze.set(...f.t).multiplyScalar(e.vs*.7)}let l=ue.clone(),c=Ke.clone(),h=Ze.clone();switch(t.type){case"count":Df(t.n),$t.sfx("count");break;case"go":Df("Go"),$t.sfx("go"),At("#hint").textContent="",yt.buzz(60);break;case"wall":$t.sfx("wall",r*Le(t.hit/22,.35,1),a),o&&(gt.track.point(e.dist,e.x+t.side*2,.9,l),mt.sparks.burst(l,h,c,jn,22,16,.6,.6)),n&&(mt.cam.shake+=Le(t.hit*.03,.1,.7),mt.hit=Math.max(mt.hit,Le(t.hit/40,0,.5)),yt.buzz(Le(t.hit*5,40,160),.8));break;case"smash":n&&(mt.cam.shake+=.9,mt.hit=Math.max(mt.hit,e.shieldT?.1:.45),yt.buzz(170,1));break;case"jump":$t.sfx("jump",r,a),n&&(yt.buzz(60,.5),Q.flown||(Q.flown=1,Vn(),Cn(yt.mode==="pad"?"LB or RB in the air: barrel roll":"Hold a corner in the air: barrel roll",3)));break;case"roll":n&&$t.sfx("roll");break;case"ring":n&&($t.sfx("ring"),yt.buzz(50,.6));break;case"trick":n&&($t.sfx("trick"),Cn("Barrel roll! Boost",1.4),yt.buzz(80,.7),o&&mt.sparks.burst(l,h,c,Wo,18,14,.6,.5));break;case"scrape":n&&yt.buzz(25,.4);break;case"bump":$t.sfx("bump",Le(t.hit/9,.3,1)),mt.cam.shake+=.14,yt.buzz(40,.6),o&&mt.sparks.burst(l,h,c,Wo,8,10,.4,.4);break;case"slam":{let f=t.by===i;(n||f)&&($t.sfx("slam",Le(t.hit/14,.4,1),f?Le((e.x-i.x)/6,-1,1):0),mt.cam.shake+=n?.5:.25,yt.buzz(n?120:70,.9)),o&&mt.sparks.burst(l,h,c,jn,18,15,.6,.5);break}case"tumble":if(o)for(let f=0;f<4;f++)Ze.copy(h).multiplyScalar(.4),Ze.x+=(Math.random()-.5)*12,Ze.y+=Math.random()*7,Ze.z+=(Math.random()-.5)*12,mt.dust.puff(l,Ze,gt.dustC,4,1.1,.5);break;case"boost":$t.sfx("boost",r,a),n&&yt.buzz(45,.5);break;case"pickup":n&&($t.sfx("pickup"),yt.buzz(20,.4));break;case"absorb":n&&$t.sfx("absorb");break;case"fire":$t.sfx(t.item,r,a),n&&yt.buzz(70,.7);break;case"hit":o&&t.kind!=="wave"&&mt.sparks.burst(l,h,c,t.real?jn:Wo,40,24,1.3,.8),$t.sfx(t.real?"hit":"bump",r,a),n?t.real?(mt.cam.shake+=.9,mt.hit=1,yt.buzz(260,1),Cn(t.by&&t.by!==i?t.by.name+" hit you":"Your own mine")):Cn("Blocked"):t.by===i&&t.real&&Cn("Hit "+e.name);break;case"wreck":o&&(mt.sparks.burst(l,h,c,jn,80,34,2.4,1.2),mt.sparks.burst(l,h,c,Wo,30,18,3,.7)),$t.sfx("wreck",r,a),n?(mt.wrecks++,mt.cam.shake+=1.6,mt.hit=1,yt.buzz(500,1),Cn(t.td&&t.by?t.by.name+" took you out":"Wrecked",2.4)):t.by===i&&(t.td?(Cn("Takedown! "+e.name,2.6),$t.sfx("takedown"),yt.buzz(180,1),Je.arm(t)):Cn("Wrecked "+e.name));break;case"land":n&&($t.sfx("land",Le(t.air,.4,1)),mt.cam.shake+=Le(t.air*.3,.1,.5),yt.buzz(60,.6));break;case"lap":n&&($t.sfx("lap"),Ym(t.lap),e.lap===tt.laps-1?Cn("Final lap",2):Cn(wn(t.lap),2));break;case"finish":n&&(Ym(t.lap),$t.sfx("finish"),Df(tt.trial?wn(e.finish):Ca[e.rank]),At("#big").className="",yt.buzz(200,.8),mt.ending=3.4,tt.online&&Nt.send({t:"done"}),m0());break}}}var As="",Yo=!1,as=0;async function m0(){if(As="",!pe.me||gt.id==="draft")return;let i=tt.me,t=i.laps.length?Math.min(...i.laps):0,e=hh(pe.me.stats.xp).level,n=gt.def.name;As="Saving your result",$m();let s=await pe.result({track:gt.id,cls:tt.clsIndex,mode:tt.trial?"trial":tt.online?"online":"race",pos:i.rank,n:tt.ships.length,ms:Math.round(i.finish*1e3),best:Math.round(t*1e3),tds:i.tds,wrecks:mt?mt.wrecks:0}),r=s&&s.beat[s.beat.length-1],a=s?hh(s.xp).level:e;As=s?r&&r.rank===1?`Track record on ${n}!`:r?`Your lap is ranked ${r.rank} on ${n}`:a>e?"":"Saved to your account":"Offline. Your result will be sent later.",a>e&&(As=(As?As.replace(/!$/,"")+". ":"")+`You\u2019ve reached level ${a}`),$m()}var $m=()=>{let i=At("#news");i&&(i.textContent=As)};function Ym(i){(!mt.best||i<mt.best)&&(mt.best=i,mt.newBest=!0,gt.id!=="draft"&&Cs.set(u0(),+i.toFixed(3))),tt.trial&&gt.id!=="draft"&&(!mt.gd||i<mt.gd.t)&&(mt.gd={team:Q.team,ship:sr().ship,t:i,d:mt.rec},Cs.set("ghost."+gt.def.id+"."+zn[Q.cls].id,mt.gd)),mt.rec=[],mt.recT=0}function Sb(i){let t=tt.me;if(!tt.trial||tt.state!=="race"||t.finish){mt.ghost&&(mt.ghost.visible=!1);return}let e=tt.time-t.lapStart;if(t.dist>0||mt.rec.length)for(;mt.rec.length<=e*10;)mt.rec.push([+gt.track.wrap(t.dist).toFixed(1),+t.x.toFixed(2),+(t.h+gt.track.rise(t.dist)).toFixed(2),+t.psi.toFixed(3)]);if(mt.ghost&&mt.gd){let n=e*10,s=Math.floor(n),r=mt.gd.d[s],a=mt.gd.d[s+1];if(mt.ghost.visible=!!(r&&a),r&&a){let o=n-s,l=gt.track.gap(r[0],a[0]),c=r[0]+l*o;zf({id:0,dist:c,x:r[1]+(a[1]-r[1])*o,h:r[2]+(a[2]-r[2])*o-gt.track.rise(c),psi:r[3]+(a[3]-r[3])*o,roll:0,pitch:0,stun:0,spin:0},mt.ghost,tt.time)}}}var ee=null,Fe=0,He=[],ti=!1,Ch="home",Zm=i=>`<s data-d="${i}"><svg viewBox="0 0 16 16"><path d="${i<0?"M12 1v14L3 8z":"M4 1v14l9-7z"}"/></svg></s>`,Tb=(i,t)=>`<button class="row opt" data-i="${t}"><span>${i.label}</span><span class="v">${Zm(-1)}<b></b>${Zm(1)}</span></button>`,Ta=(i,t)=>e=>{Q[i]=(Q[i]+e+t)%t},Jm=i=>()=>{Q[i]=!Q[i]},le=i=>String(i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),Ea={label:"Ship",val:()=>Zf().name,chg:i=>{let t=l0().length;Q.team=(Math.min(Q.team,t-1)+i+t)%t,Ir||os()}};var ce="",ri="",Ia=!1,g0=0;var Nt=new wh(Nb),li=null,Wf=-99,Km=["Dust Devils","Midnight Canyon","Full Throttle","The Rockslide","Slipstream","No Brakes Club","Lava Lamp","Cold Front","Redline","Last Orders"],Eb=()=>Km[Math.floor(Math.random()*Km.length)],rs={},Nf=0,Xf="";function Ar(i,t,e,n,s,r){rs={title:i,value:t||"",max:e,done:n,from:s,hint:r},_t("edit");let a=At("#ed");a.focus(),a.select()}var Ho=i=>i==="tvlobby"&&!(Wt.st&&Wt.st.s==="lobby")?Wt.active?"tvwait":"online":Ab(i),Ab=i=>i==="room"&&!(Nt.live&&Nt.room)?"online":i,kh=i=>{Q.name=i||o0(),pe.push({name:Q.name})},Vo={label:"Pilot name",val:()=>Q.name,chg:()=>kh(""),act:()=>Ar("Pilot name",Q.name,14,kh,"online","Everyone in your races sees this. The arrows pick one at random.")},x0=i=>i&&i.pilot&&!Lr(i.u)?Ro(i.pilot,26):"",Rb=i=>{let t=i.me?{pilot:pe.pilot}:Nt.room&&Nt.room.players.find(e=>e.id===i.pid);return tt&&tt.online?x0(t):""},jm=i=>Lr(i.u)?"Blocked player":i.name,Re=new Sh(Cb(),$t,i=>{ce=i,ee==="room"&&_t("room")});function Cb(){return{get id(){return Nt.id},get live(){return Nt.live},send:i=>Nt.send(i)}}function qf(){Nt.room&&Re.sync(Nt.room.players,Lr)}function Pb(i){if(!tt||!tt.online||ee==="results"||tt.me.finish||tt.state!=="race")return null;let t=tt.ships.find(e=>e.pid===i);return t&&!t.finish?{d:Math.abs(t.dist-tt.me.dist),x:t.x-tt.me.x}:null}function v0(){Re.setMic(!Re.mic),Cn(Re.mic?"Mic on":"Mic off",1)}function Pr(i,t=!1,e=""){if(!Q.terms){Xf=i,_t("terms");return}ri=i,ce="",Re.muted.clear(),_t("wait");let n=sr();Ph=i||Q.track==="draft"?"":Q.track,Nt.connect(ss,i,n.name,n.team,t,{u:Q.uid,title:e,ship:n.ship,pilot:n.pilot})}var Ph="",Ih=()=>Nt.look(sr());async function Ib(){try{li=await Ef()}catch{li="off"}ee==="online"&&y0()}function y0(){let i=At("#rl");if(!i)return;let t=7,e=He[Fe]&&He[Fe].code;if(He.length=t,li===null){i.innerHTML='<p class="sub">Looking for races\u2026</p>';return}if(li==="off"){i.innerHTML='<p class="sub">Can\u2019t reach the race server. Check your connection.</p>';return}let n=li;li=li.filter(s=>!Lr(s.u));for(let s of li.slice(0,8))He.push({code:s.code,act:()=>Pr(s.code)});i.innerHTML=li.length?li.slice(0,8).map((s,r)=>{let a=s.n>=s.max,o={name:le(s.tname||"A canyon")},l=zn[s.cls]||zn[0];return`<button class="row race" data-i="${t+r}"><b>${le(s.title||s.host)}</b><span>${+s.n||1}/${+s.max||8}</span><i>${o.name}, ${l.name}</i><i>${a?"Full":s.phase==="race"?"Racing, join the next":s.auto?"Starts in "+Math.ceil(s.auto/1e3)+"s":"Waiting for racers"}</i></button>`}).join(""):'<p class="sub">No open races right now. Tap Quick race to start one, and others will see it here.</p>',Fe>=t&&(Fe=Math.max(t-1,He.findIndex(s=>s.code&&s.code===e))),Wn()}async function Lb(){let i=Array.isArray(li)?li:[];try{i=await Ef()}catch{li="off",y0();return}if(ee!=="online")return;let t=i.find(e=>e.phase==="lobby"&&e.n<e.max)||i.find(e=>e.n<e.max);t?Pr(t.code):Pr("",!0,"")}function Db(){let i=`Race me in Perigee. Room code ${Nt.room.code}: ${Rn}/?c=${Nt.room.code}`;if(!yt.share(i)){let t=()=>{At(".room .note").textContent="Invite copied. Paste it to your friends."},e=()=>{At(".room .note").textContent="Tell your friends the room code, or send them "+Rn+"/?c="+Nt.room.code};try{navigator.clipboard.writeText(i).then(t,e)}catch{e()}}}function Nb(i){if(i.t==="s"||i.t==="e"){tt&&tt.online&&!Qn&&tt.receive(i);return}if(i.t==="rtc"){Re.signal(i);return}if(i.t==="ice"){Re.servers=i.servers,qf();return}if(i.t==="gone"){if(tt&&tt.online){let t=tt.ships.find(e=>e.pid===i.id);t&&!t.bot&&!t.finish&&Cn(i.drop?t.name+" lost connection":t.name+" left the race",2.5),tt.gone(i.id)}return}if(i.t==="here"){if(tt&&tt.online){let t=tt.ships.find(e=>e.pid===i.id);t&&!t.me&&(tt.here(i.id),Cn(t.name+" is back",2))}return}if(i.t==="drop"){tt&&tt.online&&(tt.detach(),Cn("Connection dropped. Reconnecting",40));return}if(i.t==="resumed"){Re.on&&Nt.send({t:"voice",on:1}),tt&&tt.online&&(tt.attach(Nt.room.players.map(t=>t.id),Nt.room.sim),Cn("Back in the race",2));return}if(i.t==="track"){Mn.add(i.def);return}if(i.t==="start"){ce="",jo(i.tname,()=>{Q.track=i.track,Q.cls=i.cls,gt.id!==i.track&&Is(i.track),Nt.live||Nt.trying?(Jf(i),Nt.trying&&tt.detach()):(os(),_t("online"))});return}if(i.t==="lost"){Re.stop(),ce=i.why,tt&&tt.online?(tt.offline(),Cn("Could not reconnect. Racing the computer now",5)):(["wait","room","player","report"].includes(ee)||Qn)&&(Qn||_t("online"));return}if(i.t==="lobby"){if(qf(),tt){tt.online&&tt.assign(i.sim);return}if(Ph){let t=Ph;Ph="",i.host===Nt.id&&t!==i.track&&i.players.length===1&&Nt.send({t:"room",track:t,cls:Q.cls,fill:i.fill})}if((Q.track!==i.track||gt.id!==i.track)&&Mn.find(i.track)&&(Q.track=i.track,Ir=.35),Q.cls=i.cls,Qn)return;if(ee==="wait")i.players.some(t=>t.id===Nt.id&&t.name==="Pilot"&&Q.name!=="Pilot")&&(ce="That name isn\u2019t allowed, so you\u2019re Pilot for now."),_t("room");else if(ee==="room"){let t=He[Fe]&&He[Fe].label,e=At(".list").scrollTop;_t("room"),Fe=Math.max(0,He.findIndex(n=>n.label===t)),Wn(),At(".list").scrollTop=e}}}function kf(){yt.lock(!1),At("#hud").hidden=!0,ti=!1,Nt.send({t:"back"}),jo("Docking",()=>{Nt.room&&Nt.room.track!==gt.id&&Mn.find(Nt.room.track)&&(Q.track=Nt.room.track,Is(Q.track)),os(),$t.play("menu"),Nt.live||Nt.close(),_t(Nt.live&&Nt.room?"room":"online")})}function Uh(i){let t=new URLSearchParams(String(i).replace(/^[^?]*\??/,"")),e=t.get("c"),n=t.get("l"),s=Af(t.get("tv"));if(Nt.close(),ce="",s){Fh(s);return}if(n){Qf(n);return}/^\d{6}$/.test(e||"")?Pr(e):_t(Q.terms?"online":"terms")}function kb(){if(pe.me?(Q.name=pe.me.name,pe.ship&&!Cs.get("flown",0)&&(Cs.set("flown",1),Q.team=4,on&&!tt&&!Qn&&os())):Q.team===4&&(Q.team=0,on&&!tt&&!Qn&&os()),Vn(),["account","home"].includes(ee)){let i=Fe;_t(ee),Fe=Math.min(i,He.length-1),Wn()}ee==="setup"&&on&&Q.team===4&&os(),Nt.room&&ee==="room"&&Ih()}async function Qf(i){let t=String(i).toUpperCase().replace(/[^A-Z0-9]/g,"");ce="Signing in",_t("account");try{let e=await pe.call("link/look",{code:t});_0=t,$f=e,_t("confirm")}catch(e){ce=e.message,_t("account")}}var _0="",$f=null;async function Tr(i,t="account"){if(!is){location.href={build:"/admin#build/new",tracks:"/admin#tracks",admin:"/admin"}[i]||"/account#"+i;return}ce="Opening the website",_t(t);try{let{code:e}=await pe.call("link",{});ce="",yt.open(`${Rn}/account#l=${e}&t=${i}`)}catch(e){ce=e.message}_t(t)}async function Qm(i){let t=At("#au").value.trim(),e=At("#ap").value,n=At("#an"),s=i?At("#ae").value.trim():"";if(!t||!e||i&&!s){n.textContent="Fill in every box.";return}if(i&&!At("#ak").checked){n.textContent="Tick the box to agree first.";return}n.textContent=i?"Creating your account":"Signing in";try{let r=pe.took(await pe.call(i?"signup":"login",{username:t,password:e,...i?{email:s,name:Q.name,agree:!0}:{}}));ce="",i&&(ce="You\u2019re in. Check your email for a link to confirm your address."),_t("account"),pe.flush()}catch(r){At("#an")&&(At("#an").textContent=r.message)}}var Yf="",td="",Wt=new Eh(Ub);function Fh(i){Yf=i,td="",Re.stop(),Nt.close(),yt.ask(),Wt.join(i,sr()),_t("tvwait")}function Er(i="home"){Wt.leave(),Wt.reset(),Lh(!1),_t(i)}function Lh(i){let t=At("#rm");t.hidden!==!i&&(t.hidden=!i,yt.lock(i),yt.touch.l=yt.touch.r=!1,document.body.classList.toggle("remote",i),i&&(t.querySelector(".rn").textContent=Q.name,Zo()))}function Zo(){let i=At("#rm"),t=Wt.pos,e=Wt.st&&Wt.st.players.find(r=>r.id===Wt.id);i.style.setProperty("--ink2",e?e.ink:"#ff5a2a"),i.querySelector(".rp").innerHTML=t?`${+t.v}<i>/${+t.n}</i>`:"",i.querySelector(".rl").textContent=t?`Lap ${+t.lap} of ${+t.laps}`:"Watch the TV";let n=i.querySelector(".ru");n.textContent=Wt.item||"Item",n.classList.toggle("has",!!Wt.item),i.querySelector(".rx").textContent=Wt.note;let s=Q.steer===1;i.querySelector(".ra.l").textContent=s?"Left":"Left airbrake",i.querySelector(".ra.r").textContent=s?"Right":"Right airbrake"}function Ub(i,t){if(i==="buzz"){yt.buzz(t);return}if(i==="item"||i==="pos"){Zo();return}if(i==="res"){let a=Wt.last;pe.me&&pe.result({track:a.track,cls:a.cls,mode:"race",pos:a.pos,n:a.n,ms:a.ms,best:a.best,tds:a.tds,wrecks:a.wrecks}).then(o=>{o&&Wt.last===a&&(a.saved=1,ee==="tvdone"&&_t("tvdone"))});return}if(i==="end"){td=Wt.why,Lh(!1),_t("tvhelp");return}if(i==="note"){if(Zo(),ee&&ee.startsWith("tv")&&ee!=="tvhelp"){let a=At(".scr .note");a&&(a.textContent=Wt.note)}return}if(!Wt.st)return;let e=Wt.st,n=He[Fe]&&He[Fe].label;if(e.s==="race"){Lh(!0),Zo(),e.paused?ee!=="tvmenu"&&_t("tvmenu"):ee&&(ee!=="tvmenu"||Wt.wasPaused||t!=="race")&&_t(null),Wt.wasPaused=e.paused;return}Lh(!1);let s=e.s==="results"?"tvdone":"tvlobby",r=ee===s;if(!(["tvname","edit","settings"].includes(ee)&&r)&&(_t(s),r)){let a=He.findIndex(o=>o.label===n);a>=0&&(Fe=a,Wn())}}var b0={account:()=>{let i=pe.me,t=()=>{ce="",_t("home")};if(!i)return{shade:1,html:`<div class="scr"><div><h2>Account</h2><p class="lead" style="margin-top:12px;max-width:34em">Optional and free. Build your own pilot and ship, keep your stats, and set track records.</p><p class="note bad">${le(ce)}</p></div><div class="menu">ROWS</div></div>`,rows:is?[{label:"Create an account",act:()=>_t("signup")},{label:"Sign in",act:()=>_t("signin")},{label:"Use a code from the website",act:()=>Ar("Sign-in code","",9,s=>{s&&setTimeout(()=>Qf(s),0)},"account","On the website, open your account, then Settings, then \u201CGet a code\u201D.")},{label:"Back",act:t}]:[{label:"Create an account",act:()=>{location.href="/account#new"}},{label:"Sign in",act:()=>{location.href="/account"}},{label:"Back",act:t}],back:t};let e=i.stats,n=hh(e.xp);return{shade:1,html:`<div class="scr"><div class="split"><div class="list">ROWS</div><div class="me"><div class="top">${Ro(i.pilot,96,i.name)}<div><h2>${le(i.name)}</h2><p>Level ${n.level}</p><u><i style="width:${(e.xp-n.from)/(n.to-n.from)*100}%"></i></u></div></div><div class="six">${[[e.races,"Races"],[e.wins,"Wins"],[e.tds,"Takedowns"],[Math.round(e.dist/1e3),"km flown"],[e.podiums,"Podiums"],[e.records,"Records"]].map(([s,r])=>`<p><b>${(+s).toLocaleString("en-GB")}</b>${r}</p>`).join("")}</div><p class="note bad">${le(ce)}</p></div></div></div>`,rows:[{label:"Build your ship",act:()=>Tr("ship")},{label:"Build your pilot",act:()=>Tr("pilot")},{label:"All stats and laps",act:()=>Tr("stats")},{label:"Sign out",act:async()=>{ce="",await pe.out(),_t("account")}},{label:"Delete account",act:()=>Tr("delete")},{label:"Back",act:t}],back:t}},confirm:()=>({shade:1,html:`<div class="scr"><div><h2>Sign in as ${le($f.name)}?</h2><p class="lead" style="margin-top:12px">Username ${le($f.username)}. Only continue if this is your own account.</p></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Yes, sign in",cls:"go",act:async()=>{try{pe.took(await pe.call("link/use",{code:_0})),ce=""}catch(i){ce=i.message}_t("account")}},{label:"No",act:()=>{ce="",_t("account")}}],back:()=>_t("account")}),signin:()=>({shade:1,html:'<div class="scr"><h2>Sign in</h2><div class="duo"><label>Username<input id="au" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="16"></label><label>Password<input id="ap" type="password" autocomplete="current-password" maxlength="100"></label></div><p class="note bad" id="an" role="alert"></p><div class="menu flat">ROWS</div></div>',rows:[{label:"Sign in",cls:"go",act:()=>Qm(!1)},{label:"Forgotten it?",act:()=>yt.open(Rn+"/account#forgot")},{label:"Back",act:()=>_t("account")}],back:()=>_t("account")}),signup:()=>({shade:1,html:'<div class="scr"><h2>Join Perigee</h2><div class="duo tri"><label>Username<input id="au" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="16"></label><label>Email<input id="ae" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" maxlength="254"></label><label>Password, 8 or more<input id="ap" type="password" autocomplete="new-password" maxlength="100"></label></div><label class="agree"><input id="ak" type="checkbox"><span>I\u2019m 13 or over and I agree to the terms and privacy policy.</span></label><p class="note bad" id="an" role="alert">Everyone can see your username, so don\u2019t use your real name. Your email stays private and is only for resetting your password.</p><div class="menu flat">ROWS</div></div>',rows:[{label:"Create account",cls:"go",act:()=>Qm(!0)},{label:"Read the terms",act:()=>yt.open(Rn+"/terms")},{label:"Back",act:()=>_t("account")}],back:()=>_t("account")}),staff:()=>({shade:1,html:`<div class="scr"><div><h2>${pe.me&&pe.me.role>1?"Admin":"Track builder"}</h2><p class="lead" style="margin-top:10px">These open in your browser. Tracks you publish are here when you come back.</p><p class="note bad">${le(ce)}</p></div><div class="menu">ROWS</div></div>`,rows:[{label:"Build a new track",act:()=>Tr("build","staff")},{label:"Edit tracks",act:()=>Tr("tracks","staff")},...pe.me&&pe.me.role>1?[{label:"Users, reports and rooms",act:()=>Tr("admin","staff")}]:[],{label:"Back",act:()=>{ce="",_t("home")}}],back:()=>{ce="",_t("home")}}),update:()=>({shade:1,html:`<div class="scr"><div><h2>Update ready</h2><p class="lead" style="margin-top:12px">Perigee ${le(Hi.name)}</p><ul class="news">${(Hi.notes||[]).slice(0,4).map(i=>`<li>${le(i)}</li>`).join("")}</ul><p class="note">It downloads in your browser. Open it when it\u2019s finished and tap Update. Your settings and account stay as they are.</p></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Update now",cls:"go",act:()=>yt.open(Rn+"/Perigee.apk?v="+(+Hi.code||0))},{label:"Later",act:()=>_t("home")}],back:()=>_t("home")}),home:()=>({html:`<div class="scr home${Hi?" tight":""}"><div><h1>Perigee</h1><p class="sub">Anti-gravity racing, a long way up.</p></div><div class="menu">ROWS</div>${pe.me&&pe.me.role?`<button class="row adm" data-i="${Hi?6:5}">${pe.me.role>1?"Admin":"Track builder"}</button>`:""}</div>`,rows:[...Hi?[{label:"Update to version "+le(Hi.name),act:()=>_t("update")}]:[],{label:"Race",act:()=>{Q.mode=0,_t("setup")}},{label:"Online",act:()=>{ce="",_t(Q.terms?"online":"terms")}},{label:"Time trial",act:()=>{Q.mode=1,_t("setup")}},{label:pe.me?"Account: "+le(pe.me.name):"Account",act:()=>{ce="",_t("account")}},{label:"Settings",act:()=>{Ch="home",_t("settings")}},...pe.me&&pe.me.role?[{label:"Admin",ext:1,act:()=>{ce="",_t("staff")}}]:[]],back:()=>{is&&yt.quit()}}),setup:()=>({html:`<div class="scr setup"><h2>${Q.mode?"Time trial":"Race"}</h2><div class="menu">ROWS</div><p class="note"></p></div><svg class="outline" viewBox="0 0 220 220"><path fill="none" stroke="#f5f1e8" stroke-width="7" stroke-linejoin="round" d="${Kf()}"/></svg><div class="stats"></div>`,rows:[{label:"Track",val:()=>Dh().name,chg:i=>{Q.track=Mn.step(Q.track,i),Ir=.45}},{label:"Class",val:()=>zn[Q.cls].name,chg:i=>{Q.cls=da[(da.indexOf(Q.cls)+i+4)%4]}},Ea,...Q.track==="draft"&&!Q.mode?[{label:"Rivals",val:()=>as?as+" computer"+(as>1?"s":""):"None",chg:i=>{as=(as+i+8)%8}}]:[],{label:"Start",cls:"go wide",act:()=>{Vn(),qo()}}],upd:()=>{let i=Zf(),t=Dh(),e=Cs.get("best."+t.id+"."+zn[Q.cls].id,0);At(".note").textContent=t.id==="draft"&&!Q.mode?as?`A ${t.laps}-lap race against ${as===1?"one computer ship":as+" computer ships"}.`:"The track is all yours, for as long as you like.":[t.place+". ",zn[Q.cls].note+" ",i.from+". ",t.place+". "+(gt.id===t.id?(gt.track.length/1e3).toFixed(1)+" km, "+(Q.mode?3:t.laps)+" laps. ":"")][Math.min(3,Fe)]+(e?"Your best lap: "+wn(e):""),At(".stats").innerHTML=`<p class="x">${i.name}</p>`+[["Top speed","speed"],["Thrust","accel"],["Handling","handling"],["Shield","shield"]].map(([n,s])=>`<div>${n}<u><i style="width:${i[s]*100}%"></i></u></div>`).join("")},back:()=>_t("home")}),online:()=>({shade:1,html:`<div class="scr"><h2>Online</h2><div class="split room"><div class="list">ROWS</div><div class="races"><p class="hd">Races to join</p><div id="rl"></div><p class="note bad">${le(ce)}</p></div></div></div>`,rows:[{label:"Quick race",cls:"go",act:Lb},{label:"Host a race",act:()=>{ce="",_t("host")}},{label:"Enter a room code",act:()=>{ri="",_t("join")}},{label:"Play on a TV",act:()=>{ce="",_t("tvhelp")}},Vo,Ea,{label:"Back",act:()=>_t("home")}],live:()=>{ci-Wf>3.5&&(Wf=ci,Ib())},back:()=>_t("home")}),tvhelp:()=>({shade:1,html:`<div class="scr"><div><h2>Play on a TV</h2><ol class="news"><li>On the TV\u2019s web browser, or a laptop plugged into it, open <b>${Rn.replace(/^https?:\/\//,"")}/tv</b></li><li>Scan the square on the TV, or enter its code.</li><li>Up to four phones can join. Tilt to steer, and watch the TV.</li></ol><p class="note bad">${le(td)}</p></div><div class="menu flat">ROWS</div></div>`,rows:[...Rf()?[{label:"Scan the TV",cls:"go",act:async()=>{let i=await Lm();i&&Fh(i)}}]:[],{label:"Enter the code",cls:Rf()?"":"go",act:()=>Ar("TV code","",6,i=>{let t=i.toUpperCase().replace(/[^A-Z0-9]/g,"");t&&Fh(t)},"tvhelp","Five letters and numbers, shown on the TV.")},{label:"Back",act:()=>_t("online")}],back:()=>_t("online")}),tvwait:()=>({shade:1,html:`<div class="scr"><div><h2>Joining the TV</h2><p class="lead" style="margin-top:12px">Code ${le(Yf)}</p><p class="note"></p></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Cancel",act:()=>Er("tvhelp")}],back:()=>Er("tvhelp")}),tvlobby:()=>{let i=Wt.st,t=Wt.lead,e=i.players.find(s=>s.id===i.lead),n=(s,r,a)=>({label:s,val:()=>a,chg:o=>Wt.do(r,o)});return{shade:1,html:`<div class="scr"><div class="split room"><div class="list">ROWS</div><div class="side"><p class="hd">On the TV</p><p class="code">${le(Yf)}</p><div class="ppl">${i.players.map(s=>`<p class="who tvp" style="border-left:8px solid ${/^#[0-9a-f]{6}$/i.test(s.ink)?s.ink:"#fff"}"><b>${le(s.name)}</b><span>${s.id===Wt.id?"You":""}</span></p>`).join("")}</div><p class="note">${le(Wt.note)}</p><p class="note">${t?i.players.length<4?"Others can still join with the code on the TV.":"":`${le(e?e.name:"Someone")} picks the race and starts it. Watch the TV.`}</p></div></div></div>`,rows:[...t?[{label:"Start race",cls:"go",act:()=>Wt.do("start")},n("Track","track",i.track),n("Class","cls",i.cls),n("Steering help","help",i.help),n("Rivals","riv",i.rivals?i.rivals+" computers":"None")]:[],{...Ea,chg:s=>{Ea.chg(s),Wt.tell(sr())}},{...Vo,chg:()=>{Vo.chg(),Wt.tell(sr())},act:()=>Ar("Pilot name",Q.name,14,s=>{kh(s),Wt.tell(sr())},"tvlobby")},{label:"Phone steering",val:()=>["Tilt","Touch"][Q.steer],chg:Ta("steer",2)},{label:"Leave the TV",act:()=>Er("online")}],back:()=>Er("online")}},tvmenu:()=>{let i=Wt.st,t=i.paused,e=()=>{t&&Wt.lead?Wt.do("pause"):t||_t(null)};return{shade:1,html:`<div class="scr"><div><h2>${t?"Paused":"Still racing"}</h2><p class="note">${le(t&&!Wt.lead?"Waiting for the host to carry on.":Wt.note)}</p></div><div class="menu">ROWS</div></div>`,rows:[...t&&!Wt.lead?[]:[{label:"Resume",act:e}],{label:"Set tilt centre here",act:()=>{yt.calibrate(),Vn(),e()}},{label:"Phone steering",val:()=>["Tilt","Touch"][Q.steer],chg:n=>{Ta("steer",2)(n),Zo()}},...Wt.lead?[{label:"End the race",act:()=>{t&&Wt.do("pause"),Wt.do("lobby")}}]:[],{label:"Leave the TV",act:()=>Er("online")}],back:e}},tvdone:()=>{let i=Wt.last,t=Wt.st.players.find(e=>e.id===Wt.st.lead);return{shade:1,html:`<div class="scr"><div><h2>${i?i.ms?Ca[i.pos]:"Out of time":"Finished"}</h2><p class="lead" style="margin-top:12px">${i?`Best lap ${wn(i.best/1e3)}. ${+i.tds} takedown${i.tds===1?"":"s"}.${i.saved?" Saved to your account.":""}`:""}</p><p class="note">${Wt.lead?le(Wt.note):`Waiting for ${le(t?t.name:"the host")}.`}</p></div><div class="menu">ROWS</div></div>`,rows:[...Wt.lead?[{label:"Race again",act:()=>Wt.do("again")},{label:"Change the race",act:()=>Wt.do("lobby")}]:[],{label:"Leave the TV",act:()=>Er("online")}],back:()=>Er("online")}},host:()=>({shade:1,html:'<div class="scr"><h2>Host a race</h2><div class="split"><div class="list">ROWS</div><p class="lead" id="hn"></p></div></div>',rows:[{label:"Open the room",cls:"go",act:()=>Pr("",!!Q.pub,Q.title)},{label:"Room name",val:()=>Q.title||Q.name+"\u2019s race",chg:()=>{Q.title=Eb()},act:()=>Ar("Room name",Q.title,24,i=>{Q.title=i},"host","Leave it empty to use your own name.")},{label:"Who can join",val:()=>Q.pub?"Anyone":"Invite only",chg:()=>{Q.pub=Q.pub?0:1}},{label:"Back",act:()=>_t("online")}],upd:()=>{At("#hn").textContent=Q.pub?"Shows in the list of races for everyone to join. Voice chat is off.":"Only people with the invite or room code can join. Voice chat is available."},back:()=>_t("online")}),edit:()=>({shade:1,html:`<div class="scr"><div class="edit"><label for="ed">${le(rs.title)}</label><input id="ed" maxlength="${rs.max}" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" value="${le(rs.value)}"><p class="note">${le(rs.hint||"")}</p></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Save",cls:"go",act:()=>{let i=At("#ed").value.replace(/[^\p{L}\p{N} '_.!\-]/gu,"").replace(/\s+/g," ").trim().slice(0,rs.max);rs.done(i),Vn(),_t(Ho(rs.from))}},{label:"Cancel",act:()=>_t(Ho(rs.from))}],back:()=>_t(Ho(rs.from))}),terms:()=>({shade:1,html:'<div class="scr"><h2>Before you race online</h2><p class="lead">Keep names and voice chat friendly. No abuse, hate, sexual content or cheating. You can block or report anyone from the room, and people who break the rules can be banned. You need to be 13 or over.</p><div class="menu flat">ROWS</div></div>',rows:[{label:"Agree and continue",cls:"go",act:()=>{Q.terms=1,Vn();let i=Xf;Xf="",i?Pr(i):_t("online")}},{label:"Read the full terms",act:()=>yt.open(Rn+"/terms")},{label:"Back",act:()=>_t("home")}],back:()=>_t("home")}),player:()=>{let i=(Nt.room?Nt.room.players:[]).find(e=>e.id===Nf)||{id:0,name:"Player",u:""},t=Lr(i.u);return{shade:1,html:`<div class="scr"><h2>${le(jm(i))}</h2><p class="note">${le(ce)}</p><div class="menu">ROWS</div></div>`,rows:[...i.voice?[{label:Re.muted.has(i.id)?"Unmute voice":"Mute voice",act:()=>{Re.muted.has(i.id)?Re.muted.delete(i.id):Re.muted.add(i.id),_t("player")}}]:[],{label:t?"Unblock player":"Block player",act:()=>{Q.blocked=t?Q.blocked.filter(e=>e!==i.u):[...Q.blocked,i.u].slice(-200),Vn(),ce=t?"Unblocked.":"Blocked. Their name is hidden, you won\u2019t hear them, and rooms they host won\u2019t show in your list.",qf(),_t("player")}},{label:"Report player",act:()=>{ce="",_t("report")}},{label:"Back",act:()=>{ce="",_t(Ho("room"))}}],back:()=>{ce="",_t(Ho("room"))}}},report:()=>{let i=t=>()=>{Nt.send({t:"report",id:Nf,why:t}),ce="Reported. Thank you. You can block them too.",_t("player")};return{shade:1,html:'<div class="scr"><h2>What\u2019s wrong?</h2><div class="menu">ROWS</div></div>',rows:[{label:"Offensive name",act:i("name")},{label:"Abusive voice chat",act:i("voice")},{label:"Offensive room name",act:i("room")},{label:"Cheating",act:i("cheat")},{label:"Cancel",act:()=>_t("player")}],back:()=>_t("player")}},join:()=>({shade:1,cols:5,html:'<div class="scr"><h2>Room code</h2><p class="code" aria-live="polite"></p><div class="pad10">ROWS</div></div>',rows:[..."1234567890"].map(i=>({label:i,cls:"key",act:()=>{ri.length<6&&(ri+=i),ri.length===6&&Pr(ri)}})).concat([{label:"Delete",cls:"key w2",act:()=>{ri=ri.slice(0,-1)}},{label:"Back",cls:"key w2",act:()=>_t("online")}]),upd:()=>{At(".code").textContent=(ri+"\u2013\u2013\u2013\u2013\u2013\u2013").slice(0,6).replace(/(...)/,"$1 ")},back:()=>{ri?(ri=ri.slice(0,-1),Wn()):_t("online")}}),wait:()=>({shade:1,html:`<div class="scr"><h2>Connecting</h2><p class="lead">${ri?"Joining room "+le(ri):"Opening a room"}</p><div class="menu flat">ROWS</div></div>`,rows:[{label:"Cancel",act:()=>{Nt.close(),_t("online")}}],back:()=>{Nt.close(),_t("online")}}),room:()=>{let i=Nt.room,t=i.host===Nt.id,e=i.phase!=="lobby",n=o=>l=>{let c={t:"room",track:i.track,cls:i.cls,fill:i.fill};c[o]=o==="fill"?1-c[o]:o==="track"?Mn.step(i.track,l):(c[o]+l+3)%3,Nt.send(c)},s=[...t?[{label:"Start race",cls:"go",act:()=>Nt.send({t:"go"})},{label:"Track",val:()=>i.tname,chg:n("track")},{label:"Class",val:()=>zn[i.cls].name,chg:n("cls")},{label:"Computer rivals",val:()=>i.fill?"Fill the grid":"None",chg:n("fill")}]:[],{...Ea,chg:o=>{Ea.chg(o),Ih()}},...i.pub?[]:[{label:"Voice chat",val:()=>Re.on?"On":"Off",chg:async()=>{Re.on?Re.stop():await Re.start(),ee==="room"&&Wn()}}],{...Vo,chg:()=>{Vo.chg(),Ih()},act:()=>Ar("Pilot name",Q.name,14,o=>{kh(o),Ih()},"room")},...t?[{label:"Room name",act:()=>Ar("Room name",Q.title||i.title,24,o=>{Q.title=o,Nt.send({t:"room",track:i.track,cls:i.cls,fill:i.fill,title:o})},"room")}]:[],{label:"Invite friends",act:Db},{label:"Leave room",act:()=>{Re.stop(),Nt.close(),ce="",_t("online")}}],r=s.length,a=i.players.map(o=>({label:o.name,ext:1,act:()=>{o.id!==Nt.id&&(Nf=o.id,ce="",_t("player"))}}));return{shade:1,html:`<div class="scr"><div class="split room"><div class="list">ROWS</div><div class="side"><p class="hd">${le(Lr((i.players.find(o=>o.id===i.host)||{}).u)?"Room":i.title)}</p><p class="code">${le(i.code.replace(/(...)/,"$1 "))}</p><div class="ppl">${i.players.map((o,l)=>`<button class="row who${o.id===Nt.id?" me":""}" data-i="${r+l}"><b>${x0(o)}${le(jm(o))}</b><span>${o.voice?'<svg class="mic" viewBox="0 0 24 24" aria-label="Voice on"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V22h2v-3.1A7 7 0 0 0 19 12z"/></svg>':""}${o.racing?"Racing":o.id===i.host?"Host":o.ship?"Own ship":ni[o.team]?ni[o.team].name:""}</span></button>`).join("")}</div><p class="note bad">${le(ce)}</p><p class="note" id="rn">${e?"A race is still running. The next one can start when everyone has finished.":t?i.players.length<2?i.pub?"Your race is in the public list. Wait for others, or start now against the computer.":"Private room. Send the invite. Tap a player to mute, block or report.":"":`${le(i.tname)}, ${zn[i.cls].name} class. Waiting for the host to start.`}</p></div></div></div>`,rows:[...s,...a],live:()=>{let o=Nt.room;if(o&&o.auto&&o.phase==="lobby"){let l="Starts by itself in "+Math.max(0,Math.ceil((o.auto-Nt.now())/1e3))+" seconds";At("#rn").textContent!==l&&(At("#rn").textContent=l)}},back:()=>{Re.stop(),Nt.close(),ce="",_t("online")}}},settings:()=>({shade:1,html:'<div class="scr"><h2>Settings</h2><div class="split"><div class="list">ROWS</div><div><p style="margin-bottom:10px">Tilt right now</p><div class="live"><i></i></div><p id="padn" class="sub" style="margin-top:18px"></p></div></div></div>',rows:[{label:"Phone steering",val:()=>["Tilt","Touch"][Q.steer],chg:Ta("steer",2)},{label:"Tilt response",val:()=>["Gentle","Normal","Quick","Twitchy"][Q.sens],chg:Ta("sens",4)},{label:"Tilt centre",val:()=>Math.abs(Q.zero)<.01?"Level":Math.round(Q.zero*57)+"\xB0 offset",chg:()=>{Q.zero=0},act:()=>yt.calibrate(),tip:"Hold the phone how you like to play, then tap here."},{label:"Steering assist",val:()=>["Off","Light","Strong"][Q.assist],chg:Ta("assist",3)},{label:"Controller auto-thrust",val:()=>Q.auto?"On":"Off",chg:Jm("auto")},{label:"Camera",val:()=>["Close","Far","Nose"][Q.view],chg:Ta("view",3)},{label:"Music",val:()=>Q.music||"Off",chg:i=>{Q.music=Le(Q.music+i,0,10),$t.setVol(Q)}},{label:"Effects",val:()=>Q.fx||"Off",chg:i=>{Q.fx=Le(Q.fx+i,0,10),$t.setVol(Q)}},{label:"Takedown replays",val:()=>Q.replay?"On":"Off",chg:Jm("replay")},{label:"Vibration",val:()=>Q.buzz?"On":"Off",chg:i=>{Q.buzz=!Q.buzz,yt.buzz(60)}},{label:"Graphics",val:()=>["Fast","Full"][Q.gfx],chg:i=>{Q.gfx=1-Q.gfx,Rr=1,xn.dispose(),xn=new Sr(ls,Q.gfx),xn.out.uniforms.bg.value=gt.th.bloom||1,Ps()}},{label:"Controls guide",act:()=>_t("controls")},{label:"Done",cls:"go",act:()=>t0()}],live:()=>{At(".live i").style.left=Le(50+(yt.rawTilt-Q.zero)/.9*50,0,100)+"%";let i=(yt.pad?"Controller connected: "+yt.pad.replace(/\(.*/,""):"No controller connected. Pair it in Android\u2019s Bluetooth settings, or plug it in by USB.")+(yt.hasTilt?"":" No tilt sensor found yet.");At("#padn").textContent!==i&&(At("#padn").textContent=i)},back:()=>t0()}),controls:()=>({shade:1,html:'<div class="scr"><h2>Controls</h2><div class="split" style="grid-template-columns:1fr 1fr"><div class="keys"><h3>Phone</h3><b>Tilt</b><span>Steer, like a wheel</span><b>Lower corners</b><span>Left and right airbrakes. Hold both to brake</span><b>Round button</b><span>Use the item you picked up</span><b>Green cross</b><span>Turn it into energy instead</span><b>In a jump</b><span>Hold a corner to barrel roll for a boost</span><b>Thrust</b><span>Automatic</span></div><div class="keys"><h3>Xbox controller</h3><b>Left stick</b><span>Steer</span><b>RT or A</b><span>Thrust</span><b>LB, RB</b><span>Airbrakes. In a jump, barrel roll for a boost</span><b>LT</b><span>Brake</span><b>X</b><span>Use item</span><b>B</b><span>Absorb it as energy</span><b>Y</b><span>Change camera</span><b>Menu</b><span>Pause</span></div></div><div class="menu">ROWS</div></div>',rows:[{label:"Back",cls:"go",act:()=>_t("settings")}],back:()=>_t("settings")}),pause:()=>({shade:1,html:`<div class="scr"><h2>${Ia?"Still racing":"Paused"}</h2><div class="menu">ROWS</div></div>`,rows:Ia?[{label:"Resume",act:Go},{label:"Set tilt centre here",act:()=>{yt.calibrate(),Vn(),Go()}},{label:"Settings",act:()=>{Ch="pause",_t("settings")}},{label:"Leave race",act:kf}]:[{label:"Resume",act:Go},{label:"Set tilt centre here",act:()=>{yt.calibrate(),Vn(),Go()}},{label:"Restart",act:()=>qo()},{label:"Settings",act:()=>{Ch="pause",_t("settings")}},{label:"Leave race",act:Xo}],back:Go}),results:()=>{let i=tt.results(),t=tt.me;if(Ia){let e=()=>`<tr><th></th><th>${le(gt.def.name)}</th><th>Time</th><th>Best lap</th><th>Takedowns</th></tr>`+tt.results().map((s,r)=>`<tr${s.ship.me?' class="me"':""}><td>${r+1}</td><td>${Rb(s.ship)}${le(s.ship.me?Q.name:s.ship.name)}</td><td>${s.ship.finish?wn(s.time):s.ship.out?"Out of time":"Racing"}</td><td>${wn(s.best)}</td><td>${s.ship.tds||""}</td></tr>`).join(""),n=0;return{shade:1,html:`<div class="scr"><div class="split"><div><table class="tbl">${e()}</table></div><div style="display:flex;flex-direction:column;justify-content:space-between"><div><h2 id="rk">${Ca[t.rank]}</h2><p class="sub">${t.out?"The race closed 60 seconds after the winner.":mt.newBest?"New best lap: "+wn(mt.best):""}</p><p class="sub" id="news">${le(As)}</p></div><div class="menu">ROWS</div></div></div></div>`,rows:[{label:Nt.live?"Back to room":"Done",act:kf},{label:"Main menu",act:Xo}],back:kf,live:()=>{ci-n>.5&&tt&&(n=ci,At(".tbl").innerHTML=e(),At("#rk").textContent=Ca[tt.me.rank])}}}return{shade:1,html:`<div class="scr"><div class="split"><div><table class="tbl"><tr><th></th><th>${le(gt.def.name)}</th><th>Time</th><th>Best lap</th>${tt.trial?"":"<th>Takedowns</th>"}</tr>${tt.trial?t.laps.map((e,n)=>`<tr${e===Math.min(...t.laps)?' class="me"':""}><td>${n+1}</td><td>Lap</td><td>${wn(e)}</td><td></td></tr>`).join(""):i.map((e,n)=>`<tr${e.ship.me?' class="me"':""}><td>${n+1}</td><td>${le(e.ship.me?Q.name:e.ship.name)}</td><td>${wn(e.time)}</td><td>${wn(e.best)}</td><td>${e.ship.tds||""}</td></tr>`).join("")}</table></div><div style="display:flex;flex-direction:column;justify-content:space-between"><div><h2>${tt.trial?wn(t.finish):Ca[t.rank]}</h2><p class="sub">${mt.newBest?"New best lap: "+wn(mt.best):"Your best lap: "+wn(mt.best)}</p><p class="sub" id="news">${le(As)}</p></div><div class="menu">ROWS</div></div></div></div>`,rows:[{label:"Race again",act:()=>qo()},{label:"Next track",act:()=>{Q.track=Mn.step(Q.track,1),Vn(),qo()}},{label:"Menu",act:Xo}],back:Xo}}};function t0(){Vn(),tt&&(tt.assist=[0,.45,.8][Q.assist]),_t(Ch)}var Sn=null,Ir=0;function _t(i){i==="home"&&Hi&&!Vm&&(Vm=!0,i="update"),i==="online"&&Hi&&14<Hi.min&&(ce="",i="update"),ee=i,i==="online"&&(Wf=-99);let t=At("#ui");if(!i){t.innerHTML="",t.className="",t.hidden=!0,Sn=null,He=[];return}Sn=b0[i](),He=Sn.rows,Fe=i==="setup"?He.length-1:0,t.hidden=!1,t.className=Sn.shade?"shade":"",t.innerHTML=Sn.html.replace("ROWS",()=>He.filter(e=>!e.ext).map((e,n)=>e.val?Tb(e,n):`<button class="row ${e.cls||""}" data-i="${n}">${e.label}</button>`).join("")),Wn()}function Wn(i){document.querySelectorAll("#ui .row").forEach((t,e)=>{t.classList.toggle("on",e===Fe);let n=He[e];n.val&&(t.querySelector("b").textContent=n.val()),i&&e===Fe&&t.scrollIntoView({block:"nearest"})}),Sn&&Sn.upd&&Sn.upd()}var Oh=i=>{let t=He[Fe];t&&t.chg&&(t.chg(i),$t.sfx("move"),Vn(),ee&&Wn())},ed=()=>{let i=He[Fe];if(i)if($t.sfx("ok"),i.act){let t=ee;i.act(),ee&&(i.val||ee===t&&Sn.cols)&&Wn()}else i.chg&&Oh(1)};At("#ui").addEventListener("click",i=>{let t=i.target.closest(".row");if(!t)return;yt.mode==="pad"&&(yt.mode="tilt"),Fe=+t.dataset.i;let e=i.target.closest("s");Wn(),e&&He[Fe].chg?Oh(+e.dataset.d):ed()});function e0(){let i=yt.nav,t=yt.hit;if(Sn){if(Sn.cols){let e=(i.right?1:0)-(i.left?1:0)+(i.down?Sn.cols:0)-(i.up?Sn.cols:0);e&&(Fe=Le(Fe+e,0,He.length-1),$t.sfx("move"),Wn())}else(i.up||i.down)&&(Fe=(Fe+(i.down?1:-1)+He.length)%He.length,$t.sfx("move"),Wn(!0));i.left&&Oh(-1),i.right&&Oh(1),t.a||t.menu&&ee!=="pause"&&ee!=="home"?(yt.hit={},ed()):(t.b||t.back||t.menu&&ee==="pause")&&(yt.hit={},$t.sfx("back"),Sn.back&&Sn.back())}}function La(){if(!(!tt||ti||tt.me.finish||tt.me.out||Qn)){if(Ia){ee||(At("#hud").hidden=!0,_t("pause"));return}ti=!0,At("#hud").hidden=!0,$t.engine(!1,0,0,0,0),_t("pause")}}function Go(){ti=!1,At("#hud").hidden=!1,_t(null),ai.n=0}function Xo(){Re.stop(),Nt.close(),yt.lock(!1),At("#hud").hidden=!0,ti=!1,jo("Docking",()=>{gt.id!==Q.track&&Is(Q.track),os(),$t.play("menu"),_t("home")})}function qo(){jo(Dh().name,()=>{gt.id!==Q.track&&(Is(Q.track),Nh=null),Jf()})}function jo(i,t){Qn=!0;let e=At("#veil");e.querySelector("span").textContent=i,e.className="",At("#ui").hidden=!0,setTimeout(()=>{t(),Ko(),requestAnimationFrame(()=>{e.className="off",Qn=!1,Da=performance.now(),ai.n=0})},380)}for(let[i,t]of[["#zl","l"],["#zr","r"]]){let e=At(i),n=()=>{yt.touch[t]=!1,e.classList.remove("on")};e.addEventListener("pointerdown",s=>{yt.mode="tilt";try{e.setPointerCapture(s.pointerId)}catch{}yt.touch[t]=!0,e.classList.add("on")});for(let s of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(s,n)}for(let[i,t]of[[".ra.l","l"],[".ra.r","r"]]){let e=At("#rm "+i),n=()=>{yt.touch[t]=!1,e.classList.remove("on")};e.addEventListener("pointerdown",s=>{yt.mode="tilt";try{e.setPointerCapture(s.pointerId)}catch{}yt.touch[t]=!0,e.classList.add("on")});for(let s of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(s,n)}At("#rm .ru").addEventListener("pointerdown",()=>{yt.touchHit.x=1});At("#rm .re").addEventListener("click",()=>{yt.touchHit.b=1});At("#rm .rc").addEventListener("click",()=>{yt.calibrate(),Vn()});At("#rm .rm").addEventListener("click",()=>{yt.touchHit.menu=1});At("#item").addEventListener("pointerdown",()=>{yt.touchHit.x=1});At("#absorb").addEventListener("pointerdown",()=>{yt.touchHit.b=1});At("#mic").addEventListener("pointerdown",v0);At("#pauseB").addEventListener("click",()=>{yt.mode=yt.mode==="pad"?"tilt":yt.mode,La()});addEventListener("keydown",i=>{ee==="join"&&/^\d$/.test(i.key)&&(He["1234567890".indexOf(i.key)].act(),ee==="join"&&Wn())});is?document.body.classList.add("app"):window.__tv||new Ma;At("#turn").addEventListener("click",async()=>{try{await document.documentElement.requestFullscreen({navigationUI:"hide"}),await screen.orientation.lock("landscape")}catch{At("#turn").style.display="none"}});addEventListener("contextmenu",i=>i.preventDefault());var M0=()=>{$t.start(),yt.ask()};addEventListener("pointerdown",M0);addEventListener("keydown",M0);document.addEventListener("visibilitychange",()=>{Re.hush(document.hidden),document.hidden?(La(),$t.hold(!0)):($t.hold(!1),Da=performance.now())});window.perigeePause=()=>{Re.hush(!0),La(),$t.hold(!0)};var n0=0;window.perigeeResume=()=>{pe.sync(),c0(),Mn.refresh().then(()=>{ee==="setup"&&Wn()}),clearTimeout(n0),n0=setTimeout(()=>{tt&&!tt.me.finish&&innerWidth>innerHeight&&yt.lock(!0)},1500),Re.hush(!1),$t.hold(!1),Da=performance.now()};addEventListener("resize",()=>Ps());var Da=0,ci=0,i0=9,s0=0,ai={n:0,t:0};function Fb(i){if(ti||Qn||!tt)return;if(ai.n++,ai.n<40){ai.t=0;return}if(ai.t+=i,ai.n<130)return;let t=ai.t/90;ai.n=39,ai.t=0,t>20.5&&Rr>.5?(Rr=Math.max(.5,Rr*(t>30?.72:.85)),Ps(),ai.n=0):t>24&&Q.gfx&&(Q.gfx=0,Rr=.8,xn.dispose(),xn=new Sr(ls,0),xn.out.uniforms.bg.value=gt.th.bloom||1,Ps(),Vn(),ai.n=0)}var Uf=!1,r0=0,a0=0;function w0(i){if((innerWidth!==r0||innerHeight!==a0)&&(r0=innerWidth,a0=innerHeight,Ps()),ci+=i,yt.poll(i),yt.pad&&!Uf&&!tt&&ci>1&&$t.sfx("pickup"),!yt.pad&&Uf&&yt.mode==="pad"&&(yt.mode="tilt",tt&&!ti&&La()),Uf=!!yt.pad,Object.keys(yt.hit).length&&$t.start(),Re.on&&(s0+=i)>.12){s0=0,Re.update(Pb);let t=Re.mic?"on":"off";Pn.mic!==t&&(Pn.mic=t,At("#mic").className=t)}if(Pn.mic!==void 0&&!Re.on&&(Pn.mic=void 0,At("#mic").className=""),document.getElementById("scan")){let t=yt.hit;(t.b||t.back)&&dispatchEvent(new Event("scanclose")),yt.hit={},yt.nav={}}if(Wt.driving){let t=yt.hit;if(!ee){t.x&&Wt.use++,t.b&&Wt.soak++,t.menu||t.back?(yt.hit={},Wt.lead?Wt.do("pause"):_t("tvmenu")):Wt.drive(yt.drive(),performance.now());let e=At("#rm .rs i"),n=50+Le(yt.drive().steer,-1,1)*50+"%";e.style.left!==n&&(e.style.left=n),(t.x||t.b||t.menu||t.back)&&(yt.hit={});return}Wt.drive({steer:0,abL:0,abR:0,thrust:0},performance.now()),e0();return}if(ee&&(e0(),Sn&&Sn.live&&Sn.live()),!tt&&!Qn&&(i0+=i)>.5){i0=0;let t=yt.link();t&&Uh(t)}if(Ir>0&&(Ir-=i)<=0&&(Ir=0,gt.id!==Q.track)){let t=Fe,e=ee;!tt&&e&&jo(Dh().name,()=>{Is(Q.track),os(),_t(e==="room"&&!Nt.live?"online":e==="wait"&&Nt.room?"room":e),Fe=Math.min(t,He.length-1),Wn()})}if(Je.on&&tt&&!ti&&!Qn)if(Object.keys(yt.hit).some(t=>t!=="up"&&t!=="down"))yt.hit={},Je.stop();else{Ko(i);return}if(tt&&!ti&&!Qn){if(Je.ease<1&&(Je.ease=Math.min(1,Je.ease+i*.9),i*=Je.ease),!ee){yt.hit.up&&Re.on&&v0();let t=yt.hit;(t.menu||t.back)&&La(),tt.me.out&&(t.x=t.b=0),t.x&&tt.use(tt.me),t.b&&tt.absorb(tt.me),(t.y||t.view)&&(Q.view=(Q.view+1)%3,Vn()),tt.state==="grid"&&Pn.mode!==yt.mode&&(Pn.mode=yt.mode,Ff())}if(!ti){let t=tt.online&&(Nt.live||Nt.trying),e=t?(Nt.now()-g0)/1e3:0;t&&tt.state==="grid"&&Math.abs(tt.count+e)>.1&&(tt.count=-e),t&&tt.state==="grid"&&e<-4?At("#hint").textContent="Waiting for everyone":t&&tt.state==="grid"&&At("#hint").textContent==="Waiting for everyone"&&Ff(),!tt.me.finish&&!tt.me.out&&Object.assign(tt.me.in,ee?{steer:0,thrust:0,abL:0,abR:0}:yt.drive()),tt.update(i),t&&tt.state==="race"&&(tt.time=e),wb(),tt.state==="race"&&Je.record(),tt.online&&Nt.tick(tt,i),tt.online&&!tt.me.finish&&!tt.me.out&&tt.ships.some(n=>n.pid&&!n.bot&&n.finish&&tt.time>n.finish+60)&&(tt.me.out=!0,tt.me.item=null,Cn("Out of time",3),Nt.send({t:"done"}),m0(),mt.ending=2.5),Sb(i),mt.ending&&(mt.ending-=i)<=0&&(mt.ending=0,At("#hud").hidden=!0,yt.lock(!1),_t("results"))}}Ko(i)}function Ko(i=0){if(gt){gt.u.time.value=ci;{let t=tt?tt.me:on&&on.ship;if(t){let e=gt.track,n=Math.floor(e.wrap(t.dist)/e.ds/e.sunStep)%e.sunAt.length,s=e.cave(e.wrap(t.dist),t.x),r=e.sunAt[n]*s;gt.lit+=(r-gt.lit)*(i?1-Math.exp(-i*8):1),gt.sun.intensity=gt.th.sunPow*.55*(.1+.9*gt.lit)}}if(tt&&mt){let t=tt.me;if(Je.on&&!ti){let e=Je.step(i);Je.on&&(Je.camera(i||.016),Rh(mt,Je.ships,ci,e))}else(!ti||i===0)&&(p0(i||.016,ci),Rh(mt,tt.ships,ci,ti?0:i),mt.pads.update(tt.time+ci*0));At("#hud").hidden||(_b(i),jf.length&&Mb()),mt.hit*=Math.exp(-i*3.5),xn.out.uniforms.hit.value=mt.hit,$t.engine(!ti&&!ee&&!Je.on,t.vs/tt.cls.v,t.thrust,t.boostT>0,t.scrape)}else on&&(Cr=on.sparks,vb(ci),Rh(on,[on.ship],ci,i),$t.engine(!1,0,0,0,0),xn.out.uniforms.hit.value=0);gt.dust.u.cam.value.copy(he.position),gt.sky.group.position.copy(he.position),xn.out.uniforms.tm.value=ci*60%100,he.updateMatrixWorld(),xn.render(Gn,he)}}function S0(i){if(requestAnimationFrame(S0),Qn&&!tt&&!on)return;let t=i-Da;Da=i,!(t<=0)&&(Fb(t),w0(Math.min(t/1e3,.05)))}var Ob={get W(){return gt},get race(){return tt},get R(){return mt},get show(){return on},get scale(){return Rr},set:Q,sound:$t,input:yt,renderer:ls,scene:Gn,camera:he,tracks:Mn,loadWorld:Is,clearRace:Pa,makeField:$o,drawField:Rh,raceCamera:p0,shared:d0,glowC:h0,fmt:wn,ORD:Ca,esc:le,get mapPts(){return Jo},mapPath:Kf,eyes(i){rr=i},showField(i,t){Pa(),on=$o(i),on.ship=t},startCouch(i){return Pa(),Je.clear(),Ia=Yo=!1,tt=new Js(gt.track,{...i,couch:!0}),mt=$o(tt.ships),mt.pads=Sf(gt.track,tt,gt.th),Gn.add(mt.pads.group),f0(),mt.hit=0,mt.wrecks=0,$t.play(gt.def.theme),tt}};async function Bb(){try{await Promise.race([Promise.all([document.fonts.load("900 40px Archivo"),document.fonts.load("500 16px Archivo")]),new Promise(t=>setTimeout(t,2500))])}catch{}if(Ah=await pm(["cliff_c","cliff_n","basalt_c","basalt_n","icewall_c","icewall_n","sand_c","sand_n","ash_c","ash_n","snow_c","snow_n","rubble_c","rubble_n","crack"]),await new Promise(t=>setTimeout(t,60)),window.__tv){Q.gfx=oe?0:1,xn.dispose(),xn=new Sr(ls,Q.gfx),Mn.find(Q.track)||(Q.track=Bi[0].id),Is(Q.track),Ps=()=>{};let{TV:t}=await Promise.resolve().then(()=>(zm(),Bm));await t(Ob,xn);return}let i=!is&&new URLSearchParams(location.search).get("draft")&&Mn.draft();if(i&&(Q.track="draft"),Is(Q.track),os(),_t("home"),is&&$t.start(),$t.play("menu"),Ko(),!is&&/^http/.test(location.protocol)){let t=new URLSearchParams(location.search),e=t.get("c"),n=t.get("tv");n?Uh("?tv="+n):e&&Uh("?c="+e)}pe.sync(),c0(),Mn.refresh().then(()=>{Mn.find(Q.track)||(Q.track=Bi[0].id),ee==="setup"&&Wn()}),i&&(Q.mode=0,_t("setup")),At("#veil").className="off",Da=performance.now(),window.__test||requestAnimationFrame(S0),window.__ready=!0}window.__test&&(window.__g={sound:$t,N:Nt,RM:Wt,toPad:Fh,A:pe,tracks:Mn,useCode:Qf,get want(){return Ir},S:b0,begin:qo,scene:Gn,V:Re,RP:Je,openLink:Uh,get rows(){return He},get list(){return li},act:ed,get loading(){return Qn},get race(){return tt},get R(){return mt},get W(){return gt},set:Q,input:yt,tick:w0,go:_t,startRace:Jf,loadWorld:Is,showcase:os,frameOnce:Ko,resize:Ps,pause:La,toMenu:Xo,get screenId(){return ee},renderer:ls,camera:he,get focus(){return Fe},rec:()=>mt.rec});Bb().catch(i=>{At("#veil span").textContent="Could not start: "+i.message+". Update Android System WebView in the Play Store and try again.",console.error(i)});})();
