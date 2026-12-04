var lf="168";var Yg=0,Xd=1,Zg=2;var im=1,cf=2,qi=3,cs=0,Vn=1,Pn=2,Ci=0,Pr=1,Wt=2,qd=3,$d=4,Kl=5,Ti=100,Kg=101,Jg=102,Qg=103,jg=104,Jl=200,Ys=201,e0=202,t0=203,La=204,Gu=205,n0=206,i0=207,s0=208,r0=209,a0=210,o0=211,l0=212,c0=213,u0=214,h0=0,f0=1,d0=2,dl=3,p0=4,m0=5,g0=6,x0=7,sm=0,_0=1,v0=2,Pi=0,uf=1,hf=2,ff=3,df=4,y0=5,pf=6,mf=7;var rm=300,Dr=301,zr=302,Wu=303,Xu=304,Ql=306,Fr=1e3,Hs=1001,qu=1002,si=1003,b0=1004;var Ao=1005;var xi=1006,lu=1007;var Vs=1008;var Zi=1009,am=1010,om=1011,Na=1012,gf=1013,Gs=1014,$i=1015,yi=1016,xf=1017,_f=1018,Or=1020,lm=35902,cm=1021,um=1022,_i=1023,hm=1024,fm=1025,Ir=1026,Br=1027,dm=1028,vf=1029,pm=1030,yf=1031;var bf=1033,ol=33776,ll=33777,cl=33778,ul=33779,$u=35840,Yu=35841,Zu=35842,Ku=35843,Ju=36196,Qu=37492,ju=37496,eh=37808,th=37809,nh=37810,ih=37811,sh=37812,rh=37813,ah=37814,oh=37815,lh=37816,ch=37817,uh=37818,hh=37819,fh=37820,dh=37821,hl=36492,ph=36494,mh=36495,mm=36283,gh=36284,xh=36285,_h=36286;var pl=2300,vh=2301,cu=2302,Yd=2400,Zd=2401,Kd=2402;var M0=3200,S0=3201;var gm=0,E0=1,Ai="",Jn="srgb",fs="srgb-linear",Mf="display-p3",jl="display-p3-linear",ml="linear",Bt="srgb",gl="rec709",xl="p3";var lr=7680;var Jd=519,w0=512,T0=513,A0=514,xm=515,R0=516,C0=517,P0=518,I0=519,yh=35044;var Qd="300 es",Yi=2e3,_l=2001,us=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fl=Math.PI/180,bh=180/Math.PI;function ls(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function yn(i,e,t){return Math.max(e,Math.min(t,i))}function L0(i,e){return(i%e+e)%e}function uu(i,e,t){return(1-t)*i+t*e}function Ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ge=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],p=n[2],d=n[5],x=n[8],_=s[0],g=s[3],m=s[6],T=s[1],b=s[4],C=s[7],B=s[2],I=s[5],D=s[8];return r[0]=a*_+o*T+l*B,r[3]=a*g+o*b+l*I,r[6]=a*m+o*C+l*D,r[1]=c*_+u*T+f*B,r[4]=c*g+u*b+f*I,r[7]=c*m+u*C+f*D,r[2]=p*_+d*T+x*B,r[5]=p*g+d*b+x*I,r[8]=p*m+d*C+x*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,p=o*l-u*r,d=c*r-a*l,x=t*f+n*p+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=f*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=p*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(hu.makeScale(e,t)),this}rotate(e){return this.premultiply(hu.makeRotation(-e)),this}translate(e,t){return this.premultiply(hu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hu=new pt;function _m(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function N0(){let i=vl("canvas");return i.style.display="block",i}var jd={};function Lr(i){i in jd||(jd[i]=!0,console.warn(i))}function U0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ep=new pt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),tp=new pt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),_a={[fs]:{transfer:ml,primaries:gl,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Jn]:{transfer:Bt,primaries:gl,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[jl]:{transfer:ml,primaries:xl,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(tp),fromReference:i=>i.applyMatrix3(ep)},[Mf]:{transfer:Bt,primaries:xl,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(tp),fromReference:i=>i.applyMatrix3(ep).convertLinearToSRGB()}},D0=new Set([fs,jl]),St={enabled:!0,_workingColorSpace:fs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!D0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=_a[e].toReference,s=_a[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return _a[i].primaries},getTransfer:function(i){return i===Ai?ml:_a[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(_a[e].luminanceCoefficients)}};function Nr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fu(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cr,Mh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cr===void 0&&(cr=vl("canvas")),cr.width=e.width,cr.height=e.height;let n=cr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=cr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Nr(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Nr(t[n]/255)*255):t[n]=Nr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},z0=0,yl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=ls(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(du(s[a].image)):r.push(du(s[a]))}else r=du(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function du(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var F0=0,Qn=class i extends us{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Hs,s=Hs,r=xi,a=Vs,o=_i,l=Zi,c=i.DEFAULT_ANISOTROPY,u=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=ls(),this.name="",this.source=new yl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fr:e.x=e.x-Math.floor(e.x);break;case Hs:e.x=e.x<0?0:1;break;case qu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fr:e.y=e.y-Math.floor(e.y);break;case Hs:e.y=e.y<0?0:1;break;case qu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=rm;Qn.DEFAULT_ANISOTROPY=1;var Gt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],p=l[1],d=l[5],x=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+_)<.1&&Math.abs(x+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,C=(d+1)/2,B=(m+1)/2,I=(u+p)/4,D=(f+_)/4,H=(x+g)/4;return b>C&&b>B?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=I/n,r=D/n):C>B?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=I/s,r=H/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=D/r,s=H/r),this.set(n,s,r,t),this}let T=Math.sqrt((g-x)*(g-x)+(f-_)*(f-_)+(p-u)*(p-u));return Math.abs(T)<.001&&(T=1),this.x=(g-x)/T,this.y=(f-_)/T,this.z=(p-u)/T,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sh=class extends us{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Qn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new yl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends Sh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bl=class extends Qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eh=class extends Qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],p=r[a+0],d=r[a+1],x=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=p,e[t+1]=d,e[t+2]=x,e[t+3]=_;return}if(f!==_||l!==p||c!==d||u!==x){let g=1-o,m=l*p+c*d+u*x+f*_,T=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let B=Math.sqrt(b),I=Math.atan2(B,m*T);g=Math.sin(g*I)/B,o=Math.sin(o*I)/B}let C=o*T;if(l=l*g+p*C,c=c*g+d*C,u=u*g+x*C,f=f*g+_*C,g===1-o){let B=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=B,c*=B,u*=B,f*=B}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],p=r[a+1],d=r[a+2],x=r[a+3];return e[t]=o*x+u*f+l*d-c*p,e[t+1]=l*x+u*p+c*f-o*d,e[t+2]=c*x+u*d+o*p-l*f,e[t+3]=u*x-o*f-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),p=l(n/2),d=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=p*u*f+c*d*x,this._y=c*d*f-p*u*x,this._z=c*u*x+p*d*f,this._w=c*u*f-p*d*x;break;case"YXZ":this._x=p*u*f+c*d*x,this._y=c*d*f-p*u*x,this._z=c*u*x-p*d*f,this._w=c*u*f+p*d*x;break;case"ZXY":this._x=p*u*f-c*d*x,this._y=c*d*f+p*u*x,this._z=c*u*x+p*d*f,this._w=c*u*f-p*d*x;break;case"ZYX":this._x=p*u*f-c*d*x,this._y=c*d*f+p*u*x,this._z=c*u*x-p*d*f,this._w=c*u*f+p*d*x;break;case"YZX":this._x=p*u*f+c*d*x,this._y=c*d*f+p*u*x,this._z=c*u*x-p*d*f,this._w=c*u*f-p*d*x;break;case"XZY":this._x=p*u*f-c*d*x,this._y=c*d*f-p*u*x,this._z=c*u*x+p*d*f,this._w=c*u*f+p*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],p=n+o+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=a*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(np.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(np.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pu.copy(this).projectOnVector(e),this.sub(pu)}reflect(e){return this.sub(pu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pu=new L,np=new hs,Ws=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ro.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(e.matrixWorld),this.union(Ro)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(va),Co.subVectors(this.max,va),ur.subVectors(e.a,va),hr.subVectors(e.b,va),fr.subVectors(e.c,va),ts.subVectors(hr,ur),ns.subVectors(fr,hr),Ns.subVectors(ur,fr);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-Ns.z,Ns.y,ts.z,0,-ts.x,ns.z,0,-ns.x,Ns.z,0,-Ns.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-Ns.y,Ns.x,0];return!mu(t,ur,hr,fr,Co)||(t=[1,0,0,0,1,0,0,0,1],!mu(t,ur,hr,fr,Co))?!1:(Po.crossVectors(ts,ns),t=[Po.x,Po.y,Po.z],mu(t,ur,hr,fr,Co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Hi=[new L,new L,new L,new L,new L,new L,new L,new L],di=new L,Ro=new Ws,ur=new L,hr=new L,fr=new L,ts=new L,ns=new L,Ns=new L,va=new L,Co=new L,Po=new L,Us=new L;function mu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Us.fromArray(i,r);let o=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=e.dot(Us),c=t.dot(Us),u=n.dot(Us);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var O0=new Ws,ya=new L,gu=new L,Xs=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):O0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);let t=ya.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ya,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(gu)),this.expandByPoint(ya.copy(e.center).sub(gu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vi=new L,xu=new L,Io=new L,is=new L,_u=new L,Lo=new L,vu=new L,kr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xu.copy(e).add(t).multiplyScalar(.5),Io.copy(t).sub(e).normalize(),is.copy(this.origin).sub(xu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Io),o=is.dot(this.direction),l=-is.dot(Io),c=is.lengthSq(),u=Math.abs(1-a*a),f,p,d,x;if(u>0)if(f=a*l-o,p=a*o-l,x=r*u,f>=0)if(p>=-x)if(p<=x){let _=1/u;f*=_,p*=_,d=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*l)+c;else p<=-x?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c):p<=x?(f=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(xu).addScaledVector(Io,p),d}intersectSphere(e,t){Vi.subVectors(e.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,n,s,r){_u.subVectors(t,e),Lo.subVectors(n,e),vu.crossVectors(_u,Lo);let a=this.direction.dot(vu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;is.subVectors(this.origin,e);let l=o*this.direction.dot(Lo.crossVectors(is,Lo));if(l<0)return null;let c=o*this.direction.dot(_u.cross(is));if(c<0||l+c>a)return null;let u=-o*is.dot(vu);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class i{constructor(e,t,n,s,r,a,o,l,c,u,f,p,d,x,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,f,p,d,x,_,g)}set(e,t,n,s,r,a,o,l,c,u,f,p,d,x,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=p,m[3]=d,m[7]=x,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/dr.setFromMatrixColumn(e,0).length(),r=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=a*u,d=a*f,x=o*u,_=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+x*c,t[5]=p-_*c,t[9]=-o*l,t[2]=_-p*c,t[6]=x+d*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*u,d=l*f,x=c*u,_=c*f;t[0]=p+_*o,t[4]=x*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-x,t[6]=_+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*u,d=l*f,x=c*u,_=c*f;t[0]=p-_*o,t[4]=-a*f,t[8]=x+d*o,t[1]=d+x*o,t[5]=a*u,t[9]=_-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*u,d=a*f,x=o*u,_=o*f;t[0]=l*u,t[4]=x*c-d,t[8]=p*c+_,t[1]=l*f,t[5]=_*c+p,t[9]=d*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,d=a*c,x=o*l,_=o*c;t[0]=l*u,t[4]=_-p*f,t[8]=x*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+x,t[10]=p-_*f}else if(e.order==="XZY"){let p=a*l,d=a*c,x=o*l,_=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=p*f+_,t[5]=a*u,t[9]=d*f-x,t[2]=x*f-d,t[6]=o*u,t[10]=_*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B0,e,k0)}lookAt(e,t,n){let s=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),ss.crossVectors(n,Zn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),ss.crossVectors(n,Zn)),ss.normalize(),No.crossVectors(Zn,ss),s[0]=ss.x,s[4]=No.x,s[8]=Zn.x,s[1]=ss.y,s[5]=No.y,s[9]=Zn.y,s[2]=ss.z,s[6]=No.z,s[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],p=n[9],d=n[13],x=n[2],_=n[6],g=n[10],m=n[14],T=n[3],b=n[7],C=n[11],B=n[15],I=s[0],D=s[4],H=s[8],R=s[12],w=s[1],O=s[5],ee=s[9],J=s[13],k=s[2],ue=s[6],G=s[10],V=s[14],te=s[3],Te=s[7],Ae=s[11],Re=s[15];return r[0]=a*I+o*w+l*k+c*te,r[4]=a*D+o*O+l*ue+c*Te,r[8]=a*H+o*ee+l*G+c*Ae,r[12]=a*R+o*J+l*V+c*Re,r[1]=u*I+f*w+p*k+d*te,r[5]=u*D+f*O+p*ue+d*Te,r[9]=u*H+f*ee+p*G+d*Ae,r[13]=u*R+f*J+p*V+d*Re,r[2]=x*I+_*w+g*k+m*te,r[6]=x*D+_*O+g*ue+m*Te,r[10]=x*H+_*ee+g*G+m*Ae,r[14]=x*R+_*J+g*V+m*Re,r[3]=T*I+b*w+C*k+B*te,r[7]=T*D+b*O+C*ue+B*Te,r[11]=T*H+b*ee+C*G+B*Ae,r[15]=T*R+b*J+C*V+B*Re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],p=e[10],d=e[14],x=e[3],_=e[7],g=e[11],m=e[15];return x*(+r*l*f-s*c*f-r*o*p+n*c*p+s*o*d-n*l*d)+_*(+t*l*d-t*c*p+r*a*p-s*a*d+s*c*u-r*l*u)+g*(+t*c*f-t*o*d-r*a*f+n*a*d+r*o*u-n*c*u)+m*(-s*o*u-t*l*f+t*o*p+s*a*f-n*a*p+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],p=e[10],d=e[11],x=e[12],_=e[13],g=e[14],m=e[15],T=f*g*c-_*p*c+_*l*d-o*g*d-f*l*m+o*p*m,b=x*p*c-u*g*c-x*l*d+a*g*d+u*l*m-a*p*m,C=u*_*c-x*f*c+x*o*d-a*_*d-u*o*m+a*f*m,B=x*f*l-u*_*l-x*o*p+a*_*p+u*o*g-a*f*g,I=t*T+n*b+s*C+r*B;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return e[0]=T*D,e[1]=(_*p*r-f*g*r-_*s*d+n*g*d+f*s*m-n*p*m)*D,e[2]=(o*g*r-_*l*r+_*s*c-n*g*c-o*s*m+n*l*m)*D,e[3]=(f*l*r-o*p*r-f*s*c+n*p*c+o*s*d-n*l*d)*D,e[4]=b*D,e[5]=(u*g*r-x*p*r+x*s*d-t*g*d-u*s*m+t*p*m)*D,e[6]=(x*l*r-a*g*r-x*s*c+t*g*c+a*s*m-t*l*m)*D,e[7]=(a*p*r-u*l*r+u*s*c-t*p*c-a*s*d+t*l*d)*D,e[8]=C*D,e[9]=(x*f*r-u*_*r-x*n*d+t*_*d+u*n*m-t*f*m)*D,e[10]=(a*_*r-x*o*r+x*n*c-t*_*c-a*n*m+t*o*m)*D,e[11]=(u*o*r-a*f*r-u*n*c+t*f*c+a*n*d-t*o*d)*D,e[12]=B*D,e[13]=(u*_*s-x*f*s+x*n*p-t*_*p-u*n*g+t*f*g)*D,e[14]=(x*o*s-a*_*s-x*n*l+t*_*l+a*n*g-t*o*g)*D,e[15]=(a*f*s-u*o*s+u*n*l-t*f*l-a*n*p+t*o*p)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,p=r*c,d=r*u,x=r*f,_=a*u,g=a*f,m=o*f,T=l*c,b=l*u,C=l*f,B=n.x,I=n.y,D=n.z;return s[0]=(1-(_+m))*B,s[1]=(d+C)*B,s[2]=(x-b)*B,s[3]=0,s[4]=(d-C)*I,s[5]=(1-(p+m))*I,s[6]=(g+T)*I,s[7]=0,s[8]=(x+b)*D,s[9]=(g-T)*D,s[10]=(1-(p+_))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=dr.set(s[0],s[1],s[2]).length(),a=dr.set(s[4],s[5],s[6]).length(),o=dr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],pi.copy(this);let c=1/r,u=1/a,f=1/o;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=f,pi.elements[9]*=f,pi.elements[10]*=f,t.setFromRotationMatrix(pi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Yi){let l=this.elements,c=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),d,x;if(o===Yi)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===_l)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Yi){let l=this.elements,c=1/(t-e),u=1/(n-s),f=1/(a-r),p=(t+e)*c,d=(n+s)*u,x,_;if(o===Yi)x=(a+r)*f,_=-2*f;else if(o===_l)x=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new L,pi=new Ht,B0=new L(0,0,0),k0=new L(1,1,1),ss=new L,No=new L,Zn=new L,ip=new Ht,sp=new hs,Ii=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(yn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(yn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(yn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-yn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ip.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ip,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sp.setFromEuler(this),this.setFromQuaternion(sp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},H0=0,rp=new L,pr=new hs,Gi=new Ht,Uo=new L,ba=new L,V0=new L,G0=new hs,ap=new L(1,0,0),op=new L(0,1,0),lp=new L(0,0,1),cp={type:"added"},W0={type:"removed"},mr={type:"childadded",child:null},yu={type:"childremoved",child:null},Mn=class i extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Ii,n=new hs,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new pt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(ap,e)}rotateY(e){return this.rotateOnAxis(op,e)}rotateZ(e){return this.rotateOnAxis(lp,e)}translateOnAxis(e,t){return rp.copy(e).applyQuaternion(this.quaternion),this.position.add(rp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ap,e)}translateY(e){return this.translateOnAxis(op,e)}translateZ(e){return this.translateOnAxis(lp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Uo.copy(e):Uo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(ba,Uo,this.up):Gi.lookAt(Uo,ba,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Gi),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cp),mr.child=e,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(W0),yu.child=e,this.dispatchEvent(yu),yu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cp),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e,V0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,G0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),p=a(e.skeletons),d=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Mn.DEFAULT_UP=new L(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=new L,Wi=new L,bu=new L,Xi=new L,gr=new L,xr=new L,up=new L,Mu=new L,Su=new L,Eu=new L,os=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),Wi.subVectors(n,t),bu.subVectors(e,t);let a=mi.dot(mi),o=mi.dot(Wi),l=mi.dot(bu),c=Wi.dot(Wi),u=Wi.dot(bu),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,d=(c*l-o*u)*p,x=(a*u-o*l)*p;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(a,Xi.y),l.addScaledVector(o,Xi.z),l)}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),Wi.subVectors(e,t),mi.cross(Wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),mi.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;gr.subVectors(s,n),xr.subVectors(r,n),Mu.subVectors(e,n);let l=gr.dot(Mu),c=xr.dot(Mu);if(l<=0&&c<=0)return t.copy(n);Su.subVectors(e,s);let u=gr.dot(Su),f=xr.dot(Su);if(u>=0&&f<=u)return t.copy(s);let p=l*f-u*c;if(p<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(gr,a);Eu.subVectors(e,r);let d=gr.dot(Eu),x=xr.dot(Eu);if(x>=0&&d<=x)return t.copy(r);let _=d*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(xr,o);let g=u*x-d*f;if(g<=0&&f-u>=0&&d-x>=0)return up.subVectors(r,s),o=(f-u)/(f-u+(d-x)),t.copy(s).addScaledVector(up,o);let m=1/(g+_+p);return a=_*m,o=p*m,t.copy(n).addScaledVector(gr,a).addScaledVector(xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Do={h:0,s:0,l:0};function wu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=L0(e,1),t=yn(t,0,1),n=yn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=wu(a,r,e+1/3),this.g=wu(a,r,e),this.b=wu(a,r,e-1/3)}return St.toWorkingColorSpace(this,s),this}setStyle(e,t=Jn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jn){let n=vm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}copyLinearToSRGB(e){return this.r=fu(e.r),this.g=fu(e.g),this.b=fu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return St.fromWorkingColorSpace(Rn.copy(this),e),Math.round(yn(Rn.r*255,0,255))*65536+Math.round(yn(Rn.g*255,0,255))*256+Math.round(yn(Rn.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.fromWorkingColorSpace(Rn.copy(this),t);let n=Rn.r,s=Rn.g,r=Rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=St.workingColorSpace){return St.fromWorkingColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=Jn){St.fromWorkingColorSpace(Rn.copy(this),e);let t=Rn.r,n=Rn.g,s=Rn.b;return e!==Jn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(Do);let n=uu(rs.h,Do.h,t),s=uu(rs.s,Do.s,t),r=uu(rs.l,Do.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new $e;$e.NAMES=vm;var X0=0,Li=class extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=Pr,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Gu,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=dl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Pr&&(n.blending=this.blending),this.side!==cs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==La&&(n.blendSrc=this.blendSrc),this.blendDst!==Gu&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dl&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},yt=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=sm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var cn=new L,zo=new ge,bn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return Lr("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yh&&(e.usage=this.usage),e}};var Ml=class extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sl=class extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}},q0=0,ii=new Ht,Tu=new Mn,_r=new L,Kn=new Ws,Ma=new Ws,vn=new L,Xt=class i extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_m(e)?Sl:Ml)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return Tu.lookAt(e),Tu.updateMatrix(),this.applyMatrix4(Tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new mt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ws);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ma.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(Kn.min,Ma.min),Kn.expandByPoint(vn),vn.addVectors(Kn.max,Ma.max),Kn.expandByPoint(vn)):(Kn.expandByPoint(Ma.min),Kn.expandByPoint(Ma.max))}Kn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)vn.fromBufferAttribute(o,c),l&&(_r.fromBufferAttribute(e,c),vn.add(_r)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let H=0;H<n.count;H++)o[H]=new L,l[H]=new L;let c=new L,u=new L,f=new L,p=new ge,d=new ge,x=new ge,_=new L,g=new L;function m(H,R,w){c.fromBufferAttribute(n,H),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,w),p.fromBufferAttribute(r,H),d.fromBufferAttribute(r,R),x.fromBufferAttribute(r,w),u.sub(c),f.sub(c),d.sub(p),x.sub(p);let O=1/(d.x*x.y-x.x*d.y);isFinite(O)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(O),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(O),o[H].add(_),o[R].add(_),o[w].add(_),l[H].add(g),l[R].add(g),l[w].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let H=0,R=T.length;H<R;++H){let w=T[H],O=w.start,ee=w.count;for(let J=O,k=O+ee;J<k;J+=3)m(e.getX(J+0),e.getX(J+1),e.getX(J+2))}let b=new L,C=new L,B=new L,I=new L;function D(H){B.fromBufferAttribute(s,H),I.copy(B);let R=o[H];b.copy(R),b.sub(B.multiplyScalar(B.dot(R))).normalize(),C.crossVectors(I,R);let O=C.dot(l[H])<0?-1:1;a.setXYZW(H,b.x,b.y,b.z,O)}for(let H=0,R=T.length;H<R;++H){let w=T[H],O=w.start,ee=w.count;for(let J=O,k=O+ee;J<k;J+=3)D(e.getX(J+0)),D(e.getX(J+1)),D(e.getX(J+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,f=new L;if(e)for(let p=0,d=e.count;p<d;p+=3){let x=e.getX(p+0),_=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,p=new c.constructor(l.length*u),d=0,x=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*u;for(let m=0;m<u;m++)p[x++]=c[d++]}return new bn(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let p=c[u],d=e(p,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let p=0,d=f.length;p<d;p++)u.push(f[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hp=new Ht,Ds=new kr,Fo=new Xs,fp=new L,vr=new L,yr=new L,br=new L,Au=new L,Oo=new L,Bo=new ge,ko=new ge,Ho=new ge,dp=new L,pp=new L,mp=new L,Vo=new L,Go=new L,Ge=class extends Mn{constructor(e=new Xt,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Oo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Au.fromBufferAttribute(f,e),a?Oo.addScaledVector(Au,u):Oo.addScaledVector(Au.sub(t),u))}t.add(Oo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),Ds.copy(e.ray).recast(e.near),!(Fo.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Fo,fp)===null||Ds.origin.distanceToSquared(fp)>(e.far-e.near)**2))&&(hp.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(hp),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=p.length;x<_;x++){let g=p[x],m=a[g.materialIndex],T=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let C=T,B=b;C<B;C+=3){let I=o.getX(C),D=o.getX(C+1),H=o.getX(C+2);s=Wo(this,m,e,n,c,u,f,I,D,H),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=x,m=_;g<m;g+=3){let T=o.getX(g),b=o.getX(g+1),C=o.getX(g+2);s=Wo(this,a,e,n,c,u,f,T,b,C),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=p.length;x<_;x++){let g=p[x],m=a[g.materialIndex],T=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let C=T,B=b;C<B;C+=3){let I=C,D=C+1,H=C+2;s=Wo(this,m,e,n,c,u,f,I,D,H),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=x,m=_;g<m;g+=3){let T=g,b=g+1,C=g+2;s=Wo(this,a,e,n,c,u,f,T,b,C),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function $0(i,e,t,n,s,r,a,o){let l;if(e.side===Vn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===cs,o),l===null)return null;Go.copy(o),Go.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Go);return c<t.near||c>t.far?null:{distance:c,point:Go.clone(),object:i}}function Wo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,vr),i.getVertexPosition(l,yr),i.getVertexPosition(c,br);let u=$0(i,e,t,n,vr,yr,br,Vo);if(u){s&&(Bo.fromBufferAttribute(s,o),ko.fromBufferAttribute(s,l),Ho.fromBufferAttribute(s,c),u.uv=os.getInterpolation(Vo,vr,yr,br,Bo,ko,Ho,new ge)),r&&(Bo.fromBufferAttribute(r,o),ko.fromBufferAttribute(r,l),Ho.fromBufferAttribute(r,c),u.uv1=os.getInterpolation(Vo,vr,yr,br,Bo,ko,Ho,new ge)),a&&(dp.fromBufferAttribute(a,o),pp.fromBufferAttribute(a,l),mp.fromBufferAttribute(a,c),u.normal=os.getInterpolation(Vo,vr,yr,br,dp,pp,mp,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new L,materialIndex:0};os.getNormal(vr,yr,br,f.normal),u.face=f}return u}var Vt=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],p=0,d=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(f,2));function x(_,g,m,T,b,C,B,I,D,H,R){let w=C/D,O=B/H,ee=C/2,J=B/2,k=I/2,ue=D+1,G=H+1,V=0,te=0,Te=new L;for(let Ae=0;Ae<G;Ae++){let Re=Ae*O-J;for(let ot=0;ot<ue;ot++){let Et=ot*w-ee;Te[_]=Et*T,Te[g]=Re*b,Te[m]=k,c.push(Te.x,Te.y,Te.z),Te[_]=0,Te[g]=0,Te[m]=I>0?1:-1,u.push(Te.x,Te.y,Te.z),f.push(ot/D),f.push(1-Ae/H),V+=1}}for(let Ae=0;Ae<H;Ae++)for(let Re=0;Re<D;Re++){let ot=p+Re+ue*Ae,Et=p+Re+ue*(Ae+1),se=p+(Re+1)+ue*(Ae+1),xe=p+(Re+1)+ue*Ae;l.push(ot,Et,xe),l.push(Et,se,xe),te+=6}o.addGroup(d,te,R),d+=te,p+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Hr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Dn(i){let e={};for(let t=0;t<i.length;t++){let n=Hr(i[t]);for(let s in n)e[s]=n[s]}return e}function Y0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ym(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var ds={clone:Hr,merge:Dn},Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=K0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hr(e.uniforms),this.uniformsGroups=Y0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},El=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new L,gp=new ge,xp=new ge,Cn=class extends El{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bh*2*Math.atan(Math.tan(fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,gp,xp),t.subVectors(xp,gp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mr=-90,Sr=1,wh=class extends Mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(Mr,Sr,e,t);s.layers=this.layers,this.add(s);let r=new Cn(Mr,Sr,e,t);r.layers=this.layers,this.add(r);let a=new Cn(Mr,Sr,e,t);a.layers=this.layers,this.add(a);let o=new Cn(Mr,Sr,e,t);o.layers=this.layers,this.add(o);let l=new Cn(Mr,Sr,e,t);l.layers=this.layers,this.add(l);let c=new Cn(Mr,Sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_l)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(f,p,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},wl=class extends Qn{constructor(e,t,n,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Dr,super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Th=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vt(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:Hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vn,blending:Ci});r.uniforms.tEquirect.value=t;let a=new Ge(s,r),o=t.minFilter;return t.minFilter===Vs&&(t.minFilter=xi),new wh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ru=new L,J0=new L,Q0=new pt,gi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ru.subVectors(n,t).cross(J0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ru),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Q0.getNormalMatrix(e),s=this.coplanarPoint(Ru).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zs=new Xs,Xo=new L,Da=class{constructor(e=new gi,t=new gi,n=new gi,s=new gi,r=new gi,a=new gi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yi){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],f=s[6],p=s[7],d=s[8],x=s[9],_=s[10],g=s[11],m=s[12],T=s[13],b=s[14],C=s[15];if(n[0].setComponents(l-r,p-c,g-d,C-m).normalize(),n[1].setComponents(l+r,p+c,g+d,C+m).normalize(),n[2].setComponents(l+a,p+u,g+x,C+T).normalize(),n[3].setComponents(l-a,p-u,g-x,C-T).normalize(),n[4].setComponents(l-o,p-f,g-_,C-b).normalize(),t===Yi)n[5].setComponents(l+o,p+f,g+_,C+b).normalize();else if(t===_l)n[5].setComponents(o,f,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){return zs.center.set(0,0,0),zs.radius=.7071067811865476,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xo.x=s.normal.x>0?e.max.x:e.min.x,Xo.y=s.normal.y>0?e.max.y:e.min.y,Xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function bm(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function j0(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l._updateRange,p=l.updateRanges;if(i.bindBuffer(c,o),f.count===-1&&p.length===0&&i.bufferSubData(c,0,u),p.length!==0){for(let d=0,x=p.length;d<x;d++){let _=p[d];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}f.count!==-1&&(i.bufferSubData(c,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count),f.count=-1),l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var sn=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=e/o,p=t/l,d=[],x=[],_=[],g=[];for(let m=0;m<u;m++){let T=m*p-a;for(let b=0;b<c;b++){let C=b*f-r;x.push(C,-T,0),_.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<o;T++){let b=T+c*m,C=T+c*(m+1),B=T+1+c*(m+1),I=T+1+c*m;d.push(b,C,I),d.push(C,B,I)}this.setIndex(d),this.setAttribute("position",new mt(x,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tx=`#ifdef USE_ALPHAHASH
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
#endif`,nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ax=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lx=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dx=`#ifdef USE_IRIDESCENCE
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
#endif`,px=`#ifdef USE_BUMPMAP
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Sx=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Ex=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,wx=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Tx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Px="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ix=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,qx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,$x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Qx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jx=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,e_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,t_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );

	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c_=`#if defined( USE_POINTS_UV )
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
#endif`,u_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`#ifdef USE_MORPHTARGETS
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
#endif`,g_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,__=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,M_=`#ifdef USE_NORMALMAP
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
#endif`,S_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,C_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,F_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,O_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,B_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k_=`#ifdef USE_SKINNING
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
#endif`,H_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V_=`#ifdef USE_SKINNING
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
#endif`,G_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$_=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Y_=`#ifdef USE_TRANSMISSION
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ev=`uniform sampler2D t2D;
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`#include <common>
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
}`,av=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ov=`#define DISTANCE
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
}`,lv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`uniform float scale;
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
}`,fv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,pv=`uniform vec3 diffuse;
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xv=`#define MATCAP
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
}`,_v=`#define MATCAP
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
}`,vv=`#define NORMAL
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
}`,yv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bv=`#define PHONG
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
}`,Mv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Sv=`#define STANDARD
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
}`,Ev=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,wv=`#define TOON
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
}`,Tv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Av=`uniform float size;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Cv=`#include <common>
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
}`,Pv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Iv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Lv=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:ex,alphahash_pars_fragment:tx,alphamap_fragment:nx,alphamap_pars_fragment:ix,alphatest_fragment:sx,alphatest_pars_fragment:rx,aomap_fragment:ax,aomap_pars_fragment:ox,batching_pars_vertex:lx,batching_vertex:cx,begin_vertex:ux,beginnormal_vertex:hx,bsdfs:fx,iridescence_fragment:dx,bumpmap_pars_fragment:px,clipping_planes_fragment:mx,clipping_planes_pars_fragment:gx,clipping_planes_pars_vertex:xx,clipping_planes_vertex:_x,color_fragment:vx,color_pars_fragment:yx,color_pars_vertex:bx,color_vertex:Mx,common:Sx,cube_uv_reflection_fragment:Ex,defaultnormal_vertex:wx,displacementmap_pars_vertex:Tx,displacementmap_vertex:Ax,emissivemap_fragment:Rx,emissivemap_pars_fragment:Cx,colorspace_fragment:Px,colorspace_pars_fragment:Ix,envmap_fragment:Lx,envmap_common_pars_fragment:Nx,envmap_pars_fragment:Ux,envmap_pars_vertex:Dx,envmap_physical_pars_fragment:qx,envmap_vertex:zx,fog_vertex:Fx,fog_pars_vertex:Ox,fog_fragment:Bx,fog_pars_fragment:kx,gradientmap_pars_fragment:Hx,lightmap_pars_fragment:Vx,lights_lambert_fragment:Gx,lights_lambert_pars_fragment:Wx,lights_pars_begin:Xx,lights_toon_fragment:$x,lights_toon_pars_fragment:Yx,lights_phong_fragment:Zx,lights_phong_pars_fragment:Kx,lights_physical_fragment:Jx,lights_physical_pars_fragment:Qx,lights_fragment_begin:jx,lights_fragment_maps:e_,lights_fragment_end:t_,logdepthbuf_fragment:n_,logdepthbuf_pars_fragment:i_,logdepthbuf_pars_vertex:s_,logdepthbuf_vertex:r_,map_fragment:a_,map_pars_fragment:o_,map_particle_fragment:l_,map_particle_pars_fragment:c_,metalnessmap_fragment:u_,metalnessmap_pars_fragment:h_,morphinstance_vertex:f_,morphcolor_vertex:d_,morphnormal_vertex:p_,morphtarget_pars_vertex:m_,morphtarget_vertex:g_,normal_fragment_begin:x_,normal_fragment_maps:__,normal_pars_fragment:v_,normal_pars_vertex:y_,normal_vertex:b_,normalmap_pars_fragment:M_,clearcoat_normal_fragment_begin:S_,clearcoat_normal_fragment_maps:E_,clearcoat_pars_fragment:w_,iridescence_pars_fragment:T_,opaque_fragment:A_,packing:R_,premultiplied_alpha_fragment:C_,project_vertex:P_,dithering_fragment:I_,dithering_pars_fragment:L_,roughnessmap_fragment:N_,roughnessmap_pars_fragment:U_,shadowmap_pars_fragment:D_,shadowmap_pars_vertex:z_,shadowmap_vertex:F_,shadowmask_pars_fragment:O_,skinbase_vertex:B_,skinning_pars_vertex:k_,skinning_vertex:H_,skinnormal_vertex:V_,specularmap_fragment:G_,specularmap_pars_fragment:W_,tonemapping_fragment:X_,tonemapping_pars_fragment:q_,transmission_fragment:$_,transmission_pars_fragment:Y_,uv_pars_fragment:Z_,uv_pars_vertex:K_,uv_vertex:J_,worldpos_vertex:Q_,background_vert:j_,background_frag:ev,backgroundCube_vert:tv,backgroundCube_frag:nv,cube_vert:iv,cube_frag:sv,depth_vert:rv,depth_frag:av,distanceRGBA_vert:ov,distanceRGBA_frag:lv,equirect_vert:cv,equirect_frag:uv,linedashed_vert:hv,linedashed_frag:fv,meshbasic_vert:dv,meshbasic_frag:pv,meshlambert_vert:mv,meshlambert_frag:gv,meshmatcap_vert:xv,meshmatcap_frag:_v,meshnormal_vert:vv,meshnormal_frag:yv,meshphong_vert:bv,meshphong_frag:Mv,meshphysical_vert:Sv,meshphysical_frag:Ev,meshtoon_vert:wv,meshtoon_frag:Tv,points_vert:Av,points_frag:Rv,shadow_vert:Cv,shadow_frag:Pv,sprite_vert:Iv,sprite_frag:Lv},we={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},wi={basic:{uniforms:Dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new $e(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Dn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Dn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new $e(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Dn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Dn([we.points,we.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Dn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Dn([we.common,we.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Dn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Dn([we.sprite,we.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:Dn([we.common,we.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:Dn([we.lights,we.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};wi.physical={uniforms:Dn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var qo={r:0,b:0,g:0},Fs=new Ii,Nv=new Ht;function Uv(i,e,t,n,s,r,a){let o=new $e(0),l=r===!0?0:1,c,u,f=null,p=0,d=null;function x(T){let b=T.isScene===!0?T.background:null;return b&&b.isTexture&&(b=(T.backgroundBlurriness>0?t:e).get(b)),b}function _(T){let b=!1,C=x(T);C===null?m(o,l):C&&C.isColor&&(m(C,1),b=!0);let B=i.xr.getEnvironmentBlendMode();B==="additive"?n.buffers.color.setClear(0,0,0,1,a):B==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(T,b){let C=x(b);C&&(C.isCubeTexture||C.mapping===Ql)?(u===void 0&&(u=new Ge(new Vt(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:Hr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(B,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Fs.copy(b.backgroundRotation),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Nv.makeRotationFromEuler(Fs)),u.material.toneMapped=St.getTransfer(C.colorSpace)!==Bt,(f!==C||p!==C.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=C,p=C.version,d=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Ge(new sn(2,2),new qt({name:"BackgroundMaterial",uniforms:Hr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=St.getTransfer(C.colorSpace)!==Bt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||p!==C.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=C,p=C.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function m(T,b){T.getRGB(qo,ym(i)),n.buffers.color.setClear(qo.r,qo.g,qo.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(T,b=1){o.set(T),l=b,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,m(o,l)},render:_,addToRenderList:g}}function Dv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(w,O,ee,J,k){let ue=!1,G=f(J,ee,O);r!==G&&(r=G,c(r.object)),ue=d(w,J,ee,k),ue&&x(w,J,ee,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(ue||a)&&(a=!1,C(w,O,ee,J),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function f(w,O,ee){let J=ee.wireframe===!0,k=n[w.id];k===void 0&&(k={},n[w.id]=k);let ue=k[O.id];ue===void 0&&(ue={},k[O.id]=ue);let G=ue[J];return G===void 0&&(G=p(l()),ue[J]=G),G}function p(w){let O=[],ee=[],J=[];for(let k=0;k<t;k++)O[k]=0,ee[k]=0,J[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:ee,attributeDivisors:J,object:w,attributes:{},index:null}}function d(w,O,ee,J){let k=r.attributes,ue=O.attributes,G=0,V=ee.getAttributes();for(let te in V)if(V[te].location>=0){let Ae=k[te],Re=ue[te];if(Re===void 0&&(te==="instanceMatrix"&&w.instanceMatrix&&(Re=w.instanceMatrix),te==="instanceColor"&&w.instanceColor&&(Re=w.instanceColor)),Ae===void 0||Ae.attribute!==Re||Re&&Ae.data!==Re.data)return!0;G++}return r.attributesNum!==G||r.index!==J}function x(w,O,ee,J){let k={},ue=O.attributes,G=0,V=ee.getAttributes();for(let te in V)if(V[te].location>=0){let Ae=ue[te];Ae===void 0&&(te==="instanceMatrix"&&w.instanceMatrix&&(Ae=w.instanceMatrix),te==="instanceColor"&&w.instanceColor&&(Ae=w.instanceColor));let Re={};Re.attribute=Ae,Ae&&Ae.data&&(Re.data=Ae.data),k[te]=Re,G++}r.attributes=k,r.attributesNum=G,r.index=J}function _(){let w=r.newAttributes;for(let O=0,ee=w.length;O<ee;O++)w[O]=0}function g(w){m(w,0)}function m(w,O){let ee=r.newAttributes,J=r.enabledAttributes,k=r.attributeDivisors;ee[w]=1,J[w]===0&&(i.enableVertexAttribArray(w),J[w]=1),k[w]!==O&&(i.vertexAttribDivisor(w,O),k[w]=O)}function T(){let w=r.newAttributes,O=r.enabledAttributes;for(let ee=0,J=O.length;ee<J;ee++)O[ee]!==w[ee]&&(i.disableVertexAttribArray(ee),O[ee]=0)}function b(w,O,ee,J,k,ue,G){G===!0?i.vertexAttribIPointer(w,O,ee,k,ue):i.vertexAttribPointer(w,O,ee,J,k,ue)}function C(w,O,ee,J){_();let k=J.attributes,ue=ee.getAttributes(),G=O.defaultAttributeValues;for(let V in ue){let te=ue[V];if(te.location>=0){let Te=k[V];if(Te===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(Te=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(Te=w.instanceColor)),Te!==void 0){let Ae=Te.normalized,Re=Te.itemSize,ot=e.get(Te);if(ot===void 0)continue;let Et=ot.buffer,se=ot.type,xe=ot.bytesPerElement,Ne=se===i.INT||se===i.UNSIGNED_INT||Te.gpuType===gf;if(Te.isInterleavedBufferAttribute){let Ie=Te.data,Ye=Ie.stride,Ke=Te.offset;if(Ie.isInstancedInterleavedBuffer){for(let ht=0;ht<te.locationSize;ht++)m(te.location+ht,Ie.meshPerAttribute);w.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let ht=0;ht<te.locationSize;ht++)g(te.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let ht=0;ht<te.locationSize;ht++)b(te.location+ht,Re/te.locationSize,se,Ae,Ye*xe,(Ke+Re/te.locationSize*ht)*xe,Ne)}else{if(Te.isInstancedBufferAttribute){for(let Ie=0;Ie<te.locationSize;Ie++)m(te.location+Ie,Te.meshPerAttribute);w.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Ie=0;Ie<te.locationSize;Ie++)g(te.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let Ie=0;Ie<te.locationSize;Ie++)b(te.location+Ie,Re/te.locationSize,se,Ae,Re*xe,Re/te.locationSize*Ie*xe,Ne)}}else if(G!==void 0){let Ae=G[V];if(Ae!==void 0)switch(Ae.length){case 2:i.vertexAttrib2fv(te.location,Ae);break;case 3:i.vertexAttrib3fv(te.location,Ae);break;case 4:i.vertexAttrib4fv(te.location,Ae);break;default:i.vertexAttrib1fv(te.location,Ae)}}}}T()}function B(){H();for(let w in n){let O=n[w];for(let ee in O){let J=O[ee];for(let k in J)u(J[k].object),delete J[k];delete O[ee]}delete n[w]}}function I(w){if(n[w.id]===void 0)return;let O=n[w.id];for(let ee in O){let J=O[ee];for(let k in J)u(J[k].object),delete J[k];delete O[ee]}delete n[w.id]}function D(w){for(let O in n){let ee=n[O];if(ee[w.id]===void 0)continue;let J=ee[w.id];for(let k in J)u(J[k].object),delete J[k];delete ee[w.id]}}function H(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:H,resetDefaultState:R,dispose:B,releaseStatesOfGeometry:I,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:g,disableUnusedAttributes:T}}function zv(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function o(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let d=0;for(let x=0;x<f;x++)d+=u[x];t.update(d,n,1)}function l(c,u,f,p){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)a(c[x],u[x],p[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,f);let x=0;for(let _=0;_<f;_++)x+=u[_];for(let _=0;_<p.length;_++)t.update(x,n,p[_])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Fv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==_i&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let D=I===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Zi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==$i&&!D)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=d>0,B=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:m,maxVaryings:T,maxFragmentUniforms:b,vertexTextures:C,maxSamples:B}}function Ov(i){let e=this,t=null,n=0,s=!1,r=!1,a=new gi,o=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=u(f,p,0)},this.setState=function(f,p,d){let x=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||x===null||x.length===0||r&&!g)r?u(null):c();else{let T=r?0:n,b=T*4,C=m.clippingState||null;l.value=C,C=u(x,p,b,d);for(let B=0;B!==b;++B)C[B]=t[B];m.clippingState=C,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,p,d,x){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,x!==!0||g===null){let m=d+_*4,T=p.matrixWorldInverse;o.getNormalMatrix(T),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,C=d;b!==_;++b,C+=4)a.copy(f[b]).applyMatrix4(T,o),a.normal.toArray(g,C),g[C+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Bv(i){let e=new WeakMap;function t(a,o){return o===Wu?a.mapping=Dr:o===Xu&&(a.mapping=zr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Wu||o===Xu)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Th(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Vr=class extends El{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cr=4,_p=[.125,.215,.35,.446,.526,.582],ks=20,Cu=new Vr,vp=new $e,Pu=null,Iu=0,Lu=0,Nu=!1,Bs=(1+Math.sqrt(5))/2,Er=1/Bs,yp=[new L(-Bs,Er,0),new L(Bs,Er,0),new L(-Er,0,Bs),new L(Er,0,Bs),new L(0,Bs,-Er),new L(0,Bs,Er),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Gr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Pu=this._renderer.getRenderTarget(),Iu=this._renderer.getActiveCubeFace(),Lu=this._renderer.getActiveMipmapLevel(),Nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pu,Iu,Lu),this._renderer.xr.enabled=Nu,e.scissorTest=!1,$o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Dr||e.mapping===zr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pu=this._renderer.getRenderTarget(),Iu=this._renderer.getActiveCubeFace(),Lu=this._renderer.getActiveMipmapLevel(),Nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:yi,format:_i,colorSpace:fs,depthBuffer:!1},s=bp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kv(r)),this._blurMaterial=Hv(r,e,t)}return s}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,Cu)}_sceneToCubeUV(e,t,n,s){let o=new Cn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(vp),u.toneMapping=Pi,u.autoClear=!1;let d=new yt({name:"PMREM.Background",side:Vn,depthWrite:!1,depthTest:!1}),x=new Ge(new Vt,d),_=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,_=!0):(d.color.copy(vp),_=!0);for(let m=0;m<6;m++){let T=m%3;T===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):T===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let b=this._cubeSize;$o(s,T*b,m>2?b:0,b,b),u.setRenderTarget(s),_&&u.render(x,o),u.render(e,o)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Dr||e.mapping===zr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ge(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;$o(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Cu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=yp[(s-r-1)%yp.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Ge(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ks-1),_=r/x,g=isFinite(r)?1+Math.floor(u*_):ks;g>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ks}`);let m=[],T=0;for(let D=0;D<ks;++D){let H=D/_,R=Math.exp(-H*H/2);m.push(R),D===0?T+=R:D<g&&(T+=2*R)}for(let D=0;D<m.length;D++)m[D]=m[D]/T;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=m,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:b}=this;p.dTheta.value=x,p.mipInt.value=b-n;let C=this._sizeLods[s],B=3*C*(s>b-Cr?s-b+Cr:0),I=4*(this._cubeSize-C);$o(t,B,I,3*C,2*C),l.setRenderTarget(t),l.render(f,Cu)}};function kv(i){let e=[],t=[],n=[],s=i,r=i-Cr+1+_p.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Cr?l=_p[a-i+Cr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,x=6,_=3,g=2,m=1,T=new Float32Array(_*x*d),b=new Float32Array(g*x*d),C=new Float32Array(m*x*d);for(let I=0;I<d;I++){let D=I%3*2/3-1,H=I>2?0:-1,R=[D,H,0,D+2/3,H,0,D+2/3,H+1,0,D,H,0,D+2/3,H+1,0,D,H+1,0];T.set(R,_*x*I),b.set(p,g*x*I);let w=[I,I,I,I,I,I];C.set(w,m*x*I)}let B=new Xt;B.setAttribute("position",new bn(T,_)),B.setAttribute("uv",new bn(b,g)),B.setAttribute("faceIndex",new bn(C,m)),e.push(B),s>Cr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function bp(i,e,t){let n=new zn(i,e,t);return n.texture.mapping=Ql,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $o(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Hv(i,e,t){let n=new Float32Array(ks),s=new L(0,1,0);return new qt({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Mp(){return new qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Sp(){return new qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Sf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Vv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Wu||l===Xu,u=l===Dr||l===zr;if(c||u){let f=e.get(o),p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Gr(i)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Gr(i)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Gv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Lr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wv(i,e,t,n){let s={},r=new WeakMap;function a(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);for(let x in p.morphAttributes){let _=p.morphAttributes[x];for(let g=0,m=_.length;g<m;g++)e.remove(_[g])}p.removeEventListener("dispose",a),delete s[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(f,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(f){let p=f.attributes;for(let x in p)e.update(p[x],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let x in d){let _=d[x];for(let g=0,m=_.length;g<m;g++)e.update(_[g],i.ARRAY_BUFFER)}}function c(f){let p=[],d=f.index,x=f.attributes.position,_=0;if(d!==null){let T=d.array;_=d.version;for(let b=0,C=T.length;b<C;b+=3){let B=T[b+0],I=T[b+1],D=T[b+2];p.push(B,I,I,D,D,B)}}else if(x!==void 0){let T=x.array;_=x.version;for(let b=0,C=T.length/3-1;b<C;b+=3){let B=b+0,I=b+1,D=b+2;p.push(B,I,I,D,D,B)}}else return;let g=new(_m(p)?Sl:Ml)(p,1);g.version=_;let m=r.get(f);m&&e.remove(m),r.set(f,g)}function u(f){let p=r.get(f);if(p){let d=f.index;d!==null&&p.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function Xv(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),t.update(d,n,1)}function c(p,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,p*a,x),t.update(d,n,x))}function u(p,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,x);let g=0;for(let m=0;m<x;m++)g+=d[m];t.update(g,n,1)}function f(p,d,x,_){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<p.length;m++)c(p[m]/a,d[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,_,0,x);let m=0;for(let T=0;T<x;T++)m+=d[T];for(let T=0;T<_.length;T++)t.update(m,n,_[T])}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function qv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $v(i,e,t){let n=new WeakMap,s=new Gt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(o);if(p===void 0||p.count!==f){let R=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],b=0;d===!0&&(b=1),x===!0&&(b=2),_===!0&&(b=3);let C=o.attributes.position.count*b,B=1;C>e.maxTextureSize&&(B=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let I=new Float32Array(C*B*4*f),D=new bl(I,C,B,f);D.type=$i,D.needsUpdate=!0;let H=b*4;for(let w=0;w<f;w++){let O=g[w],ee=m[w],J=T[w],k=C*B*4*w;for(let ue=0;ue<O.count;ue++){let G=ue*H;d===!0&&(s.fromBufferAttribute(O,ue),I[k+G+0]=s.x,I[k+G+1]=s.y,I[k+G+2]=s.z,I[k+G+3]=0),x===!0&&(s.fromBufferAttribute(ee,ue),I[k+G+4]=s.x,I[k+G+5]=s.y,I[k+G+6]=s.z,I[k+G+7]=0),_===!0&&(s.fromBufferAttribute(J,ue),I[k+G+8]=s.x,I[k+G+9]=s.y,I[k+G+10]=s.z,I[k+G+11]=J.itemSize===4?s.w:1)}}p={count:f,texture:D,size:new ge(C,B)},n.set(o,p),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let x=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Yv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Tl=class extends Qn{constructor(e,t,n,s,r,a,o,l,c,u=Ir){if(u!==Ir&&u!==Br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ir&&(n=Gs),n===void 0&&u===Br&&(n=Or),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:si,this.minFilter=l!==void 0?l:si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mm=new Qn,Ep=new Tl(1,1),Sm=new bl,Em=new Eh,wm=new wl,wp=[],Tp=[],Ap=new Float32Array(16),Rp=new Float32Array(9),Cp=new Float32Array(4);function $r(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=wp[s];if(r===void 0&&(r=new Float32Array(s),wp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ec(i,e){let t=Tp[e];t===void 0&&(t=new Int32Array(e),Tp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2fv(this.addr,e),gn(t,e)}}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;i.uniform3fv(this.addr,e),gn(t,e)}}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4fv(this.addr,e),gn(t,e)}}function jv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Cp.set(n),i.uniformMatrix2fv(this.addr,!1,Cp),gn(t,n)}}function ey(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Rp.set(n),i.uniformMatrix3fv(this.addr,!1,Rp),gn(t,n)}}function ty(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Ap.set(n),i.uniformMatrix4fv(this.addr,!1,Ap),gn(t,n)}}function ny(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2iv(this.addr,e),gn(t,e)}}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3iv(this.addr,e),gn(t,e)}}function ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4iv(this.addr,e),gn(t,e)}}function ay(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2uiv(this.addr,e),gn(t,e)}}function ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3uiv(this.addr,e),gn(t,e)}}function cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4uiv(this.addr,e),gn(t,e)}}function uy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ep.compareFunction=xm,r=Ep):r=Mm,t.setTexture2D(e||r,s)}function hy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Em,s)}function fy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||wm,s)}function dy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sm,s)}function py(i){switch(i){case 5126:return Zv;case 35664:return Kv;case 35665:return Jv;case 35666:return Qv;case 35674:return jv;case 35675:return ey;case 35676:return ty;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return ay;case 36294:return oy;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return fy;case 36289:case 36303:case 36311:case 36292:return dy}}function my(i,e){i.uniform1fv(this.addr,e)}function gy(i,e){let t=$r(e,this.size,2);i.uniform2fv(this.addr,t)}function xy(i,e){let t=$r(e,this.size,3);i.uniform3fv(this.addr,t)}function _y(i,e){let t=$r(e,this.size,4);i.uniform4fv(this.addr,t)}function vy(i,e){let t=$r(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yy(i,e){let t=$r(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function by(i,e){let t=$r(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function My(i,e){i.uniform1iv(this.addr,e)}function Sy(i,e){i.uniform2iv(this.addr,e)}function Ey(i,e){i.uniform3iv(this.addr,e)}function wy(i,e){i.uniform4iv(this.addr,e)}function Ty(i,e){i.uniform1uiv(this.addr,e)}function Ay(i,e){i.uniform2uiv(this.addr,e)}function Ry(i,e){i.uniform3uiv(this.addr,e)}function Cy(i,e){i.uniform4uiv(this.addr,e)}function Py(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Mm,r[a])}function Iy(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Em,r[a])}function Ly(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||wm,r[a])}function Ny(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sm,r[a])}function Uy(i){switch(i){case 5126:return my;case 35664:return gy;case 35665:return xy;case 35666:return _y;case 35674:return vy;case 35675:return yy;case 35676:return by;case 5124:case 35670:return My;case 35667:case 35671:return Sy;case 35668:case 35672:return Ey;case 35669:case 35673:return wy;case 5125:return Ty;case 36294:return Ay;case 36295:return Ry;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Iy;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return Ny}}var Ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=py(t.type)}},Rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uy(t.type)}},Ch=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Uu=/(\w+)(\])?(\[|\.)?/g;function Pp(i,e){i.seq.push(e),i.map[e.id]=e}function Dy(i,e,t){let n=i.name,s=n.length;for(Uu.lastIndex=0;;){let r=Uu.exec(n),a=Uu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Pp(t,c===void 0?new Ah(o,i,e):new Rh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Ch(o),Pp(t,f)),t=f}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Dy(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ip(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var zy=37297,Fy=0;function Oy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function By(i){let e=St.getPrimaries(St.workingColorSpace),t=St.getPrimaries(i),n;switch(e===t?n="":e===xl&&t===gl?n="LinearDisplayP3ToLinearSRGB":e===gl&&t===xl&&(n="LinearSRGBToLinearDisplayP3"),i){case fs:case jl:return[n,"LinearTransferOETF"];case Jn:case Mf:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Lp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Oy(i.getShaderSource(e),a)}else return s}function ky(i,e){let t=By(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Hy(i,e){let t;switch(e){case uf:t="Linear";break;case hf:t="Reinhard";break;case ff:t="Cineon";break;case df:t="ACESFilmic";break;case pf:t="AgX";break;case mf:t="Neutral";break;case y0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yo=new L;function Vy(){St.getLuminanceCoefficients(Yo);let i=Yo.x.toFixed(4),e=Yo.y.toFixed(4),t=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function Wy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Xy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ra(i){return i!==""}function Np(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Up(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(i){return i.replace(qy,Yy)}var $y=new Map;function Yy(i,e){let t=dt[e];if(t===void 0){let n=$y.get(e);if(n!==void 0)t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ph(t)}var Zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dp(i){return i.replace(Zy,Ky)}function Ky(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zp(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Jy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===im?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===cf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qi&&(e="SHADOWMAP_TYPE_VSM"),e}function Qy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Dr:case zr:e="ENVMAP_TYPE_CUBE";break;case Ql:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case zr:e="ENVMAP_MODE_REFRACTION";break}return e}function eb(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sm:e="ENVMAP_BLENDING_MULTIPLY";break;case _0:e="ENVMAP_BLENDING_MIX";break;case v0:e="ENVMAP_BLENDING_ADD";break}return e}function tb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function nb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Jy(t),c=Qy(t),u=jy(t),f=eb(t),p=tb(t),d=Gy(t),x=Wy(r),_=s.createProgram(),g,m,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ra).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ra).join(`
`),m.length>0&&(m+=`
`)):(g=[zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),m=[zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?dt.tonemapping_pars_fragment:"",t.toneMapping!==Pi?Hy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,ky("linearToOutputTexel",t.outputColorSpace),Vy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),a=Ph(a),a=Np(a,t),a=Up(a,t),o=Ph(o),o=Np(o,t),o=Up(o,t),a=Dp(a),o=Dp(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=T+g+a,C=T+m+o,B=Ip(s,s.VERTEX_SHADER,b),I=Ip(s,s.FRAGMENT_SHADER,C);s.attachShader(_,B),s.attachShader(_,I),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function D(O){if(i.debug.checkShaderErrors){let ee=s.getProgramInfoLog(_).trim(),J=s.getShaderInfoLog(B).trim(),k=s.getShaderInfoLog(I).trim(),ue=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ue=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,B,I);else{let V=Lp(s,B,"vertex"),te=Lp(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+ee+`
`+V+`
`+te)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(J===""||k==="")&&(G=!1);G&&(O.diagnostics={runnable:ue,programLog:ee,vertexShader:{log:J,prefix:g},fragmentShader:{log:k,prefix:m}})}s.deleteShader(B),s.deleteShader(I),H=new Ur(s,_),R=Xy(s,_)}let H;this.getUniforms=function(){return H===void 0&&D(this),H};let R;this.getAttributes=function(){return R===void 0&&D(this),R};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,zy)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=B,this.fragmentShader=I,this}var ib=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lh(e),t.set(e,n)),n}},Lh=class{constructor(e){this.id=ib++,this.code=e,this.usedTimes=0}};function sb(i,e,t,n,s,r,a){let o=new Ua,l=new Ih,c=new Set,u=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(R){return c.add(R),R===0?"uv":`uv${R}`}function g(R,w,O,ee,J){let k=ee.fog,ue=J.geometry,G=R.isMeshStandardMaterial?ee.environment:null,V=(R.isMeshStandardMaterial?t:e).get(R.envMap||G),te=V&&V.mapping===Ql?V.image.height:null,Te=x[R.type];R.precision!==null&&(d=s.getMaxPrecision(R.precision),d!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",d,"instead."));let Ae=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Re=Ae!==void 0?Ae.length:0,ot=0;ue.morphAttributes.position!==void 0&&(ot=1),ue.morphAttributes.normal!==void 0&&(ot=2),ue.morphAttributes.color!==void 0&&(ot=3);let Et,se,xe,Ne;if(Te){let bt=wi[Te];Et=bt.vertexShader,se=bt.fragmentShader}else Et=R.vertexShader,se=R.fragmentShader,l.update(R),xe=l.getVertexShaderID(R),Ne=l.getFragmentShaderID(R);let Ie=i.getRenderTarget(),Ye=J.isInstancedMesh===!0,Ke=J.isBatchedMesh===!0,ht=!!R.map,Nt=!!R.matcap,z=!!V,$t=!!R.aoMap,gt=!!R.lightMap,Mt=!!R.bumpMap,ke=!!R.normalMap,xt=!!R.displacementMap,tt=!!R.emissiveMap,nt=!!R.metalnessMap,N=!!R.roughnessMap,E=R.anisotropy>0,Q=R.clearcoat>0,ce=R.dispersion>0,re=R.iridescence>0,oe=R.sheen>0,He=R.transmission>0,Se=E&&!!R.anisotropyMap,Ce=Q&&!!R.clearcoatMap,lt=Q&&!!R.clearcoatNormalMap,ve=Q&&!!R.clearcoatRoughnessMap,Ee=re&&!!R.iridescenceMap,_t=re&&!!R.iridescenceThicknessMap,je=oe&&!!R.sheenColorMap,Le=oe&&!!R.sheenRoughnessMap,Je=!!R.specularMap,Xe=!!R.specularColorMap,he=!!R.specularIntensityMap,W=He&&!!R.transmissionMap,ye=He&&!!R.thicknessMap,ie=!!R.gradientMap,ae=!!R.alphaMap,_e=R.alphaTest>0,Ze=!!R.alphaHash,it=!!R.extensions,jt=Pi;R.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(jt=i.toneMapping);let rn={shaderID:Te,shaderType:R.type,shaderName:R.name,vertexShader:Et,fragmentShader:se,defines:R.defines,customVertexShaderID:xe,customFragmentShaderID:Ne,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:d,batching:Ke,batchingColor:Ke&&J._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&J.instanceColor!==null,instancingMorph:Ye&&J.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:fs,alphaToCoverage:!!R.alphaToCoverage,map:ht,matcap:Nt,envMap:z,envMapMode:z&&V.mapping,envMapCubeUVHeight:te,aoMap:$t,lightMap:gt,bumpMap:Mt,normalMap:ke,displacementMap:p&&xt,emissiveMap:tt,normalMapObjectSpace:ke&&R.normalMapType===E0,normalMapTangentSpace:ke&&R.normalMapType===gm,metalnessMap:nt,roughnessMap:N,anisotropy:E,anisotropyMap:Se,clearcoat:Q,clearcoatMap:Ce,clearcoatNormalMap:lt,clearcoatRoughnessMap:ve,dispersion:ce,iridescence:re,iridescenceMap:Ee,iridescenceThicknessMap:_t,sheen:oe,sheenColorMap:je,sheenRoughnessMap:Le,specularMap:Je,specularColorMap:Xe,specularIntensityMap:he,transmission:He,transmissionMap:W,thicknessMap:ye,gradientMap:ie,opaque:R.transparent===!1&&R.blending===Pr&&R.alphaToCoverage===!1,alphaMap:ae,alphaTest:_e,alphaHash:Ze,combine:R.combine,mapUv:ht&&_(R.map.channel),aoMapUv:$t&&_(R.aoMap.channel),lightMapUv:gt&&_(R.lightMap.channel),bumpMapUv:Mt&&_(R.bumpMap.channel),normalMapUv:ke&&_(R.normalMap.channel),displacementMapUv:xt&&_(R.displacementMap.channel),emissiveMapUv:tt&&_(R.emissiveMap.channel),metalnessMapUv:nt&&_(R.metalnessMap.channel),roughnessMapUv:N&&_(R.roughnessMap.channel),anisotropyMapUv:Se&&_(R.anisotropyMap.channel),clearcoatMapUv:Ce&&_(R.clearcoatMap.channel),clearcoatNormalMapUv:lt&&_(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&_(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&_(R.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&_(R.iridescenceThicknessMap.channel),sheenColorMapUv:je&&_(R.sheenColorMap.channel),sheenRoughnessMapUv:Le&&_(R.sheenRoughnessMap.channel),specularMapUv:Je&&_(R.specularMap.channel),specularColorMapUv:Xe&&_(R.specularColorMap.channel),specularIntensityMapUv:he&&_(R.specularIntensityMap.channel),transmissionMapUv:W&&_(R.transmissionMap.channel),thicknessMapUv:ye&&_(R.thicknessMap.channel),alphaMapUv:ae&&_(R.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(ke||E),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!ue.attributes.uv&&(ht||ae),fog:!!k,useFog:R.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:J.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:ot,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:jt,decodeVideoTexture:ht&&R.map.isVideoTexture===!0&&St.getTransfer(R.map.colorSpace)===Bt,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Pn,flipSided:R.side===Vn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:it&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&R.extensions.multiDraw===!0||Ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return rn.vertexUv1s=c.has(1),rn.vertexUv2s=c.has(2),rn.vertexUv3s=c.has(3),c.clear(),rn}function m(R){let w=[];if(R.shaderID?w.push(R.shaderID):(w.push(R.customVertexShaderID),w.push(R.customFragmentShaderID)),R.defines!==void 0)for(let O in R.defines)w.push(O),w.push(R.defines[O]);return R.isRawShaderMaterial===!1&&(T(w,R),b(w,R),w.push(i.outputColorSpace)),w.push(R.customProgramCacheKey),w.join()}function T(R,w){R.push(w.precision),R.push(w.outputColorSpace),R.push(w.envMapMode),R.push(w.envMapCubeUVHeight),R.push(w.mapUv),R.push(w.alphaMapUv),R.push(w.lightMapUv),R.push(w.aoMapUv),R.push(w.bumpMapUv),R.push(w.normalMapUv),R.push(w.displacementMapUv),R.push(w.emissiveMapUv),R.push(w.metalnessMapUv),R.push(w.roughnessMapUv),R.push(w.anisotropyMapUv),R.push(w.clearcoatMapUv),R.push(w.clearcoatNormalMapUv),R.push(w.clearcoatRoughnessMapUv),R.push(w.iridescenceMapUv),R.push(w.iridescenceThicknessMapUv),R.push(w.sheenColorMapUv),R.push(w.sheenRoughnessMapUv),R.push(w.specularMapUv),R.push(w.specularColorMapUv),R.push(w.specularIntensityMapUv),R.push(w.transmissionMapUv),R.push(w.thicknessMapUv),R.push(w.combine),R.push(w.fogExp2),R.push(w.sizeAttenuation),R.push(w.morphTargetsCount),R.push(w.morphAttributeCount),R.push(w.numDirLights),R.push(w.numPointLights),R.push(w.numSpotLights),R.push(w.numSpotLightMaps),R.push(w.numHemiLights),R.push(w.numRectAreaLights),R.push(w.numDirLightShadows),R.push(w.numPointLightShadows),R.push(w.numSpotLightShadows),R.push(w.numSpotLightShadowsWithMaps),R.push(w.numLightProbes),R.push(w.shadowMapType),R.push(w.toneMapping),R.push(w.numClippingPlanes),R.push(w.numClipIntersection),R.push(w.depthPacking)}function b(R,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),R.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.doubleSided&&o.enable(10),w.flipSided&&o.enable(11),w.useDepthPacking&&o.enable(12),w.dithering&&o.enable(13),w.transmission&&o.enable(14),w.sheen&&o.enable(15),w.opaque&&o.enable(16),w.pointsUvs&&o.enable(17),w.decodeVideoTexture&&o.enable(18),w.alphaToCoverage&&o.enable(19),R.push(o.mask)}function C(R){let w=x[R.type],O;if(w){let ee=wi[w];O=ds.clone(ee.uniforms)}else O=R.uniforms;return O}function B(R,w){let O;for(let ee=0,J=u.length;ee<J;ee++){let k=u[ee];if(k.cacheKey===w){O=k,++O.usedTimes;break}}return O===void 0&&(O=new nb(i,w,R,r),u.push(O)),O}function I(R){if(--R.usedTimes===0){let w=u.indexOf(R);u[w]=u[u.length-1],u.pop(),R.destroy()}}function D(R){l.remove(R)}function H(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:C,acquireProgram:B,releaseProgram:I,releaseShaderCache:D,programs:u,dispose:H}}function rb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ab(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Fp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Op(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,p,d,x,_,g){let m=i[e];return m===void 0?(m={id:f.id,object:f,geometry:p,material:d,groupOrder:x,renderOrder:f.renderOrder,z:_,group:g},i[e]=m):(m.id=f.id,m.object=f,m.geometry=p,m.material=d,m.groupOrder=x,m.renderOrder=f.renderOrder,m.z=_,m.group=g),e++,m}function o(f,p,d,x,_,g){let m=a(f,p,d,x,_,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(f,p,d,x,_,g){let m=a(f,p,d,x,_,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(f,p){t.length>1&&t.sort(f||ab),n.length>1&&n.sort(p||Fp),s.length>1&&s.sort(p||Fp)}function u(){for(let f=e,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function ob(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Op,i.set(n,[a])):s>=r.length?(a=new Op,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function lb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new $e};break;case"SpotLight":t={position:new L,direction:new L,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function cb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ub=0;function hb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fb(i){let e=new lb,t=cb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Ht,a=new Ht;function o(c){let u=0,f=0,p=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let d=0,x=0,_=0,g=0,m=0,T=0,b=0,C=0,B=0,I=0,D=0;c.sort(hb);for(let R=0,w=c.length;R<w;R++){let O=c[R],ee=O.color,J=O.intensity,k=O.distance,ue=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)u+=ee.r*J,f+=ee.g*J,p+=ee.b*J;else if(O.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(O.sh.coefficients[G],J);D++}else if(O.isDirectionalLight){let G=e.get(O);if(G.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let V=O.shadow,te=t.get(O);te.shadowIntensity=V.intensity,te.shadowBias=V.bias,te.shadowNormalBias=V.normalBias,te.shadowRadius=V.radius,te.shadowMapSize=V.mapSize,n.directionalShadow[d]=te,n.directionalShadowMap[d]=ue,n.directionalShadowMatrix[d]=O.shadow.matrix,T++}n.directional[d]=G,d++}else if(O.isSpotLight){let G=e.get(O);G.position.setFromMatrixPosition(O.matrixWorld),G.color.copy(ee).multiplyScalar(J),G.distance=k,G.coneCos=Math.cos(O.angle),G.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),G.decay=O.decay,n.spot[_]=G;let V=O.shadow;if(O.map&&(n.spotLightMap[B]=O.map,B++,V.updateMatrices(O),O.castShadow&&I++),n.spotLightMatrix[_]=V.matrix,O.castShadow){let te=t.get(O);te.shadowIntensity=V.intensity,te.shadowBias=V.bias,te.shadowNormalBias=V.normalBias,te.shadowRadius=V.radius,te.shadowMapSize=V.mapSize,n.spotShadow[_]=te,n.spotShadowMap[_]=ue,C++}_++}else if(O.isRectAreaLight){let G=e.get(O);G.color.copy(ee).multiplyScalar(J),G.halfWidth.set(O.width*.5,0,0),G.halfHeight.set(0,O.height*.5,0),n.rectArea[g]=G,g++}else if(O.isPointLight){let G=e.get(O);if(G.color.copy(O.color).multiplyScalar(O.intensity),G.distance=O.distance,G.decay=O.decay,O.castShadow){let V=O.shadow,te=t.get(O);te.shadowIntensity=V.intensity,te.shadowBias=V.bias,te.shadowNormalBias=V.normalBias,te.shadowRadius=V.radius,te.shadowMapSize=V.mapSize,te.shadowCameraNear=V.camera.near,te.shadowCameraFar=V.camera.far,n.pointShadow[x]=te,n.pointShadowMap[x]=ue,n.pointShadowMatrix[x]=O.shadow.matrix,b++}n.point[x]=G,x++}else if(O.isHemisphereLight){let G=e.get(O);G.skyColor.copy(O.color).multiplyScalar(J),G.groundColor.copy(O.groundColor).multiplyScalar(J),n.hemi[m]=G,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let H=n.hash;(H.directionalLength!==d||H.pointLength!==x||H.spotLength!==_||H.rectAreaLength!==g||H.hemiLength!==m||H.numDirectionalShadows!==T||H.numPointShadows!==b||H.numSpotShadows!==C||H.numSpotMaps!==B||H.numLightProbes!==D)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=C,n.spotShadowMap.length=C,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=C+B-I,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=D,H.directionalLength=d,H.pointLength=x,H.spotLength=_,H.rectAreaLength=g,H.hemiLength=m,H.numDirectionalShadows=T,H.numPointShadows=b,H.numSpotShadows=C,H.numSpotMaps=B,H.numLightProbes=D,n.version=ub++)}function l(c,u){let f=0,p=0,d=0,x=0,_=0,g=u.matrixWorldInverse;for(let m=0,T=c.length;m<T;m++){let b=c[m];if(b.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),f++}else if(b.isSpotLight){let C=n.spot[d];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let C=n.rectArea[x];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let C=n.point[p];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let C=n.hemi[_];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function Bp(i){let e=new fb(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function db(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Bp(i),e.set(s,[o])):r>=a.length?(o=new Bp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Nh=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=M0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uh=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},pb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function gb(i,e,t){let n=new Da,s=new ge,r=new ge,a=new Gt,o=new Nh({depthPacking:S0}),l=new Uh,c={},u=t.maxTextureSize,f={[cs]:Vn,[Vn]:cs,[Pn]:Pn},p=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:pb,fragmentShader:mb}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let x=new Xt;x.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ge(x,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=im;let m=this.type;this.render=function(I,D,H){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;let R=i.getRenderTarget(),w=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),ee=i.state;ee.setBlending(Ci),ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);let J=m!==qi&&this.type===qi,k=m===qi&&this.type!==qi;for(let ue=0,G=I.length;ue<G;ue++){let V=I[ue],te=V.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);let Te=te.getFrameExtents();if(s.multiply(Te),r.copy(te.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Te.x),s.x=r.x*Te.x,te.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Te.y),s.y=r.y*Te.y,te.mapSize.y=r.y)),te.map===null||J===!0||k===!0){let Re=this.type!==qi?{minFilter:si,magFilter:si}:{};te.map!==null&&te.map.dispose(),te.map=new zn(s.x,s.y,Re),te.map.texture.name=V.name+".shadowMap",te.camera.updateProjectionMatrix()}i.setRenderTarget(te.map),i.clear();let Ae=te.getViewportCount();for(let Re=0;Re<Ae;Re++){let ot=te.getViewport(Re);a.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),ee.viewport(a),te.updateMatrices(V,Re),n=te.getFrustum(),C(D,H,te.camera,V,this.type)}te.isPointLightShadow!==!0&&this.type===qi&&T(te,H),te.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,w,O)};function T(I,D){let H=e.update(_);p.defines.VSM_SAMPLES!==I.blurSamples&&(p.defines.VSM_SAMPLES=I.blurSamples,d.defines.VSM_SAMPLES=I.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new zn(s.x,s.y)),p.uniforms.shadow_pass.value=I.map.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(D,null,H,p,_,null),d.uniforms.shadow_pass.value=I.mapPass.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(D,null,H,d,_,null)}function b(I,D,H,R){let w=null,O=H.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(O!==void 0)w=O;else if(w=H.isPointLight===!0?l:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let ee=w.uuid,J=D.uuid,k=c[ee];k===void 0&&(k={},c[ee]=k);let ue=k[J];ue===void 0&&(ue=w.clone(),k[J]=ue,D.addEventListener("dispose",B)),w=ue}if(w.visible=D.visible,w.wireframe=D.wireframe,R===qi?w.side=D.shadowSide!==null?D.shadowSide:D.side:w.side=D.shadowSide!==null?D.shadowSide:f[D.side],w.alphaMap=D.alphaMap,w.alphaTest=D.alphaTest,w.map=D.map,w.clipShadows=D.clipShadows,w.clippingPlanes=D.clippingPlanes,w.clipIntersection=D.clipIntersection,w.displacementMap=D.displacementMap,w.displacementScale=D.displacementScale,w.displacementBias=D.displacementBias,w.wireframeLinewidth=D.wireframeLinewidth,w.linewidth=D.linewidth,H.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let ee=i.properties.get(w);ee.light=H}return w}function C(I,D,H,R,w){if(I.visible===!1)return;if(I.layers.test(D.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&w===qi)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,I.matrixWorld);let J=e.update(I),k=I.material;if(Array.isArray(k)){let ue=J.groups;for(let G=0,V=ue.length;G<V;G++){let te=ue[G],Te=k[te.materialIndex];if(Te&&Te.visible){let Ae=b(I,Te,R,w);I.onBeforeShadow(i,I,D,H,J,Ae,te),i.renderBufferDirect(H,null,J,Ae,I,te),I.onAfterShadow(i,I,D,H,J,Ae,te)}}}else if(k.visible){let ue=b(I,k,R,w);I.onBeforeShadow(i,I,D,H,J,ue,null),i.renderBufferDirect(H,null,J,ue,I,null),I.onAfterShadow(i,I,D,H,J,ue,null)}}let ee=I.children;for(let J=0,k=ee.length;J<k;J++)C(ee[J],D,H,R,w)}function B(I){I.target.removeEventListener("dispose",B);for(let H in c){let R=c[H],w=I.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function xb(i){function e(){let W=!1,ye=new Gt,ie=null,ae=new Gt(0,0,0,0);return{setMask:function(_e){ie!==_e&&!W&&(i.colorMask(_e,_e,_e,_e),ie=_e)},setLocked:function(_e){W=_e},setClear:function(_e,Ze,it,jt,rn){rn===!0&&(_e*=jt,Ze*=jt,it*=jt),ye.set(_e,Ze,it,jt),ae.equals(ye)===!1&&(i.clearColor(_e,Ze,it,jt),ae.copy(ye))},reset:function(){W=!1,ie=null,ae.set(-1,0,0,0)}}}function t(){let W=!1,ye=null,ie=null,ae=null;return{setTest:function(_e){_e?Ne(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(_e){ye!==_e&&!W&&(i.depthMask(_e),ye=_e)},setFunc:function(_e){if(ie!==_e){switch(_e){case h0:i.depthFunc(i.NEVER);break;case f0:i.depthFunc(i.ALWAYS);break;case d0:i.depthFunc(i.LESS);break;case dl:i.depthFunc(i.LEQUAL);break;case p0:i.depthFunc(i.EQUAL);break;case m0:i.depthFunc(i.GEQUAL);break;case g0:i.depthFunc(i.GREATER);break;case x0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=_e}},setLocked:function(_e){W=_e},setClear:function(_e){ae!==_e&&(i.clearDepth(_e),ae=_e)},reset:function(){W=!1,ye=null,ie=null,ae=null}}}function n(){let W=!1,ye=null,ie=null,ae=null,_e=null,Ze=null,it=null,jt=null,rn=null;return{setTest:function(bt){W||(bt?Ne(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(bt){ye!==bt&&!W&&(i.stencilMask(bt),ye=bt)},setFunc:function(bt,ci,X){(ie!==bt||ae!==ci||_e!==X)&&(i.stencilFunc(bt,ci,X),ie=bt,ae=ci,_e=X)},setOp:function(bt,ci,X){(Ze!==bt||it!==ci||jt!==X)&&(i.stencilOp(bt,ci,X),Ze=bt,it=ci,jt=X)},setLocked:function(bt){W=bt},setClear:function(bt){rn!==bt&&(i.clearStencil(bt),rn=bt)},reset:function(){W=!1,ye=null,ie=null,ae=null,_e=null,Ze=null,it=null,jt=null,rn=null}}}let s=new e,r=new t,a=new n,o=new WeakMap,l=new WeakMap,c={},u={},f=new WeakMap,p=[],d=null,x=!1,_=null,g=null,m=null,T=null,b=null,C=null,B=null,I=new $e(0,0,0),D=0,H=!1,R=null,w=null,O=null,ee=null,J=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ue=!1,G=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(V)[1]),ue=G>=1):V.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),ue=G>=2);let te=null,Te={},Ae=i.getParameter(i.SCISSOR_BOX),Re=i.getParameter(i.VIEWPORT),ot=new Gt().fromArray(Ae),Et=new Gt().fromArray(Re);function se(W,ye,ie,ae){let _e=new Uint8Array(4),Ze=i.createTexture();i.bindTexture(W,Ze),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let it=0;it<ie;it++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ye+it,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return Ze}let xe={};xe[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Ne(i.DEPTH_TEST),r.setFunc(dl),Mt(!1),ke(Xd),Ne(i.CULL_FACE),$t(Ci);function Ne(W){c[W]!==!0&&(i.enable(W),c[W]=!0)}function Ie(W){c[W]!==!1&&(i.disable(W),c[W]=!1)}function Ye(W,ye){return u[W]!==ye?(i.bindFramebuffer(W,ye),u[W]=ye,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ye),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function Ke(W,ye){let ie=p,ae=!1;if(W){ie=f.get(ye),ie===void 0&&(ie=[],f.set(ye,ie));let _e=W.textures;if(ie.length!==_e.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Ze=0,it=_e.length;Ze<it;Ze++)ie[Ze]=i.COLOR_ATTACHMENT0+Ze;ie.length=_e.length,ae=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,ae=!0);ae&&i.drawBuffers(ie)}function ht(W){return d!==W?(i.useProgram(W),d=W,!0):!1}let Nt={[Ti]:i.FUNC_ADD,[Kg]:i.FUNC_SUBTRACT,[Jg]:i.FUNC_REVERSE_SUBTRACT};Nt[Qg]=i.MIN,Nt[jg]=i.MAX;let z={[Jl]:i.ZERO,[Ys]:i.ONE,[e0]:i.SRC_COLOR,[La]:i.SRC_ALPHA,[a0]:i.SRC_ALPHA_SATURATE,[s0]:i.DST_COLOR,[n0]:i.DST_ALPHA,[t0]:i.ONE_MINUS_SRC_COLOR,[Gu]:i.ONE_MINUS_SRC_ALPHA,[r0]:i.ONE_MINUS_DST_COLOR,[i0]:i.ONE_MINUS_DST_ALPHA,[o0]:i.CONSTANT_COLOR,[l0]:i.ONE_MINUS_CONSTANT_COLOR,[c0]:i.CONSTANT_ALPHA,[u0]:i.ONE_MINUS_CONSTANT_ALPHA};function $t(W,ye,ie,ae,_e,Ze,it,jt,rn,bt){if(W===Ci){x===!0&&(Ie(i.BLEND),x=!1);return}if(x===!1&&(Ne(i.BLEND),x=!0),W!==Kl){if(W!==_||bt!==H){if((g!==Ti||b!==Ti)&&(i.blendEquation(i.FUNC_ADD),g=Ti,b=Ti),bt)switch(W){case Pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wt:i.blendFunc(i.ONE,i.ONE);break;case qd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $d:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wt:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case qd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $d:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}m=null,T=null,C=null,B=null,I.set(0,0,0),D=0,_=W,H=bt}return}_e=_e||ye,Ze=Ze||ie,it=it||ae,(ye!==g||_e!==b)&&(i.blendEquationSeparate(Nt[ye],Nt[_e]),g=ye,b=_e),(ie!==m||ae!==T||Ze!==C||it!==B)&&(i.blendFuncSeparate(z[ie],z[ae],z[Ze],z[it]),m=ie,T=ae,C=Ze,B=it),(jt.equals(I)===!1||rn!==D)&&(i.blendColor(jt.r,jt.g,jt.b,rn),I.copy(jt),D=rn),_=W,H=!1}function gt(W,ye){W.side===Pn?Ie(i.CULL_FACE):Ne(i.CULL_FACE);let ie=W.side===Vn;ye&&(ie=!ie),Mt(ie),W.blending===Pr&&W.transparent===!1?$t(Ci):$t(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),r.setFunc(W.depthFunc),r.setTest(W.depthTest),r.setMask(W.depthWrite),s.setMask(W.colorWrite);let ae=W.stencilWrite;a.setTest(ae),ae&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),tt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Ne(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(W){R!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),R=W)}function ke(W){W!==Yg?(Ne(i.CULL_FACE),W!==w&&(W===Xd?i.cullFace(i.BACK):W===Zg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),w=W}function xt(W){W!==O&&(ue&&i.lineWidth(W),O=W)}function tt(W,ye,ie){W?(Ne(i.POLYGON_OFFSET_FILL),(ee!==ye||J!==ie)&&(i.polygonOffset(ye,ie),ee=ye,J=ie)):Ie(i.POLYGON_OFFSET_FILL)}function nt(W){W?Ne(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function N(W){W===void 0&&(W=i.TEXTURE0+k-1),te!==W&&(i.activeTexture(W),te=W)}function E(W,ye,ie){ie===void 0&&(te===null?ie=i.TEXTURE0+k-1:ie=te);let ae=Te[ie];ae===void 0&&(ae={type:void 0,texture:void 0},Te[ie]=ae),(ae.type!==W||ae.texture!==ye)&&(te!==ie&&(i.activeTexture(ie),te=ie),i.bindTexture(W,ye||xe[W]),ae.type=W,ae.texture=ye)}function Q(){let W=Te[te];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function re(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function oe(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function He(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Se(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ce(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ve(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ee(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _t(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function je(W){ot.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),ot.copy(W))}function Le(W){Et.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),Et.copy(W))}function Je(W,ye){let ie=l.get(ye);ie===void 0&&(ie=new WeakMap,l.set(ye,ie));let ae=ie.get(W);ae===void 0&&(ae=i.getUniformBlockIndex(ye,W.name),ie.set(W,ae))}function Xe(W,ye){let ae=l.get(ye).get(W);o.get(ye)!==ae&&(i.uniformBlockBinding(ye,ae,W.__bindingPointIndex),o.set(ye,ae))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},te=null,Te={},u={},f=new WeakMap,p=[],d=null,x=!1,_=null,g=null,m=null,T=null,b=null,C=null,B=null,I=new $e(0,0,0),D=0,H=!1,R=null,w=null,O=null,ee=null,J=null,ot.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:Ne,disable:Ie,bindFramebuffer:Ye,drawBuffers:Ke,useProgram:ht,setBlending:$t,setMaterial:gt,setFlipSided:Mt,setCullFace:ke,setLineWidth:xt,setPolygonOffset:tt,setScissorTest:nt,activeTexture:N,bindTexture:E,unbindTexture:Q,compressedTexImage2D:ce,compressedTexImage3D:re,texImage2D:Ee,texImage3D:_t,updateUBOMapping:Je,uniformBlockBinding:Xe,texStorage2D:lt,texStorage3D:ve,texSubImage2D:oe,texSubImage3D:He,compressedTexSubImage2D:Se,compressedTexSubImage3D:Ce,scissor:je,viewport:Le,reset:he}}function kp(i,e,t,n){let s=_b(n);switch(t){case cm:return i*e;case hm:return i*e;case fm:return i*e*2;case dm:return i*e/s.components*s.byteLength;case vf:return i*e/s.components*s.byteLength;case pm:return i*e*2/s.components*s.byteLength;case yf:return i*e*2/s.components*s.byteLength;case um:return i*e*3/s.components*s.byteLength;case _i:return i*e*4/s.components*s.byteLength;case bf:return i*e*4/s.components*s.byteLength;case ol:case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cl:case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yu:case Ku:return Math.max(i,16)*Math.max(e,8)/4;case $u:case Zu:return Math.max(i,8)*Math.max(e,8)/2;case Ju:case Qu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ju:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ih:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ah:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case lh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ch:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case uh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hl:case ph:case mh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mm:case gh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xh:case _h:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _b(i){switch(i){case Zi:case am:return{byteLength:1,components:1};case Na:case om:case yi:return{byteLength:2,components:1};case xf:case _f:return{byteLength:2,components:4};case Gs:case gf:case $i:return{byteLength:4,components:1};case lm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function vb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,u=new WeakMap,f,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,E){return d?new OffscreenCanvas(N,E):vl("canvas")}function _(N,E,Q){let ce=1,re=nt(N);if((re.width>Q||re.height>Q)&&(ce=Q/Math.max(re.width,re.height)),ce<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let oe=Math.floor(ce*re.width),He=Math.floor(ce*re.height);f===void 0&&(f=x(oe,He));let Se=E?x(oe,He):f;return Se.width=oe,Se.height=He,Se.getContext("2d").drawImage(N,0,0,oe,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+oe+"x"+He+")."),Se}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),N;return N}function g(N){return N.generateMipmaps&&N.minFilter!==si&&N.minFilter!==xi}function m(N){i.generateMipmap(N)}function T(N,E,Q,ce,re=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let oe=E;if(E===i.RED&&(Q===i.FLOAT&&(oe=i.R32F),Q===i.HALF_FLOAT&&(oe=i.R16F),Q===i.UNSIGNED_BYTE&&(oe=i.R8)),E===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(oe=i.R8UI),Q===i.UNSIGNED_SHORT&&(oe=i.R16UI),Q===i.UNSIGNED_INT&&(oe=i.R32UI),Q===i.BYTE&&(oe=i.R8I),Q===i.SHORT&&(oe=i.R16I),Q===i.INT&&(oe=i.R32I)),E===i.RG&&(Q===i.FLOAT&&(oe=i.RG32F),Q===i.HALF_FLOAT&&(oe=i.RG16F),Q===i.UNSIGNED_BYTE&&(oe=i.RG8)),E===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(oe=i.RG8UI),Q===i.UNSIGNED_SHORT&&(oe=i.RG16UI),Q===i.UNSIGNED_INT&&(oe=i.RG32UI),Q===i.BYTE&&(oe=i.RG8I),Q===i.SHORT&&(oe=i.RG16I),Q===i.INT&&(oe=i.RG32I)),E===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),E===i.RGBA){let He=re?ml:St.getTransfer(ce);Q===i.FLOAT&&(oe=i.RGBA32F),Q===i.HALF_FLOAT&&(oe=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(oe=He===Bt?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function b(N,E){let Q;return N?E===null||E===Gs||E===Or?Q=i.DEPTH24_STENCIL8:E===$i?Q=i.DEPTH32F_STENCIL8:E===Na&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Gs||E===Or?Q=i.DEPTH_COMPONENT24:E===$i?Q=i.DEPTH_COMPONENT32F:E===Na&&(Q=i.DEPTH_COMPONENT16),Q}function C(N,E){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==si&&N.minFilter!==xi?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function B(N){let E=N.target;E.removeEventListener("dispose",B),D(E),E.isVideoTexture&&u.delete(E)}function I(N){let E=N.target;E.removeEventListener("dispose",I),R(E)}function D(N){let E=n.get(N);if(E.__webglInit===void 0)return;let Q=N.source,ce=p.get(Q);if(ce){let re=ce[E.__cacheKey];re.usedTimes--,re.usedTimes===0&&H(N),Object.keys(ce).length===0&&p.delete(Q)}n.remove(N)}function H(N){let E=n.get(N);i.deleteTexture(E.__webglTexture);let Q=N.source,ce=p.get(Q);delete ce[E.__cacheKey],a.memory.textures--}function R(N){let E=n.get(N);if(N.depthTexture&&N.depthTexture.dispose(),N.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(E.__webglFramebuffer[ce]))for(let re=0;re<E.__webglFramebuffer[ce].length;re++)i.deleteFramebuffer(E.__webglFramebuffer[ce][re]);else i.deleteFramebuffer(E.__webglFramebuffer[ce]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ce])}else{if(Array.isArray(E.__webglFramebuffer))for(let ce=0;ce<E.__webglFramebuffer.length;ce++)i.deleteFramebuffer(E.__webglFramebuffer[ce]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ce=0;ce<E.__webglColorRenderbuffer.length;ce++)E.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ce]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Q=N.textures;for(let ce=0,re=Q.length;ce<re;ce++){let oe=n.get(Q[ce]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),n.remove(Q[ce])}n.remove(N)}let w=0;function O(){w=0}function ee(){let N=w;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),w+=1,N}function J(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function k(N,E){let Q=n.get(N);if(N.isVideoTexture&&xt(N),N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){let ce=N.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Et(Q,N,E);return}}t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+E)}function ue(N,E){let Q=n.get(N);if(N.version>0&&Q.__version!==N.version){Et(Q,N,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+E)}function G(N,E){let Q=n.get(N);if(N.version>0&&Q.__version!==N.version){Et(Q,N,E);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+E)}function V(N,E){let Q=n.get(N);if(N.version>0&&Q.__version!==N.version){se(Q,N,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+E)}let te={[Fr]:i.REPEAT,[Hs]:i.CLAMP_TO_EDGE,[qu]:i.MIRRORED_REPEAT},Te={[si]:i.NEAREST,[b0]:i.NEAREST_MIPMAP_NEAREST,[Ao]:i.NEAREST_MIPMAP_LINEAR,[xi]:i.LINEAR,[lu]:i.LINEAR_MIPMAP_NEAREST,[Vs]:i.LINEAR_MIPMAP_LINEAR},Ae={[w0]:i.NEVER,[I0]:i.ALWAYS,[T0]:i.LESS,[xm]:i.LEQUAL,[A0]:i.EQUAL,[P0]:i.GEQUAL,[R0]:i.GREATER,[C0]:i.NOTEQUAL};function Re(N,E){if(E.type===$i&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===xi||E.magFilter===lu||E.magFilter===Ao||E.magFilter===Vs||E.minFilter===xi||E.minFilter===lu||E.minFilter===Ao||E.minFilter===Vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,te[E.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,te[E.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,te[E.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Te[E.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Te[E.minFilter]),E.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Ae[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===si||E.minFilter!==Ao&&E.minFilter!==Vs||E.type===$i&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ot(N,E){let Q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",B));let ce=E.source,re=p.get(ce);re===void 0&&(re={},p.set(ce,re));let oe=J(E);if(oe!==N.__cacheKey){re[oe]===void 0&&(re[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),re[oe].usedTimes++;let He=re[N.__cacheKey];He!==void 0&&(re[N.__cacheKey].usedTimes--,He.usedTimes===0&&H(E)),N.__cacheKey=oe,N.__webglTexture=re[oe].texture}return Q}function Et(N,E,Q){let ce=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ce=i.TEXTURE_3D);let re=ot(N,E),oe=E.source;t.bindTexture(ce,N.__webglTexture,i.TEXTURE0+Q);let He=n.get(oe);if(oe.version!==He.__version||re===!0){t.activeTexture(i.TEXTURE0+Q);let Se=St.getPrimaries(St.workingColorSpace),Ce=E.colorSpace===Ai?null:St.getPrimaries(E.colorSpace),lt=E.colorSpace===Ai||Se===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let ve=_(E.image,!1,s.maxTextureSize);ve=tt(E,ve);let Ee=r.convert(E.format,E.colorSpace),_t=r.convert(E.type),je=T(E.internalFormat,Ee,_t,E.colorSpace,E.isVideoTexture);Re(ce,E);let Le,Je=E.mipmaps,Xe=E.isVideoTexture!==!0,he=He.__version===void 0||re===!0,W=oe.dataReady,ye=C(E,ve);if(E.isDepthTexture)je=b(E.format===Br,E.type),he&&(Xe?t.texStorage2D(i.TEXTURE_2D,1,je,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,je,ve.width,ve.height,0,Ee,_t,null));else if(E.isDataTexture)if(Je.length>0){Xe&&he&&t.texStorage2D(i.TEXTURE_2D,ye,je,Je[0].width,Je[0].height);for(let ie=0,ae=Je.length;ie<ae;ie++)Le=Je[ie],Xe?W&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Le.width,Le.height,Ee,_t,Le.data):t.texImage2D(i.TEXTURE_2D,ie,je,Le.width,Le.height,0,Ee,_t,Le.data);E.generateMipmaps=!1}else Xe?(he&&t.texStorage2D(i.TEXTURE_2D,ye,je,ve.width,ve.height),W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve.width,ve.height,Ee,_t,ve.data)):t.texImage2D(i.TEXTURE_2D,0,je,ve.width,ve.height,0,Ee,_t,ve.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Xe&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,je,Je[0].width,Je[0].height,ve.depth);for(let ie=0,ae=Je.length;ie<ae;ie++)if(Le=Je[ie],E.format!==_i)if(Ee!==null)if(Xe){if(W)if(E.layerUpdates.size>0){let _e=kp(Le.width,Le.height,E.format,E.type);for(let Ze of E.layerUpdates){let it=Le.data.subarray(Ze*_e/Le.data.BYTES_PER_ELEMENT,(Ze+1)*_e/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,Ze,Le.width,Le.height,1,Ee,it,0,0)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Le.width,Le.height,ve.depth,Ee,Le.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,je,Le.width,Le.height,ve.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?W&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Le.width,Le.height,ve.depth,Ee,_t,Le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,je,Le.width,Le.height,ve.depth,0,Ee,_t,Le.data)}else{Xe&&he&&t.texStorage2D(i.TEXTURE_2D,ye,je,Je[0].width,Je[0].height);for(let ie=0,ae=Je.length;ie<ae;ie++)Le=Je[ie],E.format!==_i?Ee!==null?Xe?W&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Le.width,Le.height,Ee,Le.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,je,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?W&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Le.width,Le.height,Ee,_t,Le.data):t.texImage2D(i.TEXTURE_2D,ie,je,Le.width,Le.height,0,Ee,_t,Le.data)}else if(E.isDataArrayTexture)if(Xe){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,je,ve.width,ve.height,ve.depth),W)if(E.layerUpdates.size>0){let ie=kp(ve.width,ve.height,E.format,E.type);for(let ae of E.layerUpdates){let _e=ve.data.subarray(ae*ie/ve.data.BYTES_PER_ELEMENT,(ae+1)*ie/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,ve.width,ve.height,1,Ee,_t,_e)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ee,_t,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,je,ve.width,ve.height,ve.depth,0,Ee,_t,ve.data);else if(E.isData3DTexture)Xe?(he&&t.texStorage3D(i.TEXTURE_3D,ye,je,ve.width,ve.height,ve.depth),W&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ee,_t,ve.data)):t.texImage3D(i.TEXTURE_3D,0,je,ve.width,ve.height,ve.depth,0,Ee,_t,ve.data);else if(E.isFramebufferTexture){if(he)if(Xe)t.texStorage2D(i.TEXTURE_2D,ye,je,ve.width,ve.height);else{let ie=ve.width,ae=ve.height;for(let _e=0;_e<ye;_e++)t.texImage2D(i.TEXTURE_2D,_e,je,ie,ae,0,Ee,_t,null),ie>>=1,ae>>=1}}else if(Je.length>0){if(Xe&&he){let ie=nt(Je[0]);t.texStorage2D(i.TEXTURE_2D,ye,je,ie.width,ie.height)}for(let ie=0,ae=Je.length;ie<ae;ie++)Le=Je[ie],Xe?W&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Ee,_t,Le):t.texImage2D(i.TEXTURE_2D,ie,je,Ee,_t,Le);E.generateMipmaps=!1}else if(Xe){if(he){let ie=nt(ve);t.texStorage2D(i.TEXTURE_2D,ye,je,ie.width,ie.height)}W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,_t,ve)}else t.texImage2D(i.TEXTURE_2D,0,je,Ee,_t,ve);g(E)&&m(ce),He.__version=oe.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function se(N,E,Q){if(E.image.length!==6)return;let ce=ot(N,E),re=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Q);let oe=n.get(re);if(re.version!==oe.__version||ce===!0){t.activeTexture(i.TEXTURE0+Q);let He=St.getPrimaries(St.workingColorSpace),Se=E.colorSpace===Ai?null:St.getPrimaries(E.colorSpace),Ce=E.colorSpace===Ai||He===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let lt=E.isCompressedTexture||E.image[0].isCompressedTexture,ve=E.image[0]&&E.image[0].isDataTexture,Ee=[];for(let ae=0;ae<6;ae++)!lt&&!ve?Ee[ae]=_(E.image[ae],!0,s.maxCubemapSize):Ee[ae]=ve?E.image[ae].image:E.image[ae],Ee[ae]=tt(E,Ee[ae]);let _t=Ee[0],je=r.convert(E.format,E.colorSpace),Le=r.convert(E.type),Je=T(E.internalFormat,je,Le,E.colorSpace),Xe=E.isVideoTexture!==!0,he=oe.__version===void 0||ce===!0,W=re.dataReady,ye=C(E,_t);Re(i.TEXTURE_CUBE_MAP,E);let ie;if(lt){Xe&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Je,_t.width,_t.height);for(let ae=0;ae<6;ae++){ie=Ee[ae].mipmaps;for(let _e=0;_e<ie.length;_e++){let Ze=ie[_e];E.format!==_i?je!==null?Xe?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e,0,0,Ze.width,Ze.height,je,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e,Je,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e,0,0,Ze.width,Ze.height,je,Le,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e,Je,Ze.width,Ze.height,0,je,Le,Ze.data)}}}else{if(ie=E.mipmaps,Xe&&he){ie.length>0&&ye++;let ae=nt(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Je,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(ve){Xe?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ee[ae].width,Ee[ae].height,je,Le,Ee[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Je,Ee[ae].width,Ee[ae].height,0,je,Le,Ee[ae].data);for(let _e=0;_e<ie.length;_e++){let it=ie[_e].image[ae].image;Xe?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e+1,0,0,it.width,it.height,je,Le,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e+1,Je,it.width,it.height,0,je,Le,it.data)}}else{Xe?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,je,Le,Ee[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Je,je,Le,Ee[ae]);for(let _e=0;_e<ie.length;_e++){let Ze=ie[_e];Xe?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e+1,0,0,je,Le,Ze.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e+1,Je,je,Le,Ze.image[ae])}}}g(E)&&m(i.TEXTURE_CUBE_MAP),oe.__version=re.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function xe(N,E,Q,ce,re,oe){let He=r.convert(Q.format,Q.colorSpace),Se=r.convert(Q.type),Ce=T(Q.internalFormat,He,Se,Q.colorSpace);if(!n.get(E).__hasExternalTextures){let ve=Math.max(1,E.width>>oe),Ee=Math.max(1,E.height>>oe);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,oe,Ce,ve,Ee,E.depth,0,He,Se,null):t.texImage2D(re,oe,Ce,ve,Ee,0,He,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ke(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,re,n.get(Q).__webglTexture,0,Mt(E)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,re,n.get(Q).__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(N,E,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,N),E.depthBuffer){let ce=E.depthTexture,re=ce&&ce.isDepthTexture?ce.type:null,oe=b(E.stencilBuffer,re),He=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=Mt(E);ke(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,oe,E.width,E.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,oe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,oe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,He,i.RENDERBUFFER,N)}else{let ce=E.textures;for(let re=0;re<ce.length;re++){let oe=ce[re],He=r.convert(oe.format,oe.colorSpace),Se=r.convert(oe.type),Ce=T(oe.internalFormat,He,Se,oe.colorSpace),lt=Mt(E);Q&&ke(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,Ce,E.width,E.height):ke(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,Ce,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(N,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),k(E.depthTexture,0);let ce=n.get(E.depthTexture).__webglTexture,re=Mt(E);if(E.depthTexture.format===Ir)ke(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(E.depthTexture.format===Br)ke(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ye(N){let E=n.get(N),Q=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let ce=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ce){let re=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ce.removeEventListener("dispose",re)};ce.addEventListener("dispose",re),E.__depthDisposeCallback=re}E.__boundDepthTexture=ce}if(N.depthTexture&&!E.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Ie(E.__webglFramebuffer,N)}else if(Q){E.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ce]),E.__webglDepthbuffer[ce]===void 0)E.__webglDepthbuffer[ce]=i.createRenderbuffer(),Ne(E.__webglDepthbuffer[ce],N,!1);else{let re=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ne(E.__webglDepthbuffer,N,!1);else{let ce=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(N,E,Q){let ce=n.get(N);E!==void 0&&xe(ce.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Ye(N)}function ht(N){let E=N.texture,Q=n.get(N),ce=n.get(E);N.addEventListener("dispose",I);let re=N.textures,oe=N.isWebGLCubeRenderTarget===!0,He=re.length>1;if(He||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=E.version,a.memory.textures++),oe){Q.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(E.mipmaps&&E.mipmaps.length>0){Q.__webglFramebuffer[Se]=[];for(let Ce=0;Ce<E.mipmaps.length;Ce++)Q.__webglFramebuffer[Se][Ce]=i.createFramebuffer()}else Q.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Se=0;Se<E.mipmaps.length;Se++)Q.__webglFramebuffer[Se]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(He)for(let Se=0,Ce=re.length;Se<Ce;Se++){let lt=n.get(re[Se]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&ke(N)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Se=0;Se<re.length;Se++){let Ce=re[Se];Q.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[Se]);let lt=r.convert(Ce.format,Ce.colorSpace),ve=r.convert(Ce.type),Ee=T(Ce.internalFormat,lt,ve,Ce.colorSpace,N.isXRRenderTarget===!0),_t=Mt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,Ee,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Q.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne(Q.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Re(i.TEXTURE_CUBE_MAP,E);for(let Se=0;Se<6;Se++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ce=0;Ce<E.mipmaps.length;Ce++)xe(Q.__webglFramebuffer[Se][Ce],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ce);else xe(Q.__webglFramebuffer[Se],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);g(E)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let Se=0,Ce=re.length;Se<Ce;Se++){let lt=re[Se],ve=n.get(lt);t.bindTexture(i.TEXTURE_2D,ve.__webglTexture),Re(i.TEXTURE_2D,lt),xe(Q.__webglFramebuffer,N,lt,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,0),g(lt)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Se=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,ce.__webglTexture),Re(Se,E),E.mipmaps&&E.mipmaps.length>0)for(let Ce=0;Ce<E.mipmaps.length;Ce++)xe(Q.__webglFramebuffer[Ce],N,E,i.COLOR_ATTACHMENT0,Se,Ce);else xe(Q.__webglFramebuffer,N,E,i.COLOR_ATTACHMENT0,Se,0);g(E)&&m(Se),t.unbindTexture()}N.depthBuffer&&Ye(N)}function Nt(N){let E=N.textures;for(let Q=0,ce=E.length;Q<ce;Q++){let re=E[Q];if(g(re)){let oe=N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,He=n.get(re).__webglTexture;t.bindTexture(oe,He),m(oe),t.unbindTexture()}}}let z=[],$t=[];function gt(N){if(N.samples>0){if(ke(N)===!1){let E=N.textures,Q=N.width,ce=N.height,re=i.COLOR_BUFFER_BIT,oe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=n.get(N),Se=E.length>1;if(Se)for(let Ce=0;Ce<E.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Ce=0;Ce<E.length;Ce++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,He.__webglColorRenderbuffer[Ce]);let lt=n.get(E[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,Q,ce,0,0,Q,ce,re,i.NEAREST),l===!0&&(z.length=0,$t.length=0,z.push(i.COLOR_ATTACHMENT0+Ce),N.depthBuffer&&N.resolveDepthBuffer===!1&&(z.push(oe),$t.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$t)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,z))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let Ce=0;Ce<E.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,He.__webglColorRenderbuffer[Ce]);let lt=n.get(E[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,lt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let E=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Mt(N){return Math.min(s.maxSamples,N.samples)}function ke(N){let E=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function xt(N){let E=a.render.frame;u.get(N)!==E&&(u.set(N,E),N.update())}function tt(N,E){let Q=N.colorSpace,ce=N.format,re=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Q!==fs&&Q!==Ai&&(St.getTransfer(Q)===Bt?(ce!==_i||re!==Zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),E}function nt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=O,this.setTexture2D=k,this.setTexture2DArray=ue,this.setTexture3D=G,this.setTextureCube=V,this.rebindTextures=Ke,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ke}function yb(i,e){function t(n,s=Ai){let r,a=St.getTransfer(s);if(n===Zi)return i.UNSIGNED_BYTE;if(n===xf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_f)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===am)return i.BYTE;if(n===om)return i.SHORT;if(n===Na)return i.UNSIGNED_SHORT;if(n===gf)return i.INT;if(n===Gs)return i.UNSIGNED_INT;if(n===$i)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===cm)return i.ALPHA;if(n===um)return i.RGB;if(n===_i)return i.RGBA;if(n===hm)return i.LUMINANCE;if(n===fm)return i.LUMINANCE_ALPHA;if(n===Ir)return i.DEPTH_COMPONENT;if(n===Br)return i.DEPTH_STENCIL;if(n===dm)return i.RED;if(n===vf)return i.RED_INTEGER;if(n===pm)return i.RG;if(n===yf)return i.RG_INTEGER;if(n===bf)return i.RGBA_INTEGER;if(n===ol||n===ll||n===cl||n===ul)if(a===Bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ol)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$u||n===Yu||n===Zu||n===Ku)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$u)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ku)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ju||n===Qu||n===ju)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ju||n===Qu)return a===Bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ju)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh||n===lh||n===ch||n===uh||n===hh||n===fh||n===dh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===eh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===th)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ih)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ah)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ch)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hl||n===ph||n===mh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hl)return a===Bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mm||n===gh||n===xh||n===_h)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Dh=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},It=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bb={type:"move"},Ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),d=.02,x=.005;c.inputState.pinching&&p>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bb)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sb=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Qn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qt({vertexShader:Mb,fragmentShader:Sb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fh=class extends us{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,p=null,d=null,x=null,_=new zh,g=t.getContextAttributes(),m=null,T=null,b=[],C=[],B=new ge,I=null,D=new Cn;D.layers.enable(1),D.viewport=new Gt;let H=new Cn;H.layers.enable(2),H.viewport=new Gt;let R=[D,H],w=new Dh;w.layers.enable(1),w.layers.enable(2);let O=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let xe=b[se];return xe===void 0&&(xe=new Ca,b[se]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(se){let xe=b[se];return xe===void 0&&(xe=new Ca,b[se]=xe),xe.getGripSpace()},this.getHand=function(se){let xe=b[se];return xe===void 0&&(xe=new Ca,b[se]=xe),xe.getHandSpace()};function J(se){let xe=C.indexOf(se.inputSource);if(xe===-1)return;let Ne=b[xe];Ne!==void 0&&(Ne.update(se.inputSource,se.frame,c||a),Ne.dispatchEvent({type:se.type,data:se.inputSource}))}function k(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",ue);for(let se=0;se<b.length;se++){let xe=C[se];xe!==null&&(C[se]=null,b[se].disconnect(xe))}O=null,ee=null,_.reset(),e.setRenderTarget(m),d=null,p=null,f=null,s=null,T=null,Et.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",k),s.addEventListener("inputsourceschange",ue),g.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(B),s.renderState.layers===void 0){let xe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new zn(d.framebufferWidth,d.framebufferHeight,{format:_i,type:Zi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let xe=null,Ne=null,Ie=null;g.depth&&(Ie=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=g.stencil?Br:Ir,Ne=g.stencil?Or:Gs);let Ye={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};f=new XRWebGLBinding(s,t),p=f.createProjectionLayer(Ye),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),T=new zn(p.textureWidth,p.textureHeight,{format:_i,type:Zi,depthTexture:new Tl(p.textureWidth,p.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ue(se){for(let xe=0;xe<se.removed.length;xe++){let Ne=se.removed[xe],Ie=C.indexOf(Ne);Ie>=0&&(C[Ie]=null,b[Ie].disconnect(Ne))}for(let xe=0;xe<se.added.length;xe++){let Ne=se.added[xe],Ie=C.indexOf(Ne);if(Ie===-1){for(let Ke=0;Ke<b.length;Ke++)if(Ke>=C.length){C.push(Ne),Ie=Ke;break}else if(C[Ke]===null){C[Ke]=Ne,Ie=Ke;break}if(Ie===-1)break}let Ye=b[Ie];Ye&&Ye.connect(Ne)}}let G=new L,V=new L;function te(se,xe,Ne){G.setFromMatrixPosition(xe.matrixWorld),V.setFromMatrixPosition(Ne.matrixWorld);let Ie=G.distanceTo(V),Ye=xe.projectionMatrix.elements,Ke=Ne.projectionMatrix.elements,ht=Ye[14]/(Ye[10]-1),Nt=Ye[14]/(Ye[10]+1),z=(Ye[9]+1)/Ye[5],$t=(Ye[9]-1)/Ye[5],gt=(Ye[8]-1)/Ye[0],Mt=(Ke[8]+1)/Ke[0],ke=ht*gt,xt=ht*Mt,tt=Ie/(-gt+Mt),nt=tt*-gt;if(xe.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(nt),se.translateZ(tt),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),Ye[10]===-1)se.projectionMatrix.copy(xe.projectionMatrix),se.projectionMatrixInverse.copy(xe.projectionMatrixInverse);else{let N=ht+tt,E=Nt+tt,Q=ke-nt,ce=xt+(Ie-nt),re=z*Nt/E*N,oe=$t*Nt/E*N;se.projectionMatrix.makePerspective(Q,ce,re,oe,N,E),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function Te(se,xe){xe===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(xe.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let xe=se.near,Ne=se.far;_.texture!==null&&(_.depthNear>0&&(xe=_.depthNear),_.depthFar>0&&(Ne=_.depthFar)),w.near=H.near=D.near=xe,w.far=H.far=D.far=Ne,(O!==w.near||ee!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),O=w.near,ee=w.far);let Ie=se.parent,Ye=w.cameras;Te(w,Ie);for(let Ke=0;Ke<Ye.length;Ke++)Te(Ye[Ke],Ie);Ye.length===2?te(w,D,H):w.projectionMatrix.copy(D.projectionMatrix),Ae(se,w,Ie)};function Ae(se,xe,Ne){Ne===null?se.matrix.copy(xe.matrixWorld):(se.matrix.copy(Ne.matrixWorld),se.matrix.invert(),se.matrix.multiply(xe.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(xe.projectionMatrix),se.projectionMatrixInverse.copy(xe.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=bh*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(se){l=se,p!==null&&(p.fixedFoveation=se),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=se)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)};let Re=null;function ot(se,xe){if(u=xe.getViewerPose(c||a),x=xe,u!==null){let Ne=u.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let Ie=!1;Ne.length!==w.cameras.length&&(w.cameras.length=0,Ie=!0);for(let Ke=0;Ke<Ne.length;Ke++){let ht=Ne[Ke],Nt=null;if(d!==null)Nt=d.getViewport(ht);else{let $t=f.getViewSubImage(p,ht);Nt=$t.viewport,Ke===0&&(e.setRenderTargetTextures(T,$t.colorTexture,p.ignoreDepthValues?void 0:$t.depthStencilTexture),e.setRenderTarget(T))}let z=R[Ke];z===void 0&&(z=new Cn,z.layers.enable(Ke),z.viewport=new Gt,R[Ke]=z),z.matrix.fromArray(ht.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(ht.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),Ke===0&&(w.matrix.copy(z.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Ie===!0&&w.cameras.push(z)}let Ye=s.enabledFeatures;if(Ye&&Ye.includes("depth-sensing")){let Ke=f.getDepthInformation(Ne[0]);Ke&&Ke.isValid&&Ke.texture&&_.init(e,Ke,s.renderState)}}for(let Ne=0;Ne<b.length;Ne++){let Ie=C[Ne],Ye=b[Ne];Ie!==null&&Ye!==void 0&&Ye.update(Ie,xe,c||a)}Re&&Re(se,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),x=null}let Et=new bm;Et.setAnimationLoop(ot),this.setAnimationLoop=function(se){Re=se},this.dispose=function(){}}},Os=new Ii,Eb=new Ht;function wb(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ym(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,T,b,C){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),p(g,m),m.isMeshPhysicalMaterial&&d(g,m,C)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,T,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Vn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Vn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let T=e.get(m),b=T.envMap,C=T.envMapRotation;b&&(g.envMap.value=b,Os.copy(C),Os.x*=-1,Os.y*=-1,Os.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),g.envMapRotation.value.setFromMatrix4(Eb.makeRotationFromEuler(Os)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,T,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*T,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,T){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Vn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let T=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tb(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,b){let C=b.program;n.uniformBlockBinding(T,C)}function c(T,b){let C=s[T.id];C===void 0&&(x(T),C=u(T),s[T.id]=C,T.addEventListener("dispose",g));let B=b.program;n.updateUBOMapping(T,B);let I=e.render.frame;r[T.id]!==I&&(p(T),r[T.id]=I)}function u(T){let b=f();T.__bindingPointIndex=b;let C=i.createBuffer(),B=T.__size,I=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,B,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,C),C}function f(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(T){let b=s[T.id],C=T.uniforms,B=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let I=0,D=C.length;I<D;I++){let H=Array.isArray(C[I])?C[I]:[C[I]];for(let R=0,w=H.length;R<w;R++){let O=H[R];if(d(O,I,R,B)===!0){let ee=O.__offset,J=Array.isArray(O.value)?O.value:[O.value],k=0;for(let ue=0;ue<J.length;ue++){let G=J[ue],V=_(G);typeof G=="number"||typeof G=="boolean"?(O.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,ee+k,O.__data)):G.isMatrix3?(O.__data[0]=G.elements[0],O.__data[1]=G.elements[1],O.__data[2]=G.elements[2],O.__data[3]=0,O.__data[4]=G.elements[3],O.__data[5]=G.elements[4],O.__data[6]=G.elements[5],O.__data[7]=0,O.__data[8]=G.elements[6],O.__data[9]=G.elements[7],O.__data[10]=G.elements[8],O.__data[11]=0):(G.toArray(O.__data,k),k+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ee,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,b,C,B){let I=T.value,D=b+"_"+C;if(B[D]===void 0)return typeof I=="number"||typeof I=="boolean"?B[D]=I:B[D]=I.clone(),!0;{let H=B[D];if(typeof I=="number"||typeof I=="boolean"){if(H!==I)return B[D]=I,!0}else if(H.equals(I)===!1)return H.copy(I),!0}return!1}function x(T){let b=T.uniforms,C=0,B=16;for(let D=0,H=b.length;D<H;D++){let R=Array.isArray(b[D])?b[D]:[b[D]];for(let w=0,O=R.length;w<O;w++){let ee=R[w],J=Array.isArray(ee.value)?ee.value:[ee.value];for(let k=0,ue=J.length;k<ue;k++){let G=J[k],V=_(G),te=C%B,Te=te%V.boundary,Ae=te+Te;C+=Te,Ae!==0&&B-Ae<V.storage&&(C+=B-Ae),ee.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),ee.__offset=C,C+=V.storage}}}let I=C%B;return I>0&&(C+=B-I),T.__size=C,T.__cache={},this}function _(T){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function g(T){let b=T.target;b.removeEventListener("dispose",g);let C=a.indexOf(b.__bindingPointIndex);a.splice(C,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Al=class{constructor(e={}){let{canvas:t=N0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let d=new Uint32Array(4),x=new Int32Array(4),_=null,g=null,m=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jn,this.toneMapping=Pi,this.toneMappingExposure=1;let b=this,C=!1,B=0,I=0,D=null,H=-1,R=null,w=new Gt,O=new Gt,ee=null,J=new $e(0),k=0,ue=t.width,G=t.height,V=1,te=null,Te=null,Ae=new Gt(0,0,ue,G),Re=new Gt(0,0,ue,G),ot=!1,Et=new Da,se=!1,xe=!1,Ne=new Ht,Ie=new L,Ye=new Gt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function Nt(){return D===null?V:1}let z=n;function $t(A,q){return t.getContext(A,q)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${lf}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",_e,!1),z===null){let q="webgl2";if(z=$t(q,A),z===null)throw $t(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let gt,Mt,ke,xt,tt,nt,N,E,Q,ce,re,oe,He,Se,Ce,lt,ve,Ee,_t,je,Le,Je,Xe,he;function W(){gt=new Gv(z),gt.init(),Je=new yb(z,gt),Mt=new Fv(z,gt,e,Je),ke=new xb(z),xt=new qv(z),tt=new rb,nt=new vb(z,gt,ke,tt,Mt,Je,xt),N=new Bv(b),E=new Vv(b),Q=new j0(z),Xe=new Dv(z,Q),ce=new Wv(z,Q,xt,Xe),re=new Yv(z,ce,Q,xt),_t=new $v(z,Mt,nt),lt=new Ov(tt),oe=new sb(b,N,E,gt,Mt,Xe,lt),He=new wb(b,tt),Se=new ob,Ce=new db(gt),Ee=new Uv(b,N,E,ke,re,p,l),ve=new gb(b,re,Mt),he=new Tb(z,xt,Mt,ke),je=new zv(z,gt,xt),Le=new Xv(z,gt,xt),xt.programs=oe.programs,b.capabilities=Mt,b.extensions=gt,b.properties=tt,b.renderLists=Se,b.shadowMap=ve,b.state=ke,b.info=xt}W();let ye=new Fh(b,z);this.xr=ye,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=gt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=gt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(A){A!==void 0&&(V=A,this.setSize(ue,G,!1))},this.getSize=function(A){return A.set(ue,G)},this.setSize=function(A,q,Y=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ue=A,G=q,t.width=Math.floor(A*V),t.height=Math.floor(q*V),Y===!0&&(t.style.width=A+"px",t.style.height=q+"px"),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(ue*V,G*V).floor()},this.setDrawingBufferSize=function(A,q,Y){ue=A,G=q,V=Y,t.width=Math.floor(A*Y),t.height=Math.floor(q*Y),this.setViewport(0,0,A,q)},this.getCurrentViewport=function(A){return A.copy(w)},this.getViewport=function(A){return A.copy(Ae)},this.setViewport=function(A,q,Y,K){A.isVector4?Ae.set(A.x,A.y,A.z,A.w):Ae.set(A,q,Y,K),ke.viewport(w.copy(Ae).multiplyScalar(V).round())},this.getScissor=function(A){return A.copy(Re)},this.setScissor=function(A,q,Y,K){A.isVector4?Re.set(A.x,A.y,A.z,A.w):Re.set(A,q,Y,K),ke.scissor(O.copy(Re).multiplyScalar(V).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(A){ke.setScissorTest(ot=A)},this.setOpaqueSort=function(A){te=A},this.setTransparentSort=function(A){Te=A},this.getClearColor=function(A){return A.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor.apply(Ee,arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha.apply(Ee,arguments)},this.clear=function(A=!0,q=!0,Y=!0){let K=0;if(A){let $=!1;if(D!==null){let be=D.texture.format;$=be===bf||be===yf||be===vf}if($){let be=D.texture.type,Pe=be===Zi||be===Gs||be===Na||be===Or||be===xf||be===_f,Ue=Ee.getClearColor(),De=Ee.getClearAlpha(),Qe=Ue.r,et=Ue.g,Oe=Ue.b;Pe?(d[0]=Qe,d[1]=et,d[2]=Oe,d[3]=De,z.clearBufferuiv(z.COLOR,0,d)):(x[0]=Qe,x[1]=et,x[2]=Oe,x[3]=De,z.clearBufferiv(z.COLOR,0,x))}else K|=z.COLOR_BUFFER_BIT}q&&(K|=z.DEPTH_BUFFER_BIT),Y&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Se.dispose(),Ce.dispose(),tt.dispose(),N.dispose(),E.dispose(),re.dispose(),Xe.dispose(),he.dispose(),oe.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",X),ye.removeEventListener("sessionend",j),pe.stop()};function ie(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ae(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let A=xt.autoReset,q=ve.enabled,Y=ve.autoUpdate,K=ve.needsUpdate,$=ve.type;W(),xt.autoReset=A,ve.enabled=q,ve.autoUpdate=Y,ve.needsUpdate=K,ve.type=$}function _e(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ze(A){let q=A.target;q.removeEventListener("dispose",Ze),it(q)}function it(A){jt(A),tt.remove(A)}function jt(A){let q=tt.get(A).programs;q!==void 0&&(q.forEach(function(Y){oe.releaseProgram(Y)}),A.isShaderMaterial&&oe.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,Y,K,$,be){q===null&&(q=Ke);let Pe=$.isMesh&&$.matrixWorld.determinant()<0,Ue=eo(A,q,Y,K,$);ke.setMaterial(K,Pe);let De=Y.index,Qe=1;if(K.wireframe===!0){if(De=ce.getWireframeAttribute(Y),De===void 0)return;Qe=2}let et=Y.drawRange,Oe=Y.attributes.position,wt=et.start*Qe,Kt=(et.start+et.count)*Qe;be!==null&&(wt=Math.max(wt,be.start*Qe),Kt=Math.min(Kt,(be.start+be.count)*Qe)),De!==null?(wt=Math.max(wt,0),Kt=Math.min(Kt,De.count)):Oe!=null&&(wt=Math.max(wt,0),Kt=Math.min(Kt,Oe.count));let Jt=Kt-wt;if(Jt<0||Jt===1/0)return;Xe.setup($,K,Ue,Y,De);let Bn,Tt=je;if(De!==null&&(Bn=Q.get(De),Tt=Le,Tt.setIndex(Bn)),$.isMesh)K.wireframe===!0?(ke.setLineWidth(K.wireframeLinewidth*Nt()),Tt.setMode(z.LINES)):Tt.setMode(z.TRIANGLES);else if($.isLine){let Ve=K.linewidth;Ve===void 0&&(Ve=1),ke.setLineWidth(Ve*Nt()),$.isLineSegments?Tt.setMode(z.LINES):$.isLineLoop?Tt.setMode(z.LINE_LOOP):Tt.setMode(z.LINE_STRIP)}else $.isPoints?Tt.setMode(z.POINTS):$.isSprite&&Tt.setMode(z.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Tt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))Tt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ve=$._multiDrawStarts,xn=$._multiDrawCounts,At=$._multiDrawCount,ti=De?Q.get(De).bytesPerElement:1,ys=tt.get(K).currentProgram.getUniforms();for(let kn=0;kn<At;kn++)ys.setValue(z,"_gl_DrawID",kn),Tt.render(Ve[kn]/ti,xn[kn])}else if($.isInstancedMesh)Tt.renderInstances(wt,Jt,$.count);else if(Y.isInstancedBufferGeometry){let Ve=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,xn=Math.min(Y.instanceCount,Ve);Tt.renderInstances(wt,Jt,xn)}else Tt.render(wt,Jt)};function rn(A,q,Y){A.transparent===!0&&A.side===Pn&&A.forceSinglePass===!1?(A.side=Vn,A.needsUpdate=!0,On(A,q,Y),A.side=cs,A.needsUpdate=!0,On(A,q,Y),A.side=Pn):On(A,q,Y)}this.compile=function(A,q,Y=null){Y===null&&(Y=A),g=Ce.get(Y),g.init(q),T.push(g),Y.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),A!==Y&&A.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),g.setupLights();let K=new Set;return A.traverse(function($){let be=$.material;if(be)if(Array.isArray(be))for(let Pe=0;Pe<be.length;Pe++){let Ue=be[Pe];rn(Ue,Y,$),K.add(Ue)}else rn(be,Y,$),K.add(be)}),T.pop(),g=null,K},this.compileAsync=function(A,q,Y=null){let K=this.compile(A,q,Y);return new Promise($=>{function be(){if(K.forEach(function(Pe){tt.get(Pe).currentProgram.isReady()&&K.delete(Pe)}),K.size===0){$(A);return}setTimeout(be,10)}gt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let bt=null;function ci(A){bt&&bt(A)}function X(){pe.stop()}function j(){pe.start()}let pe=new bm;pe.setAnimationLoop(ci),typeof self<"u"&&pe.setContext(self),this.setAnimationLoop=function(A){bt=A,ye.setAnimationLoop(A),A===null?pe.stop():pe.start()},ye.addEventListener("sessionstart",X),ye.addEventListener("sessionend",j),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(q),q=ye.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,q,D),g=Ce.get(A,T.length),g.init(q),T.push(g),Ne.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Et.setFromProjectionMatrix(Ne),xe=this.localClippingEnabled,se=lt.init(this.clippingPlanes,xe),_=Se.get(A,m.length),_.init(),m.push(_),ye.enabled===!0&&ye.isPresenting===!0){let be=b.xr.getDepthSensingMesh();be!==null&&Fe(be,q,-1/0,b.sortObjects)}Fe(A,q,0,b.sortObjects),_.finish(),b.sortObjects===!0&&_.sort(te,Te),ht=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,ht&&Ee.addToRenderList(_,A),this.info.render.frame++,se===!0&&lt.beginShadows();let Y=g.state.shadowsArray;ve.render(Y,A,q),se===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=_.opaque,$=_.transmissive;if(g.setupLights(),q.isArrayCamera){let be=q.cameras;if($.length>0)for(let Pe=0,Ue=be.length;Pe<Ue;Pe++){let De=be[Pe];We(K,$,A,De)}ht&&Ee.render(A);for(let Pe=0,Ue=be.length;Pe<Ue;Pe++){let De=be[Pe];ut(_,A,De,De.viewport)}}else $.length>0&&We(K,$,A,q),ht&&Ee.render(A),ut(_,A,q);D!==null&&(nt.updateMultisampleRenderTarget(D),nt.updateRenderTargetMipmap(D)),A.isScene===!0&&A.onAfterRender(b,A,q),Xe.resetDefaultState(),H=-1,R=null,T.pop(),T.length>0?(g=T[T.length-1],se===!0&&lt.setGlobalState(b.clippingPlanes,g.state.camera)):g=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function Fe(A,q,Y,K){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Et.intersectsSprite(A)){K&&Ye.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ne);let Pe=re.update(A),Ue=A.material;Ue.visible&&_.push(A,Pe,Ue,Y,Ye.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Et.intersectsObject(A))){let Pe=re.update(A),Ue=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ye.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ye.copy(Pe.boundingSphere.center)),Ye.applyMatrix4(A.matrixWorld).applyMatrix4(Ne)),Array.isArray(Ue)){let De=Pe.groups;for(let Qe=0,et=De.length;Qe<et;Qe++){let Oe=De[Qe],wt=Ue[Oe.materialIndex];wt&&wt.visible&&_.push(A,Pe,wt,Y,Ye.z,Oe)}}else Ue.visible&&_.push(A,Pe,Ue,Y,Ye.z,null)}}let be=A.children;for(let Pe=0,Ue=be.length;Pe<Ue;Pe++)Fe(be[Pe],q,Y,K)}function ut(A,q,Y,K){let $=A.opaque,be=A.transmissive,Pe=A.transparent;g.setupLightsView(Y),se===!0&&lt.setGlobalState(b.clippingPlanes,Y),K&&ke.viewport(w.copy(K)),$.length>0&&Ot($,q,Y),be.length>0&&Ot(be,q,Y),Pe.length>0&&Ot(Pe,q,Y),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function We(A,q,Y,K){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[K.id]===void 0&&(g.state.transmissionRenderTarget[K.id]=new zn(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?yi:Zi,minFilter:Vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:St.workingColorSpace}));let be=g.state.transmissionRenderTarget[K.id],Pe=K.viewport||w;be.setSize(Pe.z,Pe.w);let Ue=b.getRenderTarget();b.setRenderTarget(be),b.getClearColor(J),k=b.getClearAlpha(),k<1&&b.setClearColor(16777215,.5),b.clear(),ht&&Ee.render(Y);let De=b.toneMapping;b.toneMapping=Pi;let Qe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),g.setupLightsView(K),se===!0&&lt.setGlobalState(b.clippingPlanes,K),Ot(A,Y,K),nt.updateMultisampleRenderTarget(be),nt.updateRenderTargetMipmap(be),gt.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Oe=0,wt=q.length;Oe<wt;Oe++){let Kt=q[Oe],Jt=Kt.object,Bn=Kt.geometry,Tt=Kt.material,Ve=Kt.group;if(Tt.side===Pn&&Jt.layers.test(K.layers)){let xn=Tt.side;Tt.side=Vn,Tt.needsUpdate=!0,Ut(Jt,Y,K,Bn,Tt,Ve),Tt.side=xn,Tt.needsUpdate=!0,et=!0}}et===!0&&(nt.updateMultisampleRenderTarget(be),nt.updateRenderTargetMipmap(be))}b.setRenderTarget(Ue),b.setClearColor(J,k),Qe!==void 0&&(K.viewport=Qe),b.toneMapping=De}function Ot(A,q,Y){let K=q.isScene===!0?q.overrideMaterial:null;for(let $=0,be=A.length;$<be;$++){let Pe=A[$],Ue=Pe.object,De=Pe.geometry,Qe=K===null?Pe.material:K,et=Pe.group;Ue.layers.test(Y.layers)&&Ut(Ue,q,Y,De,Qe,et)}}function Ut(A,q,Y,K,$,be){A.onBeforeRender(b,q,Y,K,$,be),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(b,q,Y,K,A,be),$.transparent===!0&&$.side===Pn&&$.forceSinglePass===!1?($.side=Vn,$.needsUpdate=!0,b.renderBufferDirect(Y,q,K,$,A,be),$.side=cs,$.needsUpdate=!0,b.renderBufferDirect(Y,q,K,$,A,be),$.side=Pn):b.renderBufferDirect(Y,q,K,$,A,be),A.onAfterRender(b,q,Y,K,$,be)}function On(A,q,Y){q.isScene!==!0&&(q=Ke);let K=tt.get(A),$=g.state.lights,be=g.state.shadowsArray,Pe=$.state.version,Ue=oe.getParameters(A,$.state,be,q,Y),De=oe.getProgramCacheKey(Ue),Qe=K.programs;K.environment=A.isMeshStandardMaterial?q.environment:null,K.fog=q.fog,K.envMap=(A.isMeshStandardMaterial?E:N).get(A.envMap||K.environment),K.envMapRotation=K.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,Qe===void 0&&(A.addEventListener("dispose",Ze),Qe=new Map,K.programs=Qe);let et=Qe.get(De);if(et!==void 0){if(K.currentProgram===et&&K.lightsStateVersion===Pe)return vs(A,Ue),et}else Ue.uniforms=oe.getUniforms(A),A.onBeforeCompile(Ue,b),et=oe.acquireProgram(Ue,De),Qe.set(De,et),K.uniforms=Ue.uniforms;let Oe=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Oe.clippingPlanes=lt.uniform),vs(A,Ue),K.needsLights=Of(A),K.lightsStateVersion=Pe,K.needsLights&&(Oe.ambientLightColor.value=$.state.ambient,Oe.lightProbe.value=$.state.probe,Oe.directionalLights.value=$.state.directional,Oe.directionalLightShadows.value=$.state.directionalShadow,Oe.spotLights.value=$.state.spot,Oe.spotLightShadows.value=$.state.spotShadow,Oe.rectAreaLights.value=$.state.rectArea,Oe.ltc_1.value=$.state.rectAreaLTC1,Oe.ltc_2.value=$.state.rectAreaLTC2,Oe.pointLights.value=$.state.point,Oe.pointLightShadows.value=$.state.pointShadow,Oe.hemisphereLights.value=$.state.hemi,Oe.directionalShadowMap.value=$.state.directionalShadowMap,Oe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Oe.spotShadowMap.value=$.state.spotShadowMap,Oe.spotLightMatrix.value=$.state.spotLightMatrix,Oe.spotLightMap.value=$.state.spotLightMap,Oe.pointShadowMap.value=$.state.pointShadowMap,Oe.pointShadowMatrix.value=$.state.pointShadowMatrix),K.currentProgram=et,K.uniformsList=null,et}function Js(A){if(A.uniformsList===null){let q=A.currentProgram.getUniforms();A.uniformsList=Ur.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function vs(A,q){let Y=tt.get(A);Y.outputColorSpace=q.outputColorSpace,Y.batching=q.batching,Y.batchingColor=q.batchingColor,Y.instancing=q.instancing,Y.instancingColor=q.instancingColor,Y.instancingMorph=q.instancingMorph,Y.skinning=q.skinning,Y.morphTargets=q.morphTargets,Y.morphNormals=q.morphNormals,Y.morphColors=q.morphColors,Y.morphTargetsCount=q.morphTargetsCount,Y.numClippingPlanes=q.numClippingPlanes,Y.numIntersection=q.numClipIntersection,Y.vertexAlphas=q.vertexAlphas,Y.vertexTangents=q.vertexTangents,Y.toneMapping=q.toneMapping}function eo(A,q,Y,K,$){q.isScene!==!0&&(q=Ke),nt.resetTextureUnits();let be=q.fog,Pe=K.isMeshStandardMaterial?q.environment:null,Ue=D===null?b.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:fs,De=(K.isMeshStandardMaterial?E:N).get(K.envMap||Pe),Qe=K.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,et=!!Y.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Oe=!!Y.morphAttributes.position,wt=!!Y.morphAttributes.normal,Kt=!!Y.morphAttributes.color,Jt=Pi;K.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Jt=b.toneMapping);let Bn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Tt=Bn!==void 0?Bn.length:0,Ve=tt.get(K),xn=g.state.lights;if(se===!0&&(xe===!0||A!==R)){let Gn=A===R&&K.id===H;lt.setState(K,A,Gn)}let At=!1;K.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==xn.state.version||Ve.outputColorSpace!==Ue||$.isBatchedMesh&&Ve.batching===!1||!$.isBatchedMesh&&Ve.batching===!0||$.isBatchedMesh&&Ve.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ve.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ve.instancing===!1||!$.isInstancedMesh&&Ve.instancing===!0||$.isSkinnedMesh&&Ve.skinning===!1||!$.isSkinnedMesh&&Ve.skinning===!0||$.isInstancedMesh&&Ve.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ve.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ve.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ve.instancingMorph===!1&&$.morphTexture!==null||Ve.envMap!==De||K.fog===!0&&Ve.fog!==be||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==lt.numPlanes||Ve.numIntersection!==lt.numIntersection)||Ve.vertexAlphas!==Qe||Ve.vertexTangents!==et||Ve.morphTargets!==Oe||Ve.morphNormals!==wt||Ve.morphColors!==Kt||Ve.toneMapping!==Jt||Ve.morphTargetsCount!==Tt)&&(At=!0):(At=!0,Ve.__version=K.version);let ti=Ve.currentProgram;At===!0&&(ti=On(K,q,$));let ys=!1,kn=!1,to=!1,en=ti.getUniforms(),Di=Ve.uniforms;if(ke.useProgram(ti.program)&&(ys=!0,kn=!0,to=!0),K.id!==H&&(H=K.id,kn=!0),ys||R!==A){en.setValue(z,"projectionMatrix",A.projectionMatrix),en.setValue(z,"viewMatrix",A.matrixWorldInverse);let Gn=en.map.cameraPosition;Gn!==void 0&&Gn.setValue(z,Ie.setFromMatrixPosition(A.matrixWorld)),Mt.logarithmicDepthBuffer&&en.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&en.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),R!==A&&(R=A,kn=!0,to=!0)}if($.isSkinnedMesh){en.setOptional(z,$,"bindMatrix"),en.setOptional(z,$,"bindMatrixInverse");let Gn=$.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),en.setValue(z,"boneTexture",Gn.boneTexture,nt))}$.isBatchedMesh&&(en.setOptional(z,$,"batchingTexture"),en.setValue(z,"batchingTexture",$._matricesTexture,nt),en.setOptional(z,$,"batchingIdTexture"),en.setValue(z,"batchingIdTexture",$._indirectTexture,nt),en.setOptional(z,$,"batchingColorTexture"),$._colorsTexture!==null&&en.setValue(z,"batchingColorTexture",$._colorsTexture,nt));let no=Y.morphAttributes;if((no.position!==void 0||no.normal!==void 0||no.color!==void 0)&&_t.update($,Y,ti),(kn||Ve.receiveShadow!==$.receiveShadow)&&(Ve.receiveShadow=$.receiveShadow,en.setValue(z,"receiveShadow",$.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Di.envMap.value=De,Di.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&q.environment!==null&&(Di.envMapIntensity.value=q.environmentIntensity),kn&&(en.setValue(z,"toneMappingExposure",b.toneMappingExposure),Ve.needsLights&&Ff(Di,to),be&&K.fog===!0&&He.refreshFogUniforms(Di,be),He.refreshMaterialUniforms(Di,K,V,G,g.state.transmissionRenderTarget[A.id]),Ur.upload(z,Js(Ve),Di,nt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ur.upload(z,Js(Ve),Di,nt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&en.setValue(z,"center",$.center),en.setValue(z,"modelViewMatrix",$.modelViewMatrix),en.setValue(z,"normalMatrix",$.normalMatrix),en.setValue(z,"modelMatrix",$.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Gn=K.uniformsGroups;for(let io=0,Bf=Gn.length;io<Bf;io++){let vc=Gn[io];he.update(vc,ti),he.bind(vc,ti)}}return ti}function Ff(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function Of(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,q,Y){tt.get(A.texture).__webglTexture=q,tt.get(A.depthTexture).__webglTexture=Y;let K=tt.get(A);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=Y===void 0,K.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,q){let Y=tt.get(A);Y.__webglFramebuffer=q,Y.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(A,q=0,Y=0){D=A,B=q,I=Y;let K=!0,$=null,be=!1,Pe=!1;if(A){let De=tt.get(A);if(De.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer(z.FRAMEBUFFER,null),K=!1;else if(De.__webglFramebuffer===void 0)nt.setupRenderTarget(A);else if(De.__hasExternalTextures)nt.rebindTextures(A,tt.get(A.texture).__webglTexture,tt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Oe=A.depthTexture;if(De.__boundDepthTexture!==Oe){if(Oe!==null&&tt.has(Oe)&&(A.width!==Oe.image.width||A.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(A)}}let Qe=A.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Pe=!0);let et=tt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(et[q])?$=et[q][Y]:$=et[q],be=!0):A.samples>0&&nt.useMultisampledRTT(A)===!1?$=tt.get(A).__webglMultisampledFramebuffer:Array.isArray(et)?$=et[Y]:$=et,w.copy(A.viewport),O.copy(A.scissor),ee=A.scissorTest}else w.copy(Ae).multiplyScalar(V).floor(),O.copy(Re).multiplyScalar(V).floor(),ee=ot;if(ke.bindFramebuffer(z.FRAMEBUFFER,$)&&K&&ke.drawBuffers(A,$),ke.viewport(w),ke.scissor(O),ke.setScissorTest(ee),be){let De=tt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+q,De.__webglTexture,Y)}else if(Pe){let De=tt.get(A.texture),Qe=q||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,De.__webglTexture,Y||0,Qe)}H=-1},this.readRenderTargetPixels=function(A,q,Y,K,$,be,Pe){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=tt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue){ke.bindFramebuffer(z.FRAMEBUFFER,Ue);try{let De=A.texture,Qe=De.format,et=De.type;if(!Mt.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-K&&Y>=0&&Y<=A.height-$&&z.readPixels(q,Y,K,$,Je.convert(Qe),Je.convert(et),be)}finally{let De=D!==null?tt.get(D).__webglFramebuffer:null;ke.bindFramebuffer(z.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(A,q,Y,K,$,be,Pe){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=tt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue){ke.bindFramebuffer(z.FRAMEBUFFER,Ue);try{let De=A.texture,Qe=De.format,et=De.type;if(!Mt.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=A.width-K&&Y>=0&&Y<=A.height-$){let Oe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Oe),z.bufferData(z.PIXEL_PACK_BUFFER,be.byteLength,z.STREAM_READ),z.readPixels(q,Y,K,$,Je.convert(Qe),Je.convert(et),0),z.flush();let wt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);await U0(z,wt,4);try{z.bindBuffer(z.PIXEL_PACK_BUFFER,Oe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,be)}finally{z.deleteBuffer(Oe),z.deleteSync(wt)}return be}}finally{let De=D!==null?tt.get(D).__webglFramebuffer:null;ke.bindFramebuffer(z.FRAMEBUFFER,De)}}},this.copyFramebufferToTexture=function(A,q=null,Y=0){A.isTexture!==!0&&(Lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,A=arguments[1]);let K=Math.pow(2,-Y),$=Math.floor(A.image.width*K),be=Math.floor(A.image.height*K),Pe=q!==null?q.x:0,Ue=q!==null?q.y:0;nt.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,Pe,Ue,$,be),ke.unbindTexture()},this.copyTextureToTexture=function(A,q,Y=null,K=null,$=0){A.isTexture!==!0&&(Lr("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,A=arguments[1],q=arguments[2],$=arguments[3]||0,Y=null);let be,Pe,Ue,De,Qe,et;Y!==null?(be=Y.max.x-Y.min.x,Pe=Y.max.y-Y.min.y,Ue=Y.min.x,De=Y.min.y):(be=A.image.width,Pe=A.image.height,Ue=0,De=0),K!==null?(Qe=K.x,et=K.y):(Qe=0,et=0);let Oe=Je.convert(q.format),wt=Je.convert(q.type);nt.setTexture2D(q,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,q.unpackAlignment);let Kt=z.getParameter(z.UNPACK_ROW_LENGTH),Jt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Bn=z.getParameter(z.UNPACK_SKIP_PIXELS),Tt=z.getParameter(z.UNPACK_SKIP_ROWS),Ve=z.getParameter(z.UNPACK_SKIP_IMAGES),xn=A.isCompressedTexture?A.mipmaps[$]:A.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,xn.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xn.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ue),z.pixelStorei(z.UNPACK_SKIP_ROWS,De),A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,$,Qe,et,be,Pe,Oe,wt,xn.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,$,Qe,et,xn.width,xn.height,Oe,xn.data):z.texSubImage2D(z.TEXTURE_2D,$,Qe,et,be,Pe,Oe,wt,xn),z.pixelStorei(z.UNPACK_ROW_LENGTH,Kt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Jt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Bn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Tt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ve),$===0&&q.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),ke.unbindTexture()},this.copyTextureToTexture3D=function(A,q,Y=null,K=null,$=0){A.isTexture!==!0&&(Lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,K=arguments[1]||null,A=arguments[2],q=arguments[3],$=arguments[4]||0);let be,Pe,Ue,De,Qe,et,Oe,wt,Kt,Jt=A.isCompressedTexture?A.mipmaps[$]:A.image;Y!==null?(be=Y.max.x-Y.min.x,Pe=Y.max.y-Y.min.y,Ue=Y.max.z-Y.min.z,De=Y.min.x,Qe=Y.min.y,et=Y.min.z):(be=Jt.width,Pe=Jt.height,Ue=Jt.depth,De=0,Qe=0,et=0),K!==null?(Oe=K.x,wt=K.y,Kt=K.z):(Oe=0,wt=0,Kt=0);let Bn=Je.convert(q.format),Tt=Je.convert(q.type),Ve;if(q.isData3DTexture)nt.setTexture3D(q,0),Ve=z.TEXTURE_3D;else if(q.isDataArrayTexture||q.isCompressedArrayTexture)nt.setTexture2DArray(q,0),Ve=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,q.unpackAlignment);let xn=z.getParameter(z.UNPACK_ROW_LENGTH),At=z.getParameter(z.UNPACK_IMAGE_HEIGHT),ti=z.getParameter(z.UNPACK_SKIP_PIXELS),ys=z.getParameter(z.UNPACK_SKIP_ROWS),kn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Jt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Jt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,De),z.pixelStorei(z.UNPACK_SKIP_ROWS,Qe),z.pixelStorei(z.UNPACK_SKIP_IMAGES,et),A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Ve,$,Oe,wt,Kt,be,Pe,Ue,Bn,Tt,Jt.data):q.isCompressedArrayTexture?z.compressedTexSubImage3D(Ve,$,Oe,wt,Kt,be,Pe,Ue,Bn,Jt.data):z.texSubImage3D(Ve,$,Oe,wt,Kt,be,Pe,Ue,Bn,Tt,Jt),z.pixelStorei(z.UNPACK_ROW_LENGTH,xn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,At),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ti),z.pixelStorei(z.UNPACK_SKIP_ROWS,ys),z.pixelStorei(z.UNPACK_SKIP_IMAGES,kn),$===0&&q.generateMipmaps&&z.generateMipmap(Ve),ke.unbindTexture()},this.initRenderTarget=function(A){tt.get(A).__webglFramebuffer===void 0&&nt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?nt.setTextureCube(A,0):A.isData3DTexture?nt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?nt.setTexture2DArray(A,0):nt.setTexture2D(A,0),ke.unbindTexture()},this.resetState=function(){B=0,I=0,D=null,ke.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Mf?"display-p3":"srgb",t.unpackColorSpace=St.workingColorSpace===jl?"display-p3":"srgb"}};var Rl=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},za=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return Lr("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ls()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ls()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Un=new L,Fa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=zt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ri(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array),r=zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wr=class extends Li{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wr,Sa=new L,Tr=new L,Ar=new L,Rr=new ge,Ea=new ge,Tm=new Ht,Zo=new L,wa=new L,Ko=new L,Hp=new ge,Du=new ge,Vp=new ge,Oa=class extends Mn{constructor(e=new Wr){if(super(),this.isSprite=!0,this.type="Sprite",wr===void 0){wr=new Xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cl(t,5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute("position",new Fa(n,3,0,!1)),wr.setAttribute("uv",new Fa(n,2,3,!1))}this.geometry=wr,this.material=e,this.center=new ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Tr.setFromMatrixScale(this.matrixWorld),Tm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Tr.multiplyScalar(-Ar.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Jo(Zo.set(-.5,-.5,0),Ar,a,Tr,s,r),Jo(wa.set(.5,-.5,0),Ar,a,Tr,s,r),Jo(Ko.set(.5,.5,0),Ar,a,Tr,s,r),Hp.set(0,0),Du.set(1,0),Vp.set(1,1);let o=e.ray.intersectTriangle(Zo,wa,Ko,!1,Sa);if(o===null&&(Jo(wa.set(-.5,.5,0),Ar,a,Tr,s,r),Du.set(0,1),o=e.ray.intersectTriangle(Zo,Ko,wa,!1,Sa),o===null))return;let l=e.ray.origin.distanceTo(Sa);l<e.near||l>e.far||t.push({distance:l,point:Sa.clone(),uv:os.getInterpolation(Sa,Zo,wa,Ko,Hp,Du,Vp,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Jo(i,e,t,n,s,r){Rr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ea.x=r*Rr.x-s*Rr.y,Ea.y=s*Rr.x+r*Rr.y):Ea.copy(Rr),i.copy(e),i.x+=Ea.x,i.y+=Ea.y,i.applyMatrix4(Tm)}var Ba=class extends Li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pl=new L,Il=new L,Gp=new Ht,Ta=new kr,Qo=new Xs,zu=new L,Wp=new L,Oh=class extends Mn{constructor(e=new Xt,t=new Ba){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Pl.fromBufferAttribute(t,s-1),Il.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Pl.distanceTo(Il);e.setAttribute("lineDistance",new mt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,e.ray.intersectsSphere(Qo)===!1)return;Gp.copy(s).invert(),Ta.copy(e.ray).applyMatrix4(Gp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let _=d,g=x-1;_<g;_+=c){let m=u.getX(_),T=u.getX(_+1),b=jo(this,e,Ta,l,m,T);b&&t.push(b)}if(this.isLineLoop){let _=u.getX(x-1),g=u.getX(d),m=jo(this,e,Ta,l,_,g);m&&t.push(m)}}else{let d=Math.max(0,a.start),x=Math.min(p.count,a.start+a.count);for(let _=d,g=x-1;_<g;_+=c){let m=jo(this,e,Ta,l,_,_+1);m&&t.push(m)}if(this.isLineLoop){let _=jo(this,e,Ta,l,x-1,d);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function jo(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Pl.fromBufferAttribute(a,s),Il.fromBufferAttribute(a,r),t.distanceSqToSegment(Pl,Il,zu,Wp)>n)return;zu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(zu);if(!(l<e.near||l>e.far))return{distance:l,point:Wp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,object:i}}var Xp=new L,qp=new L,ka=class extends Oh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Xp.fromBufferAttribute(t,s),qp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xp.distanceTo(qp);e.setAttribute("lineDistance",new mt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xr=class extends Li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$p=new Ht,Bh=new kr,el=new Xs,tl=new L,Ha=class extends Mn{constructor(e=new Xt,t=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),el.radius+=r,e.ray.intersectsSphere(el)===!1)return;$p.copy(s).invert(),Bh.copy(e.ray).applyMatrix4($p);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let x=p,_=d;x<_;x++){let g=c.getX(x);tl.fromBufferAttribute(f,g),Yp(tl,g,l,s,e,t,this)}}else{let p=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let x=p,_=d;x<_;x++)tl.fromBufferAttribute(f,x),Yp(tl,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yp(i,e,t,n,s,r,a){let o=Bh.distanceSqToPoint(i);if(o<t){let l=new L;Bh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Ll=class extends Qn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],p=n[s+1]-u,d=(a-u)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ge:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,s=[],r=[],a=[],o=new L,l=new Ht;for(let d=0;d<=e;d++){let x=d/e;s[d]=this.getTangentAt(x,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(yn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,x))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(yn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Va=class extends ri{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*u-d*f+this.aX,c=p*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},kh=class extends Va{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ef(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let p=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;p*=u,d*=u,s(a,o,p,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var nl=new L,Fu=new Ef,Ou=new Ef,Bu=new Ef,Hh=class extends ri{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(nl.subVectors(s[0],s[1]).add(s[0]),c=nl);let f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(nl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=nl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(u),d);_<1e-4&&(_=1),x<1e-4&&(x=_),g<1e-4&&(g=_),Fu.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,x,_,g),Ou.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,x,_,g),Bu.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,x,_,g)}else this.curveType==="catmullrom"&&(Fu.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),Ou.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),Bu.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return n.set(Fu.calc(l),Ou.calc(l),Bu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Ab(i,e){let t=1-i;return t*t*e}function Rb(i,e){return 2*(1-i)*i*e}function Cb(i,e){return i*i*e}function Pa(i,e,t,n){return Ab(i,e)+Rb(i,t)+Cb(i,n)}function Pb(i,e){let t=1-i;return t*t*t*e}function Ib(i,e){let t=1-i;return 3*t*t*i*e}function Lb(i,e){return 3*(1-i)*i*i*e}function Nb(i,e){return i*i*i*e}function Ia(i,e,t,n,s){return Pb(i,e)+Ib(i,t)+Lb(i,n)+Nb(i,s)}var Nl=class extends ri{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ia(e,s.x,r.x,a.x,o.x),Ia(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vh=class extends ri{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ia(e,s.x,r.x,a.x,o.x),Ia(e,s.y,r.y,a.y,o.y),Ia(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ul=class extends ri{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gh=class extends ri{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends ri{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Pa(e,s.x,r.x,a.x),Pa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wh=class extends ri{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Pa(e,s.x,r.x,a.x),Pa(e,s.y,r.y,a.y),Pa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zl=class extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Zp(o,l.x,c.x,u.x,f.x),Zp(o,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},Kp=Object.freeze({__proto__:null,ArcCurve:kh,CatmullRomCurve3:Hh,CubicBezierCurve:Nl,CubicBezierCurve3:Vh,EllipseCurve:Va,LineCurve:Ul,LineCurve3:Gh,QuadraticBezierCurve:Dl,QuadraticBezierCurve3:Wh,SplineCurve:zl}),Xh=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Kp[s.type]().fromJSON(s))}return this}},qh=class extends Xh{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ul(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Dl(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Nl(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new zl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Va(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$h=class i extends Xt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=yn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,f=new L,p=new ge,d=new L,x=new L,_=new L,g=0,m=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:g=e[T+1].x-e[T].x,m=e[T+1].y-e[T].y,d.x=m*1,d.y=-g,d.z=m*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[T+1].x-e[T].x,m=e[T+1].y-e[T].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(x)}for(let T=0;T<=t;T++){let b=n+T*u*s,C=Math.sin(b),B=Math.cos(b);for(let I=0;I<=e.length-1;I++){f.x=e[I].x*C,f.y=e[I].y,f.z=e[I].x*B,a.push(f.x,f.y,f.z),p.x=T/t,p.y=I/(e.length-1),o.push(p.x,p.y);let D=l[3*I+0]*C,H=l[3*I+1],R=l[3*I+0]*B;c.push(D,H,R)}}for(let T=0;T<t;T++)for(let b=0;b<e.length-1;b++){let C=b+T*e.length,B=C,I=C+e.length,D=C+e.length+1,H=C+1;r.push(B,I,H),r.push(D,H,I)}this.setIndex(r),this.setAttribute("position",new mt(a,3)),this.setAttribute("uv",new mt(o,2)),this.setAttribute("normal",new mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Fl=class i extends $h{constructor(e=1,t=1,n=4,s=8){let r=new qh;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Ga=class i extends Xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new L,u=new ge;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[p]/e+1)/2,u.y=(a[p+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(o,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ft=class i extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],p=[],d=[],x=0,_=[],g=n/2,m=0;T(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new mt(f,3)),this.setAttribute("normal",new mt(p,3)),this.setAttribute("uv",new mt(d,2));function T(){let C=new L,B=new L,I=0,D=(t-e)/n;for(let H=0;H<=r;H++){let R=[],w=H/r,O=w*(t-e)+e;for(let ee=0;ee<=s;ee++){let J=ee/s,k=J*l+o,ue=Math.sin(k),G=Math.cos(k);B.x=O*ue,B.y=-w*n+g,B.z=O*G,f.push(B.x,B.y,B.z),C.set(ue,D,G).normalize(),p.push(C.x,C.y,C.z),d.push(J,1-w),R.push(x++)}_.push(R)}for(let H=0;H<s;H++)for(let R=0;R<r;R++){let w=_[R][H],O=_[R+1][H],ee=_[R+1][H+1],J=_[R][H+1];u.push(w,O,J),u.push(O,ee,J),I+=6}c.addGroup(m,I,0),m+=I}function b(C){let B=x,I=new ge,D=new L,H=0,R=C===!0?e:t,w=C===!0?1:-1;for(let ee=1;ee<=s;ee++)f.push(0,g*w,0),p.push(0,w,0),d.push(.5,.5),x++;let O=x;for(let ee=0;ee<=s;ee++){let k=ee/s*l+o,ue=Math.cos(k),G=Math.sin(k);D.x=R*G,D.y=g*w,D.z=R*ue,f.push(D.x,D.y,D.z),p.push(0,w,0),I.x=ue*.5+.5,I.y=G*.5*w+.5,d.push(I.x,I.y),x++}for(let ee=0;ee<s;ee++){let J=B+ee,k=O+ee;C===!0?u.push(k,k+1,J):u.push(k+1,k,J),H+=3}c.addGroup(m,H,C===!0?1:2),m+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ol=class i extends Ft{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bl=class i extends Xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(T){let b=new L,C=new L,B=new L;for(let I=0;I<t.length;I+=3)d(t[I+0],b),d(t[I+1],C),d(t[I+2],B),l(b,C,B,T)}function l(T,b,C,B){let I=B+1,D=[];for(let H=0;H<=I;H++){D[H]=[];let R=T.clone().lerp(C,H/I),w=b.clone().lerp(C,H/I),O=I-H;for(let ee=0;ee<=O;ee++)ee===0&&H===I?D[H][ee]=R:D[H][ee]=R.clone().lerp(w,ee/O)}for(let H=0;H<I;H++)for(let R=0;R<2*(I-H)-1;R++){let w=Math.floor(R/2);R%2===0?(p(D[H][w+1]),p(D[H+1][w]),p(D[H][w])):(p(D[H][w+1]),p(D[H+1][w+1]),p(D[H+1][w]))}}function c(T){let b=new L;for(let C=0;C<r.length;C+=3)b.x=r[C+0],b.y=r[C+1],b.z=r[C+2],b.normalize().multiplyScalar(T),r[C+0]=b.x,r[C+1]=b.y,r[C+2]=b.z}function u(){let T=new L;for(let b=0;b<r.length;b+=3){T.x=r[b+0],T.y=r[b+1],T.z=r[b+2];let C=g(T)/2/Math.PI+.5,B=m(T)/Math.PI+.5;a.push(C,1-B)}x(),f()}function f(){for(let T=0;T<a.length;T+=6){let b=a[T+0],C=a[T+2],B=a[T+4],I=Math.max(b,C,B),D=Math.min(b,C,B);I>.9&&D<.1&&(b<.2&&(a[T+0]+=1),C<.2&&(a[T+2]+=1),B<.2&&(a[T+4]+=1))}}function p(T){r.push(T.x,T.y,T.z)}function d(T,b){let C=T*3;b.x=e[C+0],b.y=e[C+1],b.z=e[C+2]}function x(){let T=new L,b=new L,C=new L,B=new L,I=new ge,D=new ge,H=new ge;for(let R=0,w=0;R<r.length;R+=9,w+=6){T.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),C.set(r[R+6],r[R+7],r[R+8]),I.set(a[w+0],a[w+1]),D.set(a[w+2],a[w+3]),H.set(a[w+4],a[w+5]),B.copy(T).add(b).add(C).divideScalar(3);let O=g(B);_(I,w+0,T,O),_(D,w+2,b,O),_(H,w+4,C,O)}}function _(T,b,C,B){B<0&&T.x===1&&(a[b]=T.x-1),C.x===0&&C.z===0&&(a[b]=B/2/Math.PI+.5)}function g(T){return Math.atan2(T.z,-T.x)}function m(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var il=new L,sl=new L,ku=new L,rl=new os,Wa=class extends Xt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(fl*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),p={},d=[];for(let x=0;x<l;x+=3){a?(c[0]=a.getX(x),c[1]=a.getX(x+1),c[2]=a.getX(x+2)):(c[0]=x,c[1]=x+1,c[2]=x+2);let{a:_,b:g,c:m}=rl;if(_.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),rl.getNormal(ku),f[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,f[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let T=0;T<3;T++){let b=(T+1)%3,C=f[T],B=f[b],I=rl[u[T]],D=rl[u[b]],H=`${C}_${B}`,R=`${B}_${C}`;R in p&&p[R]?(ku.dot(p[R].normal)<=r&&(d.push(I.x,I.y,I.z),d.push(D.x,D.y,D.z)),p[R]=null):H in p||(p[H]={index0:c[T],index1:c[b],normal:ku.clone()})}}for(let x in p)if(p[x]){let{index0:_,index1:g}=p[x];il.fromBufferAttribute(o,_),sl.fromBufferAttribute(o,g),d.push(il.x,il.y,il.z),d.push(sl.x,sl.y,sl.z)}this.setAttribute("position",new mt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var kl=class i extends Bl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Hl=class i extends Bl{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Xa=class i extends Xt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=e,p=(t-e)/s,d=new L,x=new ge;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let m=r+g/n*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,u.push(x.x,x.y)}f+=p}for(let _=0;_<s;_++){let g=_*(n+1);for(let m=0;m<n;m++){let T=m+g,b=T,C=T+n+1,B=T+n+2,I=T+1;o.push(b,C,I),o.push(C,B,I)}}this.setIndex(o),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Fn=class i extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new L,p=new L,d=[],x=[],_=[],g=[];for(let m=0;m<=n;m++){let T=[],b=m/n,C=0;m===0&&a===0?C=.5/t:m===n&&l===Math.PI&&(C=-.5/t);for(let B=0;B<=t;B++){let I=B/t;f.x=-e*Math.cos(s+I*r)*Math.sin(a+b*o),f.y=e*Math.cos(a+b*o),f.z=e*Math.sin(s+I*r)*Math.sin(a+b*o),x.push(f.x,f.y,f.z),p.copy(f).normalize(),_.push(p.x,p.y,p.z),g.push(I+C,1-b),T.push(c++)}u.push(T)}for(let m=0;m<n;m++)for(let T=0;T<t;T++){let b=u[m][T+1],C=u[m][T],B=u[m+1][T],I=u[m+1][T+1];(m!==0||a>0)&&d.push(b,C,I),(m!==n-1||l<Math.PI)&&d.push(C,B,I)}this.setIndex(d),this.setAttribute("position",new mt(x,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var un=class i extends Xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new L,f=new L,p=new L;for(let d=0;d<=n;d++)for(let x=0;x<=s;x++){let _=x/s*r,g=d/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),o.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),p.subVectors(f,u).normalize(),l.push(p.x,p.y,p.z),c.push(x/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=s;x++){let _=(s+1)*d+x-1,g=(s+1)*(d-1)+x-1,m=(s+1)*(d-1)+x,T=(s+1)*d+x;a.push(_,g,T),a.push(g,m,T)}this.setIndex(a),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vl=class extends qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jn=class extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gm,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ni=class extends jn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function al(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ub(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var qr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yh=class extends qr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yd,endingEnd:Yd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zd:r=e,o=2*t-n;break;case Kd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zd:a=e,l=2*n-t;break;case Kd:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,x=(n-t)/(s-t),_=x*x,g=_*x,m=-p*g+2*p*_-p*x,T=(1+p)*g+(-1.5-2*p)*_+(-.5+p)*x+1,b=(-1-d)*g+(1.5+d)*_+.5*x,C=d*g-d*_;for(let B=0;B!==o;++B)r[B]=m*a[u+B]+T*a[c+B]+b*a[l+B]+C*a[f+B];return r}},Zh=class extends qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),f=1-u;for(let p=0;p!==o;++p)r[p]=a[c+p]*f+a[l+p]*u;return r}},Kh=class extends qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=al(t,this.TimeBufferType),this.values=al(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:al(e.times,Array),values:al(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Kh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case pl:t=this.InterpolantFactoryMethodDiscrete;break;case vh:t=this.InterpolantFactoryMethodLinear;break;case cu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pl;case this.InterpolantFactoryMethodLinear:return vh;case this.InterpolantFactoryMethodSmooth:return cu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Ub(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cu,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,p=f-n,d=f+n;for(let x=0;x!==n;++x){let _=t[f+x];if(_!==t[p+x]||_!==t[d+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,p=a*n;for(let d=0;d!==n;++d)t[p+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=vh;var qs=class extends vi{constructor(e,t,n){super(e,t,n)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=pl;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jh=class extends vi{};Jh.prototype.ValueTypeName="color";var Qh=class extends vi{};Qh.prototype.ValueTypeName="number";var jh=class extends qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)hs.slerpFlat(r,0,a,c-o,a,c,l);return r}},Gl=class extends vi{InterpolantFactoryMethodLinear(e){return new jh(this.times,this.values,this.getValueSize(),e)}};Gl.prototype.ValueTypeName="quaternion";Gl.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends vi{constructor(e,t,n){super(e,t,n)}};$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=pl;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var ef=class extends vi{};ef.prototype.ValueTypeName="vector";var tf=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let d=c[f],x=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null}}},Db=new tf,nf=class{constructor(e){this.manager=e!==void 0?e:Db,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};nf.DEFAULT_MATERIAL_NAME="__DEFAULT";var qa=class extends Mn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Wl=class extends qa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Hu=new Ht,Jp=new L,Qp=new L,Xl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Da,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Jp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jp),Qp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qp),t.updateMatrixWorld(),Hu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var jp=new Ht,Aa=new L,Vu=new L,sf=class extends Xl{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new Gt(2,1,1,1),new Gt(0,1,1,1),new Gt(3,1,1,1),new Gt(1,1,1,1),new Gt(3,0,1,1),new Gt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Aa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Aa),Vu.copy(n.position),Vu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Vu),n.updateMatrixWorld(),s.makeTranslation(-Aa.x,-Aa.y,-Aa.z),jp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jp)}},ql=class extends qa{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},rf=class extends Xl{constructor(){super(new Vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$l=class extends qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new rf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Yl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=em(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=em();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function em(){return(typeof performance>"u"?Date:performance).now()}var wf="\\[\\]\\.:\\/",zb=new RegExp("["+wf+"]","g"),Tf="[^"+wf+"]",Fb="[^"+wf.replace("\\.","")+"]",Ob=/((?:WC+[\/:])*)/.source.replace("WC",Tf),Bb=/(WCOD+)?/.source.replace("WCOD",Fb),kb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tf),Hb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tf),Vb=new RegExp("^"+Ob+Bb+kb+Hb+"$"),Gb=["material","materials","bones","map"],af=class{constructor(e,t,n){let s=n||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zb,"")}static parseTrackName(e){let t=Vb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=af;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MS=new Float32Array(1);var tm=new Ht,Zl=class{constructor(e,t,n=0,s=1/0){this.ray=new kr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ua,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tm),this}intersectObject(e,t=!0,n=[]){return of(e,this,n,t),n.sort(nm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)of(e[s],this,n,t);return n.sort(nm),n}};function nm(i,e){return i.distance-e.distance}function of(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)of(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lf);var $a=new L;function ai(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;$a.copy(e),$a[n]=0,$a.normalize();let c=.5*a/(a+o),u=1-$a.angleTo(i)/l;return Math.sign($a[t])===1?u*c:o/(a+o)+c+c*(1-u)}var tc=class extends Vt{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new L,l=new L,c=new L(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,d=u.length/6,x=new L,_=.5/s;for(let g=0,m=0;g<u.length;g+=3,m+=2)switch(o.fromArray(u,g),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),u[g+0]=c.x*Math.sign(o.x)+l.x*r,u[g+1]=c.y*Math.sign(o.y)+l.y*r,u[g+2]=c.z*Math.sign(o.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/d)){case 0:x.set(1,0,0),p[m+0]=ai(x,l,"z","y",r,n),p[m+1]=1-ai(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),p[m+0]=1-ai(x,l,"z","y",r,n),p[m+1]=1-ai(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),p[m+0]=1-ai(x,l,"x","z",r,e),p[m+1]=ai(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),p[m+0]=1-ai(x,l,"x","z",r,e),p[m+1]=1-ai(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),p[m+0]=1-ai(x,l,"x","y",r,e),p[m+1]=1-ai(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),p[m+0]=ai(x,l,"x","y",r,e),p[m+1]=1-ai(x,l,"y","x",r,t);break}}};var nc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var ei=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Xb=new Vr(-1,1,1,-1,0,1),Af=class extends Xt{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}},qb=new Af,ps=class{constructor(e){this._mesh=new Ge(qb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Xb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ic=class extends ei{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ds.clone(e.uniforms),this.material=new qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ps(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ya=class extends ei{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},sc=class extends ei{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var rc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ge);this._width=n.width,this._height=n.height,t=new zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ic(nc),this.copyPass.material.blending=Ci,this.clock=new Yl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ya!==void 0&&(a instanceof Ya?n=!0:a instanceof sc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ac=class extends ei{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new $e}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Am={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $e(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Yr=class i extends ei{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ge(e.x,e.y):new ge(256,256),this.clearColor=new $e(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new zn(r,a,{type:yi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let p=new zn(r,a,{type:yi});p.texture.name="UnrealBloomPass.h"+f,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let d=new zn(r,a,{type:yi});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Am;this.highPassUniforms=ds.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ge(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=nc;this.copyUniforms=ds.clone(u.uniforms),this.blendMaterial=new qt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Wt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new $e,this.oldClearAlpha=1,this.basic=new yt,this.fsQuad=new ps(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ge(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new qt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ge(.5,.5)},direction:{value:new ge(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Yr.BlurDirectionX=new ge(1,0);Yr.BlurDirectionY=new ge(0,1);var Rm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var oc=class extends ei{constructor(){super();let e=Rm;this.uniforms=ds.clone(e.uniforms),this.material=new Vl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ps(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},St.getTransfer(this._outputColorSpace)===Bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===uf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ff?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===df?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===mf&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Pm(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Xt,c=0;for(let u=0;u<i.length;++u){let f=i[u],p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,f=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let x=0;x<d.count;++x)f.push(d.getX(x)+u);u+=i[p].attributes.position.count}l.setIndex(f)}for(let u in r){let f=Cm(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<f;++p){let d=[];for(let _=0;_<a[u].length;++_)d.push(a[u][_][p]);let x=Cm(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function Cm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new bn(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let p=0,d=u.count;p<d;p++)for(let x=0;x<t;x++){let _=u.getComponent(p,x);o.setComponent(p+f,x,_)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function Im(i){let e=`die Frage ist nach ${Math.round(60)} s abgelaufen`;return i==="slack"||i==="dm"||i==="wa"?`Nicht gesendet \u2014 ${e}.`:i==="karussell"||i==="teil"?`Nicht eingeplant \u2014 ${e}.`:i==="speicher"?`Nichts gel\xF6scht \u2014 ${e}.`:`Nichts passiert \u2014 ${e}.`}function Lm(i){return i==="slack"||i==="dm"||i==="wa"?"Abgebrochen \u2014 nichts gesendet.":i==="karussell"||i==="teil"?"Abgebrochen \u2014 nichts eingeplant.":i==="speicher"?"Abgebrochen \u2014 nichts gel\xF6scht.":"Abgebrochen \u2014 nichts passiert."}function lc(i){let e=i&&i.detail||{};return i.typ==="speicher"?"wartung":i.typ==="wa"||i.typ==="slack"||i.typ==="dm"?String(e.entwurf||"").trim()&&!i.blockiert&&!i.vertroestet&&!(i.typ==="slack"&&e.modus==="braucht_dich")?"bereit":"dich":"entscheidung"}function Nm(i){let e=Array.isArray(i&&i.aktionen)?i.aktionen:[];return i?lc(i)==="dich"&&!i.auto?{knopf:"Erledige ich selbst",fertig:"Abgelegt \u2713"}:i.typ==="speicher"?e.includes("approve")?{knopf:"Nicht l\xF6schen",fertig:"Bleibt \u2713"}:{knopf:"Ablegen",fertig:"Abgelegt \u2713"}:i.typ==="wa"&&i.auto?{knopf:"Stopp",fertig:"Gestoppt \u2713"}:i.typ==="slack"&&i.auto?{knopf:"Zur\xFCckhalten",fertig:"Zur\xFCckgehalten \u2713"}:{knopf:"Ablehnen",fertig:"Abgelehnt \u2713"}:{knopf:"Ablehnen",fertig:"Abgelehnt \u2713"}}function Um(i={}){let e=Array.isArray(i.entscheidungen)?i.entscheidungen:[],t=[],n=[],s=[],r=[];for(let a of e){let o=lc(a);(o==="bereit"?t:o==="dich"?n:o==="wartung"?r:s).push(a)}return{bereit:t,dich:n,gefaltet:{},weitere:s,wartung:r,anhang:{},menschen:[],menschenAlt:[],fuerDich:[],fuerDichAlt:[],vonFriday:[],zahlen:{bereit:t.length,entscheidung:n.length+s.length,wartung:r.length,aufgaben:0,menschen:0}}}function Dm(){return Promise.resolve(!1)}function zm(){}function Fm(){return!1}function Om(){}function Bm(){}function km(){return{musik:!1,stimmen:!1,alles:!1}}function Hm(){}var l1=(()=>{try{let i=navigator.userAgent||"";return/iPad|iPhone|iPod/.test(i)||/(Macintosh)/.test(i)&&navigator.maxTouchPoints>1||/Android|Mobile/i.test(i)}catch{return!1}})(),Zr=null;var Zs=null,Za=null,cc=null;function Ka(){try{let i=window.AudioContext||window.webkitAudioContext;return i?(Zr=Zr||new i,Zr):null}catch{return null}}function $b(i){if(cc)return cc;let e=Math.max(0,Math.min(1,.45)),t=i.createBiquadFilter();t.type="highpass",t.frequency.value=85;let n=i.createGain();n.gain.value=.82;let s=i.createGain();s.gain.value=.3+.45*e;let r=i.createGain();r.gain.value=1;let a=[{d:.014,f:.9,depth:.004+.005*e},{d:.02,f:1.3,depth:.003+.004*e},{d:.027,f:.55,depth:.004+.006*e}];for(let u of a){let f=i.createDelay(.1);f.delayTime.value=u.d;let p=i.createOscillator();p.type="sine",p.frequency.value=u.f;let d=i.createGain();d.gain.value=u.depth,p.connect(d).connect(f.delayTime),p.start(),t.connect(f),f.connect(s)}let o=i.createDelay(.05);o.delayTime.value=.011;let l=i.createGain();l.gain.value=.12+.16*e,o.connect(l),l.connect(o),t.connect(o),o.connect(s);let c=i.createBiquadFilter();c.type="peaking",c.frequency.value=3300,c.Q.value=1.2,c.gain.value=3+3*e,t.connect(n),s.connect(c),c.connect(r),n.connect(r),r.connect(i.destination);try{Zs=i.createAnalyser(),Zs.fftSize=1024,Zs.smoothingTimeConstant=.86,r.connect(Zs),Za=new Uint8Array(Zs.frequencyBinCount)}catch{}return cc=t,cc}function Vm(i){try{let e=i&&i.context?i.context:Ka();return e?(i.connect($b(e)),!0):!1}catch{try{i.connect(i.context.destination)}catch{}return!1}}function Gm(){if(!Zs||!Za)return 0;try{Zs.getByteFrequencyData(Za);let i=Math.min(Za.length,96),e=0;for(let n=2;n<i;n++)e+=Za[n];let t=e/(i-2)/255;return Math.min(1,t*2)}catch{return 0}}function Wm(){try{Zr&&Zr.state==="suspended"&&Zr.resume()}catch{}}var Xm="mindspace-faehrt";var Mi=[{id:"cs",kurz:"SUCCESS",name:"CUSTOMER SUCCESS",titel:"Customer Success",bot:"ECHO",rolle:"liest und beantwortet WhatsApp, Slack, Mail und DMs",quellen:["whatsapp","slack","mail","dm","notifications","notification"],hue:193},{id:"mkt",kurz:"MARKETING",name:"MARKETING",titel:"Marketing",bot:"NOVA",rolle:"Kampagnen und Anzeigen",quellen:["ads"],hue:243},{id:"ops",kurz:"OPS",name:"OPERATIONS",titel:"Operations",bot:"ATLAS",rolle:"Aufgaben, Zusagen und Freigaben",quellen:["tasks","task","report","commitments","agency"],hue:38},{id:"tech",kurz:"TECH",name:"TECH",titel:"Tech",bot:"BOLT",rolle:"Missionen, Nacht-Coder, Dienste und Alarme",quellen:["mission","missions","nexus","system","alarms"],hue:268},{id:"content",kurz:"CONTENT",name:"CONTENT",titel:"Content",bot:"PIXEL",rolle:"Reels, Karussells und Beitr\xE4ge",quellen:["content"],hue:325},{id:"sales",kurz:"SALES",name:"SALES",titel:"Sales",bot:"VEGA",rolle:"CRM, Leads und Kunden",quellen:["crm"],hue:152},{id:"social",kurz:"SOCIAL",name:"SOCIAL MEDIA",titel:"Social Media",bot:"LUMA",rolle:"Feed, Reichweite und Community",quellen:["instagram","facebook","social"],hue:16},{id:"exec",kurz:"EXEC",name:"EXECUTIVE OFFICE",titel:"Executive Office",bot:"IRIS",rolle:"deine Gespr\xE4che mit F.R.I.D.A.Y., Kalender und Calls",quellen:["chat","calendar","calls","weather"],hue:176}],Zb=new Map(Mi.flatMap(i=>i.quellen.map(e=>[e,i.id]))),xs=new Map(Mi.map(i=>[i.id,i])),$m=30,Kb=3;function Qa(i){let e=String(i||"").toLowerCase().trim();return Zb.get(e)||"tech"}var Ym=new Set(["needs_me","problem","running"]);function Zm(i,e){let t=new Map(Mi.map(o=>[o.id,{id:o.id,gesamt:0,laeuft:0,brauchtMich:0,erledigt:0,problem:0,abgebrochen:0,gesehen:0,offen:{laeuft:0,braucht:0,problem:0},quelle:"",ausfall:0,quellenN:0,letzte:[],fokus:null}])),n=Array.isArray(i)?i.filter(o=>o&&typeof o=="object"):[],s=new Map;for(let o of n){if(!o.correlationId)continue;let l=String(o.source||"")+"|"+o.correlationId,c=s.get(l),u=Number(o.occurredAt)||0;(!c||u>(Number(c.occurredAt)||0)||u===(Number(c.occurredAt)||0)&&Ym.has(o.statusGroup)&&!Ym.has(c.statusGroup))&&s.set(l,o)}let r=new Set;for(let o of n){if(!(!o.correlationId||s.get(String(o.source||"")+"|"+o.correlationId)===o))continue;r.add(o);let c=t.get(Qa(o.source)),u=Math.max(1,Math.floor(Number(o.count))||1);o.statusGroup==="running"?c.offen.laeuft+=u:o.statusGroup==="needs_me"?c.offen.braucht+=u:o.statusGroup==="problem"&&(c.offen.problem+=u)}let a=e||{};for(let o of Array.isArray(a.quellen)?a.quellen:[]){if(!o||!o.id)continue;let l=t.get(Qa(o.id));l.quellenN+=1,o.status==="unavailable"?l.ausfall+=1:o.status==="external"&&l.quelle!=="ausfall"&&(l.quelle="extern")}for(let o of t.values())o.ausfall&&o.ausfall>=o.quellenN&&(o.quelle="ausfall");for(let o of n){let l=t.get(Qa(o.source)),c=Math.max(1,Math.floor(Number(o.count))||1);l.gesamt+=c;let u=String(o.statusGroup||"");u==="running"?l.laeuft+=c:u==="needs_me"?l.brauchtMich+=c:u==="done"?l.erledigt+=c:u==="problem"?l.problem+=c:u==="cancelled"?l.abgebrochen+=c:l.gesehen+=c,l.letzte.push(o)}for(let o of t.values()){o.letzte.sort((f,p)=>(Number(p.occurredAt)||0)-(Number(f.occurredAt)||0));let l=f=>o.letzte.filter(p=>p.statusGroup===f&&r.has(p)),c=l("needs_me");o.fokus=(c.length?c[c.length-1]:null)||l("problem")[0]||l("running")[0]||o.letzte[0]||null,o.letzte=o.letzte.slice(0,3);let u=o.offen;o.stimmung=u.problem?"problem":u.braucht?"braucht":u.laeuft?"arbeitet":o.gesamt?"wach":o.quelle||"ruht",o.agenten=Math.max(1,Math.min(Kb,u.laeuft))}return t}var Km={wa:"cs",slack:"cs",dm:"cs",karussell:"content",speicher:"tech",window:"tech",auftrag:"tech"},Pf=()=>({bereit:0,entscheiden:0,wartung:0,aufgaben:0,titel:"",karten:[]});function Jb(i,e){let t=e||{},n=i&&typeof i=="object"?i:null,s=new Map(Mi.map(l=>[l.id,Pf()])),r=Pf(),a={laedt:!1,lesbar:!1,blind:"",unvollstaendig:!1,aufgabenFehlen:!1,aufgabenBlind:!1,je:s,summe:r};if(!n)return a.laedt=!!t.laedt&&!t.fehler,a.blind=a.laedt?"":"liste",a;a.lesbar=Array.isArray(n.entscheidungen),a.lesbar||(a.blind="freigaben");let o=Array.isArray(n.ausgefallen)?n.ausgefallen.filter(l=>!/^freigaben(:|$)/.test(String(l))):[];if(a.aufgabenFehlen=!!t.teil||n.teil==="entscheidungen",a.aufgabenBlind=a.aufgabenFehlen&&!!t.aufgabenBlind,a.unvollstaendig=o.length>0||a.aufgabenFehlen,a.lesbar){for(let l of n.entscheidungen){if(!l||typeof l!="object")continue;let c=s.get(Km[l.typ]||"ops"),u=lc(l),f=u==="bereit"?"bereit":u==="wartung"?"wartung":"entscheiden";c[f]+=1,r[f]+=1}try{let l=Um({entscheidungen:n.entscheidungen,aufgaben:[]});for(let c of[...l.bereit,...l.dich,...l.weitere]){let u=s.get(Km[c.typ]||"ops");u&&!u.titel&&(u.titel=String(c.titel||"").trim());let f=Array.isArray(c.aktionen)?c.aktionen:[];if(u&&c.id!=null&&c.token&&(f.includes("approve")||f.includes("reject"))){let p=Nm(c);u.karten.push({id:String(c.id),titel:String(c.titel||"").trim(),approve:f.includes("approve"),reject:f.includes("reject"),knopf:String(c.knopf||"Freigeben"),nein:p.knopf,neinFertig:p.fertig})}}}catch{}}if(!a.aufgabenFehlen&&Array.isArray(n.aufgaben))for(let l of n.aufgaben){let c=s.get(l&&(l.art==="mission"||/^mission:/.test(String(l.id||"")))?"tech":"ops");c.aufgaben+=1,r.aufgaben+=1}return a}function Qb(i,e){if(!(i instanceof Map)||!e)return i;i.liste={laedt:!!e.laedt,lesbar:!!e.lesbar,blind:e.blind||"",unvollstaendig:!!e.unvollstaendig,aufgabenFehlen:!!e.aufgabenFehlen,aufgabenBlind:!!e.aufgabenBlind};let t=e.je instanceof Map?e.je:new Map;for(let n of i.values()){n.offen.mitListe=!!e.lesbar;let s=t.get(n.id)||Pf(),r=s.bereit+s.entscheiden,a=r+s.wartung+s.aufgaben,o=n.offen.braucht;n.offen.rest=Math.max(0,o-r-s.aufgaben),a&&(n.liste={...s},n.offen.braucht=Math.max(o,r),n.stimmung!=="problem"&&n.offen.braucht?n.stimmung="braucht":n.stimmung==="ruht"&&(n.stimmung="wach"))}return i}var Qr=i=>i instanceof Map&&i.liste?i.liste:null,_c=i=>!!(i&&(i.laedt||i.blind||i.unvollstaendig));function jb(i){return i?i.laedt?" \xB7 Arbeitsliste wird gelesen":i.blind==="liste"?" \xB7 Arbeitsliste nicht lesbar":i.blind==="freigaben"?" \xB7 Freigaben nicht lesbar":i.aufgabenBlind?" \xB7 Aufgaben nicht lesbar":i.aufgabenFehlen?" \xB7 Aufgaben werden gelesen":i.unvollstaendig?" \xB7 Arbeitsliste unvollst\xE4ndig":"":""}var fg=(i,e)=>i===1?e?"im Verlauf ist noch eine weitere Sache offen":"im Verlauf ist eine Sache offen":e?`im Verlauf sind noch ${Sn(i)} weitere Sachen offen`:`im Verlauf sind ${Sn(i)} Sachen offen`;function eM(i){return i?i.laedt?" Deine Arbeitsliste lese ich gerade noch.":i.blind==="liste"?" Deine Arbeitsliste kann ich gerade nicht lesen.":i.blind==="freigaben"?" Deine Freigaben kann ich gerade nicht lesen.":i.aufgabenBlind?" Deine Aufgaben kann ich gerade nicht lesen.":i.aufgabenFehlen?" Deine Aufgaben lese ich gerade noch.":i.unvollstaendig?" Deine Arbeitsliste ist gerade nicht vollst\xE4ndig.":"":""}function tM(i){let e=i&&typeof i=="object"?i:{},t=e.filters||{},n=e.window?"im gew\xE4hlten Fenster":t.time==="7d"?"in den letzten 7 Tagen":t.time==="since"?"seit deinem letzten Besuch":"heute",s=[],r=(a,o)=>{let l=(Array.isArray(a)?a:[]).find(c=>c&&c.key===o);return l?l.label:o};return t.status&&t.status!=="all"&&s.push("Status: "+r(e.statusOptions,t.status)),t.source&&t.source!=="all"&&s.push("Quelle: "+r(e.sourceOptions,t.source)),{wort:n,filter:s.join(" \xB7 ")}}var _s={wort:"heute",filter:""};function Lf(i){let e={arbeiten:0,brauchen:0,probleme:0,gesamt:0,aus:0,bereit:0,entscheiden:0,rest:0,aufgaben:0,wartung:0,mitListe:!1},t=Qr(i);e.mitListe=!!(t&&t.lesbar);for(let n of i instanceof Map?i.values():[]){n.offen.laeuft&&(e.arbeiten+=1),e.brauchen+=n.offen.braucht,e.probleme+=n.offen.problem,e.gesamt+=n.gesamt,e.aus+=n.ausfall||0;let s=n.liste;s&&(e.aufgaben+=s.aufgaben,e.wartung+=s.wartung,e.bereit+=s.bereit,e.entscheiden+=s.entscheiden),e.rest+=n.offen.rest==null?n.offen.braucht:n.offen.rest}return e}function dc(i,e){let t=e||_s,n=Lf(i),{arbeiten:s,brauchen:r,probleme:a,gesamt:o,aus:l,aufgaben:c,wartung:u}=n,f=Qr(i),p=_c(f),d=(l?` \xB7 ${l} ${l===1?"Quelle":"Quellen"} nicht verf\xFCgbar`:"")+jb(f),x=l||p,_=l||f&&(f.blind||f.aufgabenBlind||f.unvollstaendig&&!f.aufgabenFehlen)?"problem":"ruhe";if(!o&&!r&&!c&&!u)return{text:(t.filter?`Im Filter (${t.filter}) ${t.wort} keine Vorg\xE4nge`:x?`${t.wort.charAt(0).toUpperCase()+t.wort.slice(1)} keine Vorg\xE4nge sichtbar`:`Alle Agenten in Bereitschaft \xB7 ${t.wort} noch keine Vorg\xE4nge`)+d,ton:x?_:"ruhe"};let g=[];return s&&g.push(s===1?"1 Abteilung arbeitet":`${s} Abteilungen arbeiten`),n.mitListe?(n.bereit&&g.push(`${n.bereit} bereit zum Senden`),n.entscheiden&&g.push(`${n.entscheiden} ${n.entscheiden===1?"braucht":"brauchen"} dich`),n.rest&&g.push(`${n.rest} im Verlauf offen`)):r&&g.push(`${r} ${r===1?"wartet":"warten"} auf dich`),a&&g.push(`${a} ${a===1?"Problem":"Probleme"}`),c&&g.push(`${c} ${c===1?"Aufgabe":"Aufgaben"}`),u&&g.push(`${u} zur Wartung`),g.length||g.push(`${p?"nichts Offenes sichtbar":"nichts offen"} \xB7 ${o} ${o===1?"Vorgang":"Vorg\xE4nge"} ${t.wort}`),{text:g.join(" \xB7 ")+d,ton:a?"problem":r?"braucht":s?"arbeitet":"ruhe"}}function Jr(i,e){if(!i)return"";let t=nM(i,e);return i.ausfall&&i.stimmung!=="ausfall"?`${t} \xB7 ${i.ausfall===1?"eine Quelle":i.ausfall+" Quellen"} nicht verf\xFCgbar`:t}function nM(i,e){let t=e||_s,n=i.offen,s=[];n.problem&&s.push(`${n.problem} ${n.problem===1?"Problem":"Probleme"}`);let r=i.liste;return n.mitListe?(r&&r.bereit&&s.push(`${r.bereit} bereit zum Senden`),r&&r.entscheiden&&s.push(`${r.entscheiden} ${r.entscheiden===1?"braucht":"brauchen"} dich`),n.rest&&s.push(`${n.rest} im Verlauf offen`)):n.braucht&&s.push(`wartet auf dich${n.braucht>1?` (${n.braucht})`:""}`),n.laeuft&&s.push(`${i.stimmung==="arbeitet"?"arbeitet \xB7 ":""}${n.laeuft} ${n.laeuft===1?"l\xE4uft":"laufen"}`),r&&r.aufgaben&&s.push(`${r.aufgaben} ${r.aufgaben===1?"Aufgabe":"Aufgaben"} offen`),r&&r.wartung&&s.push(`${r.wartung} zur Wartung`),s.length?(i.stimmung==="ausfall"?s.push("Quelle nicht verf\xFCgbar"):i.stimmung==="extern"&&s.push("extern angebunden"),s.join(" \xB7 ")):i.stimmung==="wach"?i.erledigt?`${i.erledigt} erledigt ${t.wort}`:i.abgebrochen&&!i.gesehen?`${i.abgebrochen} abgebrochen ${t.wort}`:`${i.gesamt} gesehen ${t.wort}`:i.stimmung==="extern"?"extern angebunden \xB7 kein Verlauf":i.stimmung==="ausfall"?"Quelle gerade nicht verf\xFCgbar":t.filter?"im Filter nichts":"Bereitschaft"}function iM(i){let e=[];for(let t of Mi){let n=i instanceof Map?i.get(t.id):null;if(!n||n.stimmung==="extern"||n.stimmung==="ausfall")continue;let s=n.stimmung==="problem"?"problem":n.stimmung==="braucht"?"wartet":n.stimmung==="arbeitet"?"arbeitet":n.stimmung==="wach"?"wach":"bereit";e.push({abteilung:t.id,slot:0,rolle:s});for(let r=1;r<n.agenten;r++)e.push({abteilung:t.id,slot:r,rolle:"arbeitet"})}return e}function sM(i,e,t){let n=(Array.isArray(i)?i:[]).filter(a=>a&&typeof a=="object"&&Number.isFinite(Number(a.occurredAt))),s=n.reduce((a,o)=>Math.max(a,Number(o.occurredAt)),-1/0);if(e.hoch==null)return e.hoch=Number.isFinite(s)?s:Number.isFinite(Number(t))?Number(t):-1/0,[];let r=n.filter(a=>Number(a.occurredAt)>e.hoch&&a.statusGroup!=="needs_me").map(a=>({abteilung:Qa(a.source),ton:a.statusGroup||"observed",id:a.id||""}));return s>e.hoch&&(e.hoch=s),r.slice(0,12)}var rM=24,dg={running:"L\xC4UFT",needs_me:"WARTET AUF DICH",done:"ERLEDIGT",problem:"PROBLEM",cancelled:"ABGEBROCHEN",observed:"GESEHEN"},pg={running:"run",needs_me:"me",done:"ok",problem:"bad",cancelled:"cx",observed:"obs"};function aM(i,e){let t=Math.max(1,Math.floor(Number(e)||10));return(Array.isArray(i)?i:[]).filter(n=>n&&typeof n=="object").slice().sort((n,s)=>(Number(s.occurredAt)||0)-(Number(n.occurredAt)||0)).slice(0,t).map(n=>{let s=xs.get(Qa(n.source)),r=String(n.statusGroup||"observed"),a=r==="needs_me";return{id:n.id||"",abteilung:s.id,kurz:s.kurz,text:String(n.summary||n.title||"Vorgang"),zeit:Number(n.occurredAt)||0,ton:r,count:Math.max(1,Math.floor(Number(n.count))||1),von:a?"F.R.I.D.A.Y.":s.name,an:a?"DU":"F.R.I.D.A.Y.",chip:dg[r]||"GESEHEN"}})}var Jm=["cs","mkt","ops","content","exec","social","sales","tech"];function Qm(i,e){let t=e||_s,n={braucht:0,problem:1,arbeitet:2,wach:3},s=dc(i,t),r=[{id:"kern",titel:"F.R.I.D.A.Y.",rolle:"Der Kern. Hier laufen alle Agenten zusammen \u2014 jede Abteilung meldet ihre Arbeit \xFCber ihre Leitung hierher.",status:s.text,ton:s.ton,zeilen:[]}],a=Mi.map(f=>({a:f,s:i instanceof Map?i.get(f.id):null})).filter(f=>f.s),o=f=>f.s.gesamt>0||!!f.s.liste,l=a.filter(o).sort((f,p)=>(n[f.s.stimmung]??9)-(n[p.s.stimmung]??9)||p.s.gesamt-f.s.gesamt),c=a.filter(f=>!o(f)).sort((f,p)=>Jm.indexOf(f.a.id)-Jm.indexOf(p.a.id));for(let{a:f,s:p}of[...l,...c])r.push({id:f.id,titel:f.name,rolle:f.rolle,status:Jr(p,t),ton:p.stimmung,zeilen:p.letzte.map(d=>({zeit:Number(d.occurredAt)||0,text:String(d.summary||d.title||"Vorgang"),ton:String(d.statusGroup||"observed"),chip:dg[d.statusGroup]||"GESEHEN"}))});if(a.length)return r;let u=s.text.includes("sichtbar")||_c(Qr(i));return!l.length&&u&&!t.filter?r.push({id:"ruhe",titel:"NICHTS SICHTBAR",rolle:"Gerade sehe ich keine Vorg\xE4nge \u2014 ein Teil ist noch nicht gelesen oder nicht erreichbar.",status:s.text,ton:s.ton,zeilen:[]}):l.length||r.push({id:"ruhe",titel:"BEREITSCHAFT",rolle:t.filter?`Im Filter (${t.filter}) gibt es ${t.wort} keine Vorg\xE4nge.`:`${t.wort.charAt(0).toUpperCase()+t.wort.slice(1)} gab es noch keine Vorg\xE4nge. Die Abteilungen sind besetzt und warten auf Arbeit.`,status:s.text,ton:"ruhe",zeilen:[]}),r}var oM=i=>i&&i.liste?i.liste.bereit+i.liste.entscheiden+i.liste.wartung+i.liste.aufgaben:0,rt=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),pc=i=>{if(!i)return"";try{return new Intl.DateTimeFormat("de-AT",{hour:"2-digit",minute:"2-digit",hour12:!1}).format(new Date(i))}catch{return""}};function lM(i,e,t,n){let s=n||{},r=s.rahmen||_s,a=dc(i,r),o=Mi.map(_=>{let g=i instanceof Map?i.get(_.id):null;if(!g)return"";let m=t===_.id;return`<button type="button" class="abu-k-pod st-${rt(g.stimmung)}${m?" is-sel":""}" data-buero-abteilung="${rt(_.id)}" aria-pressed="${m?"true":"false"}" style="--abu-h:${_.hue}" title="${rt(_.name+" \xB7 "+Jr(g,r))}"><i aria-hidden="true"></i><b>${rt(_.kurz)}</b><em>${g.gesamt||(g.stimmung==="extern"?"EXT":g.stimmung==="ausfall"?"AUS":oM(g)||"\u2013")}</em></button>`}).join(""),l=(Array.isArray(e)?e:[]).filter(_=>!t||_.abteilung===t),c=l.slice(0,rM),u=c.map(_=>{let g=xs.get(_.abteilung)||xs.get("tech");return`<li><button type="button" class="abu-k-msg t-${pg[_.ton]||"obs"}" data-buero-event="${rt(_.id)}" data-buero-leitung="${rt(_.abteilung)}" style="--abu-h:${g.hue}"><span class="abu-k-route"><time>${rt(pc(_.zeit))}</time><b class="von">${rt(_.von)}</b><i aria-hidden="true"></i><b class="an">${rt(_.an)}</b></span><span class="abu-k-text">${rt(_.text)}${_.count>1?` <small>\xD7${_.count}</small>`:""}</span><em class="abu-k-chip">${rt(_.chip)}</em></button></li>`}).join(""),f=t?xs.get(t):null,p=f&&i instanceof Map?i.get(t):null,d=f?`<div class="abu-k-fokus st-${rt(p?p.stimmung:"ruht")}" style="--abu-h:${f.hue}"><b>${rt(f.name)}</b><p>${rt(f.rolle)}</p><span>${rt(Jr(p,r))}</span>`+(p&&p.fokus&&p.fokus.id?`<button type="button" class="abu-k-cta" data-buero-event="${rt(p.fokus.id)}">Im Verlauf zeigen \u203A</button>`:"")+(s.sprechen?`<button type="button" class="abu-k-cta abu-k-sprich" data-buero-erzaehl="${rt(f.id)}">\u25C9 Erz\xE4hl mir davon</button>`:"")+`<button type="button" class="abu-k-alle" data-buero-abteilung="${rt(f.id)}">Alle Abteilungen</button></div>`:"",x=pc(s.stand);return`<header class="abu-k-kopf"><span class="abu-k-stand"><i aria-hidden="true"></i>${x?"STAND "+rt(x):"STAND"}</span><b>AGENTEN \xB7 KOMMUNIKATION</b><small class="t-${rt(a.ton)}">${rt(a.text)}</small>`+(r.filter?`<small class="abu-k-filter">gefiltert \xB7 ${rt(r.filter)}</small>`:"")+(s.unvollstaendig?'<small class="abu-k-filter t-problem">unvollst\xE4ndig \xB7 weitere Seiten nicht geladen</small>':"")+`</header><div class="abu-k-raster" role="group" aria-label="Abteilungen">${o}</div>`+d+`<h4 class="abu-k-titel"><span>FUNKKANAL</span><small>${f?rt(f.kurz)+" \xB7 ":""}${c.length<l.length?`${c.length} von ${l.length}`:l.length} \xDCbertragung${l.length===1?"":"en"}</small></h4>`+(u?`<ol class="abu-k-strom" aria-label="\xDCbertragungen">${u}</ol>`:`<p class="abu-k-leer">Kanal ruhig \u2014 ${rt(r.wort)}${f?" von dieser Abteilung":""} noch keine \xDCbertragung.</p>`)}var jm=["keine","eine","zwei","drei","vier","f\xFCnf","sechs","sieben","acht","neun","zehn","elf","zw\xF6lf"],Sn=i=>i>=0&&i<jm.length?jm[i]:String(i),bi=i=>i&&i.charAt(0).toUpperCase()+i.slice(1),mg=i=>i.length<2?i.join(""):i.slice(0,-1).join(", ")+" und "+i[i.length-1],eg=i=>{let e=String(i||"").replace(/\s+/g," ").trim();return e.length>140&&(e=e.slice(0,140).replace(/\s+\S*$/,"")+" \u2026"),/[.!?…]$/.test(e)?e:e+"."},cM={cs:"Hier liest und beantwortet ECHO mit seinem Team WhatsApp, Slack, Mails und Direktnachrichten.",mkt:"Hier plant NOVA Kampagnen und beh\xE4lt die Anzeigen im Blick.",ops:"Hier h\xE4lt ATLAS deine Aufgaben, Zusagen und Freigaben zusammen.",tech:"Hier laufen bei BOLT Missionen, der Nacht-Coder, die Dienste und die Alarme.",content:"Hier entstehen bei PIXEL Reels, Karussells und Beitr\xE4ge.",sales:"Hier pflegt VEGA Kontakte, Leads und Kunden im CRM.",social:"Hier k\xFCmmert sich LUMA um Feed, Reichweite und Community. Eine eigene Quelle ist hier noch nicht angebunden.",exec:"Hier im Chefb\xFCro sitzt IRIS bei unseren Gespr\xE4chen, deinem Kalender und deinen Calls."},gg="Willkommen im Mindspace. In der Mitte bin ich, mein Kern. Um mich herum arbeiten acht Abteilungen wie in einer Firma: Customer Success, Marketing, Operations, Tech, Content, Sales, Social Media und das Executive Office, jede mit eigenem Agenten. Leuchtet eine Leitung, meldet mir die Abteilung gerade etwas. Eine goldene Lichts\xE4ule hei\xDFt: Da wartet etwas auf dich. Rot hei\xDFt: Da hakt es.";function uM(i,e,t){let n=e||_s,s=!!(t&&t.unvollstaendig),r=Lf(i),{arbeiten:a,brauchen:o,probleme:l,gesamt:c,aus:u,aufgaben:f,wartung:p}=r,d=Qr(i),x=_c(d),_=u?u===1?" Eine Quelle ist gerade nicht erreichbar, das Bild ist also nicht vollst\xE4ndig.":` ${bi(Sn(u))} Quellen sind gerade nicht erreichbar, das Bild ist also nicht vollst\xE4ndig.`:"",g=s?" Es ist noch nicht alles geladen.":"",m=eM(d),T=_+g+m;if(!c&&!o&&!f&&!p)return u||s||x?`${n.filter?"Im gew\xE4hlten Filter sehe ich":bi(n.wort)+" sehe ich"} ${n.filter?n.wort+" ":""}keine Vorg\xE4nge.${T}`.replace(/  +/g," "):n.filter?`Im gew\xE4hlten Filter gibt es ${n.wort} keine Vorg\xE4nge.`:`${bi(n.wort)} gab es noch keine Vorg\xE4nge. Alle Abteilungen sind in Bereitschaft.`;let b=[];a&&b.push(a===1?"eine Abteilung arbeitet":`${Sn(a)} Abteilungen arbeiten`),r.mitListe?(r.bereit&&b.push(r.bereit===1?"eine Antwort ist fertig formuliert und wartet auf dein Okay":`${Sn(r.bereit)} Antworten sind fertig formuliert und warten auf dein Okay`),r.entscheiden&&b.push(r.entscheiden===1?"eine Sache braucht deine Entscheidung":`${Sn(r.entscheiden)} Dinge brauchen deine Entscheidung`),r.rest&&b.push(fg(r.rest,!!(r.bereit||r.entscheiden)))):o&&b.push(o===1?"eine Sache wartet auf dich":`${Sn(o)} Dinge warten auf dich`),l&&b.push(l===1?"bei einer Sache hakt es":`bei ${Sn(l)} Sachen hakt es`),f&&b.push(f===1?"in deiner Arbeitsliste steht eine offene Aufgabe":`in deiner Arbeitsliste stehen ${Sn(f)} offene Aufgaben`),p&&b.push(p===1?"bei einer Sache steht Wartung an":`bei ${Sn(p)} Sachen steht Wartung an`);let C=n.filter?"Im gew\xE4hlten Filter gilt: ":"Stand jetzt: ",B=b.length?`${C}${mg(b)}.`:x?`${n.filter?"Im gew\xE4hlten Filter sehe ich":"Gerade sehe ich"} nichts Offenes.`:`${n.filter?"Im gew\xE4hlten Filter ist":"Gerade ist"} nichts offen.`,I=s||u||x?"mindestens":"insgesamt",D=c?` ${bi(n.wort)} ${c===1?`war es ${I==="mindestens"?"mindestens ":""}ein Vorgang`:`waren es ${I} ${c} Vorg\xE4nge`}.`:"";return`${B}${D}${T}`}function xg(i,e,t,n){let s=xs.get(i),r=e instanceof Map?e.get(i):null,a=!!(n&&n.unvollstaendig);if(!s||!r)return"";let o=t||_s,l=r.offen,c=[],u=r.liste,f=a||_c(Qr(e));if(l.mitListe){let m=!!(u&&(u.bereit||u.entscheiden));u&&u.bereit&&c.push(u.bereit===1?"eine Antwort ist fertig formuliert und wartet auf dein Okay":`${Sn(u.bereit)} Antworten sind fertig formuliert und warten auf dein Okay`),u&&u.entscheiden&&c.push(u.entscheiden===1?"eine Sache braucht deine Entscheidung":`${Sn(u.entscheiden)} Dinge brauchen deine Entscheidung`),l.rest&&c.push(fg(l.rest,m))}else l.braucht&&c.push(l.braucht===1?"eine Sache wartet auf dich":`${Sn(l.braucht)} Dinge warten auf dich`);l.problem&&c.push(l.problem===1?"es gibt ein Problem":`es gibt ${Sn(l.problem)} Probleme`),l.laeuft&&c.push(l.laeuft===1?"ein Vorgang l\xE4uft gerade":`${Sn(l.laeuft)} Vorg\xE4nge laufen gerade`),u&&u.aufgaben&&c.push(u.aufgaben===1?"eine Aufgabe ist offen":`${Sn(u.aufgaben)} Aufgaben sind offen`),u&&u.wartung&&c.push(u.wartung===1?"bei einer Sache steht Wartung an":`bei ${Sn(u.wartung)} Sachen steht Wartung an`);let p;c.length?p=bi(mg(c))+"."+(r.stimmung==="ausfall"?" Ihren Verlauf sehe ich gerade nicht.":""):r.stimmung==="extern"?p="Diese Abteilung ist extern angebunden, ihren Verlauf sehe ich hier nicht.":r.stimmung==="ausfall"?p="Ihre Quelle ist gerade nicht erreichbar, deshalb kann ich hier nichts Sicheres sagen.":!r.gesamt&&(r.ausfall||f)?p=`${bi(o.wort)} sehe ich hier keine Vorg\xE4nge.`:r.gesamt?r.erledigt?p=`Gerade ist hier nichts offen. ${bi(o.wort)} ${r.erledigt===1?"wurde eine Sache erledigt":`wurden ${r.erledigt} Sachen erledigt`}.`:p=`Gerade ist hier nichts offen. ${bi(o.wort)} ${r.gesamt===1?"gab es einen Vorgang":`gab es ${r.gesamt} Vorg\xE4nge`}.`:p=o.filter?`Im gew\xE4hlten Filter ist hier ${o.wort} nichts.`:`${bi(o.wort)} war hier noch nichts los, das Team ist in Bereitschaft.`;let d=r.ausfall&&r.stimmung!=="ausfall"?r.ausfall===1?" Eine ihrer Quellen ist gerade nicht erreichbar.":` ${bi(Sn(r.ausfall))} ihrer Quellen sind gerade nicht erreichbar.`:"",x=r.fokus,_=x?String(x.summary||x.title||"").trim():"",g=_?` ${x.statusGroup==="needs_me"?"Auf dich wartet":x.statusGroup==="problem"?"Das Problem":x.statusGroup==="running"?"Gerade dran":"Zuletzt"}: ${eg(_)}`:u&&u.titel?` Ganz oben liegt: ${eg(u.titel)}`:"";return`${s.titel||bi(s.name.toLowerCase())}. ${cM[s.id]||""} ${p}${d}${g}`.replace(/\s+/g," ").trim()}function hM(i,e,t,n){let s=i||{},r=n||{},a=r.ohneBild?"Das hier ist der Mindspace: meine acht Abteilungen und was sie gerade tun.":gg;return s.id==="kern"?((r.erstes?a+" ":"")+uM(e,t,r)).trim():s.id==="ruhe"?"Tipp einen Raum an, dann erz\xE4hle ich dir, wof\xFCr die Abteilung da ist.":xg(s.id,e,t,r)}var In=8,Ln=6,gs=1.6,mc=2.9,uc=2.35,hc=1.5,Ui=.08,gc=1.1,oi=3*In+2*gs+2.4,li=3*Ln+2*gs+2.4;var _g={cs:{i:0,j:0,tuer:{ecke:"se"}},mkt:{i:1,j:0,tuer:{s:[3.2,4.8]}},ops:{i:2,j:0,tuer:{ecke:"sw"}},tech:{i:0,j:1,tuer:{e:[2.2,3.8]}},content:{i:2,j:1,tuer:{w:[2.2,3.8]}},sales:{i:0,j:2,tuer:{ecke:"ne"}},social:{i:1,j:2,tuer:{n:[3.2,4.8]}},exec:{i:2,j:2,tuer:{ecke:"nw"}}};function fM(i){let e=i&&i.offen&&Number(i.offen.laeuft)||0;return e>0?Math.min(1.4,.6+e*.3):0}function Nf(i){let e=_g[i];return e?{x:(e.i-1)*(In+gs),z:(e.j-1)*(Ln+gs)}:null}function Uf(i){let e=_g[i];if(!e)return null;let t=e.tuer,n=In/2-Ui,s=Ln/2-Ui,r=In-2*Ui,a=Ln-2*Ui,o={n:[],s:[],w:[],e:[]},l,c;if(t.ecke){let u=t.ecke[0]==="s",f=t.ecke[1]==="e";o[u?"s":"n"].push(f?[r-hc,r]:[0,hc]),o[f?"e":"w"].push(u?[a-hc,a]:[0,hc]),l={x:f?n-.6:-n+.6,z:u?s-.6:-s+.6},c={x:f?Math.SQRT1_2:-Math.SQRT1_2,z:u?Math.SQRT1_2:-Math.SQRT1_2}}else{let u=Object.keys(t)[0],[f,p]=t[u],d=(f+p)/2;o[u].push([f,p]),l=u==="s"?{x:-n+d,z:s}:u==="n"?{x:-n+d,z:-s}:u==="e"?{x:n,z:-s+d}:{x:-n,z:-s+d},c=u==="s"?{x:0,z:1}:u==="n"?{x:0,z:-1}:u==="e"?{x:1,z:0}:{x:-1,z:0}}return{luecken:o,punkt:l,raus:c}}function dM(i){let e=Nf(i),t=Uf(i);if(!e||!t)return{x:0,z:mc+.55,zone:"kern"};let n=e.x+t.punkt.x+t.raus.x*1.2,s=e.z+t.punkt.z+t.raus.z*1.2,r=Math.hypot(n,s)||1,a=mc+.55;return{x:n/r*a,z:s/r*a,zone:"kern"}}function If(i,e){let t=Nf(i),n=Uf(i);if(!t||!n)return[];let s=e||{x:0,z:0},r={x:n.punkt.x-n.raus.x*.7,z:n.punkt.z-n.raus.z*.7},a={x:n.punkt.x+n.raus.x*1.2,z:n.punkt.z+n.raus.z*1.2},o=dM(i),l=(c,u)=>({x:t.x+c.x,y:u,z:t.z+c.z});return[l(s,0),l(s,gc),l(r,gc),l(r,0),l(a,0),{x:o.x,y:0,z:o.z}]}var tg={saeule:{x:-2.2,z:3.85},plaetze:[{x:-3,z:3.85},{x:-1.4,z:3.85}]};function pM(i,e,t){let n=If(i,e);if(!n.length||!t)return n;let s=mc+.55,r=n[n.length-1],a=Math.atan2(r.z,r.x),l=Math.atan2(t.z,t.x)-a;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;let c=Math.ceil(Math.abs(l)/.4);for(let u=1;u<=c;u++){let f=a+l*u/c;n.push({x:Math.cos(f)*s,y:0,z:Math.sin(f)*s})}return n.push({x:t.x,y:0,z:t.z}),n}var ng=64;function ig(i){let e=String(i||"").replace(/\s+/g," ").trim().replace(/[.!…:;,\s]+$/,"");return e.length>ng?e.slice(0,ng-1).trimEnd()+"\u2026":e}function sg(i){let e=i&&Array.isArray(i.letzte)?i.letzte[0]:null,t=e?ig(e.summary||e.title):"";if(!t){let r=i&&i.liste&&i.liste.titel?ig(i.liste.titel):"";return r?Ks(`Auf meiner Liste ganz oben: ${r}`):""}let n=/^(?:F\.?R\.?I\.?D\.?A\.?Y\.?|Friday)\s+hat\s+(.+)$/i.exec(t);if(n)return Ks(`Hab ${n[1]}`);let s=e.statusGroup;return Ks(s==="running"?`Bin gerade dran: ${t}`:s==="needs_me"?`Bei mir wartet was auf Patrick: ${t}`:s==="problem"?`Bei mir hakt's: ${t}`:s==="done"?`Erledigt: ${t}`:`Bei mir: ${t}`)}function Ks(i){return/…$/.test(i)?i:i+"."}var mM=["keine","eine","zwei","drei","vier","f\xFCnf","sechs","sieben","acht","neun","zehn","elf","zw\xF6lf"],fc=i=>mM[i]||String(i);function gM(i,e,t,n){let s=u=>u&&u.bot||"du",r=sg(e),a=sg(n),o=[];o.push({wer:0,text:`Na, ${s(t)}? ${r||"Bei mir ist's gerade ruhig."}`}),o.push({wer:1,text:a||(r?"Bei mir ist's gerade ruhig.":"Bei mir auch.")});let l=u=>u&&u.offen&&Number(u.offen.braucht)||0,c=u=>u&&Number(u.erledigt)||0;return l(e)?o.push({wer:0,text:l(e)===1?"Eine Sache wartet noch auf Patrick.":`${fc(l(e)).replace(/^./,u=>u.toUpperCase())} Sachen warten noch auf Patrick.`}):l(n)?o.push({wer:1,text:l(n)===1?"Bei mir wartet noch eine Sache auf Patrick.":`Bei mir warten noch ${fc(l(n))} Sachen auf Patrick.`}):c(e)>1?o.push({wer:0,text:`Immerhin ${fc(c(e))} Sachen erledigt.`}):c(n)>1&&o.push({wer:1,text:`Ich hab ${fc(c(n))} Sachen erledigt.`}),o.push({wer:o[o.length-1].wer?0:1,text:"Na dann \u2014 zur\xFCck an die Arbeit."}),o}function rg(i){let e=String(i||"").length;return Math.max(2.4,Math.min(5.2,1.8+e*.045))}var vg=34;function ag(i){return String(i||"").length/vg}var xM={ECHO:{hz:196,form:"square",formant:1350,pan:-.35},NOVA:{hz:262,form:"triangle",formant:1900,pan:.3},ATLAS:{hz:131,form:"sawtooth",formant:900,pan:-.15},BOLT:{hz:330,form:"square",formant:2300,pan:.4},PIXEL:{hz:392,form:"triangle",formant:2600,pan:-.4},VEGA:{hz:175,form:"sawtooth",formant:1150,pan:.2},LUMA:{hz:349,form:"sine",formant:2100,pan:.1},IRIS:{hz:233,form:"triangle",formant:1600,pan:-.25}};function _M(i){let e=Mi.find(t=>t.id===i);return e&&xM[e.bot]||{hz:220,form:"square",formant:1500,pan:0}}function vM(i,e,t){let n=Array.isArray(e)?e:[],s=t||{},r=Math.max(0,Math.min(n.length-1,Number(s.i)||0)),a=n[r],o=rt(i&&i.id||""),l=s.phase||"zeige",c=`<b class="abu-frei-wer">${rt(i&&i.bot||"")}${n.length>1&&(l==="zeige"||l==="frage")?` \xB7 ${r+1} / ${n.length}`:""}</b>`,u=(d,x,_)=>`<button type="button" class="abu-frei-k${_?" "+_:""}" data-buero-frei="${d}" data-buero-raum="${o}">${rt(x)}</button>`,f=d=>d?`<div class="abu-frei-knoepfe">${d}</div>`:"";if(l==="frage"&&s.f){let d=s.f;return c+`<p class="abu-frei-titel"><span class="abu-tipp">${rt(d.titel||"Freigeben?")}</span></p>`+(d.ziel?`<p class="abu-frei-ziel">${rt(d.ziel)}</p>`:"")+(d.text?`<p class="abu-frei-text">${rt(d.text)}</p>`:"")+(d.zusatz?`<p class="abu-frei-zusatz">${rt(d.zusatz)}</p>`:"")+f(u("ja",d.ja||"Freigeben","is-ja")+u("nein",d.nein||"Abbrechen"))}if(l==="laeuft")return c+`<p class="abu-frei-titel is-laeuft">${s.art==="reject"?"Wird verworfen \u2026":"L\xE4uft \u2026"}</p>`;if(l==="ok")return c+`<p class="abu-frei-titel is-ok"><span class="abu-tipp">${rt(s.art==="reject"?s.fertig||"Abgelehnt \u2713":"Erledigt \u2713")}</span></p>`+(s.text?`<p class="abu-frei-beleg">${rt(s.text)}</p>`:"");if(l==="fehler"||l==="info")return c+`<p class="abu-frei-titel${l==="fehler"?" is-fehler":""}">${rt(s.text||"Nicht erledigt.")}</p>`+f(a?u("zurueck","Zur\xFCck"):"");if(!a)return"";let p=a.titel||"Wartet auf deine Freigabe";return c+`<p class="abu-frei-titel"><span class="abu-tipp">${rt(p)}</span></p>`+f((s.kannFrei!==!1&&a.approve?u("approve",a.knopf||"Freigeben","is-ja"):"")+(s.kannFrei!==!1&&a.reject?u("reject",a.nein||"Ablehnen"):"")+(n.length>1?u("weiter","N\xE4chste \u203A"):""))}var yM=`
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`,ja=`
#include <colorspace_fragment>
}`,Rf="varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",bM=`uniform float uT; uniform vec3 uC; varying vec2 vU;
void main(){ vec2 p=(vU-0.5)*220.0; float r=length(p);
  vec2 q=p*0.35; vec2 g=abs(fract(q)-0.5)/fwidth(q); float gitter=1.0-min(min(g.x,g.y),1.0);
  float welle=pow(max(0.0,1.0-abs(fract(r*0.03-uT*0.05)-0.5)*2.0),18.0);
  float aus=exp(-r*0.035); vec3 c=uC*(gitter*0.10+welle*0.5)*aus;
  gl_FragColor=vec4(c,1.0);`+ja,MM=`uniform vec3 uFarbe; uniform float uT; uniform float uFluss; uniform float uHell; varying vec2 vU;
void main(){ float kante=smoothstep(0.0,0.5,vU.y)*smoothstep(1.0,0.5,vU.y);
  float p=fract(vU.x*3.0-uT*0.6); float puls=pow(smoothstep(0.75,1.0,p),2.0)*uFluss;
  gl_FragColor=vec4(uFarbe*(0.25+puls*2.2+uHell*1.4),(0.35+puls+uHell*0.5)*kante);`+ja,SM=`uniform vec3 uFarbe; uniform float uT; uniform float uStaerke; varying vec2 vU;
void main(){ float hoch=pow(1.0-vU.y,1.5); float w=0.7+0.3*sin(vU.y*40.0-uT*3.0);
  gl_FragColor=vec4(uFarbe*1.2,hoch*w*0.32*uStaerke);`+ja,EM="varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vP=position; vec4 wp=modelMatrix*vec4(position,1.0); vN=normalize(mat3(modelMatrix)*normal); vV=normalize(cameraPosition-wp.xyz); gl_Position=projectionMatrix*viewMatrix*wp; }",wM=yM+`uniform float uT; uniform float uAmp; uniform float uBlitz; uniform float uVers; uniform vec3 uA; uniform vec3 uB; uniform vec3 uC; varying vec3 vN; varying vec3 vV; varying vec3 vP;
void main(){ float fr=abs(dot(normalize(vN),normalize(vV)));
  vec3 p=vP*1.5+vec3(uVers);
  float n1=snoise(p+vec3(uT*0.16,uT*0.1,-uT*0.13)); float n2=snoise(p*2.4-vec3(uT*0.22,0.0,uT*0.18));
  float blob=smoothstep(0.0,0.95,n1*0.7+n2*0.3);
  float seite=smoothstep(-0.45,0.45,vP.x*0.9+snoise(vec3(vP.x*0.6+uT*0.03+uVers,vP.y*0.5,vP.z*0.6))*0.45);
  vec3 col=mix(uA,uC,seite); col=mix(col,uB,pow(blob,3.0)*0.45);
  float dichte=pow(fr,1.2)*(0.3+blob*0.95)*(0.8+uAmp*1.4+uBlitz*1.0);
  vec3 o=col*dichte*1.35+vec3(1.0)*pow(blob*fr,8.0)*(0.12+uAmp*0.8);
  gl_FragColor=vec4(o,1.0);`+ja,TM="varying vec3 vN; varying vec3 vV; void main(){ vec4 wp=modelMatrix*vec4(position,1.0); vN=normalize(mat3(modelMatrix)*normal); vV=normalize(cameraPosition-wp.xyz); gl_Position=projectionMatrix*viewMatrix*wp; }",AM="uniform vec3 uC; uniform float uP; uniform float uS; varying vec3 vN; varying vec3 vV; void main(){ float f=pow(1.0-abs(dot(normalize(vN),normalize(vV))),uP); gl_FragColor=vec4(uC*f*uS,f);"+ja;function ms(i){let e=i%2147483647;return e<=0&&(e+=2147483646),()=>(e=e*16807%2147483647,(e-1)/2147483646)}function jr(i,e,t){let n=i.createElement("canvas");n.width=e,n.height=t;let s=n.getContext("2d");if(!s)throw new Error("2d");return[n,s]}function ea(i,e){let t=new Ll(i);return t.colorSpace=e?Ai:Jn,t.anisotropy=4,t}var Ki=i=>"#"+i.getHexString();function og(i,e,t){return new $e().setHSL((i%360+360)%360/360,e,t)}function RM(i){let[e,t]=jr(i,128,128),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.22,"rgba(255,255,255,.55)"),n.addColorStop(.55,"rgba(255,255,255,.12)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,128,128),ea(e)}function CM(i){let[e,t]=jr(i,64,64),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,"rgba(0,0,0,.75)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),ea(e)}function PM(i){let[e,t]=jr(i,512,384),n=ms(20261108);t.fillStyle="#000",t.fillRect(0,0,512,384),t.lineCap="round",t.lineJoin="round";for(let s=0;s<70;s++){let r=n()*512,a=n()*384,o=.12+n()*.35;t.strokeStyle=`rgba(255,255,255,${o})`,t.lineWidth=1.2+n()*1.8,t.beginPath(),t.moveTo(r,a);for(let l=0;l<3;l++){let c=20+n()*90,u=n()<.5?-1:1;l%2?r+=c*u:(r+=c*.4*u,a+=c*(n()<.5?-1:1)),t.lineTo(r,a)}t.stroke(),t.fillStyle=`rgba(255,255,255,${Math.min(1,o*2)})`,t.beginPath(),t.arc(r,a,3,0,Math.PI*2),t.fill()}for(let s=0;s<6;s++)t.strokeStyle="rgba(255,255,255,.3)",t.lineWidth=1.5,t.strokeRect(n()*460,n()*340,30+n()*40,20+n()*26);return ea(e,!0)}function lg(i,e,t,n){let[s,r]=jr(i,320,200),a=ms(n||7),o=Ki(e);if(r.fillStyle="rgba(10,20,34,0.55)",r.fillRect(0,0,320,200),r.strokeStyle=o,r.globalAlpha=.9,r.lineWidth=2,r.strokeRect(2,2,316,196),r.globalAlpha=1,r.fillStyle=o,r.fillRect(2,2,316,16),r.fillStyle="rgba(0,0,0,.6)",r.fillRect(10,7,60,6),t==="chat")for(let c=30;c<190;c+=30){let u=a()<.5,f=90+a()*120;r.globalAlpha=.85,r.fillStyle=u?"rgba(255,255,255,.18)":o,r.fillRect(u?12:308-f,c,f,20),r.globalAlpha=.5,r.fillStyle="#fff",r.fillRect(u?20:316-f,c+8,f*.6,3)}else if(t==="kurve"){r.globalAlpha=.9,r.strokeStyle=o,r.lineWidth=3,r.beginPath();let c=150;for(let u=12;u<310;u+=12)c=Math.max(40,Math.min(180,c+(a()-.45)*26)),u===12?r.moveTo(u,c):r.lineTo(u,c);r.stroke(),r.globalAlpha=.25,r.lineTo(306,190),r.lineTo(12,190),r.fillStyle=o,r.fill()}else for(let c=30;c<190;c+=13)r.globalAlpha=.35+a()*.6,r.fillStyle=a()<.15?"#fff":o,r.fillRect(12,c,30+a()*250,4);let l=ea(s);return l.wrapT=Fr,l}function cg(i,e){let[t,n]=jr(i,128,128);return e(n),ea(t)}var IM=i=>{i.fillStyle="rgba(255,255,255,.9)",i.beginPath(),i.moveTo(20,30),i.arcTo(108,30,108,90,18),i.arcTo(108,90,20,90,18),i.lineTo(46,90),i.lineTo(30,108),i.lineTo(34,90),i.arcTo(20,90,20,30,18),i.arcTo(20,30,108,30,18),i.fill(),i.fillStyle="rgba(0,0,0,.55)";for(let e of[44,64,84])i.beginPath(),i.arc(e,60,7,0,6.3),i.fill()},LM=i=>{i.fillStyle="#fff",i.beginPath(),i.moveTo(64,104),i.bezierCurveTo(10,66,18,22,46,22),i.bezierCurveTo(56,22,62,30,64,38),i.bezierCurveTo(66,30,72,22,82,22),i.bezierCurveTo(110,22,118,66,64,104),i.fill()},yg={braucht:"#ffc163",problem:"#ff5a5a",ausfall:"rgba(200,210,225,.6)",extern:"rgba(200,210,225,.6)"};function bg(i,e,t,n,s){if(i.fillStyle="rgba(5,11,20,.9)",i.fillRect(0,0,e,i.canvas.height),i.strokeStyle=t,i.globalAlpha=.55,i.lineWidth=3,i.strokeRect(3,3,e-6,i.canvas.height-6),i.globalAlpha=1,i.fillStyle=t,i.font="700 26px Orbitron, 'Share Tech Mono', monospace",i.textBaseline="alphabetic",i.fillText(n,22,42),s){i.font="22px 'Share Tech Mono', monospace",i.fillStyle="#cfe3f5";let r=i.measureText(s).width;i.fillText(s,e-r-22,40)}i.fillStyle=t,i.globalAlpha=.35,i.fillRect(22,54,e-44,2),i.globalAlpha=1}function xc(i,e,t){let n=String(e||"");if(i.measureText(n).width<=t)return n;for(;n.length>3&&i.measureText(n+"\u2026").width>t;)n=n.slice(0,-1);return n+"\u2026"}var NM=i=>i==="heute"?"HEUTE":/7 Tagen/.test(i)?"7 TAGE":/Fenster/.test(i)?"FENSTER":/Besuch/.test(i)?"SEIT BESUCH":"ZEITRAUM";function UM(i,e){if(!i)return[];let t=i.liste,n=i.offen,s=n.mitListe?(t?t.bereit+t.entscheiden:0)+(n.rest||0):n.braucht,r=[["L\xC4UFT",n.laeuft,"#35d4ff"],["WARTET",s,"#ffc163"]];return r.push(n.problem?["PROBLEM",n.problem,"#ff5a5a"]:["ERLEDIGT",i.erledigt,"#45e0a0"]),r.push(t&&t.aufgaben?["AUFGABEN",t.aufgaben,"#d9e7f5"]:[NM((e||_s).wort),i.gesamt,"#9fb8d0"]),r}function DM(i,e,t,n,s,r,a,o){let l=Ki(o),c=s?s.stimmung:"ruht";bg(i,e,yg[c]||l,a,n.bot);let u=c==="ausfall"||c==="extern",f=UM(s,r),p=f.length||1,d=(e-44)/p;f.forEach(([_,g,m],T)=>{let b=22+T*d;i.fillStyle=m,i.globalAlpha=g?1:.35,i.fillRect(b,76,4,Math.min(112,t-120)),i.font=`700 ${Math.min(64,Math.round(d*.38))}px Orbitron, monospace`,i.fillText(u?"\u2013":String(g),b+16,76+Math.min(72,t*.33)),i.globalAlpha=1,i.font="19px 'Share Tech Mono', monospace",i.fillStyle="#9fb8d0",i.fillText(xc(i,_,d-22),b+16,76+Math.min(104,t*.48))});let x=c==="ausfall"?"QUELLE GERADE NICHT VERF\xDCGBAR":c==="extern"?"EXTERN ANGEBUNDEN \xB7 KEIN VERLAUF":s&&s.fokus?String(s.fokus.summary||s.fokus.title||""):s&&s.liste?s.liste.titel:"";x&&t>=200?(i.font="21px 'Share Tech Mono', monospace",i.fillStyle="rgba(233,246,255,.88)",i.fillText(xc(i,"\u25B8 "+x,e-44),22,t-22)):!x&&t>=200&&(i.font="21px 'Share Tech Mono', monospace",i.fillStyle="rgba(159,184,208,.6)",i.fillText(Jr(s,r).toUpperCase().slice(0,48),22,t-22))}var ug={running:"#35d4ff",needs_me:"#ffc163",done:"#45e0a0",problem:"#ff5a5a",cancelled:"#8a94a6",observed:"#9fb8d0"};function zM(i,e,t,n,s,r){bg(i,e,Ki(r),"VERLAUF",n.bot);let a=s?s.letzte:[];if(!a.length){i.font="21px 'Share Tech Mono', monospace",i.fillStyle="rgba(159,184,208,.6)",i.fillText("NOCH NICHTS",22,104);return}let o=Math.max(34,Math.floor((t-76)/3));a.slice(0,3).forEach((l,c)=>{let u=74+c*o,f=ug[l.statusGroup]||ug.observed;i.fillStyle=f,i.fillRect(22,u+4,4,o-12),i.font="18px 'Share Tech Mono', monospace",i.fillStyle="#9fb8d0",i.fillText(pc(Number(l.occurredAt)||0),36,u+22),i.fillStyle="#e9f6ff",i.fillText(xc(i,String(l.summary||l.title||"Vorgang"),e-130),100,u+22)})}function Kr(i,e){let t=(e-i)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}var Ja=i=>i*i*(3-2*i);function FM(i){i.updateMatrixWorld(!0);let e=new Map,t=[],n=r=>{if(!r.userData.bleibt){if(r.isMesh&&r.geometry&&!Array.isArray(r.material)){let a=r.material.uuid+(r.castShadow?"|s":"");e.has(a)||e.set(a,{mat:r.material,geos:[],ro:r.renderOrder,wirft:r.castShadow});let o=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();o.applyMatrix4(r.matrixWorld);for(let l of Object.keys(o.attributes))["position","normal","uv"].includes(l)||o.deleteAttribute(l);o.attributes.uv||o.setAttribute("uv",new mt(new Float32Array(o.attributes.position.count*2),2)),o.morphAttributes={},e.get(a).geos.push(o),t.push(r)}for(let a of r.children.slice())n(a)}};n(i);let s=new It;for(let r of e.values()){let a=Pm(r.geos,!1);for(let l of r.geos)l.dispose();if(!a)continue;let o=new Ge(a,r.mat);o.matrixAutoUpdate=!1,o.renderOrder=r.ro,o.castShadow=!!r.wirft,o.receiveShadow=!0,s.add(o)}for(let r of t)r.geometry.dispose(),r.parent&&r.parent.remove(r);return s}var hg=7500,OM=4500,BM=45e3,Cf="friday.mindspace.erklaert",kM=6e3;function HM(i,e){let t=e||{},n=t.documentRef||i&&i.ownerDocument||(typeof document<"u"?document:null);if(!i||!n||!n.createElement)return null;let s=n.defaultView||(typeof window<"u"?window:null),r=()=>{try{return typeof t.bewegt=="function"?!!t.bewegt():!0}catch{return!1}},a=()=>{try{return typeof t.sparsam=="function"?!!t.sparsam():!1}catch{return!1}},o=typeof t.sprich=="function";i.innerHTML='<div class="abu-buehne" data-buero-buehne><div class="abu-kopf"><b>F.R.I.D.A.Y. \xB7 MINDSPACE</b><span data-buero-kopf>wird gelesen \u2026</span></div><div class="abu-modus" role="group" aria-label="Blick auf den Mindspace"><button type="button" class="is-on" data-buero-modus="etage" aria-pressed="true">\xDCbersicht</button><button type="button" data-buero-modus="fuehrung" aria-pressed="false"'+(o?' title="F.R.I.D.A.Y. f\xFChrt dich durch den Mindspace und erkl\xE4rt, was die Agenten gerade tun"':"")+'>\u25B6 F\xFChrung</button></div><div class="abu-zoom" role="group" aria-label="Zoom"><button type="button" data-buero-zoom="1" aria-label="N\xE4her">+</button><button type="button" data-buero-zoom="-1" aria-label="Weiter weg">\u2212</button></div><div class="abu-blasen" data-buero-blasen aria-live="polite"></div><div class="abu-tour" data-buero-tour hidden aria-live="polite"></div><div class="abu-regler" role="group" aria-label="Ton und Bewegung"><button type="button" data-buero-ton="musik" aria-pressed="true" title="Hintergrundmusik des Mindspace">\u266B Musik</button><button type="button" data-buero-ton="stimmen" aria-pressed="true" title="Die Agenten sprechen in Silben, wenn ihre Blasen sich aufbauen">\u25CD Stimmen</button><button type="button" data-buero-gyro aria-pressed="false" hidden title="Den Mindspace mit dem iPhone neigen">\u25CE Bewegung</button></div><p class="abu-hinweis" aria-hidden="true">PINCH / ZWEI FINGER \u2195: HINEIN \xB7 HINAUS \xB7 ZWEI FINGER \u2194: N\xC4CHSTER RAUM \xB7 ZIEHEN: UMSEHEN \xB7 ANTIPPEN: HINEIN</p><div class="abu-stand" data-buero-stand hidden><b>Der 3D-Mindspace ist auf diesem Ger\xE4t gerade nicht verf\xFCgbar.</b><span>Der Funkkanal daneben zeigt trotzdem alle Abteilungen mit ihrem echten Stand.</span></div></div><aside class="abu-funk" data-buero-panel aria-label="Agenten-Kommunikation"></aside>';let l=i.querySelector("[data-buero-buehne]"),c=i.querySelector("[data-buero-panel]"),u=i.querySelector("[data-buero-kopf]"),f=i.querySelector("[data-buero-stand]"),p=i.querySelector("[data-buero-tour]"),d=Zm([]),x=[],_=!1,g="",m="etage",T=!1,b=!1,C=!!t.vorschau,B=_s,I=0,D=!0,H=null,R=null,w=0,O=()=>Qb(Zm(H?H.events:[],{quellen:H?H.quellen:[]}),B.filter?null:R),ee=()=>!!(R&&(R.laedt||R.aufgabenFehlen&&!R.aufgabenBlind)&&Date.now()-w<kM),J={hoch:null},k=null,ue=0,G={stationen:[],i:0,seit:0,pause:!1},V={an:!1,einzel:!1,gen:0,timer:0,deckel:0,art:"antwort",kurz:!1,versuch:0,wunsch:null,listeTimer:0,dupWdh:!1};function te(X){if(Ae(),m==="fuehrung"){let j=(G.stationen[G.i]||{}).id,pe=G.stationen.map(We=>We.id),Fe=Qm(d,B);G.stationen=pe.length===Fe.length&&Fe.every(We=>pe.includes(We.id))?pe.map(We=>Fe.find(Ot=>Ot.id===We)):Fe;let ut=G.stationen.findIndex(We=>We.id===j);G.i=ut>=0?ut:0,Re(),ut<0&&k&&G.stationen[0]&&k.flieg(G.stationen[0].id,{tour:!0})}if(k){k.tafelnMalen(),k.belegungAnwenden(D);for(let j of X)k.botengang(j.abteilung,j.ton);k.weck()}D=!1,it(),Te()}function Te(){if(!V.wunsch||D||!T||C||b||!o)return;if(ee()){!V.listeTimer&&s&&(V.listeTimer=s.setTimeout(()=>{V.listeTimer=0,Te()},400));return}let X=V.wunsch;V.wunsch=null;try{s.localStorage.setItem(Cf,Q())}catch{}nt("antwort",X.kurz)}function Ae(){if(!c)return;let X=c.querySelector(".abu-k-strom"),j=X?X.scrollTop:0,pe=n.activeElement&&c.contains(n.activeElement)?n.activeElement:null,Fe=pe?["data-buero-abteilung","data-buero-event","data-buero-erzaehl"].map(Ut=>[Ut,pe.getAttribute(Ut)]).find(([,Ut])=>Ut!=null):null,ut=pe?pe.className.split(" ")[0]:"";c.innerHTML=lM(d,x,g,{stand:I,rahmen:B,unvollstaendig:_,sprechen:o});let We=c.querySelector(".abu-k-strom");if(We&&(We.scrollTop=j),Fe){let Ut=[...c.querySelectorAll(`[${Fe[0]}]`)].find(On=>On.getAttribute(Fe[0])===Fe[1]&&(!ut||On.classList.contains(ut)));if(Ut&&Ut.focus)try{Ut.focus({preventScroll:!0})}catch{}}let Ot=dc(d,B);u&&(u.textContent=Ot.text,u.className="t-"+Ot.ton)}function Re(){if(!p)return;if(m!=="fuehrung"||!G.stationen.length){p.hidden||(p.hidden=!0,k&&k.frei());return}let X=G.stationen[G.i]||G.stationen[0],j=xs.get(X.id);p.hidden=!1,p.style.setProperty("--abu-h",j?j.hue:190),p.className="abu-tour t-"+X.ton;let pe=G.pause||V.an||!r()?"":`<i class="abu-tour-balken" aria-hidden="true"><i style="animation-duration:${hg}ms"></i></i>`;p.innerHTML=`<div class="abu-tour-kopf"><span>F\xDCHRUNG \xB7 ${G.i+1} / ${G.stationen.length}${V.an?" \xB7 F.R.I.D.A.Y. ERKL\xC4RT":""}</span>${pe}</div><h3>${rt(X.titel)}</h3><p class="abu-tour-rolle">${rt(X.rolle)}</p><p class="abu-tour-status">${rt(X.status)}</p>`+(X.zeilen.length?`<ol>${X.zeilen.map(Fe=>`<li class="t-${pg[Fe.ton]||"obs"}"><time>${rt(pc(Fe.zeit))}</time><span>${rt(Fe.text)}</span><em>${rt(Fe.chip)}</em></li>`).join("")}</ol>`:"")+`<div class="abu-tour-knoepfe"><button type="button" data-buero-tour-schritt="-1" aria-label="Vorige Station">\u2039</button>${V.an?'<button type="button" data-buero-tour-pause aria-label="Anhalten">\u275A\u275A</button>':`<button type="button" data-buero-tour-pause aria-label="${G.pause?"Weiter":"Anhalten"}">${G.pause?"\u25B6":"\u275A\u275A"}</button>`}<button type="button" data-buero-tour-schritt="1" aria-label="N\xE4chste Station">\u203A</button><button type="button" data-buero-tour-ende aria-label="F\xFChrung beenden">\u2715</button></div>`,k&&k.frei()}function ot(X){G.stationen.length&&(G.i=(X+G.stationen.length)%G.stationen.length,G.seit=0,Re(),k&&k.flieg(G.stationen[G.i].id,{tour:!0}))}function Et(){m!=="fuehrung"||G.pause&&!V.an||(V.an&&xt(!0),G.pause=!0,Re())}function se(X){g=X||"",m==="fuehrung"&&(xt(!0),m="etage",ht(),Re()),Ae()}function xe(X){m!=="fuehrung"||!G.stationen.length||(V.an?(gt(),$t(),ot(G.i+X),N()):ot(G.i+X))}function Ne(X){let j=X.target&&X.target.closest?X.target.closest("button"):null;if(!j||!i.contains(j))return;let pe=j.getAttribute("data-buero-frei");if(pe){jt(pe,j);return}let Fe=j.getAttribute("data-buero-hin");if(Fe){Ke(Fe);return}let ut=j.getAttribute("data-buero-ton");if(ut){lt(ut);return}if(j.hasAttribute("data-buero-gyro")){ve();return}if(oe&&re.laeuft&&!re.laeuft())try{Promise.resolve(re.start()).catch(()=>{})}catch{}let We=j.getAttribute("data-buero-abteilung");if(We){Ke(We===g?"":We);return}let Ot=j.getAttribute("data-buero-event");if(Ot&&typeof t.onFocus=="function"){try{t.onFocus(Ot,j.getAttribute("data-buero-leitung")||g)}catch{}return}let Ut=j.getAttribute("data-buero-erzaehl");if(Ut){E(Ut);return}let On=j.getAttribute("data-buero-modus");if(On){if(On==="fuehrung"&&m==="fuehrung"){G.pause&&!V.an&&(o?ke():(G.pause=!1,Re()));return}if(On==="fuehrung"&&o){nt("antwort");return}xt(!0),Nt(On);return}let Js=j.getAttribute("data-buero-zoom");if(Js&&k){k.zoom(Number(Js)>0?1.22:.82);return}let vs=j.getAttribute("data-buero-tour-schritt");if(vs){V.an?(gt(),$t(),ot(G.i+Number(vs)),N()):ot(G.i+Number(vs));return}if(j.hasAttribute("data-buero-tour-pause")){if(V.an){xt(!0),G.pause=!0,Re();return}if(G.pause&&o){ke();return}G.pause=!G.pause,Re();return}if(j.hasAttribute("data-buero-tour-ende")){Nt("etage");return}}function Ie(X){let j=X.target&&X.target.closest?X.target.closest("[data-buero-leitung]"):null;k&&k.markiere(j?j.getAttribute("data-buero-leitung"):"")}i.addEventListener("click",Ne);let Ye=()=>{if(oe&&re.laeuft&&!re.laeuft())try{Promise.resolve(re.start()).catch(()=>{})}catch{}};i.addEventListener("pointerdown",Ye),i.addEventListener("pointerover",Ie),i.addEventListener("focusin",Ie);function Ke(X){g=X||"",xt(!0),Ae(),m==="fuehrung"&&(m="etage",ht(),Re()),k&&k.flieg(g||"uebersicht")}function ht(){for(let X of i.querySelectorAll("[data-buero-modus]")){let j=X.getAttribute("data-buero-modus")===m;X.classList.toggle("is-on",j),X.setAttribute("aria-pressed",j?"true":"false")}i.classList.toggle("is-fuehrung",m==="fuehrung")}function Nt(X){m=X==="fuehrung"?"fuehrung":"etage",m!=="fuehrung"&&xt(!0),ht(),m==="fuehrung"?(g="",Ae(),G.stationen=Qm(d,B),G.pause=!r(),ot(0)):(Re(),k&&k.flieg(g||"uebersicht"))}function z(X,j){try{return Promise.resolve(t.sprich(X,j))}catch{return Promise.resolve(null)}}function $t(){try{typeof t.stumm=="function"&&t.stumm()}catch{}}function gt(){V.gen++,V.timer&&s&&s.clearTimeout(V.timer),V.deckel&&s&&s.clearTimeout(V.deckel),V.timer=0,V.deckel=0}function Mt(){i.classList.toggle("is-erzaehlt",V.an)}function ke(){if(!o||b||m!=="fuehrung"||!G.stationen.length)return;gt(),V.an=!0,V.art="antwort",V.kurz=!0,V.versuch=0,V.dupWdh=!1,G.pause=!0;let X=G.stationen[G.i];k&&X&&k.flieg(X.id,{tour:!0}),Re(),Mt(),N()}function xt(X){let j=V.an,pe=V.an||V.einzel;V.an=!1,V.einzel=!1,gt(),X&&pe&&$t(),j&&(Mt(),Re())}let tt=X=>!!(X&&X.ok===!1&&(X.reason==="belegt"||X.reason==="superseded"));function nt(X,j){!o||b||(xt(!0),g="",Ae(),Nt("fuehrung"),V.an=!0,V.art=X||"antwort",V.kurz=!!j,V.versuch=0,G.pause=!0,Re(),Mt(),N())}function N(){gt();let X=V.gen,j=G.stationen[G.i];if(!j){xt(!1);return}let pe=G.i>=G.stationen.length-1;if(n.hidden){xt(!0);return}let Fe=hM(j,d,B,{erstes:G.i===0&&!V.kurz,unvollstaendig:_,ohneBild:!k});pe&&G.stationen.length>1&&(Fe+=" Wenn du mehr wissen willst, tipp einfach eine Abteilung an.");let ut=Date.now(),We=0,Ot=new Promise(Ut=>{We=s?s.setTimeout(()=>{V.deckel===We&&(V.deckel=0),Ut({ok:!1,reason:"deckel"})},BM):0,V.deckel=We});Promise.race([z(Fe,V.art).catch(()=>null),Ot]).then(Ut=>{if(We&&s&&s.clearTimeout(We),V.deckel===We&&(V.deckel=0),!(X!==V.gen||!V.an||b||!s)){if(Ut&&Ut.reason==="belegt"&&G.i===0&&V.versuch<6){V.versuch+=1,V.timer=s.setTimeout(()=>{V.timer=0,X===V.gen&&V.an&&!b&&N()},1200);return}if(tt(Ut)){xt(!1);return}if(Ut&&Ut.reason==="duplicate"&&!V.dupWdh){V.dupWdh=!0,V.timer=s.setTimeout(()=>{V.timer=0,X===V.gen&&V.an&&!b&&N()},2600);return}if(V.dupWdh=!1,!Ut||Ut.ok===!1&&!Ut.spoken&&Ut.reason!=="deckel"){xt(!1),G.pause=!1,G.seit=0,Re();return}V.timer=s.setTimeout(()=>{if(V.timer=0,!(X!==V.gen||!V.an||b)){if(pe){xt(!1),Nt("etage");return}ot(G.i+1),N()}},Math.max(900,OM-(Date.now()-ut)))}})}function E(X){if(!o||!xs.has(X))return;xt(!0),g!==X&&Ke(X),V.einzel=!0;let j=V.gen;z(xg(X,d,B,{unvollstaendig:_}),"antwort").catch(()=>null).then(()=>{V.gen===j&&(V.einzel=!1)})}function Q(){let X=new Date;return`${X.getFullYear()}-${X.getMonth()+1}-${X.getDate()}`}function ce(){if(!o||V.an||D||C||b||!s)return;let X=Q(),j="";try{j=s.localStorage.getItem(Cf)||""}catch{}if(j===X)return;let pe=()=>{if(V.timer=0,!(!T||C||b||V.an||n.hidden||V.wunsch)){if(ee()){V.timer=s.setTimeout(pe,400);return}if(!(ue>=Fe)){if(k&&k.kamera&&k.kamera().fliegt){V.timer=s.setTimeout(pe,300);return}try{s.localStorage.setItem(Cf,X)}catch{}nt("auto")}}},Fe=Date.now();V.timer=s.setTimeout(pe,900)}let re=t.ton||{start:Dm,stop:zm,laeuft:Fm,silbe:Hm,musikAus:Om,stimmenAus:Bm,einstellung:km},oe=!1;function He(){let X=T&&!C&&!b&&!n.hidden;if(X!==oe){oe=X;try{X?Promise.resolve(re.start()).catch(()=>{}):re.stop()}catch{}}}function Se(){try{return re.einstellung&&re.einstellung()||{musik:!0,stimmen:!0,alles:!0}}catch{return{musik:!0,stimmen:!0,alles:!0}}}function Ce(){let X=Se();for(let pe of i.querySelectorAll("[data-buero-ton]")){let Fe=!!X[pe.getAttribute("data-buero-ton")];pe.setAttribute("aria-pressed",Fe?"true":"false"),pe.classList.toggle("is-on",Fe),pe.disabled=X.alles===!1,X.alles===!1&&(pe.title="Der Ton ist in F.R.I.D.A.Y. ausgeschaltet")}let j=i.querySelector("[data-buero-gyro]");if(j){let pe=!1;try{pe=!!(s&&s.DeviceOrientationEvent&&s.matchMedia&&s.matchMedia("(pointer:coarse)").matches)}catch{}j.hidden=!pe;let Fe=!!(k&&k.gyroAn&&k.gyroAn());j.setAttribute("aria-pressed",Fe?"true":"false"),j.classList.toggle("is-on",Fe)}}function lt(X){let j=Se();if(j.alles!==!1){if(X==="musik"){try{re.musikAus(j.musik)}catch{}j.musik||(oe=!1,He())}else if(X==="stimmen")try{re.stimmenAus(j.stimmen)}catch{}Ce()}}function ve(){!k||!k.gyro||Promise.resolve(k.gyro(!k.gyroAn())).catch(()=>!1).then(()=>{b||Ce()})}let Ee=new Set;function _t(X,j,pe){if(!X)return;for(let ut of Ee)ut.el===X&&Ee.delete(ut);let Fe=String(j||"");if(!Fe||!r()||C){X.textContent=Fe;return}X.textContent="",X.classList&&X.classList.add("is-tippt"),Ee.add({el:X,text:Fe,n:0,t0:Date.now(),stimme:_M(pe),zuletzt:0}),k&&k.weck()}function je(){if(!Ee.size)return!1;let X=Date.now(),j=T&&!C&&!n.hidden;for(let pe of Ee){if(pe.el.isConnected===!1){Ee.delete(pe);continue}let Fe=Math.min(pe.text.length,Math.floor((X-pe.t0)/1e3*vg));if(Fe>pe.n){let ut=pe.text[Fe-1];if(pe.n=Fe,pe.el.textContent=pe.text.slice(0,Fe),j&&/[A-Za-zÄÖÜäöüß]/.test(ut)&&Fe%2===0&&X-pe.zuletzt>=55){pe.zuletzt=X;try{re.silbe(pe.stimme,{var:(/[aeiouäöüAEIOUÄÖÜ]/.test(ut)?1.12:1)*(.94+Math.random()*.12)})}catch{}}}pe.n>=pe.text.length&&(pe.el.classList&&pe.el.classList.remove("is-tippt"),Ee.delete(pe))}return Ee.size>0}let Le=!!(t.freigabe&&typeof t.freigabe.ausfuehren=="function"&&typeof t.freigabe.frage=="function"),Je=i.querySelector("[data-buero-blasen]"),Xe=n.createElement("div");Xe.className="abu-frei",Xe.hidden=!0,Xe.setAttribute("role","group"),Xe.setAttribute("aria-label","Freigabe"),Je&&Je.appendChild(Xe);let he={raum:"",i:0,phase:"zeige",f:null,karte:"",text:"",art:"",fertig:"",seit:0,bis:0,timer:0,gen:0,schluessel:""},W=new Set,ye=new Set(["frage","laeuft","ok","fehler"]),ie=null;function ae(X){let j=X?d.get(X):null;return j&&j.liste&&Array.isArray(j.liste.karten)?j.liste.karten.filter(pe=>!W.has(pe.id)):[]}function _e(){he.timer&&s&&s.clearTimeout(he.timer),he.timer=0}function Ze(X){X!==he.raum&&(he.raum&&ye.has(he.phase)||(_e(),he.raum=X||"",he.i=0,he.phase="zeige",he.f=null,he.text="",he.gen++,he.schluessel=null,it()))}function it(X){let j=ae(he.raum),pe=xs.get(he.raum);he.phase==="zeige"&&he.i>=j.length&&(he.i=0);let Fe=he.raum&&pe&&(j.length||he.phase!=="zeige")?vM(pe,j,{...he,kannFrei:Le}):"";if(Fe===he.schluessel&&!X)return;he.schluessel=Fe,Xe.innerHTML=Fe,Xe.hidden=!Fe,ie=null,pe&&Xe.style.setProperty("--abu-h",pe.hue);let ut=Xe.querySelector(".abu-tipp");ut&&_t(ut,ut.textContent,he.raum),k&&k.weck()}function jt(X,j){let pe=j&&j.getAttribute("data-buero-raum")||he.raum,Fe=ae(pe),ut=Fe[Math.min(he.i,Math.max(0,Fe.length-1))];if(pe===he.raum){if(X==="weiter"){he.i=Fe.length?(he.i+1)%Fe.length:0,he.phase="zeige",it(!0);return}if(X==="zurueck"){_e(),he.phase="zeige",he.f=null,it(!0);return}if(Le){if((X==="approve"||X==="reject"||X==="ja")&&Et(),X==="approve"&&ut){let We=null;try{We=t.freigabe.frage(ut.id)}catch{We=null}if(!We){he.phase="fehler",he.text="Liegt nicht mehr an.",it(!0);return}_e(),he.phase="frage",he.f=We,he.karte=ut.id,he.seit=Date.now(),he.bis=he.seit+6e4;let Ot=he.gen;he.timer=s?s.setTimeout(()=>{he.timer=0,Ot===he.gen&&he.phase==="frage"&&(he.phase="info",he.text=Im(We.art),it(!0))},60050):0,it(!0);return}if(X==="nein"){if(he.phase!=="frage")return;_e(),he.phase="info",he.text=Lm(he.f&&he.f.art),it(!0);return}if(X==="ja"){if(he.phase!=="frage"||Date.now()-he.seit<400||Date.now()>=he.bis)return;_e(),rn(he.karte,"approve");return}X==="reject"&&ut&&(_e(),rn(ut.id,"reject"))}}}function rn(X,j){let pe=++he.gen,Fe=he.raum,ut=ae(Fe).find(Ot=>Ot.id===X);he.phase="laeuft",he.art=j,he.karte=X,he.fertig=ut&&ut.neinFertig||"",it(!0);let We;try{We=Promise.resolve(t.freigabe.ausfuehren(X,j))}catch{We=Promise.resolve(null)}We.catch(()=>null).then(Ot=>{b||pe!==he.gen||Fe!==he.raum||(he.phase=Ot&&Ot.ok===!0?"ok":"fehler",he.text=Ot&&Ot.text||(he.phase==="ok"?"":"Das ging schief \u2014 nichts best\xE4tigt."),he.phase==="ok"&&W.add(X),it(!0),s&&(he.timer=s.setTimeout(()=>{he.timer=0,pe===he.gen&&(he.phase==="ok"||he.phase==="fehler")&&(he.phase="zeige",he.i=0,he.text="",it(!0))},he.phase==="ok"?3200:9e3)))})}let bt=()=>{n.hidden&&(V.an||V.einzel)&&xt(!0),He()};n.addEventListener("visibilitychange",bt);try{k=ci()}catch{k=null}!k&&f&&(f.hidden=!1),Ce();function ci(){let X;try{X=new Al({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return null}if(!X||!X.getContext()){try{X&&X.dispose()}catch{}return null}let j=X.domElement,pe=[],Fe=[],ut=!1,We=n.createElement("div");try{let Ss=function(h,v,y,P){let[M,S]=jr(n,h,v),F=ea(M),Z=()=>{try{S.clearRect(0,0,h,v),y(S,h,v),F.needsUpdate=!0}catch{}};return Z(),(P?qf:Xf).push(Z),pe.push(F),F},Yf=function(){let h=new It,v={uA:{value:vt(2780671)},uB:{value:vt(12579583)},uC:{value:vt(2089120)}},y=[1,.66].map((fe,ze)=>{let at=new qt({uniforms:{uT:bs,uAmp:{value:0},uBlitz:{value:0},uVers:{value:ze*3.7},...v},vertexShader:EM,fragmentShader:wM,transparent:!0,blending:Wt,depthWrite:!1}),Qt=new Ge(new kl(fe,ui?4:5),at);return h.add(Qt),Qt});h.add(new Ge(new Fn(1.04,64,48),new Ni({color:661030,metalness:.1,roughness:.04,clearcoat:1,clearcoatRoughness:.03,transparent:!0,opacity:.16,envMapIntensity:2.2,depthWrite:!1}))),h.add(new Ge(new Fn(1.05,64,48),Gf(vt(12578815),3.2,.9)));let P=ia(vt(13629183),.9,.12);h.add(P);let M=ia(vt(3527935),5.2,.16);h.add(M);let S=[[.35,.25,.22,1.18],[1.15,-.55,-.16,1.24],[-.65,1.25,.12,1.3]].map(([fe,ze,at,Qt],dn)=>{let pn=new It;pn.rotation.set(fe,0,ze),h.add(pn);let Yt=new Ge(new un(Qt,.0065,6,220),new yt({color:vt(15137023).multiplyScalar(.95),transparent:!0,opacity:.5,blending:Wt,depthWrite:!1}));Yt.rotation.x=Math.PI/2,pn.add(Yt);let ou=new Ge(new Fn(.035,12,8),new yt({color:vt(16777215).multiplyScalar(2.2)}));return pn.add(ou),ou.add(ia(vt(10479871),.4,.9)),{h:pn,ring:Yt,kn:ou,tempo:at,rad:Qt,a:dn*2.1}}),F=new It;h.add(F);let Z=fe=>Ss(512,512,ze=>{ze.save(),ze.translate(256,256),fe(ze),ze.restore()}),ne=Z(fe=>{fe.strokeStyle="rgba(180,230,255,1)",fe.lineWidth=1.6,fe.globalAlpha=.5,fe.beginPath(),fe.arc(0,0,232,0,6.2832),fe.stroke();for(let ze=0;ze<144;ze++){let at=ze/144*6.2832,Qt=ze%12===0?16:ze%6===0?10:5;fe.globalAlpha=ze%12===0?.95:.4,fe.beginPath(),fe.moveTo(Math.cos(at)*236,Math.sin(at)*236),fe.lineTo(Math.cos(at)*(236+Qt),Math.sin(at)*(236+Qt)),fe.stroke()}fe.globalAlpha=.28,fe.beginPath(),fe.arc(0,0,176,0,6.2832),fe.stroke(),fe.globalAlpha=1,fe.fillStyle="#eaf9ff";for(let ze=0;ze<4;ze++)fe.save(),fe.rotate(ze*Math.PI/2+.3),fe.fillRect(214,-2.5,14,5),fe.restore()}),le=Z(fe=>{fe.strokeStyle="#35d4ff",fe.lineWidth=4,fe.lineCap="round",fe.beginPath(),fe.arc(0,0,196,0,4.2),fe.stroke()}),me=Z(fe=>{fe.strokeStyle="#9fe8ff",fe.lineWidth=2.5,fe.lineCap="round",fe.globalAlpha=.8,fe.beginPath(),fe.arc(0,0,214,0,2.6),fe.stroke()}),de=(fe,ze)=>{let at=new Ge(new sn(3.5,3.5),new yt({map:fe,transparent:!0,opacity:ze,blending:Wt,depthWrite:!1}));return F.add(at),at},Be=de(ne,.55),ct=de(le,.55),Pt=de(me,.4),Ct=[0,1,2].map(()=>{let fe=new Ge(new un(1.2,.012,6,120),new yt({color:vt(10479871).multiplyScalar(1.6),transparent:!0,opacity:0,blending:Wt,depthWrite:!1}));return fe.rotation.x=Math.PI/2,h.add(fe),fe}),ft=0,st=0;return{g:h,amp:()=>st,blitz(fe){ft=Math.min(1,ft+(fe||.6))},schritt(fe,ze,at,Qt){st+=(at-st)*Math.min(1,ze?ze*(at>st?18:3):1),ft=Math.max(0,ft-ze*1.4);for(let dn of y)dn.material.uniforms.uAmp.value=st,dn.material.uniforms.uBlitz.value=ft;y[0].scale.setScalar(1+Math.sin(fe*1.6)*.015+st*.07+ft*.05),y[1].rotation.y+=ze*.12,P.material.opacity=.08+st*.5+ft*.4,M.material.opacity=.08+st*.18,S.forEach((dn,pn)=>{dn.h.rotation.y+=ze*dn.tempo*(1+st*.8),dn.ring.scale.setScalar(1+st*.06*Math.sin(fe*8+pn*2)),dn.a+=ze*(.7+pn*.25);let Yt=dn.rad*dn.ring.scale.x;dn.kn.position.set(Math.cos(dn.a)*Yt,0,Math.sin(dn.a)*Yt)}),F.quaternion.copy(Qt.quaternion),Be.rotation.z+=ze*.03,ct.rotation.z+=ze*(.5+st*1.2),Pt.rotation.z-=ze*(.35+st*.9),ct.material.opacity=.5+st*.45,Pt.material.opacity=.35+st*.4,Be.material.opacity=.5+st*.3,Ct.forEach((dn,pn)=>{let Yt=(fe*.9+pn/3)%1;dn.scale.setScalar(1+Yt*1.8),dn.material.opacity=(1-Yt)*st*.9})}}},Zf=function(h,v,y){let P=In/2-Ui,M=Ln/2-Ui,S=.95,F=(Z,ne,le,me,de,Be)=>{let ct=[[0,Be]];for(let[Pt,Ct]of y.luecken[Z]){let ft=[];for(let[st,fe]of ct){if(Ct<=st||Pt>=fe){ft.push([st,fe]);continue}Pt>st&&ft.push([st,Pt]),Ct<fe&&ft.push([Ct,fe])}ct=ft}for(let[Pt,Ct]of ct.filter(([ft,st])=>st-ft>.05)){let ft=Ct-Pt,st=ne+me*(Pt+ft/2),fe=le+de*(Pt+ft/2),ze=new Ge(new Vt(me?ft:.03,S,de?ft:.03),qe.glas);ze.position.set(st,S/2+.06,fe),ze.renderOrder=2,h.add(ze);let at=new Ge(new Vt(me?ft:.05,.035,de?ft:.05),v.kanteMat);at.position.set(st,S+.07,fe),h.add(at),Me(h,new Vt(me?ft:.07,.07,de?ft:.07),qe.metall,st,.065,fe,!1);for(let Qt of[Pt,Ct])Me(h,Lt(.07,S+.08,.07,.02),qe.metall,ne+me*Qt,(S+.08)/2+.03,le+de*Qt)}};F("n",-P,-M,1,0,In-2*Ui),F("s",-P,M,1,0,In-2*Ui),F("w",-P,-M,0,1,Ln-2*Ui),F("e",P,-M,0,1,Ln-2*Ui)},En=function(h,v,y,P,M,S,F){let Z=v.farbe;Me(h,Lt(M,.06,.72,.03),qe.lack,y,.74,P),Me(h,Lt(M*.5,.68,.36,.06),qe.lack,y,.37,P+.06),Me(h,Lt(M*.66,.04,.52,.02),qe.metall,y,.02,P+.06,!1),Me(h,new Vt(M-.04,.012,.014),Dt(Z,1.3),y,.745,P+.365,!1),Me(h,new Vt(.012,.6,.012),Dt(Z,.9),y,.38,P+.245,!1);let ne=lg(n,Z,S,F);v.texturen.push(ne),pe.push(ne);let le=new yt({map:ne,color:Z.clone().multiplyScalar(1.1),transparent:!0,opacity:.9,blending:Wt,depthWrite:!1,side:Pn}),me=new Ge(new sn(.86,.46),le);me.position.set(y,1,P+.05),me.rotation.x=-.42,me.renderOrder=4,h.add(me),v.schirme.push(le);let de=new Ge(new sn(.5,.16),new yt({color:Z.clone().multiplyScalar(.8),transparent:!0,opacity:.55,blending:Wt,depthWrite:!1}));de.rotation.x=-Math.PI/2,de.position.set(y,.775,P+.12),h.add(de),v.dimm.push(de.material),v.plaetze.push({x:y,z:P-.62})},Xn=function(h,v,y,P){Me(h,new Ft(.2,.15,.42,28),qe.lack,v,.21,y),Me(h,new un(.2,.008,6,40),Dt(P,1.2),v,.42,y,!1).rotation.x=Math.PI/2,Ec.has(P.getHex())||Ec.set(P.getHex(),new Ni({color:P.clone().multiplyScalar(.4),emissive:P,emissiveIntensity:.45,metalness:.1,roughness:.06,clearcoat:1,flatShading:!0,transparent:!0,opacity:.92}));let M=Ec.get(P.getHex());for(let[F,Z,ne,le,me]of[[0,0,.36,0,0],[.07,.04,.26,.1,-.35],[-.07,-.03,.22,-.2,.4],[.02,-.08,.18,-.4,-.1],[-.04,.08,.2,.35,.15]]){let de=Me(h,new Hl(1,0),M,v+F,.4+ne/2,y+Z);de.scale.set(.055,ne/2,.055),de.rotation.set(le,F*9,me)}let S=ia(P,.9,.25);S.position.set(v,.62,y),h.add(S)},Es=function(h,v,y,P,M,S){let F=Dt(v.farbe,.6);for(let[ne,le,me,de]of[[y,P-S/2,M,.02],[y,P+S/2,M,.02],[y-M/2,P,.02,S],[y+M/2,P,.02,S]])Me(h,new Vt(me,.008,de),F,ne,.064,le,!1);let Z=sa(v.farbe,M*1.05,S*1.05,.08,.066);Z.position.x=y,Z.position.z=P,h.add(Z),v.dimm.push(Z.material)},Kf=function(h,v,y,P,M,S,F,Z,ne,le){let me=new It;me.position.set(y,P,M),me.rotation.y=Z||0,h.add(me),Me(me,Lt(S+.14,F+.14,.07,.035),qe.lack,0,0,0);let de=Ss(Math.round(S*220),Math.round(F*220),ne,le),Be=new yt({map:de,transparent:!0,opacity:.92});v.dimm.push(Be),Me(me,new sn(S,F),Be,0,0,.04,!1),Me(me,new Vt(S+.1,.014,.014),Dt(v.farbe,1.4),0,-F/2-.08,.04,!1);let ct=P-F/2-.07;return ct>.05&&Me(me,Lt(.08,ct,.08,.03),qe.metall,0,-F/2-.07-ct/2,-.02),me},wc=function(h,v,y,P,M,S,F){let Z=ms(Math.round((M+10)*97+(S+10)*13));return Array.from({length:P},(ne,le)=>{let me=new Oa(new Wr({map:v,color:y.clone().multiplyScalar(1.4),transparent:!0,opacity:0,blending:Wt,depthWrite:!1}));return me.scale.setScalar(.28),h.add(me),{s:me,ph:le/P,x:M+(Z()-.5)*F,z:S+(Z()-.5)*F*.4}})},Tc=function(h,v,y,P,M){Me(h,new Ft(.02,.025,1.5,8),qe.metall,v,.75,y),Me(h,new Ft(.2,.22,.04,24),qe.lack,v,.02,y,!1),Me(h,new un(.32,.028,10,64),new yt({color:vt(16777215).lerp(M,.25).multiplyScalar(1.2)}),v,1.62,y,!1).lookAt(h.position.x+P.x,1.4,h.position.z+P.z)},jf=function(h,v,y,P){let M=new It;M.position.set(v,0,y),M.rotation.y=P,h.add(M);for(let F=0;F<3;F++){let Z=F*Math.PI*2/3;Me(M,new Ft(.02,.025,1.4,8),qe.metall,Math.cos(Z)*.3,.68,Math.sin(Z)*.3).rotation.set(Math.sin(Z)*.25,0,-Math.cos(Z)*.25)}return Me(M,Lt(.4,.28,.5,.06),qe.lack,0,1.45,0),Me(M,new Ft(.11,.13,.28,24),qe.metall,0,1.45,.36).rotation.x=Math.PI/2,Me(M,new Ga(.1,24),new Ni({color:330260,metalness:.2,roughness:.02,clearcoat:1,envMapIntensity:3}),0,1.45,.505,!1),zi(Me(M,new Fn(.025,8,6),Dt(vt(16726876),2.2),.12,1.62,.1,!1))},js=function(h,v,y,P,M){let S=new It;S.position.set(v,0,y),S.rotation.y=P,h.add(S),Me(S,Lt(.78,.36,.74,.14),M||qe.polster,0,.3,0),Me(S,Lt(.78,.5,.18,.08),M||qe.polster,0,.6,-.3),Me(S,new Ft(.22,.26,.12,24),qe.lack,0,.06,0)},aa=function(h,v,y,P,M){Me(h,new Ft(P,P,.05,48),qe.lack,v,M,y),Me(h,new Ft(.06,.22,M,16),qe.metall,v,M/2,y),Me(h,new un(P,.008,6,64),Dt(vt(16777215),.5),v,M+.026,y,!1).rotation.x=Math.PI/2},lo=function(h,v){let y=h.getHex();oo.has(y)||oo.set(y,{k:new Ni({color:h.clone().multiplyScalar(.35),metalness:.1,roughness:.05,clearcoat:1,envMapIntensity:2.4,flatShading:!0,transparent:!0,opacity:.9}),l:new Ba({color:h.clone().multiplyScalar(2)})});let P=oo.get(y),M=new It;M.scale.setScalar(v||1),M.userData.bleibt=!0;let S=new It,F=new It;S.add(new Ge(oa.o,P.k),new ka(oa.ko,P.l)),F.add(new Ge(oa.u,P.k),new ka(oa.ku,P.l)),M.add(S,F);let Z=ia(h,.7,.8);return M.add(Z),{g:M,schritt(ne,le,me){S.position.y=me*(.06+Math.sin(ne*2.4+le)*.03),F.position.y=-S.position.y,S.rotation.y=ne*1.2+le,F.rotation.y=-ne*.9+le,Z.material.opacity=.55+Math.sin(ne*4+le)*.2},weg(){M.parent&&M.parent.remove(M),Z.material.dispose()}}},id=function(h,v,y){let P=new It,M=new It;P.add(M);let S=nd(h,v,""),F={};M.add(new Ge(wn.koerper,wn.lack)),F.rand=new Ge(wn.koerper,S.rand),F.rand.scale.setScalar(1.015),M.add(F.rand),M.add(new Ge(wn.visier,wn.visierMat)),F.visRand=new Ge(wn.visRand,S.visRand),M.add(F.visRand);let Z=[-1,1].map(fe=>{let ze=new Ge(wn.auge,S.auge);return ze.position.set(fe*.08,.05,.303),ze.rotation.y=fe*.25,M.add(ze),ze});F.naht=new Ge(wn.naht,S.naht),F.naht.rotation.x=Math.PI/2,F.naht.position.y=-.1,M.add(F.naht);let ne=new Ge(wn.halo,S.halo);ne.rotation.x=Math.PI/2,ne.position.y=-.48,M.add(ne),F.halo=ne;let le=new Ge(wn.blob,wn.blobMat);le.rotation.x=-Math.PI/2,le.position.y=.012,P.add(le);let me=new Ge(wn.pad,S.pad);me.rotation.x=-Math.PI/2,me.position.y=.015,P.add(me),F.pad=me;let de=[-1,1].map(fe=>{let ze=new It;ze.add(new Ge(wn.hand,wn.lack));let at=new Ge(wn.spitze,S.auge);return at.position.z=.05,ze.add(at),M.add(ze),F["tip"+fe]=at,{h:ze,s:fe}}),Be=2+y*7%3,ct=0,Pt=0,Ct=0,ft="",st=ms(Math.round(y*1e3)+3);return{wurzel:P,koerper:M,ton(fe){if(fe===ft)return;ft=fe;let ze=nd(h,v,fe);F.rand.material=ze.rand,F.visRand.material=ze.visRand,F.naht.material=ze.naht,F.halo.material=ze.halo,F.pad.material=ze.pad,F["tip-1"].material=ze.auge,F.tip1.material=ze.auge;for(let at of Z)at.material=ze.auge},schritt(fe,ze,at,Qt){M.position.y=1.2+Math.sin(fe*1.7+y)*.04+(at==="fliegt"?.3:0),ne.scale.setScalar(1+Math.sin(fe*3.4+y)*.08),Be-=ze;let dn=Be<.12&&Be>0?.12:1;Be<0&&(Be=2.5+st()*3.5);for(let pn of Z)pn.scale.y=dn;Ct-=ze,Ct<0&&(Pt=at==="arbeitet"?Qt*.55+(st()-.5)*.3:at==="wartet"?Qt:Qt*.45+(st()-.5)*.9,Ct=1.2+st()*2.5),(at==="wartet"||at==="problem"||at==="spricht")&&(Pt=Qt),ze?ct+=Kr(ct,Pt)*Math.min(1,ze*3):ct=Pt,M.rotation.y=ct,M.rotation.x=at==="arbeitet"?.06:at==="fliegt"?.25:at==="problem"?.12:Math.sin(fe*.6+y)*.04,M.rotation.z=at==="problem"?Math.sin(fe*2.2+y)*.08:0;for(let{h:pn,s:Yt}of de)at==="arbeitet"?pn.position.set(Yt*.22+Math.sin(fe*9+Yt)*.025,-.08+Math.abs(Math.sin(fe*(Yt>0?7.3:8.1)+y))*.05,.36):at==="wartet"?pn.position.set(Yt*.4,Yt>0?.25+Math.abs(Math.sin(fe*5+y))*.12:-.12,Yt>0?.16:.04):at==="problem"?pn.position.set(Yt*.3,.16+Math.sin(fe*3+Yt)*.02,.22):at==="fliegt"?pn.position.set(Yt*.14,-.1,.33):at==="spricht"?pn.position.set(Yt*(.3+Math.sin(fe*2.6+Yt)*.05),-.04+Math.max(0,Math.sin(fe*3.1+Yt*1.7))*.1,.24):pn.position.set(Yt*.4,-.15+Math.sin(fe*1.7+y+Yt)*.035,.04)}}},Cc=function(h,v){if(v.rolle==="wartet"){let P=h.T;return{x:P.punkt.x-P.raus.x*.8,z:P.punkt.z-P.raus.z*.8}}let y=h.plaetze[v.slot%h.plaetze.length];return v.slot>=h.plaetze.length?{x:y.x+.7,z:y.z+.4}:y},od=function(h){let v=h.abteilung+":"+h.slot,y=Tn.get(v);if(!y){let P=qn.get(h.abteilung);sd++;let M=sd*1.7%6.28;y={key:v,r:P,slot:h.slot,ag:id(P.id,P.farbe,M),ph:M,sicht:D?1:0,geht:!1,rolle:h.rolle,art:ad[h.rolle]||"bereit",weg:[],wi:0,auftrag:null,heim:Cc(P,h),pos:new L,tagEl:null,tag:""},y.ag.wurzel.scale.setScalar(1.15),_n.add(y.ag.wurzel),so(y.ag.wurzel),y.pos.set(P.m.x+y.heim.x,.06,P.m.z+y.heim.z);let S=n.createElement("div");S.className="abu-ag-et",S.style.setProperty("--h",Ki(P.farbe)),S.hidden=!0,We.appendChild(S),y.tagEl=S,Tn.set(v,y)}return y},uo=function(h,v,y){return{x:h.m.x+v.x,y:y||0,z:h.m.z+v.z}},ho=function(h){let v=iM(d),y=new Set;for(let P of v){let M=od(P);y.add(M.key),M.geht=!1,M.rolle=P.rolle;let S=Cc(M.r,P);if(M.art=ad[P.rolle]||"bereit",M.ag.ton(P.rolle==="problem"?"problem":P.rolle==="wartet"?"wartet":""),M.heim=S,M.kaffee&&(P.rolle==="wartet"||P.rolle==="problem")&&mo(M),M.auftrag||M.kaffee)continue;let F=uo(M.r,S);if(h||!r()){M.pos.set(F.x,.06,F.z),M.hoehe=0,M.weg=[];continue}let Z=M.weg.length?M.weg[M.weg.length-1]:{x:M.pos.x,z:M.pos.z};if(Math.hypot(F.x-Z.x,F.z-Z.z)>.001){let ne={x:M.pos.x,y:M.hoehe||0,z:M.pos.z};M.weg=[ne,{...ne,y:gc},{...F,y:gc},F],M.wi=0}}for(let[P,M]of Tn)y.has(P)||(M.geht=!0);for(let P of Tn.values())P.kaffee&&P.rolle==="arbeitet"&&!Ic(P)&&mo(P);for(let P of la.values())for(let M of Object.values(P))yc(M)},Pc=function(h,v){if(!r())return;let y=Tn.get(h+":0");if(!y||y.geht||y.rolle==="wartet")return;if(y.kaffee){y.kaffeeBote={ton:v||"observed",n:(y.kaffeeBote?y.kaffeeBote.n:0)+1},mo(y);return}if(y.auftrag){y.auftrag.mehr=Math.min(3,y.auftrag.mehr+1);return}let P=y.heim,M=If(h,P);M[0]={x:y.pos.x,y:0,z:y.pos.z},y.auftrag={ton:v,phase:"hin",warte:0,mehr:0,kr:lo(y.r.farbe,.45)},_n.add(y.auftrag.kr.g),so(y.auftrag.kr.g),y.weg=M,y.wi=0,y.r.markiert=Math.max(y.r.markiert,1.5)},ld=function(h){if(ca.length>=10)return;let v=h.plaetze[Math.floor(Math.random()*h.plaetze.length)],y=lo(h.farbe,.4);_n.add(y.g),so(y.g),ca.push({kr:y,a:new L(h.m.x+v.x,1.3,h.m.z+v.z+.4),b:new L(h.m.x+v.x,2.7,h.m.z+v.z+.4),c:new L(h.leitVon.x,2.2,h.leitVon.z),ziel:new L(0,uc,0),t:0})},cd=function(){let h=[];for(let M of Tn.values())M.slot===0&&!M.geht&&!M.auftrag&&!M.kaffee&&(M.rolle==="wach"||M.rolle==="bereit"||M.rolle==="arbeitet"&&Ic(M))&&M.sicht>=1&&!M.weg.length&&h.push(M);if(h.length<2)return!1;let v=new Map(h.map(M=>{let S=d.get(M.r.id);return[M,(S&&S.letzte.length?1:0)+Math.random()*.9-(rd.has(M.key)&&h.length>3?2:0)]}));h.sort((M,S)=>v.get(S)-v.get(M));let y=h[0],P=h[1];return rd=new Set([y.key,P.key]),y.pos.x>P.pos.x&&([y,P]=[P,y]),an={a:y,b:P,phase:"hin",zeilen:gM(y.r.a,d.get(y.r.id),P.r.a,d.get(P.r.id)),zi:0,zeit:0,nr:++Ig},[y,P].forEach((M,S)=>{let F=pM(M.r.id,M.heim,tg.plaetze[S]);F[0]={x:M.pos.x,y:0,z:M.pos.z},M.kaffee={hin:F,i:S,da:!1,zurueck:!1},M.weg=F.slice(),M.wi=0}),!0},Ic=function(h){let v=Tn.get(h.r.id+":1");return!!(v&&!v.geht)},Lc=function(h){let v=h.kaffee,y=v.da?v.hin.length:Math.max(1,h.wi);h.weg=[{x:h.pos.x,y:h.hoehe||0,z:h.pos.z},...v.hin.slice(0,y).reverse()],h.wi=0,v.zurueck=!0,v.da=!1},po=function(){if(!(!an||an.phase==="zurueck")){an.phase="zurueck",an.zeit=0;for(let h of[an.a,an.b])h.kaffee&&!h.kaffee.zurueck&&Lc(h)}},mo=function(h){an&&(h===an.a||h===an.b)?po():h.kaffee&&!h.kaffee.zurueck&&Lc(h)},ud=function(h){h.kaffee=null;let v=h.kaffeeBote;if(h.kaffeeBote=null,ho(!1),v)for(let y=0;y<v.n;y++)Pc(h.r.id,v.ton)},hd=function(h,v){if(!v){for(let M of Tn.values())if(M.kaffee){let S=uo(M.r,M.heim);M.pos.x=S.x,M.pos.z=S.z,M.hoehe=0,M.weg=[],M.kaffee=null,M.kaffeeBote=null}an&&(er=Math.max(er,6)),an=null;return}if(!an){if(m!=="etage"||Cs!=="uebersicht")return;er-=h,er<=0&&(er=cd()?0:8);return}let y=an,P=M=>M.geht||!Tn.has(M.key);y.zeit+=h,y.phase!=="zurueck"&&(m!=="etage"||P(y.a)||P(y.b)||y.phase==="hin"&&y.zeit>25)&&po(),y.phase==="hin"?y.a.kaffee.da&&y.b.kaffee.da&&(y.phase="plausch",y.zi=0,y.zeit=0):y.phase==="plausch"?y.zeit>rg(y.zeilen[y.zi].text)+ag(y.zeilen[y.zi].text)+.4&&(y.zi++,y.zeit=0,y.zi>=y.zeilen.length&&po()):(!y.a.kaffee||P(y.a))&&(!y.b.kaffee||P(y.b))&&(an=null,er=30+Math.random()*25)},Nc=function(){for(let h of qf)h();for(let h of qn.values()){let v=d.get(h.id),y=v?v.stimmung:"ruht";h.etikett.className="abu-raum-et t-"+y,h.etikett.innerHTML=`<b>\u25CF ${rt(h.a.name)}</b><span><em>${rt(h.a.bot)}</em> \xB7 ${rt(Jr(v,B))}</span>`}for(let h of Tn.values()){let v=d.get(h.r.id),y="";if(v){let P=v.letzte.filter(S=>S.statusGroup==="running"||S.statusGroup==="needs_me"||S.statusGroup==="problem"),M=h.slot===0&&v.fokus&&h.rolle!=="bereit"?v.fokus:P[h.slot]||null;y=M?String(M.summary||M.title||"").trim():h.slot===0&&v.liste&&v.liste.titel?v.liste.titel:""}y.length>46&&(y=y.slice(0,45)+"\u2026"),h.tag=y?`${h.r.a.bot}${h.slot?"-"+(h.slot+1):""} \xB7 ${y}`:"",h.tagEl.textContent=h.tag}},tr=function(h,v,y,P,M,S){let F=[];for(let Z of[-1,1])for(let ne of[-1,1])F.push(ni(h.x+Z*v,y,h.z+ne*M)),F.push(ni(h.x+Z*v,ne<0&&S!=null?S:P,h.z+ne*M));return{c:h,p:F}},Dc=function(h){let v=Tn.get(h.id+":0"),y=v?v.pos:h.m;return{x:Math.max(h.m.x-In/2+1.2,Math.min(h.m.x+In/2-1.2,y.x)),z:Math.max(h.m.z-Ln/2+1.2,Math.min(h.m.z+Ln/2-1.2,y.z))}},ha=function(h,v,y){let P=v?qn.get(v):null;if(h==="kern")return tr(ni(0,1.9,0),3.2,0,4.4,3.2);if(h==="platz"&&P){let M=Dc(P);return tr(ni(M.x,.8,M.z),1.9,0,1.9,1.5)}if(h==="raum"&&P){if(y){let M=Dc(P);return tr(ni((M.x+P.m.x)/2,.8,(M.z+P.m.z)/2),In*.36,0,2,Ln*.4)}return tr(ni(P.m.x,.7,P.m.z),In/2,0,2.2,Ln/2)}return tr(ni(0,1,0),oi/2,0,1.2,li/2,3.6)},da=function(h,v,y,P,M){M.c.lerpVectors(h.c,v.c,y);let S=1+(P||0);for(let F=0;F<M.p.length;F++)M.p[F].lerpVectors(h.p[F],v.p[F],y),S!==1&&M.p[F].sub(M.c).multiplyScalar(S).add(M.c);return M},As=function(h,v){return h<v[0]?v[0]-.12*(1-1/(1+(v[0]-h)*2.5)):h>v[1]?v[1]+.12*(1-1/(1+(h-v[1])*2.5)):h},pd=function(){if(pa=!1,on.x0=-1,on.x1=1,on.y0=-1,on.y1=1,C)return;let h=null;try{h=l.getBoundingClientRect()}catch{h=null}if(!h||!h.width||!h.height)return;let v=Z=>{if(!Z||Z.hidden)return null;let ne=Z.getBoundingClientRect();return ne.width&&ne.height?{l:(ne.left-h.left)/h.width,r:(ne.right-h.left)/h.width,t:(ne.top-h.top)/h.height,u:(ne.bottom-h.top)/h.height}:null},y=.02,P=.98,M=.015,S=.985;for(let Z of[".abu-kopf",".abu-modus"]){let ne=v(l.querySelector(Z));ne&&ne.t<.25&&(y=Math.max(y,ne.u+.015))}let F=v(p);if(F){let Z=(Math.min(S,F.l-.015)-M)*(P-y),ne=(S-M)*(Math.min(P,F.t-.015)-y);Z>=ne?S=Math.min(S,F.l-.015):P=Math.min(P,F.t-.015)}(S-M<.3||P-y<.3)&&(y=.02,P=.98,M=.015,S=.985),on.x0=M*2-1,on.x1=S*2-1,on.y0=1-P*2,on.y1=1-y*2},Oc=function(h,v,y,P){xo.set(-Math.sin(v)*Math.cos(y),-Math.sin(y),-Math.cos(v)*Math.cos(y)),Fc.crossVectors(xo,kg).normalize(),md.crossVectors(Fc,xo);let M=Math.min(8,h.p.length),S=1/0;for(let st=0;st<M;st++)_o.subVectors(h.p[st],h.c),Rs[st*3]=_o.dot(Fc),Rs[st*3+1]=_o.dot(xo),Rs[st*3+2]=_o.dot(md),S=Math.min(S,Rs[st*3+1]);let F=Math.tan(Nn.fov*Math.PI/360),Z=F*Math.max(.2,Fi/Math.max(1,Oi)),ne=(on.x1-on.x0)*P,le=(on.y1-on.y0)*P,me=0,de=0,Be=0,ct=0,Pt=st=>{me=1/0,de=-1/0,Be=1/0,ct=-1/0;for(let fe=0;fe<M;fe++){let ze=st+Rs[fe*3+1],at=Rs[fe*3]/(ze*Z),Qt=Rs[fe*3+2]/(ze*F);at<me&&(me=at),at>de&&(de=at),Qt<Be&&(Be=Qt),Qt>ct&&(ct=Qt)}return de-me<=ne&&ct-Be<=le},Ct=Math.max(.6,.4-S),ft=420;for(let st=0;st<28;st++){let fe=(Ct+ft)/2;Pt(fe)?ft=fe:Ct=fe}return Pt(ft),vo.d=ft,vo.cx=(me+de)/2,vo.cy=(Be+ct)/2,vo},gd=function(h,v,y,P,M){let S=Math.max(.5,P),F=Oc(h,v,y,M),Z=F.d/S;for(let Be=0;Be<2&&h.c.y+Math.sin(y)*Z<1.7;Be++)y=Math.min(1.35,Math.asin(Math.max(0,Math.min(1,(1.7-h.c.y)/Z)))+.02),F=Oc(h,v,y,M),Z=F.d/S;U.d=Z,Nn.position.set(h.c.x+Math.sin(v)*Math.cos(y)*Z,h.c.y+Math.sin(y)*Z,h.c.z+Math.cos(v)*Math.cos(y)*Z),Nn.lookAt(h.c);let ne=(on.x0+on.x1)/2,le=(on.y0+on.y1)/2,me=Math.round((F.cx*S-ne)*Fi)/2,de=Math.round((le-F.cy*S)*Oi)/2;(me!==U.ox||de!==U.oy)&&(U.ox=me,U.oy=de,me||de?Nn.setViewOffset(Fi,Oi,me,de,Fi,Oi):Nn.clearViewOffset()),_n.fog.near=Z*.75,_n.fog.far=Z*1.7+20},Hn=function(h,v,y){let P=y||{};(h==="raum"||h==="platz")&&!qn.has(v)&&(h="uebersicht",v=""),ji[h]||(h="uebersicht");let M=U.stufe,S=U.id;U.kreis>0&&(U.az+=U.kreisAz,U.kreisAz=0,U.kreis=0,U.kreisPh=0),U.stufe=h,U.id=h==="raum"||h==="platz"?v:"",U.tour=!!P.tour,Cs=h==="uebersicht"?"uebersicht":h==="kern"?"kern":U.id;let F=ji[h],Z={box:ha(h,U.id,U.tour),az:U.tour||h==="uebersicht"?0:xd(F,U.az),el:dd[h]};if(U.boxSoll=Z.box,U.azSoll=Z.az,U.elSoll=Z.el,U.gummiSoll=1,!yo()||P.sofort){U.flug=null,U.box=fa(Z.box),U.az=Z.az,U.el=Z.el,U.gummi=1,kt();return}let ne=(M==="raum"||M==="platz")&&!!U.id&&!!S&&S!==U.id,le=P.von||{box:fa(U.box),az:U.az,el:U.el};P.von&&(U.box=fa(P.von.box)),U.flug={u:0,dauer:P.dauer||(U.tour?2.8:ne?1.8:1.15),von:le,vonGummi:P.von?1:U.gummi,nach:Z,hub:ne?.65:0,hubEl:ne?.32:0},kt()},_d=function(h,v){let y=v||{};return!h||h==="uebersicht"||h==="ruhe"?Hn("uebersicht","",y):h==="kern"?Hn("kern","",y):Hn(y.platz?"platz":"raum",h,y)},vd=function(){if(!yo()){Hn("uebersicht","",{sofort:!0});return}let h=ha("uebersicht");Hn("uebersicht","",{von:{box:Og(h,2.6),az:-.7,el:1.25},dauer:3.2})},Ps=function(){if(ue=Date.now(),U.flug){let h=U.flug;U.flug=null,U.boxSoll=h.nach.box,U.azSoll=U.az,U.elSoll=U.el,U.gummiSoll=U.gummi}U.kreis>0&&(U.az+=U.kreisAz,U.azSoll=U.az,U.kreisAz=0,U.kreis=0,U.kreisPh=0),Et()},Is=function(){if(U.flug||b)return;let h=ji[U.stufe];U.azSoll=xd(h,U.azSoll),U.elSoll=U.stufe==="uebersicht"?dd.uebersicht:zc(U.elSoll,h.el),U.gummiSoll=1,U.boxSoll=ha(U.stufe,U.id,U.tour),kt()},Hc=function(h,v){if(!h||h.clientX==null)return"";let y=j.getBoundingClientRect();if(!y.width||!y.height)return"";yd.set((h.clientX-y.left)/y.width*2-1,-((h.clientY-y.top)/y.height)*2+1),Bc.setFromCamera(yd,Nn);let P=Bc.intersectObjects(Gg,!1)[0];if(P)return P.object.userData.raum||"";if(v)return"";let M=Bc.ray.intersectPlane(Hg,Vg);if(!M)return"";if(Math.hypot(M.x,M.z)<3.4)return"kern";let S="",F=1/0;for(let Z of qn.values()){let ne=Math.hypot(Z.m.x-M.x,Z.m.z-M.z);ne<F&&(F=ne,S=Z.id)}return S},Vc=function(h){if(U.stufe==="raum")return Hn("platz",U.id),!0;if(U.stufe==="platz")return!1;let v=Hc(h)||(U.stufe==="uebersicht"?g||"kern":"");return!v||v==="kern"&&U.stufe==="kern"?!1:v==="kern"?(se(""),Hn("kern",""),!0):(se(v),Hn("raum",v),!0)},Gc=function(){return U.stufe==="platz"?(Hn("raum",U.id,{tour:U.tour}),!0):U.stufe==="raum"||U.stufe==="kern"?(se(""),Hn("uebersicht",""),!0):!1},Wc=function(h){if(m==="fuehrung")return xe(h),!0;if(U.stufe==="uebersicht"||!ua.length)return!1;let v=ua.indexOf(U.id),y=ua.length,P=v<0?ua[h>0?0:y-1]:ua[(v+h+y)%y];return se(P),Hn(U.stufe==="platz"?"platz":"raum",P),!0},ga=function(h,v){return ma()<U.sperre?!1:h>Ug&&Vc(v)||h<Dg&&Gc()?(U.sperre=ma()+.45,!0):(U.gummiSoll=Math.max(zg,Math.min(Fg,h)),kt(),!1)},sr=function(h){if(h=!!h,h!==Md){Md=h;try{n.body&&n.body.classList&&n.body.classList.toggle(Xm,h)}catch{}}},Zc=function(){let h=Sd();X.setPixelRatio(h),X.setSize(Fi,Oi,!1),Wn&&(Wn.setPixelRatio(h),Wn.setSize(Fi,Oi))},Ed=function(h,v){if(!(h>0)||h>400)return;$c=Math.min($c,h);let y=Math.max(1e3/60,$c);ir=bo?ir*.88+h*.12:y,bo++,!(bo<12||v-Yc<1500||nr!==Bi)&&(ir>y*1.45&&Bi<bd.length-1?(nr=Bi+1,qc=nr):ir<y*1.12&&Bi>qc&&v-Yc>8e3&&(nr=Bi-1))},wd=function(h){nr!==Bi&&(Bi=nr,Yc=h,ir=0,bo=0,Zc())},Kc=function(){let h=Math.max(1,l.clientWidth||0),v=Math.max(1,l.clientHeight||0);h===Fi&&v===Oi||(Fi=h,Oi=v,qc=0,Zc(),Nn.aspect=h/v,U.ox=0,U.oy=0,Nn.clearViewOffset(),pa=!0)},Ad=function(h){let v=j.getBoundingClientRect();if(!v.width||!v.height)return;let y=(h.clientX-v.left)/v.width*2-1,P=(h.clientY-v.top)/v.height*2-1;U.parAzSoll=Math.max(-1,Math.min(1,y))*.05,U.parElSoll=Math.max(-1,Math.min(1,P))*.035,yo()&&kt()},Jc=function(h){if(!(h.button!=null&&h.button!==0&&h.pointerType==="mouse")){Yn.set(h.pointerId,{x:h.clientX,y:h.clientY});try{j.setPointerCapture(h.pointerId)}catch{}if(Yn.size===2){Ps();let v=Td();hn={d0:Math.max(1,v.d),w0:v.w,g0:U.gummiSoll,az:U.azSoll,x0:v.x},ln=null}else Yn.size===1&&(ln={x:h.clientX,y:h.clientY,az:U.azSoll,el:U.elSoll,weg:0,los:!1});kt()}},Qc=function(h){if(!Yn.has(h.pointerId)){h.pointerType==="mouse"&&!C&&!Ls&&Ad(h);return}if(Yn.set(h.pointerId,{x:h.clientX,y:h.clientY}),hn&&Yn.size>=2){let P=Td(),M=P.x-hn.x0;if(Math.abs(M)>90&&Math.abs(M)>Math.abs(P.d-hn.d0)*1.5){ma()>=U.sperre&&Wc(M<0?1:-1)&&(U.sperre=ma()+.45),hn.x0=P.x,hn.d0=Math.max(1,P.d),hn.g0=U.gummiSoll;return}if(ga(hn.g0*(P.d/hn.d0),{clientX:P.x,clientY:P.y})){hn.d0=Math.max(1,P.d),hn.g0=1,hn.az=U.azSoll,hn.w0=P.w,hn.x0=P.x;return}U.flug||(U.azSoll=As(hn.az-Kr(hn.w0,P.w),ji[U.stufe].az)),kt();return}if(!ln)return;let v=h.clientX-ln.x,y=h.clientY-ln.y;if(ln.weg=Math.max(ln.weg,Math.hypot(v,y)),ln.weg>4){if(!ln.los){ln.los=!0,Ps(),ln.az=U.azSoll,ln.el=U.elSoll,ln.x=h.clientX,ln.y=h.clientY;return}let P=ji[U.stufe];U.azSoll=As(ln.az-v*.005,P.az),U.elSoll=As(ln.el+y*.003,P.el),kt()}},jc=function(h){let v=Yn.has(h.pointerId);if(Yn.delete(h.pointerId),!v)return;if(hn){Yn.size<2&&(hn=null,Is()),ln=null;return}let y=ln;if(ln=null,!y)return;if(y.weg>4){Is();return}let P=Hc(h,!0);P==="kern"?(Ke(""),Hn("kern","")):P&&P===U.id&&(U.stufe==="raum"||U.stufe==="platz")?(Ps(),Hn(U.stufe==="raum"?"platz":"raum",P)):Ke(P||"")},Pd=function(){Rt.uhr=0,Rt.aktiv=!1,Rt.achse="",Rt.quer=0,Rt.gesperrt=!1,Is()},eu=function(h){let v=h.deltaMode===1?16:h.deltaMode===2?400:1,y=(Number(h.deltaX)||0)*v,P=(Number(h.deltaY)||0)*v;if(C)return;let M=!1;try{M=!!(s.matchMedia&&s.matchMedia("(max-width:760px)").matches)}catch{}if(M&&!h.ctrlKey&&!h.shiftKey&&Math.abs(P)>=Math.abs(y)||(h.preventDefault(),h.stopPropagation(),$n))return;if(Rt.aktiv||(Rt.aktiv=!0,Ps(),Rt.az=U.azSoll,Rt.el=U.elSoll),Rt.uhr&&s.clearTimeout(Rt.uhr),Rt.uhr=s.setTimeout(Pd,200),Rt.gesperrt){kt();return}let S=ji[U.stufe];if(h.ctrlKey)ga(U.gummiSoll*Math.exp(-Math.max(-60,Math.min(60,P))*.012),h)&&(Rt.gesperrt=!0);else if(h.shiftKey){let F=Math.abs(P)>=Math.abs(y)?P:y;Rt.el+=Math.max(-80,Math.min(80,F))*.0025,U.elSoll=As(Rt.el,S.el),kt()}else Rt.achse||(Rt.achse=Math.abs(P)>=Math.abs(y)?"zoom":"quer"),Rt.achse==="zoom"?ga(U.gummiSoll*Math.exp(-Math.max(-80,Math.min(80,P))*.0028),h)&&(Rt.gesperrt=!0):U.stufe!=="uebersicht"||m==="fuehrung"?(Rt.quer+=y,Math.abs(Rt.quer)>120&&(Wc(Rt.quer>0?1:-1)&&(Rt.gesperrt=!0),Rt.quer=0)):(Rt.az+=y*.003,U.azSoll=As(Rt.az,S.az),kt())},So=function(h){if(!Ls||C||h.gamma==null||h.beta==null)return;let v=Number(h.gamma)||0,y=Number(h.beta)||0;Ei||(Ei={g:v,b:y}),Ei.g+=(v-Ei.g)*.01,Ei.b+=(y-Ei.b)*.01;let P=M=>Math.abs(M)<2?0:M-Math.sign(M)*2;U.parAzSoll=Math.max(-1,Math.min(1,P(v-Ei.g)/22))*.07,U.parElSoll=Math.max(-1,Math.min(1,P(y-Ei.b)/22))*.05,yo()&&kt()},Ud=function(h){if(!h||!s)return Ls=!1,Ei=null,U.parAzSoll=0,U.parElSoll=0,s&&s.removeEventListener("deviceorientation",So),kt(),Promise.resolve(!1);let v=s.DeviceOrientationEvent;if(!v)return Promise.resolve(!1);let y=()=>(Ls=!0,Ei=null,s.addEventListener("deviceorientation",So),!0);if(typeof v.requestPermission=="function")try{return Promise.resolve(v.requestPermission()).then(P=>P==="granted"&&!b?y():!1).catch(()=>!1)}catch{return Promise.resolve(!1)}return Promise.resolve(y())},kt=function(){wo=!0,!fi&&Od()&&(fi=s.requestAnimationFrame(To))},Hd=function(h){let v=d.get(h.id),y=v?v.stimmung:"ruht";if(y===h.st)return;h.st=y;let P=kd[y]==null?.45:kd[y];h.bodenMat.emissiveIntensity=.28*P*(y==="ausfall"||y==="extern"?.6:1),h.insel.material.opacity=.18*P;for(let S of h.schirme)S.opacity=.9*P;h.dimm.forEach((S,F)=>{S.opacity=(h.dimm0[F]==null?1:h.dimm0[F])*Math.max(.5,P)});let M=y==="braucht"||y==="problem";h.saeule.visible=M,h.wartRing.visible=M,h.sMat.uniforms.uFarbe.value.copy(y==="problem"?su:iu),h.wartRing.material.color.copy(y==="problem"?su:iu).multiplyScalar(1.6)},Vd=function(h,v){v&&(nn+=h),bs.value=nn;let y=nu(),P=0;if(y&&v){let M=Gm();P=M>.02?.25+M*.9:.3+.45*Math.abs(Math.sin(nn*7.3))*Math.abs(Math.sin(nn*2.3+1))+.2*Math.abs(Math.sin(nn*13.1))}Qs.schritt(nn,h,Math.min(1.2,P),Nn),Sc.intensity=11+Math.sin(nn*1.6)*1.2+Qs.amp()*19,Ts.classList.contains("spricht")!==y&&(Ts.classList.toggle("spricht",y),Ts.textContent=y?"F.R.I.D.A.Y. SPRICHT":"BEREIT"),v&&(Rc.rotation.y+=h*.01);for(let M of qn.values()){Hd(M);let S=d.get(M.id),F=M.st,Z=F==="arbeitet"||F==="braucht"||F==="problem";M.markiert=Math.max(0,M.markiert-h*.6);let ne=Math.max(M.markiert,kc===M.id?1:0,Cs===M.id?.5:0);if(M.kanteMat.color.copy(F==="problem"?su:F==="braucht"?iu:M.farbe).multiplyScalar(1.1+ne*.9),M.strom.uniforms.uFluss.value=fM(S),M.strom.uniforms.uHell.value=ne*.7,M.saeule.visible&&(M.sMat.uniforms.uStaerke.value=F==="problem"?v?.75+Math.sin(nn*5)*.35:.9:1),!!v){if(F==="arbeitet")for(let le of M.texturen)le.offset.y=(le.offset.y+h*.1)%1;if(M.arm&&(M.arm.arm.rotation.y=Math.sin(nn*.5)*.9,M.arm.s1.rotation.z=-.5+Math.sin(nn*.8)*.25,M.arm.s2.rotation.z=1.2+Math.sin(nn*1.1)*.35),M.led&&(M.led.offset.y=Math.floor(nn*3)*.13),M.rec&&(M.rec.visible=Z&&nn%1.2<.7),M.steigen)for(let le of M.steigen){let me=(nn*.22+le.ph)%1;le.s.position.set(le.x+Math.sin(me*6+le.ph*9)*.06,M.steigenY[0]+me*(M.steigenY[1]-M.steigenY[0]),le.z),le.s.material.opacity=Math.sin(me*Math.PI)*(Z?.85:0),le.s.scale.setScalar(.2+me*.12)}if(M.trichter){let le=M.trichter;le.tri.rotation.y+=h*.5,le.ph.forEach(([me,de],Be)=>{let ct=(nn*.3+me)%1,Pt=1.05-ct*.95,Ct=.16+Pt/1.05*.42;le.pos[Be*3]=Math.cos(de+ct*4)*Ct*.9,le.pos[Be*3+1]=Pt,le.pos[Be*3+2]=Math.sin(de+ct*4)*Ct*.9}),le.pg.attributes.position.needsUpdate=!0}if(M.balken&&M.balken.forEach(({b:le,hh:me},de)=>{let Be=Z?me*(.6+.6*Math.abs(Math.sin(nn*2.1+de*1.3))):.12;le.scale.y=Be,le.position.y=.5+Be/2}),M.wartRing.visible){let le=nn*.7%1;M.wartRing.scale.setScalar(1+le*.8),M.wartRing.material.opacity=1-le}for(let le of M.kristalle)le.schritt(nn,0,Z?1:.3);if(S&&S.offen.laeuft){let le=(fo.get(M.id)==null?1.5:fo.get(M.id))-h;le<0?(ld(M),fo.set(M.id,Math.max(1.6,5-S.offen.laeuft)*(.75+Math.random()*.5))):fo.set(M.id,le)}}}hd(h,v);for(let[M,S]of Tn){if(S.geht){if(S.sicht=Math.max(0,S.sicht-(v?h*1.5:1)),S.sicht<=0){_n.remove(S.ag.wurzel),S.tagEl.remove(),S.auftrag&&S.auftrag.kr.weg(),Tn.delete(M);continue}}else S.sicht=Math.min(1,S.sicht+(v?h*1.2:1));let F=S.art,Z=0,ne=0;if(S.weg.length&&v){let de=S.weg[S.wi],Be=de.x-S.pos.x,ct=de.z-S.pos.z,Pt=(de.y||0)-(S.hoehe||0),Ct=Math.hypot(Be,ct,Pt),ft=2.4*h;Ct<=ft?(S.pos.x=de.x,S.pos.z=de.z,S.hoehe=de.y||0,S.wi++):(S.pos.x+=Be/Ct*ft,S.pos.z+=ct/Ct*ft,S.hoehe=(S.hoehe||0)+Pt/Ct*ft),Math.hypot(Be,ct)>.05&&(S.yaw=(S.yaw||0)+Kr(S.yaw||0,Math.atan2(Be,ct))*Math.min(1,h*6)),F="fliegt",S.wi>=S.weg.length&&(S.weg=[],S.wi=0,S.kaffee?S.kaffee.zurueck?ud(S):S.kaffee.da=!0:S.auftrag&&S.auftrag.phase==="hin"?(S.auftrag.phase="abgabe",S.auftrag.warte=0):S.auftrag&&S.auftrag.phase==="zurueck"&&(S.auftrag.kr.weg(),S.auftrag=null,ho(!1)))}else if(!v&&(S.weg.length||S.auftrag)){let de=uo(S.r,S.heim);S.pos.x=de.x,S.pos.z=de.z,S.hoehe=0,S.weg=[],S.auftrag&&(S.auftrag.kr.weg(),S.auftrag=null)}if(S.auftrag&&S.auftrag.phase==="abgabe"&&(F="fliegt",S.auftrag.warte+=h,S.yaw=(S.yaw||0)+Kr(S.yaw||0,Math.atan2(-S.pos.x,-S.pos.z))*Math.min(1,h*6),S.auftrag.warte>.9))if(Qs.blitz(.8),S.auftrag.mehr>0)S.auftrag.mehr--,S.auftrag.warte=0;else{S.auftrag.phase="zurueck";let de=If(S.r.id,S.heim);S.weg=de.slice().reverse(),S.weg[S.weg.length-1]={x:S.r.m.x+S.heim.x,y:0,z:S.r.m.z+S.heim.z},S.wi=0}let le=!!(S.kaffee&&S.kaffee.da);if(!S.weg.length&&!S.auftrag&&(S.hoehe=0,S.yaw=(S.yaw||0)+Kr(S.yaw||0,le?S.kaffee.i?-Math.PI/2:Math.PI/2:0)*(v?Math.min(1,h*4):1)),le){let de=an&&an.phase==="plausch"?an.zeilen[an.zi]:null;F=de&&de.wer===S.kaffee.i?"spricht":"bereit"}ne=S.hoehe||0,Z=S.yaw||0,S.ag.wurzel.position.set(S.pos.x,.06+ne,S.pos.z),S.ag.wurzel.rotation.y=Z;let me=Kr(Z,Math.atan2(Nn.position.x-S.pos.x,Nn.position.z-S.pos.z));if(S.ag.schritt(v?nn:3,v?h:0,F,F==="fliegt"||le?0:me),S.ag.wurzel.visible=S.sicht>.02,S.ag.wurzel.scale.setScalar(1.15*(.6+.4*Ja(S.sicht))),S.auftrag){let de=S.auftrag.kr;S.ag.koerper.getWorldPosition(fn);let Be=.42*1.15,ct=S.auftrag.phase==="abgabe"?Ja(Math.min(1,S.auftrag.warte/.9)):0;de.g.visible=S.auftrag.phase!=="zurueck",de.g.position.set(fn.x+Math.sin(Z)*Be,fn.y-.05,fn.z+Math.cos(Z)*Be).lerp($g,ct),de.g.scale.setScalar(.45*(1-ct*.6)),de.schritt(nn,1,1)}}for(let M=ca.length-1;M>=0;M--){let S=ca[M];S.t+=h/2.6;let F=Math.min(1,S.t);if(F<.2)fn.lerpVectors(S.a,S.b,Ja(F/.2));else if(F<.45)fn.lerpVectors(S.b,S.c,Ja((F-.2)/.25));else{let Z=Ja((F-.45)/.55);fn.lerpVectors(S.c,S.ziel,Z),fn.y+=Math.sin(Z*Math.PI)*.6}S.kr.g.position.copy(fn),S.kr.g.scale.setScalar(.4*(F>.92?(1-F)*12:Math.min(1,F*8))),S.kr.schritt(nn,M,1),(F>=1||!v)&&(S.kr.weg(),ca.splice(M,1),v&&Qs.blitz(.3))}},ru=function(h,v){pa&&pd();let y=ji[U.stufe];if(!v)U.flug=null,da(U.boxSoll,U.boxSoll,1,0,U.box),U.az=U.azSoll=zc(U.azSoll,y.az),U.el=U.elSoll=zc(U.elSoll,y.el),U.gummi=U.gummiSoll=1,U.parAz=U.parEl=0,U.kreis=0,U.kreisAz=0,U.kreisPh=0;else if(U.flug){let S=U.flug;S.u=Math.min(1,S.u+h/S.dauer);let F=Wg(S.u),Z=Math.sin(Math.PI*S.u);da(S.von.box,S.nach.box,F,S.hub*Z,U.box),U.az=S.von.az+(S.nach.az-S.von.az)*F,U.el=S.von.el+(S.nach.el-S.von.el)*F+S.hubEl*Z,U.gummi=S.vonGummi+(1-S.vonGummi)*F,S.u>=1&&(U.flug=null,da(S.nach.box,S.nach.box,1,0,U.box),U.az=U.azSoll=S.nach.az,U.el=U.elSoll=S.nach.el,U.gummi=U.gummiSoll=1)}else{let S=Xc(),F=Math.min(1,h*(S?14:4.5));U.az+=(U.azSoll-U.az)*F,U.el+=(U.elSoll-U.el)*F,U.gummi+=(U.gummiSoll-U.gummi)*Math.min(1,h*(S?16:5)),da(U.box,U.boxSoll,Math.min(1,h*4),0,U.box)}if(v){let S=m==="fuehrung"&&U.tour&&(V.an||!G.pause)&&!U.flug&&!Xc();U.kreis+=((S?1:0)-U.kreis)*Math.min(1,h*.8),!S&&U.kreis<.002?(U.kreis=0,U.kreisPh=0):U.kreisPh+=h*.16,U.kreisAz=Math.sin(U.kreisPh)*.55*U.kreis,U.parAz+=(U.parAzSoll-U.parAz)*Math.min(1,h*3),U.parEl+=(U.parElSoll-U.parEl)*Math.min(1,h*3)}let P=U.az+U.kreisAz+U.parAz,M=Math.max(.12,Math.min(1.4,U.el+U.parEl));gd(U.box,P,M,U.gummi,C?.97:y.fuell)},Gd=function(){let h=Fi,v=Oi,y=(F,Z,ne,le)=>{ki.copy(Z).project(Nn);let me=ne&&ki.z<1&&Math.abs(ki.x)<1.05&&Math.abs(ki.y)<1.05;F.hidden===me&&(F.hidden=!me),me&&(F.style.transform=`translate(${((ki.x+1)/2*h).toFixed(1)}px,${((1-ki.y)/2*v).toFixed(1)}px) ${le}`)},P=U.stufe==="uebersicht";We.classList.contains("is-fern")!==P&&We.classList.toggle("is-fern",P),y(Ts,Lg,!0,"translate(-50%,-50%)");for(let F of qn.values())y(F.etikett,F.etikPunkt,!0,"translate(-2px,-100%)"),F.etikett.classList.toggle("is-leise",Cs!=="uebersicht"&&Cs!=="ruhe"&&Cs!==F.id);for(let F of Tn.values())F.ag.koerper.getWorldPosition(fn),fn.y+=F.art==="wartet"?1.5:.62,y(F.tagEl,fn,!!F.tag&&Cs===F.r.id&&F.sicht>.5&&!(F.kaffee&&F.kaffee.da),"translate(-50%,-100%)");let M=an,S=M&&M.phase==="plausch"?M.zeilen[M.zi]:null;for(let F=0;F<2;F++){let Z=Ng[F],ne=M?F?M.b:M.a:null,le=!!(S&&ne&&S.wer===F&&M.zeit<=rg(S.text)+ag(S.text));if(le){let me=M.nr+":"+M.zi;Z.dataset.z!==me&&(Z.dataset.z=me,Z.innerHTML=`<b>${rt(ne.r.a.bot)}</b><span class="abu-tipp"></span>`,Z.style.setProperty("--h",Ki(ne.r.farbe)),_t(Z.lastChild,S.text,ne.r.id)),ne.ag.koerper.getWorldPosition(fn),fn.y+=.55}y(Z,fn,le,"translate(-50%,-100%)")}je(),Ze((U.stufe==="raum"||U.stufe==="platz")&&!U.flug&&!C?U.id:"");for(let F of qn.values()){let Z=ae(F.id).length,ne=Z>0&&U.stufe==="uebersicht"&&!U.flug&&!C&&!!Je,le=go.get(F.id);if(ne&&!le&&(le=n.createElement("button"),le.type="button",le.className="abu-frei-chip",le.setAttribute("data-buero-hin",F.id),le.style.setProperty("--h",Ki(F.farbe)),Je.appendChild(le),go.set(F.id,le)),!!le){if(ne){let me=`${Z} ${Z===1?"FREIGABE":"FREIGABEN"} \u203A`;le.textContent!==me&&(le.textContent=me,le.setAttribute("aria-label",`${F.a.titel||F.a.bot}: ${me.replace(" \u203A","")} \u2014 hinfliegen`))}y(le,F.etikPunkt,ne,"translate(-2px,6px)")}}if(!Xe.hidden){let F=qn.get(he.raum),Z=F?Tn.get(F.id+":0"):null;Z?(Z.ag.koerper.getWorldPosition(fn),fn.y+=.8):F&&fn.set(F.m.x,1.6,F.m.z),ki.copy(fn).project(Nn),ie||(ie={w:Xe.offsetWidth||280,h:Xe.offsetHeight||120});let ne=(on.x1+1)/2*h-10,le=(1-on.y1)/2*v+4,me=(1-on.y0)/2*v-10,de=(ki.x+1)/2*h-ie.w/2,Be=(1-ki.y)/2*v-ie.h-16;de=Math.max(10,Math.min(ne-ie.w,de)),Be=Math.max(le,Math.min(me-ie.h,Be)),Xe.style.transform=`translate(${de.toFixed(1)}px,${Be.toFixed(1)}px)`}},au=function(h,v){Kc(),Vd(h,v),ru(h,v),Wn?Wn.render():X.render(_n,Nn),Gd()},To=function(h){if(fi=0,!Od()){sr(!1),Mo=!1;return}if(r()&&!C){let y=Xg();sr(y);let P=1e3/$m;if(!y&&es&&h-es<P*.8){Mo=!1,fi=s.requestAnimationFrame(To);return}es&&y&&Mo?Ed(h-es,h):y||wd(h),Mo=y;let M=es?Math.min(.1,(h-es)/1e3):1/$m;es=h,au(M,!0),m==="fuehrung"&&!G.pause&&G.stationen.length>1&&(G.seit+=M*1e3,G.seit>=hg&&ot(G.i+1)),fi=s.requestAnimationFrame(To);return}sr(!1),es=0,wo&&(wo=!1,au(0,!1))},Wd=function(){fi&&s.cancelAnimationFrame(fi),fi=0,sr(!1),rr&&rr.disconnect(),ar&&ar.disconnect(),or&&or.disconnect(),xa&&xa.disconnect(),n.removeEventListener("visibilitychange",tu),j.removeEventListener("webglcontextlost",Fd),j.removeEventListener("pointerdown",Eo),j.removeEventListener("touchstart",Eo),j.removeEventListener("pointerdown",Jc),j.removeEventListener("pointermove",Qc),j.removeEventListener("pointerup",jc),j.removeEventListener("pointercancel",Rd),j.removeEventListener("pointerleave",Cd),Rt.uhr&&s.clearTimeout(Rt.uhr),Rt.uhr=0,s.removeEventListener("deviceorientation",So),Ls=!1,j.removeEventListener("wheel",eu),j.removeEventListener("gesturestart",Id),j.removeEventListener("gesturechange",Ld),j.removeEventListener("gestureend",Nd);let h=new Set,v=new Set;_n.traverse(y=>{if(y.geometry&&!v.has(y.geometry)&&(v.add(y.geometry),y.geometry.dispose()),y.material){let P=Array.isArray(y.material)?y.material:[y.material];for(let M of P)h.has(M)||(h.add(M),M.dispose())}});for(let y of la.values())for(let P of Object.values(y))P.dispose();for(let y of Object.values(wn))y&&y.dispose&&y.dispose();for(let y of Object.values(oa))y.dispose();for(let y of oo.values())y.k.dispose(),y.l.dispose();for(let y of ro.values())y.dispose();for(let y of pe)try{y.dispose()}catch{}if(Wn)try{for(let y of Wn.passes)y.dispose&&y.dispose();Wn.dispose()}catch{}try{X.dispose(),X.forceContextLoss()}catch{}j.parentNode&&j.parentNode.removeChild(j),We.parentNode&&We.parentNode.removeChild(We);for(let y of go.values())y.remove();go.clear()};var Ot=Ss,Ut=Yf,On=Zf,Js=En,vs=Xn,eo=Es,Ff=Kf,Of=wc,A=Tc,q=jf,Y=js,K=aa,$=lo,be=id,Pe=Cc,Ue=od,De=uo,Qe=ho,et=Pc,Oe=ld,wt=cd,Kt=Ic,Jt=Lc,Bn=po,Tt=mo,Ve=ud,xn=hd,At=Nc,ti=tr,ys=Dc,kn=ha,to=da,en=As,Di=pd,no=Oc,Gn=gd,io=Hn,Bf=_d,vc=vd,$M=Ps,YM=Is,ZM=Hc,KM=Vc,JM=Gc,QM=Wc,jM=ga,eS=sr,tS=Zc,nS=Ed,iS=wd,sS=Kc,rS=Ad,aS=Jc,oS=Qc,lS=jc,cS=Pd,uS=eu,hS=So,fS=Ud,dS=kt,pS=Hd,mS=Vd,gS=ru,xS=Gd,_S=au,vS=To,yS=Wd;j.className="abu-cv",j.setAttribute("aria-hidden","true"),l.insertBefore(j,l.firstChild),We.className="abu-etiketten",We.setAttribute("aria-hidden","true"),l.insertBefore(We,j.nextSibling);let ui=a()||!!t.lite;X.outputColorSpace=Jn,X.toneMapping=Pi,X.setClearColor(0,0),X.shadowMap.enabled=!ui,X.shadowMap.type=cf,X.shadowMap.autoUpdate=!1;let vt=h=>new $e(h),bs={value:0},na=RM(n),kf=CM(n),Hf=PM(n);pe.push(na,kf,Hf);let _n=new za;_n.fog=new Rl(132362,55,120);let Vf=38,bS=Math.tan(24*Math.PI/360)/Math.tan(Vf*Math.PI/360),Nn=new Cn(Vf,16/9,.3,400);{let h=new za;h.background=vt(263948);let v=(M,S,F,Z,ne,le)=>{let me=new Ge(new sn(Z,ne),new yt({color:le,side:Pn}));me.position.set(M,S,F),me.lookAt(0,0,0),h.add(me)};v(0,9,0,12,3,12576511),v(-9,2,4,3,7,3527935),v(9,3,-3,2,9,6320383),v(0,2,-10,14,1,16777215),v(4,1,9,6,1,16758087);let y=new Gr(X),P=y.fromScene(h,.04);_n.environment=P.texture,y.dispose(),pe.push(P),h.traverse(M=>{M.geometry&&M.geometry.dispose(),M.material&&M.material.dispose()})}_n.add(new Wl(9419519,395277,1.4));let Ms=new $l(14675711,2.6);Ms.position.set(-14,26,12),ui||(Ms.castShadow=!0,Ms.shadow.mapSize.set(2048,2048),Object.assign(Ms.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:5,far:70}),Ms.shadow.bias=-6e-4,Ms.shadow.normalBias=.03),_n.add(Ms);let yc=h=>{!h||h.userData.licht||h.blending!==Wt||(h.blending=Kl,h.blendEquation=Ti,h.blendSrc=La,h.blendDst=Ys,h.blendSrcAlpha=Jl,h.blendDstAlpha=Ys,h.userData.licht=!0,h.needsUpdate=!0)},so=h=>(h||_n).traverse(v=>{if(v.material)for(let y of Array.isArray(v.material)?v.material:[v.material])yc(y)}),Wn=null;if(!ui)try{Wn=new rc(X),Wn.addPass(new ac(_n,Nn));let h=new Yr(new ge(480,270),.7,.45,.4);Object.assign(h.blendMaterial,{blending:Kl,blendEquation:Ti,blendSrc:Ys,blendDst:Ys,blendSrcAlpha:Jl,blendDstAlpha:Ys}),Wn.addPass(h),Wn.addPass(new oc)}catch{Wn=null}let qe={deck:new jn({color:659223,roughness:.42,metalness:.55}),metall:new jn({color:1713202,roughness:.3,metalness:.85}),dunkel:new jn({color:791067,roughness:.55,metalness:.6}),polster:new jn({color:1778739,roughness:.9,metalness:.05}),glas:new jn({color:10476799,roughness:.04,metalness:.2,transparent:!0,opacity:.1,depthWrite:!1,envMapIntensity:2}),wand:new jn({color:857118,roughness:.6,metalness:.5}),lack:new Ni({color:1780288,metalness:.55,roughness:.2,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.5})},Lt=(h,v,y,P)=>{let M=Math.min(P??.025,Math.min(h,v,y)/2-.001);return M>.002?new tc(h,v,y,2,M):new Vt(h,v,y)},ro=new Map,Dt=(h,v)=>{let y=h.getHex()+"|"+(v??1.6);return ro.has(y)||ro.set(y,new yt({color:h.clone().multiplyScalar(v??1.6)})),ro.get(y)},Eg=(h,v)=>new yt({color:h.clone().multiplyScalar(v??1.6)}),ia=(h,v,y)=>{let P=new Oa(new Wr({map:na,color:h,transparent:!0,opacity:y??.8,blending:Wt,depthWrite:!1}));return P.scale.set(v,v,1),P},sa=(h,v,y,P,M)=>{let S=new Ge(new sn(v,y),new yt({map:na,color:h,transparent:!0,opacity:P,blending:Wt,depthWrite:!1}));return S.rotation.x=-Math.PI/2,S.position.y=M||.01,S},Gf=(h,v,y)=>new qt({uniforms:{uC:{value:h},uP:{value:v||2.4},uS:{value:y||1.5}},vertexShader:TM,fragmentShader:AM,transparent:!0,blending:Wt,depthWrite:!1}),Wf=h=>new qt({uniforms:{uFarbe:{value:h.clone()},uT:bs,uStaerke:{value:1}},vertexShader:Rf,fragmentShader:SM,transparent:!0,depthWrite:!1,blending:Wt,side:Pn}),wg=(h,v)=>(h.castShadow=v!==!1,h.receiveShadow=!0,h),Me=(h,v,y,P,M,S,F)=>{let Z=new Ge(v,y);return Z.position.set(P,M,S),h.add(Z),wg(Z,F)},zi=h=>(h.userData.bleibt=!0,h),Xf=[],qf=[],bc=new Ge(new sn(220,220),new qt({uniforms:{uT:bs,uC:{value:vt(2795775)}},vertexShader:Rf,fragmentShader:bM,transparent:!0,blending:Wt,depthWrite:!1}));bc.rotation.x=-Math.PI/2,bc.position.y=-4.5,_n.add(bc);let tn=new It;_n.add(tn),Me(tn,new Vt(oi,.8,li),qe.dunkel,0,-.4,0,!1);let ao=new Ge(new sn(oi,li),qe.deck);ao.rotation.x=-Math.PI/2,ao.position.y=.002,ao.receiveShadow=!0,tn.add(ao);let hi=vt(3527935);for(let[h,v,y,P]of[[0,li/2,oi,.06],[0,-li/2,oi,.06],[oi/2,0,.06,li],[-oi/2,0,.06,li]])Me(tn,new Vt(y+.06,.05,P+.06),Dt(hi,1.5),h,.03,v,!1),Me(tn,new Vt(y+.06,.03,P+.06),Dt(hi,.5),h,-.79,v,!1);for(let h of[-(Ln/2+gs/2),Ln/2+gs/2])Me(tn,new Vt(oi-1.2,.01,.025),Dt(hi,.35),0,.006,h,!1);for(let h of[-(In/2+gs/2),In/2+gs/2])Me(tn,new Vt(.025,.01,li-1.2),Dt(hi,.35),h,.006,0,!1);let Ji=3.6,ra=-li/2+.15,Mc=-oi/2+.15;Me(tn,Lt(oi-.3,Ji,.3,.04),qe.wand,0,Ji/2,ra),Me(tn,Lt(.3,Ji,li-.3,.04),qe.wand,Mc,Ji/2,0);for(let h=-13;h<=13;h+=1.3)Me(tn,Lt(.08,Ji-.4,.06,.02),qe.metall,h,Ji/2,ra+.18,!1);Me(tn,new Vt(oi-.3,.05,.05),Dt(hi,1.2),0,Ji+.02,ra+.15,!1),Me(tn,new Vt(.05,.05,li-.3),Dt(hi,1.2),Mc+.15,Ji+.02,0,!1);let Tg=Ss(1600,360,(h,v,y)=>{let P=Lf(d),M=Qr(d);h.fillStyle="rgba(6,14,26,.92)",h.fillRect(0,0,v,y),h.strokeStyle="#35d4ff",h.lineWidth=4,h.strokeRect(4,4,v-8,y-8),h.fillStyle="#35d4ff",h.font="700 46px Orbitron, monospace",h.textBaseline="alphabetic",h.fillText("F.R.I.D.A.Y. \xB7 "+String(B.wort).toUpperCase(),40,74),h.font="700 120px Orbitron, monospace",h.fillStyle="#e9f6ff";let S=String(P.gesamt);h.fillText(S,40,210),h.font="36px 'Share Tech Mono', monospace",h.fillStyle="#8fb8d8",h.fillText(P.gesamt===1?"VORGANG":"VORG\xC4NGE",60+h.measureText(S).width*3.3,205);let F=new Array(24).fill(0);for(let de of H?H.events:[]){let Be=Number(de&&de.occurredAt);Number.isFinite(Be)&&Be>0&&(F[new Date(Be).getHours()]+=Math.max(1,Math.floor(Number(de.count))||1))}let Z=Math.max(1,...F),ne=new Date().getHours();F.forEach((de,Be)=>{let ct=Math.max(2,de/Z*96);h.fillStyle=Be===ne?"#ffffff":"#35d4ff",h.globalAlpha=de?.35+de/Z*.65:.12,h.fillRect(40+Be*23,320-ct,16,ct)}),h.globalAlpha=1;let le=M&&M.lesbar?[[P.bereit,"BEREIT ZUM SENDEN","#8fa8ff"],[P.entscheiden+P.rest,"BRAUCHEN DICH","#ffc163"],[P.aufgaben,"AUFGABEN","#d9e7f5"]]:[[P.arbeiten,"ABTEILUNGEN AKTIV","#35d4ff"],[P.brauchen,"WARTEN AUF DICH","#ffc163"],[P.probleme,"PROBLEME",P.probleme?"#ff5a5a":"#d9e7f5"]],me=M&&(M.laedt||M.blind==="liste");le.forEach(([de,Be,ct],Pt)=>{let Ct=620+Pt*320;h.strokeStyle=ct,h.globalAlpha=.5,h.lineWidth=2,h.strokeRect(Ct,60,290,250),h.globalAlpha=1,h.fillStyle=ct,h.font="700 140px Orbitron, monospace",h.fillText(me?"\u2013":String(de),Ct+30,210),h.font="28px 'Share Tech Mono', monospace",h.fillText(Be,Ct+30,280)})},!0);Me(tn,new sn(14,3.15),new yt({map:Tg,color:vt(16777215).multiplyScalar(1.05)}),-1,1.95,ra+.17,!1),Me(tn,Lt(14.3,3.4,.08,.03),qe.metall,-1,1.95,ra+.12);let Ag=Ss(1200,300,(h,v,y)=>{h.fillStyle="rgba(6,14,26,.92)",h.fillRect(0,0,v,y),h.strokeStyle="#35d4ff",h.lineWidth=3,h.strokeRect(3,3,v-6,y-6),h.textBaseline="alphabetic",Mi.forEach((P,M)=>{let S=d.get(P.id),F=30+M%4*290,Z=40+Math.floor(M/4)*130,ne=Ki(og(P.hue,.85,.6));h.fillStyle=ne,h.fillRect(F,Z,6,100),h.font="24px 'Share Tech Mono', monospace",h.fillText(P.name,F+20,Z+30),h.fillStyle=yg[S&&S.stimmung]||"#8fb8d8",h.font="20px 'Share Tech Mono', monospace",h.fillText(xc(h,Jr(S,B).split(" \xB7 ")[0].toUpperCase(),255),F+20,Z+70)})},!0),Rg=Me(tn,new sn(9.6,2.4),new yt({map:Ag}),Mc+.17,1.9,0,!1);Rg.rotation.y=Math.PI/2;let Si=new It;tn.add(Si),Me(Si,new Ft(2.75,2.9,.16,96),qe.metall,0,.08,0);let $f=zi(Me(Si,new Ft(2.2,2.2,.06,96),qe.dunkel,0,.19,0));$f.userData.raum="kern";for(let[h,v,y]of[[2.78,.17,1.6],[2.22,.23,1.2],[1.2,.23,.8]]){let P=Me(Si,new un(h,.018,8,160),Dt(hi,y),0,v,0,!1);P.rotation.x=Math.PI/2}Me(Si,new Ft(.62,.9,.4,48),qe.lack,0,.42,0),Me(Si,new un(.64,.015,8,64),Dt(hi,1.2),0,.63,0,!1).rotation.x=Math.PI/2;for(let h=0;h<3;h++){let v=h*Math.PI*2/3+.5;Me(Si,Lt(.07,.9,.07,.03),qe.lack,Math.cos(v)*.55,.95,Math.sin(v)*.55).rotation.set(Math.sin(v)*.35,0,-Math.cos(v)*.35)}Si.add(sa(hi,8,8,.1,.01));let Qs=Yf();Qs.g.position.y=uc,Si.add(zi(Qs.g));let Sc=new ql(5231359,16,13,1.6);Sc.position.y=2.9,Si.add(Sc);{let h=tg.saeule,v=vt(16757338),y=new It;y.position.set(h.x,0,h.z),tn.add(y),Me(y,new Ft(.34,.38,.06,40),qe.metall,0,.03,0),Me(y,new Ft(.26,.3,.92,40),qe.lack,0,.52,0),Me(y,new un(.27,.014,8,64),Dt(v,1.5),0,.99,0,!1).rotation.x=Math.PI/2,Me(y,new un(.29,.01,8,64),Dt(v,1.1),0,.3,0,!1).rotation.x=Math.PI/2,Me(y,Lt(.22,.16,.04,.015),Dt(v,.9),0,.72,.27,!1);for(let[M,S]of[[-.09,.05],[.1,-.04]])Me(y,new Ft(.045,.035,.09,16),qe.lack,M,1.03,S),Me(y,new un(.042,.006,6,24),Dt(v,1.2),M,1.075,S,!1).rotation.x=Math.PI/2;let P=sa(v,2.6,1.5,.16,.02);y.add(P)}let Ec=new Map,ws=h=>(v,y,P,M)=>DM(v,y,P,M.a,d.get(M.id),B,h,M.farbe),Cg=(h,v,y,P)=>zM(h,v,y,P.a,d.get(P.id),P.farbe),Qi=(h,v,y,P,M,S,F,Z,ne)=>Kf(h,v,y,P,M,S,F,Z,(le,me,de)=>ne(le,me,de,v),!0),Jf=cg(n,IM),Qf=cg(n,LM);pe.push(Jf,Qf);let oa=(()=>{let h=P=>{let M=new Ol(.22,.32,4,1);return M.translate(0,.16,0),P&&M.rotateX(Math.PI),M},v=h(!1),y=h(!0);return{o:v,u:y,ko:new Wa(v),ku:new Wa(y)}})(),oo=new Map,Pg={cs(h,v){Es(h,v,-1.35,-.4,4.4,4.4),En(h,v,-2.3,-1.5,1.5,"chat",11),En(h,v,-.4,-1.5,1.5,"chat",23),En(h,v,-1.35,.9,1.5,"liste",37),Qi(h,v,-1.35,1.75,-2.75,3.6,.95,0,ws("KUNDEN-INBOX")),Me(h,new Ft(.45,.55,.3,40),qe.lack,2.5,.15,-1.6),Me(h,new un(.45,.012,6,60),Dt(v.farbe,1.6),2.5,.31,-1.6,!1).rotation.x=Math.PI/2;let y=new Ge(new Ft(.4,.42,2.2,40,1,!0),Wf(v.farbe));y.position.set(2.5,1.42,-1.6),h.add(y),v.steigen=wc(h,Jf,v.farbe,7,2.5,-1.6,.45),v.steigenY=[.5,2.4],Xn(h,-3.5,2.5,v.farbe),Xn(h,3.5,-2.5,v.farbe)},mkt(h,v){Es(h,v,0,-.6,7.2,3.6),En(h,v,-2.5,-1.4,1.5,"kurve",201),En(h,v,2.5,-1.4,1.5,"kurve",207),Qi(h,v,0,1.8,-2.75,3.3,1,0,ws("KAMPAGNEN")),aa(h,0,-.1,.75,.74);let y=zi(new It);y.position.set(0,.8,-.1),h.add(y),[[.6,1],[.47,.76],[.34,.52],[.2,.28]].forEach(([ne,le],me)=>{let de=new Ge(new un(ne,.012,6,64),Dt(v.farbe,1.9-me*.2));de.rotation.x=Math.PI/2,de.position.y=le,y.add(de)});let P=new Ge(new Ft(.62,.16,.78,20,4,!0),new yt({color:v.farbe.clone().multiplyScalar(1.2),wireframe:!0,transparent:!0,opacity:.22,blending:Wt,depthWrite:!1}));P.position.y=.64,y.add(P);let M=36,S=new Float32Array(M*3),F=new Xt;F.setAttribute("position",new bn(S,3)),y.add(new Ha(F,new Xr({map:na,color:vt(16777215),size:.06,transparent:!0,opacity:.9,blending:Wt,depthWrite:!1})));let Z=ms(4711);v.trichter={tri:y,pos:S,pg:F,ph:Array.from({length:M},()=>[Z(),Z()*6.3])},js(h,-3,1.9,.6),js(h,3,1.9,-.6),Xn(h,-3.55,-2.55,v.farbe),Xn(h,3.55,-2.55,v.farbe),v.plaetze.push({x:0,z:1.15})},ops(h,v){Es(h,v,1.55,-.4,3.6,4.2),En(h,v,.6,-1.5,1.5,"liste",61),En(h,v,2.5,-1.5,1.5,"liste",67),En(h,v,1.55,.9,1.5,"kurve",71),Qi(h,v,-2.1,1.65,-2.75,2.9,1.2,0,ws("BOARD")),Qi(h,v,-3.75,1.6,-.6,1.7,1,Math.PI/2,Cg),aa(h,-2,.6,.7,.74);for(let y=0;y<4;y++){let P=y*Math.PI/2+.6;Me(h,new Ft(.24,.24,.42,28),qe.polster,-2+Math.cos(P)*1.12,.21,.6+Math.sin(P)*1.12)}Xn(h,3.55,2.55,v.farbe)},tech(h,v){Es(h,v,-1.2,-1.4,3.4,2.4),Me(h,Lt(2.8,.1,1.1,.04),qe.lack,-1.2,.86,-1.6);for(let de of[-1,1])Me(h,Lt(.12,.82,1,.04),qe.lack,-1.2+de*1.25,.41,-1.6);Me(h,new Vt(2.76,.012,.014),Dt(v.farbe,1.3),-1.2,.86,-1.04,!1);let y=zi(new It);y.position.set(-.3,.91,-1.7),h.add(y),y.add(new Ge(new Ft(.18,.22,.14,24),qe.lack));let P=new It;P.position.y=.07,y.add(P);let M=new Ge(Lt(.12,.7,.12,.05),qe.lack);M.position.y=.35,P.add(M);let S=new It;S.position.y=.7,P.add(S);let F=new Ge(Lt(.1,.6,.1,.045),qe.lack);F.position.y=.3,S.add(F),S.add(new Ge(new Fn(.07,16,12),qe.metall));let Z=new Ge(new Fn(.05,12,8),Dt(v.farbe,2.4));Z.position.y=.62,S.add(Z),v.arm={s1:P,s2:S,arm:y};let ne=lo(v.farbe,.55);ne.g.position.set(-1.6,1.15,-1.55),h.add(ne.g),v.kristalle.push(ne),Qi(h,v,-3.75,1.5,.9,2,1.2,Math.PI/2,ws("MISSIONEN"));let le=Ss(64,256,(de,Be,ct)=>{let Pt=ms(268);de.fillStyle="#000",de.fillRect(0,0,Be,ct);for(let Ct=6;Ct<ct;Ct+=10)for(let ft=6;ft<Be;ft+=12)Pt()<.55&&(de.fillStyle=Pt()<.12?"#ffc163":"#b48cff",de.fillRect(ft,Ct,5,3))});le.wrapT=Fr,v.led=le;let me=new yt({map:le,color:vt(16777215).multiplyScalar(1.3),transparent:!0});v.dimm.push(me);for(let de of[1.45,2.3,3.15])Me(h,Lt(.78,2.1,.7,.05),qe.lack,de,1.05,-2.4),Me(h,new sn(.6,1.85),me,de,1.05,-2.04,!1),Me(h,new Vt(.78,.014,.014),Dt(v.farbe,1.4),de,2.1,-2.04,!1);En(h,v,1.3,1.3,1.5,"liste",81),v.plaetze.push({x:-2,z:-2.38},{x:-.95,z:-2.38}),Xn(h,-3.5,2.5,v.farbe)},content(h,v){let y=Math.PI*1.25-.95,P=new jn({color:3812418,emissive:v.farbe,emissiveIntensity:.2,roughness:.9,metalness:.05,side:Pn});Me(h,new Ft(1.7,1.7,2.4,48,1,!0,y,1.9),P,-1.45,1.26,-1,!1),Me(h,new Ga(1.7,48,y-Math.PI/2,1.9),new jn({color:3812418,emissive:v.farbe,emissiveIntensity:.16,roughness:.9}),-1.45,.07,-1,!1).rotation.x=-Math.PI/2,Me(h,new un(1.7,.012,6,80,1.9),Dt(v.farbe,1.4),-1.45,2.46,-1,!1).rotation.set(Math.PI/2,0,Math.PI/2-y-1.9),v.rec=jf(h,.9,-.2,Math.atan2(-2,-.5)),Tc(h,.2,.7,{x:-1.1,z:-.7},v.farbe);let M=sa(vt(16769264),2.2,2.2,.22,.075);M.position.set(-1.1,.075,-.7),h.add(M),v.dimm.push(M.material);let S=new It;S.position.set(-3.2,0,.9),S.rotation.y=Math.atan2(1.75,-1.9),h.add(S),Me(S,new Ft(.025,.025,1.8,8),qe.metall,0,.9,0),Me(S,Lt(.9,.9,.14,.05),qe.lack,0,1.9,0);let F=Me(S,new sn(.8,.8),new yt({color:vt(16767214).multiplyScalar(.32),transparent:!0}),0,1.9,.075,!1);v.dimm.push(F.material),En(h,v,2.45,-1.5,1.5,"kurve",97),En(h,v,2.45,1.1,1.5,"liste",99),v.plaetze.unshift({x:-1.1,z:-.7});for(let Z=0;Z<3;Z++){let ne=.45+Z*.72;Me(h,Lt(.6,1.02,.05,.03),qe.lack,ne,1.75,-2.78);let le=lg(n,v.farbe,Z===1?"kurve":"liste",90+Z);pe.push(le);let me=new yt({map:le,transparent:!0,opacity:.7});v.dimm.push(me),Me(h,new sn(.52,.94),me,ne,1.75,-2.75,!1)}Xn(h,3.55,2.55,v.farbe)},sales(h,v){Es(h,v,-.8,1.2,3.2,2.6),Qi(h,v,-3.75,1.6,-.4,3,1.2,Math.PI/2,ws("PIPELINE")),En(h,v,.5,-1.6,1.5,"kurve",111),En(h,v,2.5,.6,1.5,"chat",113);let y=new It;y.position.set(-1,0,2.1),y.rotation.y=Math.PI,h.add(y),Me(y,Lt(2.2,.36,.85,.14),qe.polster,0,.3,0),Me(y,Lt(2.2,.55,.2,.08),qe.polster,0,.65,-.35);for(let P of[-1,1])Me(y,Lt(.2,.5,.85,.08),qe.polster,P*1.1,.4,0);aa(h,-1,1,.45,.42),Me(h,Lt(1.1,.5,.6,.06),qe.lack,1.2,.25,2.2),v.balken=[.5,.5,.5,.5,.5].map((P,M)=>{let S=zi(new Ge(new Vt(.13,1,.13),new yt({color:v.farbe.clone().multiplyScalar(.5+P*.9),transparent:!0,opacity:.85,blending:Wt,depthWrite:!1})));return S.position.set(.8+M*.2,.5,2.2),h.add(S),{b:S,hh:P}}),Xn(h,-3.5,2.5,v.farbe),Xn(h,-3.5,-2.5,v.farbe),v.plaetze.push({x:-2.3,z:.4})},social(h,v){let y=["#7b74ff","#ff5fb8","#35d4ff","#45e0a0"];for(let M=0;M<4;M++){let S=-1.75+M*1.12;Me(h,Lt(.07,1.06,.58,.05),qe.lack,-3.74,1.5,S);let F=Ss(160,290,(ne,le,me)=>{let de=Ki(v.farbe);ne.fillStyle="rgba(10,8,14,.95)",ne.fillRect(0,0,le,me),ne.fillStyle=de,ne.beginPath(),ne.arc(22,22,11,0,6.3),ne.fill(),ne.fillStyle="rgba(255,255,255,.5)",ne.fillRect(40,16,70,6);let Be=ne.createLinearGradient(0,44,le,210);Be.addColorStop(0,de),Be.addColorStop(1,y[M]),ne.globalAlpha=.7,ne.fillStyle=Be,ne.fillRect(8,44,le-16,170),ne.globalAlpha=1,ne.fillStyle="rgba(255,255,255,.35)",ne.fillRect(12,232,90,6),ne.fillRect(12,256,120,5),ne.fillRect(12,268,80,5)}),Z=new yt({map:F,transparent:!0,opacity:.92});v.dimm.push(Z),Me(h,new sn(.5,.96),Z,-3.695,1.5,S,!1).rotation.y=Math.PI/2}v.steigen=wc(h,Qf,v.farbe,8,-3.3,0,.5);let P=ms(16);for(let M of v.steigen)M.z=-1.8+P()*3.4;v.steigenY=[1.2,2.9],Qi(h,v,2.3,1.75,-2.75,2.6,1.05,0,ws("REICHWEITE")),En(h,v,-1.3,-.7,1.5,"kurve",301),En(h,v,1.4,.9,1.5,"chat",303),Tc(h,3.2,2,{x:1.4,z:.3},v.farbe),js(h,-1.6,2.1,Math.PI*.85),Xn(h,3.55,-1.2,v.farbe),v.plaetze.push({x:.2,z:-1.95})},exec(h,v){Es(h,v,-1.5,1.4,3,2.2),Me(h,new Ft(1.5,1.5,.72,48,1,!1,-Math.PI*.35,Math.PI*.7),qe.lack,.6,.38,-.6),Me(h,new Ft(1.62,1.62,.05,48,1,!1,-Math.PI*.35,Math.PI*.7),qe.lack,.6,.76,-.6),Me(h,new un(1.52,.012,6,64,Math.PI*.7),Dt(v.farbe,1.6),.6,.5,-.6,!1).rotation.set(Math.PI/2,0,-Math.PI*.2),v.plaetze.push({x:.6,z:-.95},{x:-1.5,z:.45},{x:2.3,z:.7}),Me(h,Lt(.7,2.6,.25,.08),qe.lack,2.9,1.3,-2.4),Me(h,new un(.22,.02,8,48),Dt(hi,2.2),2.9,1.9,-2.26,!1),Me(h,new Fn(.06,16,12),Dt(hi,2.6),2.9,1.9,-2.26,!1),Qi(h,v,3.75,1.6,.9,1.9,1.05,-Math.PI/2,ws("HEUTE")),js(h,-2.3,1.4,Math.PI/2+.3),js(h,-.7,1.4,-Math.PI/2-.3),aa(h,-1.5,1.4,.38,.4),Xn(h,-3.5,2.5,v.farbe),Xn(h,3.55,2.55,v.farbe)}},qn=new Map;for(let h of Mi){let v=og(h.hue,.85,.6),y=Nf(h.id),P=Uf(h.id),M=new It;M.position.set(y.x,0,y.z),tn.add(M);let S={id:h.id,a:h,farbe:v,g:M,m:y,T:P,texturen:[],schirme:[],plaetze:[],dimm:[],kristalle:[],st:"",markiert:0,kanteMat:Eg(v,1.1)};S.dimm0=[];let F=new jn({color:791325,roughness:.38,metalness:.5,emissive:v,emissiveMap:Hf,emissiveIntensity:.28});S.boden=zi(Me(M,Lt(In-.1,.06,Ln-.1,.02),F,0,.03,0,!1)),S.boden.userData.raum=h.id,S.bodenMat=F,S.insel=sa(v,In*.95,Ln*.95,.18,.065),M.add(S.insel),Zf(M,S,P),Pg[h.id](M,S),S.dimm0=S.dimm.map(me=>me.opacity),S.sMat=Wf(vt(16758087)),S.saeule=zi(new Ge(new Ft(.55,.9,14,40,1,!0),S.sMat)),S.saeule.position.set(P.punkt.x,7.1,P.punkt.z),S.saeule.visible=!1,M.add(S.saeule),S.wartRing=zi(new Ge(new Xa(.8,.9,48),new yt({color:vt(16758087).multiplyScalar(1.6),transparent:!0,side:Pn,blending:Wt,depthWrite:!1}))),S.wartRing.rotation.x=-Math.PI/2,S.wartRing.position.set(P.punkt.x,.08,P.punkt.z),S.wartRing.visible=!1,M.add(S.wartRing);let Z=new L(y.x+P.punkt.x,.02,y.z+P.punkt.z),ne=Z.clone().setY(0).normalize().multiplyScalar(mc+.05).setY(.02);S.strom=new qt({uniforms:{uFarbe:{value:v.clone()},uT:bs,uFluss:{value:0},uHell:{value:0}},vertexShader:Rf,fragmentShader:MM,transparent:!0,depthWrite:!1,blending:Wt});let le=new Ge(new sn(Z.distanceTo(ne),.16).rotateX(-Math.PI/2),S.strom);le.position.copy(Z).lerp(ne,.5),le.position.y=.025,le.rotation.y=Math.atan2(-(ne.z-Z.z),ne.x-Z.x),tn.add(le),S.leitVon=Z,S.leitNach=ne,S.plaetze.length||S.plaetze.push({x:0,z:0}),qn.set(h.id,S)}tn.add(FM(tn)),X.shadowMap.needsUpdate=!0,so(_n);let ed=ui?260:700,co=new Float32Array(ed*3),Ac=ms(77);for(let h=0;h<ed;h++)co[h*3]=(Ac()-.5)*oi,co[h*3+1]=Ac()*6,co[h*3+2]=(Ac()-.5)*li;let td=new Xt;td.setAttribute("position",new bn(co,3));let Rc=new Ha(td,new Xr({map:na,color:7324927,size:.06,transparent:!0,opacity:.45,blending:Wt,depthWrite:!1}));_n.add(Rc),yc(Rc.material);let wn=(()=>{let h=new Fn(.3,48,32);h.scale(1,1.22,.95);let v=new Fn(.316,48,12,Math.PI/2-.85,1.7,1.2,.48);v.scale(1,1.22,.95);let y=new Fn(.303,48,12,Math.PI/2-.9,1.8,1.15,.58);return y.scale(1,1.22,.95),{koerper:h,visier:v,visRand:y,auge:new Fl(.028,.04,4,10),naht:new un(.296,.005,6,80),halo:new un(.17,.011,8,60),blob:new sn(.8,.8),pad:new Xa(.2,.235,40),hand:new Fn(.06,24,16),spitze:new Fn(.018,12,8),lack:new Ni({color:1780288,metalness:.55,roughness:.18,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.6}),visierMat:new Ni({color:66052,metalness:.2,roughness:.05,clearcoat:1,envMapIntensity:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),blobMat:new yt({map:kf,transparent:!0,depthWrite:!1})}})(),la=new Map,nd=(h,v,y)=>{let P=h+"|"+y;if(!la.has(P)){let M=y==="problem"?vt(16734810):y==="wartet"?vt(16758087):v;la.set(P,{rand:Gf(M.clone(),2.6,1.2),visRand:new yt({color:M.clone().multiplyScalar(1.3)}),auge:new yt({color:M.clone().multiplyScalar(2.6)}),naht:new yt({color:M.clone().multiplyScalar(1.6)}),halo:new yt({color:M.clone().multiplyScalar(2.2)}),pad:new yt({color:M.clone().multiplyScalar(1.5),transparent:!0,opacity:.7,side:Pn,blending:Wt,depthWrite:!1})})}return la.get(P)},Tn=new Map,sd=0,an=null,er=6,rd=new Set,Ig=0,ad={wartet:"wartet",problem:"problem",arbeitet:"arbeitet",wach:"bereit",bereit:"bereit"},ca=[],fo=new Map;for(let h of qn.values()){let v=n.createElement("div");v.className="abu-raum-et",v.style.setProperty("--h",Ki(h.farbe)),We.appendChild(v),h.etikett=v,h.etikPunkt=new L(h.m.x-In/2+.25,1.1,h.m.z+Ln/2-.25)}let Ts=n.createElement("div");Ts.className="abu-kern-et",Ts.textContent="BEREIT",We.appendChild(Ts);let Lg=new L(0,uc-1.95,0),Ng=[0,1].map(()=>{let h=n.createElement("div");return h.className="abu-blase",h.hidden=!0,We.appendChild(h),h}),go=new Map;try{n.fonts&&n.fonts.ready&&n.fonts.ready.then(()=>{if(!b&&ut){for(let h of Xf)h();Nc(),kt()}})}catch{}let fd=0,Uc=.42,ji={uebersicht:{az:[-.32,.32],el:[.3,.8],rast:[0],fuell:.97},kern:{az:[-.7,.7],el:[.3,.95],rast:[0],fuell:.9},raum:{az:[-.8,.8],el:[.42,1.1],rast:[-.5,0,.5],fuell:.98},platz:{az:[-.95,.95],el:[.32,.9],rast:[-.45,0,.45],fuell:.92}},dd={uebersicht:Uc,kern:.5,raum:.72,platz:.5},ua=["cs","mkt","ops","content","exec","social","sales","tech"].filter(h=>qn.has(h)),Ug=1.3,Dg=.78,zg=.72,Fg=1.36,ni=(h,v,y)=>new L(h,v,y),fa=h=>({c:h.c.clone(),p:h.p.map(v=>v.clone())}),Og=(h,v)=>{let y=fa(h);for(let P of y.p)P.sub(y.c).multiplyScalar(v).add(y.c);return y},Bg=(h,v)=>{let y=h.c.distanceToSquared(v.c);for(let P=0;P<h.p.length;P++)y=Math.max(y,h.p[P].distanceToSquared(v.p[P]));return y},zc=(h,v)=>Math.max(v[0],Math.min(v[1],h)),on={x0:-1,x1:1,y0:-1,y1:1},pa=!0,Fc=ni(0,0,0),xo=ni(0,0,0),md=ni(0,0,0),_o=ni(0,0,0),kg=ni(0,1,0),Rs=new Float64Array(24),vo={d:60,cx:0,cy:0},Fi=0,Oi=0,Cs="uebersicht",nn=3,U={stufe:"uebersicht",id:"",tour:!1,box:null,boxSoll:null,az:fd,azSoll:fd,el:Uc,elSoll:Uc,gummi:1,gummiSoll:1,parAz:0,parEl:0,parAzSoll:0,parElSoll:0,kreis:0,kreisPh:0,kreisAz:0,flug:null,d:60,sperre:0,ox:0,oy:0};U.box=ha("uebersicht"),U.boxSoll=fa(U.box);let yo=()=>r()&&!C,xd=(h,v)=>h.rast.reduce((y,P)=>Math.abs(P-v)<Math.abs(y-v)?P:y,h.rast[0]),Hg=new gi(new L(0,1,0),0),Vg=new L,Bc=new Zl,yd=new ge,ln=null,hn=null,$n=null,kc="",Yn=new Map,Gg=[...[...qn.values()].map(h=>h.boden),$f],ma=()=>(s.performance&&s.performance.now?s.performance.now():Date.now())/1e3,Wg=h=>h<.5?4*h*h*h:1-Math.pow(-2*h+2,3)/2,Xc=()=>Yn.size>0||!!$n||Rt.aktiv,bd=[1,.8,.65,.5],Bi=0,nr=0,qc=0,ir=0,bo=0,$c=1/0,Mo=!1,Yc=0,Md=!1,Sd=()=>Math.max(.75,Math.min(s.devicePixelRatio||1,ui?1.25:t.dprMax||1.75)*bd[Bi]),Xg=()=>!!(U.flug||Xc()||U.kreis>.002||Math.abs(U.azSoll-U.az)>.0015||Math.abs(U.elSoll-U.el)>.0015||Math.abs(U.gummiSoll-U.gummi)>.002||Math.abs(U.parAzSoll-U.parAz)>8e-4||Math.abs(U.parElSoll-U.parEl)>8e-4||Bg(U.box,U.boxSoll)>4e-4),Td=()=>{let[h,v]=[...Yn.values()];return{d:Math.hypot(v.x-h.x,v.y-h.y),w:Math.atan2(v.y-h.y,v.x-h.x),x:(h.x+v.x)/2,y:(h.y+v.y)/2}},Rd=h=>{Yn.delete(h.pointerId),ln=null,Yn.size<2&&(hn=null),Is()},Cd=h=>{h.pointerType==="mouse"&&!Ls&&(U.parAzSoll=0,U.parElSoll=0,kt())},Rt={aktiv:!1,achse:"",quer:0,az:0,el:0,gesperrt:!1,uhr:0},Id=h=>{h.preventDefault(),h.stopPropagation(),Ps(),$n={g0:U.gummiSoll,s0:1,az:U.azSoll,r0:0}},Ld=h=>{if(!$n)return;h.preventDefault(),h.stopPropagation();let v=Number(h.scale)||1,y=Number(h.rotation)||0;if(ga($n.g0*(v/$n.s0),h)){$n.s0=v,$n.g0=1,$n.az=U.azSoll,$n.r0=y;return}U.flug||(U.azSoll=As($n.az-(y-$n.r0)*Math.PI/180,ji[U.stufe].az)),kt()},Nd=h=>{h.preventDefault(),$n=null,Is()},Ls=!1,Ei=null,Eo=h=>{h.stopPropagation()};j.addEventListener("pointerdown",Eo),j.addEventListener("touchstart",Eo,{passive:!0}),j.addEventListener("pointerdown",Jc),j.addEventListener("pointermove",Qc),j.addEventListener("pointerup",jc),j.addEventListener("pointercancel",Rd),j.addEventListener("pointerleave",Cd),j.addEventListener("wheel",eu,{passive:!1}),j.addEventListener("gesturestart",Id),j.addEventListener("gesturechange",Ld),j.addEventListener("gestureend",Nd);let fi=0,es=0,wo=!0,Dd=!0,rr=typeof s.IntersectionObserver=="function"?new s.IntersectionObserver(h=>{Dd=h.some(v=>v.isIntersecting),kt()},{threshold:.01}):null;rr&&rr.observe(i);let ar=typeof s.ResizeObserver=="function"?new s.ResizeObserver(()=>{wo=!0,pa=!0,kt()}):null;ar&&ar.observe(l);let tu=()=>kt();n.addEventListener("visibilitychange",tu);let zd=!1,Fd=h=>{h.preventDefault(),zd=!0,fi&&s.cancelAnimationFrame(fi),fi=0,sr(!1),f&&(f.hidden=!1),j.style.visibility="hidden",We.hidden=!0};j.addEventListener("webglcontextlost",Fd);let qg=()=>{try{return n.documentElement.getAttribute("data-ruht")==="1"}catch{return!1}},or=typeof s.MutationObserver=="function"?new s.MutationObserver(()=>kt()):null;if(or)try{or.observe(n.documentElement,{attributes:!0,attributeFilter:["data-ruht"]})}catch{}Fe.push(()=>{rr&&rr.disconnect(),ar&&ar.disconnect(),or&&or.disconnect(),n.removeEventListener("visibilitychange",tu)});let Od=()=>!b&&!zd&&T&&Dd&&!n.hidden&&!qg(),nu=()=>{try{return!!(n.body&&n.body.classList.contains("friday-speaking"))}catch{return!1}},Bd=nu(),xa=typeof s.MutationObserver=="function"&&n.body?new s.MutationObserver(()=>{let h=nu();h!==Bd&&(Bd=h,kt())}):null;if(xa){try{xa.observe(n.body,{attributes:!0,attributeFilter:["class"]})}catch{}Fe.push(()=>xa.disconnect())}let kd={ruht:.45,extern:.25,ausfall:.2,wach:.75,arbeitet:1,braucht:1,problem:1},iu=vt(16758087),su=vt(16731469),fn=new L,ki=new L,$g=new L(0,uc,0);return Kc(),ru(0,!1),ut=!0,{weck:kt,flieg:_d,anflug:vd,freigeben:Wd,belegungAnwenden:ho,botengang:Pc,tafelnMalen:Nc,zoom:h=>{Ps(),!(h>1?Vc(null):Gc())&&(U.gummiSoll=h>1?1.16:.86,kt(),s.setTimeout(()=>{b||Is()},220))},frei:()=>{pa=!0,kt()},gyro:Ud,gyroAn:()=>Ls,kamera:()=>({stufe:U.stufe,id:U.id,tour:U.tour,fliegt:!!U.flug,az:Number(U.az.toFixed(3)),el:Number(U.el.toFixed(3)),gummi:Number(U.gummi.toFixed(3)),d:Number(U.d.toFixed(2)),frei:{...on}}),markiere:h=>{kc!==(h||"")&&(kc=h||"",kt())},figurenZahl:()=>Tn.size,leistung:()=>({dpr:Number(Sd().toFixed(2)),stufe:Bi,taktMs:Math.round(ir)})}}catch(ui){for(let vt of Fe)try{vt()}catch{}try{j&&j.parentNode&&j.parentNode.removeChild(j)}catch{}try{We.parentNode&&We.parentNode.removeChild(We)}catch{}for(let vt of pe)try{vt.dispose()}catch{}try{X.dispose(),X.forceContextLoss()}catch{}return s&&s.console&&s.console.warn&&s.console.warn("[agentenBuero] 3D-Aufbau gescheitert:",ui&&ui.message),null}}return Ae(),{setView(X,j){if(b)return;let pe=X&&Array.isArray(X.events)?X.events:[],Fe=X&&X.completeness&&Array.isArray(X.completeness.sources)?X.completeness.sources:[];H={events:pe,quellen:Fe},B=tM(X),d=O(),I=X&&Number(X.generatedAt)||j&&Number(j.now)||Date.now(),x=aM(pe,500),_=!!(j&&j.unvollstaendig);let ut=sM(X&&Array.isArray(X.allEvents)?X.allEvents:pe,J,I).filter(We=>!We.id||pe.some(Ot=>Ot.id===We.id));te(ut)},setArbeitsliste(X){if(b)return;let j=X&&typeof X=="object"?X:null,pe=R;R=j&&(j.daten||j.fehler||j.laedt)?Jb(j.daten,{fehler:j.fehler,teil:j.teil,laedt:j.laedt,aufgabenBlind:j.aufgabenBlind}):null,R&&(R.laedt&&!(pe&&pe.laedt)||!w)&&(w=Date.now()),H&&(d=O(),te([]))},erklaeren(X){return b||!o?!1:(V.wunsch={kurz:!!(X&&X.kurz)},Te(),!0)},setSichtbar(X){let j=T;T=!!X,T?!j&&!C&&(k&&m==="etage"&&!g&&k.anflug(),V.wunsch?Te():ce()):(V.wunsch=null,V.listeTimer&&s&&(s.clearTimeout(V.listeTimer),V.listeTimer=0),V.an||V.einzel?xt(!0):gt()),He(),Ce(),k&&k.weck()},setVorschau(X){let j=!!X;j===C||b||(C=j,C?(V.wunsch=null,V.listeTimer&&s&&(s.clearTimeout(V.listeTimer),V.listeTimer=0),V.an||V.einzel?xt(!0):gt(),g="",Ae(),m!=="etage"?Nt("etage"):k&&k.flieg("uebersicht")):(k&&m==="etage"&&!g&&k.anflug(),T&&(V.wunsch?Te():ce())),k&&k.frei(),He(),Ce(),k&&k.weck())},destroy(){if(!b){if(xt(!0),gt(),b=!0,He(),_e(),he.gen++,Ee.clear(),V.listeTimer&&s&&(s.clearTimeout(V.listeTimer),V.listeTimer=0),V.wunsch=null,n.removeEventListener("visibilitychange",bt),i.removeEventListener("click",Ne),i.removeEventListener("pointerdown",Ye),i.removeEventListener("pointerover",Ie),i.removeEventListener("focusin",Ie),k){try{k.freigeben()}catch{}k=null}i.innerHTML=""}},snapshot:()=>({webgl:!!k,leistung:k&&k.leistung?k.leistung():null,kamera:k&&k.kamera?k.kamera():null,modus:m,auswahl:g,sichtbar:T,vorschau:C,figuren:k?k.figurenZahl():0,kopf:dc(d).text,tour:m==="fuehrung"?G.i:-1,erzaehlt:V.an})}}var Mg=[{vor:172,source:"chat",ton:"done",titel:"Friday hat das Morgen-Briefing gehalten"},{vor:160,source:"calendar",ton:"observed",titel:"Drei Termine heute, einer davon neu"},{vor:148,source:"mission",ton:"done",titel:"Nacht-Coder: Tests der Buchungsstrecke sind gr\xFCn"},{vor:131,source:"ads",ton:"done",titel:"Kampagne \u201EHerbst-Webinar\u201C ausgewertet: Kosten pro Lead gesunken"},{vor:118,source:"crm",ton:"done",titel:"Lead aus dem Quiz-Funnel angelegt und zugeordnet"},{vor:104,source:"whatsapp",ton:"done",titel:"Friday hat den WhatsApp-Verlauf mit Studio Nord verdichtet",count:3},{vor:92,source:"tasks",ton:"done",titel:"Zusage an Kunde Brandt als Aufgabe mit Frist angelegt"},{vor:81,source:"content",ton:"done",titel:"Reel-Skript \u201E3 Fehler im Onboarding\u201C ist fertig"},{vor:67,source:"instagram",ton:"done",titel:"Kommentare unter dem letzten Reel beantwortet",count:5},{vor:55,source:"mail",ton:"observed",titel:"Neue Anfrage \xFCber das Kontaktformular erfasst"},{vor:43,source:"system",ton:"observed",titel:"Alle Dienste erreichbar, Sicherung der Nacht vollst\xE4ndig"},{vor:31,source:"slack",ton:"done",titel:"Friday hat die Slack-Lage im Team-Kanal durchgesehen"},{vor:22,source:"crm",ton:"done",titel:"Termin mit M. Keller vorgeschlagen und best\xE4tigt"},{vor:12,source:"commitments",ton:"observed",titel:"Offene Zusage aus dem Kundencall erkannt"},{vor:6,source:"ads",ton:"observed",titel:"Neue Anzeige im Werbekonto gesehen"}],Sg=[{source:"content",ton:"running",titel:"Karussell \u201E5 Automationen\u201C wird gebaut",lauf:"Karussell \u201E5 Automationen\u201C liegt zur Freigabe bereit"},{source:"whatsapp",ton:"done",titel:"Friday hat eine WhatsApp-Anfrage beantwortet"},{source:"crm",ton:"observed",titel:"Neuer Lead aus der Anzeige \u201EQuiz \xB7 Broad\u201C"},{source:"ads",ton:"running",titel:"Wochenbericht der Anzeigen wird geschrieben",lauf:"Wochenbericht der Anzeigen ist fertig"},{source:"chat",ton:"done",titel:"Friday hat den Call um 15 Uhr vorbereitet"},{source:"mission",ton:"running",titel:"Nacht-Coder baut den Export f\xFCr die Buchhaltung",lauf:"Export f\xFCr die Buchhaltung gebaut und gepr\xFCft"},{source:"tasks",ton:"done",titel:"Rechnungslauf f\xFCr diese Woche vorbereitet"},{source:"instagram",ton:"observed",titel:"Reel von heute fr\xFCh: Reichweite \xFCber dem Schnitt"},{source:"mail",ton:"done",titel:"Friday hat drei Mails sortiert und eine beantwortet",count:3},{source:"crm",ton:"done",titel:"Follow-up an zwei offene Leads geschickt",count:2},{source:"system",ton:"done",titel:"W\xE4chter: Zahlungseingang mit dem CRM abgeglichen"},{source:"slack",ton:"observed",titel:"Frage im Team-Kanal erkannt und zugeordnet"},{source:"content",ton:"done",titel:"Drei Hook-Varianten f\xFCr das n\xE4chste Reel geschrieben",count:3},{source:"calendar",ton:"observed",titel:"Termin verschoben, Teilnehmer informiert"}],ta=[{id:"demo-wa",typ:"wa",titel:"Antwort an Lena von Studio Nord: Termin am Donnerstag",token:"demo",aktionen:["approve","reject"],knopf:"Senden",detail:{entwurf:"Hi Lena, Donnerstag um 10 Uhr passt. Den Link zum Call schicke ich dir gleich mit."},frage:{art:"wa",titel:"Diese Antwort senden?",ziel:"WhatsApp \xB7 Lena, Studio Nord",text:"Hi Lena, Donnerstag um 10 Uhr passt. Den Link zum Call schicke ich dir gleich mit.",ja:"Senden"},danach:{source:"whatsapp",ton:"done",titel:"Antwort an Lena von Studio Nord gesendet"}},{id:"demo-karussell",typ:"karussell",titel:"Karussell \u201E5 Automationen, die sofort Zeit sparen\u201C einplanen",token:"demo",aktionen:["approve","reject"],knopf:"Einplanen",detail:{},frage:{art:"karussell",titel:"Dieses Karussell einplanen?",ziel:"Instagram \xB7 morgen, 18 Uhr",text:"5 Automationen, die sofort Zeit sparen \u2013 sieben Folien, Text und Bilder gepr\xFCft.",ja:"Einplanen"},danach:{source:"content",ton:"done",titel:"Karussell f\xFCr morgen, 18 Uhr eingeplant"}}];function VM(i=Date.now){let e=0,t=0,n=Mg.map(l=>({id:`b${++e}`,source:l.source,statusGroup:l.ton,occurredAt:i()-l.vor*6e4,title:l.titel,count:l.count})),s=ta.map(l=>l.id),r=[],a=[],o=(l,c)=>{let u={id:`v${++e}`,source:l.source,statusGroup:l.ton,occurredAt:i(),title:l.titel,count:l.count,...c};return n=[...n,u].slice(-60),u};return{sicht:()=>({events:n,allEvents:n,completeness:{sources:[]},generatedAt:i(),filters:{}}),liste:()=>({daten:{entscheidungen:ta.filter(l=>s.includes(l.id)).map(l=>({id:l.id,typ:l.typ,titel:l.titel,token:l.token,aktionen:l.aktionen,knopf:l.knopf,detail:l.detail})),aufgaben:[{id:"a1"},{id:"a2"},{id:"mission:1",art:"mission"}]}}),takt:()=>{let l=a.findIndex(u=>u.um<=i());if(l>=0){let[u]=a.splice(l,1);return n=[...n,{...u.v,id:`v${++e}`,occurredAt:i()}].slice(-60),!0}let c=Sg[t++%Sg.length];if(c.lauf){let u=`k${e+1}`,f=o(c,{correlationId:u});a.push({um:i()+11e3,v:{...f,statusGroup:"done",title:c.lauf}})}else o(c);return!0},frage:l=>{let c=ta.find(u=>u.id===l&&s.includes(l));return c?{...c.frage,nein:"Abbrechen",zusatz:"Beispiel \u2013 es wird nichts wirklich gesendet."}:null},erledige:(l,c)=>{let u=ta.find(f=>f.id===l&&s.includes(l));return u?(s=s.filter(f=>f!==l),c==="approve"&&(r.push(l),o(u.danach)),!0):!1},neuAuflegen:()=>{s=ta.map(l=>l.id),r=[]},ruhe:()=>{e=0,t=0,a.length=0,n=Mg.map(l=>({id:`b${++e}`,source:l.source,statusGroup:l.ton,occurredAt:i()-l.vor*6e4,title:l.titel,count:l.count}));for(let l of r){let c=ta.find(u=>u.id===l);c&&o(c.danach)}},offen:()=>s.length}}var Df={"Stand jetzt: eine Antwort ist fertig formuliert und wartet auf dein Okay, eine Sache braucht deine Entscheidung und in deiner Arbeitsliste stehen drei offene Aufgaben. Heute waren es insgesamt 21 Vorg\xE4nge.":"s-5b2d72c461.mp3","Customer Success. Hier liest und beantwortet ECHO mit seinem Team WhatsApp, Slack, Mails und Direktnachrichten. Eine Antwort ist fertig formuliert und wartet auf dein Okay. Zuletzt: Friday hat die Slack-Lage im Team-Kanal durchgesehen.":"s-f6006a775d.mp3","Content. Hier entstehen bei PIXEL Reels, Karussells und Beitr\xE4ge. Eine Sache braucht deine Entscheidung. Zuletzt: Reel-Skript \u201E3 Fehler im Onboarding\u201C ist fertig.":"s-db0c0a9c5a.mp3","Social Media. Hier k\xFCmmert sich LUMA um Feed, Reichweite und Community. Eine eigene Quelle ist hier noch nicht angebunden. Gerade ist hier nichts offen. Heute wurden 5 Sachen erledigt. Zuletzt: Kommentare unter dem letzten Reel beantwortet.":"s-3cff7eee87.mp3","Marketing. Hier plant NOVA Kampagnen und beh\xE4lt die Anzeigen im Blick. Gerade ist hier nichts offen. Heute wurde eine Sache erledigt. Zuletzt: Neue Anzeige im Werbekonto gesehen.":"s-d8b834e4e0.mp3","Operations. Hier h\xE4lt ATLAS deine Aufgaben, Zusagen und Freigaben zusammen. Zwei Aufgaben sind offen. Zuletzt: Offene Zusage aus dem Kundencall erkannt.":"s-efed410ef0.mp3","Tech. Hier laufen bei BOLT Missionen, der Nacht-Coder, die Dienste und die Alarme. Eine Aufgabe ist offen. Zuletzt: Alle Dienste erreichbar, Sicherung der Nacht vollst\xE4ndig.":"s-1a6de68995.mp3","Sales. Hier pflegt VEGA Kontakte, Leads und Kunden im CRM. Gerade ist hier nichts offen. Heute wurden 2 Sachen erledigt. Zuletzt: Termin mit M. Keller vorgeschlagen und best\xE4tigt.":"s-183f70355b.mp3","Executive Office. Hier im Chefb\xFCro sitzt IRIS bei unseren Gespr\xE4chen, deinem Kalender und deinen Calls. Gerade ist hier nichts offen. Heute wurde eine Sache erledigt. Zuletzt: Drei Termine heute, einer davon neu.":"s-fd7f52ea6d.mp3","Willkommen im Mindspace. In der Mitte bin ich, mein Kern. Um mich herum arbeiten acht Abteilungen wie in einer Firma: Customer Success, Marketing, Operations, Tech, Content, Sales, Social Media und das Executive Office, jede mit eigenem Agenten. Leuchtet eine Leitung, meldet mir die Abteilung gerade etwas. Eine goldene Lichts\xE4ule hei\xDFt: Da wartet etwas auf dich. Rot hei\xDFt: Da hakt es.":"s-90fd3f36de.mp3","Wenn du mehr wissen willst, tipp einfach eine Abteilung an.":"s-e7dd142541.mp3"};var WM=new URL("./stimme/",import.meta.url).href,zf="Wenn du mehr wissen willst, tipp einfach eine Abteilung an.",XM=260;function qM({einleitung:i}={}){let e=new Map,t=0,n=null,s=null;function r(d){let x=String(d||"").replace(/\s+/g," ").trim(),_=[],g=[];i&&x.startsWith(i+" ")&&(_.push(i),x=x.slice(i.length+1)),x.endsWith(" "+zf)&&(g.push(zf),x=x.slice(0,-zf.length-1));let m=[..._,x,...g].map(T=>Df[T]);return m.every(Boolean)?m:null}function a(d,x){if(!e.has(x)){let _=fetch(WM+x).then(g=>{if(!g.ok)throw new Error("Aufnahme fehlt");return g.arrayBuffer()}).then(g=>new Promise((m,T)=>{let b=d.decodeAudioData(g,m,T);b&&b.catch&&b.catch(T)}));_.catch(()=>e.delete(x)),e.set(x,_)}return e.get(x)}let o=(d,x)=>new Promise(_=>{let g=d.createBufferSource();g.buffer=x,Vm(g),n=g,s=_,g.onended=()=>{n===g&&(n=null,s=null),_()},g.start()}),l=d=>new Promise(x=>setTimeout(x,d));function c(){t++;let d=n,x=s;if(n=null,s=null,d)try{d.onended=null,d.stop()}catch{}x&&x()}async function u(d){let x=r(d);if(!x)return{ok:!1,reason:"unbekannt"};let _=Ka();if(!_)return{ok:!1,reason:"kein_ton"};if(_.state!=="running")try{await _.resume()}catch{}if(_.state!=="running")return{ok:!1,reason:"geste"};c();let g=t,m=!1;for(let T of x){let b;try{b=await a(_,T)}catch{return{ok:!1,spoken:m,reason:"netz"}}if(g!==t)return{ok:!1,spoken:m,reason:"superseded"};if(m&&(await l(XM),g!==t))return{ok:!1,spoken:!0,reason:"superseded"};if(await o(_,b),m=!0,g!==t)return{ok:!1,spoken:!0,reason:"superseded"}}return{ok:!0,spoken:!0}}function f(){let d=Ka();if(d){Wm();try{let x=d.createBufferSource();x.buffer=d.createBuffer(1,1,22050),x.connect(d.destination),x.start()}catch{}}}function p(d){let x=Ka();if(!x)return;let _=d?r(d)||[]:[],g=[...new Set(Object.values(Df))].filter(m=>!_.includes(m));(async()=>{for(let m of[..._,...g])try{await a(x,m)}catch{}})()}return{sprich:u,stumm:c,wecken:f,vorladen:p,laeuft:()=>!!n,kennt:d=>!!r(d)}}export{Mi as BUERO_ABTEILUNGEN,gg as BUERO_EINLEITUNG,HM as createAgentenBuero,VM as erstelleDrehbuch,qM as erstelleStimme};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
