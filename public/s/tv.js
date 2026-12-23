(()=>{var Vm=Object.defineProperty;var Ls=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var cd=(n,t)=>{for(var e in t)Vm(n,e,{get:t[e],enumerable:!0})};function Gm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function qm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function $a(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wp(){let n=$a("canvas");return n.style.display="block",n}function Yu(...n){let t="THREE."+n.shift();na?na("log",t,...n):console.log(t,...n)}function Sp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qt(...n){n=Sp(n);let t="THREE."+n.shift();if(na)na("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function $t(...n){n=Sp(n);let t="THREE."+n.shift();if(na)na("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ki(...n){let t=n.join(" ");t in hd||(hd[t]=!0,qt(...n))}function Tp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function So(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function xe(n,t,e){return Math.max(t,Math.min(e,n))}function Xm(n,t){return(n%t+t)%t}function $h(n,t,e){return(1-e)*n+e*t}function Qc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Zu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $m(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Zu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ym(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Zu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function Zm(){let n={enabled:!0,workingColorSpace:qa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qa]:{primaries:t,whitePoint:i,transfer:Xa,toXYZ:fd,fromXYZ:dd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:fd,fromXYZ:dd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}function vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Kh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}function eu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function cu(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){fr.fromArray(n,r);let o=s.x*Math.abs(fr.x)+s.y*Math.abs(fr.y)+s.z*Math.abs(fr.z),l=t.dot(fr),c=e.dot(fr),h=i.dot(fr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function fg(n,t,e,i,s,r,a,o){let l;if(t.side===_n?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===$s,o),l===null)return null;yl.copy(o),yl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(yl);return c<e.near||c>e.far?null:{distance:c,point:yl.clone(),object:n}}function _l(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,fl),n.getVertexAttribute("position",l,dl),n.getVertexAttribute("position",c,pl);let h=fg(n,t,e,i,fl,dl,pl,Ad);if(h){let u=new Y;Ja.getBarycoord(Ad,fl,dl,pl,u),s&&(n.getVertexAttribute("uv",o,ml),n.getVertexAttribute("uv",l,gl),n.getVertexAttribute("uv",c,xl),h.uv=new Yt().addScaledVector(ml,u.x).addScaledVector(gl,u.y).addScaledVector(xl,u.z)),r&&(n.getVertexAttribute("uv1",o,ml),n.getVertexAttribute("uv1",l,gl),n.getVertexAttribute("uv1",c,xl),h.uv1=new Yt().addScaledVector(ml,u.x).addScaledVector(gl,u.y).addScaledVector(xl,u.z)),a&&(n.getVertexAttribute("normal",o,Sd),n.getVertexAttribute("normal",l,Td),n.getVertexAttribute("normal",c,Ed),h.normal=new Y().addScaledVector(Sd,u.x).addScaledVector(Td,u.y).addScaledVector(Ed,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new Y,materialIndex:0};Ja.getNormal(fl,dl,pl,f.normal),h.face=f,h.barycoord=u}return h}function Sl(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Yl.fromBufferAttribute(o,s),Zl.fromBufferAttribute(o,r),e.distanceSqToSegment(Yl,Zl,mu,Ld)>i)return;mu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(mu);if(!(c<t.near||c>t.far))return{distance:c,point:Ld.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}function Fd(n,t,e,i,s,r,a){let o=bu.distanceSqToPoint(n);if(o<e){let l=new Y;bu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function _r(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(kd(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(kd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Fn(n){let t={};for(let e=0;e<n.length;e++){let i=_r(n[e]);for(let s in i)t[s]=i[s]}return t}function kd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function mg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ku(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}function Kr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Al(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Cp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function vg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function yg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Cp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=vg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Od(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Bd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function Qu(n,t,e,i){let s=Rg(i);switch(e){case Gu:return n*t;case vc:return n*t/s.components*s.byteLength;case yc:return n*t/s.components*s.byteLength;case Ks:return n*t*2/s.components*s.byteLength;case _c:return n*t*2/s.components*s.byteLength;case xo:return n*t*3/s.components*s.byteLength;case Oi:return n*t*4/s.components*s.byteLength;case bc:return n*t*4/s.components*s.byteLength;case vo:case yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _o:case bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wc:case Tc:return Math.max(n,16)*Math.max(t,8)/4;case Mc:case Sc:return Math.max(n,8)*Math.max(t,8)/2;case Ec:case Ac:case Cc:case Pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rc:case Mo:case Ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case kc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case qc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Xc:case $c:case Yc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Zc:case Kc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case wo:case Jc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rg(n){switch(n){case Yn:case zu:return{byteLength:1,components:1};case ha:case Hu:case Wn:return{byteLength:2,components:1};case gc:case xc:return{byteLength:2,components:4};case ki:case mc:case Gn:return{byteLength:4,components:1};case Vu:case go:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Wd,Tu,qd,fo,Xd,la,$s,_n,Un,xr,ca,Ys,Eu,Au,$d,vr,Yd,Zd,Kd,Jd,jd,Qd,tp,ep,Ru,Cu,np,ip,sp,rp,ap,op,lp,cp,hp,Dl,Nl,Ul,ta,Fl,kl,Ol,Bl,Pu,up,fp,_i,Iu,Lu,Du,Nu,Uu,Fu,ku,Ou,Ms,Zs,po,mo,ks,Zi,zl,$e,pc,Bu,Vn,dp,bi,Yn,zu,Hu,ha,mc,ki,Gn,Wn,gc,xc,yr,Vu,go,Gu,xo,Oi,Ji,ts,vc,yc,Ks,_c,bc,vo,yo,_o,bo,Mc,wc,Sc,Tc,Ec,Ac,Rc,Cc,Pc,Mo,Ic,Lc,Dc,Nc,Uc,Fc,kc,Oc,Bc,zc,Hc,Vc,Gc,Wc,qc,Xc,$c,Yc,Zc,Kc,wo,Jc,Wa,Hl,Il,xu,vu,yu,_u,pp,jc,mp,Bi,cn,qa,Xa,Te,Ll,gp,xp,vp,yp,Wu,_p,bp,qu,Xu,Mp,$u,gi,ea,Wm,hd,na,Ep,ji,Ln,Xh,Vl,tf,Yt,hn,ef,Y,Yh,ud,nf,te,Zh,fd,dd,ge,Br,Gl,Km,ia,Jm,Jh,wn,sf,Ce,Wl,Je,Ya,ql,dc,Qt,zr,Ri,jm,Qm,Ds,el,si,pd,md,yn,Za,tg,gd,Hr,ds,nl,ka,eg,ng,xd,vd,yd,_d,ig,Vr,jh,Qh,tu,Nn,Qe,sg,sa,Ap,Ci,hr,Bt,Dn,Ka,Di,Pi,ps,nu,ms,Gr,Wr,bd,iu,su,ru,au,ou,lu,Ja,xi,gs,Ii,il,qr,Xr,$r,Ns,Us,ur,Oa,sl,rl,fr,rg,rn,al,ag,ue,ra,aa,Xt,og,Ba,hu,vi,lg,mi,uu,Yr,ri,za,$i,ol,ll,ve,fu,cg,hg,Li,ug,Qi,xs,du,cl,hl,oa,Os,Md,dr,ul,wd,fl,dl,pl,Sd,Td,Ed,ml,gl,xl,pu,vl,Ad,yl,Ee,ja,Ni,Zr,Rd,bl,Cd,dg,Ha,Va,Sn,pr,pg,Ml,Bs,Pd,Xl,$l,Yl,Zl,Id,Ga,wl,mu,Ld,Kl,Dd,Nd,Qa,Jl,Ud,bu,Tl,El,zs,to,Ui,ys,eo,no,Fi,Hs,io,so,mr,ro,yi,ao,Vs,gr,Rp,gg,xg,ye,jl,Gs,Ql,tc,Ws,ec,nc,ic,sc,ai,qs,rc,ac,oc,oo,Xs,lc,cc,Pp,hc,lo,co,gu,zd,Hd,uc,Rl,Cl,Yi,_s,Fs,Vd,Gd,Hn,ho,Mu,uo,Jr,jr,bs,fc,Ju,_g,ju,bg,Mg,wg,Sg,Tg,Eg,Ag,Pl,wu,ze,Xb,rf,Su,af=Ls(()=>{Wd=0,Tu=1,qd=2,fo=1,Xd=2,la=3,$s=0,_n=1,Un=2,xr=0,ca=1,Ys=2,Eu=3,Au=4,$d=5,vr=100,Yd=101,Zd=102,Kd=103,Jd=104,jd=200,Qd=201,tp=202,ep=203,Ru=204,Cu=205,np=206,ip=207,sp=208,rp=209,ap=210,op=211,lp=212,cp=213,hp=214,Dl=0,Nl=1,Ul=2,ta=3,Fl=4,kl=5,Ol=6,Bl=7,Pu=0,up=1,fp=2,_i=0,Iu=1,Lu=2,Du=3,Nu=4,Uu=5,Fu=6,ku=7,Ou=300,Ms=301,Zs=302,po=303,mo=304,ks=1e3,Zi=1001,zl=1002,$e=1003,pc=1004,Bu=1005,Vn=1006,dp=1007,bi=1008,Yn=1009,zu=1010,Hu=1011,ha=1012,mc=1013,ki=1014,Gn=1015,Wn=1016,gc=1017,xc=1018,yr=1020,Vu=35902,go=35899,Gu=1021,xo=1022,Oi=1023,Ji=1026,ts=1027,vc=1028,yc=1029,Ks=1030,_c=1031,bc=1033,vo=33776,yo=33777,_o=33778,bo=33779,Mc=35840,wc=35841,Sc=35842,Tc=35843,Ec=36196,Ac=37492,Rc=37496,Cc=37488,Pc=37489,Mo=37490,Ic=37491,Lc=37808,Dc=37809,Nc=37810,Uc=37811,Fc=37812,kc=37813,Oc=37814,Bc=37815,zc=37816,Hc=37817,Vc=37818,Gc=37819,Wc=37820,qc=37821,Xc=36492,$c=36494,Yc=36495,Zc=36283,Kc=36284,wo=36285,Jc=36286,Wa=2300,Hl=2301,Il=2302,xu=2303,vu=2400,yu=2401,_u=2402,pp=3200,jc=0,mp=1,Bi="",cn="srgb",qa="srgb-linear",Xa="linear",Te="srgb",Ll=7680,gp=519,xp=512,vp=513,yp=514,Wu=515,_p=516,bp=517,qu=518,Xu=519,Mp=35044,$u="300 es",gi=2e3,ea=2001;Wm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wm.Float16Array=Float16Array);hd={},na=null;Ep={[Dl]:Dl,[Ul]:Ol,[Fl]:Fl,[ta]:kl,[Nl]:Nl,[Ol]:Ul,[Bl]:Bl,[kl]:ta},ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xh=Math.PI/180,Vl=180/Math.PI;tf=class tf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};tf.prototype.isVector2=!0;Yt=tf,hn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==d||h!==m){let g=l*f+c*d+h*m+u*v;g<0&&(f=-f,d=-d,m=-m,v=-v,g=-g);let x=1-o;if(g<.9995){let S=Math.acos(g),D=Math.sin(S);x=Math.sin(x*S)/D,o=Math.sin(o*S)/D,l=l*x+f*o,c=c*x+d*o,h=h*x+m*o,u=u*x+v*o}else{l=l*x+f*o,c=c*x+d*o,h=h*x+m*o,u=u*x+v*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ef=class ef{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ud.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Yh.copy(this).projectOnVector(t),this.sub(Yh)}reflect(t){return this.sub(Yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ef.prototype.isVector3=!0;Y=ef,Yh=new Y,ud=new hn,nf=class nf{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],v=s[0],g=s[3],x=s[6],S=s[1],D=s[4],A=s[7],M=s[2],T=s[5],p=s[8];return r[0]=a*v+o*S+l*M,r[3]=a*g+o*D+l*T,r[6]=a*x+o*A+l*p,r[1]=c*v+h*S+u*M,r[4]=c*g+h*D+u*T,r[7]=c*x+h*A+u*p,r[2]=f*v+d*S+m*M,r[5]=f*g+d*D+m*T,r[8]=f*x+d*A+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zh.makeScale(t,e)),this}rotate(t){return Ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zh.makeRotation(-t)),this}translate(t,e){return Ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};nf.prototype.isMatrix3=!0;te=nf,Zh=new te,fd=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dd=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ge=Zm();Gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Br===void 0&&(Br=$a("canvas")),Br.width=t.width,Br.height=t.height;let s=Br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Br}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$a("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vs(e[i]/255)*255):e[i]=vs(e[i]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Km=0,ia=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=So(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Kh(s[a].image)):r.push(Kh(s[a]))}else r=Kh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};Jm=0,Jh=new Y,wn=class n extends ji{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Zi,s=Zi,r=Vn,a=bi,o=Oi,l=Yn,c=n.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=So(),this.name="",this.source=new ia(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jh).x}get height(){return this.source.getSize(Jh).y}get depth(){return this.source.getSize(Jh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ks:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ks:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Ou;wn.DEFAULT_ANISOTROPY=1;sf=class sf{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],g=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let D=(c+1)/2,A=(d+1)/2,M=(x+1)/2,T=(h+f)/4,p=(u+v)/4,_=(m+g)/4;return D>A&&D>M?D<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(D),s=T/i,r=p/i):A>M?A<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),i=T/s,r=_/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=p/r,s=_/r),this.set(i,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(u-v)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sf.prototype.isVector4=!0;Ce=sf,Wl=class extends ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ia(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends Wl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ya=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ql=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},dc=class dc{constructor(t,e,i,s,r,a,o,l,c,h,u,f,d,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,d,m,v,g)}set(t,e,i,s,r,a,o,l,c,h,u,f,d,m,v,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=m,x[11]=v,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/zr.setFromMatrixColumn(t,0).length(),r=1/zr.setFromMatrixColumn(t,1).length(),a=1/zr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f+v*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jm,t,Qm)}lookAt(t,e,i){let s=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),Ds.crossVectors(i,si),Ds.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Ds.crossVectors(i,si)),Ds.normalize(),el.crossVectors(si,Ds),s[0]=Ds.x,s[4]=el.x,s[8]=si.x,s[1]=Ds.y,s[5]=el.y,s[9]=si.y,s[2]=Ds.z,s[6]=el.z,s[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],v=i[6],g=i[10],x=i[14],S=i[3],D=i[7],A=i[11],M=i[15],T=s[0],p=s[4],_=s[8],y=s[12],b=s[1],R=s[5],P=s[9],L=s[13],F=s[2],k=s[6],B=s[10],N=s[14],q=s[3],z=s[7],j=s[11],ut=s[15];return r[0]=a*T+o*b+l*F+c*q,r[4]=a*p+o*R+l*k+c*z,r[8]=a*_+o*P+l*B+c*j,r[12]=a*y+o*L+l*N+c*ut,r[1]=h*T+u*b+f*F+d*q,r[5]=h*p+u*R+f*k+d*z,r[9]=h*_+u*P+f*B+d*j,r[13]=h*y+u*L+f*N+d*ut,r[2]=m*T+v*b+g*F+x*q,r[6]=m*p+v*R+g*k+x*z,r[10]=m*_+v*P+g*B+x*j,r[14]=m*y+v*L+g*N+x*ut,r[3]=S*T+D*b+A*F+M*q,r[7]=S*p+D*R+A*k+M*z,r[11]=S*_+D*P+A*B+M*j,r[15]=S*y+D*L+A*N+M*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],v=t[7],g=t[11],x=t[15],S=l*d-c*f,D=o*d-c*u,A=o*f-l*u,M=a*d-c*h,T=a*f-l*h,p=a*u-o*h;return e*(v*S-g*D+x*A)-i*(m*S-g*M+x*T)+s*(m*D-v*M+x*p)-r*(m*A-v*T+g*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],v=t[13],g=t[14],x=t[15],S=e*o-i*a,D=e*l-s*a,A=e*c-r*a,M=i*l-s*o,T=i*c-r*o,p=s*c-r*l,_=h*v-u*m,y=h*g-f*m,b=h*x-d*m,R=u*g-f*v,P=u*x-d*v,L=f*x-d*g,F=S*L-D*P+A*R+M*b-T*y+p*_;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/F;return t[0]=(o*L-l*P+c*R)*k,t[1]=(s*P-i*L-r*R)*k,t[2]=(v*p-g*T+x*M)*k,t[3]=(f*T-u*p-d*M)*k,t[4]=(l*b-a*L-c*y)*k,t[5]=(e*L-s*b+r*y)*k,t[6]=(g*A-m*p-x*D)*k,t[7]=(h*p-f*A+d*D)*k,t[8]=(a*P-o*b+c*_)*k,t[9]=(i*b-e*P-r*_)*k,t[10]=(m*T-v*A+x*S)*k,t[11]=(u*A-h*T-d*S)*k,t[12]=(o*y-a*R-l*_)*k,t[13]=(e*R-i*y+s*_)*k,t[14]=(v*D-m*M-g*S)*k,t[15]=(h*M-u*D+f*S)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,v=a*h,g=a*u,x=o*u,S=l*c,D=l*h,A=l*u,M=i.x,T=i.y,p=i.z;return s[0]=(1-(v+x))*M,s[1]=(d+A)*M,s[2]=(m-D)*M,s[3]=0,s[4]=(d-A)*T,s[5]=(1-(f+x))*T,s[6]=(g+S)*T,s[7]=0,s[8]=(m+D)*p,s[9]=(g-S)*p,s[10]=(1-(f+v))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=zr.set(s[0],s[1],s[2]).length(),o=zr.set(s[4],s[5],s[6]).length(),l=zr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ri.copy(this);let c=1/a,h=1/o,u=1/l;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=u,Ri.elements[9]*=u,Ri.elements[10]*=u,e.setFromRotationMatrix(Ri),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=gi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===gi)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ea)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=gi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===gi)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===ea)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};dc.prototype.isMatrix4=!0;Qt=dc,zr=new Y,Ri=new Qt,jm=new Y(0,0,0),Qm=new Y(1,1,1),Ds=new Y,el=new Y,si=new Y,pd=new Qt,md=new hn,yn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return md.setFromEuler(this),this.setFromQuaternion(md,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";Za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tg=0,gd=new Y,Hr=new hn,ds=new Qt,nl=new Y,ka=new Y,eg=new Y,ng=new hn,xd=new Y(1,0,0),vd=new Y(0,1,0),yd=new Y(0,0,1),_d={type:"added"},ig={type:"removed"},Vr={type:"childadded",child:null},jh={type:"childremoved",child:null},Qh=!0,tu=!0,Nn=class n extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Y,e=new yn,i=new hn,s=new Y(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new te}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=Qh,this.matrixWorldAutoUpdate=tu,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.premultiply(Hr),this}rotateX(t){return this.rotateOnAxis(xd,t)}rotateY(t){return this.rotateOnAxis(vd,t)}rotateZ(t){return this.rotateOnAxis(yd,t)}translateOnAxis(t,e){return gd.copy(t).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xd,t)}translateY(t){return this.translateOnAxis(vd,t)}translateZ(t){return this.translateOnAxis(yd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?nl.copy(t):nl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(ka,nl,this.up):ds.lookAt(nl,ka,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),Hr.setFromRotationMatrix(ds),this.quaternion.premultiply(Hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_d),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ig),jh.child=t,this.dispatchEvent(jh),jh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_d),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,t,eg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,ng,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tu=t}};Nn.DEFAULT_UP=new Y(0,1,0);Qe=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},sg={type:"move"},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),x=this._getHandJoint(c,v);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},hr={h:0,s:0,l:0};Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ge.workingColorSpace){if(t=Xm(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=eu(a,r,t+1/3),this.g=eu(a,r,t),this.b=eu(a,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function i(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let i=Ap[t.toLowerCase()];return i!==void 0?this.setHex(i,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}copyLinearToSRGB(t){return this.r=Qr(t.r),this.g=Qr(t.g),this.b=Qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return ge.workingToColorSpace(Dn.copy(this),t),Math.round(xe(Dn.r*255,0,255))*65536+Math.round(xe(Dn.g*255,0,255))*256+Math.round(xe(Dn.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(Dn.copy(this),e);let i=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=cn){ge.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,i=Dn.g,s=Dn.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(hr),Ci.s===0&&(Ci.h=hr.h),hr.s===0&&(hr.h=Ci.h);let i=$h(Ci.h,hr.h,e),s=$h(Ci.s,hr.s,e),r=$h(Ci.l,hr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Bt;Bt.NAMES=Ap;Ka=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Di=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pi=new Y,ps=new Y,nu=new Y,ms=new Y,Gr=new Y,Wr=new Y,bd=new Y,iu=new Y,su=new Y,ru=new Y,au=new Ce,ou=new Ce,lu=new Ce,Ja=class n{constructor(t=new Y,e=new Y,i=new Y){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pi.subVectors(t,e),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pi.subVectors(s,e),ps.subVectors(i,e),nu.subVectors(t,e);let a=Pi.dot(Pi),o=Pi.dot(ps),l=Pi.dot(nu),c=ps.dot(ps),h=ps.dot(nu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ms.x),l.addScaledVector(a,ms.y),l.addScaledVector(o,ms.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return au.setScalar(0),ou.setScalar(0),lu.setScalar(0),au.fromBufferAttribute(t,e),ou.fromBufferAttribute(t,i),lu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(au,r.x),a.addScaledVector(ou,r.y),a.addScaledVector(lu,r.z),a}static isFrontFacing(t,e,i,s){return Pi.subVectors(i,e),ps.subVectors(t,e),Pi.cross(ps).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Pi.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Gr.subVectors(s,i),Wr.subVectors(r,i),iu.subVectors(t,i);let l=Gr.dot(iu),c=Wr.dot(iu);if(l<=0&&c<=0)return e.copy(i);su.subVectors(t,s);let h=Gr.dot(su),u=Wr.dot(su);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Gr,a);ru.subVectors(t,r);let d=Gr.dot(ru),m=Wr.dot(ru);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Wr,o);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return bd.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(bd,o);let x=1/(g+v+f);return a=v*x,o=f*x,e.copy(i).addScaledVector(Gr,a).addScaledVector(Wr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xi=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ii):Ii.fromBufferAttribute(r,a),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),il.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),il.copy(i.boundingBox)),il.applyMatrix4(t.matrixWorld),this.union(il)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Oa),sl.subVectors(this.max,Oa),qr.subVectors(t.a,Oa),Xr.subVectors(t.b,Oa),$r.subVectors(t.c,Oa),!cu(rg,qr,Xr,$r,sl)))return!1;Ns.subVectors(Xr,qr),Us.subVectors($r,Xr),ur.subVectors(qr,$r);let e=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-ur.z,ur.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,ur.z,0,-ur.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-ur.y,ur.x,0];return cu(e,qr,Xr,$r,sl)?(rl.crossVectors(Ns,Us),e=[rl.x,rl.y,rl.z],cu(e,qr,Xr,$r,sl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gs=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ii=new Y,il=new xi,qr=new Y,Xr=new Y,$r=new Y,Ns=new Y,Us=new Y,ur=new Y,Oa=new Y,sl=new Y,rl=new Y,fr=new Y,rg=[1,0,0,0,1,0,0,0,1];rn=new Y,al=new Yt,ag=0,ue=class extends ji{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ag++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Mp,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=t!==void 0?Zu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)al.fromBufferAttribute(this,e),al.applyMatrix3(t),this.setXY(e,al.x,al.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$m(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ym(t,this.array)}},ra=class extends ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}},aa=class extends ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Xt=class extends ue{constructor(t,e,i){super(new Float32Array(t),e,i)}},og=new xi,Ba=new Y,hu=new Y,vi=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):og.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ba.subVectors(t,this.center);let e=Ba.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ba,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ba.copy(t.center).add(hu)),this.expandByPoint(Ba.copy(t.center).sub(hu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},lg=0,mi=new Qt,uu=new Nn,Yr=new Y,ri=new xi,za=new xi,$i=new Y,ol=new Y,ll=new Y,ve=class n extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gm(t)?aa:ra)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,i){return mi.makeTranslation(t,e,i),this.applyMatrix4(mi),this}scale(t,e,i){return mi.makeScale(t,e,i),this.applyMatrix4(mi),this}lookAt(t){return uu.lookAt(t),uu.updateMatrix(),this.applyMatrix4(uu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(ol.addVectors(this.boundingBox.min,ri.min),ll.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(ol),this.boundingBox.expandByPoint(ll)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];za.setFromBufferAttribute(o),this.morphTargetsRelative?(ol.addVectors(ri.min,za.min),ll.addVectors(ri.max,za.max),ri.expandByPoint(ol),ri.expandByPoint(ll)):(ri.expandByPoint(za.min),ri.expandByPoint(za.max))}ri.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)$i.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared($i));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$i.fromBufferAttribute(o,c),l&&(Yr.fromBufferAttribute(t,c),$i.add(Yr)),s=Math.max(s,i.distanceToSquared($i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ue(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let y=0;y<i.count;y++)o[y]=new Y,l[y]=new Y;let h=new Y,u=new Y,f=new Y,d=new Yt,m=new Yt,v=new Yt,g=new Y,x=new Y;function S(y,b,R){c[y]=c[b]=c[R]=1,h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,R),d.fromBufferAttribute(r,y),m.fromBufferAttribute(r,b),v.fromBufferAttribute(r,R),u.sub(h),f.sub(h),m.sub(d),v.sub(d);let P=1/(m.x*v.y-v.x*m.y);isFinite(P)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(P),x.copy(f).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(P),o[y].add(g),o[b].add(g),o[R].add(g),l[y].add(x),l[b].add(x),l[R].add(x))}let D=this.groups;D.length===0&&(D=[{start:0,count:t.count}]);for(let y=0,b=D.length;y<b;++y){let R=D[y],P=R.start,L=R.count;for(let F=P,k=Math.min(t.count,P+L);F<k;F+=3)S(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let A=new Y,M=new Y,T=new Y,p=new Y;function _(y){T.fromBufferAttribute(s,y),p.copy(T);let b=o[y];A.copy(b),A.sub(T.multiplyScalar(T.dot(b))).normalize(),A.lengthSq()===0&&(Math.abs(p.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(p,A).normalize()),M.crossVectors(p,b);let P=M.dot(l[y])<0?-1:1;a.setXYZW(y,A.x,A.y,A.z,P)}for(let y=0,b=i.count;y<b;++y)c[y]&&_(y);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,u=new Y;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$i.fromBufferAttribute(t,e),$i.normalize(),t.setXYZ(e,$i.x,$i.y,$i.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let x=0;x<h;x++)f[m++]=c[d++]}return new ue(f,h,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fu=new Y,cg=new Y,hg=new te,Li=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=fu.subVectors(i,e).cross(cg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(fu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||hg.getNormalMatrix(t),s=this.coplanarPoint(fu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ug=0,Qi=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=So(),this.name="",this.type="Material",this.blending=ca,this.side=$s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ru,this.blendDst=Cu,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ll,this.stencilZFail=Ll,this.stencilZPass=Ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Li().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Yt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xs=new Y,du=new Y,cl=new Y,hl=new Y,oa=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xs.copy(this.origin).addScaledVector(this.direction,e),xs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){du.copy(t).add(e).multiplyScalar(.5),cl.copy(e).sub(t).normalize(),hl.copy(this.origin).sub(du);let r=t.distanceTo(e)*.5,a=-this.direction.dot(cl),o=hl.dot(this.direction),l=-hl.dot(cl),c=hl.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(du).addScaledVector(cl,f),d}intersectSphere(t,e){if(t.radius<0)return null;xs.subVectors(t.center,this.origin);let i=xs.dot(this.direction),s=xs.dot(xs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,xs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,v=e.y-a.y,g=e.z-a.z,x=i.x-a.x,S=i.y-a.y,D=i.z-a.z,A=Math.abs(l),M=Math.abs(c),T=Math.abs(h),p,_,y,b,R,P,L,F,k,B,N,q;if(A>=M&&A>=T?(y=l,P=u,k=m,q=x,l>=0?(p=c,_=h,b=f,R=d,L=v,F=g,B=S,N=D):(p=h,_=c,b=d,R=f,L=g,F=v,B=D,N=S)):M>=T?(y=c,P=f,k=v,q=S,c>=0?(p=h,_=l,b=d,R=u,L=g,F=m,B=D,N=x):(p=l,_=h,b=u,R=d,L=m,F=g,B=x,N=D)):(y=h,P=d,k=g,q=D,h>=0?(p=l,_=c,b=u,R=f,L=m,F=v,B=x,N=S):(p=c,_=l,b=f,R=u,L=v,F=m,B=S,N=x)),y===0)return null;let z=p/y,j=_/y,ut=1/y,yt=b-z*P,Rt=R-j*P,ot=L-z*k,Mt=F-j*k,At=B-z*q,Ot=N-j*q,wt=At*Mt-Ot*ot,Gt=yt*Ot-Rt*At,Pe=ot*Rt-Mt*yt;if(s){if(wt<0||Gt<0||Pe<0)return null}else if((wt<0||Gt<0||Pe<0)&&(wt>0||Gt>0||Pe>0))return null;let Ht=wt+Gt+Pe;if(Ht===0)return null;let oe=ut*(wt*P+Gt*k+Pe*q);return(Ht>0?oe<0:oe>0)?null:this.at(oe/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Os=class extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Md=new Qt,dr=new oa,ul=new vi,wd=new Y,fl=new Y,dl=new Y,pl=new Y,Sd=new Y,Td=new Y,Ed=new Y,ml=new Yt,gl=new Yt,xl=new Yt,pu=new Ce,vl=new Ce,Ad=new Y,yl=new Y,Ee=class extends Nn{constructor(t=new ve,e=new Os){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){vl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(pu.fromBufferAttribute(a[c],e),o?vl.addScaledVector(pu,u):vl.addScaledVector(pu.sub(i),u))}i.add(vl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ul.copy(i.boundingSphere),ul.applyMatrix4(r),dr.copy(t.ray).recast(t.near),!(ul.containsPoint(dr.origin)===!1&&(dr.intersectSphere(ul,wd)===null||dr.origin.distanceToSquared(wd)>(t.far-t.near)**2))&&(Md.copy(r).invert(),dr.copy(t.ray).applyMatrix4(Md),!(i.boundingBox!==null&&dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,dr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let g=f[m],x=a[g.materialIndex],S=Math.max(g.start,d.start),D=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let A=S,M=D;A<M;A+=3){let T=o.getX(A),p=o.getX(A+1),_=o.getX(A+2);s=_l(this,x,t,i,c,h,u,T,p,_),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,x=v;g<x;g+=3){let S=o.getX(g),D=o.getX(g+1),A=o.getX(g+2);s=_l(this,a,t,i,c,h,u,S,D,A),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let g=f[m],x=a[g.materialIndex],S=Math.max(g.start,d.start),D=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let A=S,M=D;A<M;A+=3){let T=A,p=A+1,_=A+2;s=_l(this,x,t,i,c,h,u,T,p,_),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,x=v;g<x;g+=3){let S=g,D=g+1,A=g+2;s=_l(this,a,t,i,c,h,u,S,D,A),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};ja=class extends wn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=$e,h=$e,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ni=class extends ue{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zr=new Qt,Rd=new Qt,bl=[],Cd=new xi,dg=new Qt,Ha=new Ee,Va=new vi,Sn=class extends Ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,dg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zr),Cd.copy(t.boundingBox).applyMatrix4(Zr),this.boundingBox.union(Cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zr),Va.copy(t.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(Va)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ha.geometry=this.geometry,Ha.material=this.material,Ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Va.copy(this.boundingSphere),Va.applyMatrix4(i),t.ray.intersectsSphere(Va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zr),Rd.multiplyMatrices(i,Zr),Ha.matrixWorld=Rd,Ha.raycast(t,bl);for(let a=0,o=bl.length;a<o;a++){let l=bl[a];l.instanceId=r,l.object=this,e.push(l)}bl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ja(new Float32Array(s*this.count),s,this.count,vc,Gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},pr=new vi,pg=new Yt(.5,.5),Ml=new Y,Bs=class{constructor(t=new Li,e=new Li,i=new Li,s=new Li,r=new Li,a=new Li){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],v=r[9],g=r[10],x=r[11],S=r[12],D=r[13],A=r[14],M=r[15];if(s[0].setComponents(c-a,d-h,x-m,M-S).normalize(),s[1].setComponents(c+a,d+h,x+m,M+S).normalize(),s[2].setComponents(c+o,d+u,x+v,M+D).normalize(),s[3].setComponents(c-o,d-u,x-v,M-D).normalize(),i)s[4].setComponents(l,f,g,A).normalize(),s[5].setComponents(c-l,d-f,x-g,M-A).normalize();else if(s[4].setComponents(c-l,d-f,x-g,M-A).normalize(),e===gi)s[5].setComponents(c+l,d+f,x+g,M+A).normalize();else if(e===ea)s[5].setComponents(l,f,g,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(t){pr.center.set(0,0,0);let e=pg.distanceTo(t.center);return pr.radius=.7071067811865476+e,pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ml.x=s.normal.x>0?t.max.x:t.min.x,Ml.y=s.normal.y>0?t.max.y:t.min.y,Ml.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pd=new Qt,Xl=class n{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Bs),i[s].setFromProjectionMatrix(Pd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}},$l=class extends Qi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Yl=new Y,Zl=new Y,Id=new Qt,Ga=new oa,wl=new vi,mu=new Y,Ld=new Y,Kl=class extends Nn{constructor(t=new ve,e=new $l){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Yl.fromBufferAttribute(e,s-1),Zl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Yl.distanceTo(Zl);t.setAttribute("lineDistance",new Xt(i,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(s),wl.radius+=r,t.ray.intersectsSphere(wl)===!1)return;Id.copy(s).invert(),Ga.copy(t.ray).applyMatrix4(Id);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){let x=h.getX(v),S=h.getX(v+1),D=Sl(this,t,Ga,l,x,S,v);D&&e.push(D)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(d),x=Sl(this,t,Ga,l,v,g,m-1);x&&e.push(x)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){let x=Sl(this,t,Ga,l,v,v+1,v);x&&e.push(x)}if(this.isLineLoop){let v=Sl(this,t,Ga,l,m-1,d,m-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Dd=new Y,Nd=new Y,Qa=class extends Kl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Dd.fromBufferAttribute(e,s),Nd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Dd.distanceTo(Nd);t.setAttribute("lineDistance",new Xt(i,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Jl=class extends Qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ud=new Qt,bu=new oa,Tl=new vi,El=new Y,zs=class extends Nn{constructor(t=new ve,e=new Jl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tl.copy(i.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,t.ray.intersectsSphere(Tl)===!1)return;Ud.copy(s).invert(),bu.copy(t.ray).applyMatrix4(Ud);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,v=d;m<v;m++){let g=c.getX(m);El.fromBufferAttribute(u,g),Fd(El,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,v=d;m<v;m++)El.fromBufferAttribute(u,m),Fd(El,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};to=class extends wn{constructor(t=[],e=Ms,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ui=class extends wn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ys=class extends wn{constructor(t,e,i=ki,s,r,a,o=$e,l=$e,c,h=Ji,u=1){if(h!==Ji&&h!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ia(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},eo=class extends ys{constructor(t,e=ki,i=Ms,s,r,a=$e,o=$e,l,c=Ji){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},no=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fi=class n extends ve{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function m(v,g,x,S,D,A,M,T,p,_,y){let b=A/p,R=M/_,P=A/2,L=M/2,F=T/2,k=p+1,B=_+1,N=0,q=0,z=new Y;for(let j=0;j<B;j++){let ut=j*R-L;for(let yt=0;yt<k;yt++){let Rt=yt*b-P;z[v]=Rt*S,z[g]=ut*D,z[x]=F,c.push(z.x,z.y,z.z),z[v]=0,z[g]=0,z[x]=T>0?1:-1,h.push(z.x,z.y,z.z),u.push(yt/p),u.push(1-j/_),N+=1}}for(let j=0;j<_;j++)for(let ut=0;ut<p;ut++){let yt=f+ut+k*j,Rt=f+ut+k*(j+1),ot=f+(ut+1)+k*(j+1),Mt=f+(ut+1)+k*j;l.push(yt,Rt,Mt),l.push(Rt,ot,Mt),q+=6}o.addGroup(d,q,y),d+=q,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Hs=class n extends ve{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,v=[],g=i/2,x=0;S(),a===!1&&(t>0&&D(!0),e>0&&D(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function S(){let A=new Y,M=new Y,T=0,p=(e-t)/i;for(let _=0;_<=r;_++){let y=[],b=_/r,R=b*(e-t)+t;for(let P=0;P<=s;P++){let L=P/s,F=L*l+o,k=Math.sin(F),B=Math.cos(F);M.x=R*k,M.y=-b*i+g,M.z=R*B,u.push(M.x,M.y,M.z),A.set(k,p,B).normalize(),f.push(A.x,A.y,A.z),d.push(L,1-b),y.push(m++)}v.push(y)}for(let _=0;_<s;_++)for(let y=0;y<r;y++){let b=v[y][_],R=v[y+1][_],P=v[y+1][_+1],L=v[y][_+1];(t>0||y!==0)&&(h.push(b,R,L),T+=3),(e>0||y!==r-1)&&(h.push(R,P,L),T+=3)}c.addGroup(x,T,0),x+=T}function D(A){let M=m,T=new Yt,p=new Y,_=0,y=A===!0?t:e,b=A===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;let R=m;for(let P=0;P<=s;P++){let F=P/s*l+o,k=Math.cos(F),B=Math.sin(F);p.x=y*B,p.y=g*b,p.z=y*k,u.push(p.x,p.y,p.z),f.push(0,b,0),T.x=k*.5+.5,T.y=B*.5*b+.5,d.push(T.x,T.y),m++}for(let P=0;P<s;P++){let L=M+P,F=R+P;A===!0?h.push(F,F+1,L):h.push(F+1,F,L),_+=3}c.addGroup(x,_,A===!0?1:2),x+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},io=class n extends Hs{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},so=class n extends ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let D=new Y,A=new Y,M=new Y;for(let T=0;T<e.length;T+=3)d(e[T+0],D),d(e[T+1],A),d(e[T+2],M),l(D,A,M,S)}function l(S,D,A,M){let T=M+1,p=[];for(let _=0;_<=T;_++){p[_]=[];let y=S.clone().lerp(A,_/T),b=D.clone().lerp(A,_/T),R=T-_;for(let P=0;P<=R;P++)P===0&&_===T?p[_][P]=y:p[_][P]=y.clone().lerp(b,P/R)}for(let _=0;_<T;_++)for(let y=0;y<2*(T-_)-1;y++){let b=Math.floor(y/2);y%2===0?(f(p[_][b+1]),f(p[_+1][b]),f(p[_][b])):(f(p[_][b+1]),f(p[_+1][b+1]),f(p[_+1][b]))}}function c(S){let D=new Y;for(let A=0;A<r.length;A+=3)D.x=r[A+0],D.y=r[A+1],D.z=r[A+2],D.normalize().multiplyScalar(S),r[A+0]=D.x,r[A+1]=D.y,r[A+2]=D.z}function h(){let S=new Y;for(let D=0;D<r.length;D+=3){S.x=r[D+0],S.y=r[D+1],S.z=r[D+2];let A=g(S)/2/Math.PI+.5,M=x(S)/Math.PI+.5;a.push(A,1-M)}m(),u()}function u(){for(let S=0;S<a.length;S+=6){let D=a[S+0],A=a[S+2],M=a[S+4],T=Math.max(D,A,M),p=Math.min(D,A,M);T>.9&&p<.1&&(D<.2&&(a[S+0]+=1),A<.2&&(a[S+2]+=1),M<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,D){let A=S*3;D.x=t[A+0],D.y=t[A+1],D.z=t[A+2]}function m(){let S=new Y,D=new Y,A=new Y,M=new Y,T=new Yt,p=new Yt,_=new Yt;for(let y=0,b=0;y<r.length;y+=9,b+=6){S.set(r[y+0],r[y+1],r[y+2]),D.set(r[y+3],r[y+4],r[y+5]),A.set(r[y+6],r[y+7],r[y+8]),T.set(a[b+0],a[b+1]),p.set(a[b+2],a[b+3]),_.set(a[b+4],a[b+5]),M.copy(S).add(D).add(A).divideScalar(3);let R=g(M);v(T,b+0,S,R),v(p,b+2,D,R),v(_,b+4,A,R)}}function v(S,D,A,M){M<0&&S.x===1&&(a[D]=S.x-1),A.x===0&&A.z===0&&(a[D]=M/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function x(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},mr=class n extends so{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ro=class n extends so{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},yi=class n extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],v=[],g=[];for(let x=0;x<h;x++){let S=x*f-a;for(let D=0;D<c;D++){let A=D*u-r;m.push(A,-S,0),v.push(0,0,1),g.push(D/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let S=0;S<o;S++){let D=S+c*x,A=S+c*(x+1),M=S+1+c*(x+1),T=S+1+c*x;d.push(D,A,T),d.push(A,M,T)}this.setIndex(d),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ao=class n extends ve{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new Y,m=new Yt;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let x=r+g/i*a;d.x=u*Math.cos(x),d.y=u*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let v=0;v<s;v++){let g=v*(i+1);for(let x=0;x<i;x++){let S=x+g,D=S,A=S+i+1,M=S+i+2,T=S+1;o.push(D,A,T),o.push(A,M,T)}}this.setIndex(o),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Vs=class n extends ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new Y,f=new Y,d=[],m=[],v=[],g=[];for(let x=0;x<=i;x++){let S=[],D=x/i,A=a+D*o,M=t*Math.cos(A),T=Math.sqrt(t*t-M*M),p=0;x===0&&a===0?p=.5/e:x===i&&l===Math.PI&&(p=-.5/e);for(let _=0;_<=e;_++){let y=_/e,b=s+y*r;u.x=-T*Math.cos(b),u.y=M,u.z=T*Math.sin(b),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(y+p,1-D),S.push(c++)}h.push(S)}for(let x=0;x<i;x++)for(let S=0;S<e;S++){let D=h[x][S+1],A=h[x][S],M=h[x+1][S],T=h[x+1][S+1];(x!==0||a>0)&&d.push(D,A,T),(x!==i-1||l<Math.PI)&&d.push(A,M,T)}this.setIndex(d),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},gr=class n extends ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new Y,d=new Y,m=new Y;for(let v=0;v<=i;v++){let g=a+v/i*o;for(let x=0;x<=s;x++){let S=x/s*r;d.x=(t+e*Math.cos(g))*Math.cos(S),d.y=(t+e*Math.cos(g))*Math.sin(S),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(S),f.y=t*Math.sin(S),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(x/s),u.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=s;g++){let x=(s+1)*v+g-1,S=(s+1)*(v-1)+g-1,D=(s+1)*(v-1)+g,A=(s+1)*v+g;l.push(x,S,A),l.push(S,D,A)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};Rp={clone:_r,merge:Fn},gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gg,this.fragmentShader=xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_r(t.uniforms),this.uniformsGroups=mg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[i].value=new te().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Qt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},jl=class extends ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gs=class extends Qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jc,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ql=class extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tc=class extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Ws=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ec=class extends Ws{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vu,endingEnd:vu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yu:r=t,o=2*e-i;break;case _u:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yu:a=t,l=2*i-e;break;case _u:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),v=m*m,g=v*m,x=-f*g+2*f*v-f*m,S=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,D=(-1-d)*g+(1.5+d)*v+.5*m,A=d*g-d*v;for(let M=0;M!==o;++M)r[M]=x*a[h+M]+S*a[c+M]+D*a[l+M]+A*a[u+M];return r}},nc=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},ic=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sc=class extends Ws{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),v=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let v=a[c+m],g=a[l+m],x=d*f+m*2,S=u[x],D=u[x+1],A=t*f+m*2,M=h[A],T=h[A+1],p=yg(i,e,S,M,s);r[m]=Cp(p,v,D,T,g)}return r}};ai=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kr(e,this.TimeBufferType),this.values=Kr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Kr(t.times,Array),values:Kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Al(t.settings)&&(i.settings={inTangents:Kr(t.settings.inTangents,Array),outTangents:Kr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wa:e=this.InterpolantFactoryMethodDiscrete;break;case Hl:e=this.InterpolantFactoryMethodLinear;break;case Il:e=this.InterpolantFactoryMethodSmooth;break;case xu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wa;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Il;case this.InterpolantFactoryMethodBezier:return xu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Al(this.settings)&&(Od(this.settings.inTangents,t),Od(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Al(this.settings)&&(Bd(this.settings.inTangents,t),Bd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&qm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Il,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let v=e[u+m];if(v!==e[f+m]||v!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Al(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Hl;qs=class extends ai{constructor(t,e,i){super(t,e,i)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Wa;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;rc=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};rc.prototype.ValueTypeName="color";ac=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};ac.prototype.ValueTypeName="number";oc=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},oo=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}};oo.prototype.ValueTypeName="quaternion";oo.prototype.InterpolantFactoryMethodSmooth=void 0;Xs=class extends ai{constructor(t,e,i){super(t,e,i)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Wa;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;lc=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};lc.prototype.ValueTypeName="vector";cc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pp=new cc,hc=class{constructor(t){this.manager=t!==void 0?t:Pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};hc.DEFAULT_MATERIAL_NAME="__DEFAULT";lo=class extends Nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},co=class extends lo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},gu=new Qt,zd=new Y,Hd=new Y,uc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zd.setFromMatrixPosition(t.matrixWorld),e.position.copy(zd),Hd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){gu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(gu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ea||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(gu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Rl=new Y,Cl=new hn,Yi=new Y,_s=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rl,Cl,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,Yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Rl,Cl,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,Yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fs=new Y,Vd=new Yt,Gd=new Yt,Hn=class extends _s{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vl*2*Math.atan(Math.tan(Xh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,Vd,Gd),e.subVectors(Gd,Vd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ho=class extends _s{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mu=class extends uc{constructor(){super(new ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},uo=class extends lo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new Mu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Jr=-90,jr=1,bs=class extends Nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(Jr,jr,t,e);s.layers=this.layers,this.add(s);let r=new Hn(Jr,jr,t,e);r.layers=this.layers,this.add(r);let a=new Hn(Jr,jr,t,e);a.layers=this.layers,this.add(a);let o=new Hn(Jr,jr,t,e);o.layers=this.layers,this.add(o);let l=new Hn(Jr,jr,t,e);l.layers=this.layers,this.add(l);let c=new Hn(Jr,jr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},fc=class extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ju="\\[\\]\\.:\\/",_g=new RegExp("["+Ju+"]","g"),ju="[^"+Ju+"]",bg="[^"+Ju.replace("\\.","")+"]",Mg=/((?:WC+[\/:])*)/.source.replace("WC",ju),wg=/(WCOD+)?/.source.replace("WCOD",bg),Sg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),Tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),Eg=new RegExp("^"+Mg+wg+Sg+Tg+"$"),Ag=["material","materials","bones","map"],Pl=["__proto__","constructor","prototype"],wu=class{constructor(t,e,i){let s=i||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_g,"")}static parseTrackName(t){let e=Eg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ag.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pl.includes(i)||Pl.includes(e.objectIndex)||Pl.includes(s)||Pl.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=wu;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Xb=new Float32Array(1),rf=class rf{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};rf.prototype.isMatrix2=!0;Su=rf;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function jp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Fg(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let v=f[d],g=f[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,f[d]=g)}f.length=d+1;for(let m=0,v=f.length;m<v;m++){let g=f[m];n.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function ih(n,t,e){return new br(n,{minFilter:bi,generateMipmaps:t,type:Wn,colorSpace:qa,depthBuffer:e})}function da(n,t,e){return new ye({name:n,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:_n,blending:xr,depthTest:!1,depthWrite:!1})}function Ip(n){return da(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lp(n){return da(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function vv(){return da("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function _v(n,t,e,i,s,r){let a=new Bt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function v(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let p=T.mapping;(p===Ms||p===Zs||p===po||p===mo)&&M.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(M):T=t.get(T)}return T}function g(M){let T=M.background,p=d.get(M);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(M,p));let _=M.backgroundBlurriness;if(p.texture!==T||p.version!==T.pmremVersion||p.blurriness!==_){let y=T.image;if(!(y&&(T.isCubeTexture===!0?y.length===6&&y.includes(void 0)===!1:y.height>0)))return null;m===null&&(m=new cf(n)),p.renderTarget=m.fromTexture(T,_,p.renderTarget),p.texture!==T&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),T.addEventListener("dispose",p.onTextureDispose),p.texture=T),p.version=T.pmremVersion,p.blurriness=_}return p.renderTarget.texture}function x(M){let T=!1,p=v(M);p===null?D(a,o):p&&p.isColor&&(D(p,1),T=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(M,T){let p=v(T);p&&p.isCubeTexture?(c===void 0&&(c=new Ee(new Fi(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:_r(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,y,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yv.makeRotationFromEuler(T.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qp),c.material.toneMapped=ge.getTransfer(p.colorSpace)!==Te,(h!==p||u!==p.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ee(new yi(2,2),new ye({name:"BackgroundMaterial",uniforms:_r(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:$s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ge.getTransfer(p.colorSpace)!==Te,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function D(M,T){M.getRGB(th,Ku(n)),e.buffers.color.setClear(th.r,th.g,th.b,T,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(M,T=1){a.set(M),o=T,D(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,D(a,o)},render:x,addToRenderList:S,dispose:A}}function bv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(R,P,L,F,k){let B=!1,N=u(R,F,L,P);r!==N&&(r=N,c(r.object)),B=d(R,F,L,k),B&&m(R,F,L,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,A(R,P,L,F),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,P,L,F){let k=F.wireframe===!0,B=i[P.id];B===void 0&&(B={},i[P.id]=B);let N=R.isInstancedMesh===!0?R.id:0,q=B[N];q===void 0&&(q={},B[N]=q);let z=q[L.id];z===void 0&&(z={},q[L.id]=z);let j=z[k];return j===void 0&&(j=f(l()),z[k]=j),j}function f(R){let P=[],L=[],F=[];for(let k=0;k<e;k++)P[k]=0,L[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:F,object:R,attributes:{},index:null}}function d(R,P,L,F){let k=r.attributes,B=P.attributes,N=0,q=L.getAttributes();for(let z in q)if(q[z].location>=0){let ut=k[z],yt=B[z];if(yt===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(yt=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(yt=R.instanceColor)),ut===void 0||ut.attribute!==yt||yt&&ut.data!==yt.data)return!0;N++}return r.attributesNum!==N||r.index!==F}function m(R,P,L,F){let k={},B=P.attributes,N=0,q=L.getAttributes();for(let z in q)if(q[z].location>=0){let ut=B[z];ut===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(ut=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(ut=R.instanceColor));let yt={};yt.attribute=ut,ut&&ut.data&&(yt.data=ut.data),k[z]=yt,N++}r.attributes=k,r.attributesNum=N,r.index=F}function v(){let R=r.newAttributes;for(let P=0,L=R.length;P<L;P++)R[P]=0}function g(R){x(R,0)}function x(R,P){let L=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;L[R]=1,F[R]===0&&(n.enableVertexAttribArray(R),F[R]=1),k[R]!==P&&(n.vertexAttribDivisor(R,P),k[R]=P)}function S(){let R=r.newAttributes,P=r.enabledAttributes;for(let L=0,F=P.length;L<F;L++)P[L]!==R[L]&&(n.disableVertexAttribArray(L),P[L]=0)}function D(R,P,L,F,k,B,N){N===!0?n.vertexAttribIPointer(R,P,L,k,B):n.vertexAttribPointer(R,P,L,F,k,B)}function A(R,P,L,F){v();let k=F.attributes,B=L.getAttributes(),N=P.defaultAttributeValues;for(let q in B){let z=B[q];if(z.location>=0){let j=k[q];if(j===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(j=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(j=R.instanceColor)),j!==void 0){let ut=j.normalized,yt=j.itemSize,Rt=t.get(j);if(Rt===void 0)continue;let ot=Rt.buffer,Mt=Rt.type,At=Rt.bytesPerElement,Ot=Mt===n.INT||Mt===n.UNSIGNED_INT||j.gpuType===mc;if(j.isInterleavedBufferAttribute){let wt=j.data,Gt=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,Pe=j.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let Ht=0;Ht<z.locationSize;Ht++)x(z.location+Ht,wt.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Ht=0;Ht<z.locationSize;Ht++)g(z.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let Ht=0;Ht<z.locationSize;Ht++)D(z.location+Ht,yt/z.locationSize,Mt,ut,Gt*At,(Pe+yt/z.locationSize*Ht)*At,Ot)}else{if(j.isInstancedBufferAttribute){for(let wt=0;wt<z.locationSize;wt++)x(z.location+wt,j.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let wt=0;wt<z.locationSize;wt++)g(z.location+wt);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let wt=0;wt<z.locationSize;wt++)D(z.location+wt,yt/z.locationSize,Mt,ut,yt*At,yt/z.locationSize*wt*At,Ot)}}else if(N!==void 0){let ut=N[q];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(z.location,ut);break;case 3:n.vertexAttrib3fv(z.location,ut);break;case 4:n.vertexAttrib4fv(z.location,ut);break;default:n.vertexAttrib1fv(z.location,ut)}}}}S()}function M(){y();for(let R in i){let P=i[R];for(let L in P){let F=P[L];for(let k in F){let B=F[k];for(let N in B)h(B[N].object),delete B[N];delete F[k]}}delete i[R]}}function T(R){if(i[R.id]===void 0)return;let P=i[R.id];for(let L in P){let F=P[L];for(let k in F){let B=F[k];for(let N in B)h(B[N].object),delete B[N];delete F[k]}}delete i[R.id]}function p(R){for(let P in i){let L=i[P];for(let F in L){let k=L[F];if(k[R.id]===void 0)continue;let B=k[R.id];for(let N in B)h(B[N].object),delete B[N];delete k[R.id]}}}function _(R){for(let P in i){let L=i[P],F=R.isInstancedMesh===!0?R.id:0,k=L[F];if(k!==void 0){for(let B in k){let N=k[B];for(let q in N)h(N[q].object),delete N[q];delete k[B]}delete L[F],Object.keys(L).length===0&&delete i[P]}}}function y(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:y,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:g,disableUnusedAttributes:S}}function Mv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Oi&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let _=p===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Yn&&p!==Gn&&!_&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),D=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:S,maxVaryings:D,maxFragmentUniforms:A,maxSamples:M,samples:T}}function Sv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Li,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,x=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let S=r?0:i,D=S*4,A=x.clippingState||null;l.value=A,A=h(m,f,D,d);for(let M=0;M!==D;++M)A[M]=e[M];x.clippingState=A,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let x=d+v*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<x)&&(g=new Float32Array(x));for(let D=0,A=d;D!==v;++D,A+=4)a.copy(u[D]).applyMatrix4(S,o),a.normal.toArray(g,A),g[A+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Pv(){return da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${t0}u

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
	`)}function Iv(){return da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e0}},`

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
	`)}function Lv(){return da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ev}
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
	`)}function Dv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===po||d===mo)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let v=new br(m.height);return v.fromEquirectangularTexture(n,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===po||d===mo,v=d===Ms||d===Zs;if(m||v){let g=e.get(f),x=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new fa(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let S=f.image;return m&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new fa(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===po?f.mapping=Ms:d===mo&&(f.mapping=Zs),f}function l(f){let d=0,m=6;for(let v=0;v<m;v++)f[v]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Nv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ki("WebGLRenderer: "+i+" extension not supported."),s}}}function Uv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let g in v)t.update(v[g],n.ARRAY_BUFFER)}function u(m){let v=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let S=v!==null?v.count:g.count-1,D=g.count>=65535?aa:ra,A=new D(Math.ceil(S/3)*6,1),M=A.array;if(v!==null){let p=v.array;x=v.version;for(let _=0,y=0;_<S;_+=3){let b=p[_+0],R=p[_+1],P=p[_+2];M[y++]=b,M[y++]=R,M[y++]=R,M[y++]=P,M[y++]=P,M[y++]=b}}else{x=g.version;for(let p=0,_=0;p<S;p+=3){let y=p+0,b=p+1,R=p+2;M[_++]=y,M[_++]=b,M[_++]=b,M[_++]=R,M[_++]=R,M[_++]=y}}A.version=x;let T=r.get(m);T&&t.remove(T),r.set(m,A)}function f(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Fv(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let v=0;for(let g=0;g<d;g++)v+=f[g];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function kv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ov(n,t,e){let i=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let y=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],D=0;d===!0&&(D=1),m===!0&&(D=2),v===!0&&(D=3);let A=o.attributes.position.count*D,M=1;A>t.maxTextureSize&&(M=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let T=new Float32Array(A*M*4*u),p=new Ya(T,A,M,u);p.type=Gn,p.needsUpdate=!0;let _=D*4;for(let b=0;b<u;b++){let R=g[b],P=x[b],L=S[b],F=A*M*4*b;for(let k=0;k<R.count;k++){let B=k*_;d===!0&&(s.fromBufferAttribute(R,k),T[F+B+0]=s.x,T[F+B+1]=s.y,T[F+B+2]=s.z,T[F+B+3]=0),m===!0&&(s.fromBufferAttribute(P,k),T[F+B+4]=s.x,T[F+B+5]=s.y,T[F+B+6]=s.z,T[F+B+7]=0),v===!0&&(s.fromBufferAttribute(L,k),T[F+B+8]=s.x,T[F+B+9]=s.y,T[F+B+10]=s.z,T[F+B+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:p,size:new Yt(A,M)},i.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Bv(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function Hv(n,t,e,i,s,r){let a=new Je(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ve;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let u=new jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ee(h,u),d=new ho(-1,1,1,-1,0,1),m=null,v=null,g=!1,x,S=null,D=[],A=!1,M=performance.now();this.setSize=function(T,p){a.setSize(T,p),o!==null&&o.setSize(T,p),l!==null&&l.setSize(T,p);for(let _=0;_<D.length;_++){let y=D[_];y.setSize&&y.setSize(T,p)}},this.setEffects=function(T){D=T,A=D.length>0&&D[0].isRenderPass===!0;let p=a.width,_=a.height;D.length>0&&o===null&&(o=new Je(p,_,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new Je(p,_,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&D.some(b=>b.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new ys(p,_),r===!0&&(c.format=ts,c.type=yr)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let b=0;b<D.length;b++){let R=D[b];R.setSize&&R.setSize(p,_),y&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,p){if(g||T.toneMapping===_i&&D.length===0)return!1;if(S=p,p!==null){let _=p.width,y=p.height;(a.width!==_||a.height!==y)&&this.setSize(_,y)}return A===!1&&T.setRenderTarget(a),x=T.toneMapping,T.toneMapping=_i,!0},this.hasRenderPass=function(){return A},this.end=function(T){T.toneMapping=x,g=!0;let p=performance.now(),_=(p-M)/1e3;M=p;let y=a,b=o;for(let R=0;R<D.length;R++){let P=D[R];P.enabled!==!1&&(P.render(T,b,y,_),P.needsSwap!==!1&&(y=b,b=b===o?l:o))}if(m!==T.outputColorSpace||v!==T.toneMapping){m=T.outputColorSpace,v=T.toneMapping,u.defines={},ge.getTransfer(m)===Te&&(u.defines.SRGB_TRANSFER="");let R=zv[v];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(S),T.render(f,d),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function pa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Up[s];if(r===void 0&&(r=new Float32Array(s),Up[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function un(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function rh(n,t){let e=Fp[t];e===void 0&&(e=new Int32Array(t),Fp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Vv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2fv(this.addr,t),fn(e,t)}}function Wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;n.uniform3fv(this.addr,t),fn(e,t)}}function qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4fv(this.addr,t),fn(e,t)}}function Xv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;Bp.set(i),n.uniformMatrix2fv(this.addr,!1,Bp),fn(e,i)}}function $v(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;Op.set(i),n.uniformMatrix3fv(this.addr,!1,Op),fn(e,i)}}function Yv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;kp.set(i),n.uniformMatrix4fv(this.addr,!1,kp),fn(e,i)}}function Zv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2iv(this.addr,t),fn(e,t)}}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3iv(this.addr,t),fn(e,t)}}function jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4iv(this.addr,t),fn(e,t)}}function Qv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2uiv(this.addr,t),fn(e,t)}}function ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3uiv(this.addr,t),fn(e,t)}}function ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4uiv(this.addr,t),fn(e,t)}}function ah(n){return n.version===0&&(n.compareFunction=Xu,n.needsUpdate=!0),n}function iy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ah(i0):r=n0,e.setTexture2D(t||r,s)}function sy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||a0,s)}function ry(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ah(s0):r=o0,e.setTextureCube(t||r,s)}function ay(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||r0,s)}function oy(n){switch(n){case 5126:return Vv;case 35664:return Gv;case 35665:return Wv;case 35666:return qv;case 35674:return Xv;case 35675:return $v;case 35676:return Yv;case 5124:case 35670:return Zv;case 35667:case 35671:return Kv;case 35668:case 35672:return Jv;case 35669:case 35673:return jv;case 5125:return Qv;case 36294:return ty;case 36295:return ey;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return ay}}function ly(n,t){n.uniform1fv(this.addr,t)}function cy(n,t){let e=pa(t,this.size,2);n.uniform2fv(this.addr,e)}function hy(n,t){let e=pa(t,this.size,3);n.uniform3fv(this.addr,e)}function uy(n,t){let e=pa(t,this.size,4);n.uniform4fv(this.addr,e)}function fy(n,t){let e=pa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function dy(n,t){let e=pa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function py(n,t){let e=pa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function my(n,t){n.uniform1iv(this.addr,t)}function gy(n,t){n.uniform2iv(this.addr,t)}function xy(n,t){n.uniform3iv(this.addr,t)}function vy(n,t){n.uniform4iv(this.addr,t)}function yy(n,t){n.uniform1uiv(this.addr,t)}function _y(n,t){n.uniform2uiv(this.addr,t)}function by(n,t){n.uniform3uiv(this.addr,t)}function My(n,t){n.uniform4uiv(this.addr,t)}function wy(n,t,e){let i=this.cache,s=t.length,r=rh(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ah(i0):a=n0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Sy(n,t,e){let i=this.cache,s=t.length,r=rh(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||a0,r[a])}function Ty(n,t,e){let i=this.cache,s=t.length,r=rh(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ah(s0):a=o0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ey(n,t,e){let i=this.cache,s=t.length,r=rh(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||r0,r[a])}function Ay(n){switch(n){case 5126:return ly;case 35664:return cy;case 35665:return hy;case 35666:return uy;case 35674:return fy;case 35675:return dy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return xy;case 35669:case 35673:return vy;case 5125:return yy;case 36294:return _y;case 36295:return by;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ey}}function zp(n,t){n.seq.push(t),n.map[t.id]=t}function Ry(n,t,e){let i=n.name,s=i.length;for(of.lastIndex=0;;){let r=of.exec(i),a=of.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){zp(e,c===void 0?new hf(o,n,t):new uf(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new ff(o),zp(e,u)),e=u}}}function Hp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function Iy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function Ly(n){ge._getMatrix(Vp,ge.workingColorSpace,n);let t=`mat3( ${Vp.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(n)){case Xa:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Gp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Iy(n.getShaderSource(t),o)}else return r}function Dy(n,t){let e=Ly(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Uy(n,t){let e=Ny[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Fy(){ge.getLuminanceCoefficients(eh);let n=eh.x.toFixed(4),t=eh.y.toFixed(4),e=eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ky(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function Oy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function By(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Eo(n){return n!==""}function Wp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function df(n){return n.replace(zy,Hy)}function Hy(n,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return df(e)}function Xp(n){return n.replace(Vy,Gy)}function Gy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $p(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function qy(n){return Wy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function $y(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Xy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Zy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Yy[n.combine]||"ENVMAP_BLENDING_NONE"}function Ky(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=qy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$y(e),u=Zy(e),f=ky(e),d=Oy(r),m=s.createProgram(),v,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Eo).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Eo).join(`
`),g.length>0&&(g+=`
`)):(v=[$p(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),g=[$p(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?se.tonemapping_pars_fragment:"",e.toneMapping!==_i?Uy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Dy("linearToOutputTexel",e.outputColorSpace),Fy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Eo).join(`
`)),a=df(a),a=Wp(a,e),a=qp(a,e),o=df(o),o=Wp(o,e),o=qp(o,e),a=Xp(a),o=Xp(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===$u?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=x+v+a,D=x+g+o,A=Hp(s,s.VERTEX_SHADER,S),M=Hp(s,s.FRAGMENT_SHADER,D);s.attachShader(m,A),s.attachShader(m,M),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(b){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(A)||"",L=s.getShaderInfoLog(M)||"",F=R.trim(),k=P.trim(),B=L.trim(),N=!0,q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,A,M);else{let z=Gp(s,A,"vertex"),j=Gp(s,M,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+F+`
`+z+`
`+j)}else F!==""?qt("WebGLProgram: Program Info Log:",F):(k===""||B==="")&&(q=!1);q&&(b.diagnostics={runnable:N,programLog:F,vertexShader:{log:k,prefix:v},fragmentShader:{log:B,prefix:g}})}s.deleteShader(A),s.deleteShader(M),p=new ua(s,m),_=By(s,m)}let p;this.getUniforms=function(){return p===void 0&&T(this),p};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(m,Cy)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Py++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=M,this}function jy(n){return n===Ks||n===Mo||n===wo}function Qy(n,t,e,i,s,r){let a=new Za,o=new pf,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,_,y,b,R,P){let L=b.fog,F=R.geometry,k=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?b.environment:null,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,N=t.get(p.envMap||k,B),q=f[p.type],z=i.precision;p.precision!==null&&(z=i.getMaxPrecision(p.precision),z!==p.precision&&qt("WebGLProgram.getParameters:",p.precision,"not supported, using",z,"instead."));let j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ut=j!==void 0?j.length:0,yt=0;F.morphAttributes.position!==void 0&&(yt=1),F.morphAttributes.normal!==void 0&&(yt=2),F.morphAttributes.color!==void 0&&(yt=3);let Rt,ot,Mt,At;if(q){let bt=ns[q];Rt=bt.vertexShader,ot=bt.fragmentShader}else{Rt=p.vertexShader,ot=p.fragmentShader;let bt=o.getVertexShaderStage(p),jt=o.getFragmentShaderStage(p);o.update(p,bt,jt),Mt=bt.id,At=jt.id}let Ot=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),Gt=R.isInstancedMesh===!0,Pe=R.isBatchedMesh===!0,Ht=!!p.map,oe=!!p.matcap,le=!!N,Wt=le&&N.isPMREMTexture===!0,Re=!!p.aoMap,Ie=!!p.lightMap,xn=!!p.bumpMap&&p.wireframe===!1,Jt=!!p.normalMap,je=!!p.displacementMap,qe=!!p.emissiveMap,nn=!!p.metalnessMap,sn=!!p.roughnessMap,on=p.anisotropy>0,W=p.clearcoat>0,Ne=p.diffuseRoughness>0,pe=p.dispersion>0,G=p.retroreflectivity>0,X=p.iridescence>0,pt=p.sheen>0,dt=p.transmission>0,mt=on&&!!p.anisotropyMap,C=W&&!!p.clearcoatMap,w=W&&!!p.clearcoatNormalMap,O=W&&!!p.clearcoatRoughnessMap,rt=Ne&&!!p.diffuseRoughnessMap,J=X&&!!p.iridescenceMap,lt=X&&!!p.iridescenceThicknessMap,ht=pt&&!!p.sheenColorMap,$=pt&&!!p.sheenRoughnessMap,Q=!!p.specularMap,ft=!!p.specularColorMap,St=!!p.specularIntensityMap,E=dt&&!!p.transmissionMap,U=dt&&!!p.thicknessMap,Z=!!p.gradientMap,H=!!p.alphaMap,it=p.alphaTest>0,K=!!p.alphaHash,vt=!!p.extensions,tt=_i;p.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(tt=n.toneMapping);let It=Wt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Pt={shaderID:q,shaderType:p.type,shaderName:p.name,vertexShader:Rt,fragmentShader:ot,defines:p.defines,customVertexShaderID:Mt,customFragmentShaderID:At,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:z,batching:Pe,batchingColor:Pe&&R._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&R.instanceColor!==null,instancingMorph:Gt&&R.morphTexture!==null,outputColorSpace:Ot===null?n.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ht,matcap:oe,envMap:le,envMapMode:le&&N.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?It.length-1:null,envMapSize:Wt?It[0].width:null,aoMap:Re,lightMap:Ie,bumpMap:xn,normalMap:Jt,displacementMap:je,emissiveMap:qe,normalMapObjectSpace:Jt&&p.normalMapType===mp,normalMapTangentSpace:Jt&&p.normalMapType===jc,packedNormalMap:Jt&&p.normalMapType===jc&&jy(p.normalMap.format),metalnessMap:nn,roughnessMap:sn,anisotropy:on,anisotropyMap:mt,clearcoat:W,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:O,diffuseRoughness:Ne,diffuseRoughnessMap:rt,dispersion:pe,retroreflection:G,iridescence:X,iridescenceMap:J,iridescenceThicknessMap:lt,sheen:pt,sheenColorMap:ht,sheenRoughnessMap:$,specularMap:Q,specularColorMap:ft,specularIntensityMap:St,transmission:dt,transmissionMap:E,thicknessMap:U,gradientMap:Z,opaque:p.transparent===!1&&p.blending===ca&&p.alphaToCoverage===!1,alphaMap:H,alphaTest:it,alphaHash:K,combine:p.combine,mapUv:Ht&&d(p.map.channel),aoMapUv:Re&&d(p.aoMap.channel),lightMapUv:Ie&&d(p.lightMap.channel),bumpMapUv:xn&&d(p.bumpMap.channel),normalMapUv:Jt&&d(p.normalMap.channel),displacementMapUv:je&&d(p.displacementMap.channel),emissiveMapUv:qe&&d(p.emissiveMap.channel),metalnessMapUv:nn&&d(p.metalnessMap.channel),roughnessMapUv:sn&&d(p.roughnessMap.channel),anisotropyMapUv:mt&&d(p.anisotropyMap.channel),clearcoatMapUv:C&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:J&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(p.sheenRoughnessMap.channel),specularMapUv:Q&&d(p.specularMap.channel),specularColorMapUv:ft&&d(p.specularColorMap.channel),specularIntensityMapUv:St&&d(p.specularIntensityMap.channel),transmissionMapUv:E&&d(p.transmissionMap.channel),thicknessMapUv:U&&d(p.thicknessMap.channel),alphaMapUv:H&&d(p.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Jt||on),vertexNormals:!!F.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(Ht||H),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||F.attributes.normal===void 0&&Jt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:yt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:tt,decodeVideoTexture:Ht&&p.map.isVideoTexture===!0&&ge.getTransfer(p.map.colorSpace)===Te,decodeVideoTextureEmissive:qe&&p.emissiveMap.isVideoTexture===!0&&ge.getTransfer(p.emissiveMap.colorSpace)===Te,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Un,flipSided:p.side===_n,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:vt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&p.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function v(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let y in p.defines)_.push(y),_.push(p.defines[y]);return p.isRawShaderMaterial===!1&&(g(_,p),x(_,p)),_.push(p.customProgramCacheKey),_.join()}function g(p,_){p.push(_.precision),p.push(_.outputColorSpace),p.push(_.envMapMode),p.push(_.envMapPMREM),p.push(_.envMapMaxLod),p.push(_.envMapSize),p.push(_.mapUv),p.push(_.alphaMapUv),p.push(_.lightMapUv),p.push(_.aoMapUv),p.push(_.bumpMapUv),p.push(_.normalMapUv),p.push(_.displacementMapUv),p.push(_.emissiveMapUv),p.push(_.metalnessMapUv),p.push(_.roughnessMapUv),p.push(_.anisotropyMapUv),p.push(_.clearcoatMapUv),p.push(_.clearcoatNormalMapUv),p.push(_.clearcoatRoughnessMapUv),p.push(_.diffuseRoughnessMapUv),p.push(_.iridescenceMapUv),p.push(_.iridescenceThicknessMapUv),p.push(_.sheenColorMapUv),p.push(_.sheenRoughnessMapUv),p.push(_.specularMapUv),p.push(_.specularColorMapUv),p.push(_.specularIntensityMapUv),p.push(_.transmissionMapUv),p.push(_.thicknessMapUv),p.push(_.combine),p.push(_.fogExp2),p.push(_.sizeAttenuation),p.push(_.morphTargetsCount),p.push(_.numSunLights),p.push(_.numDirLights),p.push(_.numPointLights),p.push(_.numSpotLights),p.push(_.numSpotLightMaps),p.push(_.numHemiLights),p.push(_.numRectAreaLights),p.push(_.numSunLightShadows),p.push(_.numDirLightShadows),p.push(_.numPointLightShadows),p.push(_.numSpotLightShadows),p.push(_.numSpotLightShadowsWithMaps),p.push(_.numLightProbeGrids),p.push(_.shadowMapType),p.push(_.toneMapping),p.push(_.numClippingPlanes),p.push(_.numClipIntersection),p.push(_.depthPacking)}function x(p,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function S(p){let _=f[p.type],y;if(_){let b=ns[_];y=Rp.clone(b.uniforms)}else y=p.uniforms;return y}function D(p,_){let y=h.get(_);return y!==void 0?++y.usedTimes:(y=new Ky(n,_,p,s),c.push(y),h.set(_,y)),y}function A(p){if(--p.usedTimes===0){let _=c.indexOf(p);c[_]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function M(p){o.remove(p)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:S,acquireProgram:D,releaseProgram:A,releaseShaderCache:M,programs:c,dispose:T}}function t_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function e_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Yp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Zp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,v,g,x){let S=n[t];return S===void 0?(S={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:x},n[t]=S):(S.id=f.id,S.object=f,S.geometry=d,S.material=m,S.materialVariant=a(f),S.groupOrder=v,S.renderOrder=f.renderOrder,S.z=g,S.group=x),t++,S}function l(f,d,m,v,g,x,S){S.reversedDepth===!0&&(g=-g);let D=o(f,d,m,v,g,x);m.transmission>0?i.push(D):m.transparent===!0?s.push(D):e.push(D)}function c(f,d,m,v,g,x){let S=o(f,d,m,v,g,x);m.transmission>0?i.unshift(S):m.transparent===!0?s.unshift(S):e.unshift(S)}function h(f,d){e.length>1&&e.sort(f||e_),i.length>1&&i.sort(d||Yp),s.length>1&&s.sort(d||Yp)}function u(){for(let f=t,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function n_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Zp,n.set(i,[a])):s>=r.length?(a=new Zp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function i_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new Bt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[t.id]=e,e}}}function s_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function a_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function o_(n){let t=new i_,e=s_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new Qt,a=new Qt;function o(c){let h=0,u=0,f=0,d=0,m=0,v=0,g=0,x=0,S=0,D=0,A=0,M=0,T=0,p=0,_=0,y=0;c.sort(a_);for(let R=0,P=c.length;R<P;R++){let L=c[R],F=L.color,k=L.intensity,B=L.distance,N=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ks?N=L.shadow.map.texture:N=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=F.r*k,u+=F.g*k,f+=F.b*k;else if(L.isSunLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,j=e.get(L);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[m]=j,i.sunShadowMap[m]=N;let ut=z.getViewportCount();for(let yt=0;yt<ut;yt++)i.sunShadowMatrix[v+yt]=z.getMatrix(yt),i.sunShadowCascade[v+yt]=z._cascadeData[yt];v+=ut,m++}i.sun[d]=q,d++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,j=e.get(L);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,i.directionalShadow[g]=j,i.directionalShadowMap[g]=N,i.directionalShadowMatrix[g]=L.shadow.matrix,M++}i.directional[g]=q,g++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(F).multiplyScalar(k),q.distance=B,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[S]=q;let z=L.shadow;if(L.map&&(i.spotLightMap[_]=L.map,_++,z.updateMatrices(L),L.castShadow&&y++),i.spotLightMatrix[S]=z.matrix,L.castShadow){let j=e.get(L);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,i.spotShadow[S]=j,i.spotShadowMap[S]=N,p++}S++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(F).multiplyScalar(k),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[D]=q,D++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let z=L.shadow,j=e.get(L);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,j.shadowCameraNear=z.camera.near,j.shadowCameraFar=z.camera.far,i.pointShadow[x]=j,i.pointShadowMap[x]=N,i.pointShadowMatrix[x]=L.shadow.matrix,T++}i.point[x]=q,x++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(k),q.groundColor.copy(L.groundColor).multiplyScalar(k),i.hemi[A]=q,A++}}D>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let b=i.hash;(b.sunLength!==d||b.directionalLength!==g||b.pointLength!==x||b.spotLength!==S||b.rectAreaLength!==D||b.hemiLength!==A||b.numSunShadows!==m||b.numDirectionalShadows!==M||b.numPointShadows!==T||b.numSpotShadows!==p||b.numSpotMaps!==_)&&(i.sun.length=d,i.directional.length=g,i.spot.length=S,i.rectArea.length=D,i.point.length=x,i.hemi.length=A,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+_-y,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=y,b.sunLength=d,b.directionalLength=g,b.pointLength=x,b.spotLength=S,b.rectAreaLength=D,b.hemiLength=A,b.numSunShadows=m,b.numDirectionalShadows=M,b.numPointShadows=T,b.numSpotShadows=p,b.numSpotMaps=_,i.version=r_++)}function l(c,h){let u=0,f=0,d=0,m=0,v=0,g=0,x=h.matrixWorldInverse;for(let S=0,D=c.length;S<D;S++){let A=c[S];if(A.isSunLight){let M=i.sun[u];M.direction.setFromMatrixPosition(A.matrixWorld),M.direction.transformDirection(x),u++}else if(A.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),f++}else if(A.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),m++}else if(A.isRectAreaLight){let M=i.rectArea[v];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(x),a.identity(),r.copy(A.matrixWorld),r.premultiply(x),a.extractRotation(r),M.halfWidth.set(A.width*.5,0,0),M.halfHeight.set(0,A.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),v++}else if(A.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(x),d++}else if(A.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(A.matrixWorld),M.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:i}}function Kp(n){let t=new o_(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function l_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Kp(n),t.set(s,[o])):r>=a.length?(o=new Kp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function d_(n,t,e){let i=new Bs,s=new Yt,r=new Yt,a=new Ce,o=new Ql,l=new tc,c={},h=e.maxTextureSize,u={[$s]:_n,[_n]:$s,[Un]:Un},f=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:c_,fragmentShader:h_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ve;m.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ee(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fo;let x=this.type;this.render=function(T,p,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Xd&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fo);let y=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),P=n.state;P.setBlending(xr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=x!==this.type;L&&p.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(k=>k.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,k=T.length;F<k;F++){let B=T[F],N=B.shadow;if(N===void 0){qt("WebGLShadowMap:",B,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let q=N.getFrameExtents();s.multiply(q),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,N.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=z,N.map===null||L===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===la){if(B.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Je(s.x,s.y,{format:Ks,type:Wn,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),N.map.texture.name=B.name+".shadowMap",N.map.depthTexture=new ys(s.x,s.y,Gn),N.map.depthTexture.name=B.name+".shadowMapDepth",N.map.depthTexture.format=Ji,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=$e,N.map.depthTexture.magFilter=$e}else B.isPointLight?(N.map=new br(s.x),N.map.depthTexture=new eo(s.x,ki)):(N.map=new Je(s.x,s.y),N.map.depthTexture=new ys(s.x,s.y,ki)),N.map.depthTexture.name=B.name+".shadowMap",N.map.depthTexture.format=Ji,this.type===fo?(N.map.depthTexture.compareFunction=z?qu:Wu,N.map.depthTexture.minFilter=Vn,N.map.depthTexture.magFilter=Vn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=$e,N.map.depthTexture.magFilter=$e);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let j=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();B.isPointLight!==!0&&N.updateMatrices(B,_);let ut=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:_.layers;for(let yt=0;yt<j;yt++){let Rt=N.getCamera(yt);if(B.isPointLight){let ot=N.camera,Mt=N.matrix,At=B.distance||ot.far;At!==ot.far&&(ot.far=At,ot.updateProjectionMatrix()),To.setFromMatrixPosition(B.matrixWorld),ot.position.copy(To),lf.copy(ot.position),lf.add(u_[yt]),ot.up.copy(f_[yt]),ot.lookAt(lf),ot.updateMatrixWorld(),Mt.makeTranslation(-To.x,-To.y,-To.z),Jp.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Jp,ot.coordinateSystem,ot.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,yt),n.clear();else{yt===0&&(n.setRenderTarget(N.map),n.clear());let ot=N.getViewport(yt);a.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),P.viewport(a)}i=N.getFrustum(yt),A(p,_,Rt,B,ut,this.type)}N.isPointLightShadow!==!0&&this.type===la&&S(N,_),N.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(y,b,R)};function S(T,p){let _=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Je(s.x,s.y,{format:Ks,type:Wn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(p,null,_,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(p,null,_,d,v,null)}function D(T,p,_,y){let b=null,R=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)b=R;else if(b=_.isPointLight===!0?l:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let P=b.uuid,L=p.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let k=F[L];k===void 0&&(k=b.clone(),F[L]=k,p.addEventListener("dispose",M)),b=k}if(b.visible=p.visible,b.wireframe=p.wireframe,y===la?b.side=p.shadowSide!==null?p.shadowSide:p.side:b.side=p.shadowSide!==null?p.shadowSide:u[p.side],b.alphaMap=p.alphaMap,b.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,b.map=p.map,b.clipShadows=p.clipShadows,b.clippingPlanes=p.clippingPlanes,b.clipIntersection=p.clipIntersection,b.displacementMap=p.displacementMap,b.displacementScale=p.displacementScale,b.displacementBias=p.displacementBias,b.wireframeLinewidth=p.wireframeLinewidth,b.linewidth=p.linewidth,_.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=n.properties.get(b);P.light=_}return b}function A(T,p,_,y,b,R){if(T.visible===!1)return;if(T.layers.test(b)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===la)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);let F=t.update(T),k=T.material;if(Array.isArray(k)){let B=F.groups;for(let N=0,q=B.length;N<q;N++){let z=B[N],j=k[z.materialIndex];if(j&&j.visible){let ut=D(T,j,y,R);T.onBeforeShadow(n,T,p,_,F,ut,z),n.renderBufferDirect(_,null,F,ut,T,z),T.onAfterShadow(n,T,p,_,F,ut,z)}}}else if(k.visible){let B=D(T,k,y,R);T.onBeforeShadow(n,T,p,_,F,B,null),n.renderBufferDirect(_,null,F,B,T,null),T.onAfterShadow(n,T,p,_,F,B,null)}}let L=T.children;for(let F=0,k=L.length;F<k;F++)A(L[F],p,_,y,b,R)}function M(T){T.target.removeEventListener("dispose",M);for(let _ in c){let y=c[_],b=T.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}function p_(n,t){function e(){let E=!1,U=new Ce,Z=null,H=new Ce(0,0,0,0);return{setMask:function(it){Z!==it&&!E&&(n.colorMask(it,it,it,it),Z=it)},setLocked:function(it){E=it},setClear:function(it,K,vt,tt,It){It===!0&&(it*=tt,K*=tt,vt*=tt),U.set(it,K,vt,tt),H.equals(U)===!1&&(n.clearColor(it,K,vt,tt),H.copy(U))},reset:function(){E=!1,Z=null,H.set(-1,0,0,0)}}}function i(){let E=!1,U=!1,Z=null,H=null,it=null;return{setReversed:function(K){if(U!==K){let vt=t.get("EXT_clip_control");K?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),U=K;let tt=it;it=null,this.setClear(tt)}},getReversed:function(){return U},setTest:function(K){K?wt(n.DEPTH_TEST):Gt(n.DEPTH_TEST)},setMask:function(K){Z!==K&&!E&&(n.depthMask(K),Z=K)},setFunc:function(K){if(U&&(K=Ep[K]),H!==K){switch(K){case Dl:n.depthFunc(n.NEVER);break;case Nl:n.depthFunc(n.ALWAYS);break;case Ul:n.depthFunc(n.LESS);break;case ta:n.depthFunc(n.LEQUAL);break;case Fl:n.depthFunc(n.EQUAL);break;case kl:n.depthFunc(n.GEQUAL);break;case Ol:n.depthFunc(n.GREATER);break;case Bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}H=K}},setLocked:function(K){E=K},setClear:function(K){it!==K&&(it=K,U&&(K=1-K),n.clearDepth(K))},reset:function(){E=!1,Z=null,H=null,it=null,U=!1}}}function s(){let E=!1,U=null,Z=null,H=null,it=null,K=null,vt=null,tt=null,It=null;return{setTest:function(Pt){E||(Pt?wt(n.STENCIL_TEST):Gt(n.STENCIL_TEST))},setMask:function(Pt){U!==Pt&&!E&&(n.stencilMask(Pt),U=Pt)},setFunc:function(Pt,bt,jt){(Z!==Pt||H!==bt||it!==jt)&&(n.stencilFunc(Pt,bt,jt),Z=Pt,H=bt,it=jt)},setOp:function(Pt,bt,jt){(K!==Pt||vt!==bt||tt!==jt)&&(n.stencilOp(Pt,bt,jt),K=Pt,vt=bt,tt=jt)},setLocked:function(Pt){E=Pt},setClear:function(Pt){It!==Pt&&(n.clearStencil(Pt),It=Pt)},reset:function(){E=!1,U=null,Z=null,H=null,it=null,K=null,vt=null,tt=null,It=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],v=null,g=!1,x=null,S=null,D=null,A=null,M=null,T=null,p=null,_=new Bt(0,0,0),y=0,b=!1,R=null,P=null,L=null,F=null,k=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,q=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=q>=2);let j=null,ut={},yt=n.getParameter(n.SCISSOR_BOX),Rt=n.getParameter(n.VIEWPORT),ot=new Ce().fromArray(yt),Mt=new Ce().fromArray(Rt);function At(E,U,Z,H){let it=new Uint8Array(4),K=n.createTexture();n.bindTexture(E,K),n.texParameteri(E,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(E,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let vt=0;vt<Z;vt++)E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY?n.texImage3D(U,0,n.RGBA,1,1,H,0,n.RGBA,n.UNSIGNED_BYTE,it):n.texImage2D(U+vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,it);return K}let Ot={};Ot[n.TEXTURE_2D]=At(n.TEXTURE_2D,n.TEXTURE_2D,1),Ot[n.TEXTURE_CUBE_MAP]=At(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[n.TEXTURE_2D_ARRAY]=At(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ot[n.TEXTURE_3D]=At(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),wt(n.DEPTH_TEST),a.setFunc(ta),Jt(!1),je(Tu),wt(n.CULL_FACE),Ie(xr);function wt(E){h[E]!==!0&&(n.enable(E),h[E]=!0)}function Gt(E){h[E]!==!1&&(n.disable(E),h[E]=!1)}function Pe(E,U){return E===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===U&&f[n.READ_FRAMEBUFFER]===U?!1:(n.bindFramebuffer(n.FRAMEBUFFER,U),f[n.DRAW_FRAMEBUFFER]=U,f[n.READ_FRAMEBUFFER]=U,!0):f[E]===U?!1:(n.bindFramebuffer(E,U),f[E]=U,!0)}function Ht(E){return E===n.FRAMEBUFFER&&(E=n.DRAW_FRAMEBUFFER),f[E]||null}function oe(E,U){let Z=m,H=!1;if(E){Z=d.get(U),Z===void 0&&(Z=[],d.set(U,Z));let it=E.textures;if(Z.length!==it.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let K=0,vt=it.length;K<vt;K++)Z[K]=n.COLOR_ATTACHMENT0+K;Z.length=it.length,H=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,H=!0);H&&n.drawBuffers(Z)}function le(E){return v!==E?(n.useProgram(E),v=E,!0):!1}let Wt={[vr]:n.FUNC_ADD,[Yd]:n.FUNC_SUBTRACT,[Zd]:n.FUNC_REVERSE_SUBTRACT};Wt[Kd]=n.MIN,Wt[Jd]=n.MAX;let Re={[jd]:n.ZERO,[Qd]:n.ONE,[tp]:n.SRC_COLOR,[Ru]:n.SRC_ALPHA,[ap]:n.SRC_ALPHA_SATURATE,[sp]:n.DST_COLOR,[np]:n.DST_ALPHA,[ep]:n.ONE_MINUS_SRC_COLOR,[Cu]:n.ONE_MINUS_SRC_ALPHA,[rp]:n.ONE_MINUS_DST_COLOR,[ip]:n.ONE_MINUS_DST_ALPHA,[op]:n.CONSTANT_COLOR,[lp]:n.ONE_MINUS_CONSTANT_COLOR,[cp]:n.CONSTANT_ALPHA,[hp]:n.ONE_MINUS_CONSTANT_ALPHA};function Ie(E,U,Z,H,it,K,vt,tt,It,Pt){if(E===xr){g===!0&&(Gt(n.BLEND),g=!1);return}if(g===!1&&(wt(n.BLEND),g=!0),E!==$d){if(E!==x||Pt!==b){if((S!==vr||M!==vr)&&(n.blendEquation(n.FUNC_ADD),S=vr,M=vr),Pt)switch(E){case ca:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ys:n.blendFunc(n.ONE,n.ONE);break;case Eu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Au:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$t("WebGLState: Invalid blending: ",E);break}else switch(E){case ca:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eu:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Au:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",E);break}D=null,A=null,T=null,p=null,_.set(0,0,0),y=0,x=E,b=Pt}return}it=it||U,K=K||Z,vt=vt||H,(U!==S||it!==M)&&(n.blendEquationSeparate(Wt[U],Wt[it]),S=U,M=it),(Z!==D||H!==A||K!==T||vt!==p)&&(n.blendFuncSeparate(Re[Z],Re[H],Re[K],Re[vt]),D=Z,A=H,T=K,p=vt),(tt.equals(_)===!1||It!==y)&&(n.blendColor(tt.r,tt.g,tt.b,It),_.copy(tt),y=It),x=E,b=!1}function xn(E,U){E.side===Un?Gt(n.CULL_FACE):wt(n.CULL_FACE);let Z=E.side===_n;U&&(Z=!Z),Jt(Z),E.blending===ca&&E.transparent===!1?Ie(xr):Ie(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let H=E.stencilWrite;o.setTest(H),H&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),nn(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?wt(n.SAMPLE_ALPHA_TO_COVERAGE):Gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(E){R!==E&&(E?n.frontFace(n.CW):n.frontFace(n.CCW),R=E)}function je(E){E!==Wd?(wt(n.CULL_FACE),E!==P&&(E===Tu?n.cullFace(n.BACK):E===qd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Gt(n.CULL_FACE),P=E}function qe(E){E!==L&&(N&&n.lineWidth(E),L=E)}function nn(E,U,Z){E?(wt(n.POLYGON_OFFSET_FILL),(F!==U||k!==Z)&&(F=U,k=Z,a.getReversed()&&(U=-U,Z=-Z),n.polygonOffset(U,Z))):Gt(n.POLYGON_OFFSET_FILL)}function sn(E){E?wt(n.SCISSOR_TEST):Gt(n.SCISSOR_TEST)}function on(E){E===void 0&&(E=n.TEXTURE0+B-1),j!==E&&(n.activeTexture(E),j=E)}function W(E,U,Z){Z===void 0&&(j===null?Z=n.TEXTURE0+B-1:Z=j);let H=ut[Z];H===void 0&&(H={type:void 0,texture:void 0},ut[Z]=H),(H.type!==E||H.texture!==U)&&(j!==Z&&(n.activeTexture(Z),j=Z),n.bindTexture(E,U||Ot[E]),H.type=E,H.texture=U)}function Ne(){let E=ut[j];E!==void 0&&E.type!==void 0&&(n.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function pe(){try{n.compressedTexImage2D(...arguments)}catch(E){$t("WebGLState:",E)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(E){$t("WebGLState:",E)}}function X(){try{n.texSubImage2D(...arguments)}catch(E){$t("WebGLState:",E)}}function pt(){try{n.texSubImage3D(...arguments)}catch(E){$t("WebGLState:",E)}}function dt(){try{n.compressedTexSubImage2D(...arguments)}catch(E){$t("WebGLState:",E)}}function mt(){try{n.compressedTexSubImage3D(...arguments)}catch(E){$t("WebGLState:",E)}}function C(){try{n.texStorage2D(...arguments)}catch(E){$t("WebGLState:",E)}}function w(){try{n.texStorage3D(...arguments)}catch(E){$t("WebGLState:",E)}}function O(){try{n.texImage2D(...arguments)}catch(E){$t("WebGLState:",E)}}function rt(){try{n.texImage3D(...arguments)}catch(E){$t("WebGLState:",E)}}function J(E){return u[E]!==void 0?u[E]:n.getParameter(E)}function lt(E,U){u[E]!==U&&(n.pixelStorei(E,U),u[E]=U)}function ht(E){ot.equals(E)===!1&&(n.scissor(E.x,E.y,E.z,E.w),ot.copy(E))}function $(E){Mt.equals(E)===!1&&(n.viewport(E.x,E.y,E.z,E.w),Mt.copy(E))}function Q(E,U){let Z=c.get(U);Z===void 0&&(Z=new WeakMap,c.set(U,Z));let H=Z.get(E);H===void 0&&(H=n.getUniformBlockIndex(U,E.name),n.uniformBlockBinding(U,H,H),Z.set(E,H))}function ft(E,U,Z){let it=c.get(U).get(E);l[it]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,it,Z),l[it]=Z)}function St(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,ut={},f={},l={},d=new WeakMap,m=[],v=null,g=!1,x=null,S=null,D=null,A=null,M=null,T=null,p=null,_=new Bt(0,0,0),y=0,b=!1,R=null,P=null,L=null,F=null,k=null,ot.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:wt,disable:Gt,bindFramebuffer:Pe,getBoundFramebuffer:Ht,drawBuffers:oe,useProgram:le,setBlending:Ie,setMaterial:xn,setFlipSided:Jt,setCullFace:je,setLineWidth:qe,setPolygonOffset:nn,setScissorTest:sn,activeTexture:on,bindTexture:W,unbindTexture:Ne,compressedTexImage2D:pe,compressedTexImage3D:G,texImage2D:O,texImage3D:rt,pixelStorei:lt,getParameter:J,updateUBOMapping:Q,uniformBlockBinding:ft,texStorage2D:C,texStorage3D:w,texSubImage2D:X,texSubImage3D:pt,compressedTexSubImage2D:dt,compressedTexSubImage3D:mt,scissor:ht,viewport:$,reset:St}}function m_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,v=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,w){return g?new OffscreenCanvas(C,w):$a("canvas")}function S(C,w,O){let rt=1,J=mt(C);if((J.width>O||J.height>O)&&(rt=O/Math.max(J.width,J.height)),rt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let lt=Math.floor(rt*J.width),ht=Math.floor(rt*J.height);f===void 0&&(f=x(lt,ht));let $=w?x(lt,ht):f;return $.width=lt,$.height=ht,$.getContext("2d").drawImage(C,0,0,lt,ht),qt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+lt+"x"+ht+")."),$}else return"data"in C&&qt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function D(C){return C.type===Gn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function A(C){n.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,w,O,rt,J,lt=!1){if(C!==null){if(n[C]!==void 0)return n[C];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ht;rt&&(ht=t.get("EXT_texture_norm16"),ht||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=w;if(w===n.RED&&(O===n.FLOAT&&($=n.R32F),O===n.HALF_FLOAT&&($=n.R16F),O===n.UNSIGNED_BYTE&&($=n.R8),O===n.UNSIGNED_SHORT&&ht&&($=ht.R16_EXT),O===n.SHORT&&ht&&($=ht.R16_SNORM_EXT)),w===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.R8UI),O===n.UNSIGNED_SHORT&&($=n.R16UI),O===n.UNSIGNED_INT&&($=n.R32UI),O===n.BYTE&&($=n.R8I),O===n.SHORT&&($=n.R16I),O===n.INT&&($=n.R32I)),w===n.RG&&(O===n.FLOAT&&($=n.RG32F),O===n.HALF_FLOAT&&($=n.RG16F),O===n.UNSIGNED_BYTE&&($=n.RG8),O===n.UNSIGNED_SHORT&&ht&&($=ht.RG16_EXT),O===n.SHORT&&ht&&($=ht.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.RG8UI),O===n.UNSIGNED_SHORT&&($=n.RG16UI),O===n.UNSIGNED_INT&&($=n.RG32UI),O===n.BYTE&&($=n.RG8I),O===n.SHORT&&($=n.RG16I),O===n.INT&&($=n.RG32I)),w===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.RGB8UI),O===n.UNSIGNED_SHORT&&($=n.RGB16UI),O===n.UNSIGNED_INT&&($=n.RGB32UI),O===n.BYTE&&($=n.RGB8I),O===n.SHORT&&($=n.RGB16I),O===n.INT&&($=n.RGB32I)),w===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.RGBA8UI),O===n.UNSIGNED_SHORT&&($=n.RGBA16UI),O===n.UNSIGNED_INT&&($=n.RGBA32UI),O===n.BYTE&&($=n.RGBA8I),O===n.SHORT&&($=n.RGBA16I),O===n.INT&&($=n.RGBA32I)),w===n.RGB&&(O===n.UNSIGNED_SHORT&&ht&&($=ht.RGB16_EXT),O===n.SHORT&&ht&&($=ht.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),w===n.RGBA){let Q=lt?Xa:ge.getTransfer(J);O===n.FLOAT&&($=n.RGBA32F),O===n.HALF_FLOAT&&($=n.RGBA16F),O===n.UNSIGNED_BYTE&&($=Q===Te?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&ht&&($=ht.RGBA16_EXT),O===n.SHORT&&ht&&($=ht.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function p(C,w){let O;return C?w===null||w===ki||w===yr?O=n.DEPTH24_STENCIL8:w===Gn?O=n.DEPTH32F_STENCIL8:w===ha&&(O=n.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ki||w===yr?O=n.DEPTH_COMPONENT24:w===Gn?O=n.DEPTH_COMPONENT32F:w===ha&&(O=n.DEPTH_COMPONENT16),O}function _(C,w){return D(C)===!0||C.isFramebufferTexture&&C.minFilter!==$e&&C.minFilter!==Vn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function y(C){let w=new WeakRef(C);i.get(C).__ref=w,m.add(w),v.register(C,w,w)}function b(C){let w=i.get(C).__ref;w!==void 0&&(m.delete(w),v.unregister(w))}function R(C){L(C.target)}function P(C){F(C.target)}function L(C){C.removeEventListener("dispose",R),b(C),B(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function F(C){C.removeEventListener("dispose",P),b(C),q(C)}function k(){for(let C of m){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?F(w):L(w))}m.clear(),u.clear()}function B(C){let w=i.get(C);if(w.__webglInit===void 0)return;let O=C.source,rt=d.get(O);if(rt){let J=rt[w.__cacheKey];J.usedTimes--,J.usedTimes===0&&N(C),Object.keys(rt).length===0&&d.delete(O)}i.remove(C)}function N(C){let w=i.get(C);n.deleteTexture(w.__webglTexture);let O=C.source,rt=d.get(O);delete rt[w.__cacheKey],a.memory.textures--}function q(C){let w=i.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let O=C.depthTexture;if(O&&O.renderTarget===C&&L(O),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let lt=0;lt<w.__webglFramebuffer[J].length;lt++)n.deleteFramebuffer(w.__webglFramebuffer[J][lt]);else n.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)n.deleteFramebuffer(w.__webglFramebuffer[J]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let rt=C.textures;for(let J=0,lt=rt.length;J<lt;J++){let ht=i.get(rt[J]);ht.__webglTexture&&(n.deleteTexture(ht.__webglTexture),a.memory.textures--),i.remove(rt[J])}i.remove(C)}let z=0;function j(){z=0}function ut(){return z}function yt(C){z=C}function Rt(){let C=z;return C>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,C}function ot(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function Mt(C,w){let O=i.get(C);if(C.isVideoTexture&&pt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&O.__version!==C.version){let rt=C.image;if(rt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(O,C,w);return}}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+w)}function At(C,w){let O=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){Ie(O,C,w);return}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+w)}function Ot(C,w){let O=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){Ie(O,C,w);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+w)}function wt(C,w){let O=i.get(C);if(C.version>0&&O.__version!==C.version){xn(O,C,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+w)}let Gt={[ks]:n.REPEAT,[Zi]:n.CLAMP_TO_EDGE,[zl]:n.MIRRORED_REPEAT},Pe={[$e]:n.NEAREST,[pc]:n.NEAREST_MIPMAP_NEAREST,[Bu]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[dp]:n.LINEAR_MIPMAP_NEAREST,[bi]:n.LINEAR_MIPMAP_LINEAR},Ht={[xp]:n.NEVER,[Xu]:n.ALWAYS,[vp]:n.LESS,[Wu]:n.LEQUAL,[yp]:n.EQUAL,[qu]:n.GEQUAL,[_p]:n.GREATER,[bp]:n.NOTEQUAL};function oe(C,w){let O=w.magFilter,rt=w.minFilter;if(w.type===Gn&&w.format!==Ji&&w.format!==ts&&t.has("OES_texture_float_linear")===!1&&((O!==$e||rt!==$e&&rt!==pc)&&Ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=$e,rt=rt!==$e&&rt!==Vn&&w.mipmaps.length>0?pc:$e),n.texParameteri(C,n.TEXTURE_WRAP_S,Gt[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Gt[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Gt[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Pe[O]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Pe[rt]),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Ht[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===$e||w.minFilter!==Bu&&w.minFilter!==bi||w.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function le(C,w){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",R),y(w));let rt=w.source,J=d.get(rt);J===void 0&&(J={},d.set(rt,J));let lt=ot(w);if(lt!==C.__cacheKey){J[lt]===void 0&&(J[lt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),J[lt].usedTimes++;let ht=J[C.__cacheKey];ht!==void 0&&(J[C.__cacheKey].usedTimes--,ht.usedTimes===0&&N(w)),C.__cacheKey=lt,C.__webglTexture=J[lt].texture}return O}function Wt(C,w,O){return Math.floor(Math.floor(C/O)/w)}function Re(C,w,O,rt){let lt=C.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,O,rt,w.data);else{lt.sort((St,E)=>St.start-E.start);let ht=0;for(let St=1;St<lt.length;St++){let E=lt[ht],U=lt[St],Z=E.start+E.count,H=Wt(U.start,w.width,4),it=Wt(E.start,w.width,4);U.start<=Z+1&&H===it&&Wt(U.start+U.count-1,w.width,4)===H?E.count=Math.max(E.count,U.start+U.count-E.start):(++ht,lt[ht]=U)}lt.length=ht+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),ft=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let St=0,E=lt.length;St<E;St++){let U=lt[St],Z=Math.floor(U.start/4),H=Math.ceil(U.count/4),it=Z%w.width,K=Math.floor(Z/w.width),vt=H,tt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,K),e.texSubImage2D(n.TEXTURE_2D,0,it,K,vt,tt,O,rt,w.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft)}}function Ie(C,w,O){let rt=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(rt=n.TEXTURE_3D);let J=le(C,w),lt=w.source;e.bindTexture(rt,C.__webglTexture,n.TEXTURE0+O);let ht=i.get(lt);if(lt.version!==ht.__version||J===!0){if(e.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let tt=ge.getPrimaries(ge.workingColorSpace),It=w.colorSpace===Bi?null:ge.getPrimaries(w.colorSpace),Pt=w.colorSpace===Bi||tt===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let Q=S(w.image,!1,s.maxTextureSize);Q=dt(w,Q);let ft=r.convert(w.format,w.colorSpace),St=r.convert(w.type),E=T(w.internalFormat,ft,St,w.normalized,w.colorSpace,w.isVideoTexture);oe(rt,w);let U,Z=w.mipmaps,H=w.isVideoTexture!==!0,it=ht.__version===void 0||J===!0,K=lt.dataReady,vt=_(w,Q);if(w.isDepthTexture)E=p(w.format===ts,w.type),it&&(H?e.texStorage2D(n.TEXTURE_2D,1,E,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,E,Q.width,Q.height,0,ft,St,null));else if(w.isDataTexture)if(Z.length>0){H&&it&&e.texStorage2D(n.TEXTURE_2D,vt,E,Z[0].width,Z[0].height);for(let tt=0,It=Z.length;tt<It;tt++)U=Z[tt],H?K&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,U.width,U.height,ft,St,U.data):e.texImage2D(n.TEXTURE_2D,tt,E,U.width,U.height,0,ft,St,U.data);w.generateMipmaps=!1}else H?(it&&e.texStorage2D(n.TEXTURE_2D,vt,E,Q.width,Q.height),K&&Re(w,Q,ft,St)):e.texImage2D(n.TEXTURE_2D,0,E,Q.width,Q.height,0,ft,St,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){H&&it&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,E,Z[0].width,Z[0].height,Q.depth);for(let tt=0,It=Z.length;tt<It;tt++)if(U=Z[tt],w.format!==Oi)if(ft!==null)if(H){if(K)if(w.layerUpdates.size>0){let Pt=Qu(U.width,U.height,w.format,w.type);for(let bt of w.layerUpdates){let jt=U.data.subarray(bt*Pt/U.data.BYTES_PER_ELEMENT,(bt+1)*Pt/U.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,bt,U.width,U.height,1,ft,jt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,U.width,U.height,Q.depth,ft,U.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,tt,E,U.width,U.height,Q.depth,0,U.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?K&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,U.width,U.height,Q.depth,ft,St,U.data):e.texImage3D(n.TEXTURE_2D_ARRAY,tt,E,U.width,U.height,Q.depth,0,ft,St,U.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{H&&it&&e.texStorage2D(n.TEXTURE_2D,vt,E,Z[0].width,Z[0].height);for(let tt=0,It=Z.length;tt<It;tt++)U=Z[tt],w.format!==Oi?ft!==null?H?K&&e.compressedTexSubImage2D(n.TEXTURE_2D,tt,0,0,U.width,U.height,ft,U.data):e.compressedTexImage2D(n.TEXTURE_2D,tt,E,U.width,U.height,0,U.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?K&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,U.width,U.height,ft,St,U.data):e.texImage2D(n.TEXTURE_2D,tt,E,U.width,U.height,0,ft,St,U.data)}else if(w.isDataArrayTexture)if(H){if(it&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,E,Q.width,Q.height,Q.depth),K)if(w.layerUpdates.size>0){let tt=Qu(Q.width,Q.height,w.format,w.type);for(let It of w.layerUpdates){let Pt=Q.data.subarray(It*tt/Q.data.BYTES_PER_ELEMENT,(It+1)*tt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,It,Q.width,Q.height,1,ft,St,Pt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ft,St,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,E,Q.width,Q.height,Q.depth,0,ft,St,Q.data);else if(w.isData3DTexture)H?(it&&e.texStorage3D(n.TEXTURE_3D,vt,E,Q.width,Q.height,Q.depth),K&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ft,St,Q.data)):e.texImage3D(n.TEXTURE_3D,0,E,Q.width,Q.height,Q.depth,0,ft,St,Q.data);else if(w.isFramebufferTexture){if(it)if(H)e.texStorage2D(n.TEXTURE_2D,vt,E,Q.width,Q.height);else{let tt=Q.width,It=Q.height;for(let Pt=0;Pt<vt;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,E,tt,It,0,ft,St,null),tt>>=1,It>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let tt=n.canvas;if(tt.getAttribute("content")!=="drawable"&&tt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==tt){tt.appendChild(Q),u.add(w),tt.onpaint=jt=>{let Xe=jt.changedElements;for(let Me of u)Xe.includes(Me.image)&&(Me.needsUpdate=!0)},tt.requestPaint();return}let It;try{It=tt.getElementImageDefaultSize(Q)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;tt.requestPaint();return}let Pt=Math.ceil(It.width),bt=Math.ceil(It.height);if(Pt===0||bt===0)return;(it||C.__width!==Pt||C.__height!==bt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pt,bt,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Pt,C.__height=bt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Pt,height:bt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Z.length>0){if(H&&it){let tt=mt(Z[0]);e.texStorage2D(n.TEXTURE_2D,vt,E,tt.width,tt.height)}for(let tt=0,It=Z.length;tt<It;tt++)U=Z[tt],H?K&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,ft,St,U):e.texImage2D(n.TEXTURE_2D,tt,E,ft,St,U);w.generateMipmaps=!1}else if(H){if(it){let tt=mt(Q);e.texStorage2D(n.TEXTURE_2D,vt,E,tt.width,tt.height)}K&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,St,Q)}else e.texImage2D(n.TEXTURE_2D,0,E,ft,St,Q);D(w)&&w.mipmapsAutoUpdate===!0&&A(rt),ht.__version=lt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function xn(C,w,O){if(w.image.length!==6)return;let rt=le(C,w),J=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+O);let lt=i.get(J);if(J.version!==lt.__version||rt===!0){e.activeTexture(n.TEXTURE0+O);let ht=ge.getPrimaries(ge.workingColorSpace),$=w.colorSpace===Bi?null:ge.getPrimaries(w.colorSpace),Q=w.colorSpace===Bi||ht===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ft=w.isCompressedTexture||w.image[0].isCompressedTexture,St=w.image[0]&&w.image[0].isDataTexture,E=[];for(let bt=0;bt<6;bt++)!ft&&!St?E[bt]=S(w.image[bt],!0,s.maxCubemapSize):E[bt]=St?w.image[bt].image:w.image[bt],E[bt]=dt(w,E[bt]);let U=E[0],Z=r.convert(w.format,w.colorSpace),H=r.convert(w.type),it=T(w.internalFormat,Z,H,w.normalized,w.colorSpace),K=w.isVideoTexture!==!0,vt=lt.__version===void 0||rt===!0,tt=J.dataReady,It=_(w,U);oe(n.TEXTURE_CUBE_MAP,w);let Pt;if(w.isDepthTexture){if(it=p(w.format===ts,w.type),vt)if(K)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,it,U.width,U.height);else for(let bt=0;bt<6;bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,it,U.width,U.height,0,Z,H,null)}else if(ft){K&&vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,it,U.width,U.height);for(let bt=0;bt<6;bt++){Pt=E[bt].mipmaps;for(let jt=0;jt<Pt.length;jt++){let Xe=Pt[jt];w.format!==Oi?Z!==null?K?tt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,0,0,Xe.width,Xe.height,Z,Xe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,it,Xe.width,Xe.height,0,Xe.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,0,0,Xe.width,Xe.height,Z,H,Xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,it,Xe.width,Xe.height,0,Z,H,Xe.data)}}}else{if(Pt=w.mipmaps,K&&vt){Pt.length>0&&It++;let bt=mt(E[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,it,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(St){K?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,E[bt].width,E[bt].height,Z,H,E[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,it,E[bt].width,E[bt].height,0,Z,H,E[bt].data);for(let jt=0;jt<Pt.length;jt++){let Me=Pt[jt].image[bt].image;K?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,0,0,Me.width,Me.height,Z,H,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,it,Me.width,Me.height,0,Z,H,Me.data)}}else{K?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Z,H,E[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,it,Z,H,E[bt]);for(let jt=0;jt<Pt.length;jt++){let Xe=Pt[jt];K?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,0,0,Z,H,Xe.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,it,Z,H,Xe.image[bt])}}}D(w)&&w.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),lt.__version=J.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Jt(C,w,O,rt,J,lt){let ht=r.convert(O.format,O.colorSpace),$=r.convert(O.type),Q=T(O.internalFormat,ht,$,O.normalized,O.colorSpace),ft=i.get(w),St=i.get(O);if(St.__renderTarget=w,!ft.__hasExternalTextures){let E=Math.max(1,w.width>>lt),U=Math.max(1,w.height>>lt);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,lt,Q,E,U,w.depth,0,ht,$,null):e.texImage2D(J,lt,Q,E,U,0,ht,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),X(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,J,St.__webglTexture,0,G(w)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,J,St.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function je(C,w,O){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer){let rt=w.depthTexture,J=rt&&rt.isDepthTexture?rt.type:null,lt=p(w.stencilBuffer,J),ht=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;X(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,G(w),lt,w.width,w.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,G(w),lt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,lt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,C)}else{let rt=w.textures;for(let J=0;J<rt.length;J++){let lt=rt[J],ht=r.convert(lt.format,lt.colorSpace),$=r.convert(lt.type),Q=T(lt.internalFormat,ht,$,lt.normalized,lt.colorSpace);X(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,G(w),Q,w.width,w.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,G(w),Q,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Q,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qe(C,w,O){let rt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(w.depthTexture);J.__renderTarget=w;let lt=rt?w.depthTexture.image[0]:w.depthTexture.image;(!J.__webglTexture||lt.width!==w.width||lt.height!==w.height)&&(lt.width=w.width,lt.height=w.height,w.depthTexture.needsUpdate=!0),rt?wt(w.depthTexture,0):Mt(w.depthTexture,0);let ht=J.__webglTexture,$=G(w),Q=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,ft=w.depthTexture.format===ts?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ji)X(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,Q,ht,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ft,Q,ht,0);else if(w.depthTexture.format===ts)X(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,Q,ht,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ft,Q,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nn(C){let w=i.get(C),O=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let rt=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),rt){let J=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,rt.removeEventListener("dispose",J)};rt.addEventListener("dispose",J),w.__depthDisposeCallback=J}w.__boundDepthTexture=rt}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(O)for(let rt=0;rt<6;rt++)qe(w.__webglFramebuffer[rt],C,rt);else C.texture.mipmaps.length>0?qe(w.__webglFramebuffer[0],C,0):qe(w.__webglFramebuffer,C,0);else if(O){w.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[rt]),w.__webglDepthbuffer[rt]===void 0)w.__webglDepthbuffer[rt]=n.createRenderbuffer(),je(w.__webglDepthbuffer[rt],C,!1);else{let J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,lt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),je(w.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function sn(C,w,O){let rt=i.get(C);w!==void 0&&Jt(rt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&nn(C)}function on(C){let w=C.texture,O=i.get(C),rt=i.get(w);C.addEventListener("dispose",P),y(C);let J=C.textures,lt=C.isWebGLCubeRenderTarget===!0,ht=J.length>1;if(ht||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=w.version,a.memory.textures++),lt){O.__webglFramebuffer=[];for(let $=0;$<6;$++)if(w.mipmaps.length>0){O.__webglFramebuffer[$]=[];for(let Q=0;Q<w.mipmaps.length;Q++)O.__webglFramebuffer[$][Q]=n.createFramebuffer()}else O.__webglFramebuffer[$]=n.createFramebuffer()}else{if(w.mipmaps.length>0){O.__webglFramebuffer=[];for(let $=0;$<w.mipmaps.length;$++)O.__webglFramebuffer[$]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(ht)for(let $=0,Q=J.length;$<Q;$++){let ft=i.get(J[$]);ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&X(C)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let $=0;$<J.length;$++){let Q=J[$];O.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[$]);let ft=r.convert(Q.format,Q.colorSpace),St=r.convert(Q.type),E=T(Q.internalFormat,ft,St,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),U=G(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,U,E,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,O.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),je(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),oe(n.TEXTURE_CUBE_MAP,w);for(let $=0;$<6;$++)if(w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)Jt(O.__webglFramebuffer[$][Q],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Q);else Jt(O.__webglFramebuffer[$],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);D(w)?A(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let $=0,Q=J.length;$<Q;$++){let ft=J[$],St=i.get(ft),E=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(E=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(E,St.__webglTexture),oe(E,ft),Jt(O.__webglFramebuffer,C,ft,n.COLOR_ATTACHMENT0+$,E,0),D(ft)&&A(E)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,rt.__webglTexture),oe($,w),w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)Jt(O.__webglFramebuffer[Q],C,w,n.COLOR_ATTACHMENT0,$,Q);else Jt(O.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,$,0);D(w)?A($):w.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&nn(C)}function W(C){let w=C.textures;for(let O=0,rt=w.length;O<rt;O++){let J=w[O];if(D(J)&&J.mipmapsAutoUpdate===!0){let lt=M(C),ht=i.get(J).__webglTexture;e.bindTexture(lt,ht),A(lt),e.unbindTexture()}}}let Ne=[];function pe(C){if(C.samples>0){if(X(C)===!1){let w=C.textures,O=C.width,rt=C.height,J=n.COLOR_BUFFER_BIT,lt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=i.get(C),$=w.length>1;if($)for(let ft=0;ft<w.length;ft++)e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let ft=0;ft<w.length;ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ht.__webglColorRenderbuffer[ft]);let St=i.get(w[ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,St,0)}n.blitFramebuffer(0,0,O,rt,0,0,O,rt,J,n.NEAREST),l===!0&&(Ne.length=0,Ne.push(n.COLOR_ATTACHMENT0+ft),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ne.push(lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let ft=0;ft<w.length;ft++){e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,ht.__webglColorRenderbuffer[ft]);let St=i.get(w[ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,St,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function G(C){return Math.min(s.maxSamples,C.samples)}function X(C){let w=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pt(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function dt(C,w){let O=C.colorSpace,rt=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==qa&&O!==Bi&&(ge.getTransfer(O)===Te?(rt!==Oi||J!==Yn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",O)),w}function mt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Rt,this.resetTextureUnits=j,this.getTextureUnits=ut,this.setTextureUnits=yt,this.setTexture2D=Mt,this.setTexture2DArray=At,this.setTexture3D=Ot,this.setTextureCube=wt,this.rebindTextures=sn,this.setupRenderTarget=on,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=nn,this.setupFrameBufferTexture=Jt,this.useMultisampledRTT=X,this.dispose=k}function g_(n,t){function e(i,s=Bi){let r,a=ge.getTransfer(s);if(i===Yn)return n.UNSIGNED_BYTE;if(i===gc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===go)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zu)return n.BYTE;if(i===Hu)return n.SHORT;if(i===ha)return n.UNSIGNED_SHORT;if(i===mc)return n.INT;if(i===ki)return n.UNSIGNED_INT;if(i===Gn)return n.FLOAT;if(i===Wn)return n.HALF_FLOAT;if(i===Gu)return n.ALPHA;if(i===xo)return n.RGB;if(i===Oi)return n.RGBA;if(i===Ji)return n.DEPTH_COMPONENT;if(i===ts)return n.DEPTH_STENCIL;if(i===vc)return n.RED;if(i===yc)return n.RED_INTEGER;if(i===Ks)return n.RG;if(i===_c)return n.RG_INTEGER;if(i===bc)return n.RGBA_INTEGER;if(i===vo||i===yo||i===_o||i===bo)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mc||i===wc||i===Sc||i===Tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ec||i===Ac||i===Rc||i===Cc||i===Pc||i===Mo||i===Ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ec||i===Ac)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Cc)return r.COMPRESSED_R11_EAC;if(i===Pc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Mo)return r.COMPRESSED_RG11_EAC;if(i===Ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===kc||i===Oc||i===Bc||i===zc||i===Hc||i===Vc||i===Gc||i===Wc||i===qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Lc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xc||i===$c||i===Yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Xc)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zc||i===Kc||i===wo||i===Jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===yr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function __(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,Ku(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,S,D,A){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),u(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),f(g,x),x.isMeshPhysicalMaterial&&d(g,x,A)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),v(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,S,D):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===_n&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===_n&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let S=t.get(x),D=S.envMap,A=S.envMapRotation;D&&(g.envMap.value=D,g.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(A)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(l0),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,S,D){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*S,g.scale.value=D*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,S){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===_n&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function v(g,x){let S=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function b_(n,t,e,i){let s={},r={};function a(S,D){let A=D.program;i.uniformBlockBinding(S,A,s[S.id])}function o(S,D){let A=s[S.id];A===void 0&&(m(S),A=l(S),s[S.id]=A,S.addEventListener("dispose",g));let M=D.program;i.updateUBOMapping(S,M);let T=t.render.frame;r[S.id]!==T&&(c(S),r[S.id]=T)}function l(S){let D=n.createBuffer(),A=S.__size,M=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,D),n.bufferData(n.UNIFORM_BUFFER,A,M),n.bindBuffer(n.UNIFORM_BUFFER,null),D}function c(S){let D=s[S.id],A=S.uniforms,M=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,D);for(let T=0,p=A.length;T<p;T++){let _=A[T];if(Array.isArray(_))for(let y=0,b=_.length;y<b;y++)h(_[y],T,y,M);else h(_,T,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,D,A,M){if(f(S,D,A,M)===!0){let T=S.__offset,p=S.value;if(Array.isArray(p)){let _=0;for(let y=0;y<p.length;y++){let b=p[y],R=v(b,!0);u(b,S.__data,_),_+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,S.__data)}}function u(S,D,A){typeof S=="number"||typeof S=="boolean"?D[A]=S:S.isMatrix3?(D[A]=S.elements[0],D[A+1]=S.elements[1],D[A+2]=S.elements[2],D[A+3]=0,D[A+4]=S.elements[3],D[A+5]=S.elements[4],D[A+6]=S.elements[5],D[A+7]=0,D[A+8]=S.elements[6],D[A+9]=S.elements[7],D[A+10]=S.elements[8],D[A+11]=0):ArrayBuffer.isView(S)?D.set(S.subarray(0,D.length-A),A):S.toArray(D,A)}function f(S,D,A,M){let T=S.value,p=D+"_"+A;if(Array.isArray(T)){M[p]===void 0&&(M[p]=[]);let _=M[p],y=!1;for(let b=0;b<T.length;b++)d(T[b],_,b)===!0&&(y=!0);return y}return d(T,M,p)}function d(S,D,A){if(D[A]===void 0)return typeof S=="number"||typeof S=="boolean"?D[A]=S:ArrayBuffer.isView(S)?D[A]=S.slice():D[A]=S.clone(),!0;{let M=D[A];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return D[A]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(M.equals(S)===!1)return M.copy(S),!0}}return!1}function m(S){let D=S.uniforms,A=0,M=16;for(let p=0,_=D.length;p<_;p++){let y=Array.isArray(D[p])?D[p]:[D[p]];for(let b=0,R=y.length;b<R;b++){let P=y[b],L=Array.isArray(P.value)?P.value:[P.value],F=Array.isArray(D[p])||Array.isArray(P.value),k=A;for(let N=0,q=L.length;N<q;N++){let z=L[N],j=v(z,F),ut=A%M,yt=ut%j.boundary,Rt=ut+yt;A+=yt,Rt!==0&&M-Rt<j.storage&&(A+=M-Rt),N===0&&(k=A),A+=j.storage}let B=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new B((A-k)/Float32Array.BYTES_PER_ELEMENT),P.__offset=k}}let T=A%M;return T>0&&(A+=M-T),S.__size=A,S.__cache={},this}function v(S,D){let A={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(A.boundary=4,A.storage=4):S.isVector2?(A.boundary=8,A.storage=8):S.isVector3||S.isColor?(A.boundary=16,A.storage=12):S.isVector4?(A.boundary=16,A.storage=16):S.isMatrix3?(A.boundary=16,A.storage=48):S.isMatrix4?(A.boundary=16,A.storage=64):S.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(A.boundary=16,A.storage=S.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",S),D===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function g(S){let D=S.target;D.removeEventListener("dispose",g),n.deleteBuffer(s[D.id]),delete s[D.id],delete r[D.id]}function x(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:x}}function w_(){return es===null&&(es=new ja(M_,16,16,Ks,Wn),es.name="DFG_LUT",es.minFilter=Vn,es.magFilter=Vn,es.wrapS=Zi,es.wrapT=Zi,es.generateMipmaps=!1,es.needsUpdate=!0),es}var kg,Og,Bg,zg,Hg,Vg,Gg,Wg,qg,Xg,$g,Yg,Zg,Kg,Jg,jg,Qg,t1,e1,n1,i1,s1,r1,a1,o1,l1,c1,h1,u1,f1,d1,p1,m1,g1,x1,v1,y1,_1,b1,M1,w1,S1,T1,E1,A1,R1,C1,P1,I1,L1,D1,N1,U1,F1,k1,O1,B1,z1,H1,V1,G1,W1,q1,X1,$1,Y1,Z1,K1,J1,j1,Q1,tx,ex,nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,vx,yx,_x,bx,Mx,wx,Sx,Tx,Ex,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nx,Ux,Fx,kx,Ox,Bx,zx,Hx,Vx,Gx,Wx,qx,Xx,$x,Yx,Zx,Kx,Jx,jx,Qx,tv,ev,nv,iv,sv,rv,av,ov,lv,cv,hv,uv,fv,dv,pv,mv,se,br,nh,gv,Dp,xv,cf,Ct,ns,th,yv,Qp,Np,Tv,Ev,t0,e0,Av,Rv,Cv,fa,zv,n0,i0,s0,r0,a0,o0,Up,Fp,kp,Op,Bp,hf,uf,ff,of,ua,Cy,Py,Vp,Ny,eh,zy,Vy,Wy,Xy,Yy,Jy,pf,mf,r_,c_,h_,u_,f_,Jp,To,lf,x_,v_,gf,xf,y_,l0,M_,es,sh,is=Ls(()=>{af();af();kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Og=`#ifdef USE_ALPHAHASH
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
#endif`,Vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gg=`#ifdef USE_AOMAP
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
#endif`,Wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
#endif`,Xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yg=`vec3 objectNormal = vec3( normal );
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
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,i1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,s1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,r1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,a1=`#define PI 3.141592653589793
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
} // validated`,o1=`vec3 transformedNormal = objectNormal;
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
#endif`,l1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f1="gl_FragColor = linearToOutputTexel( gl_FragColor );",d1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,g1=`#ifdef USE_ENVMAP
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
#endif`,x1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v1=`#ifdef USE_ENVMAP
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
#endif`,y1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w1=`#ifdef USE_GRADIENTMAP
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
}`,S1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,R1=`#ifdef USE_ANISOTROPY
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
#endif`,C1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D1=`PhysicalMaterial material;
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
#endif`,N1=`uniform sampler2D dfgLUT;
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
}`,U1=`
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
#endif`,F1=`#if defined( RE_IndirectDiffuse )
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
#endif`,k1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,B1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X1=`#if defined( USE_POINTS_UV )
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
#endif`,$1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K1=`#if defined( USE_MORPHCOLORS )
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
#endif`,J1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j1=`#ifdef USE_MORPHTARGETS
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
#endif`,Q1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rx=`#ifdef USE_NORMALMAP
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
#endif`,ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bx=`float getShadowMask() {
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
}`,Mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Px=`#ifdef USE_TRANSMISSION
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
#endif`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kx=`uniform sampler2D t2D;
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bx=`uniform float backgroundBlurriness;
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`#include <common>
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
}`,Gx=`#if DEPTH_PACKING == 3200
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
}`,Wx=`#define DISTANCE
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
}`,qx=`#define DISTANCE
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`uniform float scale;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,Jx=`uniform vec3 diffuse;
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
}`,jx=`#define LAMBERT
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
}`,Qx=`#define LAMBERT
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
}`,tv=`#define MATCAP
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
}`,ev=`#define MATCAP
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
}`,nv=`#define NORMAL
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
}`,iv=`#define NORMAL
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
}`,sv=`#define PHONG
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
}`,rv=`#define PHONG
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
}`,av=`#define STANDARD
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
}`,ov=`#define STANDARD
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
}`,lv=`#define TOON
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
}`,cv=`#define TOON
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
}`,hv=`uniform float size;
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
}`,uv=`uniform vec3 diffuse;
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
}`,fv=`#include <common>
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
}`,dv=`uniform vec3 color;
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
}`,pv=`uniform float rotation;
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
}`,mv=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:kg,alphahash_pars_fragment:Og,alphamap_fragment:Bg,alphamap_pars_fragment:zg,alphatest_fragment:Hg,alphatest_pars_fragment:Vg,aomap_fragment:Gg,aomap_pars_fragment:Wg,batching_pars_vertex:qg,batching_vertex:Xg,begin_vertex:$g,beginnormal_vertex:Yg,bsdfs:Zg,iridescence_fragment:Kg,bumpmap_pars_fragment:Jg,clipping_planes_fragment:jg,clipping_planes_pars_fragment:Qg,clipping_planes_pars_vertex:t1,clipping_planes_vertex:e1,color_fragment:n1,color_pars_fragment:i1,color_pars_vertex:s1,color_vertex:r1,common:a1,defaultnormal_vertex:o1,displacementmap_pars_vertex:l1,displacementmap_vertex:c1,emissivemap_fragment:h1,emissivemap_pars_fragment:u1,colorspace_fragment:f1,colorspace_pars_fragment:d1,envmap_fragment:p1,envmap_common_pars_fragment:m1,envmap_pars_fragment:g1,envmap_pars_vertex:x1,envmap_physical_pars_fragment:R1,envmap_vertex:v1,fog_vertex:y1,fog_pars_vertex:_1,fog_fragment:b1,fog_pars_fragment:M1,gradientmap_pars_fragment:w1,lightmap_pars_fragment:S1,lights_lambert_fragment:T1,lights_lambert_pars_fragment:E1,lights_pars_begin:A1,lights_toon_fragment:C1,lights_toon_pars_fragment:P1,lights_phong_fragment:I1,lights_phong_pars_fragment:L1,lights_physical_fragment:D1,lights_physical_pars_fragment:N1,lights_fragment_begin:U1,lights_fragment_maps:F1,lights_fragment_end:k1,lightprobes_pars_fragment:O1,logdepthbuf_fragment:B1,logdepthbuf_pars_fragment:z1,logdepthbuf_pars_vertex:H1,logdepthbuf_vertex:V1,map_fragment:G1,map_pars_fragment:W1,map_particle_fragment:q1,map_particle_pars_fragment:X1,metalnessmap_fragment:$1,metalnessmap_pars_fragment:Y1,morphinstance_vertex:Z1,morphcolor_vertex:K1,morphnormal_vertex:J1,morphtarget_pars_vertex:j1,morphtarget_vertex:Q1,normal_fragment_begin:tx,normal_fragment_maps:ex,normal_pars_fragment:nx,normal_pars_vertex:ix,normal_vertex:sx,normalmap_pars_fragment:rx,clearcoat_normal_fragment_begin:ax,clearcoat_normal_fragment_maps:ox,clearcoat_pars_fragment:lx,iridescence_pars_fragment:cx,opaque_fragment:hx,packing:ux,premultiplied_alpha_fragment:fx,project_vertex:dx,dithering_fragment:px,dithering_pars_fragment:mx,roughnessmap_fragment:gx,roughnessmap_pars_fragment:xx,shadowmap_pars_fragment:vx,shadowmap_pars_vertex:yx,shadowmap_vertex:_x,shadowmask_pars_fragment:bx,skinbase_vertex:Mx,skinning_pars_vertex:wx,skinning_vertex:Sx,skinnormal_vertex:Tx,specularmap_fragment:Ex,specularmap_pars_fragment:Ax,tonemapping_fragment:Rx,tonemapping_pars_fragment:Cx,transmission_fragment:Px,transmission_pars_fragment:Ix,uv_pars_fragment:Lx,uv_pars_vertex:Dx,uv_vertex:Nx,worldpos_vertex:Ux,background_vert:Fx,background_frag:kx,backgroundCube_vert:Ox,backgroundCube_frag:Bx,cube_vert:zx,cube_frag:Hx,depth_vert:Vx,depth_frag:Gx,distance_vert:Wx,distance_frag:qx,equirect_vert:Xx,equirect_frag:$x,linedashed_vert:Yx,linedashed_frag:Zx,meshbasic_vert:Kx,meshbasic_frag:Jx,meshlambert_vert:jx,meshlambert_frag:Qx,meshmatcap_vert:tv,meshmatcap_frag:ev,meshnormal_vert:nv,meshnormal_frag:iv,meshphong_vert:sv,meshphong_frag:rv,meshphysical_vert:av,meshphysical_frag:ov,meshtoon_vert:lv,meshtoon_frag:cv,points_vert:hv,points_frag:uv,shadow_vert:fv,shadow_frag:dv,sprite_vert:pv,sprite_frag:mv},br=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new to(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fi(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:_r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:xr});r.uniforms.tEquirect.value=e;let a=new Ee(s,r),o=e.minFilter;return e.minFilter===bi&&(e.minFilter=Vn),new bs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},nh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new bs(1,10,null),this._boxMesh=new Ee(new Fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ms||t.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ip(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ip(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};gv=256,Dp=256,xv=512,cf=class{constructor(t){this._cubeMapGenerator=new nh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Qc(6/r),16),gv),o=Math.min(2*a,Dp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ih(a,!1,!1),i.texture.minFilter=Vn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=vv());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ms||t.mapping===Zs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Qc(s),Dp),xv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ih(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Ct={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},ns={basic:{uniforms:Fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Fn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Fn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Bt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Fn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Fn([Ct.points,Ct.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Fn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Fn([Ct.common,Ct.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Fn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Fn([Ct.sprite,Ct.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:Fn([Ct.common,Ct.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:Fn([Ct.lights,Ct.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ns.physical={uniforms:Fn([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};th={r:0,b:0,g:0},yv=new Qt,Qp=new te;Qp.set(-1,0,0,0,1,0,0,0,1);Np=256,Tv=3,Ev=20,t0=256,e0=16,Av=3,Rv=new Y,Cv=new Bt,fa=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Rv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Cv));let g=new bs(i,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Np,Qc(t))}_fromTexture(t,e){t.mapping===Ms||t.mapping===Zs?this._setSize(t.image.length===0?Np:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ih(t,!1,!1),i=Math.log2(t)-Tv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ih(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Pv(),this._integrationMaterial=Iv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/e0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Av)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(t0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Lv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};zv={[Iu]:"LINEAR_TONE_MAPPING",[Lu]:"REINHARD_TONE_MAPPING",[Du]:"CINEON_TONE_MAPPING",[Nu]:"ACES_FILMIC_TONE_MAPPING",[Fu]:"AGX_TONE_MAPPING",[ku]:"NEUTRAL_TONE_MAPPING",[Uu]:"CUSTOM_TONE_MAPPING"};n0=new wn,i0=new ys(1,1),s0=new eo(1),r0=new Ya,a0=new ql,o0=new to,Up=[],Fp=[],kp=new Float32Array(16),Op=new Float32Array(9),Bp=new Float32Array(4);hf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=oy(e.type)}},uf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ay(e.type)}},ff=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},of=/(\w+)(\])?(\[|\.)?/g;ua=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ry(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};Cy=37297,Py=0;Vp=new te;Ny={[Iu]:"Linear",[Lu]:"Reinhard",[Du]:"Cineon",[Nu]:"ACESFilmic",[Fu]:"AgX",[ku]:"Neutral",[Uu]:"Custom"};eh=new Y;zy=/^[ \t]*#include +<([\w\d./]+)>/gm;Vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Wy={[fo]:"SHADOWMAP_TYPE_PCF",[la]:"SHADOWMAP_TYPE_VSM"};Xy={[Zs]:"ENVMAP_MODE_REFRACTION"};Yy={[Pu]:"ENVMAP_BLENDING_MULTIPLY",[up]:"ENVMAP_BLENDING_MIX",[fp]:"ENVMAP_BLENDING_ADD"};Jy=0,pf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new mf(t),e.set(t,i)),i}},mf=class{constructor(t){this.id=Jy++,this.code=t,this.usedTimes=0}};r_=0;c_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h_=`uniform sampler2D shadow_pass;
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
}`,u_=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],f_=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Jp=new Qt,To=new Y,lf=new Y;x_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v_=`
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

}`,gf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new no(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ye({vertexShader:x_,fragmentShader:v_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xf=class extends ji{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new gf,x={},S=e.getContextAttributes(),D=null,A=null,M=[],T=[],p=new Yt,_=null,y=null,b=new Hn;b.viewport=new Ce;let R=new Hn;R.viewport=new Ce;let P=[b,R],L=new fc,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let Mt=M[ot];return Mt===void 0&&(Mt=new sa,M[ot]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(ot){let Mt=M[ot];return Mt===void 0&&(Mt=new sa,M[ot]=Mt),Mt.getGripSpace()},this.getHand=function(ot){let Mt=M[ot];return Mt===void 0&&(Mt=new sa,M[ot]=Mt),Mt.getHandSpace()};function B(ot){let Mt=T.indexOf(ot.inputSource);if(Mt===-1)return;let At=M[Mt];At!==void 0&&(At.update(ot.inputSource,ot.frame,c||a),At.dispatchEvent({type:ot.type,data:ot.inputSource}))}function N(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",q);for(let ot=0;ot<M.length;ot++){let Mt=T[ot];Mt!==null&&(T[ot]=null,M[ot].disconnect(Mt))}F=null,k=null,g.reset();for(let ot in x)delete x[ot];if(t.setRenderTarget(D),d=null,f=null,u=null,s=null,A=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(p.width,p.height,!1),y!==null){let ot=y.camera;ot.fov=y.fov,ot.zoom=y.zoom,ot.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,i.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){o=ot,i.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(D=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",N),s.addEventListener("inputsourceschange",q),S.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ot=null,wt=null;S.depth&&(wt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=S.stencil?ts:Ji,Ot=S.stencil?yr:ki);let Gt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new Je(f.textureWidth,f.textureHeight,{format:Oi,type:Yn,depthTexture:new ys(f.textureWidth,f.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let At={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new Je(d.framebufferWidth,d.framebufferHeight,{format:Oi,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Rt.setContext(s),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(ot){for(let Mt=0;Mt<ot.removed.length;Mt++){let At=ot.removed[Mt],Ot=T.indexOf(At);Ot>=0&&(T[Ot]=null,M[Ot].disconnect(At))}for(let Mt=0;Mt<ot.added.length;Mt++){let At=ot.added[Mt],Ot=T.indexOf(At);if(Ot===-1){for(let Gt=0;Gt<M.length;Gt++)if(Gt>=T.length){T.push(At),Ot=Gt;break}else if(T[Gt]===null){T[Gt]=At,Ot=Gt;break}if(Ot===-1)break}let wt=M[Ot];wt&&wt.connect(At)}}function z(ot,Mt){Mt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(Mt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let Mt=ot.near,At=ot.far;g.texture!==null&&(g.depthNear>0&&(Mt=g.depthNear),g.depthFar>0&&(At=g.depthFar)),L.near=R.near=b.near=Mt,L.far=R.far=b.far=At,(F!==L.near||k!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,k=L.far),L.layers.mask=ot.layers.mask|6,b.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;let Ot=ot.parent,wt=L.cameras;z(L,Ot);for(let Gt=0;Gt<wt.length;Gt++)z(wt[Gt],Ot);L.projectionMatrix.copy(b.projectionMatrix),L.projectionMatrixInverse.copy(b.projectionMatrixInverse),y===null&&ot.isPerspectiveCamera&&(y={camera:ot,fov:ot.fov,zoom:ot.zoom}),j(ot,L,Ot)};function j(ot,Mt,At){At===null?ot.matrix.copy(Mt.matrixWorld):(ot.matrix.copy(At.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(Mt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(Mt.projectionMatrix),ot.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=Vl*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ot){l=ot,f!==null&&(f.fixedFoveation=ot),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ot)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(ot){return x[ot]};let ut=null;function yt(ot,Mt){if(h=Mt.getViewerPose(c||a),m=Mt,h!==null){let At=h.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let Ot=!1;At.length!==L.cameras.length&&(L.cameras.length=0,Ot=!0);for(let Ht=0;Ht<At.length;Ht++){let oe=At[Ht],le=null;if(d!==null)le=d.getViewport(oe);else{let Re=u.getViewSubImage(f,oe);le=Re.viewport,Ht===0&&(t.setRenderTargetTextures(A,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(A))}let Wt=P[Ht];Wt===void 0&&(Wt=new Hn,Wt.layers.enable(Ht),Wt.viewport=new Ce,P[Ht]=Wt),Wt.matrix.fromArray(oe.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(oe.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(le.x,le.y,le.width,le.height),Ht===0&&(L.matrix.copy(Wt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ot===!0&&L.cameras.push(Wt)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Ht=u.getDepthInformation(At[0]);Ht&&Ht.isValid&&Ht.texture&&g.init(Ht,s.renderState)}if(wt&&wt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Ht=0;Ht<At.length;Ht++){let oe=At[Ht].camera;if(oe){let le=x[oe];le||(le=new no,x[oe]=le);let Wt=u.getCameraImage(oe);le.sourceTexture=Wt}}}}for(let At=0;At<M.length;At++){let Ot=T[At],wt=M[At];Ot!==null&&wt!==void 0&&wt.update(Ot,Mt,c||a)}ut&&ut(ot,Mt),Mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Mt}),m=null}let Rt=new jp;Rt.setAnimationLoop(yt),this.setAnimationLoop=function(ot){ut=ot},this.dispose=function(){}}},y_=new Qt,l0=new te;l0.set(-1,0,0,0,1,0,0,0,1);M_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),es=null;sh=class{constructor(t={}){let{canvas:e=wp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Yn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let v=d,g=new Set([bc,_c,yc]),x=new Set([Yn,ki,ha,yr,gc,xc]),S=new Uint32Array(4),D=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,T=null,p=[],_=[],y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,R=!1,P=null,L=null,F=null,k=null;this._outputColorSpace=cn;let B=0,N=0,q=null,z=-1,j=null,ut=new Ce,yt=new Ce,Rt=null,ot=new Bt(0),Mt=0,At=e.width,Ot=e.height,wt=1,Gt=null,Pe=null,Ht=new Ce(0,0,At,Ot),oe=new Ce(0,0,At,Ot),le=!1,Wt=new Bs,Re=new Xl,Ie=!1,xn=!1,Jt=new Qt,je=new Y,qe=new Ce,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},sn=!1;function on(){return q===null?wt:1}let W=i;function Ne(I,V){return e.getContext(I,V)}let pe,G,X,pt,dt,mt,C,w,O,rt,J,lt,ht,$,Q,ft,St,E,U,Z,H,it,K;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),W===null){let V="webgl2";if(W=Ne(V,I),W===null)throw Ne(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}vt()}catch(I){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),$t("WebGLRenderer: "+I.message),I}function vt(){pe=new Nv(W),pe.init(),H=new g_(W,pe),G=new wv(W,pe,t,H),X=new p_(W,pe),G.reversedDepthBuffer&&f&&X.buffers.depth.setReversed(!0),L=W.createFramebuffer(),F=W.createFramebuffer(),k=W.createFramebuffer(),pt=new kv(W),dt=new t_,mt=new m_(W,pe,X,dt,G,H,pt),C=new Dv(b),w=new Fg(W),it=new bv(W,w),O=new Uv(W,w,pt,it),rt=new Bv(W,O,w,it,pt),E=new Ov(W,G,mt),Q=new Sv(dt),J=new Qy(b,C,pe,G,it,Q),lt=new __(b,dt),ht=new n_,$=new l_(pe),St=new _v(b,C,X,rt,m,l),ft=new d_(b,rt,G),K=new b_(W,pt,G,X),U=new Mv(W,pe,pt),Z=new Fv(W,pe,pt),pt.programs=J.programs,b.capabilities=G,b.extensions=pe,b.properties=dt,b.renderLists=ht,b.shadowMap=ft,b.state=X,b.info=pt}v!==Yn&&(y=new Hv(v,e.width,e.height,o,s,r));let tt=new xf(b,W);this.xr=tt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let I=pe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=pe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(I){I===void 0||I===wt||(wt=I,this.setSize(At,Ot,!1))},this.getSize=function(I){return I.set(At,Ot)},this.setSize=function(I,V,ct=!0){if(tt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=I,Ot=V,e.width=Math.floor(I*wt),e.height=Math.floor(V*wt),ct===!0&&(e.style.width=I+"px",e.style.height=V+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,I,V)},this.getDrawingBufferSize=function(I){return I.set(At*wt,Ot*wt).floor()},this.setDrawingBufferSize=function(I,V,ct){At=I,Ot=V,wt=ct,e.width=Math.floor(I*ct),e.height=Math.floor(V*ct),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,I,V)},this.setEffects=function(I){if(v===Yn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let V=0;V<I.length;V++)if(I[V].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ut)},this.getViewport=function(I){return I.copy(Ht)},this.setViewport=function(I,V,ct,et){I.isVector4?Ht.set(I.x,I.y,I.z,I.w):Ht.set(I,V,ct,et),X.viewport(ut.copy(Ht).multiplyScalar(on()).round())},this.getScissor=function(I){return I.copy(oe)},this.setScissor=function(I,V,ct,et){I.isVector4?oe.set(I.x,I.y,I.z,I.w):oe.set(I,V,ct,et),X.scissor(yt.copy(oe).multiplyScalar(on()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(I){X.setScissorTest(le=I)},this.setOpaqueSort=function(I){Gt=I},this.setTransparentSort=function(I){Pe=I},this.getClearColor=function(I){return I.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(I=!0,V=!0,ct=!0){let et=0;if(I){let at=!1;if(q!==null){let Tt=q.texture.format;at=g.has(Tt)}if(at){let Tt=q.texture.type,Ft=x.has(Tt),Et=St.getClearColor(),Lt=St.getClearAlpha(),Vt=Et.r,Kt=Et.g,me=Et.b;Ft?(S[0]=Vt,S[1]=Kt,S[2]=me,S[3]=Lt,W.clearBufferuiv(W.COLOR,0,S)):(D[0]=Vt,D[1]=Kt,D[2]=me,D[3]=Lt,W.clearBufferiv(W.COLOR,0,D))}else et|=W.COLOR_BUFFER_BIT}V&&(et|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(et|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&W.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),P=I},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),y!==null&&y.dispose(),St.dispose(),ht.dispose(),$.dispose(),mt.dispose(),dt.dispose(),C.dispose(),rt.dispose(),O.dispose(),it.dispose(),K.dispose(),J.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",fs),tt.removeEventListener("sessionend",di),pi.stop()};function It(I){I.preventDefault(),Yu("WebGLRenderer: Context Lost."),R=!0}function Pt(){Yu("WebGLRenderer: Context Restored."),R=!1;let I=pt.autoReset,V=ft.enabled,ct=ft.autoUpdate,et=ft.needsUpdate,at=ft.type;vt(),pt.autoReset=I,ft.enabled=V,ft.autoUpdate=ct,ft.needsUpdate=et,ft.type=at}function bt(I){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function jt(I){let V=I.target;V.removeEventListener("dispose",jt),Xe(V)}function Xe(I){Me(I),dt.remove(I)}function Me(I){let V=dt.get(I).programs;V!==void 0&&(V.forEach(function(ct){J.releaseProgram(ct)}),(I.isShaderMaterial||I.isNodeMaterial)&&J.releaseShaderCache(I))}this.renderBufferDirect=function(I,V,ct,et,at,Tt){V===null&&(V=nn);let Ft=at.isMesh&&at.matrixWorld.determinantAffine()<0,Et=Bm(I,V,ct,et,at);X.setMaterial(et,Ft);let Lt=ct.index,Vt=1;if(et.wireframe===!0){if(Lt=O.getWireframeAttribute(ct),Lt===void 0)return;Vt=2}let Kt=ct.drawRange,me=ct.attributes.position,zt=Kt.start*Vt,ce=(Kt.start+Kt.count)*Vt;Tt!==null&&(zt=Math.max(zt,Tt.start*Vt),ce=Math.min(ce,(Tt.start+Tt.count)*Vt)),Lt!==null?(zt=Math.max(zt,0),ce=Math.min(ce,Lt.count)):me!=null&&(zt=Math.max(zt,0),ce=Math.min(ce,me.count));let Ke=ce-zt;if(Ke<0||Ke===1/0)return;it.setup(at,et,Et,ct,Lt);let Fe,Le=U;if(Lt!==null&&(Fe=w.get(Lt),Le=Z,Le.setIndex(Fe)),at.isMesh)et.wireframe===!0?(X.setLineWidth(et.wireframeLinewidth*on()),Le.setMode(W.LINES)):Le.setMode(W.TRIANGLES);else if(at.isLine){let Pn=et.linewidth;Pn===void 0&&(Pn=1),X.setLineWidth(Pn*on()),at.isLineSegments?Le.setMode(W.LINES):at.isLineLoop?Le.setMode(W.LINE_LOOP):Le.setMode(W.LINE_STRIP)}else at.isPoints?Le.setMode(W.POINTS):at.isSprite&&Le.setMode(W.TRIANGLES);if(at.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Le.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let Pn=at._multiDrawStarts,kt=at._multiDrawCounts,zn=at._multiDrawCount,we=Lt?w.get(Lt).bytesPerElement:1,lr=dt.get(et).currentProgram.getUniforms();for(let In=0;In<zn;In++)lr.setValue(W,"_gl_DrawID",In),Le.render(Pn[In]/we,kt[In])}else if(at.isInstancedMesh)Le.renderInstances(zt,Ke,at.count);else if(ct.isInstancedBufferGeometry){let Pn=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,kt=Math.min(ct.instanceCount,Pn);Le.renderInstances(zt,Ke,kt)}else Le.render(zt,Ke)};function Ue(I,V,ct,et){P!==null&&I.isNodeMaterial&&P.setObject(et,I),Ie===!0&&Q.setState(I,ct,!1),I.transparent===!0&&I.side===Un&&I.forceSinglePass===!1?(I.side=_n,I.needsUpdate=!0,Fa(I,V,et),I.side=$s,I.needsUpdate=!0,Fa(I,V,et),I.side=Un):Fa(I,V,et)}this.compile=function(I,V,ct=null){ct===null&&(ct=I),P!==null&&P.renderStart(I,V,ct),T=$.get(ct),T.init(V),_.push(T),ct.traverseVisible(function(at){at.isLight&&at.layers.test(V.layers)&&(T.pushLight(at),at.castShadow&&T.pushShadow(at))}),I!==ct&&I.traverseVisible(function(at){at.isLight&&at.layers.test(V.layers)&&(T.pushLight(at),at.castShadow&&T.pushShadow(at))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),xn=this.localClippingEnabled,Ie=Q.init(this.clippingPlanes,xn),Ie===!0&&Q.setGlobalState(this.clippingPlanes,V),P!==null&&ft.render(T.state.shadowsArray,ct,V);let et=new Set;return I.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Tt=at.material;if(Tt)if(Array.isArray(Tt))for(let Ft=0;Ft<Tt.length;Ft++){let Et=Tt[Ft];Ue(Et,ct,V,at),et.add(Et)}else Ue(Tt,ct,V,at),et.add(Tt)}),T=_.pop(),P!==null&&P.renderEnd(),et},this.compileAsync=function(I,V,ct=null){let et=this.compile(I,V,ct);return new Promise(at=>{function Tt(){if(et.forEach(function(Ft){let Lt=dt.get(Ft).currentProgram;(Lt===void 0||Lt.isReady())&&et.delete(Ft)}),et.size===0){at(I);return}setTimeout(Tt,10)}pe.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let fi=null;function Cn(I){fi&&fi(I)}function fs(){pi.stop()}function di(){pi.start()}let pi=new jp;pi.setAnimationLoop(Cn),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(I){fi=I,tt.setAnimationLoop(I),I===null?pi.stop():pi.start()},tt.addEventListener("sessionstart",fs),tt.addEventListener("sessionend",di),this.render=function(I,V){if(V!==void 0&&V.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(I,V);let ct=tt.enabled===!0&&tt.isPresenting===!0,et=y!==null&&(q===null||ct)&&y.begin(b,q);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(V),V=tt.getCamera()),I.isScene===!0&&I.onBeforeRender(b,I,V,q),T=$.get(I,_.length),T.init(V),T.state.textureUnits=mt.getTextureUnits(),_.push(T),Jt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Re.setFromArrayCamera(V):Wt.setFromProjectionMatrix(Jt,gi,V.reversedDepth),xn=this.localClippingEnabled,Ie=Q.init(this.clippingPlanes,xn),M=ht.get(I,p.length),M.init(),p.push(M),this.info.render.frame++,tt.enabled===!0&&tt.isPresenting===!0){let Ft=b.xr.getDepthSensingMesh();Ft!==null&&or(Ft,V,-1/0,b.sortObjects)}or(I,V,0,b.sortObjects),M.finish(),P!==null&&P.updateLights(T.state.lightsArray),b.sortObjects===!0&&M.sort(Gt,Pe),sn=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,sn&&St.addToRenderList(M,I),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&Q.beginShadows();let at=T.state.shadowsArray;if(ft.render(at,I,V),Ie===!0&&Q.endShadows(),(et&&y.hasRenderPass())===!1){let Ft=M.opaque,Et=M.transmissive;if(T.setupLights(),V.isArrayCamera){let Lt=V.cameras;if(Et.length>0)for(let Vt=0,Kt=Lt.length;Vt<Kt;Vt++){let me=Lt[Vt];qh(Ft,Et,I,me)}sn&&St.render(I);for(let Vt=0,Kt=Lt.length;Vt<Kt;Vt++){let me=Lt[Vt];jo(M,I,me,me.viewport)}}else Et.length>0&&qh(Ft,Et,I,V),sn&&St.render(I),jo(M,I,V)}q!==null&&N===0&&(mt.updateMultisampleRenderTarget(q),mt.updateRenderTargetMipmap(q)),et&&y.end(b),I.isScene===!0&&I.onAfterRender(b,I,V),it.resetDefaultState(),z=-1,j=null,_.pop(),_.length>0?(T=_[_.length-1],mt.setTextureUnits(T.state.textureUnits),Ie===!0&&Q.setGlobalState(b.clippingPlanes,T.state.camera)):T=null,p.pop(),p.length>0?M=p[p.length-1]:M=null,P!==null&&P.renderEnd()};function or(I,V,ct,et){if(I.visible===!1)return;if(I.layers.test(V.layers)){if(I.isGroup)ct=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(V);else if(I.isLight)T.pushLight(I),I.castShadow&&T.pushShadow(I);else if(I.isSprite){let Ft=V.isArrayCamera?Re:Wt;if(!I.frustumCulled||I.intersectsFrustum(Ft)){et&&qe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Jt);let Et=rt.update(I),Lt=I.material;Lt.visible&&M.push(I,Et,Lt,ct,qe.z,null,V)}}else if(I.isMesh||I.isLine||I.isPoints){let Ft=V.isArrayCamera?Re:Wt;if(!I.frustumCulled||I.intersectsFrustum(Ft)){let Et=rt.update(I),Lt=I.material;if(et&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),qe.copy(I.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),qe.copy(Et.boundingSphere.center)),qe.applyMatrix4(I.matrixWorld).applyMatrix4(Jt)),Array.isArray(Lt)){let Vt=Et.groups;for(let Kt=0,me=Vt.length;Kt<me;Kt++){let zt=Vt[Kt],ce=Lt[zt.materialIndex];ce&&ce.visible&&M.push(I,Et,ce,ct,qe.z,zt,V)}}else Lt.visible&&M.push(I,Et,Lt,ct,qe.z,null,V)}}}let Tt=I.children;for(let Ft=0,Et=Tt.length;Ft<Et;Ft++)or(Tt[Ft],V,ct,et)}function jo(I,V,ct,et){let{opaque:at,transmissive:Tt,transparent:Ft}=I;T.setupLightsView(ct),Ie===!0&&Q.setGlobalState(b.clippingPlanes,ct),et&&X.viewport(ut.copy(et)),at.length>0&&Ps(at,V,ct),Tt.length>0&&Ps(Tt,V,ct),Ft.length>0&&Ps(Ft,V,ct),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function qh(I,V,ct,et){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[et.id]===void 0){let zt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[et.id]=new Je(1,1,{generateMipmaps:!0,type:zt?Wn:Yn,minFilter:bi,samples:Math.max(4,G.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Tt=T.state.transmissionRenderTarget[et.id],Ft=et.viewport||ut;Tt.setSize(Ft.z*b.transmissionResolutionScale,Ft.w*b.transmissionResolutionScale);let Et=b.getRenderTarget(),Lt=b.getActiveCubeFace(),Vt=b.getActiveMipmapLevel();b.setRenderTarget(Tt),b.getClearColor(ot),Mt=b.getClearAlpha(),Mt<1&&b.setClearColor(16777215,.5),b.clear(),sn&&St.render(ct);let Kt=b.toneMapping;b.toneMapping=_i;let me=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),T.setupLightsView(et),Ie===!0&&Q.setGlobalState(b.clippingPlanes,et),Ps(I,ct,et),mt.updateMultisampleRenderTarget(Tt),mt.updateRenderTargetMipmap(Tt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ce=0,Ke=V.length;ce<Ke;ce++){let Fe=V[ce],{object:Le,geometry:Pn,material:kt,group:zn}=Fe;if(kt.side===Un&&Le.layers.test(et.layers)){let we=kt.side;kt.side=_n,kt.needsUpdate=!0,Qo(Le,ct,et,Pn,kt,zn),kt.side=we,kt.needsUpdate=!0,zt=!0}}zt===!0&&(mt.updateMultisampleRenderTarget(Tt),mt.updateRenderTargetMipmap(Tt))}b.setRenderTarget(Et,Lt,Vt),b.setClearColor(ot,Mt),me!==void 0&&(et.viewport=me),b.toneMapping=Kt}function Ps(I,V,ct){let et=V.isScene===!0?V.overrideMaterial:null;for(let at=0,Tt=I.length;at<Tt;at++){let Ft=I[at],{object:Et,geometry:Lt,group:Vt}=Ft,Kt=Ft.material;Kt.allowOverride===!0&&et!==null&&(Kt=et),Et.layers.test(ct.layers)&&Qo(Et,V,ct,Lt,Kt,Vt)}}function Qo(I,V,ct,et,at,Tt){P!==null&&at.isNodeMaterial&&P.setObject(I,at),I.onBeforeRender(b,V,ct,et,at,Tt),I.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),at.onBeforeRender(b,V,ct,et,I,Tt),at.transparent===!0&&at.side===Un&&at.forceSinglePass===!1?(at.side=_n,at.needsUpdate=!0,b.renderBufferDirect(ct,V,et,at,I,Tt),at.side=$s,at.needsUpdate=!0,b.renderBufferDirect(ct,V,et,at,I,Tt),at.side=Un):b.renderBufferDirect(ct,V,et,at,I,Tt),I.onAfterRender(b,V,ct,et,at,Tt)}function sd(I){let V=0;for(let ct of I)ct.texture!==null&&V++;return V}function Fa(I,V,ct){V.isScene!==!0&&(V=nn);let et=dt.get(I),at=T.state.lights,Tt=T.state.shadowsArray,Ft=at.state.version,Et=J.getParameters(I,at.state,Tt,V,ct,T.state.lightProbeGridArray),Lt=J.getProgramCacheKey(Et),Vt=et.programs;et.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?V.environment:null,et.fog=V.fog;let Kt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;et.envMap=C.get(I.envMap||et.environment,Kt),et.envMapRotation=et.environment!==null&&I.envMap===null?V.environmentRotation:I.envMapRotation,Vt===void 0&&(I.addEventListener("dispose",jt),Vt=new Map,et.programs=Vt,et.programVariants=new Map);let me=Vt.get(Lt);if(me!==void 0){if(et.currentProgram===me&&et.lightsStateVersion===Ft)return ad(I,Et),me}else Et.uniforms=J.getUniforms(I),P!==null&&I.isNodeMaterial&&P.build(I,ct,Et),I.onBeforeCompile(Et,b),me=J.acquireProgram(Et,Lt),Vt.set(Lt,me),et.uniforms=Et.uniforms;let zt=et.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(zt.clippingPlanes=Q.uniform),ad(I,Et),et.needsLights=Hm(I),et.lightsStateVersion=Ft,et.needsLights&&(zt.ambientLightColor.value=at.state.ambient,zt.sunLights.value=at.state.sun,zt.sunLightShadows.value=at.state.sunShadow,zt.directionalLights.value=at.state.directional,zt.directionalLightShadows.value=at.state.directionalShadow,zt.spotLights.value=at.state.spot,zt.spotLightShadows.value=at.state.spotShadow,zt.rectAreaLights.value=at.state.rectArea,zt.ltc_1.value=at.state.rectAreaLTC1,zt.ltc_2.value=at.state.rectAreaLTC2,zt.pointLights.value=at.state.point,zt.pointLightShadows.value=at.state.pointShadow,zt.hemisphereLights.value=at.state.hemi,zt.sunShadowMatrix.value=at.state.sunShadowMatrix,zt.sunShadowCascade.value=at.state.sunShadowCascade,zt.directionalShadowMatrix.value=at.state.directionalShadowMatrix,zt.spotLightMatrix.value=at.state.spotLightMatrix,zt.spotLightMap.value=at.state.spotLightMap,zt.pointShadowMatrix.value=at.state.pointShadowMatrix),et.numLightProbeGrids=sd(T.state.lightProbeGridArray),et.currentProgram=me,et.uniformsList=null,me}function Om(I,V,ct,et,at){let Tt=dt.get(I),Ft=Tt.currentProgram.id+","+et+","+at,Et=Tt.programVariants.get(Ft);return Et===void 0?(Et=Fa(I,V,ct),Tt.programVariants.set(Ft,Et)):(Tt.currentProgram=Et,Tt.uniformsList=null,Tt.outputColorSpace=et,Tt.toneMapping=at),Et}function rd(I){if(I.uniformsList===null){let V=I.currentProgram.getUniforms();I.uniformsList=ua.seqWithValue(V.seq,I.uniforms)}return I.uniformsList}function ad(I,V){let ct=dt.get(I);ct.outputColorSpace=V.outputColorSpace,ct.batching=V.batching,ct.batchingColor=V.batchingColor,ct.instancing=V.instancing,ct.instancingColor=V.instancingColor,ct.instancingMorph=V.instancingMorph,ct.skinning=V.skinning,ct.morphTargets=V.morphTargets,ct.morphNormals=V.morphNormals,ct.morphColors=V.morphColors,ct.morphTargetsCount=V.morphTargetsCount,ct.numClippingPlanes=V.numClippingPlanes,ct.numIntersection=V.numClipIntersection,ct.vertexAlphas=V.vertexAlphas,ct.vertexTangents=V.vertexTangents,ct.toneMapping=V.toneMapping}function Bm(I,V,ct,et,at){V.isScene!==!0&&(V=nn),mt.resetTextureUnits();let Tt=V.fog,Ft=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?V.environment:null,Et=q===null?b.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ge.workingColorSpace,Lt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Vt=C.get(et.envMap||Ft,Lt),Kt=et.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,me=!!ct.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),zt=!!ct.morphAttributes.position,ce=!!ct.morphAttributes.normal,Ke=!!ct.morphAttributes.color,Fe=_i;et.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Fe=b.toneMapping);let Le=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Pn=Le!==void 0?Le.length:0,kt=dt.get(et),zn=T.state.lights;if(Ie===!0&&(xn===!0||I!==j)){let Be=I===j&&et.id===z;Q.setState(et,I,Be)}let we=!1,lr=!1;et.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==zn.state.version||at.isBatchedMesh&&kt.batching===!1||!at.isBatchedMesh&&kt.batching===!0||at.isBatchedMesh&&kt.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&kt.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&kt.instancing===!1||!at.isInstancedMesh&&kt.instancing===!0||at.isSkinnedMesh&&kt.skinning===!1||!at.isSkinnedMesh&&kt.skinning===!0||at.isInstancedMesh&&kt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&kt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&kt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&kt.instancingMorph===!1&&at.morphTexture!==null||kt.envMap!==Vt||et.fog===!0&&kt.fog!==Tt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==Q.numPlanes||kt.numIntersection!==Q.numIntersection)||kt.vertexAlphas!==Kt||kt.vertexTangents!==me||kt.morphTargets!==zt||kt.morphNormals!==ce||kt.morphColors!==Ke||kt.morphTargetsCount!==Pn||kt.numLightProbeGrids!==sd(T.state.lightProbeGridArray)?we=!0:(kt.outputColorSpace!==Et||kt.toneMapping!==Fe)&&(lr=!0):(we=!0,kt.__version=et.version);let In=kt.currentProgram;(we===!0||lr===!0)&&(In=lr===!0?Om(et,V,at,Et,Fe):Fa(et,V,at),P&&et.isNodeMaterial&&P.onUpdateProgram(et,In,kt));let tl=!1,Is=!1,cr=!1,_e=In.getUniforms(),vn=kt.uniforms;if(X.useProgram(In.program)&&(tl=!0,Is=!0,cr=!0),et.id!==z&&(z=et.id,Is=!0),tl||j!==I){X.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),_e.setValue(W,"projectionMatrix",I.projectionMatrix),_e.setValue(W,"viewMatrix",I.matrixWorldInverse);let ln=_e.map.cameraPosition;ln!==void 0&&ln.setValue(W,je.setFromMatrixPosition(I.matrixWorld)),G.logarithmicDepthBuffer&&_e.setValue(W,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&_e.setValue(W,"isOrthographic",I.isOrthographicCamera===!0),j!==I&&(j=I,Is=!0,cr=!0)}if(kt.needsLights&&(zn.state.sunShadowMap.length>0&&_e.setValue(W,"sunShadowMap",zn.state.sunShadowMap,mt),zn.state.directionalShadowMap.length>0&&_e.setValue(W,"directionalShadowMap",zn.state.directionalShadowMap,mt),zn.state.spotShadowMap.length>0&&_e.setValue(W,"spotShadowMap",zn.state.spotShadowMap,mt),zn.state.pointShadowMap.length>0&&_e.setValue(W,"pointShadowMap",zn.state.pointShadowMap,mt)),at.isSkinnedMesh){_e.setOptional(W,at,"bindMatrix"),_e.setOptional(W,at,"bindMatrixInverse");let Be=at.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),_e.setValue(W,"boneTexture",Be.boneTexture,mt))}at.isBatchedMesh&&(_e.setOptional(W,at,"batchingTexture"),_e.setValue(W,"batchingTexture",at._matricesTexture,mt),_e.setOptional(W,at,"batchingIdTexture"),_e.setValue(W,"batchingIdTexture",at._indirectTexture,mt),_e.setOptional(W,at,"batchingColorTexture"),at._colorsTexture!==null&&_e.setValue(W,"batchingColorTexture",at._colorsTexture,mt));let Ai=ct.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&E.update(at,ct,In),(Is||kt.receiveShadow!==at.receiveShadow)&&(kt.receiveShadow=at.receiveShadow,_e.setValue(W,"receiveShadow",at.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&V.environment!==null&&(vn.envMapIntensity.value=V.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=w_()),Is){if(_e.setValue(W,"toneMappingExposure",b.toneMappingExposure),kt.needsLights&&zm(vn,cr),Tt&&et.fog===!0&&lt.refreshFogUniforms(vn,Tt),lt.refreshMaterialUniforms(vn,et,wt,Ot,T.state.transmissionRenderTarget[I.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Be=A,ln=0;for(let Xi of T.state.lightProbeGridArray)Xi.texture!==null&&(Be.textures[ln]=Xi.texture,Be.min[ln]=Xi.boundingBox.min,Be.max[ln]=Xi.boundingBox.max,Be.resolution[ln]=Xi.resolution,Be.intensity[ln]=Xi.intensity,ln++);for(let Xi in Be)Be[Xi].length=ln;vn.probesSH.value=Be.textures,vn.probesMin.value=Be.min,vn.probesMax.value=Be.max,vn.probesResolution.value=Be.resolution,vn.probesIntensity.value=Be.intensity}ua.upload(W,rd(kt),vn,mt)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(ua.upload(W,rd(kt),vn,mt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&_e.setValue(W,"center",at.center),_e.setValue(W,"modelViewMatrix",at.modelViewMatrix),_e.setValue(W,"normalMatrix",at.normalMatrix),_e.setValue(W,"modelMatrix",at.matrixWorld),et.uniformsGroups!==void 0){let Be=et.uniformsGroups;for(let ln=0,Xi=Be.length;ln<Xi;ln++){let ld=Be[ln];K.update(ld,In),K.bind(ld,In)}}return In}function zm(I,V){I.ambientLightColor.needsUpdate=V,I.sunLights.needsUpdate=V,I.sunLightShadows.needsUpdate=V,I.directionalLights.needsUpdate=V,I.directionalLightShadows.needsUpdate=V,I.pointLights.needsUpdate=V,I.pointLightShadows.needsUpdate=V,I.spotLights.needsUpdate=V,I.spotLightShadows.needsUpdate=V,I.rectAreaLights.needsUpdate=V,I.hemisphereLights.needsUpdate=V}function Hm(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(I,V,ct){let et=dt.get(I);et.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),dt.get(I.texture).__webglTexture=V,dt.get(I.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:ct,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,V){let ct=dt.get(I);ct.__webglFramebuffer=V,ct.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(I,V=0,ct=0){q=I,B=V,N=ct;let et=null,at=!1,Tt=!1;if(I){let Et=dt.get(I);if(Et.__useDefaultFramebuffer!==void 0){X.bindFramebuffer(W.FRAMEBUFFER,Et.__webglFramebuffer),ut.copy(I.viewport),yt.copy(I.scissor),Rt=I.scissorTest,X.viewport(ut),X.scissor(yt),X.setScissorTest(Rt),z=-1;return}else if(Et.__webglFramebuffer===void 0)mt.setupRenderTarget(I);else if(Et.__hasExternalTextures)mt.rebindTextures(I,dt.get(I.texture).__webglTexture,dt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Kt=I.depthTexture;if(Et.__boundDepthTexture!==Kt){if(Kt!==null&&dt.has(Kt)&&(I.width!==Kt.image.width||I.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(I)}}let Lt=I.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Tt=!0);let Vt=dt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Vt[V])?et=Vt[V][ct]:et=Vt[V],at=!0):I.samples>0&&mt.useMultisampledRTT(I)===!1?et=dt.get(I).__webglMultisampledFramebuffer:Array.isArray(Vt)?et=Vt[ct]:et=Vt,ut.copy(I.viewport),yt.copy(I.scissor),Rt=I.scissorTest}else ut.copy(Ht).multiplyScalar(wt).round(),yt.copy(oe).multiplyScalar(wt).round(),Rt=le;if(ct!==0&&(et=L),X.bindFramebuffer(W.FRAMEBUFFER,et)&&X.drawBuffers(I,et),X.viewport(ut),X.scissor(yt),X.setScissorTest(Rt),at){let Et=dt.get(I.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+V,Et.__webglTexture,ct)}else if(Tt){let Et=V;for(let Lt=0;Lt<I.textures.length;Lt++){let Vt=dt.get(I.textures[Lt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Lt,Vt.__webglTexture,ct,Et)}}else if(I!==null&&ct!==0){let Et=dt.get(I.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Et.__webglTexture,ct)}z=-1};function od(I){let V=dt.get(I);return(V.__readFormat!==I.format||V.__readType!==I.type)&&(V.__readFormat=I.format,V.__readType=I.type,V.__formatReadable=G.textureFormatReadable(I.format),V.__typeReadable=G.textureTypeReadable(I.type)),V}this.readRenderTargetPixels=function(I,V,ct,et,at,Tt,Ft,Et=0){if(!(I&&I.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=dt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(Lt=Lt[Ft]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let Vt=X.getBoundFramebuffer(W.READ_FRAMEBUFFER);X.bindFramebuffer(W.READ_FRAMEBUFFER,Lt);try{let Kt=I.textures[Et],me=Kt.format,zt=Kt.type;I.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Et);let ce=od(Kt);if(ce.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=I.width-et&&ct>=0&&ct<=I.height-at&&W.readPixels(V,ct,et,at,H.convert(me),H.convert(zt),Tt)}finally{X.bindFramebuffer(W.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(I,V,ct,et,at,Tt,Ft,Et=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=dt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(Lt=Lt[Ft]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(V>=0&&V<=I.width-et&&ct>=0&&ct<=I.height-at){let Vt=X.getBoundFramebuffer(W.READ_FRAMEBUFFER);X.bindFramebuffer(W.READ_FRAMEBUFFER,Lt);let Kt=I.textures[Et],me=Kt.format,zt=Kt.type;I.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Et);let ce=od(Kt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ke),W.bufferData(W.PIXEL_PACK_BUFFER,Tt.byteLength,W.STREAM_READ),W.readPixels(V,ct,et,at,H.convert(me),H.convert(zt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),X.bindFramebuffer(W.READ_FRAMEBUFFER,Vt);let Fe=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Tp(W,Fe,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ke),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Tt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Ke),W.deleteSync(Fe),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,V=null,ct=0){let et=Math.pow(2,-ct),at=Math.floor(I.image.width*et),Tt=Math.floor(I.image.height*et),Ft=V!==null?V.x:0,Et=V!==null?V.y:0;mt.setTexture2D(I,0),X.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,ct,0,0,Ft,Et,at,Tt),X.unbindTexture()},this.copyTextureToTexture=function(I,V,ct=null,et=null,at=0,Tt=0){let Ft,Et,Lt,Vt,Kt,me,zt,ce,Ke,Fe=I.isCompressedTexture?I.mipmaps[Tt]:I.image;if(ct!==null)Ft=ct.max.x-ct.min.x,Et=ct.max.y-ct.min.y,Lt=ct.isBox3?ct.max.z-ct.min.z:1,Vt=ct.min.x,Kt=ct.min.y,me=ct.isBox3?ct.min.z:0;else{let _e=Math.pow(2,-at);Ft=Math.floor(I.width*_e),Et=Math.floor(I.height*_e),I.isDataArrayTexture?Lt=Fe.depth:I.isData3DTexture?Lt=Math.floor(Fe.depth*_e):Lt=1,Vt=0,Kt=0,me=0}et!==null?(zt=et.x,ce=et.y,Ke=et.z):(zt=0,ce=0,Ke=0);let Le=H.convert(V.format),Pn=H.convert(V.type),kt;V.isData3DTexture?(mt.setTexture3D(V,0),kt=W.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(mt.setTexture2DArray(V,0),kt=W.TEXTURE_2D_ARRAY):(mt.setTexture2D(V,0),kt=W.TEXTURE_2D),X.activeTexture(W.TEXTURE0),X.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,V.flipY),X.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),X.pixelStorei(W.UNPACK_ALIGNMENT,V.unpackAlignment);let zn=X.getParameter(W.UNPACK_ROW_LENGTH),we=X.getParameter(W.UNPACK_IMAGE_HEIGHT),lr=X.getParameter(W.UNPACK_SKIP_PIXELS),In=X.getParameter(W.UNPACK_SKIP_ROWS),tl=X.getParameter(W.UNPACK_SKIP_IMAGES);X.pixelStorei(W.UNPACK_ROW_LENGTH,Fe.width),X.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Fe.height),X.pixelStorei(W.UNPACK_SKIP_PIXELS,Vt),X.pixelStorei(W.UNPACK_SKIP_ROWS,Kt),X.pixelStorei(W.UNPACK_SKIP_IMAGES,me);let Is=I.isDataArrayTexture||I.isData3DTexture,cr=V.isDataArrayTexture||V.isData3DTexture;if(I.isDepthTexture){let _e=dt.get(I),vn=dt.get(V),Ai=dt.get(_e.__renderTarget),Be=dt.get(vn.__renderTarget);X.bindFramebuffer(W.READ_FRAMEBUFFER,Ai.__webglFramebuffer),X.bindFramebuffer(W.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let ln=0;ln<Lt;ln++)Is&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,dt.get(I).__webglTexture,at,me+ln),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,dt.get(V).__webglTexture,Tt,Ke+ln)),W.blitFramebuffer(Vt,Kt,Vt+Ft,Kt+Et,zt,ce,zt+Ft,ce+Et,W.DEPTH_BUFFER_BIT,W.NEAREST);X.bindFramebuffer(W.READ_FRAMEBUFFER,null),X.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(at!==0||I.isRenderTargetTexture||dt.has(I)){let _e=dt.get(I),vn=dt.get(V);X.bindFramebuffer(W.READ_FRAMEBUFFER,F),X.bindFramebuffer(W.DRAW_FRAMEBUFFER,k);for(let Ai=0;Ai<Lt;Ai++)Is?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,_e.__webglTexture,at,me+Ai):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,_e.__webglTexture,at),cr?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,vn.__webglTexture,Tt,Ke+Ai):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,vn.__webglTexture,Tt),at!==0?W.blitFramebuffer(Vt,Kt,Vt+Ft,Kt+Et,zt,ce,zt+Ft,ce+Et,W.COLOR_BUFFER_BIT,W.NEAREST):cr?W.copyTexSubImage3D(kt,Tt,zt,ce,Ke+Ai,Vt,Kt,Ft,Et):W.copyTexSubImage2D(kt,Tt,zt,ce,Vt,Kt,Ft,Et);X.bindFramebuffer(W.READ_FRAMEBUFFER,null),X.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else cr?I.isDataTexture||I.isData3DTexture?W.texSubImage3D(kt,Tt,zt,ce,Ke,Ft,Et,Lt,Le,Pn,Fe.data):V.isCompressedArrayTexture?W.compressedTexSubImage3D(kt,Tt,zt,ce,Ke,Fe.width,Fe.height,Lt,Le,Fe.data):W.texSubImage3D(kt,Tt,zt,ce,Ke,Ft,Et,Lt,Le,Pn,Fe):I.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Tt,zt,ce,Ft,Et,Le,Pn,Fe.data):I.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Tt,zt,ce,Fe.width,Fe.height,Le,Fe.data):W.texSubImage2D(W.TEXTURE_2D,Tt,zt,ce,Ft,Et,Le,Pn,Fe);X.pixelStorei(W.UNPACK_ROW_LENGTH,zn),X.pixelStorei(W.UNPACK_IMAGE_HEIGHT,we),X.pixelStorei(W.UNPACK_SKIP_PIXELS,lr),X.pixelStorei(W.UNPACK_SKIP_ROWS,In),X.pixelStorei(W.UNPACK_SKIP_IMAGES,tl),Tt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&W.generateMipmap(kt),X.unbindTexture()},this.initRenderTarget=function(I){dt.get(I).__webglFramebuffer===void 0&&mt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?mt.setTextureCube(I,0):I.isData3DTexture?mt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?mt.setTexture2DArray(I,0):mt.setTexture2D(I,0),X.unbindTexture()},this.resetState=function(){B=0,N=0,q=null,X.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}}});function bf(n){let t=E_.exec(String(n||""));if(!t)return null;let e=t.slice(1).map((s,r)=>r>4&&r<9?s:+s),i=e.slice(9);return i.some(s=>s<2||s>10)||i.reduce((s,r)=>s+r,0)>24?null:{body:e[0],pods:e[1],tail:e[2],pattern:e[3],num:e[4],a:e[5],b:e[6],c:e[7],glow:e[8],speed:i[0],accel:i[1],handling:i[2],shield:i[3]}}function ws(n,t){let e=bf(n);return e&&{id:"custom",custom:e,code:n,name:t||"Your ship",from:"Built by you",speed:e.speed/10,accel:e.accel/10,handling:e.handling/10,shield:e.shield/10,c:["#"+e.a,"#"+e.b,"#"+e.c],glow:"#"+e.glow}}function d0(n){let t=R_.exec(String(n||""));if(!t)return null;let e=t[1].slice(1).split(".").map(Number);if(e.some((s,r)=>s>=f0[r][2]))return null;let i={a:t[2],b:t[3]};return f0.forEach(([s],r)=>{i[s]=e[r]}),i}function wr(n,t=96,e=""){let i=d0(n)||d0(A_),s="pv"+ ++C_,r="#"+_f[i.skin],a=ch(_f[i.skin],.84),o=ch(_f[i.skin],.62),l="#"+u0[i.hairc],c=ch(u0[i.hairc],.75),h="#"+i.a,u="#"+i.b,f=ch(i.a,.8),d="#17130f",m=[["#e9b48a","#c96f45","#8d3f25"],["#2a1114","#a33a1c","#ff8a2a"],["#9fcbe6","#4f86ba","#e9f4fb"],["#1b1f3a","#3c3f86","#f0e0c8"],["#f0d24a","#d99a1e","#b8641a"],["#0f3d33","#1f8a4c","#b8f03a"]][i.bg],v=`<rect width="200" height="200" fill="${m[0]}"/><circle cx="150" cy="58" r="44" fill="${m[2]}" opacity=".85"/><path d="M0 128l34-26 26 14 40-38 30 34 24-14 46 36v66H0z" fill="${m[1]}"/>`,g=`<path d="M22 200c2-34 26-48 56-52h44c30 4 54 18 56 52z" fill="${h}"/><path d="M122 148c30 4 54 18 56 52h-34c2-22-6-40-22-52z" fill="${f}"/>`+["",`<path d="M60 151l22 49h-20L44 158zM140 151l-22 49h20l18-42z" fill="${u}"/>`,`<path d="M34 172h132v14H27z" fill="${u}"/>`,`<path d="M100 150v50H22c2-34 26-48 56-52z" fill="${u}"/>`][i.suit],x=`<path d="M82 122h36v26a18 14 0 0 1-36 0z" fill="${a}"/><path d="M72 146c6 14 50 14 56 0l6 8c-8 20-60 20-68 0z" fill="${u}"/>`,S=`<ellipse cx="59" cy="92" rx="8" ry="12" fill="${a}"/><ellipse cx="141" cy="92" rx="8" ry="12" fill="${a}"/><path d="M60 78c0-28 16-44 40-44s40 16 40 44c0 38-16 58-40 58S60 116 60 78z" fill="${r}"/><path d="M118 38c14 6 22 20 22 40 0 38-16 58-40 58 20-10 30-34 30-60 0-14-4-28-12-38z" fill="${a}"/><path d="M100 84v16h8" fill="none" stroke="${o}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,D=(P,L)=>[`<circle cx="${P}" cy="82" r="5.5" fill="${d}"/>`,`<ellipse cx="${P}" cy="82" rx="9" ry="7.5" fill="#fff"/><circle cx="${P+1}" cy="82" r="4.5" fill="${d}"/>`,`<path d="M${P-9} 81h18a9 7 0 0 1-18 0z" fill="#fff"/><circle cx="${P+1}" cy="83.5" r="3.8" fill="${d}"/><path d="M${P-10} 80h20" stroke="${d}" stroke-width="4" stroke-linecap="round"/>`,`<path d="M${P-8} 84q8-9 16 0" fill="none" stroke="${d}" stroke-width="5" stroke-linecap="round"/>`,`<ellipse cx="${P}" cy="82" rx="9" ry="7.5" fill="#fff"/><circle cx="${P+1}" cy="82" r="4.5" fill="${d}"/><path d="M${P-9} ${L?78:73}L${P+9} ${L?73:78}" stroke="${d}" stroke-width="0"/><path d="M${P+(L?9:-9)} 77l${L?6:-6}-5" stroke="${d}" stroke-width="4" stroke-linecap="round"/>`][i.eyes],A=i.eyes===3?"":`<path d="M72 ${i.eyes===2?72:67}q9-5 18 0M110 ${i.eyes===2?72:67}q9-5 18 0" fill="none" stroke="${i.hair?c:o}" stroke-width="5" stroke-linecap="round"/>`,M=[`<path d="M88 114q12 9 24 0" fill="none" stroke="${d}" stroke-width="4.5" stroke-linecap="round"/>`,`<path d="M85 111h30c-2 13-28 13-30 0z" fill="${d}"/><path d="M88 111h24v4H88z" fill="#fff"/>`,`<path d="M88 115h24" stroke="${d}" stroke-width="4.5" stroke-linecap="round"/>`,`<path d="M88 114q14 6 25-4" fill="none" stroke="${d}" stroke-width="4.5" stroke-linecap="round"/>`,`<path d="M90 117q10-8 20 0" fill="none" stroke="${d}" stroke-width="4.5" stroke-linecap="round"/>`][i.mouth],T=["",`<path d="M82 107q9-7 18-2 9-5 18 2-9 3-18 1-9 2-18-1z" fill="${l}"/>`,`<path d="M61 88c2 34 18 50 39 50s37-16 39-50c-5 12-9 16-15 17-8-5-40-5-48 0-6-1-10-5-15-17zm27 25q12 8 24 0 2 10-12 10t-12-10z" fill="${l}"/>`,`<path d="M90 124h20l-4 14q-6 5-12 0z" fill="${l}"/>`][i.beard],p=["",`<path d="M57 80c-3-34 18-52 45-52 26 0 45 18 41 52-4-14-9-22-16-26-20 6-42 2-56-2-7 6-12 16-14 28z" fill="${l}"/>`,`<path d="M56 74c-2-30 16-46 44-46 16 0 26 4 34 12 8 8 10 20 9 34-6-16-10-22-18-28-24 14-50 12-69 28z" fill="${l}"/>`,`<path d="M88 12h24l4 34H84z" fill="${l}"/><path d="M60 72c2-12 8-24 16-30l4 6c-8 6-14 14-20 24zm80 0c-2-12-8-24-16-30l-4 6c8 6 14 14 20 24z" fill="${c}"/>`,`<path d="M50 132c-8-60-2-106 50-106s58 46 50 106c-4 6-14 6-18 2 6-22 6-46 0-72-22 6-42 4-62-4-8 24-8 50-2 76-4 4-14 4-18-2z" fill="${l}"/>`,`<g fill="${l}"><circle cx="64" cy="54" r="17"/><circle cx="82" cy="38" r="18"/><circle cx="104" cy="34" r="18"/><circle cx="124" cy="42" r="18"/><circle cx="138" cy="58" r="16"/><circle cx="56" cy="72" r="13"/><circle cx="144" cy="74" r="13"/></g>`,`<path d="M57 78c-3-34 18-50 43-50s46 16 43 50c-6-14-10-20-16-24H73c-6 4-10 10-16 24z" fill="${l}"/><circle cx="100" cy="18" r="15" fill="${c}"/>`,`<path d="M58 70l4-26 10 6 4-20 14 12 10-22 10 22 14-12 4 20 10-6 4 26c-8-12-16-16-24-18-12 4-24 4-36 0-8 2-16 6-24 18z" fill="${l}"/>`,`<path d="M60 66c4-22 20-32 40-32s36 10 40 32c-10-12-20-16-40-16s-30 4-40 16z" fill="${l}" opacity=".75"/>`][i.hair],_=["",`<g fill="none" stroke="${d}" stroke-width="4"><circle cx="81" cy="83" r="13" fill="#fff" fill-opacity=".25"/><circle cx="119" cy="83" r="13" fill="#fff" fill-opacity=".25"/><path d="M94 82q6-5 12 0"/></g>`,`<path d="M66 74h68v10c0 9-8 13-16 13-10 0-12-9-18-9s-8 9-18 9c-8 0-16-4-16-13z" fill="${d}"/><path d="M73 79h14l-6 9q-7-1-8-9z" fill="#fff" opacity=".35"/>`,`<path d="M124 66l-8 34" stroke="${o}" stroke-width="4.5" stroke-linecap="round"/><path d="M117 74l8 3M114 84l8 3M112 93l8 3" stroke="${o}" stroke-width="3" stroke-linecap="round"/>`,`<g fill="${o}"><circle cx="74" cy="98" r="2.5"/><circle cx="82" cy="101" r="2.5"/><circle cx="78" cy="105" r="2.5"/><circle cx="126" cy="98" r="2.5"/><circle cx="118" cy="101" r="2.5"/><circle cx="122" cy="105" r="2.5"/></g>`,`<path d="M62 92c-8 14 2 26 22 26" fill="none" stroke="${d}" stroke-width="4"/><circle cx="58" cy="90" r="10" fill="${u}"/><rect x="82" y="113" width="12" height="9" rx="4" fill="${d}"/>`][i.extra],y=["",`<path d="M52 72c0-34 20-52 48-52s48 18 48 52l-10 4c-22-8-54-8-76 0z" fill="${h}"/><path d="M100 20c28 0 48 18 48 52l-10 4c-6-2-12-4-18-5 2-22-6-42-20-51z" fill="${f}"/><rect x="66" y="42" width="30" height="20" rx="9" fill="${u}"/><rect x="104" y="42" width="30" height="20" rx="9" fill="${u}"/><path d="M50 60h100v9H50z" fill="${d}" opacity=".55"/>`,`<path d="M46 96c-2-48 20-78 54-78s56 30 54 78c0 10-4 22-8 28l-14 4c6-16 8-34 6-52-24-8-52-8-76 0-2 18 0 36 6 52l-14-4c-4-6-8-18-8-28z" fill="${h}"/><path d="M92 18h16v52H92z" fill="${u}"/><path d="M60 76c24-8 56-8 80 0v7c-24-8-56-8-80 0z" fill="${d}"/>`,`<path d="M44 92c0-46 22-76 56-76s56 30 56 76c0 32-20 56-56 56S44 124 44 92z" fill="${h}"/><path d="M100 16c34 0 56 30 56 76 0 32-20 56-56 56 26-10 38-32 38-60 0-32-14-60-38-72z" fill="${f}"/><path d="M54 78c10-16 82-16 92 0 3 22-4 34-14 38-18 6-46 6-64 0-10-4-17-16-14-38z" fill="${d}"/><path d="M62 82c8-9 26-12 38-12L78 112c-12-3-18-14-16-30z" fill="${u}" opacity=".8"/><path d="M84 128h32v6H84z" fill="${u}"/>`,`<circle cx="100" cy="86" r="66" fill="#dff1f7" opacity=".2"/><circle cx="100" cy="86" r="66" fill="none" stroke="#eef7fa" stroke-width="5"/><path d="M56 62c6-16 18-26 32-30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/><path d="M62 144h76l6 12H56z" fill="${h}"/>`][i.helmet],b=i.helmet===3,R=i.helmet===1||i.helmet===2;return`<svg viewBox="0 0 200 200" width="${t}" height="${t}" role="img" aria-label="${e?e.replace(/[&<>"]/g,""):"Pilot portrait"}"><clipPath id="${s}"><rect width="200" height="200" rx="0"/></clipPath><g clip-path="url(#${s})">${v}${i.hair===4&&!b,""}${g}${x}${b?y:`${R&&i.hair===4?p:""}${S}${T}${D(81,0)}${D(119,1)}${A}${M}${R?"":p}${_}${y}`}</g></svg>`}var E_,_f,u0,f0,A_,R_,ch,C_,hh,Sr=Ls(()=>{E_=/^1\.([0-3])\.([0-4])\.([0-5])\.([0-6])\.(\d{1,2})\.([0-9a-f]{6})\.([0-9a-f]{6})\.([0-9a-f]{6})\.([0-9a-f]{6})\.(\d{1,2})\.(\d{1,2})\.(\d{1,2})\.(\d{1,2})$/;_f=["f7d7bf","eec09c","d9a077","b97b50","8f5a37","63402a","9fd8c4","a9a4e0"],u0=["1b1614","4a2f20","8a5a33","d9a94e","b8492a","b9bcc4","ff5f9e","2ec4d6"],f0=[["skin","Skin",8],["hair","Hair",9],["hairc","Hair colour",8],["eyes","Eyes",5],["mouth","Mouth",5],["beard","Facial hair",4],["extra","Extra",6],["helmet","Headgear",5],["suit","Suit",4],["bg","Backdrop",6]],A_="1.1.1.1.0.0.0.0.0.0.0.ff4a1c.17181c",R_=/^1((?:\.\d{1,2}){10})\.([0-9a-f]{6})\.([0-9a-f]{6})$/;ch=(n,t)=>"#"+[0,2,4].map(e=>Math.round(Math.max(0,Math.min(255,parseInt(n.slice(e,e+2),16)*t))).toString(16).padStart(2,"0")).join(""),C_=0;hh=n=>{let t=Math.floor(Math.sqrt(Math.max(0,n)/120))+1;return{level:t,from:120*(t-1)**2,to:120*t*t}}});function P_(n,t,e){let i=[],s=n.length,r=n.def.rocks===void 0?1:n.def.rocks;for(let a of t){let o=a.b-a.a;for(let l of o>560?[.42,.6]:[.5]){let c=a.a+o*l;i.push({s:c,x:a.mid(c)+(e()<.5?-1:1)*3.4,r:1.7+e()*.5})}}for(let a=330;a<s-300&&r;a+=(85+e()*105)/Math.max(.25,r)){if(Math.abs(n.scalar(n.k,a))>.003||t.some(h=>a>h.a-60&&a<h.b+60))continue;let o=n.scalar(n.w,a),l=e()<.5?-1:1,c=1.6+e()*1.6;i.push({s:a,x:l*(o-c-e()*o*.55),r:c})}return i}var dn,ma,Kn,Co,p0,fe,Zn,Ss,Po=Ls(()=>{Sr();dn=[{id:"cadet",name:"Cadet",v:100,a:40,ai:.9,note:"360 km/h. Forgiving rivals."},{id:"pro",name:"Pro",v:126,a:50,ai:.95,note:"450 km/h. Learn the airbrakes."},{id:"apex",name:"Apex",v:152,a:62,ai:.985,note:"550 km/h. Bring a controller."},{id:"cruise",name:"Cruise",v:62,a:28,ai:.84,note:"220 km/h. Relaxed, with time to think."}],ma=[3,0,1,2],Kn=[{id:"kestrel",glow:"#ff7a3a",name:"Kestrel",from:"Lisbon Yard",speed:.55,accel:.6,handling:.7,shield:.55,c:["#f2efe8","#ff4a1c","#17181c"]},{id:"oortworks",glow:"#ffd23a",name:"Oortworks",from:"Tromso Yard",speed:.95,accel:.4,handling:.35,shield:.5,c:["#1d2a6b","#f7c81e","#e9ecf5"]},{id:"mamba",glow:"#a8ff4a",name:"Mamba Nine",from:"Nairobi Yard",speed:.45,accel:.95,handling:.9,shield:.25,c:["#0f3d33","#b8f03a","#0b1413"]},{id:"taiga",glow:"#ff5a78",name:"Taiga Heavy",from:"Harbin Yard",speed:.7,accel:.35,handling:.4,shield:1,c:["#c01f3c","#ffe9dc","#2a0d14"]}],Co={turbo:{name:"Turbo",ico:"M4 20 14 4v9h8L12 29v-9z"},lance:{name:"Lance",ico:"M15 2l5 8v11l5 6H5l5-6V10z"},mines:{name:"Mines",ico:"M15 7a8 8 0 1 0 .01 0zM15 1v5M15 24v5M1 15h5M24 15h5M5 5l4 4M21 21l4 4M25 5l-4 4M9 21l-4 4"},shield:{name:"Shield",ico:"M15 2l11 4v9c0 7-5 11-11 14C9 26 4 22 4 15V6z"},wave:{name:"Gravity wave",ico:"M2 21c5 0 5-12 10-12s4 12 9 12 4-6 7-6M2 28h26"}},p0=Object.keys(Co),fe=(n,t,e)=>n<t?t:n>e?e:n,Zn=1.25;Ss=class{constructor(t,{cls:e=0,team:i=0,laps:s=3,trial:r=!1,assist:a=.45,rnd:o=Math.random,roster:l=null,pid:c=0,sim:h=0,ship:u="",rivals:f=7,couch:d=!1}={}){Object.assign(this,{track:t,cls:dn[e],clsIndex:e,laps:s,trial:r,assist:a,rnd:o}),this.time=0,this.state="grid",this.count=3.6,this.events=[],this.missiles=[],this.mines=[],this.waves=[],this.finished=[],this.online=!!l&&!d,this.pid=c,this.sim=h,this.inbox=[],this.outbox=[],this.seq=0;let m=l?l.length:r?1:1+f;this.ships=[];for(let v=0;v<m;v++){let g=l&&l[v],x=g?g.pid===c:v===m-1,S=g?g.team:x?i:(v+(v>=4?1:0)+i+1)%4,D=g?!g.pid:!x,A=D?null:ws(g?g.ship:u);this.ships.push({id:v,me:x,team:A||Kn[S],teamIndex:S,bot:D,pid:g?g.pid:0,own:g?d||x||D&&h===c:!0,human:!D&&(x||d),net:null,out:!1,name:x&&!d?"You":g&&g.pid?g.name:Kn[S].name+" "+(v<4?"A":"B"),dist:-14-v*9,x:v%2?5.5:-5.5,h:Zn,vs:0,vx:0,vh:0,psi:0,steer:0,abL:0,abR:0,thrust:0,boostT:0,stun:0,shieldT:0,inv:0,wreckT:0,energy:100,item:null,lap:0,lapStart:0,laps:[],rank:v+1,finish:0,tds:0,slamT:0,slamBy:null,slid:0,shove:0,roll:0,pitch:0,scrape:0,air:0,spin:0,ai:{lane:(this.rnd()*2-1)*.5,skill:1.012-v*.012,fire:0,wob:this.rnd()*9},in:{thrust:0,steer:0,abL:0,abR:0}})}this.me=this.ships.find(v=>v.me),this.placePads()}placePads(){let t=this.track,e=t.length;this.boosts=[],this.pads=[];let i=7+(t.def.points?t.def.points.length*17+Math.abs(t.def.points[0].x):t.def.id.length*13),s=()=>(i=i*16807%2147483647,i/2147483647),r=o=>Math.abs(t.scalar(t.k,o))<.0022&&Math.abs(t.scalar(t.k,o+50))<.005;for(let o=240,l=0;o<e-230;o+=20){if(!r(o))continue;let c=t.scalar(t.w,o);if(l%2===0){let h=(s()*2-1)*(c-6);this.boosts.push({s:o,x:h}),this.boosts.push({s:o+26,x:fe(h+(s()-.5)*5,-c+5,c-5)}),o+=150}else if(this.trial)o+=60;else{for(let h of[-.62,0,.62])this.pads.push({s:o,x:h*(c-2),off:0});o+=170}l++}this.pit=t.def.pit.map(o=>t.wrap(o));let a=(o,l)=>{let c=t.scalar(t.w,l),h=t.ext[o.side];return o.sg*(c+t.scalar(h.gap,l)+t.scalar(h.cw,l)/2)};this.cuts=t.splits.map(o=>({...o,mid:l=>a(o,l)}));for(let o of this.cuts)this.boosts.push({s:o.b-175,x:a(o,o.b-175)});this.rocks=t.rocks||(t.rocks=P_(t,this.cuts,s))}emit(t,e,i){this.events.push({type:t,ship:e,...i})}update(t){this.events.length=0;for(let i of this.inbox.splice(0))i();let e=Math.max(1,Math.ceil(t*(this.hz||100)));for(let i=0;i<e;i++)this.step(t/e)}step(t){if(this.state==="grid"){let i=Math.ceil(this.count);this.count-=t;let s=Math.ceil(this.count);s!==i&&s>=1&&s<=3&&this.emit("count",this.me,{n:s}),this.count<=0&&(this.state="race",this.emit("go",this.me))}else this.time+=t;let e=this.state!=="grid";for(let i of this.ships){if(!i.own){this.follow(i,t);continue}(!i.human||i.finish||i.out||i.asleep)&&this.think(i,t),this.move(i,t,e)}e&&(this.collide(),this.weapons(t),this.order())}follow(t,e){let i=t.net;if(!i)return;let s=Math.max(0,this.time-i.n),r=Math.min(s,.7),a=1-Math.exp(-e*9),o=s>1.2;t.vs=o?t.vs*Math.exp(-e*1.5):i.vs,t.vx=i.vx;let l=i.dist+i.vs*r,c=fe(i.x+i.vx*Math.min(r,.18),-80,80);if(!o){t.dist+=t.vs*e;let d=l-t.dist;Math.abs(d)>45?(t.dist=l,t.x=c):t.dist+=d*a}let[h,u]=this.track.bounds(t.dist,c);t.x=fe(t.x+(c-t.x)*a,h+1.8,u-1.8),t.h+=(i.h-t.h)*a,t.psi+=(i.psi-t.psi)*a,t.steer+=(i.steer-t.steer)*a,t.thrust=i.th,t.energy=i.en,t.roll+=(fe(t.steer*.62+i.ab*.28,-.95,.95)-t.roll)*a,t.pitch*=1-a;let f=i.fl;t.boostT=f&1?.2:0,t.shieldT=f&2?2:0,t.wreckT=f&4?.3:0,t.scrape=f&8?1:0,t.inv=f&16?.2:0,t.stun=f&32?.5:0,t.spin=f&36?t.spin+e*9:0,t.lap=Math.max(t.lap,Math.min(this.laps,Math.floor(t.dist/this.track.length)))}owner(t){return t.bot?this.sim:t.pid}receive(t){let e=a=>typeof a=="number"&&isFinite(a),i=this.ships,s=a=>a&&!a.own&&this.owner(a)===t.f;if(!e(t.n))return;if(t.t==="s"&&Array.isArray(t.s)){for(let a of t.s){if(!Array.isArray(a)||a.length<12||!a.every(e))continue;let o=i[a[0]];!s(o)||o.net&&o.net.n>t.n||(o.net={n:Math.min(t.n,this.time+.05),dist:a[1],x:a[2],h:fe(a[3],0,60),vs:fe(a[4],-50,320),vx:a[5],psi:fe(a[6],-1.2,1.2),steer:fe(a[7],-1,1),ab:fe(a[8],-1,1),th:fe(a[9],0,1),fl:a[10]|0,en:fe(a[11],0,100)})}return}if(t.t!=="e")return;let r=i[t.i];s(r)&&this.inbox.push(()=>{let a=i[t.by]||null,o=fe(this.time-t.n,0,1);t.k==="fire"&&Co[t.item]&&e(t.d)&&e(t.x)&&e(t.v)&&this.launch(r,t.item,{d:t.d,x:t.x,v:fe(t.v,0,400),id:String(t.id),to:i[t.to]||null,age:o}),t.k==="hit"&&(this.emit("hit",r,{by:a,kind:t.kind,real:!!t.real}),this.spend(t.kind,t.id,r)),t.k==="wreck"&&(t.td&&a&&this.credit(a),r.spin=0,this.emit("wreck",r,{by:a,td:t.td&&a?1:0})),t.k==="fin"&&e(t.time)&&(!r.finish||r.fake)&&(r.fake=!1,r.finish=t.time,r.item=null,r.laps=Array.isArray(t.laps)?t.laps.filter(e).slice(0,9):[],this.finished.push(r),this.emit("finish",r,{lap:0}))})}spend(t,e,i){if(t==="wave")for(let s of this.waves)s.id===e&&s.hit.add(i);else for(let s of[this.missiles,this.mines])for(let r of s)r.id===e&&(r.t=0)}assign(t){this.sim=t;for(let e of this.ships)e.bot&&e.own!==(t===this.pid)&&(e.own=t===this.pid,e.net=null)}gone(t){for(let e of this.ships)e.pid===t&&!e.bot&&!e.me&&(e.bot=!0,e.own=this.sim===this.pid,e.net=null,e.wreckT=Math.min(e.wreckT,.3))}detach(){this.away=!0,this.outbox.length=0;for(let t of this.ships)!t.me&&!t.own&&(t.stand=!t.bot,t.bot=!0,t.own=!0,t.net=null,t.temp=!0)}attach(t,e){this.away=!1,this.sim=e,this.outbox.length=0;for(let i of this.ships)if(!i.me){i.stand&&t.includes(i.pid)&&(i.bot=!1),i.stand=!1;let s=i.bot&&e===this.pid;(!s||i.temp)&&i.temp&&i.finish&&i.fake&&(i.finish=0,i.fake=!1),i.temp=!1,i.own!==s&&(i.own=s,i.net=null)}this.replay()}here(t){for(let e of this.ships)e.pid===t&&!e.me&&(e.bot=!1,e.own=!1,e.net=null,e.fake&&(e.finish=0,e.fake=!1));this.replay()}replay(){for(let t of this.ships)t.own&&t.finish&&!t.fake&&this.outbox.push({k:"fin",i:t.id,time:t.finish,laps:t.laps})}offline(){for(let t of this.ships)t.me||(t.own||(t.net=null),t.bot=!0,t.own=!0);this.online=!1,this.outbox.length=0}tell(t){this.online&&!this.away&&this.outbox.push(t)}think(t,e){let i=this.track,s=t.ai,r=t.in,a=Math.max(20,t.vs),o=i.scalar(i.w,t.dist),l=i.scalar(i.k,t.dist+a*.55),c=i.scalar(i.k,t.dist+a*.12),h=fe(l*95,-.62,.62)*o+s.lane*o*.55+Math.sin(this.time*.35+s.wob)*1.5;if(!t.finish){for(let M of this.ships){if(M===t||M.wreckT)continue;let T=M.dist-t.dist;T>0&&T<26&&M.vs<t.vs+3&&Math.abs(M.x-t.x)<4.5&&(h=M.x+(t.x>=M.x?6:-6))}for(let M of this.mines){let T=i.gap(t.dist,M.dist);T>0&&T<70&&Math.abs(M.x-h)<4&&t.id%3&&(h=M.x+(t.x>=M.x?5:-5))}if(!t.item)for(let M of this.pads){let T=i.gap(t.dist,M.s);T>10&&T<110&&!M.off&&Math.abs(M.x-t.x)<7&&(h=M.x)}for(let M of this.boosts){let T=i.gap(t.dist,M.s);T>5&&T<120&&Math.abs(M.x-t.x)<6&&t.id%2===0&&(h=M.x)}}for(let M of this.rocks){let T=i.gap(t.dist,M.s);T>0&&T<95&&Math.abs(M.x-h)<M.r+3&&(h=M.x+(h>=M.x?1:-1)*(M.r+3.4))}let u=null,f=i.wrap(t.dist);for(let M of this.cuts)f>M.a-80&&f<M.b-90&&(u=M,s.at!==M&&(s.at=M,s.cut=!t.finish&&this.rnd()<.42));if(!u)s.at=null;else if(s.cut&&(f>u.a-30||i.inLane(t.dist,t.x))){let M=u.mid(fe(f+a*.7,u.a+60,u.b-40));h=M;for(let T of this.rocks){let p=i.gap(t.dist,T.s);p>0&&p<95&&Math.abs(T.x-M)<7&&(h=T.x+(M>=T.x?1:-1)*(T.r+3.2))}}let d=!1;if(s.ram=Math.max(0,(s.ram||0)-e),!t.finish&&this.state==="race"){if(!s.ram&&this.clsIndex&&this.rnd()<e*[0,.35,.6][this.clsIndex])for(let M of this.ships){let T=M.dist-t.dist,p=M.x-t.x;if(M!==t&&!M.wreckT&&!M.inv&&Math.abs(T)<7&&Math.abs(p)>3.6&&Math.abs(p)<10&&i.inLane(M.dist,M.x)===i.inLane(t.dist,t.x)){let[_,y]=i.bounds(M.dist,M.x);if((p>0?y-M.x:M.x-_)<9){s.ram=.7,s.prey=M;break}}}s.ram&&s.prey&&!s.prey.wreckT&&Math.abs(s.prey.dist-t.dist)<9&&(d=!0,h=s.prey.x+Math.sign(s.prey.x-t.x)*3)}let[m,v]=i.bounds(t.dist,t.x),[g,x]=i.bounds(t.dist+a*.5,s.cut&&u?h:t.x);h=s.cut&&u?fe(h,g+3,x-3):fe(h,Math.max(m,g)+3,Math.min(v,x)-3),s.cut&&u||(h=fe(h,-o+(u?4.8:3.4),o-(u?4.8:3.4)));let S=fe((h-t.x)/(a*(d?.3:u?.55:.75)),-.36,.36)+c*a/6.2,D=c*a,A=this.yawMax(t);if(r.steer=fe((S-t.psi)*4+D/A,-1,1),r.abR=D>A*.85?.8:0,r.abL=D<-A*.85?.8:0,r.thrust=t.finish?.55:1,!(t.finish||t.out||this.state!=="race")&&t.item&&(s.fire-=e,s.fire<=0)){let M=t.item,T=this.target(t,170),p=this.ships.some(y=>y!==t&&y.dist<t.dist-12&&y.dist>t.dist-90);(M==="lance"?T&&Math.abs(l)<.006:M==="wave"?T:M==="mines"?p:M==="turbo"?Math.abs(l)<.003:t.energy<75||s.fire<-5)?this.use(t):s.fire<-9&&(t.item=null)}}yawMax(t){return(1.02+.3*t.team.handling)*(.94+.06*this.cls.v/100)}move(t,e,i){let s=this.track,r=t.team,a=t.in;if(t.inv=Math.max(0,t.inv-e),t.shieldT=Math.max(0,t.shieldT-e),t.slamT=Math.max(0,t.slamT-e),t.slid=Math.max(0,t.slid-e),t.shove=Math.max(0,t.shove-e),t.stun=Math.max(0,t.stun-e),t.boostT=Math.max(0,t.boostT-e),t.scrape=Math.max(0,t.scrape-e*4),t.wreckT>0){t.wreckT-=e,t.spin+=e*13*(.3+t.vs/this.cls.v);let N=s.scalar(s.k,t.dist),q=t.vs/Math.max(.4,1-N*t.x);i&&(t.dist+=q*e),t.vs*=Math.exp(-e*1.25),t.vx*=Math.exp(-e*1.5),t.x+=t.vx*e;let[z,j]=s.bounds(t.dist,t.x);if((t.x<z+2||t.x>j-2)&&(t.x=fe(t.x,z+2,j-2),t.vx*=-.5),t.vh-=30*e,t.h+=t.vh*e,t.h<.9&&(t.h=.9,t.vh<-2&&this.emit("tumble",t,{}),t.vh=Math.abs(t.vh)*.55),t.wreckT<=0){t.wreckT=0,t.energy=60;{let[ut,yt]=s.bounds(t.dist,t.x);t.x=(ut+yt)/2}t.psi=0,t.vx=t.vh=0,t.rockT=2,t.h=Zn+5,t.vs=this.cls.v*.4,t.inv=2.5,this.emit("respawn",t)}return}let o=1-Math.exp(-e*9);t.steer+=(a.steer-t.steer)*o,t.abL+=(a.abL-t.abL)*o,t.abR+=(a.abR-t.abR)*o,t.thrust+=((i?a.thrust:0)-t.thrust)*(1-Math.exp(-e*6));let l=s.scalar(s.k,t.dist),c=s.scalar(s.kn,t.dist),h=s.scalar(s.w,t.dist),u=Math.cos(t.psi),f=Math.sin(t.psi),d=t.vs*u+t.vx*f,m=-t.vs*f+t.vx*u,v=this.cls.v*(.965+.07*r.speed)*(t.power||1),g=this.cls.a*(.75+.5*r.accel)*(t.push||1),x=t.thrust;if(t.bot){let N=this.online||!this.me||this.ships.some(j=>j.human&&!j.me)?this.ships.reduce((j,ut)=>!ut.bot&&!ut.finish&&(!j||ut.dist>j.dist)?ut:j,null):this.me,q=N?N.dist-t.dist:0,z=!N||N.finish?0:this.pack?fe((q+6)/420,-.16,.13):fe(q/2200,-.075,.05);v*=this.cls.ai*t.ai.skill*(1+z)}t.boostT>0&&(v*=1.3,g*=2.8,x=Math.max(x,1)),t.stun>0&&(x*=.25);let S=d/v;d+=g*(x-Math.sign(S)*S*S)*e-d*.05*e,d-=d*(.16*(t.abL+t.abR)+1.1*Math.min(t.abL,t.abR))*e;let D=t.h>3.2,A=Math.exp(-(D||t.slid?1.6:5.6+1.8*r.handling)*e);d+=Math.abs(m)*(1-A)*.12,m*=A,m+=(t.abR-t.abL)*26*e*fe(d/60,0,1),t.vs=d*u-m*f,t.vx=d*f+m*u;let M=t.vs/Math.max(.4,1-l*t.x),T=l*M,p=fe(d/25,0,1),_=(t.steer*this.yawMax(t)+(t.abR-t.abL)*.62)*p*(t.stun>0?.6:t.slid?.5:1);if(t.human&&!t.finish){let N=t.assist===void 0?this.assist:t.assist;_+=T*N*.95,_+=(T/6.5*N-t.psi)*N*2.2*(1-.7*Math.abs(t.steer))}t.psi=fe(t.psi+(_-T)*e,-1.1,1.1);let y=t.vs,b=s.floor(t.dist,t.x);t.vs+=T*t.vx*e,t.vx-=T*y*e,i&&(t.dist+=M*e),t.x+=t.vx*e;let R=fe((s.floor(t.dist,t.x)-b)/e,-40,40);t.vh-=fe(R-(t.gv||0),-6,6),t.gv=R;let P=t.h<Zn*1.7,L=-34-Math.max(0,t.h-2)*7-c*M*M;P&&(L+=34*(Zn*1.7-t.h)/(Zn*.7)+Math.max(0,Zn-t.h)*420-t.vh*13),t.vh+=L*e,t.h+=t.vh*e,t.h<.45&&(t.h=.45,t.vh<0&&(t.vh*=-.2)),t.h>3?t.air+=e:(t.air>.35&&this.emit("land",t,{air:t.air}),t.air=0);let[F,k]=s.bounds(t.dist,t.x);if(t.x<F+2||t.x>k-2){let N=t.x>k-2?1:-1,q=t.x;t.x=N>0?k-2:F+2,k-F<4&&(t.x=(k+F)/2);let z=Math.max(0,t.vx*N)+fe((Math.abs(q-t.x)-.35)*14,0,26);if(z>.2){if(i&&t.slamT&&z>(t.human?10:t.bot?6:8.5)&&this.takedown(t))return;t.vx=-N*z*.32,t.vs*=1-fe(z*.006,0,.3)-.35*e,t.psi-=fe(t.psi*N,0,1)*N*(z>6?.55:.12),z>6&&i?(this.hurt(t,z*.32,null),this.emit("wall",t,{hit:z,side:N})):t.scrape<.5&&this.emit("scrape",t,{side:N}),t.scrape=1,t.side=N}}if(t.rockT=Math.max(0,(t.rockT||0)-e),i&&!t.rockT&&t.h<3.6)for(let N of this.rocks){let q=s.gap(N.s,t.dist);if(Math.abs(q)>N.r+3.4)continue;let z=t.x-N.x;if(Math.abs(z)>N.r+1.5)continue;if(t.slamT&&this.takedown(t))return;let j=z>=0?-1:1,ut=Math.abs(z)<N.r*.75;t.rockT=.5,t.x=fe(N.x-j*(N.r+1.7),F+2,k-2),t.vx=-j*9,t.vs*=ut?.45:.72,t.boostT=0,t.vh+=4,this.hurt(t,ut?17:9,null),this.emit("wall",t,{hit:ut?26:15,side:j,rock:1});break}if(i){let N=s.length,q=s.wrap(t.dist),z=M*e+.01;if(t.h<3){for(let Rt of this.boosts)Math.abs(Rt.x-t.x)<4&&Math.abs(s.gap(Rt.s,q))<5+z&&t.boostT<.5&&(t.boostT=.75,this.emit("boost",t));if(!t.item&&!t.finish)for(let Rt of this.pads)!Rt.off&&Math.abs(Rt.x-t.x)<3.4&&Math.abs(s.gap(Rt.s,q))<3+z&&(Rt.off=1.2,this.give(t));let[ut,yt]=this.pit;t.pit=q>ut&&q<yt&&t.x>h*.25,t.pit&&(t.energy=Math.min(100,t.energy+34*e))}let j=Math.floor(t.dist/N);if(j>t.lap&&t.dist>0){let ut=this.time-t.lapStart;t.laps.push(ut),t.lapStart=this.time,t.lap=j,j>=this.laps&&!t.finish&&!t.out?(t.finish=this.time,t.fake=(this.away||this.online&&!!t.pid)&&!t.me,t.item=null,this.finished.push(t),this.tell({k:"fin",i:t.id,time:t.finish,laps:t.laps}),this.emit("finish",t,{lap:ut})):t.finish||this.emit("lap",t,{lap:ut}),this.trial&&!t.finish&&(t.item="turbo")}}let B=1-Math.exp(-e*7);t.roll+=(fe(t.steer*.62+(t.abR-t.abL)*.28,-.95,.95)-t.roll)*B,t.pitch+=(fe(t.vh*.02,-.3,.3)-t.pitch)*B,t.spin=t.stun>0?t.spin+e*9:0}give(t){let e=t.rank<=2,i=this.rnd(),s=e?{turbo:2,lance:1.6,mines:3,shield:3,wave:.2}:t.rank>=6?{turbo:3.5,lance:3,mines:.6,shield:1.2,wave:1.8}:{turbo:2.6,lance:3,mines:1.6,shield:1.8,wave:.8},r=0,a=0;for(let o of p0)r+=s[o];for(let o of p0)if(a+=s[o]/r,i<=a){t.item=o;break}t.item||(t.item="turbo"),t.ai.fire=1+this.rnd()*3,this.emit("pickup",t)}target(t,e){let i=null,s=e;for(let r of this.ships){let a=r.dist-t.dist;r!==t&&!r.wreckT&&!r.finish&&a>6&&a<s&&(s=a,i=r)}return i}use(t){let e=t.item;if(!e||t.wreckT||t.finish||this.state!=="race")return;t.item=null,e==="turbo"&&(t.boostT=2),e==="shield"&&(t.shieldT=6);let i=e==="lance"?this.target(t,320):null,s=t.id+"-"+this.pid+"-"+this.seq++;this.tell({k:"fire",i:t.id,item:e,d:t.dist,x:t.x,v:t.vs,id:s,to:i?i.id:-1}),this.launch(t,e,{d:t.dist,x:t.x,v:t.vs,id:s,to:i,age:0})}launch(t,e,{d:i,x:s,v:r,id:a,to:o,age:l}){if(e==="lance"){let c=Math.max(60,r)+75;this.missiles.push({id:a,dist:i+5+c*l,x:s,h:1.4,v:c,own:t,to:o,t:3.6-l})}if(e==="mines")for(let c=0;c<3;c++)this.mines.push({id:a+"."+c,dist:i-9-c*10,x:s+(c-1)*1.4,own:t,arm:.5-l,t:34-l,ph:c});if(e==="wave"){let c=Math.max(90,r)+95;this.waves.push({id:a,dist:i+14+c*l,own:t,v:c,t:2.6-l,hit:new Set([t])})}this.emit("fire",t,{item:e})}absorb(t){!t.item||t.wreckT||t.finish||(t.item=null,t.energy=Math.min(100,t.energy+18),this.emit("absorb",t))}hurt(t,e,i){return t.inv||t.shieldT||t.wreckT||t.finish?!1:(t.energy-=e*(1.25-.55*t.team.shield)*(t.human?1:.55),t.energy<=0&&this.wreck(t,i,0),!0)}wreck(t,e,i){t.energy=0,t.wreckT=2.4,t.item=null,t.boostT=0,t.vs*=.7,t.vx*=.4,t.vh=8,t.spin=0,t.slamT=0,i&&e&&this.credit(e),e&&e!==t&&(e.kos=(e.kos||0)+1),this.emit("wreck",t,{by:e,td:i}),this.tell({k:"wreck",i:t.id,by:e?e.id:-1,td:i})}takedown(t){return t.inv||t.shieldT||t.wreckT||t.finish||!t.slamBy?!1:(this.wreck(t,t.slamBy,1),!0)}credit(t){t.tds++,t.own&&!t.wreckT&&!t.finish&&(t.energy=Math.min(100,t.energy+25),t.boostT=Math.max(t.boostT,1.1))}strike(t,e,i,s,r,a){let o=!(t.inv||t.shieldT||t.wreckT);o&&(t.vs*=i,t.stun=.75,t.boostT=0,t.vh+=7,this.hurt(t,e,s)),this.emit("hit",t,{by:s,kind:r,real:o}),this.tell({k:"hit",i:t.id,by:s?s.id:-1,kind:r,id:a,real:o?1:0})}weapons(t){let e=this.track;for(let i of this.pads)i.off&&(i.off=Math.max(0,i.off-t));for(let i of this.missiles){i.t-=t;let s=i.dist;i.dist+=i.v*t;let[r,a]=e.bounds(i.dist,i.x),o=i.to&&!i.to.wreckT&&i.to.dist>i.dist-4?i.to.x:i.x;i.x=fe(i.x+fe(o-i.x,-20*t,20*t),r+.5,a-.5);for(let l of this.ships)l.own&&l!==i.own&&!l.wreckT&&i.t>0&&l.dist>s-3&&l.dist<i.dist+3&&Math.abs(l.x-i.x)<2.8&&(this.strike(l,26,.5,i.own,"lance",i.id),i.t=0)}this.missiles=this.missiles.filter(i=>i.t>0);for(let i of this.mines)if(i.t-=t,i.arm-=t,i.arm<0)for(let s of this.ships)s.own&&!s.wreckT&&!s.finish&&i.t>0&&Math.abs(s.x-i.x)<2.7&&Math.abs(e.gap(s.dist,i.dist))<3.2&&(this.strike(s,20,.6,i.own,"mines",i.id),i.t=0);this.mines=this.mines.filter(i=>i.t>0);for(let i of this.waves){i.t-=t,i.dist+=i.v*t;for(let s of this.ships)s.own&&!i.hit.has(s)&&!s.wreckT&&!s.finish&&s.dist>i.own.dist&&s.dist<i.dist&&(i.hit.add(s),this.strike(s,16,.62,i.own,"wave",i.id),s.vh+=12)}this.waves=this.waves.filter(i=>i.t>0)}collide(){let t=this.ships;for(let e=0;e<t.length;e++)for(let i=e+1;i<t.length;i++){let s=t[e],r=t[i];if(s.wreckT||r.wreckT)continue;let a=r.dist-s.dist;if(Math.abs(a)>7)continue;let o=r.x-s.x;if(Math.abs(o)>3.4||Math.abs(s.h-r.h)>2.4)continue;let l=(3.4-Math.abs(o))*.5,c=o>=0?1:-1,h=(s.vx-r.vx)*c,u=s.own,f=r.own;if(u&&(s.x-=l*c*.6),f&&(r.x+=l*c*.6),h>0&&(u&&(s.vx-=c*h*.8),f&&(r.vx+=c*h*.8)),u&&(s.vx-=c*1.2),f&&(r.vx+=c*1.2),h>3&&!s.shove&&!r.shove){let d=s.vx*c,m=-r.vx*c,[v,g,x]=d>=m?[s,r,c]:[r,s,-c],S=x>0?v.abR:v.abL;s.shove=r.shove=.4,g.own&&!g.shieldT&&!g.inv&&(g.vx+=x*fe(4+h*.75+S*5,0,19),g.slid=.5,g.slamT=2.2,g.slamBy=v,g.psi+=x*.05),v.own&&(v.vx-=x*h*.25),this.emit("slam",g,{by:v,hit:h})}if(Math.abs(a)>4){let[d,m]=a>0?[r,s]:[s,r];if(m.vs>d.vs){let v=(m.vs-d.vs)*.4;m.own&&(m.vs-=v),d.own&&(d.vs+=v*.8)}}(s.human||r.human)&&h>2.5&&this.emit("bump",s.human?s:r,{side:s.human?c:-c,hit:h,other:s.human?r:s})}}order(){let t=this.ships.slice().sort((e,i)=>e.finish&&i.finish?e.finish-i.finish:e.finish?-1:i.finish?1:i.dist-e.dist);t.forEach((e,i)=>{e.rank=i+1}),this.ranking=t}results(){this.order();let t=this.track.length*this.laps;return this.ranking.map(e=>({ship:e,time:e.finish||this.time+(t-e.dist)/(this.cls.v*.9),est:!e.finish,best:e.laps.length?Math.min(...e.laps):0}))}}});function F_(n){return Mf[n]?Mf[n]:Mf[n]=new Promise(t=>{let e=new Image,i=s=>{let r=new wn(s);r.wrapS=r.wrapT=ks,r.anisotropy=Ae?1:8,r.colorSpace=n.endsWith("_c")?cn:Bi,r.minFilter=bi,r.needsUpdate=!0,r.userData.keep=!0,t(r)};e.onload=()=>i(e),e.onerror=()=>{let s=document.createElement("canvas");s.width=s.height=4;let r=s.getContext("2d");r.fillStyle=n.endsWith("_n")?"rgb(128,128,255)":"#887766",r.fillRect(0,0,4,4),i(s)},e.src=U_(n)})}var Ae,Mf,U_,y0,va=Ls(()=>{is();Ae=!!window.__tv&&!/[?&]full/.test(location.search)&&(/[?&]lite/.test(location.search)||/Tizen|SMART-TV|SmartTV|Web0S|\bTV\b/i.test(navigator.userAgent)||(()=>{try{return localStorage.getItem("perigee.lite")==="1"}catch{return!1}})()),Mf={},U_=n=>window.PERIGEE_TEX&&window.PERIGEE_TEX[n]||"tex/"+n+".jpg";y0=async n=>{let t={};return await Promise.all(n.map(async e=>{t[e]=await F_(e)})),t}});async function Af(){let n=new AbortController,t=setTimeout(()=>n.abort(),8e3);try{let i=await(await fetch(bn+"/races",{signal:n.signal,cache:"no-store"})).json();return Array.isArray(i)?i.filter(s=>s&&/^\d{6}$/.test(s.code)):[]}finally{clearTimeout(t)}}var Pr,bn,er,Ef,wh,Sh=Ls(()=>{Pr=typeof window<"u"&&(window.__server||/^https?:$/.test(location.protocol)&&location.host)||"perigee.benshelock.workers.dev",bn=(typeof window<"u"&&/^(localhost|127\.)/.test(Pr)?"http://":"https://")+Pr;er=n=>Math.round(n*100)/100,Ef=n=>Math.round(n*1e3)/1e3,wh=class{constructor(t,e=globalThis.WebSocket){this.on=t,this.WS=e,this.id=0,this.room=null,this.ws=null,this.off=0,this.rtt=0,this.racing=!1,this.done=!1}get live(){return!!this.ws&&this.ws.readyState===1}now(){return Date.now()+this.off}connect(t,e,i,s,r,a={}){this.close(),this.who={host:t,name:i,team:s,extra:a},this.open(t,e,i,s,r)}look(t){Object.assign(this.who,{name:t.name,team:t.team}),Object.assign(this.who.extra,{ship:t.ship,pilot:t.pilot}),this.send({t:"set",...t})}retry(){this.trying=!0,this.until=Date.now()+4e4,this.on({t:"drop"}),this.again(200)}again(t){clearTimeout(this.rt),this.rt=setTimeout(()=>{if(this.trying){if(Date.now()>this.until){this.fail("Could not get back into the race.");return}this.open(this.who.host,this.code,this.who.name,this.who.team,!1,!0)}},t)}fail(t){this.trying=!1,this.racing=!1,this.stop(),this.on({t:"lost",why:t})}open(t,e,i,s,r,a){let o=/^(localhost|127\.|192\.168\.|10\.)/.test(t),l=new URLSearchParams({v:"3",name:i,team:s,public:r?1:0,u:this.who.extra.u||"",title:this.who.extra.title||"",ship:this.who.extra.ship||"",pilot:this.who.extra.pilot||""});a&&(l.set("id",this.id),l.set("key",this.key),l.set("done",this.done?1:0));let c;try{c=this.ws=new this.WS(`${o?"ws":"wss"}://${t}/ws/${e||"new"}?${l}`)}catch{this.ws=null,a?this.again(1500):this.on({t:"lost",why:"Could not reach the server."});return}this.best=1e9,this.opened=!1;let h="",u=!1,f=d=>{if(this.ws===c){if(clearInterval(this.timer),clearTimeout(this.wait),h&&a){this.fail(h);return}if(a&&!u){this.ws=null,this.again(1500);return}if(this.racing&&this.id&&this.key){this.ws=null,this.retry();return}this.stop(),this.on({t:"lost",why:d})}};this.lose=f,this.heard=Date.now(),this.beat=Date.now(),this.wait=setTimeout(()=>{if(!u){let d=c;f("The server did not answer. Check your connection.");try{d.close()}catch{}}},a?6e3:1e4),c.onopen=()=>{this.opened=!0;for(let d=0;d<5;d++)setTimeout(()=>this.ping(),d*150);this.timer=setInterval(()=>this.ping(),2e3)},c.onmessage=d=>{let m;try{m=JSON.parse(d.data)}catch{return}if(this.ws===c){if(this.heard=Date.now(),m.t==="pong"){let v=Date.now()-m.c;this.rtt=v,this.best=Math.min(this.best+2,1e9),v<=this.best&&(this.best=v,this.off=m.s+v/2-Date.now());return}if(m.t==="no"){h=m.why;return}m.t==="you"&&(this.id=m.id,this.key=m.key,u=!0,clearTimeout(this.wait)),m.t==="lobby"&&(this.room=m,this.code=m.code,this.trying&&(this.trying=!1,this.on({t:"resumed"}))),m.t==="start"&&(this.racing=!0,this.done=!1),this.on(m)}},c.onclose=()=>f(h||(this.id?"Connection to the room was lost.":"Could not reach the server. Check your connection and the server address.")),c.onerror=()=>{}}ping(){let t=Date.now(),e=t-this.beat<3500;if(this.beat=t,e&&t-this.heard>7e3&&this.ws&&this.opened){let i=this.ws;this.lose("Connection to the room was lost.");try{i.close()}catch{}return}this.send({t:"ping",c:Date.now()})}send(t){t.t==="done"&&(this.done=!0),t.t==="back"&&(this.racing=!1),this.live&&this.ws.send(JSON.stringify(t))}stop(){clearTimeout(this.rt),this.trying=!1,this.racing=!1,clearInterval(this.timer),clearTimeout(this.wait),this.ws=null,this.id=0,this.room=null}close(){let t=this.ws;if(this.stop(),t)try{t.close(1e3)}catch{}}tick(t,e){if(!this.live)return;for(let s of t.outbox)this.send({t:"e",n:Ef(t.time),...s});if(t.outbox.length=0,(this.acc=(this.acc||0)+e)<1/15)return;this.acc%=1/15;let i=t.ships.filter(s=>s.own).map(s=>[s.id,er(s.dist),er(s.x),er(s.h),er(s.vs),er(s.vx),Ef(s.psi),er(s.steer),er(s.abR-s.abL),er(s.thrust),(s.boostT>0?1:0)|(s.shieldT>0?2:0)|(s.wreckT>0?4:0)|(s.scrape>.6?8:0)|(s.inv>0?16:0)|(s.stun>0?32:0),Math.round(s.energy)]);i.length&&this.send({t:"s",n:Ef(t.time),s:i})}}});var Ta,kn,Ho,ir,sr,rr,Vo,X0,$0,cb,hb,ub,fb,Y0,db,pb,mb,gb,Z0,XS,K0=Ls(()=>{Ta=function(n,t){let s=n,r=Ho[t],a=null,o=0,l=null,c=[],h={},u=function(p,_){o=s*4+17,a=(function(y){let b=new Array(y);for(let R=0;R<y;R+=1){b[R]=new Array(y);for(let P=0;P<y;P+=1)b[R][P]=null}return b})(o),f(0,0),f(o-7,0),f(0,o-7),v(),m(),x(p,_),s>=7&&g(p),l==null&&(l=A(s,r,c)),S(l,_)},f=function(p,_){for(let y=-1;y<=7;y+=1)if(!(p+y<=-1||o<=p+y))for(let b=-1;b<=7;b+=1)_+b<=-1||o<=_+b||(0<=y&&y<=6&&(b==0||b==6)||0<=b&&b<=6&&(y==0||y==6)||2<=y&&y<=4&&2<=b&&b<=4?a[p+y][_+b]=!0:a[p+y][_+b]=!1)},d=function(){let p=0,_=0;for(let y=0;y<8;y+=1){u(!0,y);let b=sr.getLostPoint(h);(y==0||p>b)&&(p=b,_=y)}return _},m=function(){for(let p=8;p<o-8;p+=1)a[p][6]==null&&(a[p][6]=p%2==0);for(let p=8;p<o-8;p+=1)a[6][p]==null&&(a[6][p]=p%2==0)},v=function(){let p=sr.getPatternPosition(s);for(let _=0;_<p.length;_+=1)for(let y=0;y<p.length;y+=1){let b=p[_],R=p[y];if(a[b][R]==null)for(let P=-2;P<=2;P+=1)for(let L=-2;L<=2;L+=1)P==-2||P==2||L==-2||L==2||P==0&&L==0?a[b+P][R+L]=!0:a[b+P][R+L]=!1}},g=function(p){let _=sr.getBCHTypeNumber(s);for(let y=0;y<18;y+=1){let b=!p&&(_>>y&1)==1;a[Math.floor(y/3)][y%3+o-8-3]=b}for(let y=0;y<18;y+=1){let b=!p&&(_>>y&1)==1;a[y%3+o-8-3][Math.floor(y/3)]=b}},x=function(p,_){let y=r<<3|_,b=sr.getBCHTypeInfo(y);for(let R=0;R<15;R+=1){let P=!p&&(b>>R&1)==1;R<6?a[R][8]=P:R<8?a[R+1][8]=P:a[o-15+R][8]=P}for(let R=0;R<15;R+=1){let P=!p&&(b>>R&1)==1;R<8?a[8][o-R-1]=P:R<9?a[8][15-R-1+1]=P:a[8][15-R-1]=P}a[o-8][8]=!p},S=function(p,_){let y=-1,b=o-1,R=7,P=0,L=sr.getMaskFunction(_);for(let F=o-1;F>0;F-=2)for(F==6&&(F-=1);;){for(let k=0;k<2;k+=1)if(a[b][F-k]==null){let B=!1;P<p.length&&(B=(p[P]>>>R&1)==1),L(b,F-k)&&(B=!B),a[b][F-k]=B,R-=1,R==-1&&(P+=1,R=7)}if(b+=y,b<0||o<=b){b-=y,y=-y;break}}},D=function(p,_){let y=0,b=0,R=0,P=new Array(_.length),L=new Array(_.length);for(let N=0;N<_.length;N+=1){let q=_[N].dataCount,z=_[N].totalCount-q;b=Math.max(b,q),R=Math.max(R,z),P[N]=new Array(q);for(let Rt=0;Rt<P[N].length;Rt+=1)P[N][Rt]=255&p.getBuffer()[Rt+y];y+=q;let j=sr.getErrorCorrectPolynomial(z),yt=Vo(P[N],j.getLength()-1).mod(j);L[N]=new Array(j.getLength()-1);for(let Rt=0;Rt<L[N].length;Rt+=1){let ot=Rt+yt.getLength()-L[N].length;L[N][Rt]=ot>=0?yt.getAt(ot):0}}let F=0;for(let N=0;N<_.length;N+=1)F+=_[N].totalCount;let k=new Array(F),B=0;for(let N=0;N<b;N+=1)for(let q=0;q<_.length;q+=1)N<P[q].length&&(k[B]=P[q][N],B+=1);for(let N=0;N<R;N+=1)for(let q=0;q<_.length;q+=1)N<L[q].length&&(k[B]=L[q][N],B+=1);return k},A=function(p,_,y){let b=X0.getRSBlocks(p,_),R=$0();for(let L=0;L<y.length;L+=1){let F=y[L];R.put(F.getMode(),4),R.put(F.getLength(),sr.getLengthInBits(F.getMode(),p)),F.write(R)}let P=0;for(let L=0;L<b.length;L+=1)P+=b[L].dataCount;if(R.getLengthInBits()>P*8)throw"code length overflow. ("+R.getLengthInBits()+">"+P*8+")";for(R.getLengthInBits()+4<=P*8&&R.put(0,4);R.getLengthInBits()%8!=0;)R.putBit(!1);for(;!(R.getLengthInBits()>=P*8||(R.put(236,8),R.getLengthInBits()>=P*8));)R.put(17,8);return D(R,b)};h.addData=function(p,_){_=_||"Byte";let y=null;switch(_){case"Numeric":y=cb(p);break;case"Alphanumeric":y=hb(p);break;case"Byte":y=ub(p);break;case"Kanji":y=fb(p);break;default:throw"mode:"+_}c.push(y),l=null},h.isDark=function(p,_){if(p<0||o<=p||_<0||o<=_)throw p+","+_;return a[p][_]},h.getModuleCount=function(){return o},h.make=function(){if(s<1){let p=1;for(;p<40;p++){let _=X0.getRSBlocks(p,r),y=$0();for(let R=0;R<c.length;R++){let P=c[R];y.put(P.getMode(),4),y.put(P.getLength(),sr.getLengthInBits(P.getMode(),p)),P.write(y)}let b=0;for(let R=0;R<_.length;R++)b+=_[R].dataCount;if(y.getLengthInBits()<=b*8)break}s=p}u(!1,d())},h.createTableTag=function(p,_){p=p||2,_=typeof _>"u"?p*4:_;let y="";y+='<table style="',y+=" border-width: 0px; border-style: none;",y+=" border-collapse: collapse;",y+=" padding: 0px; margin: "+_+"px;",y+='">',y+="<tbody>";for(let b=0;b<h.getModuleCount();b+=1){y+="<tr>";for(let R=0;R<h.getModuleCount();R+=1)y+='<td style="',y+=" border-width: 0px; border-style: none;",y+=" border-collapse: collapse;",y+=" padding: 0px; margin: 0px;",y+=" width: "+p+"px;",y+=" height: "+p+"px;",y+=" background-color: ",y+=h.isDark(b,R)?"#000000":"#ffffff",y+=";",y+='"/>';y+="</tr>"}return y+="</tbody>",y+="</table>",y},h.createSvgTag=function(p,_,y,b){let R={};typeof arguments[0]=="object"&&(R=arguments[0],p=R.cellSize,_=R.margin,y=R.alt,b=R.title),p=p||2,_=typeof _>"u"?p*4:_,y=typeof y=="string"?{text:y}:y||{},y.text=y.text||null,y.id=y.text?y.id||"qrcode-description":null,b=typeof b=="string"?{text:b}:b||{},b.text=b.text||null,b.id=b.text?b.id||"qrcode-title":null;let P=h.getModuleCount()*p+_*2,L,F,k,B,N="",q;for(q="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",N+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',N+=R.scalable?"":' width="'+P+'px" height="'+P+'px"',N+=' viewBox="0 0 '+P+" "+P+'" ',N+=' preserveAspectRatio="xMinYMin meet"',N+=b.text||y.text?' role="img" aria-labelledby="'+M([b.id,y.id].join(" ").trim())+'"':"",N+=">",N+=b.text?'<title id="'+M(b.id)+'">'+M(b.text)+"</title>":"",N+=y.text?'<description id="'+M(y.id)+'">'+M(y.text)+"</description>":"",N+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',N+='<path d="',k=0;k<h.getModuleCount();k+=1)for(B=k*p+_,L=0;L<h.getModuleCount();L+=1)h.isDark(k,L)&&(F=L*p+_,N+="M"+F+","+B+q);return N+='" stroke="transparent" fill="black"/>',N+="</svg>",N},h.createDataURL=function(p,_){p=p||2,_=typeof _>"u"?p*4:_;let y=h.getModuleCount()*p+_*2,b=_,R=y-_;return gb(y,y,function(P,L){if(b<=P&&P<R&&b<=L&&L<R){let F=Math.floor((P-b)/p),k=Math.floor((L-b)/p);return h.isDark(k,F)?0:1}else return 1})},h.createImgTag=function(p,_,y){p=p||2,_=typeof _>"u"?p*4:_;let b=h.getModuleCount()*p+_*2,R="";return R+="<img",R+=' src="',R+=h.createDataURL(p,_),R+='"',R+=' width="',R+=b,R+='"',R+=' height="',R+=b,R+='"',y&&(R+=' alt="',R+=M(y),R+='"'),R+="/>",R};let M=function(p){let _="";for(let y=0;y<p.length;y+=1){let b=p.charAt(y);switch(b){case"<":_+="&lt;";break;case">":_+="&gt;";break;case"&":_+="&amp;";break;case'"':_+="&quot;";break;default:_+=b;break}}return _},T=function(p){p=typeof p>"u"?2:p;let y=h.getModuleCount()*1+p*2,b=p,R=y-p,P,L,F,k,B,N={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},q={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},z="";for(P=0;P<y;P+=2){for(F=Math.floor((P-b)/1),k=Math.floor((P+1-b)/1),L=0;L<y;L+=1)B="\u2588",b<=L&&L<R&&b<=P&&P<R&&h.isDark(F,Math.floor((L-b)/1))&&(B=" "),b<=L&&L<R&&b<=P+1&&P+1<R&&h.isDark(k,Math.floor((L-b)/1))?B+=" ":B+="\u2588",z+=p<1&&P+1>=R?q[B]:N[B];z+=`
`}return y%2&&p>0?z.substring(0,z.length-y-1)+Array(y+1).join("\u2580"):z.substring(0,z.length-1)};return h.createASCII=function(p,_){if(p=p||1,p<2)return T(_);p-=1,_=typeof _>"u"?p*2:_;let y=h.getModuleCount()*p+_*2,b=_,R=y-_,P,L,F,k,B=Array(p+1).join("\u2588\u2588"),N=Array(p+1).join("  "),q="",z="";for(P=0;P<y;P+=1){for(F=Math.floor((P-b)/p),z="",L=0;L<y;L+=1)k=1,b<=L&&L<R&&b<=P&&P<R&&h.isDark(F,Math.floor((L-b)/p))&&(k=0),z+=k?B:N;for(F=0;F<p;F+=1)q+=z+`
`}return q.substring(0,q.length-1)},h.renderTo2dContext=function(p,_){_=_||2;let y=h.getModuleCount();for(let b=0;b<y;b++)for(let R=0;R<y;R++)p.fillStyle=h.isDark(b,R)?"black":"white",p.fillRect(R*_,b*_,_,_)},h};Ta.stringToBytes=function(n){let t=[];for(let e=0;e<n.length;e+=1){let i=n.charCodeAt(e);t.push(i&255)}return t};Ta.createStringToBytes=function(n,t){let e=(function(){let s=pb(n),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),u=r(),f=String.fromCharCode(l<<8|c),d=h<<8|u;o[f]=d,a+=1}if(a!=t)throw a+" != "+t;return o})(),i=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(i)}}return r}};kn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Ho={L:1,M:0,Q:3,H:2},ir={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},sr=(function(){let n=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,i=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^i},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return n[a-1]},s.getMaskFunction=function(a){switch(a){case ir.PATTERN000:return function(o,l){return(o+l)%2==0};case ir.PATTERN001:return function(o,l){return o%2==0};case ir.PATTERN010:return function(o,l){return l%3==0};case ir.PATTERN011:return function(o,l){return(o+l)%3==0};case ir.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case ir.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case ir.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case ir.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=Vo([1],0);for(let l=0;l<a;l+=1)o=o.multiply(Vo([1,rr.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case kn.MODE_NUMBER:return 10;case kn.MODE_ALPHA_NUM:return 9;case kn.MODE_8BIT_BYTE:return 8;case kn.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case kn.MODE_NUMBER:return 12;case kn.MODE_ALPHA_NUM:return 11;case kn.MODE_8BIT_BYTE:return 16;case kn.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case kn.MODE_NUMBER:return 14;case kn.MODE_ALPHA_NUM:return 13;case kn.MODE_8BIT_BYTE:return 16;case kn.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let u=0;u<o;u+=1)for(let f=0;f<o;f+=1){let d=0,m=a.isDark(u,f);for(let v=-1;v<=1;v+=1)if(!(u+v<0||o<=u+v))for(let g=-1;g<=1;g+=1)f+g<0||o<=f+g||v==0&&g==0||m==a.isDark(u+v,f+g)&&(d+=1);d>5&&(l+=3+d-5)}for(let u=0;u<o-1;u+=1)for(let f=0;f<o-1;f+=1){let d=0;a.isDark(u,f)&&(d+=1),a.isDark(u+1,f)&&(d+=1),a.isDark(u,f+1)&&(d+=1),a.isDark(u+1,f+1)&&(d+=1),(d==0||d==4)&&(l+=3)}for(let u=0;u<o;u+=1)for(let f=0;f<o-6;f+=1)a.isDark(u,f)&&!a.isDark(u,f+1)&&a.isDark(u,f+2)&&a.isDark(u,f+3)&&a.isDark(u,f+4)&&!a.isDark(u,f+5)&&a.isDark(u,f+6)&&(l+=40);for(let u=0;u<o;u+=1)for(let f=0;f<o-6;f+=1)a.isDark(f,u)&&!a.isDark(f+1,u)&&a.isDark(f+2,u)&&a.isDark(f+3,u)&&a.isDark(f+4,u)&&!a.isDark(f+5,u)&&a.isDark(f+6,u)&&(l+=40);let c=0;for(let u=0;u<o;u+=1)for(let f=0;f<o;f+=1)a.isDark(f,u)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},s})(),rr=(function(){let n=new Array(256),t=new Array(256);for(let i=0;i<8;i+=1)n[i]=1<<i;for(let i=8;i<256;i+=1)n[i]=n[i-4]^n[i-5]^n[i-6]^n[i-8];for(let i=0;i<255;i+=1)t[n[i]]=i;let e={};return e.glog=function(i){if(i<1)throw"glog("+i+")";return t[i]},e.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return n[i]},e})(),Vo=function(n,t){if(typeof n.length>"u")throw n.length+"/"+t;let e=(function(){let s=0;for(;s<n.length&&n[s]==0;)s+=1;let r=new Array(n.length-s+t);for(let a=0;a<n.length-s;a+=1)r[a]=n[a+s];return r})(),i={};return i.getAt=function(s){return e[s]},i.getLength=function(){return e.length},i.multiply=function(s){let r=new Array(i.getLength()+s.getLength()-1);for(let a=0;a<i.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=rr.gexp(rr.glog(i.getAt(a))+rr.glog(s.getAt(o)));return Vo(r,0)},i.mod=function(s){if(i.getLength()-s.getLength()<0)return i;let r=rr.glog(i.getAt(0))-rr.glog(s.getAt(0)),a=new Array(i.getLength());for(let o=0;o<i.getLength();o+=1)a[o]=i.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=rr.gexp(rr.glog(s.getAt(o))+r);return Vo(a,0).mod(s)},i},X0=(function(){let n=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},i=function(s,r){switch(r){case Ho.L:return n[(s-1)*4+0];case Ho.M:return n[(s-1)*4+1];case Ho.Q:return n[(s-1)*4+2];case Ho.H:return n[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=i(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],u=a[c*3+1],f=a[c*3+2];for(let d=0;d<h;d+=1)l.push(t(u,f))}return l},e})(),$0=function(){let n=[],t=0,e={};return e.getBuffer=function(){return n},e.getAt=function(i){let s=Math.floor(i/8);return(n[s]>>>7-i%8&1)==1},e.put=function(i,s){for(let r=0;r<s;r+=1)e.putBit((i>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(i){let s=Math.floor(t/8);n.length<=s&&n.push(0),i&&(n[s]|=128>>>t%8),t+=1},e},cb=function(n){let t=kn.MODE_NUMBER,e=n,i={};i.getMode=function(){return t},i.getLength=function(a){return e.length},i.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return i},hb=function(n){let t=kn.MODE_ALPHA_NUM,e=n,i={};i.getMode=function(){return t},i.getLength=function(r){return e.length},i.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},ub=function(n){let t=kn.MODE_8BIT_BYTE,e=n,i=Ta.stringToBytes(n),s={};return s.getMode=function(){return t},s.getLength=function(r){return i.length},s.write=function(r){for(let a=0;a<i.length;a+=1)r.put(i[a],8)},s},fb=function(n){let t=kn.MODE_KANJI,e=n,i=Ta.stringToBytes;(function(a,o){let l=i(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=i(n),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},Y0=function(){let n=[],t={};return t.writeByte=function(e){n.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,i,s){i=i||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+i])},t.writeString=function(e){for(let i=0;i<e.length;i+=1)t.writeByte(e.charCodeAt(i))},t.toByteArray=function(){return n},t.toString=function(){let e="";e+="[";for(let i=0;i<n.length;i+=1)i>0&&(e+=","),e+=n[i];return e+="]",e},t},db=function(){let n=0,t=0,e=0,i="",s={},r=function(o){i+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(n=n<<8|o&255,t+=8,e+=1;t>=6;)r(n>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(n<<6-t),n=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)i+="="}},s.toString=function(){return i},s},pb=function(n){let t=n,e=0,i=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;i=i<<6|a(l.charCodeAt(0)),s+=6}let o=i>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},mb=function(n,t){let e=n,i=t,s=new Array(n*t),r={};r.setPixel=function(c,h,u){s[h*e+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(i),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(i),c.writeByte(0);let h=2,u=o(h);c.writeByte(h);let f=0;for(;u.length-f>255;)c.writeByte(255),c.writeBytes(u,f,255),f+=255;c.writeByte(u.length-f),c.writeBytes(u,f,u.length-f),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,u=0,f=0,d={};return d.write=function(m,v){if(m>>>v)throw"length over";for(;u+v>=8;)h.writeByte(255&(m<<u|f)),v-=8-u,m>>>=8-u,f=0,u=0;f=m<<u|f,u=u+v},d.flush=function(){u>0&&h.writeByte(f)},d},o=function(c){let h=1<<c,u=(1<<c)+1,f=c+1,d=l();for(let S=0;S<h;S+=1)d.add(String.fromCharCode(S));d.add(String.fromCharCode(h)),d.add(String.fromCharCode(u));let m=Y0(),v=a(m);v.write(h,f);let g=0,x=String.fromCharCode(s[g]);for(g+=1;g<s.length;){let S=String.fromCharCode(s[g]);g+=1,d.contains(x+S)?x=x+S:(v.write(d.indexOf(x),f),d.size()<4095&&(d.size()==1<<f&&(f+=1),d.add(x+S)),x=S)}return v.write(d.indexOf(x),f),v.write(u,f),v.flush(),m.toByteArray()},l=function(){let c={},h=0,u={};return u.add=function(f){if(u.contains(f))throw"dup key:"+f;c[f]=h,h+=1},u.size=function(){return h},u.indexOf=function(f){return c[f]},u.contains=function(f){return typeof c[f]<"u"},u};return r},gb=function(n,t,e){let i=mb(n,t);for(let o=0;o<t;o+=1)for(let l=0;l<n;l+=1)i.setPixel(l,o,e(l,o));let s=Y0();i.write(s);let r=db(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},Z0=Ta,XS=Ta.stringToBytes});var j0={};cd(j0,{TV:()=>yb});async function yb(n,t){let{set:e,sound:i,renderer:s,scene:r,camera:a,tracks:o,esc:l,fmt:c,ORD:h}=n,u=document.querySelector("#tv"),f=E=>u.querySelector(E),d=new Map,m=Y,v="lobby",g=3,x=2,S=2,D="",A=0,M=0,T=Ae?.6:1,p=0,_=!1,y=[],b=0,R=!1,P=0,L=!0,F=null,k={n:0,t:0,all:0,frames:0},B=()=>o.find(e.track)||o.list[0],N=()=>[...d.values()],q=()=>N().find(E=>!E.gone)||null,z=E=>ws(E.ship,E.name)||Kn[E.team]||Kn[0],j=(E,U)=>Rt.send({...U,to:E.id}),ut=()=>{let E=q();Rt.send({t:"st",s:v,paused:_,lead:E?E.id:0,track:B().name,cls:dn[g].name,help:xb[S],rivals:Math.min(x,8-Math.max(1,d.size)),players:N().filter(U=>!U.gone).map(U=>({id:U.id,name:U.name,ink:Ea[U.slot]}))})},yt=()=>[0,1,2,3].find(E=>!N().some(U=>U.slot===E)),Rt=new Nf(E=>{let U=E.id&&d.get(E.id);if(E.t==="in"){if(U&&E.v.length>=6){let[Z,H,it,K,vt,tt]=E.v;U.in={steer:Math.max(-1,Math.min(1,Z||0)),abL:Math.max(0,Math.min(1,H||0)),abR:Math.max(0,Math.min(1,it||0)),thrust:Math.max(0,Math.min(1,K||0))},U.use!==void 0&&vt!==U.use&&(U.fire=1),U.abs!==void 0&&tt!==U.abs&&(U.soak=1),U.use=vt,U.abs=tt}return}if(E.t==="tv"){L=!0,D=E.code;for(let Z of E.pads)d.has(Z.id)||ot(Z);for(let Z of N())E.pads.some(H=>H.id===Z.id)||Mt(Z);O(),ut();return}if(E.t==="off"){L=!1,O();return}if(E.t==="join"){U?(Object.assign(U,E,{gone:0}),U.shipObj&&(U.shipObj.asleep=!1)):ot(E),i.sfx("pickup"),O(),ut();return}if(E.t==="set"&&U){U.name=E.name,U.team=E.team,U.ship=E.ship,U.pilot=E.pilot,v==="lobby"&&wt(),O(),ut();return}if(E.t==="left"&&U){Mt(U),O(),ut();return}E.t==="do"&&U&&U===q()&&At(E.k,E.v)}),ot=E=>{let U=yt();U!==void 0&&(d.set(E.id,{...E,slot:U,in:{steer:0,abL:0,abR:0,thrust:0},gone:0}),v==="lobby"&&wt())},Mt=E=>{E.gone=Date.now(),E.shipObj&&(E.shipObj.asleep=!0),v==="lobby"&&setTimeout(()=>{E.gone&&Date.now()-E.gone>3500&&v==="lobby"&&(d.delete(E.id),wt(),O(),ut())},4e3)};function At(E,U){if(!R){if(v==="lobby"){if(E==="track"&&(e.track=o.step(e.track,U<0?-1:1),P=.6),E==="cls"&&(g=ma[(ma.indexOf(g)+(U<0?3:1))%4]),E==="help"&&(S=(S+(U<0?2:1))%3),E==="riv"&&(x=J0[(J0.indexOf(x)+(U<0?3:1))%4]),E==="start"){Pe();return}i.sfx("move"),O(),ut();return}E==="again"&&v==="results"&&Pe(),E==="lobby"&&Gt(),E==="pause"&&v==="race"&&(_=!_,i.engine(!1,0,0,0,0),O(),ut())}}let Ot=(E,U)=>{R=!0;let Z=document.querySelector("#veil");Z.querySelector("span").textContent=E,Z.className="",setTimeout(()=>{try{U()}catch(H){console.error(H)}M=performance.now(),k.n=0,setTimeout(()=>{Z.className="off",R=!1},60)},400)};function wt(){let E=N().filter(H=>!H.gone),U=E.length?E.map(z):Kn.slice(0,3),Z=U.length;F=U.map((H,it)=>({id:it,me:!1,team:H,dist:-16-Math.abs(it-(Z-1)/2)*2.4,x:(it-(Z-1)/2)*5.6,h:Zn+.4,psi:0,roll:0,pitch:0,steer:0,thrust:.25,boostT:0,shieldT:0,wreckT:0,spin:0,vs:0,stun:0,inv:0})),n.showField(F,F[0]),Re()}function Gt(){v="lobby",_=!1;for(let E of N())E.shipObj=null,E.gone&&d.delete(E.id);Ot("Docking",()=>{n.W.id!==e.track&&n.loadWorld(e.track),wt(),i.play("menu"),O(),ut()})}function Pe(){let E=N().filter(U=>!U.gone);if(!(!E.length||R)){for(let U of N())U.gone&&d.delete(U.id);Ot(B().name,()=>{n.W.id!==e.track&&n.loadWorld(e.track);let U=E.map(it=>({pid:it.id,name:it.name,team:it.team,ship:it.ship}));for(let it=U.length-1;it>0;it--){let K=Math.floor(Math.random()*(it+1));[U[it],U[K]]=[U[K],U[it]]}let Z=[...Array(Math.min(x,8-U.length))].map((it,K)=>({pid:0,team:K%4,name:""})),H=n.startCouch({cls:g,laps:n.W.def.laps,assist:[0,.45,.8][S],roster:[...Z,...U],pid:U[0].pid});H.hz=Ae?60:100,H.count=4.6,v="race",_=!1,b=0,k.n=k.all=k.frames=0,y=E.sort((it,K)=>it.slot-K.slot).map(it=>{let K=it.shipObj=H.ships.find(vt=>vt.pid===it.id);return it.fire=it.soak=0,it.wrecks=0,{p:it,s:K,lit:1,cam:{x:K.x,psi:0,h:0,d:9,fov:60,roll:0,shake:0,t:0},msgT:0,hit:0,last:{}}}),Re(),O(),ut()})}}function Ht(){let E=n.race;v="results",_=!1,i.engine(!1,0,0,0,0),E.order();for(let U of y)j(U.p,{t:"res",track:n.W.id,name:n.W.def.name,cls:g,pos:U.s.rank,n:E.ships.length,ms:Math.round(U.s.finish*1e3),best:Math.round((U.s.laps.length?Math.min(...U.s.laps):0)*1e3),tds:U.s.tds,wrecks:U.p.wrecks});p=k.frames?Math.round(1e3/(k.all/k.frames)):0,O(),ut()}let oe=E=>E<2?[[0,0,1,1]]:E===2?[[0,0,1,.5],[0,.5,1,.5]]:[[0,0,.5,.5],[.5,0,.5,.5],[0,.5,.5,.5],[.5,.5,.5,.5]],le=0,Wt=0;function Re(){let E=e.gfx?1080:720,U=Math.min(1,E/innerHeight)*T;le=Math.max(320,Math.round(innerWidth*U/2)*2),Wt=Math.max(180,Math.round(innerHeight*U/2)*2),s.setPixelRatio(1),s.setSize(le,Wt,!1);let Z=oe(v==="lobby"?1:y.length)[0];t.size(Math.round(le*Z[2]),Math.round(Wt*Z[3]));let H=Wt*Z[3]*.9;for(let it of[n.R,n.show])it&&(it.sparks.u.k.value=H,it.dust.u.k.value=H);n.W.sky.stars.material.uniforms.px.value=Math.max(1,Wt/1e3)}addEventListener("resize",Re);function Ie(E){if(R||_||v!=="race"){k.t=k.n=0;return}if(E>1500||(k.t+=E,k.n++,k.all+=E,k.frames++,k.t<900||k.n<4))return;let U=k.t/k.n,Z=T;if(k.t=k.n=0,!(k.frames<8)){if(U>30?T=Math.max(.28,T*Math.max(.55,Math.sqrt(26/U))):Ae&&U<18.5&&k.frames>200&&T<1&&!k.top&&(T=Math.min(1,T*1.15),k.up=1),U>30&&k.up&&(k.top=1),!Ae&&U>45&&T<.45){e.gfx&&(e.gfx=0,t.quality=0);try{localStorage.setItem("perigee.lite","1")}catch{}}T!==Z&&Re()}}let xn=[0,1,2,3].map(()=>new m),Jt=(E,U)=>{let Z=n.W,H=[Math.round(E[0]*le),Math.round((1-E[1]-E[3])*Wt),Math.round(E[2]*le),Math.round(E[3]*Wt)];if(U&&(Z.sun.intensity=Z.th.sunPow*.55*(.1+.9*U.lit)),Z.dust.u.cam.value.copy(a.position),Z.sky.group.position.copy(a.position),a.aspect=H[2]/H[3],a.updateProjectionMatrix(),a.updateMatrixWorld(),Ae)for(let it of Z.ter.group.children)it.userData.far&&(it.visible=it.geometry.boundingSphere.center.distanceTo(a.position)-it.geometry.boundingSphere.radius<850);t.render(r,a,H)},je=null,qe=new Qt,nn=new m,sn=new m,on=new m;function W(E){if(!Ae)return;if(!je){let Z=document.createElement("canvas");Z.width=Z.height=64;let H=Z.getContext("2d"),it=H.createRadialGradient(32,32,3,32,32,32);it.addColorStop(0,"rgba(0,0,0,.8)"),it.addColorStop(1,"rgba(0,0,0,0)"),H.fillStyle=it,H.fillRect(0,0,64,64),je=new Sn(new yi(5.4,9).rotateX(-Math.PI/2),new Os({map:new Ui(Z),transparent:!0,depthWrite:!1}),8),je.frustumCulled=!1,r.add(je)}let U=0;for(let Z of E){if(Z.wreckT||U>7)continue;let H=n.W.track.frame(Z.dist);nn.set(...H.r).normalize(),pe.set(...H.u).normalize(),sn.set(...H.t).normalize().negate(),n.W.track.point(Z.dist,Z.x,.14,on),qe.makeBasis(nn,pe,sn).setPosition(on),je.setMatrixAt(U++,qe)}je.count=U,je.instanceMatrix.needsUpdate=!0}let Ne=new m,pe=new m;function G(E){let U=n.W;if(!U)return;if(U.u.time.value=A,t.out.uniforms.tm.value=A*60%100,v==="lobby"&&F){let K=U.track,vt=Math.sin(A*.16)*.5,tt=F.length;n.eyes(null),K.point(-16+11.5+tt*1.5,vt*6+2,2.7,a.position),pe.set(...K.frame(-16).u),a.up.copy(pe),K.point(-16,4.4+tt*.7,1.7,Ne),a.lookAt(Ne),a.fov=48,a.clearViewOffset(),U.dust.u.k.value=0,t.out.uniforms.sp.value=0,t.out.uniforms.hit.value=0,W(F),n.drawField(n.show,F,A,E),Jt([0,0,1,1],{lit:1});return}let Z=n.race;if(!Z)return;let H=oe(y.length),it=[];y.forEach((K,vt)=>{a.aspect=H[vt][2]*le/(H[vt][3]*Wt),t.out.uniforms.sp.value=K.sp||0,n.raceCamera(E||.016,A,K.s,K.cam,0),K.sp=t.out.uniforms.sp.value,K.hit*=Math.exp(-E*3.5),it.push([a.position.clone(),a.quaternion.clone(),a.fov,U.dust.u.vel.value.clone(),U.dust.u.k.value]),xn[vt].copy(a.position);let tt=U.track,It=Math.floor(tt.wrap(K.s.dist)/tt.ds/tt.sunStep)%tt.sunAt.length;K.lit+=(tt.sunAt[It]*tt.cave(tt.wrap(K.s.dist),K.s.x)-K.lit)*(1-Math.exp(-(E||1)*8))}),U.lit=y[0].lit,n.eyes(xn.slice(0,y.length)),n.drawField(n.R,Z.ships,A,E),n.R.pads.update(Z.time),W(Z.ships),y.forEach((K,vt)=>{let[tt,It,Pt,bt,jt]=it[vt];a.position.copy(tt),a.quaternion.copy(It),a.fov=Pt,U.dust.u.vel.value.copy(bt),U.dust.u.k.value=jt,t.out.uniforms.sp.value=K.sp,t.out.uniforms.hit.value=K.hit,Jt(H[vt],K)}),y.length===3&&(s.setRenderTarget(null),s.setScissor(le/2,0,le/2,Wt/2),s.setScissorTest(!0),s.setClearColor("#000"),s.clear(),s.setScissorTest(!1))}let X=new Bt("#ffb060"),pt=new Bt("#fff"),dt=new m,mt=(E,U,Z=2)=>{E.msgT=Z;let H=E.el&&E.el.querySelector(".ms");H&&(H.textContent=U,H.className="ms on")},C=(E,U)=>j(E.p,{t:"buzz",ms:U});function w(){let E=n.race,U=n.R,Z=n.W.track;for(let H of E.events){if(H.type==="count"){i.sfx("count"),y.forEach(bt=>mt(bt,String(H.n),.9));continue}if(H.type==="go"){i.sfx("go"),y.forEach(bt=>{mt(bt,"Go",1),C(bt,120)});continue}let it=H.ship,K=y.find(bt=>bt.s===it),vt=H.by&&y.find(bt=>bt.s===H.by),tt=Math.min(...y.map(bt=>Math.abs(bt.s.dist-it.dist))),It=K?.9:Math.max(0,1-tt/140)*.6,Pt=tt<260;if(Pt){Z.point(it.dist,it.x,it.h,Ne);let bt=Z.frame(it.dist);pe.set(...bt.u),dt.set(...bt.t).multiplyScalar(it.vs*.7)}switch(H.type){case"wall":i.sfx("wall",It*Math.min(1,(H.hit||10)/14)),K&&(K.cam.shake+=.35,C(K,70)),Pt&&U.sparks.burst(Ne,dt,pe,X,14,14,.6,.5);break;case"bump":i.sfx("bump",It),K&&(K.cam.shake+=.14,C(K,35));break;case"slam":i.sfx("slam",K||vt?.8:It),K&&(K.cam.shake+=.5,C(K,110)),vt&&C(vt,60),Pt&&U.sparks.burst(Ne,dt,pe,X,16,15,.6,.5);break;case"boost":i.sfx("boost",It),K&&C(K,40);break;case"pickup":K&&i.sfx("pickup",.7);break;case"absorb":K&&i.sfx("absorb");break;case"fire":i.sfx(H.item,It);break;case"hit":i.sfx(H.real?"hit":"bump",It),Pt&&H.real&&U.sparks.burst(Ne,dt,pe,X,36,24,1.2,.8),K&&H.real&&(K.cam.shake+=.9,K.hit=1,C(K,220),mt(K,H.by&&H.by!==it?H.by.name+" hit you":"Your own mine")),vt&&vt!==K&&H.real&&mt(vt,"Hit "+it.name);break;case"wreck":i.sfx("wreck",Math.max(It,K?1:0)),Pt&&U.sparks.burst(Ne,dt,pe,X,70,32,2.2,1.2),K&&(K.p.wrecks++,K.cam.shake+=1.6,K.hit=1,C(K,450),mt(K,H.td&&H.by?H.by.name+" took you out":"Wrecked",2.4)),vt&&vt!==K&&(mt(vt,(H.td?"Takedown! ":"Wrecked ")+it.name,2.6),H.td&&i.sfx("takedown"),C(vt,160));break;case"land":K&&(i.sfx("land",.6),K.cam.shake+=.2);break;case"lap":K&&(i.sfx("lap",.7),mt(K,it.lap===E.laps-1?"Final lap":c(H.lap),2));break;case"finish":K&&(i.sfx("finish"),mt(K,h[it.rank],60),C(K,250),b||(b=E.time+45));break;default:}}}function O(){if(u.className=v+(v==="race"?" n"+y.length:""),v==="lobby"){let H=q(),it=B(),K=N();u.innerHTML=`<div class="lob"><h1>Perigee</h1>${D&&L?`<div class="how"><div class="qr">${vb(`${bn}/pad?c=${D}`)}</div><div><p class="big">Point your phone\u2019s camera here</p><p>or open <b>${l(bn.replace(/^https?:\/\//,""))}/pad</b><br>and enter</p><p class="code">${l(D)}</p></div></div>`:`<p class="big">${L?"Getting a code":"Reconnecting"}</p>`}<div class="slots">${[0,1,2,3].map(vt=>{let tt=K.find(It=>It.slot===vt);return tt?`<div class="slot on" style="border-color:${Ea[vt]}">${tt.pilot?wr(tt.pilot,44):`<i style="background:${Ea[vt]}"></i>`}<b>${l(tt.name)}</b></div>`:'<div class="slot">Free</div>'}).join("")}</div></div><div class="pickd"><svg viewBox="0 0 220 220"><path fill="none" stroke="#f5f1e8" stroke-width="7" stroke-linejoin="round" d="${n.mapPath()}"/></svg><div><b>${l(it.name)}</b><p>${dn[g].name} class, ${it.laps} lap${it.laps>1?"s":""}, ${Math.min(x,8-Math.max(1,K.length))||"no"} computer rivals</p><p>${H?`${l(H.name)} picks the race and starts it`:"Up to four players"}</p></div></div>${p?`<p class="fps">Last race: ${p} frames a second, picture ${le} \xD7 ${Wt}${Ae?", light graphics":""}</p>`:""}`;return}let E=oe(y.length);if(v==="race"){u.innerHTML=y.map((H,it)=>`<div class="view" style="left:${E[it][0]*100}%;top:${E[it][1]*100}%;width:${E[it][2]*100}%;height:${E[it][3]*100}%"><div class="ps"></div><div class="lp"></div><div class="nm" style="background:${Ea[H.p.slot]}">${l(H.p.name)}</div><div class="sp"></div><div class="en"><i></i></div><div class="it"></div><div class="ms"></div></div>`).join("")+`<canvas class="map m${y.length}" width="220" height="220"></canvas>${_?'<div class="pau"><b>Paused</b></div>':""}`,y.forEach((H,it)=>{H.el=u.children[it],H.last={}});return}let U=n.race,Z=new Map(y.map(H=>[H.s,H.p]));u.innerHTML=`<div class="res"><h1>${l(y.length>1||U.ships.length>1?U.results()[0].ship.name+" wins":"Finished")}</h1><table><tr><th></th><th>${l(n.W.def.name)}</th><th>Time</th><th>Best lap</th><th>Takedowns</th></tr>${U.results().map((H,it)=>{let K=Z.get(H.ship);return`<tr${K?` style="background:${Ea[K.slot]};color:#0b0b0d"`:""}><td>${it+1}</td><td>${l(H.ship.name)}</td><td>${H.ship.finish?c(H.time):K?"Out of time":"Still racing"}</td><td>${c(H.best)}</td><td>${H.ship.tds||""}</td></tr>`}).join("")}</table><p>${q()?l(q().name)+" can race again or change the track":""}</p></div>`}let rt={turbo:"Turbo",lance:"Missile",mines:"Mines",shield:"Shield",wave:"Gravity wave"},J=0,lt=null,ht=null;function $(E){let U=n.race;for(let Z of y){let H=Z.s,it=Z.last,K=Z.el,vt=(tt,It,Pt)=>{it[tt]!==It&&(it[tt]=It,Pt(It))};K&&(vt("r",H.rank,tt=>{K.children[0].innerHTML=`${tt}<i>/${U.ships.length}</i>`}),vt("l",Math.min(U.laps,H.lap+1),tt=>{K.children[1].textContent=`Lap ${tt} of ${U.laps}`}),vt("v",Math.round(Math.abs(H.vs)*.36)*10,tt=>{K.children[3].textContent=tt}),vt("e",Math.round(H.energy/2)*2,tt=>{K.children[4].firstChild.style.width=tt+"%",K.children[4].className=tt<30?"en low":"en"}),vt("i",H.item,tt=>{K.children[5].textContent=tt?rt[tt]||tt:"",j(Z.p,{t:"item",v:tt?rt[tt]||tt:""})}),Z.msgT>0&&(Z.msgT-=E)<=0&&(K.children[6].className="ms"))}if((J+=E)>(Ae?.3:.12)){J=0;let Z=f(".map");if(!Z)return;let H=Z.getContext("2d");ht!==n.W&&(ht=n.W,lt=new Path2D(n.mapPath())),H.clearRect(0,0,220,220),H.lineJoin="round",H.strokeStyle="rgba(0,0,0,.6)",H.lineWidth=14,H.stroke(lt),H.strokeStyle="#f5f1e8",H.lineWidth=6,H.stroke(lt);let it=(K,vt,tt)=>{n.W.track.point(K.dist,K.x,0,Ne);let It=n.mapPts.at(Ne.x,Ne.z);H.beginPath(),H.arc(It[0],It[1],vt,0,7),H.fillStyle=tt,H.fill(),H.strokeStyle="#0b0b0d",H.lineWidth=3,H.stroke()};for(let K of U.ships)K.human||it(K,7,"#8d8a86");for(let K of y)it(K.s,12,Ea[K.p.slot])}}function Q(E){A+=E,n.input.poll(E);let U=n.input.hit,Z=n.input.nav;if(Object.keys(U).length&&i.start(),R||(v==="lobby"?(Z.left&&At("track",-1),Z.right&&At("track",1),U.a&&q()&&Pe()):v==="results"?(U.a&&Pe(),(U.b||U.back)&&Gt()):(U.menu||_&&U.a)&&At("pause")),P>0&&(P-=E)<=0&&v==="lobby"&&n.W.id!==e.track&&Ot(B().name,()=>{n.loadWorld(e.track),wt(),O()}),v==="race"&&!R&&!_){let H=n.race;for(let vt of y){let tt=vt.p,It=vt.s;tt.fire&&(tt.fire=0,It.finish||H.use(It)),tt.soak&&(tt.soak=0,It.finish||H.absorb(It)),!tt.gone&&!It.finish&&!It.out&&Object.assign(It.in,tt.in)}H.update(E),w();let it=y.filter(vt=>!vt.s.finish&&!vt.s.out);b&&H.time>b&&it.forEach(vt=>{vt.s.out=!0}),!it.length||y.every(vt=>vt.s.finish||vt.s.out)?(ft+=E,ft>3&&(ft=0,Ht())):ft=0,y.every(vt=>vt.p.gone)&&!_&&(_=!0,O());let K=y.reduce((vt,tt)=>vt+tt.s.vs/H.cls.v,0)/y.length;i.engine(!0,K,y[0].s.thrust,y.some(vt=>vt.s.boostT>0),Math.max(...y.map(vt=>vt.s.scrape)))}(!R||v!=="race")&&G(_?0:E),v==="race"&&!R&&$(E)}let ft=0,St=E=>{requestAnimationFrame(St);let U=E-M;M=E,!(U<=0)&&(Ie(U),Q(Math.min(.075,U/1e3)))};addEventListener("keydown",E=>{i.start(),(E.keyCode===10009||E.key==="XF86Back")&&v!=="lobby"&&(E.preventDefault(),Gt())}),addEventListener("click",()=>i.start()),wt(),O(),G(0),i.play("menu"),document.querySelector("#veil").className="off",o.refresh().then(()=>{o.find(e.track)||(e.track="rust"),v==="lobby"&&O()}),M=performance.now(),window.__ready=!0,window.__test?window.__tvg={G:n,P:d,tick:Q,frame:G,command:At,get mode(){return v},get views(){return y},get code(){return D},get busy(){return R},results:Ht,size:Re,get wh(){return[le,Wt,T]}}:requestAnimationFrame(St)}var J0,xb,Ea,Nf,vb,Q0=Ls(()=>{is();K0();Sh();Po();va();Sr();J0=[0,2,4,7],xb=["Off","Some","Strong"],Ea=["#ff5a2a","#2ec4d6","#f7c81e","#b8f03a"],Nf=class{constructor(t){this.on=t,this.key="",this.code="",this.open()}open(){let t=/^(localhost|127\.|192\.168\.|10\.)/.test(Pr),e;try{e=this.ws=new WebSocket(`${t?"ws":"wss"}://${Pr}/tvws/${this.code||"new"}?tv=${this.key}`)}catch{this.again();return}e.onmessage=i=>{if(this.ws!==e)return;let s=i.data,r=s.indexOf("I");if(r>0&&r<4&&s.charCodeAt(0)<58){this.on({t:"in",id:+s.slice(0,r),v:s.slice(r+1).split(",").map(Number)});return}let a;try{a=JSON.parse(s)}catch{return}if(a.t==="no"){this.code=this.key="";return}a.t==="tv"&&(this.code=a.code,this.key=a.key),this.on(a)},e.onclose=()=>{this.ws===e&&(this.on({t:"off"}),this.again())},clearInterval(this.iv),this.iv=setInterval(()=>this.send({t:"ping"}),25e3)}again(){this.ws=null,clearTimeout(this.rt),this.rt=setTimeout(()=>this.open(),1500)}send(t){this.ws&&this.ws.readyState===1&&this.ws.send(JSON.stringify(t))}},vb=n=>{let t=Z0(0,"M");t.addData(n),t.make();let e=t.getModuleCount(),i="";for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.isDark(s,r)&&(i+=`M${r} ${s}h1v1h-1z`);return`<svg viewBox="-3 -3 ${e+6} ${e+6}" shape-rendering="crispEdges"><path fill="#fff" d="M-3-3h${e+6}v${e+6}h-${e+6}z"/><path d="${i}"/></svg>`}});is();var Mr=Math.PI/180,js=[{id:"rust",theme:"rust",name:"Rust Canyon",place:"Red desert world, late afternoon",laps:3,lift:2,pit:[-250,-104],splits:[{seg:1,elev:5},{seg:5,elev:9,tun:1}],segs:[{L:619.2,w:14},{L:456,y:116,b:10,p:2},{L:248.1,p:10.26,b:0},{L:146,y:-48,b:-14,p:0},{L:276.2,b:0,tun:1},{L:670,y:168,b:12,p:-4},{L:337.1,p:-6,b:0},{L:163,y:-53,b:-15,p:3},{L:395.6,b:0},{L:237,y:88,b:14,p:0},{L:397.6,p:-3,b:0},{L:265,y:89,b:16,p:0},{L:209.2,b:0}]},{id:"cinder",theme:"cinder",name:"Cinder Rift",place:"Volcanic moon, lava below",laps:3,lift:2,pit:[-250,-104],splits:[{seg:1,elev:6},{seg:5,elev:-6,tun:1}],segs:[{L:436.7,w:13},{L:381,y:-96,b:-10},{L:431.9,p:-15.96,b:0},{L:124,y:41,b:14,p:0},{L:236.2,b:0},{L:559,y:-157,b:-12,p:4},{L:449.8,b:0,tun:1},{L:117,y:40,b:12,p:8},{L:339.9,p:-7,b:0},{L:351,y:-104,b:-16,p:0},{L:629.3,b:0,p:4},{L:292,y:-84,b:-15,p:0},{L:229.7,b:0}]},{id:"glass",theme:"glass",name:"Glass Gorge",place:"Frozen moon of a ringed giant",laps:3,lift:2,pit:[-250,-104],splits:[{seg:1,elev:7,tun:1},{seg:7,elev:6}],segs:[{L:436.8,w:14},{L:552,y:138,b:12,p:3},{L:458.2,b:0,p:-3.54},{L:209,y:-61,b:-14,p:-6},{L:349.4,b:0,p:0},{L:309,y:90,b:14},{L:593.1,b:0,tun:1},{L:604,y:151,b:10,p:-5},{L:293.4,b:0,p:0},{L:203,y:-57,b:-15,p:4},{L:614.9,b:0},{L:358,y:99,b:16,p:0},{L:262.8,b:0}]}],c0=(n,t=.3)=>{let e=1/(1-t);return n<t?e*n*n/(2*t):n>1-t?1-e*(1-n)*(1-n)/(2*t):e*(n-t/2)},zi=(n,t,e)=>(e=Math.min(1,Math.max(0,(e-n)/(t-n))),e*e*(3-2*e)),Ao=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],yf=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],lh=n=>{let t=Math.hypot(...n)||1;return[n[0]/t,n[1]/t,n[2]/t]},oh=(n,t,e)=>{let i=Math.cos(e),s=Math.sin(e),r=Ao(t,n),a=yf(t,n)*(1-i);return[0,1,2].map(o=>n[o]*i+r[o]*s+t[o]*a)};function vf(n){let t=[],e=[0,0,0],i=0,s=0,r=0,a=0,o=n[0].w||13,l=0;for(let c of n){let h=Math.max(4,Math.round(c.L/2)),u=c.L/h,f=i+(c.y||0)*Mr,d=c.p===void 0?s:c.p*Mr,m=c.cork||c.b===void 0?r:c.b*Mr,v=c.w||o,g=x=>{let S=c0(x),D=i+(f-i)*S,A=s+(d-s)*zi(0,1,x),M=[Math.sin(D)*Math.cos(A),Math.sin(A),-Math.cos(D)*Math.cos(A)],T=[Math.cos(D),0,Math.sin(D)],p=Ao(T,M);if(c.loop){let y=c.loop*Mr,b=lh([0,1,2].map(P=>T[P]*Math.cos(y)+M[P]*Math.sin(y))),R=Math.PI*2*c0(x,.35);M=oh(M,b,R),p=oh(p,b,R)}let _=a+(c.cork?r+c.cork*Mr*zi(0,1,x):r+(m-r)*zi(0,.5,x));return{T:M,N:oh(p,M,_)}};for(let x=0;x<h;x++){let S=g(x/h),D=g((x+.5)/h);t.push({p:e,T:S.T,N:S.N,s:l,w:o+(v-o)*zi(0,1,x/h),tun:c.tun?1:0,loop:c.loop?1:0,cork:c.cork?1:0}),e=[e[0]+D.T[0]*u,e[1]+D.T[1]*u,e[2]+D.T[2]*u],l+=u}i=f,s=d,r=m,o=v,c.cork&&(a+=c.cork*Mr)}return{out:t,end:e,len:l}}function S_(n,t){let e=s=>s[0][0]*(s[1][1]*s[2][2]-s[1][2]*s[2][1])-s[0][1]*(s[1][0]*s[2][2]-s[1][2]*s[2][0])+s[0][2]*(s[1][0]*s[2][1]-s[1][1]*s[2][0]),i=e(n);return[0,1,2].map(s=>e(n.map((r,a)=>r.map((o,l)=>l===s?t[a]:o)))/i)}function h0(n){let t=n.length,e=48,i=[],s=o=>n[(o%t+t)%t],r=["x","y","z","w"];for(let o=0;o<t;o++)for(let l=0;l<e;l++){let c=l/e,h=(1-c)**3/6,u=(3*c**3-6*c*c+4)/6,f=(-3*c**3+3*c*c+3*c+1)/6,d=c**3/6,m=-((1-c)**2)/2,v=(3*c*c-4*c)/2,g=(-3*c*c+2*c+1)/2,x=c*c/2,S=1-c,D=3*c-2,A=1-3*c,M=c,T={u:o+c};for(let _ of r){let[y,b,R,P]=[s(o-1)[_]||0,s(o)[_]||0,s(o+1)[_]||0,s(o+2)[_]||0];T[_]=h*y+u*b+f*R+d*P,T[_+"1"]=m*y+v*b+g*R+x*P,T[_+"2"]=S*y+D*b+A*R+M*P}let p=Math.hypot(T.x1,T.z1)||1e-6;T.k=(T.x1*T.z2-T.z1*T.x2)/p**3,T.tun=s(Math.round(T.u)).tun?1:0,i.push(T)}let a=0;return i.forEach((o,l)=>{o.s=a;let c=i[(l+1)%i.length];a+=Math.hypot(c.x-o.x,c.y-o.y,c.z-o.z)}),{raw:i,len:a,SUB:e}}function T_(n){let{raw:t,len:e}=h0(n.points),i=t.length,s=e/i,r=Math.max(1,Math.round(26/s)),a=t.map(l=>Math.max(-16,Math.min(16,l.k*2300))*Mr);return{out:t.map((l,c)=>{let h=0;for(let m=-r;m<=r;m++)h+=a[(c+m+i)%i];h/=r*2+1;let u=lh([l.x1,l.y1,l.z1]),f=Math.hypot(u[0],u[2])||1,d=[-u[2]/f,0,u[0]/f];return{p:[l.x,l.y,l.z],T:u,N:oh(Ao(d,u),u,h),s:l.s,w:Math.max(9,Math.min(19,l.w||14)),tun:l.tun,loop:0,cork:0}}),end:[0,0,0],len:e,raw:t}}var Ro=class{constructor(t){if(this.def=t,t.points){let o=T_(t);this.raw=o.raw,this.sample(o.out,o.end,o.len,o.out[0].p),this.buildSplits(t);return}let e=t.segs.map(o=>({...o})),i=e.map((o,l)=>[l,"L"]).filter(([o])=>!e[o].y&&!e[o].loop&&!e[o].cork);i.push([t.lift,"p"]);for(let o=0;o<20;o++){let l=vf(e).end;if(Math.hypot(...l)<.02)break;let c=i.map(([f,d])=>{let m=d==="L"?1:.1;e[f][d]+=m;let v=vf(e).end;return e[f][d]-=m,v.map((g,x)=>(g-l[x])/m*(d==="L"?1:.06))}),h=[0,1,2].map(f=>[0,1,2].map(d=>c.reduce((m,v)=>m+v[f]*v[d],f===d?1e-4:0))),u=S_(h,l.map(f=>-f));i.forEach(([f,d],m)=>{e[f][d]+=(c[m][0]*u[0]+c[m][1]*u[1]+c[m][2]*u[2])*(d==="L"?1:.06)})}this.segs=e;let{out:s,end:r,len:a}=vf(e);this.sample(s,r,a,r),this.buildSplits(t)}sample(t,e,i,s){this.residual=Math.hypot(...e);let r=this.n=Math.round(i/2);this.length=i,this.ds=i/r;let a=()=>new Float32Array(r*3),o=()=>new Float32Array(r);Object.assign(this,{P:a(),T:a(),U:a(),R:a(),k:o(),kn:o(),w:o(),tun:o(),loop:o(),cork:o()});let l=0;for(let f=0;f<r;f++){let d=f*this.ds;for(;l<t.length-1&&t[l+1].s<=d;)l++;let m=t[l],v=t[(l+1)%t.length],g=l+1<t.length?t[l+1].s:i,x=(d-m.s)/(g-m.s),S=(_,y)=>[0,1,2].map(b=>_[b]+(y[b]-_[b])*x),D=l+1<t.length?v.p:s,A=S(m.p,D).map((_,y)=>_-e[y]*(d/i)),M=lh(S(m.T,v.T)),T=S(m.N,v.N),p=lh(Ao(M,T));T=Ao(p,M),this.P.set(A,f*3),this.T.set(M,f*3),this.U.set(T,f*3),this.R.set(p,f*3),this.w[f]=m.w+((l+1<t.length?v.w:t[0].w)-m.w)*x,this.tun[f]=m.tun,this.loop[f]=m.loop,this.cork[f]=m.cork}let c=o(),h=o(),u=(f,d)=>(d=(d%r+r)%r*3,[f[d],f[d+1],f[d+2]]);for(let f=0;f<r;f++){let d=u(this.T,f-1),m=u(this.T,f+1),v=[0,1,2].map(g=>(m[g]-d[g])/(2*this.ds));c[f]=yf(v,u(this.R,f)),h[f]=yf(v,u(this.U,f))}for(let f=0;f<r;f++){let d=0,m=0;for(let v=-4;v<=4;v++){let g=(f+v+r)%r;d+=c[g],m+=h[g]}this.k[f]=d/9,this.kn[f]=m/9}this._f={p:[0,0,0],t:[0,0,0],u:[0,0,0],r:[0,0,0]}}buildSplits(t){let e=this.n,i=()=>new Float32Array(e);this.ext=[0,1].map(()=>({gap:i(),cw:i(),el:i()})),this.splits=[];let s;if(this.segs){let r=0,a=this.segs.map(l=>{let c=r;return r+=l.L,c}),o=this.length/r;s=(t.splits||[]).map(l=>{let c=this.segs[l.seg];return{...l,from:a[l.seg]*o,to:(a[l.seg]+c.L)*o,right:c.y>0}})}else s=t.points.map((r,a)=>r.cut?this.bend(a,r):null).filter(Boolean);for(let r of s){let a=r.from-215,o=r.to+150,l=o-a,c=r.right?1:0,h=this.ext[c],u=r.w||13;this.splits.push({turn:r.turn,peak:r.peak,point:r.point,a,b:o,side:c,sg:c?1:-1,tun:r.tun?[a+270,o-230]:null,gapA:a+95,gapB:o-60});for(let f=0;f<e;f++){let d=this.wrap(f*this.ds-a);if(d>l)continue;let m=l-d;h.cw[f]=u*Math.min(zi(0,80,d),zi(0,70,m)),h.gap[f]=21*Math.min(zi(80,250,d),zi(50,200,m)),h.el[f]=(r.elev||0)*Math.min(zi(170,270,d),zi(120,220,m))}}}bend(t,e){let i=this.n,s=this.raw[t*(this.raw.length/this.def.points.length)].s,r=Math.round(s/this.ds),a=f=>this.k[(f%i+i)%i],o=r;for(let f=r-55;f<=r+55;f++)Math.abs(a(f))>Math.abs(a(o))&&(o=f);let l=Math.sign(a(o))||1,c=o,h=o,u=0;for(;a(c-1)*l>.0011&&o-c<i/3;)c--;for(;a(h+1)*l>.0011&&h-o<i/3;)h++;for(let f=c;f<=h;f++)u+=Math.abs(a(f))*this.ds;return{from:c*this.ds,to:h*this.ds,right:l>0,turn:u,peak:Math.abs(a(o)),elev:e.cel||0,tun:e.ctun?1:0,point:t}}bounds(t,e){let i=this.scalar(this.w,t),s=-i,r=i;for(let a of[0,1]){let o=this.ext[a],l=this.scalar(o.cw,t);if(l<.05)continue;let c=this.scalar(o.gap,t),h=a?e:-e,u,f;c<2?(u=-i,f=i+c+l):h>i+c/2?(u=i+c,f=i+c+l):(u=-i,f=i),a?(r=f,u>0&&(s=u)):(s=-f,u>0&&(r=-u))}return[s,r]}inLane(t,e){let i=this.scalar(this.w,t);for(let s of[0,1]){let r=this.scalar(this.ext[s].gap,t);if(r>2&&(s?e:-e)>i+r/2)return s?1:-1}return 0}floor(t,e){let i=this.ext[e>0?1:0],s=this.scalar(i.el,t);if(!s)return 0;let r=this.scalar(this.w,t),a=this.scalar(i.gap,t);return s*zi(r,r+Math.max(1,a),Math.abs(e))}wrap(t){let e=this.length;return(t%e+e)%e}gap(t,e){let i=this.length,s=this.wrap(e-t);return s>i/2?s-i:s}scalar(t,e){let i=this.wrap(e)/this.ds,s=Math.floor(i)%this.n,r=i-Math.floor(i),a=(s+1)%this.n;return t[s]+(t[a]-t[s])*r}frame(t,e=this._f){let i=this.wrap(t)/this.ds,s=Math.floor(i)%this.n,r=i-Math.floor(i),a=s*3,o=(s+1)%this.n*3;for(let l=0;l<3;l++)e.p[l]=this.P[a+l]+(this.P[o+l]-this.P[a+l])*r,e.t[l]=this.T[a+l]+(this.T[o+l]-this.T[a+l])*r,e.u[l]=this.U[a+l]+(this.U[o+l]-this.U[a+l])*r,e.r[l]=this.R[a+l]+(this.R[o+l]-this.R[a+l])*r;return e}point(t,e,i,s){let r=this.frame(t);return i+=this.floor(t,e),s.set(r.p[0]+r.r[0]*e+r.u[0]*i,r.p[1]+r.r[1]*e+r.u[1]*i,r.p[2]+r.r[2]*e+r.u[2]*i),s}};Po();is();is();var uh={S:2.1,P:{J:[15,-70],H:[110,-40],L2:[260,12],WW:[423,55],WR:[634,79],L5:[850,160],B:[1070,264],W1:[-45,-160],CL:[-104,-278],W3:[-240,-390],SA:[-437,-452],G1:[-75,90],A:[-167,250],C:[-225,400],ST:[-350,500],SW:[-550,606],R1:[-820,850],SAL:[-1080,1060],P1:[-490,370],P2:[-575,150],P3:[-600,-100],P4:[-545,-330],E1:[-90,520],E2:[120,640],E3:[380,800],E4:[600,850],M1:[790,700],M2:[950,480],AB1:[60,-400],AB2:[260,-350],AB3:[420,-170],N1:[-750,-530],N2:[-1080,-560],N3:[-1300,-350],N4:[-1250,-50],N5:[-950,60],K1:[-1270,880],K2:[-1270,450],K3:[-1020,120]},streets:[["Guildford Street","J G1 A C ST SW R1 SAL"],["London Street and Bridge Road","J H L2 WW WR L5 B"],["Windsor Street","J W1 CL W3 SA"],["Pyrcroft Road","ST P1 P2 P3 P4 SA"],["Eastworth Road","C E1 E2 E3 E4"],["Fordwater","E4 M1 M2 B"],["Abbey Green","CL AB1 AB2 AB3 WW"],["St Ann\u2019s Hill","SA N1 N2 N3 N4 N5 P3"],["Hardwick Lane","SAL K1 K2 K3 P3"]],routes:{strip:{laps:3,points:[{x:-152,z:-452,y:-3,w:13},{x:-95,z:-336,y:-2,w:13},{x:-27,z:-227,y:-1,w:13},{x:-8,z:-103,y:0,w:13},{x:-60,z:15,y:-1,w:13},{x:-123,z:127,y:-2,w:13},{x:-186,z:239,y:-3,w:13},{x:-250,z:350,y:-4,w:13},{x:-314,z:462,y:-4,w:13},{x:-371,z:577,y:-4,w:13},{x:-417,z:697,y:-5,w:13,cut:1,cel:5},{x:-464,z:817,y:-7,w:13},{x:-555,z:906,y:-10,w:13},{x:-665,z:972,y:-10,w:13},{x:-790,z:970,y:-6,w:13},{x:-897,z:900,y:-3,w:13},{x:-991,z:812,y:-1,w:13},{x:-1057,z:705,y:-1,w:13},{x:-1103,z:585,y:0,w:13},{x:-1150,z:465,y:1,w:13},{x:-1196,z:345,y:2,w:13},{x:-1217,z:219,y:4,w:13},{x:-1230,z:91,y:6,w:13},{x:-1243,z:-37,y:9,w:13},{x:-1256,z:-165,y:11,w:13},{x:-1240,z:-292,y:12,w:13},{x:-1211,z:-417,y:11,w:13},{x:-1181,z:-542,y:10,w:13,cut:1,cel:-3},{x:-1150,z:-667,y:9,w:13},{x:-1076,z:-770,y:7,w:13},{x:-988,z:-863,y:6,w:13},{x:-873,z:-917,y:4,w:13},{x:-747,z:-895,y:3,w:13},{x:-624,z:-857,y:1,w:13},{x:-502,z:-817,y:0,w:13},{x:-403,z:-736,y:-1,w:13},{x:-303,z:-654,y:-2,w:13},{x:-210,z:-567,y:-3,w:13}]},abbey:{laps:3,points:[{x:518,z:15,y:8,w:13},{x:644,z:50,y:9,w:13},{x:772,z:42,y:9,w:13},{x:865,z:-45,y:8,w:13},{x:884,z:-173,y:7,w:13},{x:881,z:-303,y:6,w:13},{x:827,z:-419,y:4,w:13},{x:740,z:-517,y:2,w:13},{x:653,z:-614,y:-2,w:13},{x:566,z:-711,y:-6,w:13},{x:446,z:-760,y:-9,w:13},{x:320,z:-792,y:-9,w:13,cut:1,cel:5},{x:192,z:-820,y:-7,w:13},{x:68,z:-794,y:-5,w:13},{x:-38,z:-718,y:-3,w:13},{x:-130,z:-626,y:-2,w:13},{x:-158,z:-502,y:-3,w:13},{x:-116,z:-379,y:-2,w:13},{x:-49,z:-268,y:-1,w:13},{x:28,z:-163,y:0,w:13},{x:147,z:-111,y:2,w:13},{x:271,z:-70,y:5,w:13},{x:394,z:-27,y:7,w:13}]},hill:{laps:2,points:[{x:-1483,z:-1090,y:17,w:14},{x:-1609,z:-1116,y:20,w:14},{x:-1738,z:-1128,y:24,w:14},{x:-1867,z:-1140,y:28,w:14},{x:-1996,z:-1151,y:32,w:14},{x:-2125,z:-1163,y:35,w:14},{x:-2254,z:-1161,y:38,w:14},{x:-2359,z:-1089,y:46,w:14},{x:-2453,z:-999,y:53,w:14},{x:-2547,z:-910,y:59,w:14},{x:-2640,z:-820,y:62,w:14},{x:-2709,z:-713,y:63,w:14},{x:-2705,z:-584,y:67,w:14},{x:-2684,z:-457,y:70,w:14},{x:-2662,z:-329,y:70,w:14,cut:1,cel:5},{x:-2638,z:-202,y:67,w:14},{x:-2569,z:-96,y:65,w:14},{x:-2452,z:-41,y:66,w:14},{x:-2330,z:3,y:65,w:14},{x:-2209,z:48,y:61,w:14,tun:1},{x:-2087,z:92,y:55,w:14,tun:1},{x:-1961,z:106,y:49,w:14},{x:-1841,z:56,y:45,w:14},{x:-1724,z:2,y:40,w:14},{x:-1606,z:-52,y:33,w:14},{x:-1488,z:-106,y:26,w:14},{x:-1371,z:-160,y:18,w:14},{x:-1268,z:-236,y:13,w:14},{x:-1225,z:-357,y:11,w:14},{x:-1195,z:-483,y:11,w:14},{x:-1165,z:-609,y:10,w:14},{x:-1116,z:-727,y:8,w:14},{x:-1074,z:-847,y:7,w:14},{x:-1120,z:-964,y:9,w:14},{x:-1232,z:-1027,y:11,w:14},{x:-1357,z:-1059,y:14,w:14}]},bridge:{laps:2,points:[{x:977,z:126,y:7,w:14},{x:1105,z:140,y:5,w:14},{x:1233,z:155,y:3,w:14},{x:1360,z:177,y:0,w:14},{x:1481,z:222,y:-2,w:14},{x:1602,z:267,y:-4,w:14},{x:1723,z:313,y:-5,w:14},{x:1841,z:363,y:-6,w:14},{x:1958,z:418,y:-4,w:14,cut:1,cel:5},{x:2075,z:473,y:1,w:14},{x:2155,z:572,y:7,w:14},{x:2161,z:699,y:6,w:14},{x:2103,z:814,y:2,w:14},{x:2040,z:927,y:2,w:14},{x:1974,z:1037,y:3,w:14},{x:1898,z:1142,y:4,w:14},{x:1822,z:1246,y:5,w:14},{x:1746,z:1350,y:5,w:14},{x:1670,z:1455,y:5,w:14},{x:1573,z:1538,y:4,w:14},{x:1471,z:1618,y:2,w:14},{x:1370,z:1698,y:0,w:14},{x:1260,z:1764,y:-3,w:14},{x:1132,z:1756,y:-5,w:14},{x:1006,z:1727,y:-7,w:14},{x:880,z:1699,y:-8,w:14},{x:760,z:1657,y:-9,w:14},{x:650,z:1589,y:-9,w:14},{x:540,z:1521,y:-8,w:14},{x:430,z:1454,y:-7,w:14},{x:320,z:1386,y:-5,w:14},{x:209,z:1320,y:-3,w:14},{x:97,z:1256,y:-1,w:14},{x:-15,z:1192,y:0,w:14},{x:-127,z:1128,y:1,w:14},{x:-232,z:1054,y:0,w:14},{x:-328,z:968,y:-2,w:14,cut:1,cel:-3},{x:-412,z:871,y:-6,w:14},{x:-428,z:746,y:-6,w:14},{x:-389,z:623,y:-4,w:14},{x:-339,z:504,y:-4,w:14},{x:-274,z:392,y:-4,w:14},{x:-210,z:280,y:-4,w:14},{x:-146,z:168,y:-3,w:14},{x:-83,z:56,y:-2,w:14},{x:-8,z:-49,y:0,w:14},{x:106,z:-102,y:2,w:14},{x:233,z:-83,y:4,w:14},{x:355,z:-41,y:6,w:14},{x:477,z:1,y:8,w:14},{x:600,z:39,y:9,w:14},{x:725,z:72,y:9,w:14},{x:850,z:105,y:8,w:14}]},curfew:{laps:2,points:[{x:-1676,z:1743,y:-5,w:14},{x:-1786,z:1837,y:-7,w:14},{x:-1899,z:1928,y:-8,w:14},{x:-2012,z:2019,y:-8,w:14,cut:1,cel:5},{x:-2125,z:2110,y:-7,w:14},{x:-2260,z:2158,y:-6,w:14},{x:-2393,z:2107,y:-5,w:14},{x:-2499,z:2008,y:-4,w:14},{x:-2603,z:1907,y:-3,w:14},{x:-2665,z:1781,y:-2,w:14},{x:-2667,z:1636,y:-2,w:14},{x:-2667,z:1491,y:-1,w:14},{x:-2667,z:1346,y:-1,w:14},{x:-2667,z:1201,y:1,w:14},{x:-2667,z:1056,y:3,w:14},{x:-2643,z:915,y:5,w:14},{x:-2556,z:799,y:9,w:14},{x:-2469,z:683,y:15,w:14},{x:-2381,z:568,y:22,w:14},{x:-2294,z:452,y:30,w:14},{x:-2206,z:337,y:39,w:14},{x:-2107,z:234,y:45,w:14},{x:-1979,z:167,y:46,w:14},{x:-1851,z:99,y:43,w:14},{x:-1722,z:32,y:38,w:14},{x:-1594,z:-35,y:32,w:14},{x:-1465,z:-102,y:24,w:14},{x:-1337,z:-171,y:16,w:14},{x:-1246,z:-278,y:12,w:14},{x:-1210,z:-418,y:11,w:14},{x:-1176,z:-559,y:10,w:14,cut:1,cel:-3},{x:-1137,z:-698,y:9,w:14},{x:-1043,z:-808,y:6,w:14},{x:-933,z:-901,y:5,w:14},{x:-791,z:-907,y:3,w:14},{x:-652,z:-866,y:2,w:14},{x:-514,z:-822,y:0,w:14},{x:-400,z:-733,y:-1,w:14},{x:-288,z:-641,y:-2,w:14},{x:-194,z:-534,y:-3,w:14},{x:-129,z:-405,y:-3,w:14},{x:-57,z:-279,y:-2,w:14},{x:-4,z:-146,y:0,w:14},{x:-46,z:-9,y:-1,w:14},{x:-117,z:117,y:-2,w:14},{x:-189,z:243,y:-3,w:14},{x:-261,z:369,y:-4,w:14},{x:-333,z:495,y:-4,w:14},{x:-390,z:628,y:-4,w:14},{x:-443,z:763,y:-6,w:14},{x:-522,z:880,y:-9,w:14},{x:-636,z:970,y:-10,w:14},{x:-751,z:1058,y:-5,w:14},{x:-879,z:1126,y:1,w:14},{x:-1007,z:1194,y:3,w:14},{x:-1135,z:1262,y:3,w:14},{x:-1246,z:1355,y:2,w:14},{x:-1353,z:1452,y:1,w:14},{x:-1461,z:1549,y:-1,w:14},{x:-1568,z:1646,y:-3,w:14}]}}};var Lo=Y,I_=n=>new Bt(n),{S:ga,P:xa}=uh,g0=(n,t,e)=>Math.hypot(n/ga-xa[e][0],t/ga-xa[e][1]),dh=class{constructor(){this.p=[],this.n=[],this.c=[],this.g=[]}add(t,e,i=0,s=0,r=0,a=0,o=0,l=0,c=0){let h=t.index?t.toNonIndexed():t;h.applyMatrix4(new Qt().compose(new Lo(s,r,a),new hn().setFromEuler(new yn(o,l,c)),new Lo(1,1,1)));let u=I_(e),f=h.attributes.position.array,d=h.attributes.normal.array;for(let m=0;m<f.length;m++)this.p.push(f[m]),this.n.push(d[m]);for(let m=0;m<f.length/3;m++)this.c.push(u.r,u.g,u.b),this.g.push(i);return this}box(t,e,i,s,r,a,o,l=0,c=0,h=0,u=0){return this.add(new Fi(t,e,i),o,l,s,r,a,u,c,h)}cyl(t,e,i,s,r,a,o,l=0,c=10,h=0,u=0,f=!1){return this.add(new Hs(t,e,i,c,1,f),o,l,s,r,a,h,0,u)}ball(t,e,i,s,r,a=0,o=1,l=10,c=Math.PI){let h=new Vs(t,l,Math.max(5,l*.6|0),0,6.2832,0,c);return h.scale(1,o,1),h.computeVertexNormals(),this.add(h,r,a,e,i,s)}hoop(t,e,i,s,r,a,o=0,l=Math.PI,c=0,h=14){return this.add(new gr(t,e,6,h,l),a,o,i,s,r,0,c,0)}geo(){let t=new ve;return t.setAttribute("position",new Xt(this.p,3)),t.setAttribute("normal",new Xt(this.n,3)),t.setAttribute("color",new Xt(this.c,3)),t.setAttribute("glow",new Xt(this.g,1)),t}},rs="#a8664a",Mi="#c99a78",Tn="#4a322b",wi="#8a4327",ke="#6f6258",ss="#d6bd9c",Tr="#56e8b4",Er="#ffb54a",Io="#ff5f8f",fh="#7d8f86",L_=[n=>n.box(15,11,10,0,4,0,rs,-1).box(16,1,11,-.4,9.7,0,Tn,0,0,.03).box(6,4,9,4,11.6,-.4,Mi,-1,0,-.06).box(5,.3,3,-3,4.6,6,wi,0,0,.12,.25).box(2,3.4,.3,-3,1.6,5.1,Er,.7).cyl(.25,.25,9,7.8,5,4,ke).box(2.4,1.6,1.8,5,6.4,5.5,ke).cyl(.1,.1,6,-5,13,0,ke,0,5,0,.3),n=>n.box(10,21,9,0,8,0,Mi,-1,0,.055).box(7,6,7,1.8,20.5,-.6,rs,-1,.1,.11).box(3,4,4,-3.6,19.6,1,Tn,0,.4,.3).box(11,.7,10,.2,10.6,0,Tn,0,0,.055).cyl(.3,.3,17,-5.6,7,4.4,ke,0,6,0,.05).box(2.6,1.5,1.6,2.6,13,5.2,ke).box(.6,9,.4,-3.4,9.4,4.9,Tr,.9,0,.055),n=>n.ball(8.4,0,0,0,ss,0,.92,16,1.75).hoop(8.5,.4,0,0,0,wi,0,3.1416,0).hoop(8.5,.4,0,0,0,wi,0,2.3,1.5708).cyl(2.4,2.6,5,0,2,7.4,rs,0,10,1.5708).cyl(1.7,1.7,.4,0,2,10,Tr,.6,10,1.5708).ball(1.1,5.6,4.6,3.6,Er,.8,1,8).ball(1.1,-5.6,4.6,3.6,Tn,0,1,8).cyl(.7,.9,5,-2.5,8.6,-2,ke,0,8,0,.18),n=>n.cyl(2.3,4.6,20,0,8,0,Mi,-1,12,0,.05).cyl(9,7.4,2.6,-.6,18.6,0,rs,0,16,0,.14).cyl(9.2,9.2,.35,-.6,17.1,0,Tr,.55,16,0,.14,!0).ball(5.4,-1.1,19.6,0,wi,0,.6,12,1.6).cyl(.12,.12,9,-1.4,26,0,ke,0,5,0,.2).box(4,.4,3,4.4,9,3,ke,0,.6,.2),n=>{for(let[t,e]of[[3,3],[-3,3],[3,-3],[-3,-3]])n.cyl(.28,.34,13,t,5,e,ke,0,6);return n.cyl(5,5,7,0,14.6,0,wi,0,14,0,.07).cyl(.4,5.3,3,-.3,19.4,0,Tn,0,14,0,.07).box(8,.3,.3,0,6,3,ke,0,0,.6).box(8,.3,.3,0,6,3,ke,0,0,-.6).cyl(.35,.35,13,1.4,5,0,fh,0,6)},n=>n.box(13,6,9,-1,1.6,0,rs,-1,0,.02).box(3,12,8.6,-6.4,4.6,0,Mi,-1,0,.1).box(9,.8,9,2.6,5,.6,Tn,0,.2,-.42).box(1,11,1,6,3.6,3.4,ke,0,0,-.14).box(1,7,1,6.4,2.6,-3.4,ke,0,0,.3).box(.5,.5,12,5.4,8.4,0,ke,0,.1,.1).ball(3.4,4,-.6,5.4,wi,0,.5,8),n=>n.box(17,7.6,9,0,2.6,0,Mi,0).box(15,3.2,.4,0,1.6,4.6,Tn,0).box(3.4,2.6,.3,-4.6,1.6,4.85,Er,.6).box(3.4,2.6,.3,4.4,1.6,4.85,Tr,.35).box(16,.35,4,0,4.6,6,wi,0,0,.05,.22).box(11,1.9,.6,-.6,7.6,4.6,Tn,0,0,-.08).box(1.1,1.2,.3,-4.6,7.9,5,Io,1).box(.4,1.2,.3,-2.9,7.75,5,Io,1).box(1.4,.4,.3,-1.2,7.6,5,Io,1).ball(.6,1,7.45,5,Io,.2,1,7).box(.4,1.3,.3,2.6,7.3,5,Io,1,0,.5).box(10,4,8,2,8,-.8,rs,-1,0,-.03),n=>n.ball(6,0,2,0,rs,0,.9,10).ball(4.6,.8,8,.4,Mi,0,1,10).ball(3.4,.2,13.4,0,rs,0,1.1,9).cyl(.3,2.2,9,.6,19,0,Mi,0,8,0,-.1).ball(1.3,2,8.4,4.2,Tr,.7,1.4,7).ball(1,-2.2,3,5.3,Er,.8,1.5,7).ball(.8,.6,13.6,3.2,Tn,0,1.4,7).box(4,.4,2,-4.6,6,2,ke,0,.5,.2)],D_={lamp:n=>n.cyl(.14,.24,9,0,3.6,0,ke,0,6,0,.09).cyl(.1,.12,3,-.4,8.5,1.2,ke,0,5,1.2).ball(.62,-.4,8.7,2.7,Er,1.3,.8,8),dead:n=>n.cyl(.14,.24,8,0,3,0,ke,0,6,0,.35).ball(.55,-2.6,6.9,0,Tn,0,.8,7),pole:n=>n.cyl(.2,.26,13,0,5,0,Tn,0,6,0,-.06).box(5,.25,.25,.6,10.6,0,Tn,0,0,-.06).box(.3,.7,.3,2.4,11,0,fh).box(.3,.7,.3,-1.2,11.2,0,fh),heap:n=>n.box(3,1.8,2,0,.4,0,wi,0,.5,.2).box(2,1.6,2.4,1.8,.2,.8,ke,0,1.1,.5).cyl(.9,.9,1,-1.7,.4,1,Tn,0,9,1.3).box(4,.2,1.2,.4,1.7,.3,ke,0,.8,.35).ball(1.2,-1.4,0,-.8,rs,0,.7,7),hulk:n=>n.cyl(1.9,2.5,12,0,1.2,0,wi,0,10,1.5708,.16).cyl(.2,1.9,4,.2,1.4,7.8,ke,0,10,1.5708,.16).box(9,.35,4,.4,1.8,-2.6,ke,0,.12,.34).box(.3,3.6,3,.2,4,-4.4,wi,0,0,.25).cyl(2,2,.4,0,1.1,-6.2,Tn,0,10,1.5708),arch:n=>(n.box(3,17,3.4,-9,6,0,ss).box(3,13,3.4,9,4,0,ss,0,0,.04).hoop(9,1.2,0,13,0,ss,0,2.05).box(3,3,3,9.4,11.8,.3,Mi,0,.4,.3),n.box(2.4,6,3,-9.6,16,0,Mi,0,0,.12).box(4,2.6,3.4,4,0,3.4,ss,0,.6,.2)),temple:n=>n.box(13,40,13,0,15,0,ss,-1,0,.02).box(14.4,1.4,14.4,0,27,0,Mi,0,0,.02).box(3.4,7,14,-5,38.5,0,ss).box(3.4,5,14,4.8,37.6,0,ss).cyl(1.6,3.2,4.2,0,38.6,0,Er,.55,12).box(14,1,1,0,41.6,0,ke).box(16,13,26,0,3,-18,rs,-1).box(12,1,27,-4,13,-18,Tn,0,0,.6).box(12,1,14,5,12.4,-24,Tn,0,0,-.6).cyl(2.6,2.6,.4,0,21,6.7,Tr,.8,14,1.5708).box(4,7,.4,0,1.6,6.7,Tn),train:n=>n.box(24,5,5,0,2.6,0,fh,-1,0,.03).box(23,.9,4.4,0,5.4,0,wi,0,0,.03).box(20,5,5,23,1.6,-3,wi,-1,-.28,-.09).box(50,.3,.4,8,-.2,2,ke).box(50,.3,.4,8,-.2,-1.6,ke),span:n=>{for(let t of[-1,1]){n.box(3.4,15,9,t*21,3,0,ss).box(4.6,1.2,10,t*21,11,0,Mi).cyl(.9,1.1,6,t*21,14,0,ke,0,8).ball(1.4,t*21,17.6,0,Er,1,1,9);for(let e=-4;e<5;e++)(e+9)%4&&n.box(1.4,3.4,5,t*18.6,1.4,e*8,ss,0,0,e*.02);n.box(1,.7,70,t*18.6,3.5,0,Mi)}return n}},N_=()=>new dh().cyl(.26,.42,1.25,0,.75,0,"#ffffff",0,7).ball(.52,0,1.85,0,"#ffffff",0,1.25,9).ball(.17,.2,1.92,.42,"#0b0b0d",0,1.6,6).ball(.17,-.2,1.92,.42,"#0b0b0d",0,1.6,6).cyl(.07,.09,1.1,.5,1.05,.1,"#ffffff",0,5,.2,.5).cyl(.07,.09,1.1,-.5,1.45,.1,"#ffffff",0,5,-.4,-2.5).cyl(.1,.1,.5,.18,.1,0,"#ffffff",0,5).cyl(.1,.1,.5,-.18,.1,0,"#ffffff",0,5).cyl(.03,.03,.6,.14,2.6,0,"#ffffff",0,4,0,-.3).ball(.09,.24,2.92,0,Tr,1.2,1,5),m0=(n,t)=>new ye({uniforms:{sd:n.sd,sc:n.sc,skyA:n.skyA,gndA:n.gndA,fogC:n.fogC,sunF:n.sunF,fogD:n.fogD,time:n.time,rc:n.rc},vertexShader:`attribute vec3 color;attribute float glow;uniform vec3 sd,sc,skyA,gndA,fogC,sunF;uniform float fogD,time;varying vec3 K,O,Lt,Fg,Nn;varying float G,F,H;
   float h1(vec3 p){return fract(sin(dot(floor(p.xz),vec2(12.99,78.23)))*43758.5);}
   void main(){O=position;Nn=normal;G=glow;vec3 T=instanceMatrix[3].xyz;H=h1(T);K=color;vec3 p=position;
   ${t?"float a=time*(2.+3.*H)+H*40.;p.y+=max(0.,sin(a))*.34*step(.35,H);p.x+=sin(a*.5)*.12*p.y;vec3 sk=H<.4?vec3(.36,.62,.3):H<.7?vec3(.52,.36,.6):vec3(.72,.55,.25);if(color.r>.9&&color.b>.9)K=sk;":"K*=.72+.5*fract(H*7.);"}
   vec4 q=instanceMatrix*vec4(p,1.);vec3 n=normalize(mat3(instanceMatrix)*normal);Lt=sc*max(dot(n,sd),0.)*.24+mix(gndA,skyA,n.y*.5+.5)*.85+gndA*max(-dot(n,sd),0.)*.25;
   vec3 d=q.xyz-cameraPosition;float r=length(d);d/=r;F=1.-exp(-r*fogD*mix(.55,1.,exp(-max(q.y-cameraPosition.y,0.)*.006)));Fg=fogC+sunF*pow(max(dot(d,sd),0.),5.)*.55;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`precision highp float;uniform float time;uniform sampler2D rc;varying vec3 K,O,Lt,Fg,Nn;varying float G,F,H;
   float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
   void main(){vec3 a=K,e=vec3(0.);vec3 m=abs(Nn);vec2 w=m.x>m.z?O.zy:O.xy;if(m.y>.8)w=O.xz;
   ${t?"":`float g=texture2D(rc,w/11.+H*3.).g,g2=texture2D(rc,vec2(w.x/5.,w.y/40.)+H).g;a*=.5+1.15*g;a*=.72+.7*g2;
   if(G<-.5&&m.y<.5){vec2 c=w/vec2(2.7,3.3)+vec2(H*9.,.1),i=floor(c),f=fract(c);float q=h2(i+floor(H*50.)),in1=step(.2,f.x)*step(f.x,.78)*step(.24,f.y)*step(f.y,.8)*step(.22,q);
    float board=step(.72,q)*step(.5,fract(f.y*4.+f.x*.8));vec3 hole=vec3(.05,.035,.03);a=mix(a,mix(hole,a*.8,board),in1);float on=step(.3,q)*step(q,.36)+step(.5,q)*step(q,.53)*step(.25,fract(time*(.7+q*3.)+q*9.)*step(.4,h2(vec2(floor(time*9.),q)))+.2);e+=mix(vec3(1.,.6,.2),vec3(.2,1.,.65),step(.45,q))*on*in1*.75;}
   a=mix(a,vec3(.52,.24,.13)*(.6+g),smoothstep(3.2,-.5,O.y+g*2.)*.75);`}
   if(G>0.){float f=${t?"1.":"step(.16,H)*(H>.6?.55+.45*step(.3,h2(vec2(floor(time*11.),H*99.))):1.)"};e+=K*G*1.5*f;a*=.4;}
   gl_FragColor=vec4(mix(a*Lt+e,Fg,F),1.);}`});function x0(n,t,e,i){let s=new Qe,r=m0(t),a=m0(t,!0),o=n.length,l={p:[0,0,0],t:[0,0,0],u:[0,0,0],r:[0,0,0]},c=new Lo(0,1,0),h=Math.max(4,Math.round(o/520)),u={},f=4711,d=()=>(f=f*16807%2147483647)/2147483647,m=[];for(let P=0;P<o;P+=12)n.frame(P,l),m.push([l.p[0],l.p[2],n.scalar(n.w,P)+Math.max(...[0,1].map(L=>n.scalar(n.ext[L].gap,P)+n.scalar(n.ext[L].cw,P)))]);let v=(P,L,F)=>{for(let[k,B,N]of m)if((k-P)**2+(B-L)**2<(N+F)**2)return!1;return!0},g={},x=(P,L,F,k,B,N,q,z=0)=>{let j=P+":"+(P==="folk"?0:Math.floor(q/o*h)%h);(u[j]=u[j]||[]).push(new Qt().compose(new Lo(L,F,k),new hn().setFromEuler(new yn(z,B,z*.7,"YXZ")),new Lo(N,N*(P[0]==="h"&&P.length<3?.85+d()*.4:1),N)))},S=(P,L,F)=>{n.frame(P,l);let k=n.ext[L>0?1:0],B=n.scalar(n.w,P)+n.scalar(k.gap,P)+n.scalar(k.cw,P)+F,N=Math.hypot(l.r[0],l.r[2])||1;return{x:l.p[0]+l.r[0]/N*L*B,z:l.p[2]+l.r[2]/N*L*B,y:l.p[1],ry:Math.atan2(-l.r[0]*L,-l.r[2]*L)}},D=e.tubes,A=P=>D.some(L=>P>L.a-34&&P<L.b+34),M=(P,L,F)=>{let k=e.at(P,L);return k>-5e3?k:F},T=[],p=(P,L,F)=>{for(let[k,B,N]of T)if((k-P)**2+(B-L)**2<(N+F)**2)return!1;return!0},_=(P,L,F,k,B,N=150)=>{let[q,z]=[xa[L][0]*ga,xa[L][1]*ga],j=0,ut=1e9;for(let yt=0;yt<o;yt+=8){n.frame(yt,l);let Rt=Math.hypot(l.p[0]-q,l.p[2]-z);Rt<ut&&(ut=Rt,j=yt)}if(!(ut>N||A(j)))for(let[yt,Rt]of[[0,1],[0,-1],[40,1],[40,-1],[-40,1],[-40,-1],[80,1],[80,-1]]){let ot=S(j+yt,Rt,F+5);if(v(ot.x,ot.z,F)){x(P,ot.x,Math.min(M(ot.x,ot.z,ot.y),ot.y+6)+B,ot.z,ot.ry,k,n.wrap(j+yt)),T.push([ot.x,ot.z,F*1.25]);return}}};_("temple","J",15,1,-3),_("train","ST",20,1,-1,120);for(let P of["AB1","AB2","W1"])_("arch",P,12,1,-2,110);_("arch","AB2",12,1.15,-2,110);{let P=xa.B[0]*ga,L=xa.B[1]*ga;for(let F=0;F<o;F+=8)if(n.frame(F,l),Math.hypot(l.p[0]-P,l.p[2]-L)<90&&n.scalar(n.k,F)<.004&&!n.ext[0].cw[Math.floor(F/n.ds)]&&!n.ext[1].cw[Math.floor(F/n.ds)]){let k=Math.atan2(l.t[0],l.t[2]);x("span",l.p[0],l.p[1]-1,l.p[2],k,1,F);break}}(i?[[10,21]]:[[10,17],[31,25],[58,33]]).forEach(([P,L],F)=>{for(let k of[-1,1])for(let B=20+d()*10;B<o-10;B+=L*(.85+d()*.5)){if(A(B)||F===0&&(B<70||B>o-95))continue;let N=S(B,k,P+d()*4),q=Math.max(.16,1-Math.max(0,g0(N.x,N.z,"A")-330)/620);if(d()>(F?.75:.93)*(.35+.65*q))continue;let z=F?8:7;if(!v(N.x,N.z,z)||!p(N.x,N.z,z))continue;let j=d()>q,ut=j?[2,7,5,7,4][Math.floor(d()*5)]:Math.floor(d()*8),yt=(F?1:.88)*(.85+d()*.4);x("h"+ut,N.x,Math.min(M(N.x,N.z,N.y),N.y+(F?40:5))-1.4,N.z,N.ry+(d()-.5)*.35,yt,B,(d()-.5)*.07),T.push([N.x,N.z,7*yt])}});for(let P of[-1,1])for(let L=30+P*9;L<o-20;L+=i?60:30){if(A(L))continue;let F=S(L,P,1.7),k=d();if(v(F.x,F.z,.6)&&(x(k<.4?"lamp":k<.58?"dead":k<.8?"pole":"heap",F.x,F.y+.1,F.z,F.ry,1,L),d()<.12)){let B=S(L+12,P,4.6);v(B.x,B.z,3)&&x("hulk",B.x,B.y+.8,B.z,B.ry+1.2+d(),.8,L,.1)}}let b=i?60:240;for(let P=0;P<b;){let L=P<b*.3?(d()-.5)*220:d()*o,F=d()<.5?-1:1,k=1+Math.floor(d()*6);for(let B=0;B<k;B++,P++){let N=S(L+B*1.5+d(),F,1.5+d()*2.6);!A(n.wrap(L))&&v(N.x,N.z,.8)&&x("folk",N.x,N.y+.35+d()*.3,N.z,N.ry+(d()-.5)*.7,.9+d()*.5,L)}}let R=0;for(let P in u){let L=P.split(":")[0],F=g[L]||(g[L]=L==="folk"?N_().geo():(()=>{let B=new dh;return(/^h\d$/.test(L)?L_[+L[1]]:D_[L])(B),B.geo()})()),k=new Sn(F,L==="folk"?a:r,u[P].length);u[P].forEach((B,N)=>k.setMatrixAt(N,B)),R+=u[P].length,k.computeBoundingSphere(),L==="folk"&&(k.frustumCulled=!1),s.add(k)}return s.userData.count=R,s}var v0=(n,t)=>{let e=0,i=1e9;return[["A",0],["G1",0],["L2",1],["WW",1],["WR",1],["L5",1],["CL",2],["W3",2],["P1",3],["P2",3],["P3",3],["E2",5],["E3",5],["E4",5],["N1",6],["N2",6],["N3",6],["N4",6],["K1",6]].forEach(([s,r])=>{let a=g0(n,t,s);a<i&&(i=a,e=r)}),e};va();var tn=n=>new Bt(n),Hi=Y,_0={rust:{neb:["#2a1710","#5a2c18","#a8603a"],nebAmt:.2,day:1,zen:"#6f6f86",hor:"#f0c49c",sun:"#ffe0b8",sunDir:[.55,.92,-.42],sunPow:5,disc:1,sunFog:"#ffb070",tex:["cliff","sand"],wallTint:"#ffffff",wallK:1.7,gndTint:"#ffc9a4",gndK:2.5,fog:"#d2a384",fogD:.00135,skyAmb:"#a9a6bb",gndAmb:"#b06a44",ambK:1.25,wallH:74,terrace:1,rocks:760,dust:"#e2b08a",accent:"#ff5a1c",light:"#ffe2b8",struct:["#e8dccb","#ff5a1c","#3b302b"],eg:1,planet:{dir:[-.5,.42,-.78],r:.13,cols:["#d8b49a","#9a6a52","#6a4436","#f0dcc8"],band:0,warp:2,atm:"#f0c09a",haze:.55},moon:{dir:[.35,.6,-.7],r:.035,cols:["#cbb8a8","#8a7466","#5e4c42","#e8dccf"],band:0,warp:2,atm:"#e8c4a4",haze:.5}},town:{neb:["#1d1210","#4a2a22","#7a4a3a"],nebAmt:.2,day:.96,zen:"#7a5248",hor:"#d99a6a",sun:"#ffd9b0",sunDir:[-.62,.55,-.5],sunPow:4.6,disc:.8,sunFog:"#8fb4c8",tex:["cliff","sand"],wallTint:"#e8b49a",wallK:1.35,gndTint:"#e8a27c",gndK:1.9,sat:.9,fog:"#b97a55",fogD:.0019,skyAmb:"#a08c90",gndAmb:"#9a5236",ambK:1.2,wallH:13,rocks:330,dust:"#c98a66",accent:"#3fd9a4",light:"#ffc27a",struct:["#a88a72","#7a4a34","#3a2a24"],eg:.7,bloom:.9,town:1,ads:[["GUILDFORD STREET","Mind the craters"],["LONDON STREET","It is not in London"],["WINDSOR STREET","No royals since 666"],["PYRCROFT ROAD","Speed limit: yes"],["CEROTIS","Twinned with nowhere"],["EASTWORTH ROAD","Under repair forever"],["ST ANN\u2019S HILL","She is still up there"],["SHORT CUT","Locals only"]],planet:{dir:[.5,.5,-.7],r:.07,cols:["#a08c80","#6f5c52","#4a3c36","#c4b0a0"],band:0,warp:2.6,atm:"#c89878",haze:.5},moon:{dir:[-.2,.7,-.6],r:.03,cols:["#c4b4a8","#84746a","#5a4c46","#e0d4c8"],band:0,warp:2,atm:"#d8b498",haze:.45}},cinder:{neb:["#0c0506","#38110d","#8a2c10"],nebAmt:.6,day:.75,zen:"#1c0c0e",hor:"#9a4424",sun:"#ffb487",sunDir:[-.5,.8,-.45],sunPow:5.2,disc:1,sunFog:"#ff6a24",tex:["basalt","ash"],wallTint:"#d8c8c4",wallK:4.2,gndTint:"#b09c98",gndK:1.7,sat:.7,fog:"#5e2214",fogD:.0019,skyAmb:"#8c7078",gndAmb:"#b04a20",ambK:1.3,wallH:88,rocks:760,dust:"#7a5a52",lava:1,accent:"#ffb11f",light:"#ffc27a",struct:["#8a7f7c","#ffb11f","#241f20"],eg:.8,bloom:.85,planet:{dir:[-.35,.36,-.86],r:.3,cols:["#e0a070","#a8502c","#5a2418","#f8d8a8"],band:7,warp:.9,atm:"#ff8a4a",haze:.5},moon:{dir:[.6,.4,-.65],r:.06,cols:["#7a4a3c","#4a2a24","#2e1a16","#a87a64"],band:0,warp:2.4,atm:"#ff8a5a",haze:.35}},glass:{neb:["#050a1c","#1b2f6a","#7a6ac8"],nebAmt:.9,day:.42,zen:"#0e2350",hor:"#7fb4d8",sun:"#fff0e0",sunDir:[.5,.85,.5],sunPow:5,disc:1,sunFog:"#cfe4ff",tex:["icewall","snow"],wallTint:"#8fc4e8",wallK:1.05,gndTint:"#dcecfa",gndK:.95,sat:.12,fog:"#7da6c8",fogD:.00135,skyAmb:"#7fb0dc",gndAmb:"#7a9ab8",ambK:1.05,wallH:82,rocks:700,dust:"#e4f0fa",ice:1,accent:"#ff3d6e",light:"#e4f6ff",struct:["#e4ecf5","#ff3d6e","#2c3a5a"],eg:.9,bloom:.85,planet:{dir:[.28,.34,-.9],r:.33,cols:["#f4e4cc","#c8a88a","#8a7a9a","#fff6e8"],band:9,warp:.6,ring:1,ringCol:["#f0e2cf","#a08cb0"],atm:"#cfe0ff",tilt:-.55,haze:.5},moon:{dir:[-.7,.45,-.4],r:.07,cols:["#cfe0f0","#8aa4c0","#5a708c","#ffffff"],band:0,warp:2,atm:"#d8ecff",haze:.25}}},wf=`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n3(p);p=p*2.03+7.1;a*=.5;}return s;}`;function b0(n,t,e){let i=new Qe,s=new Hi(...t.sunDir).normalize(),r=new ye({side:_n,depthWrite:!1,uniforms:{a:{value:tn(t.neb[0])},b:{value:tn(t.neb[1])},c:{value:tn(t.neb[2])},amt:{value:t.nebAmt},sd:{value:s},sc:{value:tn(t.sun)},disc:{value:t.disc},zen:{value:tn(t.zen)},hor:{value:tn(t.hor)},fogC:{value:tn(t.fog)},sf:{value:tn(t.sunFog)},day:{value:t.day}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:wf+`varying vec3 d;uniform vec3 a,b,c,sd,sc;uniform vec3 zen,hor,fogC,sf;uniform float amt,disc,day;void main(){vec3 v=normalize(d);
      vec3 q=v*2.1+vec3(3.1,1.7,9.2);float w=fbm(q*1.3);float n=fbm(q+w*1.7);float m=fbm(q*2.4-w*2.+4.);
      float cloud=smoothstep(.36,.78,n);float dust=smoothstep(.42,.7,m);
      vec3 col=mix(a*.5,b,cloud*amt)+c*pow(cloud,2.2)*smoothstep(.35,.75,w)*amt*1.15;col*=1.-dust*.72;
      float s=max(dot(v,sd),0.);col+=sc*(pow(s,14.)*.22+pow(s,180.)*1.1*disc);
      vec3 g=v*210.;float st=h31(floor(g));vec3 f=fract(g)-.5;col+=step(.9972,st)*smoothstep(.32,.0,length(f))*(.35+fract(st*7919.)*1.4);
      float e=max(v.y,0.);float air=mix(day,1.,exp(-e*7.));vec3 sky=mix(hor,zen,pow(e,.5));float wisp=fbm(vec3(v.xz/(e+.22)*1.7,2.));sky*=.86+.34*wisp;sky=mix(fogC,sky,smoothstep(0.,.16,v.y));
      col=mix(col,sky,air);col+=sf*(pow(s,5.)*.32+pow(s,40.)*.5)*air+sc*(pow(s,300.)*2.+smoothstep(.9994,.9997,s)*22.)*disc;
      gl_FragColor=vec4(col+(h31(d*991.)-.5)*.004,1.);}`}),a=new Ee(new Fi(100,100,100),r),o=new Di;o.add(a);let l=p=>new br(p,{type:Wn,generateMipmaps:!0,minFilter:bi}),c=l(e>0?1024:512);new bs(.1,1e3,c).update(n,o);let u=2600,f=new Float32Array(u*3),d=new Float32Array(u),m=new Hi;for(let p=0;p<u;p++)m.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(9e3),m.toArray(f,p*3),d[p]=.7+Math.pow(Math.random(),7)*3.2;let v=new ve;v.setAttribute("position",new ue(f,3)),v.setAttribute("sz",new ue(d,1));let g=new zs(v,new ye({uniforms:{px:{value:1},dim:{value:Math.max(0,1-t.day*1.15)}},depthWrite:!1,transparent:!0,blending:Ys,vertexShader:"attribute float sz;uniform float px;varying float b,el;void main(){b=sz;el=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=(1.+sz)*px;}",fragmentShader:"varying float b,el;uniform float dim;void main(){float r=length(gl_PointCoord-.5)*2.;float k=smoothstep(1.,.1,r);gl_FragColor=vec4(vec3(1.,.97,.92)*k*b*.55*dim*smoothstep(.02,.35,el),1.);}"}));g.frustumCulled=!1,g.renderOrder=-10,i.add(g);let x=(p,_)=>{let y=new Qe,b=new Hi(...p.dir).normalize(),R=_*p.r;y.position.copy(b).multiplyScalar(_);let P=k_(n,p,e),L=new ye({depthWrite:!1,uniforms:{t:{value:P},sd:{value:s},sc:{value:tn(t.sun)},atm:{value:tn(p.atm)},star:{value:p.star||0},ring:{value:p.ring||0},rn:{value:new Hi(0,1,0)},R:{value:R},hz:{value:p.haze||0},zen:{value:tn(t.zen)},hor:{value:tn(t.hor)}},vertexShader:"varying vec2 u;varying vec3 n,w,o;void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;o=mat3(modelMatrix)*position;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec2 u;varying vec3 n,w,o;uniform sampler2D t;uniform vec3 sd,sc,atm,rn;uniform vec3 zen,hor;uniform float star,ring,R,hz;void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);
        vec3 c=texture2D(t,u).rgb;c*=c;float nv=max(dot(N,V),0.),l=dot(N,sd);
        if(star>.5){vec3 e=c*(.42+1.25*c*c)*(.35+.9*pow(nv+1e-4,.7));gl_FragColor=vec4(e+atm*pow(1.-nv,3.)*.8,1.);return;}
        float d=smoothstep(-.12,.75,l);
        if(ring>.5){float k=dot(sd,rn);float tt=-dot(o,rn)/k;vec3 h=o+sd*tt;float rr=length(h)/R;if(tt>0.)d*=1.-.7*smoothstep(1.3,1.4,rr)*smoothstep(2.35,2.25,rr);}
        vec3 col=c*sc*d*1.9+c*.012;col+=atm*pow(1.-nv,3.2)*smoothstep(-.25,.5,l)*1.1;float e=max(-V.y,0.);col=mix(col,mix(hor,zen,pow(e,.5)),clamp(hz+exp(-e*9.),0.,1.));gl_FragColor=vec4(col,1.);}`}),F=new Ee(new Vs(R,96,64),L);F.renderOrder=-8;let k=new Ee(new Vs(R*(p.star?1.28:1.06),64,40),new ye({side:_n,depthWrite:!1,transparent:!0,blending:Ys,uniforms:{sd:{value:s},atm:{value:tn(p.atm)},star:{value:p.star||0}},vertexShader:"varying vec3 n,w;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"varying vec3 n,w;uniform vec3 sd,atm;uniform float star;void main(){float k=max(dot(normalize(n),normalize(w-cameraPosition)),0.);float l=star>.5?1.:smoothstep(-.35,.6,dot(normalize(n),sd));gl_FragColor=vec4(atm*pow(k,star>.5?3.2:2.)*l*(star>.5?.9:1.7),1.);}"}));k.renderOrder=-9;let B=new Qe;if(B.rotation.set(.32,.4,p.tilt||.2),B.add(F,k),y.add(B),p.ring){let N=new ao(R*1.32,R*2.35,160,1);N.rotateX(-Math.PI/2);let q=new ye({side:Un,transparent:!0,depthWrite:!1,uniforms:{sd:{value:s},sc:{value:tn(t.sun)},a:{value:tn(p.ringCol[0])},b:{value:tn(p.ringCol[1])},R:{value:R}},vertexShader:"varying vec3 o;varying vec3 w;void main(){o=position;w=mat3(modelMatrix)*position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:wf+`varying vec3 o,w;uniform vec3 sd,sc,a,b;uniform float R;void main(){float r=length(o)/R;float x=(r-1.32)/1.03;
          float n=n3(vec3(r*26.,0.,1.))*.5+n3(vec3(r*83.,3.,1.))*.3+n3(vec3(r*210.,9.,1.))*.2;float al=smoothstep(0.,.05,x)*smoothstep(1.,.93,x)*smoothstep(.22,.62,n);al*=1.-.85*smoothstep(.015,.0,abs(x-.62));
          float tt=dot(w,sd);float sh=length(w-sd*tt)/R;float lit=tt<0.?smoothstep(.93,1.05,sh):1.;gl_FragColor=vec4(mix(b,a,n)*sc*lit*1.25,al*${p.haze?".55":".9"});}`}),z=new Ee(N,q);z.renderOrder=-7,B.add(z),B.updateMatrixWorld(!0),L.uniforms.rn.value.set(0,1,0).transformDirection(B.matrixWorld)}return y.userData.spin=F,y};i.add(x(t.planet,8e3),x(t.moon,8600));let S=new Di;S.background=c.texture,S.add(i);let D=l(256);new bs(1,2e4,D).update(n,S),S.remove(i);let M=new fa(n),T=M.fromCubemap(D.texture);return M.dispose(),r.dispose(),a.geometry.dispose(),T.texture.userData.k=t.day>.9?.55:1.3,{group:i,stars:g,background:c.texture,cube:D.texture,env:T.texture,sunDir:s,dispose(){c.dispose(),D.dispose(),T.dispose(),No(i)}}}function k_(n,t,e){let i=e>0?2048:1024,s=new Je(i,i/2,{generateMipmaps:!0,minFilter:bi,depthBuffer:!1});s.texture.wrapS=ks,s.texture.anisotropy=4;let r=new ye({depthTest:!1,uniforms:{c:{value:t.cols.map(tn)},band:{value:t.band},warp:{value:t.warp}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:wf+`varying vec2 u;uniform vec3 c[4];uniform float band,warp;void main(){float th=u.x*6.28318,ph=(u.y-.5)*3.14159;
      vec3 v=vec3(cos(ph)*cos(th),sin(ph),cos(ph)*sin(th));vec3 s=band>.5?v*vec3(1.6,7.,1.6):v*2.6;float w=fbm(s+4.);float w2=fbm(s*2.+w*2.*warp+9.);
      float k=band>.5?.5+.5*sin(v.y*band*3.1+(w-.5)*4.*warp+(w2-.5)*2.*warp):smoothstep(.25,.75,w2+(w-.5)*.6);
      vec3 col=mix(c[1],c[0],k);col=mix(col,c[2],smoothstep(.52,.72,fbm(s*1.7+w2*warp+20.))*.8);col=mix(col,c[3],smoothstep(.6,.78,w2)*.7);
      col*=.8+.4*fbm(v*22.+w*3.);gl_FragColor=vec4(sqrt(col),1.);}`}),a=new Di;return a.add(new Ee(new yi(2,2),r)),n.setRenderTarget(s),n.render(a,new _s),n.setRenderTarget(null),r.dispose(),s.texture}function No(n){n.traverse(t=>{t.geometry&&t.geometry.dispose();for(let e of[].concat(t.material||[])){for(let i in e)e[i]&&e[i].isTexture&&!e[i].isCubeTexture&&i!=="envMap"&&e[i].dispose();e.dispose()}t.isInstancedMesh&&t.dispose()})}var Ar=class{constructor(){this.p=[],this.n=[],this.c=[],this.g=[]}add(t,e,i,s=0){let r=t.index?t.toNonIndexed():t.clone();e&&r.applyMatrix4(e);let a=tn(i),o=r.attributes.position.array,l=r.attributes.normal.array;for(let c=0;c<o.length;c++)this.p.push(o[c]),this.n.push(l[c]);for(let c=0;c<o.length/3;c++)this.c.push(a.r,a.g,a.b),this.g.push(s);return t.dispose(),r.dispose(),this}box(t,e,i,s,r,a,o,l,c=0,h=0,u=0){return this.add(new Fi(t,e,i),new Qt().compose(new Hi(s,r,a),new hn().setFromEuler(new yn(u,c,h)),new Hi(1,1,1)),o,l)}geo(){let t=new ve;return t.setAttribute("position",new Xt(this.p,3)),t.setAttribute("normal",new Xt(this.n,3)),t.setAttribute("color",new Xt(this.c,3)),t.setAttribute("glow",new Xt(this.g,1)),t}};function O_(n){return new ye({uniforms:{env:n.env,sd:n.sd,sc:n.sc,lit:n.lit,time:n.time,fogC:n.fogC,sunF:n.sunF,fogD:n.fogD},vertexShader:`attribute vec3 color;attribute float glow;varying vec3 K,N,O,P;varying float G;void main(){K=color;G=glow;O=position;mat4 m=modelMatrix;
      #ifdef USE_INSTANCING
      m=m*instanceMatrix;
      #endif
      vec4 q=m*vec4(position,1.);P=q.xyz;N=normalize(mat3(m)*normal);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`precision highp float;varying vec3 K,N,O,P;varying float G;uniform samplerCube env;uniform vec3 sd,sc,lit,fogC,sunF;uniform float time,fogD;
      float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      void main(){vec3 n=normalize(N),V=normalize(cameraPosition-P);vec3 c=K;vec3 em=vec3(0.);
        if(G>.01)em=K*G*2.4;else if(G<-.5){vec2 q=vec2(O.x+O.z*1.0,O.y)*vec2(.16,.22)*(-G);vec2 i=floor(q),f=fract(q);float fw=max(fwidth(q.x),fwidth(q.y));float far=smoothstep(.25,.8,fw);
          float win=step(.18,f.x)*step(f.x,.82)*step(.3,f.y)*step(f.y,.7);float on=step(.62,h2(i));em=lit*mix(win*on,.1,far)*1.5;c*=mix(1.-win*.6,.8,far);}
        float F=.04+.5*pow(1.-max(dot(n,V),0.),5.);
        vec3 o=c*(sc*max(dot(n,sd),0.)*.3183+textureLod(env,n,6.).rgb*1.4+lit*.02)+textureLod(env,reflect(-V,n),3.).rgb*F+em;vec3 d=P-cameraPosition;float r=length(d);d/=r;float sn=max(dot(d,sd),0.);o=mix(o,fogC+sunF*pow(sn,5.)*.55,1.-exp(-r*fogD));gl_FragColor=vec4(o,1.);}`})}function Do(n,t,e,i,s=1,r=new Qt){let a=n.frame(t),o=new Hi;n.point(t,e,i,o);let l=new Hi(...a.r).normalize(),c=new Hi(...a.u).normalize(),h=new Hi(...a.t).normalize();return r.makeBasis(l.multiplyScalar(s),c.multiplyScalar(s),h.multiplyScalar(-s)),r.setPosition(o)}function M0(n,t,e,i,s){let r=new Qe,a=O_(i),[o,l,c]=t.struct,h=n.length,u=n.w[0],f=(y,b)=>{let R=new Sn(y,a,b.length);b.forEach((P,L)=>R.setMatrixAt(L,P)),R.frustumCulled=!1,r.add(R)},d=new Ar;d.box(.5,1.5,.5,0,.5,0,c).box(.36,.22,.36,0,1.35,0,t.accent,1.1).box(.8,.3,.8,0,0,0,o);let m=[];for(let y=6;y<h;y+=26){let b=new Set,R=n.scalar(n.w,y);for(let P of[0,-R-60,R+60])for(let L of n.bounds(y,P)){let F=Math.round(L);b.has(F)||(b.add(F),m.push(Do(n,y,L+(L>0?.3:-.3),0)))}}f(d.geo(),m);let v=new Ar;for(let y of[1,-1])v.box(.25,5,.25,y*2.4,2,.2,c);v.box(6.2,2.6,.3,0,3.6,0,"#0c0b0c");for(let y of[-1.6,.2])v.box(1.9,.5,.12,y+.6,4.15,.22,t.accent,1,0,-.75).box(1.9,.5,.12,y+.6,3.05,.22,t.accent,1,0,.75);let g=[];for(let y=60;y<h;y+=34){let b=n.scalar(n.k,y);if(Math.abs(b)<.0036||n.scalar(n.tun,y)>0)continue;let R=b>0?-1:1,P=Do(n,y,R*(n.scalar(n.w,y)+3),.6);b<0&&P.multiply(new Qt().makeRotationZ(Math.PI).setPosition(0,7.2,0)),g.push(P)}g.length&&f(v.geo(),g);let x=new Ar;x.box(3.2,.3,.9,0,0,0,c).box(2.8,.16,.6,0,-.2,0,t.light,1.5);let S=[];for(let[y,b]of s.lamps)S.push(Do(n,y,b.xc(y),b.H-1.1));S.length&&f(x.geo(),S);let D=new Ar,A=u+3;D.box(2.6,24,5,-A,7,0,o,-1.4).box(2.6,24,5,A,7,0,o,-1.4).box(A*2+8,5.4,4,0,17,0,l).box(A*2+12,1,6,0,20.3,0,c).box(A*2-3,.3,.6,0,14.1,0,t.light,1.2);for(let y of[1,-1]){D.box(26,1.4,2,y*(A+11),22,0,c,0,0,y*.42);for(let b=0;b<4;b++)D.box(1,1,60,y*(A+2),1+b*2.6,36,b%2?c:o).box(.3,.3,60,y*(A+1.4),1.7+b*2.6,36,b%2?t.accent:t.light,.8)}let M=new Ee(D.geo(),a);M.applyMatrix4(Do(n,0,0,0)),r.add(M);for(let y of n.splits){let b=y.gapA+95,R=n.ext[y.side],P=n.scalar(n.w,b),L=n.scalar(R.gap,b),F=n.scalar(R.cw,b),k=new Ar;for(let N of[1,-1])k.box(.6,10,.8,N*(F/2+.6),4,0,c).box(.25,8,.25,N*(F/2+.2),4.4,.4,t.accent,1.3);k.box(F+2.4,.5,.9,0,6.9,0,c);let B=new Ee(k.geo(),a);B.applyMatrix4(Do(n,b,y.sg*(P+L+F/2),0)),r.add(B),y.sign={s:b,x:y.sg*(P+L+F/2),w:F}}let T=new uo(tn(t.sun),t.sunPow*.55);T.position.copy(e.sunDir).multiplyScalar(100),r.add(T),r.add(new co(tn(t.skyAmb),tn(t.gndAmb),1.6));let p=11,_=()=>(p=p*16807%2147483647)/2147483647;return r.add(z_(n,t,_)),t.town&&r.add(x0(n,i,s,Ae)),{group:r,sunL:T}}var B_=[["TETHER","Hold on."],["Null-G Cola","It never settles"],["OORT FREIGHT","Worth the wait"],["Lagrange 5","Homes that stay put"],["PERIGEE LEAGUE","Season nine"],["Helio+","Drink the sun"],["HARD VACUUM","Suits since 2071"],["SHORT CUT","Mind the rocks"]];function z_(n,t,e){let i=document.createElement("canvas");i.width=1024,i.height=1024;let s=i.getContext("2d"),r=[[t.accent,"#0d0d10"],["#f4f0e6","#0d0d10"],["#0d0d10","#f4f0e6"],[t.struct[2],"#f4f0e6"]];(t.ads||B_).forEach(([S,D],A)=>{let M=A*128,[T,p]=r[A%4];s.fillStyle=T,s.fillRect(0,M,1024,128),s.fillStyle=p,s.font="900 86px Archivo",s.fontStretch="expanded",s.textBaseline="middle";let _=s.measureText(S).width,y=Math.min(1,640/_);if(s.save(),s.translate(110,M+68),s.scale(y,1),s.fillText(S,0,0),s.restore(),A%2)s.beginPath(),s.arc(56,M+64,34,0,7),s.fill(),s.fillStyle=T,s.beginPath(),s.arc(66,M+56,20,0,7),s.fill(),s.fillStyle=p;else for(let b=0;b<3;b++)s.fillRect(24+b*24,M+30+b*10,14,68-b*20);s.font="600 32px Archivo",s.fontStretch="normal",s.fillText(D,770,M+68,240)});let a=new Ui(i);a.colorSpace=cn,a.anisotropy=8;let o=[],l=[],c=[],h=new Hi,u=n.length,f=0,d=0,m=(S,D,A,M,T,p,_,y)=>{[[S,D,A],[p,M,A],[p,M,T],[S,D,T]].forEach(L=>{n.point(L[0],L[1],L[2],h),o.push(h.x,h.y,h.z)});let R=1-_/8,P=R-1/8;l.push(...y?[1,P,0,P,0,R,1,R]:[0,P,1,P,1,R,0,R]),c.push(f,f+1,f+2,f,f+2,f+3),f+=4},v=n.w[0];m(-2.3,-(v+4),14.7,v+4,19.3,-2.3,4,!1);for(let S of n.splits){let D=S.sign;m(D.s-.6,D.x-D.w/2-1,7.2,D.x+D.w/2+1,9.4,D.s-.6,7,!1)}for(let S=260;S<u-140;S+=330+e()*160){if(n.scalar(n.tun,S)||n.scalar(n.tun,S+40)||n.ext[0].cw[Math.floor(S/n.ds)]||n.ext[1].cw[Math.floor(S/n.ds)])continue;let D=n.scalar(n.w,S)+2.4,A=e()<.5?-1:1;m(S,A*D,3.4,A*(D+6),3.4+4.6,S+28,t.town?v0(n.frame(S).p[0],n.frame(S).p[2]):d%7,A<0),d++}let g=new ve;g.setAttribute("position",new Xt(o,3)),g.setAttribute("uv",new Xt(l,2)),g.setIndex(c);let x=new Ee(g,new Os({map:a,side:Un,color:new Bt(.7,.7,.7)}));return x.frustumCulled=!1,x}is();va();var Jn=Y,ya=n=>new Bt(n),ph=(n,t,e)=>n<t?t:n>e?e:n,as=(n,t,e)=>n+(t-n)*e,Qs=(n,t,e)=>(e=ph((e-n)/(t-n),0,1),e*e*(3-2*e)),Si=(n,t,e)=>{let i=n*374761393+t*668265263+e*2147483647|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967295};function oi(n,t,e){let i=Math.floor(n),s=Math.floor(t),r=Math.floor(e),a=n-i,o=t-s,l=e-r;a=a*a*(3-2*a),o=o*o*(3-2*o),l=l*l*(3-2*l);let c=(h,u,f)=>h+(u-h)*f;return c(c(c(Si(i,s,r),Si(i+1,s,r),a),c(Si(i,s+1,r),Si(i+1,s+1,r),a),o),c(c(Si(i,s,r+1),Si(i+1,s,r+1),a),c(Si(i,s+1,r+1),Si(i+1,s+1,r+1),a),o),l)}var tr=(n,t,e)=>oi(n,t,e)*.55+oi(n*2.1+5,t*2.1,e*2.1)*.29+oi(n*4.3,t*4.3+9,e*4.3)*.16,Uo=(n,t,e)=>{let i=1-Math.abs(oi(n,t,e)*2-1),s=1-Math.abs(oi(n*2.2+3,t*2.2,e*2.2)*2-1);return i*i*.65+s*s*.35},S0=`
uniform sampler2D wc,wn,gc,gn,rc,rn,ck;uniform samplerCube env;uniform vec3 sd,sc,skyA,gndA,fogC,sunF,acc,accE,lit,wt,gt,lavaC;uniform float fogD,time,lava,ice,sat,terr,L,per;
vec3 tint(vec3 c,vec3 t){float l=dot(c,vec3(.3,.59,.11));return mix(vec3(l),c,sat)*t;}
vec3 hazed(vec3 c,vec3 P){vec3 d=P-cameraPosition;float r=length(d);d/=r;float hgt=exp(-max(P.y-cameraPosition.y,0.)*.006);float f=1.-exp(-r*fogD*mix(.55,1.,hgt));f=clamp(f,0.,1.);float s=max(dot(d,sd),0.);return mix(c,fogC+sunF*(pow(s,5.)*.55+pow(s,40.)*.6),f);}
vec3 bump(vec3 N,vec3 P,vec2 uv,vec3 t,float k){vec3 q0=dFdx(P),q1=dFdy(P);vec2 a=dFdx(uv),b=dFdy(uv);vec3 p1=cross(q1,N),p0=cross(N,q0);vec3 T=p1*a.x+p0*b.x,B=p1*a.y+p0*b.y;float m=max(dot(T,T),dot(B,B));if(m<1e-12)return N;float i=inversesqrt(m);vec2 n=(t.xy*2.-1.)*k;return normalize(T*i*n.x+B*i*n.y+N*sqrt(max(.05,1.-dot(n,n))));}
vec3 shade(vec3 alb,vec3 n,vec3 V,vec3 P,vec2 bk,float occ,float gls){
 float ndl=max(dot(n,sd),0.);float ao=bk.y*mix(.45,1.,occ);vec3 amb=mix(gndA,skyA,n.y*.5+.5)*ao;
 amb+=sc*gndA*.10*(1.-bk.x)*ao; vec3 c=alb*(sc*ndl*bk.x*mix(.6,1.,occ)*.3183+amb);
 if(gls>.0){vec3 R=reflect(-V,n);float F=.04+.96*pow(1.-max(dot(n,V),0.),5.);c+=textureLod(env,R,2.5).rgb*F*gls*ao;c+=sc*pow(max(dot(R,sd),0.),70.)*bk.x*gls*.5;}
 return c;}
`,H_="attribute vec4 dat;attribute vec2 bake;attribute vec2 auv;uniform vec2 waves[3];uniform float L;varying vec4 D;varying vec2 K,Q;varying vec3 N,P;varying float W;";function T0(n,t,e,i){let s=(r,a=1)=>ya(r).multiplyScalar(a);return{wc:{value:e[n.tex[0]+"_c"]},wn:{value:e[n.tex[0]+"_n"]},gc:{value:e[n.tex[1]+"_c"]},gn:{value:e[n.tex[1]+"_n"]},rc:{value:e.rubble_c},rn:{value:e.rubble_n},ck:{value:e.crack},env:{value:t.cube},sd:{value:t.sunDir},sc:{value:s(n.sun,n.sunPow)},skyA:{value:s(n.skyAmb,n.ambK||1)},gndA:{value:s(n.gndAmb,n.ambK||1)},fogC:{value:s(n.fog)},sunF:{value:s(n.sunFog)},acc:{value:ya(n.accent)},accE:{value:s(n.accent,n.eg||1)},lit:{value:ya(n.light)},wt:{value:s(n.wallTint,n.wallK||1)},gt:{value:s(n.gndTint,n.gndK||1)},lavaC:{value:ya("#ff5a12")},fogD:{value:n.fogD},time:{value:0},lava:{value:n.lava||0},ice:{value:n.ice||0},sat:{value:n.sat===void 0?1:n.sat},terr:{value:0},L:{value:i.length},per:{value:Math.round(i.length/48)*48/i.length},hull:{value:ya(n.struct[2])},line:{value:ya("#16130f")},gloss:{value:.3},ships:{value:[...Array(8)].map(()=>new Ce(-999,0,0,0))},shipC:{value:[...Array(8)].map(()=>new Bt(1,1,1))},waves:{value:[0,0,0].map(()=>new Yt(-9999,0))},pit:{value:new Yt(...i.def.pit.map(r=>i.wrap(r)))}}}var E0=`uniform vec3 sd,sc,skyA,gndA,fogC,sunF,wt,gt,lavaC;uniform float fogD,lava;varying vec3 Lt,Fg,Em;varying float F;
void lite(vec3 P,vec3 n,vec2 bk){float ndl=max(dot(n,sd),0.);Lt=sc*ndl*bk.x*.27+(mix(gndA,skyA,n.y*.5+.5)+sc*gndA*.1*(1.-bk.x))*bk.y*.82;vec3 d=P-cameraPosition;float r=length(d);d/=r;F=1.-exp(-r*fogD*mix(.55,1.,exp(-max(P.y-cameraPosition.y,0.)*.006)));Fg=fogC+sunF*pow(max(dot(d,sd),0.),5.)*.6;}`,A0="uniform float sat;varying vec3 Lt,Fg,Em;varying float F;vec3 tint(vec3 c,vec3 t){return mix(vec3(dot(c,vec3(.3,.59,.11))),c,sat)*t;}",V_=n=>new ye({uniforms:n,vertexShader:`attribute vec4 dat;attribute vec2 bake,auv;uniform float per;${E0}varying vec4 D;varying vec2 U;void main(){D=dat;vec3 p=position;lite(p,normalize(normal),bake);Em=lavaC*lava*(dat.z<.5?.5*exp(-max(dat.w,0.)*.45):1.1*exp(-max(dat.w,0.)*.17));U=dat.z<.5?vec2(dat.y,dat.x*per)/7.:auv/13.;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`precision highp float;uniform sampler2D gc,wc;uniform vec3 gt,wt,acc,accE;uniform float per,L;${A0}varying vec4 D;varying vec2 U;void main(){vec3 a,e=Em;
   if(D.z<.5){vec3 g=texture2D(gc,U).rgb;a=tint(g,gt)*.95;e*=g*2.;float s=D.x*per,w=D.w,m=step(1.5,w)*step(w,2.1)*step(mod(s,12.),8.5);a=mix(a,acc*.9,m);e+=accE*m*.3;float sf=D.x>L*.5?D.x-L:D.x;if(abs(sf)<4.5)a=mix(vec3(.04),vec3(.85),mod(floor((sf+4.5)/1.5)+floor((D.y+40.)/1.5),2.));}
   else{vec3 c=texture2D(wc,U).rgb,k=texture2D(wc,U*.19+.31).rgb;a=tint(c*k*(1.6/max(k.r+k.g+k.b,.06)*1.1+.6),wt);a=mix(a,tint(c,wt),.45);e*=c*2.2;}
   gl_FragColor=vec4(mix(a*Lt+e,Fg,F),1.);}`}),G_=n=>new ye({uniforms:n,vertexShader:`attribute vec3 inst;${E0}varying vec2 U;void main(){vec4 q=instanceMatrix*vec4(position,1.);vec3 n=normalize(mat3(instanceMatrix)*normal),w=abs(normal),o=position*inst.z/5.5;lite(q.xyz,n,inst.xy);Em=vec3(0.);U=w.x>w.y?(w.x>w.z?o.zy:o.xy):(w.y>w.z?o.xz:o.xy);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`precision highp float;uniform sampler2D wc;uniform vec3 wt;${A0}varying vec2 U;void main(){gl_FragColor=vec4(mix(tint(texture2D(wc,U).rgb,wt)*Lt,Fg,F),1.);}`}),W_=n=>Ae?V_(n):new ye({uniforms:n,vertexShader:H_+"attribute vec3 up;void main(){D=dat;K=bake;Q=auv;N=normal;vec3 p=position;W=0.;if(dat.z<.5){for(int i=0;i<3;i++){float d=dat.x-waves[i].x;d-=L*floor(d/L+.5);W+=exp(-d*d/90.)*waves[i].y;}p.y+=W*5.;}P=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;varying vec4 D;varying vec2 K,Q;varying vec3 N,P;varying float W;${S0}uniform vec4 ships[8];uniform vec3 shipC[8];uniform vec2 pit;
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
   gl_FragColor=vec4(hazed(c+em,P),1.);}`}),q_=n=>Ae?G_(n):new ye({uniforms:n,vertexShader:"attribute vec3 inst;varying vec3 N,P,O,ON;varying vec3 B;void main(){O=position*inst.z;ON=normal;B=inst;vec4 q=instanceMatrix*vec4(position,1.);P=q.xyz;N=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`precision highp float;varying vec3 N,P,O,ON,B;${S0}void main(){vec3 n=normalize(N),V=normalize(cameraPosition-P);vec3 w=pow(abs(normalize(ON)),vec3(4.));vec2 uv=w.x>w.y?(w.x>w.z?O.zy:O.xy):(w.y>w.z?O.xz:O.xy);uv/=5.5;vec3 a=tint(texture2D(wc,uv).rgb,wt),t=texture2D(wn,uv).rgb;n=bump(n,P,uv,t,1.1);
   float led=smoothstep(.55,.95,n.y);a=mix(a,tint(texture2D(gc,P.xz/6.).rgb,gt),led*.65);vec3 c=shade(a,n,V,P,B.xy,t.b,ice*.9+.04);if(ice>0.)c+=vec3(.05,.24,.42)*B.y*.25;gl_FragColor=vec4(hazed(c,P),1.);}`});function w0(n,t,e=1){let i=new mr(1,n),s=i.attributes.position,r=new Jn;for(let a=0;a<s.count;a++){r.fromBufferAttribute(s,a).normalize();let o=.74+.5*tr(r.x*1.6+t*9,r.y*1.6,r.z*1.6);for(let l=0;l<7;l++){let c=Si(l,t,1)-.5,h=Si(l,t,2)-.5,u=Si(l,t,3)-.5,f=Math.hypot(c,h,u)||1,d=(r.x*c+r.y*h+r.z*u)/f*o,m=.62+Si(l,t,4)*.2;d>m&&(o*=as(1,m/d,.85*e))}o+=(Uo(r.x*4+t,r.y*4,r.z*4)-.4)*.09*e,s.setXYZ(a,r.x*o,r.y*o,r.z*o)}return i.computeVertexNormals(),i}function R0(n,t,e){let i=new Qe,s=n.n,r=2,a=Math.floor(s/r),o={p:[0,0,0],t:[0,0,0],u:[0,0,0],r:[0,0,0]},l=[0,1.6,3.6,6,8.2,9.8,11.2,12.8,14.6,17,20,24,29,36,46,60,80],c=l.length,h=9,u=5,f=7,d=h+2*(u+f+c),m=(a+1)*d,v=new Float32Array(m*3),g=new Float32Array(m*3),x=new Float32Array(m*4),S=new Float32Array(m*2),D=new Float32Array(m*2),A=new Uint8Array((a+1)*2),M=new Jn,T=new Jn,p=(G,X)=>{let pt=G/n.length*6.28318*4,dt=oi(Math.cos(pt)*3+X*40,Math.sin(pt)*3,2.5),mt=oi(Math.cos(pt)*9+X*11,Math.sin(pt)*9,7.5);return t.wallH*(n.def.wall||1)*(.42+.85*dt+.3*(mt-.5))},_=G=>{let X=0;for(let pt=-36;pt<=36;pt+=6){let dt=n.k[(G+pt+s)%s];Math.abs(dt)>Math.abs(X)&&(X=dt)}return X},y=(G,X,pt,dt,mt,C,w,O,rt,J,lt,ht)=>{let $=X*d+G;v[$*3]=pt,v[$*3+1]=dt,v[$*3+2]=mt,g[$*3+1]=1,x[$*4]=C,x[$*4+1]=w,x[$*4+2]=O,x[$*4+3]=rt,S[$*2]=J,S[$*2+1]=lt};for(let G=0;G<=a;G++){let X=G*r%(a*r),pt=X*n.ds,dt=G===a?n.length:pt,mt=n.w[X],C=n.k[X];n.frame(pt,o),T.set(o.r[0],0,o.r[2]).normalize();let w=n.ext,O=[w[0].cw[X]>.05,w[1].cw[X]>.05];A[G*2]=O[0],A[G*2+1]=O[1];let rt=-mt-(O[0]&&w[0].gap[X]<2?w[0].gap[X]+w[0].cw[X]:0),J=mt+(O[1]&&w[1].gap[X]<2?w[1].gap[X]+w[1].cw[X]:0);for(let lt=0;lt<h;lt++){let ht=lt/(h-1)*2-1,$=Math.sign(ht)*Math.abs(ht)**.8*mt;n.point(pt,$,0,M);let Q=(oi(M.x/5,1,M.z/5)-.5)*.18;y(lt,G,M.x,M.y+Q-.05,M.z,dt,$,0,Math.min($-rt,J-$),C,0)}for(let lt of[0,1]){let ht=lt?1:-1,$=h+lt*(u+f+c),Q=w[lt],ft=Q.gap[X],St=Q.cw[X],E=mt,U=mt+ft,Z=U+St,H=ft>=2;for(let Me=0;Me<u;Me++){let Ue=U+Me/(u-1)*St;n.point(pt,ht*Ue,0,M),y($+Me,G,M.x,M.y-.05+(oi(M.x/5,1,M.z/5)-.5)*.18,M.z,dt,ht*Ue,0,H?Math.min(Ue-U,Z-Ue):Z-Ue,C,0)}let it=Math.min(ft*2.1,40)*(.7+.6*oi(dt/45,lt*7,3)),K=0;for(let Me=0;Me<f;Me++){let Ue=Me/(f-1),fi=as(E,U,Ue),Cn=Math.min(1,Math.sin(Ue*Math.PI)*1.9)**.75;n.point(pt,ht*fi,0,M);let fs=M.y,di=H?it*Cn:0,pi=H?Qs(2,14,ft)*(Me>0&&Me<f-1?1:0):0,or=(Uo(M.x/16,(fs+di)/16,M.z/16)-.45)*5*pi;M.addScaledVector(T,ht*or),di*=1+(tr(M.x/12,di/12,M.z/12)-.5)*.7*pi,K+=Me?Math.hypot((U-E)/(f-1),di-x[(G*d+$+u+Me-1)*4+3]):0,y($+u+Me,G,M.x,fs+di-.05,M.z,dt,ht*fi,1,di,dt,K)}let vt=_(X)*ht,tt=vt>0?Math.max(14,.82/vt-Z):999,It=p(pt,lt),Pt=l[c-1],bt=Math.min(1,tt/Pt);K=0;let jt=0,Xe=0;for(let Me=0;Me<c;Me++){let Ue=l[Me],fi=Ue<=10?Ue*Math.min(1,tt/30):as(10*Math.min(1,tt/30),tt>=Pt?Pt:tt,(Ue-10)/(Pt-10)),Cn=Ue<7?Ue*Ue*.085:as(4.2,It,ph((Ue-7)/22,0,1)**.85);Ue>29&&(Cn=It+(Ue-29)*.12),n.point(pt,ht*Z,0,M);let fs=M.y;if(M.addScaledVector(T,ht*fi),Me){let di=Qs(1,9,Ue),pi=tr(M.x/26,(fs+Cn)/34,M.z/26)-.5,or=Uo(M.x/9,(fs+Cn)/13,M.z/9)-.42,jo=(pi*15+or*4.2)*di*Math.min(1,tt/60);if(M.addScaledVector(T,ht*Math.max(jo,-fi*.45)),Cn+=di*(oi(M.x/18,4,M.z/18)-.5)*(Ue>26?14:5)+(Ue<7?(oi(M.x/2.4,0,M.z/2.4)-.3)*.9:0),t.terrace&&Ue>9&&Ue<30){let Ps=Cn/11,Qo=Ps-Math.floor(Ps);Cn=(Math.floor(Ps)+Qs(.25,.95,Qo))*11}Cn=Math.max(Cn,jt-3)}K+=Math.hypot(fi-Xe,Cn-jt),Xe=fi,jt=Cn,y($+u+f+Me,G,M.x,fs+Cn-.05,M.z,dt,ht*(Z+fi),1,Cn,dt,K)}}}let b=1e9,R=-1e9,P=1e9,L=-1e9;for(let G=0;G<m;G++)b=Math.min(b,v[G*3]),R=Math.max(R,v[G*3]),P=Math.min(P,v[G*3+2]),L=Math.max(L,v[G*3+2]);let F=6;b-=60,P-=60;let k=Math.ceil((R+60-b)/F),B=Math.ceil((L+60-P)/F),N=new Float32Array(k*B).fill(-1e4);for(let G=0;G<=a;G++)for(let X=0;X<d;X++){let pt=G*d+X,dt=Math.floor((v[pt*3]-b)/F),mt=Math.floor((v[pt*3+2]-P)/F),C=v[pt*3+1],w=mt*k+dt;if(C>N[w]&&(N[w]=C),x[pt*4+2]>.5&&x[pt*4+3]>12)for(let O of[w+1,w-1,w+k,w-k])C-3>N[O]&&(N[O]=C-3)}let q=(G,X)=>{let pt=(G-b)/F-.5,dt=(X-P)/F-.5,mt=Math.floor(pt),C=Math.floor(dt);if(mt<0||C<0||mt>=k-1||C>=B-1)return-1e4;let w=pt-mt,O=dt-C,rt=C*k+mt;return as(as(N[rt],N[rt+1],w),as(N[rt+k],N[rt+k+1],w),O)},z=e.sd.value,j=Math.hypot(z.x,z.z),ut=z.x/j,yt=z.z/j,Rt=z.y/j,ot=[0,1,2,3,4,5].map(G=>[Math.cos(G*1.0472+.3),Math.sin(G*1.0472+.3)]),Mt=(G,X,pt)=>{let dt=1;for(let C=11;C<420;C+=C<60?7:16){let w=q(G+ut*C,pt+yt*C);if(w>-5e3){let O=X+1+Rt*C-w;if(dt=Math.min(dt,O/(C*.07+1)+.5),dt<=0)break}}let mt=0;for(let[C,w]of ot){let O=0;for(let rt of[12,22,38,65]){let J=q(G+C*rt,pt+w*rt);J>-5e3&&(O=Math.max(O,(J-X-1)/rt))}mt+=1-O/Math.sqrt(1+O*O)}return[ph(dt,0,1),ph(mt/6*1.25+.06,.1,1)]},At=[];{let G=-1;for(let X=0;X<=s;X++){let pt=X<s&&n.tun[X]>.5;pt&&G<0&&(G=X),!pt&&G>=0&&(At.push({a:G*n.ds+8,b:X*n.ds-8,hw:dt=>n.scalar(n.w,dt),xc:()=>0,H:12.5,x:0}),G=-1)}}for(let G of n.splits)if(G.tun){let X=n.ext[G.side];At.push({a:G.tun[0],b:G.tun[1],hw:pt=>n.scalar(X.cw,pt)/2,xc:pt=>G.sg*(n.scalar(n.w,pt)+n.scalar(X.gap,pt)+n.scalar(X.cw,pt)/2),H:9,x:G.sg,lane:1})}let Ot=(G,X)=>{let pt=1;for(let dt of At){if(dt.lane?n.inLane(G,X)!==dt.x:n.inLane(G,X))continue;let mt=Math.min(G-dt.a,dt.b-G);mt>-6&&(pt=Math.min(pt,1-Qs(-6,20,mt)))}return pt};for(let G=0;G<m;G++){let X=Mt(v[G*3],v[G*3+1],v[G*3+2]),pt=x[G*4+2]<.5||x[G*4+3]<9?Ot(x[G*4],x[G*4+1]):1;D[G*2]=X[0]*pt,D[G*2+1]=as(.46,X[1],pt)}for(let G=0;G<d;G++){let X=G,pt=a*d+G;D[pt*2]=D[X*2],D[pt*2+1]=D[X*2+1]}n.sunAt=new Float32Array(a+1);for(let G=0;G<=a;G++)n.sunAt[G]=D[(G*d+(h>>1))*2];n.sunStep=r,n.cave=Ot;let wt={position:new ue(v,3),up:new ue(g,3),dat:new ue(x,4),auv:new ue(S,2),bake:new ue(D,2)},Gt=Ae?3:1,Pe=(G,X)=>{let pt=Math.min(Gt,a-G)*d,dt=(mt,C,w)=>{let O=Ae&&(C-1)%2===0?2:1;for(let rt=mt;rt<mt+C-1;rt+=O){let J=G*d+rt,lt=J+O,ht=J+pt,$=ht+O;w?X.push(J,ht,lt,lt,ht,$):X.push(J,lt,ht,lt,$,ht)}};dt(0,h,!1);for(let mt of[0,1]){let C=h+mt*(u+f+c),w=!mt,O=Math.min(a,G+Gt);if(A[G*2+mt]||A[O*2+mt]){dt(C,u,w);let rt=n.ext[mt].gap[G*r%s],J=n.ext[mt].gap[O*r%s];(rt>.01||J>.01)&&dt(C+u,f,w)}dt(C+u+f,c,w)}},Ht=[];for(let G=0;G<a;G+=Gt)Pe(G,Ht);let oe=new ve;oe.setAttribute("position",wt.position),oe.setIndex(Ht),oe.computeVertexNormals(),wt.normal=oe.attributes.normal;{let G=wt.normal.array;for(let X=0;X<d;X++){let pt=X*3,dt=(a*d+X)*3,mt=G[pt]+G[dt],C=G[pt+1]+G[dt+1],w=G[pt+2]+G[dt+2],O=Math.hypot(mt,C,w)||1;for(let rt of[pt,dt])G[rt]=mt/O,G[rt+1]=C/O,G[rt+2]=w/O}}let le=W_(e),Wt=Ae?42:40;for(let G=0;G<a;G+=Wt){let X=[];for(let w=G;w<Math.min(a,G+Wt);w+=Gt)Pe(w,X);let pt=new ve;for(let w in wt)pt.setAttribute(w,wt[w]);pt.setIndex(X);let dt=new xi,mt=new Jn;for(let w of X)dt.expandByPoint(mt.fromArray(v,w*3));pt.boundingSphere=dt.getBoundingSphere(new vi),pt.boundingSphere.radius+=6;let C=new Ee(pt,le);C.userData.far=1,i.add(C)}let Re=(G,X,pt,dt,mt)=>{let C=[],w=[],O=[],rt=[],J=[];for(let $=0;$<G;$++)for(let Q=0;Q<X;Q++){let ft=pt($,Q);C.push(ft.p.x,ft.p.y,ft.p.z),w.push(ft.s,ft.x||0,1,ft.h),O.push(ft.u,ft.v),rt.push(ft.l[0],ft.l[1])}for(let $=0;$<G-1;$++)for(let Q=0;Q<X-1;Q++){let ft=$*X+Q,St=ft+1,E=ft+X,U=E+1;dt?J.push(ft,E,St,St,E,U):J.push(ft,St,E,St,U,E)}let lt=new ve;lt.setAttribute("position",new Xt(C,3)),lt.setAttribute("dat",new Xt(w,4)),lt.setAttribute("auv",new Xt(O,2)),lt.setAttribute("bake",new Xt(rt,2)),lt.setAttribute("up",new Xt(new Float32Array(C.length),3)),lt.setIndex(J),lt.computeVertexNormals(),lt.computeBoundingSphere();let ht=new Ee(lt,le);return i.add(ht),ht},Ie=[];for(let G of At){let X=Math.ceil((G.b-G.a)/4)+1,pt=19,dt=G.lane?1.2:2,mt=(O,rt,J,lt)=>{let ht=G.hw(O)+dt,$=-Math.cos(rt)*ht*J,Q=Math.sin(rt)**.8*G.H*J-.6;return n.frame(O,o),n.point(O,G.xc(O),0,lt),lt.x+=o.r[0]*$,lt.y+=Q,lt.z+=o.r[2]*$,$};Re(X,pt,(O,rt)=>{let J=Math.min(G.a+O*4,G.b),lt=Math.PI*rt/(pt-1),ht=new Jn;mt(J,lt,1,ht);let $=1+.17*Uo(ht.x/7,ht.y/7,ht.z/7)+.1*tr(ht.x/14,ht.y/14,ht.z/14)*(rt&&rt<pt-1?1:0);mt(J,lt,$,ht);let Q=Math.min(J-G.a,G.b-J),ft=1-Qs(0,26,Q),St=Math.exp(-(((J-G.a)%28-14)**2)/60);return{p:ht,s:J,h:40,u:J,v:lt*(G.H+6),l:[0,.2+.4*ft*ft+.3*St]}},!0);for(let O=G.a+14;O<G.b-6;O+=28)Ie.push([O,G]);for(let O of[0,1]){let rt=O?G.b:G.a,J=O?-1:1,lt=8,ht=G.lane?17:40;n.frame(rt,o);let $=new Jn(o.t[0],0,o.t[2]).normalize().multiplyScalar(J),Q=new Jn;n.point(rt,G.xc(rt),2,Q),Re(lt,pt,(ft,St)=>{let E=Math.PI*St/(pt-1),U=new Jn,Z=ft/(lt-1);mt(rt,E,1.06,U);let H=U.clone().sub(Q);H.y=Math.max(H.y,-1),H.normalize(),U.addScaledVector(H,Z*Z*ht*.6+Z*ht*.4);let it=ft?(Uo(U.x/9,U.y/9,U.z/9)-.35)*5.5+tr(U.x/20,U.y/20,U.z/20)*5-2:0;U.addScaledVector($,Z*7-it-(ft?.6:0));let K=Mt(U.x-$.x*9,U.y,U.z-$.z*9);return{p:U,s:rt,h:20+Z*20,u:Math.cos(E)*(12+Z*ht),v:Math.sin(E)*(12+Z*ht),l:[K[0],Math.max(.3,K[1])]}},!!O)}let C=13,w=G.lane?16:52;Re(X,C,(O,rt)=>{let J=Math.min(G.a+O*4,G.b),lt=rt/(C-1)*2-1,ht=new Jn;n.frame(J,o),n.point(J,G.xc(J),0,ht),ht.x+=o.r[0]*lt*(G.hw(J)+w),ht.z+=o.r[2]*lt*(G.hw(J)+w);let $=G.H+(G.lane?5:16)+(G.lane?4:14)*(1-lt*lt)+tr(ht.x/22,3,ht.z/22)*(G.lane?5:16);ht.y+=$;let Q=Mt(ht.x,ht.y+4,ht.z);return{p:ht,s:J,h:$,u:J,v:lt*w,l:[Math.max(Q[0],.2),Math.max(Q[1],.5)]}},!1)}let xn=23,Jt=()=>(xn=xn*16807%2147483647)/2147483647;for(let G=n.def.arches===!1?1e9:380;G<n.length-260;G+=300+Jt()*260){if(n.ext[0].cw[Math.floor(G/n.ds)]>0||n.ext[1].cw[Math.floor(G/n.ds)]>0||At.some(lt=>G>lt.a-70&&G<lt.b+70))continue;let X=n.scalar(n.w,G),pt=X+13+Jt()*5,dt=19+Jt()*13,mt=2.6+Jt()*2.6,C=(Jt()-.5)*26,w=Jt()*50;n.frame(G,o);let O=new Jn,rt=new Jn(o.t[0],0,o.t[2]).normalize(),J=new Jn(o.r[0],0,o.r[2]).normalize();n.point(G,0,0,O),Re(22,11,(lt,ht)=>{let $=Math.PI*(lt/21),Q=ht/10*Math.PI*2,ft=O.clone(),St=mt*(1+1.7*Math.abs(Math.cos($))**3),E=-Math.cos($),U=Math.sin($),Z=St*(.75+.7*tr(lt*.55+w,Math.cos(Q)*1.2,Math.sin(Q)*1.2));ft.addScaledVector(J,E*pt+E*Math.cos(Q)*Z),ft.y+=U**.85*dt-3+U*Math.cos(Q)*Z,ft.addScaledVector(rt,Math.sin(Q)*Z*1.25+Math.cos($)*C);let H=Mt(ft.x,ft.y+2,ft.z);return{p:ft,s:G,h:20,u:lt*3,v:ht/10*mt*6,l:[Math.max(H[0],.15),Math.max(.4,H[1])]}},!0)}{let G=Ae?52:26,X=900,pt=Math.ceil((R-b+X*2)/G),dt=Math.ceil((L-P+X*2)/G),mt=[];for(let C=0;C<s;C+=16)mt.push([n.P[C*3],n.P[C*3+1],n.P[C*3+2]]);Re(dt,pt,(C,w)=>{let O=b-X+w*G,rt=P-X+C*G,J=1e9;for(let $=-4;$<=4;$++)for(let Q=-4;Q<=4;Q++){let ft=q(O+$*6.2,rt+Q*6.2);ft>-5e3&&(J=Math.min(J,ft))}let lt;if(J<1e8)lt=J-5;else{let $=1e12,Q=0;for(let E of mt){let U=(E[0]-O)**2+(E[2]-rt)**2;U<$&&($=U,Q=E[1])}$=Math.sqrt($);let ft=tr(O/190,2,rt/190),St=Qs(.52,.6,ft)*70+Qs(.6,.68,ft)*50;lt=Q+t.wallH*.95+(oi(O/60,5,rt/60)-.5)*20+St*Qs(120,420,$)}let ht=J<1e8?[.6,.7]:Mt(O,lt+3,rt);return{p:new Jn(O,lt,rt),s:0,h:60,u:O,v:rt,l:[Math.max(ht[0],.3),Math.max(ht[1],.7)]}},!0)}let je=q_(e),qe=(G,X)=>{let pt=new Sn(G,je,X.length),dt=new Float32Array(X.length*3),mt=new Qt,C=new hn;return X.forEach((w,O)=>{C.setFromEuler(new yn(w.a*2,w.a*7,w.a*4)),pt.setMatrixAt(O,mt.compose(w.p,C,new Jn(w.r,w.r*w.f,w.r))),dt.set([w.l[0],w.l[1],w.r],O*3)}),G.setAttribute("inst",new Ni(dt,3)),pt.frustumCulled=!1,i.add(pt),pt},nn=(G,X)=>{let pt=n.scalar(n.w,G),dt=n.ext[X>0?1:0];return pt+n.scalar(dt.gap,G)+n.scalar(dt.cw,G)},sn=[[],[],[]],on=(G,X)=>(n.point(G,X,0,M),M.clone());for(let G of n.rocks||[]){let X=on(G.s,G.x),pt=Mt(X.x,X.y+1,X.z),dt=Ot(G.s,G.x);X.y+=G.r*.35,sn[sn[0].length%3].push({p:X,r:G.r*1.18,f:.95,a:G.s%7,l:[pt[0]*dt,as(.3,pt[1],dt)]})}let W=Math.round(t.rocks*(Ae?.35:e.quality?1:.6));for(let G=0;G<W;G++){let X=Jt()*n.length,pt=Jt()<.5?-1:1;if(At.some(O=>X>O.a-8&&X<O.b+8))continue;let dt=1+Jt()**2.6*7,mt=dt*.95+.6+Jt()*5,C=on(X,pt*nn(X,pt));n.frame(X,o),C.x+=o.r[0]*pt*mt,C.z+=o.r[2]*pt*mt;let w=Mt(C.x,C.y+dt,C.z);C.y+=Math.min(mt,7)**2*.085+dt*.25,sn[dt>3.4?0:1+G%2].push({p:C,r:dt,f:.7+Jt()*.4,a:Jt()*6,l:w})}sn.forEach((G,X)=>qe(w0(Ae?1:X?2:4,X+1),G));let Ne=[],pe=Ae?1:Math.round(1700*(e.quality?1:.5));for(let G=0;G<pe;G++){let X=Jt()*n.length,pt=Jt()<.5?-1:1,dt=nn(X,pt),mt=pt*(dt-Jt()**2.2*dt*.9+1.6),C=Math.abs(mt)>dt-2?.2+Jt()**2*.8:.08+Jt()**3*.24,w=on(X,mt),O=Mt(w.x,w.y+.5,w.z),rt=Ot(X,mt);w.y+=C*.2,Ne.push({p:w,r:C,f:.6+Jt()*.4,a:Jt()*6,l:[O[0]*rt,as(.2,O[1],rt)]})}return qe(w0(1,9,.6),Ne),{group:i,at:q,light:Mt,lamps:Ie,tubes:At,cave:Ot,edges:nn}}va();is();is();function P0(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=C0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);let m=C0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function C0(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Gn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ue(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let v=h.getComponent(f,m);o.setComponent(f+u,m,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var X_=new Float64Array(1),MS=new Int32Array(X_.buffer);function I0(n,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let i=n.index?n.toNonIndexed():n,s=i.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let M=0;M<r;M++)a[3*M+0]=s.getX(M),a[3*M+1]=s.getY(M),a[3*M+2]=s.getZ(M)}let o=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let M=0;M<c;M++){let T=9*M,p=a[T+0],_=a[T+1],y=a[T+2],b=a[T+3],R=a[T+4],P=a[T+5],L=a[T+6],F=a[T+7],k=a[T+8],B=L-b,N=F-R,q=k-P,z=p-b,j=_-R,ut=y-P,yt=N*ut-q*j,Rt=q*z-B*ut,ot=B*j-N*z,Mt=1/(Math.sqrt(yt*yt+Rt*Rt+ot*ot)||1);h[3*M+0]=yt*Mt,h[3*M+1]=Rt*Mt,h[3*M+2]=ot*Mt}let u=new Int32Array(r),f=new Float64Array(r*3),d=1;for(;d<r*2;)d<<=1;let m=d-1,v=new Int32Array(d),g=0;for(let M=0;M<r;M++){let T=3*M,p=Math.trunc(a[T+0]*l),_=Math.trunc(a[T+1]*l),y=Math.trunc(a[T+2]*l),b=(Math.imul(p,73856093)^Math.imul(_,19349663)^Math.imul(y,83492791))&m;for(;;){let R=v[b];if(R===0){let L=3*g;f[L+0]=p,f[L+1]=_,f[L+2]=y,v[b]=g+1,u[M]=g++;break}let P=3*(R-1);if(f[P+0]===p&&f[P+1]===_&&f[P+2]===y){u[M]=R-1;break}b=b+1&m}}let x=new Int32Array(g+1);for(let M=0;M<r;M++)x[u[M]+1]++;for(let M=0;M<g;M++)x[M+1]+=x[M];let S=new Int32Array(r),D=x.slice(0,g);for(let M=0;M<c;M++){let T=3*M;S[D[u[T+0]]++]=M,S[D[u[T+1]]++]=M,S[D[u[T+2]]++]=M}let A=new Float32Array(r*3);for(let M=0;M<c;M++){let T=3*M,p=h[T+0],_=h[T+1],y=h[T+2];for(let b=0;b<3;b++){let R=T+b,P=u[R],L=0,F=0,k=0;for(let N=x[P],q=x[P+1];N<q;N++){let z=3*S[N],j=h[z+0],ut=h[z+1],yt=h[z+2];p*j+_*ut+y*yt>o&&(L+=j,F+=ut,k+=yt)}let B=1/(Math.sqrt(L*L+F*F+k*k)||1);A[3*R+0]=L*B,A[3*R+1]=F*B,A[3*R+2]=k*B}}return i.setAttribute("normal",new ue(A,3,!1)),i}var D0=n=>.5+n/6.4,N0=n=>.5-n/10.5,_a=[.02,.02],Ts=[.98,.02],jn=[.02,.98];function U0(n,t,e){let i=new ve;i.setAttribute("position",new Xt(n,3)),i.setIndex(t),i=i.toNonIndexed(),i=I0(i,.72);let s=i.attributes.position,r=new Float32Array(s.count*2);for(let a=0;a<s.count;a++)e?(r[a*2]=e[0],r[a*2+1]=e[1]):(r[a*2]=D0(s.getX(a)),r[a*2+1]=N0(s.getZ(a)));return i.setAttribute("uv",new ue(r,2)),i}function He(n,t,e=22){let i=[],s=[];n.forEach(([r,a,o,l,c=0,h=0,u=2.4])=>{for(let f=0;f<e;f++){let d=f/e*Math.PI*2,m=Math.cos(d),v=Math.sin(d),g=2/u;i.push(h+Math.sign(m)*Math.abs(m)**g*a,c+Math.sign(v)*Math.abs(v)**g*(v>0?o:l),r)}});for(let r=0;r<n.length-1;r++)for(let a=0;a<e;a++){let o=r*e+a,l=r*e+(a+1)%e,c=o+e,h=l+e;s.push(o,l,c,l,h,c)}for(let[r,a]of[[0,1],[n.length-1,0]]){let o=i.length/3,l=n[r];i.push(l[5]||0,l[4]||0,l[0]);for(let c=0;c<e;c++){let h=r*e+c,u=r*e+(c+1)%e;s.push(...a?[o,u,h]:[o,h,u])}}return U0(i,s,t)}function Oe(n,t,e,i,s=.35){let r=[],a=new Y(...t).normalize();for(let c of[1,-1])n.forEach((h,u)=>{let f=e*c*(u===1||u===2?s:1)*(u<2?.35:1);r.push(h[0]+a.x*f,h[1]+a.y*f,h[2]+a.z*f)});let o=[0,1,2,0,2,3,4,6,5,4,7,6];for(let c=0;c<4;c++){let h=(c+1)%4;o.push(c,c+4,h,h,c+4,h+4)}let l=c=>new Y(r[c*3],r[c*3+1],r[c*3+2]);if(l(1).sub(l(0)).cross(l(2).sub(l(0))).dot(a)<0)for(let c=0;c<o.length;c+=3)[o[c+1],o[c+2]]=[o[c+2],o[c+1]];return U0(r,o,i)}var de=n=>[1,-1].map(n),Ti=(n,t,e,i)=>He([[e-1,i*.9,i*.9,i*.9,t,n,2],[e-.35,i*1.12,i*1.12,i*1.12,t,n,2],[e+.25,i,i,i,t,n,2],[e+.2,i*.74,i*.74,i*.74,t,n,2],[e-.4,i*.6,i*.6,i*.6,t,n,2]],_a,18),$_={kestrel:()=>({parts:[He([[-4.3,.06,.05,.05,-.1],[-3.4,.24,.16,.12,-.06],[-1.9,.46,.36,.2,0],[-.3,.66,.62,.28,.02],[1.2,.74,.66,.32,.04],[2.7,.58,.46,.3,.06],[3.1,.5,.36,.26,.06]]),He([[-1.75,.1,.05,.1,.36],[-1,.3,.24,.2,.42],[-.1,.34,.33,.2,.48],[.9,.16,.2,.2,.56]],Ts,16),...de(n=>He([[-2.7,.05,.04,.04,-.22,n*1.95],[-1.6,.24,.16,.16,-.18,n*1.9],[.4,.36,.3,.24,-.1,n*1.72],[2.3,.34,.3,.24,-.06,n*1.62],[2.9,.24,.2,.18,-.06,n*1.6]])),...de(n=>Oe([[n*.5,.06,-.6],[n*1.7,-.12,.1],[n*1.6,-.08,2.1],[n*.55,.06,2.3]],[0,1,0],.11,null,.8)),...de(n=>Oe([[n*1.62,.1,1.2],[n*2.02,1.12,2.5],[n*2.08,1.14,3.2],[n*1.62,.1,2.7]],[1,-.4*n,0],.07)),Oe([[-2.02,1.06,2.55],[2.02,1.06,2.55],[2.05,1.12,3.1],[-2.05,1.12,3.1]],[0,1,0],.045,jn,1),...de(n=>Ti(n*1.62,-.06,3,.24)),Ti(0,.08,3.2,.36)],eng:[[0,.08,3.4,.34],[1.62,-.06,3.2,.21],[-1.62,-.06,3.2,.21]]}),oortworks:()=>({parts:[He([[-5,.04,.04,.04,-.08],[-3.6,.2,.16,.12,-.05],[-1.4,.42,.34,.22,0],[.8,.6,.56,.3,.04],[2.4,.7,.62,.36,.06],[3.2,.56,.48,.34,.08]]),He([[-.6,.08,.05,.1,.36],[.2,.27,.27,.2,.42],[1.1,.28,.32,.2,.5],[2.1,.12,.16,.2,.58]],Ts,16),...de(n=>Oe([[n*.35,0,-1.7],[n*2.35,-.3,1.75],[n*2.4,-.28,2.6],[n*.5,.02,2.7]],[0,1,0],.15,null,.4)),...de(n=>He([[.5,.05,.05,.05,-.28,n*2.42],[1.4,.17,.14,.26,-.26,n*2.42],[2.6,.17,.18,.28,-.24,n*2.42],[3.1,.08,.1,.12,-.22,n*2.42]],jn,14)),Oe([[0,.5,1],[0,1.75,2.75],[0,1.78,3.45],[0,.5,3.1]],[1,0,0],.1),...de(n=>Oe([[n*.02,1.62,2.7],[n*.95,1.5,3],[n*.95,1.52,3.4],[n*.02,1.66,3.4]],[0,1,0],.05,jn)),...de(n=>Ti(n*.42,.06,3.3,.33))],eng:[[.42,.06,3.5,.3],[-.42,.06,3.5,.3]]}),mamba:()=>({parts:[...de(n=>He([[-3.9,.05,.04,.04,-.2,n*.86],[-2.7,.24,.15,.13,-.16,n*.92],[-.8,.4,.3,.22,-.08,n*1.02],[1.2,.5,.42,.3,-.02,n*1.06],[2.4,.42,.36,.28,0,n*1.02],[2.8,.34,.28,.24,0,n*1]])),He([[-1.3,.2,.06,.08,.02],[-.3,.62,.34,.2,.06],[1.2,.72,.52,.26,.08],[2.5,.5,.36,.2,.08]]),He([[-.75,.12,.05,.1,.22],[0,.36,.3,.2,.3],[.8,.36,.34,.2,.42],[1.7,.16,.16,.2,.46]],Ts,16),...de(n=>Oe([[n*1.3,-.02,-.4],[n*2.3,-.36,1.2],[n*2.35,-.36,1.9],[n*1.35,0,2]],[.2*n,1,0],.1)),...de(n=>Oe([[n*1,.32,1.1],[n*1.32,1.05,2.4],[n*1.36,1.05,3],[n*1,.3,2.6]],[1,-.3*n,0],.07,jn)),Oe([[-.9,-.12,-2],[.9,-.12,-2],[.95,-.12,-1.6],[-.95,-.12,-1.6]],[0,1,0],.05,jn,1),...de(n=>Ti(n*1.02,.02,2.9,.3))],eng:[[1.02,.02,3.1,.28],[-1.02,.02,3.1,.28]]}),taiga:()=>({parts:[He([[-3.7,.42,.06,.06,-.16,0,4],[-2.6,.72,.24,.18,-.1,0,3.6],[-.8,.9,.5,.3,-.02,0,3.4],[1.4,1,.68,.38,.02,0,3.4],[2.8,.86,.56,.36,.04,0,3.4],[3.1,.76,.46,.3,.04,0,3.4]]),He([[-1.7,.2,.05,.1,.3,0,3],[-.9,.44,.28,.2,.36,0,3],[.1,.42,.32,.2,.46,0,3],[.9,.24,.16,.2,.56,0,3]],Ts,16),...de(n=>He([[-2,.34,.12,.14,-.2,n*1.72,4],[-1.2,.52,.34,.26,-.14,n*1.76,4],[1.6,.56,.44,.3,-.08,n*1.72,4],[2.6,.46,.36,.28,-.06,n*1.66,4]])),...de(n=>Oe([[n*.6,.1,-1],[n*1.6,0,-.6],[n*1.6,0,2],[n*.6,.1,2.2]],[0,1,0],.16,_a,1)),...de(n=>Oe([[n*1.72,.25,1.1],[n*1.8,.95,1.9],[n*1.8,.95,3.1],[n*1.72,.25,2.5]],[1,0,0],.09)),Oe([[-1.85,.9,2.1],[1.85,.9,2.1],[1.85,1.02,3.1],[-1.85,1.02,3.1]],[0,1,0],.07,jn,1),...de(n=>Ti(n*1.7,-.06,2.8,.34)),...de(n=>Ti(n*.42,.1,3.1,.3))],eng:[[1.7,-.06,3,.31],[-1.7,-.06,3,.31],[.42,.1,3.3,.27],[-.42,.1,3.3,.27]]})},Y_=[()=>({parts:[He([[-4.3,.06,.05,.05,-.1],[-3.4,.24,.16,.12,-.06],[-1.9,.46,.36,.2,0],[-.3,.66,.62,.28,.02],[1.2,.74,.66,.32,.04],[2.7,.58,.46,.3,.06],[3.1,.5,.36,.26,.06]]),He([[-1.75,.1,.05,.1,.36],[-1,.3,.24,.2,.42],[-.1,.34,.33,.2,.48],[.9,.16,.2,.2,.56]],Ts,16),Ti(0,.08,3.2,.36)],eng:[[0,.08,3.4,.34]],top:.6}),()=>({parts:[He([[-5,.04,.04,.04,-.08],[-3.6,.2,.16,.12,-.05],[-1.4,.42,.34,.22,0],[.8,.6,.56,.3,.04],[2.4,.7,.62,.36,.06],[3.2,.56,.48,.34,.08]]),He([[-.6,.08,.05,.1,.36],[.2,.27,.27,.2,.42],[1.1,.28,.32,.2,.5],[2.1,.12,.16,.2,.58]],Ts,16),...de(n=>Ti(n*.42,.06,3.3,.33))],eng:[[.42,.06,3.5,.3],[-.42,.06,3.5,.3]],top:.6}),()=>({parts:[...de(n=>He([[-3.9,.05,.04,.04,-.2,n*.86],[-2.7,.24,.15,.13,-.16,n*.92],[-.8,.4,.3,.22,-.08,n*1.02],[1.2,.5,.42,.3,-.02,n*1.06],[2.4,.42,.36,.28,0,n*1.02],[2.8,.34,.28,.24,0,n*1]])),He([[-1.3,.2,.06,.08,.02],[-.3,.62,.34,.2,.06],[1.2,.72,.52,.26,.08],[2.5,.5,.36,.2,.08]]),He([[-.75,.12,.05,.1,.22],[0,.36,.3,.2,.3],[.8,.36,.34,.2,.42],[1.7,.16,.16,.2,.46]],Ts,16),Oe([[-.9,-.12,-2],[.9,-.12,-2],[.95,-.12,-1.6],[-.95,-.12,-1.6]],[0,1,0],.05,jn,1),...de(n=>Ti(n*1.02,.02,2.9,.3))],eng:[[1.02,.02,3.1,.28],[-1.02,.02,3.1,.28]],top:.42}),()=>({parts:[He([[-3.7,.42,.06,.06,-.16,0,4],[-2.6,.72,.24,.18,-.1,0,3.6],[-.8,.9,.5,.3,-.02,0,3.4],[1.4,1,.68,.38,.02,0,3.4],[2.8,.86,.56,.36,.04,0,3.4],[3.1,.76,.46,.3,.04,0,3.4]]),He([[-1.7,.2,.05,.1,.3,0,3],[-.9,.44,.28,.2,.36,0,3],[.1,.42,.32,.2,.46,0,3],[.9,.24,.16,.2,.56,0,3]],Ts,16),...de(n=>Ti(n*.42,.1,3.1,.3))],eng:[[.42,.1,3.3,.27],[-.42,.1,3.3,.27]],top:.62})],Z_=[()=>({parts:[],eng:[]}),()=>({parts:[...de(n=>He([[-2.7,.05,.04,.04,-.22,n*2],[-1.6,.24,.16,.16,-.18,n*1.98],[.4,.36,.3,.24,-.1,n*1.9],[2.3,.34,.3,.24,-.06,n*1.84],[2.9,.24,.2,.18,-.06,n*1.82]])),...de(n=>Oe([[n*.5,.06,-.6],[n*1.9,-.12,.1],[n*1.8,-.08,2.1],[n*.55,.06,2.3]],[0,1,0],.11,null,.8)),...de(n=>Ti(n*1.84,-.06,3,.24))],eng:[[1.84,-.06,3.2,.21],[-1.84,-.06,3.2,.21]]}),()=>({parts:[...de(n=>Oe([[n*.35,0,-1.7],[n*2.35,-.3,1.75],[n*2.4,-.28,2.6],[n*.5,.02,2.7]],[0,1,0],.15,null,.4)),...de(n=>He([[.5,.05,.05,.05,-.28,n*2.42],[1.4,.17,.14,.26,-.26,n*2.42],[2.6,.17,.18,.28,-.24,n*2.42],[3.1,.08,.1,.12,-.22,n*2.42]],jn,14))],eng:[]}),()=>({parts:[...de(n=>Oe([[n*.3,.02,-2.6],[n*1.7,.06,-1.9],[n*1.75,.06,-1.5],[n*.4,.02,-1.7]],[0,1,0],.07,jn)),...de(n=>Oe([[n*.5,0,.6],[n*2.3,-.36,1.6],[n*2.35,-.36,2.3],[n*.6,.02,2.4]],[.2*n,1,0],.11))],eng:[]}),()=>({parts:[...de(n=>He([[-2,.34,.12,.14,-.2,n*1.86,4],[-1.2,.5,.34,.26,-.14,n*1.9,4],[1.6,.54,.44,.3,-.08,n*1.88,4],[2.6,.44,.36,.28,-.06,n*1.82,4]])),...de(n=>Oe([[n*.5,.1,-1],[n*1.7,0,-.6],[n*1.7,0,2],[n*.5,.1,2.2]],[0,1,0],.16,_a,1)),...de(n=>Ti(n*1.86,-.06,2.8,.34))],eng:[[1.86,-.06,3,.31],[-1.86,-.06,3,.31]]})],K_=(n,t,e,i)=>{let s=new gr(n,t,10,34).scale(1,.78,2.6).translate(0,e,i),r=s.toNonIndexed(),a=new Float32Array(r.attributes.position.count*2);for(let o=0;o<a.length;o+=2)a[o]=jn[0],a[o+1]=jn[1];return r.setAttribute("uv",new ue(a,2)),r},J_=[()=>[],n=>de(t=>Oe([[t*.42,n-.2,1.1],[t*.98,n+.72,2.5],[t*1.02,n+.74,3.2],[t*.42,n-.2,2.8]],[1,-.5*t,0],.08)),n=>[Oe([[0,n-.15,.8],[0,n+1.15,2.7],[0,n+1.18,3.4],[0,n-.15,3]],[1,0,0],.1),...de(t=>Oe([[t*.02,n+1.02,2.7],[t*.95,n+.9,3],[t*.95,n+.92,3.4],[t*.02,n+1.06,3.4]],[0,1,0],.05,jn))],n=>[...de(t=>Oe([[t*.45,n-.25,1.6],[t*.6,n+.5,2.1],[t*.6,n+.5,3],[t*.45,n-.25,2.7]],[1,0,0],.07,_a,1)),Oe([[-1.95,n+.46,2],[1.95,n+.46,2],[1.95,n+.6,3.05],[-1.95,n+.6,3.05]],[0,1,0],.07,jn,1),...de(t=>Oe([[t*1.95,n+.2,2],[t*1.95,n+.85,2.3],[t*1.95,n+.85,3.05],[t*1.95,n+.2,3]],[1,0,0],.05))],n=>de(t=>Oe([[t*.1,n-.2,1.3],[t*1.5,n+.85,2.7],[t*1.55,n+.88,3.3],[t*.1,n-.2,2.8]],[.75*t,-1,0],.08)),n=>[K_(1.35,.1,n+.2,2.3),...de(t=>Oe([[t*.3,n-.1,2],[t*1.3,n+.2,2.1],[t*1.3,n+.2,2.6],[t*.3,n-.1,2.6]],[0,1,0],.06,_a))]];function j_(n){let t=Y_[n.body](),e=Z_[n.pods](),i=J_[n.tail](t.top);return{parts:[...t.parts,...e.parts,...i].map(r=>{for(let a of Object.keys(r.attributes))["position","normal","uv"].includes(a)||r.deleteAttribute(a);return r}),eng:[...t.eng,...e.eng]}}function Q_(n,t,e,i,s){let r="#"+e.a,a="#"+e.b,o="#"+e.c;n.fillStyle=r,n.fillRect(0,0,t,t),n.fillStyle=a;let l=(c,h)=>{for(let u of[1,-1])n.fillStyle=c,n.beginPath(),h.forEach(([f,d],m)=>n[m?"lineTo":"moveTo"](i(f*u),s(d))),n.fill()};if(e.pattern===1&&(l(a,[[0,-5.2],[1.4,-5.2],[1.4,-2.2],[0,-1.7]]),l(o,[[0,-1.6],[1.4,-2.1],[1.4,-1.85],[0,-1.35]]),l(a,[[1.45,1.6],[2.6,1.6],[2.6,3.6],[1.45,3.6]])),e.pattern===2&&(l(a,[[.1,-5.2],[.34,-5.2],[.34,3.6],[.1,3.6]]),l(a,[[1.7,-4],[2.05,-4],[2.05,3.6],[1.7,3.6]]),l(o,[[.4,-5.2],[.46,-5.2],[.46,3.6],[.4,3.6]])),e.pattern===3)for(let c=0;c<4;c++){let h=-3.2+c*1.7;l(c%2?o:a,[[0,h],[2.6,h+1.5],[2.6,h+2.1],[0,h+.6]])}if(e.pattern===4&&(n.fillStyle=a,n.fillRect(t/2,0,t/2,t),n.fillStyle=o,n.fillRect(t/2-7,0,14,t)),e.pattern===5){let c=t/22;for(let h=0;h<22;h++)for(let u=11;u<22;u++)(h+u)%2&&n.fillRect(h*c,u*c,c,c);l(o,[[0,.05],[2.8,.05],[2.8,.25],[0,.25]])}if(e.pattern===6)for(let c=0;c<13;c++){let h=-4.8+c*.68;l(a,[[0,h],[.9,h-.3],[2.6,h+.1],[2.6,h+.36],[.9,h],[0,h+.32]])}return o}function tb(n,t){let i=document.createElement("canvas");i.width=1024,i.height=1024;let s=i.getContext("2d"),[r,a,o]=n.c,l=g=>D0(g)*1024,c=g=>(1-N0(g))*1024;s.fillStyle=r,s.fillRect(0,0,1024,1024);let h=n.custom,u=h&&Q_(s,1024,h,l,c),f=(g,x)=>{for(let S of[1,-1])s.fillStyle=g,s.beginPath(),x.forEach(([D,A],M)=>s[M?"lineTo":"moveTo"](l(D*S),c(A))),s.fill()};if(n.id==="kestrel"&&(f(a,[[0,-4.4],[.7,-4.4],[.7,-2.6],[0,-2.1]]),f(a,[[1.2,.2],[2.4,-.6],[2.4,.6],[1.2,1.4]]),f(o,[[1.2,1.6],[2.4,.8],[2.4,1.1],[1.2,1.9]]),f(a,[[0,1.2],[.9,1.9],[.9,2.4],[0,1.7]]),f(a,[[1.5,2.4],[2.4,2.4],[2.4,3.4],[1.5,3.4]])),n.id==="oortworks"&&(f(a,[[0,-5.2],[.5,-5.2],[.5,-3],[0,-3]]),f(o,[[0,-2.8],[.5,-2.8],[.5,-2.5],[0,-2.5]]),f(a,[[.7,-.6],[2.6,2.6],[2,2.6],[.55,.3]]),f(o,[[.55,.7],[1.7,2.6],[1.4,2.6],[.5,1.1]])),n.id==="mamba"){for(let g=0;g<7;g++)f(a,[[.4,-3.4+g*.95],[1.7,-3.9+g*.95],[1.7,-3.55+g*.95],[.4,-3.05+g*.95]]);f(o,[[0,.8],[.35,.8],[.35,3],[0,3]]),f(a,[[1.9,0],[2.6,0],[2.6,2.4],[1.9,2.4]])}n.id==="taiga"&&(f(a,[[0,-4],[1,-4],[1,-2.7],[0,-2.7]]),f(a,[[.62,-2.4],[.82,-2.4],[.82,3.2],[.62,3.2]]),f(a,[[1.2,-.7],[2.4,-.7],[2.4,.3],[1.2,.3]]),f(o,[[1.2,.5],[2.4,.5],[2.4,.75],[1.2,.75]])),s.fillStyle=n.id==="taiga"||n.id==="kestrel"?o:a,s.textAlign="center",s.textBaseline="middle",s.font="900 78px Archivo";let d=h?null:{kestrel:[0,2],oortworks:[0,2.6],mamba:[0,2.1],taiga:[0,1.7]}[n.id];!h&&n.id!=="mamba"&&s.fillText(String(t),l(d[0]),c(d[1])),h&&(s.fillStyle=u,s.strokeStyle=r,s.lineWidth=16,s.lineJoin="round",s.strokeText(String(h.num),l(0),c(1.9)),s.fillText(String(h.num),l(0),c(1.9)),t=h.num),s.font="900 40px Archivo";for(let g of[1,-1])s.fillText(String(t),l(g*1.72),c(1.7));s.strokeStyle="rgba(10,10,14,.34)",s.lineWidth=2;for(let g of[-2.4,-1.1,.35,1.45,2.3])s.beginPath(),s.moveTo(0,c(g)),s.lineTo(1024,c(g)),s.stroke();for(let g of[1,-1])s.beginPath(),s.moveTo(l(g*.4),c(-2.4)),s.lineTo(l(g*.52),c(3)),s.stroke(),s.beginPath(),s.moveTo(l(g*1.72),c(-1)),s.lineTo(l(g*1.72),c(1.4)),s.stroke();let m=(g,x)=>{s.fillStyle=x,s.fillRect(g[0]*1024-26,(1-g[1])*1024-26,52,52)};m(_a,"#1b1c20"),m(Ts,"#050608"),m(jn,a);let v=new Ui(i);return v.colorSpace=cn,v.anisotropy=8,v}var L0={};function Sf(n,t,e){let i=n.custom,s=i?[i.body,i.pods,i.tail].join("."):n.id,r=L0[s]||(L0[s]=(()=>{let l=i?j_(i):$_[n.id](),c=P0(l.parts);return l.parts.forEach(h=>h.dispose()),{g:c,eng:l.eng}})()),a=new Gs({map:tb(n,t),roughness:.3,metalness:.12,envMap:e,envMapIntensity:e&&e.userData.k||1.2}),o=new Ee(r.g,a);return o.userData.eng=r.eng,o.userData.keepGeo=!0,o}is();va();var Rr=Y,mh=n=>new Bt(n),Fo={transparent:!0,depthWrite:!1,blending:Ys};function eb(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,.62)"),e.addColorStop(.45,"rgba(255,255,255,.16)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new Ui(n)}var gh=class{constructor(t){let e=new Hs(1,.04,1,14,8,!0);e.rotateX(-Math.PI/2),e.translate(0,0,.5),this.col=new Ni(new Float32Array(t*4),4),e.setAttribute("col",this.col),this.u={time:{value:0}},this.mesh=new Sn(e,new ye({...Fo,side:Un,uniforms:this.u,vertexShader:"attribute vec4 col;varying vec4 K;varying float z,f;void main(){K=col;z=position.z;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*mat3(instanceMatrix)*normal);f=abs(dot(n,normalize(-q.xyz)));gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec4 K;varying float z,f;uniform float time;void main(){float zz=clamp(1.-z,0.,1.);float a=pow(zz+1e-4,1.6)*pow(max(f,1e-4),1.2)*K.w;float d=.75+.25*sin(z*34.-time*90.);vec3 c=mix(K.rgb,vec3(1.),pow(zz+1e-4,5.)*.85);gl_FragColor=vec4(c*a*d*2.6,1.);}"}),t),this.mesh.frustumCulled=!1,this.n=0,this.max=t}begin(t){this.n=0,this.u.time.value=t}add(t,e,i){this.n>=this.max||(this.mesh.setMatrixAt(this.n,t),this.col.setXYZW(this.n++,e.r,e.g,e.b,i))}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.col.needsUpdate=!0}},xh=class{constructor(t=700){this.max=t,this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t),this.q=[];let e=this.g=new ve;e.setAttribute("position",new ue(this.p,3)),e.setAttribute("col",new ue(this.c,4)),e.setAttribute("sz",new ue(this.s,1)),this.u={map:{value:eb()},k:{value:400}},this.mesh=new zs(e,new ye({...Fo,uniforms:this.u,vertexShader:"attribute vec4 col;attribute float sz;uniform float k;varying vec4 K;void main(){K=col;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(sz*k/max(.5,-q.z),480.);}",fragmentShader:"uniform sampler2D map;varying vec4 K;void main(){gl_FragColor=vec4(K.rgb*K.a*texture2D(map,gl_PointCoord).a,1.);}"})),this.mesh.frustumCulled=!1,this.live=[]}spark(t,e,i,s,r,a=1.5,o=null){this.live.length>this.max-90&&this.live.shift(),this.live.push({p:t.clone(),v:e.clone(),c:i,size:s,life:r,t:r,drag:a,g:o})}burst(t,e,i,s,r,a,o=.5,l=.6){let c=new Rr;for(let h=0;h<r;h++)c.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(a*(.3+Math.random())).addScaledVector(i,a*.4).add(e),this.spark(t,c,s,o*(.5+Math.random()),l*(.4+Math.random()*.8))}begin(t){this.n=0;for(let e of this.live)e.t-=t,e.p.addScaledVector(e.v,t),e.v.multiplyScalar(Math.exp(-e.drag*t));this.live=this.live.filter(e=>e.t>0);for(let e of this.live){let i=e.t/e.life;this.dot(e.p,e.c,i*i*2.2,e.size*(.4+.6*i))}}dot(t,e,i,s){let r=this.n;r>=this.max||(this.n++,t.toArray(this.p,r*3),this.c[r*4]=e.r,this.c[r*4+1]=e.g,this.c[r*4+2]=e.b,this.c[r*4+3]=i,this.s[r]=s)}end(){this.g.setDrawRange(0,this.n);for(let t of["position","col","sz"])this.g.attributes[t].needsUpdate=!0}},vh=class{constructor(t,e){this.max=t,this.live=[],this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t);let i=this.g=new ve;i.setAttribute("position",new ue(this.p,3)),i.setAttribute("col",new ue(this.c,4)),i.setAttribute("sz",new ue(this.s,1)),this.u={map:{value:e},k:{value:400}},this.mesh=new zs(i,new ye({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:"attribute vec4 col;attribute float sz;uniform float k;varying vec4 K;varying float r;void main(){K=col;r=sz*7.;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(sz*k/max(2.,-q.z),230.);K.a*=smoothstep(1.5,6.,-q.z);}",fragmentShader:"uniform sampler2D map;varying vec4 K;varying float r;void main(){vec2 p=gl_PointCoord-.5;float c=cos(r),s=sin(r);p=mat2(c,-s,s,c)*p;float n=.75+.25*sin(p.x*14.+r)*sin(p.y*11.-r*2.);float a=texture2D(map,gl_PointCoord).a;gl_FragColor=vec4(K.rgb,min(1.,a*1.6)*K.a*n);}"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}puff(t,e,i,s,r,a){this.live.length>=this.max&&this.live.shift(),this.live.push({p:t.clone(),v:e.clone(),c:i,size:s,life:r,t:r,a})}update(t){let e=0;for(let i of this.live)i.t-=t,i.p.addScaledVector(i.v,t),i.v.multiplyScalar(Math.exp(-t*2.2));this.live=this.live.filter(i=>i.t>0);for(let i of this.live){let s=1-i.t/i.life;i.p.toArray(this.p,e*3),this.c.set([i.c.r,i.c.g,i.c.b,i.a*Math.min(1,s*8)*(1-s)**1.4],e*4),this.s[e++]=i.size*(.5+2.2*Math.sqrt(s))}this.g.setDrawRange(0,e);for(let i of["position","col","sz"])this.g.attributes[i].needsUpdate=!0}},yh=class{constructor(t,e=26){this.n=t,this.len=e;let i=this.pos=new Float32Array(t*e*6),s=this.col=new Float32Array(t*e*8),r=[];for(let o=0;o<t;o++)for(let l=0;l<e-1;l++){let c=(o*e+l)*2;r.push(c,c+1,c+2,c+1,c+3,c+2)}let a=this.g=new ve;a.setAttribute("position",new ue(i,3)),a.setAttribute("col",new ue(s,4)),a.setIndex(r),this.mesh=new Ee(a,new ye({...Fo,side:Un,vertexShader:"attribute vec4 col;varying vec4 K;varying float e;void main(){K=col;e=mod(float(gl_VertexID),2.)*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec4 K;varying float e;void main(){float k=1.-e*e;gl_FragColor=vec4(K.rgb*K.a*k*k,1.);}"})),this.mesh.frustumCulled=!1,this.h=[...Array(t)].map(()=>[]),this.acc=0}push(t,e,i){let s=this.h[t];s.unshift([e.clone(),i.clone()]),s.length>this.len-1&&s.pop()}set(t,e,i,s,r,a){let o=this.h[t],l=this.len;for(let c=0;c<l;c++){let h=c===0?[e,i]:o[Math.min(c-1,o.length-1)]||[e,i],u=(t*l+c)*2,f=a*(1-c/l*.55),d=r*(1-c/(l-1))**1.5;for(let m of[0,1]){let v=(u+m)*3,g=m?f:-f;this.pos[v]=h[0].x+h[1].x*g,this.pos[v+1]=h[0].y+h[1].y*g,this.pos[v+2]=h[0].z+h[1].z*g;let x=(u+m)*4;this.col[x]=s.r,this.col[x+1]=s.g,this.col[x+2]=s.b,this.col[x+3]=d}}}clear(t){this.h[t]=[]}end(){this.g.attributes.position.needsUpdate=!0,this.g.attributes.col.needsUpdate=!0}};function F0(n=260,t="#ffffff"){let e=new ve,i=new Float32Array(n*6),s=new Float32Array(n*2);for(let o=0;o<n;o++){let l=[Math.random(),Math.random(),Math.random()];i.set(l,o*6),i.set(l,o*6+3),s[o*2+1]=1}e.setAttribute("position",new ue(i,3)),e.setAttribute("e",new ue(s,1));let r={cam:{value:new Rr},vel:{value:new Rr},c:{value:mh(t)},k:{value:0}},a=new Qa(e,new ye({...Fo,uniforms:r,vertexShader:"attribute float e;uniform vec3 cam,vel;varying float a;void main(){vec3 B=vec3(120.);vec3 q=mod(position*B-cam,B)-B*.5;float d=length(q);a=(1.-e*.9)*smoothstep(60.,30.,d)*smoothstep(3.,12.,d);gl_Position=projectionMatrix*viewMatrix*vec4(cam+q+vel*e,1.);}",fragmentShader:"uniform vec3 c;uniform float k;varying float a;void main(){gl_FragColor=vec4(c*a*k,1.);}"}));return a.frustumCulled=!1,{mesh:a,u:r}}function Tf(n,t,e){let i=new yi(1,1,1,6);i.rotateX(-Math.PI/2);let s={time:{value:0},a:{value:mh(e.accent)},b:{value:mh("#ffffff")}},r=(c,h,u,f)=>{let d=new Ni(new Float32Array(c.length).fill(1),1),m=i.clone();m.setAttribute("st",d);let v=new Sn(m,new ye({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:s,vertexShader:"attribute float st;varying vec2 v;varying float S;void main(){v=uv;S=st;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;varying float S;uniform float time;uniform vec3 a,b;"+f}),Math.max(1,c.length)),g=new Qt,x=new Rr;return c.forEach((S,D)=>{let A=n.frame(S.s);n.point(S.s,S.x,.07,x);let M=new Rr(...A.r).normalize(),T=new Rr(...A.u).normalize(),p=new Rr(...A.t).normalize();g.makeBasis(M.multiplyScalar(h),T,p.multiplyScalar(-u)).setPosition(n.point(S.s,S.x,.07,x)),v.setMatrixAt(D,g)}),v.count=c.length,v.frustumCulled=!1,v.renderOrder=1,{m:v,st:d}},a=r(t.boosts,6.4,11,"void main(){float y=v.y-abs(v.x-.5)*.55;float c=fract(y*3.-time*2.6);float g=smoothstep(.0,.06,c)*smoothstep(.55,.49,c);float e=step(.035,v.x)*step(v.x,.965);float edge=1.-e;gl_FragColor=vec4(mix(vec3(.01),a*(1.2+2.6*v.y),g*e)+a*edge*2.,.94);}"),o=r(t.pads,5,5,"void main(){vec2 q=(v-.5)*2.;float d=max(abs(q.x),abs(q.y));float ring=smoothstep(.98,.95,d)*smoothstep(.76,.8,d);float r=abs(q.x)+abs(q.y);float p=fract(r*1.4+time*1.3);float dia=smoothstep(.0,.05,p)*smoothstep(.4,.34,p)*step(d,.72);float al=step(d,.98);gl_FragColor=vec4(mix(vec3(.015),b*1.7,max(ring,dia))*mix(.12,1.,S),al*.92);}"),l=new Qe;return l.add(a.m,o.m),{group:l,update(c){s.time.value=c,t.pads.forEach((h,u)=>{o.st.array[u]=h.off?0:1}),o.st.needsUpdate=!0}}}function k0(n){return new Ee(new mr(1,4),new ye({...Fo,uniforms:{c:{value:mh(n)},k:{value:1},time:{value:0}},vertexShader:"varying vec3 n,q,o;void main(){o=position;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);q=p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,q,o;uniform vec3 c;uniform float k,time;void main(){float f=pow(clamp(1.-dot(n,normalize(-q)),1e-4,1.),2.2);float b=smoothstep(.9,1.,sin(o.z*9.+time*9.));gl_FragColor=vec4(c*(f*1.6+b*.25)*k,1.);}"}))}var Cr=class{constructor(t,e){this.r=t,this.quality=e,this.cam=new _s,this.sc=new Di,this.quad=new Ee(new yi(2,2)),this.quad.frustumCulled=!1,this.sc.add(this.quad);let i="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",s=(r,a)=>new ye({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:i,fragmentShader:"varying vec2 u;"+a});this.down=s({t:{value:null},px:{value:new Yt},th:{value:1}},"uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i/2)*2.-1.,mod(float(i),2.)*2.-1.);vec3 s=clamp(texture2D(t,u+o*px).rgb,0.,9.);if(!(s.r+s.g+s.b>=0.))s=vec3(0.);c+=s;}c*=.25;if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th*.75,th*1.7,l);}gl_FragColor=vec4(c,1.);}"),this.blur=s({t:{value:null},d:{value:new Yt}},"uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.385).rgb+texture2D(t,u-d*1.385).rgb)*.316;c+=(texture2D(t,u+d*3.231).rgb+texture2D(t,u-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}"),this.out=s({t:{value:null},b1:{value:null},b2:{value:null},bl:{value:1},bg:{value:1},sp:{value:0},hit:{value:0},asp:{value:2},tm:{value:0},fade:{value:0}},`uniform sampler2D t,b1,b2;uniform float bg,bl,sp,hit,asp,tm,fade;
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      void main(){vec2 q=u-.5;float r=dot(q,q)*2.;vec2 d=q*r*(.010*sp+.02*hit);vec3 c;c.r=texture2D(t,u-d).r;c.g=texture2D(t,u).g;c.b=texture2D(t,u+d).b;
        if(sp>.05){vec3 s=vec3(0.);for(int i=1;i<5;i++)s+=texture2D(t,u-q*r*.028*sp*float(i)).rgb;c=mix(c,s*.25,clamp(r*1.5*sp,0.,.75));}
        if(bl>0.)c+=(texture2D(b1,u).rgb*.42+texture2D(b2,u).rgb*.55)*bl*bg;
        c*=1.-r*.3;c=aces(c*.92);c=mix(c,vec3(.75,.05,.02),hit*r*.55);c=pow(c,vec3(1./2.2));
        float n=fract(sin(dot(gl_FragCoord.xy+tm,vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.016;gl_FragColor=vec4(c*(1.-fade),1.);}`),Ae&&(this.out=Object.assign(s({},"uniform sampler2D t;uniform float hit;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec2 q=u-.5;float r=dot(q,q)*2.;vec3 c=aces(texture2D(t,u).rgb*(1.-r*.3)*.95);gl_FragColor=vec4(pow(mix(c,vec3(.75,.05,.02),hit*r*.55),vec3(1./2.2)),1.);}"),{uniforms:this.out.uniforms})),this.sized=!1}size(t,e){this.dispose();let i=Wn,s={type:i,depthBuffer:!1};if(this.rt=new Je(t,e,Ae&&!this.wide?{type:go,format:xo}:{type:i,samples:this.quality>0?4:0}),Ae){if(!this.wide){let o=this.r.getContext();this.r.setRenderTarget(this.rt),o.checkFramebufferStatus(o.FRAMEBUFFER)!==o.FRAMEBUFFER_COMPLETE&&(this.wide=!0,this.rt.dispose(),this.rt=new Je(t,e,{type:i})),this.r.setRenderTarget(null)}return}let r=[t>>2,e>>2].map(o=>Math.max(4,o)),a=[t>>4,e>>4].map(o=>Math.max(4,o));this.a=[new Je(...r,s),new Je(...r,s)],this.b=[new Je(...a,s),new Je(...a,s)],this.out.uniforms.asp.value=t/e}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}render(t,e,i){let s=this.r,r=this.out.uniforms;if(s.setRenderTarget(this.rt),s.clear(),s.render(t,e),this.quality>0){let a=this.down.uniforms,o=this.blur.uniforms,l=this.a,c=this.b;a.t.value=this.rt.texture,a.px.value.set(1/this.rt.width,1/this.rt.height),a.th.value=.95,this.pass(this.down,l[0]);let h=u=>{o.t.value=u[0].texture,o.d.value.set(1/u[0].width,0),this.pass(this.blur,u[1]),o.t.value=u[1].texture,o.d.value.set(0,1/u[0].height),this.pass(this.blur,u[0])};h(l),a.t.value=l[0].texture,a.px.value.set(1/l[0].width,1/l[0].height),a.th.value=0,this.pass(this.down,c[0]),h(c),h(c),r.b1.value=l[0].texture,r.b2.value=c[0].texture,r.bl.value=1}else r.bl.value=0;r.t.value=this.rt.texture,i&&(s.setRenderTarget(null),s.setViewport(...i),s.setScissor(...i),s.setScissorTest(!0)),this.pass(this.out,null),i&&s.setScissorTest(!1)}dispose(){for(let t of[this.rt,...this.a||[],...this.b||[]])t&&t.dispose()}};var _h=(n,t,e)=>Math.max(t,Math.min(e,n)),en=window.PerigeeNative,nb=["a","b","x","y","lb","rb","menu","view","up","down","left","right","back"],bh=class{constructor(t){this.set=t,this.tilt=0,this.rawTilt=0,this.hasTilt=!1,this.pad=null,this.mode="tilt",this.held={},this.hit={},this.ax={lx:0,ly:0,rx:0,lt:0,rt:0},this.keys={},this.keyHit={},this.touch={l:!1,r:!1,s:0},this.touchHit={},this.menuHeld={},this.prev={},addEventListener("keydown",e=>{e.target.tagName!=="INPUT"&&(this.keys[e.code]||(this.keyHit[e.code]=1),this.keys[e.code]=1,/Arrow|Space/.test(e.code)&&e.preventDefault(),e.repeat||(this.mode="keys"))}),addEventListener("keyup",e=>{this.keys[e.code]=0}),en||addEventListener("deviceorientation",e=>{if(e.beta===null)return;let i=e.beta*Math.PI/180,s=e.gamma*Math.PI/180,r=screen.orientation&&screen.orientation.angle||0,a=-Math.cos(i)*Math.sin(s),o=Math.sin(i);this.hasTilt=!0,this.rawTilt=Math.asin(_h(r===90?o:r===270?-o:-a,-1,1))})}ask(){try{!en&&window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission&&DeviceOrientationEvent.requestPermission().catch(()=>{})}catch{}}calibrate(){this.set.zero=_h(this.rawTilt,-.6,.6)}poll(t){let e={},i={lx:0,ly:0,rx:0,lt:0,rt:0},s=null,r={};if(en){let u=en.poll().split("|");this.rawTilt=+u[0],this.hasTilt=u[1]==="1",i={lx:+u[2],ly:+u[3],rx:+u[4],lt:+u[5],rt:+u[6]};let f=+u[7],d=+u[8];nb.forEach((m,v)=>{f>>v&1&&(e[m]=1),d>>v&1&&(r[m]=1)}),s=u.slice(9).join("|")||null}else if(navigator.getGamepads){let u=null;try{u=[...navigator.getGamepads()].find(f=>f&&f.connected&&f.buttons.length>9)}catch{}if(u){let f=d=>u.buttons[d]?u.buttons[d].value||+u.buttons[d].pressed:0;s=u.id,i={lx:u.axes[0]||0,ly:u.axes[1]||0,rx:u.axes[2]||0,lt:f(6),rt:f(7)},[["a",0],["b",1],["x",2],["y",3],["lb",4],["rb",5],["view",8],["menu",9],["up",12],["down",13],["left",14],["right",15]].forEach(([d,m])=>{f(m)>.5&&(e[d]=1)});for(let d in e)this.prev[d]||(r[d]=1)}}this.prev=e,this.pad=s;let a=u=>Math.abs(u)<.12?0:(u-Math.sign(u)*.12)/.88;for(let u of["lx","ly","rx"])i[u]=a(i[u]);(Object.keys(e).some(u=>u!=="back")||Math.abs(i.lx)>.25||Math.abs(i.ly)>.25||i.rt>.3||i.lt>.3)&&(this.mode="pad");let o=this.keys,l=this.keyHit;(l.Enter||l.Space)&&(r.a=1),l.Escape&&(r.b=1,r.menu=1),(l.KeyX||l.Space)&&(r.x=1),l.KeyC&&(r.y=1),l.KeyB&&(r.b=1),l.KeyP&&(r.menu=1);for(let[u,f]of[["up","ArrowUp"],["down","ArrowDown"],["left","ArrowLeft"],["right","ArrowRight"]])l[f]&&(r[u]=1),o[f]&&(e[u]=1);this.keyHit={},Object.assign(r,this.touchHit),this.touchHit={};let c={up:i.ly<-.55,down:i.ly>.55,left:i.lx<-.55,right:i.lx>.55};this.nav={};for(let u in c){let f=c[u]||e[u],d=this.menuHeld[u]||0;(r[u]||f&&!d)&&(this.nav[u]=1);let m=f?d+t:0;f&&m>.42&&Math.floor(m/.13)>Math.floor(d/.13)&&(this.nav[u]=1),this.menuHeld[u]=m}this.held=e,this.hit=r,this.ax=i;let h=this.rawTilt-(this.set.zero||0);this.tilt+=(h-this.tilt)*(1-Math.exp(-t*22))}drive(){let t=this.keys,e=this.set,i=this.mode==="pad",s=this.mode==="keys",r={thrust:0,steer:0,abL:0,abR:0};if(i){let a=this.ax.lx+(this.held.right?1:0)-(this.held.left?1:0);a=_h(a,-1,1),r.steer=Math.sign(a)*Math.abs(a)**1.5,r.thrust=Math.max(this.ax.rt,this.held.a?1:0),e.auto&&(r.thrust=1),r.abL=this.held.lb?1:0,r.abR=this.held.rb?1:0,this.ax.lt>.1&&(r.abL=Math.max(r.abL,this.ax.lt),r.abR=Math.max(r.abR,this.ax.lt),r.thrust*=1-this.ax.lt*.8)}else if(s)r.steer=(t.ArrowRight||t.KeyD?1:0)-(t.ArrowLeft||t.KeyA?1:0),r.thrust=t.ArrowUp||t.KeyW?1:0,r.abL=t.KeyQ?1:0,r.abR=t.KeyE?1:0;else{let a=[.62,.46,.33,.24][e.sens]||.4,o=this.tilt,l=.022,c=Math.abs(o)<l?0:(o-Math.sign(o)*l)/a;c=_h(c,-1,1);let h=this.touch,u=h.l&&h.r;r.thrust=u?.1:1,e.steer===1?(r.steer=u?0:(h.r?1:0)-(h.l?1:0),r.abL=r.abR=u?1:0):(r.steer=Math.sign(c)*Math.abs(c)**1.25,r.abL=h.l?1:0,r.abR=h.r?1:0)}return r}buzz(t,e=1){if(this.set.buzz)try{en?en.buzz(t,Math.round(e*100),this.mode==="pad"):this.mode!=="pad"&&navigator.vibrate&&navigator.vibrate(t)}catch{}}lock(t){try{en&&en.lockRotation(t)}catch{}}share(t){try{if(en)return en.share(t),!0;if(navigator.share)return navigator.share({text:t}).catch(()=>{}),!0}catch{}return!1}open(t){try{en?en.open(t):window.open(t,"_blank")}catch{}}fromStore(){try{return!!(en&&en.fromStore&&en.fromStore())}catch{return!1}}link(){try{return en&&en.link?en.link():""}catch{return""}}quit(){try{en&&en.quit()}catch{}}},Vi=!!en;var ib={rust:{bpm:172,root:41,chords:[[0,3,7,10],[-4,0,3,7],[-2,2,5,9],[-5,-1,2,7]],arp:[0,7,12,15,7,12,19,12],kick:[0,10],snare:[4,12],ghost:[7,15],bass:[[0,3],[6,2],[10,4]],lead:[[0,19,6],[6,17,4],[10,15,6],[16,14,8],[26,10,5]],bright:1},cinder:{bpm:142,root:40,chords:[[0,7,12,15],[1,8,13,17],[0,7,12,15],[-2,5,10,13]],arp:[0,0,12,0,1,0,13,7],kick:[0,4,8,12],snare:[4,12],ghost:[14],bass:[[2,2],[3,1],[6,2],[10,2],[11,1],[14,2]],lead:[[0,12,3],[4,13,3],[8,12,6],[16,19,4],[22,17,8]],bright:.7},glass:{bpm:174,root:38,chords:[[0,7,10,14],[3,7,10,17],[-4,3,7,12],[-2,5,9,12]],arp:[0,14,10,7,14,19,10,22],kick:[0,10],snare:[4,12],ghost:[9],bass:[[0,6],[8,2],[10,5]],lead:[[0,26,10],[12,24,4],[16,22,8],[24,19,8]],bright:1.2},town:{bpm:124,root:38,chords:[[0,7,12,15],[0,6,12,15],[-2,5,10,13],[1,8,13,17]],arp:[0,12,0,13,0,12,6,7],kick:[0,3,8,11],snare:[4,12],ghost:[6,15],bass:[[0,2],[3,1],[6,2],[8,2],[11,3]],lead:[[0,12,5],[7,13,3],[12,9,4],[18,7,6],[26,6,5]],bright:.75},menu:{bpm:112,root:41,chords:[[0,7,10,15],[-4,3,7,12],[-2,5,10,14],[0,5,10,12]],arp:[0,7,12,19,15,12,7,10],kick:[0,7,10],snare:[8],ghost:[],bass:[[0,6],[10,4]],lead:[[0,22,12],[16,19,12]],bright:.6,soft:1}},ba=n=>440*2**((n-69)/12);async function sb(n,t=32e3){let e=n.soft?8:24,i=60/n.bpm/4,s=i*16,r=e*s,a=2.5,o=new OfflineAudioContext(2,Math.ceil((r+a)*t),t),l=o.createDynamicsCompressor();l.threshold.value=-14,l.ratio.value=4,l.connect(o.destination);let c=o.createGain();c.gain.value=n.soft?.45:.95,c.connect(l);let h=o.createGain();h.connect(l);let u=o.createDelay(1),f=o.createGain(),d=o.createGain();u.delayTime.value=i*3,f.gain.value=.42,d.gain.value=.5,u.connect(f),f.connect(u),u.connect(d),d.connect(h);let m=o.createBuffer(1,t,t),v=m.getChannelData(0);for(let y=0;y<t;y++)v[y]=Math.random()*2-1;let g=(y,b,R,P,L)=>{let F=o.createGain();return F.gain.setValueAtTime(1e-4,y),F.gain.linearRampToValueAtTime(R,y+b),F.gain.exponentialRampToValueAtTime(8e-4,y+b+P),F.connect(L),F},x=(y,b,R,P,L,F=0)=>{let k=o.createOscillator();return k.type=y,k.frequency.setValueAtTime(b,R),k.detune.value=F,k.connect(L),k.start(R),k.stop(R+P+.05),k},S=(y,b,R,P,L,F)=>{let k=o.createBufferSource();k.buffer=m,k.loop=!0;let B=o.createBiquadFilter();B.type=R,B.frequency.value=P,B.Q.value=L,k.connect(B),B.connect(F),k.start(y,Math.random()*.7),k.stop(y+b+.05)},D=y=>{x("sine",165,y,.32,g(y,.002,1,.3,c)).frequency.exponentialRampToValueAtTime(44,y+.09),S(y,.02,"highpass",2500,.5,g(y,.001,.25,.02,c)),h.gain.setValueAtTime(.38,y),h.gain.linearRampToValueAtTime(1,y+i*2.6)},A=(y,b)=>{S(y,.2,"bandpass",2100,.6,g(y,.001,.85*b,.16,c)),x("triangle",205,y,.12,g(y,.001,.5*b,.1,c)).frequency.exponentialRampToValueAtTime(150,y+.08)},M=(y,b,R)=>S(y,R,"highpass",8200,.8,g(y,.001,.2*b,R,c));for(let y=0;y<e;y++){let b=y*s,R=Math.floor(y/4)%6,P=!n.soft&&R===3,L=R>=4||n.soft,F=n.chords[(n.soft?y>>1:y)%4],k=y%8===7;if(!P||y%4===3)for(let B of n.kick)D(b+B*i);if(!P){for(let B of n.snare)A(b+B*i,1);for(let B of n.ghost)A(b+B*i,.28)}if(k)for(let B=10;B<16;B++)A(b+B*i,.25+(B-10)*.12);if(!n.soft)for(let B=0;B<16;B++)(!P||B%4===2)&&M(b+B*i,B%4===2?1:.42,B%4===2?.11:.035);if(!P)for(let[B,N]of n.bass){let q=b+B*i,z=N*i,j=ba(n.root-12+F[0]),ut=o.createBiquadFilter();ut.type="lowpass",ut.Q.value=n.soft?2:7;let yt=(n.soft?300:480+900*((y*7+B)%5)/5)*n.bright;ut.frequency.setValueAtTime(yt*1.8,q),ut.frequency.exponentialRampToValueAtTime(Math.max(90,yt*.32),q+z);let Rt=o.createGain();Rt.gain.setValueAtTime(0,q),Rt.gain.linearRampToValueAtTime(.3,q+.008),Rt.gain.setValueAtTime(.3,q+z*.8),Rt.gain.linearRampToValueAtTime(0,q+z),ut.connect(Rt),Rt.connect(h),x("sawtooth",j,q,z,ut,-14),x("sawtooth",j,q,z,ut,13),x("square",j/2,q,z,ut)}if(R>=1||n.soft)for(let B=0;B<16;B++){if(n.soft&&B%2)continue;let N=b+B*i,q=n.root+24+F[0]+n.arp[(B+y%2*3)%8],z=o.createBiquadFilter();z.type="lowpass",z.Q.value=5;let j=(P?700+y%4*700:1700)*n.bright;z.frequency.setValueAtTime(j*2,N),z.frequency.exponentialRampToValueAtTime(j*.4,N+.13);let ut=o.createStereoPanner();ut.pan.value=B%2?.45:-.45;let yt=g(N,.004,.085,.16,ut);ut.connect(h),ut.connect(u),z.connect(yt),x("sawtooth",ba(q),N,.18,z),x("square",ba(q),N,.18,z,9)}if(P||L||R===2){let B=o.createBiquadFilter();B.type="lowpass",B.frequency.setValueAtTime(500*n.bright,b),B.frequency.linearRampToValueAtTime(1500*n.bright,b+s);let N=o.createGain();N.gain.setValueAtTime(0,b),N.gain.linearRampToValueAtTime(.05,b+.12),N.gain.setValueAtTime(.05,b+s*.9),N.gain.linearRampToValueAtTime(0,b+s*1.08),B.connect(N),N.connect(h);for(let q of F)for(let z of[-11,10])x("sawtooth",ba(n.root+12+q),b,s*1.08,B,z)}if((L||P)&&y%2===0)for(let[B,N,q]of n.lead){let z=b+B*i,j=o.createBiquadFilter();j.type="lowpass",j.frequency.value=2600*n.bright;let ut=g(z,.02,.095,q*i*1.2,h);ut.connect(u),j.connect(ut),x("sawtooth",ba(n.root+12+N),z,q*i*1.2,j,-7),x("sawtooth",ba(n.root+12+N),z,q*i*1.2,j,7)}}let T=await o.startRendering(),p=Math.round(r*t),_=new AudioBuffer({numberOfChannels:2,length:p,sampleRate:t});for(let y=0;y<2;y++){let b=T.getChannelData(y),R=_.getChannelData(y);R.set(b.subarray(0,p));for(let P=p;P<b.length;P++)R[P-p]+=b[P]}return _}var Mh=class{constructor(t){this.vol=t,this.cache={}}start(){if(this.c){this.c.state==="suspended"&&!this.held&&this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t({latencyHint:"interactive"});this.master=e.createDynamicsCompressor(),this.master.threshold.value=-10,this.master.ratio.value=6,this.master.connect(e.destination),this.mus=e.createGain(),this.fx=e.createGain(),this.mus.connect(this.master),this.fx.connect(this.master),this.voice=e.createGain(),this.voice.gain.value=1.2,this.voice.connect(this.master),this.setVol(this.vol);let i=this.nb=e.createBuffer(1,e.sampleRate*2,e.sampleRate),s=i.getChannelData(0);for(let l=0;l<s.length;l++)s[l]=Math.random()*2-1;let r=this.eng={g:e.createGain(),lp:e.createBiquadFilter(),o:[],wind:e.createGain(),wf:e.createBiquadFilter(),sc:e.createGain()};r.g.gain.value=0,r.lp.type="lowpass",r.lp.Q.value=3,r.lp.connect(r.g),r.g.connect(this.fx);for(let[l,c,h]of[["sawtooth",1,.3],["sawtooth",1.507,.2],["triangle",3.01,.22],["sine",.5,.5]]){let u=e.createOscillator(),f=e.createGain();u.type=l,f.gain.value=h,u.connect(f),f.connect(r.lp),u.start(),r.o.push([u,c])}let a=l=>{let c=e.createBufferSource();c.buffer=i,c.loop=!0,c.connect(l),c.start()};r.wind.gain.value=0,r.wf.type="bandpass",r.wf.Q.value=.7,r.wf.connect(r.wind),r.wind.connect(this.fx),a(r.wf);let o=e.createBiquadFilter();o.type="bandpass",o.frequency.value=3100,o.Q.value=1.4,o.connect(r.sc),r.sc.gain.value=0,r.sc.connect(this.fx),a(o),this.want&&this.play(this.want)}setVol(t){this.vol=t,this.c&&(this.mus.gain.value=t.music/10*.6*(this.low?.5:1),this.fx.gain.value=t.fx/10*.8)}duck(t){this.low=t,this.setVol(this.vol)}hold(t){this.held=t,this.c&&(t?this.c.suspend():this.c.resume())}async play(t){if(this.want=t,!this.c)return;if(!this.cache[t]){if(t!=="menu")for(let r in this.cache)r!=="menu"&&delete this.cache[r];this.cache[t]=sb(ib[t]).catch(()=>null)}let e=await this.cache[t];if(this.want!==t||!e||this.now===t)return;this.stopMusic(),this.now=t;let i=this.src=this.c.createBufferSource(),s=this.sg=this.c.createGain();i.buffer=e,i.loop=!0,i.connect(s),s.connect(this.mus),s.gain.setValueAtTime(0,this.c.currentTime),s.gain.linearRampToValueAtTime(1,this.c.currentTime+.4),i.start()}stopMusic(){if(this.src){let t=this.c.currentTime;this.sg.gain.cancelScheduledValues(t),this.sg.gain.setTargetAtTime(0,t,.15),this.src.stop(t+.8),this.src=null,this.now=null}}engine(t,e,i,s,r){if(!this.c)return;let a=this.eng,o=this.c.currentTime,l=.06,c=46+e*105+(s?34:0);for(let[h,u]of a.o)h.frequency.setTargetAtTime(c*u,o,l);a.lp.frequency.setTargetAtTime(260+e*1500+i*700+(s?1800:0),o,l),a.g.gain.setTargetAtTime(t?.12+i*.1+(s?.06:0):0,o,l),a.wf.frequency.setTargetAtTime(300+e*1500,o,l),a.wind.gain.setTargetAtTime(t?e*e*.24:0,o,l),a.sc.gain.setTargetAtTime(t?r*.2:0,o,.02)}n(t,e,i,s,r,a=0,o=.8,l=0){let c=this.c,h=c.currentTime+l,u=c.createBufferSource(),f=c.createBiquadFilter(),d=c.createGain(),m=c.createStereoPanner();u.buffer=this.nb,f.type=e,f.Q.value=o,f.frequency.setValueAtTime(i,h),f.frequency.exponentialRampToValueAtTime(s,h+t),d.gain.setValueAtTime(r,h),d.gain.exponentialRampToValueAtTime(.001,h+t),m.pan.value=a,u.connect(f),f.connect(d),d.connect(m),m.connect(this.fx),u.start(h,Math.random()),u.stop(h+t)}o(t,e,i,s,r,a=0,o=0){let l=this.c,c=l.currentTime+a,h=l.createOscillator(),u=l.createGain(),f=l.createStereoPanner();h.type=e,h.frequency.setValueAtTime(i,c),h.frequency.exponentialRampToValueAtTime(s,c+t),u.gain.setValueAtTime(1e-4,c),u.gain.linearRampToValueAtTime(r,c+.006),u.gain.exponentialRampToValueAtTime(.001,c+t),f.pan.value=o,h.connect(u),u.connect(f),f.connect(this.fx),h.start(c),h.stop(c+t+.02)}sfx(t,e=1,i=0){if(!this.c||this.c.state!=="running"||e<.03)return;let s={move:()=>this.o(.05,"square",620,560,.08),ok:()=>{this.o(.07,"square",520,520,.1),this.o(.14,"square",1040,1040,.1,.06)},back:()=>this.o(.1,"square",420,300,.09),count:()=>this.o(.22,"square",440,440,.22),go:()=>{this.o(.6,"square",880,880,.24),this.o(.6,"sawtooth",440,440,.16)},boost:()=>{this.n(.7,"bandpass",500,5200,.6*e,i),this.o(.5,"sawtooth",110,520,.2*e,0,i)},pickup:()=>{for(let r=0;r<3;r++)this.o(.1,"triangle",660*1.26**r,660*1.26**r,.24,r*.05)},absorb:()=>this.o(.4,"triangle",380,1200,.25),wall:()=>{this.n(.28,"lowpass",1700,120,1*e,i),this.o(.18,"sine",130,48,.7*e,0,i)},bump:()=>{this.n(.14,"bandpass",900,300,.7*e,i),this.o(.12,"sine",170,70,.4*e,0,i)},slam:()=>{this.n(.22,"lowpass",2600,200,.9*e,i),this.o(.22,"square",190,60,.35*e,0,i)},takedown:()=>{this.o(.5,"sawtooth",220,880,.2),this.o(.7,"square",330,660,.14,.12),this.o(.9,"sine",110,40,.8)},land:()=>{this.o(.25,"sine",100,38,.6*e),this.n(.2,"lowpass",700,120,.35*e)},lance:()=>{this.n(.9,"bandpass",3200,500,.6*e,i,2),this.o(.5,"sawtooth",900,120,.2*e,0,i)},mines:()=>{for(let r=0;r<3;r++)this.o(.09,"square",240,150,.2*e,r*.08,i)},shield:()=>{this.o(.7,"sine",300,900,.3*e),this.o(.7,"sine",303,910,.3*e)},wave:()=>{this.o(1.4,"sine",90,28,.9*e,0,i),this.n(1.2,"lowpass",900,90,.8*e,i)},turbo:()=>{this.n(1.4,"bandpass",300,6200,.8*e,i),this.o(1.1,"sawtooth",80,640,.24*e,0,i)},hit:()=>{this.n(.7,"lowpass",3800,90,1.1*e,i),this.o(.5,"sine",120,32,.9*e,0,i)},wreck:()=>{this.n(1.6,"lowpass",4600,60,1.3*e,i),this.o(1.1,"sine",95,24,1*e,0,i)},lap:()=>{this.o(.12,"square",784,784,.16),this.o(.3,"square",1175,1175,.16,.1)},finish:()=>{[0,4,7,12].forEach((r,a)=>this.o(.5,"square",523*2**(r/12),523*2**(r/12),.15,a*.11))},warn:()=>{this.o(.09,"square",980,980,.12),this.o(.09,"square",980,980,.12,.14)},by:()=>this.n(.5,"bandpass",1900,500,.4*e,i,1.5)}[t];s&&s()}};Sh();var O0=(n,t,e)=>Math.max(t,Math.min(e,n)),Th=class{constructor(t,e,i){this.net=t,this.sound=e,this.note=i,this.on=!1,this.mic=!0,this.peers=new Map,this.muted=new Set,this.servers=null,this.early=[]}async start(){if(!(this.on||this.busy)){this.busy=!0;try{if(!navigator.mediaDevices||!window.RTCPeerConnection)throw new Error("none");if(this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:1}}),!this.net.live){this.stream.getTracks().forEach(t=>t.stop());return}this.track=this.stream.getAudioTracks()[0],this.mic=!0,this.on=!0,this.sound.start(),this.sound.duck(!0),this.net.send({t:"voice",on:1})}catch(t){this.note(t.name==="NotAllowedError"?"Voice needs the microphone. Allow it for Perigee in your phone\u2019s settings.":t.message==="none"?"Voice chat isn\u2019t supported on this phone.":"Could not open the microphone.")}finally{this.busy=!1}}}stop(){if(this.on){this.on=!1,this.net.send({t:"voice",on:0});for(let t of[...this.peers.keys()])this.drop(t);this.stream&&this.stream.getTracks().forEach(t=>t.stop()),this.stream=this.track=null,this.servers=null,this.early=[],this.sound.duck(!1)}}setMic(t){this.mic=t,this.apply()}hush(t){this.asleep=t,this.apply()}apply(){this.track&&(this.track.enabled=this.mic&&!this.asleep)}sync(t,e){if(!this.on||!this.servers)return;let i=this.net.id,s=new Set(t.filter(r=>r.voice&&r.id!==i&&!e(r.u)).map(r=>r.id));for(let r of[...this.peers.keys()])s.has(r)||this.drop(r);for(let r of s)!this.peers.has(r)&&i<r&&this.peer(r,!0);this.want=s;for(let r of this.early.splice(0))this.signal(r)}peer(t,e){let i=new RTCPeerConnection({iceServers:this.servers}),s={pc:i,near:!0,level:0,queue:[]};return this.peers.set(t,s),s.sender=i.addTrack(this.track,this.stream),i.onicecandidate=r=>{r.candidate&&this.net.send({t:"rtc",to:t,d:{c:r.candidate.toJSON()}})},i.ontrack=r=>this.hear(s,r.streams[0]||new MediaStream([r.track])),i.onconnectionstatechange=()=>{if(this.peers.get(t)===s){if(i.connectionState==="connected"){s.ok=!0;try{let r=s.sender.getParameters();r.encodings&&r.encodings[0]&&(r.encodings[0].maxBitrate=24e3,s.sender.setParameters(r).catch(()=>{}))}catch{}}i.connectionState==="failed"&&(s.ok=!1,this.net.id<t?(this.drop(t),setTimeout(()=>{this.on&&this.want&&this.want.has(t)&&!this.peers.has(t)&&this.peer(t,!0)},3e3)):this.drop(t))}},e&&i.createOffer().then(r=>i.setLocalDescription(r)).then(()=>this.net.send({t:"rtc",to:t,d:{s:i.localDescription}})).catch(()=>this.drop(t)),s}async signal(t){if(!this.on)return;if(!this.servers||!this.want){this.early.length<60&&this.early.push(t);return}if(!this.want.has(t.f))return;let e=t.d||{},i=this.peers.get(t.f);try{if(e.s&&e.s.type==="offer")i&&this.drop(t.f),i=this.peer(t.f,!1),await i.pc.setRemoteDescription(e.s),await i.pc.setLocalDescription(await i.pc.createAnswer()),this.net.send({t:"rtc",to:t.f,d:{s:i.pc.localDescription}});else if(e.s&&i)await i.pc.setRemoteDescription(e.s);else if(e.c&&i){if(!i.pc.remoteDescription){i.queue.push(e.c);return}await i.pc.addIceCandidate(e.c)}if(i&&i.pc.remoteDescription)for(let s of i.queue.splice(0))await i.pc.addIceCandidate(s)}catch{}}hear(t,e){let i=this.sound.c;t.el=new Audio,t.el.srcObject=e,t.el.muted=!0,t.el.play().catch(()=>{}),i&&(t.src=i.createMediaStreamSource(e),t.gain=i.createGain(),t.gain.gain.value=0,t.pan=i.createStereoPanner(),t.an=i.createAnalyser(),t.an.fftSize=256,t.buf=new Uint8Array(128),t.src.connect(t.an),t.src.connect(t.gain),t.gain.connect(t.pan),t.pan.connect(this.sound.voice))}drop(t){let e=this.peers.get(t);if(e){this.peers.delete(t),e.pc.onconnectionstatechange=null;try{e.pc.close()}catch{}e.src&&(e.src.disconnect(),e.gain.disconnect(),e.pan.disconnect()),e.el&&(e.el.srcObject=null)}}update(t){if(!this.on)return;let e=this.sound.c?this.sound.c.currentTime:0;for(let[i,s]of this.peers){let r=t(i),a=r?r.d:0,o=s.near?a<320:a<260;if(o!==s.near&&(s.near=o,s.sender.replaceTrack(o?this.track:null).catch(()=>{})),s.gain){let l=this.muted.has(i)?0:r?O0(1-(a-25)/200,0,1)**1.4:1;s.gain.gain.setTargetAtTime(l*1.5,e,.08),s.pan.pan.setTargetAtTime(r?O0(r.x/16,-.85,.85):0,e,.08),s.an.getByteTimeDomainData(s.buf);let c=0;for(let h of s.buf)c=Math.max(c,Math.abs(h-128));s.level=Math.max(c/128,s.level*.8)}}}talking(t){let e=this.peers.get(t);return!!e&&e.level>.06&&!this.muted.has(t)}};Sh();Po();var nr=(n,t,e,i)=>(n=+n,Number.isFinite(n)?Math.min(e,Math.max(t,n)):i),rb=["rust","cinder","glass"];function B0(n){if(!n||!Array.isArray(n.points)||n.points.length<6||n.points.length>60)return null;let t={theme:rb.includes(n.theme)?n.theme:"rust",laps:Math.round(nr(n.laps,1,6,3)),wall:nr(n.wall,.5,1.6,1),rocks:nr(n.rocks,0,2,1),arches:n.arches!==!1,pit:[-250,-104]};return t.points=n.points.map(e=>{let i={x:Math.round(nr(e.x,-4e3,4e3,0)),z:Math.round(nr(e.z,-4e3,4e3,0)),y:Math.round(nr(e.y,-200,300,0)),w:Math.round(nr(e.w,10,18,14))};return e.tun&&(i.tun=1),e.cut&&(i.cut=1,e.ctun&&(i.ctun=1),i.cel=Math.round(nr(e.cel,-8,10,6))),i}),t}Sr();var qn={get(n,t){try{let e=JSON.parse(localStorage.getItem("perigee."+n));return e===null?t:e}catch{return t}},set(n,t){try{t===null?localStorage.removeItem("perigee."+n):localStorage.setItem("perigee."+n,JSON.stringify(t))}catch{}}},ab=()=>{let n=crypto.getRandomValues(new Uint8Array(16));return Array.from(n,t=>t.toString(16).padStart(2,"0")).join("")},Eh=class{constructor(t,e){this.native=t,this.changed=e,this.me=qn.get("me",null),this.tok=t?qn.get("tok",""):""}async call(t,e){let i={};this.tok&&(i.Authorization="Bearer "+this.tok),e&&(i["Content-Type"]="application/json",this.native&&(e={...e,app:1}));let s=new AbortController,r=setTimeout(()=>s.abort(),12e3),a,o={};try{a=await fetch(bn+"/api/"+t,{method:e?"POST":"GET",headers:i,body:e&&JSON.stringify(e),signal:s.signal,cache:"no-store"});try{o=await a.json()}catch{}}catch{let c=new Error("Can\u2019t reach the server. Check your connection.");throw c.off=!0,c}finally{clearTimeout(r)}if(!a.ok){let l=new Error(o.error||"Something went wrong. Try again.");throw l.status=a.status,a.status>=500&&(l.off=!0),l}return o}set(t){this.me=t||null,qn.set("me",this.me),t||(this.tok="",qn.set("tok",null)),this.changed()}took(t){return t.token&&(this.tok=t.token,qn.set("tok",t.token)),this.set(t.user),t}async version(){return(await fetch(bn+"/version.json",{cache:"no-store"})).json()}async sync(){if(!(this.native&&!this.tok))try{let{user:t}=await this.call("me");(t||this.me)&&this.set(t),t&&await this.flush()}catch{}}async out(){try{await this.call("logout",{})}catch{}qn.set("queue",null),this.set(null)}get ship(){return this.me&&bf(this.me.ship)?this.me.ship:""}get pilot(){return this.me&&this.me.pilot||""}push(t){this.me&&(Object.assign(this.me,t),this.want={...this.want,...t},clearTimeout(this.pt),this.pt=setTimeout(async()=>{let e=this.want;this.want=null;try{this.set((await this.call("me",e)).user)}catch{}},1400))}async result(t){if(!this.me)return null;let e=qn.get("queue",[]);return e.push({...t,id:ab(),at:Date.now(),who:this.me.username}),qn.set("queue",e.slice(-40)),this.flush()}async flush(){let t=qn.get("queue",[]),e=this.me?t.filter(i=>i.who===this.me.username):[];if(!e.length||this.busy)return null;this.busy=!0;try{let i=await this.call("results",{list:e.map(({who:r,...a})=>a)}),s=new Set(e.map(r=>r.id));return qn.set("queue",qn.get("queue",[]).filter(r=>!s.has(r.id))),this.me&&(this.me.stats.xp=i.xp),i}catch(i){return i.off||qn.set("queue",t.filter(s=>!e.includes(s))),null}finally{this.busy=!1}}},ob={rust:"Red desert world",cinder:"Volcanic moon",glass:"Frozen moon"},z0=n=>{let t=B0(n);return t&&/^(t\d+-\d+|draft)$/.test(n.id)?{...t,id:n.id,name:String(n.name||"Track").slice(0,22),place:`${ob[t.theme]}, built by ${String(n.by||"you").slice(0,14)}`,custom:1,len:n.len}:null},pn={list:[...js],extra:{},use(n){this.list=[...js,...n.map(z0).filter(Boolean)]},load(){this.use(qn.get("tracks",[]))},async refresh(){let n=new AbortController,t=setTimeout(()=>n.abort(),9e3);try{let e=await fetch(bn+"/api/tracks",{signal:n.signal});if(!e.ok)return;let{tracks:i}=await e.json();Array.isArray(i)&&(qn.set("tracks",i),this.use(i))}catch{}finally{clearTimeout(t)}},add(n){let t=z0(n);return t&&(this.extra[t.id]=t),t},find(n){return this.list.find(t=>t.id===n)||this.extra[n]||null},step(n,t){let e=this.extra.draft&&n==="draft"?[this.extra.draft,...this.list]:this.list,i=Math.max(0,e.findIndex(s=>s.id===n));return e[(i+t+e.length)%e.length].id},draft(){let n=qn.get("draft",null);return n?this.add({...n,id:"draft",by:"you"}):null}};var Ph={};cd(Ph,{COST:()=>Lr,CREW:()=>Ma,EVENTS:()=>ko,PARTS:()=>Ir,PLACES:()=>Rf,ROUTES:()=>Ch,SCALE:()=>Rh,STREETS:()=>Cf,buy:()=>Df,enter:()=>If,fresh:()=>Oo,goal:()=>Sa,judge:()=>G0,open:()=>wa,ordinal:()=>H0,outfit:()=>V0,settle:()=>Lf,tidy:()=>Bo,trackDef:()=>Pf,venue:()=>zo});Sr();var{S:Rh,P:Rf,streets:Cf,routes:Ch}=uh,lb={strip:"Guildford Street",abbey:"Abbey Green",bridge:"Chertsey Bridge",hill:"St Ann\u2019s Hill",curfew:"The long way round"},Ma={skid:{name:"Skid",ship:"1.0.0.2.0.14.8d8a86.7a4a2a.17181c.ffb07a.5.6.5.4",pilot:"1.6.0.0.2.3.0.3.0.1.4.7a4a2a.8d8a86"},nix:{name:"Nix",ship:"1.2.0.3.2.31.7b4bd6.17181c.b8f03a.b8f03a.6.6.6.4",pilot:"1.7.7.6.4.3.0.0.0.0.1.7b4bd6.b8f03a"},dregs:{name:"Dregs",ship:"1.3.4.0.5.66.7a4a2a.8d8a86.17181c.ffb07a.4.4.5.10",pilot:"1.6.8.5.2.2.2.0.0.2.4.7a4a2a.17181c"},vex:{name:"Auntie Vex",ship:"1.0.2.4.3.80.ff5f9e.17181c.f2efe8.ff5f9e.6.7.6.4",pilot:"1.7.6.5.4.2.0.1.0.2.3.ff5f9e.17181c"},grubb:{name:"Grubb",ship:"1.3.4.1.6.40.1f8a4c.17181c.f7c81e.f7c81e.6.5.5.8",pilot:"1.6.3.2.2.1.2.0.1.1.0.1f8a4c.f7c81e"},mossop:{name:"Brother Mossop",ship:"1.1.1.5.1.6.0f3d33.f2efe8.b8f03a.b8f03a.7.6.7.4",pilot:"1.6.0.5.3.0.2.0.0.0.5.0f3d33.f2efe8"},weir:{name:"Mother Weir",ship:"1.2.1.4.4.70.1d2a6b.2ec4d6.f2efe8.2ec4d6.7.6.6.5",pilot:"1.7.6.5.2.4.0.1.0.1.2.1d2a6b.2ec4d6"},toll:{name:"The Toller",ship:"1.3.3.3.3.1.c01f3c.17181c.f2efe8.ff4a1c.6.5.6.7",pilot:"1.7.0.0.1.2.1.0.2.2.1.c01f3c.17181c"},blanche:{name:"Blanche",ship:"1.1.2.5.1.99.f2efe8.c01f3c.17181c.ff4a1c.8.7.6.3",pilot:"1.7.4.7.4.3.0.0.0.3.3.f2efe8.c01f3c"}},ko=[{id:"dash",at:"strip",name:"Newcomer\u2019s dash",kind:"race",cls:3,laps:1,top:3,field:["skid","nix","dregs"],ai:1.02,pay:250,who:"skid",say:"New here? Nobody drives Guildford Street sober. Or slowly."},{id:"bins",at:"strip",name:"Bin day",kind:"wreck",cls:0,laps:2,goal:2,field:["dregs","skid","nix","vex","grubb"],ai:.95,pay:350,who:"dregs",say:"Knock two of us into the scenery and I\u2019ll pay you to stop."},{id:"monk",at:"abbey",name:"Matins",kind:"time",cls:3,laps:3,goal:48.5,field:[],pay:400,who:"mossop",say:"The abbey has stood in ruins for ages. Let us see if you can stand a lap.",need:1},{id:"grubb",at:"abbey",name:"Grubb\u2019s wager",kind:"duel",cls:0,laps:2,field:["grubb"],ai:1.06,pay:500,who:"grubb",say:"Your scrap against mine. I should warn you, mine used to be other people\u2019s.",need:2},{id:"toll",at:"bridge",name:"Toll dodgers",kind:"race",cls:0,laps:1,top:2,field:["toll","vex","skid","dregs","nix"],ai:1.07,pay:700,who:"toll",say:"Cross my bridge and you pay. Cross it first and I pay. Those are the rules.",need:3},{id:"hill",at:"hill",name:"Up the hill",kind:"time",cls:0,laps:2,goal:46,field:[],pay:700,who:"nix",say:"They say there\u2019s a witch at the top. She has never set a lap time, though.",need:4},{id:"weir",at:"bridge",name:"Weir\u2019s crossing",kind:"duel",cls:0,laps:1,field:["weir"],ai:1.1,pay:900,who:"weir",say:"I was racing this river when it still had water in it, dear.",need:5},{id:"fete",at:"strip",name:"Black Cherry riot",kind:"wreck",cls:1,laps:2,goal:3,field:["grubb","vex","toll","dregs","skid","nix"],ai:.97,pay:1100,who:"vex",say:"The town fair starts when somebody\u2019s ship lands in the tombola.",need:6},{id:"witch",at:"hill",name:"Witching hour",kind:"race",cls:1,laps:2,top:1,field:["mossop","weir","toll","vex","nix","grubb"],ai:1.05,pay:1400,who:"mossop",say:"We have all decided to be quite unpleasant tonight.",need:7},{id:"bell",at:"curfew",name:"The curfew bell",kind:"duel",cls:1,laps:1,field:["blanche"],ai:1.05,pay:3e3,who:"blanche",boss:1,say:"When my bell rings, this whole town goes dark. I have never once been late to ring it. Beat me there, and the streets are yours.",need:9}],Ir=[["speed","Engine","Top speed"],["accel","Thrusters","Getting up to speed"],["handling","Fins","Grip and turning"],["shield","Plating","Tougher against hits"]],Lr=[150,300,550,900,1400],Oo=()=>({v:1,rev:0,cash:100,lv:{speed:0,accel:0,handling:0,shield:0},won:[],runs:0}),Ah=(n,t,e)=>Math.min(e,Math.max(t,Math.round(+n)||0));function Bo(n){if(typeof n=="string")try{n=JSON.parse(n)}catch{return null}if(!n||typeof n!="object"||!n.lv)return null;let t=Oo();t.rev=Ah(n.rev,0,1e6),t.cash=Ah(n.cash,0,1e6),t.runs=Ah(n.runs,0,1e6);for(let e in t.lv)t.lv[e]=Ah(n.lv[e],0,5);return t.won=ko.map(e=>e.id).filter(e=>Array.isArray(n.won)&&n.won.includes(e)),t}var wa=(n,t)=>n.won.length>=(t.need||0),zo=n=>lb[n.at],H0=n=>["","1st","2nd","3rd","4th","5th","6th","7th","8th"][n],Sa=n=>n.kind==="race"?n.top===1?"Finish first":`Finish in the top ${n.top}`:n.kind==="duel"?`Beat ${Ma[n.field[0]].name}`:n.kind==="time"?`Fly a lap in under ${n.goal} seconds`:`Wreck ${n.goal} rivals before the finish`,Pf=n=>({theme:"town",id:"c-"+n.at,name:zo(n),place:"Cerotis",career:1,pit:[-250,-104],wall:1,rocks:.45,arches:!1,...Ch[n.at],laps:n.laps}),V0=(n,t)=>{let e=Object.create(t);for(let i in n.lv)e[i]=.15+.17*n.lv[i];return e.name=t.name,e};function If(n,t,e,i){let s=n.me;s.team=V0(e,i),s.power=.955+.017*e.lv.speed,s.push=.86+.07*e.lv.accel,n.ships.filter(r=>r.bot).forEach((r,a)=>{let o=Ma[t.field[a]];r.name=o.name,r.team=ws(o.ship,o.name),r.crew=t.field[a],r.power=t.ai||1,r.ai.skill=t.boss?1.02:1.006-a*.008}),n.career=t,n.pack=t.kind==="wreck",s.kos=0}function G0(n,t){let e=t.me,i=e.laps.length?Math.min(...e.laps):0,s={race:()=>e.rank<=n.top,duel:()=>e.rank===1,time:()=>i>0&&i<=n.goal,wreck:()=>e.kos>=n.goal};return!!(e.finish&&s[n.kind]())}function Lf(n,t,e){let i=e.me,s=G0(t,e),r=s&&!n.won.includes(t.id),a=[],o=(c,h)=>{h>0&&a.push([c,Math.round(h)])};s?o(r?"Prize":"Repeat prize",r?t.pay:t.pay*.35):i.finish&&o(t.field.length>1&&i.rank<=3?H0(i.rank)+" place":"For turning up",t.pay*(t.field.length>1&&i.rank<=3?.3:.15)),o(i.kos===1?"1 rival wrecked":i.kos+" rivals wrecked",Math.min(i.kos,12)*20);let l=a.reduce((c,h)=>c+h[1],0);return n.cash+=l,n.runs++,n.rev++,r&&(n.won=[...n.won,t.id]),{won:s,first:r,lines:a,sum:l,rank:i.rank,best:i.laps.length?Math.min(...i.laps):0,tds:i.tds,kos:i.kos,n:e.ships.length,time:i.finish}}function Df(n,t){let e=n.lv[t],i=Lr[e];return e>4||n.cash<i?!1:(n.cash-=i,n.lv[t]++,n.rev++,!0)}Sr();Po();var os=n=>Math.round(n).toLocaleString("en-GB"),W0=n=>`${n.laps} lap${n.laps>1?"s":""}`;function q0(n){let{esc:t,fmt:e,ORD:i,go:s,$:r,sound:a}=n,o=n.C,l=(h,u)=>`<div class="says">${wr(h.pilot,150,h.name)}<div><p class="hd">${t(h.name)}</p><p class="quote">\u201C${t(u)}\u201D</p></div></div>`,c=h=>{let u=Rf,f=v=>((u[v][0]+1300)/11).toFixed(1)+" "+((u[v][1]+560)/11).toFixed(1),d={strip:"A",abbey:"AB1",bridge:"B",hill:"N3",curfew:"SAL"},m=h?`<path class="rt" d="M${Ch[h.at].points.map(v=>((v.x/Rh+1300)/11).toFixed(1)+" "+((v.z/Rh+560)/11).toFixed(1)).join("L")}Z"/>`:"";return`<svg viewBox="-8 -10 236 170" role="img" aria-label="Map of the town">${Cf.map(([,v])=>`<path class="st" d="M${v.split(" ").map(f).join("L")}"/>`).join("")}${m}${Object.entries(d).map(([v,g])=>{let x=ko.filter(A=>A.at===v),[S,D]=f(g).split(" ");return`<circle cx="${S}" cy="${D}" r="${h&&h.at===v?6:4.5}" class="${x.every(A=>o.st.won.includes(A.id))?"dn":x.some(A=>wa(o.st,A))?"ok":"no"}"/>`}).join("")}</svg>`};return{career:()=>{let h=o.st,u=h.won.length,f=ko,d=f.findIndex(m=>wa(h,m)&&!h.won.includes(m.id));return o.at=d<0?0:d+1,{shade:1,html:`<div class="scr career"><div class="ctop"><h2>Cerotis</h2><p class="cash">${os(h.cash)}<i> cash</i></p></div><div class="split"><div class="list">ROWS</div><div class="cmap"><div id="cm"></div><div class="cinfo" id="ci"></div></div></div></div>`,rows:[{label:`Garage<i>${Ir.some(([m])=>h.lv[m]<5&&Lr[h.lv[m]]<=h.cash)?"Upgrade ready":""}</i>`,cls:"ev",act:()=>s("garage")},...f.map(m=>{let v=wa(h,m),g=h.won.includes(m.id);return{label:`${t(m.name)}<i>${g?"Won":v?os(m.pay):`Win ${m.need-u} more`}</i>`,cls:"ev"+(v?"":" shut")+(g?" won":"")+(m.boss?" boss":""),e:m,act:()=>{if(!v){a.sfx("back");return}o.ev=m,s("brief")}}}),{label:"Back<i></i>",cls:"ev",act:()=>n.leave()}],upd:()=>{let m=n.row(),v=m&&m.e,g=v&&wa(h,v);r("#cm").innerHTML=c(v),r("#ci").innerHTML=v?`<b>${g?t(zo(v)):"Locked"}</b><p>${g?`${t(Sa(v))}. ${dn[v.cls].name} class, ${W0(v)}.`:`Win ${v.need-u} more event${v.need-u>1?"s":""} to open this.`}</p>`:m&&m.label[0]==="G"?"<b>Garage</b><p>Spend your cash on a faster, tougher ship.</p>":`<b>${u} of ${f.length} won</b><p>${u===f.length?"You run this town.":"Win events to open up more of the town."}</p>`},back:()=>n.leave()}},brief:()=>{let h=o.ev,u=()=>{o.ev=null,s("career")};return{shade:1,html:`<div class="scr">${l(Ma[h.who],h.say)}<div class="deal"><h2>${t(h.name)}</h2><p class="lead">${t(Sa(h))}. ${dn[h.cls].name} class, ${W0(h)}, ${t(zo(h))}.</p><p class="note">${o.st.won.includes(h.id)?`You\u2019ve won this one. Win again for ${os(h.pay*.35)}.`:`Prize: ${os(h.pay)} cash.`}${h.field.length?" Every rival you wreck pays 20.":""}</p></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Race",cls:"go",act:()=>n.begin()},{label:"Garage",act:()=>s("garage")},{label:"Back",act:u}],back:u}},garage:()=>{let h=()=>s(o.ev?"brief":"career");return{html:'<div class="scr setup"><h2>Garage</h2><div class="menu">ROWS</div></div><div class="stats"></div>',rows:[...Ir.map(([u,f])=>({label:`${f}<i id="g-${u}"></i>`,cls:"ev gar",k:u,act:()=>{Df(o.st,u)?(a.sfx("pickup"),n.keep()):a.sfx("back"),n.paint()}})),n.shipRow,{label:"Done",cls:"go wide",act:h}],upd:()=>{let u=o.st,f=n.row();for(let[m]of Ir)r("#g-"+m).textContent=u.lv[m]>4?"Maxed":os(Lr[u.lv[m]]);let d=f&&f.k?`${Ir.find(m=>m[0]===f.k)[2]}. `+(u.lv[f.k]>4?"As good as it gets.":u.cash<Lr[u.lv[f.k]]?`You need ${os(Lr[u.lv[f.k]]-u.cash)} more.`:"Tap to fit it."):f&&f.val?"Looks only. Your upgrades work on every ship.":"";r(".stats").innerHTML=`<p class="cash">${os(u.cash)}<i> cash</i></p>`+Ir.map(([m,v])=>`<div>${v}<u><i style="width:${(u.lv[m]+1)/6*100}%"></i></u></div>`).join("")+`<p class="tip">${d||"&nbsp;"}</p>`},back:h}},careerend:()=>{let h=o.out,u=o.ev;return{shade:1,html:`<div class="scr"><div class="split"><div><h2>${h.won?h.first?"You won":"Won again":"Not this time"}</h2><p class="lead" style="margin-top:12px">${u.kind==="time"?`Best lap ${e(h.best)}, target ${e(u.goal)}`:u.kind==="wreck"?`${h.kos} wrecked, ${u.goal} needed`:`${i[h.rank]} of ${h.n}`}</p>${h.won?"":'<p class="note" style="margin-top:8px">You still get paid. An upgrade might help.</p>'}</div><div class="pay">${h.lines.map(([f,d])=>`<p><span>${t(f)}</span><b>${os(d)}</b></p>`).join("")}<p class="sum"><span>Your cash</span><b>${os(o.st.cash)}</b></p></div></div><div class="menu flat">ROWS</div></div>`,rows:[{label:h.won?"Back to town":"Try again",cls:"go",act:()=>h.won?n.town():n.begin()},{label:"Garage",act:()=>n.garage()},{label:h.won?"Race again":"Back to town",act:()=>h.won?n.begin():n.town()}],back:()=>n.town()}},planet:()=>({shade:1,html:`<div class="scr">${l(Ma.blanche,"Well. The bell can ring itself tonight. Cerotis is yours, pilot. Do try to look after it better than we did.")}<div class="deal"><h2>Cerotis is yours</h2><p class="lead">You beat every racer in town and earned ${os(o.out.sum)} cash.</p></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Back to town",cls:"go",act:()=>n.town()}],back:()=>n.town()})}}Sr();var Nt=n=>document.querySelector(n),us=Y,Ge=(n,t,e)=>Math.max(t,Math.min(e,n)),mn=n=>{if(!n||!isFinite(n))return"\u2013";let t=Math.round(n*100);return Math.floor(t/6e3)+":"+String(Math.floor(t/100)%60).padStart(2,"0")+"."+String(t%100).padStart(2,"0")},tm=["Comet","Falcon","Rocket","Drifter","Nova","Badger","Vapour","Lynx","Meteor","Kestrel","Bandit","Orbit","Tempest","Jackal","Pulsar","Osprey","Maverick","Quasar","Viper","Zephyr"];function _m(){return tm[Math.floor(Math.random()*tm.length)]+" "+(10+Math.floor(Math.random()*90))}var hi={get(n,t){try{let e=JSON.parse(localStorage.getItem("perigee."+n));return e===null?t:e}catch{return t}},set(n,t){try{localStorage.setItem("perigee."+n,JSON.stringify(t))}catch{}}},st=Object.assign({track:"",cls:0,team:0,mode:0,sens:1,steer:0,zero:0,assist:1,auto:!1,view:0,music:7,fx:8,buzz:!0,gfx:1,name:_m(),title:"",pub:1,replay:!0,terms:0,uid:"",blocked:[]},hi.get("set",{})),li=()=>hi.set("set",{...st,track:st.track==="draft"?"rust":st.track});pn.load();pn.find(st.track)||(st.track=(js[st.circuit]||js[0]).id);delete st.circuit;var Bh=()=>pn.find(st.track)||js[0],ee=new Eh(Vi,()=>zb()),bm=()=>ee.ship?[...Kn,ws(ee.ship)]:Kn,Gh=()=>bm()[st.team]||Kn[st.team=0],Wh=()=>({name:st.name,team:st.team<4?st.team:0,ship:st.team===4?ee.ship:"",pilot:ee.pilot});st.uid||(st.uid=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join(""),li());var Gi=null,em=!1,Uf=0;async function Mm(){if(!(!Vi||Dt.fromStore()||Date.now()-Uf<18e5)){Uf=Date.now();try{let n=await ee.version();n&&n.code>10&&(Gi=n,he==="home"&&_t("home"))}catch{Uf=0}}}var Or=n=>!!n&&st.blocked.includes(n),Dt=new bh(st),Zt=new Mh(st),_b=Nt("#gl"),hs=new sh({canvas:_b,antialias:!1,powerPreference:"high-performance",alpha:!1,depth:!1});hs.toneMapping=_i;var re=new Hn(60,2,.5,22e3),gn=new Cr(hs,st.gfx),Nr=1,Rs=()=>{let n=innerWidth,t=innerHeight,e=st.gfx?1080:720,i=Math.min(devicePixelRatio||1,e/Math.min(n,t))*Nr;hs.setPixelRatio(i),hs.setSize(n,t,!1),gn.size(Math.round(n*i),Math.round(t*i)),re.aspect=n/t,re.updateProjectionMatrix(),xt&&(xt.sky.stars.material.uniforms.px.value=Math.max(1,i*.8)),Ur&&(Ur.u.k.value=t*i*.9);for(let s of[gt,an])s&&s.dust&&(s.dust.u.k.value=t*i*.9)},ne={ev:null,out:null,at:0,st:Oo()},Vf=()=>"career."+(ee.me?ee.me.username.toLowerCase():"");function wm(){let n=Bo(hi.get(Vf(),null)),t=ee.me&&Bo(ee.me.career),e=[n,t].filter(Boolean).sort((i,s)=>s.rev-i.rev)[0];ne.st=e||ee.me&&Bo(hi.get("career.",null))||Oo(),hi.set(Vf(),ne.st),ee.me&&ne.st.rev&&(!t||t.rev<ne.st.rev)&&ee.push({career:JSON.stringify(ne.st)})}function Sm(){hi.set(Vf(),ne.st),ee.me&&ee.push({career:JSON.stringify(ne.st)})}var xt=null,nt=null,gt=null,Ur=null,an=null,$n=!1,ci=new Di,Dh=null;function qi(n){if(xt){for(let h in Dh)Dh[h].dispose();La(),ci.remove(xt.root),No(xt.root),xt.sky.dispose()}let t=pn.find(n)||js[0],e=_0[t.theme],i=new Ro(t),s=b0(hs,e,st.gfx),r=new Qe,a=T0(e,s,Dh,i);a.quality=st.gfx,r.add(s.group),new Ss(i,{trial:!0});let o=R0(i,e,a),l=M0(i,e,s,a,o);r.add(o.group,l.group);let c=F0(Ae?1:st.gfx?320:150,e.dust);r.add(c.mesh),ci.add(r),ci.background=s.background,ci.fog=new Ka(e.fog,e.fogD*.62),xt={id:n,def:t,th:e,track:i,sky:s,root:r,u:a,ter:o,sun:l.sunL,dust:c,lit:1,dustC:new Bt(e.dust)},document.documentElement.style.setProperty("--acc",e.accent),gn.out.uniforms.bg.value=e.bloom||1,Tb(),Rs()}var Tm=n=>n.glowC||(n.glowC=new Bt(n.glow)),Nh=new Bt("#fff"),bb=new Bt("#ff3020"),Xn=new Bt("#ffb060");function $o(n){let t=new Qe;Ur=new xh;let e=new vh(Ae?34:st.gfx?190:90,Ur.u.map.value),i=new gh(40),s=new yh(n.length),r=n.map(c=>{let h=Sf(c.team,c.me?9:c.id+11,xt.sky.env);return h.matrixAutoUpdate=!1,t.add(h),h}),a=n.map(()=>{let c=k0(xt.th.light);return c.visible=!1,c.matrixAutoUpdate=!1,t.add(c),c}),o=new Sn(new ro(.75,0),new Gs({color:"#25262b",roughness:.4,metalness:.6,envMap:xt.sky.env}),48);o.frustumCulled=!1;let l=new Sn(new io(.28,2.4,8).rotateX(-Math.PI/2),new Gs({color:"#f2efe8",roughness:.4,envMap:xt.sky.env}),16);return l.frustumCulled=!1,t.add(e.mesh,i.mesh,s.mesh,Ur.mesh,o,l),ci.add(t),Rs(),{g:t,dust:e,flames:i,trails:s,models:r,shields:a,rock:o,lance:l,sparks:Ur,tacc:0}}function nm(n){n&&(ci.remove(n.g),n.models.forEach(t=>{t.material.map.dispose(),t.material.dispose(),n.g.remove(t)}),n.sparks.u.map.value.dispose(),No(n.g))}function La(){gt&&(ci.remove(gt.pads.group),No(gt.pads.group),gt.ghost&&(ci.remove(gt.ghost),gt.ghost.material.map.dispose(),gt.ghost.material.dispose()),nm(gt)),gt=null,nt=null,an&&nm(an),an=null}function ui(){La();let t={id:0,me:!0,team:Gh(),teamIndex:st.team,dist:-14,x:0,h:Zn+.5,psi:0,roll:0,pitch:0,steer:0,thrust:.25,boostT:0,shieldT:0,wreckT:0,spin:0,vs:0,stun:0};an=$o([t]),an.ship=t}var Em=()=>"best."+xt.def.id+"."+dn[ne.ev?ne.ev.cls:st.cls].id;function zh(n=null){La(),Ye.clear(),n&&(ne.ev=null);let t=ne.ev,e=!n&&!t&&st.mode===1;Yo=!n&&!e&&!t&&xt.id==="draft"&&!cs,Da=!!n,Cm=n?n.at:0,t?(nt=new Ss(xt.track,{cls:t.cls,laps:t.laps,rivals:t.field.length,assist:[0,.45,.8][st.assist]}),If(nt,t,ne.st,Gh())):nt=n?new Ss(xt.track,{cls:n.cls,laps:xt.def.laps,assist:[0,.45,.8][st.assist],roster:n.roster,pid:Ut.id,sim:Ut.room?Ut.room.sim:n.sim}):new Ss(xt.track,{cls:st.cls,team:st.team,ship:Wh().ship,laps:e?3:Yo?9999:xt.def.laps,trial:e,rivals:xt.id==="draft"?cs:7,assist:[0,.45,.8][st.assist]}),e&&(nt.me.item="turbo"),gt=$o(nt.ships),gt.pads=Tf(xt.track,nt,xt.th),ci.add(gt.pads.group),gt.cam={x:nt.me.x,psi:0,h:0,d:9,fov:60,roll:0,shake:0,t:0},gt.hit=0,gt.wrecks=0,gt.best=xt.id==="draft"?0:hi.get(Em(),0),gt.rec=[],gt.recT=0,gt.ending=0,e&&(gt.gd=xt.id==="draft"?null:hi.get("ghost."+xt.def.id+"."+dn[st.cls].id,null),gt.gd&&(gt.ghost=Sf(ws(gt.gd.ship)||Kn[gt.gd.team]||Kn[0],0,xt.sky.env),Object.assign(gt.ghost.material,{transparent:!0,opacity:.32,depthWrite:!1}),gt.ghost.matrixAutoUpdate=!1,gt.ghost.visible=!1,ci.add(gt.ghost))),document.body.classList.toggle("trial",e||Yo),Nt("#hud").hidden=!1,Nt("#msg").className="",Nt("#big").textContent="",An={},On=!1,ti.n=0,n&&(nt.count=(n.at-Ut.now())/1e3),t&&(ne.out=null,En(Sa(t),4.5),t.field.length||document.body.classList.add("trial")),Ab(),Zt.play(xt.def.theme),Dt.lock(!0),_t(null),Gf()}function Gf(){Nt("#hint").textContent=Dt.mode==="pad"?"RT thrust   LB and RB airbrakes   X use item   B absorb it":Dt.mode==="keys"?"Arrows steer and thrust   Q and E airbrakes   X use item":st.steer===1?"Hold the left or right side to steer. Hold both to brake.":"Tilt to steer. Hold a lower corner to airbrake into bends."}var ei=new Qt,Ca=new Qt,Wf=new hn,ae=new us,Wi=new us,Ze=new us,As=new us,Ff=new us,Pa=new us,Rn=new us,qf=new yn;function Xf(n,t,e){let i=xt.track.frame(n.dist);Wi.set(...i.r).normalize(),Ze.set(...i.u).normalize(),As.set(...i.t).normalize(),xt.track.point(n.dist,n.x,n.h+Math.sin(e*2.1+n.id*2)*.06,ae);let s=Math.cos(n.psi),r=Math.sin(n.psi);Ff.copy(As).multiplyScalar(s).addScaledVector(Wi,r),Pa.copy(Ff).negate(),Rn.copy(Ff).cross(Ze),ei.makeBasis(Rn,Ze,Pa);let a=Math.atan((xt.track.floor(n.dist+3,n.x)-xt.track.floor(n.dist-3,n.x))/6);Wf.setFromEuler(qf.set(n.pitch+a+(n.stun?Math.sin(n.spin*2.2)*.12*n.stun:0),0,-n.roll+(n.stun?Math.sin(n.spin*1.7)*.5*n.stun:0),"YXZ")),ei.multiply(Ca.makeRotationFromQuaternion(Wf)),ei.setPosition(ae),n.wreckT&&ei.multiply(Ca.makeRotationFromEuler(qf.set(n.spin*.8,n.spin*.45,n.spin*1.25,"XYZ"))),t.matrix.copy(ei),t.matrixWorldNeedsUpdate=!0}var Hh=null,Ih=n=>{if(!Hh)return re.position.distanceTo(n);let t=1e9;for(let e of Hh)t=Math.min(t,e.distanceTo(n));return t},Mb=new Bt(.05,.045,.045),wb=new Bt,Ei=new us,dT=new us,De=new us;function Uh(n,t,e,i){let s=n.sparks,r=nt?nt.cls.v:100;s.begin(i),n.flames.begin(e),n.tacc+=i;let a=n.tacc>.022;a&&(n.tacc=0);for(let o=0;o<8;o++){let l=t[o],c=xt.u.ships.value[o];if(!l||l.wreckT){if(c.set(-9999,0,0,0),!l)continue;let S=n.models[o];S.visible=!0,Xf(l,S,e),c.set(xt.track.wrap(l.dist),l.x,Math.max(0,l.h-Zn),.5),xt.u.shipC.value[o].copy(Xn),i&&Ih(ae)<260&&(Ei.copy(ae),De.copy(As).multiplyScalar(l.vs*.5).addScaledVector(Ze,5+Math.random()*7),Math.random()<i*40&&n.dust.puff(Ei,De,Mb,3.4+Math.random()*2,1.2,.6),Math.random()<i*60&&(De.x+=(Math.random()-.5)*22,De.y+=Math.random()*14,De.z+=(Math.random()-.5)*22,s.spark(Ei,De,Xn,1,.6)),s.dot(ae,Xn,.8+Math.random()*.8,6)),n.shields[o].visible=!1,n.trails.clear(o),n.trails.set(o,Rn.set(0,-9e4,0),Wi,Nh,0,0);continue}let h=n.models[o];h.visible=!(l.me&&nt&&st.view===2&&!l.finish)&&!(l.inv>0&&!l.me&&Math.sin(e*40)>.4)&&!(l.me&&l.inv>0&&Math.sin(e*40)>.7),Xf(l,h,e),Ye.on&&o!==Ye.plan.v&&Ih(ae)<(o===Ye.plan.by?4.5:9)&&(h.visible=!1),nt&&!Ye.on&&!Hh&&!l.me&&l.dist<nt.me.dist&&Ih(ae)<7.5&&(h.visible=!1);let u=.25+.75*l.thrust,f=l.boostT>0?1:0,d=Tm(l.team),m=l.vs/r;c.set(xt.track.wrap(l.dist),l.x,Math.max(0,l.h-Zn),u*.55+f*1.6),xt.u.shipC.value[o].copy(f?Xn:d);let v=Ih(ae),g=l.me&&nt&&st.view===2&&!l.finish;if(!g)for(let S of h.userData.eng){Ei.set(S[0],S[1],S[2]).applyMatrix4(ei);let D=(.7+2.6*u*(.3+m))*(1+f*1.4)*(.9+Math.random()*.2),A=S[3]*(1+f*.35);v<260&&(Ca.makeTranslation(S[0],S[1],S[2]-.35).multiply(new Qt().makeScale(A,A,D)),Ca.premultiply(ei),n.flames.add(Ca,f?Xn:d,.6+u*.5+f*.5)),s.dot(Ei,f?Xn:d,(.3+.55*u+f*.7)*(v>90?1.5:1),(S[3]*5+f)*(1+Math.min(v,300)*.006))}if(v<170&&m>.12&&l.h<3&&Math.random()<i*(l.me?46:22)*Math.min(1,m*1.4)){let[S,D]=xt.track.bounds(l.dist,l.x),A=Ge(1-Math.min(l.x-S,D-l.x)/6,0,1),M=.35+.65*xt.lit;xt.track.point(l.dist-2.5-Math.random()*2,l.x+(Math.random()-.5)*3.4,.35,Ei),De.copy(As).multiplyScalar(l.vs*(l.me?.86:.45)).addScaledVector(Wi,(Math.random()-.5)*12),De.y+=2+Math.random()*4,n.dust.puff(Ei,De,wb.copy(xt.dustC).multiplyScalar(M*.75).clone(),2.6+A*2+Math.random(),.9+Math.random()*.6,.3+A*.25+(f?.12:0))}Rn.setFromMatrixColumn(ei,0),Ei.set(0,.05,3.6).applyMatrix4(ei),a&&n.trails.push(o,Ei,Rn),n.trails.set(o,Ei,Rn,f?Xn:d,g?0:Ge(m-.35,0,1)*(.42+f*.8),.32+f*.35);let x=n.shields[o];if(x.visible=l.shieldT>0&&!g,x.visible&&(x.matrix.copy(ei).multiply(Ca.makeScale(3.1,1.9,5)),x.matrixWorldNeedsUpdate=!0,x.material.uniforms.time.value=e,x.material.uniforms.k.value=l.shieldT<1.2?.5+.5*Math.sin(e*26):1),l.scrape>.6&&Math.random()<i*90){let S=l.side||Math.sign(l.x);xt.track.point(l.dist-.5+Math.random()*3,l.x+S*2,.8,Ei),De.copy(As).multiplyScalar(l.vs*.55).addScaledVector(Wi,-S*(6+Math.random()*16)).addScaledVector(Ze,4+Math.random()*14),s.spark(Ei,De,Xn,.5,.45)}}if(nt){let o=0;for(let l of nt.mines){if(o>47)break;xt.track.point(l.dist,l.x,1.1+Math.sin(e*3+l.ph)*.12,ae);let c=l.arm>0?.3:1;ei.compose(ae,Wf.setFromEuler(qf.set(e*1.5,e*2,0)),Pa.set(1,1,1).multiplyScalar(1-Math.max(0,l.arm))),n.rock.setMatrixAt(o++,ei),s.dot(ae,bb,(.9+.8*Math.sin(e*9+l.ph))*c,3.4)}n.rock.count=o,n.rock.instanceMatrix.needsUpdate=!0,o=0;for(let l of nt.missiles){if(o>15)break;let c=xt.track.frame(l.dist);Wi.set(...c.r),Ze.set(...c.u),Pa.set(...c.t).negate(),xt.track.point(l.dist,l.x,l.h,ae),ei.makeBasis(Wi,Ze,Pa).setPosition(ae),n.lance.setMatrixAt(o++,ei),s.dot(ae,Xn,1.8,3.2),Math.random()<i*80&&(De.copy(Pa).multiplyScalar(-l.v*.4),s.spark(ae,De,Xn,1.5,.35))}n.lance.count=o,n.lance.instanceMatrix.needsUpdate=!0;for(let l=0;l<3;l++){let c=nt.waves[l];xt.u.waves.value[l].set(c?xt.track.wrap(c.dist):-9999,c?Math.min(1,c.t*1.6):0)}}else n.rock.count=n.lance.count=0,xt.u.waves.value.forEach(o=>o.set(-9999,0));n.flames.end(),n.trails.end(),s.end(),n.dust.update(i)}function Am(n,t,e=nt.me,i=gt.cam,s=st.view){let r=xt.track,a=e.vs/nt.cls.v,o=u=>1-Math.exp(-n*u);i.x+=(e.x-i.x)*o(9),i.psi+=(e.psi-i.psi)*o(5),i.h+=(e.h-Zn-i.h)*o(7),i.roll+=(e.steer*.075-i.roll)*o(4),i.shake*=Math.exp(-n*5);let l=e.boostT>0?1:0;i.fov+=(54+a*17*Math.min(1,nt.cls.v/100)+l*13-i.fov)*o(4),i.d+=((s===1?12.5:8.6)+a*1.6+l*1.4-i.d)*o(3.5);let c=r.frame(e.dist-i.d*.35);if(Ze.set(...c.u).normalize(),e.finish||e.out){i.t+=n;let u=.5+i.t*.35,f=r.frame(e.dist);Wi.set(...f.r),As.set(...f.t),r.point(e.dist,e.x,e.h,ae),re.position.copy(ae).addScaledVector(As,Math.cos(u)*11).addScaledVector(Wi,Math.sin(u)*9).addScaledVector(Ze,3.2);let d=r.scalar(r.w,e.dist);re.up.copy(Ze),re.lookAt(ae),i.fov=52}else s===2?(r.point(e.dist+1.2,e.x,e.h+.85,re.position),r.point(e.dist+40,e.x+Math.sin(i.psi)*40,1.6+(e.h-Zn)*.8+e.pitch*8,Rn),re.up.copy(Ze),re.lookAt(Rn),re.rotateZ(-e.roll*.35)):(r.point(e.dist-i.d,i.x-Math.sin(i.psi)*i.d*.55,(s?4.6:3.35)+i.h*.85,re.position),r.point(e.dist+16,i.x+Math.sin(i.psi)*11,1+i.h*.6,Rn),re.up.copy(Ze),re.lookAt(Rn),re.rotateZ(-i.roll));let h=i.shake+(l?.05:0)+a*a*.012;h>.004&&(re.position.addScaledVector(re.up,(Math.random()-.5)*h),re.rotateZ((Math.random()-.5)*h*.05)),re.fov=i.fov,re.clearViewOffset(),re.updateProjectionMatrix(),xt.dust.u.vel.value.set(...r.frame(e.dist).t).multiplyScalar(e.vs*.035*(1+l*.8)),xt.dust.u.k.value=Ge(a*.5,0,.6),gn.out.uniforms.sp.value+=((e.finish?0:Ge(a-.55,0,.5)*.9+l*.9)-gn.out.uniforms.sp.value)*o(5)}var im=["dist","x","h","psi","roll","pitch","steer","thrust","boostT","shieldT","wreckT","spin","vs","scrape","side"],Ye={buf:[],on:!1,ease:1,plan:null,clear(){this.buf=[],this.on=!1,this.plan=null,this.ease=1,document.body.classList.remove("replay")},record(){if(!(!nt||nt.online||nt.trial||!st.replay)){for(this.buf.push({t:nt.time,s:nt.ships.map(n=>im.map(t=>n[t]||0))});this.buf.length>2&&this.buf[0].t<nt.time-4;)this.buf.shift();this.plan&&nt.time>this.plan.t+.95&&this.play()}},arm(n){nt.online||!st.replay||this.plan||nt.me.finish||(this.plan={t:nt.time,v:n.ship.id,by:n.by.id})},play(){let n=this.buf;if(n.length<20||nt.me.finish||nt.me.wreckT||he){this.plan=null;return}this.on=!0,this.at=Math.max(n[0].t,this.plan.t-1.5),this.end=n[n.length-1].t,this.i=0,this.hit=!1,this.ships=nt.ships.map(t=>({...t,me:!1,stun:0,inv:0})),this.side=0,this.cam=null,Nt("#rpn").textContent=nt.ships[this.plan.v].name,document.body.classList.add("replay"),gt.ships0=null;for(let t=0;t<8;t++)gt.trails.clear(t);gt.sparks.live=[],gt.dust.live=[],Zt.sfx("by",1)},stop(){if(this.on){this.on=!1,this.plan=null,this.ease=.25,document.body.classList.remove("replay");for(let n=0;n<8;n++)gt.trails.clear(n);gt.sparks.live=[],gt.dust.live=[],this.buf=[],gt.cam.t=0,ti.n=0}},step(n){let t=this.plan,e=this.at-t.t,i=e>-.22&&e<.5?.26:.75,s=this.buf;if(this.at+=n*i,this.at>=this.end)return this.stop(),0;for(;this.i<s.length-2&&s[this.i+1].t<=this.at;)this.i++;let r=s[this.i],a=s[this.i+1],o=Ge((this.at-r.t)/Math.max(1e-4,a.t-r.t),0,1);if(this.ships.forEach((l,c)=>im.forEach((h,u)=>{let f=r.s[c][u],d=a.s[c][u];l[h]=u>13||h==="spin"&&d<f||h==="dist"&&Math.abs(d-f)>30?d:f+(d-f)*o,h==="wreckT"&&!f&&(l[h]=0)})),!this.hit&&this.at>=t.t){this.hit=!0;let l=this.ships[t.v];xt.track.point(l.dist,l.x,l.h,ae);let c=xt.track.frame(l.dist);Ze.set(...c.u),De.set(...c.t).multiplyScalar(l.vs*.5),gt.sparks.burst(ae.clone(),De.clone(),Ze.clone(),Xn,110,26,1.6,1.4);for(let h=0;h<14;h++)Rn.copy(De).multiplyScalar(.6),Rn.x+=(Math.random()-.5)*20,Rn.y+=Math.random()*12,Rn.z+=(Math.random()-.5)*20,gt.dust.puff(ae,Rn,xt.dustC,5,1.8,.55);Zt.sfx("wreck",.9),Zt.sfx("slam",.8),Dt.buzz(200,.9)}return n*i},camera(n){let t=this.ships[this.plan.v],e=this.ships[this.plan.by],i=xt.track,[s,r]=i.bounds(t.dist,t.x);this.side||(this.side=t.x-s>r-t.x?-1:1);let a=12-Ge((this.at-this.plan.t+1.5)*2.4,0,6),o=t.dist+a,[l,c]=i.bounds(o,t.x),h={d:o,x:Ge(t.x+this.side*7.5,l+1,c-1),h:2+Math.max(0,t.h-1.5)*.4},u=this.cam||(this.cam={...h}),f=1-Math.exp(-n*5);u.d=Math.max(h.d-6,u.d+(h.d-u.d)*(1-Math.exp(-n*14))),u.x+=(h.x-u.x)*f,u.h+=(h.h-u.h)*f,i.point(u.d,u.x,u.h,re.position);let d=Ge(1-Math.abs(e.dist-t.dist)/22,0,1)*.35;i.point(t.dist+(e.dist-t.dist)*d,t.x+(e.x-t.x)*d,t.h*.8+.3,Rn),Ze.set(...i.frame(t.dist).u),re.up.copy(Ze),re.lookAt(Rn);let m=this.hit?Math.max(0,.3-(this.at-this.plan.t)*.5):0;re.position.addScaledVector(Ze,(Math.random()-.5)*m),re.fov=50,re.clearViewOffset(),re.updateProjectionMatrix(),xt.dust.u.k.value=0,gn.out.uniforms.sp.value=.15}};addEventListener("pointerdown",()=>Ye.stop());function Sb(n){let t=an.ship,e=xt.track,i=e.frame(t.dist),s=.62+Math.sin(n*.12)*.4;Wi.set(...i.r),Ze.set(...i.u),As.set(...i.t),e.point(t.dist,t.x,t.h,ae),re.position.copy(ae).addScaledVector(As,-Math.cos(s)*9.4).addScaledVector(Wi,Math.sin(s)*8).addScaledVector(Ze,2.1+Math.sin(n*.17)*.4),re.up.copy(Ze),re.lookAt(ae.addScaledVector(Ze,.3)),re.fov=["setup","garage"].includes(he)?54:44;let r=innerWidth,a=innerHeight;re.setViewOffset(r,a,-r*(["setup","garage"].includes(he)?.26:.2),he==="garage"?a*.2:he==="setup"?a*.04:-a*.04,r,a),re.updateProjectionMatrix(),xt.dust.u.k.value=0,gn.out.uniforms.sp.value=0}var An={},ar=(n,t,e)=>{An[n]!==e&&(An[n]=e,Nt(t).textContent=e)},$f=0;function En(n,t=1.7){Nt("#msg").textContent=n,Nt("#msg").className="on",$f=t}function kf(n){let t=Nt("#big");t.textContent=n,t.className="",t.offsetWidth,t.className="pop"}var Zo=null,Ko=null;function Tb(){Ko=null;let n=xt.track,t=[],e=[];for(let u=0;u<n.n;u+=8)t.push(n.P[u*3]),e.push(n.P[u*3+2]);let i=Math.min(...t),s=Math.max(...t),r=Math.min(...e),a=Math.max(...e),o=190/Math.max(s-i,a-r),l=(220-(s-i)*o)/2,c=(220-(a-r)*o)/2,h=(u,f)=>[(u-i)*o+l,(f-r)*o+c];Zo={at:h,path:t.map((u,f)=>h(u,e[f]))}}var Qf=()=>"M"+Zo.path.map(n=>n.map(t=>t.toFixed(1)).join(" ")).join("L")+"Z"+xt.track.splits.map(n=>{let t=[];for(let e=n.gapA;e<=n.gapB;e+=20){let i=xt.track.ext[n.side];xt.track.point(e,n.sg*(xt.track.scalar(xt.track.w,e)+xt.track.scalar(i.gap,e)*1.6),0,ae),t.push(Zo.at(ae.x,ae.z).map(s=>s.toFixed(1)).join(" "))}return"M"+t.join("L")}).join(""),sm=0;function Eb(n){let t=nt.me,e=nt.laps;document.body.classList.toggle("pad",Dt.mode!=="tilt"),ar("pos","#pos b",String(t.rank)),ar("of","#pos i","/"+nt.ships.length),ar("lap","#lap",Yo?"Lap "+(t.lap+1):"Lap "+Ge(t.lap+1,1,e)+" of "+e+(ne.ev?ne.ev.kind==="wreck"?`, ${Math.min(t.kos||0,ne.ev.goal)} of ${ne.ev.goal} wrecked`:ne.ev.kind==="time"?`, beat ${mn(ne.ev.goal)}`:"":"")),ar("time","#time b",mn(t.finish||nt.time)==="\u2013"?"0:00.00":mn(t.finish||nt.time));let i=t.laps.length?Math.min(...t.laps):0;ar("best","#time span",i?"Best lap "+mn(i):gt.best?"Best "+mn(gt.best):""),ar("spd","#spd b",String(Math.round(Math.abs(t.vs)*3.6)));let s=Math.round(t.energy);An.en!==s&&(An.en=s,Nt("#en i").style.transform=`scaleX(${s/100})`);let r=t.pit?"pit":s<30?"low":"";if(An.ec!==r&&(An.ec=r,Nt("#en").className=r),An.item!==t.item){An.item=t.item;let l=Nt("#item");l.className=t.item?"has":"",Nt("#item path").setAttribute("d",t.item?Co[t.item].ico:""),Nt("#item span").textContent=t.item?Co[t.item].name:""}let a=st.steer===1?["Steer left","Steer right"]:["Left airbrake","Right airbrake"];ar("zl","#zl span",a[0]),ar("zr","#zr span",a[1]);let o=nt.missiles.some(l=>l.to===t&&l.dist<t.dist);if(An.inc!==o&&(An.inc=o,Nt("#warn").className=o?"on":"",o&&Zt.sfx("warn")),$f>0&&($f-=n)<=0&&(Nt("#msg").className=""),(sm+=n)>.05){sm=0;let l=Nt("#map").getContext("2d");l.clearRect(0,0,220,220),l.lineJoin="round";let c=new Path2D(Ko||(Ko=Qf()));l.strokeStyle="rgba(0,0,0,.55)",l.lineWidth=13,l.stroke(c),l.strokeStyle="#f5f1e8",l.lineWidth=6,l.stroke(c);for(let h of nt.ships)!h.wreckT&&h!==t&&rm(l,h,8,"#0b0b0d","#f5f1e8");rm(l,t,13,xt.th.accent,"#0b0b0d")}}function rm(n,t,e,i,s){xt.track.point(t.dist,t.x,0,ae);let r=Zo.at(ae.x,ae.z);n.beginPath(),n.arc(r[0],r[1],e,0,7),n.fillStyle=i,n.fill(),n.strokeStyle=s,n.lineWidth=3,n.stroke()}var td=[];function Ab(){let n=Nt("#tags");n.textContent="",td=nt.online||ne.ev?nt.ships.filter(t=>(t.pid||t.crew)&&!t.me).map(t=>{let e=document.createElement("b"),i=Ut.room&&Ut.room.players.find(s=>s.id===t.pid);return i&&Or(i.u)&&(t.name="Blocked player"),e.textContent=t.name,n.append(e),{s:t,e}}):[]}function Rb(){for(let{s:n,e:t}of td){let e=n.dist-nt.me.dist,i=(!n.bot||n.crew)&&!n.wreckT&&e>-4&&e<320&&nt.me.id!==n.id,s=i;i&&(xt.track.point(n.dist,n.x,n.h+2.6,ae),ae.project(re),s=ae.z<1&&Math.abs(ae.x)<1.1&&Math.abs(ae.y)<1.1,s&&(t.style.transform=`translate(${((ae.x+1)/2*innerWidth).toFixed(1)}px,${((1-ae.y)/2*innerHeight).toFixed(1)}px) translate(-50%,-100%)`)),t.hidden===s&&(t.hidden=!s);let r=Se.on&&Se.talking(n.pid);t.talk!==r&&(t.talk=r,t.className=r?"talk":"")}}var Ia=["","1st","2nd","3rd","4th","5th","6th","7th","8th"];function Cb(){let n=nt.me;for(let t of nt.events){let e=t.ship,i=e===n,s=Math.abs(e.dist-n.dist),r=i?1:Ge(1-s/140,0,1)*.7,a=i?0:Ge((e.x-n.x)/12,-1,1),o=s<320;if(o){xt.track.point(e.dist,e.x,e.h,ae);let u=xt.track.frame(e.dist);Ze.set(...u.u),De.set(...u.t).multiplyScalar(e.vs*.7)}let l=ae.clone(),c=Ze.clone(),h=De.clone();switch(t.type){case"count":kf(t.n),Zt.sfx("count");break;case"go":kf("Go"),Zt.sfx("go"),Nt("#hint").textContent="",Dt.buzz(60);break;case"wall":if(Zt.sfx("wall",r*Ge(t.hit/22,.35,1),a),o&&(xt.track.point(e.dist,e.x+t.side*2,.9,l),gt.sparks.burst(l,h,c,Xn,22,16,.6,.6)),o&&t.rock)for(let u=0;u<9;u++)De.copy(c).multiplyScalar(4+Math.random()*8).addScaledVector(h,.3),De.x+=(Math.random()-.5)*16,De.z+=(Math.random()-.5)*16,gt.dust.puff(l,De,xt.dustC,5,1.3,.5);i&&(gt.cam.shake+=Ge(t.hit*.03,.1,.7),gt.hit=Math.max(gt.hit,Ge(t.hit/40,0,.5)),Dt.buzz(Ge(t.hit*5,40,160),.8));break;case"scrape":i&&Dt.buzz(25,.4);break;case"bump":Zt.sfx("bump",Ge(t.hit/9,.3,1)),gt.cam.shake+=.14,Dt.buzz(40,.6),o&&gt.sparks.burst(l,h,c,Nh,8,10,.4,.4);break;case"slam":{let u=t.by===n;(i||u)&&(Zt.sfx("slam",Ge(t.hit/14,.4,1),u?Ge((e.x-n.x)/6,-1,1):0),gt.cam.shake+=i?.5:.25,Dt.buzz(i?120:70,.9)),o&&gt.sparks.burst(l,h,c,Xn,18,15,.6,.5);break}case"tumble":if(o)for(let u=0;u<4;u++)De.copy(h).multiplyScalar(.4),De.x+=(Math.random()-.5)*12,De.y+=Math.random()*7,De.z+=(Math.random()-.5)*12,gt.dust.puff(l,De,xt.dustC,4,1.1,.5);break;case"boost":Zt.sfx("boost",r,a),i&&Dt.buzz(45,.5);break;case"pickup":i&&(Zt.sfx("pickup"),Dt.buzz(20,.4));break;case"absorb":i&&Zt.sfx("absorb");break;case"fire":Zt.sfx(t.item,r,a),i&&Dt.buzz(70,.7);break;case"hit":o&&t.kind!=="wave"&&gt.sparks.burst(l,h,c,t.real?Xn:Nh,40,24,1.3,.8),Zt.sfx(t.real?"hit":"bump",r,a),i?t.real?(gt.cam.shake+=.9,gt.hit=1,Dt.buzz(260,1),En(t.by&&t.by!==n?t.by.name+" hit you":"Your own mine")):En("Blocked"):t.by===n&&t.real&&En("Hit "+e.name);break;case"wreck":if(o&&(gt.sparks.burst(l,h,c,Xn,80,34,2.4,1.2),gt.sparks.burst(l,h,c,Nh,30,18,3,.7)),Zt.sfx("wreck",r,a),i)gt.wrecks++,gt.cam.shake+=1.6,gt.hit=1,Dt.buzz(500,1),En(t.td&&t.by?t.by.name+" took you out":"Wrecked",2.4);else if(t.by===n&&ne.ev&&ne.ev.kind==="wreck"){let u=ne.ev.goal-n.kos;En(u>0?`${e.name} wrecked, ${u} to go`:`${n.kos} wrecked. Now finish the race`,3),Zt.sfx("takedown"),Dt.buzz(180,1),t.td&&Ye.arm(t)}else t.by===n&&(t.td?(En("Takedown! "+e.name,2.6),Zt.sfx("takedown"),Dt.buzz(180,1),Ye.arm(t)):En("Wrecked "+e.name));break;case"land":i&&(Zt.sfx("land",Ge(t.air,.4,1)),gt.cam.shake+=Ge(t.air*.3,.1,.5),Dt.buzz(60,.6));break;case"lap":i&&(Zt.sfx("lap"),om(t.lap),e.lap===nt.laps-1?En("Final lap",2):En(mn(t.lap),2));break;case"finish":i&&(om(t.lap),Zt.sfx("finish"),kf(nt.trial?mn(e.finish):Ia[e.rank]),Nt("#big").className="",Dt.buzz(200,.8),gt.ending=3.4,nt.online&&Ut.send({t:"done"}),Rm());break}}}var Es="",Yo=!1,cs=0;async function Rm(){if(Es="",!ee.me||xt.id==="draft"||ne.ev)return;let n=nt.me,t=n.laps.length?Math.min(...n.laps):0,e=hh(ee.me.stats.xp).level,i=xt.def.name;Es="Saving your result",am();let s=await ee.result({track:xt.id,cls:nt.clsIndex,mode:nt.trial?"trial":nt.online?"online":"race",pos:n.rank,n:nt.ships.length,ms:Math.round(n.finish*1e3),best:Math.round(t*1e3),tds:n.tds,wrecks:gt?gt.wrecks:0}),r=s&&s.beat[s.beat.length-1],a=s?hh(s.xp).level:e;Es=s?r&&r.rank===1?`Track record on ${i}!`:r?`Your lap is ranked ${r.rank} on ${i}`:a>e?"":"Saved to your account":"Offline. Your result will be sent later.",a>e&&(Es=(Es?Es.replace(/!$/,"")+". ":"")+`You\u2019ve reached level ${a}`),am()}var am=()=>{let n=Nt("#news");n&&(n.textContent=Es)};function om(n){(!gt.best||n<gt.best)&&(gt.best=n,gt.newBest=!0,xt.id!=="draft"&&hi.set(Em(),+n.toFixed(3))),nt.trial&&xt.id!=="draft"&&(!gt.gd||n<gt.gd.t)&&(gt.gd={team:st.team,ship:Wh().ship,t:n,d:gt.rec},hi.set("ghost."+xt.def.id+"."+dn[st.cls].id,gt.gd)),gt.rec=[],gt.recT=0}function Pb(n){let t=nt.me;if(!nt.trial||nt.state!=="race"||t.finish){gt.ghost&&(gt.ghost.visible=!1);return}let e=nt.time-t.lapStart;if(t.dist>0||gt.rec.length)for(;gt.rec.length<=e*10;)gt.rec.push([+xt.track.wrap(t.dist).toFixed(1),+t.x.toFixed(2),+t.h.toFixed(2),+t.psi.toFixed(3)]);if(gt.ghost&&gt.gd){let i=e*10,s=Math.floor(i),r=gt.gd.d[s],a=gt.gd.d[s+1];if(gt.ghost.visible=!!(r&&a),r&&a){let o=i-s,l=xt.track.gap(r[0],a[0]);Xf({id:0,dist:r[0]+l*o,x:r[1]+(a[1]-r[1])*o,h:r[2]+(a[2]-r[2])*o,psi:r[3]+(a[3]-r[3])*o,roll:0,pitch:0,stun:0,spin:0},gt.ghost,nt.time)}}}var he=null,Ve=0,We=[],On=!1,Fh="home",lm=n=>`<s data-d="${n}"><svg viewBox="0 0 16 16"><path d="${n<0?"M12 1v14L3 8z":"M4 1v14l9-7z"}"/></svg></s>`,Ib=(n,t)=>`<button class="row opt" data-i="${t}"><span>${n.label}</span><span class="v">${lm(-1)}<b></b>${lm(1)}</span></button>`,Lh=(n,t)=>e=>{st[n]=(st[n]+e+t)%t},cm=n=>()=>{st[n]=!st[n]},be=n=>String(n).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),Go={label:"Ship",val:()=>Gh().name,chg:n=>{let t=bm().length;st.team=(Math.min(st.team,t-1)+n+t)%t,kr||ui()}};var ie="",Qn="",Da=!1,Cm=0;var Ut=new wh(Bb),ni=null,Yf=-99,hm=["Dust Devils","Midnight Canyon","Full Throttle","The Rockslide","Slipstream","No Brakes Club","Lava Lamp","Cold Front","Redline","Last Orders"],Lb=()=>hm[Math.floor(Math.random()*hm.length)],ls={},Of=0,Zf="";function Aa(n,t,e,i,s,r){ls={title:n,value:t||"",max:e,done:i,from:s,hint:r},_t("edit");let a=Nt("#ed");a.focus(),a.select()}var Wo=n=>n==="room"&&!(Ut.live&&Ut.room)?"online":n,Kf=n=>{st.name=n||_m(),ee.push({name:st.name})},Bf={label:"Pilot name",val:()=>st.name,chg:()=>Kf(""),act:()=>Aa("Pilot name",st.name,14,Kf,"online","Everyone in your races sees this. The arrows pick one at random.")},Pm=n=>n&&n.pilot&&!Or(n.u)?wr(n.pilot,26):"",Db=n=>{let t=n.me?{pilot:ee.pilot}:Ut.room&&Ut.room.players.find(e=>e.id===n.pid);return nt&&nt.online?Pm(t):""},um=n=>Or(n.u)?"Blocked player":n.name,Se=new Th(Nb(),Zt,n=>{ie=n,he==="room"&&_t("room")});function Nb(){return{get id(){return Ut.id},get live(){return Ut.live},send:n=>Ut.send(n)}}function Jf(){Ut.room&&Se.sync(Ut.room.players,Or)}function Ub(n){if(!nt||!nt.online||he==="results"||nt.me.finish||nt.state!=="race")return null;let t=nt.ships.find(e=>e.pid===n);return t&&!t.finish?{d:Math.abs(t.dist-nt.me.dist),x:t.x-nt.me.x}:null}function Im(){Se.setMic(!Se.mic),En(Se.mic?"Mic on":"Mic off",1)}function Fr(n,t=!1,e=""){if(!st.terms){Zf=n,_t("terms");return}Qn=n,ie="",Se.muted.clear(),_t("wait");let i=Wh();kh=n||st.track==="draft"?"":st.track,Ut.connect(Pr,n,i.name,i.team,t,{u:st.uid,title:e,ship:i.ship,pilot:i.pilot})}var kh="",Oh=()=>Ut.look(Wh());async function Fb(){try{ni=await Af()}catch{ni="off"}he==="online"&&Lm()}function Lm(){let n=Nt("#rl");if(!n)return;let t=7,e=We[Ve]&&We[Ve].code;if(We.length=t,ni===null){n.innerHTML='<p class="sub">Looking for races\u2026</p>';return}if(ni==="off"){n.innerHTML='<p class="sub">Can\u2019t reach the race server. Check your connection.</p>';return}let i=ni;ni=ni.filter(s=>!Or(s.u));for(let s of ni.slice(0,8))We.push({code:s.code,act:()=>Fr(s.code)});n.innerHTML=ni.length?ni.slice(0,8).map((s,r)=>{let a=s.n>=s.max,o={name:be(s.tname||"A canyon")},l=dn[s.cls]||dn[0];return`<button class="row race" data-i="${t+r}"><b>${be(s.title||s.host)}</b><span>${+s.n||1}/${+s.max||8}</span><i>${o.name}, ${l.name}</i><i>${a?"Full":s.phase==="race"?"Racing, join the next":s.auto?"Starts in "+Math.ceil(s.auto/1e3)+"s":"Waiting for racers"}</i></button>`}).join(""):'<p class="sub">No open races right now. Tap Quick race to start one, and others will see it here.</p>',Ve>=t&&(Ve=Math.max(t-1,We.findIndex(s=>s.code&&s.code===e))),Bn()}async function kb(){let n=Array.isArray(ni)?ni:[];try{n=await Af()}catch{ni="off",Lm();return}if(he!=="online")return;let t=n.find(e=>e.phase==="lobby"&&e.n<e.max)||n.find(e=>e.n<e.max);t?Fr(t.code):Fr("",!0,"")}function Ob(){let n=`Race me in Perigee. Room code ${Ut.room.code}: ${bn}/?c=${Ut.room.code}`;if(!Dt.share(n)){let t=()=>{Nt(".room .note").textContent="Invite copied. Paste it to your friends."},e=()=>{Nt(".room .note").textContent="Tell your friends the room code, or send them "+bn+"/?c="+Ut.room.code};try{navigator.clipboard.writeText(n).then(t,e)}catch{e()}}}function Bb(n){if(n.t==="s"||n.t==="e"){nt&&nt.online&&!$n&&nt.receive(n);return}if(n.t==="rtc"){Se.signal(n);return}if(n.t==="ice"){Se.servers=n.servers,Jf();return}if(n.t==="gone"){if(nt&&nt.online){let t=nt.ships.find(e=>e.pid===n.id);t&&!t.bot&&!t.finish&&En(n.drop?t.name+" lost connection":t.name+" left the race",2.5),nt.gone(n.id)}return}if(n.t==="here"){if(nt&&nt.online){let t=nt.ships.find(e=>e.pid===n.id);t&&!t.me&&(nt.here(n.id),En(t.name+" is back",2))}return}if(n.t==="drop"){nt&&nt.online&&(nt.detach(),En("Connection dropped. Reconnecting",40));return}if(n.t==="resumed"){Se.on&&Ut.send({t:"voice",on:1}),nt&&nt.online&&(nt.attach(Ut.room.players.map(t=>t.id),Ut.room.sim),En("Back in the race",2));return}if(n.t==="track"){pn.add(n.def);return}if(n.t==="start"){ie="",Cs(n.tname,()=>{st.track=n.track,st.cls=n.cls,xt.id!==n.track&&qi(n.track),Ut.live||Ut.trying?(zh(n),Ut.trying&&nt.detach()):(ui(),_t("online"))});return}if(n.t==="lost"){Se.stop(),ie=n.why,nt&&nt.online?(nt.offline(),En("Could not reconnect. Racing the computer now",5)):(["wait","room","player","report"].includes(he)||$n)&&($n||_t("online"));return}if(n.t==="lobby"){if(Jf(),nt){nt.online&&nt.assign(n.sim);return}if(kh){let t=kh;kh="",n.host===Ut.id&&t!==n.track&&n.players.length===1&&Ut.send({t:"room",track:t,cls:st.cls,fill:n.fill})}if((st.track!==n.track||xt.id!==n.track)&&pn.find(n.track)&&(st.track=n.track,kr=.35),st.cls=n.cls,$n)return;if(he==="wait")n.players.some(t=>t.id===Ut.id&&t.name==="Pilot"&&st.name!=="Pilot")&&(ie="That name isn\u2019t allowed, so you\u2019re Pilot for now."),_t("room");else if(he==="room"){let t=We[Ve]&&We[Ve].label,e=Nt(".list").scrollTop;_t("room"),Ve=Math.max(0,We.findIndex(i=>i.label===t)),Bn(),Nt(".list").scrollTop=e}}}function zf(){Dt.lock(!1),Nt("#hud").hidden=!0,On=!1,Ut.send({t:"back"}),Cs("Docking",()=>{Ut.room&&Ut.room.track!==xt.id&&pn.find(Ut.room.track)&&(st.track=Ut.room.track,qi(st.track)),ui(),Zt.play("menu"),Ut.live||Ut.close(),_t(Ut.live&&Ut.room?"room":"online")})}function ed(n){let t=new URLSearchParams(String(n).replace(/^[^?]*\??/,"")),e=t.get("c"),i=t.get("l");if(Ut.close(),ie="",i){nd(i);return}/^\d{6}$/.test(e||"")?Fr(e):_t(st.terms?"online":"terms")}function zb(){if(!ne.ev){let n=ne.st.rev;wm(),he==="career"&&n!==ne.st.rev&&_t("career")}if(ee.me?(st.name=ee.me.name,ee.ship&&!hi.get("flown",0)&&(hi.set("flown",1),st.team=4,an&&!nt&&!$n&&ui())):st.team===4&&(st.team=0,an&&!nt&&!$n&&ui()),li(),["account","home"].includes(he)){let n=Ve;_t(he),Ve=Math.min(n,We.length-1),Bn()}he==="setup"&&an&&st.team===4&&ui(),Ut.room&&he==="room"&&Oh()}async function nd(n){let t=String(n).toUpperCase().replace(/[^A-Z0-9]/g,"");ie="Signing in",_t("account");try{let e=await ee.call("link/look",{code:t});Dm=t,jf=e,_t("confirm")}catch(e){ie=e.message,_t("account")}}var Dm="",jf=null;async function Dr(n,t="account"){if(!Vi){location.href={build:"/admin#build/new",tracks:"/admin#tracks",admin:"/admin"}[n]||"/account#"+n;return}ie="Opening the website",_t(t);try{let{code:e}=await ee.call("link",{});ie="",Dt.open(`${bn}/account#l=${e}&t=${n}`)}catch(e){ie=e.message}_t(t)}async function fm(n){let t=Nt("#au").value.trim(),e=Nt("#ap").value,i=Nt("#an"),s=n?Nt("#ae").value.trim():"";if(!t||!e||n&&!s){i.textContent="Fill in every box.";return}if(n&&!Nt("#ak").checked){i.textContent="Tick the box to agree first.";return}i.textContent=n?"Creating your account":"Signing in";try{let r=ee.took(await ee.call(n?"signup":"login",{username:t,password:e,...n?{email:s,name:st.name,agree:!0}:{}}));ie="",n&&(ie="You\u2019re in. Check your email for a link to confirm your address."),_t("account"),ee.flush()}catch(r){Nt("#an")&&(Nt("#an").textContent=r.message)}}var Nm={account:()=>{let n=ee.me,t=()=>{ie="",_t("home")};if(!n)return{shade:1,html:`<div class="scr"><div><h2>Account</h2><p class="lead" style="margin-top:12px;max-width:34em">Optional and free. Build your own pilot and ship, keep your stats, and set track records.</p><p class="note bad">${be(ie)}</p></div><div class="menu">ROWS</div></div>`,rows:Vi?[{label:"Create an account",act:()=>_t("signup")},{label:"Sign in",act:()=>_t("signin")},{label:"Use a code from the website",act:()=>Aa("Sign-in code","",9,s=>{s&&setTimeout(()=>nd(s),0)},"account","On the website, open your account, then Settings, then \u201CGet a code\u201D.")},{label:"Back",act:t}]:[{label:"Create an account",act:()=>{location.href="/account#new"}},{label:"Sign in",act:()=>{location.href="/account"}},{label:"Back",act:t}],back:t};let e=n.stats,i=hh(e.xp);return{shade:1,html:`<div class="scr"><div class="split"><div class="list">ROWS</div><div class="me"><div class="top">${wr(n.pilot,96,n.name)}<div><h2>${be(n.name)}</h2><p>Level ${i.level}</p><u><i style="width:${(e.xp-i.from)/(i.to-i.from)*100}%"></i></u></div></div><div class="six">${[[e.races,"Races"],[e.wins,"Wins"],[e.tds,"Takedowns"],[Math.round(e.dist/1e3),"km flown"],[e.podiums,"Podiums"],[e.records,"Records"]].map(([s,r])=>`<p><b>${(+s).toLocaleString("en-GB")}</b>${r}</p>`).join("")}</div><p class="note bad">${be(ie)}</p></div></div></div>`,rows:[{label:"Build your ship",act:()=>Dr("ship")},{label:"Build your pilot",act:()=>Dr("pilot")},{label:"All stats and laps",act:()=>Dr("stats")},{label:"Sign out",act:async()=>{ie="",await ee.out(),_t("account")}},{label:"Delete account",act:()=>Dr("delete")},{label:"Back",act:t}],back:t}},confirm:()=>({shade:1,html:`<div class="scr"><div><h2>Sign in as ${be(jf.name)}?</h2><p class="lead" style="margin-top:12px">Username ${be(jf.username)}. Only continue if this is your own account.</p></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Yes, sign in",cls:"go",act:async()=>{try{ee.took(await ee.call("link/use",{code:Dm})),ie=""}catch(n){ie=n.message}_t("account")}},{label:"No",act:()=>{ie="",_t("account")}}],back:()=>_t("account")}),signin:()=>({shade:1,html:'<div class="scr"><h2>Sign in</h2><div class="duo"><label>Username<input id="au" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="16"></label><label>Password<input id="ap" type="password" autocomplete="current-password" maxlength="100"></label></div><p class="note bad" id="an" role="alert"></p><div class="menu flat">ROWS</div></div>',rows:[{label:"Sign in",cls:"go",act:()=>fm(!1)},{label:"Forgotten it?",act:()=>Dt.open(bn+"/account#forgot")},{label:"Back",act:()=>_t("account")}],back:()=>_t("account")}),signup:()=>({shade:1,html:'<div class="scr"><h2>Join Perigee</h2><div class="duo tri"><label>Username<input id="au" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="16"></label><label>Email<input id="ae" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" maxlength="254"></label><label>Password, 8 or more<input id="ap" type="password" autocomplete="new-password" maxlength="100"></label></div><label class="agree"><input id="ak" type="checkbox"><span>I\u2019m 13 or over and I agree to the terms and privacy policy.</span></label><p class="note bad" id="an" role="alert">Everyone can see your username, so don\u2019t use your real name. Your email stays private and is only for resetting your password.</p><div class="menu flat">ROWS</div></div>',rows:[{label:"Create account",cls:"go",act:()=>fm(!0)},{label:"Read the terms",act:()=>Dt.open(bn+"/terms")},{label:"Back",act:()=>_t("account")}],back:()=>_t("account")}),...q0({C:ne,esc:be,fmt:mn,ORD:Ia,$:Nt,sound:Zt,shipRow:Go,go:n=>_t(n),paint:()=>Bn(),row:()=>We[Ve],begin:()=>Ra(),town:()=>pm(),keep:()=>Sm(),leave:()=>{ne.ev=null,xt.id!==st.track?Cs("Docking",()=>{qi(st.track),ui(),_t("home")}):_t("home")},garage:()=>{Cs("Garage",()=>{ui(),Zt.play("menu"),_t("garage")})}}),staff:()=>({shade:1,html:`<div class="scr"><div><h2>${ee.me&&ee.me.role>1?"Admin":"Track builder"}</h2><p class="lead" style="margin-top:10px">These open in your browser. Tracks you publish are here when you come back.</p><p class="note bad">${be(ie)}</p></div><div class="menu">ROWS</div></div>`,rows:[{label:"Build a new track",act:()=>Dr("build","staff")},{label:"Edit tracks",act:()=>Dr("tracks","staff")},...ee.me&&ee.me.role>1?[{label:"Users, reports and rooms",act:()=>Dr("admin","staff")}]:[],{label:"Back",act:()=>{ie="",_t("home")}}],back:()=>{ie="",_t("home")}}),update:()=>({shade:1,html:`<div class="scr"><div><h2>Update ready</h2><p class="lead" style="margin-top:12px">Perigee ${be(Gi.name)}</p><ul class="news">${(Gi.notes||[]).slice(0,4).map(n=>`<li>${be(n)}</li>`).join("")}</ul><p class="note">It downloads in your browser. Open it when it\u2019s finished and tap Update. Your settings and account stay as they are.</p></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Update now",cls:"go",act:()=>Dt.open(bn+"/Perigee.apk?v="+(+Gi.code||0))},{label:"Later",act:()=>_t("home")}],back:()=>_t("home")}),home:()=>({html:`<div class="scr home${Gi?" tight":""}"><div><h1>Perigee</h1><p class="sub">Anti-gravity racing, a long way up.</p></div><div class="menu">ROWS</div>${ee.me&&ee.me.role?`<button class="row adm" data-i="${Gi?7:6}">${ee.me.role>1?"Admin":"Track builder"}</button>`:""}</div>`,rows:[...Gi?[{label:"Update to version "+be(Gi.name),act:()=>_t("update")}]:[],{label:"Career",act:()=>{ie="",ne.ev=null,_t("career")}},{label:"Race",act:()=>{st.mode=0,_t("setup")}},{label:"Online",act:()=>{ie="",_t(st.terms?"online":"terms")}},{label:"Time trial",act:()=>{st.mode=1,_t("setup")}},{label:ee.me?"Account: "+be(ee.me.name):"Account",act:()=>{ie="",_t("account")}},{label:"Settings",act:()=>{Fh="home",_t("settings")}},...ee.me&&ee.me.role?[{label:"Admin",ext:1,act:()=>{ie="",_t("staff")}}]:[]],back:()=>{Vi&&Dt.quit()}}),setup:()=>({html:`<div class="scr setup"><h2>${st.mode?"Time trial":"Race"}</h2><div class="menu">ROWS</div><p class="note"></p></div><svg class="outline" viewBox="0 0 220 220"><path fill="none" stroke="#f5f1e8" stroke-width="7" stroke-linejoin="round" d="${Qf()}"/></svg><div class="stats"></div>`,rows:[{label:"Track",val:()=>Bh().name,chg:n=>{st.track=pn.step(st.track,n),kr=.45}},{label:"Class",val:()=>dn[st.cls].name,chg:n=>{st.cls=ma[(ma.indexOf(st.cls)+n+4)%4]}},Go,...st.track==="draft"&&!st.mode?[{label:"Rivals",val:()=>cs?cs+" computer"+(cs>1?"s":""):"None",chg:n=>{cs=(cs+n+8)%8}}]:[],{label:"Start",cls:"go wide",act:()=>{li(),Ra()}}],upd:()=>{let n=Gh(),t=Bh(),e=hi.get("best."+t.id+"."+dn[st.cls].id,0);Nt(".note").textContent=t.id==="draft"&&!st.mode?cs?`A ${t.laps}-lap race against ${cs===1?"one computer ship":cs+" computer ships"}.`:"The track is all yours, for as long as you like.":[t.place+". ",dn[st.cls].note+" ",n.from+". ",t.place+". "+(xt.id===t.id?(xt.track.length/1e3).toFixed(1)+" km, "+(st.mode?3:t.laps)+" laps. ":"")][Math.min(3,Ve)]+(e?"Your best lap: "+mn(e):""),Nt(".stats").innerHTML=`<p class="x">${n.name}</p>`+[["Top speed","speed"],["Thrust","accel"],["Handling","handling"],["Shield","shield"]].map(([i,s])=>`<div>${i}<u><i style="width:${n[s]*100}%"></i></u></div>`).join("")},back:()=>_t("home")}),online:()=>({shade:1,html:`<div class="scr"><h2>Online</h2><div class="split room"><div class="list">ROWS</div><div class="races"><p class="hd">Races to join</p><div id="rl"></div><p class="note bad">${be(ie)}</p></div></div></div>`,rows:[{label:"Quick race",cls:"go",act:kb},{label:"Host a race",act:()=>{ie="",_t("host")}},{label:"Enter a room code",act:()=>{Qn="",_t("join")}},{label:"Play on a TV",act:()=>{ie="",_t("tvhelp")}},Bf,Go,{label:"Back",act:()=>_t("home")}],live:()=>{ii-Yf>3.5&&(Yf=ii,Fb())},back:()=>_t("home")}),tvhelp:()=>({shade:1,html:`<div class="scr"><div><h2>Play on a TV</h2><ol class="news"><li>On the TV\u2019s web browser, or a laptop plugged into it, open <b>${bn.replace(/^https?:\/\//,"")}/tv</b></li><li>Point your phone\u2019s camera at the square on the TV, or enter its code here.</li><li>Up to four phones can join. Tilt to steer, and watch the TV.</li></ol></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Enter the TV\u2019s code",cls:"go",act:()=>Aa("TV code","",6,n=>{let t=n.toUpperCase().replace(/[^A-Z0-9]/g,"");t&&(Vi?Dt.open(bn+"/pad?c="+t):location.href="/pad?c="+t)},"tvhelp","Five letters and numbers, shown on the TV.")},{label:"Back",act:()=>_t("online")}],back:()=>_t("online")}),host:()=>({shade:1,html:'<div class="scr"><h2>Host a race</h2><div class="split"><div class="list">ROWS</div><p class="lead" id="hn"></p></div></div>',rows:[{label:"Open the room",cls:"go",act:()=>Fr("",!!st.pub,st.title)},{label:"Room name",val:()=>st.title||st.name+"\u2019s race",chg:()=>{st.title=Lb()},act:()=>Aa("Room name",st.title,24,n=>{st.title=n},"host","Leave it empty to use your own name.")},{label:"Who can join",val:()=>st.pub?"Anyone":"Invite only",chg:()=>{st.pub=st.pub?0:1}},{label:"Back",act:()=>_t("online")}],upd:()=>{Nt("#hn").textContent=st.pub?"Shows in the list of races for everyone to join. Voice chat is off.":"Only people with the invite or room code can join. Voice chat is available."},back:()=>_t("online")}),edit:()=>({shade:1,html:`<div class="scr"><div class="edit"><label for="ed">${be(ls.title)}</label><input id="ed" maxlength="${ls.max}" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" value="${be(ls.value)}"><p class="note">${be(ls.hint||"")}</p></div><div class="menu flat">ROWS</div></div>`,rows:[{label:"Save",cls:"go",act:()=>{let n=Nt("#ed").value.replace(/[^\p{L}\p{N} '_.!\-]/gu,"").replace(/\s+/g," ").trim().slice(0,ls.max);ls.done(n),li(),_t(Wo(ls.from))}},{label:"Cancel",act:()=>_t(Wo(ls.from))}],back:()=>_t(Wo(ls.from))}),terms:()=>({shade:1,html:'<div class="scr"><h2>Before you race online</h2><p class="lead">Keep names and voice chat friendly. No abuse, hate, sexual content or cheating. You can block or report anyone from the room, and people who break the rules can be banned. You need to be 13 or over.</p><div class="menu flat">ROWS</div></div>',rows:[{label:"Agree and continue",cls:"go",act:()=>{st.terms=1,li();let n=Zf;Zf="",n?Fr(n):_t("online")}},{label:"Read the full terms",act:()=>Dt.open(bn+"/terms")},{label:"Back",act:()=>_t("home")}],back:()=>_t("home")}),player:()=>{let n=(Ut.room?Ut.room.players:[]).find(e=>e.id===Of)||{id:0,name:"Player",u:""},t=Or(n.u);return{shade:1,html:`<div class="scr"><h2>${be(um(n))}</h2><p class="note">${be(ie)}</p><div class="menu">ROWS</div></div>`,rows:[...n.voice?[{label:Se.muted.has(n.id)?"Unmute voice":"Mute voice",act:()=>{Se.muted.has(n.id)?Se.muted.delete(n.id):Se.muted.add(n.id),_t("player")}}]:[],{label:t?"Unblock player":"Block player",act:()=>{st.blocked=t?st.blocked.filter(e=>e!==n.u):[...st.blocked,n.u].slice(-200),li(),ie=t?"Unblocked.":"Blocked. Their name is hidden, you won\u2019t hear them, and rooms they host won\u2019t show in your list.",Jf(),_t("player")}},{label:"Report player",act:()=>{ie="",_t("report")}},{label:"Back",act:()=>{ie="",_t(Wo("room"))}}],back:()=>{ie="",_t(Wo("room"))}}},report:()=>{let n=t=>()=>{Ut.send({t:"report",id:Of,why:t}),ie="Reported. Thank you. You can block them too.",_t("player")};return{shade:1,html:'<div class="scr"><h2>What\u2019s wrong?</h2><div class="menu">ROWS</div></div>',rows:[{label:"Offensive name",act:n("name")},{label:"Abusive voice chat",act:n("voice")},{label:"Offensive room name",act:n("room")},{label:"Cheating",act:n("cheat")},{label:"Cancel",act:()=>_t("player")}],back:()=>_t("player")}},join:()=>({shade:1,cols:5,html:'<div class="scr"><h2>Room code</h2><p class="code" aria-live="polite"></p><div class="pad10">ROWS</div></div>',rows:[..."1234567890"].map(n=>({label:n,cls:"key",act:()=>{Qn.length<6&&(Qn+=n),Qn.length===6&&Fr(Qn)}})).concat([{label:"Delete",cls:"key w2",act:()=>{Qn=Qn.slice(0,-1)}},{label:"Back",cls:"key w2",act:()=>_t("online")}]),upd:()=>{Nt(".code").textContent=(Qn+"\u2013\u2013\u2013\u2013\u2013\u2013").slice(0,6).replace(/(...)/,"$1 ")},back:()=>{Qn?(Qn=Qn.slice(0,-1),Bn()):_t("online")}}),wait:()=>({shade:1,html:`<div class="scr"><h2>Connecting</h2><p class="lead">${Qn?"Joining room "+be(Qn):"Opening a room"}</p><div class="menu flat">ROWS</div></div>`,rows:[{label:"Cancel",act:()=>{Ut.close(),_t("online")}}],back:()=>{Ut.close(),_t("online")}}),room:()=>{let n=Ut.room,t=n.host===Ut.id,e=n.phase!=="lobby",i=o=>l=>{let c={t:"room",track:n.track,cls:n.cls,fill:n.fill};c[o]=o==="fill"?1-c[o]:o==="track"?pn.step(n.track,l):(c[o]+l+3)%3,Ut.send(c)},s=[...t?[{label:"Start race",cls:"go",act:()=>Ut.send({t:"go"})},{label:"Track",val:()=>n.tname,chg:i("track")},{label:"Class",val:()=>dn[n.cls].name,chg:i("cls")},{label:"Computer rivals",val:()=>n.fill?"Fill the grid":"None",chg:i("fill")}]:[],{...Go,chg:o=>{Go.chg(o),Oh()}},...n.pub?[]:[{label:"Voice chat",val:()=>Se.on?"On":"Off",chg:async()=>{Se.on?Se.stop():await Se.start(),he==="room"&&Bn()}}],{...Bf,chg:()=>{Bf.chg(),Oh()},act:()=>Aa("Pilot name",st.name,14,o=>{Kf(o),Oh()},"room")},...t?[{label:"Room name",act:()=>Aa("Room name",st.title||n.title,24,o=>{st.title=o,Ut.send({t:"room",track:n.track,cls:n.cls,fill:n.fill,title:o})},"room")}]:[],{label:"Invite friends",act:Ob},{label:"Leave room",act:()=>{Se.stop(),Ut.close(),ie="",_t("online")}}],r=s.length,a=n.players.map(o=>({label:o.name,ext:1,act:()=>{o.id!==Ut.id&&(Of=o.id,ie="",_t("player"))}}));return{shade:1,html:`<div class="scr"><div class="split room"><div class="list">ROWS</div><div class="side"><p class="hd">${be(Or((n.players.find(o=>o.id===n.host)||{}).u)?"Room":n.title)}</p><p class="code">${be(n.code.replace(/(...)/,"$1 "))}</p><div class="ppl">${n.players.map((o,l)=>`<button class="row who${o.id===Ut.id?" me":""}" data-i="${r+l}"><b>${Pm(o)}${be(um(o))}</b><span>${o.voice?'<svg class="mic" viewBox="0 0 24 24" aria-label="Voice on"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V22h2v-3.1A7 7 0 0 0 19 12z"/></svg>':""}${o.racing?"Racing":o.id===n.host?"Host":o.ship?"Own ship":Kn[o.team]?Kn[o.team].name:""}</span></button>`).join("")}</div><p class="note bad">${be(ie)}</p><p class="note" id="rn">${e?"A race is still running. The next one can start when everyone has finished.":t?n.players.length<2?n.pub?"Your race is in the public list. Wait for others, or start now against the computer.":"Private room. Send the invite. Tap a player to mute, block or report.":"":`${be(n.tname)}, ${dn[n.cls].name} class. Waiting for the host to start.`}</p></div></div></div>`,rows:[...s,...a],live:()=>{let o=Ut.room;if(o&&o.auto&&o.phase==="lobby"){let l="Starts by itself in "+Math.max(0,Math.ceil((o.auto-Ut.now())/1e3))+" seconds";Nt("#rn").textContent!==l&&(Nt("#rn").textContent=l)}},back:()=>{Se.stop(),Ut.close(),ie="",_t("online")}}},settings:()=>({shade:1,html:'<div class="scr"><h2>Settings</h2><div class="split"><div class="list">ROWS</div><div><p style="margin-bottom:10px">Tilt right now</p><div class="live"><i></i></div><p id="padn" class="sub" style="margin-top:18px"></p></div></div></div>',rows:[{label:"Phone steering",val:()=>["Tilt","Touch"][st.steer],chg:Lh("steer",2)},{label:"Tilt response",val:()=>["Gentle","Normal","Quick","Twitchy"][st.sens],chg:Lh("sens",4)},{label:"Tilt centre",val:()=>Math.abs(st.zero)<.01?"Level":Math.round(st.zero*57)+"\xB0 offset",chg:()=>{st.zero=0},act:()=>Dt.calibrate(),tip:"Hold the phone how you like to play, then tap here."},{label:"Steering assist",val:()=>["Off","Light","Strong"][st.assist],chg:Lh("assist",3)},{label:"Controller auto-thrust",val:()=>st.auto?"On":"Off",chg:cm("auto")},{label:"Camera",val:()=>["Close","Far","Nose"][st.view],chg:Lh("view",3)},{label:"Music",val:()=>st.music||"Off",chg:n=>{st.music=Ge(st.music+n,0,10),Zt.setVol(st)}},{label:"Effects",val:()=>st.fx||"Off",chg:n=>{st.fx=Ge(st.fx+n,0,10),Zt.setVol(st)}},{label:"Takedown replays",val:()=>st.replay?"On":"Off",chg:cm("replay")},{label:"Vibration",val:()=>st.buzz?"On":"Off",chg:n=>{st.buzz=!st.buzz,Dt.buzz(60)}},{label:"Graphics",val:()=>["Fast","Full"][st.gfx],chg:n=>{st.gfx=1-st.gfx,Nr=1,gn.dispose(),gn=new Cr(hs,st.gfx),gn.out.uniforms.bg.value=xt.th.bloom||1,Rs()}},{label:"Controls guide",act:()=>_t("controls")},{label:"Done",cls:"go",act:()=>dm()}],live:()=>{Nt(".live i").style.left=Ge(50+(Dt.rawTilt-st.zero)/.9*50,0,100)+"%";let n=(Dt.pad?"Controller connected: "+Dt.pad.replace(/\(.*/,""):"No controller connected. Pair it in Android\u2019s Bluetooth settings, or plug it in by USB.")+(Dt.hasTilt?"":" No tilt sensor found yet.");Nt("#padn").textContent!==n&&(Nt("#padn").textContent=n)},back:()=>dm()}),controls:()=>({shade:1,html:'<div class="scr"><h2>Controls</h2><div class="split" style="grid-template-columns:1fr 1fr"><div class="keys"><h3>Phone</h3><b>Tilt</b><span>Steer, like a wheel</span><b>Lower corners</b><span>Left and right airbrakes. Hold both to brake</span><b>Round button</b><span>Use the item you picked up</span><b>Green cross</b><span>Turn it into energy instead</span><b>Thrust</b><span>Automatic</span></div><div class="keys"><h3>Xbox controller</h3><b>Left stick</b><span>Steer</span><b>RT or A</b><span>Thrust</span><b>LB, RB</b><span>Airbrakes</span><b>LT</b><span>Brake</span><b>X</b><span>Use item</span><b>B</b><span>Absorb it as energy</span><b>Y</b><span>Change camera</span><b>Menu</b><span>Pause</span></div></div><div class="menu">ROWS</div></div>',rows:[{label:"Back",cls:"go",act:()=>_t("settings")}],back:()=>_t("settings")}),pause:()=>({shade:1,html:`<div class="scr"><h2>${Da?"Still racing":"Paused"}</h2><div class="menu">ROWS</div></div>`,rows:Da?[{label:"Resume",act:qo},{label:"Set tilt centre here",act:()=>{Dt.calibrate(),li(),qo()}},{label:"Settings",act:()=>{Fh="pause",_t("settings")}},{label:"Leave race",act:zf}]:[{label:"Resume",act:qo},{label:"Set tilt centre here",act:()=>{Dt.calibrate(),li(),qo()}},{label:"Restart",act:()=>Ra()},{label:"Settings",act:()=>{Fh="pause",_t("settings")}},{label:"Leave race",act:()=>ne.ev?pm():Xo()}],back:qo}),results:()=>{let n=nt.results(),t=nt.me;if(Da){let e=()=>`<tr><th></th><th>${be(xt.def.name)}</th><th>Time</th><th>Best lap</th><th>Takedowns</th></tr>`+nt.results().map((s,r)=>`<tr${s.ship.me?' class="me"':""}><td>${r+1}</td><td>${Db(s.ship)}${be(s.ship.me?st.name:s.ship.name)}</td><td>${s.ship.finish?mn(s.time):s.ship.out?"Out of time":"Racing"}</td><td>${mn(s.best)}</td><td>${s.ship.tds||""}</td></tr>`).join(""),i=0;return{shade:1,html:`<div class="scr"><div class="split"><div><table class="tbl">${e()}</table></div><div style="display:flex;flex-direction:column;justify-content:space-between"><div><h2 id="rk">${Ia[t.rank]}</h2><p class="sub">${t.out?"The race closed 60 seconds after the winner.":gt.newBest?"New best lap: "+mn(gt.best):""}</p><p class="sub" id="news">${be(Es)}</p></div><div class="menu">ROWS</div></div></div></div>`,rows:[{label:Ut.live?"Back to room":"Done",act:zf},{label:"Main menu",act:Xo}],back:zf,live:()=>{ii-i>.5&&nt&&(i=ii,Nt(".tbl").innerHTML=e(),Nt("#rk").textContent=Ia[nt.me.rank])}}}return{shade:1,html:`<div class="scr"><div class="split"><div><table class="tbl"><tr><th></th><th>${be(xt.def.name)}</th><th>Time</th><th>Best lap</th>${nt.trial?"":"<th>Takedowns</th>"}</tr>${nt.trial?t.laps.map((e,i)=>`<tr${e===Math.min(...t.laps)?' class="me"':""}><td>${i+1}</td><td>Lap</td><td>${mn(e)}</td><td></td></tr>`).join(""):n.map((e,i)=>`<tr${e.ship.me?' class="me"':""}><td>${i+1}</td><td>${be(e.ship.me?st.name:e.ship.name)}</td><td>${mn(e.time)}</td><td>${mn(e.best)}</td><td>${e.ship.tds||""}</td></tr>`).join("")}</table></div><div style="display:flex;flex-direction:column;justify-content:space-between"><div><h2>${nt.trial?mn(t.finish):Ia[t.rank]}</h2><p class="sub">${gt.newBest?"New best lap: "+mn(gt.best):"Your best lap: "+mn(gt.best)}</p><p class="sub" id="news">${be(Es)}</p></div><div class="menu">ROWS</div></div></div></div>`,rows:[{label:"Race again",act:()=>Ra()},{label:"Next track",act:()=>{st.track=pn.step(st.track,1),li(),Ra()}},{label:"Menu",act:Xo}],back:Xo}}};function dm(){li(),nt&&(nt.assist=[0,.45,.8][st.assist]),_t(Fh)}var Mn=null,kr=0;function _t(n){n==="home"&&Gi&&!em&&(em=!0,n="update"),n==="online"&&Gi&&10<Gi.min&&(ie="",n="update"),he=n,n==="online"&&(Yf=-99);let t=Nt("#ui");if(!n){t.innerHTML="",t.className="",t.hidden=!0,Mn=null,We=[];return}Mn=Nm[n](),We=Mn.rows,Ve=n==="setup"?We.length-1:n==="career"?ne.at:0,t.hidden=!1,t.className=Mn.shade?"shade":"",t.innerHTML=Mn.html.replace("ROWS",()=>We.filter(e=>!e.ext).map((e,i)=>e.val?Ib(e,i):`<button class="row ${e.cls||""}" data-i="${i}">${e.label}</button>`).join("")),Bn(n==="career")}function Bn(n){document.querySelectorAll("#ui .row").forEach((t,e)=>{t.classList.toggle("on",e===Ve);let i=We[e];i.val&&(t.querySelector("b").textContent=i.val()),n&&e===Ve&&t.scrollIntoView({block:"nearest"})}),Mn&&Mn.upd&&Mn.upd()}var Vh=n=>{let t=We[Ve];t&&t.chg&&(t.chg(n),Zt.sfx("move"),li(),he&&Bn())},id=()=>{let n=We[Ve];if(n)if(Zt.sfx("ok"),n.act){let t=he;n.act(),he&&(n.val||he===t&&Mn.cols)&&Bn()}else n.chg&&Vh(1)};Nt("#ui").addEventListener("click",n=>{let t=n.target.closest(".row");if(!t)return;Dt.mode==="pad"&&(Dt.mode="tilt"),Ve=+t.dataset.i;let e=n.target.closest("s");Bn(),e&&We[Ve].chg?Vh(+e.dataset.d):id()});function Hb(){let n=Dt.nav,t=Dt.hit;if(Mn){if(Mn.cols){let e=(n.right?1:0)-(n.left?1:0)+(n.down?Mn.cols:0)-(n.up?Mn.cols:0);e&&(Ve=Ge(Ve+e,0,We.length-1),Zt.sfx("move"),Bn())}else(n.up||n.down)&&(Ve=(Ve+(n.down?1:-1)+We.length)%We.length,Zt.sfx("move"),Bn(!0));n.left&&Vh(-1),n.right&&Vh(1),t.a||t.menu&&he!=="pause"&&he!=="home"?(Dt.hit={},id()):(t.b||t.back||t.menu&&he==="pause")&&(Dt.hit={},Zt.sfx("back"),Mn.back&&Mn.back())}}function Na(){if(!(!nt||On||nt.me.finish||nt.me.out||$n)){if(Da){he||(Nt("#hud").hidden=!0,_t("pause"));return}On=!0,Nt("#hud").hidden=!0,Zt.engine(!1,0,0,0,0),_t("pause")}}function qo(){On=!1,Nt("#hud").hidden=!1,_t(null),ti.n=0}function Xo(){Se.stop(),Ut.close(),Dt.lock(!1),Nt("#hud").hidden=!0,On=!1,Cs("Docking",()=>{xt.id!==st.track&&qi(st.track),ui(),Zt.play("menu"),_t("home")})}function pm(){Dt.lock(!1),Nt("#hud").hidden=!0,On=!1,Cs("Back to town",()=>{ne.ev=null,ui(),Zt.play("menu"),_t("career")})}function Ra(){if(ne.ev){let n=Pf(ne.ev);pn.extra[n.id]=n,Cs(ne.ev.name,()=>{xt.id!==n.id&&(qi(n.id),Ko=null),zh()});return}Cs(Bh().name,()=>{xt.id!==st.track&&(qi(st.track),Ko=null),zh()})}function Cs(n,t){$n=!0;let e=Nt("#veil");e.querySelector("span").textContent=n,e.className="",Nt("#ui").hidden=!0,setTimeout(()=>{t(),Jo(),requestAnimationFrame(()=>{e.className="off",$n=!1,Ua=performance.now(),ti.n=0})},380)}for(let[n,t]of[["#zl","l"],["#zr","r"]]){let e=Nt(n),i=()=>{Dt.touch[t]=!1,e.classList.remove("on")};e.addEventListener("pointerdown",s=>{Dt.mode="tilt";try{e.setPointerCapture(s.pointerId)}catch{}Dt.touch[t]=!0,e.classList.add("on")});for(let s of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(s,i)}Nt("#item").addEventListener("pointerdown",()=>{Dt.touchHit.x=1});Nt("#absorb").addEventListener("pointerdown",()=>{Dt.touchHit.b=1});Nt("#mic").addEventListener("pointerdown",Im);Nt("#pauseB").addEventListener("click",()=>{Dt.mode=Dt.mode==="pad"?"tilt":Dt.mode,Na()});addEventListener("keydown",n=>{he==="join"&&/^\d$/.test(n.key)&&(We["1234567890".indexOf(n.key)].act(),he==="join"&&Bn())});Vi&&document.body.classList.add("app");Nt("#turn").addEventListener("click",async()=>{try{await document.documentElement.requestFullscreen({navigationUI:"hide"}),await screen.orientation.lock("landscape")}catch{Nt("#turn").style.display="none"}});addEventListener("contextmenu",n=>n.preventDefault());var Um=()=>{Zt.start(),Dt.ask()};addEventListener("pointerdown",Um);addEventListener("keydown",Um);document.addEventListener("visibilitychange",()=>{Se.hush(document.hidden),document.hidden?(Na(),Zt.hold(!0)):(Zt.hold(!1),Ua=performance.now())});window.perigeePause=()=>{Se.hush(!0),Na(),Zt.hold(!0)};var mm=0;window.perigeeResume=()=>{ee.sync(),Mm(),pn.refresh().then(()=>{he==="setup"&&Bn()}),clearTimeout(mm),mm=setTimeout(()=>{nt&&!nt.me.finish&&innerWidth>innerHeight&&Dt.lock(!0)},1500),Se.hush(!1),Zt.hold(!1),Ua=performance.now()};addEventListener("resize",()=>Rs());var Ua=0,ii=0,gm=9,xm=0,ti={n:0,t:0};function Vb(n){if(On||$n||!nt)return;if(ti.n++,ti.n<40){ti.t=0;return}if(ti.t+=n,ti.n<130)return;let t=ti.t/90;ti.n=39,ti.t=0,t>20.5&&Nr>.5?(Nr=Math.max(.5,Nr*(t>30?.72:.85)),Rs(),ti.n=0):t>24&&st.gfx&&(st.gfx=0,Nr=.8,gn.dispose(),gn=new Cr(hs,0),gn.out.uniforms.bg.value=xt.th.bloom||1,Rs(),li(),ti.n=0)}var Hf=!1,vm=0,ym=0;function Fm(n){if((innerWidth!==vm||innerHeight!==ym)&&(vm=innerWidth,ym=innerHeight,Rs()),ii+=n,Dt.poll(n),Dt.pad&&!Hf&&!nt&&ii>1&&Zt.sfx("pickup"),!Dt.pad&&Hf&&Dt.mode==="pad"&&(Dt.mode="tilt",nt&&!On&&Na()),Hf=!!Dt.pad,Object.keys(Dt.hit).length&&Zt.start(),Se.on&&(xm+=n)>.12){xm=0,Se.update(Ub);let t=Se.mic?"on":"off";An.mic!==t&&(An.mic=t,Nt("#mic").className=t)}if(An.mic!==void 0&&!Se.on&&(An.mic=void 0,Nt("#mic").className=""),he&&(Hb(),Mn&&Mn.live&&Mn.live()),!nt&&!$n&&(gm+=n)>.5){gm=0;let t=Dt.link();t&&ed(t)}if(kr>0&&(kr-=n)<=0&&(kr=0,xt.id!==st.track)){let t=Ve,e=he;!nt&&e&&Cs(Bh().name,()=>{qi(st.track),ui(),_t(e==="room"&&!Ut.live?"online":e==="wait"&&Ut.room?"room":e),Ve=Math.min(t,We.length-1),Bn()})}if(Ye.on&&nt&&!On&&!$n)if(Object.keys(Dt.hit).some(t=>t!=="up"&&t!=="down"))Dt.hit={},Ye.stop();else{Jo(n);return}if(nt&&!On&&!$n){if(Ye.ease<1&&(Ye.ease=Math.min(1,Ye.ease+n*.9),n*=Ye.ease),!he){Dt.hit.up&&Se.on&&Im();let t=Dt.hit;(t.menu||t.back)&&Na(),nt.me.out&&(t.x=t.b=0),t.x&&nt.use(nt.me),t.b&&nt.absorb(nt.me),(t.y||t.view)&&(st.view=(st.view+1)%3,li()),nt.state==="grid"&&An.mode!==Dt.mode&&(An.mode=Dt.mode,Gf())}if(!On){let t=nt.online&&(Ut.live||Ut.trying),e=t?(Ut.now()-Cm)/1e3:0;t&&nt.state==="grid"&&Math.abs(nt.count+e)>.1&&(nt.count=-e),t&&nt.state==="grid"&&e<-4?Nt("#hint").textContent="Waiting for everyone":t&&nt.state==="grid"&&Nt("#hint").textContent==="Waiting for everyone"&&Gf(),!nt.me.finish&&!nt.me.out&&Object.assign(nt.me.in,he?{steer:0,thrust:0,abL:0,abR:0}:Dt.drive()),nt.update(n),t&&nt.state==="race"&&(nt.time=e),Cb(),nt.state==="race"&&Ye.record(),nt.online&&Ut.tick(nt,n),nt.online&&!nt.me.finish&&!nt.me.out&&nt.ships.some(i=>i.pid&&!i.bot&&i.finish&&nt.time>i.finish+60)&&(nt.me.out=!0,nt.me.item=null,En("Out of time",3),Ut.send({t:"done"}),Rm(),gt.ending=2.5),Pb(n),gt.ending&&(gt.ending-=n)<=0&&(gt.ending=0,Nt("#hud").hidden=!0,Dt.lock(!1),ne.ev?(ne.out=Lf(ne.st,ne.ev,nt),Sm(),_t(ne.out.first&&ne.ev.boss?"planet":"careerend")):_t("results"))}}Jo(n)}function Jo(n=0){if(xt){xt.u.time.value=ii;{let t=nt?nt.me:an&&an.ship;if(t){let e=xt.track,i=Math.floor(e.wrap(t.dist)/e.ds/e.sunStep)%e.sunAt.length,s=e.cave(e.wrap(t.dist),t.x),r=e.sunAt[i]*s;xt.lit+=(r-xt.lit)*(n?1-Math.exp(-n*8):1),xt.sun.intensity=xt.th.sunPow*.55*(.1+.9*xt.lit)}}if(nt&&gt){let t=nt.me;if(Ye.on&&!On){let e=Ye.step(n);Ye.on&&(Ye.camera(n||.016),Uh(gt,Ye.ships,ii,e))}else(!On||n===0)&&(Am(n||.016,ii),Uh(gt,nt.ships,ii,On?0:n),gt.pads.update(nt.time+ii*0));Nt("#hud").hidden||(Eb(n),td.length&&Rb()),gt.hit*=Math.exp(-n*3.5),gn.out.uniforms.hit.value=gt.hit,Zt.engine(!On&&!he&&!Ye.on,t.vs/nt.cls.v,t.thrust,t.boostT>0,t.scrape)}else an&&(Ur=an.sparks,Sb(ii),Uh(an,[an.ship],ii,n),Zt.engine(!1,0,0,0,0),gn.out.uniforms.hit.value=0);xt.dust.u.cam.value.copy(re.position),xt.sky.group.position.copy(re.position),gn.out.uniforms.tm.value=ii*60%100,re.updateMatrixWorld(),gn.render(ci,re)}}function km(n){if(requestAnimationFrame(km),$n&&!nt&&!an)return;let t=n-Ua;Ua=n,!(t<=0)&&(Vb(t),Fm(Math.min(t/1e3,.05)))}var Gb={get W(){return xt},get race(){return nt},get R(){return gt},get show(){return an},get scale(){return Nr},set:st,sound:Zt,input:Dt,renderer:hs,scene:ci,camera:re,tracks:pn,loadWorld:qi,clearRace:La,makeField:$o,drawField:Uh,raceCamera:Am,glowC:Tm,fmt:mn,ORD:Ia,esc:be,get mapPts(){return Zo},mapPath:Qf,eyes(n){Hh=n},showField(n,t){La(),an=$o(n),an.ship=t},startCouch(n){return La(),Ye.clear(),Da=Yo=!1,nt=new Ss(xt.track,{...n,couch:!0}),gt=$o(nt.ships),gt.pads=Tf(xt.track,nt,xt.th),ci.add(gt.pads.group),gt.hit=0,gt.wrecks=0,Zt.play(xt.def.theme),nt}};async function Wb(){try{await Promise.race([Promise.all([document.fonts.load("900 40px Archivo"),document.fonts.load("500 16px Archivo")]),new Promise(t=>setTimeout(t,2500))])}catch{}if(Dh=await y0(["cliff_c","cliff_n","basalt_c","basalt_n","icewall_c","icewall_n","sand_c","sand_n","ash_c","ash_n","snow_c","snow_n","rubble_c","rubble_n","crack"]),await new Promise(t=>setTimeout(t,60)),window.__tv){st.gfx=Ae?0:1,gn.dispose(),gn=new Cr(hs,st.gfx),pn.find(st.track)||(st.track="rust"),qi(st.track),Rs=()=>{};let{TV:t}=await Promise.resolve().then(()=>(Q0(),j0));await t(Gb,gn);return}let n=!Vi&&new URLSearchParams(location.search).get("draft")&&pn.draft();if(n&&(st.track="draft"),wm(),qi(st.track),ui(),_t("home"),Vi&&Zt.start(),Zt.play("menu"),Jo(),!Vi&&/^http/.test(location.protocol)){let t=new URLSearchParams(location.search).get("c");t&&ed("?c="+t)}ee.sync(),Mm(),pn.refresh().then(()=>{pn.find(st.track)||(st.track="rust"),he==="setup"&&Bn()}),n&&(st.mode=0,_t("setup")),Nt("#veil").className="off",Ua=performance.now(),window.__test||requestAnimationFrame(km),window.__ready=!0}window.__test&&(window.__g={sound:Zt,N:Ut,A:ee,tracks:pn,useCode:nd,get want(){return kr},S:Nm,Car:Ph,CR:ne,begin:Ra,V:Se,RP:Ye,openLink:ed,get rows(){return We},get list(){return ni},act:id,get loading(){return $n},get race(){return nt},get R(){return gt},get W(){return xt},set:st,input:Dt,tick:Fm,go:_t,startRace:zh,loadWorld:qi,showcase:ui,frameOnce:Jo,resize:Rs,pause:Na,toMenu:Xo,get screenId(){return he},renderer:hs,camera:re,get focus(){return Ve},rec:()=>gt.rec});Wb().catch(n=>{Nt("#veil span").textContent="Could not start: "+n.message+". Update Android System WebView in the Play Store and try again.",console.error(n)});})();
