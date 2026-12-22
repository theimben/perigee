(()=>{var km=Object.defineProperty;var qs=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Bm=(i,t)=>{for(var e in t)km(i,e,{get:t[e],enumerable:!0})};function zm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fd(){let i=ba("canvas");return i.style.display="block",i}function fu(...i){let t="THREE."+i.shift();Ur?Ur("log",t,...i):console.log(t,...i)}function Od(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=Od(i);let t="THREE."+i.shift();if(Ur)Ur("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=Od(i);let t="THREE."+i.shift();if(Ur)Ur("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ui(...i){let t=i.join(" ");t in Sf||(Sf[t]=!0,Wt(...i))}function kd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ja(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function Gm(i,t){return(i%t+t)%t}function ch(i,t,e){return(1-e)*i+e*t}function yc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function du(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Xm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function qm(){let i={enabled:!0,workingColorSpace:_a,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_a]:{primaries:t,whitePoint:n,transfer:ya,toXYZ:Tf,fromXYZ:Ef,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:Tf,fromXYZ:Ef,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function fh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}function xh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Th(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zs.fromArray(i,r);let o=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=t.dot(Zs),c=e.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function c0(i,t,e,n,s,r,a,o){let l;if(t.side===un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Rs,o),l===null)return null;zo.copy(o),zo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(zo);return c<e.near||c>e.far?null:{distance:c,point:zo.clone(),object:i}}function Ho(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Do),i.getVertexAttribute("position",l,No),i.getVertexAttribute("position",c,Uo);let h=c0(i,t,e,n,Do,No,Uo,zf);if(h){let f=new Z;Ta.getBarycoord(zf,Do,No,Uo,f),s&&(i.getVertexAttribute("uv",o,Fo),i.getVertexAttribute("uv",l,Oo),i.getVertexAttribute("uv",c,ko),h.uv=new $t().addScaledVector(Fo,f.x).addScaledVector(Oo,f.y).addScaledVector(ko,f.z)),r&&(i.getVertexAttribute("uv1",o,Fo),i.getVertexAttribute("uv1",l,Oo),i.getVertexAttribute("uv1",c,ko),h.uv1=new $t().addScaledVector(Fo,f.x).addScaledVector(Oo,f.y).addScaledVector(ko,f.z)),a&&(i.getVertexAttribute("normal",o,Of),i.getVertexAttribute("normal",l,kf),i.getVertexAttribute("normal",c,Bf),h.normal=new Z().addScaledVector(Of,f.x).addScaledVector(kf,f.y).addScaledVector(Bf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Z,materialIndex:0};Ta.getNormal(Do,No,Uo,u.normal),h.face=u,h.barycoord=f}return h}function Xo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(ml.fromBufferAttribute(o,s),gl.fromBufferAttribute(o,r),e.distanceSqToSegment(ml,gl,Ih,Xf)>n)return;Ih.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ih);if(!(c<t.near||c>t.far))return{distance:c,point:Xf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function Zf(i,t,e,n,s,r,a){let o=Oh.distanceSqToPoint(i);if(o<e){let l=new Z;Oh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function nr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Jf(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Jf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=nr(i[e]);for(let s in n)t[s]=n[s]}return t}function Jf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function f0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function pu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}function Cr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Vd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function m0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function g0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Vd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=m0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Kf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function jf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function xu(i,t,e,n){let s=T0(n);switch(e){case au:return i*t;case Bl:return i*t/s.components*s.byteLength;case zl:return i*t/s.components*s.byteLength;case Is:return i*t*2/s.components*s.byteLength;case Hl:return i*t*2/s.components*s.byteLength;case ou:return i*t*3/s.components*s.byteLength;case Ei:return i*t*4/s.components*s.byteLength;case Vl:return i*t*4/s.components*s.byteLength;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qa:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wl:case ql:return Math.max(i,16)*Math.max(t,8)/4;case Gl:case Xl:return Math.max(i,8)*Math.max(t,8)/2;case $l:case Yl:case Jl:case Kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zl:case Ya:case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case dc:case pc:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gc:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Za:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T0(i){switch(i){case Hn:case nu:return{byteLength:1,components:1};case qr:case iu:case Un:return{byteLength:2,components:1};case Ol:case kl:return{byteLength:2,components:4};case Ti:case Fl:case Nn:return{byteLength:4,components:1};case su:case ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var id,Hh,sd,Ha,rd,Wr,Rs,un,En,Qs,Xr,Cs,Vh,Gh,ad,tr,od,ld,cd,hd,ud,fd,dd,pd,Wh,Xh,md,gd,xd,vd,_d,yd,bd,Md,Sd,tl,el,nl,Dr,il,sl,rl,al,qh,wd,Td,hi,$h,Yh,Zh,Jh,Kh,jh,Qh,tu,ls,Ps,Va,Ga,bs,Ni,ol,Ge,Ul,eu,Ln,Ed,ui,Hn,nu,iu,qr,Fl,Ti,Nn,Un,Ol,kl,er,su,ru,au,ou,Ei,Fi,zi,Bl,zl,Is,Hl,Vl,Wa,Xa,qa,$a,Gl,Wl,Xl,ql,$l,Yl,Zl,Jl,Kl,Ya,jl,Ql,tc,ec,nc,ic,sc,rc,ac,oc,lc,cc,hc,uc,fc,dc,pc,mc,gc,xc,Za,vc,va,ll,jo,Dh,Nh,Uh,Fh,Ad,_c,Rd,Ai,sn,_a,ya,Se,Qo,Cd,Pd,Id,Ld,lu,Dd,Nd,cu,hu,Ud,uu,oi,Nr,Hm,Sf,Ur,Bd,Oi,Mn,lh,cl,vu,$t,wn,_u,Z,hh,wf,yu,Jt,uh,Tf,Ef,fe,vr,hl,$m,Fr,Ym,dh,mn,bu,Ae,ul,Je,Ma,fl,Nl,ee,_r,vi,Zm,Jm,xs,Mo,jn,Af,Rf,Dn,Sa,Km,Cf,yr,Ki,So,ua,jm,Qm,Pf,If,Lf,Df,t0,br,ph,mh,gh,Tn,rn,e0,Or,zd,_i,$s,Bt,Sn,wa,Si,yi,ji,vh,Qi,Mr,Sr,Nf,_h,yh,bh,Mh,Sh,wh,Ta,li,ts,bi,wo,wr,Tr,Er,vs,_s,Ys,fa,To,Eo,Zs,n0,tn,Ao,i0,ce,kr,Br,Kt,s0,da,Eh,ci,r0,ai,Ah,Ar,Qn,pa,Li,Ro,Co,ye,Rh,a0,o0,Mi,l0,ki,es,Ch,Po,Io,zr,Hr,Uf,Js,Lo,Ff,Do,No,Uo,Of,kf,Bf,Fo,Oo,ko,Ph,Bo,zf,zo,we,Ea,wi,Rr,Hf,Vo,Vf,h0,ma,ga,ti,Ks,u0,Go,Ms,Gf,dl,pl,ml,gl,Wf,xa,Wo,Ih,Xf,xl,qf,$f,Aa,vl,Yf,Oh,qo,$o,Ss,Ra,is,ss,Ca,Pa,rs,Vr,Ia,La,js,Da,Bi,Na,Gr,Ua,Hd,d0,p0,Te,_l,ws,yl,bl,Ts,Ml,Sl,wl,Tl,ei,Es,El,Al,Rl,Fa,As,Cl,Pl,Gd,Il,Oa,ka,Lh,Qf,td,Ll,Zo,Jo,Di,as,ys,ed,nd,In,Ba,kh,za,Pr,Ir,os,Dl,mu,x0,gu,v0,_0,y0,b0,M0,S0,w0,Ko,Bh,ke,Uy,Mu,zh,Su=qs(()=>{id=0,Hh=1,sd=2,Ha=1,rd=2,Wr=3,Rs=0,un=1,En=2,Qs=0,Xr=1,Cs=2,Vh=3,Gh=4,ad=5,tr=100,od=101,ld=102,cd=103,hd=104,ud=200,fd=201,dd=202,pd=203,Wh=204,Xh=205,md=206,gd=207,xd=208,vd=209,_d=210,yd=211,bd=212,Md=213,Sd=214,tl=0,el=1,nl=2,Dr=3,il=4,sl=5,rl=6,al=7,qh=0,wd=1,Td=2,hi=0,$h=1,Yh=2,Zh=3,Jh=4,Kh=5,jh=6,Qh=7,tu=300,ls=301,Ps=302,Va=303,Ga=304,bs=1e3,Ni=1001,ol=1002,Ge=1003,Ul=1004,eu=1005,Ln=1006,Ed=1007,ui=1008,Hn=1009,nu=1010,iu=1011,qr=1012,Fl=1013,Ti=1014,Nn=1015,Un=1016,Ol=1017,kl=1018,er=1020,su=35902,ru=35899,au=1021,ou=1022,Ei=1023,Fi=1026,zi=1027,Bl=1028,zl=1029,Is=1030,Hl=1031,Vl=1033,Wa=33776,Xa=33777,qa=33778,$a=33779,Gl=35840,Wl=35841,Xl=35842,ql=35843,$l=36196,Yl=37492,Zl=37496,Jl=37488,Kl=37489,Ya=37490,jl=37491,Ql=37808,tc=37809,ec=37810,nc=37811,ic=37812,sc=37813,rc=37814,ac=37815,oc=37816,lc=37817,cc=37818,hc=37819,uc=37820,fc=37821,dc=36492,pc=36494,mc=36495,gc=36283,xc=36284,Za=36285,vc=36286,va=2300,ll=2301,jo=2302,Dh=2303,Nh=2400,Uh=2401,Fh=2402,Ad=3200,_c=0,Rd=1,Ai="",sn="srgb",_a="srgb-linear",ya="linear",Se="srgb",Qo=7680,Cd=519,Pd=512,Id=513,Ld=514,lu=515,Dd=516,Nd=517,cu=518,hu=519,Ud=35044,uu="300 es",oi=2e3,Nr=2001;Hm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hm.Float16Array=Float16Array);Sf={},Ur=null;Bd={[tl]:tl,[nl]:rl,[il]:il,[Dr]:sl,[el]:el,[rl]:nl,[al]:al,[sl]:Dr},Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lh=Math.PI/180,cl=180/Math.PI;vu=class vu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vu.prototype.isVector2=!0;$t=vu,wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==p||h!==g){let m=l*u+c*p+h*g+f*v;m<0&&(u=-u,p=-p,g=-g,v=-v,m=-m);let x=1-o;if(m<.9995){let w=Math.acos(m),P=Math.sin(w);x=Math.sin(x*w)/P,o=Math.sin(o*w)/P,l=l*x+u*o,c=c*x+p*o,h=h*x+g*o,f=f*x+v*o}else{l=l*x+u*o,c=c*x+p*o,h=h*x+g*o,f=f*x+v*o;let w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*p-c*u,t[e+1]=l*g+h*u+c*f-o*p,t[e+2]=c*g+h*p+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_u=class _u{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hh.copy(this).projectOnVector(t),this.sub(hh)}reflect(t){return this.sub(hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_u.prototype.isVector3=!0;Z=_u,hh=new Z,wf=new wn,yu=class yu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],v=s[0],m=s[3],x=s[6],w=s[1],P=s[4],E=s[7],M=s[2],T=s[5],d=s[8];return r[0]=a*v+o*w+l*M,r[3]=a*m+o*P+l*T,r[6]=a*x+o*E+l*d,r[1]=c*v+h*w+f*M,r[4]=c*m+h*P+f*T,r[7]=c*x+h*E+f*d,r[2]=u*v+p*w+g*M,r[5]=u*m+p*P+g*T,r[8]=u*x+p*E+g*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=e*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uh.makeScale(t,e)),this}rotate(t){return Ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uh.makeRotation(-t)),this}translate(t,e){return Ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yu.prototype.isMatrix3=!0;Jt=yu,uh=new Jt,Tf=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ef=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);fe=qm();hl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vr===void 0&&(vr=ba("canvas")),vr.width=t.width,vr.height=t.height;let s=vr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ba("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ns(e[n]/255)*255):e[n]=ns(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$m=0,Fr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Ja(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fh(s[a].image)):r.push(fh(s[a]))}else r=fh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Ym=0,dh=new Z,mn=class i extends Oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ni,s=Ni,r=Ln,a=ui,o=Ei,l=Hn,c=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Ja(),this.name="",this.source=new Fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dh).x}get height(){return this.source.getSize(dh).y}get depth(){return this.source.getSize(dh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=tu;mn.DEFAULT_ANISOTROPY=1;bu=class bu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],g=l[9],v=l[2],m=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,E=(p+1)/2,M=(x+1)/2,T=(h+u)/4,d=(f+v)/4,_=(g+m)/4;return P>E&&P>M?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=T/n,r=d/n):E>M?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=T/s,r=_/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=d/r,s=_/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(f-v)/w,this.z=(u-h)/w,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bu.prototype.isVector4=!0;Ae=bu,ul=class extends Oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends ul{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ma=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},fl=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Nl=class Nl{constructor(t,e,n,s,r,a,o,l,c,h,f,u,p,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,p,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,p,g,v,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=p,x[7]=g,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_r.setFromMatrixColumn(t,0).length(),r=1/_r.setFromMatrixColumn(t,1).length(),a=1/_r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,g=c*h,v=c*f;e[0]=u+v*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,g=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=g*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+g,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zm,t,Jm)}lookAt(t,e,n){let s=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),xs.crossVectors(n,jn),xs.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),xs.crossVectors(n,jn)),xs.normalize(),Mo.crossVectors(jn,xs),s[0]=xs.x,s[4]=Mo.x,s[8]=jn.x,s[1]=xs.y,s[5]=Mo.y,s[9]=jn.y,s[2]=xs.z,s[6]=Mo.z,s[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],v=n[6],m=n[10],x=n[14],w=n[3],P=n[7],E=n[11],M=n[15],T=s[0],d=s[4],_=s[8],y=s[12],b=s[1],R=s[5],L=s[9],N=s[13],O=s[2],V=s[6],H=s[10],U=s[14],K=s[3],G=s[7],Q=s[11],ut=s[15];return r[0]=a*T+o*b+l*O+c*K,r[4]=a*d+o*R+l*V+c*G,r[8]=a*_+o*L+l*H+c*Q,r[12]=a*y+o*N+l*U+c*ut,r[1]=h*T+f*b+u*O+p*K,r[5]=h*d+f*R+u*V+p*G,r[9]=h*_+f*L+u*H+p*Q,r[13]=h*y+f*N+u*U+p*ut,r[2]=g*T+v*b+m*O+x*K,r[6]=g*d+v*R+m*V+x*G,r[10]=g*_+v*L+m*H+x*Q,r[14]=g*y+v*N+m*U+x*ut,r[3]=w*T+P*b+E*O+M*K,r[7]=w*d+P*R+E*V+M*G,r[11]=w*_+P*L+E*H+M*Q,r[15]=w*y+P*N+E*U+M*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],v=t[7],m=t[11],x=t[15],w=l*p-c*u,P=o*p-c*f,E=o*u-l*f,M=a*p-c*h,T=a*u-l*h,d=a*f-o*h;return e*(v*w-m*P+x*E)-n*(g*w-m*M+x*T)+s*(g*P-v*M+x*d)-r*(g*E-v*T+m*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],v=t[13],m=t[14],x=t[15],w=e*o-n*a,P=e*l-s*a,E=e*c-r*a,M=n*l-s*o,T=n*c-r*o,d=s*c-r*l,_=h*v-f*g,y=h*m-u*g,b=h*x-p*g,R=f*m-u*v,L=f*x-p*v,N=u*x-p*m,O=w*N-P*L+E*R+M*b-T*y+d*_;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return t[0]=(o*N-l*L+c*R)*V,t[1]=(s*L-n*N-r*R)*V,t[2]=(v*d-m*T+x*M)*V,t[3]=(u*T-f*d-p*M)*V,t[4]=(l*b-a*N-c*y)*V,t[5]=(e*N-s*b+r*y)*V,t[6]=(m*E-g*d-x*P)*V,t[7]=(h*d-u*E+p*P)*V,t[8]=(a*L-o*b+c*_)*V,t[9]=(n*b-e*L-r*_)*V,t[10]=(g*T-v*E+x*w)*V,t[11]=(f*E-h*T-p*w)*V,t[12]=(o*y-a*R-l*_)*V,t[13]=(e*R-n*y+s*_)*V,t[14]=(v*P-g*M-m*w)*V,t[15]=(h*M-f*P+u*w)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,g=r*f,v=a*h,m=a*f,x=o*f,w=l*c,P=l*h,E=l*f,M=n.x,T=n.y,d=n.z;return s[0]=(1-(v+x))*M,s[1]=(p+E)*M,s[2]=(g-P)*M,s[3]=0,s[4]=(p-E)*T,s[5]=(1-(u+x))*T,s[6]=(m+w)*T,s[7]=0,s[8]=(g+P)*d,s[9]=(m-w)*d,s[10]=(1-(u+v))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=_r.set(s[0],s[1],s[2]).length(),o=_r.set(s[4],s[5],s[6]).length(),l=_r.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vi.copy(this);let c=1/a,h=1/o,f=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=f,vi.elements[9]*=f,vi.elements[10]*=f,e.setFromRotationMatrix(vi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=oi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===oi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Nr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=oi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===oi)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Nr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Nl.prototype.isMatrix4=!0;ee=Nl,_r=new Z,vi=new ee,Zm=new Z(0,0,0),Jm=new Z(1,1,1),xs=new Z,Mo=new Z,jn=new Z,Af=new ee,Rf=new wn,Dn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Af.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Af,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rf.setFromEuler(this),this.setFromQuaternion(Rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";Sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Km=0,Cf=new Z,yr=new wn,Ki=new ee,So=new Z,ua=new Z,jm=new Z,Qm=new wn,Pf=new Z(1,0,0),If=new Z(0,1,0),Lf=new Z(0,0,1),Df={type:"added"},t0={type:"removed"},br={type:"childadded",child:null},ph={type:"childremoved",child:null},mh=!0,gh=!0,Tn=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Ja(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new Dn,n=new wn,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Jt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=mh,this.matrixWorldAutoUpdate=gh,this.matrixWorldNeedsUpdate=!1,this.layers=new Sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(Pf,t)}rotateY(t){return this.rotateOnAxis(If,t)}rotateZ(t){return this.rotateOnAxis(Lf,t)}translateOnAxis(t,e){return Cf.copy(t).applyQuaternion(this.quaternion),this.position.add(Cf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pf,t)}translateY(t){return this.translateOnAxis(If,t)}translateZ(t){return this.translateOnAxis(Lf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?So.copy(t):So.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(ua,So,this.up):Ki.lookAt(So,ua,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Ki),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Df),br.child=t,this.dispatchEvent(br),br.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(t0),ph.child=t,this.dispatchEvent(ph),ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Df),br.child=t,this.dispatchEvent(br),br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,t,jm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,Qm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gh=t}};Tn.DEFAULT_UP=new Z(0,1,0);rn=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},e0={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),x=this._getHandJoint(c,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(e0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},$s={h:0,s:0,l:0};Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Gm(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=xh(a,r,t+1/3),this.g=xh(a,r,t),this.b=xh(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=zd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return fe.workingToColorSpace(Sn.copy(this),t),Math.round(de(Sn.r*255,0,255))*65536+Math.round(de(Sn.g*255,0,255))*256+Math.round(de(Sn.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=sn){fe.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,s=Sn.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL($s),_i.s===0&&(_i.h=$s.h),$s.s===0&&($s.h=_i.h);let n=ch(_i.h,$s.h,e),s=ch(_i.s,$s.s,e),r=ch(_i.l,$s.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Bt;Bt.NAMES=zd;wa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Si=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yi=new Z,ji=new Z,vh=new Z,Qi=new Z,Mr=new Z,Sr=new Z,Nf=new Z,_h=new Z,yh=new Z,bh=new Z,Mh=new Ae,Sh=new Ae,wh=new Ae,Ta=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yi.subVectors(t,e),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yi.subVectors(s,e),ji.subVectors(n,e),vh.subVectors(t,e);let a=yi.dot(yi),o=yi.dot(ji),l=yi.dot(vh),c=ji.dot(ji),h=ji.dot(vh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(a,Qi.y),l.addScaledVector(o,Qi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Mh.setScalar(0),Sh.setScalar(0),wh.setScalar(0),Mh.fromBufferAttribute(t,e),Sh.fromBufferAttribute(t,n),wh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Mh,r.x),a.addScaledVector(Sh,r.y),a.addScaledVector(wh,r.z),a}static isFrontFacing(t,e,n,s){return yi.subVectors(n,e),ji.subVectors(t,e),yi.cross(ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),yi.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Mr.subVectors(s,n),Sr.subVectors(r,n),_h.subVectors(t,n);let l=Mr.dot(_h),c=Sr.dot(_h);if(l<=0&&c<=0)return e.copy(n);yh.subVectors(t,s);let h=Mr.dot(yh),f=Sr.dot(yh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Mr,a);bh.subVectors(t,r);let p=Mr.dot(bh),g=Sr.dot(bh);if(g>=0&&p<=g)return e.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Sr,o);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return Nf.subVectors(r,s),o=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(Nf,o);let x=1/(m+v+u);return a=v*x,o=u*x,e.copy(n).addScaledVector(Mr,a).addScaledVector(Sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},li=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bi):bi.fromBufferAttribute(r,a),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(fa),To.subVectors(this.max,fa),wr.subVectors(t.a,fa),Tr.subVectors(t.b,fa),Er.subVectors(t.c,fa),!Th(n0,wr,Tr,Er,To)))return!1;vs.subVectors(Tr,wr),_s.subVectors(Er,Tr),Ys.subVectors(wr,Er);let e=[0,-vs.z,vs.y,0,-_s.z,_s.y,0,-Ys.z,Ys.y,vs.z,0,-vs.x,_s.z,0,-_s.x,Ys.z,0,-Ys.x,-vs.y,vs.x,0,-_s.y,_s.x,0,-Ys.y,Ys.x,0];return Th(e,wr,Tr,Er,To)?(Eo.crossVectors(vs,_s),e=[Eo.x,Eo.y,Eo.z],Th(e,wr,Tr,Er,To)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ts=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],bi=new Z,wo=new li,wr=new Z,Tr=new Z,Er=new Z,vs=new Z,_s=new Z,Ys=new Z,fa=new Z,To=new Z,Eo=new Z,Zs=new Z,n0=[1,0,0,0,1,0,0,0,1];tn=new Z,Ao=new $t,i0=0,ce=class extends Oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ud,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=t!==void 0?du(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ao.fromBufferAttribute(this,e),Ao.applyMatrix3(t),this.setXY(e,Ao.x,Ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xm(t,this.array)}},kr=class extends ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Br=class extends ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Kt=class extends ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},s0=new li,da=new Z,Eh=new Z,ci=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):s0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;da.subVectors(t,this.center);let e=da.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(da,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(da.copy(t.center).add(Eh)),this.expandByPoint(da.copy(t.center).sub(Eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},r0=0,ai=new ee,Ah=new Tn,Ar=new Z,Qn=new li,pa=new li,Li=new Z,Ro=new Z,Co=new Z,ye=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Ja(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zm(t)?Br:kr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return Ah.lookAt(t),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ro.addVectors(this.boundingBox.min,Qn.min),Co.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(Ro),this.boundingBox.expandByPoint(Co)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(Ro.addVectors(Qn.min,pa.min),Co.addVectors(Qn.max,pa.max),Qn.expandByPoint(Ro),Qn.expandByPoint(Co)):(Qn.expandByPoint(pa.min),Qn.expandByPoint(pa.max))}Qn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Li.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Li));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Li.fromBufferAttribute(o,c),l&&(Ar.fromBufferAttribute(t,c),Li.add(Ar)),s=Math.max(s,n.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ce(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let y=0;y<n.count;y++)o[y]=new Z,l[y]=new Z;let h=new Z,f=new Z,u=new Z,p=new $t,g=new $t,v=new $t,m=new Z,x=new Z;function w(y,b,R){c[y]=c[b]=c[R]=1,h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,b),u.fromBufferAttribute(n,R),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,b),v.fromBufferAttribute(r,R),f.sub(h),u.sub(h),g.sub(p),v.sub(p);let L=1/(g.x*v.y-v.x*g.y);isFinite(L)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(L),x.copy(u).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(L),o[y].add(m),o[b].add(m),o[R].add(m),l[y].add(x),l[b].add(x),l[R].add(x))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let y=0,b=P.length;y<b;++y){let R=P[y],L=R.start,N=R.count;for(let O=L,V=Math.min(t.count,L+N);O<V;O+=3)w(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let E=new Z,M=new Z,T=new Z,d=new Z;function _(y){T.fromBufferAttribute(s,y),d.copy(T);let b=o[y];E.copy(b),E.sub(T.multiplyScalar(T.dot(b))).normalize(),E.lengthSq()===0&&(Math.abs(d.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(d,E).normalize()),M.crossVectors(d,b);let L=M.dot(l[y])<0?-1:1;a.setXYZW(y,E.x,E.y,E.z,L)}for(let y=0,b=n.count;y<b;++y)c[y]&&_(y);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,l=new Z,c=new Z,h=new Z,f=new Z;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Li.fromBufferAttribute(t,e),Li.normalize(),t.setXYZ(e,Li.x,Li.y,Li.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let x=0;x<h;x++)u[g++]=c[p++]}return new ce(u,h,f)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rh=new Z,a0=new Z,o0=new Jt,Mi=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Rh.subVectors(n,e).cross(a0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||o0.getNormalMatrix(t),s=this.coplanarPoint(Rh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},l0=0,ki=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Ja(),this.name="",this.type="Material",this.blending=Xr,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wh,this.blendDst=Xh,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qo,this.stencilZFail=Qo,this.stencilZPass=Qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},es=new Z,Ch=new Z,Po=new Z,Io=new Z,zr=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ch.copy(t).add(e).multiplyScalar(.5),Po.copy(e).sub(t).normalize(),Io.copy(this.origin).sub(Ch);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Po),o=Io.dot(this.direction),l=-Io.dot(Po),c=Io.lengthSq(),h=Math.abs(1-a*a),f,u,p,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ch).addScaledVector(Po,u),p}intersectSphere(t,e){if(t.radius<0)return null;es.subVectors(t.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,g=e.x-a.x,v=e.y-a.y,m=e.z-a.z,x=n.x-a.x,w=n.y-a.y,P=n.z-a.z,E=Math.abs(l),M=Math.abs(c),T=Math.abs(h),d,_,y,b,R,L,N,O,V,H,U,K;if(E>=M&&E>=T?(y=l,L=f,V=g,K=x,l>=0?(d=c,_=h,b=u,R=p,N=v,O=m,H=w,U=P):(d=h,_=c,b=p,R=u,N=m,O=v,H=P,U=w)):M>=T?(y=c,L=u,V=v,K=w,c>=0?(d=h,_=l,b=p,R=f,N=m,O=g,H=P,U=x):(d=l,_=h,b=f,R=p,N=g,O=m,H=x,U=P)):(y=h,L=p,V=m,K=P,h>=0?(d=l,_=c,b=f,R=u,N=g,O=v,H=x,U=w):(d=c,_=l,b=u,R=f,N=v,O=g,H=w,U=x)),y===0)return null;let G=d/y,Q=_/y,ut=1/y,yt=b-G*L,Pt=R-Q*L,lt=N-G*V,vt=O-Q*V,At=H-G*K,Nt=U-Q*K,bt=At*vt-Nt*lt,Gt=yt*Nt-Pt*At,Le=lt*Pt-vt*yt;if(s){if(bt<0||Gt<0||Le<0)return null}else if((bt<0||Gt<0||Le<0)&&(bt>0||Gt>0||Le>0))return null;let zt=bt+Gt+Le;if(zt===0)return null;let te=ut*(bt*L+Gt*V+Le*K);return(zt>0?te<0:te>0)?null:this.at(te/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hr=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uf=new ee,Js=new zr,Lo=new ci,Ff=new Z,Do=new Z,No=new Z,Uo=new Z,Of=new Z,kf=new Z,Bf=new Z,Fo=new $t,Oo=new $t,ko=new $t,Ph=new Ae,Bo=new Ae,zf=new Z,zo=new Z,we=class extends Tn{constructor(t=new ye,e=new Hr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Bo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Ph.fromBufferAttribute(a[c],e),o?Bo.addScaledVector(Ph,f):Bo.addScaledVector(Ph.sub(n),f))}n.add(Bo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(Lo.containsPoint(Js.origin)===!1&&(Js.intersectSphere(Lo,Ff)===null||Js.origin.distanceToSquared(Ff)>(t.far-t.near)**2))&&(Uf.copy(r).invert(),Js.copy(t.ray).applyMatrix4(Uf),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],x=a[m.materialIndex],w=Math.max(m.start,p.start),P=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let E=w,M=P;E<M;E+=3){let T=o.getX(E),d=o.getX(E+1),_=o.getX(E+2);s=Ho(this,x,t,n,c,h,f,T,d,_),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,x=v;m<x;m+=3){let w=o.getX(m),P=o.getX(m+1),E=o.getX(m+2);s=Ho(this,a,t,n,c,h,f,w,P,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],x=a[m.materialIndex],w=Math.max(m.start,p.start),P=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let E=w,M=P;E<M;E+=3){let T=E,d=E+1,_=E+2;s=Ho(this,x,t,n,c,h,f,T,d,_),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,x=v;m<x;m+=3){let w=m,P=m+1,E=m+2;s=Ho(this,a,t,n,c,h,f,w,P,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};Ea=class extends mn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ge,h=Ge,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wi=class extends ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rr=new ee,Hf=new ee,Vo=[],Vf=new li,h0=new ee,ma=new we,ga=new ci,ti=class extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,h0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),Vf.copy(t.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Vf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),ga.copy(t.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(ga)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(n),t.ray.intersectsSphere(ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),Hf.multiplyMatrices(n,Rr),ma.matrixWorld=Hf,ma.raycast(t,Vo);for(let a=0,o=Vo.length;a<o;a++){let l=Vo[a];l.instanceId=r,l.object=this,e.push(l)}Vo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ea(new Float32Array(s*this.count),s,this.count,Bl,Nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ks=new ci,u0=new $t(.5,.5),Go=new Z,Ms=class{constructor(t=new Mi,e=new Mi,n=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=oi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],v=r[9],m=r[10],x=r[11],w=r[12],P=r[13],E=r[14],M=r[15];if(s[0].setComponents(c-a,p-h,x-g,M-w).normalize(),s[1].setComponents(c+a,p+h,x+g,M+w).normalize(),s[2].setComponents(c+o,p+f,x+v,M+P).normalize(),s[3].setComponents(c-o,p-f,x-v,M-P).normalize(),n)s[4].setComponents(l,u,m,E).normalize(),s[5].setComponents(c-l,p-u,x-m,M-E).normalize();else if(s[4].setComponents(c-l,p-u,x-m,M-E).normalize(),e===oi)s[5].setComponents(c+l,p+u,x+m,M+E).normalize();else if(e===Nr)s[5].setComponents(l,u,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);let e=u0.distanceTo(t.center);return Ks.radius=.7071067811865476+e,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Go.x=s.normal.x>0?t.max.x:t.min.x,Go.y=s.normal.y>0?t.max.y:t.min.y,Go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gf=new ee,dl=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ms),n[s].setFromProjectionMatrix(Gf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ms),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},pl=class extends ki{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ml=new Z,gl=new Z,Wf=new ee,xa=new zr,Wo=new ci,Ih=new Z,Xf=new Z,xl=class extends Tn{constructor(t=new ye,e=new pl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ml.fromBufferAttribute(e,s-1),gl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ml.distanceTo(gl);t.setAttribute("lineDistance",new Kt(n,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,t.ray.intersectsSphere(Wo)===!1)return;Wf.copy(s).invert(),xa.copy(t.ray).applyMatrix4(Wf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let x=h.getX(v),w=h.getX(v+1),P=Xo(this,t,xa,l,x,w,v);P&&e.push(P)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),x=Xo(this,t,xa,l,v,m,g-1);x&&e.push(x)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let x=Xo(this,t,xa,l,v,v+1,v);x&&e.push(x)}if(this.isLineLoop){let v=Xo(this,t,xa,l,g-1,p,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};qf=new Z,$f=new Z,Aa=class extends xl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)qf.fromBufferAttribute(e,s),$f.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qf.distanceTo($f);t.setAttribute("lineDistance",new Kt(n,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},vl=class extends ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yf=new ee,Oh=new zr,qo=new ci,$o=new Z,Ss=class extends Tn{constructor(t=new ye,e=new vl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,t.ray.intersectsSphere(qo)===!1)return;Yf.copy(s).invert(),Oh.copy(t.ray).applyMatrix4(Yf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,v=p;g<v;g++){let m=c.getX(g);$o.fromBufferAttribute(f,m),Zf($o,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=u,v=p;g<v;g++)$o.fromBufferAttribute(f,g),Zf($o,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Ra=class extends mn{constructor(t=[],e=ls,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},is=class extends mn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ss=class extends mn{constructor(t,e,n=Ti,s,r,a,o=Ge,l=Ge,c,h=Fi,f=1){if(h!==Fi&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ca=class extends ss{constructor(t,e=Ti,n=ls,s,r,a=Ge,o=Ge,l,c=Fi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pa=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},rs=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(f,2));function g(v,m,x,w,P,E,M,T,d,_,y){let b=E/d,R=M/_,L=E/2,N=M/2,O=T/2,V=d+1,H=_+1,U=0,K=0,G=new Z;for(let Q=0;Q<H;Q++){let ut=Q*R-N;for(let yt=0;yt<V;yt++){let Pt=yt*b-L;G[v]=Pt*w,G[m]=ut*P,G[x]=O,c.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[x]=T>0?1:-1,h.push(G.x,G.y,G.z),f.push(yt/d),f.push(1-Q/_),U+=1}}for(let Q=0;Q<_;Q++)for(let ut=0;ut<d;ut++){let yt=u+ut+V*Q,Pt=u+ut+V*(Q+1),lt=u+(ut+1)+V*(Q+1),vt=u+(ut+1)+V*Q;l.push(yt,Pt,vt),l.push(Pt,lt,vt),K+=6}o.addGroup(p,K,y),p+=K,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Vr=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,v=[],m=n/2,x=0;w(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(h),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(p,2));function w(){let E=new Z,M=new Z,T=0,d=(e-t)/n;for(let _=0;_<=r;_++){let y=[],b=_/r,R=b*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,O=N*l+o,V=Math.sin(O),H=Math.cos(O);M.x=R*V,M.y=-b*n+m,M.z=R*H,f.push(M.x,M.y,M.z),E.set(V,d,H).normalize(),u.push(E.x,E.y,E.z),p.push(N,1-b),y.push(g++)}v.push(y)}for(let _=0;_<s;_++)for(let y=0;y<r;y++){let b=v[y][_],R=v[y+1][_],L=v[y+1][_+1],N=v[y][_+1];(t>0||y!==0)&&(h.push(b,R,N),T+=3),(e>0||y!==r-1)&&(h.push(R,L,N),T+=3)}c.addGroup(x,T,0),x+=T}function P(E){let M=g,T=new $t,d=new Z,_=0,y=E===!0?t:e,b=E===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,m*b,0),u.push(0,b,0),p.push(.5,.5),g++;let R=g;for(let L=0;L<=s;L++){let O=L/s*l+o,V=Math.cos(O),H=Math.sin(O);d.x=y*H,d.y=m*b,d.z=y*V,f.push(d.x,d.y,d.z),u.push(0,b,0),T.x=V*.5+.5,T.y=H*.5*b+.5,p.push(T.x,T.y),g++}for(let L=0;L<s;L++){let N=M+L,O=R+L;E===!0?h.push(O,O+1,N):h.push(O+1,O,N),_+=3}c.addGroup(x,_,E===!0?1:2),x+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ia=class i extends Vr{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},La=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let P=new Z,E=new Z,M=new Z;for(let T=0;T<e.length;T+=3)p(e[T+0],P),p(e[T+1],E),p(e[T+2],M),l(P,E,M,w)}function l(w,P,E,M){let T=M+1,d=[];for(let _=0;_<=T;_++){d[_]=[];let y=w.clone().lerp(E,_/T),b=P.clone().lerp(E,_/T),R=T-_;for(let L=0;L<=R;L++)L===0&&_===T?d[_][L]=y:d[_][L]=y.clone().lerp(b,L/R)}for(let _=0;_<T;_++)for(let y=0;y<2*(T-_)-1;y++){let b=Math.floor(y/2);y%2===0?(u(d[_][b+1]),u(d[_+1][b]),u(d[_][b])):(u(d[_][b+1]),u(d[_+1][b+1]),u(d[_+1][b]))}}function c(w){let P=new Z;for(let E=0;E<r.length;E+=3)P.x=r[E+0],P.y=r[E+1],P.z=r[E+2],P.normalize().multiplyScalar(w),r[E+0]=P.x,r[E+1]=P.y,r[E+2]=P.z}function h(){let w=new Z;for(let P=0;P<r.length;P+=3){w.x=r[P+0],w.y=r[P+1],w.z=r[P+2];let E=m(w)/2/Math.PI+.5,M=x(w)/Math.PI+.5;a.push(E,1-M)}g(),f()}function f(){for(let w=0;w<a.length;w+=6){let P=a[w+0],E=a[w+2],M=a[w+4],T=Math.max(P,E,M),d=Math.min(P,E,M);T>.9&&d<.1&&(P<.2&&(a[w+0]+=1),E<.2&&(a[w+2]+=1),M<.2&&(a[w+4]+=1))}}function u(w){r.push(w.x,w.y,w.z)}function p(w,P){let E=w*3;P.x=t[E+0],P.y=t[E+1],P.z=t[E+2]}function g(){let w=new Z,P=new Z,E=new Z,M=new Z,T=new $t,d=new $t,_=new $t;for(let y=0,b=0;y<r.length;y+=9,b+=6){w.set(r[y+0],r[y+1],r[y+2]),P.set(r[y+3],r[y+4],r[y+5]),E.set(r[y+6],r[y+7],r[y+8]),T.set(a[b+0],a[b+1]),d.set(a[b+2],a[b+3]),_.set(a[b+4],a[b+5]),M.copy(w).add(P).add(E).divideScalar(3);let R=m(M);v(T,b+0,w,R),v(d,b+2,P,R),v(_,b+4,E,R)}}function v(w,P,E,M){M<0&&w.x===1&&(a[P]=w.x-1),E.x===0&&E.z===0&&(a[P]=M/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function x(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},js=class i extends La{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Da=class i extends La{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Bi=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,p=[],g=[],v=[],m=[];for(let x=0;x<h;x++){let w=x*u-a;for(let P=0;P<c;P++){let E=P*f-r;g.push(E,-w,0),v.push(0,0,1),m.push(P/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let w=0;w<o;w++){let P=w+c*x,E=w+c*(x+1),M=w+1+c*(x+1),T=w+1+c*x;p.push(P,E,T),p.push(E,M,T)}this.setIndex(p),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Na=class i extends ye{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,p=new Z,g=new $t;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let x=r+m/n*a;p.x=f*Math.cos(x),p.y=f*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let v=0;v<s;v++){let m=v*(n+1);for(let x=0;x<n;x++){let w=x+m,P=w,E=w+n+1,M=w+n+2,T=w+1;o.push(P,E,T),o.push(E,M,T)}}this.setIndex(o),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Gr=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new Z,u=new Z,p=[],g=[],v=[],m=[];for(let x=0;x<=n;x++){let w=[],P=x/n,E=a+P*o,M=t*Math.cos(E),T=Math.sqrt(t*t-M*M),d=0;x===0&&a===0?d=.5/e:x===n&&l===Math.PI&&(d=-.5/e);for(let _=0;_<=e;_++){let y=_/e,b=s+y*r;f.x=-T*Math.cos(b),f.y=M,f.z=T*Math.sin(b),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(y+d,1-P),w.push(c++)}h.push(w)}for(let x=0;x<n;x++)for(let w=0;w<e;w++){let P=h[x][w+1],E=h[x][w],M=h[x+1][w],T=h[x+1][w+1];(x!==0||a>0)&&p.push(P,E,T),(x!==n-1||l<Math.PI)&&p.push(E,M,T)}this.setIndex(p),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ua=class i extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new Z,p=new Z,g=new Z;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let x=0;x<=s;x++){let w=x/s*r;p.x=(t+e*Math.cos(m))*Math.cos(w),p.y=(t+e*Math.cos(m))*Math.sin(w),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),u.x=t*Math.cos(w),u.y=t*Math.sin(w),g.subVectors(p,u).normalize(),h.push(g.x,g.y,g.z),f.push(x/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let x=(s+1)*v+m-1,w=(s+1)*(v-1)+m-1,P=(s+1)*(v-1)+m,E=(s+1)*v+m;l.push(x,w,E),l.push(w,P,E)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};Hd={clone:nr,merge:An},d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=p0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=f0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_l=class extends Te{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ws=class extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},yl=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bl=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ml=class extends Ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uh:r=t,o=2*e-n;break;case Fh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uh:a=t,l=2*n-e;break;case Fh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,x=-u*m+2*u*v-u*g,w=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,P=(-1-p)*m+(1.5+p)*v+.5*g,E=p*m-p*v;for(let M=0;M!==o;++M)r[M]=x*a[h+M]+w*a[c+M]+P*a[l+M]+E*a[f+M];return r}},Sl=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},wl=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tl=class extends Ts{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),v=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*g;return r}let u=o*2,p=t-1;for(let g=0;g!==o;++g){let v=a[c+g],m=a[l+g],x=p*u+g*2,w=f[x],P=f[x+1],E=t*u+g*2,M=h[E],T=h[E+1],d=g0(n,e,w,M,s);r[g]=Vd(d,v,P,T,m)}return r}};ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cr(e,this.TimeBufferType),this.values=Cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cr(t.times,Array),values:Cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Yo(t.settings)&&(n.settings={inTangents:Cr(t.settings.inTangents,Array),outTangents:Cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Tl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case va:e=this.InterpolantFactoryMethodDiscrete;break;case ll:e=this.InterpolantFactoryMethodLinear;break;case jo:e=this.InterpolantFactoryMethodSmooth;break;case Dh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return jo;case this.InterpolantFactoryMethodBezier:return Dh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Yo(this.settings)&&(Kf(this.settings.inTangents,t),Kf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Yo(this.settings)&&(jf(this.settings.inTangents,t),jf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Vm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[u+g]||v!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=ll;Es=class extends ei{constructor(t,e,n){super(t,e,n)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=va;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;El=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};El.prototype.ValueTypeName="color";Al=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Al.prototype.ValueTypeName="number";Rl=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fa=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};Fa.prototype.ValueTypeName="quaternion";Fa.prototype.InterpolantFactoryMethodSmooth=void 0;As=class extends ei{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=va;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;Cl=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Cl.prototype.ValueTypeName="vector";Pl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gd=new Pl,Il=class{constructor(t){this.manager=t!==void 0?t:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Il.DEFAULT_MATERIAL_NAME="__DEFAULT";Oa=class extends Tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ka=class extends Oa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Lh=new ee,Qf=new Z,td=new Z,Ll=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Qf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qf),td.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(td),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Lh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Nr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Lh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Zo=new Z,Jo=new wn,Di=new Z,as=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zo,Jo,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,Di.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Zo,Jo,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,Di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ys=new Z,ed=new $t,nd=new $t,In=class extends as{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cl*2*Math.atan(Math.tan(lh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ys.x,ys.y).multiplyScalar(-t/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-t/ys.z)}getViewSize(t,e){return this.getViewBounds(t,ed,nd),e.subVectors(nd,ed)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ba=class extends as{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kh=class extends Ll{constructor(){super(new Ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},za=class extends Oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new kh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Pr=-90,Ir=1,os=class extends Tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(Pr,Ir,t,e);s.layers=this.layers,this.add(s);let r=new In(Pr,Ir,t,e);r.layers=this.layers,this.add(r);let a=new In(Pr,Ir,t,e);a.layers=this.layers,this.add(a);let o=new In(Pr,Ir,t,e);o.layers=this.layers,this.add(o);let l=new In(Pr,Ir,t,e);l.layers=this.layers,this.add(l);let c=new In(Pr,Ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Dl=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},mu="\\[\\]\\.:\\/",x0=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",v0="[^"+mu.replace("\\.","")+"]",_0=/((?:WC+[\/:])*)/.source.replace("WC",gu),y0=/(WCOD+)?/.source.replace("WCOD",v0),b0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),M0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),S0=new RegExp("^"+_0+y0+b0+M0+"$"),w0=["material","materials","bones","map"],Ko=["__proto__","constructor","prototype"],Bh=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(x0,"")}static parseTrackName(t){let e=S0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);w0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ko.includes(n)||Ko.includes(e.objectIndex)||Ko.includes(s)||Ko.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Bh;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Uy=new Float32Array(1),Mu=class Mu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Mu.prototype.isMatrix2=!0;zh=Mu;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function up(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function D0(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let v=u[p],m=u[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,u[p]=m)}u.length=p+1;for(let g=0,v=u.length;g<v;g++){let m=u[g];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function wc(i,t,e){return new ir(i,{minFilter:ui,generateMipmaps:t,type:Un,colorSpace:_a,depthBuffer:e})}function Zr(i,t,e){return new Te({name:i,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:un,blending:Qs,depthTest:!1,depthWrite:!1})}function Wd(i){return Zr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xd(i){return Zr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function m1(){return Zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function x1(i,t,e,n,s,r){let a=new Bt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,g=null;function v(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let d=T.mapping;(d===ls||d===Ps||d===Va||d===Ga)&&M.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(M):T=t.get(T)}return T}function m(M){let T=M.background,d=p.get(M);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(M,d));let _=M.backgroundBlurriness;if(d.texture!==T||d.version!==T.pmremVersion||d.blurriness!==_){let y=T.image;if(!(y&&(T.isCubeTexture===!0?y.length===6&&y.includes(void 0)===!1:y.height>0)))return null;g===null&&(g=new Eu(i)),d.renderTarget=g.fromTexture(T,_,d.renderTarget),d.texture!==T&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),T.addEventListener("dispose",d.onTextureDispose),d.texture=T),d.version=T.pmremVersion,d.blurriness=_}return d.renderTarget.texture}function x(M){let T=!1,d=v(M);d===null?P(a,o):d&&d.isColor&&(P(d,1),T=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(M,T){let d=v(T);d&&d.isCubeTexture?(c===void 0&&(c=new we(new rs(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:nr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,y,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(g1.makeRotationFromEuler(T.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fp),c.material.toneMapped=fe.getTransfer(d.colorSpace)!==Se,(h!==d||f!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,f=d.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new we(new Bi(2,2),new Te({name:"BackgroundMaterial",uniforms:nr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=fe.getTransfer(d.colorSpace)!==Se,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||f!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,f=d.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function P(M,T){M.getRGB(bc,pu(i)),e.buffers.color.setClear(bc.r,bc.g,bc.b,T,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(M,T=1){a.set(M),o=T,P(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,P(a,o)},render:x,addToRenderList:w,dispose:E}}function v1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(R,L,N,O,V){let H=!1,U=f(R,O,N,L);r!==U&&(r=U,c(r.object)),H=p(R,O,N,V),H&&g(R,O,N,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,E(R,L,N,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,L,N,O){let V=O.wireframe===!0,H=n[L.id];H===void 0&&(H={},n[L.id]=H);let U=R.isInstancedMesh===!0?R.id:0,K=H[U];K===void 0&&(K={},H[U]=K);let G=K[N.id];G===void 0&&(G={},K[N.id]=G);let Q=G[V];return Q===void 0&&(Q=u(l()),G[V]=Q),Q}function u(R){let L=[],N=[],O=[];for(let V=0;V<e;V++)L[V]=0,N[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:O,object:R,attributes:{},index:null}}function p(R,L,N,O){let V=r.attributes,H=L.attributes,U=0,K=N.getAttributes();for(let G in K)if(K[G].location>=0){let ut=V[G],yt=H[G];if(yt===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(yt=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(yt=R.instanceColor)),ut===void 0||ut.attribute!==yt||yt&&ut.data!==yt.data)return!0;U++}return r.attributesNum!==U||r.index!==O}function g(R,L,N,O){let V={},H=L.attributes,U=0,K=N.getAttributes();for(let G in K)if(K[G].location>=0){let ut=H[G];ut===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(ut=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(ut=R.instanceColor));let yt={};yt.attribute=ut,ut&&ut.data&&(yt.data=ut.data),V[G]=yt,U++}r.attributes=V,r.attributesNum=U,r.index=O}function v(){let R=r.newAttributes;for(let L=0,N=R.length;L<N;L++)R[L]=0}function m(R){x(R,0)}function x(R,L){let N=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;N[R]=1,O[R]===0&&(i.enableVertexAttribArray(R),O[R]=1),V[R]!==L&&(i.vertexAttribDivisor(R,L),V[R]=L)}function w(){let R=r.newAttributes,L=r.enabledAttributes;for(let N=0,O=L.length;N<O;N++)L[N]!==R[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function P(R,L,N,O,V,H,U){U===!0?i.vertexAttribIPointer(R,L,N,V,H):i.vertexAttribPointer(R,L,N,O,V,H)}function E(R,L,N,O){v();let V=O.attributes,H=N.getAttributes(),U=L.defaultAttributeValues;for(let K in H){let G=H[K];if(G.location>=0){let Q=V[K];if(Q===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor)),Q!==void 0){let ut=Q.normalized,yt=Q.itemSize,Pt=t.get(Q);if(Pt===void 0)continue;let lt=Pt.buffer,vt=Pt.type,At=Pt.bytesPerElement,Nt=vt===i.INT||vt===i.UNSIGNED_INT||Q.gpuType===Fl;if(Q.isInterleavedBufferAttribute){let bt=Q.data,Gt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Le=Q.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let zt=0;zt<G.locationSize;zt++)x(G.location+zt,bt.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let zt=0;zt<G.locationSize;zt++)m(G.location+zt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let zt=0;zt<G.locationSize;zt++)P(G.location+zt,yt/G.locationSize,vt,ut,Gt*At,(Le+yt/G.locationSize*zt)*At,Nt)}else{if(Q.isInstancedBufferAttribute){for(let bt=0;bt<G.locationSize;bt++)x(G.location+bt,Q.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let bt=0;bt<G.locationSize;bt++)m(G.location+bt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let bt=0;bt<G.locationSize;bt++)P(G.location+bt,yt/G.locationSize,vt,ut,yt*At,yt/G.locationSize*bt*At,Nt)}}else if(U!==void 0){let ut=U[K];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(G.location,ut);break;case 3:i.vertexAttrib3fv(G.location,ut);break;case 4:i.vertexAttrib4fv(G.location,ut);break;default:i.vertexAttrib1fv(G.location,ut)}}}}w()}function M(){y();for(let R in n){let L=n[R];for(let N in L){let O=L[N];for(let V in O){let H=O[V];for(let U in H)h(H[U].object),delete H[U];delete O[V]}}delete n[R]}}function T(R){if(n[R.id]===void 0)return;let L=n[R.id];for(let N in L){let O=L[N];for(let V in O){let H=O[V];for(let U in H)h(H[U].object),delete H[U];delete O[V]}}delete n[R.id]}function d(R){for(let L in n){let N=n[L];for(let O in N){let V=N[O];if(V[R.id]===void 0)continue;let H=V[R.id];for(let U in H)h(H[U].object),delete H[U];delete V[R.id]}}}function _(R){for(let L in n){let N=n[L],O=R.isInstancedMesh===!0?R.id:0,V=N[O];if(V!==void 0){for(let H in V){let U=V[H];for(let K in U)h(U[K].object),delete U[K];delete V[H]}delete N[O],Object.keys(N).length===0&&delete n[L]}}}function y(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:y,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:d,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function _1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function y1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Ei&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let _=d===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Hn&&d!==Nn&&!_&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:w,maxVaryings:P,maxFragmentUniforms:E,maxSamples:M,samples:T}}function b1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Mi,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,P=w*4,E=x.clippingState||null;l.value=E,E=h(g,u,P,p);for(let M=0;M!==P;++M)E[M]=e[M];x.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let x=p+v*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<x)&&(m=new Float32Array(x));for(let P=0,E=p;P!==v;++P,E+=4)a.copy(f[P]).applyMatrix4(w,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function A1(){return Zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dp}u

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
	`)}function R1(){return Zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pp}},`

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
	`)}function C1(){return Zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${S1}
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
	`)}function P1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Va||p===Ga)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new ir(g.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Va||p===Ga,v=p===ls||p===Ps;if(g||v){let m=e.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Yr(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let w=u.image;return g&&w&&w.height>0||v&&w&&l(w)?(n===null&&(n=new Yr(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===Va?u.mapping=ls:p===Ga&&(u.mapping=Ps),u}function l(u){let p=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function I1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ui("WebGLRenderer: "+n+" extension not supported."),s}}}function L1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function f(g){let v=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let w=v!==null?v.count:m.count-1,P=m.count>=65535?Br:kr,E=new P(Math.ceil(w/3)*6,1),M=E.array;if(v!==null){let d=v.array;x=v.version;for(let _=0,y=0;_<w;_+=3){let b=d[_+0],R=d[_+1],L=d[_+2];M[y++]=b,M[y++]=R,M[y++]=R,M[y++]=L,M[y++]=L,M[y++]=b}}else{x=m.version;for(let d=0,_=0;d<w;d+=3){let y=d+0,b=d+1,R=d+2;M[_++]=y,M[_++]=b,M[_++]=b,M[_++]=R,M[_++]=R,M[_++]=y}}E.version=x;let T=r.get(g);T&&t.remove(T),r.set(g,E)}function u(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function D1(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function N1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U1(i,t,e){let n=new WeakMap,s=new Ae;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let y=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],P=0;p===!0&&(P=1),g===!0&&(P=2),v===!0&&(P=3);let E=o.attributes.position.count*P,M=1;E>t.maxTextureSize&&(M=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let T=new Float32Array(E*M*4*f),d=new Ma(T,E,M,f);d.type=Nn,d.needsUpdate=!0;let _=P*4;for(let b=0;b<f;b++){let R=m[b],L=x[b],N=w[b],O=E*M*4*b;for(let V=0;V<R.count;V++){let H=V*_;p===!0&&(s.fromBufferAttribute(R,V),T[O+H+0]=s.x,T[O+H+1]=s.y,T[O+H+2]=s.z,T[O+H+3]=0),g===!0&&(s.fromBufferAttribute(L,V),T[O+H+4]=s.x,T[O+H+5]=s.y,T[O+H+6]=s.z,T[O+H+7]=0),v===!0&&(s.fromBufferAttribute(N,V),T[O+H+8]=s.x,T[O+H+9]=s.y,T[O+H+10]=s.z,T[O+H+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:d,size:new $t(E,M)},n.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function F1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function k1(i,t,e,n,s,r){let a=new Je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ye;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let f=new _l({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new we(h,f),p=new Ba(-1,1,1,-1,0,1),g=null,v=null,m=!1,x,w=null,P=[],E=!1,M=performance.now();this.setSize=function(T,d){a.setSize(T,d),o!==null&&o.setSize(T,d),l!==null&&l.setSize(T,d);for(let _=0;_<P.length;_++){let y=P[_];y.setSize&&y.setSize(T,d)}},this.setEffects=function(T){P=T,E=P.length>0&&P[0].isRenderPass===!0;let d=a.width,_=a.height;P.length>0&&o===null&&(o=new Je(d,_,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new Je(d,_,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&P.some(b=>b.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new ss(d,_),r===!0&&(c.format=zi,c.type=er)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let b=0;b<P.length;b++){let R=P[b];R.setSize&&R.setSize(d,_),y&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,d){if(m||T.toneMapping===hi&&P.length===0)return!1;if(w=d,d!==null){let _=d.width,y=d.height;(a.width!==_||a.height!==y)&&this.setSize(_,y)}return E===!1&&T.setRenderTarget(a),x=T.toneMapping,T.toneMapping=hi,!0},this.hasRenderPass=function(){return E},this.end=function(T){T.toneMapping=x,m=!0;let d=performance.now(),_=(d-M)/1e3;M=d;let y=a,b=o;for(let R=0;R<P.length;R++){let L=P[R];L.enabled!==!1&&(L.render(T,b,y,_),L.needsSwap!==!1&&(y=b,b=b===o?l:o))}if(g!==T.outputColorSpace||v!==T.toneMapping){g=T.outputColorSpace,v=T.toneMapping,f.defines={},fe.getTransfer(g)===Se&&(f.defines.SRGB_TRANSFER="");let R=O1[v];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(w),T.render(u,p),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}function Jr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yd[s];if(r===void 0&&(r=new Float32Array(s),Yd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ec(i,t){let e=Zd[t];e===void 0&&(e=new Int32Array(t),Zd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function B1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function G1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;jd.set(n),i.uniformMatrix2fv(this.addr,!1,jd),on(e,n)}}function W1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Kd.set(n),i.uniformMatrix3fv(this.addr,!1,Kd),on(e,n)}}function X1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Jd.set(n),i.uniformMatrix4fv(this.addr,!1,Jd),on(e,n)}}function q1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function J1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function K1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function Q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function Ac(i){return i.version===0&&(i.compareFunction=hu,i.needsUpdate=!0),i}function tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ac(gp):r=mp,e.setTexture2D(t||r,s)}function ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_p,s)}function nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ac(xp):r=yp,e.setTextureCube(t||r,s)}function iv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vp,s)}function sv(i){switch(i){case 5126:return B1;case 35664:return z1;case 35665:return H1;case 35666:return V1;case 35674:return G1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return q1;case 35667:case 35671:return $1;case 35668:case 35672:return Y1;case 35669:case 35673:return Z1;case 5125:return J1;case 36294:return K1;case 36295:return j1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}function rv(i,t){i.uniform1fv(this.addr,t)}function av(i,t){let e=Jr(t,this.size,2);i.uniform2fv(this.addr,e)}function ov(i,t){let e=Jr(t,this.size,3);i.uniform3fv(this.addr,e)}function lv(i,t){let e=Jr(t,this.size,4);i.uniform4fv(this.addr,e)}function cv(i,t){let e=Jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hv(i,t){let e=Jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function uv(i,t){let e=Jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fv(i,t){i.uniform1iv(this.addr,t)}function dv(i,t){i.uniform2iv(this.addr,t)}function pv(i,t){i.uniform3iv(this.addr,t)}function mv(i,t){i.uniform4iv(this.addr,t)}function gv(i,t){i.uniform1uiv(this.addr,t)}function xv(i,t){i.uniform2uiv(this.addr,t)}function vv(i,t){i.uniform3uiv(this.addr,t)}function _v(i,t){i.uniform4uiv(this.addr,t)}function yv(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ac(gp):a=mp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function bv(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_p,r[a])}function Mv(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ac(xp):a=yp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Sv(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||vp,r[a])}function wv(i){switch(i){case 5126:return rv;case 35664:return av;case 35665:return ov;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return fv;case 35667:case 35671:return dv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return xv;case 36295:return vv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return Sv}}function Qd(i,t){i.seq.push(t),i.map[t.id]=t}function Tv(i,t,e){let n=i.name,s=n.length;for(wu.lastIndex=0;;){let r=wu.exec(n),a=wu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Qd(e,c===void 0?new Au(o,i,t):new Ru(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Cu(o),Qd(e,f)),e=f}}}function tp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function Rv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Cv(i){fe._getMatrix(ep,fe.workingColorSpace,i);let t=`mat3( ${ep.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case ya:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function np(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Rv(i.getShaderSource(t),o)}else return r}function Pv(i,t){let e=Cv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Lv(i,t){let e=Iv[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Dv(){fe.getLuminanceCoefficients(Mc);let i=Mc.x.toFixed(4),t=Mc.y.toFixed(4),e=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function Uv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ja(i){return i!==""}function ip(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Pu(i){return i.replace(Ov,kv)}function kv(i,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Pu(e)}function rp(i){return i.replace(Bv,zv)}function zv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ap(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Vv(i){return Hv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Wv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function qv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xv[i.combine]||"ENVMAP_BLENDING_NONE"}function $v(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Vv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Wv(e),f=qv(e),u=Nv(e),p=Uv(r),g=s.createProgram(),v,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ja).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ja).join(`
`),m.length>0&&(m+=`
`)):(v=[ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),m=[ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?ie.tonemapping_pars_fragment:"",e.toneMapping!==hi?Lv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Pv("linearToOutputTexel",e.outputColorSpace),Dv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ja).join(`
`)),a=Pu(a),a=ip(a,e),a=sp(a,e),o=Pu(o),o=ip(o,e),o=sp(o,e),a=rp(a),o=rp(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=x+v+a,P=x+m+o,E=tp(s,s.VERTEX_SHADER,w),M=tp(s,s.FRAGMENT_SHADER,P);s.attachShader(g,E),s.attachShader(g,M),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(b){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(E)||"",N=s.getShaderInfoLog(M)||"",O=R.trim(),V=L.trim(),H=N.trim(),U=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,E,M);else{let G=np(s,E,"vertex"),Q=np(s,M,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+O+`
`+G+`
`+Q)}else O!==""?Wt("WebGLProgram: Program Info Log:",O):(V===""||H==="")&&(K=!1);K&&(b.diagnostics={runnable:U,programLog:O,vertexShader:{log:V,prefix:v},fragmentShader:{log:H,prefix:m}})}s.deleteShader(E),s.deleteShader(M),d=new $r(s,g),_=Fv(s,g)}let d;this.getUniforms=function(){return d===void 0&&T(this),d};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(g,Ev)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Av++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=M,this}function Zv(i){return i===Is||i===Ya||i===Za}function Jv(i,t,e,n,s,r){let a=new Sa,o=new Iu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}function g(d,_,y,b,R,L){let N=b.fog,O=R.geometry,V=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?b.environment:null,H=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,U=t.get(d.envMap||V,H),K=u[d.type],G=n.precision;d.precision!==null&&(G=n.getMaxPrecision(d.precision),G!==d.precision&&Wt("WebGLProgram.getParameters:",d.precision,"not supported, using",G,"instead."));let Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ut=Q!==void 0?Q.length:0,yt=0;O.morphAttributes.position!==void 0&&(yt=1),O.morphAttributes.normal!==void 0&&(yt=2),O.morphAttributes.color!==void 0&&(yt=3);let Pt,lt,vt,At;if(K){let Tt=Vi[K];Pt=Tt.vertexShader,lt=Tt.fragmentShader}else{Pt=d.vertexShader,lt=d.fragmentShader;let Tt=o.getVertexShaderStage(d),Qt=o.getFragmentShaderStage(d);o.update(d,Tt,Qt),vt=Tt.id,At=Qt.id}let Nt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Gt=R.isInstancedMesh===!0,Le=R.isBatchedMesh===!0,zt=!!d.map,te=!!d.matcap,ae=!!U,Xt=ae&&U.isPMREMTexture===!0,qe=!!d.aoMap,Re=!!d.lightMap,ge=!!d.bumpMap&&d.wireframe===!1,le=!!d.normalMap,$e=!!d.displacementMap,Ue=!!d.emissiveMap,Ve=!!d.metalnessMap,pn=!!d.roughnessMap,Qe=d.anisotropy>0,X=d.clearcoat>0,Fe=d.diffuseRoughness>0,q=d.dispersion>0,at=d.retroreflectivity>0,J=d.iridescence>0,xt=d.sheen>0,pt=d.transmission>0,ht=Qe&&!!d.anisotropyMap,C=X&&!!d.clearcoatMap,S=X&&!!d.clearcoatNormalMap,z=X&&!!d.clearcoatRoughnessMap,st=Fe&&!!d.diffuseRoughnessMap,D=J&&!!d.iridescenceMap,k=J&&!!d.iridescenceThicknessMap,Y=xt&&!!d.sheenColorMap,F=xt&&!!d.sheenRoughnessMap,B=!!d.specularMap,$=!!d.specularColorMap,ot=!!d.specularIntensityMap,I=pt&&!!d.transmissionMap,j=pt&&!!d.thicknessMap,ct=!!d.gradientMap,ft=!!d.alphaMap,_t=d.alphaTest>0,Et=!!d.alphaHash,Ht=!!d.extensions,gt=hi;d.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(gt=i.toneMapping);let Zt=Xt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ot={shaderID:K,shaderType:d.type,shaderName:d.name,vertexShader:Pt,fragmentShader:lt,defines:d.defines,customVertexShaderID:vt,customFragmentShaderID:At,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:G,batching:Le,batchingColor:Le&&R._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&R.instanceColor!==null,instancingMorph:Gt&&R.morphTexture!==null,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:zt,matcap:te,envMap:ae,envMapMode:ae&&U.mapping,envMapPMREM:Xt,envMapMaxLod:Xt?Zt.length-1:null,envMapSize:Xt?Zt[0].width:null,aoMap:qe,lightMap:Re,bumpMap:ge,normalMap:le,displacementMap:$e,emissiveMap:Ue,normalMapObjectSpace:le&&d.normalMapType===Rd,normalMapTangentSpace:le&&d.normalMapType===_c,packedNormalMap:le&&d.normalMapType===_c&&Zv(d.normalMap.format),metalnessMap:Ve,roughnessMap:pn,anisotropy:Qe,anisotropyMap:ht,clearcoat:X,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:Fe,diffuseRoughnessMap:st,dispersion:q,retroreflection:at,iridescence:J,iridescenceMap:D,iridescenceThicknessMap:k,sheen:xt,sheenColorMap:Y,sheenRoughnessMap:F,specularMap:B,specularColorMap:$,specularIntensityMap:ot,transmission:pt,transmissionMap:I,thicknessMap:j,gradientMap:ct,opaque:d.transparent===!1&&d.blending===Xr&&d.alphaToCoverage===!1,alphaMap:ft,alphaTest:_t,alphaHash:Et,combine:d.combine,mapUv:zt&&p(d.map.channel),aoMapUv:qe&&p(d.aoMap.channel),lightMapUv:Re&&p(d.lightMap.channel),bumpMapUv:ge&&p(d.bumpMap.channel),normalMapUv:le&&p(d.normalMap.channel),displacementMapUv:$e&&p(d.displacementMap.channel),emissiveMapUv:Ue&&p(d.emissiveMap.channel),metalnessMapUv:Ve&&p(d.metalnessMap.channel),roughnessMapUv:pn&&p(d.roughnessMap.channel),anisotropyMapUv:ht&&p(d.anisotropyMap.channel),clearcoatMapUv:C&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:D&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:k&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:Y&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:F&&p(d.sheenRoughnessMap.channel),specularMapUv:B&&p(d.specularMap.channel),specularColorMapUv:$&&p(d.specularColorMap.channel),specularIntensityMapUv:ot&&p(d.specularIntensityMap.channel),transmissionMapUv:I&&p(d.transmissionMap.channel),thicknessMapUv:j&&p(d.thicknessMap.channel),alphaMapUv:ft&&p(d.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(le||Qe),vertexNormals:!!O.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!O.attributes.uv&&(zt||ft),fog:!!N,useFog:d.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||O.attributes.normal===void 0&&le===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:bt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:yt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&y.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:zt&&d.map.isVideoTexture===!0&&fe.getTransfer(d.map.colorSpace)===Se,decodeVideoTextureEmissive:Ue&&d.emissiveMap.isVideoTexture===!0&&fe.getTransfer(d.emissiveMap.colorSpace)===Se,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===En,flipSided:d.side===un,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ht&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&d.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function v(d){let _=[];if(d.shaderID?_.push(d.shaderID):(_.push(d.customVertexShaderID),_.push(d.customFragmentShaderID)),d.defines!==void 0)for(let y in d.defines)_.push(y),_.push(d.defines[y]);return d.isRawShaderMaterial===!1&&(m(_,d),x(_,d)),_.push(d.customProgramCacheKey),_.join()}function m(d,_){d.push(_.precision),d.push(_.outputColorSpace),d.push(_.envMapMode),d.push(_.envMapPMREM),d.push(_.envMapMaxLod),d.push(_.envMapSize),d.push(_.mapUv),d.push(_.alphaMapUv),d.push(_.lightMapUv),d.push(_.aoMapUv),d.push(_.bumpMapUv),d.push(_.normalMapUv),d.push(_.displacementMapUv),d.push(_.emissiveMapUv),d.push(_.metalnessMapUv),d.push(_.roughnessMapUv),d.push(_.anisotropyMapUv),d.push(_.clearcoatMapUv),d.push(_.clearcoatNormalMapUv),d.push(_.clearcoatRoughnessMapUv),d.push(_.diffuseRoughnessMapUv),d.push(_.iridescenceMapUv),d.push(_.iridescenceThicknessMapUv),d.push(_.sheenColorMapUv),d.push(_.sheenRoughnessMapUv),d.push(_.specularMapUv),d.push(_.specularColorMapUv),d.push(_.specularIntensityMapUv),d.push(_.transmissionMapUv),d.push(_.thicknessMapUv),d.push(_.combine),d.push(_.fogExp2),d.push(_.sizeAttenuation),d.push(_.morphTargetsCount),d.push(_.numSunLights),d.push(_.numDirLights),d.push(_.numPointLights),d.push(_.numSpotLights),d.push(_.numSpotLightMaps),d.push(_.numHemiLights),d.push(_.numRectAreaLights),d.push(_.numSunLightShadows),d.push(_.numDirLightShadows),d.push(_.numPointLightShadows),d.push(_.numSpotLightShadows),d.push(_.numSpotLightShadowsWithMaps),d.push(_.numLightProbeGrids),d.push(_.shadowMapType),d.push(_.toneMapping),d.push(_.numClippingPlanes),d.push(_.numClipIntersection),d.push(_.depthPacking)}function x(d,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function w(d){let _=u[d.type],y;if(_){let b=Vi[_];y=Hd.clone(b.uniforms)}else y=d.uniforms;return y}function P(d,_){let y=h.get(_);return y!==void 0?++y.usedTimes:(y=new $v(i,_,d,s),c.push(y),h.set(_,y)),y}function E(d){if(--d.usedTimes===0){let _=c.indexOf(d);c[_]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function M(d){o.remove(d)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:w,acquireProgram:P,releaseProgram:E,releaseShaderCache:M,programs:c,dispose:T}}function Kv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function op(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,v,m,x){let w=i[t];return w===void 0?(w={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:x},i[t]=w):(w.id=u.id,w.object=u,w.geometry=p,w.material=g,w.materialVariant=a(u),w.groupOrder=v,w.renderOrder=u.renderOrder,w.z=m,w.group=x),t++,w}function l(u,p,g,v,m,x,w){w.reversedDepth===!0&&(m=-m);let P=o(u,p,g,v,m,x);g.transmission>0?n.push(P):g.transparent===!0?s.push(P):e.push(P)}function c(u,p,g,v,m,x){let w=o(u,p,g,v,m,x);g.transmission>0?n.unshift(w):g.transparent===!0?s.unshift(w):e.unshift(w)}function h(u,p){e.length>1&&e.sort(u||jv),n.length>1&&n.sort(p||op),s.length>1&&s.sort(p||op)}function f(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Qv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new lp,i.set(n,[a])):s>=r.length?(a=new lp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function t_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new Bt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function e_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function i_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function s_(i){let t=new t_,e=e_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new ee,a=new ee;function o(c){let h=0,f=0,u=0,p=0,g=0,v=0,m=0,x=0,w=0,P=0,E=0,M=0,T=0,d=0,_=0,y=0;c.sort(i_);for(let R=0,L=c.length;R<L;R++){let N=c[R],O=N.color,V=N.intensity,H=N.distance,U=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Is?U=N.shadow.map.texture:U=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=O.r*V,f+=O.g*V,u+=O.b*V;else if(N.isSunLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let G=N.shadow,Q=e.get(N);Q.shadowIntensity=G.intensity,Q.shadowBias=G.bias,Q.shadowNormalBias=G.normalBias,Q.shadowRadius=G.radius,Q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=U;let ut=G.getViewportCount();for(let yt=0;yt<ut;yt++)n.sunShadowMatrix[v+yt]=G.getMatrix(yt),n.sunShadowCascade[v+yt]=G._cascadeData[yt];v+=ut,g++}n.sun[p]=K,p++}else if(N.isDirectionalLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let G=N.shadow,Q=e.get(N);Q.shadowIntensity=G.intensity,Q.shadowBias=G.bias,Q.shadowNormalBias=G.normalBias,Q.shadowRadius=G.radius,Q.shadowMapSize=G.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=N.shadow.matrix,M++}n.directional[m]=K,m++}else if(N.isSpotLight){let K=t.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy(O).multiplyScalar(V),K.distance=H,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,n.spot[w]=K;let G=N.shadow;if(N.map&&(n.spotLightMap[_]=N.map,_++,G.updateMatrices(N),N.castShadow&&y++),n.spotLightMatrix[w]=G.matrix,N.castShadow){let Q=e.get(N);Q.shadowIntensity=G.intensity,Q.shadowBias=G.bias,Q.shadowNormalBias=G.normalBias,Q.shadowRadius=G.radius,Q.shadowMapSize=G.mapSize,n.spotShadow[w]=Q,n.spotShadowMap[w]=U,d++}w++}else if(N.isRectAreaLight){let K=t.get(N);K.color.copy(O).multiplyScalar(V),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),n.rectArea[P]=K,P++}else if(N.isPointLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){let G=N.shadow,Q=e.get(N);Q.shadowIntensity=G.intensity,Q.shadowBias=G.bias,Q.shadowNormalBias=G.normalBias,Q.shadowRadius=G.radius,Q.shadowMapSize=G.mapSize,Q.shadowCameraNear=G.camera.near,Q.shadowCameraFar=G.camera.far,n.pointShadow[x]=Q,n.pointShadowMap[x]=U,n.pointShadowMatrix[x]=N.shadow.matrix,T++}n.point[x]=K,x++}else if(N.isHemisphereLight){let K=t.get(N);K.skyColor.copy(N.color).multiplyScalar(V),K.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[E]=K,E++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let b=n.hash;(b.sunLength!==p||b.directionalLength!==m||b.pointLength!==x||b.spotLength!==w||b.rectAreaLength!==P||b.hemiLength!==E||b.numSunShadows!==g||b.numDirectionalShadows!==M||b.numPointShadows!==T||b.numSpotShadows!==d||b.numSpotMaps!==_)&&(n.sun.length=p,n.directional.length=m,n.spot.length=w,n.rectArea.length=P,n.point.length=x,n.hemi.length=E,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+_-y,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=y,b.sunLength=p,b.directionalLength=m,b.pointLength=x,b.spotLength=w,b.rectAreaLength=P,b.hemiLength=E,b.numSunShadows=g,b.numDirectionalShadows=M,b.numPointShadows=T,b.numSpotShadows=d,b.numSpotMaps=_,n.version=n_++)}function l(c,h){let f=0,u=0,p=0,g=0,v=0,m=0,x=h.matrixWorldInverse;for(let w=0,P=c.length;w<P;w++){let E=c[w];if(E.isSunLight){let M=n.sun[f];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(x),f++}else if(E.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),u++}else if(E.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),g++}else if(E.isRectAreaLight){let M=n.rectArea[v];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(x),a.identity(),r.copy(E.matrixWorld),r.premultiply(x),a.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),v++}else if(E.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(x),p++}else if(E.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function cp(i){let t=new s_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function r_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cp(i),t.set(s,[o])):r>=a.length?(o=new cp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function h_(i,t,e){let n=new Ms,s=new $t,r=new $t,a=new Ae,o=new yl,l=new bl,c={},h=e.maxTextureSize,f={[Rs]:un,[un]:Rs,[En]:En},u=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:a_,fragmentShader:o_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new ye;g.setAttribute("position",new ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new we(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let x=this.type;this.render=function(T,d,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===rd&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ha);let y=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Qs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=x!==this.type;N&&d.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=T.length;O<V;O++){let H=T[O],U=H.shadow;if(U===void 0){Wt("WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let K=U.getFrameExtents();s.multiply(K),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,U.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=G,U.map===null||N===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Wr){if(H.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Je(s.x,s.y,{format:Is,type:Un,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),U.map.texture.name=H.name+".shadowMap",U.map.depthTexture=new ss(s.x,s.y,Nn),U.map.depthTexture.name=H.name+".shadowMapDepth",U.map.depthTexture.format=Fi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ge,U.map.depthTexture.magFilter=Ge}else H.isPointLight?(U.map=new ir(s.x),U.map.depthTexture=new Ca(s.x,Ti)):(U.map=new Je(s.x,s.y),U.map.depthTexture=new ss(s.x,s.y,Ti)),U.map.depthTexture.name=H.name+".shadowMap",U.map.depthTexture.format=Fi,this.type===Ha?(U.map.depthTexture.compareFunction=G?cu:lu,U.map.depthTexture.minFilter=Ln,U.map.depthTexture.magFilter=Ln):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ge,U.map.depthTexture.magFilter=Ge);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let Q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();H.isPointLight!==!0&&U.updateMatrices(H,_);let ut=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:_.layers;for(let yt=0;yt<Q;yt++){let Pt=U.getCamera(yt);if(H.isPointLight){let lt=U.camera,vt=U.matrix,At=H.distance||lt.far;At!==lt.far&&(lt.far=At,lt.updateProjectionMatrix()),Ka.setFromMatrixPosition(H.matrixWorld),lt.position.copy(Ka),Tu.copy(lt.position),Tu.add(l_[yt]),lt.up.copy(c_[yt]),lt.lookAt(Tu),lt.updateMatrixWorld(),vt.makeTranslation(-Ka.x,-Ka.y,-Ka.z),hp.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),U._frustum.setFromProjectionMatrix(hp,lt.coordinateSystem,lt.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(U.map),i.clear());let lt=U.getViewport(yt);a.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),L.viewport(a)}n=U.getFrustum(yt),E(d,_,Pt,H,ut,this.type)}U.isPointLightShadow!==!0&&this.type===Wr&&w(U,_),U.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(y,b,R)};function w(T,d){let _=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Je(s.x,s.y,{format:Is,type:Un}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(d,null,_,u,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(d,null,_,p,v,null)}function P(T,d,_,y){let b=null,R=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)b=R;else if(b=_.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let L=b.uuid,N=d.uuid,O=c[L];O===void 0&&(O={},c[L]=O);let V=O[N];V===void 0&&(V=b.clone(),O[N]=V,d.addEventListener("dispose",M)),b=V}if(b.visible=d.visible,b.wireframe=d.wireframe,y===Wr?b.side=d.shadowSide!==null?d.shadowSide:d.side:b.side=d.shadowSide!==null?d.shadowSide:f[d.side],b.alphaMap=d.alphaMap,b.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,b.map=d.map,b.clipShadows=d.clipShadows,b.clippingPlanes=d.clippingPlanes,b.clipIntersection=d.clipIntersection,b.displacementMap=d.displacementMap,b.displacementScale=d.displacementScale,b.displacementBias=d.displacementBias,b.wireframeLinewidth=d.wireframeLinewidth,b.linewidth=d.linewidth,_.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=i.properties.get(b);L.light=_}return b}function E(T,d,_,y,b,R){if(T.visible===!1)return;if(T.layers.test(b)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===Wr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);let O=t.update(T),V=T.material;if(Array.isArray(V)){let H=O.groups;for(let U=0,K=H.length;U<K;U++){let G=H[U],Q=V[G.materialIndex];if(Q&&Q.visible){let ut=P(T,Q,y,R);T.onBeforeShadow(i,T,d,_,O,ut,G),i.renderBufferDirect(_,null,O,ut,T,G),T.onAfterShadow(i,T,d,_,O,ut,G)}}}else if(V.visible){let H=P(T,V,y,R);T.onBeforeShadow(i,T,d,_,O,H,null),i.renderBufferDirect(_,null,O,H,T,null),T.onAfterShadow(i,T,d,_,O,H,null)}}let N=T.children;for(let O=0,V=N.length;O<V;O++)E(N[O],d,_,y,b,R)}function M(T){T.target.removeEventListener("dispose",M);for(let _ in c){let y=c[_],b=T.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}function u_(i,t){function e(){let I=!1,j=new Ae,ct=null,ft=new Ae(0,0,0,0);return{setMask:function(_t){ct!==_t&&!I&&(i.colorMask(_t,_t,_t,_t),ct=_t)},setLocked:function(_t){I=_t},setClear:function(_t,Et,Ht,gt,Zt){Zt===!0&&(_t*=gt,Et*=gt,Ht*=gt),j.set(_t,Et,Ht,gt),ft.equals(j)===!1&&(i.clearColor(_t,Et,Ht,gt),ft.copy(j))},reset:function(){I=!1,ct=null,ft.set(-1,0,0,0)}}}function n(){let I=!1,j=!1,ct=null,ft=null,_t=null;return{setReversed:function(Et){if(j!==Et){let Ht=t.get("EXT_clip_control");Et?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),j=Et;let gt=_t;_t=null,this.setClear(gt)}},getReversed:function(){return j},setTest:function(Et){Et?bt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(Et){ct!==Et&&!I&&(i.depthMask(Et),ct=Et)},setFunc:function(Et){if(j&&(Et=Bd[Et]),ft!==Et){switch(Et){case tl:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=Et}},setLocked:function(Et){I=Et},setClear:function(Et){_t!==Et&&(_t=Et,j&&(Et=1-Et),i.clearDepth(Et))},reset:function(){I=!1,ct=null,ft=null,_t=null,j=!1}}}function s(){let I=!1,j=null,ct=null,ft=null,_t=null,Et=null,Ht=null,gt=null,Zt=null;return{setTest:function(Ot){I||(Ot?bt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(Ot){j!==Ot&&!I&&(i.stencilMask(Ot),j=Ot)},setFunc:function(Ot,Tt,Qt){(ct!==Ot||ft!==Tt||_t!==Qt)&&(i.stencilFunc(Ot,Tt,Qt),ct=Ot,ft=Tt,_t=Qt)},setOp:function(Ot,Tt,Qt){(Et!==Ot||Ht!==Tt||gt!==Qt)&&(i.stencilOp(Ot,Tt,Qt),Et=Ot,Ht=Tt,gt=Qt)},setLocked:function(Ot){I=Ot},setClear:function(Ot){Zt!==Ot&&(i.clearStencil(Ot),Zt=Ot)},reset:function(){I=!1,j=null,ct=null,ft=null,_t=null,Et=null,Ht=null,gt=null,Zt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,g=[],v=null,m=!1,x=null,w=null,P=null,E=null,M=null,T=null,d=null,_=new Bt(0,0,0),y=0,b=!1,R=null,L=null,N=null,O=null,V=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,K=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=K>=2);let Q=null,ut={},yt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),lt=new Ae().fromArray(yt),vt=new Ae().fromArray(Pt);function At(I,j,ct,ft){let _t=new Uint8Array(4),Et=i.createTexture();i.bindTexture(I,Et),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<ct;Ht++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(j+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return Et}let Nt={};Nt[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(Dr),le(!1),$e(Hh),bt(i.CULL_FACE),Re(Qs);function bt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Gt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Le(I,j){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===j&&u[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),u[i.DRAW_FRAMEBUFFER]=j,u[i.READ_FRAMEBUFFER]=j,!0):u[I]===j?!1:(i.bindFramebuffer(I,j),u[I]=j,!0)}function zt(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function te(I,j){let ct=g,ft=!1;if(I){ct=p.get(j),ct===void 0&&(ct=[],p.set(j,ct));let _t=I.textures;if(ct.length!==_t.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,Ht=_t.length;Et<Ht;Et++)ct[Et]=i.COLOR_ATTACHMENT0+Et;ct.length=_t.length,ft=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,ft=!0);ft&&i.drawBuffers(ct)}function ae(I){return v!==I?(i.useProgram(I),v=I,!0):!1}let Xt={[tr]:i.FUNC_ADD,[od]:i.FUNC_SUBTRACT,[ld]:i.FUNC_REVERSE_SUBTRACT};Xt[cd]=i.MIN,Xt[hd]=i.MAX;let qe={[ud]:i.ZERO,[fd]:i.ONE,[dd]:i.SRC_COLOR,[Wh]:i.SRC_ALPHA,[_d]:i.SRC_ALPHA_SATURATE,[xd]:i.DST_COLOR,[md]:i.DST_ALPHA,[pd]:i.ONE_MINUS_SRC_COLOR,[Xh]:i.ONE_MINUS_SRC_ALPHA,[vd]:i.ONE_MINUS_DST_COLOR,[gd]:i.ONE_MINUS_DST_ALPHA,[yd]:i.CONSTANT_COLOR,[bd]:i.ONE_MINUS_CONSTANT_COLOR,[Md]:i.CONSTANT_ALPHA,[Sd]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(I,j,ct,ft,_t,Et,Ht,gt,Zt,Ot){if(I===Qs){m===!0&&(Gt(i.BLEND),m=!1);return}if(m===!1&&(bt(i.BLEND),m=!0),I!==ad){if(I!==x||Ot!==b){if((w!==tr||M!==tr)&&(i.blendEquation(i.FUNC_ADD),w=tr,M=tr),Ot)switch(I){case Xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cs:i.blendFunc(i.ONE,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",I);break}else switch(I){case Xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vh:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gh:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",I);break}P=null,E=null,T=null,d=null,_.set(0,0,0),y=0,x=I,b=Ot}return}_t=_t||j,Et=Et||ct,Ht=Ht||ft,(j!==w||_t!==M)&&(i.blendEquationSeparate(Xt[j],Xt[_t]),w=j,M=_t),(ct!==P||ft!==E||Et!==T||Ht!==d)&&(i.blendFuncSeparate(qe[ct],qe[ft],qe[Et],qe[Ht]),P=ct,E=ft,T=Et,d=Ht),(gt.equals(_)===!1||Zt!==y)&&(i.blendColor(gt.r,gt.g,gt.b,Zt),_.copy(gt),y=Zt),x=I,b=!1}function ge(I,j){I.side===En?Gt(i.CULL_FACE):bt(i.CULL_FACE);let ct=I.side===un;j&&(ct=!ct),le(ct),I.blending===Xr&&I.transparent===!1?Re(Qs):Re(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ft=I.stencilWrite;o.setTest(ft),ft&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ve(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(I){R!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),R=I)}function $e(I){I!==id?(bt(i.CULL_FACE),I!==L&&(I===Hh?i.cullFace(i.BACK):I===sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),L=I}function Ue(I){I!==N&&(U&&i.lineWidth(I),N=I)}function Ve(I,j,ct){I?(bt(i.POLYGON_OFFSET_FILL),(O!==j||V!==ct)&&(O=j,V=ct,a.getReversed()&&(j=-j,ct=-ct),i.polygonOffset(j,ct))):Gt(i.POLYGON_OFFSET_FILL)}function pn(I){I?bt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function Qe(I){I===void 0&&(I=i.TEXTURE0+H-1),Q!==I&&(i.activeTexture(I),Q=I)}function X(I,j,ct){ct===void 0&&(Q===null?ct=i.TEXTURE0+H-1:ct=Q);let ft=ut[ct];ft===void 0&&(ft={type:void 0,texture:void 0},ut[ct]=ft),(ft.type!==I||ft.texture!==j)&&(Q!==ct&&(i.activeTexture(ct),Q=ct),i.bindTexture(I,j||Nt[I]),ft.type=I,ft.texture=j)}function Fe(){let I=ut[Q];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function q(){try{i.compressedTexImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function J(){try{i.texSubImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function xt(){try{i.texSubImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function pt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function ht(){try{i.compressedTexSubImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function C(){try{i.texStorage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function S(){try{i.texStorage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function z(){try{i.texImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function st(){try{i.texImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function D(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function k(I,j){f[I]!==j&&(i.pixelStorei(I,j),f[I]=j)}function Y(I){lt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),lt.copy(I))}function F(I){vt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),vt.copy(I))}function B(I,j){let ct=c.get(j);ct===void 0&&(ct=new WeakMap,c.set(j,ct));let ft=ct.get(I);ft===void 0&&(ft=i.getUniformBlockIndex(j,I.name),i.uniformBlockBinding(j,ft,ft),ct.set(I,ft))}function $(I,j,ct){let _t=c.get(j).get(I);l[_t]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,ct),l[_t]=ct)}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,ut={},u={},l={},p=new WeakMap,g=[],v=null,m=!1,x=null,w=null,P=null,E=null,M=null,T=null,d=null,_=new Bt(0,0,0),y=0,b=!1,R=null,L=null,N=null,O=null,V=null,lt.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Gt,bindFramebuffer:Le,getBoundFramebuffer:zt,drawBuffers:te,useProgram:ae,setBlending:Re,setMaterial:ge,setFlipSided:le,setCullFace:$e,setLineWidth:Ue,setPolygonOffset:Ve,setScissorTest:pn,activeTexture:Qe,bindTexture:X,unbindTexture:Fe,compressedTexImage2D:q,compressedTexImage3D:at,texImage2D:z,texImage3D:st,pixelStorei:k,getParameter:D,updateUBOMapping:B,uniformBlockBinding:$,texStorage2D:C,texStorage3D:S,texSubImage2D:J,texSubImage3D:xt,compressedTexSubImage2D:pt,compressedTexSubImage3D:ht,scissor:Y,viewport:F,reset:ot}}function f_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $t,h=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,v=new FinalizationRegistry(C=>g.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,S){return m?new OffscreenCanvas(C,S):ba("canvas")}function w(C,S,z){let st=1,D=ht(C);if((D.width>z||D.height>z)&&(st=z/Math.max(D.width,D.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let k=Math.floor(st*D.width),Y=Math.floor(st*D.height);u===void 0&&(u=x(k,Y));let F=S?x(k,Y):u;return F.width=k,F.height=Y,F.getContext("2d").drawImage(C,0,0,k,Y),Wt("WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+k+"x"+Y+")."),F}else return"data"in C&&Wt("WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),C;return C}function P(C){return C.type===Nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function E(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(C,S,z,st,D,k=!1){if(C!==null){if(i[C]!==void 0)return i[C];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y;st&&(Y=t.get("EXT_texture_norm16"),Y||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=S;if(S===i.RED&&(z===i.FLOAT&&(F=i.R32F),z===i.HALF_FLOAT&&(F=i.R16F),z===i.UNSIGNED_BYTE&&(F=i.R8),z===i.UNSIGNED_SHORT&&Y&&(F=Y.R16_EXT),z===i.SHORT&&Y&&(F=Y.R16_SNORM_EXT)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(F=i.R8UI),z===i.UNSIGNED_SHORT&&(F=i.R16UI),z===i.UNSIGNED_INT&&(F=i.R32UI),z===i.BYTE&&(F=i.R8I),z===i.SHORT&&(F=i.R16I),z===i.INT&&(F=i.R32I)),S===i.RG&&(z===i.FLOAT&&(F=i.RG32F),z===i.HALF_FLOAT&&(F=i.RG16F),z===i.UNSIGNED_BYTE&&(F=i.RG8),z===i.UNSIGNED_SHORT&&Y&&(F=Y.RG16_EXT),z===i.SHORT&&Y&&(F=Y.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(F=i.RG8UI),z===i.UNSIGNED_SHORT&&(F=i.RG16UI),z===i.UNSIGNED_INT&&(F=i.RG32UI),z===i.BYTE&&(F=i.RG8I),z===i.SHORT&&(F=i.RG16I),z===i.INT&&(F=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(F=i.RGB8UI),z===i.UNSIGNED_SHORT&&(F=i.RGB16UI),z===i.UNSIGNED_INT&&(F=i.RGB32UI),z===i.BYTE&&(F=i.RGB8I),z===i.SHORT&&(F=i.RGB16I),z===i.INT&&(F=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),z===i.UNSIGNED_INT&&(F=i.RGBA32UI),z===i.BYTE&&(F=i.RGBA8I),z===i.SHORT&&(F=i.RGBA16I),z===i.INT&&(F=i.RGBA32I)),S===i.RGB&&(z===i.UNSIGNED_SHORT&&Y&&(F=Y.RGB16_EXT),z===i.SHORT&&Y&&(F=Y.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),S===i.RGBA){let B=k?ya:fe.getTransfer(D);z===i.FLOAT&&(F=i.RGBA32F),z===i.HALF_FLOAT&&(F=i.RGBA16F),z===i.UNSIGNED_BYTE&&(F=B===Se?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&Y&&(F=Y.RGBA16_EXT),z===i.SHORT&&Y&&(F=Y.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function d(C,S){let z;return C?S===null||S===Ti||S===er?z=i.DEPTH24_STENCIL8:S===Nn?z=i.DEPTH32F_STENCIL8:S===qr&&(z=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ti||S===er?z=i.DEPTH_COMPONENT24:S===Nn?z=i.DEPTH_COMPONENT32F:S===qr&&(z=i.DEPTH_COMPONENT16),z}function _(C,S){return P(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ge&&C.minFilter!==Ln?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function y(C){let S=new WeakRef(C);n.get(C).__ref=S,g.add(S),v.register(C,S,S)}function b(C){let S=n.get(C).__ref;S!==void 0&&(g.delete(S),v.unregister(S))}function R(C){N(C.target)}function L(C){O(C.target)}function N(C){C.removeEventListener("dispose",R),b(C),H(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function O(C){C.removeEventListener("dispose",L),b(C),K(C)}function V(){for(let C of g){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?O(S):N(S))}g.clear(),f.clear()}function H(C){let S=n.get(C);if(S.__webglInit===void 0)return;let z=C.source,st=p.get(z);if(st){let D=st[S.__cacheKey];D.usedTimes--,D.usedTimes===0&&U(C),Object.keys(st).length===0&&p.delete(z)}n.remove(C)}function U(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let z=C.source,st=p.get(z);delete st[S.__cacheKey],a.memory.textures--}function K(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let z=C.depthTexture;if(z&&z.renderTarget===C&&N(z),C.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(S.__webglFramebuffer[D]))for(let k=0;k<S.__webglFramebuffer[D].length;k++)i.deleteFramebuffer(S.__webglFramebuffer[D][k]);else i.deleteFramebuffer(S.__webglFramebuffer[D]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[D])}else{if(Array.isArray(S.__webglFramebuffer))for(let D=0;D<S.__webglFramebuffer.length;D++)i.deleteFramebuffer(S.__webglFramebuffer[D]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let D=0;D<S.__webglColorRenderbuffer.length;D++)S.__webglColorRenderbuffer[D]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[D]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let st=C.textures;for(let D=0,k=st.length;D<k;D++){let Y=n.get(st[D]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(st[D])}n.remove(C)}let G=0;function Q(){G=0}function ut(){return G}function yt(C){G=C}function Pt(){let C=G;return C>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function lt(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function vt(C,S){let z=n.get(C);if(C.isVideoTexture&&xt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let st=C.image;if(st===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(z,C,S);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function At(C,S){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Re(z,C,S);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function Nt(C,S){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Re(z,C,S);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function bt(C,S){let z=n.get(C);if(C.version>0&&z.__version!==C.version){ge(z,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}let Gt={[bs]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[ol]:i.MIRRORED_REPEAT},Le={[Ge]:i.NEAREST,[Ul]:i.NEAREST_MIPMAP_NEAREST,[eu]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[Ed]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},zt={[Pd]:i.NEVER,[hu]:i.ALWAYS,[Id]:i.LESS,[lu]:i.LEQUAL,[Ld]:i.EQUAL,[cu]:i.GEQUAL,[Dd]:i.GREATER,[Nd]:i.NOTEQUAL};function te(C,S){let z=S.magFilter,st=S.minFilter;if(S.type===Nn&&S.format!==Fi&&S.format!==zi&&t.has("OES_texture_float_linear")===!1&&((z!==Ge||st!==Ge&&st!==Ul)&&Ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Ge,st=st!==Ge&&st!==Ln&&S.mipmaps.length>0?Ul:Ge),i.texParameteri(C,i.TEXTURE_WRAP_S,Gt[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Gt[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Gt[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Le[z]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Le[st]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,zt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ge||S.minFilter!==eu&&S.minFilter!==ui||S.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ae(C,S){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",R),y(S));let st=S.source,D=p.get(st);D===void 0&&(D={},p.set(st,D));let k=lt(S);if(k!==C.__cacheKey){D[k]===void 0&&(D[k]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),D[k].usedTimes++;let Y=D[C.__cacheKey];Y!==void 0&&(D[C.__cacheKey].usedTimes--,Y.usedTimes===0&&U(S)),C.__cacheKey=k,C.__webglTexture=D[k].texture}return z}function Xt(C,S,z){return Math.floor(Math.floor(C/z)/S)}function qe(C,S,z,st){let k=C.updateRanges;if(k.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,z,st,S.data);else{k.sort((ot,I)=>ot.start-I.start);let Y=0;for(let ot=1;ot<k.length;ot++){let I=k[Y],j=k[ot],ct=I.start+I.count,ft=Xt(j.start,S.width,4),_t=Xt(I.start,S.width,4);j.start<=ct+1&&ft===_t&&Xt(j.start+j.count-1,S.width,4)===ft?I.count=Math.max(I.count,j.start+j.count-I.start):(++Y,k[Y]=j)}k.length=Y+1;let F=e.getParameter(i.UNPACK_ROW_LENGTH),B=e.getParameter(i.UNPACK_SKIP_PIXELS),$=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ot=0,I=k.length;ot<I;ot++){let j=k[ot],ct=Math.floor(j.start/4),ft=Math.ceil(j.count/4),_t=ct%S.width,Et=Math.floor(ct/S.width),Ht=ft,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,_t,Et,Ht,gt,z,st,S.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,F),e.pixelStorei(i.UNPACK_SKIP_PIXELS,B),e.pixelStorei(i.UNPACK_SKIP_ROWS,$)}}function Re(C,S,z){let st=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(st=i.TEXTURE_3D);let D=ae(C,S),k=S.source;e.bindTexture(st,C.__webglTexture,i.TEXTURE0+z);let Y=n.get(k);if(k.version!==Y.__version||D===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let gt=fe.getPrimaries(fe.workingColorSpace),Zt=S.colorSpace===Ai?null:fe.getPrimaries(S.colorSpace),Ot=S.colorSpace===Ai||gt===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let B=w(S.image,!1,s.maxTextureSize);B=pt(S,B);let $=r.convert(S.format,S.colorSpace),ot=r.convert(S.type),I=T(S.internalFormat,$,ot,S.normalized,S.colorSpace,S.isVideoTexture);te(st,S);let j,ct=S.mipmaps,ft=S.isVideoTexture!==!0,_t=Y.__version===void 0||D===!0,Et=k.dataReady,Ht=_(S,B);if(S.isDepthTexture)I=d(S.format===zi,S.type),_t&&(ft?e.texStorage2D(i.TEXTURE_2D,1,I,B.width,B.height):e.texImage2D(i.TEXTURE_2D,0,I,B.width,B.height,0,$,ot,null));else if(S.isDataTexture)if(ct.length>0){ft&&_t&&e.texStorage2D(i.TEXTURE_2D,Ht,I,ct[0].width,ct[0].height);for(let gt=0,Zt=ct.length;gt<Zt;gt++)j=ct[gt],ft?Et&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,j.width,j.height,$,ot,j.data):e.texImage2D(i.TEXTURE_2D,gt,I,j.width,j.height,0,$,ot,j.data);S.generateMipmaps=!1}else ft?(_t&&e.texStorage2D(i.TEXTURE_2D,Ht,I,B.width,B.height),Et&&qe(S,B,$,ot)):e.texImage2D(i.TEXTURE_2D,0,I,B.width,B.height,0,$,ot,B.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ft&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,I,ct[0].width,ct[0].height,B.depth);for(let gt=0,Zt=ct.length;gt<Zt;gt++)if(j=ct[gt],S.format!==Ei)if($!==null)if(ft){if(Et)if(S.layerUpdates.size>0){let Ot=xu(j.width,j.height,S.format,S.type);for(let Tt of S.layerUpdates){let Qt=j.data.subarray(Tt*Ot/j.data.BYTES_PER_ELEMENT,(Tt+1)*Ot/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Tt,j.width,j.height,1,$,Qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,j.width,j.height,B.depth,$,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,I,j.width,j.height,B.depth,0,j.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,j.width,j.height,B.depth,$,ot,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,I,j.width,j.height,B.depth,0,$,ot,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ft&&_t&&e.texStorage2D(i.TEXTURE_2D,Ht,I,ct[0].width,ct[0].height);for(let gt=0,Zt=ct.length;gt<Zt;gt++)j=ct[gt],S.format!==Ei?$!==null?ft?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,j.width,j.height,$,j.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,I,j.width,j.height,0,j.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Et&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,j.width,j.height,$,ot,j.data):e.texImage2D(i.TEXTURE_2D,gt,I,j.width,j.height,0,$,ot,j.data)}else if(S.isDataArrayTexture)if(ft){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,I,B.width,B.height,B.depth),Et)if(S.layerUpdates.size>0){let gt=xu(B.width,B.height,S.format,S.type);for(let Zt of S.layerUpdates){let Ot=B.data.subarray(Zt*gt/B.data.BYTES_PER_ELEMENT,(Zt+1)*gt/B.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,B.width,B.height,1,$,ot,Ot)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,$,ot,B.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,B.width,B.height,B.depth,0,$,ot,B.data);else if(S.isData3DTexture)ft?(_t&&e.texStorage3D(i.TEXTURE_3D,Ht,I,B.width,B.height,B.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,$,ot,B.data)):e.texImage3D(i.TEXTURE_3D,0,I,B.width,B.height,B.depth,0,$,ot,B.data);else if(S.isFramebufferTexture){if(_t)if(ft)e.texStorage2D(i.TEXTURE_2D,Ht,I,B.width,B.height);else{let gt=B.width,Zt=B.height;for(let Ot=0;Ot<Ht;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,I,gt,Zt,0,$,ot,null),gt>>=1,Zt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let gt=i.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),B.hasAttribute("drawable")||B.setAttribute("drawable",""),B.parentNode!==gt){gt.appendChild(B),f.add(S),gt.onpaint=Qt=>{let ne=Qt.changedElements;for(let xe of f)ne.includes(xe.image)&&(xe.needsUpdate=!0)},gt.requestPaint();return}let Zt;try{Zt=gt.getElementImageDefaultSize(B)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;gt.requestPaint();return}let Ot=Math.ceil(Zt.width),Tt=Math.ceil(Zt.height);if(Ot===0||Tt===0)return;(_t||C.__width!==Ot||C.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ot,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ot,C.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,B,{width:Ot,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ft&&_t){let gt=ht(ct[0]);e.texStorage2D(i.TEXTURE_2D,Ht,I,gt.width,gt.height)}for(let gt=0,Zt=ct.length;gt<Zt;gt++)j=ct[gt],ft?Et&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,$,ot,j):e.texImage2D(i.TEXTURE_2D,gt,I,$,ot,j);S.generateMipmaps=!1}else if(ft){if(_t){let gt=ht(B);e.texStorage2D(i.TEXTURE_2D,Ht,I,gt.width,gt.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,$,ot,B)}else e.texImage2D(i.TEXTURE_2D,0,I,$,ot,B);P(S)&&S.mipmapsAutoUpdate===!0&&E(st),Y.__version=k.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ge(C,S,z){if(S.image.length!==6)return;let st=ae(C,S),D=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);let k=n.get(D);if(D.version!==k.__version||st===!0){e.activeTexture(i.TEXTURE0+z);let Y=fe.getPrimaries(fe.workingColorSpace),F=S.colorSpace===Ai?null:fe.getPrimaries(S.colorSpace),B=S.colorSpace===Ai||Y===F?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let $=S.isCompressedTexture||S.image[0].isCompressedTexture,ot=S.image[0]&&S.image[0].isDataTexture,I=[];for(let Tt=0;Tt<6;Tt++)!$&&!ot?I[Tt]=w(S.image[Tt],!0,s.maxCubemapSize):I[Tt]=ot?S.image[Tt].image:S.image[Tt],I[Tt]=pt(S,I[Tt]);let j=I[0],ct=r.convert(S.format,S.colorSpace),ft=r.convert(S.type),_t=T(S.internalFormat,ct,ft,S.normalized,S.colorSpace),Et=S.isVideoTexture!==!0,Ht=k.__version===void 0||st===!0,gt=D.dataReady,Zt=_(S,j);te(i.TEXTURE_CUBE_MAP,S);let Ot;if(S.isDepthTexture){if(_t=d(S.format===zi,S.type),Ht)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,j.width,j.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,_t,j.width,j.height,0,ct,ft,null)}else if($){Et&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,_t,j.width,j.height);for(let Tt=0;Tt<6;Tt++){Ot=I[Tt].mipmaps;for(let Qt=0;Qt<Ot.length;Qt++){let ne=Ot[Qt];S.format!==Ei?ct!==null?Et?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt,0,0,ne.width,ne.height,ct,ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt,_t,ne.width,ne.height,0,ne.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt,0,0,ne.width,ne.height,ct,ft,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt,_t,ne.width,ne.height,0,ct,ft,ne.data)}}}else{if(Ot=S.mipmaps,Et&&Ht){Ot.length>0&&Zt++;let Tt=ht(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,_t,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(ot){Et?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,I[Tt].width,I[Tt].height,ct,ft,I[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,_t,I[Tt].width,I[Tt].height,0,ct,ft,I[Tt].data);for(let Qt=0;Qt<Ot.length;Qt++){let xe=Ot[Qt].image[Tt].image;Et?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt+1,0,0,xe.width,xe.height,ct,ft,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt+1,_t,xe.width,xe.height,0,ct,ft,xe.data)}}else{Et?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,ct,ft,I[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,_t,ct,ft,I[Tt]);for(let Qt=0;Qt<Ot.length;Qt++){let ne=Ot[Qt];Et?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt+1,0,0,ct,ft,ne.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt+1,_t,ct,ft,ne.image[Tt])}}}P(S)&&S.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),k.__version=D.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function le(C,S,z,st,D,k){let Y=r.convert(z.format,z.colorSpace),F=r.convert(z.type),B=T(z.internalFormat,Y,F,z.normalized,z.colorSpace),$=n.get(S),ot=n.get(z);if(ot.__renderTarget=S,!$.__hasExternalTextures){let I=Math.max(1,S.width>>k),j=Math.max(1,S.height>>k);D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?e.texImage3D(D,k,B,I,j,S.depth,0,Y,F,null):e.texImage2D(D,k,B,I,j,0,Y,F,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),J(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,D,ot.__webglTexture,0,at(S)):(D===i.TEXTURE_2D||D>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,D,ot.__webglTexture,k),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(C,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let st=S.depthTexture,D=st&&st.isDepthTexture?st.type:null,k=d(S.stencilBuffer,D),Y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;J(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(S),k,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(S),k,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,k,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,C)}else{let st=S.textures;for(let D=0;D<st.length;D++){let k=st[D],Y=r.convert(k.format,k.colorSpace),F=r.convert(k.type),B=T(k.internalFormat,Y,F,k.normalized,k.colorSpace);J(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(S),B,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(S),B,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,B,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(C,S,z){let st=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let D=n.get(S.depthTexture);D.__renderTarget=S;let k=st?S.depthTexture.image[0]:S.depthTexture.image;(!D.__webglTexture||k.width!==S.width||k.height!==S.height)&&(k.width=S.width,k.height=S.height,S.depthTexture.needsUpdate=!0),st?bt(S.depthTexture,0):vt(S.depthTexture,0);let Y=D.__webglTexture,F=at(S),B=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,$=S.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Fi)J(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,B,Y,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,$,B,Y,0);else if(S.depthTexture.format===zi)J(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,B,Y,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,$,B,Y,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(C){let S=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let st=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),st){let D=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,st.removeEventListener("dispose",D)};st.addEventListener("dispose",D),S.__depthDisposeCallback=D}S.__boundDepthTexture=st}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let st=0;st<6;st++)Ue(S.__webglFramebuffer[st],C,st);else C.texture.mipmaps.length>0?Ue(S.__webglFramebuffer[0],C,0):Ue(S.__webglFramebuffer,C,0);else if(z){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]===void 0)S.__webglDepthbuffer[st]=i.createRenderbuffer(),$e(S.__webglDepthbuffer[st],C,!1);else{let D=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=S.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,k)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),$e(S.__webglDepthbuffer,C,!1);else{let D=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,k)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pn(C,S,z){let st=n.get(C);S!==void 0&&le(st.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ve(C)}function Qe(C){let S=C.texture,z=n.get(C),st=n.get(S);C.addEventListener("dispose",L),y(C);let D=C.textures,k=C.isWebGLCubeRenderTarget===!0,Y=D.length>1;if(Y||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=S.version,a.memory.textures++),k){z.__webglFramebuffer=[];for(let F=0;F<6;F++)if(S.mipmaps.length>0){z.__webglFramebuffer[F]=[];for(let B=0;B<S.mipmaps.length;B++)z.__webglFramebuffer[F][B]=i.createFramebuffer()}else z.__webglFramebuffer[F]=i.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let F=0;F<S.mipmaps.length;F++)z.__webglFramebuffer[F]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Y)for(let F=0,B=D.length;F<B;F++){let $=n.get(D[F]);$.__webglTexture===void 0&&($.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&J(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let F=0;F<D.length;F++){let B=D[F];z.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[F]);let $=r.convert(B.format,B.colorSpace),ot=r.convert(B.type),I=T(B.internalFormat,$,ot,B.normalized,B.colorSpace,C.isXRRenderTarget===!0),j=at(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,I,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,z.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),$e(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),te(i.TEXTURE_CUBE_MAP,S);for(let F=0;F<6;F++)if(S.mipmaps.length>0)for(let B=0;B<S.mipmaps.length;B++)le(z.__webglFramebuffer[F][B],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,B);else le(z.__webglFramebuffer[F],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);P(S)?E(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Y){for(let F=0,B=D.length;F<B;F++){let $=D[F],ot=n.get($),I=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,ot.__webglTexture),te(I,$),le(z.__webglFramebuffer,C,$,i.COLOR_ATTACHMENT0+F,I,0),P($)&&E(I)}e.unbindTexture()}else{let F=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(F=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,st.__webglTexture),te(F,S),S.mipmaps.length>0)for(let B=0;B<S.mipmaps.length;B++)le(z.__webglFramebuffer[B],C,S,i.COLOR_ATTACHMENT0,F,B);else le(z.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,F,0);P(S)?E(F):S.mipmaps.length>0&&i.texParameteri(F,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ve(C)}function X(C){let S=C.textures;for(let z=0,st=S.length;z<st;z++){let D=S[z];if(P(D)&&D.mipmapsAutoUpdate===!0){let k=M(C),Y=n.get(D).__webglTexture;e.bindTexture(k,Y),E(k),e.unbindTexture()}}}let Fe=[];function q(C){if(C.samples>0){if(J(C)===!1){let S=C.textures,z=C.width,st=C.height,D=i.COLOR_BUFFER_BIT,k=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=n.get(C),F=S.length>1;if(F)for(let $=0;$<S.length;$++)e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let $=0;$<S.length;$++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(D|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(D|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Y.__webglColorRenderbuffer[$]);let ot=n.get(S[$]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,z,st,0,0,z,st,D,i.NEAREST),l===!0&&(Fe.length=0,Fe.push(i.COLOR_ATTACHMENT0+$),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Fe.push(k),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let $=0;$<S.length;$++){e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,Y.__webglColorRenderbuffer[$]);let ot=n.get(S[$]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function at(C){return Math.min(s.maxSamples,C.samples)}function J(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xt(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function pt(C,S){let z=C.colorSpace,st=C.format,D=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==_a&&z!==Ai&&(fe.getTransfer(z)===Se?(st!==Ei||D!==Hn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",z)),S}function ht(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=Q,this.getTextureUnits=ut,this.setTextureUnits=yt,this.setTexture2D=vt,this.setTexture2DArray=At,this.setTexture3D=Nt,this.setTextureCube=bt,this.rebindTextures=pn,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=le,this.useMultisampledRTT=J,this.dispose=V}function d_(i,t){function e(n,s=Ai){let r,a=fe.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ru)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nu)return i.BYTE;if(n===iu)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===Fl)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===au)return i.ALPHA;if(n===ou)return i.RGB;if(n===Ei)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===Bl)return i.RED;if(n===zl)return i.RED_INTEGER;if(n===Is)return i.RG;if(n===Hl)return i.RG_INTEGER;if(n===Vl)return i.RGBA_INTEGER;if(n===Wa||n===Xa||n===qa||n===$a)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gl||n===Wl||n===Xl||n===ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$l||n===Yl||n===Zl||n===Jl||n===Kl||n===Ya||n===jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$l||n===Yl)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jl)return r.COMPRESSED_R11_EAC;if(n===Kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ya)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ql)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dc||n===pc||n===mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===dc)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===xc||n===Za||n===vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function x_(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,pu(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,w,P,E){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),u(m,x),x.isMeshPhysicalMaterial&&p(m,x,E)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),v(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,w,P):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===un&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===un&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let w=t.get(x),P=w.envMap,E=w.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4(g_.makeRotationFromEuler(E)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bp),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,w,P){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*w,m.scale.value=P*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function p(m,x,w){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===un&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){let w=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function v_(i,t,e,n){let s={},r={};function a(w,P){let E=P.program;n.uniformBlockBinding(w,E,s[w.id])}function o(w,P){let E=s[w.id];E===void 0&&(g(w),E=l(w),s[w.id]=E,w.addEventListener("dispose",m));let M=P.program;n.updateUBOMapping(w,M);let T=t.render.frame;r[w.id]!==T&&(c(w),r[w.id]=T)}function l(w){let P=i.createBuffer(),E=w.__size,M=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,E,M),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function c(w){let P=s[w.id],E=w.uniforms,M=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let T=0,d=E.length;T<d;T++){let _=E[T];if(Array.isArray(_))for(let y=0,b=_.length;y<b;y++)h(_[y],T,y,M);else h(_,T,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,P,E,M){if(u(w,P,E,M)===!0){let T=w.__offset,d=w.value;if(Array.isArray(d)){let _=0;for(let y=0;y<d.length;y++){let b=d[y],R=v(b,!0);f(b,w.__data,_),_+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,w.__data)}}function f(w,P,E){typeof w=="number"||typeof w=="boolean"?P[E]=w:w.isMatrix3?(P[E]=w.elements[0],P[E+1]=w.elements[1],P[E+2]=w.elements[2],P[E+3]=0,P[E+4]=w.elements[3],P[E+5]=w.elements[4],P[E+6]=w.elements[5],P[E+7]=0,P[E+8]=w.elements[6],P[E+9]=w.elements[7],P[E+10]=w.elements[8],P[E+11]=0):ArrayBuffer.isView(w)?P.set(w.subarray(0,P.length-E),E):w.toArray(P,E)}function u(w,P,E,M){let T=w.value,d=P+"_"+E;if(Array.isArray(T)){M[d]===void 0&&(M[d]=[]);let _=M[d],y=!1;for(let b=0;b<T.length;b++)p(T[b],_,b)===!0&&(y=!0);return y}return p(T,M,d)}function p(w,P,E){if(P[E]===void 0)return typeof w=="number"||typeof w=="boolean"?P[E]=w:ArrayBuffer.isView(w)?P[E]=w.slice():P[E]=w.clone(),!0;{let M=P[E];if(typeof w=="number"||typeof w=="boolean"){if(M!==w)return P[E]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(M.equals(w)===!1)return M.copy(w),!0}}return!1}function g(w){let P=w.uniforms,E=0,M=16;for(let d=0,_=P.length;d<_;d++){let y=Array.isArray(P[d])?P[d]:[P[d]];for(let b=0,R=y.length;b<R;b++){let L=y[b],N=Array.isArray(L.value)?L.value:[L.value],O=Array.isArray(P[d])||Array.isArray(L.value),V=E;for(let U=0,K=N.length;U<K;U++){let G=N[U],Q=v(G,O),ut=E%M,yt=ut%Q.boundary,Pt=ut+yt;E+=yt,Pt!==0&&M-Pt<Q.storage&&(E+=M-Pt),U===0&&(V=E),E+=Q.storage}let H=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new H((E-V)/Float32Array.BYTES_PER_ELEMENT),L.__offset=V}}let T=E%M;return T>0&&(E+=M-T),w.__size=E,w.__cache={},this}function v(w,P){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=16,E.storage=48):w.isMatrix4?(E.boundary=16,E.storage=64):w.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(E.boundary=16,E.storage=w.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",w),P===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(w){let P=w.target;P.removeEventListener("dispose",m),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function x(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:x}}function y_(){return Hi===null&&(Hi=new Ea(__,16,16,Is,Un),Hi.name="DFG_LUT",Hi.minFilter=Ln,Hi.magFilter=Ln,Hi.wrapS=Ni,Hi.wrapT=Ni,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var N0,U0,F0,O0,k0,B0,z0,H0,V0,G0,W0,X0,q0,$0,Y0,Z0,J0,K0,j0,Q0,tg,eg,ng,ig,sg,rg,ag,og,lg,cg,hg,ug,fg,dg,pg,mg,gg,xg,vg,_g,yg,bg,Mg,Sg,wg,Tg,Eg,Ag,Rg,Cg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,Og,kg,Bg,zg,Hg,Vg,Gg,Wg,Xg,qg,$g,Yg,Zg,Jg,Kg,jg,Qg,tx,ex,nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,vx,_x,yx,bx,Mx,Sx,wx,Tx,Ex,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nx,Ux,Fx,Ox,kx,Bx,zx,Hx,Vx,Gx,Wx,Xx,qx,$x,Yx,Zx,Jx,Kx,jx,Qx,t1,e1,n1,i1,s1,r1,a1,o1,l1,c1,h1,u1,f1,ie,ir,Sc,d1,qd,p1,Eu,Rt,Vi,bc,g1,fp,$d,M1,S1,dp,pp,w1,T1,E1,Yr,O1,mp,gp,xp,vp,_p,yp,Yd,Zd,Jd,Kd,jd,Au,Ru,Cu,wu,$r,Ev,Av,ep,Iv,Mc,Ov,Bv,Hv,Gv,Xv,Yv,Iu,Lu,n_,a_,o_,l_,c_,hp,Ka,Tu,p_,m_,Du,Nu,g_,bp,__,Hi,Tc,cs=qs(()=>{Su();Su();N0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U0=`#ifdef USE_ALPHAHASH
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
#endif`,F0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z0=`#ifdef USE_AOMAP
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
#endif`,H0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V0=`#ifdef USE_BATCHING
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
#endif`,G0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$0=`#ifdef USE_IRIDESCENCE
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
#endif`,Y0=`#ifdef USE_BUMPMAP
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ig=`#define PI 3.141592653589793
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
} // validated`,sg=`vec3 transformedNormal = objectNormal;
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
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",hg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ug=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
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
}`,bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tg=`#ifdef USE_ANISOTROPY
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
#endif`,Eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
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
#endif`,Ig=`uniform sampler2D dfgLUT;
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
}`,Lg=`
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ug=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$g=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Jg=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nx=`#ifdef USE_NORMALMAP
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
#endif`,ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vx=`float getShadowMask() {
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
}`,_x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,Sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nx=`uniform sampler2D t2D;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`uniform float backgroundBlurriness;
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`#include <common>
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
}`,zx=`#if DEPTH_PACKING == 3200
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
}`,Hx=`#define DISTANCE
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
}`,Vx=`#define DISTANCE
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`uniform float scale;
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
}`,qx=`uniform vec3 diffuse;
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
}`,$x=`#include <common>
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#define LAMBERT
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
}`,Jx=`#define LAMBERT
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
}`,Kx=`#define MATCAP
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
}`,jx=`#define MATCAP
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
}`,Qx=`#define NORMAL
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
}`,t1=`#define NORMAL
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
}`,e1=`#define PHONG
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
}`,n1=`#define PHONG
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
}`,i1=`#define STANDARD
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
}`,s1=`#define STANDARD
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
}`,r1=`#define TOON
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
}`,a1=`#define TOON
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
}`,o1=`uniform float size;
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
}`,l1=`uniform vec3 diffuse;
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
}`,c1=`#include <common>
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
}`,h1=`uniform vec3 color;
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
}`,u1=`uniform float rotation;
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
}`,f1=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:N0,alphahash_pars_fragment:U0,alphamap_fragment:F0,alphamap_pars_fragment:O0,alphatest_fragment:k0,alphatest_pars_fragment:B0,aomap_fragment:z0,aomap_pars_fragment:H0,batching_pars_vertex:V0,batching_vertex:G0,begin_vertex:W0,beginnormal_vertex:X0,bsdfs:q0,iridescence_fragment:$0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:j0,color_fragment:Q0,color_pars_fragment:tg,color_pars_vertex:eg,color_vertex:ng,common:ig,defaultnormal_vertex:sg,displacementmap_pars_vertex:rg,displacementmap_vertex:ag,emissivemap_fragment:og,emissivemap_pars_fragment:lg,colorspace_fragment:cg,colorspace_pars_fragment:hg,envmap_fragment:ug,envmap_common_pars_fragment:fg,envmap_pars_fragment:dg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:Tg,envmap_vertex:mg,fog_vertex:gg,fog_pars_vertex:xg,fog_fragment:vg,fog_pars_fragment:_g,gradientmap_pars_fragment:yg,lightmap_pars_fragment:bg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Sg,lights_pars_begin:wg,lights_toon_fragment:Eg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Rg,lights_phong_pars_fragment:Cg,lights_physical_fragment:Pg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Lg,lights_fragment_maps:Dg,lights_fragment_end:Ng,lightprobes_pars_fragment:Ug,logdepthbuf_fragment:Fg,logdepthbuf_pars_fragment:Og,logdepthbuf_pars_vertex:kg,logdepthbuf_vertex:Bg,map_fragment:zg,map_pars_fragment:Hg,map_particle_fragment:Vg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:Xg,morphinstance_vertex:qg,morphcolor_vertex:$g,morphnormal_vertex:Yg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Jg,normal_fragment_begin:Kg,normal_fragment_maps:jg,normal_pars_fragment:Qg,normal_pars_vertex:tx,normal_vertex:ex,normalmap_pars_fragment:nx,clearcoat_normal_fragment_begin:ix,clearcoat_normal_fragment_maps:sx,clearcoat_pars_fragment:rx,iridescence_pars_fragment:ax,opaque_fragment:ox,packing:lx,premultiplied_alpha_fragment:cx,project_vertex:hx,dithering_fragment:ux,dithering_pars_fragment:fx,roughnessmap_fragment:dx,roughnessmap_pars_fragment:px,shadowmap_pars_fragment:mx,shadowmap_pars_vertex:gx,shadowmap_vertex:xx,shadowmask_pars_fragment:vx,skinbase_vertex:_x,skinning_pars_vertex:yx,skinning_vertex:bx,skinnormal_vertex:Mx,specularmap_fragment:Sx,specularmap_pars_fragment:wx,tonemapping_fragment:Tx,tonemapping_pars_fragment:Ex,transmission_fragment:Ax,transmission_pars_fragment:Rx,uv_pars_fragment:Cx,uv_pars_vertex:Px,uv_vertex:Ix,worldpos_vertex:Lx,background_vert:Dx,background_frag:Nx,backgroundCube_vert:Ux,backgroundCube_frag:Fx,cube_vert:Ox,cube_frag:kx,depth_vert:Bx,depth_frag:zx,distance_vert:Hx,distance_frag:Vx,equirect_vert:Gx,equirect_frag:Wx,linedashed_vert:Xx,linedashed_frag:qx,meshbasic_vert:$x,meshbasic_frag:Yx,meshlambert_vert:Zx,meshlambert_frag:Jx,meshmatcap_vert:Kx,meshmatcap_frag:jx,meshnormal_vert:Qx,meshnormal_frag:t1,meshphong_vert:e1,meshphong_frag:n1,meshphysical_vert:i1,meshphysical_frag:s1,meshtoon_vert:r1,meshtoon_frag:a1,points_vert:o1,points_frag:l1,shadow_vert:c1,shadow_frag:h1,sprite_vert:u1,sprite_frag:f1},ir=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rs(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Qs});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===ui&&(e.minFilter=Ln),new os(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Sc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new os(1,10,null),this._boxMesh=new we(new rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ls||t.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};d1=256,qd=256,p1=512,Eu=class{constructor(t){this._cubeMapGenerator=new Sc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(yc(6/r),16),d1),o=Math.min(2*a,qd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=wc(a,!1,!1),n.texture.minFilter=Ln);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=m1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ls||t.mapping===Ps?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(yc(s),qd),p1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Rt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Vi={basic:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:An([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:An([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:An([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:An([Rt.points,Rt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:An([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:An([Rt.common,Rt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:An([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:An([Rt.sprite,Rt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:An([Rt.common,Rt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:An([Rt.lights,Rt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Vi.physical={uniforms:An([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};bc={r:0,b:0,g:0},g1=new ee,fp=new Jt;fp.set(-1,0,0,0,1,0,0,0,1);$d=256,M1=3,S1=20,dp=256,pp=16,w1=3,T1=new Z,E1=new Bt,Yr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=T1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(E1));let m=new os(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($d,yc(t))}_fromTexture(t,e){t.mapping===ls||t.mapping===Ps?this._setSize(t.image.length===0?$d:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=wc(t,!1,!1),n=Math.log2(t)-M1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=A1(),this._integrationMaterial=R1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-w1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(dp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=C1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};O1={[$h]:"LINEAR_TONE_MAPPING",[Yh]:"REINHARD_TONE_MAPPING",[Zh]:"CINEON_TONE_MAPPING",[Jh]:"ACES_FILMIC_TONE_MAPPING",[jh]:"AGX_TONE_MAPPING",[Qh]:"NEUTRAL_TONE_MAPPING",[Kh]:"CUSTOM_TONE_MAPPING"};mp=new mn,gp=new ss(1,1),xp=new Ca(1),vp=new Ma,_p=new fl,yp=new Ra,Yd=[],Zd=[],Jd=new Float32Array(16),Kd=new Float32Array(9),jd=new Float32Array(4);Au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sv(e.type)}},Ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wv(e.type)}},Cu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},wu=/(\w+)(\])?(\[|\.)?/g;$r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Tv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};Ev=37297,Av=0;ep=new Jt;Iv={[$h]:"Linear",[Yh]:"Reinhard",[Zh]:"Cineon",[Jh]:"ACESFilmic",[jh]:"AgX",[Qh]:"Neutral",[Kh]:"Custom"};Mc=new Z;Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;Bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Hv={[Ha]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};Gv={[Ps]:"ENVMAP_MODE_REFRACTION"};Xv={[qh]:"ENVMAP_BLENDING_MULTIPLY",[wd]:"ENVMAP_BLENDING_MIX",[Td]:"ENVMAP_BLENDING_ADD"};Yv=0,Iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lu(t),e.set(t,n)),n}},Lu=class{constructor(t){this.id=Yv++,this.code=t,this.usedTimes=0}};n_=0;a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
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
}`,l_=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],c_=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],hp=new ee,Ka=new Z,Tu=new Z;p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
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

}`,Du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Te({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nu=class extends Oi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new Du,x={},w=e.getContextAttributes(),P=null,E=null,M=[],T=[],d=new $t,_=null,y=null,b=new In;b.viewport=new Ae;let R=new In;R.viewport=new Ae;let L=[b,R],N=new Dl,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let vt=M[lt];return vt===void 0&&(vt=new Or,M[lt]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(lt){let vt=M[lt];return vt===void 0&&(vt=new Or,M[lt]=vt),vt.getGripSpace()},this.getHand=function(lt){let vt=M[lt];return vt===void 0&&(vt=new Or,M[lt]=vt),vt.getHandSpace()};function H(lt){let vt=T.indexOf(lt.inputSource);if(vt===-1)return;let At=M[vt];At!==void 0&&(At.update(lt.inputSource,lt.frame,c||a),At.dispatchEvent({type:lt.type,data:lt.inputSource}))}function U(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",K);for(let lt=0;lt<M.length;lt++){let vt=T[lt];vt!==null&&(T[lt]=null,M[lt].disconnect(vt))}O=null,V=null,m.reset();for(let lt in x)delete x[lt];if(t.setRenderTarget(P),p=null,u=null,f=null,s=null,E=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(d.width,d.height,!1),y!==null){let lt=y.camera;lt.fov=y.fov,lt.zoom=y.zoom,lt.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){o=lt,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(lt){c=lt},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",U),s.addEventListener("inputsourceschange",K),w.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(d),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Nt=null,bt=null;w.depth&&(bt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=w.stencil?zi:Fi,Nt=w.stencil?er:Ti);let Gt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new Je(u.textureWidth,u.textureHeight,{format:Ei,type:Hn,depthTexture:new ss(u.textureWidth,u.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let At={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Je(p.framebufferWidth,p.framebufferHeight,{format:Ei,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(lt){for(let vt=0;vt<lt.removed.length;vt++){let At=lt.removed[vt],Nt=T.indexOf(At);Nt>=0&&(T[Nt]=null,M[Nt].disconnect(At))}for(let vt=0;vt<lt.added.length;vt++){let At=lt.added[vt],Nt=T.indexOf(At);if(Nt===-1){for(let Gt=0;Gt<M.length;Gt++)if(Gt>=T.length){T.push(At),Nt=Gt;break}else if(T[Gt]===null){T[Gt]=At,Nt=Gt;break}if(Nt===-1)break}let bt=M[Nt];bt&&bt.connect(At)}}function G(lt,vt){vt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(vt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let vt=lt.near,At=lt.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),N.near=R.near=b.near=vt,N.far=R.far=b.far=At,(O!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,V=N.far),N.layers.mask=lt.layers.mask|6,b.layers.mask=N.layers.mask&-5,R.layers.mask=N.layers.mask&-3;let Nt=lt.parent,bt=N.cameras;G(N,Nt);for(let Gt=0;Gt<bt.length;Gt++)G(bt[Gt],Nt);N.projectionMatrix.copy(b.projectionMatrix),N.projectionMatrixInverse.copy(b.projectionMatrixInverse),y===null&&lt.isPerspectiveCamera&&(y={camera:lt,fov:lt.fov,zoom:lt.zoom}),Q(lt,N,Nt)};function Q(lt,vt,At){At===null?lt.matrix.copy(vt.matrixWorld):(lt.matrix.copy(At.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(vt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(vt.projectionMatrix),lt.projectionMatrixInverse.copy(vt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=cl*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(lt){l=lt,u!==null&&(u.fixedFoveation=lt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=lt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(lt){return x[lt]};let ut=null;function yt(lt,vt){if(h=vt.getViewerPose(c||a),g=vt,h!==null){let At=h.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let Nt=!1;At.length!==N.cameras.length&&(N.cameras.length=0,Nt=!0);for(let zt=0;zt<At.length;zt++){let te=At[zt],ae=null;if(p!==null)ae=p.getViewport(te);else{let qe=f.getViewSubImage(u,te);ae=qe.viewport,zt===0&&(t.setRenderTargetTextures(E,qe.colorTexture,qe.depthStencilTexture),t.setRenderTarget(E))}let Xt=L[zt];Xt===void 0&&(Xt=new In,Xt.layers.enable(zt),Xt.viewport=new Ae,L[zt]=Xt),Xt.matrix.fromArray(te.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(te.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(ae.x,ae.y,ae.width,ae.height),zt===0&&(N.matrix.copy(Xt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Nt===!0&&N.cameras.push(Xt)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let zt=f.getDepthInformation(At[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,s.renderState)}if(bt&&bt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let zt=0;zt<At.length;zt++){let te=At[zt].camera;if(te){let ae=x[te];ae||(ae=new Pa,x[te]=ae);let Xt=f.getCameraImage(te);ae.sourceTexture=Xt}}}}for(let At=0;At<M.length;At++){let Nt=T[At],bt=M[At];Nt!==null&&bt!==void 0&&bt.update(Nt,vt,c||a)}ut&&ut(lt,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),g=null}let Pt=new up;Pt.setAnimationLoop(yt),this.setAnimationLoop=function(lt){ut=lt},this.dispose=function(){}}},g_=new ee,bp=new Jt;bp.set(-1,0,0,0,1,0,0,0,1);__=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;Tc=class{constructor(t={}){let{canvas:e=Fd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Hn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=p,m=new Set([Vl,Hl,zl]),x=new Set([Hn,Ti,qr,er,Ol,kl]),w=new Uint32Array(4),P=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,T=null,d=[],_=[],y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,R=!1,L=null,N=null,O=null,V=null;this._outputColorSpace=sn;let H=0,U=0,K=null,G=-1,Q=null,ut=new Ae,yt=new Ae,Pt=null,lt=new Bt(0),vt=0,At=e.width,Nt=e.height,bt=1,Gt=null,Le=null,zt=new Ae(0,0,At,Nt),te=new Ae(0,0,At,Nt),ae=!1,Xt=new Ms,qe=new dl,Re=!1,ge=!1,le=new ee,$e=new Z,Ue=new Ae,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pn=!1;function Qe(){return K===null?bt:1}let X=n;function Fe(A,W){return e.getContext(A,W)}let q,at,J,xt,pt,ht,C,S,z,st,D,k,Y,F,B,$,ot,I,j,ct,ft,_t,Et;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),X===null){let W="webgl2";if(X=Fe(W,A),X===null)throw Fe(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(A){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),qt("WebGLRenderer: "+A.message),A}function Ht(){q=new I1(X),q.init(),ft=new d_(X,q),at=new y1(X,q,t,ft),J=new u_(X,q),at.reversedDepthBuffer&&u&&J.buffers.depth.setReversed(!0),N=X.createFramebuffer(),O=X.createFramebuffer(),V=X.createFramebuffer(),xt=new N1(X),pt=new Kv,ht=new f_(X,q,J,pt,at,ft,xt),C=new P1(b),S=new D0(X),_t=new v1(X,S),z=new L1(X,S,xt,_t),st=new F1(X,z,S,_t,xt),I=new U1(X,at,ht),B=new b1(pt),D=new Jv(b,C,q,at,_t,B),k=new x_(b,pt),Y=new Qv,F=new r_(q),ot=new x1(b,C,J,st,g,l),$=new h_(b,st,at),Et=new v_(X,xt,at,J),j=new _1(X,q,xt),ct=new D1(X,q,xt),xt.programs=D.programs,b.capabilities=at,b.extensions=q,b.properties=pt,b.renderLists=Y,b.shadowMap=$,b.state=J,b.info=xt}v!==Hn&&(y=new k1(v,e.width,e.height,o,s,r));let gt=new Nu(b,X);this.xr=gt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let A=q.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=q.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(A){A===void 0||A===bt||(bt=A,this.setSize(At,Nt,!1))},this.getSize=function(A){return A.set(At,Nt)},this.setSize=function(A,W,rt=!0){if(gt.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=A,Nt=W,e.width=Math.floor(A*bt),e.height=Math.floor(W*bt),rt===!0&&(e.style.width=A+"px",e.style.height=W+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(At*bt,Nt*bt).floor()},this.setDrawingBufferSize=function(A,W,rt){At=A,Nt=W,bt=rt,e.width=Math.floor(A*rt),e.height=Math.floor(W*rt),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(v===Hn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ut)},this.getViewport=function(A){return A.copy(zt)},this.setViewport=function(A,W,rt,tt){A.isVector4?zt.set(A.x,A.y,A.z,A.w):zt.set(A,W,rt,tt),J.viewport(ut.copy(zt).multiplyScalar(Qe()).round())},this.getScissor=function(A){return A.copy(te)},this.setScissor=function(A,W,rt,tt){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,W,rt,tt),J.scissor(yt.copy(te).multiplyScalar(Qe()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(A){J.setScissorTest(ae=A)},this.setOpaqueSort=function(A){Gt=A},this.setTransparentSort=function(A){Le=A},this.getClearColor=function(A){return A.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,rt=!0){let tt=0;if(A){let et=!1;if(K!==null){let St=K.texture.format;et=m.has(St)}if(et){let St=K.texture.type,Ut=x.has(St),wt=ot.getClearColor(),Ct=ot.getClearAlpha(),Vt=wt.r,Yt=wt.g,ue=wt.b;Ut?(w[0]=Vt,w[1]=Yt,w[2]=ue,w[3]=Ct,X.clearBufferuiv(X.COLOR,0,w)):(P[0]=Vt,P[1]=Yt,P[2]=ue,P[3]=Ct,X.clearBufferiv(X.COLOR,0,P))}else tt|=X.COLOR_BUFFER_BIT}W&&(tt|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(tt|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&X.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),y!==null&&y.dispose(),ot.dispose(),Y.dispose(),F.dispose(),ht.dispose(),pt.dispose(),C.dispose(),st.dispose(),z.dispose(),_t.dispose(),Et.dispose(),D.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",ri),gt.removeEventListener("sessionend",Gs),gi.stop()};function Zt(A){A.preventDefault(),fu("WebGLRenderer: Context Lost."),R=!0}function Ot(){fu("WebGLRenderer: Context Restored."),R=!1;let A=xt.autoReset,W=$.enabled,rt=$.autoUpdate,tt=$.needsUpdate,et=$.type;Ht(),xt.autoReset=A,$.enabled=W,$.autoUpdate=rt,$.needsUpdate=tt,$.type=et}function Tt(A){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Qt(A){let W=A.target;W.removeEventListener("dispose",Qt),ne(W)}function ne(A){xe(A),pt.remove(A)}function xe(A){let W=pt.get(A).programs;W!==void 0&&(W.forEach(function(rt){D.releaseProgram(rt)}),(A.isShaderMaterial||A.isNodeMaterial)&&D.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,rt,tt,et,St){W===null&&(W=Ve);let Ut=et.isMesh&&et.matrixWorld.determinantAffine()<0,wt=Um(A,W,rt,tt,et);J.setMaterial(tt,Ut);let Ct=rt.index,Vt=1;if(tt.wireframe===!0){if(Ct=z.getWireframeAttribute(rt),Ct===void 0)return;Vt=2}let Yt=rt.drawRange,ue=rt.attributes.position,kt=Yt.start*Vt,oe=(Yt.start+Yt.count)*Vt;St!==null&&(kt=Math.max(kt,St.start*Vt),oe=Math.min(oe,(St.start+St.count)*Vt)),Ct!==null?(kt=Math.max(kt,0),oe=Math.min(oe,Ct.count)):ue!=null&&(kt=Math.max(kt,0),oe=Math.min(oe,ue.count));let Ye=oe-kt;if(Ye<0||Ye===1/0)return;_t.setup(et,tt,wt,rt,Ct);let De,Ce=j;if(Ct!==null&&(De=S.get(Ct),Ce=ct,Ce.setIndex(De)),et.isMesh)tt.wireframe===!0?(J.setLineWidth(tt.wireframeLinewidth*Qe()),Ce.setMode(X.LINES)):Ce.setMode(X.TRIANGLES);else if(et.isLine){let yn=tt.linewidth;yn===void 0&&(yn=1),J.setLineWidth(yn*Qe()),et.isLineSegments?Ce.setMode(X.LINES):et.isLineLoop?Ce.setMode(X.LINE_LOOP):Ce.setMode(X.LINE_STRIP)}else et.isPoints?Ce.setMode(X.POINTS):et.isSprite&&Ce.setMode(X.TRIANGLES);if(et.isBatchedMesh)if(q.get("WEBGL_multi_draw"))Ce.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let yn=et._multiDrawStarts,Ft=et._multiDrawCounts,Pn=et._multiDrawCount,be=Ct?S.get(Ct).bytesPerElement:1,Ws=pt.get(tt).currentProgram.getUniforms();for(let bn=0;bn<Pn;bn++)Ws.setValue(X,"_gl_DrawID",bn),Ce.render(yn[bn]/be,Ft[bn])}else if(et.isInstancedMesh)Ce.renderInstances(kt,Ye,et.count);else if(rt.isInstancedBufferGeometry){let yn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ft=Math.min(rt.instanceCount,yn);Ce.renderInstances(kt,Ye,Ft)}else Ce.render(kt,Ye)};function mi(A,W,rt,tt){L!==null&&A.isNodeMaterial&&L.setObject(tt,A),Re===!0&&B.setState(A,rt,!1),A.transparent===!0&&A.side===En&&A.forceSinglePass===!1?(A.side=un,A.needsUpdate=!0,ha(A,W,tt),A.side=Rs,A.needsUpdate=!0,ha(A,W,tt),A.side=En):ha(A,W,tt)}this.compile=function(A,W,rt=null){rt===null&&(rt=A),L!==null&&L.renderStart(A,W,rt),T=F.get(rt),T.init(W),_.push(T),rt.traverseVisible(function(et){et.isLight&&et.layers.test(W.layers)&&(T.pushLight(et),et.castShadow&&T.pushShadow(et))}),A!==rt&&A.traverseVisible(function(et){et.isLight&&et.layers.test(W.layers)&&(T.pushLight(et),et.castShadow&&T.pushShadow(et))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),ge=this.localClippingEnabled,Re=B.init(this.clippingPlanes,ge),Re===!0&&B.setGlobalState(this.clippingPlanes,W),L!==null&&$.render(T.state.shadowsArray,rt,W);let tt=new Set;return A.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let St=et.material;if(St)if(Array.isArray(St))for(let Ut=0;Ut<St.length;Ut++){let wt=St[Ut];mi(wt,rt,W,et),tt.add(wt)}else mi(St,rt,W,et),tt.add(St)}),T=_.pop(),L!==null&&L.renderEnd(),tt},this.compileAsync=function(A,W,rt=null){let tt=this.compile(A,W,rt);return new Promise(et=>{function St(){if(tt.forEach(function(Ut){let Ct=pt.get(Ut).currentProgram;(Ct===void 0||Ct.isReady())&&tt.delete(Ut)}),tt.size===0){et(A);return}setTimeout(St,10)}q.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let cn=null;function ms(A){cn&&cn(A)}function ri(){gi.stop()}function Gs(){gi.start()}let gi=new up;gi.setAnimationLoop(ms),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(A){cn=A,gt.setAnimationLoop(A),A===null?gi.stop():gi.start()},gt.addEventListener("sessionstart",ri),gt.addEventListener("sessionend",Gs),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(A,W);let rt=gt.enabled===!0&&gt.isPresenting===!0,tt=y!==null&&(K===null||rt)&&y.begin(b,K);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(W),W=gt.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,W,K),T=F.get(A,_.length),T.init(W),T.state.textureUnits=ht.getTextureUnits(),_.push(T),le.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?qe.setFromArrayCamera(W):Xt.setFromProjectionMatrix(le,oi,W.reversedDepth),ge=this.localClippingEnabled,Re=B.init(this.clippingPlanes,ge),M=Y.get(A,d.length),M.init(),d.push(M),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Ut=b.xr.getDepthSensingMesh();Ut!==null&&ca(Ut,W,-1/0,b.sortObjects)}ca(A,W,0,b.sortObjects),M.finish(),L!==null&&L.updateLights(T.state.lightsArray),b.sortObjects===!0&&M.sort(Gt,Le),pn=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,pn&&ot.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),Re===!0&&B.beginShadows();let et=T.state.shadowsArray;if($.render(et,A,W),Re===!0&&B.endShadows(),(tt&&y.hasRenderPass())===!1){let Ut=M.opaque,wt=M.transmissive;if(T.setupLights(),W.isArrayCamera){let Ct=W.cameras;if(wt.length>0)for(let Vt=0,Yt=Ct.length;Vt<Yt;Vt++){let ue=Ct[Vt];gr(Ut,wt,A,ue)}pn&&ot.render(A);for(let Vt=0,Yt=Ct.length;Vt<Yt;Vt++){let ue=Ct[Vt];oh(M,A,ue,ue.viewport)}}else wt.length>0&&gr(Ut,wt,A,W),pn&&ot.render(A),oh(M,A,W)}K!==null&&U===0&&(ht.updateMultisampleRenderTarget(K),ht.updateRenderTargetMipmap(K)),tt&&y.end(b),A.isScene===!0&&A.onAfterRender(b,A,W),_t.resetDefaultState(),G=-1,Q=null,_.pop(),_.length>0?(T=_[_.length-1],ht.setTextureUnits(T.state.textureUnits),Re===!0&&B.setGlobalState(b.clippingPlanes,T.state.camera)):T=null,d.pop(),d.length>0?M=d[d.length-1]:M=null,L!==null&&L.renderEnd()};function ca(A,W,rt,tt){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)rt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let Ut=W.isArrayCamera?qe:Xt;if(!A.frustumCulled||A.intersectsFrustum(Ut)){tt&&Ue.setFromMatrixPosition(A.matrixWorld).applyMatrix4(le);let wt=st.update(A),Ct=A.material;Ct.visible&&M.push(A,wt,Ct,rt,Ue.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){let Ut=W.isArrayCamera?qe:Xt;if(!A.frustumCulled||A.intersectsFrustum(Ut)){let wt=st.update(A),Ct=A.material;if(tt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ue.copy(A.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Ue.copy(wt.boundingSphere.center)),Ue.applyMatrix4(A.matrixWorld).applyMatrix4(le)),Array.isArray(Ct)){let Vt=wt.groups;for(let Yt=0,ue=Vt.length;Yt<ue;Yt++){let kt=Vt[Yt],oe=Ct[kt.materialIndex];oe&&oe.visible&&M.push(A,wt,oe,rt,Ue.z,kt,W)}}else Ct.visible&&M.push(A,wt,Ct,rt,Ue.z,null,W)}}}let St=A.children;for(let Ut=0,wt=St.length;Ut<wt;Ut++)ca(St[Ut],W,rt,tt)}function oh(A,W,rt,tt){let{opaque:et,transmissive:St,transparent:Ut}=A;T.setupLightsView(rt),Re===!0&&B.setGlobalState(b.clippingPlanes,rt),tt&&J.viewport(ut.copy(tt)),et.length>0&&xr(et,W,rt),St.length>0&&xr(St,W,rt),Ut.length>0&&xr(Ut,W,rt),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function gr(A,W,rt,tt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[tt.id]===void 0){let kt=q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[tt.id]=new Je(1,1,{generateMipmaps:!0,type:kt?Un:Hn,minFilter:ui,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let St=T.state.transmissionRenderTarget[tt.id],Ut=tt.viewport||ut;St.setSize(Ut.z*b.transmissionResolutionScale,Ut.w*b.transmissionResolutionScale);let wt=b.getRenderTarget(),Ct=b.getActiveCubeFace(),Vt=b.getActiveMipmapLevel();b.setRenderTarget(St),b.getClearColor(lt),vt=b.getClearAlpha(),vt<1&&b.setClearColor(16777215,.5),b.clear(),pn&&ot.render(rt);let Yt=b.toneMapping;b.toneMapping=hi;let ue=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),T.setupLightsView(tt),Re===!0&&B.setGlobalState(b.clippingPlanes,tt),xr(A,rt,tt),ht.updateMultisampleRenderTarget(St),ht.updateRenderTargetMipmap(St),q.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let oe=0,Ye=W.length;oe<Ye;oe++){let De=W[oe],{object:Ce,geometry:yn,material:Ft,group:Pn}=De;if(Ft.side===En&&Ce.layers.test(tt.layers)){let be=Ft.side;Ft.side=un,Ft.needsUpdate=!0,xf(Ce,rt,tt,yn,Ft,Pn),Ft.side=be,Ft.needsUpdate=!0,kt=!0}}kt===!0&&(ht.updateMultisampleRenderTarget(St),ht.updateRenderTargetMipmap(St))}b.setRenderTarget(wt,Ct,Vt),b.setClearColor(lt,vt),ue!==void 0&&(tt.viewport=ue),b.toneMapping=Yt}function xr(A,W,rt){let tt=W.isScene===!0?W.overrideMaterial:null;for(let et=0,St=A.length;et<St;et++){let Ut=A[et],{object:wt,geometry:Ct,group:Vt}=Ut,Yt=Ut.material;Yt.allowOverride===!0&&tt!==null&&(Yt=tt),wt.layers.test(rt.layers)&&xf(wt,W,rt,Ct,Yt,Vt)}}function xf(A,W,rt,tt,et,St){L!==null&&et.isNodeMaterial&&L.setObject(A,et),A.onBeforeRender(b,W,rt,tt,et,St),A.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),et.onBeforeRender(b,W,rt,tt,A,St),et.transparent===!0&&et.side===En&&et.forceSinglePass===!1?(et.side=un,et.needsUpdate=!0,b.renderBufferDirect(rt,W,tt,et,A,St),et.side=Rs,et.needsUpdate=!0,b.renderBufferDirect(rt,W,tt,et,A,St),et.side=En):b.renderBufferDirect(rt,W,tt,et,A,St),A.onAfterRender(b,W,rt,tt,et,St)}function vf(A){let W=0;for(let rt of A)rt.texture!==null&&W++;return W}function ha(A,W,rt){W.isScene!==!0&&(W=Ve);let tt=pt.get(A),et=T.state.lights,St=T.state.shadowsArray,Ut=et.state.version,wt=D.getParameters(A,et.state,St,W,rt,T.state.lightProbeGridArray),Ct=D.getProgramCacheKey(wt),Vt=tt.programs;tt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,tt.fog=W.fog;let Yt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;tt.envMap=C.get(A.envMap||tt.environment,Yt),tt.envMapRotation=tt.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Vt===void 0&&(A.addEventListener("dispose",Qt),Vt=new Map,tt.programs=Vt,tt.programVariants=new Map);let ue=Vt.get(Ct);if(ue!==void 0){if(tt.currentProgram===ue&&tt.lightsStateVersion===Ut)return yf(A,wt),ue}else wt.uniforms=D.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,rt,wt),A.onBeforeCompile(wt,b),ue=D.acquireProgram(wt,Ct),Vt.set(Ct,ue),tt.uniforms=wt.uniforms;let kt=tt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(kt.clippingPlanes=B.uniform),yf(A,wt),tt.needsLights=Om(A),tt.lightsStateVersion=Ut,tt.needsLights&&(kt.ambientLightColor.value=et.state.ambient,kt.sunLights.value=et.state.sun,kt.sunLightShadows.value=et.state.sunShadow,kt.directionalLights.value=et.state.directional,kt.directionalLightShadows.value=et.state.directionalShadow,kt.spotLights.value=et.state.spot,kt.spotLightShadows.value=et.state.spotShadow,kt.rectAreaLights.value=et.state.rectArea,kt.ltc_1.value=et.state.rectAreaLTC1,kt.ltc_2.value=et.state.rectAreaLTC2,kt.pointLights.value=et.state.point,kt.pointLightShadows.value=et.state.pointShadow,kt.hemisphereLights.value=et.state.hemi,kt.sunShadowMatrix.value=et.state.sunShadowMatrix,kt.sunShadowCascade.value=et.state.sunShadowCascade,kt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,kt.spotLightMatrix.value=et.state.spotLightMatrix,kt.spotLightMap.value=et.state.spotLightMap,kt.pointShadowMatrix.value=et.state.pointShadowMatrix),tt.numLightProbeGrids=vf(T.state.lightProbeGridArray),tt.currentProgram=ue,tt.uniformsList=null,ue}function Nm(A,W,rt,tt,et){let St=pt.get(A),Ut=St.currentProgram.id+","+tt+","+et,wt=St.programVariants.get(Ut);return wt===void 0?(wt=ha(A,W,rt),St.programVariants.set(Ut,wt)):(St.currentProgram=wt,St.uniformsList=null,St.outputColorSpace=tt,St.toneMapping=et),wt}function _f(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=$r.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function yf(A,W){let rt=pt.get(A);rt.outputColorSpace=W.outputColorSpace,rt.batching=W.batching,rt.batchingColor=W.batchingColor,rt.instancing=W.instancing,rt.instancingColor=W.instancingColor,rt.instancingMorph=W.instancingMorph,rt.skinning=W.skinning,rt.morphTargets=W.morphTargets,rt.morphNormals=W.morphNormals,rt.morphColors=W.morphColors,rt.morphTargetsCount=W.morphTargetsCount,rt.numClippingPlanes=W.numClippingPlanes,rt.numIntersection=W.numClipIntersection,rt.vertexAlphas=W.vertexAlphas,rt.vertexTangents=W.vertexTangents,rt.toneMapping=W.toneMapping}function Um(A,W,rt,tt,et){W.isScene!==!0&&(W=Ve),ht.resetTextureUnits();let St=W.fog,Ut=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?W.environment:null,wt=K===null?b.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:fe.workingColorSpace,Ct=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Vt=C.get(tt.envMap||Ut,Ct),Yt=tt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ue=!!rt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),kt=!!rt.morphAttributes.position,oe=!!rt.morphAttributes.normal,Ye=!!rt.morphAttributes.color,De=hi;tt.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(De=b.toneMapping);let Ce=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,yn=Ce!==void 0?Ce.length:0,Ft=pt.get(tt),Pn=T.state.lights;if(Re===!0&&(ge===!0||A!==Q)){let Oe=A===Q&&tt.id===G;B.setState(tt,A,Oe)}let be=!1,Ws=!1;tt.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==Pn.state.version||et.isBatchedMesh&&Ft.batching===!1||!et.isBatchedMesh&&Ft.batching===!0||et.isBatchedMesh&&Ft.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Ft.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Ft.instancing===!1||!et.isInstancedMesh&&Ft.instancing===!0||et.isSkinnedMesh&&Ft.skinning===!1||!et.isSkinnedMesh&&Ft.skinning===!0||et.isInstancedMesh&&Ft.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Ft.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Ft.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Ft.instancingMorph===!1&&et.morphTexture!==null||Ft.envMap!==Vt||tt.fog===!0&&Ft.fog!==St||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==B.numPlanes||Ft.numIntersection!==B.numIntersection)||Ft.vertexAlphas!==Yt||Ft.vertexTangents!==ue||Ft.morphTargets!==kt||Ft.morphNormals!==oe||Ft.morphColors!==Ye||Ft.morphTargetsCount!==yn||Ft.numLightProbeGrids!==vf(T.state.lightProbeGridArray)?be=!0:(Ft.outputColorSpace!==wt||Ft.toneMapping!==De)&&(Ws=!0):(be=!0,Ft.__version=tt.version);let bn=Ft.currentProgram;(be===!0||Ws===!0)&&(bn=Ws===!0?Nm(tt,W,et,wt,De):ha(tt,W,et),L&&tt.isNodeMaterial&&L.onUpdateProgram(tt,bn,Ft));let bo=!1,gs=!1,Xs=!1,_e=bn.getUniforms(),hn=Ft.uniforms;if(J.useProgram(bn.program)&&(bo=!0,gs=!0,Xs=!0),tt.id!==G&&(G=tt.id,gs=!0),bo||Q!==A){J.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_e.setValue(X,"projectionMatrix",A.projectionMatrix),_e.setValue(X,"viewMatrix",A.matrixWorldInverse);let nn=_e.map.cameraPosition;nn!==void 0&&nn.setValue(X,$e.setFromMatrixPosition(A.matrixWorld)),at.logarithmicDepthBuffer&&_e.setValue(X,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&_e.setValue(X,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,gs=!0,Xs=!0)}if(Ft.needsLights&&(Pn.state.sunShadowMap.length>0&&_e.setValue(X,"sunShadowMap",Pn.state.sunShadowMap,ht),Pn.state.directionalShadowMap.length>0&&_e.setValue(X,"directionalShadowMap",Pn.state.directionalShadowMap,ht),Pn.state.spotShadowMap.length>0&&_e.setValue(X,"spotShadowMap",Pn.state.spotShadowMap,ht),Pn.state.pointShadowMap.length>0&&_e.setValue(X,"pointShadowMap",Pn.state.pointShadowMap,ht)),et.isSkinnedMesh){_e.setOptional(X,et,"bindMatrix"),_e.setOptional(X,et,"bindMatrixInverse");let Oe=et.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),_e.setValue(X,"boneTexture",Oe.boneTexture,ht))}et.isBatchedMesh&&(_e.setOptional(X,et,"batchingTexture"),_e.setValue(X,"batchingTexture",et._matricesTexture,ht),_e.setOptional(X,et,"batchingIdTexture"),_e.setValue(X,"batchingIdTexture",et._indirectTexture,ht),_e.setOptional(X,et,"batchingColorTexture"),et._colorsTexture!==null&&_e.setValue(X,"batchingColorTexture",et._colorsTexture,ht));let xi=rt.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&I.update(et,rt,bn),(gs||Ft.receiveShadow!==et.receiveShadow)&&(Ft.receiveShadow=et.receiveShadow,_e.setValue(X,"receiveShadow",et.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&W.environment!==null&&(hn.envMapIntensity.value=W.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=y_()),gs){if(_e.setValue(X,"toneMappingExposure",b.toneMappingExposure),Ft.needsLights&&Fm(hn,Xs),St&&tt.fog===!0&&k.refreshFogUniforms(hn,St),k.refreshMaterialUniforms(hn,tt,bt,Nt,T.state.transmissionRenderTarget[A.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Oe=E,nn=0;for(let Ii of T.state.lightProbeGridArray)Ii.texture!==null&&(Oe.textures[nn]=Ii.texture,Oe.min[nn]=Ii.boundingBox.min,Oe.max[nn]=Ii.boundingBox.max,Oe.resolution[nn]=Ii.resolution,Oe.intensity[nn]=Ii.intensity,nn++);for(let Ii in Oe)Oe[Ii].length=nn;hn.probesSH.value=Oe.textures,hn.probesMin.value=Oe.min,hn.probesMax.value=Oe.max,hn.probesResolution.value=Oe.resolution,hn.probesIntensity.value=Oe.intensity}$r.upload(X,_f(Ft),hn,ht)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&($r.upload(X,_f(Ft),hn,ht),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&_e.setValue(X,"center",et.center),_e.setValue(X,"modelViewMatrix",et.modelViewMatrix),_e.setValue(X,"normalMatrix",et.normalMatrix),_e.setValue(X,"modelMatrix",et.matrixWorld),tt.uniformsGroups!==void 0){let Oe=tt.uniformsGroups;for(let nn=0,Ii=Oe.length;nn<Ii;nn++){let Mf=Oe[nn];Et.update(Mf,bn),Et.bind(Mf,bn)}}return bn}function Fm(A,W){A.ambientLightColor.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function Om(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(A,W,rt){let tt=pt.get(A);tt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),pt.get(A.texture).__webglTexture=W,pt.get(A.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:rt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){let rt=pt.get(A);rt.__webglFramebuffer=W,rt.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,rt=0){K=A,H=W,U=rt;let tt=null,et=!1,St=!1;if(A){let wt=pt.get(A);if(wt.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(X.FRAMEBUFFER,wt.__webglFramebuffer),ut.copy(A.viewport),yt.copy(A.scissor),Pt=A.scissorTest,J.viewport(ut),J.scissor(yt),J.setScissorTest(Pt),G=-1;return}else if(wt.__webglFramebuffer===void 0)ht.setupRenderTarget(A);else if(wt.__hasExternalTextures)ht.rebindTextures(A,pt.get(A.texture).__webglTexture,pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Yt=A.depthTexture;if(wt.__boundDepthTexture!==Yt){if(Yt!==null&&pt.has(Yt)&&(A.width!==Yt.image.width||A.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(A)}}let Ct=A.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(St=!0);let Vt=pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Vt[W])?tt=Vt[W][rt]:tt=Vt[W],et=!0):A.samples>0&&ht.useMultisampledRTT(A)===!1?tt=pt.get(A).__webglMultisampledFramebuffer:Array.isArray(Vt)?tt=Vt[rt]:tt=Vt,ut.copy(A.viewport),yt.copy(A.scissor),Pt=A.scissorTest}else ut.copy(zt).multiplyScalar(bt).round(),yt.copy(te).multiplyScalar(bt).round(),Pt=ae;if(rt!==0&&(tt=N),J.bindFramebuffer(X.FRAMEBUFFER,tt)&&J.drawBuffers(A,tt),J.viewport(ut),J.scissor(yt),J.setScissorTest(Pt),et){let wt=pt.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,wt.__webglTexture,rt)}else if(St){let wt=W;for(let Ct=0;Ct<A.textures.length;Ct++){let Vt=pt.get(A.textures[Ct]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ct,Vt.__webglTexture,rt,wt)}}else if(A!==null&&rt!==0){let wt=pt.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,wt.__webglTexture,rt)}G=-1};function bf(A){let W=pt.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=at.textureFormatReadable(A.format),W.__typeReadable=at.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,rt,tt,et,St,Ut,wt=0){if(!(A&&A.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ct=Ct[Ut]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Vt=J.getBoundFramebuffer(X.READ_FRAMEBUFFER);J.bindFramebuffer(X.READ_FRAMEBUFFER,Ct);try{let Yt=A.textures[wt],ue=Yt.format,kt=Yt.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+wt);let oe=bf(Yt);if(oe.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-tt&&rt>=0&&rt<=A.height-et&&X.readPixels(W,rt,tt,et,ft.convert(ue),ft.convert(kt),St)}finally{J.bindFramebuffer(X.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(A,W,rt,tt,et,St,Ut,wt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ct=Ct[Ut]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(W>=0&&W<=A.width-tt&&rt>=0&&rt<=A.height-et){let Vt=J.getBoundFramebuffer(X.READ_FRAMEBUFFER);J.bindFramebuffer(X.READ_FRAMEBUFFER,Ct);let Yt=A.textures[wt],ue=Yt.format,kt=Yt.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+wt);let oe=bf(Yt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ye),X.bufferData(X.PIXEL_PACK_BUFFER,St.byteLength,X.STREAM_READ),X.readPixels(W,rt,tt,et,ft.convert(ue),ft.convert(kt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),J.bindFramebuffer(X.READ_FRAMEBUFFER,Vt);let De=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await kd(X,De,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ye),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,St),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Ye),X.deleteSync(De),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,rt=0){let tt=Math.pow(2,-rt),et=Math.floor(A.image.width*tt),St=Math.floor(A.image.height*tt),Ut=W!==null?W.x:0,wt=W!==null?W.y:0;ht.setTexture2D(A,0),J.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,rt,0,0,Ut,wt,et,St),J.unbindTexture()},this.copyTextureToTexture=function(A,W,rt=null,tt=null,et=0,St=0){let Ut,wt,Ct,Vt,Yt,ue,kt,oe,Ye,De=A.isCompressedTexture?A.mipmaps[St]:A.image;if(rt!==null)Ut=rt.max.x-rt.min.x,wt=rt.max.y-rt.min.y,Ct=rt.isBox3?rt.max.z-rt.min.z:1,Vt=rt.min.x,Yt=rt.min.y,ue=rt.isBox3?rt.min.z:0;else{let _e=Math.pow(2,-et);Ut=Math.floor(A.width*_e),wt=Math.floor(A.height*_e),A.isDataArrayTexture?Ct=De.depth:A.isData3DTexture?Ct=Math.floor(De.depth*_e):Ct=1,Vt=0,Yt=0,ue=0}tt!==null?(kt=tt.x,oe=tt.y,Ye=tt.z):(kt=0,oe=0,Ye=0);let Ce=ft.convert(W.format),yn=ft.convert(W.type),Ft;W.isData3DTexture?(ht.setTexture3D(W,0),Ft=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ht.setTexture2DArray(W,0),Ft=X.TEXTURE_2D_ARRAY):(ht.setTexture2D(W,0),Ft=X.TEXTURE_2D),J.activeTexture(X.TEXTURE0),J.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),J.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),J.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let Pn=J.getParameter(X.UNPACK_ROW_LENGTH),be=J.getParameter(X.UNPACK_IMAGE_HEIGHT),Ws=J.getParameter(X.UNPACK_SKIP_PIXELS),bn=J.getParameter(X.UNPACK_SKIP_ROWS),bo=J.getParameter(X.UNPACK_SKIP_IMAGES);J.pixelStorei(X.UNPACK_ROW_LENGTH,De.width),J.pixelStorei(X.UNPACK_IMAGE_HEIGHT,De.height),J.pixelStorei(X.UNPACK_SKIP_PIXELS,Vt),J.pixelStorei(X.UNPACK_SKIP_ROWS,Yt),J.pixelStorei(X.UNPACK_SKIP_IMAGES,ue);let gs=A.isDataArrayTexture||A.isData3DTexture,Xs=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){let _e=pt.get(A),hn=pt.get(W),xi=pt.get(_e.__renderTarget),Oe=pt.get(hn.__renderTarget);J.bindFramebuffer(X.READ_FRAMEBUFFER,xi.__webglFramebuffer),J.bindFramebuffer(X.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let nn=0;nn<Ct;nn++)gs&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,pt.get(A).__webglTexture,et,ue+nn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,pt.get(W).__webglTexture,St,Ye+nn)),X.blitFramebuffer(Vt,Yt,Vt+Ut,Yt+wt,kt,oe,kt+Ut,oe+wt,X.DEPTH_BUFFER_BIT,X.NEAREST);J.bindFramebuffer(X.READ_FRAMEBUFFER,null),J.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(et!==0||A.isRenderTargetTexture||pt.has(A)){let _e=pt.get(A),hn=pt.get(W);J.bindFramebuffer(X.READ_FRAMEBUFFER,O),J.bindFramebuffer(X.DRAW_FRAMEBUFFER,V);for(let xi=0;xi<Ct;xi++)gs?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,_e.__webglTexture,et,ue+xi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,_e.__webglTexture,et),Xs?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,hn.__webglTexture,St,Ye+xi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,hn.__webglTexture,St),et!==0?X.blitFramebuffer(Vt,Yt,Vt+Ut,Yt+wt,kt,oe,kt+Ut,oe+wt,X.COLOR_BUFFER_BIT,X.NEAREST):Xs?X.copyTexSubImage3D(Ft,St,kt,oe,Ye+xi,Vt,Yt,Ut,wt):X.copyTexSubImage2D(Ft,St,kt,oe,Vt,Yt,Ut,wt);J.bindFramebuffer(X.READ_FRAMEBUFFER,null),J.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Xs?A.isDataTexture||A.isData3DTexture?X.texSubImage3D(Ft,St,kt,oe,Ye,Ut,wt,Ct,Ce,yn,De.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(Ft,St,kt,oe,Ye,De.width,De.height,Ct,Ce,De.data):X.texSubImage3D(Ft,St,kt,oe,Ye,Ut,wt,Ct,Ce,yn,De):A.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,St,kt,oe,Ut,wt,Ce,yn,De.data):A.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,St,kt,oe,De.width,De.height,Ce,De.data):X.texSubImage2D(X.TEXTURE_2D,St,kt,oe,Ut,wt,Ce,yn,De);J.pixelStorei(X.UNPACK_ROW_LENGTH,Pn),J.pixelStorei(X.UNPACK_IMAGE_HEIGHT,be),J.pixelStorei(X.UNPACK_SKIP_PIXELS,Ws),J.pixelStorei(X.UNPACK_SKIP_ROWS,bn),J.pixelStorei(X.UNPACK_SKIP_IMAGES,bo),St===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(Ft),J.unbindTexture()},this.initRenderTarget=function(A){pt.get(A).__webglFramebuffer===void 0&&ht.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ht.setTextureCube(A,0):A.isData3DTexture?ht.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ht.setTexture2DArray(A,0):ht.setTexture2D(A,0),J.unbindTexture()},this.resetState=function(){H=0,U=0,K=null,J.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}});function ku(i){let t=S_.exec(String(i||""));if(!t)return null;let e=t.slice(1).map((s,r)=>r>4&&r<9?s:+s),n=e.slice(9);return n.some(s=>s<2||s>10)||n.reduce((s,r)=>s+r,0)>24?null:{body:e[0],pods:e[1],tail:e[2],pattern:e[3],num:e[4],a:e[5],b:e[6],c:e[7],glow:e[8],speed:n[0],accel:n[1],handling:n[2],shield:n[3]}}function ar(i,t){let e=ku(i);return e&&{id:"custom",custom:e,code:i,name:t||"Your ship",from:"Built by you",speed:e.speed/10,accel:e.accel/10,handling:e.handling/10,shield:e.shield/10,c:["#"+e.a,"#"+e.b,"#"+e.c],glow:"#"+e.glow}}function Ep(i){let t=T_.exec(String(i||""));if(!t)return null;let e=t[1].slice(1).split(".").map(Number);if(e.some((s,r)=>s>=Tp[r][2]))return null;let n={a:t[2],b:t[3]};return Tp.forEach(([s],r)=>{n[s]=e[r]}),n}function eo(i,t=96,e=""){let n=Ep(i)||Ep(w_),s="pv"+ ++E_,r="#"+Ou[n.skin],a=Pc(Ou[n.skin],.84),o=Pc(Ou[n.skin],.62),l="#"+wp[n.hairc],c=Pc(wp[n.hairc],.75),h="#"+n.a,f="#"+n.b,u=Pc(n.a,.8),p="#17130f",g=[["#e9b48a","#c96f45","#8d3f25"],["#2a1114","#a33a1c","#ff8a2a"],["#9fcbe6","#4f86ba","#e9f4fb"],["#1b1f3a","#3c3f86","#f0e0c8"],["#f0d24a","#d99a1e","#b8641a"],["#0f3d33","#1f8a4c","#b8f03a"]][n.bg],v=`<rect width="200" height="200" fill="${g[0]}"/><circle cx="150" cy="58" r="44" fill="${g[2]}" opacity=".85"/><path d="M0 128l34-26 26 14 40-38 30 34 24-14 46 36v66H0z" fill="${g[1]}"/>`,m=`<path d="M22 200c2-34 26-48 56-52h44c30 4 54 18 56 52z" fill="${h}"/><path d="M122 148c30 4 54 18 56 52h-34c2-22-6-40-22-52z" fill="${u}"/>`+["",`<path d="M60 151l22 49h-20L44 158zM140 151l-22 49h20l18-42z" fill="${f}"/>`,`<path d="M34 172h132v14H27z" fill="${f}"/>`,`<path d="M100 150v50H22c2-34 26-48 56-52z" fill="${f}"/>`][n.suit],x=`<path d="M82 122h36v26a18 14 0 0 1-36 0z" fill="${a}"/><path d="M72 146c6 14 50 14 56 0l6 8c-8 20-60 20-68 0z" fill="${f}"/>`,w=`<ellipse cx="59" cy="92" rx="8" ry="12" fill="${a}"/><ellipse cx="141" cy="92" rx="8" ry="12" fill="${a}"/><path d="M60 78c0-28 16-44 40-44s40 16 40 44c0 38-16 58-40 58S60 116 60 78z" fill="${r}"/><path d="M118 38c14 6 22 20 22 40 0 38-16 58-40 58 20-10 30-34 30-60 0-14-4-28-12-38z" fill="${a}"/><path d="M100 84v16h8" fill="none" stroke="${o}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,P=(L,N)=>[`<circle cx="${L}" cy="82" r="5.5" fill="${p}"/>`,`<ellipse cx="${L}" cy="82" rx="9" ry="7.5" fill="#fff"/><circle cx="${L+1}" cy="82" r="4.5" fill="${p}"/>`,`<path d="M${L-9} 81h18a9 7 0 0 1-18 0z" fill="#fff"/><circle cx="${L+1}" cy="83.5" r="3.8" fill="${p}"/><path d="M${L-10} 80h20" stroke="${p}" stroke-width="4" stroke-linecap="round"/>`,`<path d="M${L-8} 84q8-9 16 0" fill="none" stroke="${p}" stroke-width="5" stroke-linecap="round"/>`,`<ellipse cx="${L}" cy="82" rx="9" ry="7.5" fill="#fff"/><circle cx="${L+1}" cy="82" r="4.5" fill="${p}"/><path d="M${L-9} ${N?78:73}L${L+9} ${N?73:78}" stroke="${p}" stroke-width="0"/><path d="M${L+(N?9:-9)} 77l${N?6:-6}-5" stroke="${p}" stroke-width="4" stroke-linecap="round"/>`][n.eyes],E=n.eyes===3?"":`<path d="M72 ${n.eyes===2?72:67}q9-5 18 0M110 ${n.eyes===2?72:67}q9-5 18 0" fill="none" stroke="${n.hair?c:o}" stroke-width="5" stroke-linecap="round"/>`,M=[`<path d="M88 114q12 9 24 0" fill="none" stroke="${p}" stroke-width="4.5" stroke-linecap="round"/>`,`<path d="M85 111h30c-2 13-28 13-30 0z" fill="${p}"/><path d="M88 111h24v4H88z" fill="#fff"/>`,`<path d="M88 115h24" stroke="${p}" stroke-width="4.5" stroke-linecap="round"/>`,`<path d="M88 114q14 6 25-4" fill="none" stroke="${p}" stroke-width="4.5" stroke-linecap="round"/>`,`<path d="M90 117q10-8 20 0" fill="none" stroke="${p}" stroke-width="4.5" stroke-linecap="round"/>`][n.mouth],T=["",`<path d="M82 107q9-7 18-2 9-5 18 2-9 3-18 1-9 2-18-1z" fill="${l}"/>`,`<path d="M61 88c2 34 18 50 39 50s37-16 39-50c-5 12-9 16-15 17-8-5-40-5-48 0-6-1-10-5-15-17zm27 25q12 8 24 0 2 10-12 10t-12-10z" fill="${l}"/>`,`<path d="M90 124h20l-4 14q-6 5-12 0z" fill="${l}"/>`][n.beard],d=["",`<path d="M57 80c-3-34 18-52 45-52 26 0 45 18 41 52-4-14-9-22-16-26-20 6-42 2-56-2-7 6-12 16-14 28z" fill="${l}"/>`,`<path d="M56 74c-2-30 16-46 44-46 16 0 26 4 34 12 8 8 10 20 9 34-6-16-10-22-18-28-24 14-50 12-69 28z" fill="${l}"/>`,`<path d="M88 12h24l4 34H84z" fill="${l}"/><path d="M60 72c2-12 8-24 16-30l4 6c-8 6-14 14-20 24zm80 0c-2-12-8-24-16-30l-4 6c8 6 14 14 20 24z" fill="${c}"/>`,`<path d="M50 132c-8-60-2-106 50-106s58 46 50 106c-4 6-14 6-18 2 6-22 6-46 0-72-22 6-42 4-62-4-8 24-8 50-2 76-4 4-14 4-18-2z" fill="${l}"/>`,`<g fill="${l}"><circle cx="64" cy="54" r="17"/><circle cx="82" cy="38" r="18"/><circle cx="104" cy="34" r="18"/><circle cx="124" cy="42" r="18"/><circle cx="138" cy="58" r="16"/><circle cx="56" cy="72" r="13"/><circle cx="144" cy="74" r="13"/></g>`,`<path d="M57 78c-3-34 18-50 43-50s46 16 43 50c-6-14-10-20-16-24H73c-6 4-10 10-16 24z" fill="${l}"/><circle cx="100" cy="18" r="15" fill="${c}"/>`,`<path d="M58 70l4-26 10 6 4-20 14 12 10-22 10 22 14-12 4 20 10-6 4 26c-8-12-16-16-24-18-12 4-24 4-36 0-8 2-16 6-24 18z" fill="${l}"/>`,`<path d="M60 66c4-22 20-32 40-32s36 10 40 32c-10-12-20-16-40-16s-30 4-40 16z" fill="${l}" opacity=".75"/>`][n.hair],_=["",`<g fill="none" stroke="${p}" stroke-width="4"><circle cx="81" cy="83" r="13" fill="#fff" fill-opacity=".25"/><circle cx="119" cy="83" r="13" fill="#fff" fill-opacity=".25"/><path d="M94 82q6-5 12 0"/></g>`,`<path d="M66 74h68v10c0 9-8 13-16 13-10 0-12-9-18-9s-8 9-18 9c-8 0-16-4-16-13z" fill="${p}"/><path d="M73 79h14l-6 9q-7-1-8-9z" fill="#fff" opacity=".35"/>`,`<path d="M124 66l-8 34" stroke="${o}" stroke-width="4.5" stroke-linecap="round"/><path d="M117 74l8 3M114 84l8 3M112 93l8 3" stroke="${o}" stroke-width="3" stroke-linecap="round"/>`,`<g fill="${o}"><circle cx="74" cy="98" r="2.5"/><circle cx="82" cy="101" r="2.5"/><circle cx="78" cy="105" r="2.5"/><circle cx="126" cy="98" r="2.5"/><circle cx="118" cy="101" r="2.5"/><circle cx="122" cy="105" r="2.5"/></g>`,`<path d="M62 92c-8 14 2 26 22 26" fill="none" stroke="${p}" stroke-width="4"/><circle cx="58" cy="90" r="10" fill="${f}"/><rect x="82" y="113" width="12" height="9" rx="4" fill="${p}"/>`][n.extra],y=["",`<path d="M52 72c0-34 20-52 48-52s48 18 48 52l-10 4c-22-8-54-8-76 0z" fill="${h}"/><path d="M100 20c28 0 48 18 48 52l-10 4c-6-2-12-4-18-5 2-22-6-42-20-51z" fill="${u}"/><rect x="66" y="42" width="30" height="20" rx="9" fill="${f}"/><rect x="104" y="42" width="30" height="20" rx="9" fill="${f}"/><path d="M50 60h100v9H50z" fill="${p}" opacity=".55"/>`,`<path d="M46 96c-2-48 20-78 54-78s56 30 54 78c0 10-4 22-8 28l-14 4c6-16 8-34 6-52-24-8-52-8-76 0-2 18 0 36 6 52l-14-4c-4-6-8-18-8-28z" fill="${h}"/><path d="M92 18h16v52H92z" fill="${f}"/><path d="M60 76c24-8 56-8 80 0v7c-24-8-56-8-80 0z" fill="${p}"/>`,`<path d="M44 92c0-46 22-76 56-76s56 30 56 76c0 32-20 56-56 56S44 124 44 92z" fill="${h}"/><path d="M100 16c34 0 56 30 56 76 0 32-20 56-56 56 26-10 38-32 38-60 0-32-14-60-38-72z" fill="${u}"/><path d="M54 78c10-16 82-16 92 0 3 22-4 34-14 38-18 6-46 6-64 0-10-4-17-16-14-38z" fill="${p}"/><path d="M62 82c8-9 26-12 38-12L78 112c-12-3-18-14-16-30z" fill="${f}" opacity=".8"/><path d="M84 128h32v6H84z" fill="${f}"/>`,`<circle cx="100" cy="86" r="66" fill="#dff1f7" opacity=".2"/><circle cx="100" cy="86" r="66" fill="none" stroke="#eef7fa" stroke-width="5"/><path d="M56 62c6-16 18-26 32-30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/><path d="M62 144h76l6 12H56z" fill="${h}"/>`][n.helmet],b=n.helmet===3,R=n.helmet===1||n.helmet===2;return`<svg viewBox="0 0 200 200" width="${t}" height="${t}" role="img" aria-label="${e?e.replace(/[&<>"]/g,""):"Pilot portrait"}"><clipPath id="${s}"><rect width="200" height="200" rx="0"/></clipPath><g clip-path="url(#${s})">${v}${n.hair===4&&!b,""}${m}${x}${b?y:`${R&&n.hair===4?d:""}${w}${T}${P(81,0)}${P(119,1)}${E}${M}${R?"":d}${_}${y}`}</g></svg>`}var S_,Ou,wp,Tp,w_,T_,Pc,E_,Ic,no=qs(()=>{S_=/^1\.([0-3])\.([0-4])\.([0-5])\.([0-6])\.(\d{1,2})\.([0-9a-f]{6})\.([0-9a-f]{6})\.([0-9a-f]{6})\.([0-9a-f]{6})\.(\d{1,2})\.(\d{1,2})\.(\d{1,2})\.(\d{1,2})$/;Ou=["f7d7bf","eec09c","d9a077","b97b50","8f5a37","63402a","9fd8c4","a9a4e0"],wp=["1b1614","4a2f20","8a5a33","d9a94e","b8492a","b9bcc4","ff5f9e","2ec4d6"],Tp=[["skin","Skin",8],["hair","Hair",9],["hairc","Hair colour",8],["eyes","Eyes",5],["mouth","Mouth",5],["beard","Facial hair",4],["extra","Extra",6],["helmet","Headgear",5],["suit","Suit",4],["bg","Backdrop",6]],w_="1.1.1.1.0.0.0.0.0.0.0.ff4a1c.17181c",T_=/^1((?:\.\d{1,2}){10})\.([0-9a-f]{6})\.([0-9a-f]{6})$/;Pc=(i,t)=>"#"+[0,2,4].map(e=>Math.round(Math.max(0,Math.min(255,parseInt(i.slice(e,e+2),16)*t))).toString(16).padStart(2,"0")).join(""),E_=0;Ic=i=>{let t=Math.floor(Math.sqrt(Math.max(0,i)/120))+1;return{level:t,from:120*(t-1)**2,to:120*t*t}}});function A_(i,t,e){let n=[],s=i.length,r=i.def.rocks===void 0?1:i.def.rocks;for(let a of t){let o=a.b-a.a;for(let l of o>560?[.42,.6]:[.5]){let c=a.a+o*l;n.push({s:c,x:a.mid(c)+(e()<.5?-1:1)*3.4,r:1.7+e()*.5})}}for(let a=330;a<s-300&&r;a+=(85+e()*105)/Math.max(.25,r)){if(Math.abs(i.scalar(i.k,a))>.003||t.some(h=>a>h.a-60&&a<h.b+60))continue;let o=i.scalar(i.w,a),l=e()<.5?-1:1,c=1.6+e()*1.6;n.push({s:a,x:l*(o-c-e()*o*.55),r:c})}return n}var Rn,Gn,io,Ap,pe,Vn,Ds,Lc=qs(()=>{no();Rn=[{id:"cadet",name:"Cadet",v:100,a:40,ai:.9,note:"360 km/h. Forgiving rivals."},{id:"pro",name:"Pro",v:126,a:50,ai:.95,note:"450 km/h. Learn the airbrakes."},{id:"apex",name:"Apex",v:152,a:62,ai:.985,note:"550 km/h. Bring a controller."}],Gn=[{id:"kestrel",glow:"#ff7a3a",name:"Kestrel",from:"Lisbon Yard",speed:.55,accel:.6,handling:.7,shield:.55,c:["#f2efe8","#ff4a1c","#17181c"]},{id:"oortworks",glow:"#ffd23a",name:"Oortworks",from:"Tromso Yard",speed:.95,accel:.4,handling:.35,shield:.5,c:["#1d2a6b","#f7c81e","#e9ecf5"]},{id:"mamba",glow:"#a8ff4a",name:"Mamba Nine",from:"Nairobi Yard",speed:.45,accel:.95,handling:.9,shield:.25,c:["#0f3d33","#b8f03a","#0b1413"]},{id:"taiga",glow:"#ff5a78",name:"Taiga Heavy",from:"Harbin Yard",speed:.7,accel:.35,handling:.4,shield:1,c:["#c01f3c","#ffe9dc","#2a0d14"]}],io={turbo:{name:"Turbo",ico:"M4 20 14 4v9h8L12 29v-9z"},lance:{name:"Lance",ico:"M15 2l5 8v11l5 6H5l5-6V10z"},mines:{name:"Mines",ico:"M15 7a8 8 0 1 0 .01 0zM15 1v5M15 24v5M1 15h5M24 15h5M5 5l4 4M21 21l4 4M25 5l-4 4M9 21l-4 4"},shield:{name:"Shield",ico:"M15 2l11 4v9c0 7-5 11-11 14C9 26 4 22 4 15V6z"},wave:{name:"Gravity wave",ico:"M2 21c5 0 5-12 10-12s4 12 9 12 4-6 7-6M2 28h26"}},Ap=Object.keys(io),pe=(i,t,e)=>i<t?t:i>e?e:i,Vn=1.25;Ds=class{constructor(t,{cls:e=0,team:n=0,laps:s=3,trial:r=!1,assist:a=.45,rnd:o=Math.random,roster:l=null,pid:c=0,sim:h=0,ship:f="",rivals:u=7,couch:p=!1}={}){Object.assign(this,{track:t,cls:Rn[e],clsIndex:e,laps:s,trial:r,assist:a,rnd:o}),this.time=0,this.state="grid",this.count=3.6,this.events=[],this.missiles=[],this.mines=[],this.waves=[],this.finished=[],this.online=!!l&&!p,this.pid=c,this.sim=h,this.inbox=[],this.outbox=[],this.seq=0;let g=l?l.length:r?1:1+u;this.ships=[];for(let v=0;v<g;v++){let m=l&&l[v],x=m?m.pid===c:v===g-1,w=m?m.team:x?n:(v+(v>=4?1:0)+n+1)%4,P=m?!m.pid:!x,E=P?null:ar(m?m.ship:f);this.ships.push({id:v,me:x,team:E||Gn[w],teamIndex:w,bot:P,pid:m?m.pid:0,own:m?p||x||P&&h===c:!0,human:!P&&(x||p),net:null,out:!1,name:x&&!p?"You":m&&m.pid?m.name:Gn[w].name+" "+(v<4?"A":"B"),dist:-14-v*9,x:v%2?5.5:-5.5,h:Vn,vs:0,vx:0,vh:0,psi:0,steer:0,abL:0,abR:0,thrust:0,boostT:0,stun:0,shieldT:0,inv:0,wreckT:0,energy:100,item:null,lap:0,lapStart:0,laps:[],rank:v+1,finish:0,tds:0,slamT:0,slamBy:null,slid:0,shove:0,roll:0,pitch:0,scrape:0,air:0,spin:0,ai:{lane:(this.rnd()*2-1)*.5,skill:1.012-v*.012,fire:0,wob:this.rnd()*9},in:{thrust:0,steer:0,abL:0,abR:0}})}this.me=this.ships.find(v=>v.me),this.placePads()}placePads(){let t=this.track,e=t.length;this.boosts=[],this.pads=[];let n=7+(t.def.points?t.def.points.length*17+Math.abs(t.def.points[0].x):t.def.id.length*13),s=()=>(n=n*16807%2147483647,n/2147483647),r=o=>Math.abs(t.scalar(t.k,o))<.0022&&Math.abs(t.scalar(t.k,o+50))<.005;for(let o=240,l=0;o<e-230;o+=20){if(!r(o))continue;let c=t.scalar(t.w,o);if(l%2===0){let h=(s()*2-1)*(c-6);this.boosts.push({s:o,x:h}),this.boosts.push({s:o+26,x:pe(h+(s()-.5)*5,-c+5,c-5)}),o+=150}else if(this.trial)o+=60;else{for(let h of[-.62,0,.62])this.pads.push({s:o,x:h*(c-2),off:0});o+=170}l++}this.pit=t.def.pit.map(o=>t.wrap(o));let a=(o,l)=>{let c=t.scalar(t.w,l),h=t.ext[o.side];return o.sg*(c+t.scalar(h.gap,l)+t.scalar(h.cw,l)/2)};this.cuts=t.splits.map(o=>({...o,mid:l=>a(o,l)}));for(let o of this.cuts)this.boosts.push({s:o.b-175,x:a(o,o.b-175)});this.rocks=t.rocks||(t.rocks=A_(t,this.cuts,s))}emit(t,e,n){this.events.push({type:t,ship:e,...n})}update(t){this.events.length=0;for(let n of this.inbox.splice(0))n();let e=Math.max(1,Math.ceil(t*100));for(let n=0;n<e;n++)this.step(t/e)}step(t){if(this.state==="grid"){let n=Math.ceil(this.count);this.count-=t;let s=Math.ceil(this.count);s!==n&&s>=1&&s<=3&&this.emit("count",this.me,{n:s}),this.count<=0&&(this.state="race",this.emit("go",this.me))}else this.time+=t;let e=this.state!=="grid";for(let n of this.ships){if(!n.own){this.follow(n,t);continue}(!n.human||n.finish||n.out||n.asleep)&&this.think(n,t),this.move(n,t,e)}e&&(this.collide(),this.weapons(t),this.order())}follow(t,e){let n=t.net;if(!n)return;let s=Math.max(0,this.time-n.n),r=Math.min(s,.7),a=1-Math.exp(-e*9),o=s>1.2;t.vs=o?t.vs*Math.exp(-e*1.5):n.vs,t.vx=n.vx;let l=n.dist+n.vs*r,c=pe(n.x+n.vx*Math.min(r,.18),-80,80);if(!o){t.dist+=t.vs*e;let p=l-t.dist;Math.abs(p)>45?(t.dist=l,t.x=c):t.dist+=p*a}let[h,f]=this.track.bounds(t.dist,c);t.x=pe(t.x+(c-t.x)*a,h+1.8,f-1.8),t.h+=(n.h-t.h)*a,t.psi+=(n.psi-t.psi)*a,t.steer+=(n.steer-t.steer)*a,t.thrust=n.th,t.energy=n.en,t.roll+=(pe(t.steer*.62+n.ab*.28,-.95,.95)-t.roll)*a,t.pitch*=1-a;let u=n.fl;t.boostT=u&1?.2:0,t.shieldT=u&2?2:0,t.wreckT=u&4?.3:0,t.scrape=u&8?1:0,t.inv=u&16?.2:0,t.stun=u&32?.5:0,t.spin=u&36?t.spin+e*9:0,t.lap=Math.max(t.lap,Math.min(this.laps,Math.floor(t.dist/this.track.length)))}owner(t){return t.bot?this.sim:t.pid}receive(t){let e=a=>typeof a=="number"&&isFinite(a),n=this.ships,s=a=>a&&!a.own&&this.owner(a)===t.f;if(!e(t.n))return;if(t.t==="s"&&Array.isArray(t.s)){for(let a of t.s){if(!Array.isArray(a)||a.length<12||!a.every(e))continue;let o=n[a[0]];!s(o)||o.net&&o.net.n>t.n||(o.net={n:Math.min(t.n,this.time+.05),dist:a[1],x:a[2],h:pe(a[3],0,60),vs:pe(a[4],-50,320),vx:a[5],psi:pe(a[6],-1.2,1.2),steer:pe(a[7],-1,1),ab:pe(a[8],-1,1),th:pe(a[9],0,1),fl:a[10]|0,en:pe(a[11],0,100)})}return}if(t.t!=="e")return;let r=n[t.i];s(r)&&this.inbox.push(()=>{let a=n[t.by]||null,o=pe(this.time-t.n,0,1);t.k==="fire"&&io[t.item]&&e(t.d)&&e(t.x)&&e(t.v)&&this.launch(r,t.item,{d:t.d,x:t.x,v:pe(t.v,0,400),id:String(t.id),to:n[t.to]||null,age:o}),t.k==="hit"&&(this.emit("hit",r,{by:a,kind:t.kind,real:!!t.real}),this.spend(t.kind,t.id,r)),t.k==="wreck"&&(t.td&&a&&this.credit(a),r.spin=0,this.emit("wreck",r,{by:a,td:t.td&&a?1:0})),t.k==="fin"&&e(t.time)&&(!r.finish||r.fake)&&(r.fake=!1,r.finish=t.time,r.item=null,r.laps=Array.isArray(t.laps)?t.laps.filter(e).slice(0,9):[],this.finished.push(r),this.emit("finish",r,{lap:0}))})}spend(t,e,n){if(t==="wave")for(let s of this.waves)s.id===e&&s.hit.add(n);else for(let s of[this.missiles,this.mines])for(let r of s)r.id===e&&(r.t=0)}assign(t){this.sim=t;for(let e of this.ships)e.bot&&e.own!==(t===this.pid)&&(e.own=t===this.pid,e.net=null)}gone(t){for(let e of this.ships)e.pid===t&&!e.bot&&!e.me&&(e.bot=!0,e.own=this.sim===this.pid,e.net=null,e.wreckT=Math.min(e.wreckT,.3))}detach(){this.away=!0,this.outbox.length=0;for(let t of this.ships)!t.me&&!t.own&&(t.stand=!t.bot,t.bot=!0,t.own=!0,t.net=null,t.temp=!0)}attach(t,e){this.away=!1,this.sim=e,this.outbox.length=0;for(let n of this.ships)if(!n.me){n.stand&&t.includes(n.pid)&&(n.bot=!1),n.stand=!1;let s=n.bot&&e===this.pid;(!s||n.temp)&&n.temp&&n.finish&&n.fake&&(n.finish=0,n.fake=!1),n.temp=!1,n.own!==s&&(n.own=s,n.net=null)}this.replay()}here(t){for(let e of this.ships)e.pid===t&&!e.me&&(e.bot=!1,e.own=!1,e.net=null,e.fake&&(e.finish=0,e.fake=!1));this.replay()}replay(){for(let t of this.ships)t.own&&t.finish&&!t.fake&&this.outbox.push({k:"fin",i:t.id,time:t.finish,laps:t.laps})}offline(){for(let t of this.ships)t.me||(t.own||(t.net=null),t.bot=!0,t.own=!0);this.online=!1,this.outbox.length=0}tell(t){this.online&&!this.away&&this.outbox.push(t)}think(t,e){let n=this.track,s=t.ai,r=t.in,a=Math.max(20,t.vs),o=n.scalar(n.w,t.dist),l=n.scalar(n.k,t.dist+a*.55),c=n.scalar(n.k,t.dist+a*.12),h=pe(l*95,-.62,.62)*o+s.lane*o*.55+Math.sin(this.time*.35+s.wob)*1.5;if(!t.finish){for(let M of this.ships){if(M===t||M.wreckT)continue;let T=M.dist-t.dist;T>0&&T<26&&M.vs<t.vs+3&&Math.abs(M.x-t.x)<4.5&&(h=M.x+(t.x>=M.x?6:-6))}for(let M of this.mines){let T=n.gap(t.dist,M.dist);T>0&&T<70&&Math.abs(M.x-h)<4&&t.id%3&&(h=M.x+(t.x>=M.x?5:-5))}if(!t.item)for(let M of this.pads){let T=n.gap(t.dist,M.s);T>10&&T<110&&!M.off&&Math.abs(M.x-t.x)<7&&(h=M.x)}for(let M of this.boosts){let T=n.gap(t.dist,M.s);T>5&&T<120&&Math.abs(M.x-t.x)<6&&t.id%2===0&&(h=M.x)}}for(let M of this.rocks){let T=n.gap(t.dist,M.s);T>0&&T<95&&Math.abs(M.x-h)<M.r+3&&(h=M.x+(h>=M.x?1:-1)*(M.r+3.4))}let f=null,u=n.wrap(t.dist);for(let M of this.cuts)u>M.a-80&&u<M.b-90&&(f=M,s.at!==M&&(s.at=M,s.cut=!t.finish&&this.rnd()<.42));if(!f)s.at=null;else if(s.cut&&(u>f.a-30||n.inLane(t.dist,t.x))){let M=f.mid(pe(u+a*.7,f.a+60,f.b-40));h=M;for(let T of this.rocks){let d=n.gap(t.dist,T.s);d>0&&d<95&&Math.abs(T.x-M)<7&&(h=T.x+(M>=T.x?1:-1)*(T.r+3.2))}}let p=!1;if(s.ram=Math.max(0,(s.ram||0)-e),!t.finish&&this.state==="race"){if(!s.ram&&this.clsIndex&&this.rnd()<e*[0,.35,.6][this.clsIndex])for(let M of this.ships){let T=M.dist-t.dist,d=M.x-t.x;if(M!==t&&!M.wreckT&&!M.inv&&Math.abs(T)<7&&Math.abs(d)>3.6&&Math.abs(d)<10&&n.inLane(M.dist,M.x)===n.inLane(t.dist,t.x)){let[_,y]=n.bounds(M.dist,M.x);if((d>0?y-M.x:M.x-_)<9){s.ram=.7,s.prey=M;break}}}s.ram&&s.prey&&!s.prey.wreckT&&Math.abs(s.prey.dist-t.dist)<9&&(p=!0,h=s.prey.x+Math.sign(s.prey.x-t.x)*3)}let[g,v]=n.bounds(t.dist,t.x),[m,x]=n.bounds(t.dist+a*.5,s.cut&&f?h:t.x);h=s.cut&&f?pe(h,m+3,x-3):pe(h,Math.max(g,m)+3,Math.min(v,x)-3),s.cut&&f||(h=pe(h,-o+(f?4.8:3.4),o-(f?4.8:3.4)));let w=pe((h-t.x)/(a*(p?.3:f?.55:.75)),-.36,.36)+c*a/6.2,P=c*a,E=this.yawMax(t);if(r.steer=pe((w-t.psi)*4+P/E,-1,1),r.abR=P>E*.85?.8:0,r.abL=P<-E*.85?.8:0,r.thrust=t.finish?.55:1,!(t.finish||t.out||this.state!=="race")&&t.item&&(s.fire-=e,s.fire<=0)){let M=t.item,T=this.target(t,170),d=this.ships.some(y=>y!==t&&y.dist<t.dist-12&&y.dist>t.dist-90);(M==="lance"?T&&Math.abs(l)<.006:M==="wave"?T:M==="mines"?d:M==="turbo"?Math.abs(l)<.003:t.energy<75||s.fire<-5)?this.use(t):s.fire<-9&&(t.item=null)}}yawMax(t){return(1.02+.3*t.team.handling)*(.94+.06*this.cls.v/100)}move(t,e,n){let s=this.track,r=t.team,a=t.in;if(t.inv=Math.max(0,t.inv-e),t.shieldT=Math.max(0,t.shieldT-e),t.slamT=Math.max(0,t.slamT-e),t.slid=Math.max(0,t.slid-e),t.shove=Math.max(0,t.shove-e),t.stun=Math.max(0,t.stun-e),t.boostT=Math.max(0,t.boostT-e),t.scrape=Math.max(0,t.scrape-e*4),t.wreckT>0){t.wreckT-=e,t.spin+=e*13*(.3+t.vs/this.cls.v);let U=s.scalar(s.k,t.dist),K=t.vs/Math.max(.4,1-U*t.x);n&&(t.dist+=K*e),t.vs*=Math.exp(-e*1.25),t.vx*=Math.exp(-e*1.5),t.x+=t.vx*e;let[G,Q]=s.bounds(t.dist,t.x);if((t.x<G+2||t.x>Q-2)&&(t.x=pe(t.x,G+2,Q-2),t.vx*=-.5),t.vh-=30*e,t.h+=t.vh*e,t.h<.9&&(t.h=.9,t.vh<-2&&this.emit("tumble",t,{}),t.vh=Math.abs(t.vh)*.55),t.wreckT<=0){t.wreckT=0,t.energy=60;{let[ut,yt]=s.bounds(t.dist,t.x);t.x=(ut+yt)/2}t.psi=0,t.vx=t.vh=0,t.rockT=2,t.h=Vn+5,t.vs=this.cls.v*.4,t.inv=2.5,this.emit("respawn",t)}return}let o=1-Math.exp(-e*9);t.steer+=(a.steer-t.steer)*o,t.abL+=(a.abL-t.abL)*o,t.abR+=(a.abR-t.abR)*o,t.thrust+=((n?a.thrust:0)-t.thrust)*(1-Math.exp(-e*6));let l=s.scalar(s.k,t.dist),c=s.scalar(s.kn,t.dist),h=s.scalar(s.w,t.dist),f=Math.cos(t.psi),u=Math.sin(t.psi),p=t.vs*f+t.vx*u,g=-t.vs*u+t.vx*f,v=this.cls.v*(.965+.07*r.speed),m=this.cls.a*(.75+.5*r.accel),x=t.thrust;if(t.bot){let U=this.online||!this.me||this.ships.some(Q=>Q.human&&!Q.me)?this.ships.reduce((Q,ut)=>!ut.bot&&!ut.finish&&(!Q||ut.dist>Q.dist)?ut:Q,null):this.me,K=U?U.dist-t.dist:0,G=!U||U.finish?0:pe(K/2200,-.075,.05);v*=this.cls.ai*t.ai.skill*(1+G)}t.boostT>0&&(v*=1.3,m*=2.8,x=Math.max(x,1)),t.stun>0&&(x*=.25);let w=p/v;p+=m*(x-Math.sign(w)*w*w)*e-p*.05*e,p-=p*(.16*(t.abL+t.abR)+1.1*Math.min(t.abL,t.abR))*e;let P=t.h>3.2,E=Math.exp(-(P||t.slid?1.6:5.6+1.8*r.handling)*e);p+=Math.abs(g)*(1-E)*.12,g*=E,g+=(t.abR-t.abL)*26*e*pe(p/60,0,1),t.vs=p*f-g*u,t.vx=p*u+g*f;let M=t.vs/Math.max(.4,1-l*t.x),T=l*M,d=pe(p/25,0,1),_=(t.steer*this.yawMax(t)+(t.abR-t.abL)*.62)*d*(t.stun>0?.6:t.slid?.5:1);if(t.human&&!t.finish){let U=t.assist===void 0?this.assist:t.assist;_+=T*U*.95,_+=(T/6.5*U-t.psi)*U*2.2*(1-.7*Math.abs(t.steer))}t.psi=pe(t.psi+(_-T)*e,-1.1,1.1);let y=t.vs,b=s.floor(t.dist,t.x);t.vs+=T*t.vx*e,t.vx-=T*y*e,n&&(t.dist+=M*e),t.x+=t.vx*e;let R=pe((s.floor(t.dist,t.x)-b)/e,-40,40);t.vh-=pe(R-(t.gv||0),-6,6),t.gv=R;let L=t.h<Vn*1.7,N=-34-Math.max(0,t.h-2)*7-c*M*M;L&&(N+=34*(Vn*1.7-t.h)/(Vn*.7)+Math.max(0,Vn-t.h)*420-t.vh*13),t.vh+=N*e,t.h+=t.vh*e,t.h<.45&&(t.h=.45,t.vh<0&&(t.vh*=-.2)),t.h>3?t.air+=e:(t.air>.35&&this.emit("land",t,{air:t.air}),t.air=0);let[O,V]=s.bounds(t.dist,t.x);if(t.x<O+2||t.x>V-2){let U=t.x>V-2?1:-1,K=t.x;t.x=U>0?V-2:O+2,V-O<4&&(t.x=(V+O)/2);let G=Math.max(0,t.vx*U)+pe((Math.abs(K-t.x)-.35)*14,0,26);if(G>.2){if(n&&t.slamT&&G>(t.human?10:t.bot?6:8.5)&&this.takedown(t))return;t.vx=-U*G*.32,t.vs*=1-pe(G*.006,0,.3)-.35*e,t.psi-=pe(t.psi*U,0,1)*U*(G>6?.55:.12),G>6&&n?(this.hurt(t,G*.32,null),this.emit("wall",t,{hit:G,side:U})):t.scrape<.5&&this.emit("scrape",t,{side:U}),t.scrape=1,t.side=U}}if(t.rockT=Math.max(0,(t.rockT||0)-e),n&&!t.rockT&&t.h<3.6)for(let U of this.rocks){let K=s.gap(U.s,t.dist);if(Math.abs(K)>U.r+3.4)continue;let G=t.x-U.x;if(Math.abs(G)>U.r+1.5)continue;if(t.slamT&&this.takedown(t))return;let Q=G>=0?-1:1,ut=Math.abs(G)<U.r*.75;t.rockT=.5,t.x=pe(U.x-Q*(U.r+1.7),O+2,V-2),t.vx=-Q*9,t.vs*=ut?.45:.72,t.boostT=0,t.vh+=4,this.hurt(t,ut?17:9,null),this.emit("wall",t,{hit:ut?26:15,side:Q,rock:1});break}if(n){let U=s.length,K=s.wrap(t.dist),G=M*e+.01;if(t.h<3){for(let Pt of this.boosts)Math.abs(Pt.x-t.x)<4&&Math.abs(s.gap(Pt.s,K))<5+G&&t.boostT<.5&&(t.boostT=.75,this.emit("boost",t));if(!t.item&&!t.finish)for(let Pt of this.pads)!Pt.off&&Math.abs(Pt.x-t.x)<3.4&&Math.abs(s.gap(Pt.s,K))<3+G&&(Pt.off=1.2,this.give(t));let[ut,yt]=this.pit;t.pit=K>ut&&K<yt&&t.x>h*.25,t.pit&&(t.energy=Math.min(100,t.energy+34*e))}let Q=Math.floor(t.dist/U);if(Q>t.lap&&t.dist>0){let ut=this.time-t.lapStart;t.laps.push(ut),t.lapStart=this.time,t.lap=Q,Q>=this.laps&&!t.finish&&!t.out?(t.finish=this.time,t.fake=(this.away||this.online&&!!t.pid)&&!t.me,t.item=null,this.finished.push(t),this.tell({k:"fin",i:t.id,time:t.finish,laps:t.laps}),this.emit("finish",t,{lap:ut})):t.finish||this.emit("lap",t,{lap:ut}),this.trial&&!t.finish&&(t.item="turbo")}}let H=1-Math.exp(-e*7);t.roll+=(pe(t.steer*.62+(t.abR-t.abL)*.28,-.95,.95)-t.roll)*H,t.pitch+=(pe(t.vh*.02,-.3,.3)-t.pitch)*H,t.spin=t.stun>0?t.spin+e*9:0}give(t){let e=t.rank<=2,n=this.rnd(),s=e?{turbo:2,lance:1.6,mines:3,shield:3,wave:.2}:t.rank>=6?{turbo:3.5,lance:3,mines:.6,shield:1.2,wave:1.8}:{turbo:2.6,lance:3,mines:1.6,shield:1.8,wave:.8},r=0,a=0;for(let o of Ap)r+=s[o];for(let o of Ap)if(a+=s[o]/r,n<=a){t.item=o;break}t.item||(t.item="turbo"),t.ai.fire=1+this.rnd()*3,this.emit("pickup",t)}target(t,e){let n=null,s=e;for(let r of this.ships){let a=r.dist-t.dist;r!==t&&!r.wreckT&&!r.finish&&a>6&&a<s&&(s=a,n=r)}return n}use(t){let e=t.item;if(!e||t.wreckT||t.finish||this.state!=="race")return;t.item=null,e==="turbo"&&(t.boostT=2),e==="shield"&&(t.shieldT=6);let n=e==="lance"?this.target(t,320):null,s=t.id+"-"+this.pid+"-"+this.seq++;this.tell({k:"fire",i:t.id,item:e,d:t.dist,x:t.x,v:t.vs,id:s,to:n?n.id:-1}),this.launch(t,e,{d:t.dist,x:t.x,v:t.vs,id:s,to:n,age:0})}launch(t,e,{d:n,x:s,v:r,id:a,to:o,age:l}){if(e==="lance"){let c=Math.max(60,r)+75;this.missiles.push({id:a,dist:n+5+c*l,x:s,h:1.4,v:c,own:t,to:o,t:3.6-l})}if(e==="mines")for(let c=0;c<3;c++)this.mines.push({id:a+"."+c,dist:n-9-c*10,x:s+(c-1)*1.4,own:t,arm:.5-l,t:34-l,ph:c});if(e==="wave"){let c=Math.max(90,r)+95;this.waves.push({id:a,dist:n+14+c*l,own:t,v:c,t:2.6-l,hit:new Set([t])})}this.emit("fire",t,{item:e})}absorb(t){!t.item||t.wreckT||t.finish||(t.item=null,t.energy=Math.min(100,t.energy+18),this.emit("absorb",t))}hurt(t,e,n){return t.inv||t.shieldT||t.wreckT||t.finish?!1:(t.energy-=e*(1.25-.55*t.team.shield)*(t.human?1:.55),t.energy<=0&&this.wreck(t,n,0),!0)}wreck(t,e,n){t.energy=0,t.wreckT=2.4,t.item=null,t.boostT=0,t.vs*=.7,t.vx*=.4,t.vh=8,t.spin=0,t.slamT=0,n&&e&&this.credit(e),this.emit("wreck",t,{by:e,td:n}),this.tell({k:"wreck",i:t.id,by:e?e.id:-1,td:n})}takedown(t){return t.inv||t.shieldT||t.wreckT||t.finish||!t.slamBy?!1:(this.wreck(t,t.slamBy,1),!0)}credit(t){t.tds++,t.own&&!t.wreckT&&!t.finish&&(t.energy=Math.min(100,t.energy+25),t.boostT=Math.max(t.boostT,1.1))}strike(t,e,n,s,r,a){let o=!(t.inv||t.shieldT||t.wreckT);o&&(t.vs*=n,t.stun=.75,t.boostT=0,t.vh+=7,this.hurt(t,e,s)),this.emit("hit",t,{by:s,kind:r,real:o}),this.tell({k:"hit",i:t.id,by:s?s.id:-1,kind:r,id:a,real:o?1:0})}weapons(t){let e=this.track;for(let n of this.pads)n.off&&(n.off=Math.max(0,n.off-t));for(let n of this.missiles){n.t-=t;let s=n.dist;n.dist+=n.v*t;let[r,a]=e.bounds(n.dist,n.x),o=n.to&&!n.to.wreckT&&n.to.dist>n.dist-4?n.to.x:n.x;n.x=pe(n.x+pe(o-n.x,-20*t,20*t),r+.5,a-.5);for(let l of this.ships)l.own&&l!==n.own&&!l.wreckT&&n.t>0&&l.dist>s-3&&l.dist<n.dist+3&&Math.abs(l.x-n.x)<2.8&&(this.strike(l,26,.5,n.own,"lance",n.id),n.t=0)}this.missiles=this.missiles.filter(n=>n.t>0);for(let n of this.mines)if(n.t-=t,n.arm-=t,n.arm<0)for(let s of this.ships)s.own&&!s.wreckT&&!s.finish&&n.t>0&&Math.abs(s.x-n.x)<2.7&&Math.abs(e.gap(s.dist,n.dist))<3.2&&(this.strike(s,20,.6,n.own,"mines",n.id),n.t=0);this.mines=this.mines.filter(n=>n.t>0);for(let n of this.waves){n.t-=t,n.dist+=n.v*t;for(let s of this.ships)s.own&&!n.hit.has(s)&&!s.wreckT&&!s.finish&&s.dist>n.own.dist&&s.dist<n.dist&&(n.hit.add(s),this.strike(s,16,.62,n.own,"wave",n.id),s.vh+=12)}this.waves=this.waves.filter(n=>n.t>0)}collide(){let t=this.ships;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n];if(s.wreckT||r.wreckT)continue;let a=r.dist-s.dist;if(Math.abs(a)>7)continue;let o=r.x-s.x;if(Math.abs(o)>3.4||Math.abs(s.h-r.h)>2.4)continue;let l=(3.4-Math.abs(o))*.5,c=o>=0?1:-1,h=(s.vx-r.vx)*c,f=s.own,u=r.own;if(f&&(s.x-=l*c*.6),u&&(r.x+=l*c*.6),h>0&&(f&&(s.vx-=c*h*.8),u&&(r.vx+=c*h*.8)),f&&(s.vx-=c*1.2),u&&(r.vx+=c*1.2),h>3&&!s.shove&&!r.shove){let p=s.vx*c,g=-r.vx*c,[v,m,x]=p>=g?[s,r,c]:[r,s,-c],w=x>0?v.abR:v.abL;s.shove=r.shove=.4,m.own&&!m.shieldT&&!m.inv&&(m.vx+=x*pe(4+h*.75+w*5,0,19),m.slid=.5,m.slamT=2.2,m.slamBy=v,m.psi+=x*.05),v.own&&(v.vx-=x*h*.25),this.emit("slam",m,{by:v,hit:h})}if(Math.abs(a)>4){let[p,g]=a>0?[r,s]:[s,r];if(g.vs>p.vs){let v=(g.vs-p.vs)*.4;g.own&&(g.vs-=v),p.own&&(p.vs+=v*.8)}}(s.human||r.human)&&h>2.5&&this.emit("bump",s.human?s:r,{side:s.human?c:-c,hit:h,other:s.human?r:s})}}order(){let t=this.ships.slice().sort((e,n)=>e.finish&&n.finish?e.finish-n.finish:e.finish?-1:n.finish?1:n.dist-e.dist);t.forEach((e,n)=>{e.rank=n+1}),this.ranking=t}results(){this.order();let t=this.track.length*this.laps;return this.ranking.map(e=>({ship:e,time:e.finish||this.time+(t-e.dist)/(this.cls.v*.9),est:!e.finish,best:e.laps.length?Math.min(...e.laps):0}))}}});async function Wu(){let i=new AbortController,t=setTimeout(()=>i.abort(),8e3);try{let n=await(await fetch(fn+"/races",{signal:i.signal,cache:"no-store"})).json();return Array.isArray(n)?n.filter(s=>s&&/^\d{6}$/.test(s.code)):[]}finally{clearTimeout(t)}}var hr,fn,Fs,Gu,Vc,Gc=qs(()=>{hr=typeof window<"u"&&(window.__server||/^https?:$/.test(location.protocol)&&location.host)||"perigee.benshelock.workers.dev",fn=(typeof window<"u"&&/^(localhost|127\.)/.test(hr)?"http://":"https://")+hr;Fs=i=>Math.round(i*100)/100,Gu=i=>Math.round(i*1e3)/1e3,Vc=class{constructor(t,e=globalThis.WebSocket){this.on=t,this.WS=e,this.id=0,this.room=null,this.ws=null,this.off=0,this.rtt=0,this.racing=!1,this.done=!1}get live(){return!!this.ws&&this.ws.readyState===1}now(){return Date.now()+this.off}connect(t,e,n,s,r,a={}){this.close(),this.who={host:t,name:n,team:s,extra:a},this.open(t,e,n,s,r)}look(t){Object.assign(this.who,{name:t.name,team:t.team}),Object.assign(this.who.extra,{ship:t.ship,pilot:t.pilot}),this.send({t:"set",...t})}retry(){this.trying=!0,this.until=Date.now()+4e4,this.on({t:"drop"}),this.again(200)}again(t){clearTimeout(this.rt),this.rt=setTimeout(()=>{if(this.trying){if(Date.now()>this.until){this.fail("Could not get back into the race.");return}this.open(this.who.host,this.code,this.who.name,this.who.team,!1,!0)}},t)}fail(t){this.trying=!1,this.racing=!1,this.stop(),this.on({t:"lost",why:t})}open(t,e,n,s,r,a){let o=/^(localhost|127\.|192\.168\.|10\.)/.test(t),l=new URLSearchParams({v:"3",name:n,team:s,public:r?1:0,u:this.who.extra.u||"",title:this.who.extra.title||"",ship:this.who.extra.ship||"",pilot:this.who.extra.pilot||""});a&&(l.set("id",this.id),l.set("key",this.key),l.set("done",this.done?1:0));let c;try{c=this.ws=new this.WS(`${o?"ws":"wss"}://${t}/ws/${e||"new"}?${l}`)}catch{this.ws=null,a?this.again(1500):this.on({t:"lost",why:"Could not reach the server."});return}this.best=1e9,this.opened=!1;let h="",f=!1,u=p=>{if(this.ws===c){if(clearInterval(this.timer),clearTimeout(this.wait),h&&a){this.fail(h);return}if(a&&!f){this.ws=null,this.again(1500);return}if(this.racing&&this.id&&this.key){this.ws=null,this.retry();return}this.stop(),this.on({t:"lost",why:p})}};this.lose=u,this.heard=Date.now(),this.beat=Date.now(),this.wait=setTimeout(()=>{if(!f){let p=c;u("The server did not answer. Check your connection.");try{p.close()}catch{}}},a?6e3:1e4),c.onopen=()=>{this.opened=!0;for(let p=0;p<5;p++)setTimeout(()=>this.ping(),p*150);this.timer=setInterval(()=>this.ping(),2e3)},c.onmessage=p=>{let g;try{g=JSON.parse(p.data)}catch{return}if(this.ws===c){if(this.heard=Date.now(),g.t==="pong"){let v=Date.now()-g.c;this.rtt=v,this.best=Math.min(this.best+2,1e9),v<=this.best&&(this.best=v,this.off=g.s+v/2-Date.now());return}if(g.t==="no"){h=g.why;return}g.t==="you"&&(this.id=g.id,this.key=g.key,f=!0,clearTimeout(this.wait)),g.t==="lobby"&&(this.room=g,this.code=g.code,this.trying&&(this.trying=!1,this.on({t:"resumed"}))),g.t==="start"&&(this.racing=!0,this.done=!1),this.on(g)}},c.onclose=()=>u(h||(this.id?"Connection to the room was lost.":"Could not reach the server. Check your connection and the server address.")),c.onerror=()=>{}}ping(){let t=Date.now(),e=t-this.beat<3500;if(this.beat=t,e&&t-this.heard>7e3&&this.ws&&this.opened){let n=this.ws;this.lose("Connection to the room was lost.");try{n.close()}catch{}return}this.send({t:"ping",c:Date.now()})}send(t){t.t==="done"&&(this.done=!0),t.t==="back"&&(this.racing=!1),this.live&&this.ws.send(JSON.stringify(t))}stop(){clearTimeout(this.rt),this.trying=!1,this.racing=!1,clearInterval(this.timer),clearTimeout(this.wait),this.ws=null,this.id=0,this.room=null}close(){let t=this.ws;if(this.stop(),t)try{t.close(1e3)}catch{}}tick(t,e){if(!this.live)return;for(let s of t.outbox)this.send({t:"e",n:Gu(t.time),...s});if(t.outbox.length=0,(this.acc=(this.acc||0)+e)<1/15)return;this.acc%=1/15;let n=t.ships.filter(s=>s.own).map(s=>[s.id,Fs(s.dist),Fs(s.x),Fs(s.h),Fs(s.vs),Fs(s.vx),Gu(s.psi),Fs(s.steer),Fs(s.abR-s.abL),Fs(s.thrust),(s.boostT>0?1:0)|(s.shieldT>0?2:0)|(s.wreckT>0?4:0)|(s.scrape>.6?8:0)|(s.inv>0?16:0)|(s.stun>0?32:0),Math.round(s.energy)]);n.length&&this.send({t:"s",n:Gu(t.time),s:n})}}});var ta,Cn,lo,ks,Bs,zs,co,Yp,Zp,Q_,ty,ey,ny,Jp,iy,sy,ry,ay,Kp,Sw,jp=qs(()=>{ta=function(i,t){let s=i,r=lo[t],a=null,o=0,l=null,c=[],h={},f=function(d,_){o=s*4+17,a=(function(y){let b=new Array(y);for(let R=0;R<y;R+=1){b[R]=new Array(y);for(let L=0;L<y;L+=1)b[R][L]=null}return b})(o),u(0,0),u(o-7,0),u(0,o-7),v(),g(),x(d,_),s>=7&&m(d),l==null&&(l=E(s,r,c)),w(l,_)},u=function(d,_){for(let y=-1;y<=7;y+=1)if(!(d+y<=-1||o<=d+y))for(let b=-1;b<=7;b+=1)_+b<=-1||o<=_+b||(0<=y&&y<=6&&(b==0||b==6)||0<=b&&b<=6&&(y==0||y==6)||2<=y&&y<=4&&2<=b&&b<=4?a[d+y][_+b]=!0:a[d+y][_+b]=!1)},p=function(){let d=0,_=0;for(let y=0;y<8;y+=1){f(!0,y);let b=Bs.getLostPoint(h);(y==0||d>b)&&(d=b,_=y)}return _},g=function(){for(let d=8;d<o-8;d+=1)a[d][6]==null&&(a[d][6]=d%2==0);for(let d=8;d<o-8;d+=1)a[6][d]==null&&(a[6][d]=d%2==0)},v=function(){let d=Bs.getPatternPosition(s);for(let _=0;_<d.length;_+=1)for(let y=0;y<d.length;y+=1){let b=d[_],R=d[y];if(a[b][R]==null)for(let L=-2;L<=2;L+=1)for(let N=-2;N<=2;N+=1)L==-2||L==2||N==-2||N==2||L==0&&N==0?a[b+L][R+N]=!0:a[b+L][R+N]=!1}},m=function(d){let _=Bs.getBCHTypeNumber(s);for(let y=0;y<18;y+=1){let b=!d&&(_>>y&1)==1;a[Math.floor(y/3)][y%3+o-8-3]=b}for(let y=0;y<18;y+=1){let b=!d&&(_>>y&1)==1;a[y%3+o-8-3][Math.floor(y/3)]=b}},x=function(d,_){let y=r<<3|_,b=Bs.getBCHTypeInfo(y);for(let R=0;R<15;R+=1){let L=!d&&(b>>R&1)==1;R<6?a[R][8]=L:R<8?a[R+1][8]=L:a[o-15+R][8]=L}for(let R=0;R<15;R+=1){let L=!d&&(b>>R&1)==1;R<8?a[8][o-R-1]=L:R<9?a[8][15-R-1+1]=L:a[8][15-R-1]=L}a[o-8][8]=!d},w=function(d,_){let y=-1,b=o-1,R=7,L=0,N=Bs.getMaskFunction(_);for(let O=o-1;O>0;O-=2)for(O==6&&(O-=1);;){for(let V=0;V<2;V+=1)if(a[b][O-V]==null){let H=!1;L<d.length&&(H=(d[L]>>>R&1)==1),N(b,O-V)&&(H=!H),a[b][O-V]=H,R-=1,R==-1&&(L+=1,R=7)}if(b+=y,b<0||o<=b){b-=y,y=-y;break}}},P=function(d,_){let y=0,b=0,R=0,L=new Array(_.length),N=new Array(_.length);for(let U=0;U<_.length;U+=1){let K=_[U].dataCount,G=_[U].totalCount-K;b=Math.max(b,K),R=Math.max(R,G),L[U]=new Array(K);for(let Pt=0;Pt<L[U].length;Pt+=1)L[U][Pt]=255&d.getBuffer()[Pt+y];y+=K;let Q=Bs.getErrorCorrectPolynomial(G),yt=co(L[U],Q.getLength()-1).mod(Q);N[U]=new Array(Q.getLength()-1);for(let Pt=0;Pt<N[U].length;Pt+=1){let lt=Pt+yt.getLength()-N[U].length;N[U][Pt]=lt>=0?yt.getAt(lt):0}}let O=0;for(let U=0;U<_.length;U+=1)O+=_[U].totalCount;let V=new Array(O),H=0;for(let U=0;U<b;U+=1)for(let K=0;K<_.length;K+=1)U<L[K].length&&(V[H]=L[K][U],H+=1);for(let U=0;U<R;U+=1)for(let K=0;K<_.length;K+=1)U<N[K].length&&(V[H]=N[K][U],H+=1);return V},E=function(d,_,y){let b=Yp.getRSBlocks(d,_),R=Zp();for(let N=0;N<y.length;N+=1){let O=y[N];R.put(O.getMode(),4),R.put(O.getLength(),Bs.getLengthInBits(O.getMode(),d)),O.write(R)}let L=0;for(let N=0;N<b.length;N+=1)L+=b[N].dataCount;if(R.getLengthInBits()>L*8)throw"code length overflow. ("+R.getLengthInBits()+">"+L*8+")";for(R.getLengthInBits()+4<=L*8&&R.put(0,4);R.getLengthInBits()%8!=0;)R.putBit(!1);for(;!(R.getLengthInBits()>=L*8||(R.put(236,8),R.getLengthInBits()>=L*8));)R.put(17,8);return P(R,b)};h.addData=function(d,_){_=_||"Byte";let y=null;switch(_){case"Numeric":y=Q_(d);break;case"Alphanumeric":y=ty(d);break;case"Byte":y=ey(d);break;case"Kanji":y=ny(d);break;default:throw"mode:"+_}c.push(y),l=null},h.isDark=function(d,_){if(d<0||o<=d||_<0||o<=_)throw d+","+_;return a[d][_]},h.getModuleCount=function(){return o},h.make=function(){if(s<1){let d=1;for(;d<40;d++){let _=Yp.getRSBlocks(d,r),y=Zp();for(let R=0;R<c.length;R++){let L=c[R];y.put(L.getMode(),4),y.put(L.getLength(),Bs.getLengthInBits(L.getMode(),d)),L.write(y)}let b=0;for(let R=0;R<_.length;R++)b+=_[R].dataCount;if(y.getLengthInBits()<=b*8)break}s=d}f(!1,p())},h.createTableTag=function(d,_){d=d||2,_=typeof _>"u"?d*4:_;let y="";y+='<table style="',y+=" border-width: 0px; border-style: none;",y+=" border-collapse: collapse;",y+=" padding: 0px; margin: "+_+"px;",y+='">',y+="<tbody>";for(let b=0;b<h.getModuleCount();b+=1){y+="<tr>";for(let R=0;R<h.getModuleCount();R+=1)y+='<td style="',y+=" border-width: 0px; border-style: none;",y+=" border-collapse: collapse;",y+=" padding: 0px; margin: 0px;",y+=" width: "+d+"px;",y+=" height: "+d+"px;",y+=" background-color: ",y+=h.isDark(b,R)?"#000000":"#ffffff",y+=";",y+='"/>';y+="</tr>"}return y+="</tbody>",y+="</table>",y},h.createSvgTag=function(d,_,y,b){let R={};typeof arguments[0]=="object"&&(R=arguments[0],d=R.cellSize,_=R.margin,y=R.alt,b=R.title),d=d||2,_=typeof _>"u"?d*4:_,y=typeof y=="string"?{text:y}:y||{},y.text=y.text||null,y.id=y.text?y.id||"qrcode-description":null,b=typeof b=="string"?{text:b}:b||{},b.text=b.text||null,b.id=b.text?b.id||"qrcode-title":null;let L=h.getModuleCount()*d+_*2,N,O,V,H,U="",K;for(K="l"+d+",0 0,"+d+" -"+d+",0 0,-"+d+"z ",U+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',U+=R.scalable?"":' width="'+L+'px" height="'+L+'px"',U+=' viewBox="0 0 '+L+" "+L+'" ',U+=' preserveAspectRatio="xMinYMin meet"',U+=b.text||y.text?' role="img" aria-labelledby="'+M([b.id,y.id].join(" ").trim())+'"':"",U+=">",U+=b.text?'<title id="'+M(b.id)+'">'+M(b.text)+"</title>":"",U+=y.text?'<description id="'+M(y.id)+'">'+M(y.text)+"</description>":"",U+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',U+='<path d="',V=0;V<h.getModuleCount();V+=1)for(H=V*d+_,N=0;N<h.getModuleCount();N+=1)h.isDark(V,N)&&(O=N*d+_,U+="M"+O+","+H+K);return U+='" stroke="transparent" fill="black"/>',U+="</svg>",U},h.createDataURL=function(d,_){d=d||2,_=typeof _>"u"?d*4:_;let y=h.getModuleCount()*d+_*2,b=_,R=y-_;return ay(y,y,function(L,N){if(b<=L&&L<R&&b<=N&&N<R){let O=Math.floor((L-b)/d),V=Math.floor((N-b)/d);return h.isDark(V,O)?0:1}else return 1})},h.createImgTag=function(d,_,y){d=d||2,_=typeof _>"u"?d*4:_;let b=h.getModuleCount()*d+_*2,R="";return R+="<img",R+=' src="',R+=h.createDataURL(d,_),R+='"',R+=' width="',R+=b,R+='"',R+=' height="',R+=b,R+='"',y&&(R+=' alt="',R+=M(y),R+='"'),R+="/>",R};let M=function(d){let _="";for(let y=0;y<d.length;y+=1){let b=d.charAt(y);switch(b){case"<":_+="&lt;";break;case">":_+="&gt;";break;case"&":_+="&amp;";break;case'"':_+="&quot;";break;default:_+=b;break}}return _},T=function(d){d=typeof d>"u"?2:d;let y=h.getModuleCount()*1+d*2,b=d,R=y-d,L,N,O,V,H,U={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},K={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},G="";for(L=0;L<y;L+=2){for(O=Math.floor((L-b)/1),V=Math.floor((L+1-b)/1),N=0;N<y;N+=1)H="\u2588",b<=N&&N<R&&b<=L&&L<R&&h.isDark(O,Math.floor((N-b)/1))&&(H=" "),b<=N&&N<R&&b<=L+1&&L+1<R&&h.isDark(V,Math.floor((N-b)/1))?H+=" ":H+="\u2588",G+=d<1&&L+1>=R?K[H]:U[H];G+=`
`}return y%2&&d>0?G.substring(0,G.length-y-1)+Array(y+1).join("\u2580"):G.substring(0,G.length-1)};return h.createASCII=function(d,_){if(d=d||1,d<2)return T(_);d-=1,_=typeof _>"u"?d*2:_;let y=h.getModuleCount()*d+_*2,b=_,R=y-_,L,N,O,V,H=Array(d+1).join("\u2588\u2588"),U=Array(d+1).join("  "),K="",G="";for(L=0;L<y;L+=1){for(O=Math.floor((L-b)/d),G="",N=0;N<y;N+=1)V=1,b<=N&&N<R&&b<=L&&L<R&&h.isDark(O,Math.floor((N-b)/d))&&(V=0),G+=V?H:U;for(O=0;O<d;O+=1)K+=G+`
`}return K.substring(0,K.length-1)},h.renderTo2dContext=function(d,_){_=_||2;let y=h.getModuleCount();for(let b=0;b<y;b++)for(let R=0;R<y;R++)d.fillStyle=h.isDark(b,R)?"black":"white",d.fillRect(R*_,b*_,_,_)},h};ta.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};ta.createStringToBytes=function(i,t){let e=(function(){let s=sy(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),f=r(),u=String.fromCharCode(l<<8|c),p=h<<8|f;o[u]=p,a+=1}if(a!=t)throw a+" != "+t;return o})(),n=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};Cn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},lo={L:1,M:0,Q:3,H:2},ks={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Bs=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^n},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return i[a-1]},s.getMaskFunction=function(a){switch(a){case ks.PATTERN000:return function(o,l){return(o+l)%2==0};case ks.PATTERN001:return function(o,l){return o%2==0};case ks.PATTERN010:return function(o,l){return l%3==0};case ks.PATTERN011:return function(o,l){return(o+l)%3==0};case ks.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case ks.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case ks.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case ks.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=co([1],0);for(let l=0;l<a;l+=1)o=o.multiply(co([1,zs.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case Cn.MODE_NUMBER:return 10;case Cn.MODE_ALPHA_NUM:return 9;case Cn.MODE_8BIT_BYTE:return 8;case Cn.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case Cn.MODE_NUMBER:return 12;case Cn.MODE_ALPHA_NUM:return 11;case Cn.MODE_8BIT_BYTE:return 16;case Cn.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case Cn.MODE_NUMBER:return 14;case Cn.MODE_ALPHA_NUM:return 13;case Cn.MODE_8BIT_BYTE:return 16;case Cn.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1){let p=0,g=a.isDark(f,u);for(let v=-1;v<=1;v+=1)if(!(f+v<0||o<=f+v))for(let m=-1;m<=1;m+=1)u+m<0||o<=u+m||v==0&&m==0||g==a.isDark(f+v,u+m)&&(p+=1);p>5&&(l+=3+p-5)}for(let f=0;f<o-1;f+=1)for(let u=0;u<o-1;u+=1){let p=0;a.isDark(f,u)&&(p+=1),a.isDark(f+1,u)&&(p+=1),a.isDark(f,u+1)&&(p+=1),a.isDark(f+1,u+1)&&(p+=1),(p==0||p==4)&&(l+=3)}for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(f,u)&&!a.isDark(f,u+1)&&a.isDark(f,u+2)&&a.isDark(f,u+3)&&a.isDark(f,u+4)&&!a.isDark(f,u+5)&&a.isDark(f,u+6)&&(l+=40);for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(u,f)&&!a.isDark(u+1,f)&&a.isDark(u+2,f)&&a.isDark(u+3,f)&&a.isDark(u+4,f)&&!a.isDark(u+5,f)&&a.isDark(u+6,f)&&(l+=40);let c=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1)a.isDark(u,f)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},s})(),zs=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),co=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let a=0;a<i.length-s;a+=1)r[a]=i[a+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=zs.gexp(zs.glog(n.getAt(a))+zs.glog(s.getAt(o)));return co(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=zs.glog(n.getAt(0))-zs.glog(s.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=zs.gexp(zs.glog(s.getAt(o))+r);return co(a,0).mod(s)},n},Yp=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},n=function(s,r){switch(r){case lo.L:return i[(s-1)*4+0];case lo.M:return i[(s-1)*4+1];case lo.Q:return i[(s-1)*4+2];case lo.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=n(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],f=a[c*3+1],u=a[c*3+2];for(let p=0;p<h;p+=1)l.push(t(f,u))}return l},e})(),Zp=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},Q_=function(i){let t=Cn.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},ty=function(i){let t=Cn.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},ey=function(i){let t=Cn.MODE_8BIT_BYTE,e=i,n=ta.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},s},ny=function(i){let t=Cn.MODE_KANJI,e=i,n=ta.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},Jp=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},iy=function(){let i=0,t=0,e=0,n="",s={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(i=i<<8|o&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)n+="="}},s.toString=function(){return n},s},sy=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),s+=6}let o=n>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},ry=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,h,f){s[h*e+c]=f},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let h=2,f=o(h);c.writeByte(h);let u=0;for(;f.length-u>255;)c.writeByte(255),c.writeBytes(f,u,255),u+=255;c.writeByte(f.length-u),c.writeBytes(f,u,f.length-u),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,f=0,u=0,p={};return p.write=function(g,v){if(g>>>v)throw"length over";for(;f+v>=8;)h.writeByte(255&(g<<f|u)),v-=8-f,g>>>=8-f,u=0,f=0;u=g<<f|u,f=f+v},p.flush=function(){f>0&&h.writeByte(u)},p},o=function(c){let h=1<<c,f=(1<<c)+1,u=c+1,p=l();for(let w=0;w<h;w+=1)p.add(String.fromCharCode(w));p.add(String.fromCharCode(h)),p.add(String.fromCharCode(f));let g=Jp(),v=a(g);v.write(h,u);let m=0,x=String.fromCharCode(s[m]);for(m+=1;m<s.length;){let w=String.fromCharCode(s[m]);m+=1,p.contains(x+w)?x=x+w:(v.write(p.indexOf(x),u),p.size()<4095&&(p.size()==1<<u&&(u+=1),p.add(x+w)),x=w)}return v.write(p.indexOf(x),u),v.write(f,u),v.flush(),g.toByteArray()},l=function(){let c={},h=0,f={};return f.add=function(u){if(f.contains(u))throw"dup key:"+u;c[u]=h,h+=1},f.size=function(){return h},f.indexOf=function(u){return c[u]},f.contains=function(u){return typeof c[u]<"u"},f};return r},ay=function(i,t,e){let n=ry(i,t);for(let o=0;o<t;o+=1)for(let l=0;l<i;l+=1)n.setPixel(l,o,e(l,o));let s=Jp();n.write(s);let r=iy(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},Kp=ta,Sw=ta.stringToBytes});var tm={};Bm(tm,{TV:()=>ly});async function ly(i,t){let{set:e,sound:n,renderer:s,scene:r,camera:a,tracks:o,esc:l,fmt:c,ORD:h}=i,f=document.querySelector("#tv"),u=D=>f.querySelector(D),p=new Map,g=Z,v="lobby",m=0,x=4,w="",P=0,E=0,M=1,T=0,d=!1,_=[],y=0,b=!1,R=0,L=!0,N=null,O={n:0,t:0,all:0,frames:0},V=()=>o.find(e.track)||o.list[0],H=()=>[...p.values()],U=()=>H().find(D=>!D.gone)||null,K=D=>ar(D.ship,D.name)||Gn[D.team]||Gn[0],G=(D,k)=>yt.send({...k,to:D.id}),Q=()=>{let D=U();yt.send({t:"st",s:v,paused:d,lead:D?D.id:0,track:V().name,cls:Rn[m].name,rivals:Math.min(x,8-Math.max(1,p.size)),players:H().filter(k=>!k.gone).map(k=>({id:k.id,name:k.name,ink:ea[k.slot]}))})},ut=()=>[0,1,2,3].find(D=>!H().some(k=>k.slot===D)),yt=new Xu(D=>{let k=D.id&&p.get(D.id);if(D.t==="in"){if(k&&D.v.length>=6){let[Y,F,B,$,ot,I]=D.v;k.in={steer:Math.max(-1,Math.min(1,Y||0)),abL:Math.max(0,Math.min(1,F||0)),abR:Math.max(0,Math.min(1,B||0)),thrust:Math.max(0,Math.min(1,$||0))},k.use!==void 0&&ot!==k.use&&(k.fire=1),k.abs!==void 0&&I!==k.abs&&(k.soak=1),k.use=ot,k.abs=I}return}if(D.t==="tv"){L=!0,w=D.code;for(let Y of D.pads)p.has(Y.id)||Pt(Y);for(let Y of H())D.pads.some(F=>F.id===Y.id)||lt(Y);at(),Q();return}if(D.t==="off"){L=!1,at();return}if(D.t==="join"){k?(Object.assign(k,D,{gone:0}),k.shipObj&&(k.shipObj.asleep=!1)):Pt(D),n.sfx("pickup"),at(),Q();return}if(D.t==="set"&&k){k.name=D.name,k.team=D.team,k.ship=D.ship,k.pilot=D.pilot,v==="lobby"&&Nt(),at(),Q();return}if(D.t==="left"&&k){lt(k),at(),Q();return}D.t==="do"&&k&&k===U()&&vt(D.k,D.v)}),Pt=D=>{let k=ut();k!==void 0&&(p.set(D.id,{...D,slot:k,in:{steer:0,abL:0,abR:0,thrust:0},gone:0}),v==="lobby"&&Nt())},lt=D=>{D.gone=Date.now(),D.shipObj&&(D.shipObj.asleep=!0),v==="lobby"&&setTimeout(()=>{D.gone&&Date.now()-D.gone>3500&&v==="lobby"&&(p.delete(D.id),Nt(),at(),Q())},4e3)};function vt(D,k){if(!b){if(v==="lobby"){if(D==="track"&&(e.track=o.step(e.track,k<0?-1:1),R=.6),D==="cls"&&(m=(m+(k<0?2:1))%3),D==="riv"&&(x=Qp[(Qp.indexOf(x)+(k<0?3:1))%4]),D==="start"){Gt();return}n.sfx("move"),at(),Q();return}D==="again"&&v==="results"&&Gt(),D==="lobby"&&bt(),D==="pause"&&v==="race"&&(d=!d,n.engine(!1,0,0,0,0),at(),Q())}}let At=(D,k)=>{b=!0;let Y=document.querySelector("#veil");Y.querySelector("span").textContent=D,Y.className="",setTimeout(()=>{try{k()}catch(F){console.error(F)}E=performance.now(),O.n=0,setTimeout(()=>{Y.className="off",b=!1},60)},400)};function Nt(){let D=H().filter(F=>!F.gone),k=D.length?D.map(K):Gn.slice(0,3),Y=k.length;N=k.map((F,B)=>({id:B,me:!1,team:F,dist:-16-Math.abs(B-(Y-1)/2)*2.4,x:(B-(Y-1)/2)*5.6,h:Vn+.4,psi:0,roll:0,pitch:0,steer:0,thrust:.25,boostT:0,shieldT:0,wreckT:0,spin:0,vs:0,stun:0,inv:0})),i.showField(N,N[0]),Xt()}function bt(){v="lobby",d=!1;for(let D of H())D.shipObj=null,D.gone&&p.delete(D.id);At("Docking",()=>{i.W.id!==e.track&&i.loadWorld(e.track),Nt(),n.play("menu"),at(),Q()})}function Gt(){let D=H().filter(k=>!k.gone);if(!(!D.length||b)){for(let k of H())k.gone&&p.delete(k.id);At(V().name,()=>{i.W.id!==e.track&&i.loadWorld(e.track);let k=D.map(B=>({pid:B.id,name:B.name,team:B.team,ship:B.ship}));for(let B=k.length-1;B>0;B--){let $=Math.floor(Math.random()*(B+1));[k[B],k[$]]=[k[$],k[B]]}let Y=[...Array(Math.min(x,8-k.length))].map((B,$)=>({pid:0,team:$%4,name:""})),F=i.startCouch({cls:m,laps:i.W.def.laps,assist:.45,roster:[...Y,...k],pid:k[0].pid});F.count=4.6,v="race",d=!1,y=0,O.n=O.all=O.frames=0,_=D.sort((B,$)=>B.slot-$.slot).map(B=>{let $=B.shipObj=F.ships.find(ot=>ot.pid===B.id);return B.fire=B.soak=0,B.wrecks=0,{p:B,s:$,lit:1,cam:{x:$.x,psi:0,h:0,d:9,fov:60,roll:0,shake:0,t:0},msgT:0,hit:0,last:{}}}),Xt(),at(),Q()})}}function Le(){let D=i.race;v="results",d=!1,n.engine(!1,0,0,0,0),D.order();for(let k of _)G(k.p,{t:"res",track:i.W.id,name:i.W.def.name,cls:m,pos:k.s.rank,n:D.ships.length,ms:Math.round(k.s.finish*1e3),best:Math.round((k.s.laps.length?Math.min(...k.s.laps):0)*1e3),tds:k.s.tds,wrecks:k.p.wrecks});T=O.frames?Math.round(1e3/(O.all/O.frames)):0,at(),Q()}let zt=D=>D<2?[[0,0,1,1]]:D===2?[[0,0,1,.5],[0,.5,1,.5]]:[[0,0,.5,.5],[.5,0,.5,.5],[0,.5,.5,.5],[.5,.5,.5,.5]],te=0,ae=0;function Xt(){let D=e.gfx?1080:720,k=Math.min(1,D/innerHeight)*M;te=Math.max(320,Math.round(innerWidth*k/2)*2),ae=Math.max(180,Math.round(innerHeight*k/2)*2),s.setPixelRatio(1),s.setSize(te,ae,!1);let Y=zt(v==="lobby"?1:_.length)[0];t.size(Math.round(te*Y[2]),Math.round(ae*Y[3]));let F=ae*Y[3]*.9;for(let B of[i.R,i.show])B&&(B.sparks.u.k.value=F,B.dust.u.k.value=F);i.W.sky.stars.material.uniforms.px.value=Math.max(1,ae/1e3)}addEventListener("resize",Xt);function qe(D){if(b||d||v!=="race")return;if(O.n++,O.n<30){O.t=0;return}if(O.t+=D,O.all+=D,O.frames++,O.n<100)return;let k=O.t/70;O.n=29,O.t=0,k>27&&M>.36?(M=Math.max(.35,M*(k>45?.68:.84)),Xt(),O.n=0):k>38&&e.gfx&&(e.gfx=0,t.quality=0,Xt())}let Re=[0,1,2,3].map(()=>new g),ge=(D,k)=>{let Y=i.W,F=[Math.round(D[0]*te),Math.round((1-D[1]-D[3])*ae),Math.round(D[2]*te),Math.round(D[3]*ae)];k&&(Y.sun.intensity=Y.th.sunPow*.55*(.1+.9*k.lit)),Y.dust.u.cam.value.copy(a.position),Y.sky.group.position.copy(a.position),a.aspect=F[2]/F[3],a.updateProjectionMatrix(),a.updateMatrixWorld(),t.render(r,a,F)},le=new g,$e=new g;function Ue(D){let k=i.W;if(!k)return;if(k.u.time.value=P,t.out.uniforms.tm.value=P*60%100,v==="lobby"&&N){let $=k.track,ot=Math.sin(P*.16)*.5,I=N.length;i.eyes(null),$.point(-16+11.5+I*1.5,ot*6+2,2.7,a.position),$e.set(...$.frame(-16).u),a.up.copy($e),$.point(-16,4.4+I*.7,1.7,le),a.lookAt(le),a.fov=48,a.clearViewOffset(),k.dust.u.k.value=0,t.out.uniforms.sp.value=0,t.out.uniforms.hit.value=0,i.drawField(i.show,N,P,D),ge([0,0,1,1],{lit:1});return}let Y=i.race;if(!Y)return;let F=zt(_.length),B=[];_.forEach(($,ot)=>{a.aspect=F[ot][2]*te/(F[ot][3]*ae),t.out.uniforms.sp.value=$.sp||0,i.raceCamera(D||.016,P,$.s,$.cam,0),$.sp=t.out.uniforms.sp.value,$.hit*=Math.exp(-D*3.5),B.push([a.position.clone(),a.quaternion.clone(),a.fov,k.dust.u.vel.value.clone(),k.dust.u.k.value]),Re[ot].copy(a.position);let I=k.track,j=Math.floor(I.wrap($.s.dist)/I.ds/I.sunStep)%I.sunAt.length;$.lit+=(I.sunAt[j]*I.cave(I.wrap($.s.dist),$.s.x)-$.lit)*(1-Math.exp(-(D||1)*8))}),k.lit=_[0].lit,i.eyes(Re.slice(0,_.length)),i.drawField(i.R,Y.ships,P,D),i.R.pads.update(Y.time),_.forEach(($,ot)=>{let[I,j,ct,ft,_t]=B[ot];a.position.copy(I),a.quaternion.copy(j),a.fov=ct,k.dust.u.vel.value.copy(ft),k.dust.u.k.value=_t,t.out.uniforms.sp.value=$.sp,t.out.uniforms.hit.value=$.hit,ge(F[ot],$)}),_.length===3&&(s.setRenderTarget(null),s.setScissor(te/2,0,te/2,ae/2),s.setScissorTest(!0),s.setClearColor("#000"),s.clear(),s.setScissorTest(!1))}let Ve=new Bt("#ffb060"),pn=new Bt("#fff"),Qe=new g,X=(D,k,Y=2)=>{D.msgT=Y;let F=D.el&&D.el.querySelector(".ms");F&&(F.textContent=k,F.className="ms on")},Fe=(D,k)=>G(D.p,{t:"buzz",ms:k});function q(){let D=i.race,k=i.R,Y=i.W.track;for(let F of D.events){if(F.type==="count"){n.sfx("count"),_.forEach(ft=>X(ft,String(F.n),.9));continue}if(F.type==="go"){n.sfx("go"),_.forEach(ft=>{X(ft,"Go",1),Fe(ft,120)});continue}let B=F.ship,$=_.find(ft=>ft.s===B),ot=F.by&&_.find(ft=>ft.s===F.by),I=Math.min(..._.map(ft=>Math.abs(ft.s.dist-B.dist))),j=$?.9:Math.max(0,1-I/140)*.6,ct=I<260;if(ct){Y.point(B.dist,B.x,B.h,le);let ft=Y.frame(B.dist);$e.set(...ft.u),Qe.set(...ft.t).multiplyScalar(B.vs*.7)}switch(F.type){case"wall":n.sfx("wall",j*Math.min(1,(F.hit||10)/14)),$&&($.cam.shake+=.35,Fe($,70)),ct&&k.sparks.burst(le,Qe,$e,Ve,14,14,.6,.5);break;case"bump":n.sfx("bump",j),$&&($.cam.shake+=.14,Fe($,35));break;case"slam":n.sfx("slam",$||ot?.8:j),$&&($.cam.shake+=.5,Fe($,110)),ot&&Fe(ot,60),ct&&k.sparks.burst(le,Qe,$e,Ve,16,15,.6,.5);break;case"boost":n.sfx("boost",j),$&&Fe($,40);break;case"pickup":$&&n.sfx("pickup",.7);break;case"absorb":$&&n.sfx("absorb");break;case"fire":n.sfx(F.item,j);break;case"hit":n.sfx(F.real?"hit":"bump",j),ct&&F.real&&k.sparks.burst(le,Qe,$e,Ve,36,24,1.2,.8),$&&F.real&&($.cam.shake+=.9,$.hit=1,Fe($,220),X($,F.by&&F.by!==B?F.by.name+" hit you":"Your own mine")),ot&&ot!==$&&F.real&&X(ot,"Hit "+B.name);break;case"wreck":n.sfx("wreck",Math.max(j,$?1:0)),ct&&k.sparks.burst(le,Qe,$e,Ve,70,32,2.2,1.2),$&&($.p.wrecks++,$.cam.shake+=1.6,$.hit=1,Fe($,450),X($,F.td&&F.by?F.by.name+" took you out":"Wrecked",2.4)),ot&&ot!==$&&(X(ot,(F.td?"Takedown! ":"Wrecked ")+B.name,2.6),F.td&&n.sfx("takedown"),Fe(ot,160));break;case"land":$&&(n.sfx("land",.6),$.cam.shake+=.2);break;case"lap":$&&(n.sfx("lap",.7),X($,B.lap===D.laps-1?"Final lap":c(F.lap),2));break;case"finish":$&&(n.sfx("finish"),X($,h[B.rank],60),Fe($,250),y||(y=D.time+45));break;default:}}}function at(){if(f.className=v+(v==="race"?" n"+_.length:""),v==="lobby"){let F=U(),B=V(),$=H();f.innerHTML=`<div class="lob"><h1>Perigee</h1>${w&&L?`<div class="how"><div class="qr">${oy(`${fn}/pad?c=${w}`)}</div><div><p class="big">Point your phone\u2019s camera here</p><p>or open <b>${l(fn.replace(/^https?:\/\//,""))}/pad</b><br>and enter</p><p class="code">${l(w)}</p></div></div>`:`<p class="big">${L?"Getting a code":"Reconnecting"}</p>`}<div class="slots">${[0,1,2,3].map(ot=>{let I=$.find(j=>j.slot===ot);return I?`<div class="slot on" style="border-color:${ea[ot]}">${I.pilot?eo(I.pilot,44):`<i style="background:${ea[ot]}"></i>`}<b>${l(I.name)}</b></div>`:'<div class="slot">Free</div>'}).join("")}</div></div><div class="pickd"><svg viewBox="0 0 220 220"><path fill="none" stroke="#f5f1e8" stroke-width="7" stroke-linejoin="round" d="${i.mapPath()}"/></svg><div><b>${l(B.name)}</b><p>${Rn[m].name} class, ${B.laps} lap${B.laps>1?"s":""}, ${Math.min(x,8-Math.max(1,$.length))||"no"} computer rivals</p><p>${F?`${l(F.name)} picks the race and starts it`:"Up to four players"}</p></div></div>${T?`<p class="fps">Last race ran at ${T} frames a second</p>`:""}`;return}let D=zt(_.length);if(v==="race"){f.innerHTML=_.map((F,B)=>`<div class="view" style="left:${D[B][0]*100}%;top:${D[B][1]*100}%;width:${D[B][2]*100}%;height:${D[B][3]*100}%"><div class="ps"></div><div class="lp"></div><div class="nm" style="background:${ea[F.p.slot]}">${l(F.p.name)}</div><div class="sp"></div><div class="en"><i></i></div><div class="it"></div><div class="ms"></div></div>`).join("")+`<canvas class="map m${_.length}" width="220" height="220"></canvas>${d?'<div class="pau"><b>Paused</b></div>':""}`,_.forEach((F,B)=>{F.el=f.children[B],F.last={}});return}let k=i.race,Y=new Map(_.map(F=>[F.s,F.p]));f.innerHTML=`<div class="res"><h1>${l(_.length>1||k.ships.length>1?k.results()[0].ship.name+" wins":"Finished")}</h1><table><tr><th></th><th>${l(i.W.def.name)}</th><th>Time</th><th>Best lap</th><th>Takedowns</th></tr>${k.results().map((F,B)=>{let $=Y.get(F.ship);return`<tr${$?` style="background:${ea[$.slot]};color:#0b0b0d"`:""}><td>${B+1}</td><td>${l(F.ship.name)}</td><td>${F.ship.finish?c(F.time):$?"Out of time":"Still racing"}</td><td>${c(F.best)}</td><td>${F.ship.tds||""}</td></tr>`}).join("")}</table><p>${U()?l(U().name)+" can race again or change the track":""}</p></div>`}let J={turbo:"Turbo",lance:"Missile",mines:"Mines",shield:"Shield",wave:"Gravity wave"},xt=0,pt=null,ht=null;function C(D){let k=i.race;for(let Y of _){let F=Y.s,B=Y.last,$=Y.el,ot=(I,j,ct)=>{B[I]!==j&&(B[I]=j,ct(j))};$&&(ot("r",F.rank,I=>{$.children[0].innerHTML=`${I}<i>/${k.ships.length}</i>`}),ot("l",Math.min(k.laps,F.lap+1),I=>{$.children[1].textContent=`Lap ${I} of ${k.laps}`}),ot("v",Math.round(Math.abs(F.vs)*.36)*10,I=>{$.children[3].textContent=I}),ot("e",Math.round(F.energy/2)*2,I=>{$.children[4].firstChild.style.width=I+"%",$.children[4].className=I<30?"en low":"en"}),ot("i",F.item,I=>{$.children[5].textContent=I?J[I]||I:"",G(Y.p,{t:"item",v:I?J[I]||I:""})}),Y.msgT>0&&(Y.msgT-=D)<=0&&($.children[6].className="ms"))}if((xt+=D)>.12){xt=0;let Y=u(".map");if(!Y)return;let F=Y.getContext("2d");ht!==i.W&&(ht=i.W,pt=new Path2D(i.mapPath())),F.clearRect(0,0,220,220),F.lineJoin="round",F.strokeStyle="rgba(0,0,0,.6)",F.lineWidth=14,F.stroke(pt),F.strokeStyle="#f5f1e8",F.lineWidth=6,F.stroke(pt);let B=($,ot,I)=>{i.W.track.point($.dist,$.x,0,le);let j=i.mapPts.at(le.x,le.z);F.beginPath(),F.arc(j[0],j[1],ot,0,7),F.fillStyle=I,F.fill(),F.strokeStyle="#0b0b0d",F.lineWidth=3,F.stroke()};for(let $ of k.ships)$.human||B($,7,"#8d8a86");for(let $ of _)B($.s,12,ea[$.p.slot])}}function S(D){P+=D,i.input.poll(D);let k=i.input.hit,Y=i.input.nav;if(Object.keys(k).length&&n.start(),b||(v==="lobby"?(Y.left&&vt("track",-1),Y.right&&vt("track",1),k.a&&U()&&Gt()):v==="results"?(k.a&&Gt(),(k.b||k.back)&&bt()):(k.menu||d&&k.a)&&vt("pause")),R>0&&(R-=D)<=0&&v==="lobby"&&i.W.id!==e.track&&At(V().name,()=>{i.loadWorld(e.track),Nt(),at()}),v==="race"&&!b&&!d){let F=i.race;for(let ot of _){let I=ot.p,j=ot.s;I.fire&&(I.fire=0,j.finish||F.use(j)),I.soak&&(I.soak=0,j.finish||F.absorb(j)),!I.gone&&!j.finish&&!j.out&&Object.assign(j.in,I.in)}F.update(D),q();let B=_.filter(ot=>!ot.s.finish&&!ot.s.out);y&&F.time>y&&B.forEach(ot=>{ot.s.out=!0}),!B.length||_.every(ot=>ot.s.finish||ot.s.out)?(z+=D,z>3&&(z=0,Le())):z=0,_.every(ot=>ot.p.gone)&&!d&&(d=!0,at());let $=_.reduce((ot,I)=>ot+I.s.vs/F.cls.v,0)/_.length;n.engine(!0,$,_[0].s.thrust,_.some(ot=>ot.s.boostT>0),Math.max(..._.map(ot=>ot.s.scrape)))}(!b||v!=="race")&&Ue(d?0:D),v==="race"&&!b&&C(D)}let z=0,st=D=>{requestAnimationFrame(st);let k=D-E;E=D,!(k<=0)&&(qe(k),S(Math.min(.05,k/1e3)))};addEventListener("keydown",D=>{n.start(),(D.keyCode===10009||D.key==="XF86Back")&&v!=="lobby"&&(D.preventDefault(),bt())}),addEventListener("click",()=>n.start()),Nt(),at(),Ue(0),n.play("menu"),document.querySelector("#veil").className="off",o.refresh().then(()=>{o.find(e.track)||(e.track="rust"),v==="lobby"&&at()}),E=performance.now(),window.__ready=!0,window.__test?window.__tvg={G:i,P:p,tick:S,frame:Ue,command:vt,get mode(){return v},get views(){return _},get code(){return w},get busy(){return b},results:Le,size:Xt,get wh(){return[te,ae,M]}}:requestAnimationFrame(st)}var Qp,ea,Xu,oy,em=qs(()=>{cs();jp();Gc();Lc();no();Qp=[0,2,4,7],ea=["#ff5a2a","#2ec4d6","#f7c81e","#b8f03a"],Xu=class{constructor(t){this.on=t,this.key="",this.code="",this.open()}open(){let t=/^(localhost|127\.|192\.168\.|10\.)/.test(hr),e;try{e=this.ws=new WebSocket(`${t?"ws":"wss"}://${hr}/tvws/${this.code||"new"}?tv=${this.key}`)}catch{this.again();return}e.onmessage=n=>{if(this.ws!==e)return;let s=n.data,r=s.indexOf("I");if(r>0&&r<4&&s.charCodeAt(0)<58){this.on({t:"in",id:+s.slice(0,r),v:s.slice(r+1).split(",").map(Number)});return}let a;try{a=JSON.parse(s)}catch{return}if(a.t==="no"){this.code=this.key="";return}a.t==="tv"&&(this.code=a.code,this.key=a.key),this.on(a)},e.onclose=()=>{this.ws===e&&(this.on({t:"off"}),this.again())},clearInterval(this.iv),this.iv=setInterval(()=>this.send({t:"ping"}),25e3)}again(){this.ws=null,clearTimeout(this.rt),this.rt=setTimeout(()=>this.open(),1500)}send(t){this.ws&&this.ws.readyState===1&&this.ws.send(JSON.stringify(t))}},oy=i=>{let t=Kp(0,"M");t.addData(i),t.make();let e=t.getModuleCount(),n="";for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.isDark(s,r)&&(n+=`M${r} ${s}h1v1h-1z`);return`<svg viewBox="-3 -3 ${e+6} ${e+6}" shape-rendering="crispEdges"><path fill="#fff" d="M-3-3h${e+6}v${e+6}h-${e+6}z"/><path d="${n}"/></svg>`}});cs();var rr=Math.PI/180,Ls=[{id:"rust",theme:"rust",name:"Rust Canyon",place:"Red desert world, late afternoon",laps:3,lift:2,pit:[-250,-104],splits:[{seg:1,elev:5},{seg:5,elev:9,tun:1}],segs:[{L:619.2,w:14},{L:456,y:116,b:10,p:2},{L:248.1,p:10.26,b:0},{L:146,y:-48,b:-14,p:0},{L:276.2,b:0,tun:1},{L:670,y:168,b:12,p:-4},{L:337.1,p:-6,b:0},{L:163,y:-53,b:-15,p:3},{L:395.6,b:0},{L:237,y:88,b:14,p:0},{L:397.6,p:-3,b:0},{L:265,y:89,b:16,p:0},{L:209.2,b:0}]},{id:"cinder",theme:"cinder",name:"Cinder Rift",place:"Volcanic moon, lava below",laps:3,lift:2,pit:[-250,-104],splits:[{seg:1,elev:6},{seg:5,elev:-6,tun:1}],segs:[{L:436.7,w:13},{L:381,y:-96,b:-10},{L:431.9,p:-15.96,b:0},{L:124,y:41,b:14,p:0},{L:236.2,b:0},{L:559,y:-157,b:-12,p:4},{L:449.8,b:0,tun:1},{L:117,y:40,b:12,p:8},{L:339.9,p:-7,b:0},{L:351,y:-104,b:-16,p:0},{L:629.3,b:0,p:4},{L:292,y:-84,b:-15,p:0},{L:229.7,b:0}]},{id:"glass",theme:"glass",name:"Glass Gorge",place:"Frozen moon of a ringed giant",laps:3,lift:2,pit:[-250,-104],splits:[{seg:1,elev:7,tun:1},{seg:7,elev:6}],segs:[{L:436.8,w:14},{L:552,y:138,b:12,p:3},{L:458.2,b:0,p:-3.54},{L:209,y:-61,b:-14,p:-6},{L:349.4,b:0,p:0},{L:309,y:90,b:14},{L:593.1,b:0,tun:1},{L:604,y:151,b:10,p:-5},{L:293.4,b:0,p:0},{L:203,y:-57,b:-15,p:4},{L:614.9,b:0},{L:358,y:99,b:16,p:0},{L:262.8,b:0}]}],Mp=(i,t=.3)=>{let e=1/(1-t);return i<t?e*i*i/(2*t):i>1-t?1-e*(1-i)*(1-i)/(2*t):e*(i-t/2)},Ri=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),Qa=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Fu=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Cc=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},Rc=(i,t,e)=>{let n=Math.cos(e),s=Math.sin(e),r=Qa(t,i),a=Fu(t,i)*(1-n);return[0,1,2].map(o=>i[o]*n+r[o]*s+t[o]*a)};function Uu(i){let t=[],e=[0,0,0],n=0,s=0,r=0,a=0,o=i[0].w||13,l=0;for(let c of i){let h=Math.max(4,Math.round(c.L/2)),f=c.L/h,u=n+(c.y||0)*rr,p=c.p===void 0?s:c.p*rr,g=c.cork||c.b===void 0?r:c.b*rr,v=c.w||o,m=x=>{let w=Mp(x),P=n+(u-n)*w,E=s+(p-s)*Ri(0,1,x),M=[Math.sin(P)*Math.cos(E),Math.sin(E),-Math.cos(P)*Math.cos(E)],T=[Math.cos(P),0,Math.sin(P)],d=Qa(T,M);if(c.loop){let y=c.loop*rr,b=Cc([0,1,2].map(L=>T[L]*Math.cos(y)+M[L]*Math.sin(y))),R=Math.PI*2*Mp(x,.35);M=Rc(M,b,R),d=Rc(d,b,R)}let _=a+(c.cork?r+c.cork*rr*Ri(0,1,x):r+(g-r)*Ri(0,.5,x));return{T:M,N:Rc(d,M,_)}};for(let x=0;x<h;x++){let w=m(x/h),P=m((x+.5)/h);t.push({p:e,T:w.T,N:w.N,s:l,w:o+(v-o)*Ri(0,1,x/h),tun:c.tun?1:0,loop:c.loop?1:0,cork:c.cork?1:0}),e=[e[0]+P.T[0]*f,e[1]+P.T[1]*f,e[2]+P.T[2]*f],l+=f}n=u,s=p,r=g,o=v,c.cork&&(a+=c.cork*rr)}return{out:t,end:e,len:l}}function b_(i,t){let e=s=>s[0][0]*(s[1][1]*s[2][2]-s[1][2]*s[2][1])-s[0][1]*(s[1][0]*s[2][2]-s[1][2]*s[2][0])+s[0][2]*(s[1][0]*s[2][1]-s[1][1]*s[2][0]),n=e(i);return[0,1,2].map(s=>e(i.map((r,a)=>r.map((o,l)=>l===s?t[a]:o)))/n)}function Sp(i){let t=i.length,e=48,n=[],s=o=>i[(o%t+t)%t],r=["x","y","z","w"];for(let o=0;o<t;o++)for(let l=0;l<e;l++){let c=l/e,h=(1-c)**3/6,f=(3*c**3-6*c*c+4)/6,u=(-3*c**3+3*c*c+3*c+1)/6,p=c**3/6,g=-((1-c)**2)/2,v=(3*c*c-4*c)/2,m=(-3*c*c+2*c+1)/2,x=c*c/2,w=1-c,P=3*c-2,E=1-3*c,M=c,T={u:o+c};for(let _ of r){let[y,b,R,L]=[s(o-1)[_]||0,s(o)[_]||0,s(o+1)[_]||0,s(o+2)[_]||0];T[_]=h*y+f*b+u*R+p*L,T[_+"1"]=g*y+v*b+m*R+x*L,T[_+"2"]=w*y+P*b+E*R+M*L}let d=Math.hypot(T.x1,T.z1)||1e-6;T.k=(T.x1*T.z2-T.z1*T.x2)/d**3,T.tun=s(Math.round(T.u)).tun?1:0,n.push(T)}let a=0;return n.forEach((o,l)=>{o.s=a;let c=n[(l+1)%n.length];a+=Math.hypot(c.x-o.x,c.y-o.y,c.z-o.z)}),{raw:n,len:a,SUB:e}}function M_(i){let{raw:t,len:e}=Sp(i.points),n=t.length,s=e/n,r=Math.max(1,Math.round(26/s)),a=t.map(l=>Math.max(-16,Math.min(16,l.k*2300))*rr);return{out:t.map((l,c)=>{let h=0;for(let g=-r;g<=r;g++)h+=a[(c+g+n)%n];h/=r*2+1;let f=Cc([l.x1,l.y1,l.z1]),u=Math.hypot(f[0],f[2])||1,p=[-f[2]/u,0,f[0]/u];return{p:[l.x,l.y,l.z],T:f,N:Rc(Qa(p,f),f,h),s:l.s,w:Math.max(9,Math.min(19,l.w||14)),tun:l.tun,loop:0,cork:0}}),end:[0,0,0],len:e,raw:t}}var to=class{constructor(t){if(this.def=t,t.points){let o=M_(t);this.raw=o.raw,this.sample(o.out,o.end,o.len,o.out[0].p),this.buildSplits(t);return}let e=t.segs.map(o=>({...o})),n=e.map((o,l)=>[l,"L"]).filter(([o])=>!e[o].y&&!e[o].loop&&!e[o].cork);n.push([t.lift,"p"]);for(let o=0;o<20;o++){let l=Uu(e).end;if(Math.hypot(...l)<.02)break;let c=n.map(([u,p])=>{let g=p==="L"?1:.1;e[u][p]+=g;let v=Uu(e).end;return e[u][p]-=g,v.map((m,x)=>(m-l[x])/g*(p==="L"?1:.06))}),h=[0,1,2].map(u=>[0,1,2].map(p=>c.reduce((g,v)=>g+v[u]*v[p],u===p?1e-4:0))),f=b_(h,l.map(u=>-u));n.forEach(([u,p],g)=>{e[u][p]+=(c[g][0]*f[0]+c[g][1]*f[1]+c[g][2]*f[2])*(p==="L"?1:.06)})}this.segs=e;let{out:s,end:r,len:a}=Uu(e);this.sample(s,r,a,r),this.buildSplits(t)}sample(t,e,n,s){this.residual=Math.hypot(...e);let r=this.n=Math.round(n/2);this.length=n,this.ds=n/r;let a=()=>new Float32Array(r*3),o=()=>new Float32Array(r);Object.assign(this,{P:a(),T:a(),U:a(),R:a(),k:o(),kn:o(),w:o(),tun:o(),loop:o(),cork:o()});let l=0;for(let u=0;u<r;u++){let p=u*this.ds;for(;l<t.length-1&&t[l+1].s<=p;)l++;let g=t[l],v=t[(l+1)%t.length],m=l+1<t.length?t[l+1].s:n,x=(p-g.s)/(m-g.s),w=(_,y)=>[0,1,2].map(b=>_[b]+(y[b]-_[b])*x),P=l+1<t.length?v.p:s,E=w(g.p,P).map((_,y)=>_-e[y]*(p/n)),M=Cc(w(g.T,v.T)),T=w(g.N,v.N),d=Cc(Qa(M,T));T=Qa(d,M),this.P.set(E,u*3),this.T.set(M,u*3),this.U.set(T,u*3),this.R.set(d,u*3),this.w[u]=g.w+((l+1<t.length?v.w:t[0].w)-g.w)*x,this.tun[u]=g.tun,this.loop[u]=g.loop,this.cork[u]=g.cork}let c=o(),h=o(),f=(u,p)=>(p=(p%r+r)%r*3,[u[p],u[p+1],u[p+2]]);for(let u=0;u<r;u++){let p=f(this.T,u-1),g=f(this.T,u+1),v=[0,1,2].map(m=>(g[m]-p[m])/(2*this.ds));c[u]=Fu(v,f(this.R,u)),h[u]=Fu(v,f(this.U,u))}for(let u=0;u<r;u++){let p=0,g=0;for(let v=-4;v<=4;v++){let m=(u+v+r)%r;p+=c[m],g+=h[m]}this.k[u]=p/9,this.kn[u]=g/9}this._f={p:[0,0,0],t:[0,0,0],u:[0,0,0],r:[0,0,0]}}buildSplits(t){let e=this.n,n=()=>new Float32Array(e);this.ext=[0,1].map(()=>({gap:n(),cw:n(),el:n()})),this.splits=[];let s;if(this.segs){let r=0,a=this.segs.map(l=>{let c=r;return r+=l.L,c}),o=this.length/r;s=(t.splits||[]).map(l=>{let c=this.segs[l.seg];return{...l,from:a[l.seg]*o,to:(a[l.seg]+c.L)*o,right:c.y>0}})}else s=t.points.map((r,a)=>r.cut?this.bend(a,r):null).filter(Boolean);for(let r of s){let a=r.from-215,o=r.to+150,l=o-a,c=r.right?1:0,h=this.ext[c],f=r.w||13;this.splits.push({turn:r.turn,peak:r.peak,point:r.point,a,b:o,side:c,sg:c?1:-1,tun:r.tun?[a+270,o-230]:null,gapA:a+95,gapB:o-60});for(let u=0;u<e;u++){let p=this.wrap(u*this.ds-a);if(p>l)continue;let g=l-p;h.cw[u]=f*Math.min(Ri(0,80,p),Ri(0,70,g)),h.gap[u]=21*Math.min(Ri(80,250,p),Ri(50,200,g)),h.el[u]=(r.elev||0)*Math.min(Ri(170,270,p),Ri(120,220,g))}}}bend(t,e){let n=this.n,s=this.raw[t*(this.raw.length/this.def.points.length)].s,r=Math.round(s/this.ds),a=u=>this.k[(u%n+n)%n],o=r;for(let u=r-55;u<=r+55;u++)Math.abs(a(u))>Math.abs(a(o))&&(o=u);let l=Math.sign(a(o))||1,c=o,h=o,f=0;for(;a(c-1)*l>.0011&&o-c<n/3;)c--;for(;a(h+1)*l>.0011&&h-o<n/3;)h++;for(let u=c;u<=h;u++)f+=Math.abs(a(u))*this.ds;return{from:c*this.ds,to:h*this.ds,right:l>0,turn:f,peak:Math.abs(a(o)),elev:e.cel||0,tun:e.ctun?1:0,point:t}}bounds(t,e){let n=this.scalar(this.w,t),s=-n,r=n;for(let a of[0,1]){let o=this.ext[a],l=this.scalar(o.cw,t);if(l<.05)continue;let c=this.scalar(o.gap,t),h=a?e:-e,f,u;c<2?(f=-n,u=n+c+l):h>n+c/2?(f=n+c,u=n+c+l):(f=-n,u=n),a?(r=u,f>0&&(s=f)):(s=-u,f>0&&(r=-f))}return[s,r]}inLane(t,e){let n=this.scalar(this.w,t);for(let s of[0,1]){let r=this.scalar(this.ext[s].gap,t);if(r>2&&(s?e:-e)>n+r/2)return s?1:-1}return 0}floor(t,e){let n=this.ext[e>0?1:0],s=this.scalar(n.el,t);if(!s)return 0;let r=this.scalar(this.w,t),a=this.scalar(n.gap,t);return s*Ri(r,r+Math.max(1,a),Math.abs(e))}wrap(t){let e=this.length;return(t%e+e)%e}gap(t,e){let n=this.length,s=this.wrap(e-t);return s>n/2?s-n:s}scalar(t,e){let n=this.wrap(e)/this.ds,s=Math.floor(n)%this.n,r=n-Math.floor(n),a=(s+1)%this.n;return t[s]+(t[a]-t[s])*r}frame(t,e=this._f){let n=this.wrap(t)/this.ds,s=Math.floor(n)%this.n,r=n-Math.floor(n),a=s*3,o=(s+1)%this.n*3;for(let l=0;l<3;l++)e.p[l]=this.P[a+l]+(this.P[o+l]-this.P[a+l])*r,e.t[l]=this.T[a+l]+(this.T[o+l]-this.T[a+l])*r,e.u[l]=this.U[a+l]+(this.U[o+l]-this.U[a+l])*r,e.r[l]=this.R[a+l]+(this.R[o+l]-this.R[a+l])*r;return e}point(t,e,n,s){let r=this.frame(t);return n+=this.floor(t,e),s.set(r.p[0]+r.r[0]*e+r.u[0]*n,r.p[1]+r.r[1]*e+r.u[1]*n,r.p[2]+r.r[2]*e+r.u[2]*n),s}};Lc();cs();var Ke=i=>new Bt(i),Ci=Z,Rp={rust:{neb:["#2a1710","#5a2c18","#a8603a"],nebAmt:.2,day:1,zen:"#6f6f86",hor:"#f0c49c",sun:"#ffe0b8",sunDir:[.55,.92,-.42],sunPow:5,disc:1,sunFog:"#ffb070",tex:["cliff","sand"],wallTint:"#ffffff",wallK:1.7,gndTint:"#ffc9a4",gndK:2.5,fog:"#d2a384",fogD:.00135,skyAmb:"#a9a6bb",gndAmb:"#b06a44",ambK:1.25,wallH:74,terrace:1,rocks:760,dust:"#e2b08a",accent:"#ff5a1c",light:"#ffe2b8",struct:["#e8dccb","#ff5a1c","#3b302b"],eg:1,planet:{dir:[-.5,.42,-.78],r:.13,cols:["#d8b49a","#9a6a52","#6a4436","#f0dcc8"],band:0,warp:2,atm:"#f0c09a",haze:.55},moon:{dir:[.35,.6,-.7],r:.035,cols:["#cbb8a8","#8a7466","#5e4c42","#e8dccf"],band:0,warp:2,atm:"#e8c4a4",haze:.5}},cinder:{neb:["#0c0506","#38110d","#8a2c10"],nebAmt:.6,day:.75,zen:"#1c0c0e",hor:"#9a4424",sun:"#ffb487",sunDir:[-.5,.8,-.45],sunPow:5.2,disc:1,sunFog:"#ff6a24",tex:["basalt","ash"],wallTint:"#d8c8c4",wallK:4.2,gndTint:"#b09c98",gndK:1.7,sat:.7,fog:"#5e2214",fogD:.0019,skyAmb:"#8c7078",gndAmb:"#b04a20",ambK:1.3,wallH:88,rocks:760,dust:"#7a5a52",lava:1,accent:"#ffb11f",light:"#ffc27a",struct:["#8a7f7c","#ffb11f","#241f20"],eg:.8,bloom:.85,planet:{dir:[-.35,.36,-.86],r:.3,cols:["#e0a070","#a8502c","#5a2418","#f8d8a8"],band:7,warp:.9,atm:"#ff8a4a",haze:.5},moon:{dir:[.6,.4,-.65],r:.06,cols:["#7a4a3c","#4a2a24","#2e1a16","#a87a64"],band:0,warp:2.4,atm:"#ff8a5a",haze:.35}},glass:{neb:["#050a1c","#1b2f6a","#7a6ac8"],nebAmt:.9,day:.42,zen:"#0e2350",hor:"#7fb4d8",sun:"#fff0e0",sunDir:[.5,.85,.5],sunPow:5,disc:1,sunFog:"#cfe4ff",tex:["icewall","snow"],wallTint:"#8fc4e8",wallK:1.05,gndTint:"#dcecfa",gndK:.95,sat:.12,fog:"#7da6c8",fogD:.00135,skyAmb:"#7fb0dc",gndAmb:"#7a9ab8",ambK:1.05,wallH:82,rocks:700,dust:"#e4f0fa",ice:1,accent:"#ff3d6e",light:"#e4f6ff",struct:["#e4ecf5","#ff3d6e","#2c3a5a"],eg:.9,bloom:.85,planet:{dir:[.28,.34,-.9],r:.33,cols:["#f4e4cc","#c8a88a","#8a7a9a","#fff6e8"],band:9,warp:.6,ring:1,ringCol:["#f0e2cf","#a08cb0"],atm:"#cfe0ff",tilt:-.55,haze:.5},moon:{dir:[-.7,.45,-.4],r:.07,cols:["#cfe0f0","#8aa4c0","#5a708c","#ffffff"],band:0,warp:2,atm:"#d8ecff",haze:.25}}},Bu=`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n3(p);p=p*2.03+7.1;a*=.5;}return s;}`;function Cp(i,t,e){let n=new rn,s=new Ci(...t.sunDir).normalize(),r=new Te({side:un,depthWrite:!1,uniforms:{a:{value:Ke(t.neb[0])},b:{value:Ke(t.neb[1])},c:{value:Ke(t.neb[2])},amt:{value:t.nebAmt},sd:{value:s},sc:{value:Ke(t.sun)},disc:{value:t.disc},zen:{value:Ke(t.zen)},hor:{value:Ke(t.hor)},fogC:{value:Ke(t.fog)},sf:{value:Ke(t.sunFog)},day:{value:t.day}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Bu+`varying vec3 d;uniform vec3 a,b,c,sd,sc;uniform vec3 zen,hor,fogC,sf;uniform float amt,disc,day;void main(){vec3 v=normalize(d);
      vec3 q=v*2.1+vec3(3.1,1.7,9.2);float w=fbm(q*1.3);float n=fbm(q+w*1.7);float m=fbm(q*2.4-w*2.+4.);
      float cloud=smoothstep(.36,.78,n);float dust=smoothstep(.42,.7,m);
      vec3 col=mix(a*.5,b,cloud*amt)+c*pow(cloud,2.2)*smoothstep(.35,.75,w)*amt*1.15;col*=1.-dust*.72;
      float s=max(dot(v,sd),0.);col+=sc*(pow(s,14.)*.22+pow(s,180.)*1.1*disc);
      vec3 g=v*210.;float st=h31(floor(g));vec3 f=fract(g)-.5;col+=step(.9972,st)*smoothstep(.32,.0,length(f))*(.35+fract(st*7919.)*1.4);
      float e=max(v.y,0.);float air=mix(day,1.,exp(-e*7.));vec3 sky=mix(hor,zen,pow(e,.5));float wisp=fbm(vec3(v.xz/(e+.22)*1.7,2.));sky*=.86+.34*wisp;sky=mix(fogC,sky,smoothstep(0.,.16,v.y));
      col=mix(col,sky,air);col+=sf*(pow(s,5.)*.32+pow(s,40.)*.5)*air+sc*(pow(s,300.)*2.+smoothstep(.9994,.9997,s)*22.)*disc;
      gl_FragColor=vec4(col+(h31(d*991.)-.5)*.004,1.);}`}),a=new we(new rs(100,100,100),r),o=new Si;o.add(a);let l=d=>new ir(d,{type:Un,generateMipmaps:!0,minFilter:ui}),c=l(e>0?1024:512);new os(.1,1e3,c).update(i,o);let f=2600,u=new Float32Array(f*3),p=new Float32Array(f),g=new Ci;for(let d=0;d<f;d++)g.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(9e3),g.toArray(u,d*3),p[d]=.7+Math.pow(Math.random(),7)*3.2;let v=new ye;v.setAttribute("position",new ce(u,3)),v.setAttribute("sz",new ce(p,1));let m=new Ss(v,new Te({uniforms:{px:{value:1},dim:{value:Math.max(0,1-t.day*1.15)}},depthWrite:!1,transparent:!0,blending:Cs,vertexShader:"attribute float sz;uniform float px;varying float b,el;void main(){b=sz;el=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=(1.+sz)*px;}",fragmentShader:"varying float b,el;uniform float dim;void main(){float r=length(gl_PointCoord-.5)*2.;float k=smoothstep(1.,.1,r);gl_FragColor=vec4(vec3(1.,.97,.92)*k*b*.55*dim*smoothstep(.02,.35,el),1.);}"}));m.frustumCulled=!1,m.renderOrder=-10,n.add(m);let x=(d,_)=>{let y=new rn,b=new Ci(...d.dir).normalize(),R=_*d.r;y.position.copy(b).multiplyScalar(_);let L=R_(i,d,e),N=new Te({depthWrite:!1,uniforms:{t:{value:L},sd:{value:s},sc:{value:Ke(t.sun)},atm:{value:Ke(d.atm)},star:{value:d.star||0},ring:{value:d.ring||0},rn:{value:new Ci(0,1,0)},R:{value:R},hz:{value:d.haze||0},zen:{value:Ke(t.zen)},hor:{value:Ke(t.hor)}},vertexShader:"varying vec2 u;varying vec3 n,w,o;void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;o=mat3(modelMatrix)*position;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec2 u;varying vec3 n,w,o;uniform sampler2D t;uniform vec3 sd,sc,atm,rn;uniform vec3 zen,hor;uniform float star,ring,R,hz;void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);
        vec3 c=texture2D(t,u).rgb;c*=c;float nv=max(dot(N,V),0.),l=dot(N,sd);
        if(star>.5){vec3 e=c*(.42+1.25*c*c)*(.35+.9*pow(nv+1e-4,.7));gl_FragColor=vec4(e+atm*pow(1.-nv,3.)*.8,1.);return;}
        float d=smoothstep(-.12,.75,l);
        if(ring>.5){float k=dot(sd,rn);float tt=-dot(o,rn)/k;vec3 h=o+sd*tt;float rr=length(h)/R;if(tt>0.)d*=1.-.7*smoothstep(1.3,1.4,rr)*smoothstep(2.35,2.25,rr);}
        vec3 col=c*sc*d*1.9+c*.012;col+=atm*pow(1.-nv,3.2)*smoothstep(-.25,.5,l)*1.1;float e=max(-V.y,0.);col=mix(col,mix(hor,zen,pow(e,.5)),clamp(hz+exp(-e*9.),0.,1.));gl_FragColor=vec4(col,1.);}`}),O=new we(new Gr(R,96,64),N);O.renderOrder=-8;let V=new we(new Gr(R*(d.star?1.28:1.06),64,40),new Te({side:un,depthWrite:!1,transparent:!0,blending:Cs,uniforms:{sd:{value:s},atm:{value:Ke(d.atm)},star:{value:d.star||0}},vertexShader:"varying vec3 n,w;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"varying vec3 n,w;uniform vec3 sd,atm;uniform float star;void main(){float k=max(dot(normalize(n),normalize(w-cameraPosition)),0.);float l=star>.5?1.:smoothstep(-.35,.6,dot(normalize(n),sd));gl_FragColor=vec4(atm*pow(k,star>.5?3.2:2.)*l*(star>.5?.9:1.7),1.);}"}));V.renderOrder=-9;let H=new rn;if(H.rotation.set(.32,.4,d.tilt||.2),H.add(O,V),y.add(H),d.ring){let U=new Na(R*1.32,R*2.35,160,1);U.rotateX(-Math.PI/2);let K=new Te({side:En,transparent:!0,depthWrite:!1,uniforms:{sd:{value:s},sc:{value:Ke(t.sun)},a:{value:Ke(d.ringCol[0])},b:{value:Ke(d.ringCol[1])},R:{value:R}},vertexShader:"varying vec3 o;varying vec3 w;void main(){o=position;w=mat3(modelMatrix)*position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Bu+`varying vec3 o,w;uniform vec3 sd,sc,a,b;uniform float R;void main(){float r=length(o)/R;float x=(r-1.32)/1.03;
          float n=n3(vec3(r*26.,0.,1.))*.5+n3(vec3(r*83.,3.,1.))*.3+n3(vec3(r*210.,9.,1.))*.2;float al=smoothstep(0.,.05,x)*smoothstep(1.,.93,x)*smoothstep(.22,.62,n);al*=1.-.85*smoothstep(.015,.0,abs(x-.62));
          float tt=dot(w,sd);float sh=length(w-sd*tt)/R;float lit=tt<0.?smoothstep(.93,1.05,sh):1.;gl_FragColor=vec4(mix(b,a,n)*sc*lit*1.25,al*${d.haze?".55":".9"});}`}),G=new we(U,K);G.renderOrder=-7,H.add(G),H.updateMatrixWorld(!0),N.uniforms.rn.value.set(0,1,0).transformDirection(H.matrixWorld)}return y.userData.spin=O,y};n.add(x(t.planet,8e3),x(t.moon,8600));let w=new Si;w.background=c.texture,w.add(n);let P=l(256);new os(1,2e4,P).update(i,w),w.remove(n);let M=new Yr(i),T=M.fromCubemap(P.texture);return M.dispose(),r.dispose(),a.geometry.dispose(),T.texture.userData.k=t.day>.9?.55:1.3,{group:n,stars:m,background:c.texture,cube:P.texture,env:T.texture,sunDir:s,dispose(){c.dispose(),P.dispose(),T.dispose(),ro(n)}}}function R_(i,t,e){let n=e>0?2048:1024,s=new Je(n,n/2,{generateMipmaps:!0,minFilter:ui,depthBuffer:!1});s.texture.wrapS=bs,s.texture.anisotropy=4;let r=new Te({depthTest:!1,uniforms:{c:{value:t.cols.map(Ke)},band:{value:t.band},warp:{value:t.warp}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Bu+`varying vec2 u;uniform vec3 c[4];uniform float band,warp;void main(){float th=u.x*6.28318,ph=(u.y-.5)*3.14159;
      vec3 v=vec3(cos(ph)*cos(th),sin(ph),cos(ph)*sin(th));vec3 s=band>.5?v*vec3(1.6,7.,1.6):v*2.6;float w=fbm(s+4.);float w2=fbm(s*2.+w*2.*warp+9.);
      float k=band>.5?.5+.5*sin(v.y*band*3.1+(w-.5)*4.*warp+(w2-.5)*2.*warp):smoothstep(.25,.75,w2+(w-.5)*.6);
      vec3 col=mix(c[1],c[0],k);col=mix(col,c[2],smoothstep(.52,.72,fbm(s*1.7+w2*warp+20.))*.8);col=mix(col,c[3],smoothstep(.6,.78,w2)*.7);
      col*=.8+.4*fbm(v*22.+w*3.);gl_FragColor=vec4(sqrt(col),1.);}`}),a=new Si;return a.add(new we(new Bi(2,2),r)),i.setRenderTarget(s),i.render(a,new as),i.setRenderTarget(null),r.dispose(),s.texture}function ro(i){i.traverse(t=>{t.geometry&&t.geometry.dispose();for(let e of[].concat(t.material||[])){for(let n in e)e[n]&&e[n].isTexture&&!e[n].isCubeTexture&&n!=="envMap"&&e[n].dispose();e.dispose()}t.isInstancedMesh&&t.dispose()})}var or=class{constructor(){this.p=[],this.n=[],this.c=[],this.g=[]}add(t,e,n,s=0){let r=t.index?t.toNonIndexed():t.clone();e&&r.applyMatrix4(e);let a=Ke(n),o=r.attributes.position.array,l=r.attributes.normal.array;for(let c=0;c<o.length;c++)this.p.push(o[c]),this.n.push(l[c]);for(let c=0;c<o.length/3;c++)this.c.push(a.r,a.g,a.b),this.g.push(s);return t.dispose(),r.dispose(),this}box(t,e,n,s,r,a,o,l,c=0,h=0,f=0){return this.add(new rs(t,e,n),new ee().compose(new Ci(s,r,a),new wn().setFromEuler(new Dn(f,c,h)),new Ci(1,1,1)),o,l)}geo(){let t=new ye;return t.setAttribute("position",new Kt(this.p,3)),t.setAttribute("normal",new Kt(this.n,3)),t.setAttribute("color",new Kt(this.c,3)),t.setAttribute("glow",new Kt(this.g,1)),t}};function C_(i){return new Te({uniforms:{env:i.env,sd:i.sd,sc:i.sc,lit:i.lit,time:i.time,fogC:i.fogC,sunF:i.sunF,fogD:i.fogD},vertexShader:`attribute vec3 color;attribute float glow;varying vec3 K,N,O,P;varying float G;void main(){K=color;G=glow;O=position;mat4 m=modelMatrix;
      #ifdef USE_INSTANCING
      m=m*instanceMatrix;
      #endif
      vec4 q=m*vec4(position,1.);P=q.xyz;N=normalize(mat3(m)*normal);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`precision highp float;varying vec3 K,N,O,P;varying float G;uniform samplerCube env;uniform vec3 sd,sc,lit,fogC,sunF;uniform float time,fogD;
      float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      void main(){vec3 n=normalize(N),V=normalize(cameraPosition-P);vec3 c=K;vec3 em=vec3(0.);
        if(G>.01)em=K*G*2.4;else if(G<-.5){vec2 q=vec2(O.x+O.z*1.0,O.y)*vec2(.16,.22)*(-G);vec2 i=floor(q),f=fract(q);float fw=max(fwidth(q.x),fwidth(q.y));float far=smoothstep(.25,.8,fw);
          float win=step(.18,f.x)*step(f.x,.82)*step(.3,f.y)*step(f.y,.7);float on=step(.62,h2(i));em=lit*mix(win*on,.1,far)*1.5;c*=mix(1.-win*.6,.8,far);}
        float F=.04+.5*pow(1.-max(dot(n,V),0.),5.);
        vec3 o=c*(sc*max(dot(n,sd),0.)*.3183+textureLod(env,n,6.).rgb*1.4+lit*.02)+textureLod(env,reflect(-V,n),3.).rgb*F+em;vec3 d=P-cameraPosition;float r=length(d);d/=r;float sn=max(dot(d,sd),0.);o=mix(o,fogC+sunF*pow(sn,5.)*.55,1.-exp(-r*fogD));gl_FragColor=vec4(o,1.);}`})}function so(i,t,e,n,s=1,r=new ee){let a=i.frame(t),o=new Ci;i.point(t,e,n,o);let l=new Ci(...a.r).normalize(),c=new Ci(...a.u).normalize(),h=new Ci(...a.t).normalize();return r.makeBasis(l.multiplyScalar(s),c.multiplyScalar(s),h.multiplyScalar(-s)),r.setPosition(o)}function Pp(i,t,e,n,s){let r=new rn,a=C_(n),[o,l,c]=t.struct,h=i.length,f=i.w[0],u=(y,b)=>{let R=new ti(y,a,b.length);b.forEach((L,N)=>R.setMatrixAt(N,L)),R.frustumCulled=!1,r.add(R)},p=new or;p.box(.5,1.5,.5,0,.5,0,c).box(.36,.22,.36,0,1.35,0,t.accent,1.1).box(.8,.3,.8,0,0,0,o);let g=[];for(let y=6;y<h;y+=26){let b=new Set,R=i.scalar(i.w,y);for(let L of[0,-R-60,R+60])for(let N of i.bounds(y,L)){let O=Math.round(N);b.has(O)||(b.add(O),g.push(so(i,y,N+(N>0?.3:-.3),0)))}}u(p.geo(),g);let v=new or;for(let y of[1,-1])v.box(.25,5,.25,y*2.4,2,.2,c);v.box(6.2,2.6,.3,0,3.6,0,"#0c0b0c");for(let y of[-1.6,.2])v.box(1.9,.5,.12,y+.6,4.15,.22,t.accent,1,0,-.75).box(1.9,.5,.12,y+.6,3.05,.22,t.accent,1,0,.75);let m=[];for(let y=60;y<h;y+=34){let b=i.scalar(i.k,y);if(Math.abs(b)<.0036||i.scalar(i.tun,y)>0)continue;let R=b>0?-1:1,L=so(i,y,R*(i.scalar(i.w,y)+3),.6);b<0&&L.multiply(new ee().makeRotationZ(Math.PI).setPosition(0,7.2,0)),m.push(L)}m.length&&u(v.geo(),m);let x=new or;x.box(3.2,.3,.9,0,0,0,c).box(2.8,.16,.6,0,-.2,0,t.light,1.5);let w=[];for(let[y,b]of s.lamps)w.push(so(i,y,b.xc(y),b.H-1.1));w.length&&u(x.geo(),w);let P=new or,E=f+3;P.box(2.6,24,5,-E,7,0,o,-1.4).box(2.6,24,5,E,7,0,o,-1.4).box(E*2+8,5.4,4,0,17,0,l).box(E*2+12,1,6,0,20.3,0,c).box(E*2-3,.3,.6,0,14.1,0,t.light,1.2);for(let y of[1,-1]){P.box(26,1.4,2,y*(E+11),22,0,c,0,0,y*.42);for(let b=0;b<4;b++)P.box(1,1,60,y*(E+2),1+b*2.6,36,b%2?c:o).box(.3,.3,60,y*(E+1.4),1.7+b*2.6,36,b%2?t.accent:t.light,.8)}let M=new we(P.geo(),a);M.applyMatrix4(so(i,0,0,0)),r.add(M);for(let y of i.splits){let b=y.gapA+95,R=i.ext[y.side],L=i.scalar(i.w,b),N=i.scalar(R.gap,b),O=i.scalar(R.cw,b),V=new or;for(let U of[1,-1])V.box(.6,10,.8,U*(O/2+.6),4,0,c).box(.25,8,.25,U*(O/2+.2),4.4,.4,t.accent,1.3);V.box(O+2.4,.5,.9,0,6.9,0,c);let H=new we(V.geo(),a);H.applyMatrix4(so(i,b,y.sg*(L+N+O/2),0)),r.add(H),y.sign={s:b,x:y.sg*(L+N+O/2),w:O}}let T=new za(Ke(t.sun),t.sunPow*.55);T.position.copy(e.sunDir).multiplyScalar(100),r.add(T),r.add(new ka(Ke(t.skyAmb),Ke(t.gndAmb),1.6));let d=11,_=()=>(d=d*16807%2147483647)/2147483647;return r.add(I_(i,t,_)),{group:r,sunL:T}}var P_=[["TETHER","Hold on."],["Null-G Cola","It never settles"],["OORT FREIGHT","Worth the wait"],["Lagrange 5","Homes that stay put"],["PERIGEE LEAGUE","Season nine"],["Helio+","Drink the sun"],["HARD VACUUM","Suits since 2071"],["SHORT CUT","Mind the rocks"]];function I_(i,t,e){let n=document.createElement("canvas");n.width=1024,n.height=1024;let s=n.getContext("2d"),r=[[t.accent,"#0d0d10"],["#f4f0e6","#0d0d10"],["#0d0d10","#f4f0e6"],[t.struct[2],"#f4f0e6"]];P_.forEach(([w,P],E)=>{let M=E*128,[T,d]=r[E%4];s.fillStyle=T,s.fillRect(0,M,1024,128),s.fillStyle=d,s.font="900 86px Archivo",s.fontStretch="expanded",s.textBaseline="middle";let _=s.measureText(w).width,y=Math.min(1,640/_);if(s.save(),s.translate(110,M+68),s.scale(y,1),s.fillText(w,0,0),s.restore(),E%2)s.beginPath(),s.arc(56,M+64,34,0,7),s.fill(),s.fillStyle=T,s.beginPath(),s.arc(66,M+56,20,0,7),s.fill(),s.fillStyle=d;else for(let b=0;b<3;b++)s.fillRect(24+b*24,M+30+b*10,14,68-b*20);s.font="600 32px Archivo",s.fontStretch="normal",s.fillText(P,770,M+68,240)});let a=new is(n);a.colorSpace=sn,a.anisotropy=8;let o=[],l=[],c=[],h=new Ci,f=i.length,u=0,p=0,g=(w,P,E,M,T,d,_,y)=>{[[w,P,E],[d,M,E],[d,M,T],[w,P,T]].forEach(N=>{i.point(N[0],N[1],N[2],h),o.push(h.x,h.y,h.z)});let R=1-_/8,L=R-1/8;l.push(...y?[1,L,0,L,0,R,1,R]:[0,L,1,L,1,R,0,R]),c.push(u,u+1,u+2,u,u+2,u+3),u+=4},v=i.w[0];g(-2.3,-(v+4),14.7,v+4,19.3,-2.3,4,!1);for(let w of i.splits){let P=w.sign;g(P.s-.6,P.x-P.w/2-1,7.2,P.x+P.w/2+1,9.4,P.s-.6,7,!1)}for(let w=260;w<f-140;w+=330+e()*160){if(i.scalar(i.tun,w)||i.scalar(i.tun,w+40)||i.ext[0].cw[Math.floor(w/i.ds)]||i.ext[1].cw[Math.floor(w/i.ds)])continue;let P=i.scalar(i.w,w)+2.4,E=e()<.5?-1:1;g(w,E*P,3.4,E*(P+6),3.4+4.6,w+28,p%7,E<0),p++}let m=new ye;m.setAttribute("position",new Kt(o,3)),m.setAttribute("uv",new Kt(l,2)),m.setIndex(c);let x=new we(m,new Hr({map:a,side:En,color:new Bt(.7,.7,.7)}));return x.frustumCulled=!1,x}cs();var Wn=Z,Kr=i=>new Bt(i),Dc=(i,t,e)=>i<t?t:i>e?e:i,Gi=(i,t,e)=>i+(t-i)*e,Ns=(i,t,e)=>(e=Dc((e-i)/(t-i),0,1),e*e*(3-2*e)),fi=(i,t,e)=>{let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295};function ni(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),a=i-n,o=t-s,l=e-r;a=a*a*(3-2*a),o=o*o*(3-2*o),l=l*l*(3-2*l);let c=(h,f,u)=>h+(f-h)*u;return c(c(c(fi(n,s,r),fi(n+1,s,r),a),c(fi(n,s+1,r),fi(n+1,s+1,r),a),o),c(c(fi(n,s,r+1),fi(n+1,s,r+1),a),c(fi(n,s+1,r+1),fi(n+1,s+1,r+1),a),o),l)}var Us=(i,t,e)=>ni(i,t,e)*.55+ni(i*2.1+5,t*2.1,e*2.1)*.29+ni(i*4.3,t*4.3+9,e*4.3)*.16,ao=(i,t,e)=>{let n=1-Math.abs(ni(i,t,e)*2-1),s=1-Math.abs(ni(i*2.2+3,t*2.2,e*2.2)*2-1);return n*n*.65+s*s*.35},Lp=`
uniform sampler2D wc,wn,gc,gn,rc,rn,ck;uniform samplerCube env;uniform vec3 sd,sc,skyA,gndA,fogC,sunF,acc,accE,lit,wt,gt,lavaC;uniform float fogD,time,lava,ice,sat,terr,L,per;
vec3 tint(vec3 c,vec3 t){float l=dot(c,vec3(.3,.59,.11));return mix(vec3(l),c,sat)*t;}
vec3 hazed(vec3 c,vec3 P){vec3 d=P-cameraPosition;float r=length(d);d/=r;float hgt=exp(-max(P.y-cameraPosition.y,0.)*.006);float f=1.-exp(-r*fogD*mix(.55,1.,hgt));f=clamp(f,0.,1.);float s=max(dot(d,sd),0.);return mix(c,fogC+sunF*(pow(s,5.)*.55+pow(s,40.)*.6),f);}
vec3 bump(vec3 N,vec3 P,vec2 uv,vec3 t,float k){vec3 q0=dFdx(P),q1=dFdy(P);vec2 a=dFdx(uv),b=dFdy(uv);vec3 p1=cross(q1,N),p0=cross(N,q0);vec3 T=p1*a.x+p0*b.x,B=p1*a.y+p0*b.y;float m=max(dot(T,T),dot(B,B));if(m<1e-12)return N;float i=inversesqrt(m);vec2 n=(t.xy*2.-1.)*k;return normalize(T*i*n.x+B*i*n.y+N*sqrt(max(.05,1.-dot(n,n))));}
vec3 shade(vec3 alb,vec3 n,vec3 V,vec3 P,vec2 bk,float occ,float gls){
 float ndl=max(dot(n,sd),0.);float ao=bk.y*mix(.45,1.,occ);vec3 amb=mix(gndA,skyA,n.y*.5+.5)*ao;
 amb+=sc*gndA*.10*(1.-bk.x)*ao; vec3 c=alb*(sc*ndl*bk.x*mix(.6,1.,occ)*.3183+amb);
 if(gls>.0){vec3 R=reflect(-V,n);float F=.04+.96*pow(1.-max(dot(n,V),0.),5.);c+=textureLod(env,R,2.5).rgb*F*gls*ao;c+=sc*pow(max(dot(R,sd),0.),70.)*bk.x*gls*.5;}
 return c;}
`,L_="attribute vec4 dat;attribute vec2 bake;attribute vec2 auv;uniform vec2 waves[3];uniform float L;varying vec4 D;varying vec2 K,Q;varying vec3 N,P;varying float W;";function Dp(i,t,e,n){let s=(r,a=1)=>Kr(r).multiplyScalar(a);return{wc:{value:e[i.tex[0]+"_c"]},wn:{value:e[i.tex[0]+"_n"]},gc:{value:e[i.tex[1]+"_c"]},gn:{value:e[i.tex[1]+"_n"]},rc:{value:e.rubble_c},rn:{value:e.rubble_n},ck:{value:e.crack},env:{value:t.cube},sd:{value:t.sunDir},sc:{value:s(i.sun,i.sunPow)},skyA:{value:s(i.skyAmb,i.ambK||1)},gndA:{value:s(i.gndAmb,i.ambK||1)},fogC:{value:s(i.fog)},sunF:{value:s(i.sunFog)},acc:{value:Kr(i.accent)},accE:{value:s(i.accent,i.eg||1)},lit:{value:Kr(i.light)},wt:{value:s(i.wallTint,i.wallK||1)},gt:{value:s(i.gndTint,i.gndK||1)},lavaC:{value:Kr("#ff5a12")},fogD:{value:i.fogD},time:{value:0},lava:{value:i.lava||0},ice:{value:i.ice||0},sat:{value:i.sat===void 0?1:i.sat},terr:{value:0},L:{value:n.length},per:{value:Math.round(n.length/48)*48/n.length},hull:{value:Kr(i.struct[2])},line:{value:Kr("#16130f")},gloss:{value:.3},ships:{value:[...Array(8)].map(()=>new Ae(-999,0,0,0))},shipC:{value:[...Array(8)].map(()=>new Bt(1,1,1))},waves:{value:[0,0,0].map(()=>new $t(-9999,0))},pit:{value:new $t(...n.def.pit.map(r=>n.wrap(r)))}}}var D_=i=>new Te({uniforms:i,vertexShader:L_+"attribute vec3 up;void main(){D=dat;K=bake;Q=auv;N=normal;vec3 p=position;W=0.;if(dat.z<.5){for(int i=0;i<3;i++){float d=dat.x-waves[i].x;d-=L*floor(d/L+.5);W+=exp(-d*d/90.)*waves[i].y;}p.y+=W*5.;}P=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;varying vec4 D;varying vec2 K,Q;varying vec3 N,P;varying float W;${Lp}uniform vec4 ships[8];uniform vec3 shipC[8];uniform vec2 pit;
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
   gl_FragColor=vec4(hazed(c+em,P),1.);}`}),N_=i=>new Te({uniforms:i,vertexShader:"attribute vec3 inst;varying vec3 N,P,O,ON;varying vec3 B;void main(){O=position*inst.z;ON=normal;B=inst;vec4 q=instanceMatrix*vec4(position,1.);P=q.xyz;N=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`precision highp float;varying vec3 N,P,O,ON,B;${Lp}void main(){vec3 n=normalize(N),V=normalize(cameraPosition-P);vec3 w=pow(abs(normalize(ON)),vec3(4.));vec2 uv=w.x>w.y?(w.x>w.z?O.zy:O.xy):(w.y>w.z?O.xz:O.xy);uv/=5.5;vec3 a=tint(texture2D(wc,uv).rgb,wt),t=texture2D(wn,uv).rgb;n=bump(n,P,uv,t,1.1);
   float led=smoothstep(.55,.95,n.y);a=mix(a,tint(texture2D(gc,P.xz/6.).rgb,gt),led*.65);vec3 c=shade(a,n,V,P,B.xy,t.b,ice*.9+.04);if(ice>0.)c+=vec3(.05,.24,.42)*B.y*.25;gl_FragColor=vec4(hazed(c,P),1.);}`});function Ip(i,t,e=1){let n=new js(1,i),s=n.attributes.position,r=new Wn;for(let a=0;a<s.count;a++){r.fromBufferAttribute(s,a).normalize();let o=.74+.5*Us(r.x*1.6+t*9,r.y*1.6,r.z*1.6);for(let l=0;l<7;l++){let c=fi(l,t,1)-.5,h=fi(l,t,2)-.5,f=fi(l,t,3)-.5,u=Math.hypot(c,h,f)||1,p=(r.x*c+r.y*h+r.z*f)/u*o,g=.62+fi(l,t,4)*.2;p>g&&(o*=Gi(1,g/p,.85*e))}o+=(ao(r.x*4+t,r.y*4,r.z*4)-.4)*.09*e,s.setXYZ(a,r.x*o,r.y*o,r.z*o)}return n.computeVertexNormals(),n}function Np(i,t,e){let n=new rn,s=i.n,r=2,a=Math.floor(s/r),o={p:[0,0,0],t:[0,0,0],u:[0,0,0],r:[0,0,0]},l=[0,1.6,3.6,6,8.2,9.8,11.2,12.8,14.6,17,20,24,29,36,46,60,80],c=l.length,h=9,f=5,u=7,p=h+2*(f+u+c),g=(a+1)*p,v=new Float32Array(g*3),m=new Float32Array(g*3),x=new Float32Array(g*4),w=new Float32Array(g*2),P=new Float32Array(g*2),E=new Uint8Array((a+1)*2),M=new Wn,T=new Wn,d=(q,at)=>{let J=q/i.length*6.28318*4,xt=ni(Math.cos(J)*3+at*40,Math.sin(J)*3,2.5),pt=ni(Math.cos(J)*9+at*11,Math.sin(J)*9,7.5);return t.wallH*(i.def.wall||1)*(.42+.85*xt+.3*(pt-.5))},_=q=>{let at=0;for(let J=-36;J<=36;J+=6){let xt=i.k[(q+J+s)%s];Math.abs(xt)>Math.abs(at)&&(at=xt)}return at},y=(q,at,J,xt,pt,ht,C,S,z,st,D,k)=>{let Y=at*p+q;v[Y*3]=J,v[Y*3+1]=xt,v[Y*3+2]=pt,m[Y*3+1]=1,x[Y*4]=ht,x[Y*4+1]=C,x[Y*4+2]=S,x[Y*4+3]=z,w[Y*2]=st,w[Y*2+1]=D};for(let q=0;q<=a;q++){let at=q*r%(a*r),J=at*i.ds,xt=q===a?i.length:J,pt=i.w[at],ht=i.k[at];i.frame(J,o),T.set(o.r[0],0,o.r[2]).normalize();let C=i.ext,S=[C[0].cw[at]>.05,C[1].cw[at]>.05];E[q*2]=S[0],E[q*2+1]=S[1];let z=-pt-(S[0]&&C[0].gap[at]<2?C[0].gap[at]+C[0].cw[at]:0),st=pt+(S[1]&&C[1].gap[at]<2?C[1].gap[at]+C[1].cw[at]:0);for(let D=0;D<h;D++){let k=D/(h-1)*2-1,Y=Math.sign(k)*Math.abs(k)**.8*pt;i.point(J,Y,0,M);let F=(ni(M.x/5,1,M.z/5)-.5)*.18;y(D,q,M.x,M.y+F-.05,M.z,xt,Y,0,Math.min(Y-z,st-Y),ht,0)}for(let D of[0,1]){let k=D?1:-1,Y=h+D*(f+u+c),F=C[D],B=F.gap[at],$=F.cw[at],ot=pt,I=pt+B,j=I+$,ct=B>=2;for(let ne=0;ne<f;ne++){let xe=I+ne/(f-1)*$;i.point(J,k*xe,0,M),y(Y+ne,q,M.x,M.y-.05+(ni(M.x/5,1,M.z/5)-.5)*.18,M.z,xt,k*xe,0,ct?Math.min(xe-I,j-xe):j-xe,ht,0)}let ft=Math.min(B*2.1,40)*(.7+.6*ni(xt/45,D*7,3)),_t=0;for(let ne=0;ne<u;ne++){let xe=ne/(u-1),mi=Gi(ot,I,xe),cn=Math.min(1,Math.sin(xe*Math.PI)*1.9)**.75;i.point(J,k*mi,0,M);let ms=M.y,ri=ct?ft*cn:0,Gs=ct?Ns(2,14,B)*(ne>0&&ne<u-1?1:0):0,gi=(ao(M.x/16,(ms+ri)/16,M.z/16)-.45)*5*Gs;M.addScaledVector(T,k*gi),ri*=1+(Us(M.x/12,ri/12,M.z/12)-.5)*.7*Gs,_t+=ne?Math.hypot((I-ot)/(u-1),ri-x[(q*p+Y+f+ne-1)*4+3]):0,y(Y+f+ne,q,M.x,ms+ri-.05,M.z,xt,k*mi,1,ri,xt,_t)}let Et=_(at)*k,Ht=Et>0?Math.max(14,.82/Et-j):999,gt=d(J,D),Zt=l[c-1],Ot=Math.min(1,Ht/Zt);_t=0;let Tt=0,Qt=0;for(let ne=0;ne<c;ne++){let xe=l[ne],mi=xe<=10?xe*Math.min(1,Ht/30):Gi(10*Math.min(1,Ht/30),Ht>=Zt?Zt:Ht,(xe-10)/(Zt-10)),cn=xe<7?xe*xe*.085:Gi(4.2,gt,Dc((xe-7)/22,0,1)**.85);xe>29&&(cn=gt+(xe-29)*.12),i.point(J,k*j,0,M);let ms=M.y;if(M.addScaledVector(T,k*mi),ne){let ri=Ns(1,9,xe),Gs=Us(M.x/26,(ms+cn)/34,M.z/26)-.5,gi=ao(M.x/9,(ms+cn)/13,M.z/9)-.42,ca=(Gs*15+gi*4.2)*ri*Math.min(1,Ht/60);if(M.addScaledVector(T,k*Math.max(ca,-mi*.45)),cn+=ri*(ni(M.x/18,4,M.z/18)-.5)*(xe>26?14:5)+(xe<7?(ni(M.x/2.4,0,M.z/2.4)-.3)*.9:0),t.terrace&&xe>9&&xe<30){let gr=cn/11,xr=gr-Math.floor(gr);cn=(Math.floor(gr)+Ns(.25,.95,xr))*11}cn=Math.max(cn,Tt-3)}_t+=Math.hypot(mi-Qt,cn-Tt),Qt=mi,Tt=cn,y(Y+f+u+ne,q,M.x,ms+cn-.05,M.z,xt,k*(j+mi),1,cn,xt,_t)}}}let b=1e9,R=-1e9,L=1e9,N=-1e9;for(let q=0;q<g;q++)b=Math.min(b,v[q*3]),R=Math.max(R,v[q*3]),L=Math.min(L,v[q*3+2]),N=Math.max(N,v[q*3+2]);let O=6;b-=60,L-=60;let V=Math.ceil((R+60-b)/O),H=Math.ceil((N+60-L)/O),U=new Float32Array(V*H).fill(-1e4);for(let q=0;q<=a;q++)for(let at=0;at<p;at++){let J=q*p+at,xt=Math.floor((v[J*3]-b)/O),pt=Math.floor((v[J*3+2]-L)/O),ht=v[J*3+1],C=pt*V+xt;if(ht>U[C]&&(U[C]=ht),x[J*4+2]>.5&&x[J*4+3]>12)for(let S of[C+1,C-1,C+V,C-V])ht-3>U[S]&&(U[S]=ht-3)}let K=(q,at)=>{let J=(q-b)/O-.5,xt=(at-L)/O-.5,pt=Math.floor(J),ht=Math.floor(xt);if(pt<0||ht<0||pt>=V-1||ht>=H-1)return-1e4;let C=J-pt,S=xt-ht,z=ht*V+pt;return Gi(Gi(U[z],U[z+1],C),Gi(U[z+V],U[z+V+1],C),S)},G=e.sd.value,Q=Math.hypot(G.x,G.z),ut=G.x/Q,yt=G.z/Q,Pt=G.y/Q,lt=[0,1,2,3,4,5].map(q=>[Math.cos(q*1.0472+.3),Math.sin(q*1.0472+.3)]),vt=(q,at,J)=>{let xt=1;for(let ht=11;ht<420;ht+=ht<60?7:16){let C=K(q+ut*ht,J+yt*ht);if(C>-5e3){let S=at+1+Pt*ht-C;if(xt=Math.min(xt,S/(ht*.07+1)+.5),xt<=0)break}}let pt=0;for(let[ht,C]of lt){let S=0;for(let z of[12,22,38,65]){let st=K(q+ht*z,J+C*z);st>-5e3&&(S=Math.max(S,(st-at-1)/z))}pt+=1-S/Math.sqrt(1+S*S)}return[Dc(xt,0,1),Dc(pt/6*1.25+.06,.1,1)]},At=[];{let q=-1;for(let at=0;at<=s;at++){let J=at<s&&i.tun[at]>.5;J&&q<0&&(q=at),!J&&q>=0&&(At.push({a:q*i.ds+8,b:at*i.ds-8,hw:xt=>i.scalar(i.w,xt),xc:()=>0,H:12.5,x:0}),q=-1)}}for(let q of i.splits)if(q.tun){let at=i.ext[q.side];At.push({a:q.tun[0],b:q.tun[1],hw:J=>i.scalar(at.cw,J)/2,xc:J=>q.sg*(i.scalar(i.w,J)+i.scalar(at.gap,J)+i.scalar(at.cw,J)/2),H:9,x:q.sg,lane:1})}let Nt=(q,at)=>{let J=1;for(let xt of At){if(xt.lane?i.inLane(q,at)!==xt.x:i.inLane(q,at))continue;let pt=Math.min(q-xt.a,xt.b-q);pt>-6&&(J=Math.min(J,1-Ns(-6,20,pt)))}return J};for(let q=0;q<g;q++){let at=vt(v[q*3],v[q*3+1],v[q*3+2]),J=x[q*4+2]<.5||x[q*4+3]<9?Nt(x[q*4],x[q*4+1]):1;P[q*2]=at[0]*J,P[q*2+1]=Gi(.46,at[1],J)}for(let q=0;q<p;q++){let at=q,J=a*p+q;P[J*2]=P[at*2],P[J*2+1]=P[at*2+1]}i.sunAt=new Float32Array(a+1);for(let q=0;q<=a;q++)i.sunAt[q]=P[(q*p+(h>>1))*2];i.sunStep=r,i.cave=Nt;let bt={position:new ce(v,3),up:new ce(m,3),dat:new ce(x,4),auv:new ce(w,2),bake:new ce(P,2)},Gt=(q,at)=>{let J=(xt,pt,ht)=>{for(let C=xt;C<xt+pt-1;C++){let S=q*p+C,z=S+1,st=S+p,D=st+1;ht?at.push(S,st,z,z,st,D):at.push(S,z,st,z,D,st)}};J(0,h,!1);for(let xt of[0,1]){let pt=h+xt*(f+u+c),ht=!xt;if(E[q*2+xt]||E[(q+1)*2+xt]){J(pt,f,ht);let C=i.ext[xt].gap[q*r%s],S=i.ext[xt].gap[(q+1)*r%s];(C>.01||S>.01)&&J(pt+f,u,ht)}J(pt+f+u,c,ht)}},Le=[];for(let q=0;q<a;q++)Gt(q,Le);let zt=new ye;zt.setAttribute("position",bt.position),zt.setIndex(Le),zt.computeVertexNormals(),bt.normal=zt.attributes.normal;{let q=bt.normal.array;for(let at=0;at<p;at++){let J=at*3,xt=(a*p+at)*3,pt=q[J]+q[xt],ht=q[J+1]+q[xt+1],C=q[J+2]+q[xt+2],S=Math.hypot(pt,ht,C)||1;for(let z of[J,xt])q[z]=pt/S,q[z+1]=ht/S,q[z+2]=C/S}}let te=D_(e),ae=40;for(let q=0;q<a;q+=ae){let at=[];for(let ht=q;ht<Math.min(a,q+ae);ht++)Gt(ht,at);let J=new ye;for(let ht in bt)J.setAttribute(ht,bt[ht]);J.setIndex(at);let xt=new li,pt=new Wn;for(let ht of at)xt.expandByPoint(pt.fromArray(v,ht*3));J.boundingSphere=xt.getBoundingSphere(new ci),J.boundingSphere.radius+=6,n.add(new we(J,te))}let Xt=(q,at,J,xt,pt)=>{let ht=[],C=[],S=[],z=[],st=[];for(let Y=0;Y<q;Y++)for(let F=0;F<at;F++){let B=J(Y,F);ht.push(B.p.x,B.p.y,B.p.z),C.push(B.s,B.x||0,1,B.h),S.push(B.u,B.v),z.push(B.l[0],B.l[1])}for(let Y=0;Y<q-1;Y++)for(let F=0;F<at-1;F++){let B=Y*at+F,$=B+1,ot=B+at,I=ot+1;xt?st.push(B,ot,$,$,ot,I):st.push(B,$,ot,$,I,ot)}let D=new ye;D.setAttribute("position",new Kt(ht,3)),D.setAttribute("dat",new Kt(C,4)),D.setAttribute("auv",new Kt(S,2)),D.setAttribute("bake",new Kt(z,2)),D.setAttribute("up",new Kt(new Float32Array(ht.length),3)),D.setIndex(st),D.computeVertexNormals(),D.computeBoundingSphere();let k=new we(D,te);return n.add(k),k},qe=[];for(let q of At){let at=Math.ceil((q.b-q.a)/4)+1,J=19,xt=q.lane?1.2:2,pt=(S,z,st,D)=>{let k=q.hw(S)+xt,Y=-Math.cos(z)*k*st,F=Math.sin(z)**.8*q.H*st-.6;return i.frame(S,o),i.point(S,q.xc(S),0,D),D.x+=o.r[0]*Y,D.y+=F,D.z+=o.r[2]*Y,Y};Xt(at,J,(S,z)=>{let st=Math.min(q.a+S*4,q.b),D=Math.PI*z/(J-1),k=new Wn;pt(st,D,1,k);let Y=1+.17*ao(k.x/7,k.y/7,k.z/7)+.1*Us(k.x/14,k.y/14,k.z/14)*(z&&z<J-1?1:0);pt(st,D,Y,k);let F=Math.min(st-q.a,q.b-st),B=1-Ns(0,26,F),$=Math.exp(-(((st-q.a)%28-14)**2)/60);return{p:k,s:st,h:40,u:st,v:D*(q.H+6),l:[0,.2+.4*B*B+.3*$]}},!0);for(let S=q.a+14;S<q.b-6;S+=28)qe.push([S,q]);for(let S of[0,1]){let z=S?q.b:q.a,st=S?-1:1,D=8,k=q.lane?17:40;i.frame(z,o);let Y=new Wn(o.t[0],0,o.t[2]).normalize().multiplyScalar(st),F=new Wn;i.point(z,q.xc(z),2,F),Xt(D,J,(B,$)=>{let ot=Math.PI*$/(J-1),I=new Wn,j=B/(D-1);pt(z,ot,1.06,I);let ct=I.clone().sub(F);ct.y=Math.max(ct.y,-1),ct.normalize(),I.addScaledVector(ct,j*j*k*.6+j*k*.4);let ft=B?(ao(I.x/9,I.y/9,I.z/9)-.35)*5.5+Us(I.x/20,I.y/20,I.z/20)*5-2:0;I.addScaledVector(Y,j*7-ft-(B?.6:0));let _t=vt(I.x-Y.x*9,I.y,I.z-Y.z*9);return{p:I,s:z,h:20+j*20,u:Math.cos(ot)*(12+j*k),v:Math.sin(ot)*(12+j*k),l:[_t[0],Math.max(.3,_t[1])]}},!!S)}let ht=13,C=q.lane?16:52;Xt(at,ht,(S,z)=>{let st=Math.min(q.a+S*4,q.b),D=z/(ht-1)*2-1,k=new Wn;i.frame(st,o),i.point(st,q.xc(st),0,k),k.x+=o.r[0]*D*(q.hw(st)+C),k.z+=o.r[2]*D*(q.hw(st)+C);let Y=q.H+(q.lane?5:16)+(q.lane?4:14)*(1-D*D)+Us(k.x/22,3,k.z/22)*(q.lane?5:16);k.y+=Y;let F=vt(k.x,k.y+4,k.z);return{p:k,s:st,h:Y,u:st,v:D*C,l:[Math.max(F[0],.2),Math.max(F[1],.5)]}},!1)}let Re=23,ge=()=>(Re=Re*16807%2147483647)/2147483647;for(let q=i.def.arches===!1?1e9:380;q<i.length-260;q+=300+ge()*260){if(i.ext[0].cw[Math.floor(q/i.ds)]>0||i.ext[1].cw[Math.floor(q/i.ds)]>0||At.some(D=>q>D.a-70&&q<D.b+70))continue;let at=i.scalar(i.w,q),J=at+13+ge()*5,xt=19+ge()*13,pt=2.6+ge()*2.6,ht=(ge()-.5)*26,C=ge()*50;i.frame(q,o);let S=new Wn,z=new Wn(o.t[0],0,o.t[2]).normalize(),st=new Wn(o.r[0],0,o.r[2]).normalize();i.point(q,0,0,S),Xt(22,11,(D,k)=>{let Y=Math.PI*(D/21),F=k/10*Math.PI*2,B=S.clone(),$=pt*(1+1.7*Math.abs(Math.cos(Y))**3),ot=-Math.cos(Y),I=Math.sin(Y),j=$*(.75+.7*Us(D*.55+C,Math.cos(F)*1.2,Math.sin(F)*1.2));B.addScaledVector(st,ot*J+ot*Math.cos(F)*j),B.y+=I**.85*xt-3+I*Math.cos(F)*j,B.addScaledVector(z,Math.sin(F)*j*1.25+Math.cos(Y)*ht);let ct=vt(B.x,B.y+2,B.z);return{p:B,s:q,h:20,u:D*3,v:k/10*pt*6,l:[Math.max(ct[0],.15),Math.max(.4,ct[1])]}},!0)}{let J=Math.ceil((R-b+1800)/26),xt=Math.ceil((N-L+900*2)/26),pt=[];for(let ht=0;ht<s;ht+=16)pt.push([i.P[ht*3],i.P[ht*3+1],i.P[ht*3+2]]);Xt(xt,J,(ht,C)=>{let S=b-900+C*26,z=L-900+ht*26,st=1e9;for(let Y=-4;Y<=4;Y++)for(let F=-4;F<=4;F++){let B=K(S+Y*6.2,z+F*6.2);B>-5e3&&(st=Math.min(st,B))}let D;if(st<1e8)D=st-5;else{let Y=1e12,F=0;for(let ot of pt){let I=(ot[0]-S)**2+(ot[2]-z)**2;I<Y&&(Y=I,F=ot[1])}Y=Math.sqrt(Y);let B=Us(S/190,2,z/190),$=Ns(.52,.6,B)*70+Ns(.6,.68,B)*50;D=F+t.wallH*.95+(ni(S/60,5,z/60)-.5)*20+$*Ns(120,420,Y)}let k=st<1e8?[.6,.7]:vt(S,D+3,z);return{p:new Wn(S,D,z),s:0,h:60,u:S,v:z,l:[Math.max(k[0],.3),Math.max(k[1],.7)]}},!0)}let le=N_(e),$e=(q,at)=>{let J=new ti(q,le,at.length),xt=new Float32Array(at.length*3),pt=new ee,ht=new wn;return at.forEach((C,S)=>{ht.setFromEuler(new Dn(C.a*2,C.a*7,C.a*4)),J.setMatrixAt(S,pt.compose(C.p,ht,new Wn(C.r,C.r*C.f,C.r))),xt.set([C.l[0],C.l[1],C.r],S*3)}),q.setAttribute("inst",new wi(xt,3)),J.frustumCulled=!1,n.add(J),J},Ue=(q,at)=>{let J=i.scalar(i.w,q),xt=i.ext[at>0?1:0];return J+i.scalar(xt.gap,q)+i.scalar(xt.cw,q)},Ve=[[],[],[]],pn=(q,at)=>(i.point(q,at,0,M),M.clone());for(let q of i.rocks||[]){let at=pn(q.s,q.x),J=vt(at.x,at.y+1,at.z),xt=Nt(q.s,q.x);at.y+=q.r*.35,Ve[Ve[0].length%3].push({p:at,r:q.r*1.18,f:.95,a:q.s%7,l:[J[0]*xt,Gi(.3,J[1],xt)]})}let Qe=Math.round(t.rocks*(e.quality?1:.6));for(let q=0;q<Qe;q++){let at=ge()*i.length,J=ge()<.5?-1:1;if(At.some(S=>at>S.a-8&&at<S.b+8))continue;let xt=1+ge()**2.6*7,pt=xt*.95+.6+ge()*5,ht=pn(at,J*Ue(at,J));i.frame(at,o),ht.x+=o.r[0]*J*pt,ht.z+=o.r[2]*J*pt;let C=vt(ht.x,ht.y+xt,ht.z);ht.y+=Math.min(pt,7)**2*.085+xt*.25,Ve[xt>3.4?0:1+q%2].push({p:ht,r:xt,f:.7+ge()*.4,a:ge()*6,l:C})}Ve.forEach((q,at)=>$e(Ip(at?2:4,at+1),q));let X=[],Fe=Math.round(1700*(e.quality?1:.5));for(let q=0;q<Fe;q++){let at=ge()*i.length,J=ge()<.5?-1:1,xt=Ue(at,J),pt=J*(xt-ge()**2.2*xt*.9+1.6),ht=Math.abs(pt)>xt-2?.2+ge()**2*.8:.08+ge()**3*.24,C=pn(at,pt),S=vt(C.x,C.y+.5,C.z),z=Nt(at,pt);C.y+=ht*.2,X.push({p:C,r:ht,f:.6+ge()*.4,a:ge()*6,l:[S[0]*z,Gi(.2,S[1],z)]})}return $e(Ip(1,9,.6),X),{group:n,light:vt,lamps:qe,tubes:At,cave:Nt,edges:Ue}}cs();var zu={},U_=i=>window.PERIGEE_TEX&&window.PERIGEE_TEX[i]||"tex/"+i+".jpg";function F_(i){return zu[i]?zu[i]:zu[i]=new Promise(t=>{let e=new Image,n=s=>{let r=new mn(s);r.wrapS=r.wrapT=bs,r.anisotropy=8,r.colorSpace=i.endsWith("_c")?sn:Ai,r.minFilter=ui,r.needsUpdate=!0,r.userData.keep=!0,t(r)};e.onload=()=>n(e),e.onerror=()=>{let s=document.createElement("canvas");s.width=s.height=4;let r=s.getContext("2d");r.fillStyle=i.endsWith("_n")?"rgb(128,128,255)":"#887766",r.fillRect(0,0,4,4),n(s)},e.src=U_(i)})}var Up=async i=>{let t={};return await Promise.all(i.map(async e=>{t[e]=await F_(e)})),t};cs();cs();function Op(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ye;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Fp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][u]);let g=Fp(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Fp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Nn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ce(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,p=h.count;u<p;u++)for(let g=0;g<e;g++){let v=h.getComponent(u,g);o.setComponent(u+f,g,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var O_=new Float64Array(1),rw=new Int32Array(O_.buffer);function kp(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let M=0;M<r;M++)a[3*M+0]=s.getX(M),a[3*M+1]=s.getY(M),a[3*M+2]=s.getZ(M)}let o=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let M=0;M<c;M++){let T=9*M,d=a[T+0],_=a[T+1],y=a[T+2],b=a[T+3],R=a[T+4],L=a[T+5],N=a[T+6],O=a[T+7],V=a[T+8],H=N-b,U=O-R,K=V-L,G=d-b,Q=_-R,ut=y-L,yt=U*ut-K*Q,Pt=K*G-H*ut,lt=H*Q-U*G,vt=1/(Math.sqrt(yt*yt+Pt*Pt+lt*lt)||1);h[3*M+0]=yt*vt,h[3*M+1]=Pt*vt,h[3*M+2]=lt*vt}let f=new Int32Array(r),u=new Float64Array(r*3),p=1;for(;p<r*2;)p<<=1;let g=p-1,v=new Int32Array(p),m=0;for(let M=0;M<r;M++){let T=3*M,d=Math.trunc(a[T+0]*l),_=Math.trunc(a[T+1]*l),y=Math.trunc(a[T+2]*l),b=(Math.imul(d,73856093)^Math.imul(_,19349663)^Math.imul(y,83492791))&g;for(;;){let R=v[b];if(R===0){let N=3*m;u[N+0]=d,u[N+1]=_,u[N+2]=y,v[b]=m+1,f[M]=m++;break}let L=3*(R-1);if(u[L+0]===d&&u[L+1]===_&&u[L+2]===y){f[M]=R-1;break}b=b+1&g}}let x=new Int32Array(m+1);for(let M=0;M<r;M++)x[f[M]+1]++;for(let M=0;M<m;M++)x[M+1]+=x[M];let w=new Int32Array(r),P=x.slice(0,m);for(let M=0;M<c;M++){let T=3*M;w[P[f[T+0]]++]=M,w[P[f[T+1]]++]=M,w[P[f[T+2]]++]=M}let E=new Float32Array(r*3);for(let M=0;M<c;M++){let T=3*M,d=h[T+0],_=h[T+1],y=h[T+2];for(let b=0;b<3;b++){let R=T+b,L=f[R],N=0,O=0,V=0;for(let U=x[L],K=x[L+1];U<K;U++){let G=3*w[U],Q=h[G+0],ut=h[G+1],yt=h[G+2];d*Q+_*ut+y*yt>o&&(N+=Q,O+=ut,V+=yt)}let H=1/(Math.sqrt(N*N+O*O+V*V)||1);E[3*R+0]=N*H,E[3*R+1]=O*H,E[3*R+2]=V*H}}return n.setAttribute("normal",new ce(E,3,!1)),n}var zp=i=>.5+i/6.4,Hp=i=>.5-i/10.5,jr=[.02,.02],hs=[.98,.02],Xn=[.02,.98];function Vp(i,t,e){let n=new ye;n.setAttribute("position",new Kt(i,3)),n.setIndex(t),n=n.toNonIndexed(),n=kp(n,.72);let s=n.attributes.position,r=new Float32Array(s.count*2);for(let a=0;a<s.count;a++)e?(r[a*2]=e[0],r[a*2+1]=e[1]):(r[a*2]=zp(s.getX(a)),r[a*2+1]=Hp(s.getZ(a)));return n.setAttribute("uv",new ce(r,2)),n}function Be(i,t,e=22){let n=[],s=[];i.forEach(([r,a,o,l,c=0,h=0,f=2.4])=>{for(let u=0;u<e;u++){let p=u/e*Math.PI*2,g=Math.cos(p),v=Math.sin(p),m=2/f;n.push(h+Math.sign(g)*Math.abs(g)**m*a,c+Math.sign(v)*Math.abs(v)**m*(v>0?o:l),r)}});for(let r=0;r<i.length-1;r++)for(let a=0;a<e;a++){let o=r*e+a,l=r*e+(a+1)%e,c=o+e,h=l+e;s.push(o,l,c,l,h,c)}for(let[r,a]of[[0,1],[i.length-1,0]]){let o=n.length/3,l=i[r];n.push(l[5]||0,l[4]||0,l[0]);for(let c=0;c<e;c++){let h=r*e+c,f=r*e+(c+1)%e;s.push(...a?[o,f,h]:[o,h,f])}}return Vp(n,s,t)}function Ne(i,t,e,n,s=.35){let r=[],a=new Z(...t).normalize();for(let c of[1,-1])i.forEach((h,f)=>{let u=e*c*(f===1||f===2?s:1)*(f<2?.35:1);r.push(h[0]+a.x*u,h[1]+a.y*u,h[2]+a.z*u)});let o=[0,1,2,0,2,3,4,6,5,4,7,6];for(let c=0;c<4;c++){let h=(c+1)%4;o.push(c,c+4,h,h,c+4,h+4)}let l=c=>new Z(r[c*3],r[c*3+1],r[c*3+2]);if(l(1).sub(l(0)).cross(l(2).sub(l(0))).dot(a)<0)for(let c=0;c<o.length;c+=3)[o[c+1],o[c+2]]=[o[c+2],o[c+1]];return Vp(r,o,n)}var he=i=>[1,-1].map(i),di=(i,t,e,n)=>Be([[e-1,n*.9,n*.9,n*.9,t,i,2],[e-.35,n*1.12,n*1.12,n*1.12,t,i,2],[e+.25,n,n,n,t,i,2],[e+.2,n*.74,n*.74,n*.74,t,i,2],[e-.4,n*.6,n*.6,n*.6,t,i,2]],jr,18),k_={kestrel:()=>({parts:[Be([[-4.3,.06,.05,.05,-.1],[-3.4,.24,.16,.12,-.06],[-1.9,.46,.36,.2,0],[-.3,.66,.62,.28,.02],[1.2,.74,.66,.32,.04],[2.7,.58,.46,.3,.06],[3.1,.5,.36,.26,.06]]),Be([[-1.75,.1,.05,.1,.36],[-1,.3,.24,.2,.42],[-.1,.34,.33,.2,.48],[.9,.16,.2,.2,.56]],hs,16),...he(i=>Be([[-2.7,.05,.04,.04,-.22,i*1.95],[-1.6,.24,.16,.16,-.18,i*1.9],[.4,.36,.3,.24,-.1,i*1.72],[2.3,.34,.3,.24,-.06,i*1.62],[2.9,.24,.2,.18,-.06,i*1.6]])),...he(i=>Ne([[i*.5,.06,-.6],[i*1.7,-.12,.1],[i*1.6,-.08,2.1],[i*.55,.06,2.3]],[0,1,0],.11,null,.8)),...he(i=>Ne([[i*1.62,.1,1.2],[i*2.02,1.12,2.5],[i*2.08,1.14,3.2],[i*1.62,.1,2.7]],[1,-.4*i,0],.07)),Ne([[-2.02,1.06,2.55],[2.02,1.06,2.55],[2.05,1.12,3.1],[-2.05,1.12,3.1]],[0,1,0],.045,Xn,1),...he(i=>di(i*1.62,-.06,3,.24)),di(0,.08,3.2,.36)],eng:[[0,.08,3.4,.34],[1.62,-.06,3.2,.21],[-1.62,-.06,3.2,.21]]}),oortworks:()=>({parts:[Be([[-5,.04,.04,.04,-.08],[-3.6,.2,.16,.12,-.05],[-1.4,.42,.34,.22,0],[.8,.6,.56,.3,.04],[2.4,.7,.62,.36,.06],[3.2,.56,.48,.34,.08]]),Be([[-.6,.08,.05,.1,.36],[.2,.27,.27,.2,.42],[1.1,.28,.32,.2,.5],[2.1,.12,.16,.2,.58]],hs,16),...he(i=>Ne([[i*.35,0,-1.7],[i*2.35,-.3,1.75],[i*2.4,-.28,2.6],[i*.5,.02,2.7]],[0,1,0],.15,null,.4)),...he(i=>Be([[.5,.05,.05,.05,-.28,i*2.42],[1.4,.17,.14,.26,-.26,i*2.42],[2.6,.17,.18,.28,-.24,i*2.42],[3.1,.08,.1,.12,-.22,i*2.42]],Xn,14)),Ne([[0,.5,1],[0,1.75,2.75],[0,1.78,3.45],[0,.5,3.1]],[1,0,0],.1),...he(i=>Ne([[i*.02,1.62,2.7],[i*.95,1.5,3],[i*.95,1.52,3.4],[i*.02,1.66,3.4]],[0,1,0],.05,Xn)),...he(i=>di(i*.42,.06,3.3,.33))],eng:[[.42,.06,3.5,.3],[-.42,.06,3.5,.3]]}),mamba:()=>({parts:[...he(i=>Be([[-3.9,.05,.04,.04,-.2,i*.86],[-2.7,.24,.15,.13,-.16,i*.92],[-.8,.4,.3,.22,-.08,i*1.02],[1.2,.5,.42,.3,-.02,i*1.06],[2.4,.42,.36,.28,0,i*1.02],[2.8,.34,.28,.24,0,i*1]])),Be([[-1.3,.2,.06,.08,.02],[-.3,.62,.34,.2,.06],[1.2,.72,.52,.26,.08],[2.5,.5,.36,.2,.08]]),Be([[-.75,.12,.05,.1,.22],[0,.36,.3,.2,.3],[.8,.36,.34,.2,.42],[1.7,.16,.16,.2,.46]],hs,16),...he(i=>Ne([[i*1.3,-.02,-.4],[i*2.3,-.36,1.2],[i*2.35,-.36,1.9],[i*1.35,0,2]],[.2*i,1,0],.1)),...he(i=>Ne([[i*1,.32,1.1],[i*1.32,1.05,2.4],[i*1.36,1.05,3],[i*1,.3,2.6]],[1,-.3*i,0],.07,Xn)),Ne([[-.9,-.12,-2],[.9,-.12,-2],[.95,-.12,-1.6],[-.95,-.12,-1.6]],[0,1,0],.05,Xn,1),...he(i=>di(i*1.02,.02,2.9,.3))],eng:[[1.02,.02,3.1,.28],[-1.02,.02,3.1,.28]]}),taiga:()=>({parts:[Be([[-3.7,.42,.06,.06,-.16,0,4],[-2.6,.72,.24,.18,-.1,0,3.6],[-.8,.9,.5,.3,-.02,0,3.4],[1.4,1,.68,.38,.02,0,3.4],[2.8,.86,.56,.36,.04,0,3.4],[3.1,.76,.46,.3,.04,0,3.4]]),Be([[-1.7,.2,.05,.1,.3,0,3],[-.9,.44,.28,.2,.36,0,3],[.1,.42,.32,.2,.46,0,3],[.9,.24,.16,.2,.56,0,3]],hs,16),...he(i=>Be([[-2,.34,.12,.14,-.2,i*1.72,4],[-1.2,.52,.34,.26,-.14,i*1.76,4],[1.6,.56,.44,.3,-.08,i*1.72,4],[2.6,.46,.36,.28,-.06,i*1.66,4]])),...he(i=>Ne([[i*.6,.1,-1],[i*1.6,0,-.6],[i*1.6,0,2],[i*.6,.1,2.2]],[0,1,0],.16,jr,1)),...he(i=>Ne([[i*1.72,.25,1.1],[i*1.8,.95,1.9],[i*1.8,.95,3.1],[i*1.72,.25,2.5]],[1,0,0],.09)),Ne([[-1.85,.9,2.1],[1.85,.9,2.1],[1.85,1.02,3.1],[-1.85,1.02,3.1]],[0,1,0],.07,Xn,1),...he(i=>di(i*1.7,-.06,2.8,.34)),...he(i=>di(i*.42,.1,3.1,.3))],eng:[[1.7,-.06,3,.31],[-1.7,-.06,3,.31],[.42,.1,3.3,.27],[-.42,.1,3.3,.27]]})},B_=[()=>({parts:[Be([[-4.3,.06,.05,.05,-.1],[-3.4,.24,.16,.12,-.06],[-1.9,.46,.36,.2,0],[-.3,.66,.62,.28,.02],[1.2,.74,.66,.32,.04],[2.7,.58,.46,.3,.06],[3.1,.5,.36,.26,.06]]),Be([[-1.75,.1,.05,.1,.36],[-1,.3,.24,.2,.42],[-.1,.34,.33,.2,.48],[.9,.16,.2,.2,.56]],hs,16),di(0,.08,3.2,.36)],eng:[[0,.08,3.4,.34]],top:.6}),()=>({parts:[Be([[-5,.04,.04,.04,-.08],[-3.6,.2,.16,.12,-.05],[-1.4,.42,.34,.22,0],[.8,.6,.56,.3,.04],[2.4,.7,.62,.36,.06],[3.2,.56,.48,.34,.08]]),Be([[-.6,.08,.05,.1,.36],[.2,.27,.27,.2,.42],[1.1,.28,.32,.2,.5],[2.1,.12,.16,.2,.58]],hs,16),...he(i=>di(i*.42,.06,3.3,.33))],eng:[[.42,.06,3.5,.3],[-.42,.06,3.5,.3]],top:.6}),()=>({parts:[...he(i=>Be([[-3.9,.05,.04,.04,-.2,i*.86],[-2.7,.24,.15,.13,-.16,i*.92],[-.8,.4,.3,.22,-.08,i*1.02],[1.2,.5,.42,.3,-.02,i*1.06],[2.4,.42,.36,.28,0,i*1.02],[2.8,.34,.28,.24,0,i*1]])),Be([[-1.3,.2,.06,.08,.02],[-.3,.62,.34,.2,.06],[1.2,.72,.52,.26,.08],[2.5,.5,.36,.2,.08]]),Be([[-.75,.12,.05,.1,.22],[0,.36,.3,.2,.3],[.8,.36,.34,.2,.42],[1.7,.16,.16,.2,.46]],hs,16),Ne([[-.9,-.12,-2],[.9,-.12,-2],[.95,-.12,-1.6],[-.95,-.12,-1.6]],[0,1,0],.05,Xn,1),...he(i=>di(i*1.02,.02,2.9,.3))],eng:[[1.02,.02,3.1,.28],[-1.02,.02,3.1,.28]],top:.42}),()=>({parts:[Be([[-3.7,.42,.06,.06,-.16,0,4],[-2.6,.72,.24,.18,-.1,0,3.6],[-.8,.9,.5,.3,-.02,0,3.4],[1.4,1,.68,.38,.02,0,3.4],[2.8,.86,.56,.36,.04,0,3.4],[3.1,.76,.46,.3,.04,0,3.4]]),Be([[-1.7,.2,.05,.1,.3,0,3],[-.9,.44,.28,.2,.36,0,3],[.1,.42,.32,.2,.46,0,3],[.9,.24,.16,.2,.56,0,3]],hs,16),...he(i=>di(i*.42,.1,3.1,.3))],eng:[[.42,.1,3.3,.27],[-.42,.1,3.3,.27]],top:.62})],z_=[()=>({parts:[],eng:[]}),()=>({parts:[...he(i=>Be([[-2.7,.05,.04,.04,-.22,i*2],[-1.6,.24,.16,.16,-.18,i*1.98],[.4,.36,.3,.24,-.1,i*1.9],[2.3,.34,.3,.24,-.06,i*1.84],[2.9,.24,.2,.18,-.06,i*1.82]])),...he(i=>Ne([[i*.5,.06,-.6],[i*1.9,-.12,.1],[i*1.8,-.08,2.1],[i*.55,.06,2.3]],[0,1,0],.11,null,.8)),...he(i=>di(i*1.84,-.06,3,.24))],eng:[[1.84,-.06,3.2,.21],[-1.84,-.06,3.2,.21]]}),()=>({parts:[...he(i=>Ne([[i*.35,0,-1.7],[i*2.35,-.3,1.75],[i*2.4,-.28,2.6],[i*.5,.02,2.7]],[0,1,0],.15,null,.4)),...he(i=>Be([[.5,.05,.05,.05,-.28,i*2.42],[1.4,.17,.14,.26,-.26,i*2.42],[2.6,.17,.18,.28,-.24,i*2.42],[3.1,.08,.1,.12,-.22,i*2.42]],Xn,14))],eng:[]}),()=>({parts:[...he(i=>Ne([[i*.3,.02,-2.6],[i*1.7,.06,-1.9],[i*1.75,.06,-1.5],[i*.4,.02,-1.7]],[0,1,0],.07,Xn)),...he(i=>Ne([[i*.5,0,.6],[i*2.3,-.36,1.6],[i*2.35,-.36,2.3],[i*.6,.02,2.4]],[.2*i,1,0],.11))],eng:[]}),()=>({parts:[...he(i=>Be([[-2,.34,.12,.14,-.2,i*1.86,4],[-1.2,.5,.34,.26,-.14,i*1.9,4],[1.6,.54,.44,.3,-.08,i*1.88,4],[2.6,.44,.36,.28,-.06,i*1.82,4]])),...he(i=>Ne([[i*.5,.1,-1],[i*1.7,0,-.6],[i*1.7,0,2],[i*.5,.1,2.2]],[0,1,0],.16,jr,1)),...he(i=>di(i*1.86,-.06,2.8,.34))],eng:[[1.86,-.06,3,.31],[-1.86,-.06,3,.31]]})],H_=(i,t,e,n)=>{let s=new Ua(i,t,10,34).scale(1,.78,2.6).translate(0,e,n),r=s.toNonIndexed(),a=new Float32Array(r.attributes.position.count*2);for(let o=0;o<a.length;o+=2)a[o]=Xn[0],a[o+1]=Xn[1];return r.setAttribute("uv",new ce(a,2)),r},V_=[()=>[],i=>he(t=>Ne([[t*.42,i-.2,1.1],[t*.98,i+.72,2.5],[t*1.02,i+.74,3.2],[t*.42,i-.2,2.8]],[1,-.5*t,0],.08)),i=>[Ne([[0,i-.15,.8],[0,i+1.15,2.7],[0,i+1.18,3.4],[0,i-.15,3]],[1,0,0],.1),...he(t=>Ne([[t*.02,i+1.02,2.7],[t*.95,i+.9,3],[t*.95,i+.92,3.4],[t*.02,i+1.06,3.4]],[0,1,0],.05,Xn))],i=>[...he(t=>Ne([[t*.45,i-.25,1.6],[t*.6,i+.5,2.1],[t*.6,i+.5,3],[t*.45,i-.25,2.7]],[1,0,0],.07,jr,1)),Ne([[-1.95,i+.46,2],[1.95,i+.46,2],[1.95,i+.6,3.05],[-1.95,i+.6,3.05]],[0,1,0],.07,Xn,1),...he(t=>Ne([[t*1.95,i+.2,2],[t*1.95,i+.85,2.3],[t*1.95,i+.85,3.05],[t*1.95,i+.2,3]],[1,0,0],.05))],i=>he(t=>Ne([[t*.1,i-.2,1.3],[t*1.5,i+.85,2.7],[t*1.55,i+.88,3.3],[t*.1,i-.2,2.8]],[.75*t,-1,0],.08)),i=>[H_(1.35,.1,i+.2,2.3),...he(t=>Ne([[t*.3,i-.1,2],[t*1.3,i+.2,2.1],[t*1.3,i+.2,2.6],[t*.3,i-.1,2.6]],[0,1,0],.06,jr))]];function G_(i){let t=B_[i.body](),e=z_[i.pods](),n=V_[i.tail](t.top);return{parts:[...t.parts,...e.parts,...n].map(r=>{for(let a of Object.keys(r.attributes))["position","normal","uv"].includes(a)||r.deleteAttribute(a);return r}),eng:[...t.eng,...e.eng]}}function W_(i,t,e,n,s){let r="#"+e.a,a="#"+e.b,o="#"+e.c;i.fillStyle=r,i.fillRect(0,0,t,t),i.fillStyle=a;let l=(c,h)=>{for(let f of[1,-1])i.fillStyle=c,i.beginPath(),h.forEach(([u,p],g)=>i[g?"lineTo":"moveTo"](n(u*f),s(p))),i.fill()};if(e.pattern===1&&(l(a,[[0,-5.2],[1.4,-5.2],[1.4,-2.2],[0,-1.7]]),l(o,[[0,-1.6],[1.4,-2.1],[1.4,-1.85],[0,-1.35]]),l(a,[[1.45,1.6],[2.6,1.6],[2.6,3.6],[1.45,3.6]])),e.pattern===2&&(l(a,[[.1,-5.2],[.34,-5.2],[.34,3.6],[.1,3.6]]),l(a,[[1.7,-4],[2.05,-4],[2.05,3.6],[1.7,3.6]]),l(o,[[.4,-5.2],[.46,-5.2],[.46,3.6],[.4,3.6]])),e.pattern===3)for(let c=0;c<4;c++){let h=-3.2+c*1.7;l(c%2?o:a,[[0,h],[2.6,h+1.5],[2.6,h+2.1],[0,h+.6]])}if(e.pattern===4&&(i.fillStyle=a,i.fillRect(t/2,0,t/2,t),i.fillStyle=o,i.fillRect(t/2-7,0,14,t)),e.pattern===5){let c=t/22;for(let h=0;h<22;h++)for(let f=11;f<22;f++)(h+f)%2&&i.fillRect(h*c,f*c,c,c);l(o,[[0,.05],[2.8,.05],[2.8,.25],[0,.25]])}if(e.pattern===6)for(let c=0;c<13;c++){let h=-4.8+c*.68;l(a,[[0,h],[.9,h-.3],[2.6,h+.1],[2.6,h+.36],[.9,h],[0,h+.32]])}return o}function X_(i,t){let n=document.createElement("canvas");n.width=1024,n.height=1024;let s=n.getContext("2d"),[r,a,o]=i.c,l=m=>zp(m)*1024,c=m=>(1-Hp(m))*1024;s.fillStyle=r,s.fillRect(0,0,1024,1024);let h=i.custom,f=h&&W_(s,1024,h,l,c),u=(m,x)=>{for(let w of[1,-1])s.fillStyle=m,s.beginPath(),x.forEach(([P,E],M)=>s[M?"lineTo":"moveTo"](l(P*w),c(E))),s.fill()};if(i.id==="kestrel"&&(u(a,[[0,-4.4],[.7,-4.4],[.7,-2.6],[0,-2.1]]),u(a,[[1.2,.2],[2.4,-.6],[2.4,.6],[1.2,1.4]]),u(o,[[1.2,1.6],[2.4,.8],[2.4,1.1],[1.2,1.9]]),u(a,[[0,1.2],[.9,1.9],[.9,2.4],[0,1.7]]),u(a,[[1.5,2.4],[2.4,2.4],[2.4,3.4],[1.5,3.4]])),i.id==="oortworks"&&(u(a,[[0,-5.2],[.5,-5.2],[.5,-3],[0,-3]]),u(o,[[0,-2.8],[.5,-2.8],[.5,-2.5],[0,-2.5]]),u(a,[[.7,-.6],[2.6,2.6],[2,2.6],[.55,.3]]),u(o,[[.55,.7],[1.7,2.6],[1.4,2.6],[.5,1.1]])),i.id==="mamba"){for(let m=0;m<7;m++)u(a,[[.4,-3.4+m*.95],[1.7,-3.9+m*.95],[1.7,-3.55+m*.95],[.4,-3.05+m*.95]]);u(o,[[0,.8],[.35,.8],[.35,3],[0,3]]),u(a,[[1.9,0],[2.6,0],[2.6,2.4],[1.9,2.4]])}i.id==="taiga"&&(u(a,[[0,-4],[1,-4],[1,-2.7],[0,-2.7]]),u(a,[[.62,-2.4],[.82,-2.4],[.82,3.2],[.62,3.2]]),u(a,[[1.2,-.7],[2.4,-.7],[2.4,.3],[1.2,.3]]),u(o,[[1.2,.5],[2.4,.5],[2.4,.75],[1.2,.75]])),s.fillStyle=i.id==="taiga"||i.id==="kestrel"?o:a,s.textAlign="center",s.textBaseline="middle",s.font="900 78px Archivo";let p=h?null:{kestrel:[0,2],oortworks:[0,2.6],mamba:[0,2.1],taiga:[0,1.7]}[i.id];!h&&i.id!=="mamba"&&s.fillText(String(t),l(p[0]),c(p[1])),h&&(s.fillStyle=f,s.strokeStyle=r,s.lineWidth=16,s.lineJoin="round",s.strokeText(String(h.num),l(0),c(1.9)),s.fillText(String(h.num),l(0),c(1.9)),t=h.num),s.font="900 40px Archivo";for(let m of[1,-1])s.fillText(String(t),l(m*1.72),c(1.7));s.strokeStyle="rgba(10,10,14,.34)",s.lineWidth=2;for(let m of[-2.4,-1.1,.35,1.45,2.3])s.beginPath(),s.moveTo(0,c(m)),s.lineTo(1024,c(m)),s.stroke();for(let m of[1,-1])s.beginPath(),s.moveTo(l(m*.4),c(-2.4)),s.lineTo(l(m*.52),c(3)),s.stroke(),s.beginPath(),s.moveTo(l(m*1.72),c(-1)),s.lineTo(l(m*1.72),c(1.4)),s.stroke();let g=(m,x)=>{s.fillStyle=x,s.fillRect(m[0]*1024-26,(1-m[1])*1024-26,52,52)};g(jr,"#1b1c20"),g(hs,"#050608"),g(Xn,a);let v=new is(n);return v.colorSpace=sn,v.anisotropy=8,v}var Bp={};function Hu(i,t,e){let n=i.custom,s=n?[n.body,n.pods,n.tail].join("."):i.id,r=Bp[s]||(Bp[s]=(()=>{let l=n?G_(n):k_[i.id](),c=Op(l.parts);return l.parts.forEach(h=>h.dispose()),{g:c,eng:l.eng}})()),a=new ws({map:X_(i,t),roughness:.3,metalness:.12,envMap:e,envMapIntensity:e&&e.userData.k||1.2}),o=new we(r.g,a);return o.userData.eng=r.eng,o.userData.keepGeo=!0,o}cs();var lr=Z,Nc=i=>new Bt(i),oo={transparent:!0,depthWrite:!1,blending:Cs};function q_(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,.62)"),e.addColorStop(.45,"rgba(255,255,255,.16)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new is(i)}var Uc=class{constructor(t){let e=new Vr(1,.04,1,14,8,!0);e.rotateX(-Math.PI/2),e.translate(0,0,.5),this.col=new wi(new Float32Array(t*4),4),e.setAttribute("col",this.col),this.u={time:{value:0}},this.mesh=new ti(e,new Te({...oo,side:En,uniforms:this.u,vertexShader:"attribute vec4 col;varying vec4 K;varying float z,f;void main(){K=col;z=position.z;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*mat3(instanceMatrix)*normal);f=abs(dot(n,normalize(-q.xyz)));gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec4 K;varying float z,f;uniform float time;void main(){float zz=clamp(1.-z,0.,1.);float a=pow(zz+1e-4,1.6)*pow(max(f,1e-4),1.2)*K.w;float d=.75+.25*sin(z*34.-time*90.);vec3 c=mix(K.rgb,vec3(1.),pow(zz+1e-4,5.)*.85);gl_FragColor=vec4(c*a*d*2.6,1.);}"}),t),this.mesh.frustumCulled=!1,this.n=0,this.max=t}begin(t){this.n=0,this.u.time.value=t}add(t,e,n){this.n>=this.max||(this.mesh.setMatrixAt(this.n,t),this.col.setXYZW(this.n++,e.r,e.g,e.b,n))}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.col.needsUpdate=!0}},Fc=class{constructor(t=700){this.max=t,this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t),this.q=[];let e=this.g=new ye;e.setAttribute("position",new ce(this.p,3)),e.setAttribute("col",new ce(this.c,4)),e.setAttribute("sz",new ce(this.s,1)),this.u={map:{value:q_()},k:{value:400}},this.mesh=new Ss(e,new Te({...oo,uniforms:this.u,vertexShader:"attribute vec4 col;attribute float sz;uniform float k;varying vec4 K;void main(){K=col;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(sz*k/max(.5,-q.z),480.);}",fragmentShader:"uniform sampler2D map;varying vec4 K;void main(){gl_FragColor=vec4(K.rgb*K.a*texture2D(map,gl_PointCoord).a,1.);}"})),this.mesh.frustumCulled=!1,this.live=[]}spark(t,e,n,s,r,a=1.5,o=null){this.live.length>this.max-90&&this.live.shift(),this.live.push({p:t.clone(),v:e.clone(),c:n,size:s,life:r,t:r,drag:a,g:o})}burst(t,e,n,s,r,a,o=.5,l=.6){let c=new lr;for(let h=0;h<r;h++)c.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(a*(.3+Math.random())).addScaledVector(n,a*.4).add(e),this.spark(t,c,s,o*(.5+Math.random()),l*(.4+Math.random()*.8))}begin(t){this.n=0;for(let e of this.live)e.t-=t,e.p.addScaledVector(e.v,t),e.v.multiplyScalar(Math.exp(-e.drag*t));this.live=this.live.filter(e=>e.t>0);for(let e of this.live){let n=e.t/e.life;this.dot(e.p,e.c,n*n*2.2,e.size*(.4+.6*n))}}dot(t,e,n,s){let r=this.n;r>=this.max||(this.n++,t.toArray(this.p,r*3),this.c[r*4]=e.r,this.c[r*4+1]=e.g,this.c[r*4+2]=e.b,this.c[r*4+3]=n,this.s[r]=s)}end(){this.g.setDrawRange(0,this.n);for(let t of["position","col","sz"])this.g.attributes[t].needsUpdate=!0}},Oc=class{constructor(t,e){this.max=t,this.live=[],this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t);let n=this.g=new ye;n.setAttribute("position",new ce(this.p,3)),n.setAttribute("col",new ce(this.c,4)),n.setAttribute("sz",new ce(this.s,1)),this.u={map:{value:e},k:{value:400}},this.mesh=new Ss(n,new Te({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:"attribute vec4 col;attribute float sz;uniform float k;varying vec4 K;varying float r;void main(){K=col;r=sz*7.;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(sz*k/max(2.,-q.z),230.);K.a*=smoothstep(1.5,6.,-q.z);}",fragmentShader:"uniform sampler2D map;varying vec4 K;varying float r;void main(){vec2 p=gl_PointCoord-.5;float c=cos(r),s=sin(r);p=mat2(c,-s,s,c)*p;float n=.75+.25*sin(p.x*14.+r)*sin(p.y*11.-r*2.);float a=texture2D(map,gl_PointCoord).a;gl_FragColor=vec4(K.rgb,min(1.,a*1.6)*K.a*n);}"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}puff(t,e,n,s,r,a){this.live.length>=this.max&&this.live.shift(),this.live.push({p:t.clone(),v:e.clone(),c:n,size:s,life:r,t:r,a})}update(t){let e=0;for(let n of this.live)n.t-=t,n.p.addScaledVector(n.v,t),n.v.multiplyScalar(Math.exp(-t*2.2));this.live=this.live.filter(n=>n.t>0);for(let n of this.live){let s=1-n.t/n.life;n.p.toArray(this.p,e*3),this.c.set([n.c.r,n.c.g,n.c.b,n.a*Math.min(1,s*8)*(1-s)**1.4],e*4),this.s[e++]=n.size*(.5+2.2*Math.sqrt(s))}this.g.setDrawRange(0,e);for(let n of["position","col","sz"])this.g.attributes[n].needsUpdate=!0}},kc=class{constructor(t,e=26){this.n=t,this.len=e;let n=this.pos=new Float32Array(t*e*6),s=this.col=new Float32Array(t*e*8),r=[];for(let o=0;o<t;o++)for(let l=0;l<e-1;l++){let c=(o*e+l)*2;r.push(c,c+1,c+2,c+1,c+3,c+2)}let a=this.g=new ye;a.setAttribute("position",new ce(n,3)),a.setAttribute("col",new ce(s,4)),a.setIndex(r),this.mesh=new we(a,new Te({...oo,side:En,vertexShader:"attribute vec4 col;varying vec4 K;varying float e;void main(){K=col;e=mod(float(gl_VertexID),2.)*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec4 K;varying float e;void main(){float k=1.-e*e;gl_FragColor=vec4(K.rgb*K.a*k*k,1.);}"})),this.mesh.frustumCulled=!1,this.h=[...Array(t)].map(()=>[]),this.acc=0}push(t,e,n){let s=this.h[t];s.unshift([e.clone(),n.clone()]),s.length>this.len-1&&s.pop()}set(t,e,n,s,r,a){let o=this.h[t],l=this.len;for(let c=0;c<l;c++){let h=c===0?[e,n]:o[Math.min(c-1,o.length-1)]||[e,n],f=(t*l+c)*2,u=a*(1-c/l*.55),p=r*(1-c/(l-1))**1.5;for(let g of[0,1]){let v=(f+g)*3,m=g?u:-u;this.pos[v]=h[0].x+h[1].x*m,this.pos[v+1]=h[0].y+h[1].y*m,this.pos[v+2]=h[0].z+h[1].z*m;let x=(f+g)*4;this.col[x]=s.r,this.col[x+1]=s.g,this.col[x+2]=s.b,this.col[x+3]=p}}}clear(t){this.h[t]=[]}end(){this.g.attributes.position.needsUpdate=!0,this.g.attributes.col.needsUpdate=!0}};function Gp(i=260,t="#ffffff"){let e=new ye,n=new Float32Array(i*6),s=new Float32Array(i*2);for(let o=0;o<i;o++){let l=[Math.random(),Math.random(),Math.random()];n.set(l,o*6),n.set(l,o*6+3),s[o*2+1]=1}e.setAttribute("position",new ce(n,3)),e.setAttribute("e",new ce(s,1));let r={cam:{value:new lr},vel:{value:new lr},c:{value:Nc(t)},k:{value:0}},a=new Aa(e,new Te({...oo,uniforms:r,vertexShader:"attribute float e;uniform vec3 cam,vel;varying float a;void main(){vec3 B=vec3(120.);vec3 q=mod(position*B-cam,B)-B*.5;float d=length(q);a=(1.-e*.9)*smoothstep(60.,30.,d)*smoothstep(3.,12.,d);gl_Position=projectionMatrix*viewMatrix*vec4(cam+q+vel*e,1.);}",fragmentShader:"uniform vec3 c;uniform float k;varying float a;void main(){gl_FragColor=vec4(c*a*k,1.);}"}));return a.frustumCulled=!1,{mesh:a,u:r}}function Vu(i,t,e){let n=new Bi(1,1,1,6);n.rotateX(-Math.PI/2);let s={time:{value:0},a:{value:Nc(e.accent)},b:{value:Nc("#ffffff")}},r=(c,h,f,u)=>{let p=new wi(new Float32Array(c.length).fill(1),1),g=n.clone();g.setAttribute("st",p);let v=new ti(g,new Te({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:s,vertexShader:"attribute float st;varying vec2 v;varying float S;void main(){v=uv;S=st;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;varying float S;uniform float time;uniform vec3 a,b;"+u}),Math.max(1,c.length)),m=new ee,x=new lr;return c.forEach((w,P)=>{let E=i.frame(w.s);i.point(w.s,w.x,.07,x);let M=new lr(...E.r).normalize(),T=new lr(...E.u).normalize(),d=new lr(...E.t).normalize();m.makeBasis(M.multiplyScalar(h),T,d.multiplyScalar(-f)).setPosition(i.point(w.s,w.x,.07,x)),v.setMatrixAt(P,m)}),v.count=c.length,v.frustumCulled=!1,v.renderOrder=1,{m:v,st:p}},a=r(t.boosts,6.4,11,"void main(){float y=v.y-abs(v.x-.5)*.55;float c=fract(y*3.-time*2.6);float g=smoothstep(.0,.06,c)*smoothstep(.55,.49,c);float e=step(.035,v.x)*step(v.x,.965);float edge=1.-e;gl_FragColor=vec4(mix(vec3(.01),a*(1.2+2.6*v.y),g*e)+a*edge*2.,.94);}"),o=r(t.pads,5,5,"void main(){vec2 q=(v-.5)*2.;float d=max(abs(q.x),abs(q.y));float ring=smoothstep(.98,.95,d)*smoothstep(.76,.8,d);float r=abs(q.x)+abs(q.y);float p=fract(r*1.4+time*1.3);float dia=smoothstep(.0,.05,p)*smoothstep(.4,.34,p)*step(d,.72);float al=step(d,.98);gl_FragColor=vec4(mix(vec3(.015),b*1.7,max(ring,dia))*mix(.12,1.,S),al*.92);}"),l=new rn;return l.add(a.m,o.m),{group:l,update(c){s.time.value=c,t.pads.forEach((h,f)=>{o.st.array[f]=h.off?0:1}),o.st.needsUpdate=!0}}}function Wp(i){return new we(new js(1,4),new Te({...oo,uniforms:{c:{value:Nc(i)},k:{value:1},time:{value:0}},vertexShader:"varying vec3 n,q,o;void main(){o=position;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);q=p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,q,o;uniform vec3 c;uniform float k,time;void main(){float f=pow(clamp(1.-dot(n,normalize(-q)),1e-4,1.),2.2);float b=smoothstep(.9,1.,sin(o.z*9.+time*9.));gl_FragColor=vec4(c*(f*1.6+b*.25)*k,1.);}"}))}var cr=class{constructor(t,e){this.r=t,this.quality=e,this.cam=new as,this.sc=new Si,this.quad=new we(new Bi(2,2)),this.quad.frustumCulled=!1,this.sc.add(this.quad);let n="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",s=(r,a)=>new Te({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:n,fragmentShader:"varying vec2 u;"+a});this.down=s({t:{value:null},px:{value:new $t},th:{value:1}},"uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i/2)*2.-1.,mod(float(i),2.)*2.-1.);vec3 s=clamp(texture2D(t,u+o*px).rgb,0.,9.);if(!(s.r+s.g+s.b>=0.))s=vec3(0.);c+=s;}c*=.25;if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th*.75,th*1.7,l);}gl_FragColor=vec4(c,1.);}"),this.blur=s({t:{value:null},d:{value:new $t}},"uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.385).rgb+texture2D(t,u-d*1.385).rgb)*.316;c+=(texture2D(t,u+d*3.231).rgb+texture2D(t,u-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}"),this.out=s({t:{value:null},b1:{value:null},b2:{value:null},bl:{value:1},bg:{value:1},sp:{value:0},hit:{value:0},asp:{value:2},tm:{value:0},fade:{value:0}},`uniform sampler2D t,b1,b2;uniform float bg,bl,sp,hit,asp,tm,fade;
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      void main(){vec2 q=u-.5;float r=dot(q,q)*2.;vec2 d=q*r*(.010*sp+.02*hit);vec3 c;c.r=texture2D(t,u-d).r;c.g=texture2D(t,u).g;c.b=texture2D(t,u+d).b;
        if(sp>.05){vec3 s=vec3(0.);for(int i=1;i<5;i++)s+=texture2D(t,u-q*r*.028*sp*float(i)).rgb;c=mix(c,s*.25,clamp(r*1.5*sp,0.,.75));}
        if(bl>0.)c+=(texture2D(b1,u).rgb*.42+texture2D(b2,u).rgb*.55)*bl*bg;
        c*=1.-r*.3;c=aces(c*.92);c=mix(c,vec3(.75,.05,.02),hit*r*.55);c=pow(c,vec3(1./2.2));
        float n=fract(sin(dot(gl_FragCoord.xy+tm,vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.016;gl_FragColor=vec4(c*(1.-fade),1.);}`),this.sized=!1}size(t,e){this.dispose();let n=Un,s={type:n,depthBuffer:!1};this.rt=new Je(t,e,{type:n,samples:this.quality>0?4:0});let r=[t>>2,e>>2].map(o=>Math.max(4,o)),a=[t>>4,e>>4].map(o=>Math.max(4,o));this.a=[new Je(...r,s),new Je(...r,s)],this.b=[new Je(...a,s),new Je(...a,s)],this.out.uniforms.asp.value=t/e}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}render(t,e,n){let s=this.r,r=this.out.uniforms;if(s.setRenderTarget(this.rt),s.clear(),s.render(t,e),this.quality>0){let a=this.down.uniforms,o=this.blur.uniforms,l=this.a,c=this.b;a.t.value=this.rt.texture,a.px.value.set(1/this.rt.width,1/this.rt.height),a.th.value=.95,this.pass(this.down,l[0]);let h=f=>{o.t.value=f[0].texture,o.d.value.set(1/f[0].width,0),this.pass(this.blur,f[1]),o.t.value=f[1].texture,o.d.value.set(0,1/f[0].height),this.pass(this.blur,f[0])};h(l),a.t.value=l[0].texture,a.px.value.set(1/l[0].width,1/l[0].height),a.th.value=0,this.pass(this.down,c[0]),h(c),h(c),r.b1.value=l[0].texture,r.b2.value=c[0].texture,r.bl.value=1}else r.bl.value=0;r.t.value=this.rt.texture,n&&(s.setRenderTarget(null),s.setViewport(...n),s.setScissor(...n),s.setScissorTest(!0)),this.pass(this.out,null),n&&s.setScissorTest(!1)}dispose(){for(let t of[this.rt,...this.a||[],...this.b||[]])t&&t.dispose()}};var Bc=(i,t,e)=>Math.max(t,Math.min(e,i)),je=window.PerigeeNative,$_=["a","b","x","y","lb","rb","menu","view","up","down","left","right","back"],zc=class{constructor(t){this.set=t,this.tilt=0,this.rawTilt=0,this.hasTilt=!1,this.pad=null,this.mode="tilt",this.held={},this.hit={},this.ax={lx:0,ly:0,rx:0,lt:0,rt:0},this.keys={},this.keyHit={},this.touch={l:!1,r:!1,s:0},this.touchHit={},this.menuHeld={},this.prev={},addEventListener("keydown",e=>{e.target.tagName!=="INPUT"&&(this.keys[e.code]||(this.keyHit[e.code]=1),this.keys[e.code]=1,/Arrow|Space/.test(e.code)&&e.preventDefault(),e.repeat||(this.mode="keys"))}),addEventListener("keyup",e=>{this.keys[e.code]=0}),je||addEventListener("deviceorientation",e=>{if(e.beta===null)return;let n=e.beta*Math.PI/180,s=e.gamma*Math.PI/180,r=screen.orientation&&screen.orientation.angle||0,a=-Math.cos(n)*Math.sin(s),o=Math.sin(n);this.hasTilt=!0,this.rawTilt=Math.asin(Bc(r===90?o:r===270?-o:-a,-1,1))})}ask(){try{!je&&window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission&&DeviceOrientationEvent.requestPermission().catch(()=>{})}catch{}}calibrate(){this.set.zero=Bc(this.rawTilt,-.6,.6)}poll(t){let e={},n={lx:0,ly:0,rx:0,lt:0,rt:0},s=null,r={};if(je){let f=je.poll().split("|");this.rawTilt=+f[0],this.hasTilt=f[1]==="1",n={lx:+f[2],ly:+f[3],rx:+f[4],lt:+f[5],rt:+f[6]};let u=+f[7],p=+f[8];$_.forEach((g,v)=>{u>>v&1&&(e[g]=1),p>>v&1&&(r[g]=1)}),s=f.slice(9).join("|")||null}else if(navigator.getGamepads){let f=null;try{f=[...navigator.getGamepads()].find(u=>u&&u.connected&&u.buttons.length>9)}catch{}if(f){let u=p=>f.buttons[p]?f.buttons[p].value||+f.buttons[p].pressed:0;s=f.id,n={lx:f.axes[0]||0,ly:f.axes[1]||0,rx:f.axes[2]||0,lt:u(6),rt:u(7)},[["a",0],["b",1],["x",2],["y",3],["lb",4],["rb",5],["view",8],["menu",9],["up",12],["down",13],["left",14],["right",15]].forEach(([p,g])=>{u(g)>.5&&(e[p]=1)});for(let p in e)this.prev[p]||(r[p]=1)}}this.prev=e,this.pad=s;let a=f=>Math.abs(f)<.12?0:(f-Math.sign(f)*.12)/.88;for(let f of["lx","ly","rx"])n[f]=a(n[f]);(Object.keys(e).some(f=>f!=="back")||Math.abs(n.lx)>.25||Math.abs(n.ly)>.25||n.rt>.3||n.lt>.3)&&(this.mode="pad");let o=this.keys,l=this.keyHit;(l.Enter||l.Space)&&(r.a=1),l.Escape&&(r.b=1,r.menu=1),(l.KeyX||l.Space)&&(r.x=1),l.KeyC&&(r.y=1),l.KeyB&&(r.b=1),l.KeyP&&(r.menu=1);for(let[f,u]of[["up","ArrowUp"],["down","ArrowDown"],["left","ArrowLeft"],["right","ArrowRight"]])l[u]&&(r[f]=1),o[u]&&(e[f]=1);this.keyHit={},Object.assign(r,this.touchHit),this.touchHit={};let c={up:n.ly<-.55,down:n.ly>.55,left:n.lx<-.55,right:n.lx>.55};this.nav={};for(let f in c){let u=c[f]||e[f],p=this.menuHeld[f]||0;(r[f]||u&&!p)&&(this.nav[f]=1);let g=u?p+t:0;u&&g>.42&&Math.floor(g/.13)>Math.floor(p/.13)&&(this.nav[f]=1),this.menuHeld[f]=g}this.held=e,this.hit=r,this.ax=n;let h=this.rawTilt-(this.set.zero||0);this.tilt+=(h-this.tilt)*(1-Math.exp(-t*22))}drive(){let t=this.keys,e=this.set,n=this.mode==="pad",s=this.mode==="keys",r={thrust:0,steer:0,abL:0,abR:0};if(n){let a=this.ax.lx+(this.held.right?1:0)-(this.held.left?1:0);a=Bc(a,-1,1),r.steer=Math.sign(a)*Math.abs(a)**1.5,r.thrust=Math.max(this.ax.rt,this.held.a?1:0),e.auto&&(r.thrust=1),r.abL=this.held.lb?1:0,r.abR=this.held.rb?1:0,this.ax.lt>.1&&(r.abL=Math.max(r.abL,this.ax.lt),r.abR=Math.max(r.abR,this.ax.lt),r.thrust*=1-this.ax.lt*.8)}else if(s)r.steer=(t.ArrowRight||t.KeyD?1:0)-(t.ArrowLeft||t.KeyA?1:0),r.thrust=t.ArrowUp||t.KeyW?1:0,r.abL=t.KeyQ?1:0,r.abR=t.KeyE?1:0;else{let a=[.62,.46,.33,.24][e.sens]||.4,o=this.tilt,l=.022,c=Math.abs(o)<l?0:(o-Math.sign(o)*l)/a;c=Bc(c,-1,1);let h=this.touch,f=h.l&&h.r;r.thrust=f?.1:1,e.steer===1?(r.steer=f?0:(h.r?1:0)-(h.l?1:0),r.abL=r.abR=f?1:0):(r.steer=Math.sign(c)*Math.abs(c)**1.25,r.abL=h.l?1:0,r.abR=h.r?1:0)}return r}buzz(t,e=1){if(this.set.buzz)try{je?je.buzz(t,Math.round(e*100),this.mode==="pad"):this.mode!=="pad"&&navigator.vibrate&&navigator.vibrate(t)}catch{}}lock(t){try{je&&je.lockRotation(t)}catch{}}share(t){try{if(je)return je.share(t),!0;if(navigator.share)return navigator.share({text:t}).catch(()=>{}),!0}catch{}return!1}open(t){try{je?je.open(t):window.open(t,"_blank")}catch{}}fromStore(){try{return!!(je&&je.fromStore&&je.fromStore())}catch{return!1}}link(){try{return je&&je.link?je.link():""}catch{return""}}quit(){try{je&&je.quit()}catch{}}},Wi=!!je;var Y_={rust:{bpm:172,root:41,chords:[[0,3,7,10],[-4,0,3,7],[-2,2,5,9],[-5,-1,2,7]],arp:[0,7,12,15,7,12,19,12],kick:[0,10],snare:[4,12],ghost:[7,15],bass:[[0,3],[6,2],[10,4]],lead:[[0,19,6],[6,17,4],[10,15,6],[16,14,8],[26,10,5]],bright:1},cinder:{bpm:142,root:40,chords:[[0,7,12,15],[1,8,13,17],[0,7,12,15],[-2,5,10,13]],arp:[0,0,12,0,1,0,13,7],kick:[0,4,8,12],snare:[4,12],ghost:[14],bass:[[2,2],[3,1],[6,2],[10,2],[11,1],[14,2]],lead:[[0,12,3],[4,13,3],[8,12,6],[16,19,4],[22,17,8]],bright:.7},glass:{bpm:174,root:38,chords:[[0,7,10,14],[3,7,10,17],[-4,3,7,12],[-2,5,9,12]],arp:[0,14,10,7,14,19,10,22],kick:[0,10],snare:[4,12],ghost:[9],bass:[[0,6],[8,2],[10,5]],lead:[[0,26,10],[12,24,4],[16,22,8],[24,19,8]],bright:1.2},menu:{bpm:112,root:41,chords:[[0,7,10,15],[-4,3,7,12],[-2,5,10,14],[0,5,10,12]],arp:[0,7,12,19,15,12,7,10],kick:[0,7,10],snare:[8],ghost:[],bass:[[0,6],[10,4]],lead:[[0,22,12],[16,19,12]],bright:.6,soft:1}},Qr=i=>440*2**((i-69)/12);async function Z_(i,t=32e3){let e=i.soft?8:24,n=60/i.bpm/4,s=n*16,r=e*s,a=2.5,o=new OfflineAudioContext(2,Math.ceil((r+a)*t),t),l=o.createDynamicsCompressor();l.threshold.value=-14,l.ratio.value=4,l.connect(o.destination);let c=o.createGain();c.gain.value=i.soft?.45:.95,c.connect(l);let h=o.createGain();h.connect(l);let f=o.createDelay(1),u=o.createGain(),p=o.createGain();f.delayTime.value=n*3,u.gain.value=.42,p.gain.value=.5,f.connect(u),u.connect(f),f.connect(p),p.connect(h);let g=o.createBuffer(1,t,t),v=g.getChannelData(0);for(let y=0;y<t;y++)v[y]=Math.random()*2-1;let m=(y,b,R,L,N)=>{let O=o.createGain();return O.gain.setValueAtTime(1e-4,y),O.gain.linearRampToValueAtTime(R,y+b),O.gain.exponentialRampToValueAtTime(8e-4,y+b+L),O.connect(N),O},x=(y,b,R,L,N,O=0)=>{let V=o.createOscillator();return V.type=y,V.frequency.setValueAtTime(b,R),V.detune.value=O,V.connect(N),V.start(R),V.stop(R+L+.05),V},w=(y,b,R,L,N,O)=>{let V=o.createBufferSource();V.buffer=g,V.loop=!0;let H=o.createBiquadFilter();H.type=R,H.frequency.value=L,H.Q.value=N,V.connect(H),H.connect(O),V.start(y,Math.random()*.7),V.stop(y+b+.05)},P=y=>{x("sine",165,y,.32,m(y,.002,1,.3,c)).frequency.exponentialRampToValueAtTime(44,y+.09),w(y,.02,"highpass",2500,.5,m(y,.001,.25,.02,c)),h.gain.setValueAtTime(.38,y),h.gain.linearRampToValueAtTime(1,y+n*2.6)},E=(y,b)=>{w(y,.2,"bandpass",2100,.6,m(y,.001,.85*b,.16,c)),x("triangle",205,y,.12,m(y,.001,.5*b,.1,c)).frequency.exponentialRampToValueAtTime(150,y+.08)},M=(y,b,R)=>w(y,R,"highpass",8200,.8,m(y,.001,.2*b,R,c));for(let y=0;y<e;y++){let b=y*s,R=Math.floor(y/4)%6,L=!i.soft&&R===3,N=R>=4||i.soft,O=i.chords[(i.soft?y>>1:y)%4],V=y%8===7;if(!L||y%4===3)for(let H of i.kick)P(b+H*n);if(!L){for(let H of i.snare)E(b+H*n,1);for(let H of i.ghost)E(b+H*n,.28)}if(V)for(let H=10;H<16;H++)E(b+H*n,.25+(H-10)*.12);if(!i.soft)for(let H=0;H<16;H++)(!L||H%4===2)&&M(b+H*n,H%4===2?1:.42,H%4===2?.11:.035);if(!L)for(let[H,U]of i.bass){let K=b+H*n,G=U*n,Q=Qr(i.root-12+O[0]),ut=o.createBiquadFilter();ut.type="lowpass",ut.Q.value=i.soft?2:7;let yt=(i.soft?300:480+900*((y*7+H)%5)/5)*i.bright;ut.frequency.setValueAtTime(yt*1.8,K),ut.frequency.exponentialRampToValueAtTime(Math.max(90,yt*.32),K+G);let Pt=o.createGain();Pt.gain.setValueAtTime(0,K),Pt.gain.linearRampToValueAtTime(.3,K+.008),Pt.gain.setValueAtTime(.3,K+G*.8),Pt.gain.linearRampToValueAtTime(0,K+G),ut.connect(Pt),Pt.connect(h),x("sawtooth",Q,K,G,ut,-14),x("sawtooth",Q,K,G,ut,13),x("square",Q/2,K,G,ut)}if(R>=1||i.soft)for(let H=0;H<16;H++){if(i.soft&&H%2)continue;let U=b+H*n,K=i.root+24+O[0]+i.arp[(H+y%2*3)%8],G=o.createBiquadFilter();G.type="lowpass",G.Q.value=5;let Q=(L?700+y%4*700:1700)*i.bright;G.frequency.setValueAtTime(Q*2,U),G.frequency.exponentialRampToValueAtTime(Q*.4,U+.13);let ut=o.createStereoPanner();ut.pan.value=H%2?.45:-.45;let yt=m(U,.004,.085,.16,ut);ut.connect(h),ut.connect(f),G.connect(yt),x("sawtooth",Qr(K),U,.18,G),x("square",Qr(K),U,.18,G,9)}if(L||N||R===2){let H=o.createBiquadFilter();H.type="lowpass",H.frequency.setValueAtTime(500*i.bright,b),H.frequency.linearRampToValueAtTime(1500*i.bright,b+s);let U=o.createGain();U.gain.setValueAtTime(0,b),U.gain.linearRampToValueAtTime(.05,b+.12),U.gain.setValueAtTime(.05,b+s*.9),U.gain.linearRampToValueAtTime(0,b+s*1.08),H.connect(U),U.connect(h);for(let K of O)for(let G of[-11,10])x("sawtooth",Qr(i.root+12+K),b,s*1.08,H,G)}if((N||L)&&y%2===0)for(let[H,U,K]of i.lead){let G=b+H*n,Q=o.createBiquadFilter();Q.type="lowpass",Q.frequency.value=2600*i.bright;let ut=m(G,.02,.095,K*n*1.2,h);ut.connect(f),Q.connect(ut),x("sawtooth",Qr(i.root+12+U),G,K*n*1.2,Q,-7),x("sawtooth",Qr(i.root+12+U),G,K*n*1.2,Q,7)}}let T=await o.startRendering(),d=Math.round(r*t),_=new AudioBuffer({numberOfChannels:2,length:d,sampleRate:t});for(let y=0;y<2;y++){let b=T.getChannelData(y),R=_.getChannelData(y);R.set(b.subarray(0,d));for(let L=d;L<b.length;L++)R[L-d]+=b[L]}return _}var Hc=class{constructor(t){this.vol=t,this.cache={}}start(){if(this.c){this.c.state==="suspended"&&!this.held&&this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t({latencyHint:"interactive"});this.master=e.createDynamicsCompressor(),this.master.threshold.value=-10,this.master.ratio.value=6,this.master.connect(e.destination),this.mus=e.createGain(),this.fx=e.createGain(),this.mus.connect(this.master),this.fx.connect(this.master),this.voice=e.createGain(),this.voice.gain.value=1.2,this.voice.connect(this.master),this.setVol(this.vol);let n=this.nb=e.createBuffer(1,e.sampleRate*2,e.sampleRate),s=n.getChannelData(0);for(let l=0;l<s.length;l++)s[l]=Math.random()*2-1;let r=this.eng={g:e.createGain(),lp:e.createBiquadFilter(),o:[],wind:e.createGain(),wf:e.createBiquadFilter(),sc:e.createGain()};r.g.gain.value=0,r.lp.type="lowpass",r.lp.Q.value=3,r.lp.connect(r.g),r.g.connect(this.fx);for(let[l,c,h]of[["sawtooth",1,.3],["sawtooth",1.507,.2],["triangle",3.01,.22],["sine",.5,.5]]){let f=e.createOscillator(),u=e.createGain();f.type=l,u.gain.value=h,f.connect(u),u.connect(r.lp),f.start(),r.o.push([f,c])}let a=l=>{let c=e.createBufferSource();c.buffer=n,c.loop=!0,c.connect(l),c.start()};r.wind.gain.value=0,r.wf.type="bandpass",r.wf.Q.value=.7,r.wf.connect(r.wind),r.wind.connect(this.fx),a(r.wf);let o=e.createBiquadFilter();o.type="bandpass",o.frequency.value=3100,o.Q.value=1.4,o.connect(r.sc),r.sc.gain.value=0,r.sc.connect(this.fx),a(o),this.want&&this.play(this.want)}setVol(t){this.vol=t,this.c&&(this.mus.gain.value=t.music/10*.6*(this.low?.5:1),this.fx.gain.value=t.fx/10*.8)}duck(t){this.low=t,this.setVol(this.vol)}hold(t){this.held=t,this.c&&(t?this.c.suspend():this.c.resume())}async play(t){if(this.want=t,!this.c)return;if(!this.cache[t]){if(t!=="menu")for(let r in this.cache)r!=="menu"&&delete this.cache[r];this.cache[t]=Z_(Y_[t]).catch(()=>null)}let e=await this.cache[t];if(this.want!==t||!e||this.now===t)return;this.stopMusic(),this.now=t;let n=this.src=this.c.createBufferSource(),s=this.sg=this.c.createGain();n.buffer=e,n.loop=!0,n.connect(s),s.connect(this.mus),s.gain.setValueAtTime(0,this.c.currentTime),s.gain.linearRampToValueAtTime(1,this.c.currentTime+.4),n.start()}stopMusic(){if(this.src){let t=this.c.currentTime;this.sg.gain.cancelScheduledValues(t),this.sg.gain.setTargetAtTime(0,t,.15),this.src.stop(t+.8),this.src=null,this.now=null}}engine(t,e,n,s,r){if(!this.c)return;let a=this.eng,o=this.c.currentTime,l=.06,c=46+e*105+(s?34:0);for(let[h,f]of a.o)h.frequency.setTargetAtTime(c*f,o,l);a.lp.frequency.setTargetAtTime(260+e*1500+n*700+(s?1800:0),o,l),a.g.gain.setTargetAtTime(t?.12+n*.1+(s?.06:0):0,o,l),a.wf.frequency.setTargetAtTime(300+e*1500,o,l),a.wind.gain.setTargetAtTime(t?e*e*.24:0,o,l),a.sc.gain.setTargetAtTime(t?r*.2:0,o,.02)}n(t,e,n,s,r,a=0,o=.8,l=0){let c=this.c,h=c.currentTime+l,f=c.createBufferSource(),u=c.createBiquadFilter(),p=c.createGain(),g=c.createStereoPanner();f.buffer=this.nb,u.type=e,u.Q.value=o,u.frequency.setValueAtTime(n,h),u.frequency.exponentialRampToValueAtTime(s,h+t),p.gain.setValueAtTime(r,h),p.gain.exponentialRampToValueAtTime(.001,h+t),g.pan.value=a,f.connect(u),u.connect(p),p.connect(g),g.connect(this.fx),f.start(h,Math.random()),f.stop(h+t)}o(t,e,n,s,r,a=0,o=0){let l=this.c,c=l.currentTime+a,h=l.createOscillator(),f=l.createGain(),u=l.createStereoPanner();h.type=e,h.frequency.setValueAtTime(n,c),h.frequency.exponentialRampToValueAtTime(s,c+t),f.gain.setValueAtTime(1e-4,c),f.gain.linearRampToValueAtTime(r,c+.006),f.gain.exponentialRampToValueAtTime(.001,c+t),u.pan.value=o,h.connect(f),f.connect(u),u.connect(this.fx),h.start(c),h.stop(c+t+.02)}sfx(t,e=1,n=0){if(!this.c||this.c.state!=="running"||e<.03)return;let s={move:()=>this.o(.05,"square",620,560,.08),ok:()=>{this.o(.07,"square",520,520,.1),this.o(.14,"square",1040,1040,.1,.06)},back:()=>this.o(.1,"square",420,300,.09),count:()=>this.o(.22,"square",440,440,.22),go:()=>{this.o(.6,"square",880,880,.24),this.o(.6,"sawtooth",440,440,.16)},boost:()=>{this.n(.7,"bandpass",500,5200,.6*e,n),this.o(.5,"sawtooth",110,520,.2*e,0,n)},pickup:()=>{for(let r=0;r<3;r++)this.o(.1,"triangle",660*1.26**r,660*1.26**r,.24,r*.05)},absorb:()=>this.o(.4,"triangle",380,1200,.25),wall:()=>{this.n(.28,"lowpass",1700,120,1*e,n),this.o(.18,"sine",130,48,.7*e,0,n)},bump:()=>{this.n(.14,"bandpass",900,300,.7*e,n),this.o(.12,"sine",170,70,.4*e,0,n)},slam:()=>{this.n(.22,"lowpass",2600,200,.9*e,n),this.o(.22,"square",190,60,.35*e,0,n)},takedown:()=>{this.o(.5,"sawtooth",220,880,.2),this.o(.7,"square",330,660,.14,.12),this.o(.9,"sine",110,40,.8)},land:()=>{this.o(.25,"sine",100,38,.6*e),this.n(.2,"lowpass",700,120,.35*e)},lance:()=>{this.n(.9,"bandpass",3200,500,.6*e,n,2),this.o(.5,"sawtooth",900,120,.2*e,0,n)},mines:()=>{for(let r=0;r<3;r++)this.o(.09,"square",240,150,.2*e,r*.08,n)},shield:()=>{this.o(.7,"sine",300,900,.3*e),this.o(.7,"sine",303,910,.3*e)},wave:()=>{this.o(1.4,"sine",90,28,.9*e,0,n),this.n(1.2,"lowpass",900,90,.8*e,n)},turbo:()=>{this.n(1.4,"bandpass",300,6200,.8*e,n),this.o(1.1,"sawtooth",80,640,.24*e,0,n)},hit:()=>{this.n(.7,"lowpass",3800,90,1.1*e,n),this.o(.5,"sine",120,32,.9*e,0,n)},wreck:()=>{this.n(1.6,"lowpass",4600,60,1.3*e,n),this.o(1.1,"sine",95,24,1*e,0,n)},lap:()=>{this.o(.12,"square",784,784,.16),this.o(.3,"square",1175,1175,.16,.1)},finish:()=>{[0,4,7,12].forEach((r,a)=>this.o(.5,"square",523*2**(r/12),523*2**(r/12),.15,a*.11))},warn:()=>{this.o(.09,"square",980,980,.12),this.o(.09,"square",980,980,.12,.14)},by:()=>this.n(.5,"bandpass",1900,500,.4*e,n,1.5)}[t];s&&s()}};Gc();var Xp=(i,t,e)=>Math.max(t,Math.min(e,i)),Wc=class{constructor(t,e,n){this.net=t,this.sound=e,this.note=n,this.on=!1,this.mic=!0,this.peers=new Map,this.muted=new Set,this.servers=null,this.early=[]}async start(){if(!(this.on||this.busy)){this.busy=!0;try{if(!navigator.mediaDevices||!window.RTCPeerConnection)throw new Error("none");if(this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:1}}),!this.net.live){this.stream.getTracks().forEach(t=>t.stop());return}this.track=this.stream.getAudioTracks()[0],this.mic=!0,this.on=!0,this.sound.start(),this.sound.duck(!0),this.net.send({t:"voice",on:1})}catch(t){this.note(t.name==="NotAllowedError"?"Voice needs the microphone. Allow it for Perigee in your phone\u2019s settings.":t.message==="none"?"Voice chat isn\u2019t supported on this phone.":"Could not open the microphone.")}finally{this.busy=!1}}}stop(){if(this.on){this.on=!1,this.net.send({t:"voice",on:0});for(let t of[...this.peers.keys()])this.drop(t);this.stream&&this.stream.getTracks().forEach(t=>t.stop()),this.stream=this.track=null,this.servers=null,this.early=[],this.sound.duck(!1)}}setMic(t){this.mic=t,this.apply()}hush(t){this.asleep=t,this.apply()}apply(){this.track&&(this.track.enabled=this.mic&&!this.asleep)}sync(t,e){if(!this.on||!this.servers)return;let n=this.net.id,s=new Set(t.filter(r=>r.voice&&r.id!==n&&!e(r.u)).map(r=>r.id));for(let r of[...this.peers.keys()])s.has(r)||this.drop(r);for(let r of s)!this.peers.has(r)&&n<r&&this.peer(r,!0);this.want=s;for(let r of this.early.splice(0))this.signal(r)}peer(t,e){let n=new RTCPeerConnection({iceServers:this.servers}),s={pc:n,near:!0,level:0,queue:[]};return this.peers.set(t,s),s.sender=n.addTrack(this.track,this.stream),n.onicecandidate=r=>{r.candidate&&this.net.send({t:"rtc",to:t,d:{c:r.candidate.toJSON()}})},n.ontrack=r=>this.hear(s,r.streams[0]||new MediaStream([r.track])),n.onconnectionstatechange=()=>{if(this.peers.get(t)===s){if(n.connectionState==="connected"){s.ok=!0;try{let r=s.sender.getParameters();r.encodings&&r.encodings[0]&&(r.encodings[0].maxBitrate=24e3,s.sender.setParameters(r).catch(()=>{}))}catch{}}n.connectionState==="failed"&&(s.ok=!1,this.net.id<t?(this.drop(t),setTimeout(()=>{this.on&&this.want&&this.want.has(t)&&!this.peers.has(t)&&this.peer(t,!0)},3e3)):this.drop(t))}},e&&n.createOffer().then(r=>n.setLocalDescription(r)).then(()=>this.net.send({t:"rtc",to:t,d:{s:n.localDescription}})).catch(()=>this.drop(t)),s}async signal(t){if(!this.on)return;if(!this.servers||!this.want){this.early.length<60&&this.early.push(t);return}if(!this.want.has(t.f))return;let e=t.d||{},n=this.peers.get(t.f);try{if(e.s&&e.s.type==="offer")n&&this.drop(t.f),n=this.peer(t.f,!1),await n.pc.setRemoteDescription(e.s),await n.pc.setLocalDescription(await n.pc.createAnswer()),this.net.send({t:"rtc",to:t.f,d:{s:n.pc.localDescription}});else if(e.s&&n)await n.pc.setRemoteDescription(e.s);else if(e.c&&n){if(!n.pc.remoteDescription){n.queue.push(e.c);return}await n.pc.addIceCandidate(e.c)}if(n&&n.pc.remoteDescription)for(let s of n.queue.splice(0))await n.pc.addIceCandidate(s)}catch{}}hear(t,e){let n=this.sound.c;t.el=new Audio,t.el.srcObject=e,t.el.muted=!0,t.el.play().catch(()=>{}),n&&(t.src=n.createMediaStreamSource(e),t.gain=n.createGain(),t.gain.gain.value=0,t.pan=n.createStereoPanner(),t.an=n.createAnalyser(),t.an.fftSize=256,t.buf=new Uint8Array(128),t.src.connect(t.an),t.src.connect(t.gain),t.gain.connect(t.pan),t.pan.connect(this.sound.voice))}drop(t){let e=this.peers.get(t);if(e){this.peers.delete(t),e.pc.onconnectionstatechange=null;try{e.pc.close()}catch{}e.src&&(e.src.disconnect(),e.gain.disconnect(),e.pan.disconnect()),e.el&&(e.el.srcObject=null)}}update(t){if(!this.on)return;let e=this.sound.c?this.sound.c.currentTime:0;for(let[n,s]of this.peers){let r=t(n),a=r?r.d:0,o=s.near?a<320:a<260;if(o!==s.near&&(s.near=o,s.sender.replaceTrack(o?this.track:null).catch(()=>{})),s.gain){let l=this.muted.has(n)?0:r?Xp(1-(a-25)/200,0,1)**1.4:1;s.gain.gain.setTargetAtTime(l*1.5,e,.08),s.pan.pan.setTargetAtTime(r?Xp(r.x/16,-.85,.85):0,e,.08),s.an.getByteTimeDomainData(s.buf);let c=0;for(let h of s.buf)c=Math.max(c,Math.abs(h-128));s.level=Math.max(c/128,s.level*.8)}}}talking(t){let e=this.peers.get(t);return!!e&&e.level>.06&&!this.muted.has(t)}};Gc();Lc();var Os=(i,t,e,n)=>(i=+i,Number.isFinite(i)?Math.min(e,Math.max(t,i)):n),J_=["rust","cinder","glass"];function qp(i){if(!i||!Array.isArray(i.points)||i.points.length<6||i.points.length>60)return null;let t={theme:J_.includes(i.theme)?i.theme:"rust",laps:Math.round(Os(i.laps,1,6,3)),wall:Os(i.wall,.5,1.6,1),rocks:Os(i.rocks,0,2,1),arches:i.arches!==!1,pit:[-250,-104]};return t.points=i.points.map(e=>{let n={x:Math.round(Os(e.x,-4e3,4e3,0)),z:Math.round(Os(e.z,-4e3,4e3,0)),y:Math.round(Os(e.y,-200,300,0)),w:Math.round(Os(e.w,10,18,14))};return e.tun&&(n.tun=1),e.cut&&(n.cut=1,e.ctun&&(n.ctun=1),n.cel=Math.round(Os(e.cel,-8,10,6))),n}),t}no();var Fn={get(i,t){try{let e=JSON.parse(localStorage.getItem("perigee."+i));return e===null?t:e}catch{return t}},set(i,t){try{t===null?localStorage.removeItem("perigee."+i):localStorage.setItem("perigee."+i,JSON.stringify(t))}catch{}}},K_=()=>{let i=crypto.getRandomValues(new Uint8Array(16));return Array.from(i,t=>t.toString(16).padStart(2,"0")).join("")},Xc=class{constructor(t,e){this.native=t,this.changed=e,this.me=Fn.get("me",null),this.tok=t?Fn.get("tok",""):""}async call(t,e){let n={};this.tok&&(n.Authorization="Bearer "+this.tok),e&&(n["Content-Type"]="application/json",this.native&&(e={...e,app:1}));let s=new AbortController,r=setTimeout(()=>s.abort(),12e3),a,o={};try{a=await fetch(fn+"/api/"+t,{method:e?"POST":"GET",headers:n,body:e&&JSON.stringify(e),signal:s.signal,cache:"no-store"});try{o=await a.json()}catch{}}catch{let c=new Error("Can\u2019t reach the server. Check your connection.");throw c.off=!0,c}finally{clearTimeout(r)}if(!a.ok){let l=new Error(o.error||"Something went wrong. Try again.");throw l.status=a.status,a.status>=500&&(l.off=!0),l}return o}set(t){this.me=t||null,Fn.set("me",this.me),t||(this.tok="",Fn.set("tok",null)),this.changed()}took(t){return t.token&&(this.tok=t.token,Fn.set("tok",t.token)),this.set(t.user),t}async version(){return(await fetch(fn+"/version.json",{cache:"no-store"})).json()}async sync(){if(!(this.native&&!this.tok))try{let{user:t}=await this.call("me");(t||this.me)&&this.set(t),t&&await this.flush()}catch{}}async out(){try{await this.call("logout",{})}catch{}Fn.set("queue",null),this.set(null)}get ship(){return this.me&&ku(this.me.ship)?this.me.ship:""}get pilot(){return this.me&&this.me.pilot||""}push(t){this.me&&(Object.assign(this.me,t),this.want={...this.want,...t},clearTimeout(this.pt),this.pt=setTimeout(async()=>{let e=this.want;this.want=null;try{this.set((await this.call("me",e)).user)}catch{}},1400))}async result(t){if(!this.me)return null;let e=Fn.get("queue",[]);return e.push({...t,id:K_(),at:Date.now(),who:this.me.username}),Fn.set("queue",e.slice(-40)),this.flush()}async flush(){let t=Fn.get("queue",[]),e=this.me?t.filter(n=>n.who===this.me.username):[];if(!e.length||this.busy)return null;this.busy=!0;try{let n=await this.call("results",{list:e.map(({who:r,...a})=>a)}),s=new Set(e.map(r=>r.id));return Fn.set("queue",Fn.get("queue",[]).filter(r=>!s.has(r.id))),this.me&&(this.me.stats.xp=n.xp),n}catch(n){return n.off||Fn.set("queue",t.filter(s=>!e.includes(s))),null}finally{this.busy=!1}}},j_={rust:"Red desert world",cinder:"Volcanic moon",glass:"Frozen moon"},$p=i=>{let t=qp(i);return t&&/^(t\d+-\d+|draft)$/.test(i.id)?{...t,id:i.id,name:String(i.name||"Track").slice(0,22),place:`${j_[t.theme]}, built by ${String(i.by||"you").slice(0,14)}`,custom:1,len:i.len}:null},gn={list:[...Ls],extra:{},use(i){this.list=[...Ls,...i.map($p).filter(Boolean)]},load(){this.use(Fn.get("tracks",[]))},async refresh(){let i=new AbortController,t=setTimeout(()=>i.abort(),9e3);try{let e=await fetch(fn+"/api/tracks",{signal:i.signal});if(!e.ok)return;let{tracks:n}=await e.json();Array.isArray(n)&&(Fn.set("tracks",n),this.use(n))}catch{}finally{clearTimeout(t)}},add(i){let t=$p(i);return t&&(this.extra[t.id]=t),t},find(i){return this.list.find(t=>t.id===i)||this.extra[i]||null},step(i,t){let e=this.extra.draft&&i==="draft"?[this.extra.draft,...this.list]:this.list,n=Math.max(0,e.findIndex(s=>s.id===i));return e[(n+t+e.length)%e.length].id},draft(){let i=Fn.get("draft",null);return i?this.add({...i,id:"draft",by:"you"}):null}};no();var Lt=i=>document.querySelector(i),Ji=Z,ze=(i,t,e)=>Math.max(t,Math.min(e,i)),xn=i=>{if(!i||!isFinite(i))return"\u2013";let t=Math.round(i*100);return Math.floor(t/6e3)+":"+String(Math.floor(t/100)%60).padStart(2,"0")+"."+String(t%100).padStart(2,"0")},nm=["Comet","Falcon","Rocket","Drifter","Nova","Badger","Vapour","Lynx","Meteor","Kestrel","Bandit","Orbit","Tempest","Jackal","Pulsar","Osprey","Maverick","Quasar","Viper","Zephyr"];function vm(){return nm[Math.floor(Math.random()*nm.length)]+" "+(10+Math.floor(Math.random()*90))}var ds={get(i,t){try{let e=JSON.parse(localStorage.getItem("perigee."+i));return e===null?t:e}catch{return t}},set(i,t){try{localStorage.setItem("perigee."+i,JSON.stringify(t))}catch{}}},it=Object.assign({track:"",cls:0,team:0,mode:0,sens:1,steer:0,zero:0,assist:1,auto:!1,view:0,music:7,fx:8,buzz:!0,gfx:1,name:vm(),title:"",pub:1,replay:!0,terms:0,uid:"",blocked:[]},ds.get("set",{})),ii=()=>ds.set("set",{...it,track:it.track==="draft"?"rust":it.track});gn.load();gn.find(it.track)||(it.track=(Ls[it.circuit]||Ls[0]).id);delete it.circuit;var nh=()=>gn.find(it.track)||Ls[0],Ie=new Xc(Wi,()=>Cy()),_m=()=>Ie.ship?[...Gn,ar(Ie.ship)]:Gn,hf=()=>_m()[it.team]||Gn[it.team=0],ah=()=>({name:it.name,team:it.team<4?it.team:0,ship:it.team===4?Ie.ship:"",pilot:Ie.pilot});it.uid||(it.uid=Array.from(crypto.getRandomValues(new Uint8Array(16)),i=>i.toString(16).padStart(2,"0")).join(""),ii());var $i=null,im=!1,qu=0;async function ym(){if(!(!Wi||It.fromStore()||Date.now()-qu<18e5)){qu=Date.now();try{let i=await Ie.version();i&&i.code>7&&($i=i,ve==="home"&&Mt("home"))}catch{qu=0}}}var mr=i=>!!i&&it.blocked.includes(i),It=new zc(it),jt=new Hc(it),cy=Lt("#gl"),Zi=new Tc({canvas:cy,antialias:!1,powerPreference:"high-performance",alpha:!1,depth:!1});Zi.toneMapping=hi;var se=new In(60,2,.5,22e3),ln=new cr(Zi,it.gfx),ur=1,Vs=()=>{let i=innerWidth,t=innerHeight,e=it.gfx?1080:720,n=Math.min(devicePixelRatio||1,e/Math.min(i,t))*ur;Zi.setPixelRatio(n),Zi.setSize(i,t,!1),ln.size(Math.round(i*n),Math.round(t*n)),se.aspect=i/t,se.updateProjectionMatrix(),mt&&(mt.sky.stars.material.uniforms.px.value=Math.max(1,n*.8)),fr&&(fr.u.k.value=t*n*.9);for(let s of[dt,en])s&&s.dust&&(s.dust.u.k.value=t*n*.9)},mt=null,nt=null,dt=null,fr=null,en=null,Bn=!1,si=new Si,Jc=null;function ps(i){if(mt){for(let h in Jc)Jc[h].dispose();ra(),si.remove(mt.root),ro(mt.root),mt.sky.dispose()}let t=gn.find(i)||Ls[0],e=Rp[t.theme],n=new to(t),s=Cp(Zi,e,it.gfx),r=new rn,a=Dp(e,s,Jc,n);a.quality=it.gfx,r.add(s.group),new Ds(n,{trial:!0});let o=Np(n,e,a),l=Pp(n,e,s,a,o);r.add(o.group,l.group);let c=Gp(it.gfx?320:150,e.dust);r.add(c.mesh),si.add(r),si.background=s.background,si.fog=new wa(e.fog,e.fogD*.62),mt={id:i,def:t,th:e,track:n,sky:s,root:r,u:a,ter:o,sun:l.sunL,dust:c,lit:1,dustC:new Bt(e.dust)},document.documentElement.style.setProperty("--acc",e.accent),ln.out.uniforms.bg.value=e.bloom||1,py(),Vs()}var bm=i=>i.glowC||(i.glowC=new Bt(i.glow)),Kc=new Bt("#fff"),hy=new Bt("#ff3020"),On=new Bt("#ffb060");function mo(i){let t=new rn;fr=new Fc;let e=new Oc(it.gfx?190:90,fr.u.map.value),n=new Uc(40),s=new kc(i.length),r=i.map(c=>{let h=Hu(c.team,c.me?9:c.id+11,mt.sky.env);return h.matrixAutoUpdate=!1,t.add(h),h}),a=i.map(()=>{let c=Wp(mt.th.light);return c.visible=!1,c.matrixAutoUpdate=!1,t.add(c),c}),o=new ti(new Da(.75,0),new ws({color:"#25262b",roughness:.4,metalness:.6,envMap:mt.sky.env}),48);o.frustumCulled=!1;let l=new ti(new Ia(.28,2.4,8).rotateX(-Math.PI/2),new ws({color:"#f2efe8",roughness:.4,envMap:mt.sky.env}),16);return l.frustumCulled=!1,t.add(e.mesh,n.mesh,s.mesh,fr.mesh,o,l),si.add(t),Vs(),{g:t,dust:e,flames:n,trails:s,models:r,shields:a,rock:o,lance:l,sparks:fr,tacc:0}}function sm(i){i&&(si.remove(i.g),i.models.forEach(t=>{t.material.map.dispose(),t.material.dispose(),i.g.remove(t)}),i.sparks.u.map.value.dispose(),ro(i.g))}function ra(){dt&&(si.remove(dt.pads.group),ro(dt.pads.group),dt.ghost&&(si.remove(dt.ghost),dt.ghost.material.map.dispose(),dt.ghost.material.dispose()),sm(dt)),dt=null,nt=null,en&&sm(en),en=null}function Yi(){ra();let t={id:0,me:!0,team:hf(),teamIndex:it.team,dist:-14,x:0,h:Vn+.5,psi:0,roll:0,pitch:0,steer:0,thrust:.25,boostT:0,shieldT:0,wreckT:0,spin:0,vs:0,stun:0};en=mo([t]),en.ship=t}var Mm=()=>"best."+mt.def.id+"."+Rn[it.cls].id;function uf(i=null){ra(),Ze.clear();let t=!i&&it.mode===1;xo=!i&&!t&&mt.id==="draft"&&!qi,aa=!!i,Tm=i?i.at:0,nt=i?new Ds(mt.track,{cls:i.cls,laps:mt.def.laps,assist:[0,.45,.8][it.assist],roster:i.roster,pid:Dt.id,sim:Dt.room?Dt.room.sim:i.sim}):new Ds(mt.track,{cls:it.cls,team:it.team,ship:ah().ship,laps:t?3:xo?9999:mt.def.laps,trial:t,rivals:mt.id==="draft"?qi:7,assist:[0,.45,.8][it.assist]}),t&&(nt.me.item="turbo"),dt=mo(nt.ships),dt.pads=Vu(mt.track,nt,mt.th),si.add(dt.pads.group),dt.cam={x:nt.me.x,psi:0,h:0,d:9,fov:60,roll:0,shake:0,t:0},dt.hit=0,dt.wrecks=0,dt.best=mt.id==="draft"?0:ds.get(Mm(),0),dt.rec=[],dt.recT=0,dt.ending=0,t&&(dt.gd=mt.id==="draft"?null:ds.get("ghost."+mt.def.id+"."+Rn[it.cls].id,null),dt.gd&&(dt.ghost=Hu(ar(dt.gd.ship)||Gn[dt.gd.team]||Gn[0],0,mt.sky.env),Object.assign(dt.ghost.material,{transparent:!0,opacity:.32,depthWrite:!1}),dt.ghost.matrixAutoUpdate=!1,dt.ghost.visible=!1,si.add(dt.ghost))),document.body.classList.toggle("trial",t||xo),Lt("#hud").hidden=!1,Lt("#msg").className="",Lt("#big").textContent="",vn={},zn=!1,$n.n=0,i&&(nt.count=(i.at-Dt.now())/1e3),gy(),jt.play(mt.def.theme),It.lock(!0),Mt(null),Qu()}function Qu(){Lt("#hint").textContent=It.mode==="pad"?"RT thrust   LB and RB airbrakes   X use item   B absorb it":It.mode==="keys"?"Arrows steer and thrust   Q and E airbrakes   X use item":it.steer===1?"Hold the left or right side to steer. Hold both to brake.":"Tilt to steer. Hold a lower corner to airbrake into bends."}var Yn=new ee,ia=new ee,tf=new wn,re=new Ji,Pi=new Ji,We=new Ji,fs=new Ji,$u=new Ji,sa=new Ji,_n=new Ji,ef=new Dn;function nf(i,t,e){let n=mt.track.frame(i.dist);Pi.set(...n.r).normalize(),We.set(...n.u).normalize(),fs.set(...n.t).normalize(),mt.track.point(i.dist,i.x,i.h+Math.sin(e*2.1+i.id*2)*.06,re);let s=Math.cos(i.psi),r=Math.sin(i.psi);$u.copy(fs).multiplyScalar(s).addScaledVector(Pi,r),sa.copy($u).negate(),_n.copy($u).cross(We),Yn.makeBasis(_n,We,sa);let a=Math.atan((mt.track.floor(i.dist+3,i.x)-mt.track.floor(i.dist-3,i.x))/6);tf.setFromEuler(ef.set(i.pitch+a+(i.stun?Math.sin(i.spin*2.2)*.12*i.stun:0),0,-i.roll+(i.stun?Math.sin(i.spin*1.7)*.5*i.stun:0),"YXZ")),Yn.multiply(ia.makeRotationFromQuaternion(tf)),Yn.setPosition(re),i.wreckT&&Yn.multiply(ia.makeRotationFromEuler(ef.set(i.spin*.8,i.spin*.45,i.spin*1.25,"XYZ"))),t.matrix.copy(Yn),t.matrixWorldNeedsUpdate=!0}var ih=null,qc=i=>{if(!ih)return se.position.distanceTo(i);let t=1e9;for(let e of ih)t=Math.min(t,e.distanceTo(i));return t},uy=new Bt(.05,.045,.045),fy=new Bt,pi=new Ji,Vw=new Ji,Pe=new Ji;function jc(i,t,e,n){let s=i.sparks,r=nt?nt.cls.v:100;s.begin(n),i.flames.begin(e),i.tacc+=n;let a=i.tacc>.022;a&&(i.tacc=0);for(let o=0;o<8;o++){let l=t[o],c=mt.u.ships.value[o];if(!l||l.wreckT){if(c.set(-9999,0,0,0),!l)continue;let w=i.models[o];w.visible=!0,nf(l,w,e),c.set(mt.track.wrap(l.dist),l.x,Math.max(0,l.h-Vn),.5),mt.u.shipC.value[o].copy(On),n&&qc(re)<260&&(pi.copy(re),Pe.copy(fs).multiplyScalar(l.vs*.5).addScaledVector(We,5+Math.random()*7),Math.random()<n*40&&i.dust.puff(pi,Pe,uy,3.4+Math.random()*2,1.2,.6),Math.random()<n*60&&(Pe.x+=(Math.random()-.5)*22,Pe.y+=Math.random()*14,Pe.z+=(Math.random()-.5)*22,s.spark(pi,Pe,On,1,.6)),s.dot(re,On,.8+Math.random()*.8,6)),i.shields[o].visible=!1,i.trails.clear(o),i.trails.set(o,_n.set(0,-9e4,0),Pi,Kc,0,0);continue}let h=i.models[o];h.visible=!(l.me&&nt&&it.view===2&&!l.finish)&&!(l.inv>0&&!l.me&&Math.sin(e*40)>.4)&&!(l.me&&l.inv>0&&Math.sin(e*40)>.7),nf(l,h,e),Ze.on&&o!==Ze.plan.v&&qc(re)<(o===Ze.plan.by?4.5:9)&&(h.visible=!1),nt&&!Ze.on&&!ih&&!l.me&&l.dist<nt.me.dist&&qc(re)<7.5&&(h.visible=!1);let f=.25+.75*l.thrust,u=l.boostT>0?1:0,p=bm(l.team),g=l.vs/r;c.set(mt.track.wrap(l.dist),l.x,Math.max(0,l.h-Vn),f*.55+u*1.6),mt.u.shipC.value[o].copy(u?On:p);let v=qc(re),m=l.me&&nt&&it.view===2&&!l.finish;if(!m)for(let w of h.userData.eng){pi.set(w[0],w[1],w[2]).applyMatrix4(Yn);let P=(.7+2.6*f*(.3+g))*(1+u*1.4)*(.9+Math.random()*.2),E=w[3]*(1+u*.35);v<260&&(ia.makeTranslation(w[0],w[1],w[2]-.35).multiply(new ee().makeScale(E,E,P)),ia.premultiply(Yn),i.flames.add(ia,u?On:p,.6+f*.5+u*.5)),s.dot(pi,u?On:p,(.3+.55*f+u*.7)*(v>90?1.5:1),(w[3]*5+u)*(1+Math.min(v,300)*.006))}if(v<170&&g>.12&&l.h<3&&Math.random()<n*(l.me?46:22)*Math.min(1,g*1.4)){let[w,P]=mt.track.bounds(l.dist,l.x),E=ze(1-Math.min(l.x-w,P-l.x)/6,0,1),M=.35+.65*mt.lit;mt.track.point(l.dist-2.5-Math.random()*2,l.x+(Math.random()-.5)*3.4,.35,pi),Pe.copy(fs).multiplyScalar(l.vs*(l.me?.86:.45)).addScaledVector(Pi,(Math.random()-.5)*12),Pe.y+=2+Math.random()*4,i.dust.puff(pi,Pe,fy.copy(mt.dustC).multiplyScalar(M*.75).clone(),2.6+E*2+Math.random(),.9+Math.random()*.6,.3+E*.25+(u?.12:0))}_n.setFromMatrixColumn(Yn,0),pi.set(0,.05,3.6).applyMatrix4(Yn),a&&i.trails.push(o,pi,_n),i.trails.set(o,pi,_n,u?On:p,m?0:ze(g-.35,0,1)*(.42+u*.8),.32+u*.35);let x=i.shields[o];if(x.visible=l.shieldT>0&&!m,x.visible&&(x.matrix.copy(Yn).multiply(ia.makeScale(3.1,1.9,5)),x.matrixWorldNeedsUpdate=!0,x.material.uniforms.time.value=e,x.material.uniforms.k.value=l.shieldT<1.2?.5+.5*Math.sin(e*26):1),l.scrape>.6&&Math.random()<n*90){let w=l.side||Math.sign(l.x);mt.track.point(l.dist-.5+Math.random()*3,l.x+w*2,.8,pi),Pe.copy(fs).multiplyScalar(l.vs*.55).addScaledVector(Pi,-w*(6+Math.random()*16)).addScaledVector(We,4+Math.random()*14),s.spark(pi,Pe,On,.5,.45)}}if(nt){let o=0;for(let l of nt.mines){if(o>47)break;mt.track.point(l.dist,l.x,1.1+Math.sin(e*3+l.ph)*.12,re);let c=l.arm>0?.3:1;Yn.compose(re,tf.setFromEuler(ef.set(e*1.5,e*2,0)),sa.set(1,1,1).multiplyScalar(1-Math.max(0,l.arm))),i.rock.setMatrixAt(o++,Yn),s.dot(re,hy,(.9+.8*Math.sin(e*9+l.ph))*c,3.4)}i.rock.count=o,i.rock.instanceMatrix.needsUpdate=!0,o=0;for(let l of nt.missiles){if(o>15)break;let c=mt.track.frame(l.dist);Pi.set(...c.r),We.set(...c.u),sa.set(...c.t).negate(),mt.track.point(l.dist,l.x,l.h,re),Yn.makeBasis(Pi,We,sa).setPosition(re),i.lance.setMatrixAt(o++,Yn),s.dot(re,On,1.8,3.2),Math.random()<n*80&&(Pe.copy(sa).multiplyScalar(-l.v*.4),s.spark(re,Pe,On,1.5,.35))}i.lance.count=o,i.lance.instanceMatrix.needsUpdate=!0;for(let l=0;l<3;l++){let c=nt.waves[l];mt.u.waves.value[l].set(c?mt.track.wrap(c.dist):-9999,c?Math.min(1,c.t*1.6):0)}}else i.rock.count=i.lance.count=0,mt.u.waves.value.forEach(o=>o.set(-9999,0));i.flames.end(),i.trails.end(),s.end(),i.dust.update(n)}function Sm(i,t,e=nt.me,n=dt.cam,s=it.view){let r=mt.track,a=e.vs/nt.cls.v,o=f=>1-Math.exp(-i*f);n.x+=(e.x-n.x)*o(9),n.psi+=(e.psi-n.psi)*o(5),n.h+=(e.h-Vn-n.h)*o(7),n.roll+=(e.steer*.075-n.roll)*o(4),n.shake*=Math.exp(-i*5);let l=e.boostT>0?1:0;n.fov+=(54+a*17+l*13-n.fov)*o(4),n.d+=((s===1?12.5:8.6)+a*1.6+l*1.4-n.d)*o(3.5);let c=r.frame(e.dist-n.d*.35);if(We.set(...c.u).normalize(),e.finish||e.out){n.t+=i;let f=.5+n.t*.35,u=r.frame(e.dist);Pi.set(...u.r),fs.set(...u.t),r.point(e.dist,e.x,e.h,re),se.position.copy(re).addScaledVector(fs,Math.cos(f)*11).addScaledVector(Pi,Math.sin(f)*9).addScaledVector(We,3.2);let p=r.scalar(r.w,e.dist);se.up.copy(We),se.lookAt(re),n.fov=52}else s===2?(r.point(e.dist+1.2,e.x,e.h+.85,se.position),r.point(e.dist+40,e.x+Math.sin(n.psi)*40,1.6+(e.h-Vn)*.8+e.pitch*8,_n),se.up.copy(We),se.lookAt(_n),se.rotateZ(-e.roll*.35)):(r.point(e.dist-n.d,n.x-Math.sin(n.psi)*n.d*.55,(s?4.6:3.35)+n.h*.85,se.position),r.point(e.dist+16,n.x+Math.sin(n.psi)*11,1+n.h*.6,_n),se.up.copy(We),se.lookAt(_n),se.rotateZ(-n.roll));let h=n.shake+(l?.05:0)+a*a*.012;h>.004&&(se.position.addScaledVector(se.up,(Math.random()-.5)*h),se.rotateZ((Math.random()-.5)*h*.05)),se.fov=n.fov,se.clearViewOffset(),se.updateProjectionMatrix(),mt.dust.u.vel.value.set(...r.frame(e.dist).t).multiplyScalar(e.vs*.035*(1+l*.8)),mt.dust.u.k.value=ze(a*.5,0,.6),ln.out.uniforms.sp.value+=((e.finish?0:ze(a-.55,0,.5)*.9+l*.9)-ln.out.uniforms.sp.value)*o(5)}var rm=["dist","x","h","psi","roll","pitch","steer","thrust","boostT","shieldT","wreckT","spin","vs","scrape","side"],Ze={buf:[],on:!1,ease:1,plan:null,clear(){this.buf=[],this.on=!1,this.plan=null,this.ease=1,document.body.classList.remove("replay")},record(){if(!(!nt||nt.online||nt.trial||!it.replay)){for(this.buf.push({t:nt.time,s:nt.ships.map(i=>rm.map(t=>i[t]||0))});this.buf.length>2&&this.buf[0].t<nt.time-4;)this.buf.shift();this.plan&&nt.time>this.plan.t+.95&&this.play()}},arm(i){nt.online||!it.replay||this.plan||nt.me.finish||(this.plan={t:nt.time,v:i.ship.id,by:i.by.id})},play(){let i=this.buf;if(i.length<20||nt.me.finish||nt.me.wreckT||ve){this.plan=null;return}this.on=!0,this.at=Math.max(i[0].t,this.plan.t-1.5),this.end=i[i.length-1].t,this.i=0,this.hit=!1,this.ships=nt.ships.map(t=>({...t,me:!1,stun:0,inv:0})),this.side=0,this.cam=null,Lt("#rpn").textContent=nt.ships[this.plan.v].name,document.body.classList.add("replay"),dt.ships0=null;for(let t=0;t<8;t++)dt.trails.clear(t);dt.sparks.live=[],dt.dust.live=[],jt.sfx("by",1)},stop(){if(this.on){this.on=!1,this.plan=null,this.ease=.25,document.body.classList.remove("replay");for(let i=0;i<8;i++)dt.trails.clear(i);dt.sparks.live=[],dt.dust.live=[],this.buf=[],dt.cam.t=0,$n.n=0}},step(i){let t=this.plan,e=this.at-t.t,n=e>-.22&&e<.5?.26:.75,s=this.buf;if(this.at+=i*n,this.at>=this.end)return this.stop(),0;for(;this.i<s.length-2&&s[this.i+1].t<=this.at;)this.i++;let r=s[this.i],a=s[this.i+1],o=ze((this.at-r.t)/Math.max(1e-4,a.t-r.t),0,1);if(this.ships.forEach((l,c)=>rm.forEach((h,f)=>{let u=r.s[c][f],p=a.s[c][f];l[h]=f>13||h==="spin"&&p<u||h==="dist"&&Math.abs(p-u)>30?p:u+(p-u)*o,h==="wreckT"&&!u&&(l[h]=0)})),!this.hit&&this.at>=t.t){this.hit=!0;let l=this.ships[t.v];mt.track.point(l.dist,l.x,l.h,re);let c=mt.track.frame(l.dist);We.set(...c.u),Pe.set(...c.t).multiplyScalar(l.vs*.5),dt.sparks.burst(re.clone(),Pe.clone(),We.clone(),On,110,26,1.6,1.4);for(let h=0;h<14;h++)_n.copy(Pe).multiplyScalar(.6),_n.x+=(Math.random()-.5)*20,_n.y+=Math.random()*12,_n.z+=(Math.random()-.5)*20,dt.dust.puff(re,_n,mt.dustC,5,1.8,.55);jt.sfx("wreck",.9),jt.sfx("slam",.8),It.buzz(200,.9)}return i*n},camera(i){let t=this.ships[this.plan.v],e=this.ships[this.plan.by],n=mt.track,[s,r]=n.bounds(t.dist,t.x);this.side||(this.side=t.x-s>r-t.x?-1:1);let a=12-ze((this.at-this.plan.t+1.5)*2.4,0,6),o=t.dist+a,[l,c]=n.bounds(o,t.x),h={d:o,x:ze(t.x+this.side*7.5,l+1,c-1),h:2+Math.max(0,t.h-1.5)*.4},f=this.cam||(this.cam={...h}),u=1-Math.exp(-i*5);f.d=Math.max(h.d-6,f.d+(h.d-f.d)*(1-Math.exp(-i*14))),f.x+=(h.x-f.x)*u,f.h+=(h.h-f.h)*u,n.point(f.d,f.x,f.h,se.position);let p=ze(1-Math.abs(e.dist-t.dist)/22,0,1)*.35;n.point(t.dist+(e.dist-t.dist)*p,t.x+(e.x-t.x)*p,t.h*.8+.3,_n),We.set(...n.frame(t.dist).u),se.up.copy(We),se.lookAt(_n);let g=this.hit?Math.max(0,.3-(this.at-this.plan.t)*.5):0;se.position.addScaledVector(We,(Math.random()-.5)*g),se.fov=50,se.clearViewOffset(),se.updateProjectionMatrix(),mt.dust.u.k.value=0,ln.out.uniforms.sp.value=.15}};addEventListener("pointerdown",()=>Ze.stop());function dy(i){let t=en.ship,e=mt.track,n=e.frame(t.dist),s=.62+Math.sin(i*.12)*.4;Pi.set(...n.r),We.set(...n.u),fs.set(...n.t),e.point(t.dist,t.x,t.h,re),se.position.copy(re).addScaledVector(fs,-Math.cos(s)*9.4).addScaledVector(Pi,Math.sin(s)*8).addScaledVector(We,2.1+Math.sin(i*.17)*.4),se.up.copy(We),se.lookAt(re.addScaledVector(We,.3)),se.fov=ve==="setup"?54:44;let r=innerWidth,a=innerHeight;se.setViewOffset(r,a,-r*(ve==="setup"?.26:.2),ve==="setup"?a*.04:-a*.04,r,a),se.updateProjectionMatrix(),mt.dust.u.k.value=0,ln.out.uniforms.sp.value=0}var vn={},Hs=(i,t,e)=>{vn[i]!==e&&(vn[i]=e,Lt(t).textContent=e)},sf=0;function kn(i,t=1.7){Lt("#msg").textContent=i,Lt("#msg").className="on",sf=t}function Yu(i){let t=Lt("#big");t.textContent=i,t.className="",t.offsetWidth,t.className="pop"}var vo=null,sh=null;function py(){sh=null;let i=mt.track,t=[],e=[];for(let f=0;f<i.n;f+=8)t.push(i.P[f*3]),e.push(i.P[f*3+2]);let n=Math.min(...t),s=Math.max(...t),r=Math.min(...e),a=Math.max(...e),o=190/Math.max(s-n,a-r),l=(220-(s-n)*o)/2,c=(220-(a-r)*o)/2,h=(f,u)=>[(f-n)*o+l,(u-r)*o+c];vo={at:h,path:t.map((f,u)=>h(f,e[u]))}}var ff=()=>"M"+vo.path.map(i=>i.map(t=>t.toFixed(1)).join(" ")).join("L")+"Z"+mt.track.splits.map(i=>{let t=[];for(let e=i.gapA;e<=i.gapB;e+=20){let n=mt.track.ext[i.side];mt.track.point(e,i.sg*(mt.track.scalar(mt.track.w,e)+mt.track.scalar(n.gap,e)*1.6),0,re),t.push(vo.at(re.x,re.z).map(s=>s.toFixed(1)).join(" "))}return"M"+t.join("L")}).join(""),am=0;function my(i){let t=nt.me,e=nt.laps;document.body.classList.toggle("pad",It.mode!=="tilt"),Hs("pos","#pos b",String(t.rank)),Hs("of","#pos i","/"+nt.ships.length),Hs("lap","#lap",xo?"Lap "+(t.lap+1):"Lap "+ze(t.lap+1,1,e)+" of "+e),Hs("time","#time b",xn(t.finish||nt.time)==="\u2013"?"0:00.00":xn(t.finish||nt.time));let n=t.laps.length?Math.min(...t.laps):0;Hs("best","#time span",n?"Best lap "+xn(n):dt.best?"Best "+xn(dt.best):""),Hs("spd","#spd b",String(Math.round(Math.abs(t.vs)*3.6)));let s=Math.round(t.energy);vn.en!==s&&(vn.en=s,Lt("#en i").style.transform=`scaleX(${s/100})`);let r=t.pit?"pit":s<30?"low":"";if(vn.ec!==r&&(vn.ec=r,Lt("#en").className=r),vn.item!==t.item){vn.item=t.item;let l=Lt("#item");l.className=t.item?"has":"",Lt("#item path").setAttribute("d",t.item?io[t.item].ico:""),Lt("#item span").textContent=t.item?io[t.item].name:""}let a=it.steer===1?["Steer left","Steer right"]:["Left airbrake","Right airbrake"];Hs("zl","#zl span",a[0]),Hs("zr","#zr span",a[1]);let o=nt.missiles.some(l=>l.to===t&&l.dist<t.dist);if(vn.inc!==o&&(vn.inc=o,Lt("#warn").className=o?"on":"",o&&jt.sfx("warn")),sf>0&&(sf-=i)<=0&&(Lt("#msg").className=""),(am+=i)>.05){am=0;let l=Lt("#map").getContext("2d");l.clearRect(0,0,220,220),l.lineJoin="round";let c=new Path2D(sh||(sh=ff()));l.strokeStyle="rgba(0,0,0,.55)",l.lineWidth=13,l.stroke(c),l.strokeStyle="#f5f1e8",l.lineWidth=6,l.stroke(c);for(let h of nt.ships)!h.wreckT&&h!==t&&om(l,h,8,"#0b0b0d","#f5f1e8");om(l,t,13,mt.th.accent,"#0b0b0d")}}function om(i,t,e,n,s){mt.track.point(t.dist,t.x,0,re);let r=vo.at(re.x,re.z);i.beginPath(),i.arc(r[0],r[1],e,0,7),i.fillStyle=n,i.fill(),i.strokeStyle=s,i.lineWidth=3,i.stroke()}var df=[];function gy(){let i=Lt("#tags");i.textContent="",df=nt.online?nt.ships.filter(t=>t.pid&&!t.me).map(t=>{let e=document.createElement("b"),n=Dt.room&&Dt.room.players.find(s=>s.id===t.pid);return n&&mr(n.u)&&(t.name="Blocked player"),e.textContent=t.name,i.append(e),{s:t,e}}):[]}function xy(){for(let{s:i,e:t}of df){let e=i.dist-nt.me.dist,n=!i.bot&&!i.wreckT&&e>-4&&e<320&&nt.me.id!==i.id,s=n;n&&(mt.track.point(i.dist,i.x,i.h+2.6,re),re.project(se),s=re.z<1&&Math.abs(re.x)<1.1&&Math.abs(re.y)<1.1,s&&(t.style.transform=`translate(${((re.x+1)/2*innerWidth).toFixed(1)}px,${((1-re.y)/2*innerHeight).toFixed(1)}px) translate(-50%,-100%)`)),t.hidden===s&&(t.hidden=!s);let r=Me.on&&Me.talking(i.pid);t.talk!==r&&(t.talk=r,t.className=r?"talk":"")}}var go=["","1st","2nd","3rd","4th","5th","6th","7th","8th"];function vy(){let i=nt.me;for(let t of nt.events){let e=t.ship,n=e===i,s=Math.abs(e.dist-i.dist),r=n?1:ze(1-s/140,0,1)*.7,a=n?0:ze((e.x-i.x)/12,-1,1),o=s<320;if(o){mt.track.point(e.dist,e.x,e.h,re);let f=mt.track.frame(e.dist);We.set(...f.u),Pe.set(...f.t).multiplyScalar(e.vs*.7)}let l=re.clone(),c=We.clone(),h=Pe.clone();switch(t.type){case"count":Yu(t.n),jt.sfx("count");break;case"go":Yu("Go"),jt.sfx("go"),Lt("#hint").textContent="",It.buzz(60);break;case"wall":if(jt.sfx("wall",r*ze(t.hit/22,.35,1),a),o&&(mt.track.point(e.dist,e.x+t.side*2,.9,l),dt.sparks.burst(l,h,c,On,22,16,.6,.6)),o&&t.rock)for(let f=0;f<9;f++)Pe.copy(c).multiplyScalar(4+Math.random()*8).addScaledVector(h,.3),Pe.x+=(Math.random()-.5)*16,Pe.z+=(Math.random()-.5)*16,dt.dust.puff(l,Pe,mt.dustC,5,1.3,.5);n&&(dt.cam.shake+=ze(t.hit*.03,.1,.7),dt.hit=Math.max(dt.hit,ze(t.hit/40,0,.5)),It.buzz(ze(t.hit*5,40,160),.8));break;case"scrape":n&&It.buzz(25,.4);break;case"bump":jt.sfx("bump",ze(t.hit/9,.3,1)),dt.cam.shake+=.14,It.buzz(40,.6),o&&dt.sparks.burst(l,h,c,Kc,8,10,.4,.4);break;case"slam":{let f=t.by===i;(n||f)&&(jt.sfx("slam",ze(t.hit/14,.4,1),f?ze((e.x-i.x)/6,-1,1):0),dt.cam.shake+=n?.5:.25,It.buzz(n?120:70,.9)),o&&dt.sparks.burst(l,h,c,On,18,15,.6,.5);break}case"tumble":if(o)for(let f=0;f<4;f++)Pe.copy(h).multiplyScalar(.4),Pe.x+=(Math.random()-.5)*12,Pe.y+=Math.random()*7,Pe.z+=(Math.random()-.5)*12,dt.dust.puff(l,Pe,mt.dustC,4,1.1,.5);break;case"boost":jt.sfx("boost",r,a),n&&It.buzz(45,.5);break;case"pickup":n&&(jt.sfx("pickup"),It.buzz(20,.4));break;case"absorb":n&&jt.sfx("absorb");break;case"fire":jt.sfx(t.item,r,a),n&&It.buzz(70,.7);break;case"hit":o&&t.kind!=="wave"&&dt.sparks.burst(l,h,c,t.real?On:Kc,40,24,1.3,.8),jt.sfx(t.real?"hit":"bump",r,a),n?t.real?(dt.cam.shake+=.9,dt.hit=1,It.buzz(260,1),kn(t.by&&t.by!==i?t.by.name+" hit you":"Your own mine")):kn("Blocked"):t.by===i&&t.real&&kn("Hit "+e.name);break;case"wreck":o&&(dt.sparks.burst(l,h,c,On,80,34,2.4,1.2),dt.sparks.burst(l,h,c,Kc,30,18,3,.7)),jt.sfx("wreck",r,a),n?(dt.wrecks++,dt.cam.shake+=1.6,dt.hit=1,It.buzz(500,1),kn(t.td&&t.by?t.by.name+" took you out":"Wrecked",2.4)):t.by===i&&(t.td?(kn("Takedown! "+e.name,2.6),jt.sfx("takedown"),It.buzz(180,1),Ze.arm(t)):kn("Wrecked "+e.name));break;case"land":n&&(jt.sfx("land",ze(t.air,.4,1)),dt.cam.shake+=ze(t.air*.3,.1,.5),It.buzz(60,.6));break;case"lap":n&&(jt.sfx("lap"),cm(t.lap),e.lap===nt.laps-1?kn("Final lap",2):kn(xn(t.lap),2));break;case"finish":n&&(cm(t.lap),jt.sfx("finish"),Yu(nt.trial?xn(e.finish):go[e.rank]),Lt("#big").className="",It.buzz(200,.8),dt.ending=3.4,nt.online&&Dt.send({t:"done"}),wm());break}}}var us="",xo=!1,qi=0;async function wm(){if(us="",!Ie.me||mt.id==="draft")return;let i=nt.me,t=i.laps.length?Math.min(...i.laps):0,e=Ic(Ie.me.stats.xp).level,n=mt.def.name;us="Saving your result",lm();let s=await Ie.result({track:mt.id,cls:nt.clsIndex,mode:nt.trial?"trial":nt.online?"online":"race",pos:i.rank,n:nt.ships.length,ms:Math.round(i.finish*1e3),best:Math.round(t*1e3),tds:i.tds,wrecks:dt?dt.wrecks:0}),r=s&&s.beat[s.beat.length-1],a=s?Ic(s.xp).level:e;us=s?r&&r.rank===1?`Track record on ${n}!`:r?`Your lap is ranked ${r.rank} on ${n}`:a>e?"":"Saved to your account":"Offline. Your result will be sent later.",a>e&&(us=(us?us.replace(/!$/,"")+". ":"")+`You\u2019ve reached level ${a}`),lm()}var lm=()=>{let i=Lt("#news");i&&(i.textContent=us)};function cm(i){(!dt.best||i<dt.best)&&(dt.best=i,dt.newBest=!0,mt.id!=="draft"&&ds.set(Mm(),+i.toFixed(3))),nt.trial&&mt.id!=="draft"&&(!dt.gd||i<dt.gd.t)&&(dt.gd={team:it.team,ship:ah().ship,t:i,d:dt.rec},ds.set("ghost."+mt.def.id+"."+Rn[it.cls].id,dt.gd)),dt.rec=[],dt.recT=0}function _y(i){let t=nt.me;if(!nt.trial||nt.state!=="race"||t.finish){dt.ghost&&(dt.ghost.visible=!1);return}let e=nt.time-t.lapStart;if(t.dist>0||dt.rec.length)for(;dt.rec.length<=e*10;)dt.rec.push([+mt.track.wrap(t.dist).toFixed(1),+t.x.toFixed(2),+t.h.toFixed(2),+t.psi.toFixed(3)]);if(dt.ghost&&dt.gd){let n=e*10,s=Math.floor(n),r=dt.gd.d[s],a=dt.gd.d[s+1];if(dt.ghost.visible=!!(r&&a),r&&a){let o=n-s,l=mt.track.gap(r[0],a[0]);nf({id:0,dist:r[0]+l*o,x:r[1]+(a[1]-r[1])*o,h:r[2]+(a[2]-r[2])*o,psi:r[3]+(a[3]-r[3])*o,roll:0,pitch:0,stun:0,spin:0},dt.ghost,nt.time)}}}var ve=null,He=0,Xe=[],zn=!1,Qc="home",hm=i=>`<s data-d="${i}"><svg viewBox="0 0 16 16"><path d="${i<0?"M12 1v14L3 8z":"M4 1v14l9-7z"}"/></svg></s>`,yy=(i,t)=>`<button class="row opt" data-i="${t}"><span>${i.label}</span><span class="v">${hm(-1)}<b></b>${hm(1)}</span></button>`,ho=(i,t)=>e=>{it[i]=(it[i]+e+t)%t},um=i=>()=>{it[i]=!it[i]},Ee=i=>String(i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),$c={label:"Ship",val:()=>hf().name,chg:i=>{let t=_m().length;it.team=(Math.min(it.team,t-1)+i+t)%t,pr||Yi()}};var me="",qn="",aa=!1,Tm=0;var Dt=new Vc(Ry),Zn=null,rf=-99,fm=["Dust Devils","Midnight Canyon","Full Throttle","The Rockslide","Slipstream","No Brakes Club","Lava Lamp","Cold Front","Redline","Last Orders"],by=()=>fm[Math.floor(Math.random()*fm.length)],Xi={},Zu=0,af="";function na(i,t,e,n,s,r){Xi={title:i,value:t||"",max:e,done:n,from:s,hint:r},Mt("edit");let a=Lt("#ed");a.focus(),a.select()}var uo=i=>i==="room"&&!(Dt.live&&Dt.room)?"online":i,of=i=>{it.name=i||vm(),Ie.push({name:it.name})},Ju={label:"Pilot name",val:()=>it.name,chg:()=>of(""),act:()=>na("Pilot name",it.name,14,of,"online","Everyone in your races sees this. The arrows pick one at random.")},Em=i=>i&&i.pilot&&!mr(i.u)?eo(i.pilot,26):"",My=i=>{let t=i.me?{pilot:Ie.pilot}:Dt.room&&Dt.room.players.find(e=>e.id===i.pid);return nt&&nt.online?Em(t):""},dm=i=>mr(i.u)?"Blocked player":i.name,Me=new Wc(Sy(),jt,i=>{me=i,ve==="room"&&Mt("room")});function Sy(){return{get id(){return Dt.id},get live(){return Dt.live},send:i=>Dt.send(i)}}function lf(){Dt.room&&Me.sync(Dt.room.players,mr)}function wy(i){if(!nt||!nt.online||ve==="results"||nt.me.finish||nt.state!=="race")return null;let t=nt.ships.find(e=>e.pid===i);return t&&!t.finish?{d:Math.abs(t.dist-nt.me.dist),x:t.x-nt.me.x}:null}function Am(){Me.setMic(!Me.mic),kn(Me.mic?"Mic on":"Mic off",1)}function dr(i,t=!1,e=""){if(!it.terms){af=i,Mt("terms");return}qn=i,me="",Me.muted.clear(),Mt("wait");let n=ah();th=i||it.track==="draft"?"":it.track,Dt.connect(hr,i,n.name,n.team,t,{u:it.uid,title:e,ship:n.ship,pilot:n.pilot})}var th="",eh=()=>Dt.look(ah());async function Ty(){try{Zn=await Wu()}catch{Zn="off"}ve==="online"&&Rm()}function Rm(){let i=Lt("#rl");if(!i)return;let t=7,e=Xe[He]&&Xe[He].code;if(Xe.length=t,Zn===null){i.innerHTML='<p class="sub">Looking for races\u2026</p>';return}if(Zn==="off"){i.innerHTML='<p class="sub">Can\u2019t reach the race server. Check your connection.</p>';return}let n=Zn;Zn=Zn.filter(s=>!mr(s.u));for(let s of Zn.slice(0,8))Xe.push({code:s.code,act:()=>dr(s.code)});i.innerHTML=Zn.length?Zn.slice(0,8).map((s,r)=>{let a=s.n>=s.max,o={name:Ee(s.tname||"A canyon")},l=Rn[s.cls]||Rn[0];return`<button class="row race" data-i="${t+r}"><b>${Ee(s.title||s.host)}</b><span>${+s.n||1}/${+s.max||8}</span><i>${o.name}, ${l.name}</i><i>${a?"Full":s.phase==="race"?"Racing, join the next":s.auto?"Starts in "+Math.ceil(s.auto/1e3)+"s":"Waiting for racers"}</i></button>`}).join(""):'<p class="sub">No open races right now. Tap Quick race to start one, and others will see it here.</p>',He>=t&&(He=Math.max(t-1,Xe.findIndex(s=>s.code&&s.code===e))),Kn()}async function Ey(){let i=Array.isArray(Zn)?Zn:[];try{i=await Wu()}catch{Zn="off",Rm();return}if(ve!=="online")return;let t=i.find(e=>e.phase==="lobby"&&e.n<e.max)||i.find(e=>e.n<e.max);t?dr(t.code):dr("",!0,"")}function Ay(){let i=`Race me in Perigee. Room code ${Dt.room.code}: ${fn}/?c=${Dt.room.code}`;if(!It.share(i)){let t=()=>{Lt(".room .note").textContent="Invite copied. Paste it to your friends."},e=()=>{Lt(".room .note").textContent="Tell your friends the room code, or send them "+fn+"/?c="+Dt.room.code};try{navigator.clipboard.writeText(i).then(t,e)}catch{e()}}}function Ry(i){if(i.t==="s"||i.t==="e"){nt&&nt.online&&!Bn&&nt.receive(i);return}if(i.t==="rtc"){Me.signal(i);return}if(i.t==="ice"){Me.servers=i.servers,lf();return}if(i.t==="gone"){if(nt&&nt.online){let t=nt.ships.find(e=>e.pid===i.id);t&&!t.bot&&!t.finish&&kn(i.drop?t.name+" lost connection":t.name+" left the race",2.5),nt.gone(i.id)}return}if(i.t==="here"){if(nt&&nt.online){let t=nt.ships.find(e=>e.pid===i.id);t&&!t.me&&(nt.here(i.id),kn(t.name+" is back",2))}return}if(i.t==="drop"){nt&&nt.online&&(nt.detach(),kn("Connection dropped. Reconnecting",40));return}if(i.t==="resumed"){Me.on&&Dt.send({t:"voice",on:1}),nt&&nt.online&&(nt.attach(Dt.room.players.map(t=>t.id),Dt.room.sim),kn("Back in the race",2));return}if(i.t==="track"){gn.add(i.def);return}if(i.t==="start"){me="",yo(i.tname,()=>{it.track=i.track,it.cls=i.cls,mt.id!==i.track&&ps(i.track),Dt.live||Dt.trying?(uf(i),Dt.trying&&nt.detach()):(Yi(),Mt("online"))});return}if(i.t==="lost"){Me.stop(),me=i.why,nt&&nt.online?(nt.offline(),kn("Could not reconnect. Racing the computer now",5)):(["wait","room","player","report"].includes(ve)||Bn)&&(Bn||Mt("online"));return}if(i.t==="lobby"){if(lf(),nt){nt.online&&nt.assign(i.sim);return}if(th){let t=th;th="",i.host===Dt.id&&t!==i.track&&i.players.length===1&&Dt.send({t:"room",track:t,cls:it.cls,fill:i.fill})}if((it.track!==i.track||mt.id!==i.track)&&gn.find(i.track)&&(it.track=i.track,pr=.35),it.cls=i.cls,Bn)return;if(ve==="wait")i.players.some(t=>t.id===Dt.id&&t.name==="Pilot"&&it.name!=="Pilot")&&(me="That name isn\u2019t allowed, so you\u2019re Pilot for now."),Mt("room");else if(ve==="room"){let t=Xe[He]&&Xe[He].label,e=Lt(".list").scrollTop;Mt("room"),He=Math.max(0,Xe.findIndex(n=>n.label===t)),Kn(),Lt(".list").scrollTop=e}}}function Ku(){It.lock(!1),Lt("#hud").hidden=!0,zn=!1,Dt.send({t:"back"}),yo("Docking",()=>{Dt.room&&Dt.room.track!==mt.id&&gn.find(Dt.room.track)&&(it.track=Dt.room.track,ps(it.track)),Yi(),jt.play("menu"),Dt.live||Dt.close(),Mt(Dt.live&&Dt.room?"room":"online")})}function pf(i){let t=new URLSearchParams(String(i).replace(/^[^?]*\??/,"")),e=t.get("c"),n=t.get("l");if(Dt.close(),me="",n){mf(n);return}/^\d{6}$/.test(e||"")?dr(e):Mt(it.terms?"online":"terms")}function Cy(){if(Ie.me?(it.name=Ie.me.name,Ie.ship&&!ds.get("flown",0)&&(ds.set("flown",1),it.team=4,en&&!nt&&!Bn&&Yi())):it.team===4&&(it.team=0,en&&!nt&&!Bn&&Yi()),ii(),["account","home"].includes(ve)){let i=He;Mt(ve),He=Math.min(i,Xe.length-1),Kn()}ve==="setup"&&en&&it.team===4&&Yi(),Dt.room&&ve==="room"&&eh()}async function mf(i){let t=String(i).toUpperCase().replace(/[^A-Z0-9]/g,"");me="Signing in",Mt("account");try{let e=await Ie.call("link/look",{code:t});Cm=t,cf=e,Mt("confirm")}catch(e){me=e.message,Mt("account")}}var Cm="",cf=null;async function Yc(i){if(!Wi){location.href="/account#"+i;return}me="Opening the website",Mt("account");try{let{code:t}=await Ie.call("link",{});me="",It.open(`${fn}/account#l=${t}&t=${i}`)}catch(t){me=t.message}Mt("account")}async function pm(i){let t=Lt("#au").value.trim(),e=Lt("#ap").value,n=Lt("#an"),s=i?Lt("#ae").value.trim():"";if(!t||!e||i&&!s){n.textContent="Fill in every box.";return}if(i&&!Lt("#ak").checked){n.textContent="Tick the box to agree first.";return}n.textContent=i?"Creating your account":"Signing in";try{let r=Ie.took(await Ie.call(i?"signup":"login",{username:t,password:e,...i?{email:s,name:it.name,agree:!0}:{}}));me="",i&&(me="You\u2019re in. Check your email for a link to confirm your address."),Mt("account"),Ie.flush()}catch(r){Lt("#an")&&(Lt("#an").textContent=r.message)}}var Pm={account:()=>{let i=Ie.me,t=()=>{me="",Mt("home")};if(!i)return{shade:1,html:`<div class="scr"><div><h2>Account</h2><p class="lead" style="margin-top:12px;max-width:34em">Optional and free. Build your own pilot and ship, keep your stats, and set track records.</p><p class="note bad">${Ee(me)}</p></div><div class="menu">ROWS</div></div>`,rows:Wi?[{label:"Create an account",act:()=>Mt("signup")},{label:"Sign in",act:()=>Mt("signin")},{label:"Use a code from the website",act:()=>na("Sign-in code","",9,s=>{s&&setTimeout(()=>mf(s),0)},"account","On the website, open your account, then Settings, then \u201CGet a code\u201D.")},{label:"Back",act:t}]:[{label:"Create an account",act:()=>{location.href="/account#new"}},{label:"Sign in",act:()=>{location.href="/account"}},{label:"Back",act:t}],back:t};let e=i.stats,n=Ic(e.xp);return{shade:1,html:`<div class="scr"><div class="split"><div class="list">ROWS</div><div class="me"><div class="top">${eo(i.pilot,96,i.name)}<div><h2>${Ee(i.name)}</h2><p>Level ${n.level}</p><u><i style="width:${(e.xp-n.from)/(n.to-n.from)*100}%"></i></u></div></div><div class="six">${[[e.races,"Races"],[e.wins,"Wins"],[e.tds,"Takedowns"],[Math.round(e.dist/1e3),"km flown"],[e.podiums,"Podiums"],[e.records,"Records"]].map(([s,r])=>`<p><b>${(+s).toLocaleString("en-GB")}</b>${r}</p>`).join("")}</div><p class="note bad">${Ee(me)}</p></div></div></div>`,rows:[{label:"Build your ship",act:()=>Yc("ship")},{label:"Build your pilot",act:()=>Yc("pilot")},{label:"All stats and laps",act:()=>Yc("stats")},{label:"Sign out",act:async()=>{me="",await Ie.out(),Mt("account")}},{label:"Delete account",act:()=>Yc("delete")},{label:"Back",act:t}],back:t}},confirm:()=>({shade:1,html:`<div class="scr"><div><h2>Sign in as ${Ee(cf.name)}?</h2><p class="lead" style="margin-top:12px">Username ${Ee(cf.username)}. Only continue if this is your own account.</p></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Yes, sign in",cls:"go",act:async()=>{try{Ie.took(await Ie.call("link/use",{code:Cm})),me=""}catch(i){me=i.message}Mt("account")}},{label:"No",act:()=>{me="",Mt("account")}}],back:()=>Mt("account")}),signin:()=>({shade:1,html:'<div class="scr"><h2>Sign in</h2><div class="duo"><label>Username<input id="au" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="16"></label><label>Password<input id="ap" type="password" autocomplete="current-password" maxlength="100"></label></div><p class="note bad" id="an" role="alert"></p><div class="menu flat">ROWS</div></div>',rows:[{label:"Sign in",cls:"go",act:()=>pm(!1)},{label:"Forgotten it?",act:()=>It.open(fn+"/account#forgot")},{label:"Back",act:()=>Mt("account")}],back:()=>Mt("account")}),signup:()=>({shade:1,html:'<div class="scr"><h2>Join Perigee</h2><div class="duo tri"><label>Username<input id="au" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="16"></label><label>Email<input id="ae" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" maxlength="254"></label><label>Password, 8 or more<input id="ap" type="password" autocomplete="new-password" maxlength="100"></label></div><label class="agree"><input id="ak" type="checkbox"><span>I\u2019m 13 or over and I agree to the terms and privacy policy.</span></label><p class="note bad" id="an" role="alert">Everyone can see your username, so don\u2019t use your real name. Your email stays private and is only for resetting your password.</p><div class="menu flat">ROWS</div></div>',rows:[{label:"Create account",cls:"go",act:()=>pm(!0)},{label:"Read the terms",act:()=>It.open(fn+"/terms")},{label:"Back",act:()=>Mt("account")}],back:()=>Mt("account")}),update:()=>({shade:1,html:`<div class="scr"><div><h2>Update ready</h2><p class="lead" style="margin-top:12px">Perigee ${Ee($i.name)}</p><ul class="news">${($i.notes||[]).slice(0,4).map(i=>`<li>${Ee(i)}</li>`).join("")}</ul><p class="note">It downloads in your browser. Open it when it\u2019s finished and tap Update. Your settings and account stay as they are.</p></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Update now",cls:"go",act:()=>It.open(fn+"/Perigee.apk?v="+(+$i.code||0))},{label:"Later",act:()=>Mt("home")}],back:()=>Mt("home")}),home:()=>({html:`<div class="scr home${$i?" tight":""}"><div><h1>Perigee</h1><p class="sub">Anti-gravity racing, a long way up.</p></div><div class="menu">ROWS</div></div>`,rows:[...$i?[{label:"Update to version "+Ee($i.name),act:()=>Mt("update")}]:[],{label:"Race",act:()=>{it.mode=0,Mt("setup")}},{label:"Online",act:()=>{me="",Mt(it.terms?"online":"terms")}},{label:"Time trial",act:()=>{it.mode=1,Mt("setup")}},{label:Ie.me?"Account: "+Ee(Ie.me.name):"Account",act:()=>{me="",Mt("account")}},{label:"Settings",act:()=>{Qc="home",Mt("settings")}}],back:()=>{Wi&&It.quit()}}),setup:()=>({html:`<div class="scr setup"><h2>${it.mode?"Time trial":"Race"}</h2><div class="menu">ROWS</div><p class="note"></p></div><svg class="outline" viewBox="0 0 220 220"><path fill="none" stroke="#f5f1e8" stroke-width="7" stroke-linejoin="round" d="${ff()}"/></svg><div class="stats"></div>`,rows:[{label:"Track",val:()=>nh().name,chg:i=>{it.track=gn.step(it.track,i),pr=.45}},{label:"Class",val:()=>Rn[it.cls].name,chg:ho("cls",3)},$c,...it.track==="draft"&&!it.mode?[{label:"Rivals",val:()=>qi?qi+" computer"+(qi>1?"s":""):"None",chg:i=>{qi=(qi+i+8)%8}}]:[],{label:"Start",cls:"go wide",act:()=>{ii(),Zc()}}],upd:()=>{let i=hf(),t=nh(),e=ds.get("best."+t.id+"."+Rn[it.cls].id,0);Lt(".note").textContent=t.id==="draft"&&!it.mode?qi?`A ${t.laps}-lap race against ${qi===1?"one computer ship":qi+" computer ships"}.`:"The track is all yours, for as long as you like.":[t.place+". ",Rn[it.cls].note+" ",i.from+". ",t.place+". "+(mt.id===t.id?(mt.track.length/1e3).toFixed(1)+" km, "+(it.mode?3:t.laps)+" laps. ":"")][Math.min(3,He)]+(e?"Your best lap: "+xn(e):""),Lt(".stats").innerHTML=`<p class="x">${i.name}</p>`+[["Top speed","speed"],["Thrust","accel"],["Handling","handling"],["Shield","shield"]].map(([n,s])=>`<div>${n}<u><i style="width:${i[s]*100}%"></i></u></div>`).join("")},back:()=>Mt("home")}),online:()=>({shade:1,html:`<div class="scr"><h2>Online</h2><div class="split room"><div class="list">ROWS</div><div class="races"><p class="hd">Races to join</p><div id="rl"></div><p class="note bad">${Ee(me)}</p></div></div></div>`,rows:[{label:"Quick race",cls:"go",act:Ey},{label:"Host a race",act:()=>{me="",Mt("host")}},{label:"Enter a room code",act:()=>{qn="",Mt("join")}},{label:"Play on a TV",act:()=>{me="",Mt("tvhelp")}},Ju,$c,{label:"Back",act:()=>Mt("home")}],live:()=>{Jn-rf>3.5&&(rf=Jn,Ty())},back:()=>Mt("home")}),tvhelp:()=>({shade:1,html:`<div class="scr"><div><h2>Play on a TV</h2><ol class="news"><li>On the TV\u2019s web browser, or a laptop plugged into it, open <b>${fn.replace(/^https?:\/\//,"")}/tv</b></li><li>Point your phone\u2019s camera at the square on the TV, or enter its code here.</li><li>Up to four phones can join. Tilt to steer, and watch the TV.</li></ol></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Enter the TV\u2019s code",cls:"go",act:()=>na("TV code","",6,i=>{let t=i.toUpperCase().replace(/[^A-Z0-9]/g,"");t&&(Wi?It.open(fn+"/pad?c="+t):location.href="/pad?c="+t)},"tvhelp","Five letters and numbers, shown on the TV.")},{label:"Back",act:()=>Mt("online")}],back:()=>Mt("online")}),host:()=>({shade:1,html:'<div class="scr"><h2>Host a race</h2><div class="split"><div class="list">ROWS</div><p class="lead" id="hn"></p></div></div>',rows:[{label:"Open the room",cls:"go",act:()=>dr("",!!it.pub,it.title)},{label:"Room name",val:()=>it.title||it.name+"\u2019s race",chg:()=>{it.title=by()},act:()=>na("Room name",it.title,24,i=>{it.title=i},"host","Leave it empty to use your own name.")},{label:"Who can join",val:()=>it.pub?"Anyone":"Invite only",chg:()=>{it.pub=it.pub?0:1}},{label:"Back",act:()=>Mt("online")}],upd:()=>{Lt("#hn").textContent=it.pub?"Shows in the list of races for everyone to join. Voice chat is off.":"Only people with the invite or room code can join. Voice chat is available."},back:()=>Mt("online")}),edit:()=>({shade:1,html:`<div class="scr"><div class="edit"><label for="ed">${Ee(Xi.title)}</label><input id="ed" maxlength="${Xi.max}" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" value="${Ee(Xi.value)}"><p class="note">${Ee(Xi.hint||"")}</p></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Save",cls:"go",act:()=>{let i=Lt("#ed").value.replace(/[^\p{L}\p{N} '_.!\-]/gu,"").replace(/\s+/g," ").trim().slice(0,Xi.max);Xi.done(i),ii(),Mt(uo(Xi.from))}},{label:"Cancel",act:()=>Mt(uo(Xi.from))}],back:()=>Mt(uo(Xi.from))}),terms:()=>({shade:1,html:'<div class="scr"><h2>Before you race online</h2><p class="lead">Keep names and voice chat friendly. No abuse, hate, sexual content or cheating. You can block or report anyone from the room, and people who break the rules can be banned. You need to be 13 or over.</p><div class="menu flat">ROWS</div></div>',rows:[{label:"Agree and continue",cls:"go",act:()=>{it.terms=1,ii();let i=af;af="",i?dr(i):Mt("online")}},{label:"Read the full terms",act:()=>It.open(fn+"/terms")},{label:"Back",act:()=>Mt("home")}],back:()=>Mt("home")}),player:()=>{let i=(Dt.room?Dt.room.players:[]).find(e=>e.id===Zu)||{id:0,name:"Player",u:""},t=mr(i.u);return{shade:1,html:`<div class="scr"><h2>${Ee(dm(i))}</h2><p class="note">${Ee(me)}</p><div class="menu">ROWS</div></div>`,rows:[...i.voice?[{label:Me.muted.has(i.id)?"Unmute voice":"Mute voice",act:()=>{Me.muted.has(i.id)?Me.muted.delete(i.id):Me.muted.add(i.id),Mt("player")}}]:[],{label:t?"Unblock player":"Block player",act:()=>{it.blocked=t?it.blocked.filter(e=>e!==i.u):[...it.blocked,i.u].slice(-200),ii(),me=t?"Unblocked.":"Blocked. Their name is hidden, you won\u2019t hear them, and rooms they host won\u2019t show in your list.",lf(),Mt("player")}},{label:"Report player",act:()=>{me="",Mt("report")}},{label:"Back",act:()=>{me="",Mt(uo("room"))}}],back:()=>{me="",Mt(uo("room"))}}},report:()=>{let i=t=>()=>{Dt.send({t:"report",id:Zu,why:t}),me="Reported. Thank you. You can block them too.",Mt("player")};return{shade:1,html:'<div class="scr"><h2>What\u2019s wrong?</h2><div class="menu">ROWS</div></div>',rows:[{label:"Offensive name",act:i("name")},{label:"Abusive voice chat",act:i("voice")},{label:"Offensive room name",act:i("room")},{label:"Cheating",act:i("cheat")},{label:"Cancel",act:()=>Mt("player")}],back:()=>Mt("player")}},join:()=>({shade:1,cols:5,html:'<div class="scr"><h2>Room code</h2><p class="code" aria-live="polite"></p><div class="pad10">ROWS</div></div>',rows:[..."1234567890"].map(i=>({label:i,cls:"key",act:()=>{qn.length<6&&(qn+=i),qn.length===6&&dr(qn)}})).concat([{label:"Delete",cls:"key w2",act:()=>{qn=qn.slice(0,-1)}},{label:"Back",cls:"key w2",act:()=>Mt("online")}]),upd:()=>{Lt(".code").textContent=(qn+"\u2013\u2013\u2013\u2013\u2013\u2013").slice(0,6).replace(/(...)/,"$1 ")},back:()=>{qn?(qn=qn.slice(0,-1),Kn()):Mt("online")}}),wait:()=>({shade:1,html:`<div class="scr"><h2>Connecting</h2><p class="lead">${qn?"Joining room "+Ee(qn):"Opening a room"}</p><div class="menu flat">ROWS</div></div>`,rows:[{label:"Cancel",act:()=>{Dt.close(),Mt("online")}}],back:()=>{Dt.close(),Mt("online")}}),room:()=>{let i=Dt.room,t=i.host===Dt.id,e=i.phase!=="lobby",n=o=>l=>{let c={t:"room",track:i.track,cls:i.cls,fill:i.fill};c[o]=o==="fill"?1-c[o]:o==="track"?gn.step(i.track,l):(c[o]+l+3)%3,Dt.send(c)},s=[...t?[{label:"Start race",cls:"go",act:()=>Dt.send({t:"go"})},{label:"Track",val:()=>i.tname,chg:n("track")},{label:"Class",val:()=>Rn[i.cls].name,chg:n("cls")},{label:"Computer rivals",val:()=>i.fill?"Fill the grid":"None",chg:n("fill")}]:[],{...$c,chg:o=>{$c.chg(o),eh()}},...i.pub?[]:[{label:"Voice chat",val:()=>Me.on?"On":"Off",chg:async()=>{Me.on?Me.stop():await Me.start(),ve==="room"&&Kn()}}],{...Ju,chg:()=>{Ju.chg(),eh()},act:()=>na("Pilot name",it.name,14,o=>{of(o),eh()},"room")},...t?[{label:"Room name",act:()=>na("Room name",it.title||i.title,24,o=>{it.title=o,Dt.send({t:"room",track:i.track,cls:i.cls,fill:i.fill,title:o})},"room")}]:[],{label:"Invite friends",act:Ay},{label:"Leave room",act:()=>{Me.stop(),Dt.close(),me="",Mt("online")}}],r=s.length,a=i.players.map(o=>({label:o.name,ext:1,act:()=>{o.id!==Dt.id&&(Zu=o.id,me="",Mt("player"))}}));return{shade:1,html:`<div class="scr"><div class="split room"><div class="list">ROWS</div><div class="side"><p class="hd">${Ee(mr((i.players.find(o=>o.id===i.host)||{}).u)?"Room":i.title)}</p><p class="code">${Ee(i.code.replace(/(...)/,"$1 "))}</p><div class="ppl">${i.players.map((o,l)=>`<button class="row who${o.id===Dt.id?" me":""}" data-i="${r+l}"><b>${Em(o)}${Ee(dm(o))}</b><span>${o.voice?'<svg class="mic" viewBox="0 0 24 24" aria-label="Voice on"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V22h2v-3.1A7 7 0 0 0 19 12z"/></svg>':""}${o.racing?"Racing":o.id===i.host?"Host":o.ship?"Own ship":Gn[o.team]?Gn[o.team].name:""}</span></button>`).join("")}</div><p class="note bad">${Ee(me)}</p><p class="note" id="rn">${e?"A race is still running. The next one can start when everyone has finished.":t?i.players.length<2?i.pub?"Your race is in the public list. Wait for others, or start now against the computer.":"Private room. Send the invite. Tap a player to mute, block or report.":"":`${Ee(i.tname)}, ${Rn[i.cls].name} class. Waiting for the host to start.`}</p></div></div></div>`,rows:[...s,...a],live:()=>{let o=Dt.room;if(o&&o.auto&&o.phase==="lobby"){let l="Starts by itself in "+Math.max(0,Math.ceil((o.auto-Dt.now())/1e3))+" seconds";Lt("#rn").textContent!==l&&(Lt("#rn").textContent=l)}},back:()=>{Me.stop(),Dt.close(),me="",Mt("online")}}},settings:()=>({shade:1,html:'<div class="scr"><h2>Settings</h2><div class="split"><div class="list">ROWS</div><div><p style="margin-bottom:10px">Tilt right now</p><div class="live"><i></i></div><p id="padn" class="sub" style="margin-top:18px"></p></div></div></div>',rows:[{label:"Phone steering",val:()=>["Tilt","Touch"][it.steer],chg:ho("steer",2)},{label:"Tilt response",val:()=>["Gentle","Normal","Quick","Twitchy"][it.sens],chg:ho("sens",4)},{label:"Tilt centre",val:()=>Math.abs(it.zero)<.01?"Level":Math.round(it.zero*57)+"\xB0 offset",chg:()=>{it.zero=0},act:()=>It.calibrate(),tip:"Hold the phone how you like to play, then tap here."},{label:"Steering assist",val:()=>["Off","Light","Strong"][it.assist],chg:ho("assist",3)},{label:"Controller auto-thrust",val:()=>it.auto?"On":"Off",chg:um("auto")},{label:"Camera",val:()=>["Close","Far","Nose"][it.view],chg:ho("view",3)},{label:"Music",val:()=>it.music||"Off",chg:i=>{it.music=ze(it.music+i,0,10),jt.setVol(it)}},{label:"Effects",val:()=>it.fx||"Off",chg:i=>{it.fx=ze(it.fx+i,0,10),jt.setVol(it)}},{label:"Takedown replays",val:()=>it.replay?"On":"Off",chg:um("replay")},{label:"Vibration",val:()=>it.buzz?"On":"Off",chg:i=>{it.buzz=!it.buzz,It.buzz(60)}},{label:"Graphics",val:()=>["Fast","Full"][it.gfx],chg:i=>{it.gfx=1-it.gfx,ur=1,ln.dispose(),ln=new cr(Zi,it.gfx),ln.out.uniforms.bg.value=mt.th.bloom||1,Vs()}},{label:"Controls guide",act:()=>Mt("controls")},{label:"Done",cls:"go",act:()=>mm()}],live:()=>{Lt(".live i").style.left=ze(50+(It.rawTilt-it.zero)/.9*50,0,100)+"%";let i=(It.pad?"Controller connected: "+It.pad.replace(/\(.*/,""):"No controller connected. Pair it in Android\u2019s Bluetooth settings, or plug it in by USB.")+(It.hasTilt?"":" No tilt sensor found yet.");Lt("#padn").textContent!==i&&(Lt("#padn").textContent=i)},back:()=>mm()}),controls:()=>({shade:1,html:'<div class="scr"><h2>Controls</h2><div class="split" style="grid-template-columns:1fr 1fr"><div class="keys"><h3>Phone</h3><b>Tilt</b><span>Steer, like a wheel</span><b>Lower corners</b><span>Left and right airbrakes. Hold both to brake</span><b>Round button</b><span>Use the item you picked up</span><b>Green cross</b><span>Turn it into energy instead</span><b>Thrust</b><span>Automatic</span></div><div class="keys"><h3>Xbox controller</h3><b>Left stick</b><span>Steer</span><b>RT or A</b><span>Thrust</span><b>LB, RB</b><span>Airbrakes</span><b>LT</b><span>Brake</span><b>X</b><span>Use item</span><b>B</b><span>Absorb it as energy</span><b>Y</b><span>Change camera</span><b>Menu</b><span>Pause</span></div></div><div class="menu">ROWS</div></div>',rows:[{label:"Back",cls:"go",act:()=>Mt("settings")}],back:()=>Mt("settings")}),pause:()=>({shade:1,html:`<div class="scr"><h2>${aa?"Still racing":"Paused"}</h2><div class="menu">ROWS</div></div>`,rows:aa?[{label:"Resume",act:fo},{label:"Set tilt centre here",act:()=>{It.calibrate(),ii(),fo()}},{label:"Settings",act:()=>{Qc="pause",Mt("settings")}},{label:"Leave race",act:Ku}]:[{label:"Resume",act:fo},{label:"Set tilt centre here",act:()=>{It.calibrate(),ii(),fo()}},{label:"Restart",act:()=>Zc()},{label:"Settings",act:()=>{Qc="pause",Mt("settings")}},{label:"Leave race",act:po}],back:fo}),results:()=>{let i=nt.results(),t=nt.me;if(aa){let e=()=>`<tr><th></th><th>${Ee(mt.def.name)}</th><th>Time</th><th>Best lap</th><th>Takedowns</th></tr>`+nt.results().map((s,r)=>`<tr${s.ship.me?' class="me"':""}><td>${r+1}</td><td>${My(s.ship)}${Ee(s.ship.me?it.name:s.ship.name)}</td><td>${s.ship.finish?xn(s.time):s.ship.out?"Out of time":"Racing"}</td><td>${xn(s.best)}</td><td>${s.ship.tds||""}</td></tr>`).join(""),n=0;return{shade:1,html:`<div class="scr"><div class="split"><div><table class="tbl">${e()}</table></div><div style="display:flex;flex-direction:column;justify-content:space-between"><div><h2 id="rk">${go[t.rank]}</h2><p class="sub">${t.out?"The race closed 60 seconds after the winner.":dt.newBest?"New best lap: "+xn(dt.best):""}</p><p class="sub" id="news">${Ee(us)}</p></div><div class="menu">ROWS</div></div></div></div>`,rows:[{label:Dt.live?"Back to room":"Done",act:Ku},{label:"Main menu",act:po}],back:Ku,live:()=>{Jn-n>.5&&nt&&(n=Jn,Lt(".tbl").innerHTML=e(),Lt("#rk").textContent=go[nt.me.rank])}}}return{shade:1,html:`<div class="scr"><div class="split"><div><table class="tbl"><tr><th></th><th>${Ee(mt.def.name)}</th><th>Time</th><th>Best lap</th>${nt.trial?"":"<th>Takedowns</th>"}</tr>${nt.trial?t.laps.map((e,n)=>`<tr${e===Math.min(...t.laps)?' class="me"':""}><td>${n+1}</td><td>Lap</td><td>${xn(e)}</td><td></td></tr>`).join(""):i.map((e,n)=>`<tr${e.ship.me?' class="me"':""}><td>${n+1}</td><td>${Ee(e.ship.me?it.name:e.ship.name)}</td><td>${xn(e.time)}</td><td>${xn(e.best)}</td><td>${e.ship.tds||""}</td></tr>`).join("")}</table></div><div style="display:flex;flex-direction:column;justify-content:space-between"><div><h2>${nt.trial?xn(t.finish):go[t.rank]}</h2><p class="sub">${dt.newBest?"New best lap: "+xn(dt.best):"Your best lap: "+xn(dt.best)}</p><p class="sub" id="news">${Ee(us)}</p></div><div class="menu">ROWS</div></div></div></div>`,rows:[{label:"Race again",act:()=>Zc()},{label:"Next track",act:()=>{it.track=gn.step(it.track,1),ii(),Zc()}},{label:"Menu",act:po}],back:po}}};function mm(){ii(),nt&&(nt.assist=[0,.45,.8][it.assist]),Mt(Qc)}var dn=null,pr=0;function Mt(i){i==="home"&&$i&&!im&&(im=!0,i="update"),i==="online"&&$i&&7<$i.min&&(me="",i="update"),ve=i,i==="online"&&(rf=-99);let t=Lt("#ui");if(!i){t.innerHTML="",t.className="",t.hidden=!0,dn=null,Xe=[];return}dn=Pm[i](),Xe=dn.rows,He=i==="setup"?Xe.length-1:0,t.hidden=!1,t.className=dn.shade?"shade":"",t.innerHTML=dn.html.replace("ROWS",()=>Xe.filter(e=>!e.ext).map((e,n)=>e.val?yy(e,n):`<button class="row ${e.cls||""}" data-i="${n}">${e.label}</button>`).join("")),Kn()}function Kn(i){document.querySelectorAll("#ui .row").forEach((t,e)=>{t.classList.toggle("on",e===He);let n=Xe[e];n.val&&(t.querySelector("b").textContent=n.val()),i&&e===He&&t.scrollIntoView({block:"nearest"})}),dn&&dn.upd&&dn.upd()}var rh=i=>{let t=Xe[He];t&&t.chg&&(t.chg(i),jt.sfx("move"),ii(),ve&&Kn())},gf=()=>{let i=Xe[He];if(i)if(jt.sfx("ok"),i.act){let t=ve;i.act(),ve&&(i.val||ve===t&&dn.cols)&&Kn()}else i.chg&&rh(1)};Lt("#ui").addEventListener("click",i=>{let t=i.target.closest(".row");if(!t)return;It.mode==="pad"&&(It.mode="tilt"),He=+t.dataset.i;let e=i.target.closest("s");Kn(),e&&Xe[He].chg?rh(+e.dataset.d):gf()});function Py(){let i=It.nav,t=It.hit;if(dn){if(dn.cols){let e=(i.right?1:0)-(i.left?1:0)+(i.down?dn.cols:0)-(i.up?dn.cols:0);e&&(He=ze(He+e,0,Xe.length-1),jt.sfx("move"),Kn())}else(i.up||i.down)&&(He=(He+(i.down?1:-1)+Xe.length)%Xe.length,jt.sfx("move"),Kn(!0));i.left&&rh(-1),i.right&&rh(1),t.a||t.menu&&ve!=="pause"&&ve!=="home"?(It.hit={},gf()):(t.b||t.back||t.menu&&ve==="pause")&&(It.hit={},jt.sfx("back"),dn.back&&dn.back())}}function oa(){if(!(!nt||zn||nt.me.finish||nt.me.out||Bn)){if(aa){ve||(Lt("#hud").hidden=!0,Mt("pause"));return}zn=!0,Lt("#hud").hidden=!0,jt.engine(!1,0,0,0,0),Mt("pause")}}function fo(){zn=!1,Lt("#hud").hidden=!1,Mt(null),$n.n=0}function po(){Me.stop(),Dt.close(),It.lock(!1),Lt("#hud").hidden=!0,zn=!1,yo("Docking",()=>{mt.id!==it.track&&ps(it.track),Yi(),jt.play("menu"),Mt("home")})}function Zc(){yo(nh().name,()=>{mt.id!==it.track&&(ps(it.track),sh=null),uf()})}function yo(i,t){Bn=!0;let e=Lt("#veil");e.querySelector("span").textContent=i,e.className="",Lt("#ui").hidden=!0,setTimeout(()=>{t(),_o(),requestAnimationFrame(()=>{e.className="off",Bn=!1,la=performance.now(),$n.n=0})},380)}for(let[i,t]of[["#zl","l"],["#zr","r"]]){let e=Lt(i),n=()=>{It.touch[t]=!1,e.classList.remove("on")};e.addEventListener("pointerdown",s=>{It.mode="tilt";try{e.setPointerCapture(s.pointerId)}catch{}It.touch[t]=!0,e.classList.add("on")});for(let s of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(s,n)}Lt("#item").addEventListener("pointerdown",()=>{It.touchHit.x=1});Lt("#absorb").addEventListener("pointerdown",()=>{It.touchHit.b=1});Lt("#mic").addEventListener("pointerdown",Am);Lt("#pauseB").addEventListener("click",()=>{It.mode=It.mode==="pad"?"tilt":It.mode,oa()});addEventListener("keydown",i=>{ve==="join"&&/^\d$/.test(i.key)&&(Xe["1234567890".indexOf(i.key)].act(),ve==="join"&&Kn())});addEventListener("contextmenu",i=>i.preventDefault());var Im=()=>{jt.start(),It.ask()};addEventListener("pointerdown",Im);addEventListener("keydown",Im);document.addEventListener("visibilitychange",()=>{Me.hush(document.hidden),document.hidden?(oa(),jt.hold(!0)):(jt.hold(!1),la=performance.now())});window.perigeePause=()=>{Me.hush(!0),oa(),jt.hold(!0)};window.perigeeResume=()=>{Ie.sync(),ym(),Me.hush(!1),jt.hold(!1),la=performance.now()};addEventListener("resize",()=>Vs());var la=0,Jn=0,gm=9,xm=0,$n={n:0,t:0};function Iy(i){if(zn||Bn||!nt)return;if($n.n++,$n.n<40){$n.t=0;return}if($n.t+=i,$n.n<130)return;let t=$n.t/90;$n.n=39,$n.t=0,t>20.5&&ur>.5?(ur=Math.max(.5,ur*(t>30?.72:.85)),Vs(),$n.n=0):t>24&&it.gfx&&(it.gfx=0,ur=.8,ln.dispose(),ln=new cr(Zi,0),ln.out.uniforms.bg.value=mt.th.bloom||1,Vs(),ii(),$n.n=0)}var ju=!1;function Lm(i){if(Jn+=i,It.poll(i),It.pad&&!ju&&!nt&&Jn>1&&jt.sfx("pickup"),!It.pad&&ju&&It.mode==="pad"&&(It.mode="tilt",nt&&!zn&&oa()),ju=!!It.pad,Object.keys(It.hit).length&&jt.start(),Me.on&&(xm+=i)>.12){xm=0,Me.update(wy);let t=Me.mic?"on":"off";vn.mic!==t&&(vn.mic=t,Lt("#mic").className=t)}if(vn.mic!==void 0&&!Me.on&&(vn.mic=void 0,Lt("#mic").className=""),ve&&(Py(),dn&&dn.live&&dn.live()),!nt&&!Bn&&(gm+=i)>.5){gm=0;let t=It.link();t&&pf(t)}if(pr>0&&(pr-=i)<=0&&(pr=0,mt.id!==it.track)){let t=He,e=ve;!nt&&e&&yo(nh().name,()=>{ps(it.track),Yi(),Mt(e==="room"&&!Dt.live?"online":e==="wait"&&Dt.room?"room":e),He=Math.min(t,Xe.length-1),Kn()})}if(Ze.on&&nt&&!zn&&!Bn)if(Object.keys(It.hit).some(t=>t!=="up"&&t!=="down"))It.hit={},Ze.stop();else{_o(i);return}if(nt&&!zn&&!Bn){if(Ze.ease<1&&(Ze.ease=Math.min(1,Ze.ease+i*.9),i*=Ze.ease),!ve){It.hit.up&&Me.on&&Am();let t=It.hit;(t.menu||t.back)&&oa(),nt.me.out&&(t.x=t.b=0),t.x&&nt.use(nt.me),t.b&&nt.absorb(nt.me),(t.y||t.view)&&(it.view=(it.view+1)%3,ii()),nt.state==="grid"&&vn.mode!==It.mode&&(vn.mode=It.mode,Qu())}if(!zn){let t=nt.online&&(Dt.live||Dt.trying),e=t?(Dt.now()-Tm)/1e3:0;t&&nt.state==="grid"&&Math.abs(nt.count+e)>.1&&(nt.count=-e),t&&nt.state==="grid"&&e<-4?Lt("#hint").textContent="Waiting for everyone":t&&nt.state==="grid"&&Lt("#hint").textContent==="Waiting for everyone"&&Qu(),!nt.me.finish&&!nt.me.out&&Object.assign(nt.me.in,ve?{steer:0,thrust:0,abL:0,abR:0}:It.drive()),nt.update(i),t&&nt.state==="race"&&(nt.time=e),vy(),nt.state==="race"&&Ze.record(),nt.online&&Dt.tick(nt,i),nt.online&&!nt.me.finish&&!nt.me.out&&nt.ships.some(n=>n.pid&&!n.bot&&n.finish&&nt.time>n.finish+60)&&(nt.me.out=!0,nt.me.item=null,kn("Out of time",3),Dt.send({t:"done"}),wm(),dt.ending=2.5),_y(i),dt.ending&&(dt.ending-=i)<=0&&(dt.ending=0,Lt("#hud").hidden=!0,It.lock(!1),Mt("results"))}}_o(i)}function _o(i=0){if(mt){mt.u.time.value=Jn;{let t=nt?nt.me:en&&en.ship;if(t){let e=mt.track,n=Math.floor(e.wrap(t.dist)/e.ds/e.sunStep)%e.sunAt.length,s=e.cave(e.wrap(t.dist),t.x),r=e.sunAt[n]*s;mt.lit+=(r-mt.lit)*(i?1-Math.exp(-i*8):1),mt.sun.intensity=mt.th.sunPow*.55*(.1+.9*mt.lit)}}if(nt&&dt){let t=nt.me;if(Ze.on&&!zn){let e=Ze.step(i);Ze.on&&(Ze.camera(i||.016),jc(dt,Ze.ships,Jn,e))}else(!zn||i===0)&&(Sm(i||.016,Jn),jc(dt,nt.ships,Jn,zn?0:i),dt.pads.update(nt.time+Jn*0));Lt("#hud").hidden||(my(i),df.length&&xy()),dt.hit*=Math.exp(-i*3.5),ln.out.uniforms.hit.value=dt.hit,jt.engine(!zn&&!ve&&!Ze.on,t.vs/nt.cls.v,t.thrust,t.boostT>0,t.scrape)}else en&&(fr=en.sparks,dy(Jn),jc(en,[en.ship],Jn,i),jt.engine(!1,0,0,0,0),ln.out.uniforms.hit.value=0);mt.dust.u.cam.value.copy(se.position),mt.sky.group.position.copy(se.position),ln.out.uniforms.tm.value=Jn*60%100,se.updateMatrixWorld(),ln.render(si,se)}}function Dm(i){if(requestAnimationFrame(Dm),Bn&&!nt&&!en)return;let t=i-la;la=i,!(t<=0)&&(Iy(t),Lm(Math.min(t/1e3,.05)))}var Ly={get W(){return mt},get race(){return nt},get R(){return dt},get show(){return en},get scale(){return ur},set:it,sound:jt,input:It,renderer:Zi,scene:si,camera:se,tracks:gn,loadWorld:ps,clearRace:ra,makeField:mo,drawField:jc,raceCamera:Sm,glowC:bm,fmt:xn,ORD:go,esc:Ee,get mapPts(){return vo},mapPath:ff,eyes(i){ih=i},showField(i,t){ra(),en=mo(i),en.ship=t},startCouch(i){return ra(),Ze.clear(),aa=xo=!1,nt=new Ds(mt.track,{...i,couch:!0}),dt=mo(nt.ships),dt.pads=Vu(mt.track,nt,mt.th),si.add(dt.pads.group),dt.hit=0,dt.wrecks=0,jt.play(mt.def.theme),nt}};async function Dy(){try{await Promise.race([Promise.all([document.fonts.load("900 40px Archivo"),document.fonts.load("500 16px Archivo")]),new Promise(t=>setTimeout(t,2500))])}catch{}if(Jc=await Up(["cliff_c","cliff_n","basalt_c","basalt_n","icewall_c","icewall_n","sand_c","sand_n","ash_c","ash_n","snow_c","snow_n","rubble_c","rubble_n","crack"]),await new Promise(t=>setTimeout(t,60)),window.__tv){it.gfx=/Tizen|SMART-TV|SmartTV|Web0S|TV/i.test(navigator.userAgent)?0:1,ln.dispose(),ln=new cr(Zi,it.gfx),gn.find(it.track)||(it.track="rust"),ps(it.track),Vs=()=>{};let{TV:t}=await Promise.resolve().then(()=>(em(),tm));await t(Ly,ln);return}let i=!Wi&&new URLSearchParams(location.search).get("draft")&&gn.draft();if(i&&(it.track="draft"),ps(it.track),Yi(),Mt("home"),Wi&&jt.start(),jt.play("menu"),_o(),!Wi&&/^http/.test(location.protocol)){let t=new URLSearchParams(location.search).get("c");t&&pf("?c="+t)}Ie.sync(),ym(),gn.refresh().then(()=>{gn.find(it.track)||(it.track="rust"),ve==="setup"&&Kn()}),i&&(it.mode=0,Mt("setup")),Lt("#veil").className="off",la=performance.now(),window.__test||requestAnimationFrame(Dm),window.__ready=!0}window.__test&&(window.__g={sound:jt,N:Dt,A:Ie,tracks:gn,useCode:mf,get want(){return pr},S:Pm,V:Me,RP:Ze,openLink:pf,get rows(){return Xe},get list(){return Zn},act:gf,get loading(){return Bn},get race(){return nt},get R(){return dt},get W(){return mt},set:it,input:It,tick:Lm,go:Mt,startRace:uf,loadWorld:ps,showcase:Yi,frameOnce:_o,resize:Vs,pause:oa,toMenu:po,get screenId(){return ve},renderer:Zi,camera:se,get focus(){return He},rec:()=>dt.rec});Dy().catch(i=>{Lt("#veil span").textContent="Could not start: "+i.message+". Update Android System WebView in the Play Store and try again.",console.error(i)});})();
