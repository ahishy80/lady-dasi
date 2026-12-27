/* 3D window of the game. uses three.js r162, MIT licence, Copyright 2010-2024 three.js authors */
var SEA3D=(()=>{var Wc=Object.defineProperty;var Uf=Object.getOwnPropertyDescriptor;var Nf=Object.getOwnPropertyNames;var Ff=Object.prototype.hasOwnProperty;var zf=(s,t)=>{for(var e in t)Wc(s,e,{get:t[e],enumerable:!0})},Of=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Nf(t))!Ff.call(s,i)&&i!==e&&Wc(s,i,{get:()=>t[i],enumerable:!(n=Uf(t,i))||n.enumerable});return s};var Bf=s=>Of(Wc({},"__esModule",{value:!0}),s);var nv={};zf(nv,{ok:()=>Co,open:()=>ev});var kf=0,tu=1,Vf=2;var kd=1,Mh=2,is=3,Ls=0,ln=1,ie=2,Ui=0,Jr=1,eu=2,nu=3,iu=4,bh=5,sr=100,Gf=101,Hf=102,su=103,ru=104,wh=200,Sh=201,Wf=202,Xf=203,Ho=204,Wo=205,qf=206,Yf=207,Zf=208,$f=209,Jf=210,Kf=211,jf=212,Qf=213,tp=214,ep=0,np=1,ip=2,ja=3,sp=4,rp=5,op=6,ap=7,Vd=0,cp=1,lp=2,Ni=0,hp=1,up=2,dp=3,fp=4,pp=5,mp=6,gp=7,ou="attached",xp="detached",Gd=300,Qr=301,to=302,Pl=303,Il=304,Rc=306,Xo=1e3,wi=1001,Ll=1002,an=1003,au=1004;var Lo=1005;var nn=1006,Xc=1007;var ss=1008;var Fi=1009,vp=1010,_p=1011,Eh=1012,Hd=1013,Is=1014,Si=1015,cr=1016,Wd=1017,Xd=1018,or=1020,yp=1021,An=1023,Mp=1024,bp=1025,ar=1026,eo=1027,qd=1028,Yd=1029,wp=1030,Zd=1031,$d=1033,qc=33776,Yc=33777,Zc=33778,$c=33779,cu=35840,lu=35841,hu=35842,uu=35843,Jd=36196,du=37492,fu=37496,pu=37808,mu=37809,gu=37810,xu=37811,vu=37812,_u=37813,yu=37814,Mu=37815,bu=37816,wu=37817,Su=37818,Eu=37819,Au=37820,Tu=37821,Jc=36492,Cu=36494,Ru=36495,Sp=36283,Pu=36284,Iu=36285,Lu=36286;var Qa=2300,tc=2301,Kc=2302,Du=2400,Uu=2401,Nu=2402;var Ep=3200,Ap=3201,Kd=0,Tp=1,Ps="",Li="srgb",Bi="srgb-linear",Ah="display-p3",Pc="display-p3-linear",ec="linear",Se="srgb",nc="rec709",ic="p3";var Rr=7680;var Fu=519,Cp=512,Rp=513,Pp=514,jd=515,Ip=516,Lp=517,Dp=518,Up=519,zu=35044;var sc="300 es",Dl=1035,rs=2e3,rc=2001,Ds=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jc=Math.PI/180,Ul=180/Math.PI;function fr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[s&255]+mn[s>>8&255]+mn[s>>16&255]+mn[s>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function cn(s,t,e){return Math.max(t,Math.min(e,s))}function Np(s,t){return(s%t+t)%t}function Qc(s,t,e){return(1-e)*s+e*t}function Ou(s){return(s&s-1)===0&&s!==0}function Nl(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Do(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function zn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var _t=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],g=n[8],v=i[0],m=i[3],p=i[6],_=i[1],x=i[4],y=i[7],b=i[2],w=i[5],S=i[8];return r[0]=o*v+a*_+c*b,r[3]=o*m+a*x+c*w,r[6]=o*p+a*y+c*S,r[1]=l*v+h*_+f*b,r[4]=l*m+h*x+f*w,r[7]=l*p+h*y+f*S,r[2]=d*v+u*_+g*b,r[5]=d*m+u*x+g*w,r[8]=d*p+u*y+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,g=e*f+n*d+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=d*v,t[4]=(h*e-i*c)*v,t[5]=(i*r-a*e)*v,t[6]=u*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(tl.makeScale(t,e)),this}rotate(t){return this.premultiply(tl.makeRotation(-t)),this}translate(t,e){return this.premultiply(tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},tl=new Qt;function Qd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function oc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Fp(){let s=oc("canvas");return s.style.display="block",s}var Bu={};function zp(s){s in Bu||(Bu[s]=!0,console.warn(s))}var ku=new Qt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Vu=new Qt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),wa={[Bi]:{transfer:ec,primaries:nc,toReference:s=>s,fromReference:s=>s},[Li]:{transfer:Se,primaries:nc,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Pc]:{transfer:ec,primaries:ic,toReference:s=>s.applyMatrix3(Vu),fromReference:s=>s.applyMatrix3(ku)},[Ah]:{transfer:Se,primaries:ic,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Vu),fromReference:s=>s.applyMatrix3(ku).convertLinearToSRGB()}},Op=new Set([Bi,Pc]),pe={enabled:!0,_workingColorSpace:Bi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Op.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=wa[t].toReference,i=wa[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return wa[s].primaries},getTransfer:function(s){return s===Ps?ec:wa[s].transfer}};function Kr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function el(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Pr,ac=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Pr===void 0&&(Pr=oc("canvas")),Pr.width=t.width,Pr.height=t.height;let n=Pr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Pr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Kr(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kr(e[n]/255)*255):e[n]=Kr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bp=0,cc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=fr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(nl(i[o].image)):r.push(nl(i[o]))}else r=nl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function nl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ac.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kp=0,Kn=class s extends Ds{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=wi,i=wi,r=nn,o=ss,a=An,c=Fi,l=s.DEFAULT_ANISOTROPY,h=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=fr(),this.name="",this.source=new cc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xo:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case Ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xo:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case Ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=Gd;Kn.DEFAULT_ANISOTROPY=1;var me=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,y=(u+1)/2,b=(p+1)/2,w=(h+d)/4,S=(f+v)/4,A=(g+m)/4;return x>y&&x>b?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=w/n,r=S/n):y>b?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=A/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=S/r,i=A/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-v)/_,this.z=(d-h)/_,this.w=Math.acos((l+u+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fl=class extends Ds{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new Kn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new cc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends Fl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},lc=class extends Kn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zl=class extends Kn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3],d=r[o+0],u=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=v;return}if(f!==v||c!==d||l!==u||h!==g){let m=1-a,p=c*d+l*u+h*g+f*v,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let b=Math.sqrt(x),w=Math.atan2(b,p*_);m=Math.sin(m*w)/b,a=Math.sin(a*w)/b}let y=a*_;if(c=c*m+d*y,l=l*m+u*y,h=h*m+g*y,f=f*m+v*y,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=b,l*=b,h*=b,f*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],f=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*u-l*d,t[e+1]=c*g+h*d+l*f-a*u,t[e+2]=l*g+h*u+a*d-c*f,t[e+3]=h*g-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),f=a(r/2),d=c(n/2),u=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"YZX":this._x=d*h*f+l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f-d*u*g;break;case"XZY":this._x=d*h*f-l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-i)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-l)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-i)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(cn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=i+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return il.copy(this).projectOnVector(t),this.sub(il)}reflect(t){return this.sub(il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new G,Gu=new oe,zi=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(t.matrixWorld),this.union(Sa)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Uo),Ea.subVectors(this.max,Uo),Ir.subVectors(t.a,Uo),Lr.subVectors(t.b,Uo),Dr.subVectors(t.c,Uo),Ss.subVectors(Lr,Ir),Es.subVectors(Dr,Lr),Ks.subVectors(Ir,Dr);let e=[0,-Ss.z,Ss.y,0,-Es.z,Es.y,0,-Ks.z,Ks.y,Ss.z,0,-Ss.x,Es.z,0,-Es.x,Ks.z,0,-Ks.x,-Ss.y,Ss.x,0,-Es.y,Es.x,0,-Ks.y,Ks.x,0];return!sl(e,Ir,Lr,Dr,Ea)||(e=[1,0,0,0,1,0,0,0,1],!sl(e,Ir,Lr,Dr,Ea))?!1:(Aa.crossVectors(Ss,Es),e=[Aa.x,Aa.y,Aa.z],sl(e,Ir,Lr,Dr,Ea))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ji=[new G,new G,new G,new G,new G,new G,new G,new G],_i=new G,Sa=new zi,Ir=new G,Lr=new G,Dr=new G,Ss=new G,Es=new G,Ks=new G,Uo=new G,Ea=new G,Aa=new G,js=new G;function sl(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){js.fromArray(s,r);let a=i.x*Math.abs(js.x)+i.y*Math.abs(js.y)+i.z*Math.abs(js.z),c=t.dot(js),l=e.dot(js),h=n.dot(js);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Vp=new zi,No=new G,rl=new G,Oi=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;No.subVectors(t,this.center);let e=No.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(No,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(No.copy(t.center).add(rl)),this.expandByPoint(No.copy(t.center).sub(rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qi=new G,ol=new G,Ta=new G,As=new G,al=new G,Ca=new G,cl=new G,qo=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ol.copy(t).add(e).multiplyScalar(.5),Ta.copy(e).sub(t).normalize(),As.copy(this.origin).sub(ol);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ta),a=As.dot(this.direction),c=-As.dot(Ta),l=As.lengthSq(),h=Math.abs(1-o*o),f,d,u,g;if(h>0)if(f=o*c-a,d=o*a-c,g=r*h,f>=0)if(d>=-g)if(d<=g){let v=1/h;f*=v,d*=v,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(ol).addScaledVector(Ta,d),u}intersectSphere(t,e){Qi.subVectors(t.center,this.origin);let n=Qi.dot(this.direction),i=Qi.dot(Qi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,i,r){al.subVectors(e,t),Ca.subVectors(n,t),cl.crossVectors(al,Ca);let o=this.direction.dot(cl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;As.subVectors(this.origin,t);let c=a*this.direction.dot(Ca.crossVectors(As,Ca));if(c<0)return null;let l=a*this.direction.dot(al.cross(As));if(l<0||c+l>o)return null;let h=-a*As.dot(cl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class s{constructor(t,e,n,i,r,o,a,c,l,h,f,d,u,g,v,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,f,d,u,g,v,m)}set(t,e,n,i,r,o,a,c,l,h,f,d,u,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ur.setFromMatrixColumn(t,0).length(),r=1/Ur.setFromMatrixColumn(t,1).length(),o=1/Ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,g=a*h,v=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,u=c*f,g=l*h,v=l*f;e[0]=d+v*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,u=c*f,g=l*h,v=l*f;e[0]=d-v*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,u=o*f,g=a*h,v=a*f;e[0]=c*h,e[4]=g*l-u,e[8]=d*l+v,e[1]=c*f,e[5]=v*l+d,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-d*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+g,e[10]=d-v*f}else if(t.order==="XZY"){let d=o*c,u=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+v,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gp,t,Hp)}lookAt(t,e,n){let i=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Ts.crossVectors(n,$n),Ts.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Ts.crossVectors(n,$n)),Ts.normalize(),Ra.crossVectors($n,Ts),i[0]=Ts.x,i[4]=Ra.x,i[8]=$n.x,i[1]=Ts.y,i[5]=Ra.y,i[9]=$n.y,i[2]=Ts.z,i[6]=Ra.z,i[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],x=n[7],y=n[11],b=n[15],w=i[0],S=i[4],A=i[8],R=i[12],M=i[1],E=i[5],I=i[9],z=i[13],P=i[2],O=i[6],L=i[10],k=i[14],Y=i[3],$=i[7],nt=i[11],rt=i[15];return r[0]=o*w+a*M+c*P+l*Y,r[4]=o*S+a*E+c*O+l*$,r[8]=o*A+a*I+c*L+l*nt,r[12]=o*R+a*z+c*k+l*rt,r[1]=h*w+f*M+d*P+u*Y,r[5]=h*S+f*E+d*O+u*$,r[9]=h*A+f*I+d*L+u*nt,r[13]=h*R+f*z+d*k+u*rt,r[2]=g*w+v*M+m*P+p*Y,r[6]=g*S+v*E+m*O+p*$,r[10]=g*A+v*I+m*L+p*nt,r[14]=g*R+v*z+m*k+p*rt,r[3]=_*w+x*M+y*P+b*Y,r[7]=_*S+x*E+y*O+b*$,r[11]=_*A+x*I+y*L+b*nt,r[15]=_*R+x*z+y*k+b*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*f-i*l*f-r*a*d+n*l*d+i*a*u-n*c*u)+v*(+e*c*u-e*l*d+r*o*d-i*o*u+i*l*h-r*c*h)+m*(+e*l*f-e*a*u-r*o*f+n*o*u+r*a*h-n*l*h)+p*(-i*a*h-e*c*f+e*a*d+i*o*f-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=f*m*l-v*d*l+v*c*u-a*m*u-f*c*p+a*d*p,x=g*d*l-h*m*l-g*c*u+o*m*u+h*c*p-o*d*p,y=h*v*l-g*f*l+g*a*u-o*v*u-h*a*p+o*f*p,b=g*f*c-h*v*c-g*a*d+o*v*d+h*a*m-o*f*m,w=e*_+n*x+i*y+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return t[0]=_*S,t[1]=(v*d*r-f*m*r-v*i*u+n*m*u+f*i*p-n*d*p)*S,t[2]=(a*m*r-v*c*r+v*i*l-n*m*l-a*i*p+n*c*p)*S,t[3]=(f*c*r-a*d*r-f*i*l+n*d*l+a*i*u-n*c*u)*S,t[4]=x*S,t[5]=(h*m*r-g*d*r+g*i*u-e*m*u-h*i*p+e*d*p)*S,t[6]=(g*c*r-o*m*r-g*i*l+e*m*l+o*i*p-e*c*p)*S,t[7]=(o*d*r-h*c*r+h*i*l-e*d*l-o*i*u+e*c*u)*S,t[8]=y*S,t[9]=(g*f*r-h*v*r-g*n*u+e*v*u+h*n*p-e*f*p)*S,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*p+e*a*p)*S,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*u-e*a*u)*S,t[12]=b*S,t[13]=(h*v*i-g*f*i+g*n*d-e*v*d-h*n*m+e*f*m)*S,t[14]=(g*a*i-o*v*i-g*n*c+e*v*c+o*n*m-e*a*m)*S,t[15]=(o*f*i-h*a*i+h*n*c-e*f*c-o*n*d+e*a*d)*S,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,g=r*f,v=o*h,m=o*f,p=a*f,_=c*l,x=c*h,y=c*f,b=n.x,w=n.y,S=n.z;return i[0]=(1-(v+p))*b,i[1]=(u+y)*b,i[2]=(g-x)*b,i[3]=0,i[4]=(u-y)*w,i[5]=(1-(d+p))*w,i[6]=(m+_)*w,i[7]=0,i[8]=(g+x)*S,i[9]=(m-_)*S,i[10]=(1-(d+v))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Ur.set(i[0],i[1],i[2]).length(),o=Ur.set(i[4],i[5],i[6]).length(),a=Ur.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],yi.copy(this);let l=1/r,h=1/o,f=1/a;return yi.elements[0]*=l,yi.elements[1]*=l,yi.elements[2]*=l,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=f,yi.elements[9]*=f,yi.elements[10]*=f,e.setFromRotationMatrix(yi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=rs){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),u,g;if(a===rs)u=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===rc)u=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=rs){let c=this.elements,l=1/(e-t),h=1/(n-i),f=1/(o-r),d=(e+t)*l,u=(n+i)*h,g,v;if(a===rs)g=(o+r)*f,v=-2*f;else if(a===rc)g=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ur=new G,yi=new zt,Gp=new G(0,0,0),Hp=new G(1,1,1),Ts=new G,Ra=new G,$n=new G,Hu=new zt,Wu=new oe,Ve=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(cn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-cn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(cn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wu.setFromEuler(this),this.setFromQuaternion(Wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ve.DEFAULT_ORDER="XYZ";var hc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wp=0,Xu=new G,Nr=new oe,ts=new zt,Pa=new G,Fo=new G,Xp=new G,qp=new oe,qu=new G(1,0,0),Yu=new G(0,1,0),Zu=new G(0,0,1),Yp={type:"added"},Zp={type:"removed"},ll={type:"childadded",child:null},hl={type:"childremoved",child:null},vn=class s extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new G,e=new Ve,n=new oe,i=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new zt},normalMatrix:{value:new Qt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.premultiply(Nr),this}rotateX(t){return this.rotateOnAxis(qu,t)}rotateY(t){return this.rotateOnAxis(Yu,t)}rotateZ(t){return this.rotateOnAxis(Zu,t)}translateOnAxis(t,e){return Xu.copy(t).applyQuaternion(this.quaternion),this.position.add(Xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qu,t)}translateY(t){return this.translateOnAxis(Yu,t)}translateZ(t){return this.translateOnAxis(Zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pa.copy(t):Pa.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Fo,Pa,this.up):ts.lookAt(Pa,Fo,this.up),this.quaternion.setFromRotationMatrix(ts),i&&(ts.extractRotation(i.matrixWorld),Nr.setFromRotationMatrix(ts),this.quaternion.premultiply(Nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Yp),ll.child=t,this.dispatchEvent(ll),ll.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zp),hl.child=t,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,t,Xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,qp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};vn.DEFAULT_UP=new G(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mi=new G,es=new G,ul=new G,ns=new G,Fr=new G,zr=new G,$u=new G,dl=new G,fl=new G,pl=new G,qr=class s{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Mi.subVectors(t,e),i.cross(Mi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Mi.subVectors(i,e),es.subVectors(n,e),ul.subVectors(t,e);let o=Mi.dot(Mi),a=Mi.dot(es),c=Mi.dot(ul),l=es.dot(es),h=es.dot(ul),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,ns)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ns.x),c.addScaledVector(o,ns.y),c.addScaledVector(a,ns.z),c)}static isFrontFacing(t,e,n,i){return Mi.subVectors(n,e),es.subVectors(t,e),Mi.cross(es).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),Mi.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Fr.subVectors(i,n),zr.subVectors(r,n),dl.subVectors(t,n);let c=Fr.dot(dl),l=zr.dot(dl);if(c<=0&&l<=0)return e.copy(n);fl.subVectors(t,i);let h=Fr.dot(fl),f=zr.dot(fl);if(h>=0&&f<=h)return e.copy(i);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Fr,o);pl.subVectors(t,r);let u=Fr.dot(pl),g=zr.dot(pl);if(g>=0&&u<=g)return e.copy(r);let v=u*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(zr,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return $u.subVectors(r,i),a=(f-h)/(f-h+(u-g)),e.copy(i).addScaledVector($u,a);let p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Fr,o).addScaledVector(zr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function ml(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Li){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=pe.workingColorSpace){if(t=Np(t,1),e=cn(e,0,1),n=cn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ml(o,r,t+1/3),this.g=ml(o,r,t),this.b=ml(o,r,t-1/3)}return pe.toWorkingColorSpace(this,i),this}setStyle(t,e=Li){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Li){let n=tf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}copyLinearToSRGB(t){return this.r=el(t.r),this.g=el(t.g),this.b=el(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Li){return pe.fromWorkingColorSpace(gn.copy(this),t),Math.round(cn(gn.r*255,0,255))*65536+Math.round(cn(gn.g*255,0,255))*256+Math.round(cn(gn.b*255,0,255))}getHexString(t=Li){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(gn.copy(this),e);let n=gn.r,i=gn.g,r=gn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Li){pe.fromWorkingColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,i=gn.b;return t!==Li?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Cs),this.setHSL(Cs.h+t,Cs.s+e,Cs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cs),t.getHSL(Ia);let n=Qc(Cs.h,Ia.h,e),i=Qc(Cs.s,Ia.s,e),r=Qc(Cs.l,Ia.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new qt;qt.NAMES=tf;var $p=0,Us=class extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=Jr,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Wo,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Jr&&(n.blending=this.blending),this.side!==Ls&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ho&&(n.blendSrc=this.blendSrc),this.blendDst!==Wo&&(n.blendDst=this.blendDst),this.blendEquation!==sr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ja&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Yo=class extends Us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Vd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new G,La=new _t,De=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return zp("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)La.fromBufferAttribute(this,e),La.applyMatrix3(t),this.setXY(e,La.x,La.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Do(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=zn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Do(e,this.array)),e}setX(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Do(e,this.array)),e}setY(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Do(e,this.array)),e}setZ(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Do(e,this.array)),e}setW(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),n=zn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),n=zn(n,this.array),i=zn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),n=zn(n,this.array),i=zn(i,this.array),r=zn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zu&&(t.usage=this.usage),t}};var uc=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var dc=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jp=0,ai=new zt,gl=new vn,Or=new G,Jn=new zi,zo=new zi,en=new G,Me=class s extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qd(t)?dc:uc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return gl.lookAt(t),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new jt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];zo.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Jn.min,zo.min),Jn.expandByPoint(en),en.addVectors(Jn.max,zo.max),Jn.expandByPoint(en)):(Jn.expandByPoint(zo.min),Jn.expandByPoint(zo.max))}Jn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)en.fromBufferAttribute(a,l),c&&(Or.fromBufferAttribute(t,l),en.add(Or)),i=Math.max(i,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new G,c[A]=new G;let l=new G,h=new G,f=new G,d=new _t,u=new _t,g=new _t,v=new G,m=new G;function p(A,R,M){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,M),d.fromBufferAttribute(r,A),u.fromBufferAttribute(r,R),g.fromBufferAttribute(r,M),h.sub(l),f.sub(l),u.sub(d),g.sub(d);let E=1/(u.x*g.y-g.x*u.y);isFinite(E)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(E),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(E),a[A].add(v),a[R].add(v),a[M].add(v),c[A].add(m),c[R].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,R=_.length;A<R;++A){let M=_[A],E=M.start,I=M.count;for(let z=E,P=E+I;z<P;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let x=new G,y=new G,b=new G,w=new G;function S(A){b.fromBufferAttribute(i,A),w.copy(b);let R=a[A];x.copy(R),x.sub(b.multiplyScalar(b.dot(R))).normalize(),y.crossVectors(w,R);let E=y.dot(c[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,E)}for(let A=0,R=_.length;A<R;++A){let M=_[A],E=M.start,I=M.count;for(let z=E,P=E+I;z<P;z+=3)S(t.getX(z+0)),S(t.getX(z+1)),S(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new G,r=new G,o=new G,a=new G,c=new G,l=new G,h=new G,f=new G;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?u=c[v]*a.data.stride+a.offset:u=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[u++]}return new De(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=t(d,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ju=new zt,Qs=new qo,Da=new Oi,Ku=new G,Br=new G,kr=new G,Vr=new G,xl=new G,Ua=new G,Na=new _t,Fa=new _t,za=new _t,ju=new G,Qu=new G,td=new G,Oa=new G,Ba=new G,xt=class extends vn{constructor(t=new Me,e=new Yo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Ua.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(xl.fromBufferAttribute(f,t),o?Ua.addScaledVector(xl,h):Ua.addScaledVector(xl.sub(e),h))}e.add(Ua)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),Qs.copy(t.ray).recast(t.near),!(Da.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(Da,Ku)===null||Qs.origin.distanceToSquared(Ku)>(t.far-t.near)**2))&&(Ju.copy(r).invert(),Qs.copy(t.ray).applyMatrix4(Ju),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qs)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,u.start),x=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let y=_,b=x;y<b;y+=3){let w=a.getX(y),S=a.getX(y+1),A=a.getX(y+2);i=ka(this,p,t,n,l,h,f,w,S,A),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){let _=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);i=ka(this,o,t,n,l,h,f,_,x,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,u.start),x=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let y=_,b=x;y<b;y+=3){let w=y,S=y+1,A=y+2;i=ka(this,p,t,n,l,h,f,w,S,A),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){let _=m,x=m+1,y=m+2;i=ka(this,o,t,n,l,h,f,_,x,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Kp(s,t,e,n,i,r,o,a){let c;if(t.side===ln?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Ls,a),c===null)return null;Ba.copy(a),Ba.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Ba);return l<e.near||l>e.far?null:{distance:l,point:Ba.clone(),object:s}}function ka(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Br),s.getVertexPosition(c,kr),s.getVertexPosition(l,Vr);let h=Kp(s,t,e,n,Br,kr,Vr,Oa);if(h){i&&(Na.fromBufferAttribute(i,a),Fa.fromBufferAttribute(i,c),za.fromBufferAttribute(i,l),h.uv=qr.getInterpolation(Oa,Br,kr,Vr,Na,Fa,za,new _t)),r&&(Na.fromBufferAttribute(r,a),Fa.fromBufferAttribute(r,c),za.fromBufferAttribute(r,l),h.uv1=qr.getInterpolation(Oa,Br,kr,Vr,Na,Fa,za,new _t)),o&&(ju.fromBufferAttribute(o,a),Qu.fromBufferAttribute(o,c),td.fromBufferAttribute(o,l),h.normal=qr.getInterpolation(Oa,Br,kr,Vr,ju,Qu,td,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new G,materialIndex:0};qr.getNormal(Br,kr,Vr,f.normal),h.face=f}return h}var ae=class s extends Me{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2));function g(v,m,p,_,x,y,b,w,S,A,R){let M=y/S,E=b/A,I=y/2,z=b/2,P=w/2,O=S+1,L=A+1,k=0,Y=0,$=new G;for(let nt=0;nt<L;nt++){let rt=nt*E-z;for(let ft=0;ft<O;ft++){let K=ft*M-I;$[v]=K*_,$[m]=rt*x,$[p]=P,l.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[p]=w>0?1:-1,h.push($.x,$.y,$.z),f.push(ft/S),f.push(1-nt/A),k+=1}}for(let nt=0;nt<A;nt++)for(let rt=0;rt<S;rt++){let ft=d+rt+O*nt,K=d+rt+O*(nt+1),H=d+(rt+1)+O*(nt+1),V=d+(rt+1)+O*nt;c.push(ft,K,V),c.push(K,H,V),Y+=6}a.addGroup(u,Y,R),u+=Y,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function no(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function En(s){let t={};for(let e=0;e<s.length;e++){let n=no(s[e]);for(let i in n)t[i]=n[i]}return t}function jp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ef(s){return s.getRenderTarget()===null?s.outputColorSpace:pe.workingColorSpace}var Qp={clone:no,merge:En},tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tm,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=no(t.uniforms),this.uniformsGroups=jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},fc=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=rs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rs=new G,ed=new _t,nd=new _t,xn=class extends fc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ul*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ul*2*Math.atan(Math.tan(jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,ed,nd),e.subVectors(nd,ed)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gr=-90,Hr=1,Ol=class extends vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new xn(Gr,Hr,t,e);i.layers=this.layers,this.add(i);let r=new xn(Gr,Hr,t,e);r.layers=this.layers,this.add(r);let o=new xn(Gr,Hr,t,e);o.layers=this.layers,this.add(o);let a=new xn(Gr,Hr,t,e);a.layers=this.layers,this.add(a);let c=new xn(Gr,Hr,t,e);c.layers=this.layers,this.add(c);let l=new xn(Gr,Hr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===rs)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===rc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},pc=class extends Kn{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Qr,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bl=class extends Ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new pc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ae(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:no(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Ui});r.uniforms.tEquirect.value=e;let o=new xt(i,r),a=e.minFilter;return e.minFilter===ss&&(e.minFilter=nn),new Ol(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},vl=new G,nm=new G,im=new Qt,bi=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=vl.subVectors(n,e).cross(nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(vl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||im.getNormalMatrix(t),i=this.coplanarPoint(vl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},tr=new Oi,Va=new G,Zo=class{constructor(t=new bi,e=new bi,n=new bi,i=new bi,r=new bi,o=new bi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=rs){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],f=i[6],d=i[7],u=i[8],g=i[9],v=i[10],m=i[11],p=i[12],_=i[13],x=i[14],y=i[15];if(n[0].setComponents(c-r,d-l,m-u,y-p).normalize(),n[1].setComponents(c+r,d+l,m+u,y+p).normalize(),n[2].setComponents(c+o,d+h,m+g,y+_).normalize(),n[3].setComponents(c-o,d-h,m-g,y-_).normalize(),n[4].setComponents(c-a,d-f,m-v,y-x).normalize(),e===rs)n[5].setComponents(c+a,d+f,m+v,y+x).normalize();else if(e===rc)n[5].setComponents(a,f,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(t){return tr.center.set(0,0,0),tr.radius=.7071067811865476,tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Va.x=i.normal.x>0?t.max.x:t.min.x,Va.y=i.normal.y>0?t.max.y:t.min.y,Va.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function sm(s,t){let e=t.isWebGL2,n=new WeakMap;function i(l,h){let f=l.array,d=l.usage,u=f.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,f,d),l.onUploadCallback();let v;if(f instanceof Float32Array)v=s.FLOAT;else if(f instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)v=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=s.SHORT;else if(f instanceof Uint32Array)v=s.UNSIGNED_INT;else if(f instanceof Int32Array)v=s.INT;else if(f instanceof Int8Array)v=s.BYTE;else if(f instanceof Uint8Array)v=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function r(l,h,f){let d=h.array,u=h._updateRange,g=h.updateRanges;if(s.bindBuffer(f,l),u.count===-1&&g.length===0&&s.bufferSubData(f,0,d),g.length!==0){for(let v=0,m=g.length;v<m;v++){let p=g[v];e?s.bufferSubData(f,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):s.bufferSubData(f,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}u.count!==-1&&(e?s.bufferSubData(f,u.offset*d.BYTES_PER_ELEMENT,d,u.offset,u.count):s.bufferSubData(f,u.offset*d.BYTES_PER_ELEMENT,d.subarray(u.offset,u.offset+u.count)),u.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(s.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let f=n.get(l);if(f===void 0)n.set(l,i(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,l,h),f.version=l.version}}return{get:o,remove:a,update:c}}var On=class s extends Me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,f=t/a,d=e/c,u=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let _=p*d-o;for(let x=0;x<l;x++){let y=x*f-r;g.push(y,-_,0),v.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let x=_+l*p,y=_+l*(p+1),b=_+1+l*(p+1),w=_+1+l*p;u.push(x,y,w),u.push(y,b,w)}this.setIndex(u),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,om=`#ifdef USE_ALPHAHASH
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
#endif`,am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,um=`#ifdef USE_AOMAP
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
#endif`,dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fm=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vm=`#ifdef USE_IRIDESCENCE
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
#endif`,_m=`#ifdef USE_BUMPMAP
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Cm=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Rm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fm=`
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
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,zm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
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
}`,Ym=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Km=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i0=`PhysicalMaterial material;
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
#endif`,s0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,r0=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,u0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,d0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m0=`#if defined( USE_POINTS_UV )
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
#endif`,g0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,M0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,b0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,C0=`#ifdef USE_NORMALMAP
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
#endif`,R0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,N0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,H0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,X0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,Y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,$0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q0=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,t1=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o1=`uniform sampler2D t2D;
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`#include <common>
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
}`,d1=`#if DEPTH_PACKING == 3200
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
	#endif
}`,f1=`#define DISTANCE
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
}`,p1=`#define DISTANCE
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`uniform float scale;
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
}`,v1=`uniform vec3 diffuse;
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
}`,_1=`#include <common>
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
}`,y1=`uniform vec3 diffuse;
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
}`,M1=`#define LAMBERT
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
}`,b1=`#define LAMBERT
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
}`,w1=`#define MATCAP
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
}`,S1=`#define MATCAP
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
}`,E1=`#define NORMAL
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
}`,A1=`#define NORMAL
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
}`,T1=`#define PHONG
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
}`,C1=`#define PHONG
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
}`,R1=`#define STANDARD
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
}`,P1=`#define STANDARD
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
}`,I1=`#define TOON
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
}`,L1=`#define TOON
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
}`,D1=`uniform float size;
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
}`,U1=`uniform vec3 diffuse;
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
}`,N1=`#include <common>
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
}`,F1=`uniform vec3 color;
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
}`,z1=`uniform float rotation;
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
}`,O1=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:rm,alphahash_pars_fragment:om,alphamap_fragment:am,alphamap_pars_fragment:cm,alphatest_fragment:lm,alphatest_pars_fragment:hm,aomap_fragment:um,aomap_pars_fragment:dm,batching_pars_vertex:fm,batching_vertex:pm,begin_vertex:mm,beginnormal_vertex:gm,bsdfs:xm,iridescence_fragment:vm,bumpmap_pars_fragment:_m,clipping_planes_fragment:ym,clipping_planes_pars_fragment:Mm,clipping_planes_pars_vertex:bm,clipping_planes_vertex:wm,color_fragment:Sm,color_pars_fragment:Em,color_pars_vertex:Am,color_vertex:Tm,common:Cm,cube_uv_reflection_fragment:Rm,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Im,displacementmap_vertex:Lm,emissivemap_fragment:Dm,emissivemap_pars_fragment:Um,colorspace_fragment:Nm,colorspace_pars_fragment:Fm,envmap_fragment:zm,envmap_common_pars_fragment:Om,envmap_pars_fragment:Bm,envmap_pars_vertex:km,envmap_physical_pars_fragment:jm,envmap_vertex:Vm,fog_vertex:Gm,fog_pars_vertex:Hm,fog_fragment:Wm,fog_pars_fragment:Xm,gradientmap_pars_fragment:qm,lightmap_fragment:Ym,lightmap_pars_fragment:Zm,lights_lambert_fragment:$m,lights_lambert_pars_fragment:Jm,lights_pars_begin:Km,lights_toon_fragment:Qm,lights_toon_pars_fragment:t0,lights_phong_fragment:e0,lights_phong_pars_fragment:n0,lights_physical_fragment:i0,lights_physical_pars_fragment:s0,lights_fragment_begin:r0,lights_fragment_maps:o0,lights_fragment_end:a0,logdepthbuf_fragment:c0,logdepthbuf_pars_fragment:l0,logdepthbuf_pars_vertex:h0,logdepthbuf_vertex:u0,map_fragment:d0,map_pars_fragment:f0,map_particle_fragment:p0,map_particle_pars_fragment:m0,metalnessmap_fragment:g0,metalnessmap_pars_fragment:x0,morphinstance_vertex:v0,morphcolor_vertex:_0,morphnormal_vertex:y0,morphtarget_pars_vertex:M0,morphtarget_vertex:b0,normal_fragment_begin:w0,normal_fragment_maps:S0,normal_pars_fragment:E0,normal_pars_vertex:A0,normal_vertex:T0,normalmap_pars_fragment:C0,clearcoat_normal_fragment_begin:R0,clearcoat_normal_fragment_maps:P0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:L0,opaque_fragment:D0,packing:U0,premultiplied_alpha_fragment:N0,project_vertex:F0,dithering_fragment:z0,dithering_pars_fragment:O0,roughnessmap_fragment:B0,roughnessmap_pars_fragment:k0,shadowmap_pars_fragment:V0,shadowmap_pars_vertex:G0,shadowmap_vertex:H0,shadowmask_pars_fragment:W0,skinbase_vertex:X0,skinning_pars_vertex:q0,skinning_vertex:Y0,skinnormal_vertex:Z0,specularmap_fragment:$0,specularmap_pars_fragment:J0,tonemapping_fragment:K0,tonemapping_pars_fragment:j0,transmission_fragment:Q0,transmission_pars_fragment:t1,uv_pars_fragment:e1,uv_pars_vertex:n1,uv_vertex:i1,worldpos_vertex:s1,background_vert:r1,background_frag:o1,backgroundCube_vert:a1,backgroundCube_frag:c1,cube_vert:l1,cube_frag:h1,depth_vert:u1,depth_frag:d1,distanceRGBA_vert:f1,distanceRGBA_frag:p1,equirect_vert:m1,equirect_frag:g1,linedashed_vert:x1,linedashed_frag:v1,meshbasic_vert:_1,meshbasic_frag:y1,meshlambert_vert:M1,meshlambert_frag:b1,meshmatcap_vert:w1,meshmatcap_frag:S1,meshnormal_vert:E1,meshnormal_frag:A1,meshphong_vert:T1,meshphong_frag:C1,meshphysical_vert:R1,meshphysical_frag:P1,meshtoon_vert:I1,meshtoon_frag:L1,points_vert:D1,points_frag:U1,shadow_vert:N1,shadow_frag:F1,sprite_vert:z1,sprite_frag:O1},Rt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Di={basic:{uniforms:En([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:En([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new qt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:En([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:En([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:En([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new qt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:En([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:En([Rt.points,Rt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:En([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:En([Rt.common,Rt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:En([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:En([Rt.sprite,Rt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:En([Rt.common,Rt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:En([Rt.lights,Rt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Di.physical={uniforms:En([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Ga={r:0,b:0,g:0},er=new Ve,B1=new zt;function k1(s,t,e,n,i,r,o){let a=new qt(0),c=r===!0?0:1,l,h,f=null,d=0,u=null;function g(m,p){let _=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?e:t).get(x)),x===null?v(a,c):x&&x.isColor&&(v(x,1),_=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Rc)?(h===void 0&&(h=new xt(new ae(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:no(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),er.copy(p.backgroundRotation),er.x*=-1,er.y*=-1,er.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(B1.makeRotationFromEuler(er)),h.material.toneMapped=pe.getTransfer(x.colorSpace)!==Se,(f!==x||d!==x.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,f=x,d=x.version,u=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new xt(new On(2,2),new hn({name:"BackgroundMaterial",uniforms:no(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=pe.getTransfer(x.colorSpace)!==Se,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||d!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,f=x,d=x.version,u=s.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,p){m.getRGB(Ga,ef(s)),n.buffers.color.setClear(Ga.r,Ga.g,Ga.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),c=p,v(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,v(a,c)},render:g}}function V1(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function f(P,O,L,k,Y){let $=!1;if(o){let nt=v(k,L,O);l!==nt&&(l=nt,u(l.object)),$=p(P,k,L,Y),$&&_(P,k,L,Y)}else{let nt=O.wireframe===!0;(l.geometry!==k.id||l.program!==L.id||l.wireframe!==nt)&&(l.geometry=k.id,l.program=L.id,l.wireframe=nt,$=!0)}Y!==null&&e.update(Y,s.ELEMENT_ARRAY_BUFFER),($||h)&&(h=!1,A(P,O,L,k),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function u(P){return n.isWebGL2?s.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return n.isWebGL2?s.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function v(P,O,L){let k=L.wireframe===!0,Y=a[P.id];Y===void 0&&(Y={},a[P.id]=Y);let $=Y[O.id];$===void 0&&($={},Y[O.id]=$);let nt=$[k];return nt===void 0&&(nt=m(d()),$[k]=nt),nt}function m(P){let O=[],L=[],k=[];for(let Y=0;Y<i;Y++)O[Y]=0,L[Y]=0,k[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:k,object:P,attributes:{},index:null}}function p(P,O,L,k){let Y=l.attributes,$=O.attributes,nt=0,rt=L.getAttributes();for(let ft in rt)if(rt[ft].location>=0){let H=Y[ft],V=$[ft];if(V===void 0&&(ft==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),ft==="instanceColor"&&P.instanceColor&&(V=P.instanceColor)),H===void 0||H.attribute!==V||V&&H.data!==V.data)return!0;nt++}return l.attributesNum!==nt||l.index!==k}function _(P,O,L,k){let Y={},$=O.attributes,nt=0,rt=L.getAttributes();for(let ft in rt)if(rt[ft].location>=0){let H=$[ft];H===void 0&&(ft==="instanceMatrix"&&P.instanceMatrix&&(H=P.instanceMatrix),ft==="instanceColor"&&P.instanceColor&&(H=P.instanceColor));let V={};V.attribute=H,H&&H.data&&(V.data=H.data),Y[ft]=V,nt++}l.attributes=Y,l.attributesNum=nt,l.index=k}function x(){let P=l.newAttributes;for(let O=0,L=P.length;O<L;O++)P[O]=0}function y(P){b(P,0)}function b(P,O){let L=l.newAttributes,k=l.enabledAttributes,Y=l.attributeDivisors;L[P]=1,k[P]===0&&(s.enableVertexAttribArray(P),k[P]=1),Y[P]!==O&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,O),Y[P]=O)}function w(){let P=l.newAttributes,O=l.enabledAttributes;for(let L=0,k=O.length;L<k;L++)O[L]!==P[L]&&(s.disableVertexAttribArray(L),O[L]=0)}function S(P,O,L,k,Y,$,nt){nt===!0?s.vertexAttribIPointer(P,O,L,Y,$):s.vertexAttribPointer(P,O,L,k,Y,$)}function A(P,O,L,k){if(n.isWebGL2===!1&&(P.isInstancedMesh||k.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let Y=k.attributes,$=L.getAttributes(),nt=O.defaultAttributeValues;for(let rt in $){let ft=$[rt];if(ft.location>=0){let K=Y[rt];if(K===void 0&&(rt==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),rt==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let H=K.normalized,V=K.itemSize,lt=e.get(K);if(lt===void 0)continue;let at=lt.buffer,tt=lt.type,ct=lt.bytesPerElement,yt=n.isWebGL2===!0&&(tt===s.INT||tt===s.UNSIGNED_INT||K.gpuType===Hd);if(K.isInterleavedBufferAttribute){let Tt=K.data,N=Tt.stride,pt=K.offset;if(Tt.isInstancedInterleavedBuffer){for(let et=0;et<ft.locationSize;et++)b(ft.location+et,Tt.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let et=0;et<ft.locationSize;et++)y(ft.location+et);s.bindBuffer(s.ARRAY_BUFFER,at);for(let et=0;et<ft.locationSize;et++)S(ft.location+et,V/ft.locationSize,tt,H,N*ct,(pt+V/ft.locationSize*et)*ct,yt)}else{if(K.isInstancedBufferAttribute){for(let Tt=0;Tt<ft.locationSize;Tt++)b(ft.location+Tt,K.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Tt=0;Tt<ft.locationSize;Tt++)y(ft.location+Tt);s.bindBuffer(s.ARRAY_BUFFER,at);for(let Tt=0;Tt<ft.locationSize;Tt++)S(ft.location+Tt,V/ft.locationSize,tt,H,V*ct,V/ft.locationSize*Tt*ct,yt)}}else if(nt!==void 0){let H=nt[rt];if(H!==void 0)switch(H.length){case 2:s.vertexAttrib2fv(ft.location,H);break;case 3:s.vertexAttrib3fv(ft.location,H);break;case 4:s.vertexAttrib4fv(ft.location,H);break;default:s.vertexAttrib1fv(ft.location,H)}}}}w()}function R(){I();for(let P in a){let O=a[P];for(let L in O){let k=O[L];for(let Y in k)g(k[Y].object),delete k[Y];delete O[L]}delete a[P]}}function M(P){if(a[P.id]===void 0)return;let O=a[P.id];for(let L in O){let k=O[L];for(let Y in k)g(k[Y].object),delete k[Y];delete O[L]}delete a[P.id]}function E(P){for(let O in a){let L=a[O];if(L[P.id]===void 0)continue;let k=L[P.id];for(let Y in k)g(k[Y].object),delete k[Y];delete L[P.id]}}function I(){z(),h=!0,l!==c&&(l=c,u(l.object))}function z(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:I,resetDefaultState:z,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:y,disableUnusedAttributes:w}}function G1(s,t,e,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,f){s.drawArrays(r,h,f),e.update(f,r,1)}function c(h,f,d){if(d===0)return;let u,g;if(i)u=s,g="drawArraysInstanced";else if(u=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[g](r,h,f,d),e.update(f,r,d)}function l(h,f,d){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<d;g++)this.render(h[g],f[g]);else{u.multiDrawArraysWEBGL(r,h,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=f[v];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function H1(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,y=o||t.has("OES_texture_float"),b=x&&y,w=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:_,vertexTextures:x,floatFragmentTextures:y,floatVertexTextures:b,maxSamples:w}}function W1(s){let t=this,e=null,n=0,i=!1,r=!1,o=new bi,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||i;return i=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=s.get(f);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,x=_*4,y=p.clippingState||null;c.value=y,y=h(g,d,x,u);for(let b=0;b!==x;++b)y[b]=e[b];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=u+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=u;x!==v;++x,y+=4)o.copy(f[x]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function X1(s){let t=new WeakMap;function e(o,a){return a===Pl?o.mapping=Qr:a===Il&&(o.mapping=to),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pl||a===Il)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Bl(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var io=class extends fc{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yr=4,id=[.125,.215,.35,.446,.526,.582],rr=20,_l=new io,sd=new qt,yl=null,Ml=0,bl=0,ir=(1+Math.sqrt(5))/2,Wr=1/ir,rd=[new G(1,1,1),new G(-1,1,1),new G(1,1,-1),new G(-1,1,-1),new G(0,ir,Wr),new G(0,ir,-Wr),new G(Wr,0,ir),new G(-Wr,0,ir),new G(ir,Wr,0),new G(-ir,Wr,0)],so=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){yl=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yl,Ml,bl),t.scissorTest=!1,Ha(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qr||t.mapping===to?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yl=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:cr,format:An,colorSpace:Bi,depthBuffer:!1},i=od(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=od(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q1(r)),this._blurMaterial=Y1(r,t,e)}return i}_compileMaterial(t){let e=new xt(this._lodPlanes[0],t);this._renderer.compile(e,_l)}_sceneToCubeUV(t,e,n,i){let a=new xn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(sd),h.toneMapping=Ni,h.autoClear=!1;let u=new Yo({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new xt(new ae,u),v=!1,m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,v=!0):(u.color.copy(sd),v=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):_===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let x=this._cubeSize;Ha(i,_*x,p>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Qr||t.mapping===to;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ad());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ha(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,_l)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=rd[(i-1)%rd.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new xt(this._lodPlanes[i],l),d=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*rr-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):rr;m>rr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rr}`);let p=[],_=0;for(let S=0;S<rr;++S){let A=S/v,R=Math.exp(-A*A/2);p.push(R),S===0?_+=R:S<m&&(_+=2*R)}for(let S=0;S<p.length;S++)p[S]=p[S]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let y=this._sizeLods[i],b=3*y*(i>x-Yr?i-x+Yr:0),w=4*(this._cubeSize-y);Ha(e,b,w,3*y,2*y),c.setRenderTarget(e),c.render(f,_l)}};function q1(s){let t=[],e=[],n=[],i=s,r=s-Yr+1+id.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Yr?c=id[o-s+Yr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*u),x=new Float32Array(m*g*u),y=new Float32Array(p*g*u);for(let w=0;w<u;w++){let S=w%3*2/3-1,A=w>2?0:-1,R=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];_.set(R,v*g*w),x.set(d,m*g*w);let M=[w,w,w,w,w,w];y.set(M,p*g*w)}let b=new Me;b.setAttribute("position",new De(_,v)),b.setAttribute("uv",new De(x,m)),b.setAttribute("faceIndex",new De(y,p)),t.push(b),i>Yr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function od(s,t,e){let n=new Ei(s,t,e);return n.texture.mapping=Rc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ha(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Y1(s,t,e){let n=new Float32Array(rr),i=new G(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Th(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function ad(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Th(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function cd(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Th(){return`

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
	`}function Z1(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Pl||c===Il,h=c===Qr||c===to;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new so(s)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{let f=a.image;if(l&&f&&f.height>0||h&&f&&i(f)){e===null&&(e=new so(s));let d=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function $1(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function J1(s,t,e,n){let i={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",o),delete i[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let g in d)t.update(d[g],s.ARRAY_BUFFER);let u=f.morphAttributes;for(let g in u){let v=u[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],s.ARRAY_BUFFER)}}function l(f){let d=[],u=f.index,g=f.attributes.position,v=0;if(u!==null){let _=u.array;v=u.version;for(let x=0,y=_.length;x<y;x+=3){let b=_[x+0],w=_[x+1],S=_[x+2];d.push(b,w,w,S,S,b)}}else if(g!==void 0){let _=g.array;v=g.version;for(let x=0,y=_.length/3-1;x<y;x+=3){let b=x+0,w=x+1,S=x+2;d.push(b,w,w,S,S,b)}}else return;let m=new(Qd(d)?dc:uc)(d,1);m.version=v;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function K1(s,t,e,n){let i=n.isWebGL2,r;function o(u){r=u}let a,c;function l(u){a=u.type,c=u.bytesPerElement}function h(u,g){s.drawElements(r,g,a,u*c),e.update(g,r,1)}function f(u,g,v){if(v===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,u*c,v),e.update(g,r,v)}function d(u,g,v){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<v;p++)this.render(u[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,u,0,v);let p=0;for(let _=0;_<v;_++)p+=g[_];e.update(p,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=f,this.renderMultiDraw=d}function j1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Q1(s,t){return s[0]-t[0]}function tg(s,t){return Math.abs(t[1])-Math.abs(s[1])}function eg(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,o=new me,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,f){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let u=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=u!==void 0?u.length:0,v=r.get(h);if(v===void 0||v.count!==g){let I=function(){M.dispose(),r.delete(h),h.removeEventListener("dispose",I)};v!==void 0&&v.texture.dispose();let m=h.morphAttributes.position!==void 0,p=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],y=h.morphAttributes.normal||[],b=h.morphAttributes.color||[],w=0;m===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let S=h.attributes.position.count*w,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let R=new Float32Array(S*A*4*g),M=new lc(R,S,A,g);M.type=Si,M.needsUpdate=!0;let E=w*4;for(let z=0;z<g;z++){let P=x[z],O=y[z],L=b[z],k=S*A*4*z;for(let Y=0;Y<P.count;Y++){let $=Y*E;m===!0&&(o.fromBufferAttribute(P,Y),R[k+$+0]=o.x,R[k+$+1]=o.y,R[k+$+2]=o.z,R[k+$+3]=0),p===!0&&(o.fromBufferAttribute(O,Y),R[k+$+4]=o.x,R[k+$+5]=o.y,R[k+$+6]=o.z,R[k+$+7]=0),_===!0&&(o.fromBufferAttribute(L,Y),R[k+$+8]=o.x,R[k+$+9]=o.y,R[k+$+10]=o.z,R[k+$+11]=L.itemSize===4?o.w:1)}}v={count:g,texture:M,size:new _t(S,A)},r.set(h,v),h.addEventListener("dispose",I)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",l.morphTexture,e);else{let m=0;for(let _=0;_<d.length;_++)m+=d[_];let p=h.morphTargetsRelative?1:1-m;f.getUniforms().setValue(s,"morphTargetBaseInfluence",p),f.getUniforms().setValue(s,"morphTargetInfluences",d)}f.getUniforms().setValue(s,"morphTargetsTexture",v.texture,e),f.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}else{let u=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==u){g=[];for(let x=0;x<u;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<u;x++){let y=g[x];y[0]=x,y[1]=d[x]}g.sort(tg);for(let x=0;x<8;x++)x<u&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(Q1);let v=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let y=a[x],b=y[0],w=y[1];b!==Number.MAX_SAFE_INTEGER&&w?(v&&h.getAttribute("morphTarget"+x)!==v[b]&&h.setAttribute("morphTarget"+x,v[b]),m&&h.getAttribute("morphNormal"+x)!==m[b]&&h.setAttribute("morphNormal"+x,m[b]),i[x]=w,p+=w):(v&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),i[x]=0)}let _=h.morphTargetsRelative?1:1-p;f.getUniforms().setValue(s,"morphTargetBaseInfluence",_),f.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function ng(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(i.get(f)!==l&&(t.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return f}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var mc=class extends Kn{constructor(t,e,n,i,r,o,a,c,l,h){if(h=h!==void 0?h:ar,h!==ar&&h!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ar&&(n=Is),n===void 0&&h===eo&&(n=or),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:an,this.minFilter=c!==void 0?c:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},sf=new Kn,rf=new mc(1,1);rf.compareFunction=jd;var of=new lc,af=new zl,cf=new pc,ld=[],hd=[],ud=new Float32Array(16),dd=new Float32Array(9),fd=new Float32Array(4);function lo(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=ld[i];if(r===void 0&&(r=new Float32Array(i),ld[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ye(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ic(s,t){let e=hd[t];e===void 0&&(e=new Int32Array(t),hd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ig(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2fv(this.addr,t),Ze(e,t)}}function rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;s.uniform3fv(this.addr,t),Ze(e,t)}}function og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4fv(this.addr,t),Ze(e,t)}}function ag(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;fd.set(n),s.uniformMatrix2fv(this.addr,!1,fd),Ze(e,n)}}function cg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;dd.set(n),s.uniformMatrix3fv(this.addr,!1,dd),Ze(e,n)}}function lg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;ud.set(n),s.uniformMatrix4fv(this.addr,!1,ud),Ze(e,n)}}function hg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2iv(this.addr,t),Ze(e,t)}}function dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3iv(this.addr,t),Ze(e,t)}}function fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4iv(this.addr,t),Ze(e,t)}}function pg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2uiv(this.addr,t),Ze(e,t)}}function gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3uiv(this.addr,t),Ze(e,t)}}function xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4uiv(this.addr,t),Ze(e,t)}}function vg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?rf:sf;e.setTexture2D(t||r,i)}function _g(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||af,i)}function yg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||cf,i)}function Mg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||of,i)}function bg(s){switch(s){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return og;case 35674:return ag;case 35675:return cg;case 35676:return lg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Mg}}function wg(s,t){s.uniform1fv(this.addr,t)}function Sg(s,t){let e=lo(t,this.size,2);s.uniform2fv(this.addr,e)}function Eg(s,t){let e=lo(t,this.size,3);s.uniform3fv(this.addr,e)}function Ag(s,t){let e=lo(t,this.size,4);s.uniform4fv(this.addr,e)}function Tg(s,t){let e=lo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Cg(s,t){let e=lo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Rg(s,t){let e=lo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Pg(s,t){s.uniform1iv(this.addr,t)}function Ig(s,t){s.uniform2iv(this.addr,t)}function Lg(s,t){s.uniform3iv(this.addr,t)}function Dg(s,t){s.uniform4iv(this.addr,t)}function Ug(s,t){s.uniform1uiv(this.addr,t)}function Ng(s,t){s.uniform2uiv(this.addr,t)}function Fg(s,t){s.uniform3uiv(this.addr,t)}function zg(s,t){s.uniform4uiv(this.addr,t)}function Og(s,t,e){let n=this.cache,i=t.length,r=Ic(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||sf,r[o])}function Bg(s,t,e){let n=this.cache,i=t.length,r=Ic(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||af,r[o])}function kg(s,t,e){let n=this.cache,i=t.length,r=Ic(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||cf,r[o])}function Vg(s,t,e){let n=this.cache,i=t.length,r=Ic(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||of,r[o])}function Gg(s){switch(s){case 5126:return wg;case 35664:return Sg;case 35665:return Eg;case 35666:return Ag;case 35674:return Tg;case 35675:return Cg;case 35676:return Rg;case 5124:case 35670:return Pg;case 35667:case 35671:return Ig;case 35668:case 35672:return Lg;case 35669:case 35673:return Dg;case 5125:return Ug;case 36294:return Ng;case 36295:return Fg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Vg}}var kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=bg(e.type)}},Vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gg(e.type)}},Gl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},wl=/(\w+)(\])?(\[|\.)?/g;function pd(s,t){s.seq.push(t),s.map[t.id]=t}function Hg(s,t,e){let n=s.name,i=n.length;for(wl.lastIndex=0;;){let r=wl.exec(n),o=wl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){pd(e,l===void 0?new kl(a,s,t):new Vl(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new Gl(a),pd(e,f)),e=f}}}var jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Hg(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function md(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Wg=37297,Xg=0;function qg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Yg(s){let t=pe.getPrimaries(pe.workingColorSpace),e=pe.getPrimaries(s),n;switch(t===e?n="":t===ic&&e===nc?n="LinearDisplayP3ToLinearSRGB":t===nc&&e===ic&&(n="LinearSRGBToLinearDisplayP3"),s){case Bi:case Pc:return[n,"LinearTransferOETF"];case Li:case Ah:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function gd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+qg(s.getShaderSource(t),o)}else return i}function Zg(s,t){let e=Yg(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function $g(s,t){let e;switch(t){case hp:e="Linear";break;case up:e="Reinhard";break;case dp:e="OptimizedCineon";break;case fp:e="ACESFilmic";break;case mp:e="AgX";break;case gp:e="Neutral";break;case pp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Jg(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.alphaToCoverage||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Zr).join(`
`)}function Kg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function jg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Zr(s){return s!==""}function xd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(s){return s.replace(t2,n2)}var e2=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function n2(s,t){let e=ee[t];if(e===void 0){let n=e2.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Hl(e)}var i2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _d(s){return s.replace(i2,s2)}function s2(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function yd(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	`;return s.isWebGL2&&(t+=`precision ${s.precision} sampler3D;
		precision ${s.precision} sampler2DArray;
		precision ${s.precision} sampler2DShadow;
		precision ${s.precision} samplerCubeShadow;
		precision ${s.precision} sampler2DArrayShadow;
		precision ${s.precision} isampler2D;
		precision ${s.precision} isampler3D;
		precision ${s.precision} isamplerCube;
		precision ${s.precision} isampler2DArray;
		precision ${s.precision} usampler2D;
		precision ${s.precision} usampler3D;
		precision ${s.precision} usamplerCube;
		precision ${s.precision} usampler2DArray;
		`),s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function r2(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===kd?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Mh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===is&&(t="SHADOWMAP_TYPE_VSM"),t}function o2(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qr:case to:t="ENVMAP_TYPE_CUBE";break;case Rc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function a2(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===to&&(t="ENVMAP_MODE_REFRACTION"),t}function c2(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Vd:t="ENVMAP_BLENDING_MULTIPLY";break;case cp:t="ENVMAP_BLENDING_MIX";break;case lp:t="ENVMAP_BLENDING_ADD";break}return t}function l2(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function h2(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=r2(e),l=o2(e),h=a2(e),f=c2(e),d=l2(e),u=e.isWebGL2?"":Jg(e),g=Kg(e),v=jg(r),m=i.createProgram(),p,_,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Zr).join(`
`),p.length>0&&(p+=`
`),_=[u,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Zr).join(`
`),_.length>0&&(_+=`
`)):(p=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),_=[u,yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?ee.tonemapping_pars_fragment:"",e.toneMapping!==Ni?$g("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Zg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zr).join(`
`)),o=Hl(o),o=xd(o,e),o=vd(o,e),a=Hl(a),a=xd(a,e),a=vd(a,e),o=_d(o),a=_d(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,_=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let y=x+p+o,b=x+_+a,w=md(i,i.VERTEX_SHADER,y),S=md(i,i.FRAGMENT_SHADER,b);i.attachShader(m,w),i.attachShader(m,S),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function A(I){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(m).trim(),P=i.getShaderInfoLog(w).trim(),O=i.getShaderInfoLog(S).trim(),L=!0,k=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(L=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,w,S);else{let Y=gd(i,w,"vertex"),$=gd(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+Y+`
`+$)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(P===""||O==="")&&(k=!1);k&&(I.diagnostics={runnable:L,programLog:z,vertexShader:{log:P,prefix:p},fragmentShader:{log:O,prefix:_}})}i.deleteShader(w),i.deleteShader(S),R=new jr(i,m),M=Qg(i,m)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,Wg)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=S,this}var u2=0,Wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xl(t),e.set(t,n)),n}},Xl=class{constructor(t){this.id=u2++,this.code=t,this.usedTimes=0}};function d2(s,t,e,n,i,r,o){let a=new hc,c=new Wl,l=new Set,h=[],f=i.isWebGL2,d=i.logarithmicDepthBuffer,u=i.vertexTextures,g=i.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,E,I,z,P){let O=z.fog,L=P.geometry,k=M.isMeshStandardMaterial?z.environment:null,Y=(M.isMeshStandardMaterial?e:t).get(M.envMap||k),$=Y&&Y.mapping===Rc?Y.image.height:null,nt=v[M.type];M.precision!==null&&(g=i.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));let rt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ft=rt!==void 0?rt.length:0,K=0;L.morphAttributes.position!==void 0&&(K=1),L.morphAttributes.normal!==void 0&&(K=2),L.morphAttributes.color!==void 0&&(K=3);let H,V,lt,at;if(nt){let fe=Di[nt];H=fe.vertexShader,V=fe.fragmentShader}else H=M.vertexShader,V=M.fragmentShader,c.update(M),lt=c.getVertexShaderID(M),at=c.getFragmentShaderID(M);let tt=s.getRenderTarget(),ct=P.isInstancedMesh===!0,yt=P.isBatchedMesh===!0,Tt=!!M.map,N=!!M.matcap,pt=!!Y,et=!!M.aoMap,mt=!!M.lightMap,ot=!!M.bumpMap,st=!!M.normalMap,vt=!!M.displacementMap,St=!!M.emissiveMap,Lt=!!M.metalnessMap,U=!!M.roughnessMap,T=M.anisotropy>0,j=M.clearcoat>0,it=M.iridescence>0,ut=M.sheen>0,dt=M.transmission>0,Mt=T&&!!M.anisotropyMap,At=j&&!!M.clearcoatMap,gt=j&&!!M.clearcoatNormalMap,Et=j&&!!M.clearcoatRoughnessMap,Nt=it&&!!M.iridescenceMap,ht=it&&!!M.iridescenceThicknessMap,re=ut&&!!M.sheenColorMap,Gt=ut&&!!M.sheenRoughnessMap,Ft=!!M.specularMap,Ot=!!M.specularColorMap,Bt=!!M.specularIntensityMap,te=dt&&!!M.transmissionMap,kt=dt&&!!M.thicknessMap,he=!!M.gradientMap,Z=!!M.alphaMap,Pt=M.alphaTest>0,Q=!!M.alphaHash,Ct=!!M.extensions,Dt=Ni;M.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Dt=s.toneMapping);let Zt={isWebGL2:f,shaderID:nt,shaderType:M.type,shaderName:M.name,vertexShader:H,fragmentShader:V,defines:M.defines,customVertexShaderID:lt,customFragmentShaderID:at,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:yt,instancing:ct,instancingColor:ct&&P.instanceColor!==null,instancingMorph:ct&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:tt===null?s.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Bi,alphaToCoverage:!!M.alphaToCoverage,map:Tt,matcap:N,envMap:pt,envMapMode:pt&&Y.mapping,envMapCubeUVHeight:$,aoMap:et,lightMap:mt,bumpMap:ot,normalMap:st,displacementMap:u&&vt,emissiveMap:St,normalMapObjectSpace:st&&M.normalMapType===Tp,normalMapTangentSpace:st&&M.normalMapType===Kd,metalnessMap:Lt,roughnessMap:U,anisotropy:T,anisotropyMap:Mt,clearcoat:j,clearcoatMap:At,clearcoatNormalMap:gt,clearcoatRoughnessMap:Et,iridescence:it,iridescenceMap:Nt,iridescenceThicknessMap:ht,sheen:ut,sheenColorMap:re,sheenRoughnessMap:Gt,specularMap:Ft,specularColorMap:Ot,specularIntensityMap:Bt,transmission:dt,transmissionMap:te,thicknessMap:kt,gradientMap:he,opaque:M.transparent===!1&&M.blending===Jr&&M.alphaToCoverage===!1,alphaMap:Z,alphaTest:Pt,alphaHash:Q,combine:M.combine,mapUv:Tt&&m(M.map.channel),aoMapUv:et&&m(M.aoMap.channel),lightMapUv:mt&&m(M.lightMap.channel),bumpMapUv:ot&&m(M.bumpMap.channel),normalMapUv:st&&m(M.normalMap.channel),displacementMapUv:vt&&m(M.displacementMap.channel),emissiveMapUv:St&&m(M.emissiveMap.channel),metalnessMapUv:Lt&&m(M.metalnessMap.channel),roughnessMapUv:U&&m(M.roughnessMap.channel),anisotropyMapUv:Mt&&m(M.anisotropyMap.channel),clearcoatMapUv:At&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:gt&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:re&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&m(M.sheenRoughnessMap.channel),specularMapUv:Ft&&m(M.specularMap.channel),specularColorMapUv:Ot&&m(M.specularColorMap.channel),specularIntensityMapUv:Bt&&m(M.specularIntensityMap.channel),transmissionMapUv:te&&m(M.transmissionMap.channel),thicknessMapUv:kt&&m(M.thicknessMap.channel),alphaMapUv:Z&&m(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(st||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Tt||Z),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:P.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:K,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Dt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Tt&&M.map.isVideoTexture===!0&&pe.getTransfer(M.map.colorSpace)===Se,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ie,flipSided:M.side===ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Ct&&M.extensions.derivatives===!0,extensionFragDepth:Ct&&M.extensions.fragDepth===!0,extensionDrawBuffers:Ct&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ct&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ct&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Ct&&M.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:f||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function _(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)E.push(I),E.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(x(E,M),y(E,M),E.push(s.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function x(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function y(M,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.instancingMorph&&a.enable(4),E.matcap&&a.enable(5),E.envMap&&a.enable(6),E.normalMapObjectSpace&&a.enable(7),E.normalMapTangentSpace&&a.enable(8),E.clearcoat&&a.enable(9),E.iridescence&&a.enable(10),E.alphaTest&&a.enable(11),E.vertexColors&&a.enable(12),E.vertexAlphas&&a.enable(13),E.vertexUv1s&&a.enable(14),E.vertexUv2s&&a.enable(15),E.vertexUv3s&&a.enable(16),E.vertexTangents&&a.enable(17),E.anisotropy&&a.enable(18),E.alphaHash&&a.enable(19),E.batching&&a.enable(20),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.alphaToCoverage&&a.enable(20),M.push(a.mask)}function b(M){let E=v[M.type],I;if(E){let z=Di[E];I=Qp.clone(z.uniforms)}else I=M.uniforms;return I}function w(M,E){let I;for(let z=0,P=h.length;z<P;z++){let O=h[z];if(O.cacheKey===E){I=O,++I.usedTimes;break}}return I===void 0&&(I=new h2(s,E,M,r),h.push(I)),I}function S(M){if(--M.usedTimes===0){let E=h.indexOf(M);h[E]=h[h.length-1],h.pop(),M.destroy()}}function A(M){c.remove(M)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:b,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:R}}function f2(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function p2(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Md(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function bd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f,d,u,g,v,m){let p=s[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},s[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=v,p.group=m),t++,p}function a(f,d,u,g,v,m){let p=o(f,d,u,g,v,m);u.transmission>0?n.push(p):u.transparent===!0?i.push(p):e.push(p)}function c(f,d,u,g,v,m){let p=o(f,d,u,g,v,m);u.transmission>0?n.unshift(p):u.transparent===!0?i.unshift(p):e.unshift(p)}function l(f,d){e.length>1&&e.sort(f||p2),n.length>1&&n.sort(d||Md),i.length>1&&i.sort(d||Md)}function h(){for(let f=t,d=s.length;f<d;f++){let u=s[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function m2(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new bd,s.set(n,[o])):i>=r.length?(o=new bd,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function g2(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new qt};break;case"SpotLight":e={position:new G,direction:new G,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new G,halfWidth:new G,halfHeight:new G};break}return s[t.id]=e,e}}}function x2(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var v2=0;function _2(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function y2(s,t){let e=new g2,n=x2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new G);let r=new G,o=new zt,a=new zt;function c(h,f){let d=0,u=0,g=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let v=0,m=0,p=0,_=0,x=0,y=0,b=0,w=0,S=0,A=0,R=0;h.sort(_2);let M=f===!0?Math.PI:1;for(let I=0,z=h.length;I<z;I++){let P=h[I],O=P.color,L=P.intensity,k=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=O.r*L*M,u+=O.g*L*M,g+=O.b*L*M;else if(P.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(P.sh.coefficients[$],L);R++}else if(P.isDirectionalLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity*M),P.castShadow){let nt=P.shadow,rt=n.get(P);rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize=nt.mapSize,i.directionalShadow[v]=rt,i.directionalShadowMap[v]=Y,i.directionalShadowMatrix[v]=P.shadow.matrix,y++}i.directional[v]=$,v++}else if(P.isSpotLight){let $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(O).multiplyScalar(L*M),$.distance=k,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[p]=$;let nt=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,nt.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[p]=nt.matrix,P.castShadow){let rt=n.get(P);rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize=nt.mapSize,i.spotShadow[p]=rt,i.spotShadowMap[p]=Y,w++}p++}else if(P.isRectAreaLight){let $=e.get(P);$.color.copy(O).multiplyScalar(L),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[_]=$,_++}else if(P.isPointLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity*M),$.distance=P.distance,$.decay=P.decay,P.castShadow){let nt=P.shadow,rt=n.get(P);rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize=nt.mapSize,rt.shadowCameraNear=nt.camera.near,rt.shadowCameraFar=nt.camera.far,i.pointShadow[m]=rt,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=P.shadow.matrix,b++}i.point[m]=$,m++}else if(P.isHemisphereLight){let $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(L*M),$.groundColor.copy(P.groundColor).multiplyScalar(L*M),i.hemi[x]=$,x++}}_>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=g;let E=i.hash;(E.directionalLength!==v||E.pointLength!==m||E.spotLength!==p||E.rectAreaLength!==_||E.hemiLength!==x||E.numDirectionalShadows!==y||E.numPointShadows!==b||E.numSpotShadows!==w||E.numSpotMaps!==S||E.numLightProbes!==R)&&(i.directional.length=v,i.spot.length=p,i.rectArea.length=_,i.point.length=m,i.hemi.length=x,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=w+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,E.directionalLength=v,E.pointLength=m,E.spotLength=p,E.rectAreaLength=_,E.hemiLength=x,E.numDirectionalShadows=y,E.numPointShadows=b,E.numSpotShadows=w,E.numSpotMaps=S,E.numLightProbes=R,i.version=v2++)}function l(h,f){let d=0,u=0,g=0,v=0,m=0,p=f.matrixWorldInverse;for(let _=0,x=h.length;_<x;_++){let y=h[_];if(y.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),d++}else if(y.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let b=i.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),a.identity(),o.copy(y.matrixWorld),o.premultiply(p),a.extractRotation(o),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let b=i.point[u];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),u++}else if(y.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:i}}function wd(s,t){let e=new y2(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function o(f){n.push(f)}function a(f){i.push(f)}function c(f){e.setup(n,f)}function l(f){e.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function M2(s,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new wd(s,t),e.set(r,[c])):o>=a.length?(c=new wd(s,t),a.push(c)):c=a[o],c}function i(){e=new WeakMap}return{get:n,dispose:i}}var ql=class extends Us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yl=class extends Us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},b2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w2=`uniform sampler2D shadow_pass;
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
}`;function S2(s,t,e){let n=new Zo,i=new _t,r=new _t,o=new me,a=new ql({depthPacking:Ap}),c=new Yl,l={},h=e.maxTextureSize,f={[Ls]:ln,[ln]:Ls,[ie]:ie},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:b2,fragmentShader:w2}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new Me;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new xt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kd;let p=this.type;this.render=function(w,S,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let R=s.getRenderTarget(),M=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Ui),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let z=p!==is&&this.type===is,P=p===is&&this.type!==is;for(let O=0,L=w.length;O<L;O++){let k=w[O],Y=k.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);let $=Y.getFrameExtents();if(i.multiply($),r.copy(Y.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/$.x),i.x=r.x*$.x,Y.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/$.y),i.y=r.y*$.y,Y.mapSize.y=r.y)),Y.map===null||z===!0||P===!0){let rt=this.type!==is?{minFilter:an,magFilter:an}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Ei(i.x,i.y,rt),Y.map.texture.name=k.name+".shadowMap",Y.camera.updateProjectionMatrix()}s.setRenderTarget(Y.map),s.clear();let nt=Y.getViewportCount();for(let rt=0;rt<nt;rt++){let ft=Y.getViewport(rt);o.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),I.viewport(o),Y.updateMatrices(k,rt),n=Y.getFrustum(),y(S,A,Y.camera,k,this.type)}Y.isPointLightShadow!==!0&&this.type===is&&_(Y,A),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(R,M,E)};function _(w,S){let A=t.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ei(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(S,null,A,d,v,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(S,null,A,u,v,null)}function x(w,S,A,R){let M=null,E=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)M=E;else if(M=A.isPointLight===!0?c:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let I=M.uuid,z=S.uuid,P=l[I];P===void 0&&(P={},l[I]=P);let O=P[z];O===void 0&&(O=M.clone(),P[z]=O,S.addEventListener("dispose",b)),M=O}if(M.visible=S.visible,M.wireframe=S.wireframe,R===is?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:f[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=s.properties.get(M);I.light=A}return M}function y(w,S,A,R,M){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===is)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let z=t.update(w),P=w.material;if(Array.isArray(P)){let O=z.groups;for(let L=0,k=O.length;L<k;L++){let Y=O[L],$=P[Y.materialIndex];if($&&$.visible){let nt=x(w,$,R,M);w.onBeforeShadow(s,w,S,A,z,nt,Y),s.renderBufferDirect(A,null,z,nt,w,Y),w.onAfterShadow(s,w,S,A,z,nt,Y)}}}else if(P.visible){let O=x(w,P,R,M);w.onBeforeShadow(s,w,S,A,z,O,null),s.renderBufferDirect(A,null,z,O,w,null),w.onAfterShadow(s,w,S,A,z,O,null)}}let I=w.children;for(let z=0,P=I.length;z<P;z++)y(I[z],S,A,R,M)}function b(w){w.target.removeEventListener("dispose",b);for(let A in l){let R=l[A],M=w.target.uuid;M in R&&(R[M].dispose(),delete R[M])}}}function E2(s,t,e){let n=e.isWebGL2;function i(){let Z=!1,Pt=new me,Q=null,Ct=new me(0,0,0,0);return{setMask:function(Dt){Q!==Dt&&!Z&&(s.colorMask(Dt,Dt,Dt,Dt),Q=Dt)},setLocked:function(Dt){Z=Dt},setClear:function(Dt,Zt,fe,xe,bn){bn===!0&&(Dt*=xe,Zt*=xe,fe*=xe),Pt.set(Dt,Zt,fe,xe),Ct.equals(Pt)===!1&&(s.clearColor(Dt,Zt,fe,xe),Ct.copy(Pt))},reset:function(){Z=!1,Q=null,Ct.set(-1,0,0,0)}}}function r(){let Z=!1,Pt=null,Q=null,Ct=null;return{setTest:function(Dt){Dt?ct(s.DEPTH_TEST):yt(s.DEPTH_TEST)},setMask:function(Dt){Pt!==Dt&&!Z&&(s.depthMask(Dt),Pt=Dt)},setFunc:function(Dt){if(Q!==Dt){switch(Dt){case ep:s.depthFunc(s.NEVER);break;case np:s.depthFunc(s.ALWAYS);break;case ip:s.depthFunc(s.LESS);break;case ja:s.depthFunc(s.LEQUAL);break;case sp:s.depthFunc(s.EQUAL);break;case rp:s.depthFunc(s.GEQUAL);break;case op:s.depthFunc(s.GREATER);break;case ap:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=Dt}},setLocked:function(Dt){Z=Dt},setClear:function(Dt){Ct!==Dt&&(s.clearDepth(Dt),Ct=Dt)},reset:function(){Z=!1,Pt=null,Q=null,Ct=null}}}function o(){let Z=!1,Pt=null,Q=null,Ct=null,Dt=null,Zt=null,fe=null,xe=null,bn=null;return{setTest:function(ce){Z||(ce?ct(s.STENCIL_TEST):yt(s.STENCIL_TEST))},setMask:function(ce){Pt!==ce&&!Z&&(s.stencilMask(ce),Pt=ce)},setFunc:function(ce,qe,Nn){(Q!==ce||Ct!==qe||Dt!==Nn)&&(s.stencilFunc(ce,qe,Nn),Q=ce,Ct=qe,Dt=Nn)},setOp:function(ce,qe,Nn){(Zt!==ce||fe!==qe||xe!==Nn)&&(s.stencilOp(ce,qe,Nn),Zt=ce,fe=qe,xe=Nn)},setLocked:function(ce){Z=ce},setClear:function(ce){bn!==ce&&(s.clearStencil(ce),bn=ce)},reset:function(){Z=!1,Pt=null,Q=null,Ct=null,Dt=null,Zt=null,fe=null,xe=null,bn=null}}}let a=new i,c=new r,l=new o,h=new WeakMap,f=new WeakMap,d={},u={},g=new WeakMap,v=[],m=null,p=!1,_=null,x=null,y=null,b=null,w=null,S=null,A=null,R=new qt(0,0,0),M=0,E=!1,I=null,z=null,P=null,O=null,L=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,$=0,nt=s.getParameter(s.VERSION);nt.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(nt)[1]),Y=$>=1):nt.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),Y=$>=2);let rt=null,ft={},K=s.getParameter(s.SCISSOR_BOX),H=s.getParameter(s.VIEWPORT),V=new me().fromArray(K),lt=new me().fromArray(H);function at(Z,Pt,Q,Ct){let Dt=new Uint8Array(4),Zt=s.createTexture();s.bindTexture(Z,Zt),s.texParameteri(Z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let fe=0;fe<Q;fe++)n&&(Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY)?s.texImage3D(Pt,0,s.RGBA,1,1,Ct,0,s.RGBA,s.UNSIGNED_BYTE,Dt):s.texImage2D(Pt+fe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Dt);return Zt}let tt={};tt[s.TEXTURE_2D]=at(s.TEXTURE_2D,s.TEXTURE_2D,1),tt[s.TEXTURE_CUBE_MAP]=at(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(tt[s.TEXTURE_2D_ARRAY]=at(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),tt[s.TEXTURE_3D]=at(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ct(s.DEPTH_TEST),c.setFunc(ja),vt(!1),St(tu),ct(s.CULL_FACE),ot(Ui);function ct(Z){d[Z]!==!0&&(s.enable(Z),d[Z]=!0)}function yt(Z){d[Z]!==!1&&(s.disable(Z),d[Z]=!1)}function Tt(Z,Pt){return u[Z]!==Pt?(s.bindFramebuffer(Z,Pt),u[Z]=Pt,n&&(Z===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Pt),Z===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Pt)),!0):!1}function N(Z,Pt){let Q=v,Ct=!1;if(Z){Q=g.get(Pt),Q===void 0&&(Q=[],g.set(Pt,Q));let Dt=Z.textures;if(Q.length!==Dt.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let Zt=0,fe=Dt.length;Zt<fe;Zt++)Q[Zt]=s.COLOR_ATTACHMENT0+Zt;Q.length=Dt.length,Ct=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,Ct=!0);if(Ct)if(e.isWebGL2)s.drawBuffers(Q);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Q);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function pt(Z){return m!==Z?(s.useProgram(Z),m=Z,!0):!1}let et={[sr]:s.FUNC_ADD,[Gf]:s.FUNC_SUBTRACT,[Hf]:s.FUNC_REVERSE_SUBTRACT};if(n)et[su]=s.MIN,et[ru]=s.MAX;else{let Z=t.get("EXT_blend_minmax");Z!==null&&(et[su]=Z.MIN_EXT,et[ru]=Z.MAX_EXT)}let mt={[wh]:s.ZERO,[Sh]:s.ONE,[Wf]:s.SRC_COLOR,[Ho]:s.SRC_ALPHA,[Jf]:s.SRC_ALPHA_SATURATE,[Zf]:s.DST_COLOR,[qf]:s.DST_ALPHA,[Xf]:s.ONE_MINUS_SRC_COLOR,[Wo]:s.ONE_MINUS_SRC_ALPHA,[$f]:s.ONE_MINUS_DST_COLOR,[Yf]:s.ONE_MINUS_DST_ALPHA,[Kf]:s.CONSTANT_COLOR,[jf]:s.ONE_MINUS_CONSTANT_COLOR,[Qf]:s.CONSTANT_ALPHA,[tp]:s.ONE_MINUS_CONSTANT_ALPHA};function ot(Z,Pt,Q,Ct,Dt,Zt,fe,xe,bn,ce){if(Z===Ui){p===!0&&(yt(s.BLEND),p=!1);return}if(p===!1&&(ct(s.BLEND),p=!0),Z!==bh){if(Z!==_||ce!==E){if((x!==sr||w!==sr)&&(s.blendEquation(s.FUNC_ADD),x=sr,w=sr),ce)switch(Z){case Jr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case eu:s.blendFunc(s.ONE,s.ONE);break;case nu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case iu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case Jr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case eu:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case nu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case iu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}y=null,b=null,S=null,A=null,R.set(0,0,0),M=0,_=Z,E=ce}return}Dt=Dt||Pt,Zt=Zt||Q,fe=fe||Ct,(Pt!==x||Dt!==w)&&(s.blendEquationSeparate(et[Pt],et[Dt]),x=Pt,w=Dt),(Q!==y||Ct!==b||Zt!==S||fe!==A)&&(s.blendFuncSeparate(mt[Q],mt[Ct],mt[Zt],mt[fe]),y=Q,b=Ct,S=Zt,A=fe),(xe.equals(R)===!1||bn!==M)&&(s.blendColor(xe.r,xe.g,xe.b,bn),R.copy(xe),M=bn),_=Z,E=!1}function st(Z,Pt){Z.side===ie?yt(s.CULL_FACE):ct(s.CULL_FACE);let Q=Z.side===ln;Pt&&(Q=!Q),vt(Q),Z.blending===Jr&&Z.transparent===!1?ot(Ui):ot(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),c.setFunc(Z.depthFunc),c.setTest(Z.depthTest),c.setMask(Z.depthWrite),a.setMask(Z.colorWrite);let Ct=Z.stencilWrite;l.setTest(Ct),Ct&&(l.setMask(Z.stencilWriteMask),l.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),l.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),U(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):yt(s.SAMPLE_ALPHA_TO_COVERAGE)}function vt(Z){I!==Z&&(Z?s.frontFace(s.CW):s.frontFace(s.CCW),I=Z)}function St(Z){Z!==kf?(ct(s.CULL_FACE),Z!==z&&(Z===tu?s.cullFace(s.BACK):Z===Vf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):yt(s.CULL_FACE),z=Z}function Lt(Z){Z!==P&&(Y&&s.lineWidth(Z),P=Z)}function U(Z,Pt,Q){Z?(ct(s.POLYGON_OFFSET_FILL),(O!==Pt||L!==Q)&&(s.polygonOffset(Pt,Q),O=Pt,L=Q)):yt(s.POLYGON_OFFSET_FILL)}function T(Z){Z?ct(s.SCISSOR_TEST):yt(s.SCISSOR_TEST)}function j(Z){Z===void 0&&(Z=s.TEXTURE0+k-1),rt!==Z&&(s.activeTexture(Z),rt=Z)}function it(Z,Pt,Q){Q===void 0&&(rt===null?Q=s.TEXTURE0+k-1:Q=rt);let Ct=ft[Q];Ct===void 0&&(Ct={type:void 0,texture:void 0},ft[Q]=Ct),(Ct.type!==Z||Ct.texture!==Pt)&&(rt!==Q&&(s.activeTexture(Q),rt=Q),s.bindTexture(Z,Pt||tt[Z]),Ct.type=Z,Ct.texture=Pt)}function ut(){let Z=ft[rt];Z!==void 0&&Z.type!==void 0&&(s.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function dt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Mt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function At(){try{s.texSubImage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function gt(){try{s.texSubImage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Et(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Nt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ht(){try{s.texStorage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function re(){try{s.texStorage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Gt(){try{s.texImage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ft(){try{s.texImage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ot(Z){V.equals(Z)===!1&&(s.scissor(Z.x,Z.y,Z.z,Z.w),V.copy(Z))}function Bt(Z){lt.equals(Z)===!1&&(s.viewport(Z.x,Z.y,Z.z,Z.w),lt.copy(Z))}function te(Z,Pt){let Q=f.get(Pt);Q===void 0&&(Q=new WeakMap,f.set(Pt,Q));let Ct=Q.get(Z);Ct===void 0&&(Ct=s.getUniformBlockIndex(Pt,Z.name),Q.set(Z,Ct))}function kt(Z,Pt){let Ct=f.get(Pt).get(Z);h.get(Pt)!==Ct&&(s.uniformBlockBinding(Pt,Ct,Z.__bindingPointIndex),h.set(Pt,Ct))}function he(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},rt=null,ft={},u={},g=new WeakMap,v=[],m=null,p=!1,_=null,x=null,y=null,b=null,w=null,S=null,A=null,R=new qt(0,0,0),M=0,E=!1,I=null,z=null,P=null,O=null,L=null,V.set(0,0,s.canvas.width,s.canvas.height),lt.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:ct,disable:yt,bindFramebuffer:Tt,drawBuffers:N,useProgram:pt,setBlending:ot,setMaterial:st,setFlipSided:vt,setCullFace:St,setLineWidth:Lt,setPolygonOffset:U,setScissorTest:T,activeTexture:j,bindTexture:it,unbindTexture:ut,compressedTexImage2D:dt,compressedTexImage3D:Mt,texImage2D:Gt,texImage3D:Ft,updateUBOMapping:te,uniformBlockBinding:kt,texStorage2D:ht,texStorage3D:re,texSubImage2D:At,texSubImage3D:gt,compressedTexSubImage2D:Et,compressedTexSubImage3D:Nt,scissor:Ot,viewport:Bt,reset:he}}function A2(s,t,e,n,i,r,o){let a=i.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new _t,f=new WeakMap,d,u=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(U,T){return g?new OffscreenCanvas(U,T):oc("canvas")}function m(U,T,j,it){let ut=1,dt=Lt(U);if((dt.width>it||dt.height>it)&&(ut=it/Math.max(dt.width,dt.height)),ut<1||T===!0)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Mt=T?Nl:Math.floor,At=Mt(ut*dt.width),gt=Mt(ut*dt.height);d===void 0&&(d=v(At,gt));let Et=j?v(At,gt):d;return Et.width=At,Et.height=gt,Et.getContext("2d").drawImage(U,0,0,At,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+At+"x"+gt+")."),Et}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),U;return U}function p(U){let T=Lt(U);return Ou(T.width)&&Ou(T.height)}function _(U){return a?!1:U.wrapS!==wi||U.wrapT!==wi||U.minFilter!==an&&U.minFilter!==nn}function x(U,T){return U.generateMipmaps&&T&&U.minFilter!==an&&U.minFilter!==nn}function y(U){s.generateMipmap(U)}function b(U,T,j,it,ut=!1){if(a===!1)return T;if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let dt=T;if(T===s.RED&&(j===s.FLOAT&&(dt=s.R32F),j===s.HALF_FLOAT&&(dt=s.R16F),j===s.UNSIGNED_BYTE&&(dt=s.R8)),T===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(dt=s.R8UI),j===s.UNSIGNED_SHORT&&(dt=s.R16UI),j===s.UNSIGNED_INT&&(dt=s.R32UI),j===s.BYTE&&(dt=s.R8I),j===s.SHORT&&(dt=s.R16I),j===s.INT&&(dt=s.R32I)),T===s.RG&&(j===s.FLOAT&&(dt=s.RG32F),j===s.HALF_FLOAT&&(dt=s.RG16F),j===s.UNSIGNED_BYTE&&(dt=s.RG8)),T===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(dt=s.RG8UI),j===s.UNSIGNED_SHORT&&(dt=s.RG16UI),j===s.UNSIGNED_INT&&(dt=s.RG32UI),j===s.BYTE&&(dt=s.RG8I),j===s.SHORT&&(dt=s.RG16I),j===s.INT&&(dt=s.RG32I)),T===s.RGBA){let Mt=ut?ec:pe.getTransfer(it);j===s.FLOAT&&(dt=s.RGBA32F),j===s.HALF_FLOAT&&(dt=s.RGBA16F),j===s.UNSIGNED_BYTE&&(dt=Mt===Se?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(dt=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(dt=s.RGB5_A1)}return(dt===s.R16F||dt===s.R32F||dt===s.RG16F||dt===s.RG32F||dt===s.RGBA16F||dt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function w(U,T,j){return x(U,j)===!0||U.isFramebufferTexture&&U.minFilter!==an&&U.minFilter!==nn?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function S(U){return U===an||U===au||U===Lo?s.NEAREST:s.LINEAR}function A(U){let T=U.target;T.removeEventListener("dispose",A),M(T),T.isVideoTexture&&f.delete(T)}function R(U){let T=U.target;T.removeEventListener("dispose",R),I(T)}function M(U){let T=n.get(U);if(T.__webglInit===void 0)return;let j=U.source,it=u.get(j);if(it){let ut=it[T.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&E(U),Object.keys(it).length===0&&u.delete(j)}n.remove(U)}function E(U){let T=n.get(U);s.deleteTexture(T.__webglTexture);let j=U.source,it=u.get(j);delete it[T.__cacheKey],o.memory.textures--}function I(U){let T=n.get(U);if(U.depthTexture&&U.depthTexture.dispose(),U.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let ut=0;ut<T.__webglFramebuffer[it].length;ut++)s.deleteFramebuffer(T.__webglFramebuffer[it][ut]);else s.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)s.deleteFramebuffer(T.__webglFramebuffer[it]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let j=U.textures;for(let it=0,ut=j.length;it<ut;it++){let dt=n.get(j[it]);dt.__webglTexture&&(s.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(j[it])}n.remove(U)}let z=0;function P(){z=0}function O(){let U=z;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),z+=1,U}function L(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function k(U,T){let j=n.get(U);if(U.isVideoTexture&&vt(U),U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){let it=U.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{lt(j,U,T);return}}e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+T)}function Y(U,T){let j=n.get(U);if(U.version>0&&j.__version!==U.version){lt(j,U,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+T)}function $(U,T){let j=n.get(U);if(U.version>0&&j.__version!==U.version){lt(j,U,T);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+T)}function nt(U,T){let j=n.get(U);if(U.version>0&&j.__version!==U.version){at(j,U,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+T)}let rt={[Xo]:s.REPEAT,[wi]:s.CLAMP_TO_EDGE,[Ll]:s.MIRRORED_REPEAT},ft={[an]:s.NEAREST,[au]:s.NEAREST_MIPMAP_NEAREST,[Lo]:s.NEAREST_MIPMAP_LINEAR,[nn]:s.LINEAR,[Xc]:s.LINEAR_MIPMAP_NEAREST,[ss]:s.LINEAR_MIPMAP_LINEAR},K={[Cp]:s.NEVER,[Up]:s.ALWAYS,[Rp]:s.LESS,[jd]:s.LEQUAL,[Pp]:s.EQUAL,[Dp]:s.GEQUAL,[Ip]:s.GREATER,[Lp]:s.NOTEQUAL};function H(U,T,j){if(T.type===Si&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===nn||T.magFilter===Xc||T.magFilter===Lo||T.magFilter===ss||T.minFilter===nn||T.minFilter===Xc||T.minFilter===Lo||T.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),j?(s.texParameteri(U,s.TEXTURE_WRAP_S,rt[T.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,rt[T.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,rt[T.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,ft[T.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,ft[T.minFilter])):(s.texParameteri(U,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(U,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(T.wrapS!==wi||T.wrapT!==wi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(U,s.TEXTURE_MAG_FILTER,S(T.magFilter)),s.texParameteri(U,s.TEXTURE_MIN_FILTER,S(T.minFilter)),T.minFilter!==an&&T.minFilter!==nn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,K[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===an||T.minFilter!==Lo&&T.minFilter!==ss||T.type===Si&&t.has("OES_texture_float_linear")===!1||a===!1&&T.type===cr&&t.has("OES_texture_half_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");s.texParameterf(U,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function V(U,T){let j=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",A));let it=T.source,ut=u.get(it);ut===void 0&&(ut={},u.set(it,ut));let dt=L(T);if(dt!==U.__cacheKey){ut[dt]===void 0&&(ut[dt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ut[dt].usedTimes++;let Mt=ut[U.__cacheKey];Mt!==void 0&&(ut[U.__cacheKey].usedTimes--,Mt.usedTimes===0&&E(T)),U.__cacheKey=dt,U.__webglTexture=ut[dt].texture}return j}function lt(U,T,j){let it=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=s.TEXTURE_3D);let ut=V(U,T),dt=T.source;e.bindTexture(it,U.__webglTexture,s.TEXTURE0+j);let Mt=n.get(dt);if(dt.version!==Mt.__version||ut===!0){e.activeTexture(s.TEXTURE0+j);let At=pe.getPrimaries(pe.workingColorSpace),gt=T.colorSpace===Ps?null:pe.getPrimaries(T.colorSpace),Et=T.colorSpace===Ps||At===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Nt=_(T)&&p(T.image)===!1,ht=m(T.image,Nt,!1,i.maxTextureSize);ht=St(T,ht);let re=p(ht)||a,Gt=r.convert(T.format,T.colorSpace),Ft=r.convert(T.type),Ot=b(T.internalFormat,Gt,Ft,T.colorSpace,T.isVideoTexture);H(it,T,re);let Bt,te=T.mipmaps,kt=a&&T.isVideoTexture!==!0&&Ot!==Jd,he=Mt.__version===void 0||ut===!0,Z=dt.dataReady,Pt=w(T,ht,re);if(T.isDepthTexture)Ot=s.DEPTH_COMPONENT,a?T.type===Si?Ot=s.DEPTH_COMPONENT32F:T.type===Is?Ot=s.DEPTH_COMPONENT24:T.type===or?Ot=s.DEPTH24_STENCIL8:Ot=s.DEPTH_COMPONENT16:T.type===Si&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===ar&&Ot===s.DEPTH_COMPONENT&&T.type!==Eh&&T.type!==Is&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=Is,Ft=r.convert(T.type)),T.format===eo&&Ot===s.DEPTH_COMPONENT&&(Ot=s.DEPTH_STENCIL,T.type!==or&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=or,Ft=r.convert(T.type))),he&&(kt?e.texStorage2D(s.TEXTURE_2D,1,Ot,ht.width,ht.height):e.texImage2D(s.TEXTURE_2D,0,Ot,ht.width,ht.height,0,Gt,Ft,null));else if(T.isDataTexture)if(te.length>0&&re){kt&&he&&e.texStorage2D(s.TEXTURE_2D,Pt,Ot,te[0].width,te[0].height);for(let Q=0,Ct=te.length;Q<Ct;Q++)Bt=te[Q],kt?Z&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,Bt.width,Bt.height,Gt,Ft,Bt.data):e.texImage2D(s.TEXTURE_2D,Q,Ot,Bt.width,Bt.height,0,Gt,Ft,Bt.data);T.generateMipmaps=!1}else kt?(he&&e.texStorage2D(s.TEXTURE_2D,Pt,Ot,ht.width,ht.height),Z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht.width,ht.height,Gt,Ft,ht.data)):e.texImage2D(s.TEXTURE_2D,0,Ot,ht.width,ht.height,0,Gt,Ft,ht.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){kt&&he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Pt,Ot,te[0].width,te[0].height,ht.depth);for(let Q=0,Ct=te.length;Q<Ct;Q++)Bt=te[Q],T.format!==An?Gt!==null?kt?Z&&e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,Bt.width,Bt.height,ht.depth,Gt,Bt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,Ot,Bt.width,Bt.height,ht.depth,0,Bt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?Z&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,Bt.width,Bt.height,ht.depth,Gt,Ft,Bt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,Ot,Bt.width,Bt.height,ht.depth,0,Gt,Ft,Bt.data)}else{kt&&he&&e.texStorage2D(s.TEXTURE_2D,Pt,Ot,te[0].width,te[0].height);for(let Q=0,Ct=te.length;Q<Ct;Q++)Bt=te[Q],T.format!==An?Gt!==null?kt?Z&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,Bt.width,Bt.height,Gt,Bt.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,Ot,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?Z&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,Bt.width,Bt.height,Gt,Ft,Bt.data):e.texImage2D(s.TEXTURE_2D,Q,Ot,Bt.width,Bt.height,0,Gt,Ft,Bt.data)}else if(T.isDataArrayTexture)kt?(he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Pt,Ot,ht.width,ht.height,ht.depth),Z&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Gt,Ft,ht.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ot,ht.width,ht.height,ht.depth,0,Gt,Ft,ht.data);else if(T.isData3DTexture)kt?(he&&e.texStorage3D(s.TEXTURE_3D,Pt,Ot,ht.width,ht.height,ht.depth),Z&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Gt,Ft,ht.data)):e.texImage3D(s.TEXTURE_3D,0,Ot,ht.width,ht.height,ht.depth,0,Gt,Ft,ht.data);else if(T.isFramebufferTexture){if(he)if(kt)e.texStorage2D(s.TEXTURE_2D,Pt,Ot,ht.width,ht.height);else{let Q=ht.width,Ct=ht.height;for(let Dt=0;Dt<Pt;Dt++)e.texImage2D(s.TEXTURE_2D,Dt,Ot,Q,Ct,0,Gt,Ft,null),Q>>=1,Ct>>=1}}else if(te.length>0&&re){if(kt&&he){let Q=Lt(te[0]);e.texStorage2D(s.TEXTURE_2D,Pt,Ot,Q.width,Q.height)}for(let Q=0,Ct=te.length;Q<Ct;Q++)Bt=te[Q],kt?Z&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,Gt,Ft,Bt):e.texImage2D(s.TEXTURE_2D,Q,Ot,Gt,Ft,Bt);T.generateMipmaps=!1}else if(kt){if(he){let Q=Lt(ht);e.texStorage2D(s.TEXTURE_2D,Pt,Ot,Q.width,Q.height)}Z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Gt,Ft,ht)}else e.texImage2D(s.TEXTURE_2D,0,Ot,Gt,Ft,ht);x(T,re)&&y(it),Mt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function at(U,T,j){if(T.image.length!==6)return;let it=V(U,T),ut=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+j);let dt=n.get(ut);if(ut.version!==dt.__version||it===!0){e.activeTexture(s.TEXTURE0+j);let Mt=pe.getPrimaries(pe.workingColorSpace),At=T.colorSpace===Ps?null:pe.getPrimaries(T.colorSpace),gt=T.colorSpace===Ps||Mt===At?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Et=T.isCompressedTexture||T.image[0].isCompressedTexture,Nt=T.image[0]&&T.image[0].isDataTexture,ht=[];for(let Q=0;Q<6;Q++)!Et&&!Nt?ht[Q]=m(T.image[Q],!1,!0,i.maxCubemapSize):ht[Q]=Nt?T.image[Q].image:T.image[Q],ht[Q]=St(T,ht[Q]);let re=ht[0],Gt=p(re)||a,Ft=r.convert(T.format,T.colorSpace),Ot=r.convert(T.type),Bt=b(T.internalFormat,Ft,Ot,T.colorSpace),te=a&&T.isVideoTexture!==!0,kt=dt.__version===void 0||it===!0,he=ut.dataReady,Z=w(T,re,Gt);H(s.TEXTURE_CUBE_MAP,T,Gt);let Pt;if(Et){te&&kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Z,Bt,re.width,re.height);for(let Q=0;Q<6;Q++){Pt=ht[Q].mipmaps;for(let Ct=0;Ct<Pt.length;Ct++){let Dt=Pt[Ct];T.format!==An?Ft!==null?te?he&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct,0,0,Dt.width,Dt.height,Ft,Dt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct,Bt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?he&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct,0,0,Dt.width,Dt.height,Ft,Ot,Dt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct,Bt,Dt.width,Dt.height,0,Ft,Ot,Dt.data)}}}else{if(Pt=T.mipmaps,te&&kt){Pt.length>0&&Z++;let Q=Lt(ht[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Z,Bt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(Nt){te?he&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ht[Q].width,ht[Q].height,Ft,Ot,ht[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Bt,ht[Q].width,ht[Q].height,0,Ft,Ot,ht[Q].data);for(let Ct=0;Ct<Pt.length;Ct++){let Zt=Pt[Ct].image[Q].image;te?he&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct+1,0,0,Zt.width,Zt.height,Ft,Ot,Zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct+1,Bt,Zt.width,Zt.height,0,Ft,Ot,Zt.data)}}else{te?he&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ft,Ot,ht[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Bt,Ft,Ot,ht[Q]);for(let Ct=0;Ct<Pt.length;Ct++){let Dt=Pt[Ct];te?he&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct+1,0,0,Ft,Ot,Dt.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct+1,Bt,Ft,Ot,Dt.image[Q])}}}x(T,Gt)&&y(s.TEXTURE_CUBE_MAP),dt.__version=ut.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function tt(U,T,j,it,ut,dt){let Mt=r.convert(j.format,j.colorSpace),At=r.convert(j.type),gt=b(j.internalFormat,Mt,At,j.colorSpace);if(!n.get(T).__hasExternalTextures){let Nt=Math.max(1,T.width>>dt),ht=Math.max(1,T.height>>dt);ut===s.TEXTURE_3D||ut===s.TEXTURE_2D_ARRAY?e.texImage3D(ut,dt,gt,Nt,ht,T.depth,0,Mt,At,null):e.texImage2D(ut,dt,gt,Nt,ht,0,Mt,At,null)}e.bindFramebuffer(s.FRAMEBUFFER,U),st(T)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,ut,n.get(j).__webglTexture,0,ot(T)):(ut===s.TEXTURE_2D||ut>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,ut,n.get(j).__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(U,T,j){if(s.bindRenderbuffer(s.RENDERBUFFER,U),T.depthBuffer&&!T.stencilBuffer){let it=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(j||st(T)){let ut=T.depthTexture;ut&&ut.isDepthTexture&&(ut.type===Si?it=s.DEPTH_COMPONENT32F:ut.type===Is&&(it=s.DEPTH_COMPONENT24));let dt=ot(T);st(T)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,it,T.width,T.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,it,T.width,T.height)}else s.renderbufferStorage(s.RENDERBUFFER,it,T.width,T.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,U)}else if(T.depthBuffer&&T.stencilBuffer){let it=ot(T);j&&st(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,it,s.DEPTH24_STENCIL8,T.width,T.height):st(T)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,s.DEPTH24_STENCIL8,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,U)}else{let it=T.textures;for(let ut=0;ut<it.length;ut++){let dt=it[ut],Mt=r.convert(dt.format,dt.colorSpace),At=r.convert(dt.type),gt=b(dt.internalFormat,Mt,At,dt.colorSpace),Et=ot(T);j&&st(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et,gt,T.width,T.height):st(T)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et,gt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,gt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function yt(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),k(T.depthTexture,0);let it=n.get(T.depthTexture).__webglTexture,ut=ot(T);if(T.depthTexture.format===ar)st(T)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,ut):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(T.depthTexture.format===eo)st(T)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,ut):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Tt(U){let T=n.get(U),j=U.isWebGLCubeRenderTarget===!0;if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");yt(T.__webglFramebuffer,U)}else if(j){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]=s.createRenderbuffer(),ct(T.__webglDepthbuffer[it],U,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=s.createRenderbuffer(),ct(T.__webglDepthbuffer,U,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function N(U,T,j){let it=n.get(U);T!==void 0&&tt(it.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&Tt(U)}function pt(U){let T=U.texture,j=n.get(U),it=n.get(T);U.addEventListener("dispose",R);let ut=U.textures,dt=U.isWebGLCubeRenderTarget===!0,Mt=ut.length>1,At=p(U)||a;if(Mt||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=T.version,o.memory.textures++),dt){j.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(a&&T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer[gt]=[];for(let Et=0;Et<T.mipmaps.length;Et++)j.__webglFramebuffer[gt][Et]=s.createFramebuffer()}else j.__webglFramebuffer[gt]=s.createFramebuffer()}else{if(a&&T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer=[];for(let gt=0;gt<T.mipmaps.length;gt++)j.__webglFramebuffer[gt]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(Mt)if(i.drawBuffers)for(let gt=0,Et=ut.length;gt<Et;gt++){let Nt=n.get(ut[gt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=s.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&U.samples>0&&st(U)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let gt=0;gt<ut.length;gt++){let Et=ut[gt];j.__webglColorRenderbuffer[gt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[gt]);let Nt=r.convert(Et.format,Et.colorSpace),ht=r.convert(Et.type),re=b(Et.internalFormat,Nt,ht,Et.colorSpace,U.isXRRenderTarget===!0),Gt=ot(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt,re,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,j.__webglColorRenderbuffer[gt])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),ct(j.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),H(s.TEXTURE_CUBE_MAP,T,At);for(let gt=0;gt<6;gt++)if(a&&T.mipmaps&&T.mipmaps.length>0)for(let Et=0;Et<T.mipmaps.length;Et++)tt(j.__webglFramebuffer[gt][Et],U,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Et);else tt(j.__webglFramebuffer[gt],U,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);x(T,At)&&y(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let gt=0,Et=ut.length;gt<Et;gt++){let Nt=ut[gt],ht=n.get(Nt);e.bindTexture(s.TEXTURE_2D,ht.__webglTexture),H(s.TEXTURE_2D,Nt,At),tt(j.__webglFramebuffer,U,Nt,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,0),x(Nt,At)&&y(s.TEXTURE_2D)}e.unbindTexture()}else{let gt=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(a?gt=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(gt,it.__webglTexture),H(gt,T,At),a&&T.mipmaps&&T.mipmaps.length>0)for(let Et=0;Et<T.mipmaps.length;Et++)tt(j.__webglFramebuffer[Et],U,T,s.COLOR_ATTACHMENT0,gt,Et);else tt(j.__webglFramebuffer,U,T,s.COLOR_ATTACHMENT0,gt,0);x(T,At)&&y(gt),e.unbindTexture()}U.depthBuffer&&Tt(U)}function et(U){let T=p(U)||a,j=U.textures;for(let it=0,ut=j.length;it<ut;it++){let dt=j[it];if(x(dt,T)){let Mt=U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,At=n.get(dt).__webglTexture;e.bindTexture(Mt,At),y(Mt),e.unbindTexture()}}}function mt(U){if(a&&U.samples>0&&st(U)===!1){let T=U.textures,j=U.width,it=U.height,ut=s.COLOR_BUFFER_BIT,dt=[],Mt=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=n.get(U),gt=T.length>1;if(gt)for(let Et=0;Et<T.length;Et++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Et=0;Et<T.length;Et++){dt.push(s.COLOR_ATTACHMENT0+Et),U.depthBuffer&&dt.push(Mt);let Nt=At.__ignoreDepthValues!==void 0?At.__ignoreDepthValues:!1;if(Nt===!1&&(U.depthBuffer&&(ut|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&(ut|=s.STENCIL_BUFFER_BIT)),gt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[Et]),Nt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Mt]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Mt])),gt){let ht=n.get(T[Et]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ht,0)}s.blitFramebuffer(0,0,j,it,0,0,j,it,ut,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,dt)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),gt)for(let Et=0;Et<T.length;Et++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);let Nt=n.get(T[Et]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,Nt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}}function ot(U){return Math.min(i.maxSamples,U.samples)}function st(U){let T=n.get(U);return a&&U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function vt(U){let T=o.render.frame;f.get(U)!==T&&(f.set(U,T),U.update())}function St(U,T){let j=U.colorSpace,it=U.format,ut=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||U.format===Dl||j!==Bi&&j!==Ps&&(pe.getTransfer(j)===Se?a===!1?t.has("EXT_sRGB")===!0&&it===An?(U.format=Dl,U.minFilter=nn,U.generateMipmaps=!1):T=ac.sRGBToLinear(T):(it!==An||ut!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),T}function Lt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(h.width=U.displayWidth,h.height=U.displayHeight):(h.width=U.width,h.height=U.height),h}this.allocateTextureUnit=O,this.resetTextureUnits=P,this.setTexture2D=k,this.setTexture2DArray=Y,this.setTexture3D=$,this.setTextureCube=nt,this.rebindTextures=N,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=st}function T2(s,t,e){let n=e.isWebGL2;function i(r,o=Ps){let a,c=pe.getTransfer(o);if(r===Fi)return s.UNSIGNED_BYTE;if(r===Wd)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Xd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===vp)return s.BYTE;if(r===_p)return s.SHORT;if(r===Eh)return s.UNSIGNED_SHORT;if(r===Hd)return s.INT;if(r===Is)return s.UNSIGNED_INT;if(r===Si)return s.FLOAT;if(r===cr)return n?s.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===yp)return s.ALPHA;if(r===An)return s.RGBA;if(r===Mp)return s.LUMINANCE;if(r===bp)return s.LUMINANCE_ALPHA;if(r===ar)return s.DEPTH_COMPONENT;if(r===eo)return s.DEPTH_STENCIL;if(r===Dl)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===qd)return s.RED;if(r===Yd)return s.RED_INTEGER;if(r===wp)return s.RG;if(r===Zd)return s.RG_INTEGER;if(r===$d)return s.RGBA_INTEGER;if(r===qc||r===Yc||r===Zc||r===$c)if(c===Se)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===qc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Yc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Zc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===$c)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===qc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Yc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Zc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===$c)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===cu||r===lu||r===hu||r===uu)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===cu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===lu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===hu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===uu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Jd)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===du||r===fu)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===du)return c===Se?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===fu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===pu||r===mu||r===gu||r===xu||r===vu||r===_u||r===yu||r===Mu||r===bu||r===wu||r===Su||r===Eu||r===Au||r===Tu)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===pu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===mu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===gu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===xu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===vu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===_u)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===yu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Mu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===bu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===wu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Su)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Eu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Au)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Tu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Jc||r===Cu||r===Ru)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Jc)return c===Se?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Cu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ru)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Sp||r===Pu||r===Iu||r===Lu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Jc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Pu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Iu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Lu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===or?n?s.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var Zl=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Wt=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},C2={type:"move"},ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C2)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},R2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,$l=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Kn,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,i=new hn({extensions:{fragDepth:!0},vertexShader:R2,fragmentShader:P2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new xt(new On(20,20),i)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},Jl=class extends Ds{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,g=null,v=new $l,m=e.getContextAttributes(),p=null,_=null,x=[],y=[],b=new _t,w=null,S=new xn;S.layers.enable(1),S.viewport=new me;let A=new xn;A.layers.enable(2),A.viewport=new me;let R=[S,A],M=new Zl;M.layers.enable(1),M.layers.enable(2);let E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let V=x[H];return V===void 0&&(V=new ko,x[H]=V),V.getTargetRaySpace()},this.getControllerGrip=function(H){let V=x[H];return V===void 0&&(V=new ko,x[H]=V),V.getGripSpace()},this.getHand=function(H){let V=x[H];return V===void 0&&(V=new ko,x[H]=V),V.getHandSpace()};function z(H){let V=y.indexOf(H.inputSource);if(V===-1)return;let lt=x[V];lt!==void 0&&(lt.update(H.inputSource,H.frame,l||o),lt.dispatchEvent({type:H.type,data:H.inputSource}))}function P(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",O);for(let H=0;H<x.length;H++){let V=y[H];V!==null&&(y[H]=null,x[H].disconnect(V))}E=null,I=null,v.reset(),t.setRenderTarget(p),u=null,d=null,f=null,i=null,_=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",P),i.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let V={antialias:i.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,V),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Ei(u.framebufferWidth,u.framebufferHeight,{format:An,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let V=null,lt=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=m.stencil?eo:ar,lt=m.stencil?or:Is);let tt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};f=new XRWebGLBinding(i,e),d=f.createProjectionLayer(tt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Ei(d.textureWidth,d.textureHeight,{format:An,type:Fi,depthTexture:new mc(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let ct=t.properties.get(_);ct.__ignoreDepthValues=d.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),K.setContext(i),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function O(H){for(let V=0;V<H.removed.length;V++){let lt=H.removed[V],at=y.indexOf(lt);at>=0&&(y[at]=null,x[at].disconnect(lt))}for(let V=0;V<H.added.length;V++){let lt=H.added[V],at=y.indexOf(lt);if(at===-1){for(let ct=0;ct<x.length;ct++)if(ct>=y.length){y.push(lt),at=ct;break}else if(y[ct]===null){y[ct]=lt,at=ct;break}if(at===-1)break}let tt=x[at];tt&&tt.connect(lt)}}let L=new G,k=new G;function Y(H,V,lt){L.setFromMatrixPosition(V.matrixWorld),k.setFromMatrixPosition(lt.matrixWorld);let at=L.distanceTo(k),tt=V.projectionMatrix.elements,ct=lt.projectionMatrix.elements,yt=tt[14]/(tt[10]-1),Tt=tt[14]/(tt[10]+1),N=(tt[9]+1)/tt[5],pt=(tt[9]-1)/tt[5],et=(tt[8]-1)/tt[0],mt=(ct[8]+1)/ct[0],ot=yt*et,st=yt*mt,vt=at/(-et+mt),St=vt*-et;V.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(St),H.translateZ(vt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();let Lt=yt+vt,U=Tt+vt,T=ot-St,j=st+(at-St),it=N*Tt/U*Lt,ut=pt*Tt/U*Lt;H.projectionMatrix.makePerspective(T,j,it,ut,Lt,U),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}function $(H,V){V===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(V.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;v.texture!==null&&(H.near=v.depthNear,H.far=v.depthFar),M.near=A.near=S.near=H.near,M.far=A.far=S.far=H.far,(E!==M.near||I!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,I=M.far,S.near=E,S.far=I,A.near=E,A.far=I,S.updateProjectionMatrix(),A.updateProjectionMatrix(),H.updateProjectionMatrix());let V=H.parent,lt=M.cameras;$(M,V);for(let at=0;at<lt.length;at++)$(lt[at],V);lt.length===2?Y(M,S,A):M.projectionMatrix.copy(S.projectionMatrix),nt(H,M,V)};function nt(H,V,lt){lt===null?H.matrix.copy(V.matrixWorld):(H.matrix.copy(lt.matrixWorld),H.matrix.invert(),H.matrix.multiply(V.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(V.projectionMatrix),H.projectionMatrixInverse.copy(V.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ul*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(H){c=H,d!==null&&(d.fixedFoveation=H),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=H)},this.hasDepthSensing=function(){return v.texture!==null};let rt=null;function ft(H,V){if(h=V.getViewerPose(l||o),g=V,h!==null){let lt=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let at=!1;lt.length!==M.cameras.length&&(M.cameras.length=0,at=!0);for(let ct=0;ct<lt.length;ct++){let yt=lt[ct],Tt=null;if(u!==null)Tt=u.getViewport(yt);else{let pt=f.getViewSubImage(d,yt);Tt=pt.viewport,ct===0&&(t.setRenderTargetTextures(_,pt.colorTexture,d.ignoreDepthValues?void 0:pt.depthStencilTexture),t.setRenderTarget(_))}let N=R[ct];N===void 0&&(N=new xn,N.layers.enable(ct),N.viewport=new me,R[ct]=N),N.matrix.fromArray(yt.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(yt.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),ct===0&&(M.matrix.copy(N.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),at===!0&&M.cameras.push(N)}let tt=i.enabledFeatures;if(tt&&tt.includes("depth-sensing")){let ct=f.getDepthInformation(lt[0]);ct&&ct.isValid&&ct.texture&&v.init(t,ct,i.renderState)}}for(let lt=0;lt<x.length;lt++){let at=y[lt],tt=x[lt];at!==null&&tt!==void 0&&tt.update(at,V,l||o)}v.render(t,M),rt&&rt(H,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),g=null}let K=new nf;K.setAnimationLoop(ft),this.setAnimationLoop=function(H){rt=H},this.dispose=function(){}}},nr=new Ve,I2=new zt;function L2(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ef(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,_,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),x=_.envMap,y=_.envMapRotation;if(x&&(m.envMap.value=x,nr.copy(y),nr.x*=-1,nr.y*=-1,nr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),m.envMapRotation.value.setFromMatrix4(I2.makeRotationFromEuler(nr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let b=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*b,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function D2(s,t,e,n){let i={},r={},o=[],a=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(_,x){let y=x.program;n.uniformBlockBinding(_,y)}function l(_,x){let y=i[_.id];y===void 0&&(g(_),y=h(_),i[_.id]=y,_.addEventListener("dispose",m));let b=x.program;n.updateUBOMapping(_,b);let w=t.render.frame;r[_.id]!==w&&(d(_),r[_.id]=w)}function h(_){let x=f();_.__bindingPointIndex=x;let y=s.createBuffer(),b=_.__size,w=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,b,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let x=i[_.id],y=_.uniforms,b=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let w=0,S=y.length;w<S;w++){let A=Array.isArray(y[w])?y[w]:[y[w]];for(let R=0,M=A.length;R<M;R++){let E=A[R];if(u(E,w,R,b)===!0){let I=E.__offset,z=Array.isArray(E.value)?E.value:[E.value],P=0;for(let O=0;O<z.length;O++){let L=z[O],k=v(L);typeof L=="number"||typeof L=="boolean"?(E.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,I+P,E.__data)):L.isMatrix3?(E.__data[0]=L.elements[0],E.__data[1]=L.elements[1],E.__data[2]=L.elements[2],E.__data[3]=0,E.__data[4]=L.elements[3],E.__data[5]=L.elements[4],E.__data[6]=L.elements[5],E.__data[7]=0,E.__data[8]=L.elements[6],E.__data[9]=L.elements[7],E.__data[10]=L.elements[8],E.__data[11]=0):(L.toArray(E.__data,P),P+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(_,x,y,b){let w=_.value,S=x+"_"+y;if(b[S]===void 0)return typeof w=="number"||typeof w=="boolean"?b[S]=w:b[S]=w.clone(),!0;{let A=b[S];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return b[S]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(_){let x=_.uniforms,y=0,b=16;for(let S=0,A=x.length;S<A;S++){let R=Array.isArray(x[S])?x[S]:[x[S]];for(let M=0,E=R.length;M<E;M++){let I=R[M],z=Array.isArray(I.value)?I.value:[I.value];for(let P=0,O=z.length;P<O;P++){let L=z[P],k=v(L),Y=y%b;Y!==0&&b-Y<k.boundary&&(y+=b-Y),I.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=k.storage}}}let w=y%b;return w>0&&(y+=b-w),_.__size=y,_.__cache={},this}function v(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){let x=_.target;x.removeEventListener("dispose",m);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var $o=class{constructor(t={}){let{canvas:e=Fp(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let u=new Uint32Array(4),g=new Int32Array(4),v=null,m=null,p=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Li,this._useLegacyLights=!1,this.toneMapping=Ni,this.toneMappingExposure=1;let x=this,y=!1,b=0,w=0,S=null,A=-1,R=null,M=new me,E=new me,I=null,z=new qt(0),P=0,O=e.width,L=e.height,k=1,Y=null,$=null,nt=new me(0,0,O,L),rt=new me(0,0,O,L),ft=!1,K=new Zo,H=!1,V=!1,lt=null,at=new zt,tt=new _t,ct=new G,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Tt(){return S===null?k:1}let N=n;function pt(D,J){for(let F=0;F<D.length;F++){let W=D[F],q=e.getContext(W,J);if(q!==null)return q}return null}try{let D={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Z,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),N===null){let J=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&J.shift(),N=pt(J,D),N===null)throw pt(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let et,mt,ot,st,vt,St,Lt,U,T,j,it,ut,dt,Mt,At,gt,Et,Nt,ht,re,Gt,Ft,Ot,Bt;function te(){et=new $1(N),mt=new H1(N,et,t),et.init(mt),Ft=new T2(N,et,mt),ot=new E2(N,et,mt),st=new j1(N),vt=new f2,St=new A2(N,et,ot,vt,mt,Ft,st),Lt=new X1(x),U=new Z1(x),T=new sm(N,mt),Ot=new V1(N,et,T,mt),j=new J1(N,T,st,Ot),it=new ng(N,j,T,st),ht=new eg(N,mt,St),gt=new W1(vt),ut=new d2(x,Lt,U,et,mt,Ot,gt),dt=new L2(x,vt),Mt=new m2,At=new M2(et,mt),Nt=new k1(x,Lt,U,ot,it,d,c),Et=new S2(x,it,mt),Bt=new D2(N,st,mt,ot),re=new G1(N,et,st,mt),Gt=new K1(N,et,st,mt),st.programs=ut.programs,x.capabilities=mt,x.extensions=et,x.properties=vt,x.renderLists=Mt,x.shadowMap=Et,x.state=ot,x.info=st}te();let kt=new Jl(x,N);this.xr=kt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let D=et.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=et.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(D){D!==void 0&&(k=D,this.setSize(O,L,!1))},this.getSize=function(D){return D.set(O,L)},this.setSize=function(D,J,F=!0){if(kt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=D,L=J,e.width=Math.floor(D*k),e.height=Math.floor(J*k),F===!0&&(e.style.width=D+"px",e.style.height=J+"px"),this.setViewport(0,0,D,J)},this.getDrawingBufferSize=function(D){return D.set(O*k,L*k).floor()},this.setDrawingBufferSize=function(D,J,F){O=D,L=J,k=F,e.width=Math.floor(D*F),e.height=Math.floor(J*F),this.setViewport(0,0,D,J)},this.getCurrentViewport=function(D){return D.copy(M)},this.getViewport=function(D){return D.copy(nt)},this.setViewport=function(D,J,F,W){D.isVector4?nt.set(D.x,D.y,D.z,D.w):nt.set(D,J,F,W),ot.viewport(M.copy(nt).multiplyScalar(k).round())},this.getScissor=function(D){return D.copy(rt)},this.setScissor=function(D,J,F,W){D.isVector4?rt.set(D.x,D.y,D.z,D.w):rt.set(D,J,F,W),ot.scissor(E.copy(rt).multiplyScalar(k).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(D){ot.setScissorTest(ft=D)},this.setOpaqueSort=function(D){Y=D},this.setTransparentSort=function(D){$=D},this.getClearColor=function(D){return D.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(D=!0,J=!0,F=!0){let W=0;if(D){let q=!1;if(S!==null){let wt=S.texture.format;q=wt===$d||wt===Zd||wt===Yd}if(q){let wt=S.texture.type,It=wt===Fi||wt===Is||wt===Eh||wt===or||wt===Wd||wt===Xd,bt=Nt.getClearColor(),Ht=Nt.getClearAlpha(),Xt=bt.r,Kt=bt.g,$t=bt.b;It?(u[0]=Xt,u[1]=Kt,u[2]=$t,u[3]=Ht,N.clearBufferuiv(N.COLOR,0,u)):(g[0]=Xt,g[1]=Kt,g[2]=$t,g[3]=Ht,N.clearBufferiv(N.COLOR,0,g))}else W|=N.COLOR_BUFFER_BIT}J&&(W|=N.DEPTH_BUFFER_BIT),F&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Z,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Mt.dispose(),At.dispose(),vt.dispose(),Lt.dispose(),U.dispose(),it.dispose(),Ot.dispose(),Bt.dispose(),ut.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",bn),kt.removeEventListener("sessionend",ce),lt&&(lt.dispose(),lt=null),qe.stop()};function he(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Z(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let D=st.autoReset,J=Et.enabled,F=Et.autoUpdate,W=Et.needsUpdate,q=Et.type;te(),st.autoReset=D,Et.enabled=J,Et.autoUpdate=F,Et.needsUpdate=W,Et.type=q}function Pt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Q(D){let J=D.target;J.removeEventListener("dispose",Q),Ct(J)}function Ct(D){Dt(D),vt.remove(D)}function Dt(D){let J=vt.get(D).programs;J!==void 0&&(J.forEach(function(F){ut.releaseProgram(F)}),D.isShaderMaterial&&ut.releaseShaderCache(D))}this.renderBufferDirect=function(D,J,F,W,q,wt){J===null&&(J=yt);let It=q.isMesh&&q.matrixWorld.determinant()<0,bt=Ma(D,J,F,W,q);ot.setMaterial(W,It);let Ht=F.index,Xt=1;if(W.wireframe===!0){if(Ht=j.getWireframeAttribute(F),Ht===void 0)return;Xt=2}let Kt=F.drawRange,$t=F.attributes.position,Te=Kt.start*Xt,wn=(Kt.start+Kt.count)*Xt;wt!==null&&(Te=Math.max(Te,wt.start*Xt),wn=Math.min(wn,(wt.start+wt.count)*Xt)),Ht!==null?(Te=Math.max(Te,0),wn=Math.min(wn,Ht.count)):$t!=null&&(Te=Math.max(Te,0),wn=Math.min(wn,$t.count));let ze=wn-Te;if(ze<0||ze===1/0)return;Ot.setup(q,W,bt,F,Ht);let Sn,ye=re;if(Ht!==null&&(Sn=T.get(Ht),ye=Gt,ye.setIndex(Sn)),q.isMesh)W.wireframe===!0?(ot.setLineWidth(W.wireframeLinewidth*Tt()),ye.setMode(N.LINES)):ye.setMode(N.TRIANGLES);else if(q.isLine){let Jt=W.linewidth;Jt===void 0&&(Jt=1),ot.setLineWidth(Jt*Tt()),q.isLineSegments?ye.setMode(N.LINES):q.isLineLoop?ye.setMode(N.LINE_LOOP):ye.setMode(N.LINE_STRIP)}else q.isPoints?ye.setMode(N.POINTS):q.isSprite&&ye.setMode(N.TRIANGLES);if(q.isBatchedMesh)ye.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)ye.renderInstances(Te,ze,q.count);else if(F.isInstancedBufferGeometry){let Jt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,vi=Math.min(F.instanceCount,Jt);ye.renderInstances(Te,ze,vi)}else ye.render(Te,ze)};function Zt(D,J,F){D.transparent===!0&&D.side===ie&&D.forceSinglePass===!1?(D.side=ln,D.needsUpdate=!0,Ys(D,J,F),D.side=Ls,D.needsUpdate=!0,Ys(D,J,F),D.side=ie):Ys(D,J,F)}this.compile=function(D,J,F=null){F===null&&(F=D),m=At.get(F),m.init(),_.push(m),F.traverseVisible(function(q){q.isLight&&q.layers.test(J.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),D!==F&&D.traverseVisible(function(q){q.isLight&&q.layers.test(J.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights(x._useLegacyLights);let W=new Set;return D.traverse(function(q){let wt=q.material;if(wt)if(Array.isArray(wt))for(let It=0;It<wt.length;It++){let bt=wt[It];Zt(bt,F,q),W.add(bt)}else Zt(wt,F,q),W.add(wt)}),_.pop(),m=null,W},this.compileAsync=function(D,J,F=null){let W=this.compile(D,J,F);return new Promise(q=>{function wt(){if(W.forEach(function(It){vt.get(It).currentProgram.isReady()&&W.delete(It)}),W.size===0){q(D);return}setTimeout(wt,10)}et.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let fe=null;function xe(D){fe&&fe(D)}function bn(){qe.stop()}function ce(){qe.start()}let qe=new nf;qe.setAnimationLoop(xe),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(D){fe=D,kt.setAnimationLoop(D),D===null?qe.stop():qe.start()},kt.addEventListener("sessionstart",bn),kt.addEventListener("sessionend",ce),this.render=function(D,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(J),J=kt.getCamera()),D.isScene===!0&&D.onBeforeRender(x,D,J,S),m=At.get(D,_.length),m.init(),_.push(m),at.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),K.setFromProjectionMatrix(at),V=this.localClippingEnabled,H=gt.init(this.clippingPlanes,V),v=Mt.get(D,p.length),v.init(),p.push(v),Nn(D,J,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(Y,$),this.info.render.frame++,H===!0&&gt.beginShadows();let F=m.state.shadowsArray;if(Et.render(F,D,J),H===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1)&&Nt.render(v,D),m.setupLights(x._useLegacyLights),J.isArrayCamera){let W=J.cameras;for(let q=0,wt=W.length;q<wt;q++){let It=W[q];Ar(v,D,It,It.viewport)}}else Ar(v,D,J);S!==null&&(St.updateMultisampleRenderTarget(S),St.updateRenderTargetMipmap(S)),D.isScene===!0&&D.onAfterRender(x,D,J),Ot.resetDefaultState(),A=-1,R=null,_.pop(),_.length>0?m=_[_.length-1]:m=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Nn(D,J,F,W){if(D.visible===!1)return;if(D.layers.test(J.layers)){if(D.isGroup)F=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(J);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||K.intersectsSprite(D)){W&&ct.setFromMatrixPosition(D.matrixWorld).applyMatrix4(at);let It=it.update(D),bt=D.material;bt.visible&&v.push(D,It,bt,F,ct.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||K.intersectsObject(D))){let It=it.update(D),bt=D.material;if(W&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),ct.copy(D.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),ct.copy(It.boundingSphere.center)),ct.applyMatrix4(D.matrixWorld).applyMatrix4(at)),Array.isArray(bt)){let Ht=It.groups;for(let Xt=0,Kt=Ht.length;Xt<Kt;Xt++){let $t=Ht[Xt],Te=bt[$t.materialIndex];Te&&Te.visible&&v.push(D,It,Te,F,ct.z,$t)}}else bt.visible&&v.push(D,It,bt,F,ct.z,null)}}let wt=D.children;for(let It=0,bt=wt.length;It<bt;It++)Nn(wt[It],J,F,W)}function Ar(D,J,F,W){let q=D.opaque,wt=D.transmissive,It=D.transparent;m.setupLightsView(F),H===!0&&gt.setGlobalState(x.clippingPlanes,F),wt.length>0&&Tr(q,wt,J,F),W&&ot.viewport(M.copy(W)),q.length>0&&bs(q,J,F),wt.length>0&&bs(wt,J,F),It.length>0&&bs(It,J,F),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Tr(D,J,F,W){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;let wt=mt.isWebGL2;lt===null&&(lt=new Ei(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")?cr:Fi,minFilter:ss,samples:wt?4:0})),x.getDrawingBufferSize(tt),wt?lt.setSize(tt.x,tt.y):lt.setSize(Nl(tt.x),Nl(tt.y));let It=x.getRenderTarget();x.setRenderTarget(lt),x.getClearColor(z),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear();let bt=x.toneMapping;x.toneMapping=Ni,bs(D,F,W),St.updateMultisampleRenderTarget(lt),St.updateRenderTargetMipmap(lt);let Ht=!1;for(let Xt=0,Kt=J.length;Xt<Kt;Xt++){let $t=J[Xt],Te=$t.object,wn=$t.geometry,ze=$t.material,Sn=$t.group;if(ze.side===ie&&Te.layers.test(W.layers)){let ye=ze.side;ze.side=ln,ze.needsUpdate=!0,ws(Te,F,W,wn,ze,Sn),ze.side=ye,ze.needsUpdate=!0,Ht=!0}}Ht===!0&&(St.updateMultisampleRenderTarget(lt),St.updateRenderTargetMipmap(lt)),x.setRenderTarget(It),x.setClearColor(z,P),x.toneMapping=bt}function bs(D,J,F){let W=J.isScene===!0?J.overrideMaterial:null;for(let q=0,wt=D.length;q<wt;q++){let It=D[q],bt=It.object,Ht=It.geometry,Xt=W===null?It.material:W,Kt=It.group;bt.layers.test(F.layers)&&ws(bt,J,F,Ht,Xt,Kt)}}function ws(D,J,F,W,q,wt){D.onBeforeRender(x,J,F,W,q,wt),D.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),q.onBeforeRender(x,J,F,W,D,wt),q.transparent===!0&&q.side===ie&&q.forceSinglePass===!1?(q.side=ln,q.needsUpdate=!0,x.renderBufferDirect(F,J,W,q,D,wt),q.side=Ls,q.needsUpdate=!0,x.renderBufferDirect(F,J,W,q,D,wt),q.side=ie):x.renderBufferDirect(F,J,W,q,D,wt),D.onAfterRender(x,J,F,W,q,wt)}function Ys(D,J,F){J.isScene!==!0&&(J=yt);let W=vt.get(D),q=m.state.lights,wt=m.state.shadowsArray,It=q.state.version,bt=ut.getParameters(D,q.state,wt,J,F),Ht=ut.getProgramCacheKey(bt),Xt=W.programs;W.environment=D.isMeshStandardMaterial?J.environment:null,W.fog=J.fog,W.envMap=(D.isMeshStandardMaterial?U:Lt).get(D.envMap||W.environment),W.envMapRotation=W.environment!==null&&D.envMap===null?J.environmentRotation:D.envMapRotation,Xt===void 0&&(D.addEventListener("dispose",Q),Xt=new Map,W.programs=Xt);let Kt=Xt.get(Ht);if(Kt!==void 0){if(W.currentProgram===Kt&&W.lightsStateVersion===It)return Ro(D,bt),Kt}else bt.uniforms=ut.getUniforms(D),D.onBuild(F,bt,x),D.onBeforeCompile(bt,x),Kt=ut.acquireProgram(bt,Ht),Xt.set(Ht,Kt),W.uniforms=bt.uniforms;let $t=W.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&($t.clippingPlanes=gt.uniform),Ro(D,bt),W.needsLights=Cr(D),W.lightsStateVersion=It,W.needsLights&&($t.ambientLightColor.value=q.state.ambient,$t.lightProbe.value=q.state.probe,$t.directionalLights.value=q.state.directional,$t.directionalLightShadows.value=q.state.directionalShadow,$t.spotLights.value=q.state.spot,$t.spotLightShadows.value=q.state.spotShadow,$t.rectAreaLights.value=q.state.rectArea,$t.ltc_1.value=q.state.rectAreaLTC1,$t.ltc_2.value=q.state.rectAreaLTC2,$t.pointLights.value=q.state.point,$t.pointLightShadows.value=q.state.pointShadow,$t.hemisphereLights.value=q.state.hemi,$t.directionalShadowMap.value=q.state.directionalShadowMap,$t.directionalShadowMatrix.value=q.state.directionalShadowMatrix,$t.spotShadowMap.value=q.state.spotShadowMap,$t.spotLightMatrix.value=q.state.spotLightMatrix,$t.spotLightMap.value=q.state.spotLightMap,$t.pointShadowMap.value=q.state.pointShadowMap,$t.pointShadowMatrix.value=q.state.pointShadowMatrix),W.currentProgram=Kt,W.uniformsList=null,Kt}function Zs(D){if(D.uniformsList===null){let J=D.currentProgram.getUniforms();D.uniformsList=jr.seqWithValue(J.seq,D.uniforms)}return D.uniformsList}function Ro(D,J){let F=vt.get(D);F.outputColorSpace=J.outputColorSpace,F.batching=J.batching,F.instancing=J.instancing,F.instancingColor=J.instancingColor,F.instancingMorph=J.instancingMorph,F.skinning=J.skinning,F.morphTargets=J.morphTargets,F.morphNormals=J.morphNormals,F.morphColors=J.morphColors,F.morphTargetsCount=J.morphTargetsCount,F.numClippingPlanes=J.numClippingPlanes,F.numIntersection=J.numClipIntersection,F.vertexAlphas=J.vertexAlphas,F.vertexTangents=J.vertexTangents,F.toneMapping=J.toneMapping}function Ma(D,J,F,W,q){J.isScene!==!0&&(J=yt),St.resetTextureUnits();let wt=J.fog,It=W.isMeshStandardMaterial?J.environment:null,bt=S===null?x.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Bi,Ht=(W.isMeshStandardMaterial?U:Lt).get(W.envMap||It),Xt=W.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Kt=!!F.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),$t=!!F.morphAttributes.position,Te=!!F.morphAttributes.normal,wn=!!F.morphAttributes.color,ze=Ni;W.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(ze=x.toneMapping);let Sn=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ye=Sn!==void 0?Sn.length:0,Jt=vt.get(W),vi=m.state.lights;if(H===!0&&(V===!0||D!==R)){let Fn=D===R&&W.id===A;gt.setState(W,D,Fn)}let ue=!1;W.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==vi.state.version||Jt.outputColorSpace!==bt||q.isBatchedMesh&&Jt.batching===!1||!q.isBatchedMesh&&Jt.batching===!0||q.isInstancedMesh&&Jt.instancing===!1||!q.isInstancedMesh&&Jt.instancing===!0||q.isSkinnedMesh&&Jt.skinning===!1||!q.isSkinnedMesh&&Jt.skinning===!0||q.isInstancedMesh&&Jt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Jt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Jt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Jt.instancingMorph===!1&&q.morphTexture!==null||Jt.envMap!==Ht||W.fog===!0&&Jt.fog!==wt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==gt.numPlanes||Jt.numIntersection!==gt.numIntersection)||Jt.vertexAlphas!==Xt||Jt.vertexTangents!==Kt||Jt.morphTargets!==$t||Jt.morphNormals!==Te||Jt.morphColors!==wn||Jt.toneMapping!==ze||mt.isWebGL2===!0&&Jt.morphTargetsCount!==ye)&&(ue=!0):(ue=!0,Jt.__version=W.version);let ri=Jt.currentProgram;ue===!0&&(ri=Ys(W,J,q));let Po=!1,$s=!1,Io=!1,Ce=ri.getUniforms(),Zn=Jt.uniforms;if(ot.useProgram(ri.program)&&(Po=!0,$s=!0,Io=!0),W.id!==A&&(A=W.id,$s=!0),Po||R!==D){Ce.setValue(N,"projectionMatrix",D.projectionMatrix),Ce.setValue(N,"viewMatrix",D.matrixWorldInverse);let Fn=Ce.map.cameraPosition;Fn!==void 0&&Fn.setValue(N,ct.setFromMatrixPosition(D.matrixWorld)),mt.logarithmicDepthBuffer&&Ce.setValue(N,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ce.setValue(N,"isOrthographic",D.isOrthographicCamera===!0),R!==D&&(R=D,$s=!0,Io=!0)}if(q.isSkinnedMesh){Ce.setOptional(N,q,"bindMatrix"),Ce.setOptional(N,q,"bindMatrixInverse");let Fn=q.skeleton;Fn&&(mt.floatVertexTextures?(Fn.boneTexture===null&&Fn.computeBoneTexture(),Ce.setValue(N,"boneTexture",Fn.boneTexture,St)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(Ce.setOptional(N,q,"batchingTexture"),Ce.setValue(N,"batchingTexture",q._matricesTexture,St));let Js=F.morphAttributes;if((Js.position!==void 0||Js.normal!==void 0||Js.color!==void 0&&mt.isWebGL2===!0)&&ht.update(q,F,ri),($s||Jt.receiveShadow!==q.receiveShadow)&&(Jt.receiveShadow=q.receiveShadow,Ce.setValue(N,"receiveShadow",q.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Zn.envMap.value=Ht,Zn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),$s&&(Ce.setValue(N,"toneMappingExposure",x.toneMappingExposure),Jt.needsLights&&ba(Zn,Io),wt&&W.fog===!0&&dt.refreshFogUniforms(Zn,wt),dt.refreshMaterialUniforms(Zn,W,k,L,lt),jr.upload(N,Zs(Jt),Zn,St)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(jr.upload(N,Zs(Jt),Zn,St),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ce.setValue(N,"center",q.center),Ce.setValue(N,"modelViewMatrix",q.modelViewMatrix),Ce.setValue(N,"normalMatrix",q.normalMatrix),Ce.setValue(N,"modelMatrix",q.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Fn=W.uniformsGroups;for(let oi=0,Df=Fn.length;oi<Df;oi++)if(mt.isWebGL2){let Qh=Fn[oi];Bt.update(Qh,ri),Bt.bind(Qh,ri)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ri}function ba(D,J){D.ambientLightColor.needsUpdate=J,D.lightProbe.needsUpdate=J,D.directionalLights.needsUpdate=J,D.directionalLightShadows.needsUpdate=J,D.pointLights.needsUpdate=J,D.pointLightShadows.needsUpdate=J,D.spotLights.needsUpdate=J,D.spotLightShadows.needsUpdate=J,D.rectAreaLights.needsUpdate=J,D.hemisphereLights.needsUpdate=J}function Cr(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(D,J,F){vt.get(D.texture).__webglTexture=J,vt.get(D.depthTexture).__webglTexture=F;let W=vt.get(D);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=F===void 0,W.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,J){let F=vt.get(D);F.__webglFramebuffer=J,F.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(D,J=0,F=0){S=D,b=J,w=F;let W=!0,q=null,wt=!1,It=!1;if(D){let Ht=vt.get(D);Ht.__useDefaultFramebuffer!==void 0?(ot.bindFramebuffer(N.FRAMEBUFFER,null),W=!1):Ht.__webglFramebuffer===void 0?St.setupRenderTarget(D):Ht.__hasExternalTextures&&St.rebindTextures(D,vt.get(D.texture).__webglTexture,vt.get(D.depthTexture).__webglTexture);let Xt=D.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(It=!0);let Kt=vt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Kt[J])?q=Kt[J][F]:q=Kt[J],wt=!0):mt.isWebGL2&&D.samples>0&&St.useMultisampledRTT(D)===!1?q=vt.get(D).__webglMultisampledFramebuffer:Array.isArray(Kt)?q=Kt[F]:q=Kt,M.copy(D.viewport),E.copy(D.scissor),I=D.scissorTest}else M.copy(nt).multiplyScalar(k).floor(),E.copy(rt).multiplyScalar(k).floor(),I=ft;if(ot.bindFramebuffer(N.FRAMEBUFFER,q)&&mt.drawBuffers&&W&&ot.drawBuffers(D,q),ot.viewport(M),ot.scissor(E),ot.setScissorTest(I),wt){let Ht=vt.get(D.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ht.__webglTexture,F)}else if(It){let Ht=vt.get(D.texture),Xt=J||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ht.__webglTexture,F||0,Xt)}A=-1},this.readRenderTargetPixels=function(D,J,F,W,q,wt,It){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=vt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&It!==void 0&&(bt=bt[It]),bt){ot.bindFramebuffer(N.FRAMEBUFFER,bt);try{let Ht=D.texture,Xt=Ht.format,Kt=Ht.type;if(Xt!==An&&Ft.convert(Xt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let $t=Kt===cr&&(et.has("EXT_color_buffer_half_float")||mt.isWebGL2&&et.has("EXT_color_buffer_float"));if(Kt!==Fi&&Ft.convert(Kt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Kt===Si&&(mt.isWebGL2||et.has("OES_texture_float")||et.has("WEBGL_color_buffer_float")))&&!$t){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=D.width-W&&F>=0&&F<=D.height-q&&N.readPixels(J,F,W,q,Ft.convert(Xt),Ft.convert(Kt),wt)}finally{let Ht=S!==null?vt.get(S).__webglFramebuffer:null;ot.bindFramebuffer(N.FRAMEBUFFER,Ht)}}},this.copyFramebufferToTexture=function(D,J,F=0){let W=Math.pow(2,-F),q=Math.floor(J.image.width*W),wt=Math.floor(J.image.height*W);St.setTexture2D(J,0),N.copyTexSubImage2D(N.TEXTURE_2D,F,0,0,D.x,D.y,q,wt),ot.unbindTexture()},this.copyTextureToTexture=function(D,J,F,W=0){let q=J.image.width,wt=J.image.height,It=Ft.convert(F.format),bt=Ft.convert(F.type);St.setTexture2D(F,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment),J.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,W,D.x,D.y,q,wt,It,bt,J.image.data):J.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,W,D.x,D.y,J.mipmaps[0].width,J.mipmaps[0].height,It,J.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,W,D.x,D.y,It,bt,J.image),W===0&&F.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),ot.unbindTexture()},this.copyTextureToTexture3D=function(D,J,F,W,q=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let wt=Math.round(D.max.x-D.min.x),It=Math.round(D.max.y-D.min.y),bt=D.max.z-D.min.z+1,Ht=Ft.convert(W.format),Xt=Ft.convert(W.type),Kt;if(W.isData3DTexture)St.setTexture3D(W,0),Kt=N.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)St.setTexture2DArray(W,0),Kt=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,W.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,W.unpackAlignment);let $t=N.getParameter(N.UNPACK_ROW_LENGTH),Te=N.getParameter(N.UNPACK_IMAGE_HEIGHT),wn=N.getParameter(N.UNPACK_SKIP_PIXELS),ze=N.getParameter(N.UNPACK_SKIP_ROWS),Sn=N.getParameter(N.UNPACK_SKIP_IMAGES),ye=F.isCompressedTexture?F.mipmaps[q]:F.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,ye.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ye.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,D.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,D.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,D.min.z),F.isDataTexture||F.isData3DTexture?N.texSubImage3D(Kt,q,J.x,J.y,J.z,wt,It,bt,Ht,Xt,ye.data):W.isCompressedArrayTexture?N.compressedTexSubImage3D(Kt,q,J.x,J.y,J.z,wt,It,bt,Ht,ye.data):N.texSubImage3D(Kt,q,J.x,J.y,J.z,wt,It,bt,Ht,Xt,ye),N.pixelStorei(N.UNPACK_ROW_LENGTH,$t),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Te),N.pixelStorei(N.UNPACK_SKIP_PIXELS,wn),N.pixelStorei(N.UNPACK_SKIP_ROWS,ze),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Sn),q===0&&W.generateMipmaps&&N.generateMipmap(Kt),ot.unbindTexture()},this.initTexture=function(D){D.isCubeTexture?St.setTextureCube(D,0):D.isData3DTexture?St.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?St.setTexture2DArray(D,0):St.setTexture2D(D,0),ot.unbindTexture()},this.resetState=function(){b=0,w=0,S=null,ot.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ah?"display-p3":"srgb",e.unpackColorSpace=pe.workingColorSpace===Pc?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Kl=class extends $o{};Kl.prototype.isWebGL1Renderer=!0;var ro=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Sd=new G,Ed=new me,Ad=new me,U2=new G,Td=new zt,Wa=new G,Sl=new Oi,Cd=new zt,El=new qo,gc=class extends xt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ou,this.bindMatrix=new zt,this.bindMatrixInverse=new zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new zi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Wa),this.boundingBox.expandByPoint(Wa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Oi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Wa),this.boundingSphere.expandByPoint(Wa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sl.copy(this.boundingSphere),Sl.applyMatrix4(i),t.ray.intersectsSphere(Sl)!==!1&&(Cd.copy(i).invert(),El.copy(t.ray).applyMatrix4(Cd),!(this.boundingBox!==null&&El.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,El)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new me,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ou?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Ed.fromBufferAttribute(i.attributes.skinIndex,t),Ad.fromBufferAttribute(i.attributes.skinWeight,t),Sd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Ad.getComponent(r);if(o!==0){let a=Ed.getComponent(r);Td.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(U2.copy(Sd).applyMatrix4(Td),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},jl=class extends vn{constructor(){super(),this.isBone=!0,this.type="Bone"}},oo=class extends Kn{constructor(t=null,e=1,n=1,i,r,o,a,c,l=an,h=an,f,d){super(null,o,a,c,l,h,i,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rd=new zt,N2=new zt,xc=class s{constructor(t=[],e=[]){this.uuid=fr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:N2;Rd.multiplyMatrices(a,e[r]),Rd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new oo(e,t,t,An,Si);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new jl),this.bones.push(o),this.boneInverses.push(new zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},Jo=class extends De{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xr=new zt,Pd=new zt,Xa=[],Id=new zi,F2=new zt,Oo=new xt,Bo=new Oi,Ge=class extends xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,F2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),Id.copy(t.boundingBox).applyMatrix4(Xr),this.boundingBox.union(Id)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),Bo.copy(t.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(n),t.ray.intersectsSphere(Bo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Xr),Pd.multiplyMatrices(n,Xr),Oo.matrixWorld=Pd,Oo.raycast(t,Xa);for(let o=0,a=Xa.length;o<a;o++){let c=Xa[o];c.instanceId=r,c.object=this,e.push(c)}Xa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Jo(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new oo(new Float32Array(i*this.count),i,this.count,qd,Si));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ql=class extends Us{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ld=new zt,th=new qo,qa=new Oi,Ya=new G,vc=class extends vn{constructor(t=new Me,e=new Ql){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(i),qa.radius+=r,t.ray.intersectsSphere(qa)===!1)return;Ld.copy(i).invert(),th.copy(t.ray).applyMatrix4(Ld);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let g=d,v=u;g<v;g++){let m=l.getX(g);Ya.fromBufferAttribute(f,m),Dd(Ya,m,c,i,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let g=d,v=u;g<v;g++)Ya.fromBufferAttribute(f,g),Dd(Ya,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dd(s,t,e,n,i,r,o){let a=th.distanceSqToPoint(s);if(a<e){let c=new G;th.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,u=(o-h)/d;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new _t:new G);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new G,i=[],r=[],o=[],a=new G,c=new zt;for(let u=0;u<=t;u++){let g=u/t;i[u]=this.getTangentAt(g,new G)}r[0]=new G,o[0]=new G;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(cn(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(cn(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],u*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ko=class extends li{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new _t){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},eh=class extends Ko{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,i(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Za=new G,Al=new Ch,Tl=new Ch,Cl=new Ch,as=class extends li{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new G){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Za.subVectors(i[0],i[1]).add(i[0]),l=Za);let f=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Za.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Za),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Al.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,v,m),Tl.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,v,m),Cl.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Al.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Tl.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Cl.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(Al.calc(c),Tl.calc(c),Cl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new G().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ud(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function z2(s,t){let e=1-s;return e*e*t}function O2(s,t){return 2*(1-s)*s*t}function B2(s,t){return s*s*t}function Vo(s,t,e,n){return z2(s,t)+O2(s,e)+B2(s,n)}function k2(s,t){let e=1-s;return e*e*e*t}function V2(s,t){let e=1-s;return 3*e*e*s*t}function G2(s,t){return 3*(1-s)*s*s*t}function H2(s,t){return s*s*s*t}function Go(s,t,e,n,i){return k2(s,t)+V2(s,e)+G2(s,n)+H2(s,i)}var _c=class extends li{constructor(t=new _t,e=new _t,n=new _t,i=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new _t){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Go(t,i.x,r.x,o.x,a.x),Go(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nh=class extends li{constructor(t=new G,e=new G,n=new G,i=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new G){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Go(t,i.x,r.x,o.x,a.x),Go(t,i.y,r.y,o.y,a.y),Go(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yc=class extends li{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ih=class extends li{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mc=class extends li{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Vo(t,i.x,r.x,o.x),Vo(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bc=class extends li{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Vo(t,i.x,r.x,o.x),Vo(t,i.y,r.y,o.y),Vo(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wc=class extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(Ud(a,c.x,l.x,h.x,f.x),Ud(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new _t().fromArray(i))}return this}},Sc=Object.freeze({__proto__:null,ArcCurve:eh,CatmullRomCurve3:as,CubicBezierCurve:_c,CubicBezierCurve3:nh,EllipseCurve:Ko,LineCurve:yc,LineCurve3:ih,QuadraticBezierCurve:Mc,QuadraticBezierCurve3:bc,SplineCurve:wc}),sh=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Sc[i.type]().fromJSON(i))}return this}},ao=class extends sh{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new yc(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Mc(this.currentPoint.clone(),new _t(t,e),new _t(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new _c(this.currentPoint.clone(),new _t(t,e),new _t(n,i),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new wc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new Ko(t,e,n,i,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ns=class s extends Me{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=cn(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new G,d=new _t,u=new G,g=new G,v=new G,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,u.x=p*1,u.y=-m,u.z=p*0,v.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),c.push(u.x,u.y,u.z),v.copy(g)}for(let _=0;_<=e;_++){let x=n+_*h*i,y=Math.sin(x),b=Math.cos(x);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*y,f.y=t[w].y,f.z=t[w].x*b,o.push(f.x,f.y,f.z),d.x=_/e,d.y=w/(t.length-1),a.push(d.x,d.y);let S=c[3*w+0]*y,A=c[3*w+1],R=c[3*w+0]*b;l.push(S,A,R)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){let y=x+_*t.length,b=y,w=y+t.length,S=y+t.length+1,A=y+1;r.push(b,w,A),r.push(S,A,w)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},cs=class s extends Ns{constructor(t=1,e=1,n=4,i=8){let r=new ao;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}};var ge=class s extends Me{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],d=[],u=[],g=0,v=[],m=n/2,p=0;_(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(u,2));function _(){let y=new G,b=new G,w=0,S=(e-t)/n;for(let A=0;A<=r;A++){let R=[],M=A/r,E=M*(e-t)+t;for(let I=0;I<=i;I++){let z=I/i,P=z*c+a,O=Math.sin(P),L=Math.cos(P);b.x=E*O,b.y=-M*n+m,b.z=E*L,f.push(b.x,b.y,b.z),y.set(O,S,L).normalize(),d.push(y.x,y.y,y.z),u.push(z,1-M),R.push(g++)}v.push(R)}for(let A=0;A<i;A++)for(let R=0;R<r;R++){let M=v[R][A],E=v[R+1][A],I=v[R+1][A+1],z=v[R][A+1];h.push(M,E,z),h.push(E,I,z),w+=6}l.addGroup(p,w,0),p+=w}function x(y){let b=g,w=new _t,S=new G,A=0,R=y===!0?t:e,M=y===!0?1:-1;for(let I=1;I<=i;I++)f.push(0,m*M,0),d.push(0,M,0),u.push(.5,.5),g++;let E=g;for(let I=0;I<=i;I++){let P=I/i*c+a,O=Math.cos(P),L=Math.sin(P);S.x=R*L,S.y=m*M,S.z=R*O,f.push(S.x,S.y,S.z),d.push(0,M,0),w.x=O*.5+.5,w.y=L*.5*M+.5,u.push(w.x,w.y),g++}for(let I=0;I<i;I++){let z=b+I,P=E+I;y===!0?h.push(P,P+1,z):h.push(P+1,P,z),A+=3}l.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},jo=class s extends ge{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rh=class s extends Me{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let x=new G,y=new G,b=new G;for(let w=0;w<e.length;w+=3)u(e[w+0],x),u(e[w+1],y),u(e[w+2],b),c(x,y,b,_)}function c(_,x,y,b){let w=b+1,S=[];for(let A=0;A<=w;A++){S[A]=[];let R=_.clone().lerp(y,A/w),M=x.clone().lerp(y,A/w),E=w-A;for(let I=0;I<=E;I++)I===0&&A===w?S[A][I]=R:S[A][I]=R.clone().lerp(M,I/E)}for(let A=0;A<w;A++)for(let R=0;R<2*(w-A)-1;R++){let M=Math.floor(R/2);R%2===0?(d(S[A][M+1]),d(S[A+1][M]),d(S[A][M])):(d(S[A][M+1]),d(S[A+1][M+1]),d(S[A+1][M]))}}function l(_){let x=new G;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(_),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){let _=new G;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let y=m(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(y,1-b)}g(),f()}function f(){for(let _=0;_<o.length;_+=6){let x=o[_+0],y=o[_+2],b=o[_+4],w=Math.max(x,y,b),S=Math.min(x,y,b);w>.9&&S<.1&&(x<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function u(_,x){let y=_*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function g(){let _=new G,x=new G,y=new G,b=new G,w=new _t,S=new _t,A=new _t;for(let R=0,M=0;R<r.length;R+=9,M+=6){_.set(r[R+0],r[R+1],r[R+2]),x.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),w.set(o[M+0],o[M+1]),S.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),b.copy(_).add(x).add(y).divideScalar(3);let E=m(b);v(w,M+0,_,E),v(S,M+2,x,E),v(A,M+4,y,E)}}function v(_,x,y,b){b<0&&_.x===1&&(o[x]=_.x-1),y.x===0&&y.z===0&&(o[x]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var ci=class extends ao{constructor(t){super(t),this.uuid=fr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ao().fromJSON(i))}return this}},W2={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=lf(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,d,u;if(n&&(r=$2(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let g=e;g<i;g+=e)f=s[g],d=s[g+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>h&&(h=d);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return Qo(r,o,e,a,c,u,0),o}};function lf(s,t,e,n,i){let r,o;if(i===ox(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Nd(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Nd(r,s[r],s[r+1],o);return o&&Lc(o,o.next)&&(ea(o),o=o.next),o}function lr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Lc(e,e.next)||Ie(e.prev,e,e.next)===0)){if(ea(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qo(s,t,e,n,i,r,o){if(!s)return;!o&&r&&tx(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?q2(s,n,i,r):X2(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),ea(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Y2(lr(s),t,e),Qo(s,t,e,n,i,r,2)):o===2&&Z2(s,t,e,n,i,r):Qo(lr(s),t,e,n,i,r,1);break}}}function X2(s){let t=s.prev,e=s,n=s.next;if(Ie(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&$r(i,a,r,c,o,l,g.x,g.y)&&Ie(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function q2(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ie(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,f=r.y,d=o.y,u=a<c?a<l?a:l:c<l?c:l,g=h<f?h<d?h:d:f<d?f:d,v=a>c?a>l?a:l:c>l?c:l,m=h>f?h>d?h:d:f>d?f:d,p=oh(u,g,t,e,n),_=oh(v,m,t,e,n),x=s.prevZ,y=s.nextZ;for(;x&&x.z>=p&&y&&y.z<=_;){if(x.x>=u&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&$r(a,h,c,f,l,d,x.x,x.y)&&Ie(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=u&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&$r(a,h,c,f,l,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=u&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&$r(a,h,c,f,l,d,x.x,x.y)&&Ie(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=u&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&$r(a,h,c,f,l,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Y2(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Lc(i,r)&&hf(i,n,n.next,r)&&ta(i,r)&&ta(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ea(n),ea(n.next),n=s=r),n=n.next}while(n!==s);return lr(n)}function Z2(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ix(o,a)){let c=uf(o,a);o=lr(o,o.next),c=lr(c,c.next),Qo(o,t,e,n,i,r,0),Qo(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function $2(s,t,e,n){let i=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=lf(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(nx(l));for(i.sort(J2),r=0;r<i.length;r++)e=K2(i[r],e);return e}function J2(s,t){return s.x-t.x}function K2(s,t){let e=j2(s,t);if(!e)return t;let n=uf(e,s);return lr(n,n.next),lr(e,e.next)}function j2(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,f;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&$r(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),ta(e,s)&&(f<h||f===h&&(e.x>i.x||e.x===i.x&&Q2(i,e)))&&(i=e,h=f)),e=e.next;while(e!==a);return i}function Q2(s,t){return Ie(s.prev,s,t.prev)<0&&Ie(t.next,s,s.next)<0}function tx(s,t,e,n){let i=s;do i.z===0&&(i.z=oh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,ex(i)}function ex(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function oh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function nx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function $r(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function ix(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!sx(s,t)&&(ta(s,t)&&ta(t,s)&&rx(s,t)&&(Ie(s.prev,s,t.prev)||Ie(s,t.prev,t))||Lc(s,t)&&Ie(s.prev,s,s.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Lc(s,t){return s.x===t.x&&s.y===t.y}function hf(s,t,e,n){let i=Ja(Ie(s,t,e)),r=Ja(Ie(s,t,n)),o=Ja(Ie(e,n,s)),a=Ja(Ie(e,n,t));return!!(i!==r&&o!==a||i===0&&$a(s,e,t)||r===0&&$a(s,n,t)||o===0&&$a(e,s,n)||a===0&&$a(e,t,n))}function $a(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ja(s){return s>0?1:s<0?-1:0}function sx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&hf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ta(s,t){return Ie(s.prev,s,s.next)<0?Ie(s,t,s.next)>=0&&Ie(s,s.prev,t)>=0:Ie(s,t,s.prev)<0||Ie(s,s.next,t)<0}function rx(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function uf(s,t){let e=new ah(s.i,s.x,s.y),n=new ah(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nd(s,t,e,n){let i=new ah(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ea(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ah(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ox(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var os=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Fd(t),zd(n,t);let o=t.length;e.forEach(Fd);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,zd(n,e[c]);let a=W2.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Fd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function zd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var hr=class s extends Me{constructor(t=new ci([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new jt(i,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:ax,x,y=!1,b,w,S,A;p&&(x=p.getSpacedPoints(h),y=!0,d=!1,b=p.computeFrenetFrames(h,!1),w=new G,S=new G,A=new G),d||(m=0,u=0,g=0,v=0);let R=a.extractPoints(l),M=R.shape,E=R.holes;if(!os.isClockWise(M)){M=M.reverse();for(let N=0,pt=E.length;N<pt;N++){let et=E[N];os.isClockWise(et)&&(E[N]=et.reverse())}}let z=os.triangulateShape(M,E),P=M;for(let N=0,pt=E.length;N<pt;N++){let et=E[N];M=M.concat(et)}function O(N,pt,et){return pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(pt,et)}let L=M.length,k=z.length;function Y(N,pt,et){let mt,ot,st,vt=N.x-pt.x,St=N.y-pt.y,Lt=et.x-N.x,U=et.y-N.y,T=vt*vt+St*St,j=vt*U-St*Lt;if(Math.abs(j)>Number.EPSILON){let it=Math.sqrt(T),ut=Math.sqrt(Lt*Lt+U*U),dt=pt.x-St/it,Mt=pt.y+vt/it,At=et.x-U/ut,gt=et.y+Lt/ut,Et=((At-dt)*U-(gt-Mt)*Lt)/(vt*U-St*Lt);mt=dt+vt*Et-N.x,ot=Mt+St*Et-N.y;let Nt=mt*mt+ot*ot;if(Nt<=2)return new _t(mt,ot);st=Math.sqrt(Nt/2)}else{let it=!1;vt>Number.EPSILON?Lt>Number.EPSILON&&(it=!0):vt<-Number.EPSILON?Lt<-Number.EPSILON&&(it=!0):Math.sign(St)===Math.sign(U)&&(it=!0),it?(mt=-St,ot=vt,st=Math.sqrt(T)):(mt=vt,ot=St,st=Math.sqrt(T/2))}return new _t(mt/st,ot/st)}let $=[];for(let N=0,pt=P.length,et=pt-1,mt=N+1;N<pt;N++,et++,mt++)et===pt&&(et=0),mt===pt&&(mt=0),$[N]=Y(P[N],P[et],P[mt]);let nt=[],rt,ft=$.concat();for(let N=0,pt=E.length;N<pt;N++){let et=E[N];rt=[];for(let mt=0,ot=et.length,st=ot-1,vt=mt+1;mt<ot;mt++,st++,vt++)st===ot&&(st=0),vt===ot&&(vt=0),rt[mt]=Y(et[mt],et[st],et[vt]);nt.push(rt),ft=ft.concat(rt)}for(let N=0;N<m;N++){let pt=N/m,et=u*Math.cos(pt*Math.PI/2),mt=g*Math.sin(pt*Math.PI/2)+v;for(let ot=0,st=P.length;ot<st;ot++){let vt=O(P[ot],$[ot],mt);at(vt.x,vt.y,-et)}for(let ot=0,st=E.length;ot<st;ot++){let vt=E[ot];rt=nt[ot];for(let St=0,Lt=vt.length;St<Lt;St++){let U=O(vt[St],rt[St],mt);at(U.x,U.y,-et)}}}let K=g+v;for(let N=0;N<L;N++){let pt=d?O(M[N],ft[N],K):M[N];y?(S.copy(b.normals[0]).multiplyScalar(pt.x),w.copy(b.binormals[0]).multiplyScalar(pt.y),A.copy(x[0]).add(S).add(w),at(A.x,A.y,A.z)):at(pt.x,pt.y,0)}for(let N=1;N<=h;N++)for(let pt=0;pt<L;pt++){let et=d?O(M[pt],ft[pt],K):M[pt];y?(S.copy(b.normals[N]).multiplyScalar(et.x),w.copy(b.binormals[N]).multiplyScalar(et.y),A.copy(x[N]).add(S).add(w),at(A.x,A.y,A.z)):at(et.x,et.y,f/h*N)}for(let N=m-1;N>=0;N--){let pt=N/m,et=u*Math.cos(pt*Math.PI/2),mt=g*Math.sin(pt*Math.PI/2)+v;for(let ot=0,st=P.length;ot<st;ot++){let vt=O(P[ot],$[ot],mt);at(vt.x,vt.y,f+et)}for(let ot=0,st=E.length;ot<st;ot++){let vt=E[ot];rt=nt[ot];for(let St=0,Lt=vt.length;St<Lt;St++){let U=O(vt[St],rt[St],mt);y?at(U.x,U.y+x[h-1].y,x[h-1].x+et):at(U.x,U.y,f+et)}}}H(),V();function H(){let N=i.length/3;if(d){let pt=0,et=L*pt;for(let mt=0;mt<k;mt++){let ot=z[mt];tt(ot[2]+et,ot[1]+et,ot[0]+et)}pt=h+m*2,et=L*pt;for(let mt=0;mt<k;mt++){let ot=z[mt];tt(ot[0]+et,ot[1]+et,ot[2]+et)}}else{for(let pt=0;pt<k;pt++){let et=z[pt];tt(et[2],et[1],et[0])}for(let pt=0;pt<k;pt++){let et=z[pt];tt(et[0]+L*h,et[1]+L*h,et[2]+L*h)}}n.addGroup(N,i.length/3-N,0)}function V(){let N=i.length/3,pt=0;lt(P,pt),pt+=P.length;for(let et=0,mt=E.length;et<mt;et++){let ot=E[et];lt(ot,pt),pt+=ot.length}n.addGroup(N,i.length/3-N,1)}function lt(N,pt){let et=N.length;for(;--et>=0;){let mt=et,ot=et-1;ot<0&&(ot=N.length-1);for(let st=0,vt=h+m*2;st<vt;st++){let St=L*st,Lt=L*(st+1),U=pt+mt+St,T=pt+ot+St,j=pt+ot+Lt,it=pt+mt+Lt;ct(U,T,j,it)}}}function at(N,pt,et){c.push(N),c.push(pt),c.push(et)}function tt(N,pt,et){yt(N),yt(pt),yt(et);let mt=i.length/3,ot=_.generateTopUV(n,i,mt-3,mt-2,mt-1);Tt(ot[0]),Tt(ot[1]),Tt(ot[2])}function ct(N,pt,et,mt){yt(N),yt(pt),yt(mt),yt(pt),yt(et),yt(mt);let ot=i.length/3,st=_.generateSideWallUV(n,i,ot-6,ot-3,ot-2,ot-1);Tt(st[0]),Tt(st[1]),Tt(st[3]),Tt(st[1]),Tt(st[2]),Tt(st[3])}function yt(N){i.push(c[N*3+0]),i.push(c[N*3+1]),i.push(c[N*3+2])}function Tt(N){r.push(N.x),r.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Sc[i.type]().fromJSON(i)),new s(n,t.options)}},ax={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new _t(r,o),new _t(a,c),new _t(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[i*3],u=t[i*3+1],g=t[i*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new _t(o,1-c),new _t(l,1-f),new _t(d,1-g),new _t(v,1-p)]:[new _t(a,1-c),new _t(h,1-f),new _t(u,1-g),new _t(m,1-p)]}};function cx(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ai=class s extends rh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Ec=class s extends Me{constructor(t=new ci([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new jt(i,3)),this.setAttribute("normal",new jt(r,3)),this.setAttribute("uv",new jt(o,2));function l(h){let f=i.length/3,d=h.extractPoints(e),u=d.shape,g=d.holes;os.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];os.isClockWise(_)===!0&&(g[m]=_.reverse())}let v=os.triangulateShape(u,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];u=u.concat(_)}for(let m=0,p=u.length;m<p;m++){let _=u[m];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,p=v.length;m<p;m++){let _=v[m],x=_[0]+f,y=_[1]+f,b=_[2]+f;n.push(x,y,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return lx(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function lx(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var le=class s extends Me{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new G,d=new G,u=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let _=[],x=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let w=b/e;f.x=-t*Math.cos(i+w*r)*Math.sin(o+x*a),f.y=t*Math.cos(o+x*a),f.z=t*Math.sin(i+w*r)*Math.sin(o+x*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),m.push(w+y,1-x),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let x=h[p][_+1],y=h[p][_],b=h[p+1][_],w=h[p+1][_+1];(p!==0||o>0)&&u.push(x,y,w),(p!==n-1||c<Math.PI)&&u.push(y,b,w)}this.setIndex(u),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var He=class s extends Me{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new G,f=new G,d=new G;for(let u=0;u<=n;u++)for(let g=0;g<=i;g++){let v=g/i*r,m=u/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=i;g++){let v=(i+1)*u+g-1,m=(i+1)*(u-1)+g-1,p=(i+1)*(u-1)+g,_=(i+1)*u+g;o.push(v,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Fs=class s extends Me{constructor(t=new bc(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,c=new G,l=new _t,h=new G,f=[],d=[],u=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(u,2));function v(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),_(),p()}function m(x){h=t.getPointAt(x/e,h);let y=o.normals[x],b=o.binormals[x];for(let w=0;w<=i;w++){let S=w/i*Math.PI*2,A=Math.sin(S),R=-Math.cos(S);c.x=R*y.x+A*b.x,c.y=R*y.y+A*b.y,c.z=R*y.z+A*b.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let y=1;y<=i;y++){let b=(i+1)*(x-1)+(y-1),w=(i+1)*x+(y-1),S=(i+1)*x+y,A=(i+1)*(x-1)+y;g.push(b,w,A),g.push(w,S,A)}}function _(){for(let x=0;x<=e;x++)for(let y=0;y<=i;y++)l.x=x/e,l.y=y/i,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Sc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ac=class extends hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},be=class extends Us{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kd,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ka(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function hx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var co=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ch=class extends co{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Du,endingEnd:Du}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uu:r=t,a=2*e-n;break;case Nu:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Uu:o=t,c=2*n-e;break;case Nu:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-e)/(i-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,x=(-1-u)*m+(1.5+u)*v+.5*g,y=u*m-u*v;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+_*o[l+b]+x*o[c+b]+y*o[f+b];return r}},lh=class extends co{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},hh=class extends co{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ti=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ka(e,this.TimeBufferType),this.values=Ka(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ka(t.times,Array),values:Ka(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ch(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qa:e=this.InterpolantFactoryMethodDiscrete;break;case tc:e=this.InterpolantFactoryMethodLinear;break;case Kc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qa;case this.InterpolantFactoryMethodLinear:return tc;case this.InterpolantFactoryMethodSmooth:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&hx(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Kc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let f=a*n,d=f-n,u=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[d+g]||v!==e[u+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=tc;var ur=class extends Ti{};ur.prototype.ValueTypeName="bool";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Qa;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends Ti{};uh.prototype.ValueTypeName="color";var dh=class extends Ti{};dh.prototype.ValueTypeName="number";var fh=class extends co{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)oe.slerpFlat(r,0,o,l-a,o,l,c);return r}},na=class extends Ti{InterpolantFactoryMethodLinear(t){return new fh(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.DefaultInterpolation=tc;na.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends Ti{};dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=Qa;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var ph=class extends Ti{};ph.prototype.ValueTypeName="vector";var mh=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},ux=new mh,gh=class{constructor(t){this.manager=t!==void 0?t:ux,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};gh.DEFAULT_MATERIAL_NAME="__DEFAULT";var xh=class extends vn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}};var Rl=new zt,Od=new G,Bd=new G,vh=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zo,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Od.setFromMatrixPosition(t.matrixWorld),e.position.copy(Od),Bd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bd),e.updateMatrixWorld(),Rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _h=class extends vh{constructor(){super(new io(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tc=class extends xh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new _h}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Rh="\\[\\]\\.:\\/",dx=new RegExp("["+Rh+"]","g"),Ph="[^"+Rh+"]",fx="[^"+Rh.replace("\\.","")+"]",px=/((?:WC+[\/:])*)/.source.replace("WC",Ph),mx=/(WCOD+)?/.source.replace("WCOD",fx),gx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),vx=new RegExp("^"+px+mx+gx+xx+"$"),_x=["material","materials","bones","map"],yh=class{constructor(t,e,n){let i=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dx,"")}static parseTrackName(t){let e=vx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);_x.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=yh;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sv=new Float32Array(1);var Cc=class{constructor(){this.type="ShapePath",this.color=new qt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new ao,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,o){return this.currentPath.bezierCurveTo(t,e,n,i,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(p){let _=[];for(let x=0,y=p.length;x<y;x++){let b=p[x],w=new ci;w.curves=b.curves,_.push(w)}return _}function n(p,_){let x=_.length,y=!1;for(let b=x-1,w=0;w<x;b=w++){let S=_[b],A=_[w],R=A.x-S.x,M=A.y-S.y;if(Math.abs(M)>Number.EPSILON){if(M<0&&(S=_[w],R=-R,A=_[b],M=-M),p.y<S.y||p.y>A.y)continue;if(p.y===S.y){if(p.x===S.x)return!0}else{let E=M*(p.x-S.x)-R*(p.y-S.y);if(E===0)return!0;if(E<0)continue;y=!y}}else{if(p.y!==S.y)continue;if(A.x<=p.x&&p.x<=S.x||S.x<=p.x&&p.x<=A.x)return!0}}return y}let i=os.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c,l=[];if(r.length===1)return a=r[0],c=new ci,c.curves=a.curves,l.push(c),l;let h=!i(r[0].getPoints());h=t?!h:h;let f=[],d=[],u=[],g=0,v;d[g]=void 0,u[g]=[];for(let p=0,_=r.length;p<_;p++)a=r[p],v=a.getPoints(),o=i(v),o=t?!o:o,o?(!h&&d[g]&&g++,d[g]={s:new ci,p:v},d[g].s.curves=a.curves,h&&g++,u[g]=[]):u[g].push({h:a,p:v[0]});if(!d[0])return e(r);if(d.length>1){let p=!1,_=0;for(let x=0,y=d.length;x<y;x++)f[x]=[];for(let x=0,y=d.length;x<y;x++){let b=u[x];for(let w=0;w<b.length;w++){let S=b[w],A=!0;for(let R=0;R<d.length;R++)n(S.p,d[R].p)&&(x!==R&&_++,A?(A=!1,f[R].push(S)):p=!0);A&&f[x].push(S)}}_>0&&p===!1&&(u=f)}let m;for(let p=0,_=d.length;p<_;p++){c=d[p].s,l.push(c),m=u[p];for(let x=0,y=m.length;x<y;x++)c.holes.push(m[x].h)}return l}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var yx=new G(0,1,0),Mx=[.078,.0165,.0105],Ih=(s,t)=>{let e=new Float32Array(s*s);for(let n=0;n<s;n++)for(let i=0;i<s;i++)e[n*s+i]=t(i/s,n/s,i,n);return e};function ls(s,t){let e=new Float32Array(s*s),n=t*9301+49297;for(let r=0;r<s*s;r++)n=n*16807%2147483647,e[r]=n/2147483647;let i=r=>r*r*r*(r*(r*6-15)+10);return(r,o)=>{let a=r*s,c=o*s,l=Math.floor(a),h=Math.floor(c),f=i(a-l),d=i(c-h),u=(l%s+s)%s,g=(h%s+s)%s,v=(u+1)%s,m=(g+1)%s;return(e[g*s+u]*(1-f)+e[g*s+v]*f)*(1-d)+(e[m*s+u]*(1-f)+e[m*s+v]*f)*d}}var df=(s,t,e)=>{let n=new oo(s,t,t,An,Fi);return n.wrapS=n.wrapT=Xo,n.magFilter=nn,n.minFilter=ss,n.generateMipmaps=!0,n.anisotropy=e||4,n.needsUpdate=!0,n};function Lh(s,t,e,n,i){let r=1e9,o=-1e9;for(let l of s)l<r&&(r=l),l>o&&(o=l);let a=new Uint8Array(t*t*4),c=(l,h)=>s[(h+t)%t*t+(l+t)%t];for(let l=0;l<t;l++)for(let h=0;h<t;h++){let f=(l*t+h)*4,d=(c(h-1,l)-c(h+1,l))*e*t*.5,u=(c(h,l-1)-c(h,l+1))*e*t*.5;a[f]=127.5+127.5*Math.max(-1,Math.min(1,d)),a[f+1]=127.5+127.5*Math.max(-1,Math.min(1,u)),a[f+2]=255*(s[l*t+h]-r)/(o-r||1),a[f+3]=n?255*Math.max(0,Math.min(1,n(h/t,l/t,h,l))):255}return df(a,t,i)}var Uh={};function Nh(s){let t=Uh[s?1:0]||(Uh[s?1:0]={}),e=bx(s,t);return t.rough?[]:[()=>e.next(),()=>e.next(),()=>e.next(),()=>e.next()]}function*bx(s,t){let e=s?256:512,n=256,i=11,r=()=>(i=i*16807%2147483647)/2147483647,o=[];for(let A=0;A<46;A++){let R=1.6+Math.pow(r(),1.6)*15,M=(r()-.5)*2.5+(r()<.3?1.4:0),E=Math.round(Math.cos(M)*R),I=Math.round(Math.sin(M)*R);(E||I)&&o.push([E,I,r()*6.283,1/Math.pow(Math.hypot(E,I),1.35)])}let a=Ih(n,(A,R)=>{let M=0;for(let[E,I,z,P]of o)M+=Math.sin(6.28318*(E*A+I*R)+z)*P;return M});t.water=Lh(a,n,.075,null,8),yield;let c=s?384:560,l=new Float32Array(n*n),h=.03;for(let A=0;A<c;A++)for(let R=0;R<c;R++){let M=R/c,E=A/c,I=0,z=0;for(let ft=0;ft<o.length;ft+=1){let[K,H,V,lt]=o[ft],at=Math.cos(6.28318*(K*M+H*E)+V)*lt*6.28318;I+=at*K,z+=at*H}let P=((M-I*h*.0155)%1+1)%1*n,O=((E-z*h*.0155)%1+1)%1*n,L=P|0,k=O|0,Y=P-L,$=O-k,nt=(L+1)%n,rt=(k+1)%n;l[k*n+L]+=(1-Y)*(1-$),l[k*n+nt]+=Y*(1-$),l[rt*n+L]+=(1-Y)*$,l[rt*n+nt]+=Y*$}let f=new Uint8Array(n*n*4),d=c*c/n/n;for(let A=0;A<n*n;A++){let R=Math.min(1,l[A]/d/5.2);f[A*4]=f[A*4+1]=f[A*4+2]=f[A*4+3]=255*Math.sqrt(R)}t.caus=df(f,n,4),yield;let u=ls(4,3),g=ls(9,5),v=ls(32,7),m=ls(128,8),p=ls(256,9),_=Ih(e,(A,R)=>{let M=(u(A,R)-.5)*.2+(g(A,R)-.5)*.055,E=(R+M)*9*6.28318+Math.sin(A*6.28318)*1.2;return Math.pow(.5+.5*Math.sin(E),1.7)*.62*(.55+.9*u(A+.3,R+.6))+v(A,R)*.13+m(A,R)*.055+p(A,R)*.04});t.sand=Lh(_,e,.0135,(A,R)=>{let M=p(A*1,R*1),E=m(A+.21,R+.4);return .5+(M-.5)*.55+(E-.5)*.35+(v(A+.5,R)-.5)*.25+(M>.968?.4:0)-(M<.03?.35:0)},8),yield;let x=ls(6,21),y=ls(16,22),b=ls(48,23),w=ls(128,24),S=Ih(256,(A,R)=>(1-Math.abs(x(A,R)*2-1))*.5+(1-Math.abs(y(A,R)*2-1))*.28+b(A,R)*.16+w(A,R)*.08);t.rough=Lh(S,256,.03,(A,R)=>y(A+.3,R+.1)*.55+b(A,R)*.3+w(A,R)*.15,8)}var Dh=`
#define PI 3.14159265
/* the sky of a clear summer day, and as the sun comes down the sky of an evening: warm where the sun is, rose behind us, deep blue above */
vec3 skyCol(vec3 d,vec3 s){float h=max(d.y,0.),ev=smoothstep(.46,.16,s.y);vec3 c=mix(vec3(.40,.72,1.02),vec3(.030,.165,.60),pow(h,.46));c=mix(c,vec3(.80,.90,1.0),exp(-h*9.)*.45);float m=max(dot(d,s),0.),az=dot(normalize(d.xz+1e-5),normalize(s.xz))*.5+.5;
 vec3 e=mix(mix(vec3(.86,.56,.50),vec3(1.38,.66,.26),az*az),vec3(.17,.29,.52),pow(h,.40));e+=vec3(1.1,.50,.16)*exp(-h*7.)*az*az*.55;c=mix(c,e,ev);
 c+=mix(vec3(1.,.80,.55),vec3(1.5,.62,.22),ev)*(pow(m,6.)*mix(.16,.34,ev)+pow(m,60.)*mix(.55,1.1,ev));return c*1.12;}
/* the water around us, by direction and depth. up is bright, down is deep */
vec3 deepCol(vec3 d,vec3 s,float y){float u=d.y*.5+.5,ev=smoothstep(.46,.16,s.y);vec3 c=mix(vec3(.003,.050,.110),vec3(.012,.195,.385),smoothstep(.05,.62,u));c=mix(c,vec3(.085,.52,.78),smoothstep(.55,1.,u)*.8);float m=max(dot(d,s),0.);c*=mix(vec3(1.),vec3(1.05,.66,.62),ev);c+=mix(vec3(.30,.72,.80),vec3(1.05,.62,.34),ev)*(pow(m,5.)*.26+pow(m,26.)*.55);return c*exp(y*.045);}
`,wx=`vec3 clouds(vec3 c,vec3 n,vec3 s){if(n.y<.015)return c;vec2 p=n.xz/(n.y+.22)*.105+t*.0004;vec4 a=texture2D(tR,p*vec2(.55,1.5)+.1),b=texture2D(tR,p*2.7+a.a*.10);float k=a.a*.62+b.a*.30+a.b*.16;float m=max(dot(n,s),0.);float ci=smoothstep(.50,.86,k)*smoothstep(.10,.38,n.y)*.26;float ev=smoothstep(.46,.16,s.y);vec3 lit=mix(mix(vec3(.86,.90,.96),vec3(1.12,1.06,.98),.45+.55*m),mix(vec3(.80,.50,.52),vec3(1.5,.80,.42),.3+.7*m),ev);c=mix(c,lit*1.25,ci);
 float az=atan(n.x,n.z);if(n.y<.55){/* heaps of summer cloud, lit from the side of the sun */
 #define FB(q) (texture2D(tR,(q)*vec2(3.,.35)).b*.50+texture2D(tR,(q)*vec2(7.,.9)+.3).a*.26+texture2D(tR,(q)*vec2(19.,2.6)).a*.15+texture2D(tR,(q)*vec2(51.,7.)).a*.09)
 float a1=az*.1591549;vec2 q=vec2(a1,n.y*2.1-.02);float hb=texture2D(tR,vec2(a1*2.+.37,.3)).b,big=smoothstep(.30,.75,hb);float top=.05+.40*big,cv=.49-.13*big+.55*smoothstep(top*.35,top,n.y)+.30*smoothstep(.05,.02,n.y);float dn=FB(q),d2=FB(q+vec2(sign(sin(atan(s.x,s.z)-az))*.0049,.045));float cu=smoothstep(cv,cv+.10,dn);float li=clamp(.62+(dn-d2)*5.5+(n.y-.10)*.9,0.,1.);vec3 cc=mix(mix(vec3(.56,.64,.76),vec3(1.22,1.14,1.03),li),mix(vec3(.40,.33,.46),vec3(1.55,.86,.52),li),ev);c=mix(c,cc*1.18,cu*smoothstep(.015,.05,n.y)*.94);}return c;}`,Sx=`
float wH(vec2 p,float t){return sin(p.x*.42+t*.85)*.034+sin(p.y*.55-t*.72+1.3)*.030+sin((p.x+p.y)*.83+t*1.25)*.016+sin((p.x-p.y)*1.2-t*1.5)*.011;}
vec2 wS(vec2 p,float t,float D){vec2 g=vec2(cos(p.x*.42+t*.85)*.0143+cos((p.x+p.y)*.83+t*1.25)*.0133+cos((p.x-p.y)*1.2-t*1.5)*.0132,cos(p.y*.55-t*.72+1.3)*.0165+cos((p.x+p.y)*.83+t*1.25)*.0133-cos((p.x-p.y)*1.2-t*1.5)*.0132);
 vec2 a=texture(tW,p*.115+vec2(t*.021,t*.013)).xy*2.-1.,b=texture(tW,p.yx*.27+vec2(-t*.036,t*.028)).xy*2.-1.,c=texture(tW,p*.71+vec2(t*.05,-t*.06)).xy*2.-1.;float f=1./(1.+D*.03);return -g*1.7+(a*.155+b.yx*.12+c*.075*f)*mix(1.,.45,smoothstep(10.,120.,D));}
`,Ex="in vec3 position;out vec2 uv;void main(){uv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Ax="precision highp float;precision highp sampler2D;in vec2 uv;out vec4 O;",hs=(s,t)=>new Ac({glslVersion:sc,vertexShader:Ex,fragmentShader:Ax+s,uniforms:t,depthTest:!1,depthWrite:!1,blending:Ui}),ho=class{constructor(t,e={}){let n=this.r=new $o({canvas:t,context:e.context,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"default"});this.o=e,this.q=e.q??2,n.toneMapping=Ni,n.outputColorSpace=Bi,n.autoClear=!0,n.shadowMap.enabled=!0,n.shadowMap.type=Mh,n.setPixelRatio(1),this.type=cr,this.scene=new ro,this.cam=new xn(50,1,.08,600),this.time={value:0};for(let c of Nh(e.low))c();this.T=Uh[e.low?1:0];let i=this.sun=new Tc("#FFF0D8",4.6);i.castShadow=!0,i.shadow.mapSize.set(e.shmap||2048,e.shmap||2048),i.shadow.bias=-6e-4,i.shadow.normalBias=.022,i.shadow.radius=3,i.shadow.camera.near=1,i.shadow.camera.far=80,this.sunDir=new G(.46,.8,-.38).normalize(),this.scene.add(i,i.target),this.shared={uT:this.time,tC:{value:this.T.caus},tS:{value:this.T.sand},tR:{value:this.T.rough},uS:{value:this.sunDir},uWet:{value:0},uAmb:{value:1}};let r=new xt(new le(400,32,20),new hn({side:ln,depthWrite:!1,uniforms:{s:{value:this.sunDir},tR:{value:this.T.rough},t:this.time},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:Dh+"varying vec3 d;uniform vec3 s;uniform sampler2D tR;uniform float t;"+wx+"void main(){vec3 n=normalize(d);vec3 c=skyCol(n,s);c=clouds(c,n,s);{float ev=smoothstep(.46,.16,s.y);c+=mix(vec3(1.,.9,.72),vec3(1.,.55,.22),ev)*smoothstep(mix(.99955,.9990,ev),mix(.9998,.9993,ev),dot(n,s))*mix(40.,14.,ev);}gl_FragColor=vec4(c,900.);}"}));r.frustumCulled=!1,r.renderOrder=-9,this.scene.add(r),this.sky=r,this.envs(),this.scene.environment=this.envA,this.fsc=new ro,this.fq=new xt(new On(2,2)),this.fq.frustumCulled=!1,this.fsc.add(this.fq),this.fc=new io(-1,1,1,-1,0,1);let o=this.U={tA:{value:null},tG:{value:null},tM:{value:null},tW:{value:this.T.water},tC:{value:this.T.caus},t:this.time,s:{value:this.sunDir},cp:{value:new G},rx:{value:new G},uy:{value:new G},fw:{value:new G},px:{value:new _t},mvp:{value:new zt},vp:{value:new zt},tSh:{value:null},SM:{value:new zt},sd:{value:new me(0,0,0,0)},mir:{value:0},qk:{value:2},floor0:{value:-5},wash:{value:new me(0,0,0,0)},jet:{value:new me(0,0,0,0)},spl:{value:[0,1,2,3,4,5].map(()=>new me(0,0,0,0))},spn:{value:0}},a=Dh+`uniform sampler2D tA,tG,tM,tW,tC;uniform float t,mir,qk,floor0;uniform vec4 wash,jet,spl[6];uniform float spn;uniform vec3 s,cp,rx,uy,fw;uniform vec2 px;uniform mat4 mvp,vp,SM;uniform sampler2D tSh;uniform vec4 sd;/* on, bias, dice, */
float shd(vec3 q){vec3 sr=refract(-s,vec3(0.,1.,0.),.752);vec3 p=q.y<0.?q-sr*(q.y/sr.y):q;vec4 h=SM*vec4(p,1.);vec3 c=h.xyz/h.w;if(c.x<0.||c.y<0.||c.x>1.||c.y>1.)return 1.;vec2 g=smoothstep(vec2(.5),vec2(.40),abs(c.xy-.5));return mix(1.,step(c.z-sd.y,dot(texture(tSh,c.xy),vec4(5.937181e-8,1.519918e-5,.00389099,.99609375))),g.x*g.y*step(c.z,1.));}
const vec3 SG=vec3(${Mx.join(",")});
vec3 ray(vec2 u){return normalize(fw+rx*(u.x*2.-1.)+uy*(u.y*2.-1.));}
`+Sx;this.mG=hs(a+`float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float ca(vec2 p){return min(texture(tC,p*.085+vec2(t*.011,t*.007)).r,texture(tC,p*.085*1.31+vec2(-t*.009,t*.012)).r);}
void main(){vec3 d=ray(uv);float D=texture(tA,uv).a,g=0.,ao=1.;vec2 fr=gl_FragCoord.xy;
 bool wet=(cp+d*.12).y<wH(cp.xz+d.xz*.12,t);
 if(wet){float e=min(D,24.);if(d.y>.001)e=min(e,-cp.y/d.y);const int N=14;float j=ign(fr);for(int i=0;i<N;i++){float x=(float(i)+j)/float(N);float l=x*x*e;vec3 p=cp+d*l;vec2 q=p.xz-s.xz/s.y*p.y;float c=ca(q);g+=smoothstep(.40,.86,c)*exp(p.y*.10-l*.045)*2.*x;}g*=e/float(N)*.72;}
 /* corners: neighbours that stand in front of this point take some of its light */
 if(D<60.&&qk>1.5){vec3 p=cp+d*D;float r=.34/D,a0=ign(fr+17.)*6.283,o=0.;for(int i=0;i<9;i++){float a=a0+float(i)*2.39996,k=sqrt((float(i)+.5)/9.);vec2 u2=uv+vec2(cos(a),sin(a)*px.x/px.y)*k*r*.62;float D2=texture(tA,u2).a;float df=D-D2;o+=smoothstep(.02,.12,df)*smoothstep(.75,.25,df);}ao=1.-o/9.*.95;}
 O=vec4(g,ao,min(D,900.),1.);}`,o),this.mGb=hs("uniform sampler2D tG;uniform vec2 px;void main(){vec4 c=texture(tG,uv);vec2 s=vec2(0.);float w=0.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec4 q=texture(tG,uv+vec2(x,y)*px);float k=exp(-abs(q.b-c.b)*2.2/max(.4,c.b*.12))+.0001;s+=q.rg*k;w+=k;}O=vec4(s/w,c.b,1.);}",{tG:{value:null},px:{value:new _t}}),this.mW=hs(a+`
vec3 air(vec3 c,float D,vec3 d){float h=1.-exp(-max(0.,D-25.)*.0016);return mix(c,mix(vec3(.70,.84,.95)*1.15,vec3(1.02,.66,.50),smoothstep(.46,.16,s.y)),h);}
/* light after a way of l metres in the water */
vec3 sea(vec3 c,float l,vec3 d,float y,float g){vec3 T=exp(-SG*l);float m=max(dot(d,s),0.);return c*T+deepCol(d,s,y)*(1.-exp(-SG*l*vec3(.55,.9,1.)))*(1.+.0)+vec3(.45,.92,.98)*g*(.28+1.15*pow(m,3.));}
void main(){vec3 d=ray(uv);vec4 A=texture(tA,uv);float D=A.a;vec3 G=texture(tG,uv).rgb;
 vec3 lens=cp+d*.12;float hl=wH(lens.xz,t);bool wet=lens.y<hl;vec3 col=A.rgb*mix(1.,G.g,step(D,80.));
 /* where the ray meets the surface */
 float e=-1.;if(abs(d.y)>1e-4){e=(0.-cp.y)/d.y;for(int i=0;i<3;i++){if(e<=0.||e>600.)break;vec3 p=cp+d*e;e=(wH(p.xz,t)-cp.y)/d.y;}}
 bool hit=e>0.&&e<D&&(wet?d.y>0.:d.y<0.);
 if(!hit&&!wet&&d.y<0.&&D>300.){hit=true;e=min(600.,max(e,300.));}
 if(!wet){
  if(!hit){col=air(col,D>300.?0.:D,d);}
  else{vec3 p=cp+d*e;vec2 sl=wS(p.xz,t,e);vec3 n=normalize(vec3(sl.x,1.,sl.y));float cs=max(dot(-d,n),0.);float F=.02+.98*pow(1.-cs,5.);F*=mix(1.,.72,smoothstep(20.,140.,e));
   /* through: the picture behind, pushed aside by the wave */
   float th=D-e;vec2 of=sl*min(1.,th*.35)*vec2(px.y/px.x,1.)*(-.34)/(1.+e*.12);vec4 B=texture(tA,uv+of);if(B.a<e||(B.a<300.&&cp.y+ray(uv+of).y*B.a>.02)){of*=.3;B=texture(tA,uv+of);if(B.a<e||(B.a<300.&&cp.y+ray(uv+of).y*B.a>.02))B=A;}float w=max(B.a-e,0.);w=min(w,(cp.y+5.)/max(.08,-d.y)*1.6);vec3 rf=refract(d,n,.752);
   vec3 un=B.a>300.?vec3(0.):B.rgb;float up=.55+.45*smoothstep(0.,.25,-d.y);float ev=smoothstep(.46,.16,s.y);vec3 body=mix(vec3(.012,.30,.38)*(sd.x>.5?1.35:1.),vec3(.030,.155,.215),ev)*up;body=mix(body,mix(vec3(.006,.13,.27),vec3(.05,.085,.15),ev),smoothstep(12.,90.,e));if(sd.x>.5&&e<70.){float a=0.;for(int i=0;i<4;i++){float z=(float(i)+fract(sd.z+fract(sin(dot(uv,vec2(12.9898,78.233)))*43758.5)))/4.;a+=shd(p+rf*z*z*min(w,7.));}body*=mix(.30,1.06,a*.25);}vec3 T=exp(-SG*w*1.35);vec3 thru=un*T+body*(1.-exp(-vec3(.16,.13,.12)*w));
   /* mirrored: the sky, the sun, and our own boat */
   vec3 rr=reflect(d,n);rr.y=abs(rr.y);vec3 sk=skyCol(normalize(rr),s);if(mir>.5){vec4 q=mvp*vec4(p+vec3(sl.x,0.,sl.y)*1.1,1.);vec2 mu=q.xy/q.w*.5+.5;if(mu.x>0.&&mu.x<1.&&mu.y>0.&&mu.y<1.){vec4 M=texture(tM,mu);sk=mix(sk,M.rgb,step(M.a,300.));}}
   float sp=max(dot(normalize(rr),s),0.);sk+=mix(vec3(1.,.86,.62),vec3(1.4,.60,.24),ev)*(pow(sp,1400.)*90.+pow(sp,180.)*mix(2.2,4.2,ev));
   float foam=smoothstep(.16,.0,th)*step(D,80.)*.5;if(D<70.){/* lace: along the hull, the quay and the beach, where the water is thin */float vd=th*max(-d.y,.05);if(vd<.30||th<.6){float n3=texture(tC,p.xz*.42+vec2(t*.018,-t*.014)).r,lm=.11+.055*sin(t*.95+p.x*.55+p.z*.33+n3*2.5);foam+=(smoothstep(lm+.05,lm-.03,vd)*smoothstep(.30,.78,n3+.30*smoothstep(.09,.0,vd))*(.22+.75*smoothstep(.35,.75,texture(tC,p.xz*.071+t*.004).r))+smoothstep(.55,.04,th)*smoothstep(.36,.86,n3+.10)*.42)*smoothstep(70.,30.,e);}}
   /* the water the propellers throw forward when she goes back */
   if(abs(wash.z)>.01){vec2 l0=p.xz-wash.xy;float cw=cos(wash.w),sw=sin(wash.w);l0=vec2(l0.x*cw-l0.y*sw,l0.x*sw+l0.y*cw);vec2 lp=vec2(abs(l0.x)-2.62,l0.y);float m=wash.z>0.?smoothstep(1.7,.0,abs(lp.x+lp.y*.05-.1))*smoothstep(6.6,4.6,lp.y)*smoothstep(-6.,3.5,lp.y):smoothstep(.75+.05*lp.y,.0,abs(lp.x))*smoothstep(6.6,7.6,lp.y)*smoothstep(20.,7.,lp.y);float n1=texture(tC,p.xz*.16+vec2(0.,t*.16)).r+texture(tC,p.xz*.37+vec2(.3,t*.27)).r*.8;foam+=abs(wash.z)*m*smoothstep(.42,1.15,n1+m*.35)*.95;}if(jet.w>.01){/* behind the dinghy, when it pushes */vec2 l0=p.xz-jet.xy;float cw=cos(jet.z),sw=sin(jet.z);l0=vec2(l0.x*cw-l0.y*sw,l0.x*sw+l0.y*cw-1.5);if(l0.y>0.&&l0.y<6.){float m=smoothstep(.22+.17*l0.y,.0,abs(l0.x))*smoothstep(5.6,.3,l0.y),n1=texture(tC,l0*vec2(.42,.22)-vec2(0.,t*.55)).r+texture(tC,l0*vec2(.9,.5)-vec2(.3,t*.9)).r*.8;foam+=jet.w*m*smoothstep(.30,1.05,n1+m*.45);}}if(spn>.5){/* where a dolphin came up or went in: a ring that grows and breaks up */float n2=texture(tC,p.xz*.55+t*.02).r;for(int i=0;i<6;i++){vec4 q=spl[i];float r=length(p.xz-q.xy)/(.35+q.z*1.05);if(r<1.4)foam+=q.w*exp(-q.z*1.5)*(smoothstep(.34,.0,abs(r-.86))+smoothstep(1.,.2,r)*exp(-q.z*3.))*smoothstep(.18,.62,n2+.30*exp(-q.z*2.))*1.1;}}col=mix(thru,sk,clamp(F,0.,1.))+foam*vec3(.8,.9,.92);col=air(col,e,d);}}
 else{
  float g=G.r;if(!hit){float l=min(D,60.);l*=1.+l*.045;col=sea(D>300.?deepCol(d,s,cp.y):col,l,d,cp.y,g);}
  else{vec3 p=cp+d*e;vec2 sl=wS(p.xz,t,e*.5);vec3 n=normalize(vec3(-sl.x*1.5,-1.,-sl.y*1.5));vec3 rt=refract(d,n,1.333);float cs=max(dot(-d,n),0.);vec3 c;
   vec3 rm=reflect(d,n);/* the bottom, mirrored on the underside */ float tb=(p.y-floor0)/max(.06,-rm.y);vec2 fb=p.xz+rm.xz*tb;float lb=smoothstep(.40,.9,min(texture(tC,fb*.17+t*.013).r,texture(tC,fb*.23-t*.011).r));vec3 bot=vec3(.40,.44,.36)*(.55+lb*1.6)*exp(-SG*5.);vec3 inn=bot*exp(-SG*tb)+deepCol(rm,s,-.5)*(1.-exp(-SG*tb*1.1));
   if(dot(rt,rt)<.01)c=inn;else{float ct=sqrt(max(0.,1.-1.777*(1.-cs*cs)));float rs=(1.333*cs-ct)/(1.333*cs+ct),rp=(cs-1.333*ct)/(cs+1.333*ct),F=.5*(rs*rs+rp*rp);vec2 of=sl*vec2(px.y/px.x,1.)*.34*min(1.,e*.6)/(1.+e*.12);vec4 B=texture(tA,uv+of);vec3 o=B.a>300.?skyCol(normalize(rt),s)+vec3(1.,.88,.66)*pow(max(dot(normalize(rt),s),0.),220.)*26.:(B.a>e?B.rgb:A.rgb);c=mix(o*vec3(.72,.98,1.),inn,clamp(F,0.,1.));}
   col=sea(c,e,d,cp.y,g);}
 }
 /* the line where the water touches the glass */
 float ln=abs(lens.y-hl);col=mix(col,col*.35+vec3(.02,.10,.12),smoothstep(.010,.002,ln));
 O=vec4(max(col,0.),hit?e:D);}`,o),this.mD=hs("uniform sampler2D tA;uniform vec2 px,rg;void main(){vec4 s=vec4(0.);for(int i=0;i<4;i++){vec2 o=(vec2(i&1,i>>1)*2.-1.)*px;vec4 q=texture(tA,uv+o);float w=smoothstep(rg.x,rg.y,q.a)+.0005;s+=vec4(min(q.rgb,vec3(8.))*w,w);}O=s*.25;}",{tA:{value:null},px:{value:new _t},rg:{value:new _t(1e4,2e4)}}),this.mE=hs("uniform sampler2D tA;uniform vec2 px;void main(){vec4 s=texture(tA,uv)*2.;for(int i=0;i<8;i++){float a=float(i)*.7854;s+=texture(tA,uv+vec2(cos(a),sin(a))*px*(1.2+float(i&1)*1.1));}O=s*.1;}",{tA:{value:null},px:{value:new _t}}),this.mB=hs("uniform sampler2D tA;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;vec3 q=min(texture(tA,uv+o*px).rgb,vec3(30.));float l=max(q.r,max(q.g,q.b));c+=q*smoothstep(th,th*2.2+.001,l)/(1.+l*.08);}O=vec4(c*.25,1.);}",{tA:{value:null},px:{value:new _t},th:{value:1.05}}),this.mU=hs("uniform sampler2D tA,tG;uniform vec2 px;uniform float k;void main(){vec3 c=texture(tA,uv).rgb*4.;c+=texture(tA,uv+vec2(px.x,0.)).rgb*2.+texture(tA,uv-vec2(px.x,0.)).rgb*2.+texture(tA,uv+vec2(0.,px.y)).rgb*2.+texture(tA,uv-vec2(0.,px.y)).rgb*2.;c+=texture(tA,uv+px).rgb+texture(tA,uv-px).rgb+texture(tA,uv+vec2(px.x,-px.y)).rgb+texture(tA,uv+vec2(-px.x,px.y)).rgb;O=vec4(c/16.+texture(tG,uv).rgb*k,1.);}",{tA:{value:null},tG:{value:null},px:{value:new _t},k:{value:0}}),this.mAc=hs("uniform sampler2D a,b;uniform float k;void main(){vec4 x=texture(a,uv),y=texture(b,uv);y.rgb=min(y.rgb,vec3(14.));O=vec4(mix(x.rgb,y.rgb,k),mix(x.a,y.a,k));}",{a:{value:null},b:{value:null},k:{value:1}}),this.mF=hs(`uniform sampler2D tA,tG,tF;uniform vec2 rg,px;uniform float t,ex,sh;vec3 film(vec3 c){const mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);c=a*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);return clamp(b*c,0.,1.);}
void main(){vec4 c0=texture(tA,uv);vec3 c=c0.rgb;if(sh>0.){/* a little sharper, never past the brightest and darkest neighbour */vec3 a=texture(tA,uv+vec2(px.x,0.)).rgb,b=texture(tA,uv-vec2(px.x,0.)).rgb,d=texture(tA,uv+vec2(0.,px.y)).rgb,e=texture(tA,uv-vec2(0.,px.y)).rgb;vec3 mn=min(c,min(min(a,b),min(d,e))),mx=max(c,max(max(a,b),max(d,e)));c=clamp(c+(c*4.-a-b-d-e)*sh,mn*.92,mx*1.06);}if(c0.a>rg.x&&rg.x<9e3){vec4 f=texture(tF,uv);c=mix(c,f.rgb/max(f.a,1e-4),smoothstep(rg.x,rg.y,c0.a)*.62);}c+=texture(tG,uv).rgb*.10;vec2 q=uv-.5;c*=ex*(1.-dot(q,q)*.42);c=film(c*1.55);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.13);c=clamp(c,0.,1.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));float n=fract(sin(dot(gl_FragCoord.xy+t*61.,vec2(12.9898,78.233)))*43758.5453);O=vec4(c+(n-.5)*.012,1.);}`,{tA:{value:null},tG:{value:null},tF:{value:null},rg:this.mD.uniforms.rg,t:this.time,ex:{value:1},sh:{value:0},px:{value:new _t}})}rt(t,e,n={}){return new Ei(Math.max(1,Math.round(t)),Math.max(1,Math.round(e)),{type:this.type,format:An,minFilter:nn,magFilter:nn,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,...n})}envs(){this.envA?.dispose(),this.envW?.dispose();let t=new so(this.r),e=n=>{let i=new ro;return i.add(new xt(new le(50,32,24),new hn({side:ln,uniforms:{s:{value:this.sunDir}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Dh+"varying vec3 d;uniform vec3 s;void main(){vec3 n=normalize(d);vec3 c;"+n+"/* light that comes back from white walls and stone takes the blue out of the shade */c=mix(vec3(dot(c,vec3(.333))),c,.60)*vec3(1.05,1.,.95);gl_FragColor=vec4(c,1.);}"}))),t.fromScene(i,.02).texture};this.envA=e("c=n.y>0.?skyCol(n,s)+vec3(1.,.85,.6)*pow(max(dot(n,s),0.),220.)*9.:mix(vec3(.17,.34,.41),vec3(.07,.26,.33),-n.y)*.8;"),this.envW=e("float w=smoothstep(.60,.70,n.y);c=deepCol(n,s,-2.)*1.5;c=mix(c,skyCol(normalize(vec3(n.x*1.33,n.y,n.z*1.33)),s)*vec3(.42,.92,1.)*1.15+vec3(.8,1.,.9)*pow(max(dot(n,s),0.),60.)*5.,w);c=mix(c,vec3(.34,.40,.29)*.85,smoothstep(-.05,-.5,n.y));"),t.dispose()}size(t,e,n=1){this.w=Math.round(t*n),this.h=Math.round(e*n),this.css=[t,e],this.r.setSize(this.w,this.h,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.drop();let i=this.w,r=this.h,o=this.q>1?4:this.q>0?2:0;this.A=this.rt(i,r,{depthBuffer:!0,samples:this.o.ms??o}),this.B=this.rt(i,r),this.G=this.rt(i/3,r/3),this.H=this.rt(i/3,r/3),this.M=this.rt(i*.45,r*.45,{depthBuffer:!0}),this.b1=this.rt(i/4,r/4),this.b2=this.rt(i/8,r/8),this.b3=this.rt(i/16,r/16),this.u2=this.rt(i/8,r/8),this.u1=this.rt(i/4,r/4),this.F=this.rt(i/4,r/4),this.E=this.rt(i/4,r/4),this.fresh=1;let a=this.r.properties;a.get(this.A).__ignoreDepthValues=!0}drop(){this.ri=null;for(let t of["X","Y","A","B","G","H","M","b1","b2","b3","u2","u1","F","E"])this[t]?.dispose(),this[t]=null}focus(t){this.mD.uniforms.rg.value.set(Math.max(26,t*3.2),Math.max(150,t*14))}hour(t,e){this.sunDir.set(...e).normalize(),this.sun.color.set(t>.5?"#FFA765":"#FFE6C8"),this.sun.intensity=t>.5?6.6:6.2,this.ev=t;let n=this.sunDir.toArray().map(i=>i.toFixed(2)).join();this.envId!==n&&(this.envId=n,this.envs(),this.scene.environment=this.envA,this.fresh=1)}light(t,e){this.lp=t.clone(),this.lh=e,this.ev>.5&&(e*=1.35);let n=this.sun.shadow.camera,i=this.sun.shadow.mapSize.x,r=e*2/i;this.half!==e&&(this.half=e,n.left=n.bottom=-e,n.right=n.top=e,n.updateProjectionMatrix());let o=this.sunDir,a=new G(0,1,0).cross(o).normalize(),c=o.clone().cross(a),l=t.dot(a),h=t.dot(c),f=t.clone().addScaledVector(a,Math.round(l/r)*r-l).addScaledVector(c,Math.round(h/r)*r-h);this.sun.target.position.copy(f),this.sun.position.copy(f).addScaledVector(o,40),this.sun.target.updateMatrixWorld()}run(t,e){this.fq.material=t,this.r.setRenderTarget(e),this.r.render(this.fsc,this.fc)}draw(){if(this.ri!=null)return this.finer();this.paint(),this.post(this.B)}paint(){let t=this.r,e=this.cam,n=this.U,i=this.time.value;if(!this.A||this.skip)return;Math.abs(i-(this.t0??-9))>.25&&(this.fresh=1),this.t0=i;let r=this.fresh,o=(this.fn=(this.fn||0)+1)&1;this.fresh=0,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!!(r||!o),e.updateMatrixWorld();let a=e.position.y<0;this.mF.uniforms.ex.value+=((a?1.42:this.ev>.5?1.1:.95)-this.mF.uniforms.ex.value)*(this.lit?.06:1),this.lit=1,this.shared.uWet.value=a?1:0;let c=a?this.envW:this.envA;this.scene.environment!==c&&(this.scene.environment=c);let l=Math.tan(e.fov*Math.PI/360),h=e.matrixWorld.elements;n.cp.value.copy(e.position),n.rx.value.set(h[0],h[1],h[2]).multiplyScalar(l*e.aspect),n.uy.value.set(h[4],h[5],h[6]).multiplyScalar(l),n.fw.value.set(-h[8],-h[9],-h[10]),n.qk.value=this.q,this.before?.();let f=!a&&this.q>0&&e.position.y>.12&&this.mirror;if(f||(n.mir.value=0),f&&(r||o||!n.mir.value)){let d=this.K||(this.K=new xn);d.fov=e.fov,d.aspect=e.aspect,d.near=e.near,d.far=e.far,d.updateProjectionMatrix();let u=n.fw.value;d.position.set(e.position.x,-e.position.y,e.position.z),d.up.set(0,1,0),d.lookAt(d.position.x+u.x,d.position.y-u.y,d.position.z+u.z),d.updateMatrixWorld();{let g=(this.cl||(this.cl=new bi)).set(yx,.02).applyMatrix4(d.matrixWorldInverse),v=(this.c4||(this.c4=new me)).set(g.normal.x,g.normal.y,g.normal.z,g.constant),m=d.projectionMatrix.elements,p=(this.q4||(this.q4=new me)).set((Math.sign(v.x)+m[8])/m[0],(Math.sign(v.y)+m[9])/m[5],-1,(1+m[10])/m[14]);v.multiplyScalar(2/v.dot(p)),m[2]=v.x,m[6]=v.y,m[10]=v.z+1,m[14]=v.w,d.projectionMatrixInverse.copy(d.projectionMatrix).invert()}n.mvp.value.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),this.mirror(!0),t.setRenderTarget(this.M),t.render(this.scene,d),this.mirror(!1),n.tM.value=this.M.texture,n.mir.value=1}if(t.setRenderTarget(this.A),t.render(this.scene,e),!this.acc){let d=this.sun.shadow.map;n.sd.value.set(d&&!a&&this.q>0?1:0,.0016,this.dice||0,0),d&&(n.tSh.value=d.texture,n.SM.value.copy(this.sun.shadow.matrix))}n.tA.value=this.A.texture,n.px.value.set(this.w,this.h),n.tG.value=null,this.run(this.mG,this.G),this.mGb.uniforms.tG.value=this.G.texture,this.mGb.uniforms.px.value.set(1/this.G.width,1/this.G.height),this.run(this.mGb,this.H),n.tG.value=this.H.texture,this.run(this.mW,this.B)}post(t){let e=(r,o,a)=>{let c=this.mB.uniforms;c.tA.value=r.texture,c.px.value.set(1/r.width,1/r.height),c.th.value=a,this.run(this.mB,o)},n=(r,o,a,c)=>{let l=this.mU.uniforms;l.tA.value=r.texture,l.tG.value=o.texture,l.px.value.set(1/r.width,1/r.height),l.k.value=c,this.run(this.mU,a)};e(t,this.b1,.95),e(this.b1,this.b2,0),e(this.b2,this.b3,0),n(this.b3,this.b2,this.u2,.8),n(this.u2,this.b1,this.u1,.7);let i=this.mF.uniforms;i.rg.value.x<9e3&&this.q>0?(this.mD.uniforms.tA.value=t.texture,this.mD.uniforms.px.value.set(1/this.w,1/this.h),this.run(this.mD,this.F),this.mE.uniforms.tA.value=this.F.texture,this.mE.uniforms.px.value.set(1/this.F.width,1/this.F.height),this.run(this.mE,this.E),i.tF.value=this.E.texture):this.q<=0&&i.rg.value.set(1e4,2e4),i.sh.value=this.q>0?.17:0,i.px.value.set(1/this.w,1/this.h),i.tA.value=t.texture,i.tG.value=this.u1.texture,this.run(this.mF,null)}finer(){let t=this.ri++;if(t>=24||!this.A)return;let e=this.cam,n=h=>{let f=1,d=0,u=t+1;for(;u>0;)f/=h,d+=f*(u%h),u=Math.floor(u/h);return d},i=this.sunDir.clone(),r=new G(0,1,0).cross(i).normalize(),o=i.clone().cross(r),a=.017*Math.sqrt(n(5)),c=n(7)*6.2832;this.X||(this.X=this.rt(this.w,this.h),this.Y=this.rt(this.w,this.h)),e.setViewOffset(this.w,this.h,n(2)-.5,n(3)-.5,this.w,this.h),this.sunDir.addScaledVector(r,a*Math.cos(c)).addScaledVector(o,a*Math.sin(c)).normalize(),this.lp&&this.light(this.lp,this.lh),this.sunDir.copy(i),this.fresh=1,this.dice=n(3),this.paint(),this.dice=0,e.clearViewOffset();let l=this.mAc.uniforms;l.a.value=this.X.texture,l.b.value=this.B.texture,l.k.value=1/(t+1),this.run(this.mAc,this.Y),[this.X,this.Y]=[this.Y,this.X],this.post(this.X)}rest(t){t?this.ri==null&&(this.ri=0):this.ri!=null&&(this.ri=null,this.X?.dispose(),this.Y?.dispose(),this.X=this.Y=null,this.fresh=1,this.lp&&this.light(this.lp,this.lh))}solid(t,e={}){let n=this.shared;return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n,e.u||{}),i.vertexShader=`varying vec3 vW,vO;
`+(e.vh||"")+i.vertexShader.replace("#include <begin_vertex>",(e.vb||"#include <begin_vertex>")+`
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
#ifdef USE_SKINNING
q=boneMatX*q;
#endif
vW=(modelMatrix*q).xyz;vO=position;}`),e.bones&&(i.vertexShader=i.vertexShader.replace("#include <skinbase_vertex>","mat4 boneMatX=getBoneMatrix(skinIndex.x);").replace("#include <skinnormal_vertex>","objectNormal=mat3(boneMatX)*objectNormal;").replace("#include <skinning_vertex>","transformed=(boneMatX*vec4(transformed,1.)).xyz;")),i.fragmentShader=`varying vec3 vW,vO;uniform float uT,uWet,uAmb;uniform vec3 uS;uniform sampler2D tC,tS,tR;
`+(e.fh||"")+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+(e.col||"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(e.rough||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(e.nor||"")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectDiffuse*=uAmb;
${e.air?"":`{float dp=max(0.,-vW.y);float u=smoothstep(0.,.35,dp);if(u>0.){vec2 q=vW.xz-uS.xz/uS.y*vW.y;vec2 a=q*.17+vec2(uT*.021,uT*.013),b=q*.223+vec2(-uT*.018,uT*.023);float k=smoothstep(0.,2.5,dp);vec3 c=vec3(min(texture2D(tC,a).r,texture2D(tC,b).r),min(texture2D(tC,a+.0016).r,texture2D(tC,b+.0016).r),min(texture2D(tC,a+.0032).r,texture2D(tC,b+.0032).r));c=c*c*c*9.2+.40;c=mix(vec3(1.),c,k*${(e.ca??1).toFixed(2)});vec3 T=exp(-vec3(.085,.022,.016)*dp);reflectedLight.directDiffuse*=mix(vec3(1.),c*T,u);reflectedLight.directSpecular*=mix(vec3(1.),c*T*.55,u);reflectedLight.indirectDiffuse*=mix(1.,.95,u);}
${e.dry?"":"else if(uWet<.5&&vW.y<2.6){/* light that the waves throw up on hulls and walls */vec3 gn=inverseTransformDirection(normal,viewMatrix);float k=smoothstep(2.6,.3,vW.y)*smoothstep(.75,.1,gn.y)*smoothstep(3.,.5,vW.z);if(k>.01){vec2 q=vec2(vW.x+vW.z,vW.y*1.7);float c=min(texture2D(tC,q*.13+vec2(uT*.030,uT*.011)).r,texture2D(tC,q*.19+vec2(-uT*.023,uT*.017)).r);reflectedLight.indirectDiffuse*=1.+c*c*c*3.4*k;}}"}}`}`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
{gl_FragColor.a=length(vViewPosition);}`),e.more?.(i)},t.customProgramCacheKey=()=>"hd"+(e.key||""),t.envMapIntensity=e.env??1,t.userData.key=e.key||"",t}end(){this.scene.traverse(t=>{t.geometry?.dispose();for(let e of[].concat(t.material||[]))e.dispose()});for(let t in this.T)this.T[t].dispose();this.drop(),this.sun.shadow.map?.dispose(),this.r.dispose(),this.r.forceContextLoss?.()}};function Dc(s,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count,o=0,a=Object.keys(s.attributes),c={},l={},h=[],f=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let _=0,x=a.length;_<x;_++){let y=a[_],b=s.attributes[y];c[y]=new De(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);let w=s.morphAttributes[y];w&&(l[y]=new De(new w.array.constructor(w.count*w.itemSize),w.itemSize,w.normalized))}let u=t*.5,g=Math.log10(1/t),v=Math.pow(10,g),m=u*v;for(let _=0;_<r;_++){let x=n?n.getX(_):_,y="";for(let b=0,w=a.length;b<w;b++){let S=a[b],A=s.getAttribute(S),R=A.itemSize;for(let M=0;M<R;M++)y+=`${~~(A[f[M]](x)*v+m)},`}if(y in e)h.push(e[y]);else{for(let b=0,w=a.length;b<w;b++){let S=a[b],A=s.getAttribute(S),R=s.morphAttributes[S],M=A.itemSize,E=c[S],I=l[S];for(let z=0;z<M;z++){let P=f[z],O=d[z];if(E[O](o,A[P](x)),R)for(let L=0,k=R.length;L<k;L++)I[L][O](o,R[L][P](x))}}e[y]=o,h.push(o),o++}}let p=s.clone();for(let _ in s.attributes){let x=c[_];if(p.setAttribute(_,new De(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),_ in l)for(let y=0;y<l[_].length;y++){let b=l[_][y];p.morphAttributes[_][y]=new De(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)}}return p.setIndex(h),p}function ia(s,t=Math.PI/3){let e=Math.cos(t),n=(1+1e-10)*100,i=[new G,new G,new G],r=new G,o=new G,a=new G,c=new G;function l(v){let m=~~(v.x*n),p=~~(v.y*n),_=~~(v.z*n);return`${m},${p},${_}`}let h=s.index?s.toNonIndexed():s,f=h.attributes.position,d={};for(let v=0,m=f.count/3;v<m;v++){let p=3*v,_=i[0].fromBufferAttribute(f,p+0),x=i[1].fromBufferAttribute(f,p+1),y=i[2].fromBufferAttribute(f,p+2);r.subVectors(y,x),o.subVectors(_,x);let b=new G().crossVectors(r,o).normalize();for(let w=0;w<3;w++){let S=i[w],A=l(S);A in d||(d[A]=[]),d[A].push(b)}}let u=new Float32Array(f.count*3),g=new De(u,3,!1);for(let v=0,m=f.count/3;v<m;v++){let p=3*v,_=i[0].fromBufferAttribute(f,p+0),x=i[1].fromBufferAttribute(f,p+1),y=i[2].fromBufferAttribute(f,p+2);r.subVectors(y,x),o.subVectors(_,x),a.crossVectors(r,o).normalize();for(let b=0;b<3;b++){let w=i[b],S=l(w),A=d[S];c.set(0,0,0);for(let R=0,M=A.length;R<M;R++){let E=A[R];a.dot(E)>e&&c.add(E)}c.normalize(),g.setXYZ(p+b,c.x,c.y,c.z)}}return h.setAttribute("normal",g),h}var ff="M-38.87 -1.23c-.5 .08-.97 .12-1.42 .12-1.25 0-2.21-.25-2.87-.75-.65-.5-1.08-1.09-1.29-1.75-.21-.67-.27-1.26-.19-1.76 .08-.5 .21-.75 .38-.75 .11 0 .18 .04 .21 .12 .14 .14 .15 .4 .04 .76-.11 .36-.07 .67 .13 .91 .42 .53 .94 .92 1.57 1.17 .62 .25 1.3 .38 2.02 .38 .42 0 .85-.03 1.3-.1 .45-.07 .89-.19 1.34-.36 .56-.92 .99-1.65 1.32-2.2 .32-.54 .61-1.03 .87-1.46 .27-.43 .57-.92 .9-1.46 .34-.54 .8-1.26 1.39-2.16 .33-.5 .73-1.11 1.21-1.84 .47-.72 1.02-1.36 1.65-1.92 .63-.56 1.31-.84 2.03-.84 .47 0 .88 .15 1.21 .44 .34 .29 .52 .67 .55 1.15 .08 1.11-.15 2.27-.68 3.45-.53 1.19-1.25 2.31-2.17 3.37-.92 1.06-1.94 2-3.05 2.83-1.12 .82-2.25 1.45-3.39 1.9-.75 1.28-1.56 2.63-2.43 4.05-.86 1.42-1.7 2.75-2.51 3.98 .87-.09 1.72-.16 2.55-.21 .84-.06 1.66-.08 2.47-.08 1.45 0 2.75 .12 3.89 .35 1.14 .24 2.02 .62 2.64 1.15 .61 .53 .84 1.24 .67 2.13-.03 .11-.05 .23-.07 .34-.01 .11-.04 .22-.1 .33-.03 .03-.06 .04-.09 .04-.05 0-.08-.08-.08-.24-.14-.45-.59-.8-1.34-1.06-.75-.25-1.7-.44-2.84-.56-1.14-.13-2.4-.19-3.77-.19-1.84 0-3.68 .08-5.52 .25-.33 .45-.72 .94-1.17 1.47-.44 .53-.94 .98-1.48 1.36-.55 .38-1.14 .56-1.78 .56-.61 0-1.1-.21-1.44-.65-.35-.43-.64-.95-.86-1.57-.17 .03-.32 .06-.46 .09-.14 .03-.26 .07-.37 .12-.12-.19-.13-.5-.04-.92 .08-.41 .27-.66 .58-.75 .72-.25 1.56-.5 2.5-.75 .95-.25 1.94-.48 2.98-.67 .8-1.2 1.66-2.5 2.56-3.91 .91-1.41 1.73-2.71 2.45-3.91zM-34.35 -4.7c.75-.56 1.51-1.21 2.28-1.95 .77-.74 1.48-1.49 2.13-2.27 .66-.79 1.19-1.51 1.6-2.18 .4-.67 .63-1.21 .71-1.63 .07-.42-.11-.63-.53-.63-.25 0-.6 .25-1.04 .75-.45 .5-.94 1.14-1.46 1.9-.53 .77-1.05 1.56-1.56 2.37-.5 .81-.94 1.55-1.34 2.22-.38 .67-.65 1.14-.79 1.42zM-48.11 9.19c.11 .25 .26 .47 .44 .66 .18 .19 .37 .29 .57 .29 .08 0 .13-.01 .16-.04 .31-.08 .81-.55 1.51-1.42-.48 .11-.94 .2-1.39 .27-.44 .07-.87 .15-1.29 .24zM-48.11 9.19M-23.18 3.96c.08 .08 .17 .12 .25 .12 .23 0 .53-.17 .9-.52 .38-.35 .79-.79 1.24-1.32 .44-.53 .87-1.07 1.29-1.61 .41-.54 .76-1.01 1.04-1.4 .28-.39 .44-.62 .47-.67 .16 0 .29 .02 .37 .06 .08 .05 .15 .18 .21 .4-.19 .31-.53 .82-1.02 1.55-.49 .72-1.05 1.48-1.68 2.28-.63 .79-1.27 1.48-1.94 2.05-.67 .57-1.29 .86-1.84 .86-.34 0-.65-.14-.92-.42-.42-.39-.64-.9-.66-1.53-.01-.62 .03-1.22 .12-1.78 .02-.08 .04-.17 .04-.25-.42 .67-.86 1.36-1.33 2.07-.45 .71-.9 1.34-1.34 1.88-.43 .55-.84 .9-1.22 1.07-.03 0-.06 .01-.11 .03-.04 .01-.09 .01-.14 .01-.12 0-.22-.02-.32-.06-.1-.04-.21-.09-.35-.15-.67-.3-1.05-.84-1.13-1.61-.09-.77 .02-1.65 .33-2.65 .31-1.01 .73-2.02 1.28-3.04 .54-1.01 1.12-1.94 1.73-2.77 .61-.84 1.17-1.47 1.67-1.89 .59-.5 1.11-.75 1.56-.75 .22 0 .42 .05 .6 .15 .18 .09 .33 .21 .44 .35 .48 .5 .7 1.06 .66 1.7-.02 .62-.12 1.24-.28 1.85 .22-.08 .4-.12 .54-.12 .47 0 .9 .23 1.3 .71 .14 .14 .21 .24 .21 .29 0 .06-.09 .14-.25 .26-.43 .33-.77 .87-1.03 1.63-.27 .75-.44 1.38-.53 1.88-.19 .64-.24 1.09-.16 1.34zM-24.9 -3.16c-.42 .45-.88 1.09-1.38 1.93-.5 .83-.97 1.71-1.4 2.61-.43 .91-.76 1.7-.98 2.37-.23 .67-.27 1.07-.12 1.21 .22 0 .55-.3 1-.92 .45-.62 .96-1.35 1.53-2.2 .57-.85 1.11-1.62 1.61-2.32 .11-.22 .21-.43 .32-.63 .12-.19 .27-.36 .47-.5 .17-1.36 .08-2.05-.25-2.05-.11 0-.23 .05-.35 .15-.13 .1-.28 .22-.45 .35zM-24.9 -3.16M-7.75 -12.15c.56 0 1.02 .18 1.38 .55 .36 .36 .45 .64 .25 .83-.31 .31-.72 .93-1.25 1.87-.53 .93-1.1 2.03-1.72 3.28-.61 1.26-1.21 2.54-1.8 3.87-.59 1.32-1.09 2.56-1.52 3.72-.43 1.16-.73 2.09-.9 2.8-.17 .71-.14 1.07 .08 1.07 .17 0 .47-.23 .9-.67 .44-.45 .92-1.01 1.46-1.68 .55-.67 1.08-1.35 1.61-2.05 .54-.69 .99-1.31 1.37-1.84 .37-.52 .6-.87 .68-1.04 .03-.03 .07-.04 .13-.04 .23 0 .38 .16 .46 .5-.08 .14-.21 .33-.37 .58-.17 .25-.37 .53-.59 .85 0 .08-.03 .15-.08 .2-.28 .42-.69 1-1.22 1.76-.53 .75-1.11 1.52-1.73 2.32-.63 .79-1.24 1.46-1.84 2.01-.6 .54-1.11 .81-1.53 .81-.05 0-.11-.01-.17-.02-.06-.01-.11-.03-.16-.06-.2-.09-.4-.24-.59-.46-.2-.23-.35-.52-.46-.88-.11-.64-.13-1.32-.05-2.02 .09-.72 .27-1.46 .55-2.24-.23 .41-.52 .92-.88 1.52-.36 .6-.75 1.2-1.17 1.8-.42 .6-.81 1.13-1.19 1.59-.38 .46-.71 .74-.99 .85-.05 .03-.12 .05-.21 .05-.08 0-.15 0-.2 0-.42 0-.77-.19-1.03-.57-.26-.37-.41-.77-.43-1.19-.09-.83 .03-1.82 .33-2.97 .31-1.14 .73-2.26 1.28-3.35 .54-1.08 1.15-1.99 1.83-2.72 .69-.72 1.38-1.08 2.08-1.08 .55 0 .99 .21 1.31 .63 .32 .42 .51 .89 .57 1.42 .69-1.67 1.43-3.3 2.21-4.87 .79-1.58 1.47-2.91 2.05-4 .2-.36 .39-.64 .59-.84 .2-.19 .52-.29 .96-.29zM-14.81 -2.23c-.31 0-.69 .3-1.14 .89-.45 .6-.88 1.34-1.3 2.2-.41 .86-.78 1.72-1.1 2.58-.32 .84-.51 1.51-.56 1.98-.03 .36 .02 .54 .16 .54 .17 0 .42-.19 .75-.56 .34-.38 .72-.87 1.15-1.47 .44-.59 .87-1.23 1.3-1.9 .43-.67 .81-1.28 1.15-1.84 .09-.19 .14-.34 .18-.44 .05-.1 .1-.24 .16-.44 0-.2-.05-.5-.15-.92-.1-.41-.3-.62-.6-.62zM-14.81 -2.23M-11.22 15.29c-1.03 0-1.79-.37-2.27-1.11-.49-.74-.8-1.57-.91-2.49-.03-.11-.04-.24-.04-.4 0-.15 .07-.2 .21-.14 .19 .02 .32 .19 .38 .5 .08 .59 .25 1.09 .52 1.52 .26 .44 .74 .66 1.44 .66 .86 0 1.7-.4 2.51-1.18 .81-.78 1.57-1.78 2.3-3.01 .72-1.22 1.38-2.52 1.98-3.88 .6-1.37 1.13-2.63 1.57-3.77-.19 .31-.47 .77-.83 1.38-.37 .62-.77 1.25-1.22 1.89-.44 .63-.89 1.19-1.35 1.65-.46 .45-.9 .67-1.32 .64-.62-.03-1.06-.26-1.32-.71-.26-.44-.41-.92-.44-1.42-.05-.92 .11-1.97 .49-3.15 .37-1.19 .86-2.34 1.46-3.46 .6-1.11 1.18-2.02 1.73-2.72 .09-.14 .18-.25 .28-.33 .1-.09 .21-.13 .35-.13 .3 0 .6 .07 .87 .19 .29 .13 .48 .34 .59 .65 .17 .25 .13 .5-.12 .75-.45 .5-.89 1.13-1.32 1.9-.43 .77-.8 1.48-1.11 2.12-.05 .11-.2 .43-.44 .96-.23 .53-.47 1.12-.71 1.78-.23 .66-.39 1.23-.46 1.72-.07 .48 .02 .73 .27 .73 .25 0 .62-.28 1.11-.82 .49-.55 1.02-1.25 1.61-2.11 .58-.87 1.16-1.76 1.74-2.7 .57-.93 1.08-1.79 1.52-2.57 .45-.78 .77-1.37 .97-1.76 .05-.17 .15-.27 .31-.31 .15-.05 .32-.07 .48-.07 .34 0 .69 .09 1.05 .25 .36 .17 .46 .48 .29 .92-.2 .39-.38 .81-.56 1.24-.18 .43-.37 .86-.57 1.28-.3 .69-.69 1.61-1.15 2.76-.46 1.14-.99 2.37-1.58 3.7-.61 1.32-1.27 2.61-2 3.86-.72 1.26-1.51 2.33-2.36 3.22-.85 .89-1.75 1.48-2.69 1.76-.2 .03-.41 .07-.63 .13-.23 .05-.44 .08-.63 .08zM-11.22 15.29M18.35 -11.02c.5 0 .86 .2 1.08 .58-1.95 2.96-3.77 5.94-5.48 8.94-1.7 3-3.16 6.04-4.38 9.13 1.39-.77 2.84-1.71 4.34-2.81 1.51-1.11 2.95-2.31 4.31-3.61 1.37-1.29 2.57-2.61 3.6-3.94 1.03-1.34 1.8-2.62 2.3-3.85 .5-1.23 .62-2.33 .35-3.31-.26-.97-1-1.76-2.21-2.36-1.21-.6-3.02-.91-5.42-.95l-.29 0c-1.5 0-3.01 .21-4.52 .63-1.5 .42-2.87 .99-4.11 1.7-1.25 .71-2.24 1.49-2.97 2.34-.74 .85-1.08 1.72-1.03 2.61 .14 .73 .32 1.26 .54 1.59 .22 .34 .45 .57 .67 .69 .22 .13 .38 .21 .46 .25 .08 .05 .06 .15-.08 .31-.09 .12-.23 .18-.42 .18-.45 0-.95-.33-1.5-.98-.56-.66-.88-1.51-.97-2.54-.08-1.19 .16-2.28 .74-3.24 .57-.96 1.38-1.79 2.42-2.49 1.05-.7 2.22-1.28 3.53-1.76 1.31-.47 2.67-.82 4.06-1.04 1.4-.23 2.73-.34 4.02-.34 1.28 0 2.57 .16 3.87 .48 1.29 .33 2.44 .88 3.44 1.66 1.01 .78 1.69 1.87 2.05 3.26 .34 1.26 .22 2.62-.35 4.1-.57 1.48-1.46 2.98-2.65 4.5-1.2 1.51-2.58 2.98-4.14 4.39-1.57 1.41-3.18 2.66-4.84 3.77-1.66 1.1-3.23 1.97-4.72 2.6-1.5 .64-2.76 .97-3.79 .97-1 0-1.69-.31-2.05-.92 .53-.03 1.11-.15 1.74-.34 .62-.19 1.31-.44 2.07-.75-.09-.2-.12-.4-.09-.62 .03-.23 .09-.45 .17-.67 1.15-3.01 2.38-5.89 3.7-8.62 1.33-2.74 2.85-5.53 4.59-8.37 .22-.39 .52-.68 .9-.87 .37-.2 .72-.3 1.06-.3zM18.35 -11.02M32.03 3.96c.08 .08 .16 .12 .25 .12 .22 0 .52-.17 .9-.52 .37-.35 .78-.79 1.23-1.32 .45-.53 .88-1.07 1.29-1.61 .42-.54 .77-1.01 1.05-1.4 .28-.39 .43-.62 .46-.67 .17 0 .3 .02 .38 .06 .08 .05 .15 .18 .2 .4-.19 .31-.53 .82-1.02 1.55-.49 .72-1.05 1.48-1.67 2.28-.63 .79-1.28 1.48-1.95 2.05-.67 .57-1.28 .86-1.84 .86-.33 0-.64-.14-.92-.42-.42-.39-.64-.9-.65-1.53-.01-.62 .02-1.22 .11-1.78 .03-.08 .04-.17 .04-.25-.42 .67-.86 1.36-1.32 2.07-.46 .71-.9 1.34-1.34 1.88-.43 .55-.84 .9-1.23 1.07-.02 0-.06 .01-.1 .03-.05 .01-.1 .01-.15 .01-.11 0-.22-.02-.32-.06-.09-.04-.21-.09-.35-.15-.67-.3-1.04-.84-1.13-1.61-.08-.77 .03-1.65 .33-2.65 .31-1.01 .74-2.02 1.28-3.04 .55-1.01 1.13-1.94 1.74-2.77 .61-.84 1.17-1.47 1.67-1.89 .59-.5 1.11-.75 1.55-.75 .23 0 .43 .05 .61 .15 .18 .09 .32 .21 .44 .35 .47 .5 .69 1.06 .66 1.7-.03 .62-.12 1.24-.29 1.85 .23-.08 .41-.12 .54-.12 .48 0 .91 .23 1.3 .71 .14 .14 .21 .24 .21 .29 0 .06-.08 .14-.25 .26-.42 .33-.76 .87-1.03 1.63-.26 .75-.44 1.38-.52 1.88-.19 .64-.25 1.09-.16 1.34zM30.31 -3.16c-.42 .45-.88 1.09-1.38 1.93-.5 .83-.97 1.71-1.41 2.61-.43 .91-.75 1.7-.98 2.37-.22 .67-.26 1.07-.12 1.21 .22 0 .56-.3 1.01-.92 .44-.62 .95-1.35 1.52-2.2 .58-.85 1.11-1.62 1.61-2.32 .11-.22 .22-.43 .33-.63 .11-.19 .27-.36 .47-.5 .16-1.36 .08-2.05-.26-2.05-.11 0-.22 .05-.35 .15-.13 .1-.27 .22-.44 .35zM30.31 -3.16M33.07 5.38c-.11-.39-.11-.59 0-.59 .06 0 .11 .03 .17 .08 .05 .12 .26 .22 .63 .3 .36 .08 .76 .12 1.21 .12 .58 0 1.15-.1 1.69-.31 .54-.21 .84-.62 .9-1.23 .06-.31-.02-.71-.23-1.21-.21-.51-.43-1.07-.67-1.68-.24-.61-.4-1.26-.49-1.94-.08-.69 .03-1.4 .34-2.13 .31-.74 .9-1.46 1.76-2.16 .31-.28 .61-.47 .9-.56 .3-.1 .58-.15 .86-.15 .58 0 1.05 .17 1.4 .5 .34 .34 .44 .56 .27 .67-.81 .42-1.59 .94-2.34 1.56-.75 .63-1.28 1.36-1.59 2.18-.31 .82-.22 1.74 .25 2.74 .3 .56 .57 1.17 .79 1.84 .23 .67 .24 1.31 .04 1.93-.13 .5-.53 .92-1.19 1.26-.65 .33-1.34 .5-2.07 .5-.58 0-1.12-.14-1.61-.41-.49-.26-.82-.7-1.02-1.31zM33.07 5.38M48.54 -12.15c.31 0 .6 .1 .88 .32 .28 .21 .46 .43 .55 .68 .05 .12 .04 .23-.03 .35-.06 .11-.13 .2-.18 .28-.62 .87-1.22 1.74-1.8 2.62-.59 .87-1.19 1.76-1.8 2.65-.11 .17-.18 .25-.21 .25-.06 0-.11-.12-.17-.37-.05-.64 .04-1.37 .27-2.17 .24-.82 .55-1.6 .93-2.37 .37-.76 .74-1.4 1.11-1.91 .19-.22 .34-.33 .45-.33zM48.54 -1.31c.2 0 .34 .15 .42 .46-.2 .27-.4 .56-.6 .85-.21 .3-.4 .6-.57 .9-.25 .34-.62 .81-1.11 1.42-.48 .62-1.03 1.25-1.62 1.89-.6 .64-1.2 1.18-1.79 1.63-.58 .44-1.09 .67-1.5 .67-.59 0-1.08-.3-1.49-.9-.4-.6-.46-1.26-.18-1.99 .08-.19 .24-.59 .5-1.19 .24-.6 .54-1.28 .89-2.05 .35-.77 .7-1.51 1.05-2.24 .35-.72 .67-1.32 .96-1.8 .3-.47 .51-.71 .66-.71 .05 0 .13 .02 .23 .04 .09 .03 .2 .07 .31 .13 .3 .14 .6 .34 .91 .59 .31 .25 .35 .58 .13 1l-.04 .08c-.5 .75-1 1.56-1.49 2.43-.48 .86-.93 1.71-1.35 2.55-.06 .11-.19 .4-.4 .86-.21 .46-.38 .91-.5 1.36-.13 .45-.11 .72 .06 .83 .03 .03 .06 .04 .09 .04 .1 0 .3-.08 .58-.25 1.14-.89 2.17-1.9 3.09-3.05 .92-1.14 1.82-2.3 2.68-3.47 .03-.05 .05-.08 .06-.08 .02 0 .02 0 .02 0zM48.54 -1.31";var Fh=null,Tx=()=>{if(Fh)return Fh;let s=new Cc,t=ff.match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+)/g),e=0,n="",i=0,r=0,o=0,a=0,c=()=>+t[e++];for(;e<t.length;){if(/[a-zA-Z]/.test(t[e])&&(n=t[e++]),n==="z"){i=o,r=a;continue}if(n==="M")i=c(),r=c(),s.moveTo(i,r),o=i,a=r;else if(n==="l")i+=c(),r+=c(),s.lineTo(i,r);else if(n==="c"){let l=[c(),c(),c(),c(),c(),c()];s.bezierCurveTo(i+l[0],r+l[1],i+l[2],r+l[3],i+l[4],r+l[5]),i+=l[4],r+=l[5]}else break}return Fh=new Ec(s.toShapes(!0),4)},X=(s,t,e)=>s+(t-s)*e,Yt=(s,t=0,e=1)=>s<t?t:s>e?e:s,B=(s,t,e)=>(e=Yt((e-s)/(t-s)),e*e*e*(e*(e*6-15)+10)),C=(s,t,e)=>new G(s,t,e),Bn=s=>()=>(s=s*16807%2147483647)/2147483647,Ut=(s,t={})=>new be({color:s,roughness:.55,metalness:0,...t});function Ue(s,t,e){let n=new Me;return n.setAttribute("position",new jt(s,3)),e&&n.setAttribute("color",new jt(e,3)),t&&n.setIndex(t),n.computeVertexNormals(),n}function zs(s,t){let e=s[0].length,n=[],i=[],r=[],o=new qt;return s.forEach((a,c)=>a.forEach((l,h)=>{if(n.push(...l),t&&(o.set(t(l,c/(s.length-1),h/(e-1))),r.push(o.r,o.g,o.b)),c&&h){let f=c*e+h;i.push(f,f-1,f-e-1,f,f-e-1,f-e)}})),Ue(n,i,t?r:null)}function $e(s,t,e,n,i,r=.4,o,a=0,c=.06){let l=new ci,h=s-c,f=t+c,d=e-c,u=h-a;l.moveTo(-u+r,-f),l.lineTo(u-r,-f),l.quadraticCurveTo(u,-f,u+(h-u)*.12,-f-r),l.lineTo(h,-d+r),l.quadraticCurveTo(h,-d,h-r,-d),l.lineTo(-h+r,-d),l.quadraticCurveTo(-h,-d,-h,-d+r),l.lineTo(-u-(h-u)*.12,-f-r),l.quadraticCurveTo(-u,-f,-u+r,-f);let g=new hr(l,{depth:Math.max(.01,i-n-c*2),bevelEnabled:!0,bevelThickness:c,bevelSize:c,bevelSegments:3,curveSegments:12});return g.rotateX(-Math.PI/2),g.translate(0,n+c,0),new xt(ia(g,.7),o)}function Vt(s,t,e,n,i=6){let r=t.clone().sub(s),o=new ge(e,e,r.length(),i,1),a=new xt(o,n);return a.position.copy(s).addScaledVector(r,.5),a.quaternion.setFromUnitVectors(C(0,1,0),r.normalize()),a}var jn=(s,t,e,n=40,i=7)=>new xt(new Fs(new as(s),n,t,i),e),pf="#F4C9A6",Uc="#F7E6D6";function Nc(s={}){let t=new Wt,e=Ut("#EDEBE4",{roughness:.22}),n=Ut("#E9E3D2",{roughness:.8}),i=Ut("#3E5963",{roughness:.05,metalness:.88}),r=Ut("#DDE2E5",{roughness:.18,metalness:1}),o=Ut("#23404E",{roughness:.6}),a=Ut("#C69A63",{roughness:.8});a.userData.teak=1;let c=(M,E,I,z)=>{let P=new xt(new Ns([[0,0],[1,0],[1,.1],[.86,.16],[.74,.34],[.7,.62],[.76,.92],[.9,1.06],[.92,1.22],[.8,1.28],[.78,1.36],[.3,1.38],[.28,1.3],[0,1.3]].map(O=>new _t(O[0]*z,O[1]*z)),22),r);return P.position.set(M,E,I),t.add(P),P},l=Ut("#8E979B",{roughness:.35,metalness:.6}),h=Ut("#2C424C",{roughness:.05,metalness:.88}),f=Ut(Uc,{roughness:.92}),d=Ut("#A79F8B",{roughness:.9}),u=Ut("#E9E4D4",{roughness:.9}),g=new be({vertexColors:!0,roughness:.2,side:ie}),v=2.62;for(let M of[-1,1]){let I=[];for(let K=0;K<=30;K++){let H=K/30,V=X(-6.1,6.1,H),lt=.86*Math.pow(Yt(H/.42),.62)*(1-.16*B(.72,1,H))+.035,at=.62*Math.pow(Math.sin(Math.PI*Yt(H*.93+.05)),.55),tt=1.92-.18*H,ct=[],yt=[-at,-at*.82,-at*.55,-at*.25,.05,.056,.13,.136,.535,.541,.94,.946,1.3,tt],Tt=yt.map(N=>[lt*(N<0?Math.pow(Yt(1+N/at),.42)*.86:X(.86,1,B(0,1,N))),N]);for(let[N,pt]of[...Tt].reverse())ct.push([M*v-N,pt,V+(1-H)*.1*(pt-.8)*(H<.3?1-H/.3:0)]);for(let[N,pt]of Tt.slice(1))ct.push([M*v+N,pt,V+(1-H)*.1*(pt-.8)*(H<.3?1-H/.3:0)]);I.push(ct)}let z=I[0].length-1,P=new xt(zs(I,(K,H)=>K[1]<.053?"#2A5F8F":K[1]<.133?"#F6F4EC":K[1]>.538&&K[1]<.943?"#E8661A":"#F6F4EC"),g);t.add(P);let O=[];for(let K of I)O.push([K[0],[K[0][0],K[0][1]+.03,K[0][2]],[K[z][0],K[z][1]+.03,K[z][2]],K[z]]);t.add(new xt(zs(O),(()=>{let K=n.clone();return K.side=ie,K})()));let L=I[30],k=[];for(let K of L)k.push(K);let Y=new xt(zs([L,L.map(K=>[M*v,K[1],K[2]+.02])]),g);Y.material=e.clone(),Y.material.side=ie,t.add(Y);for(let K=0;K<3;K++){let H=new xt(new ae(1.34,.12,.42),K?e:a);H.position.set(M*v,.38+K*.42,6.62-K*.36),t.add(H)}for(let K of[-1,1]){let H=new ci;H.moveTo(6.02,.02),H.lineTo(6.92,.02),H.quadraticCurveTo(7,.34,6.86,.6),H.bezierCurveTo(6.66,.98,6.52,1.06,6.4,1.4),H.quadraticCurveTo(6.32,1.72,6.02,1.745),H.closePath();let V=new hr(H,{depth:.05,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:4,curveSegments:16});V.rotateY(-Math.PI/2);let lt=new xt(ia(V,.7),e);lt.position.set(M*v+K*.7+.025,0,0),t.add(lt)}let $=new xt(new ae(1.3,.55,1.05),e);$.position.set(M*v,.22,6.3),t.add($);let nt=(K,H)=>{let V=(K+6.1)/12.2;return(.86*Math.pow(Yt(V/.42),.62)*(1-.16*B(.72,1,V))+.035)*X(.86,1,B(0,1,H))},rt=(K,H,V,lt=1)=>[M*v+M*lt*(nt(K,H)+V),H,K];for(let K of[1,-1])for(let[H,V]of[[-2.7,1.55],[.35,1.95],[3.2,1.25]]){let lt=(at,tt,ct,yt)=>{let Tt=[];for(let et=0;et<=26;et++){let mt=-Math.cos(et/26*Math.PI),ot=V/2+tt,st=H+mt*ot,vt=at*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(Math.abs(mt)*ot-(ot-at))/at),2)));Tt.push([rt(st,.74-vt-.001,ct,K),rt(st,.74,ct,K),rt(st,.74+vt+.001,ct,K)])}let pt=new xt(zs(Tt),yt);yt.side=ie,t.add(pt)};lt(.145,.045,.004,l),lt(.11,0,.008,h)}{let K=Tx().clone(),H=K.attributes.position,V=2.45/100;K.deleteAttribute("uv");for(let at=0;at<H.count;at++){let tt=-4.42-M*H.getX(at)*V,ct=1.405-H.getY(at)*V,yt=(tt+6.1)/12.2,Tt=rt(tt,ct,.018);Tt[2]+=(1-yt)*.1*(ct-.8)*(yt<.3?1-yt/.3:0),H.setXYZ(at,...Tt)}K.computeVertexNormals();let lt=new xt(K,Ut("#14181B",{roughness:.45}));lt.material.side=ie,t.add(lt)}t.add(jn([...Array(15)].map((K,H)=>{let V=X(-5.95,6.05,H/14);return C(...rt(V,1.88-.18*(V+6.1)/12.2,.012))}),.022,Ut("#D9D6CC",{roughness:.5}),40,5));let ft=[-5.7,-4.1,-2.5,-.9,.9,2.7,4.5].map(K=>{let H=(K+6.1)/12.2,V=.86*Math.pow(Yt(H/.42),.62)*.9;return C(M*(v+V),1.92-.18*H,K)});for(let K of ft)t.add(Vt(K,K.clone().setY(K.y+.68),.016,r,5));for(let K of[.36,.67])t.add(jn(ft.map(H=>H.clone().setY(H.y+K)),.012,r,24,4));for(let K of[-5.35,-.2,5.35]){let H=new Wt;for(let lt of[-.07,.07])H.add(Vt(C(0,0,lt),C(0,.11,lt),.022,r));H.add(Vt(C(0,.12,-.2),C(0,.12,.2),.028,r));let V=(K+6.1)/12.2;H.position.set(M*(v+.05+(K>-5?.42:0)),1.95-.18*V,K),t.add(H),(t.userData.cleat||(t.userData.cleat={}))[(M<0?"p":"s")+(K<-5?"b":K<0?"m":"")]=H.position}}t.add($e(2.75,-4.55,5.2,.86,1.86,.35,e));let m=$e(2.55,-4.35,-1.2,1.84,1.93,.4,n,0,.02);t.add(m);let p=$e(1.75,-2.75,-1.5,1.9,2.16,.25,Ut(Uc,{roughness:.9}));t.add(p);for(let M of[-1.25,1.25]){let E=new xt(new ae(.62,.05,.62),i);E.position.set(M,1.955,-3.6),t.add(E)}let _=new Wt;_.add(new xt(new ae(.42,.1,1.1),r));for(let M of[-.17,.17]){let E=new xt(new ae(.05,.3,.75),r);E.position.set(M,.1,-.25),_.add(E)}let x=new xt(new ge(.09,.09,.3,12),o);x.rotation.z=Math.PI/2,x.position.set(0,.07,-.55),_.add(x),_.position.set(0,1.9,-4.5),t.add(_),c(0,1.99,-3.55,.17);{let M=new xt(new ae(.5,.09,.46),r);M.position.set(-.02,1.955,-3.55),t.add(M);let E=Ut("#C8402C",{roughness:.45});t.add(Vt(C(-.2,1.99,-3.4),C(-.31,2.18,-3.33),.017,r,8),Vt(C(-.295,2.155,-3.337),C(-.335,2.225,-3.315),.026,E,8));let I=Ut("#262D32",{roughness:.5}),z=new xt(new ae(.1,.1,.17),I);z.position.set(.46,1.98,-3.52),t.add(z,Vt(C(.46,2.045,-3.7),C(.46,2.045,-3.34),.03,I,10))}t.add($e(2.72,-1.35,4.1,1.86,2.42,.7,e,.45)),t.add($e(2.6,-1.2,3.95,2.4,3.18,.66,i,.5,.05));for(let M of[-2.55,2.55])for(let E of[.9,2.5]){let I=new xt(new ae(.14,.8,.16),e);I.position.set(M,2.78,E),t.add(I)}for(let M of[-.85,.85]){let E=new xt(new ae(.1,.8,.1),e);E.position.set(M,2.78,-1.2),t.add(E)}t.add($e(2.85,-1.45,5.1,3.16,3.42,.75,e,.4,.09));for(let M of[-2.4,2.4])t.add(Vt(C(M,1.86,4.9),C(M,3.2,4.9),.05,r));t.add($e(1.9,-.6,.35,3.42,3.72,.25,Ut(Uc,{roughness:.9})));let y=$e(2.1,2.7,3.9,3.42,3.86,.25,Ut(Uc,{roughness:.9}));t.add(y);let b=$e(.55,.95,1.35,3.42,4.28,.12,e);b.position.x=1.15,t.add(b);let w=new Wt,S=jn([...Array(17)].map((M,E)=>C(Math.cos(E/16*6.2832)*.36,Math.sin(E/16*6.2832)*.36,0)),.022,o,32,6);w.add(S);for(let M=0;M<3;M++){let E=M*2.0944;w.add(Vt(C(0,0,0),C(Math.cos(E)*.36,Math.sin(E)*.36,0),.014,r))}w.position.set(1.15,4.12,1.45),t.add(w);for(let M of[-2,2])for(let E of[.2,3.9])t.add(Vt(C(M,3.4,E),C(M*.94,5.35,E),.032,r));t.add($e(2.2,-.1,4.2,5.32,5.42,.5,(()=>{let M=Ut(pf,{roughness:.9});return M.userData.canvas=1,M})(),0,.03)),t.add(Vt(C(0,3.4,-1),C(0,17.2,-1),.11,Ut("#E3E8EA",{roughness:.35,metalness:.1}),10)),t.add(Vt(C(0,6.05,-.95),C(0,5.95,4.9),.09,e,8));let A=jn([C(0,6.28,-.85),C(0,6.32,1.5),C(0,6.2,4.8)],.2,Ut(pf,{roughness:.95}),12,8);t.add(A),t.add(Vt(C(0,1.95,-5),C(0,15.6,-1.05),.05,Ut("#F3EFE2",{roughness:.9})));let R=Vt(C(-2.6,1.72,-5.05),C(2.6,1.72,-5.05),.085,e,10);t.add(R);for(let M of[-2.75,2.75])t.add(Vt(C(M,1.9,-.2),C(0,14.8,-1),.012,r,4));t.add(Vt(C(0,15.5,-1),C(0,17.1,-1),.012,r,4));{let M=(I,z,P,O,L,k,Y,$=0)=>{let nt=new xt(new ae(I,z,P),O);return nt.position.set(L,k,Y),nt.rotation.y=$,t.add(nt),nt},E=(I,z,P,O,L,k,Y,$=14)=>{let nt=new xt(new ge(I,z,P,$),O);return nt.position.set(L,k,Y),t.add(nt),nt};M(3.5,1.28,.05,i,0,2.52,4.02);for(let I of[-1.78,0,1.78])M(.07,1.34,.09,e,I,2.52,4.04);M(3.62,.07,.09,e,0,3.16,4.04),M(5.1,.03,1,a,0,1.875,4.62),t.add($e(1.95,4.72,5.18,1.88,2.2,.16,f)),t.add($e(1.95,5.1,5.24,2.12,2.52,.05,f,0,.03));for(let I of[-1,1]){for(let z=0;z<3;z++)M(1.26,.014,.34,a,I*2.62,.45+z*.42,6.64-z*.36);M(1.24,.014,.9,a,I*2.62,.503,6.34),t.add(jn([C(I*3.28,.62,6.62),C(I*3.3,1.32,6.45),C(I*3.3,1.95,5.75),C(I*3.28,2.3,5.2)],.016,r,18,6)),t.add(jn([C(I*2.56,3.46,-.9),C(I*2.6,3.56,-.6),C(I*2.6,3.56,3.6),C(I*2.56,3.46,3.9)],.014,r,16,5)),t.add(jn([C(I*3.1,1.95,-4.9),C(I*2.9,1.955,-2.4),C(I*2.88,1.9,1.2),C(I*2.95,1.86,4.9)],.009,u,20,4));for(let z of[-3.4,1.6])M(.5,.03,.5,l,I*2.62,1.94-.18*(z+6.1)/12.2,z),M(.42,.036,.42,i,I*2.62,1.943-.18*(z+6.1)/12.2,z);for(let z of[.66,1.68])I<0&&c(z,4.27,1.12,.062)}for(let I of[-.35,.1])c(I,3.43,.62,.085);M(3.9,.012,1.62,a,0,3.426,1.78),M(4.02,.01,1.74,l,0,3.423,1.78),M(.34,.09,.22,o,.45,3.47,.62);{let I=new Wt,z=(P,O,L,k,Y,$,nt,rt={})=>{let ft=new xt(new ae(P,O,L),Ut(k,{roughness:.12,...rt}));ft.position.set(Y,$,nt),I.add(ft)};z(.66,.34,.05,"#1B262B",0,0,0,{roughness:.5}),z(.4,.28,.004,"#2F8FB0",-.11,0,.027),z(.13,.28,.004,"#E8DDB0",-.245,0,.0285),z(.07,.1,.004,"#E8DDB0",.02,.07,.0285),z(.012,.22,.004,"#D8402F",-.06,-.01,.03);for(let P of[-1,1])z(.13,.12,.004,"#16323C",.21,P*.075,.027);for(let P of[-1,1])z(.07,.012,.004,"#BFE9F2",.21,P*.075,.03);I.position.set(1.15,4.38,1.2),I.rotation.x=-.5,t.add(I)}E(.05,.05,.03,e,1.5,4.3,1.28);for(let[I,z,P,O]of[[3.725,-.55,.3,1.84],[3.865,2.75,3.85,2.04],[2.165,-2.7,-1.55,1.7]])for(let L=-2;L<=2;L++)M(.012,.012,P-z,d,L*O/2.6,I,(z+P)/2);M(.9,.012,.62,l,.95,1.936,-3.95);for(let I of[.75,1.15])M(.05,.02,.12,r,I,1.945,-3.7);for(let I of[8.6,12.4])t.add(Vt(C(-1.05,I+.1,-.7),C(0,I,-1),.03,Ut("#E3E8EA",{roughness:.35}),6),Vt(C(1.05,I+.1,-.7),C(0,I,-1),.03,Ut("#E3E8EA",{roughness:.35}),6));for(let I of[-.05,.05])t.add(Vt(C(I,3.5,-1.12),C(I,15,-1.12),.009,u,4));for(let I=0;I<5;I++)t.add(Vt(C(0,5.95+I%2*0,.2+I*1),C(0,6.5,.2+I*1),.012,u,4));for(let I of[.9,2,3.1])t.add(Vt(C(-2.14,5.31,I),C(2.14,5.31,I),.018,r,5))}return t.traverse(M=>{M.isMesh&&(M.castShadow=!0,M.receiveShadow=!0)}),t.userData.roller=C(0,1.98,-5.12),t}var kn=.215,Le=5,Fc=1.95,us=(s,t)=>-Le+Math.sin(s*.31+1)*.1+Math.sin(t*.23+s*.12)*.12+Math.max(0,Math.hypot(s+4,t-10)-26)*.05,zh={col:"{vec4 r=texture2D(tR,vO.xz*2.6+vO.y*1.7);diffuseColor.rgb*=.70+.42*r.a+.18*r.b;}",rough:"{vec4 r=texture2D(tR,vO.zx*3.1+vO.y*2.3);roughnessFactor=clamp(roughnessFactor+(r.a-.5)*.42,.08,1.);}",nor:"{vec2 r=texture2D(tR,vO.xz*3.7+vO.y*2.9).xy*2.-1.;normal=normalize(normal+vec3(r*.10,0.));}",key:"steel"};function Bh(s){let t=new Wt,e=s.solid(Ut("#CFCBC0",{roughness:.42,metalness:.72}),zh),n=e,i=new ci;i.moveTo(-.44,-.05),i.quadraticCurveTo(-.3,.4,.16,.42),i.quadraticCurveTo(.62,.42,.98,.23),i.lineTo(1.03,.08),i.quadraticCurveTo(.62,.25,.18,.25),i.quadraticCurveTo(-.12,.22,-.22,-.08),i.closePath();let r=new hr(i,{depth:.045,bevelEnabled:!0,bevelThickness:.016,bevelSize:.016,bevelSegments:4,curveSegments:22});r.translate(0,0,-.022),r.rotateY(-Math.PI/2);let o=new xt(r,e);t.add(o);let a=[0,-.4,.72],c=[0,.02,-.5],l=[0,-.22,-.28];for(let d of[-1,1]){let u=[d*.4,.1,-.62],g=[d*.33,0,-.02],v=[d*.01,-.03,-.004],m=b=>[b[0]+v[0],b[1]+v[1],b[2]+v[2]],p=[],_=(...b)=>{for(let w of b)p.push(...w)},x=[[a,g,l],[l,g,u],[l,u,c]];for(let[b,w,S]of x)_(b,w,S),_(m(b),m(S),m(w));for(let[b,w]of[[a,g],[g,u],[u,c]])_(b,m(b),w),_(w,m(b),m(w));let y=new xt(Ue(p,null),s.solid(Ut("#CFCBC0",{roughness:.42,metalness:.72,side:ie,flatShading:!0}),{...zh,key:"plate"}));t.add(y),t.add(Vt(C(...a),C(...g),.02,e,10),Vt(C(...g),C(...u),.02,e,10),Vt(C(...u),C(...c),.018,e,10));for(let b of[g,u,a]){let w=new xt(new le(.021,10,8),e);w.position.set(...b),t.add(w)}for(let b=0;b<9;b++){let w=new xt(new le(.017,6,5),e);w.position.set(d*.035,X(0,-.13,b/8),X(-.44,-.2,b/8)),t.add(w)}}t.add(Vt(C(...a),C(...l),.03,e,6),Vt(C(...l),C(...c),.03,e,6));let h=new xt(new He(.085,.021,12,28),e);h.position.set(0,.155,1.03),h.rotation.y=Math.PI/2,t.add(h);let f=Vt(C(-.075,.155,.965),C(.075,.155,.965),.021,e,10);t.add(f);for(let d of[-1,1]){let u=new xt(new ge(.034,.034,.022,6),e);u.rotation.z=Math.PI/2,u.position.set(d*.078,.155,.965),t.add(u)}return t.scale.setScalar(1.12),t.traverse(d=>{d.isMesh&&(d.castShadow=!0,d.receiveShadow=!0)}),t.userData.eye=C(0,.155,1.08),t}function Cx(s){let t=s.attributes.position,e=new Map,n=[],i=[];for(let r=0;r<t.count;r++){let o=[t.getX(r),t.getY(r),t.getZ(r)],a=o.map(l=>l.toFixed(4)).join(),c=e.get(a);c==null&&(c=n.length/3,n.push(...o),e.set(a,c)),i.push(c)}return Ue(n,i)}function kh(s,t={value:0}){return s.solid(Ut("#D9C391",{roughness:1}),{u:{gr:t},fh:`uniform float gr;
`,key:"sand",env:.9,col:`vec2 q=vW.xz;float dd=length(vViewPosition);vec4 s1=texture2D(tS,q*.36),s2=texture2D(tS,mat2(.8,.6,-.6,.8)*q*1.45+.31),s3=texture2D(tR,q*.055);float nf=1./(1.+dd*.16);
{float h=s1.b;diffuseColor.rgb*=mix(.93,.60+.62*h,.35+.65*nf);diffuseColor.rgb*=mix(1.,.52+.96*s2.a,nf*1.0);diffuseColor.rgb*=.80+.42*s3.a;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.80,.86,.92),smoothstep(.55,.25,h)*.5);
float d=length((q-vec2(0.,2.4))*vec2(1.,.62));float gm=gr*smoothstep(4.8,3.0,d+(s3.b-.5)*2.6);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.060,.028),gm*.86);}`,nor:"{vec3 w=inverseTransformDirection(normal,viewMatrix);w.xz+=(s1.xy*2.-1.)*(.35+.75*nf)*.95+(mat2(.8,-.6,.6,.8)*(s2.xy*2.-1.))*.55*nf;normal=normalize((viewMatrix*vec4(normalize(w),0.)).xyz);}"})}function Vh(s,t){let e=[];for(let r=0;r<28;r++){let o=r/28*6.2832,a=Math.cos(o),c=Math.sin(o);e.push(C(a*.06,c*.06+Math.sign(c)*.048*Math.min(1,Math.abs(c)*4),0))}let n=new Fs(new as(e,!0),t===2?11:t?16:28,.0195,t===2?5:t?6:9,!0),i=s.solid(Ut("#fff",{roughness:.38,metalness:.75}),zh);return{g:n,m:i}}function ds(s,t){let e=0;for(;e<s.length-1&&t>s[e+1][0];)e++;let n=s[e],i=s[Math.min(s.length-1,e+1)],r=e===s.length-1?1:Yt((t-n[0])/(i[0]-n[0]));return(a,c)=>{let l=s[Math.max(0,e-1)][a][c],h=n[a][c],f=i[a][c],d=s[Math.min(s.length-1,e+2)][a][c],u=s[Math.max(0,e-1)][0],g=n[0],v=i[0],m=s[Math.min(s.length-1,e+2)][0],p=v-g||1,_=v>u?(f-l)/(v-u)*p:0,x=m>g?(d-h)/(m-g)*p:0,y=r,b=y*y,w=b*y;return e===s.length-1?h:(2*w-3*b+1)*h+(w-2*b+y)*_+(-2*w+3*b)*f+(w-b)*x}}function sa(s,t,e){if(s>=t+e-.001)return _=>{let x=s-e;return _<x?[t*Math.min(1,_/Math.max(.01,x)),0]:[t,_-x]};let n=Math.hypot(t,e);if(s<=n*1.0015)return _=>[t*_/s,e*_/s];let i=_=>{let x=_*Math.acosh(1+e/_),y=Math.sqrt(e*e+2*_*e);return t-x+y-s},r=.001,o=1e5;for(let _=0;_<70;_++){let x=Math.sqrt(r*o);i(x)>0?r=x:o=x}let a=r,c=a*Math.acosh(1+e/a),l=t-c;if(l>=0)return _=>{if(_<=l)return[_,0];let x=_-l;return[l+a*Math.asinh(x/a),Math.sqrt(a*a+x*x)-a]};let h=Math.sqrt(s*s-e*e),f=1e-4,d=60,u=_=>Math.sinh(_)/_;for(let _=0;_<60;_++){let x=(f+d)/2;u(x)<h/t?f=x:d=x}let g=t/(2*f),v=t/2-g*Math.atanh(e/s),m=g*Math.cosh(-v/g),p=g*Math.sinh(-v/g);return _=>{let x=v+g*Math.asinh((_+p)/g);return[x,g*Math.cosh((x-v)/g)-m]}}var mf={long:{L:24,n:"שרשרת ארוכה"},short:{L:10,n:"שרשרת קצרה"},grass:{L:24,n:"על עשב"}},Je=1.5,Oe=4.1,pr=5.3,Ne=9.6,Ci=12.6,Os=17,Rx=Os,Px=[.6,3,4.9,8.4,11.2,16.6],Ix={hit:Oe,in:Je+.62,go:Je+1,pull:Ne,lay:[pr,Ne]},Oh={long:[[0,"״עוגן למטה!״"],[Je+.4,"יורדים איתו אל החול."],[Oe,"העוגן נוגע בקרקעית ונשכב על הצד."],[pr,"הסירה נוסעת לאט אחורה, והשרשרת נפרסת על החול."],[Ne,"הסירה מושכת, והחוד ננעץ."],[Ci+.6,"העוגן מחזיק. השרשרת שוכבת על הקרקעית ומושכת אותו הצידה, לא למעלה.","ok"]],short:[[0,"״עוגן למטה!״"],[Je+.4,"יורדים איתו אל החול."],[Oe,"העוגן נוגע בקרקעית ונשכב על הצד."],[pr,"הסירה נוסעת אחורה, אבל יצאה רק מעט שרשרת."],[Ne,"כל השרשרת התרוממה מהקרקעית, והיא מושכת את העוגן למעלה."],[Ci+.6,"העוגן נגרר, והסירה זזה איתו. צריך לשחרר עוד שרשרת.","no"]],grass:[[0,"״עוגן למטה!״"],[Je+.4,"יורדים איתו. הכתם הכהה הוא עשב."],[Oe,"העוגן נוחת על העשב."],[pr,"השרשרת ארוכה ונפרסת יפה."],[Ne,"הסירה מושכת, אבל החוד לא מגיע אל החול."],[Ci+.6,"העוגן מחליק על העשב. מרימים אותו ומחפשים כתם בהיר של חול.","no"]]},Bs=class{constructor(t,e={}){let n=this.S=new ho(t,e),i=Bn(7);this.kind=e.kind||"long",this.ev=e.ev||0,this.yaw=this.pit=0,this.gr={value:0},this.zoom=1,n.cam.fov=e.fov||50;{let h=new On(130,130,110,110);h.rotateX(-Math.PI/2);let f=h.attributes.position;for(let g=0;g<f.count;g++){let v=f.getX(g),m=f.getZ(g);v=Math.sign(v)*Math.pow(Math.abs(v)/65,1.7)*65,m=Math.sign(m)*Math.pow(Math.abs(m)/65,1.7)*65+8,f.setXYZ(g,v,us(v,m),m)}h.computeVertexNormals();let d=kh(n,this.gr),u=this.sand=new xt(h,d);u.receiveShadow=!0,n.scene.add(u)}{let l=this.furN=90,h=[-.8,-.62,-.44,-.27,-.12,0,.12,.27,.44,.62,.8],f=[-.03,.06,.13,.07,.018,.012,.018,.07,.13,.06,-.03],d=[1,1.02,1.02,.84,.62,.54,.62,.84,1.02,1.02,1],u=h.length,g=[],v=[],m=[];for(let _=0;_<=l;_++)for(let x=0;x<u;x++){let y=_/l*7,b=Math.min(1,_/5),w=h[x]*(1+.1*Math.sin(y*2.3+x*.4));g.push(w,f[x]*(f[x]>0?b*(1+.3*Math.sin(y*3.1+(x<5?0:2)))-(1-b)*.03:1)+us(w,y-.2)-us(0,0)+.012,y);let S=X(1,d[x],b);if(m.push(S,S,S),_&&x){let A=_*u+x;v.push(A,A-u-1,A-1,A,A-u,A-u-1)}}let p=this.sand.material.clone();p.onBeforeCompile=this.sand.material.onBeforeCompile,p.customProgramCacheKey=()=>"hdfur",p.vertexColors=!0,p.side=ie,this.fur=new xt(Ue(g,v,m),p),this.fur.receiveShadow=!0,this.fur.frustumCulled=!1,n.scene.add(this.fur);{let _=[],x=[];for(let w=0;w<=12;w++)for(let S=0;S<=30;S++){let A=S/30*6.2832,R=w/12*1.25,M=Math.cos(A)*R,E=Math.sin(A)*R,I=1+.16*Math.sin(M*7+1)+.14*Math.cos(E*8);if(_.push(M,.27*Math.exp(-Math.pow(R/.56,2))*I-.035*B(.8,1.25,R),E*.85),S&&w){let z=w*31+S;x.push(z,z-30-2,z-30-1,z,z-1,z-30-2)}}this.heap=new xt(Ue(_,x),this.sand.material),this.heap.receiveShadow=!0,n.scene.add(this.heap)}}let r=n.solid(Ut("#6E6A5C",{roughness:.95}),{key:"rock",col:"vec3 aw=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));vec4 r1=texture2D(tR,vW.xz*.42)*aw.y+texture2D(tR,vW.xy*.42)*aw.z+texture2D(tR,vW.zy*.42)*aw.x,r2=texture2D(tR,vW.xz*1.7)*aw.y+texture2D(tR,vW.xy*1.7)*aw.z+texture2D(tR,vW.zy*1.7)*aw.x;{diffuseColor.rgb*=.42+.95*r1.b*(.6+.8*r2.b);float mo=smoothstep(.35,.85,inverseTransformDirection(normalize(vNormal),viewMatrix).y+r1.a*.7-.35);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.115,.035)*(.6+.9*r2.a),mo*.75);}",nor:"{vec3 w=inverseTransformDirection(normal,viewMatrix);w+=vec3(r1.x*2.-1.,0.,r1.y*2.-1.)*.9+vec3(r2.x*2.-1.,0.,r2.y*2.-1.)*.55;normal=normalize((viewMatrix*vec4(normalize(w),0.)).xyz);}"});for(let[l,h,f]of[[-6.4,-3,1.3],[-7.5,-1.4,.7],[-5.6,-1.7,.35],[7.8,9,1.7],[9.2,7.6,.8],[-9,14,2.1],[-7.2,16.2,.7],[-5.4,20,1],[6.2,-7,.9],[5.2,24,1.4],[4.6,5.2,.22],[-3.6,7.4,.26]]){let d=new Ai(f,f>.6?7:4),u=d.attributes.position,g=(m,p,_)=>Math.sin(m*1.9+f*3)*Math.cos(p*2.3-f)*Math.sin(_*1.7+f*5);for(let m=0;m<u.count;m++){let p=u.getX(m)/f,_=u.getY(m)/f,x=u.getZ(m)/f,y=.86+.24*g(p,_,x)+.13*g(p*2.3+1,_*2.1,x*2.4)+.06*g(p*5,_*5.3+2,x*4.7);u.setXYZ(m,p*y*f*1.12,_*y*f*.66,x*y*f)}let v=new xt(Cx(d),r);v.position.set(l,us(l,h)+f*.1,h),v.castShadow=v.receiveShadow=!0,n.scene.add(v)}let o=(l,h,f,d,u)=>{let g=new On(.052,1,2,7);g.translate(0,.5,0);let v=g.attributes.position;for(let S=0;S<v.count;S++){let A=v.getY(S),R=v.getX(S)*(1-Math.pow(A,3)*.82);v.setXYZ(S,R,A,Math.abs(R)*.35+A*A*.16)}g.computeVertexNormals();let m=n.solid(Ut("#fff",{roughness:.62,side:ie}),{key:"blade",env:.8,u:{uTv:this.sway,aP:this.aP},vh:`uniform vec4 aP;uniform float uTv;
`,vb:"vec3 transformed=position;{vec3 o=instanceMatrix[3].xyz;float k=position.y*position.y;vec3 sw=vec3(sin(uTv+o.x*.9+o.z*.7)*.22+sin(uTv*2.1+o.z*2.+position.y*2.)*.05+.10,0.,cos(uTv*.8+o.z*1.1)*.16)*k;vec2 d=o.xz-aP.xz;d.y*=.8;float l=length(d);float pr=smoothstep(1.05,.25,l)*aP.w;transformed.y*=1.-pr*.72;sw.xz+=normalize(d+.001)*pr*.55*k;transformed+=sw;}",col:"diffuseColor.rgb*=mix(.30,1.25,smoothstep(0.,.9,vO.y))*(.8+.4*texture2D(tR,vec2(vO.x*9.,vO.y*1.3+vW.x)).a);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.27,.13),smoothstep(.72,1.,vO.y)*.35);",nor:"normal=normalize(normal+(viewMatrix*vec4(0.,.55,0.,0.)).xyz);",more:S=>{S.fragmentShader=S.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*vec3(.10,.24,.18)*(.3+vO.y)*uWet;`)}}),p=new Ge(g,m,l),_=new zt,x=new oe,y=new qt,b=new qt(d),w=new qt(u);for(let S=0;S<l;S++){let[A,R]=h(S),M=f*(.6+i()*.7);x.setFromEuler(new Ve((i()-.5)*.3,i()*6.28,(i()-.5)*.3)),_.compose(C(A,us(A,R)-.03,R),x,C(.8+i()*.6,M,1)),p.setMatrixAt(S,_),p.setColorAt(S,y.copy(b).lerp(w,i()))}return p.frustumCulled=!1,p.receiveShadow=!0,n.scene.add(p),p};this.sway={value:0},this.aP={value:new class{constructor(){this.x=0,this.y=0,this.z=0,this.w=0}set(l,h,f,d){return this.x=l,this.y=h,this.z=f,this.w=d,this}}},this.aP.value.isVector4=!0;let a=[[-5,6,1.5],[6.6,2.8,1.3],[8.4,15,2.6],[-7.8,-6,2],[-4.4,15,1.2]];o(e.low?260:620,l=>{let[h,f,d]=a[l%a.length],u=i()*6.28,g=Math.sqrt(i())*d;return[h+Math.cos(u)*g,f+Math.sin(u)*g]},.75,"#33501F","#76833A"),this.meadow=o(e.low?1100:2600,()=>{for(;;){let l=(i()*2-1)*4.1,h=2.4+(i()*2-1)*6.6;if(Math.hypot(l,(h-2.4)*.62)<4.1)return[l,h]}},.62,"#24421B","#67783A");{let l=[],h=[],f=[],g=x=>x<.8?Math.pow(Math.sin(Math.PI*Math.pow(x/.8,.62)),.75)*.06+.004:X(.012,.004,(x-.8)/.2);for(let x=0;x<=16;x++){let y=x/16,b=.19-y*.36,w=g(y)*(y>.8?1:1.25),S=g(y)*(y>.8?.25:.46);for(let A=0;A<=10;A++){let R=A/10*6.2832,M=Math.cos(R),E=Math.sin(R);l.push(b,M*w*(M<0?1.05:1),E*S);let I=M*.5+.5,z=Math.sin(y*34)>.55&&y>.2&&y<.74?.62:1;if(h.push(X(.95,.34,I*I)*z,X(.97,.42,I*I)*z,X(.95,.46,I*I)*z),x&&A){let P=x*11+A;f.push(P,P-10-2,P-1,P,P-10-1,P-10-2)}}}let v=(...x)=>{let y=l.length/3;for(let[b,w]of x)l.push(b,w,0),h.push(.3,.36,.38);for(let b=1;b<x.length-1;b++)f.push(y,y+b,y+b+1)};v([-.15,0],[-.255,.085],[-.222,0]),v([-.15,0],[-.222,0],[-.255,-.085]),v([.075,.062],[.01,.094],[-.085,.062],[-.09,.04],[.04,.05]),v([-.02,-.062],[-.075,-.085],[-.1,-.035]);let m=Ue(l,f,h);this.fishN=e.low?16:34;let p=n.solid(Ut("#fff",{roughness:.26,metalness:.45,side:ie,vertexColors:!0}),{key:"fish",u:{uTv:this.sway},vh:`uniform float uTv;
`,vb:"vec3 transformed=position;{float b=.19-position.x;transformed.z+=sin(uTv*8.+instanceMatrix[3].x*3.+instanceMatrix[3].z*2.-b*13.)*b*b*.42;}"});this.fish=new Ge(m,p,this.fishN);let _=new qt;for(let x=0;x<this.fishN;x++)this.fish.setColorAt(x,_.set(x%5?"#C9D6DA":"#D9B25A"));this.fish.frustumCulled=!1,n.scene.add(this.fish),this.fq=[...Array(this.fishN)].map(()=>[i()*2-1,i()*2-1,i()*2-1,.7+i()*.7])}let c=(l,h,f,d)=>{let u=new Me,g=new Float32Array(l*3);u.setAttribute("position",new jt(g,3)),u.setAttribute("a",new jt(new Float32Array(l*2),2));let v=new hn({transparent:!0,depthWrite:!1,blending:bh,blendSrc:Ho,blendDst:Wo,blendSrcAlpha:wh,blendDstAlpha:Sh,uniforms:{c:{value:new qt(h)},s:{value:f},px:{value:600},tR:n.shared.tR},vertexShader:"attribute vec2 a;uniform float s,px;varying float o,r0;void main(){vec4 p=modelViewMatrix*vec4(position,1.);o=a.x*smoothstep(.15,.6,-p.z);r0=position.x*7.+position.z*5.+a.y;gl_PointSize=s*a.y*px/max(.3,-p.z);gl_Position=projectionMatrix*p;}",fragmentShader:`uniform vec3 c;uniform sampler2D tR;varying float o,r0;void main(){vec2 u=gl_PointCoord*2.-1.;float r=dot(u,u);if(r>1.)discard;${d==="b"?"float e=smoothstep(.45,.96,r)*smoothstep(1.,.96,r)*1.0+smoothstep(.10,.0,length(u+vec2(.36,.38))-.05)*1.4+.10;vec3 q=c;":d==="m"?"float e=pow(1.-r,2.);vec3 q=c;":"float n=texture2D(tR,gl_PointCoord*.42+fract(r0)).b;float e=pow(1.-r,1.4)*smoothstep(.12,.75,n+.30*(1.-r));vec3 q=c*(.62+.55*n-.25*u.y);"}gl_FragColor=vec4(q,e*o);}`}),m=new vc(u,v);return m.frustumCulled=!1,m.renderOrder=7,n.scene.add(m),m.userData.q=[...Array(l)].map(()=>[i(),i(),i(),i()]),m};this.dust=c(e.low?80:190,"#9C8F68",1.15,"s"),this.bub=c(e.low?40:90,"#D8F6F4",.085,"b"),this.snow=c(e.low?90:220,"#BFE6DF",.016,"m"),this.a=Bh(n),n.scene.add(this.a);{let{g:l,m:h}=Vh(n,e.low);this.maxL=Math.ceil(24.5/kn),this.ch=new Ge(l,h,this.maxL);let f=new qt;for(let d=0;d<this.maxL;d++){let u=d*kn;this.ch.setColorAt(d,f.set(Math.abs(u-10)<.55||Math.abs(u-20)<.55?"#E0560E":"#BDC1C0"))}this.ch.castShadow=!0,this.ch.receiveShadow=!0,this.ch.frustumCulled=!1,n.scene.add(this.ch)}this.b=Nc();{let l=new Map;this.b.traverse(h=>{h.isMesh&&(l.has(h.material)||l.set(h.material,n.solid(h.material,{key:"boat",col:"diffuseColor.rgb*=.96+.06*texture2D(tR,vO.xz*.3+vO.y*.3).a;",ca:.6})))})}n.scene.add(this.b),n.mirror=l=>{this.sand.visible=this.fish.visible=!l;for(let h of this.under)h.visible=!l;l||(this.meadow.visible=this.kind==="grass")},this.under=n.scene.children.filter(l=>l!==this.b&&l!==this.a&&l!==this.ch&&l!==n.sky&&!l.isLight&&l!==n.sun.target),this.set(this.kind)}set(t){this.kind=t;{let e=this.ev||0;this.S.hour(e,e>.5?[.62,.42,-.62]:[.46,.8,-.38])}this.meadow.visible=t==="grass",this.gr.value=t==="grass"?1:0,this.L=mf[t].L}size(t,e,n=1){this.S.size(t,e,n);let i=e*(this.dpr=arguments[2]||1)/(2*Math.tan(this.S.cam.fov*Math.PI/360));for(let r of[this.dust,this.bub,this.snow])r.material.uniforms.px.value=i}say(t){let e=Oh[this.kind][0];for(let n of Oh[this.kind])t>=n[0]&&(e=n);return e}pose(t){let e=this.kind,n=Fc+Le,i=this.L,r=Math.sin(this.S.time.value*1.1)*.05,o=Yt((t-Je)/(Oe-Je)),a=Fc-.55,c=us(0,0)+.44,l=t<Je?a+Math.max(0,0):o<1?X(a,c,o<.12?o*o/.12*.9:X(.108,1,(o-.12)/.88)):c,h=Math.sqrt(i*i-Math.pow(n-(e==="long"?.3:.62),2)),f=i-n,d=B(pr,Ne,t),u=B(Ne-.3,Ci-.4,t),g=f*d;g=X(g,h*(e==="short"?.9985:.992)+1.1*(e==="long"?0:1),u);let v=0,m=0,p=1.15,_=0,x=0,y=B(Ne-.6,Ne+.7,t);if(e==="long")v=.85*u,m=B(Ne+.3,Ci,t),p=X(1.15,0,y),_=.3*m;else{let b=Yt((t-Ne)/(Os-Ne));v=(e==="short"?5.4:4.6)*b*b*(3-2*b)*1+(t>Os?(t-Os)*.22*Math.exp(-(t-Os)*.25):0),p=X(1.15,.38+.22*Math.sin(v*3.1),y),x=y*(e==="short"?-.02+.09*Math.abs(Math.sin(v*2.7)):.1+.05*Math.sin(v*4)),_=e==="short"?-.3*y:-.05*y}return{T:t,f:o,y:l,X:g+v,dz:v,dig:m,roll:p*B(Oe-.25,Oe+.5,t),pitch:_,lift:x,bob:r,L:t<Oe?Math.max(0,Fc-l):Math.min(i,n+g+(t<Ne?0:9)),tight:u,drag:e!=="long"?Yt((t-Ne)/1)*(t>Os?Math.exp(-(t-Os)*.4):1):m>0&&m<1?.6:0}}at(t,e=t){let n=this.S,i=this.p=(n.time.value=e,this.sway.value=e*1.1,this.pose(t)),r=this.a,o=this.kind,a=t<Oe?B(Je+.5,Oe,t):1;r.position.set(0,i.y-i.dig*.4+i.lift+(t>Oe?-.17*B(Oe,Oe+.35,t)+.17*B(Ne-.6,Ne+.7,t):0),i.dz);let c=t<Oe?X(0,-1.25,B(Je-.1,Je+.5,t)):X(-1.25,0,B(Oe-.05,Oe+.6,t));r.rotation.set(c+i.pitch,Math.sin(t*1.3)*.25*(t>Je&&t<Oe?1:0),i.roll,"YXZ"),r.updateMatrixWorld(),this.aP.value.set(r.position.x,0,i.dz,B(-Le+1.6,-Le+.5,r.position.y));let l=this.a.userData.eye.clone().applyMatrix4(r.matrixWorld),h=C(0,Fc+i.bob,i.X);this.b.position.set(0,i.bob-.03,i.X+5.12),this.b.rotation.set(Math.sin(e*1.1+.6)*.006-i.tight*.006,0,Math.sin(e*.83)*.01);{let u=new zt,g=new oe,v=C(0,1,0),m=C(0,0,0),p;if(i.Lr=h.distanceTo(l),t<Oe)p=y=>{let b=y/Math.max(.01,h.distanceTo(l));return C(X(l.x,h.x,b),X(l.y,h.y,b),X(l.z,h.z,b))};else{let y=X(Math.min(l.y,-Le+.6),l.y,o==="short"?i.tight:0),b=h.y-y,w=Math.max(.02,h.z-l.z),S=sa(i.Lr=X(b+w,Math.max(i.L,Math.hypot(b,w)),B(Ne-.3,Ne+.4,t)),w,b);p=A=>{let[R,M]=S(A),E=l.z+R,I=Math.sin(A*.62)*.55*(1-i.tight)*B(0,3,A)*Yt(1-M/1.5),z=us(I,E)+.035,P=B(1.6,0,A),O=o==="short"?1-i.tight:1,L=B(1.2,0,M)*O;return C(I+l.x*P,Math.max(z,X(M<.02&&O>.5?z:z*L+(y+M)*(1-L),l.y,P)),E)}}let _=[],x=Math.min(this.maxL,Math.max(0,Math.floor(i.Lr/kn)));for(let y=0;y<=x;y++)_.push(p(y*kn));for(let y=0;y<this.maxL;y++){if(y<x){let b=_[y],w=_[y+1];m.copy(w).sub(b).normalize(),g.setFromUnitVectors(v,m),g.multiply(new oe().setFromAxisAngle(v,y%2*1.5708)),u.compose(b.clone().add(w).multiplyScalar(.5),g,C(1,1,1))}else u.makeScale(0,0,0);this.ch.setMatrixAt(y,u)}this.ch.instanceMatrix.needsUpdate=!0}let f=o==="grass"?0:i.dz,d=us(0,0);this.fur.visible=f>.1,this.fur.position.set(0,d+.005,-.2),this.fur.geometry.setDrawRange(0,Math.floor(Yt((f+.35)/7)*this.furN)*60),this.heap.visible=i.dig>.05,this.heap.position.set(0,d-.06,i.dz+.32),this.heap.scale.set(1,Math.max(.01,i.dig*1.15),1);{let u=this.dust,g=u.geometry.attributes.position,v=u.geometry.attributes.a,m=g.count;for(let p=0;p<m;p++){let[_,x,y,b]=u.userData.q[p],w,S,A=0,R=1;if(p<m*.4)w=Oe+.02+_*.12,S=0;else{if(w=Ne+.2+p*.37%1*2.2,o!=="long"||t<Ci)for(;w+2.2<t;)w+=2.2;S=this.pose(w).dz+.2,(w>t||(o==="long"?w>Ci-.3:w>Os+1.5))&&(w=1e9)}let M=t-w;if(M>0&&M<2.4){let E=x*6.283,I=(.25+y*.95)*(1-Math.exp(-M*2.2));g.setXYZ(p,Math.cos(E)*I,d+.08+b*.55*(1-Math.exp(-M*1.7)),S+Math.sin(E)*I*.8+M*.05),A=(o==="grass"?.22:.5)*Math.min(1,M*7)*Math.pow(1-M/2.4,1.6),R=.35+M*.42}v.setXY(p,A,R)}g.needsUpdate=v.needsUpdate=!0}{let u=this.bub,g=u.geometry.attributes.position,v=u.geometry.attributes.a,m=g.count;for(let p=0;p<m;p++){let[_,x,y,b]=u.userData.q[p],w=Je+.42+_*_*1.5,S=t-w,A=0;if(S>0){let R=this.pose(w).y+S*(.8+y*.9);if(R<-.05){A=.8*Math.min(1,S*6);let M=.12+.1*S;g.setXYZ(p,Math.sin(x*20+S*4)*M,R,Math.cos(b*20+S*3)*M)}}v.setXY(p,A,.5+b*1.1)}g.needsUpdate=v.needsUpdate=!0}{let u=this.snow,g=u.geometry.attributes.position,v=u.geometry.attributes.a,m=n.cam.position,p=7;for(let _=0;_<g.count;_++){let[x,y,b,w]=u.userData.q[_],S=(E,I)=>I+((E-I)%p+p*1.5)%p-p/2,A=S(x*p+e*.05+Math.sin(e*.3+w*6)*.1,m.x),R=S(y*p-e*.03,m.y),M=S(b*p+Math.cos(e*.2+w*9)*.12,m.z);g.setXYZ(_,A,R,M),v.setXY(_,R<-.15&&R>-Le?.1+.3*w:0,.5+w*1.4)}g.needsUpdate=v.needsUpdate=!0}{let u=new zt,g=new oe;this.fq.forEach(([v,m,p,_],x)=>{let y=x%2,b=e*(.32+.05*y)+(y?2.4:0),w=[Math.cos(b)*(y?6:4.6),-Le+1.9+y*.8,7.5+Math.sin(b)*(y?7:5)],S=Math.atan2(Math.cos(b)*(y?7:5),-Math.sin(b)*(y?6:4.6)),A=Math.sin(e*7+x*1.7)*.16;g.setFromEuler(new Ve(0,-S+A*.4,0)),u.compose(C(w[0]+v*1,w[1]+m*.5+Math.sin(e+x)*.06,w[2]+p*1.1),g,C(_,_,_)),this.fish.setMatrixAt(x,u)}),this.fish.instanceMatrix.needsUpdate=!0}this.look(t,i,l);{let u=n.cam.position.y<0,g=B(Ci+.4,Ci+2.6,t);u?n.light(C(0,X(-Le+.4,-Le*.5,g),X(Yt(this.eyeAt.z,-2,24),7,g)),X(4.6,15,g)):n.light(C(0,.5,i.X+3),9)}n.draw()}look(t,e,n){let i=[[0,[5.6,2.9,-5.4],[0,1.3,.6]],[Je,[4.4,1.35,-4.2],[0,.9,.2]],[Je+.62,[3.5,.28,-3.3],[0,-.2,0]],[Je+.95,[3.3,-.55,-3],[0,-1.2,0]],[Oe-.1,[2.6,-Le+1.65,-2.3],[0,-Le+.6,.15]],[pr+.1,[3,-Le+1.7,-2.2],[0,-Le+.5,.4]],[pr+1.9,[5.4,-Le+2.6,-1.2],[0,-Le+.7,3.4]],[Ne-.5,[4.4,-Le+1.8,-.9],[0,-Le+.6,1.1]],[Ne+.5,[3.9,-Le+1.5,-.9],[0,-Le+.45,.25]],[Ci+.2,[3.7,-Le+1.4,-1.3],[0,-Le+.4,.35]],[Ci+3,[2.2,-Le+2.3,-5.2],[-.75,-Le+1.6,5]]],r=ds(i,t),o=C(r(1,0),r(1,1),r(1,2)),a=C(r(2,0),r(2,1),r(2,2)),c=t>Ne?e.dz*.92:0;o.z+=c,a.z+=c,t<Oe&&(a.y=X(a.y,n.y-.3,B(Je+.2,Je+.9,t)*.6)),this.eyeAt=a;let l=o.sub(a),h=l.length()*this.zoom*(this.far||1),f=Math.atan2(l.x,l.z)+this.yaw,d=Yt(Math.asin(l.y/l.length())+this.pit,-.5,1.35),u=C(a.x+Math.sin(f)*Math.cos(d)*h,a.y+Math.sin(d)*h,a.z+Math.cos(f)*Math.cos(d)*h),g=this.S.cam;t>Je+.8?u.y=Yt(u.y,us(u.x,u.z)+.35,-.35):(this.yaw||this.pit)&&(u.y=Math.max(.5,u.y)),g.position.copy(u),g.lookAt(a)}end(){this.S.end()}};Bs.prototype.marks=function(){return Oh[this.kind]};Object.assign(Bs,{KIND:mf,END:Rx,STOPS:Px,AT:Ix,first:"long",title:"צוללים עם העוגן",wait:"יורדים למים"});var Lx=["#CF9A74","#BD8159","#DDAA86","#9E6A47"],Dx=["#2B1D14","#4A2F1C","#17130F","#6B4F33"],Ke=(s,t=18,e=4)=>{t=Math.max(8,Math.round(t*.68)),e=Math.min(e,3);let n=[];for(let a=0;a<s.length-1;a++){let c=[s[Math.max(0,a-1)],s[a],s[a+1],s[Math.min(s.length-1,a+2)]];for(let l=0;l<e;l++){let h=l/e,f=d=>{let[u,g,v,m]=c.map(p=>p[d]||0);return .5*(2*g+(v-u)*h+(2*u-5*g+4*v-m)*h*h+(3*g-u-3*v+m)*h*h*h)};n.push([f(0),Math.max(.002,f(1)),Math.max(.002,f(2)),f(3)])}}n.push([...s.at(-1),0].slice(0,4));let i=[],r=[];if(n.forEach((a,c)=>{for(let l=0;l<=t;l++){let h=l/t*6.2832;if(i.push(Math.cos(h)*a[1],a[0],Math.sin(h)*a[2]-(a[3]||0)),c&&l){let f=c*(t+1)+l;r.push(f,f-1,f-t-2,f,f-t-2,f-t-1)}}}),n.at(-1)[0]>n[0][0])for(let a=0;a<r.length;a+=3)[r[a+1],r[a+2]]=[r[a+2],r[a+1]];return Ue(i,r)},Ux=s=>s.wear||(s.wear=s.solid(new be({vertexColors:!0,roughness:.9,side:ie}),{key:"wear",bones:1,env:.92,vh:`attribute vec2 aM;varying vec2 vM;
`,vb:"vec3 transformed=position;vM=aM;",fh:`varying vec2 vM;
`,col:"{float n=texture2D(tR,vO.xy*mix(3.,2.3,vM.x)+vO.z).a;diffuseColor.rgb*=mix(.93+.12*n,.84+.26*n,vM.x);}",rough:"roughnessFactor=mix(.58,.92,vM.x);",nor:"if(vM.x>.5){vec2 a=texture2D(tR,vec2(vO.x*1.5+vO.z*1.2,vO.y*.62)).xy*2.-1.,b=texture2D(tR,vec2(vO.x+vO.z,vO.y*2.)*.55+.4).xy*2.-1.;normal=normalize(normal+vec3(a*.42+b*.30,0.));}"})),Nx=new zt().makeScale(0,0,0),Gh=new zt,uo=class{constructor(t,e={}){let n=this.g=new Wt,i=(e.i||0)%4,r=e.skin||Lx[i],o=e.hair||Dx[i],a=e.shirt||"#F2701D",c=e.pants||"#22405A",l={cloth:1},h={cloth:0},f=[],d=[],u=p=>{let _=f.indexOf(p);return _<0&&(_=f.push(p)-1),_},g=(p,_,x)=>{let y=u(x);for(let b of p.a)d.push({g:b.g,m:b.m,c:b.c,r:_.cloth,b:y})};this.up=new Wt,n.add(this.up);{let p=new Pe;p.add(Ke([[-.06,.186,.14,0],[-.01,.176,.13,0],[.1,.15,.109,0],[.26,.163,.113,.004],[.38,.182,.114,.006],[.45,.192,.098,0],[.5,.184,.086,-.006],[.538,.134,.074,-.008],[.566,.078,.064,-.006]],22),a),p.add(e.collar?Ke([[.548,.092,.07,-.008],[.566,.073,.064,-.005],[.586,.066,.062,.002]],18,2):Ke([[.558,.079,.066,-.006],[.57,.07,.061,-.005],[.567,.062,.056,-.004]],18,2),e.collar||a),g(p,l,this.up);let _=new Pe;_.add(Ke([[.53,.066,.06,-.004],[.585,.055,.056,-.002],[.655,.054,.056,.004]],14,2),r),g(_,h,this.up)}{let p=new Pe;p.add(Ke([[.05,.138,.1,0],[0,.155,.114,0],[-.06,.156,.114,0],[-.115,.1,.085,0]],20),c),this.hip=new Wt,n.add(this.hip),g(p,l,this.hip)}this.hd=new Wt,this.hd.position.y=.66,this.hd.scale.setScalar(1.065),this.up.add(this.hd);{let p=new Pe,_=(y,b,w,S,A,R,M,E=0,I=0,z=6)=>p.add(new le(1,z+4,z),y,b,w,S,0,E,I,[A,R,M]);p.add(Ke([[-.062,.012,.016,.044],[-.052,.034,.04,.036],[-.03,.052,.064,.024],[.005,.063,.08,.012],[.045,.069,.089,.005],[.09,.073,.094,0],[.135,.069,.089,-.003],[.172,.05,.066,-.004],[.192,.018,.026,-.004]],20),r),_(r,0,.04,-.1,.0115,.022,.016,.25),_(r,0,.028,-.105,.0135,.01,.012);for(let y of[-1,1])_(r,y*.071,.042,.004,.01,.024,.016,0,y*.12),_("#EFEAE0",y*.0275,.059,-.0832,.0118,.007,.008),_("#241810",y*.0275,.0588,-.0888,.0056,.0058,.0045),_(r,y*.0275,.0655,-.0838,.0135,.0062,.0092,.25),_(r,y*.0275,.0515,-.083,.013,.0045,.0082,-.2),p.add(new cs(.0038,.022,1,5),o,y*.029,.0785,-.0885,y*.22,0,1.5708+y*.1);_("#A8644F",0,.0055,-.0865,.0165,.0032,.006),_("#B47460",0,5e-4,-.0862,.0135,.0036,.006),e.beard&&p.add(Ke([[-.066,.01,.014,.047],[-.055,.037,.043,.037],[-.03,.055,.067,.025],[-.01,.0635,.081,.0135]],20,3),"#3B2A1E");let x=new le(1,16,10,0,6.2832,0,1.72);if(p.add(x,o,0,.086,.004,0,.26,0,e.cap?[.0775,.112,.1]:[.0835,.134,.113]),e.long&&p.add(Ke([[.1,.074,.045,-.052],[.02,.07,.036,-.066],[-.08,.06,.026,-.072],[-.13,.03,.014,-.07]],16,3),o),e.glass){for(let y of[-1,1])_("#14181B",y*.029,.06,-.0925,.0225,.0165,.007,0,y*-.08);p.add(new cs(.003,.02,3,6),"#14181B",0,.064,-.097,0,0,1.5708);for(let y of[-1,1])p.add(new cs(.0028,.075,3,6),"#14181B",y*.066,.066,-.046,0,1.5708)}if(e.cap){let y=e.cap===1?"#F4F1E8":e.cap;p.add(new le(1,16,7,0,6.2832,0,1.5708),y,0,.108,.002,0,.06,0,[.0835,.093,.106]);let b=14,w=[],S=[];for(let R=0;R<=b;R++){let M=X(-1.25,1.25,R/b),E=Math.cos(M/1.25*1.5708);for(let[I,z]of[[0,0],[.5,.003],[1,0]])w.push(Math.sin(M)*(.08-.004*I),.112-E*.012*I-Math.abs(Math.sin(M))*.012*I+z,-Math.cos(M)*.1-I*.062*Math.pow(Math.max(0,E),.6));if(R)for(let I of[1,2]){let z=R*3+I;S.push(z,z-1,z-4,z,z-4,z-3)}}let A=S.slice().reverse();p.add(Ue(w,S),y),p.add(Ue(w,A),y)}g(p,h,this.hd)}let v=p=>{let _=new Pe,x=(w,S,A,R,M,E=0,I=.0098)=>_.add(new cs(I,R,2,6),r,w,S,A,0,M,E);_.add(Ke([[.022,.021,.017,0],[0,.03,.018,0],[-.03,.038,.016,0],[-.052,.036,.013,0]],14,3),r);for(let w=0;w<4;w++){let S=-.0275+w*.0183,A=[.9,1.05,1,.82][w];x(S,-.066*A,-.007,.026*A,.38,(w-1.5)*.05),x(S,-.088*A,-.029,.018,1.45),x(S,-.08*A,-.049,.012,2.6)}x(-.038,-.026,-.018,.026,.7,-.62,.0115),x(-.043,-.05,-.036,.018,1.15,-.12,.0105);let y=new Wt,b=new zt().makeRotationY(Math.PI);p>0&&b.premultiply(new zt().makeScale(-1,1,1));for(let w of _.a)w.m.premultiply(b);return g(_,h,y),y};this.arm=[-1,1].map(p=>{let _=new Wt,x=new Wt,y=new Pe,b=new Pe,w=new Pe;y.add(Ke([[.034,.008,.012,0],[.029,.028,.036,0],[.012,.046,.053,0],[-.02,.055,.059,0],[-.08,.056,.058,0],[-.145,.061,.062,0]],16),a),y.add(Ke([[-.137,.0615,.0625,0],[-.147,.0618,.0628,0]],16,1),e.collar||a),b.add(Ke([[-.05,.042,.046,0],[-.14,.039,.043,0],[-.225,.034,.037,0],[-.262,.03,.03,0]],14),r),g(y,l,_),g(b,h,_),x.position.y=-.2416,w.add(Ke([[.026,.028,.03,0],[-.02,.035,.037,0],[-.07,.037,.038,0],[-.15,.03,.03,0],[-.225,.023,.021,0],[-.262,.021,.018,0]],14),r),e.watch&&p<0&&w.add(Ke([[-.205,.0275,.0255,0],[-.226,.0265,.0245,0]],14,1),"#22282C"),g(w,h,x),_.add(x);let S=v(p);return S.position.y=-.2716,x.add(S),_.position.set(p*.178,.462,0),this.up.add(_),{a:_,b:x,e:S}}),this.leg=[-1,1].map(p=>{let _=new Wt,x=new Wt,y=new Pe,b=new Pe,w=new Pe;y.add(Ke([[.03,.03,.055,0],[-.02,.072,.088,0],[-.1,.084,.096,0],[-.22,.082,.09,0],[-.295,.084,.09,0]],16),c),b.add(Ke([[-.2,.06,.066,0],[-.29,.052,.056,0],[-.345,.046,.05,.004]],14),r),g(y,l,_),g(b,h,_),x.position.y=-.3324,w.add(Ke([[.035,.04,.044,.004],[-.01,.047,.051,.006],[-.06,.045,.05,-.004],[-.13,.048,.056,-.012],[-.22,.038,.042,-.006],[-.31,.029,.032,0],[-.345,.031,.035,0]],14),r);let S=["#F3F1EA","#2C4A66","#E9E2D0","#6E4B30"][i];return w.add(Ke([[-.315,.036,.044,0],[-.345,.044,.085,.03],[-.372,.047,.112,.046],[-.385,.046,.114,.047]],18,3),S),w.add(Ke([[-.38,.049,.119,.047],[-.402,.05,.12,.047],[-.4025,.002,.004,.047]],18,2),"#FBFAF6"),g(w,h,x),_.add(x),_.position.set(p*.084,0,0),n.add(_),{a:_,b:x,e:x}}),t.scene.add(n),this.bn=f;let m=this.skin=new gc(ra(d,{col:1,uni:1,bone:1}),Ux(t));this.sk=new xc(f,f.map(()=>Gh)),m.bind(this.sk,Gh),m.frustumCulled=!1,m.castShadow=m.receiveShadow=!0,t.scene.add(m)}hide(t){let e=[this.hd,this.up,this.hip];this.bn.forEach((n,i)=>{this.sk.boneInverses[i]=t&&e.includes(n)?Nx:Gh})}pose(t={}){let e=(o,a)=>{o.a.rotation.set(a[0]||0,0,a[1]||0),o.b.rotation.x=a[2]||0,o.e.rotation.x=-(t.wrist??.3)};this.up.rotation.set(-(t.lean||0),t.twist||0,t.side||0),e(this.arm[0],[t.l?.[0]||0,-(t.l?.[1]??.12),t.l?.[2]??.25]),e(this.arm[1],[t.r?.[0]||0,t.r?.[1]??.12,t.r?.[2]??.25]);let n=this.cr=t.crouch||0,i=t.step||0,r=!i&&!n&&!t.lean?1:0;this.leg.forEach((o,a)=>{let c=a?1:-1;o.a.rotation.set(n*.9+i*c+(r&&a?.1:0),r?c*-.1:0,c*(t.wide||.05)),o.b.rotation.x=-n*1.7-Math.max(0,-i*c)*.6-(r&&a?.16:0)}),this.hip.rotation.z=r*.035,r&&(this.up.rotation.z-=.025),this.hd.rotation.set(-(t.nod||0)+(t.lean||0)*.35,t.look||0,0)}at(t,e,n,i){let r=this.cr||0;return this.stand={x:t,y:e,z:n,c:r},this.g.position.set(t,e+.8-.36*(2-Math.cos(r*.9)-Math.cos(r*.8))-.065,n),this.g.rotation.y=i,this}hand(t,e){return this.g.updateMatrixWorld(!0),this.arm[t].e.localToWorld((e||C(0,0,0)).set(0,-.066,.026))}};function ra(s,t={}){let e=0,n=0;for(let _ of s)e+=_.g.attributes.position.count,n+=_.g.index?_.g.index.count:_.g.attributes.position.count;let i=new Float32Array(e*3),r=new Float32Array(e*3),o=t.col&&new Float32Array(e*3),a=t.uni&&new Float32Array(e*2),c=t.bone&&new Uint8Array(e*4),l=t.uv&&new Float32Array(e*2),h=e>65535?new Uint32Array(n):new Uint16Array(n),f=new qt,d=new Qt,u=new G,g=0,v=0;for(let _ of s){let x=_.g.attributes.position,y=_.g.attributes.normal,b=_.g.attributes.color,w=_.g.attributes.uv,S=_.m;S&&d.getNormalMatrix(S),f.set(_.c??"#fff");for(let E=0;E<x.count;E++){if(u.fromBufferAttribute(x,E),S&&u.applyMatrix4(S),u.toArray(i,(g+E)*3),u.fromBufferAttribute(y,E),S&&u.applyMatrix3(d).normalize(),u.toArray(r,(g+E)*3),o){let I=(g+E)*3;o[I]=f.r*(b?b.getX(E):1),o[I+1]=f.g*(b?b.getY(E):1),o[I+2]=f.b*(b?b.getZ(E):1)}a&&(a[(g+E)*2]=_.r??.6,a[(g+E)*2+1]=_.t??0),c&&(c[(g+E)*4]=_.b||0),l&&w&&(l[(g+E)*2]=w.getX(E),l[(g+E)*2+1]=w.getY(E))}let A=_.g.index,R=A?A.count:x.count,M=S&&S.determinant()<0;for(let E=0;E<R;E++){let I=M?E-E%3+[0,2,1][E%3]:E;h[v+E]=g+(A?A.getX(I):I)}g+=x.count,v+=R}let m=new Me,p=(_,x,y,b)=>m.setAttribute(_,new De(x,y,b));if(p("position",i,3),p("normal",r,3),o&&p("color",o,3),a&&p("aM",a,2),l&&p("uv",l,2),c){p("skinIndex",c,4);let _=new Float32Array(e*4);for(let x=0;x<e;x++)_[x*4]=1;p("skinWeight",_,4)}return m.setIndex(new De(h,1)),m}var Pe=class s{constructor(){this.a=[]}add(t,e,n=0,i=0,r=0,o=0,a=0,c=0,l=1){return this.a.push({g:t,c:e,m:new zt().compose(C(n,i,r),new oe().setFromEuler(new Ve(a,o,c)),typeof l=="number"?C(l,l,l):C(...l)),x:n}),this}box(t,e,n,i,r,o,a,c=0){return this.add(s.cube||(s.cube=new ae(1,1,1)),i,r,o+e/2,a,c,0,0,[t,e,n])}mesh(t){let e=new xt(ra(this.a,{col:1}),t);return e.castShadow=e.receiveShadow=!0,this.a=[],e}strips(t,e=13){let n=new Map,i=new Wt;for(let r of this.a){let o=Math.floor(r.x/e);n.has(o)||n.set(o,[]),n.get(o).push(r)}for(let r of n.values()){let o=new xt(ra(r,{col:1}),t);o.castShadow=o.receiveShadow=!0,o.userData.live=1,i.add(o)}return this.a=[],i}},gf={boat:1,cloth:1,iron:1,plain:1},Fx=(s,t)=>(s.uniM||(s.uniM={}))[t]||(s.uniM[t]=s.solid(new be({vertexColors:!0,side:t}),{key:"uni"+t,vh:`attribute vec2 aM;varying vec2 vM;
`,vb:"vec3 transformed=position;vM=aM;",fh:`varying vec2 vM;
`,col:"{vec4 a=texture2D(tR,vO.xz*.3+vO.y*.3);diffuseColor.rgb*=.95+.07*a.a;if(vM.x>.85)diffuseColor.rgb*=.84+.24*texture2D(tR,vO.xz*1.9+vO.y*1.4).a;}",rough:"roughnessFactor=vM.x*(.9+.25*texture2D(tR,vO.zy*.35+vO.x*.2).b);",nor:"metalnessFactor=max(vM.y,0.);if(vM.y<-.5){/* the sun comes through the canvas */vec3 cn=inverseTransformDirection(normal,viewMatrix);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.5,1.35,1.15)*smoothstep(.1,-.7,cn.y)*(.35+1.1*uS.y);}"}));function Vn(s,t){s.updateMatrixWorld(!0);let e=s.matrixWorld.clone().invert(),n=new Map,i=[];s.traverse(r=>{if(!r.isMesh||r.isInstancedMesh||r.isSkinnedMesh||r.userData.live||Array.isArray(r.material))return;let o=r.material,a=t&&gf[o.userData.key],c=!!r.geometry.attributes.color,l=(a?"u"+o.side:o.uuid+c)+r.castShadow+r.receiveShadow;n.has(l)||n.set(l,[]),n.get(l).push(r)});for(let r of n.values()){let o=r[0].material,a=t&&gf[o.userData.key];if(r.length<2&&!a)continue;let c=o.userData.key==="rope",l=!!r[0].geometry.attributes.color,h=ra(r.map(d=>({g:d.geometry,m:e.clone().multiply(d.matrixWorld),c:a?d.material.color:void 0,r:d.material.roughness,t:d.material.metalness})),{col:a||l,uni:a,uv:c}),f=new xt(h,a?Fx(t,o.side):o);f.castShadow=r[0].castShadow,f.receiveShadow=r[0].receiveShadow;for(let d of r)d.parent.remove(d),d.geometry.dispose();i.push(f)}for(let r of i)s.add(r);return s}var zx=s=>s.solid(new be({vertexColors:!0,roughness:.92,side:ie}),{key:"wall",col:`{vec3 wn=inverseTransformDirection(normalize(vNormal),viewMatrix);float side=1.-step(.7,abs(wn.y));vec2 q=side<.5?vW.xz:vec2(vW.x+vW.z,vW.y);vec4 r=texture2D(tR,q*.21),r2=texture2D(tR,q*1.3),dr=texture2D(tR,vec2(q.x*.19,q.y*.035));float pale=smoothstep(.5,.8,min(diffuseColor.r,diffuseColor.b));diffuseColor.rgb*=.82+.20*r.a+.10*r2.b;
  float st=side*pale;diffuseColor.rgb*=1.-st*.17*smoothstep(.45,.80,dr.a*.8+.22*r2.a);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.68,.60),st*smoothstep(1.1,.0,vW.y-1.15+r.b*.7));float bare=st*smoothstep(.75,.80,r.b*.72+r2.b*.24);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.37,.27)*(.6+.6*r2.a),bare*.85);}`,nor:"{vec2 r=texture2D(tR,vec2(vW.x+vW.z,vW.y)*.9).xy*2.-1.,r3=texture2D(tR,vec2(vW.x+vW.z,vW.y)*.21).xy*2.-1.;normal=normalize(normal+vec3(r*.16+r3*.10,0.));}"}),xf=s=>s.solid(new be({vertexColors:!0,roughness:.85,side:ie}),{key:"tile",col:"vec3 tn=inverseTransformDirection(normalize(vNormal),viewMatrix);vec2 tq=abs(tn.x)>abs(tn.z)?vec2(vW.z,vW.y*2.6):vec2(vW.x,vW.y*2.6);tq*=vec2(4.4,1.9);tq.y+=0.;vec2 tf=fract(tq),ti=floor(tq);float th=fract(sin(dot(ti,vec2(12.98,78.23)))*43758.5),far=smoothstep(.2,.6,fwidth(tq.x));float arch=abs(sin(tq.x*3.14159));diffuseColor.rgb*=mix((.45+.65*pow(arch,.6))*(.62+.45*smoothstep(.0,.22,tf.y)),.86,far)*(.80+.36*th)*(.8+.35*texture2D(tR,vW.xz*.3).a);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.38,.27),.28*smoothstep(.55,.8,texture2D(tR,vW.xz*.7).b));",nor:"{vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1),hh=(arch*.05-tf.y*.03)*(1.-far);vec3 gr=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2);normal=normalize(abs(dt)*normal-gr*step(length(gr),abs(dt)*3.));}"}),Hh=s=>s.solid(new be({vertexColors:!0,roughness:.8,side:ie}),{key:"leaf",env:.8,vb:"vec3 transformed=position;vL=aL;{float sw=smoothstep(1.5,5.,position.y)*step(.5,aL.z);transformed.x+=sin(uT*1.3+position.x*.7+position.z*.9)*.045*sw+sin(uT*3.7+position.y*3.+position.z*4.)*.016*sw*(aL.x+aL.y);transformed.y+=sin(uT*2.9+position.x*5.)*.010*sw;}",vh:`uniform float uT;attribute vec3 aL;varying vec3 vL;
`,fh:`varying vec3 vL;
`,col:`float k0=0.;if(vL.z>.5){vec2 p=vL.xy*2.-1.;float a=0.;/* a few leaves around the middle, each a pointed oval */
  if(vL.z<1.5){vec2 q=vL.xy*3.2;vec2 id=floor(q);for(int i=0;i<2;i++){vec2 c=id+float(i)*vec2(.5);vec2 f=q-c-.5;float h=fract(sin(dot(c,vec2(12.9,78.2))+floor(vL.z*97.))*4375.5),an=h*6.28;f=mat2(cos(an),-sin(an),sin(an),cos(an))*f;float l=1.-smoothstep(.0,.10,abs(f.y)-.25*(1.-f.x*f.x*4.2));l*=step(abs(f.x),.49);if(l>a){a=l;k0=h*.6+.4*smoothstep(.0,.02,abs(f.y));}}a*=smoothstep(1.02,.86,length(p));}
  else{float r=length(p),an=atan(p.y,p.x);float n=abs(fract(an*4.6+sin(an*7.)*.35)-.5)*2.;a=smoothstep(.62,.40,n*r+.12)*smoothstep(1.,.88,r+.12*sin(an*9.));k0=.35+.6*(1.-n);}
  if(a<.5)discard;}
 float lit=.55+.75*k0;vec4 l1=texture2D(tR,vW.xz*.55+vW.y*.4);diffuseColor.rgb*=vL.z>.5?lit*(.72+.55*l1.a):(.5+.6*texture2D(tR,vec2(vW.x+vW.z,vW.y*.35)*2.).a);`,nor:"if(vL.z>.5&&!gl_FrontFacing)normal=-normal;",more:t=>{t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
if(vL.z>.5){/* the sun shines through thin leaves */vec3 sv=normalize((viewMatrix*vec4(uS,0.)).xyz);reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.1,1.25,.35)*pow(max(dot(-normalize(vViewPosition),sv),0.),3.)*.9;}`)}}),Ox={toon:0},mr=class s{constructor(t){this.R=t,this.P=[],this.N=[],this.C=[],this.L=[],this.I=[],this.J=[]}solid(t,e,n){let i=this.P.length/3,r=t.attributes.position,o=t.attributes.normal,a=new qt(e),c=C(0,0,0),l=new Qt().getNormalMatrix(n);for(let h=0;h<r.count;h++)c.fromBufferAttribute(r,h).applyMatrix4(n),this.P.push(c.x,c.y,c.z),c.fromBufferAttribute(o,h).applyMatrix3(l).normalize(),this.N.push(c.x,c.y,c.z),this.C.push(a.r,a.g,a.b),this.L.push(0,0,0);for(let h=0;h<t.index.count;h++)this.J.push(i+t.index.getX(h))}trunk(t,e,n,i,r,o,a,c="#6B543C"){return this.solid(new ge(i,r,o,7,1,!0),c,new zt().compose(C(t,e+o/2,n),new oe().setFromEuler(new Ve(0,0,a)),C(1,1,1))),this}blob(t,e,n,i,r,{flat:o=.8,n:a=26,size:c=.62,kind:l=1,mid:h}={}){if(Ox.toon){let v=new qt(r).multiplyScalar(2.1);return this.solid(s.ball||(s.ball=new le(1,20,14)),v,new zt().compose(C(t,e,n),new oe,C(i*1.02,i*o*1.05,i*1.02))),this}let f=this.R,d=new qt(r),u=d.clone().multiplyScalar(.42);this.solid(s.core||(s.core=new le(1,7,5)),u,new zt().compose(C(t,e,n),new oe,C(i*.8,i*o*.78,i*.8)));let g=h||[t,e-i*.35,n];for(let v=0;v<a;v++){let m=1-(v+.5)/a*1.72,p=v*2.39996+f()*.5,_=Math.sqrt(1-m*m),x=Math.cos(p)*_,y=Math.sin(p)*_,b=i*(.8+f()*.24),w=t+x*b,S=e+m*b*o,A=n+y*b,R=i*c*(.8+f()*.5),M=C(x+f()*.9-.45,m+f()*.9-.45,y+f()*.9-.45).normalize(),E=C(-M.z,f()*.6-.3,M.x).normalize(),I=M.clone().cross(E),z=C(w-g[0],(S-g[1])*1.15,A-g[2]).normalize(),P=this.P.length/3,O=.62+.38*Math.max(0,Math.min(1,(m+.9)/1.5)),L=.86+f()*.28;for(let[k,Y]of[[0,0],[1,0],[1,1],[0,1]]){let $=(k-.5)*R,nt=(Y-.5)*R;this.P.push(w+E.x*$+I.x*nt,S+E.y*$+I.y*nt,A+E.z*$+I.z*nt),this.N.push(z.x,z.y,z.z),this.C.push(d.r*O*L,d.g*O*L,d.b*O*L),this.L.push(k,Y,l+f()*.3)}this.I.push(P,P+1,P+2,P,P+2,P+3)}return this}mesh(t){let e=new Me,n=(r,o,a)=>e.setAttribute(r,new jt(o,a));n("position",this.P,3),n("normal",this.N,3),n("color",this.C,3),n("aL",this.L,3);let i=new Wt;return[this.J,this.I].forEach((r,o)=>{let a=new Me;for(let l in e.attributes)a.setAttribute(l,e.attributes[l]);a.setIndex(r);let c=new xt(a,t);c.receiveShadow=!0,c.castShadow=!o,c.userData.live=1,i.add(c)}),i}},Bx=s=>s.solid(new be({color:"#B9AE98",roughness:.95}),{key:"stone",env:.8,col:"vec3 wn=inverseTransformDirection(normalize(vNormal),viewMatrix);vec2 q=wn.y>.6?vW.xz*vec2(.95,1.35)+(texture2D(tR,vW.xz*.05).xy-.5)*.10:vec2(abs(wn.x)>.6?vW.z:vW.x,vW.y)*vec2(.80,1.6);float rw=floor(q.y);q.x+=mod(rw,2.)*.5+sin(rw*7.)*.12;vec2 f=fract(q),id=floor(q);float jt=min(min(f.x,1.-f.x)*1.6,min(f.y,1.-f.y)*1.2);float gp=smoothstep(.012,.05,jt);float h1=fract(sin(dot(id,vec2(12.98,78.23)))*43758.5);vec4 r1=texture2D(tR,vW.xz*.33+vW.y*.4),r2=texture2D(tR,vW.xz*1.7+vW.y*1.3);vec4 r3=texture2D(tR,vW.xz*5.3+vW.y*3.),r4=texture2D(tR,vW.xz*.045);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.315,.22),.35*smoothstep(.4,.9,fract(h1*7.3)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.32,.33),.25*step(.72,fract(h1*3.7)));diffuseColor.rgb*=(.74+.40*h1)*(.62+.34*r1.a+.24*r2.b+.22*r3.a)*mix(.38,1.,gp);diffuseColor.rgb*=1.-.38*smoothstep(.55,.72,r4.a*.7+r1.b*.35)*step(.6,wn.y);float edgeW=smoothstep(.75,.6,jt*14.)*r3.a;float wl=smoothstep(.55,.05,vW.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.095,.045)*(.6+r2.a),wl*.85*(1.-step(.6,wn.y)));",nor:"{vec2 hb=(r2.xy*2.-1.)*.24+(r3.xy*2.-1.)*.30+(r1.xy*2.-1.)*.16;vec3 nw=inverseTransformDirection(normal,viewMatrix);nw.xz+=hb*step(.6,nw.y);nw.y+=hb.x*(1.-step(.6,nw.y));/* each stone lies a little differently */nw.xz+=(vec2(h1,fract(h1*17.))-.5)*.07;vec2 bv=(f-.5)*2.;bv=sign(bv)*smoothstep(.86,1.,abs(bv))*.35;nw.xz+=bv*step(.6,nw.y);normal=normalize((viewMatrix*vec4(nw,0.)).xyz);}",rough:"roughnessFactor=mix(roughnessFactor*(.72+.35*r2.a),.35,wl*.7);"});function po(s,t={}){let e={props:!t.low,film:!t.low,...t},n=new Wt,i=Bn(29),r=Bx(s),o=zx(s),a=1.15;if(!e.mini){let y=new xt(new ae(120,8,11),r);y.position.set(0,a-4,5.5),y.receiveShadow=y.castShadow=!0,n.add(y);let b=new xt(new ae(120,.16,.55),r);b.position.set(0,a+.04,.27),b.receiveShadow=b.castShadow=!0,n.add(b);let w=new xt(new ae(160,8,60),s.solid(Ut("#B9A67E",{roughness:1}),{key:"land",col:"diffuseColor.rgb*=.75+.4*texture2D(tR,vW.xz*.08).a;"}));w.position.set(0,a-3.95,41),w.receiveShadow=!0,n.add(w)}let c=s.solid(Ut("#2B3338",{roughness:.5,metalness:.8}),{key:"iron"}),l=y=>{let b=new xt(new Ns([[0,0],[.17,0],[.15,.05],[.105,.12],[.1,.3],[.17,.36],[.18,.43],[.12,.48],[0,.49]].map(w=>new _t(...w)),18),c);return b.position.set(y,a+.1,.62),b.castShadow=b.receiveShadow=!0,n.add(b),C(y,a+.38,.62)};n.userData.post=e.posts||e.mini?{}:{s:l(3.1),p:l(-3.1)},n.userData.ring=y=>{let b=new xt(new He(.1,.018,8,20),c);b.rotation.x=Math.PI/2-.25,b.position.set(y,a+.15,.5),b.castShadow=!0,n.add(b)},n.userData.mk=l;for(let y of e.mini?[]:e.posts||[-14.5,-9.4,9.4,14.5,20])l(y);let h=new Pe,f=new Pe,d=new Pe,u=["#F4EFE4","#F6E7C8","#F1D9BE","#EFE9DD","#F3E2D6","#E9EFF0"],g=["#2C6E9B","#2F7F78","#3F6FA8","#7A4B35"],v="#B8623D",m=(y,b,w,S,A,R,M,E)=>{if(h.box(w,A,S,R,y,a,b),E)h.box(w+.2,.28,S+.2,"#FFFFFF",y,a+A,b);else{let P=[],O=w/2+.35,L=S/2+.35,k=1.25;P.push([-O,0,-L],[O,0,-L],[-O*.72,k,0],[O,0,-L],[O*.72,k,0],[-O*.72,k,0],[O,0,L],[-O,0,L],[O*.72,k,0],[-O,0,L],[-O*.72,k,0],[O*.72,k,0],[-O,0,L],[-O,0,-L],[-O*.72,k,0],[O,0,-L],[O,0,L],[O*.72,k,0]);let Y=Ue(P.flat(),null);f.add(Y,v,y,a+A,b),h.box(w+.5,.14,S+.5,"#E9DFCB",y,a+A-.1,b)}let I=b-S/2,z=Math.max(2,Math.round(w/2.3));for(let P=0;P<Math.floor(A/2.8);P++)for(let O=0;O<z;O++){let L=y-w/2+w*(O+.5)/z,k=a+P*2.8;if(P===0&&O===z>>1){h.box(1,2.15,.1,M,L,k,I-.02),h.box(1.25,.14,.18,"#fff",L,k+2.15,I-.04);continue}d.box(.8,1.18,.02,"#22343D",L,k+.96,I-.012);for(let $ of[-1,1])h.box(.09,1.36,.12,"#FBF8F1",L+$*.44,k+.9,I-.04);h.box(.97,.1,.12,"#FBF8F1",L,k+2.16,I-.04),h.box(1.1,.09,.24,"#E9E2D2",L,k+.83,I-.08),h.box(.045,1.18,.05,M,L,k+.96,I-.03),h.box(.8,.045,.05,M,L,k+1.66,I-.03);let Y=i()<.35?.55:0;for(let $ of[-1,1]){let nt=L+$*(.7-Y*.14),rt=I-.06-Y*.2,ft=$*Y*1.5;if(h.box(.42,1.24,.035,M,nt,k+.93,rt,ft),P<2)for(let K=0;K<7;K++)h.box(.34,.05,.055,M,nt,k+1.02+K*.16,rt,ft)}if(P&&i()<.45){h.box(1.9,.1,.75,"#EDE6D6",L,k+.68,I-.38);for(let $=-4;$<=4;$++)h.box(.03,.7,.03,"#39474C",L+$*.22,k+.75,I-.72);if(h.box(1.9,.04,.04,"#39474C",L,k+1.45,I-.72),i()<.7)for(let $=0;$<3;$++)h.add(new Ai(.17,1),i()<.6?"#C2386B":"#4E7A36",L-.6+$*.55,k+.95,I-.68)}}};if(e.mini)return e.mini({G:n,R:i,P:h,PT:f,PG:d,house:m,stone:r,wall:o,iron:c,Y:a,post:l,TILE:xf,Crown:mr,Pile:Pe}),s.scene.add(Vn(n,s)),n;let p=e.film?-66:-34;for(;p<(e.film?66:36);){let y=5+i()*3.2,b=i()<.35?3.4:i()<.8?6.1:8.8;m(p+y/2,14.5+i()*1.2+4,y,8,b,u[Math.floor(i()*u.length)],g[Math.floor(i()*g.length)],i()<.45),p+=y+(i()<.25?1.6:.12)}for(let y=0;y<(e.film?26:16);y++){let b=5+i()*3;m(-40-(e.film?28:0)+y*5.4+i()*2,30+i()*5,b,7,6+i()*4,u[Math.floor(i()*u.length)],g[Math.floor(i()*g.length)],i()<.5)}{let y=[13.5,33];h.box(6,6.4,8,"#FBF8F1",y[0],a+3.2,y[1]),h.add(new ge(2.1,2.1,1.6,24),"#FBF8F1",y[0],a+10.3,y[1]),h.add(new le(2.25,28,14,0,6.2832,0,1.5708),"#2F6FB0",y[0],a+11.1,y[1]),h.box(.12,1.1,.12,"#fff",y[0],a+13.3,y[1]),h.box(.6,.12,.12,"#fff",y[0],a+13.9,y[1])}for(let y=0;y<4;y++){let b=-15.5+y*2.5,w=10.4+y%2*.9;h.add(new ge(.45,.45,.05,18),"#F7F4EA",b,a+.76,w),h.add(new ge(.04,.05,.75,8),"#39474C",b,a+.38,w);for(let S of[-1,1]){h.box(.42,.05,.42,"#2C6E9B",b+S*.78,a+.45,w),h.box(.05,.5,.42,"#2C6E9B",b+S*.98,a+.46,w);for(let A of[-.17,.17])for(let R of[-.17,.17])h.box(.035,.45,.035,"#2C6E9B",b+S*.78+A,a,w+R)}}for(let y=0;y<8;y++)h.box(1.25,.06,3.4,y%2?"#F7F4EA":"#3F7FB5",-16.5+y*1.25,a+3,12.2);for(let y of[-16.9,-7.5])h.box(.09,3,.09,"#E9E3D2",y,a,10.6);for(let y of[-24,-10.9,10.9,24])h.add(new ge(.05,.08,3.8,10),"#2F3B40",y,a+1.9,7.2),h.add(new le(.2,14,10),"#FFF6DC",y,a+3.95,7.2),h.add(new ge(.26,.12,.12,12),"#2F3B40",y,a+4.16,7.2);n.add(h.strips(o),f.strips(xf(s)));{let y=s.solid(new be({vertexColors:!0,roughness:.06,metalness:.35}),{key:"glass",env:1.5,col:"{float c=texture2D(tR,vec2(vW.x,vW.y)*.16).a;diffuseColor.rgb*=.5+1.1*c;}",nor:"{vec2 r=texture2D(tR,vec2(vW.x,vW.y)*.5).xy*2.-1.;normal=normalize(normal+vec3(r*.035,0.));}"});{let b=d.strips(y,26);b.traverse(w=>{w.castShadow=!1}),n.add(b)}}let _=Hh(s),x=(y,b,w,S)=>{let A=new mr(i);A.trunk(y,a,b,.075*w,.15*w,2.3*w,(i()-.5)*.12,"#7A6550");for(let R=0;R<8;R++){let M=R*2.4,E=R?.66*w*(.7+i()*.5):0;A.blob(y+Math.cos(M)*E,a+2.55*w+R%3*.3*w,b+Math.sin(M)*E,(.8-.04*R)*w,S,{n:30,mid:[y,a+2.2*w,b]})}n.add(A.mesh(_))};x(-17.8,8.2,1.3,"#667F3C"),x(9.6,11.5,1.35,"#708A42"),x(18.5,8.4,1.4,"#5D7836"),x(1.4,12.6,1.2,"#69853D");{let y=new Pe;for(let b=0;b<14;b++){let w=-46+b*7+i()*4,S=5+i()*3.5,A=new jo(.85,S,9,5),R=A.attributes.position;for(let M=0;M<R.count;M++){let E=1+.22*Math.sin(M*7.3+b);R.setX(M,R.getX(M)*E),R.setZ(M,R.getZ(M)*E)}A.computeVertexNormals(),y.add(A,"#33502F",w,a+4+S/2+i()*2,40+i()*8)}n.add(y.mesh(s.solid(new be({vertexColors:!0,roughness:.95}),{key:"far",col:"diffuseColor.rgb*=.5+.9*texture2D(tR,vec2(vW.x+vW.z,vW.y)*.5).b;"})))}{let w=[],S=[];for(let M=0;M<=14;M++)for(let E=0;E<=70;E++){let I=E/70,z=M/14,P=X(-230,230,I),O=X(46,170,z),L=(Math.sin(P*.021+1)*13+Math.sin(P*.047+2.1)*6+Math.sin(P*.11+z*4)*2.2+31)*Math.pow(z,.75)*(1-.25*z);if(w.push(P,L+a-1.5,O),E&&M){let k=M*71+E;S.push(k,k-70-2,k-1,k,k-70-1,k-70-2)}}let A=Ue(w,S),R=new xt(A,s.solid(Ut("#8A8A5C",{roughness:1,side:ie}),{key:"hill",col:"{vec4 a=texture2D(tR,vW.xz*.012),b=texture2D(tR,vW.xz*.075+vW.y*.05);diffuseColor.rgb=mix(vec3(.40,.35,.22),vec3(.125,.185,.075),smoothstep(.30,.62,b.a*.75+a.b*.45));diffuseColor.rgb*=.75+.5*b.b;}"}));R.receiveShadow=!1,n.add(R)}if(e.props&&kx(s,n,h,o,_,i,a),e.film){let y=Bn(41),b=(E,I)=>(Math.sin(E*.021+1)*13+Math.sin(E*.047+2.1)*6+Math.sin(E*.11+I*4)*2.2+31)*Math.pow(I,.75)*(1-.25*I)+a-1.5,w=new Pe,S=new Pe,A=["#4E5F33","#5D6C3A","#3E5230","#6E7646","#56683A"],R=[0,1,2].map(E=>{let I=new Ai(1,1),z=I.attributes.position;for(let P=0;P<z.count;P++){let O=z.getX(P),L=z.getY(P),k=z.getZ(P),Y=.72+.34*Math.sin(O*4.1+E*2)*Math.cos(k*3.7+E)+.22*Math.sin(L*6.3+O*5+E*4);z.setXYZ(P,O*Y,L*Y,k*Y)}return I.computeVertexNormals(),I});for(let E=0;E<900;E++){let I=(y()*2-1)*215,z=.1+Math.pow(y(),.8)*.86,P=y(),O=.8+P*P*2.2;Math.sin(I*.09+z*9)+Math.sin(I*.031-z*17)<-.75+y()*.6||w.add(R[E%3],A[E%5],I,b(I,z)+O*.12,46+124*z,y()*6,0,0,[O*1.25,O*(.6+y()*.45),O])}for(let E=0;E<34;E++){let I=(y()*2-1)*120,z=.14+y()*.42,P=b(I,z)-.8,O=46+124*z,L=5+y()*4,k=3.6+y()*2.6;S.box(L,k,6,u[E%6],I,P,O),S.box(L+.5,.5,6.5,E%3?"#B8623D":"#FFFFFF",I,P+k,O);for(let Y=0;Y<3;Y++)S.box(.8,1.2,.1,"#2C4654",I-L*.3+Y*L*.3,P+k*.5,O-3.02)}let M=[w.mesh(s.solid(new be({vertexColors:!0,roughness:1}),{key:"far2",env:.7,col:"diffuseColor.rgb*=.55+.8*texture2D(tR,vW.xz*.3+vW.y*.4).a;"})),S.mesh(o)];for(let E of M)E.castShadow=!1;n.add(...M)}return s.scene.add(Vn(n,s)),n}function kx(s,t,e,n,i,r,o){let a=new Pe,c=(h,f,d,u)=>{a.add(new ge(.26*d,.19*d,.42*d,16),"#B5673F",h,o+.21*d,f),a.add(new ge(.29*d,.29*d,.06*d,16),"#C27449",h,o+.42*d,f);let g=new mr(r);for(let v=0;v<5;v++){let m=v*1.7;g.blob(h+Math.cos(m)*.15*d,o+(.6+v*.05)*d,f+Math.sin(m)*.15*d,.2*d,"#5F7F39",{n:22,size:1}),g.blob(h+Math.cos(m+.8)*.19*d,o+(.68+v*.05)*d,f+Math.sin(m+.8)*.19*d,.13*d,u,{n:16,size:1.05})}t.add(g.mesh(i))};c(4,4.6,1.15,"#C2386B"),c(3.1,5.1,.95,"#D9507E"),c(9.9,6.3,1.1,"#C2386B"),c(-5.6,6.2,1.1,"#C2386B"),c(-3.2,6.6,1,"#E9E3D2");let l=(h,f)=>{a.box(.34,1.05,.26,"#F1EEE5",h,o,f),a.box(.36,.1,.28,"#2F6FB0",h,o+1.05,f),a.box(.24,.26,.02,"#2B3A44",h,o+.62,f-.14);for(let d of[-.06,.06])a.add(new ge(.035,.035,.05,12),"#2F6FB0",h+d,o+.42,f-.15,0,1.57);a.add(new He(.13,.022,8,24),"#2C6E9B",h+.2,o+.45,f,1.57)};l(4.4,5.9),l(-5.6,3.4);for(let h=0;h<6;h++)a.add(new He(.3-.035*h,.022,8,40),"#E9E1CC",6.5,o+.025+.004*h,2.5,0,1.5708);for(let h=0;h<3;h++)a.add(new He(.27-.05*h,.022,8,40),"#E3D9C0",6.5,o+.065,2.5,0,1.5708);{let h="#D9A05B",u=(g,v,m,p,_,x,y=0,b=0)=>a.add(new le(1,18,14),h,5.2+g,o+v,2.5+m,0,y,b,[p,_,x]);u(0,.13,0,.085,.12,.12,.35),u(0,.2,-.05,.066,.1,.065),u(0,.315,-.085,.058,.052,.056);for(let g of[-1,1])a.add(new jo(.02,.045,8),h,5.2+g*.034,o+.372,2.5-.08),u(g*.034,.05,-.12,.02,.055,.022),u(g*.06,.05,.02,.045,.05,.075);a.add(new He(.12,.017,8,20,2.6),h,5.2+.02,o+.02,2.5+.06,0,1.5708,.4)}t.add(a.mesh(n));{let d=[],u=[];for(let v=0;v<=6;v++)for(let m=0;m<=160;m++){let p=m/160*2-1,_=v/6,x=p*430,y=Math.max(0,11+Math.sin(x*.013+2.6)*13+Math.sin(x*.031+4)*8+Math.sin(x*.083)*3.4+Math.sin(x*.21)*1.6+Math.sin(x*.47)*.7);if(d.push(x,y*_-1,-330-Math.abs(p)*20-_*60),m&&v){let b=v*161+m;u.push(b,b-1,b-160-2,b,b-160-2,b-160-1)}}let g=new xt(Ue(d,u),s.solid(Ut("#7F8A74",{roughness:1,side:ie}),{key:"isle",col:"diffuseColor.rgb*=.7+.6*texture2D(tR,vW.xy*.03).b;"}));g.castShadow=!1,t.add(g)}}function vf(s,t={}){let e=new Wt,n=t.L||11.5,i=t.B||3.7,r=t.hull||"#F3F1EA",o=26,a=[],c=x=>1.35-.38*Math.sin(Math.PI*Yt(x*1.05))+.18*(1-x);for(let x=0;x<=o;x++){let y=x/o,b=X(-n/2,n/2,y),w=i/2*Math.pow(Yt(y/.55),.72)*(1-.2*B(.62,1,y))+.02,S=.55*Math.pow(Math.sin(Math.PI*Yt(y*.9+.06)),.6),A=c(y),R=[-S,-S*.7,-S*.3,.06,.066,.16,.166,A*.55,A*.8,A*.803,A*.93,A*.933,A],M=[],E=R.map(I=>[w*(I<0?Math.pow(Yt(1+I/S),.55)*.86:X(.86,1,B(0,.9,I))),I]);for(let[I,z]of[...E].reverse())M.push([-I,z,b-(1-y)*(1-y)*.55*(z>0?z:0)]);for(let[I,z]of E.slice(1))M.push([I,z,b-(1-y)*(1-y)*.55*(z>0?z:0)]);a.push([M,A])}let l=a[0][0].length,h=s.solid(new be({vertexColors:!0,roughness:.22,side:ie}),{key:"boat"});e.add(new xt(zs(a.map(x=>x[0]),(x,y)=>{let b=c(y),w=x[1]/b;return x[1]<.063?"#7C2F28":x[1]<.163?"#F7F5EE":w>.8015&&w<.9315?t.band||"#24507A":r}),h));let f=s.solid(Ut("#C9A877",{roughness:.75,side:ie}),{key:"teak",col:"{float s=smoothstep(.06,.0,abs(fract(vO.x*9.)-.5)-.44);diffuseColor.rgb*=mix(1.,.45,1.-s)*(.85+.3*texture2D(tR,vO.xz*vec2(3.,.4)).a);}"}),d=s.solid(Ut("#EFEDE6",{roughness:.25}),{key:"boat"}),u=s.solid(Ut("#0B1A22",{roughness:.05,metalness:.2}),{key:"boat"}),g=s.solid(Ut("#DDE2E5",{roughness:.18,metalness:1}),{key:"boat"}),v=s.solid(Ut(t.sail||"#24507A",{roughness:.95}),{key:"cloth"});e.add(new xt(zs(a.map(([x])=>[x[0],[x[0][0]*.5,x[0][1]+.04,x[0][2]],[x[l-1][0]*.5,x[l-1][1]+.04,x[l-1][2]],x[l-1]])),f));let m=a[o][0];e.add(new xt(zs([m,m.map(x=>[0,x[1],x[2]+.02])]),(()=>{let x=d.clone();return x.side=ie,s.solid(x,{key:"boat"}),x})())),e.add($e(i*.29,-n*.26,n*.12,1.02,1.42,.5,d,.25)),e.add($e(i*.275,-n*.23,n*.09,1.14,1.3,.45,u,.22,.03));for(let x of[-1,1])e.add($e(.16,n*.13,n*.42,1.05,1.42,.12,d)),e.children.at(-1).position.x=x*i*.3;let p=t.mast||15,_=-n*.09;e.add(Vt(C(0,1.3,_),C(0,p,_),.085,g,10)),e.add(Vt(C(0,2.35,_),C(0,2.25,n*.33),.07,g,8)),e.add(jn([C(0,2.52,_+.15),C(0,2.58,n*.1),C(0,2.44,n*.32)],.17,v,14,8)),e.add(Vt(C(0,1.35,-n/2+.25),C(0,p*.93,_-.05),.045,s.solid(Ut("#F0ECDF",{roughness:.9}),{key:"cloth"}),7)),e.add(Vt(C(0,1.1,n/2-.05),C(0,p,_),.011,g,4));for(let x of[-1,1])e.add(Vt(C(x*i*.46,1.2,_+.1),C(0,p*.97,_),.011,g,4)),e.add(Vt(C(0,p*.62,_),C(x*.8,p*.6,_+.1),.03,g,6));for(let x of[-1,1]){let y=[.08,.26,.44,.62,.8,.95].map(b=>C(x*(i/2*Math.pow(Yt(b/.55),.72)*(1-.2*B(.62,1,b))-.05),c(b),X(-n/2,n/2,b)-(1-b)*(1-b)*.5));for(let b of y)e.add(Vt(b,b.clone().setY(b.y+.62),.013,g,5));for(let b of[.32,.61])e.add(jn(y.map(w=>w.clone().setY(w.y+b)),.009,g,20,4))}if(t.bimini!==0){for(let x of[-1,1])for(let y of[n*.18,n*.36])e.add(Vt(C(x*i*.33,1.35,y),C(x*i*.31,3.05,y),.02,g,6));e.add($e(i*.36,n*.16,n*.39,3.03,3.1,.3,v,0,.03))}return e.traverse(x=>{x.isMesh&&(x.castShadow=x.receiveShadow=!0)}),Vn(e,s)}function Wh(s,t){let e=new Wt,n=new xt(new Ns([[0,-.36],[.06,-.355],[.1,-.33],[.125,-.26],[.13,-.1],[.13,.1],[.125,.26],[.1,.33],[.05,.36],[.035,.41],[0,.415]].map(i=>new _t(...i)),18),t);return e.add(n),e.traverse(i=>{i.castShadow=i.receiveShadow=!0}),e}var Fe=class{constructor(t,e=.028,n="#F2EFE4",i=36){this.n=i,this.uR={value:e},this.r=e,this.k=9;let r=this.g=new Me,o=(i+1)*(this.k+1);r.setAttribute("position",new jt(new Float32Array(o*3),3)),r.setAttribute("normal",new jt(new Float32Array(o*3),3)),r.setAttribute("uv",new jt(new Float32Array(o*2),2));let a=[];for(let c=1;c<=i;c++)for(let l=1;l<=this.k;l++){let h=c*(this.k+1)+l;a.push(h,h-1,h-this.k-2,h,h-this.k-2,h-this.k-1)}r.setIndex(a),this.e=new xt(r,t.solid(new be({color:n,roughness:.85}),{key:"rope",env:.62,vh:`varying vec2 vU;
uniform float uR;
`,vb:"vec3 transformed=position;vU=uv;{/* never thinner than a dot of the screen, or it breaks into dashes */float dz=length((modelViewMatrix*vec4(position,1.)).xyz);transformed+=normal*max(0.,dz*.0010-uR);}",u:{uR:this.uR},fh:`varying vec2 vU;
uniform float uR;
`,col:"float ph=(vU.x*10./(uR*7.)+vU.y)*3.,sh=abs(sin(ph*3.14159)),far=smoothstep(.25,.7,fwidth(ph));diffuseColor.rgb*=mix(.34+.74*pow(sh,.55),.90,far)*(.86+.22*texture2D(tR,vec2(vU.x*60.,vU.y*2.)).a);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05,.14,.36),(1.-far)*.8*step(.5,fract(ph/3.+.02)*3.-2.2)*step(.35,fract(ph*2.)));",nor:"{vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1),hh=pow(sh,.6)*uR*.55*(1.-far);vec3 gr=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2);normal=normalize(abs(dt)*normal-gr);}"})),this.e.castShadow=this.e.receiveShadow=!0,this.e.frustumCulled=!1,t.scene.add(this.e)}set(t){this.uR.value=this.r;let{n:e,k:n,r:i,g:r}=this,o=r.attributes.position,a=r.attributes.normal,c=r.attributes.uv,l=[],h=C(0,0,0);for(let u=0;u<=e;u++)l.push(t(u/e));let f=0,d=C(0,1,0);for(let u=0;u<=e;u++){let g=l[Math.min(e,u+1)].clone().sub(l[Math.max(0,u-1)]);g.lengthSq()<1e-9&&g.set(0,-1,0),g.normalize();let v=Math.abs(g.y)>.96?C(1,0,0):d,m=v.clone().cross(g).normalize(),p=g.clone().cross(m);u&&(f+=l[u].distanceTo(l[u-1]));for(let _=0;_<=n;_++){let x=_/n*6.2832,y=Math.cos(x),b=Math.sin(x);h.copy(m).multiplyScalar(y).addScaledVector(p,b);let w=u*(n+1)+_;a.setXYZ(w,h.x,h.y,h.z),o.setXYZ(w,l[u].x+h.x*i,l[u].y+h.y*i,l[u].z+h.z*i),c.setXY(w,f*.1,_/n)}}o.needsUpdate=a.needsUpdate=c.needsUpdate=!0,this.e.visible=!0}},sn=(s,t,e=.4)=>n=>C(X(s.x,t.x,n),X(s.y,t.y,n)-e*4*n*(1-n),X(s.z,t.z,n)),hi=class{constructor(t,e,n=.026){let i=this.g=new Wt,r=new as([...Array(25)].map((a,c)=>{let l=c/24*6.2832*2;return C(Math.sin(l)*.085,.075+Math.sin(l*.5)*.018+c*.0012,Math.cos(l*.5)*.17)}),!1),o=new xt(new Fs(r,70,n,8),e);o.castShadow=!0,i.add(o),i.visible=!1,t.scene.add(i)}at(t,e,n){this.g.visible=n,this.g.position.copy(t),this.g.rotation.y=e}},fo=class{constructor(t,e="#E23B2E",n=.95,i=.55){let o=this.g=new On(n,i,14,4);o.translate(n/2,0,0);let a=o.attributes.position;for(let c=0;c<a.count;c++)a.setY(c,a.getY(c)*(1-a.getX(c)/n*.94));this.b=a.array.slice(),this.l=n,this.e=new xt(o,t.solid(Ut(e,{roughness:.8,side:ie}),{key:"cloth"})),this.e.castShadow=!0}set(t,e,n=1){let i=this.g.attributes.position,r=this.b;for(let o=0;o<i.count;o++){let a=r[o*3],c=a/this.l,l=Math.sin(c*7.5-e*9)*.12*c*n+Math.sin(c*13-e*13)*.035*c;i.setXYZ(o,a*(1-.05*c),r[o*3+1]-c*c*.16*(1.2-n),l)}i.needsUpdate=!0,this.g.computeVertexNormals(),this.e.rotation.y=-t}};var _f=(s,t=12,e)=>{let n=[],i=[],r=[];return s.forEach(([o,a,c,l=0],h)=>{for(let f=0;f<=t;f++){let d=f/t*6.2832,u=Math.cos(d),g=Math.sin(d);if(n.push(o,l+u*a,g*c),r.push(...e(h/(s.length-1),u)),h&&f){let v=h*(t+1)+f;i.push(v,v-t-2,v-1,v,v-t-1,v-t-2)}}}),{P:n,I:i,C:r}},oa=(s,t,...e)=>{let n=s.P.length/3;for(let i of e)s.P.push(...i),s.C.push(...t);for(let i=1;i<e.length-1;i++)s.I.push(n,n+i,n+i+1)},ks=class{constructor(t,e=42,n=[0,-2,0],i=[3,.6,2],r=3){let o=Bn(r*97+5),a=_f([...Array(13)].map((c,l)=>{let h=l/12,f=h<.8?Math.pow(Math.sin(Math.PI*Math.pow(h/.8,.62)),.75)*.06+.004:.012;return[.19-h*.36,f*1.25,f*.46]}),8,(c,l)=>{let h=l*.5+.5;return[X(.92,.24,h*h),X(.95,.34,h*h),X(.94,.38,h*h)]});oa(a,[.3,.36,.38],[-.15,0,0],[-.255,.085,0],[-.222,0,0],[-.255,-.085,0]),oa(a,[.3,.36,.38],[.075,.062,0],[.01,.094,0],[-.085,.062,0],[-.09,.04,0]),this.e=new Ge(Ue(a.P,a.I,a.C),t.solid(new be({vertexColors:!0,roughness:.26,metalness:.4,side:ie}),{key:"sch",vb:"vec3 transformed=position;{float b=.19-position.x;transformed.z+=sin(uT*9.+instanceMatrix[3].x*3.+instanceMatrix[3].z*2.-b*13.)*b*b*.42;}",vh:`uniform float uT;
`}),e),this.e.frustumCulled=!1,this.e.castShadow=!0,t.scene.add(this.e),this.at=n,this.r=i,this.q=[...Array(e)].map(()=>[o()*2-1,o()*2-1,o()*2-1,.8+o()*.8]),this.M=new zt,this.Q=new oe}set(t,e=this.at){let n=t*.23,[i,r,o]=e,a=this.r[0],c=this.r[2];this.q.forEach(([l,h,f,d],u)=>{let g=n+l*.35,v=i+Math.cos(g)*a*(1+f*.22),m=o+Math.sin(g)*c*(1+f*.22),p=Math.atan2(-Math.cos(g)*c,-Math.sin(g)*a);this.Q.setFromEuler(new Ve(0,p+Math.sin(t*2+u)*.12,0)),this.M.compose(C(v,r+h*this.r[1]+Math.sin(t*.8+u)*.05,m),this.Q,C(d,d,d)),this.e.setMatrixAt(u,this.M)}),this.e.instanceMatrix.needsUpdate=!0}},mo=class{constructor(t,e=5,n=[0,13,-14],i=11){this.c=n,this.r=i;let r=t.solid(Ut("#F4F6F5",{roughness:.8}),{key:"cloth"}),o=t.solid(new be({vertexColors:!0,roughness:.8,side:ie}),{key:"plain"}),a=t.solid(Ut("#E8A32B",{roughness:.6}),{key:"cloth"});this.a=[...Array(e)].map((c,l)=>{let h=new Wt,f=new xt(new le(1,14,10),r);f.scale.set(.24,.075,.08);let d=new xt(new le(.058,12,10),r);d.position.set(.25,.035,0);let u=new xt(new le(1,8,6),a);u.scale.set(.045,.014,.014),u.position.set(.32,.025,0);let g=new xt(Ue([-.2,0,-.03,-.2,0,.03,-.36,.005,.07,-.36,.005,-.07],[0,2,1,0,3,2]),r);h.add(f,d,u,g);let v=[1,-1].map(m=>{let p=new Wt,_=[],x=[],y=[];return[[0,.11,-.1,0],[.22,.12,-.09,.05],[.4,.09,-.1,.06],[.58,.02,-.1,.03],[.7,-.07,-.1,0]].forEach(([b,w,S,A],R)=>{for(let M of[w,S]){_.push(M,A,b*m);let E=R>3?.1:R>2?.45:.78;y.push(E,E,E*1.03)}if(R){let M=R*2;x.push(M,M-2,M-1,M,M-1,M+1)}}),p.add(new xt(Ue(_,x,y),o)),p.position.y=.03,h.add(p),p});return h.traverse(m=>{m.castShadow=!0}),h.userData.W=v,t.scene.add(h),h})}set(t){this.a.forEach((e,n)=>{let i=t*(.26+n*.013)+n*1.9,r=this.r*(1+.35*Math.sin(n*2.1)),[o,a,c]=this.c;e.position.set(o+Math.cos(i)*r,a+n*1.1+Math.sin(t*.5+n)*.7,c+Math.sin(i)*r*.8),e.rotation.set(0,-i-Math.PI/2,0);let l=B(.1,.6,Math.sin(t*.7+n*2)),h=.1+Math.sin(t*9+n)*.55*l;e.userData.W[0].rotation.x=-h,e.userData.W[1].rotation.x=h,e.rotation.x=.3})}},aa=class{constructor(t){let e=[[1.18,.012,.012,-.06],[1.14,.03,.032,-.058],[1.02,.038,.045,-.05],[.96,.055,.062,-.035],[.9,.115,.11,.01],[.8,.15,.145,.03],[.62,.19,.18,.03],[.38,.225,.205,.02],[.1,.235,.205,.01],[-.2,.205,.17,0],[-.5,.15,.115,-.01],[-.8,.095,.062,-.015],[-1.02,.055,.03,-.01],[-1.14,.026,.02,0]],n=_f(e,18,(o,a)=>{let c=B(-.45,.25,a+(o<.12?-.2:0)),l=B(-.05,.35,a)*(1-B(.35,.75,a))*.12;return[X(.8,.135,c)+l,X(.83,.185,c)+l,X(.86,.225,c)+l]}),i=[.115,.16,.2];oa(n,i,[.12,.22,.012],[.02,.36,.006],[-.13,.5,0],[-.12,.36,0],[-.17,.2,0]);for(let o of[1,-1])oa(n,i,[.58,-.1,o*.15],[.46,-.2,o*.34],[.26,-.27,o*.46],[.3,-.2,o*.32],[.36,-.13,o*.16]),oa(n,i,[-1.02,0,0],[-1.16,0,o*.18],[-1.34,0,o*.34],[-1.26,0,o*.14],[-1.22,0,0]);this.u={uB:{value:0},uR:{value:0}};let r=Ue(n.P,n.I,n.C);this.e=new xt(r,t.solid(new be({vertexColors:!0,roughness:.16,side:ie}),{key:"dol",env:1.2,u:this.u,vh:`uniform float uB,uR;
`,vb:"vec3 transformed=position;{float x=position.x;transformed.y-=uB*x*x*.42;transformed.y+=uR*step(x,0.)*x*x*.22;}"}));for(let o of[1,-1]){let a=new xt(new le(.018,10,8),t.solid(Ut("#06090b",{roughness:.05}),{key:"boat"}));a.position.set(.86,.02,o*.123),this.e.add(a)}this.e.castShadow=!0,this.e.frustumCulled=!1,t.scene.add(this.e)}swim(t,e,n,i=0){this.e.visible=!0,this.e.position.copy(t),this.e.rotation.set(0,e,i+Math.sin(n*5.2)*.05,"YXZ"),this.u.uB.value=.1*Math.sin(n*5.2+1),this.u.uR.value=Math.sin(n*5.2)*1.1}set(t,e,n,i=0){let o=((t+i)/2.6%1+1)%1,a=Math.floor((t+i)/2.6),c=(a+o)*7.2,l=.46,h=o<l?-.35+Math.sin(o/l*Math.PI)*1.75:-.35-Math.sin((o-l)/(1-l)*Math.PI)*.85,f=o<l?Math.cos(o/l*Math.PI)*1.75*Math.PI/l:-Math.cos((o-l)/(1-l)*Math.PI)*.85*Math.PI/(1-l),d=Math.atan2(f/2.6,7.2/2.6);return this.e.position.set(e.x+Math.cos(n)*c,h,e.z-Math.sin(n)*c),this.e.rotation.set(0,n,d*.92,"YXZ"),this.u.uB.value=o<l?.55*Math.sin(o/l*Math.PI):-.25*Math.sin((o-l)/(1-l)*Math.PI),this.u.uR.value=Math.sin(t*9+i*7)*(o<l?.25:.8),{k:o,air:l,p:this.e.position}}},zc=class{constructor(t){this.S=t,this.d=[new aa(t),new aa(t),new aa(t)];let e=this.n=84;this.e=new Ge(new le(1,6,5),t.solid(Ut("#EAF7FA",{roughness:.12}),{key:"boat"}),e),this.e.frustumCulled=!1,t.scene.add(this.e);let n=Bn(61);this.q=[...Array(e)].map(()=>[n()*6.283,.5+n()*1.5,1.2+n()*2.3,.01+n()*.024]),this.M=new zt,this.Q=new oe,this.off()}off(){for(let t of this.d)t.e.visible=!1;this.e.visible=!1,this.S.U.spn.value=0}set(t,e,n){this.e.visible=!0;let i=this.S.U.spl.value,r=[];this.d.forEach((a,c)=>{a.e.visible=!0;let l=c*.83,h=C(e.x+Math.sin(n)*(c-1)*1.7-Math.cos(n)*c*1.5,0,e.z+Math.cos(n)*(c-1)*1.7),{k:f,air:d}=a.set(t,h,n,l),u=2.6,g=Math.floor((t+l)/u),v=p=>C(h.x+Math.cos(n)*p*7.2,0,h.z-Math.sin(n)*p*7.2),m=f>d?[v(g+d),(f-d)*u,1]:[v(g-1+d),(f+1-d)*u,1];r.push(m,[v(g),f*u,.55])}),r.slice(0,6).forEach(([a,c,l],h)=>i[h].set(a.x,a.z,c,l)),this.S.U.spn.value=1;let o=this.n/6;for(let a=0;a<this.n;a++){let[c,l,h]=r[Math.floor(a/o)],[f,d,u,g]=this.q[a],v=u*l*h-4.9*l*l,m=v>-.05&&l<1.4?g*(.6+.6*h):0;this.M.compose(C(c.x+Math.cos(f)*(.12+d*l*.8),v,c.z+Math.sin(f)*(.12+d*l*.8)),this.Q,C(m,m*1.3,m)),this.e.setMatrixAt(a,this.M)}this.e.instanceMatrix.needsUpdate=!0}};var Mf=4.4,un=1.15,Vs=(s,t)=>-Mf+Math.sin(s*.29+1)*.09+Math.sin(t*.21+s*.1)*.11-B(-12,-60,t)*2.4,Gn={crew:{n:"צוות"},up:{n:"מבט מעל"},skip:{n:"סקיפר"}},Xh={anchor:"עוגן",din:"דינגי",rope:"זורק",deck:"סיפון",bow:"חרטום"},yf=(s,t,e)=>s.clone().lerp(t,e),ki=class{constructor(t,e={}){this.shot=0;let n=this.S=new(e.HD||ho)(t,e);if(this.o=e,this.R=Bn(5),this.yaw=this.pit=0,this.zoom=1,n.U.floor0.value=this.deep??-Mf,n.sunDir.set(.7,.66,.3).normalize(),n.sun.intensity=5.6,this.w=e.w||1,this.ev=e.ev||0,this.plain!==!1){let i=new On(170,110,90,70);i.rotateX(-Math.PI/2);let r=i.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getZ(o)-53;r.setXYZ(o,a,Vs(a,c),c)}i.computeVertexNormals(),this.sand=new xt(i,kh(n)),this.sand.receiveShadow=!0,n.scene.add(this.sand),this.hid=[this.sand]}else this.hid=[];n.mirror=i=>{for(let r of this.hid)r.visible=!i;this.P&&this.show(i?null:this.eyeP)},this.build(e),this.set(e.kind||"up",e.role)}bedAt(t,e){return Vs(t,e)}yachts(t){let e=this.S;this.nb=t.slice(0,this.o.low?4:6).map(([n,i,r,o,a,c,l=-1.5-i/2,h=0],f)=>{let d=vf(e,{L:i,B:r,hull:o,band:a,sail:c,mast:13.5+f%3*1.1,bimini:f%3?1:0});d.userData.p=[n,l,f,h],e.scene.add(d);let u=new fo(e,["#E23B2E","#2F6FB0","#F2B33D"][f%3],.8,.42);if(u.e.position.set(0,12.6+f%3*1.1,-i*.09),d.add(u.e),!h)for(let g of[-1,1]){let v=new Fe(e,.02,"#E9E2CF",12),m=C(n+g*1.9,un+.15,.42);this.H.userData.ring(n+g*1.9),v.set(sn(C(n+g*r*.36,1.25,-1.7),m,.1))}return{g:d,f:u}})}ours(t,e=1){let n=this.S,i=this.b=Nc();{let l=new Map;i.traverse(h=>{h.isMesh&&!l.has(h.material)&&l.set(h.material,h.material.userData.teak?n.solid(h.material,{key:"plank",col:"{float s=smoothstep(.40,.47,abs(fract(vO.x*8.)-.5));vec4 a=texture2D(tR,vO.xz*vec2(3.,.35)+floor(vO.x*8.)*.37);diffuseColor.rgb*=mix(1.,.30,s*step(abs(dFdx(vO.x))+abs(dFdy(vO.x)),.06))*(.78+.42*a.a);}"}):n.solid(h.material,{key:"boat",col:"diffuseColor.rgb*=.96+.06*texture2D(tR,vO.xz*.3+vO.y*.3).a;"})),h.isMesh&&(h.material.side||(h.material.side=0)),h.isMesh&&h.material.userData.canvas&&(h.material.metalness=-1)}),Vn(i,n)}n.scene.add(i);let r=n.solid(Ut("#2A5C94",{roughness:.42}),{key:"boat"}),o=n.solid(Ut("#EFEDE6",{roughness:.9}),{key:"cloth"});this.fd=[];for(let[l,h]of t){let f=new Wt,d=Wh(n,r),u=h>-3?3.62:X(3.62,3.05,(-h-3)/2);d.scale.setScalar(1.12),f.add(d,Vt(C(0,.44,0),C(-l*.13,1.55,0),.011,o,5)),Vn(f,n),f.position.set(l*u,.86,h),f.userData={q:l,y:.86},i.add(f),this.fd.push(f)}if(e)for(let l of[-1,1]){let h=new Wt,f=Wh(n,r);f.rotation.z=Math.PI/2,f.scale.setScalar(1.12),h.add(f,Vt(C(-.4,.05,0),C(-.4,.75,-.35),.011,o,5),Vt(C(.4,.05,0),C(.4,.75,-.35),.011,o,5)),Vn(h,n),h.position.set(l*2.62,.72,6.98),h.userData={y:.72},i.add(h),this.fd.push(h)}let a=n.solid(Ut("#DDE2E5",{roughness:.2,metalness:1}),{key:"boat"});if(i.add(Vt(C(-2.25,3.42,4.7),C(-2.25,6.9,4.7),.022,a,8)),this.fl=new fo(n,"#E23B2E",1.25,.66),this.fl.e.position.set(-2.25,6.5,4.7),i.add(this.fl.e),this.nb=this.nb||[],this.plain===!1)return;let c=n.solid(Ut("#E9E3D2",{roughness:.5}),{key:"boat"});n.scene.add(Vt(C(.4,un,9.4),C(.4,un+5.2,9.4),.045,c,10)),this.fq=new fo(n,"#2F6FB0",1.5,.8),this.fq.e.position.set(.4,un+4.75,9.4),n.scene.add(this.fq.e)}people(){this.o.low||this.alive();let t=this.S;this.P=[{shirt:"#E8641A",i:1,cap:1,pants:"#C9B88F",watch:1},{shirt:"#2A7F7A",i:2,pants:"#2B3A48",long:1},{shirt:"#F0BE3A",i:3,cap:"#20425F",pants:"#3B4A57"},{shirt:"#F3F0E6",i:0,cap:1,pants:"#22405A",collar:"#22405A",glass:1,beard:1,watch:1},{shirt:"#BD3463",i:0,pants:"#D8CDB4",hair:"#5A3A22",glass:1}].map(e=>new uo(t,e)),this.r1=new Fe(t,.026,"#F4F1E6",44),this.r2=new Fe(t,.026,"#F4F1E6",44),this.wr=[0,1].map(()=>new hi(t,this.r1.e.material,.017)),this.co=[0,1].map(()=>{let e=new Wt;for(let n=0;n<7;n++){let i=new xt(new He(.17-.008*n,.014,8,30),this.r1.e.material);i.position.set(.019*(n-3),-.15-.006*(n%3),0),i.rotation.set(.1*(n%2),Math.PI/2+.09*(n-3)+.05*(n%2),0),i.castShadow=!0,e.add(i)}return Vn(e,t),t.scene.add(e),e})}gangway(){let t=this.S,e=this.gw=new Wt,n=t.solid(Ut("#C69A63",{roughness:.8}),{key:"cloth"}),i=t.solid(Ut("#D6DBDE",{roughness:.3,metalness:.9}),{key:"boat"}),r=new xt(new ae(.46,.045,2.9),n);r.position.z=1.45,e.add(r);for(let o of[-1,1])e.add(Vt(C(o*.25,0,0),C(o*.25,0,2.9),.028,i,6));for(let o=0;o<8;o++){let a=new xt(new ae(.44,.02,.03),i);a.position.set(0,.03,.2+o*.35),e.add(a)}e.add(Vt(C(.25,0,.3),C(.25,.85,.3),.014,i,6),Vt(C(.25,0,2.4),C(.25,.85,2.4),.014,i,6),Vt(C(.25,.85,.3),C(.25,.85,2.4),.012,i,6)),e.traverse(o=>{o.castShadow=o.receiveShadow=!0}),t.scene.add(Vn(e,t))}ground(t=165){let e=this.S;this.a=Bh(e),e.scene.add(this.a);let{g:n,m:i}=this.lk=Vh(e,2);this.maxL=t,this.ch=new Ge(n,i,t);let r=new qt;for(let o=0;o<t;o++)this.ch.setColorAt(o,r.set(o*kn%10<.9&&o>40?"#E0560E":"#BDC1C0"));this.ch.castShadow=!0,this.ch.frustumCulled=!1,e.scene.add(this.ch),this.hid.push(this.ch)}finish(t,e){return{pull:B(e+.3,e+2,t),ropes:B(e+2.6,e+4.2,t),on:Yt((t-e-5)/1.5),tie:B(e+6.7,e+7,t),k:B(e+7.7,e+8.9,t),T0:e,still:t>e+2.1}}unload(t,e){return{on:1-Yt((t-e-2.7)/1.3),tie:t<e+2.3?1:0,k:1-B(e+.6,e+1.7,t),T0:e,still:t<e+4.3}}deckChain(t,e,n){let i=this.S;if(!this.dc){let{g:O,m:L}=this.lk;this.dc=new Ge(O,L,14),this.dc.castShadow=this.dc.receiveShadow=!0,this.dc.frustumCulled=!1,i.scene.add(this.dc),this.lr=[0,1].map(()=>new Fe(i,.011,"#F0A35E",26)),this.lw=new hi(i,this.lr[0].e.material,.015),this.lw.g.scale.set(.8,.8,.85)}let r=-5.09,o=-4.42,a=-3.7,c=2.075,l=2.075,h=2.115,f=1.99,d=t.k,u=.035*d,g=t.still?.12:(this.Lr||0)%(2*kn),v=C(0,l-.012*d,o-u),m=C(0,h,a),p=O=>{let L=Math.abs(r-o);if(O<L)return C(0,X(c,v.y,O/L),r+O*(1-u/L));let k=(O-L)/Math.abs(o-a),Y=k>1?1:k;return C(d*.085*Math.sin(Y*6.283)*(1-.2*Y),Math.max(f,X(v.y,m.y,Y)-d*.16*Math.sin(Y*3.1416)),X(v.z,m.z,Y)-(k>1,0)).add(C(0,k>1?-(k-1)*.7:0,k>1?(k-1)*.1:0))},_=1.36,x=new zt,y=new oe,b=C(0,1,0),w=C(0,0,0),S=C(1,1,1),A=.67%kn;for(let O=0;O<14;O++){let L=(t.still?A-kn*.5:-g)+O*kn;if(L<-.06||L+kn>_+.06)x.makeScale(0,0,0);else{let k=p(Math.max(0,L)),Y=p(L+kn);w.copy(Y).sub(k).normalize(),y.setFromUnitVectors(b,w),y.multiply(new oe().setFromAxisAngle(b,(O+(t.still?1:0))%2*1.5708+.02));let $=e(...k.add(Y).multiplyScalar(.5).toArray());x.compose($,y.premultiply(this.b.quaternion),S)}this.dc.setMatrixAt(O,x)}this.dc.instanceMatrix.needsUpdate=!0;let R=e(.46,2.075,-3.56),M=e(v.x+.01,v.y+.02,v.z),E=e(v.x-.01,v.y-.035,v.z+.02),I=Yt(t.on*2),z=Yt(t.on*2-1),P=X(.1,.004,d);if(this.lr[0].e.visible=I>.02,this.lr[1].e.visible=z>.02,I>.02){let O=sn(R,M,P);this.lr[0].set(L=>{let k=O(L*I);return k.y=Math.max(k.y,e(0,1.965,k.z-this.b.position.z).y),k})}if(z>.02){let O=sn(E,e(.46,2.075,-3.48),P*1.4);this.lr[1].set(L=>{let k=O(L*z);return k.y=Math.max(k.y,e(0,1.962,k.z-this.b.position.z).y),k})}this.lw.at(R.clone().add(C(0,-.085,.02)),this.b.rotation.y,t.tie>.5)}bowEnd(t,e,n,i,r){let o=n-e.T0,a=B(4.2,4.9,o)*(1-B(9.3,10,o)),c=this.S.time.value;t.pose(o<4.2?{l:[.35,.1,.4],r:[1.05,.05,.1],lean:.32,nod:.3}:o<7.1?{l:[.98,.02,.42],r:[1.02+.08*Math.sin(c*5),-.02,.36],lean:.72,crouch:.62,wide:.12}:o<9.1?{l:[.35,.1,.4],r:[1.15,.02,.15],lean:.4,crouch:.25,nod:.35}:o<11?{l:[.1,.12,.25],r:[2.7,.2,.15]}:i.idle),r(t,X(.72,1.06,a),1.93,X(-4.15,-3.62,a),a*1.42)}bowOff(t,e,n,i){let r=n-e.T0,o=this.S.time.value;t.pose(r<1.8?{l:[.35,.1,.4],r:[1.15,.02,.15],lean:.4,crouch:.25,nod:.35}:r<4.2?{l:[.98,.02,.42],r:[1.02+.08*Math.sin(o*5),-.02,.36],lean:.72,crouch:.62,wide:.12}:{l:[.1,.12,.25],r:[2.7,.2,.15]}),i(t,1.06,1.93,-3.62,1.42)}endSays(t){return[[t,t+1.8,3,"סקיפר","״מתיחה אחרונה!״"],[t+1.9,t+3.1,2,"עוגן","״השרשרת מתוחה!״"],[t+6.7,t+7.6,2,"עוגן","״קשור לברווז!״"],[t+7.7,t+8.8,2,"עוגן","״מורידים קצת!״"],[t+8.9,t+10.6,2,"עוגן","״הכננת נחה!״"]]}endLines(t,e){return[[t,"מתיחה אחרונה. קודם אוספים עוד קצת שרשרת בכננת."],[t+2.4,"ואז עוברים חבל אחרי חבל ומותחים מה שהתרופף."],[t+4.4,"חבל דק עובר בטבעת אחת של השרשרת ונקשר לברווז שליד הכננת."],[t+7.6,"נגיעה קטנה בהורדה, והחבל הדק מחזיק במקום הכננת."],...e]}chain(t,e){this.Lr=t;let n=Math.min(this.maxL,Math.floor(t/kn)),i=new zt,r=new oe,o=C(0,1,0),a=C(0,0,0),c=e(0);for(let l=0;l<this.maxL;l++){if(l<n){let h=e((l+1)*kn);a.copy(h).sub(c).normalize(),r.setFromUnitVectors(o,a),r.multiply(new oe().setFromAxisAngle(o,l%2*1.5708)),i.compose(c.clone().add(h).multiplyScalar(.5),r,C(this.fat||1,1.12,this.fat||1)),c=h}else i.makeScale(0,0,0);this.ch.setMatrixAt(l,i)}this.ch.instanceMatrix.needsUpdate=!0}anchorAt(t,e,n,i,r,o,a){let l=o-5.12-.4,h=Yt((t-e)/(n-e)),f=this.bedAt(0,l)+.44,d=a(0,1.95,-5.12),u=t<e?1.95-.55:X(1.95-.55,f,h<.14?h*h/.14*.9:X(.126,1,(h-.14)/.86)),g=X(0,-1.25,B(e-.1,e+.4,t))*(1-B(n-.05,n+.5,t)),v=B(i-4.2,i-1.6,t);this.a.position.set(0,u-v*.3-(t>n?.17*B(n,n+.4,t)*(1-v):0),t<e?d.z-.4:l),this.a.rotation.set(g+v*.28,0,1.1*B(n-.2,n+.5,t)*(1-v),"YXZ"),this.a.updateMatrixWorld();let m=this.a.userData.eye.clone().applyMatrix4(this.a.matrixWorld),p=Math.max(.02,d.z-m.z),_=Math.min(m.y,f+.2),x=d.y-_;if(t<n){let A=d.distanceTo(m);return this.chain(A,R=>m.clone().lerp(d,R/Math.max(.01,A)))}let y=x+p,b=Math.hypot(p,x)*1.045,w=X(y,Math.min(y,b),B(i-3.7,i,t)*.55+.45*r),S=sa(w,p,x);this.chain(w,A=>{let[R,M]=S(A),E=m.z+R,I=this.bedAt(0,E)+.035;return C(X(m.x,d.x,Yt(R/p)),Math.max(I,_+M-(M<.05?.2:0)),E)})}size(t,e,n=1){this.S.size(t,e,n)}set(t,e){let n=this.S.cam,i=this.constructor.ROLE||["rope"];this.kind&&this.shot&&(this.cut={p:n.position.clone(),q:n.quaternion.clone(),f:n.fov,at:this.S.time.value,wet:n.position.y<0}),this.kind=t,this.role=e&&i.includes(e)?e:this.role||i[0],this.sunny();let r=t==="up";for(let o of[this.r1,this.r2,this.r3,this.r4])o&&(o.r=r?.017:.0115)}sunny(){let t=this.ev||0;this.S.hour(t,t>.5?this.EVE||[.72,.2,-.62]:this.SUN||[.42,.74,.42])}shoot(){let t=this.S,e=t.cam,n=this.cut,i=t.time.value;if(n){let r=B(0,1.15,i-n.at),o=e.position.y<0;if(r>=1||i<n.at||n.wet!==o)this.cut=null;else{let a=n.p.distanceTo(e.position);e.position.lerpVectors(n.p,e.position.clone(),r),e.position.y+=Math.sin(r*Math.PI)*Math.min(2.6,a*.16),e.quaternion.slerpQuaternions(n.q,e.quaternion.clone(),r);let c=X(n.f,e.fov,r);e.fov=c,e.updateProjectionMatrix(),this.eyeP=null,this.show(null)}}this.shot=1,t.focus(this.far1||8),t.draw(),n&&this.cut&&(e.fov=-1)}turn(){this.w*=-1,this.shot=0,this.cut=null}say(t){let e,n=this.lines(this.w);for(let i of n)(t>=i[0]||!e)&&(e=i);return e}says(){return[]}metres(t,e,n,i,r,o){let a=[],c=0;for(let l=e;l<n&&c<i.length;l+=.05)t(l)>=i[c]&&(a.push([l,0,r,o,`${i[c]} מטר!`]),c++);return a.forEach((l,h)=>l[1]=a[h+1]?Math.min(a[h+1][0],l[0]+1.7):l[0]+1.5),a}place(t,e,n,i,r=0,o=0){let a=this.b;return a.position.set(t,e,n),a.rotation.set(r,i,o),a.updateMatrixWorld(!0),(c,l,h)=>C(c,l,h).applyMatrix4(a.matrixWorld)}wind(t,e){this.fl.set(e+this.b.rotation.y,t),this.fq?.set(e+.06,t+2);for(let{g:n,f:i}of this.nb){let[r,o,a,c]=n.userData.p;n.position.set(r+Math.sin(t*.5+a*2)*.04,Math.sin(t*.95+a*1.7)*.03,o),n.rotation.set(Math.sin(t*.9+a)*.005,c,Math.sin(t*.7+a*2.2)*.016),i.set(e+c+Math.sin(t*.6+a)*.1,t+a*1.3)}}fenders(t,e,n=t){this.fd.forEach((i,r)=>{let{q:o,y:a}=i.userData,c=B(e+r%4*.32,e+1+r%4*.32,t);i.visible=c>.01,i.position.y=X(a+1.35,a,c),i.rotation.z=o?-o*(1-c)*.9+Math.sin(n*1.7+r)*.02:0})}poses(t){this.live?.(t);let e=0,n=Math.sin(t*1.6)*.03,i=this.pose={hold:e?{l:[.8+n,-.16,.95],r:[.86+n,-.02,.82]}:{l:[.62,.1,1.05],r:[.55,.1,1]},idle:{l:[.06+n,.12,.25],r:[.06-n,.12,.25],look:Math.sin(t*.4)*.3},tie:{l:[.62,.02,.55],r:[.62+.12*Math.sin(t*6),.02,.55],lean:.85,crouch:.55,wide:.12},haul:r=>{let o=Math.sin(r*3.2);return{l:[.85+.25*o,.05,.85-.35*o],r:[.75-.25*o,.05,.95+.35*o],lean:-.1-.08*o,crouch:.22,wide:.14}}};if(e)for(let r of["hold","idle","tie"])i[r].wrist=.55;return i.throw=r=>r<-1.1?{...i.hold,lean:.04}:r<-.25?(o=>({l:[X(.62,.8,o),.15,.7],r:[X(.55,-1.05,o),X(.1,.55,o),.35],twist:X(0,-.55,o),lean:.02}))(B(-1.1,-.25,r)):r<.12?(o=>({l:[X(.8,.3,o),.2,.5],r:[X(-1.05,1.75,o),X(.55,.15,o),.1],twist:X(-.55,.45,o),lean:X(.02,.22,o),step:.2*o}))(B(-.25,.12,r)):null,i.work=(r,o,a,c)=>i.throw(r-o)||(r<a+.2?{l:[.9,.15,.3],r:[1.2,.2,.2],lean:.1}:r<c-.7?i.haul(r):r<c+.5?i.tie:i.idle),i}quay(t,e,n,i,r,o,a,c=e){let l=B(...r,e),h=X(n,i,l),f=l>.02&&l<.98,d=Math.max(0,...o.map(v=>B(v-.9,v-.1,e)*(1-B(v+.2,v+.5,e)))),u=a.some(([v,m])=>e>v&&e<m),g=h>0?1:-1;return t.pose(f?{step:Math.sin(c*7)*.42,l:[Math.sin(c*7)*.5,.1,.4],r:[-Math.sin(c*7)*.5,.1,.4]}:d>.05?{l:[X(.2,1.75,d),.12,.25],r:[X(.2,1.85,d),.12,.2],lean:-.06}:u?this.pose.tie:e>o[0]-5&&e<o[0]-1?{l:[.1,.1,.3],r:[2.6,.35+Math.sin(c*5)*.25,.2]}:this.pose.idle),[h,f,u,g]}line(t,e,n,i,{T:r,t:o=r,h:a,c,k:l,cl:h,po:f,ph:d,side:u=1,end:g=.045}){let v=n.hand(1);if(e.visible=r<a,r<a){e.position.copy(v),t.set(sn(h,v.clone().add(C(0,-.12,0)),.55));return}let m=d.hand(1);if(r<c){let b=(r-a)/(c-a);return(!this[i]||r-a<.04)&&(this[i]=v.clone()),this.fly(t,h,this[i],m,b,.62,n.hand(0))}if(r>=c+.75)return this.back(t,n,d,h,h.clone().add(C(-u*.1,-.01,-.16)),f,{T:r,t:o,h:a,c,k:l,side:u,end:g});let p=B(c+.15,c+.75,r),_=m.clone().lerp(f,p),x=B(l-1,l,r),y=X(.62,g,x)+.012*Math.sin(o*1.6);this.knot(t,h,_,f,p,y,u,r<l-.6?n.hand(0).lerp(n.hand(1),.5):null,B(l-.9,l-.6,r))}fly(t,e,n,i,r,o,a){let c=e;a&&(c=a,t=(f=>({set:d=>f.set(u=>u<.16?sn(e,a,.16)(u/.16):d((u-.16)/.84))}))(t));let l=n.clone().lerp(i,r);l.y+=o*4*r*(1-r);let h=Yt(n.distanceTo(i)/5,.6,1.6);return t.set(f=>{let d=c.clone().lerp(l,f);return d.y+=Math.sin(f*Math.PI)*(o*.9*r*(1-r)*4*(.3+f)-.3*(1-r)-.25*r*h)+Math.sin(f*19-r*9)*.06*(1-r*.5)*Math.sin(f*Math.PI),d.x+=Math.sin(f*13-r*7)*.1*Math.sin(f*Math.PI),d}),l}knot(t,e,n,i,r,o,a,c,l=0){let h=c?c.clone().lerp(e,l):e;c&&(t=(f=>({set:d=>f.set(u=>u<.14?sn(e,h,.16*(1-l))(u/.14):d((u-.14)/.86))}))(t)),t.set(f=>{if(f>.82&&r>.98){let u=(f-.82)/.18*6.6+(a>0?1:2),g=.155;return C(i.x+Math.cos(u)*g,i.y-.12-.018*u,i.z+Math.sin(u)*g)}let d=f/(r>.98?.82:1);return sn(h,r>.98?yf(i,h,.03).add(C(0,-.12,0)):n,o)(d)})}loopAt(t,e,n,i,r,o,a,c=0,l=1.25,h){let f=typeof i=="function"?i:()=>i,d=_=>{let x=f(_);return C(e.x+Math.cos(_)*x,e.y+c,e.z+Math.sin(_)*x)},u=Math.atan2(t.z-e.z,t.x-e.x),g=d(u+r*l),v=d(u+r*(6.2832-l)),m=(_,x,y,b)=>{let w=sn(_,x,y)(b);return h&&(w.y=Math.max(w.y,h(w.x,w.z))),w},p=_=>_<.38?m(t,g,o,_/.38):_<.62?d(u+r*X(l,6.2832-l,(_-.38)/.24)):m(v,n,a,(_-.62)/.38);return p.L=[t.distanceTo(g),(6.2832-2*l)*f(u+3.14),v.distanceTo(n)],p}loop(t,...e){t.set(this.loopAt(...e))}slip(t,e,...n){let i=this.loopAt(...n),[r,o,a]=i.L,c=(r+o+a)*(1-e);if(c<.05){t.e.visible=!1;return}let l=h=>h<r?i(.38*h/r):h<r+o?i(.38+.24*(h-r)/o):i(.62+.38*(h-r-o)/a);t.set(c>r+o?h=>h<.62?i(h):l(X(r+o,c,(h-.62)/.38)):c>r?h=>h<.6?l(r*h/.6):l(X(r,c,(h-.6)/.4)):h=>l(c*h))}back(t,e,n,i,r,o,{T:a,t:c,h:l,c:h,k:f,side:d,end:u=.05}){let g=h+.75,v=Math.max(g+.35,f-.8),m=B(f-.9,f,a),p=Yt((a-g)/(v-g)),_=n.hand(1).lerp(e.hand(0),p);_.y+=.5*4*p*(1-p);let x=B(f-.45,f,a);this.loop(t,i,o,_.lerp(r,x),.165,d>0?-1:1,X(.34,u,m)+.01*Math.sin(c*1.6),X(.3+.35*p*(1-p)*4,u,m)+.01*Math.sin(c*1.4+1),-.12)}sterns(t,e,n,i,r){let o=this.w,[a,c,,,l]=this.P,h=this.pose,f=(v,m,p,_,x)=>{let y=n(m,p,_);v.at(y.x,y.y,y.z,x+i)},d=v=>m=>f(m,v*2.66,1.77,5.32,Math.PI),u=v=>n(v*3.09,1.86,5.35),g=v=>v>0?this.post.s:this.post.p;if((!r.a0||t<r.a0)&&(a.pose(t<r.h1-1.1?h.hold:h.work(t,r.h1,r.c1,r.k1)),d(o)(a)),(!r.b0||t<r.b0)&&(c.pose(t<r.k1-.6?h.hold:h.work(t,r.h2,r.c2,r.k2)),d(-o)(c)),!r.q0||t<r.q0){let[v,m,p,_]=this.quay(l,t,o*3.75,-o*3.75,[r.k1+.4,r.h2-.9],[r.c1,r.c2],[[r.c1+.3,r.k1-.5],[r.c2+.3,r.k2-.4]],e);l.at(v,un+.005,p?1.12:1.25,m?o>0?Math.PI/2:-Math.PI/2:p?_*.9:0)}this.line(this.r1,this.co[0],a,"e1",{T:t,t:e,h:r.h1,c:r.c1,k:r.k1,cl:u(o),po:g(o),ph:l,side:o,end:r.end}),this.line(this.r2,this.co[1],c,"e2",{T:t,t:e,h:r.h2,c:r.c2,k:r.k2,cl:u(-o),po:g(-o),ph:l,side:-o,end:r.end}),this.wr[0].at(u(o).add(C(0,-.02,0)),i,t>r.k1),this.wr[1].at(u(-o).add(C(0,-.02,0)),i,t>r.k2)}floorAt(t,e){return e>0?un:0}alive(){let t=this.S,e=[new ks(t,26,[4.6,-2.1,-9],[2.6,.5,4]),new ks(t,22,[-4.4,-1.7,-3.4],[1.6,.4,2.2],9)],n=this.gulls=new mo(t),i=[[{shirt:"#F2E3C6",i:1,pants:"#5B7F95",cap:1},-20,1,8.2,0],[{shirt:"#7FB7C9",i:2,pants:"#E9E1CC",hair:"#6B4F33"},-20.7,1,7.6,.4]].map(([r,o,a,c,l])=>({p:new uo(t,r),x:o,d:a,z:c,o:l}));this.live=r=>{if(e.forEach((o,a)=>o.set(r+a*7)),n.set(r),(this.nn=(this.nn||0)+1)&1)for(let{p:o,x:a,d:c,z:l,o:h}of i){let f=r*6.2+h;o.pose({step:Math.sin(f)*.42,l:[Math.sin(f)*.42,.1,.35],r:[-Math.sin(f)*.42,.1,.35],look:Math.sin(r*.6+h)*.3}),o.at(a+c*r*1.05,un+.005,l,c>0?-Math.PI/2:Math.PI/2)}}}helm(t,e,n){let i=this.P[3],r=t(1.15-.1*n,3.44,2.02-.05*n);i.pose({l:[X(.92,.35,n),.1,.45],r:[X(.35,-.55,n),.14,.4],twist:.25*n,look:.35*n}),i.at(r.x,r.y,r.z,e+n*2.55)}behind(t,e,n,i={}){let r=this.P[t];this.eyes(r,this.head(r),this.gaze(e,n,this.head(r)),i.light??13,i.side??1,i.back??(t===3?1.75:2.3),i.lift??(t===3?-.24:.5))}ramp(t,e,n){this.gw.visible=t>.01;let i=e(-n*2.62,1.34,6.45);this.gw.position.copy(i);let r=.75-i.z,o=Yt(r/2.9,.8,1.25);this.gw.scale.z=o,this.gw.rotation.set(X(-1.35,Math.atan2(i.y-(un+.16),r),t),0,0)}aim(t,e,n=13){let i=t.clone().sub(e),r=t.y>.3?1:0,o=i.length()*this.zoom*(1+.24*r),a=Math.atan2(i.x,i.z)+this.yaw,c=Yt(Math.asin(i.y/i.length())+this.pit*.8+.17*r,this.low??-.1,1.4),l=C(e.x+Math.sin(a)*Math.cos(c)*o,e.y+Math.sin(c)*o,e.z+Math.cos(a)*Math.cos(c)*o);t.y>.3&&(l.y=Math.max(l.z>-.4?un+.9:.5,l.y)),this.far1=o,l.z>12.4&&(l.z=12.4);let h=this.S.cam;h.position.copy(l),h.lookAt(e),this.fov(this.wide||0),this.eyeP=null,this.show(null),this.S.light(C(e.x*.5,.5,Yt(e.z+2,-40,-3)),n)}path(t,e,n){let i=ds(t,e);this.aim(C(i(1,0),i(1,1),i(1,2)),C(i(2,0),i(2,1),i(2,2)),n)}fov(t){let e=this.S.cam,n=e.aspect>1?44:52;Math.abs(e.fov-n-t)>.001&&(e.fov=n+t,e.updateProjectionMatrix())}show(t){for(let e of this.P)e.hide(e===t)}head(t){let e=t.stand;return C(e.x,e.y+1.66-.62*Math.min(1.2,e.c),e.z)}eyes(t,e,n,i=11,r=1,o=2.15,a=.42){let c=n.clone().sub(e),l=Math.max(.6,c.length()),h=Math.atan2(c.x,c.z)-this.yaw*.9,f=Math.asin(c.y/c.length()),d=Yt((t===this.P[3]?Math.max(f*.55,-.17):f)-this.pit*.7,-1.35,1.2),u=C(Math.sin(h)*Math.cos(d),Math.sin(d),Math.cos(h)*Math.cos(d)),g=this.S.cam,v=Yt((this.zoom-.55)/.45,0,1)+Math.max(0,this.zoom-1)*1.5,m=o*v,p=m<.75;this.eyeP=p&&t?t:null,this.show(this.eyeP),g.position.set(e.x-Math.sin(h)*m+Math.cos(h)*r*.62*Math.min(1,v),e.y+a*Math.min(1,v)+Math.max(0,v-1)*(t===this.P[3]?.55:2),e.z-Math.cos(h)*m-Math.sin(h)*r*.62*Math.min(1,v)),g.position.y=Math.max(g.position.y,(this.floorAt?.(g.position.x,g.position.z)??0)+.55);{if(v>1&&Math.abs(r)>1.1){let x=Math.sign(r)*Math.min(3.2,(v-1)*1.5);g.position.x+=Math.cos(h)*x,g.position.z-=Math.sin(h)*x}let _=e.clone().addScaledVector(u,Math.max(l*(Math.abs(r)>1.1?.62:1),2.4));v>1&&t!==this.P[3]&&_.lerp(C(e.x,e.y-.7,e.z),Math.min(.62,(v-1)*.42)),g.lookAt(_)}this.far1=Math.max(4,l+m),this.fov(8),this.S.light(C(Yt(e.x,-9,9),.5,Yt(e.z,-40,-3)),i)}gaze(t,e,n){let i=0;for(;i<t.length-1&&e>=t[i+1][0];)i++;let r=t[i],o=t[i-1];if(!o)return r[1].clone();let a=B(r[0],r[0]+(r[2]||.8),e);if(!n)return yf(o[1],r[1],a);let c=o[1].clone().sub(n),l=r[1].clone().sub(n),h=Math.atan2(c.x,c.z),f=(Math.atan2(l.x,l.z)-h)%6.2832;f>Math.PI&&(f-=6.2832),f<-Math.PI&&(f+=6.2832);let d=h+f*a,u=X(Math.asin(c.y/c.length()),Math.asin(l.y/l.length()),a),g=X(c.length(),l.length(),a);return C(n.x+Math.sin(d)*Math.cos(u)*g,n.y+Math.sin(u)*g,n.z+Math.cos(d)*Math.cos(u)*g)}end(){this.S.end()}};var bf=-9.1,Vx=-8.55,xo=1.3,_n=3.1,Tn=11.2,vo=12,_o=13,Cn=14.6,go=17,qh=18,Vi=19.2,gr=20.8,we=21,Qn=32.4,yo=37.4,xr=class extends ki{build(t){let e=this.S;this.H=po(e,t),this.post=this.H.userData.post,this.yachts([[-7.35,11.6,3.7,"#F3F1EA","#24507A","#24507A"],[7.45,12.4,3.9,"#F5F3EC","#7A2F2A","#E9E1CC"],[-12.4,10.4,3.5,"#1F3E5C","#E9E1CC","#E9E1CC"],[12.6,11,3.6,"#F3F1EA","#2F7F78","#2F7F78"],[-17.6,12.6,3.9,"#F3F1EA","#24507A","#A8432F"],[17.8,10.8,3.6,"#EDE7D8","#3A3A3A","#24507A"]]),this.ours([[-1,-1.5],[-1,.7],[-1,2.9],[1,-1.5],[1,.7],[1,2.9]]),this.people(),this.gangway(),this.ground()}lines(t){let e=t>0?"ימין":"שמאל";return[[0,"הסקיפר: ״נכנסים אחורה. כולם לעמדות!״"],[xo-.1,"״עוגן למטה!״ הרחק מהרציף, מול המקום שלנו."],[_n+.4,"נסוגים לאט, והשרשרת יוצאת איתנו."],[6.4,"פנדרים בצדדים ומאחור, לפני שמתקרבים לשכנים."],[9.4,`הדגל מראה: הרוח מ${e}.`],[vo-.9,`לכן חבל ${e} ראשון. זורקים מעל מי שמחכה.`],[_o+.3,"במרינה תמיד לייזי: החבל מקיף את העמוד, והקצה חוזר אלינו."],[Cn+.4,"את הקשר עושים כאן, על הברווז שבסירה. עכשיו החבל השני, באותה דרך."],[Vi+.3,"שני הקצוות אצלנו, ולכן ביציאה משחררים בלי לרדת לרציף."],...this.endLines(we,[[Qn-.3,"קשורים! רק עכשיו מורידים את הכבש.","ok"]])]}says(t){let e=t>0?"ימין":"שמאל",n=t>0?"שמאל":"ימין",i=this.Z0??-37,r=a=>X(i,bf,B(_n,Tn,a)),o=a=>{for(let c=_n;c<Tn;c+=.05)if(r(c)>-a-7)return c;return Tn};return[[0,1.1,3,"סקיפר","״לעמדות!״"],[xo-.2,_n-.2,3,"סקיפר","״עוגן למטה!״"],[_n,_n+1.4,2,"עוגן","״בקרקעית!״"],...this.metres(a=>6+r(a)-i,_n+1.4,Tn,[10,15,20,25],2,"עוגן"),[o(10),o(10)+1.2,0,"ירכתיים","״10 מטר לרציף!״"],[o(5),o(3.2),0,"ירכתיים","״5!״"],[o(3.2),Tn-.5,0,"ירכתיים","״3!״"],[Tn-.4,Tn+.7,0,"ירכתיים","״עצור!״"],[vo-1,vo+.3,3,"סקיפר",`״זרוק ${e}!״`],[Cn-.1,Cn+1.5,0,"ירכתיים",`״${e} קשור!״`],[go-1,go+.3,3,"סקיפר",`״זרוק ${n}!״`],[Vi-.1,Vi+1.5,1,"ירכתיים",`״${n} קשור!״`],...this.endSays(we),[Qn-.4,Qn+1.8,3,"סקיפר","״קשורים! אפשר לרדת.״"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P;n.time.value=e,this.poses(e);let o=this.Z0??-37,a=B(_n,Tn,t),c=B(Vi,gr,t),l=this.finish(t,we),h=X(X(o,bf,a),Vx,c)-.28*l.pull+.05*l.k,f=B(7,_o+.4,t)*(1-B(_o+.6,Cn,t)),d=-i*.62*f,u=this.place(d,Math.sin(e*1.05)*.025,h,i*.035*f,Math.sin(e*1.05+.6)*.004,Math.sin(e*.8)*.007),g=this.b.rotation.y,v=(i>0?Math.PI:0)+Math.sin(e*.7)*.13+i*.22;this.wind(e,v),this.fenders(t,6.3,e),this.anchorAt(t,xo,_n,Tn,c,o,u),this.deckChain(l,u,e);let m=(w,S,A,R,M)=>{let E=u(S,A,R);w.at(E.x,E.y,E.z,M+g)},p=this.pose,_=r[0],x=r[1],y=r[4];r[2].pose(t<_n+.5?{l:[.35,.1,.4],r:[1.05,.05,.1],lean:.32,nod:.3}:t<Tn?{l:[.1,.12,.3],r:[1.5+Math.sin(e*2)*.05,.5,.1],lean:.1,nod:.15,twist:-.25}:p.idle),t>we?this.bowEnd(r[2],l,t,p,m):m(r[2],.72,1.93,-4.15,0);let b=B(3,4,t)*(1-B(gr,gr+1.8,t));if(this.helm(u,g,b),this.sterns(t,e,u,g,{h1:vo,c1:_o,k1:Cn,h2:go,c2:qh,k2:Vi,end:X(.045,.012,l.ropes)}),t>we+2.4&&t<we+4.6)for(let[w,S]of[[_,i],[x,-i]])w.pose(t<we+3.9?p.haul(t*1.2):p.tie),m(w,S*2.66,1.77,5.32,Math.PI);if(this.ramp(B(Qn-1.2,Qn,t),u,i),n.U.wash.value.set(d,h,B(_n,_n+.8,t)*(1-B(Tn-.4,Tn+.8,t))+.55*B(gr-1.2,gr-.7,t)*(1-B(gr,gr+.8,t)),0),this.kind==="skip")return this.behind(3,[[0,u(0,1,-16)],[3,C(0,1.4,1),1.6],[6.2,u(-i*4.4,1,4)],[8,u(i*4.4,1,4)],[9.4,u(-2.25,6,4.7),.8],[11,u(i*3.2,1.4,9),.9],[Cn+.6,C(0,1.4,2),1],[go-.6,u(-i*3.2,1.4,9),.9],[Vi+.5,u(0,.8,-14),1.6],[we+2.6,u(-i*3,1.4,8),1.2],[we+4.8,u(0,.6,-12),1.2],[Qn-.6,C(0,1.6,3),1.6]],t),this.shoot();if(this.kind==="crew"&&this.role==="anchor")return this.behind(2,[[0,u(0,.9,-11)],[xo-.6,u(0,.3,-6.7),.7],[_n+1,u(0,-.4,-9.5),1.2],[Tn+.2,u(i*3.6,2,7),1.6],[Cn+1,u(0,.2,-10),1.6],[Vi-.6,u(0,-.2,-8.5),1],[we+4.4,u(.05,1.95,-4),.8],[Qn-.6,u(0,1.4,-14),1.6]],t),this.shoot();if(this.kind==="crew"){let w=B(Cn+.5,Cn+1.7,t),S=this.head(_).lerp(this.head(x),w);S.y+=Math.sin(w*Math.PI)*.25;let A=this.head(y).add(C(0,-.85,0)),R=w>.5?-i:i;return this.eyes(w>.5?x:_,S,this.gaze([[0,C(0,2.2,2)],[6.2,u(i*4.3,.2,2.5)],[7.9,C(i*1.5,1.4,0)],[9.3,u(-2.25,6.3,4.7),.6],[10.6,A,.7],[_o+.5,C(i*3.2,1.5,.7),.5],[Cn-.9,u(i*3.05,1.75,5.7),.6],[Cn+.5,C(0,1.6,1.2),.6],[Cn+1.5,A,.7],[qh+.5,C(-i*3.2,1.5,.7),.5],[Vi-.9,u(-i*3.05,1.75,5.7),.6],[Vi+.8,C(0,1.7,3),.9],[Qn-1.4,u(-i*2.4,1.1,8.2),.8],[Qn+1.2,C(-i*1,3.2,12),1.4]],t,S),13,X(i,-i,w)*1.6,1.75,-.02),this.shoot()}this.path([[0,[13,9.5,-54],[0,1.2,-31]],[xo+.2,[6.4,3,-47.5],[0,.7,-41.6]],[_n+.6,[9.8,4.2,-44],[0,1.2,-34]],[7,[i*9.2,3.4,-29],[i*1.4,1.5,-21]],[9.2,[i*4.2,3.3,3.8],[i*.1,3.9,-13]],[Tn,[i*7.4,3.3,4.6],[i*2.6,2.3,-3.8]],[vo+.4,[i*9,3.2,3.4],[i*3.1,2.15,-1.5]],[Cn+.1,[i*8.2,3,3.6],[i*3,1.85,-1.3]],[(Cn+go)/2,[i*.6,4.3,7.4],[0,2,-3.6]],[go-.2,[-i*7.6,3.3,4.8],[-i*2.8,2.1,-1.8]],[Vi,[-i*8.4,3,3.5],[-i*3,1.85,-1.3]],[we+1.2,[-i*7,3.6,-21],[0,1.2,-13]],[we+2.4,[-i*6.6,3.4,-20.4],[0,1.3,-12.2]],[we+3.6,[-i*7.6,3.2,4],[-i*2.6,1.7,-2]],[we+5,[-1.7,3.7,-14.9],[.14,2,-12.5]],[we+7.2,[-1.5,3.6,-14.8],[.12,2,-12.6]],[we+9.6,[-1.8,3.8,-15.1],[.14,2,-12.6]],[Qn+.7,[-i*6.8,3.7,4.4],[-i*1.8,1.5,-2.6]],[(Qn+yo)/2+.3,[-i*11.6,10.4,-9.5],[0,1.2,-6.5]],[yo,[-i*9.5,8.6,-27.5],[0,1,-7.5]]],t,X(13,17,B(Qn-1,yo,t))),this.shoot()}};Object.assign(xr,{TIE:null,KIND:Gn,ROLE:["anchor","rope"],views:1,ENTER:{anchor:.4,rope:9.6},END:yo,STOPS:[.7,2.2,7.2,10.4,12.6,17.7,we+1,we+3.4,we+6,we+7.3,we+9.4,Qn+.5,yo-.4],AT:{hit:_n,in:xo+.5,go:0,pull:Cn-.8,lay:[_n+.4,Tn-1],more:[[vo,"call"],[_o+.6,"cleat"],[qh+.6,"cleat"],[we+.4,"chain"],[we+4.2,"cleat"],[we+6.8,"cleat"],[we+7.8,"chain"]]},first:"up",title:"נכנסים למרינה",wait:"נכנסים למרינה",warm:[2,9,13,we+6,yo+1]});var wf=-27,Sf=-8.7,Gx=-9.1,vr=-31,_r=1,Ri=7.8,yr=8.8,ca=9.8,fs=11.2,Oc=12.6,Yh=13.6,Gs=14.9,We=15.7,ti=16.8,ui=17.4,Mo=21.2,Rn=21.6,ps=25,dn=25.9,di=1.5,Hn=28.2,ms=30.2,Bc=33.6,Hx=(s,t,e,n)=>{let i=new ae(s,t,e,22,14,22).toNonIndexed(),r=i.attributes.position,o=C(0,0,0),a=[s/2,t/2,e/2];for(let l=0;l<r.count;l++){o.fromBufferAttribute(r,l);let h=o.toArray(),f=.13,d=h.map((_,x)=>Math.sign(_)*Math.max(0,Math.abs(_)-a[x]+f)),u=Math.hypot(...d)||1,g=h.map((_,x)=>Math.sign(_)*Math.min(Math.abs(_),a[x]-f)+d[x]/u*Math.min(u,f)),v=Math.sin(g[0]*5+n)*Math.sin(g[1]*6+1)*Math.sin(g[2]*5.5+n*2)*.05+Math.sin(g[0]*17+g[2]*13)*Math.sin(g[1]*19+n)*.014,m=Math.max(0,Math.sin(g[0]*3.1+n)*Math.sin(g[2]*2.7+g[1]*3)-.55)*.16*(u>.02?1:0),p=1+v-m;r.setXYZ(l,g[0]*p,g[1]*p,g[2]*p)}i.deleteAttribute("uv"),i.deleteAttribute("normal");let c=Dc(i,.001);return c.computeVertexNormals(),c},la=class extends ki{build(t){let e=this.S;this.H=po(e,t),this.post=this.H.userData.post,this.yachts([[-7.35,11.6,3.7,"#F3F1EA","#24507A","#24507A"],[7.45,12.4,3.9,"#F5F3EC","#7A2F2A","#E9E1CC"],[12.6,11,3.6,"#F3F1EA","#2F7F78","#2F7F78"],[-12.4,10.4,3.5,"#1F3E5C","#E9E1CC","#E9E1CC"],[-17.6,12.6,3.9,"#F3F1EA","#24507A","#A8432F"],[17.8,10.8,3.6,"#EDE7D8","#3A3A3A","#24507A"]]),this.ours([[-1,-1.5],[-1,.7],[-1,2.9],[1,-1.5],[1,.7],[1,2.9]]),this.people(),this.gangway();let n=e.solid(Ut("#8E8B7C",{roughness:1}),{key:"conc",col:"{vec4 a=texture2D(tR,vW.xz*.7+vW.y*.6),b=texture2D(tR,vW.xy*2.1);diffuseColor.rgb*=.55+.5*a.a+.2*b.b;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.15,.05),smoothstep(.40,.70,a.b+.25*smoothstep(-.2,.6,normalize(vNormal).y))*.85);vec4 e=texture2D(tR,vW.xz*4.3+vW.y*3.1);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.52,.44),smoothstep(.74,.80,e.b)*.7);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.16,.17),smoothstep(.66,.76,b.a)*.45);}",nor:"{vec2 r=texture2D(tR,vW.xz*1.6+vW.y*1.3).xy*2.-1.,r2=texture2D(tR,vW.xy*5.+vW.z*3.).xy*2.-1.;normal=normalize(normal+vec3(r*.55+r2*.45,0.));}"}),i=e.solid(Ut("#5B4A3A",{roughness:.8,metalness:.5}),{key:"iron"}),r=Vs(0,vr);this.block=C(0,r+.72,vr);let o=new Wt;for(let a of[0,-7.4,7.5]){let c=Vs(a,vr),l=new xt(Hx(1.7,1.1,1.7,a+3),n);l.position.set(a,c+.12,vr),l.rotation.y=a*.07+.12;let h=new xt(new ge(.05,.05,.3,10),i);h.position.set(a,c+.72,vr),o.add(l,h)}o.traverse(a=>{a.castShadow=a.receiveShadow=!0}),e.scene.add(o),this.hid.push(o),this.thin=[0,1].map(()=>new Fe(e,.012,"#C9BE93",40)),this.tail=[0,1].map(()=>new Fe(e,.012,"#A9A578",30)),this.fat=[0,1].map(()=>new Fe(e,.034,"#777350",56));for(let a of[...this.fat,...this.tail,...this.thin])this.hid.push(a.e);this.shell=new Ge(new Ai(.034,1),e.solid(Ut("#26282B",{roughness:.35}),{key:"boat"}),220),this.shell.castShadow=!0,this.shell.frustumCulled=!1,e.scene.add(this.shell),this.hid.push(this.shell);for(let a of[-7.35,7.45])for(let c of[-1,1]){let l=new Fe(e,.03,"#777350",30);l.set(sn(C(a+c*.35,1.15,-13),C(a*1.01+c*.2,Vs(a,vr)+.8,vr),.5)),this.hid.push(l.e)}this.wb=[0,1].map(()=>new hi(e,this.fat[0].e.material,.03)),this.H.userData.ring(1.35),this.H.userData.ring(-1.35)}lines(t){let e=t>0?"ימין":"שמאל";return[[0,"הסקיפר: ״כאן יש מורינג, אז לא מורידים עוגן.״"],[_r+1.6,"נסוגים לאט אל הרציף. הפנדרים כבר בחוץ."],[yr-1.4,`קודם מאחור: חבל ${e}, בצד הרוח.`],[fs+.2,"שני החבלים לייזי: מקיפים את העמוד וחוזרים. קושרים בלוז, עוד לא מותחים."],[We-.2,"עכשיו לוקחים מהרציף את החבל הדק."],[ui-.1,"הולכים איתו לחרטום, והחבל עובר מחוץ למעקה. המדחף עומד."],[Rn-.1,"מושכים עד שעולה החבל העבה. יש עליו צדפים, ולכן עובדים בכפפות."],[Rn+2,"החבל העבה קשור לגוש בטון על הקרקעית, וזה מה שמחזיק מלפנים."],[dn-.2,"קושרים אותו לברווז ועושים אותו דבר בצד השני."],[Hn-.2,"כל החבלים קשורים. עכשיו מותחים ומשפרים."],[ms-.2,"קשורים! אפשר להוריד את הכבש.","ok"]]}says(t){let e=t>0?"ימין":"שמאל",n=t>0?"שמאל":"ימין",i=r=>{for(let o=_r;o<Ri;o+=.05)if(X(wf,Sf,B(_r,Ri,o))>-r-7)return o;return Ri};return[[0,2.2,3,"סקיפר","״העוגן נשאר למעלה!״"],[i(10),i(5)-.1,0,"ירכתיים","״10 מטר!״"],[i(5),i(3),0,"ירכתיים","״5!״"],[i(3),Ri-.5,0,"ירכתיים","״3!״"],[Ri-.4,Ri+.4,0,"ירכתיים","״עצור!״"],[yr-.4,yr+.6,3,"סקיפר",`״זרוק ${e}!״`],[fs-.1,fs+1.3,0,"ירכתיים",`״${e} קשור, בלוז!״`],[Gs-.1,We-.1,1,"ירכתיים",`״${n} קשור, בלוז!״`],[We,ti+.2,4,"רציף","״קחו את החבל הדק!״"],[Rn+.1,Rn+1.7,0,"חרטום","״מושכים!״"],[ps-1.4,ps,0,"חרטום","״החבל העבה אצלי!״"],[dn-.1,dn+1.3,0,"חרטום",`״${e} קשור!״`],[dn+di-.1,dn+di+1.2,1,"חרטום",`״${n} קשור!״`],[Hn,ms-.6,3,"סקיפר","״עכשיו מותחים!״"],[ms-.3,ms+2,3,"סקיפר","״קשורים! אפשר לרדת.״"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P,o=this.kind==="crew";n.time.value=e,this.poses(e);let a=B(_r,Ri,t),c=B(Hn,Hn+1.4,t),l=X(X(wf,Sf,a),Gx,B(dn,dn+2,t))+.35*c,h=B(5,ca+.4,t)*(1-B(ca+.6,fs,t)),f=-i*.5*h,d=this.place(f,Math.sin(e*1.05)*.025,l,i*.03*h,Math.sin(e*1.05+.6)*.004,Math.sin(e*.8)*.007),u=this.b.rotation.y;this.wind(e,(i>0?Math.PI:0)+Math.sin(e*.7)*.13+i*.22),this.fenders(t,-1,e);let g=(w,S,A,R,M)=>{let E=d(S,A,R);w.at(E.x,E.y,E.z,M+u)},v=this.pose,m=r[0],p=r[1],_=r[4];r[2].pose({...v.idle,crouch:0}),g(r[2],0,2.16,-2.6,Math.PI*0);let x=B(1,2,t)*(1-B(Gs,We,t));this.helm(d,u,x),this.gw.visible=!1,n.U.wash.value.set(f,l,B(_r,_r+.8,t)*(1-B(Ri-.4,Ri+.8,t))+.45*B(Hn,Hn+.4,t)*(1-B(Hn+1.2,Hn+2,t)),0);let y=[i,-i],b=(w,S,A)=>{let R=B(ui,Mo,A),M=X(5.32,-4.75,R),E=S*(R<.12?X(2.66,3.02,R/.12):R>.88?X(3.02,2.62,(R-.88)/.12):3.02),I=1.77+.15*R,z=R>.02&&R<.98,P=Math.sin(A*6.2)*.34*(z?1:0),O=S>0?1:-1;if(A<ui){let k=B(We,ti,A);return w.pose({l:[X(.2,.85,k),.1,.25],r:[X(.2,.95,k),.05,.2],lean:X(0,.42,k),crouch:.25*k}),g(w,S*2.66,1.77,5.32,Math.PI)}if(A<Rn-.2){let k=B(ui,ui+.5,A);return w.pose({l:[.75,.05,.75],r:[.62,.12,.85],step:P,twist:-O*.35,lean:.08}),g(w,E,I,M,X(Math.PI,0,k)*O)}let L=-O*.62;w.pose(A<ps?v.haul(A*1.25):A<dn+.6?v.tie:v.idle),g(w,S*2.62,1.92,-4.75,A<ps?L*.6:(A<dn+.6,0))};if(this.sterns(t,e,d,u,{h1:yr,c1:ca,k1:fs,h2:Oc,c2:Yh,k2:Gs,a0:We,b0:We+di,q0:Gs+.3,end:X(.3,.04,c)}),t>=We&&b(m,y[0],t),t>=We+di&&b(p,y[1],t-di),t>=Gs+.3){let w=B(Gs+.3,We-.3,t),S=B(We-.4,We+.5,t)*(1-B(ti-.1,ti+.4,t)),A=B(ti+.3,We+di-.05,t),R=B(We+di-.3,We+di+.5,t)*(1-B(ti+di-.1,ti+di+.4,t)),M=X(X(-i*3.75,i*1.9,w),-i*1.9,A),E=w<.98?1:A>.02&&A<.98?-1:0;_.pose(E?{step:Math.sin(e*7)*.42,l:[Math.sin(e*7)*.5,.1,.4],r:[-Math.sin(e*7)*.5,.1,.4]}:S+R>.05?{l:[X(.2,1.15,S+R),.05,.2],r:[X(.2,1.2,S+R),.05,.15],lean:.3*(S+R)}:v.idle),_.at(M,un+.005,.95,E?-E*i*Math.PI/2:0)}if(this.lines2(t,e,d,m,p,_),this.ramp(B(ms-1.2,ms,t),d,i),this.kind==="skip")return this.behind(3,[[0,d(0,1,-14)],[1.2,C(0,1.4,1),1.6],[4,d(-i*4.4,1,4)],[5.6,d(i*4.4,1,4)],[yr-1,d(i*3.2,1.4,9),.9],[Oc-.6,d(-i*3.2,1.4,9),.9],[Gs+.4,C(i*1.6,1.4,1),1],[ui+.6,d(i*3.4,1.6,-3),1.4],[Mo-.6,d(i*2.8,1.4,-8),1.2],[dn+.8,d(-i*2.8,1.4,-8),1.3],[Hn,d(0,1,-12),1.2],[ms-.4,C(0,1.6,3),1.6]],t),this.shoot();if(o){let w=this.head(m),S=this.head(_).add(C(0,-.85,0)),A=d(i*3.4,.3,-9.5);return this.eyes(m,w,this.gaze([[0,C(0,2.2,2)],[3.4,d(i*4.3,.2,2.5)],[4.9,C(i*1.5,1.4,0)],[yr-1.4,S,.7],[ca+.5,C(i*3.2,1.5,.7),.5],[fs-.9,d(i*3.05,1.75,5.7),.6],[fs+.4,d(-i*2.6,2.3,5.3),.7],[Yh,C(-i*3.4,1.9,1),.7],[We-1,C(i*1.9,1.3,.9),.7],[ui-.1,d(i*3.6,1.5,-3),.8],[Mo-1.4,d(i*3.6,.9,-8.5),1],[Rn,A,.6],[ps-.2,d(i*2.7,1.7,-5.9),.5],[dn+.7,d(-i*2.6,2.2,-5.2),.9],[Hn,C(0,2.2,2),1.6]],t,w),13,i*X(1.6,-1.45,B(ui-.4,ui+1.4,t)),1.8,X(-.02,.3,B(ui,Mo,t))),this.shoot()}this.path([[0,[i*10.5,5.4,-40],[0,1.6,-24]],[4.4,[i*9.6,3.6,-20],[i*1,1.5,-12]],[Ri,[i*7.4,3.3,4.6],[i*2.6,2.3,-3.8]],[fs+.1,[i*8.2,3,3.6],[i*3,1.85,-1.3]],[(fs+Oc)/2,[i*.6,4.3,7.4],[0,2,-3.6]],[Oc+.1,[-i*7.6,3.3,4.8],[-i*2.8,2.1,-1.8]],[Gs,[-i*7,3.3,4.9],[-i*2.2,1.9,-1.4]],[We,[i*7,3.5,6],[i*2.2,1.7,-.8]],[ui+.2,[i*8.4,3.2,-1.6],[i*2.6,1.7,-4.2]],[Mo,[i*8.6,3.3,-19.4],[i*2.4,1.5,-13]],[Rn+1.4,[i*7.6,2.6,-20.4],[i*2.2,1.1,-14]],[Rn+2.3,[i*6.6,-1.3,-29.5],[i*.8,-2.4,-24]],[dn-.4,[i*4.4,-2.7,-36.4],[0,-3,-28]],[dn+.5,[i*2.6,-2.3,-36.6],[0,-3.3,-30]],[dn+1.8,[-i*7,3,-22.6],[-i*1.8,1.4,-14]],[Hn,[-i*7.8,3.6,-20],[-i*1.6,1.5,-12]],[ms,[-i*8.4,5.4,5.4],[0,1.4,-7]],[ms+1,[-i*8.2,5,5.2],[0,1.4,-6]],[Bc,[-i*11,9.6,-29],[0,.6,-9]]],t,X(13,17,B(Hn,Bc,t))),this.shoot()}lines2(t,e,n,i,r,o){let a=this.w,c=new zt,l=new oe,h=0;[[a,0,i],[-a,di,r]].forEach(([f,d,u],g)=>{let v=t-d,m=C(f*1.35,un+.15,.44),p=this.block.clone().add(C(f*.16,0,.06)),_=n(f*2.67,2.05,-5.35),x=m,y=B(We-.1,We+.55,v),b=B(ti-.25,ti+.05,v);o&&v>We-.1&&v<ti+.1&&(x=m.clone().lerp(o.hand(1),y)),u&&v>ti-.25&&(x=x.clone().lerp(u.hand(0),b));let w=B(ps,dn,v);u&&v>ps&&(x=u.hand(0).lerp(_,w)),this.wb[g].at(_.clone().add(C(0,-.09,0)),this.b.rotation.y,w>.97);let S=B(Rn,Rn+1.5,v),A=B(Rn+1.4,ps,v)*.8+.2*B(Hn,Hn+1.4,t),R=p.clone().sub(x),M=Math.hypot(R.x,R.z),E=X(.8,0,B(ui,Rn+1.5,v)*.55+.45*S),I=P=>{let O=x.clone().lerp(p,P),L=P*M,k=Vs(O.x,O.z)+.05,Y=k+(x.y-k)*Math.exp(-Math.pow(L/X(1.1,3.2,B(Mo,Rn+1,v)),1.35)),$=O.y-X(1.2,.3,A)*4*P*(1-P)*.5+Math.sin(e*1.05-P*2)*.02,nt=(1-A)*Math.sin(P*17+g*2)*.42*Math.sin(P*3.14);return O.y=X(X(k,Y,1-B(.86,1,P)),Math.max(k,$),B(0,.7,A))+(1-A)*B(.9,1,P)*(p.y-k)*.9,O.x+=nt,O.z+=nt*.3,O};this.thin[g].e.visible=E>.01,E>.01&&this.thin[g].set(P=>I(P*E)),this.fat[g].set(P=>I(E+(1-E)*P));let z=v>ti-.2;if(this.tail[g].e.visible=z,z){let P=I(Math.max(.02+.33*B(Rn+1,ps,v),E));this.tail[g].set(O=>{let L=m.clone().lerp(P,O),k=Vs(L.x,L.z)+.05;return L.y=Math.max(k,X(L.y,Math.max(k,-1.9),Math.pow(Math.sin(O*3.14),.45))),L.x+=Math.sin(O*9+g)*.25*Math.sin(O*3.14),L})}for(let P=0;P<110;P++){let O=E+(1-E)*((P+.5)/110),L=I(O),k=P*2.4;L.x+=Math.cos(k)*.036,L.y+=Math.sin(k)*.036,l.set(Math.sin(k*3),Math.cos(k),Math.sin(k),1).normalize();let Y=.55+.75*(Math.sin(P*7.7)*.5+.5);c.compose(L,l,C(Y*.8,Y*1.3,Y*.8)),this.shell.setMatrixAt(h++,c)}}),this.shell.instanceMatrix.needsUpdate=!0}};Object.assign(la,{KIND:Gn,ROLE:["rope"],views:1,ENTER:{rope:7.4},END:Bc,STOPS:[.7,5.5,10.2,14,16.5,19.5,22.6,25.4,27.4,33.2],AT:{hit:-1,in:-1,go:0,pull:Rn,lay:[_r,Ri-1],lay0:"wash",more:[[yr,"call"],[ca+.6,"cleat"],[Yh+.6,"cleat"],[ti,"rope"],[dn,"cleat"],[dn+di,"cleat"]]},first:"up",title:"נקשרים במורינג",wait:"נכנסים למורינג",warm:[2,9,24,Bc+1]});var vs=8.6,Hs=9,xs=10,Pn=11.6,Gi=13.2,ha=14.2,rn=15.6,Mr=18.2,ua=19.2,on=20.5,br=24.2,da=25.2,gs=26.5,Wi=27.4,Hi=30.6,fa=34.4,bo=[.4,-1.5,8.6,-8.6],Wx=.25,pa=class extends ki{build(t){let e=this.S;this.H=po(e,{...t,posts:[-19,-13.5,13.5,19,...bo]}),this.po=bo.map(i=>C(i,un+.38,.62));let n=-Math.PI/2;this.yachts([[17.2,11.6,3.7,"#F3F1EA","#24507A","#24507A",-2.25,n],[-17.6,12.4,3.9,"#F5F3EC","#7A2F2A","#E9E1CC",-2.35,n],[31,11,3.6,"#1F3E5C","#E9E1CC","#2F7F78",-2.2,n],[-32,10.8,3.6,"#EDE7D8","#3A3A3A","#A8432F",-2.2,n]]),this.ours([[1,-5.55],[1,-4.55],[1,-2.3],[1,-.1],[1,2],[1,4.3]],0),this.people(),this.r3=new Fe(e,.026,"#F4F1E6",40),this.r4=new Fe(e,.026,"#F4F1E6",40),this.wr.push(new hi(e,this.r1.e.material,.017),new hi(e,this.r1.e.material,.017))}lines(t){return[[0,"הסקיפר: ״הפעם נעמדים עם הצד לרציף.״"],[1.5,"הרציף בצד ימין, אז כל הפנדרים בימין, בגובה הרציף."],[3.1,"שני פנדרים בחרטום: אחד בקצה ואחד בפינה שעליה הסירה מסתובבת."],[5.4,"מתקרבים לאט, בזווית קטנה. החרטום מגיע ראשון."],[Hs-1,"החבל הראשון: מהחרטום אחורה. זה הספרינג הקדמי."],[xs+.8,"גם הספרינג לייזי: מקיף את העמוד וחוזר אלינו. הוא עוצר את הסירה."],[Gi-1.1,"עכשיו מהירכתיים קדימה: הספרינג האחורי."],[rn+.3,"עכשיו לא נוסעים קדימה ולא אחורה. קושרים חבל חרטום, כדי שגם לא נתרחק."],[on+.4,"וחבל ירכתיים, מאותה סיבה."],[Wi-.3,"מתיחה אחרונה: עוברים חבל אחרי חבל ומותחים מה שהתרופף."],[Hi,"ארבעה חבלים, והסירה לא זזה. קשורים!","ok"]]}says(){return[[0,1.9,3,"סקיפר","״פנדרים בימין!״"],[4.4,6,0,"חרטום","״5 מטר לרציף!״"],[6,7.2,0,"חרטום","״3!״"],[7.2,vs,0,"חרטום","״1!״"],[Hs-.7,Hs+.4,3,"סקיפר","״ספרינג קדמי!״"],[Pn-.1,Pn+1.4,0,"חרטום","״קשור!״"],[Gi-.9,Gi+.4,3,"סקיפר","״ספרינג אחורי!״"],[rn-.1,rn+1.4,1,"ירכתיים","״קשור!״"],[Mr-1,Mr+.3,3,"סקיפר","״חבל חרטום!״"],[on-.1,on+1.4,0,"חרטום","״חרטום קשור!״"],[br-1,br+.3,3,"סקיפר","״חבל ירכתיים!״"],[gs-.1,gs+1.2,1,"ירכתיים","״ירכתיים קשור!״"],[Wi-.1,Wi+1.5,3,"סקיפר","״מתיחה אחרונה!״"],[Hi-.5,Hi+.7,0,"חרטום","״הכול מתוח!״"],[Hi+.8,Hi+3,3,"סקיפר","״סיימנו!״"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P;n.time.value=e,this.poses(e);let o=Yt((t-.4)/(vs-.4)),a=1-(1-o)*(1-o)*(1-o*.25),c=B(vs+.4,Pn,t),l=Wx*(1-c)*(.6+.4*B(1,5,t)),h=.16*Math.sin(B(Pn+.2,Gi+1.2,t)*Math.PI),f=X(-34,-.75,a)+.75*B(vs,xs+1,t)-h*2,d=X(-15,-5.02,a)+X(0,1.26,c),u=this.place(f,Math.sin(e*1.05)*.022,d,-Math.PI/2-l,Math.sin(e*1.05+.6)*.004,Math.sin(e*.8)*.006),g=this.b.rotation.y;this.wind(e,(i>0?Math.PI:0)+Math.sin(e*.7)*.13+i*.22),this.fenders(t,1.7,e);let v=(at,tt,ct,yt,Tt)=>{let N=u(tt,ct,yt);at.at(N.x,N.y,N.z,Tt+g)},m=this.pose,[p,_,,,x]=r,y=-Math.PI/2,b=u(2.67,2.02,-5.35),w=u(3.09,1.86,5.35);r[2].pose(m.idle),v(r[2],-.6,2.16,-2.5,-.5);let S=B(.5,2,t)*(1-B(Wi-1,Wi,t));r[3].pose({l:[.92,.1,.45],r:[.35,.12,.5],twist:-.35*S,look:-.5*S}),v(r[3],1.15,3.44,2.02,0),n.U.wash.value.set(0,-60,0,0);let A=(at,tt=0)=>v(at,2.45,1.9,-4.35,X(Math.PI+.75,y+.35,tt)),R=(at,tt=0)=>v(at,2.62,1.77,4.75,X(-.8,y-.3,tt));if(p.pose(t<Hs-1.1?m.hold:t<rn+.8?m.work(t,Hs,xs,Pn):t<Mr-1.1?m.hold:m.work(t,Mr,ua,on)),A(p,B(rn,rn+1,t)),_.pose(t<Gi-1.1?m.hold:t<on+.8?m.work(t,Gi,ha,rn):t<br-1.1?m.hold:m.work(t,br,da,gs)),R(_,B(on+.6,on+1.6,t)),t>Wi&&t<Hi-.4)for(let[at,tt]of[[p,A],[_,R]])at.pose(t<Hi-1?m.haul(t*1.1+(at===_?1.3:0)):m.tie),tt(at,1);let M=[bo[0]+.75,bo[1]-.75,bo[2]-.75,bo[3]+.75],E=[[Pn-.2,Gi-1],[rn-.1,Mr-.9],[on-.1,br-.9]],I=[xs,ha,ua,da],z=[Pn,rn,on,gs],P=M[0],O=0;E.forEach(([at,tt],ct)=>{let yt=B(at,tt,t);P=X(P,M[ct+1],yt),yt>.01&&yt<.99&&(O=Math.sign(M[ct+1]-M[ct]))});let L=Math.max(...I.map(at=>B(at-.9,at-.1,t)*(1-B(at+.2,at+.5,t)))),k=I.some((at,tt)=>t>at+.3&&t<z[tt]-.3),Y=Math.sin(e*8);x.pose(O?{step:Y*.45,l:[Y*.5,.1,.4],r:[-Y*.5,.1,.4]}:L>.05?{l:[X(.2,1.75,L),.12,.25],r:[X(.2,1.85,L),.12,.2],lean:-.06}:k?m.tie:t>4&&t<vs-1?{l:[.1,.1,.3],r:[2.6,.35+Math.sin(e*5)*.25,.2]}:m.idle);let $=I.findIndex((at,tt)=>t<z[tt]+.2),nt=[-.75,.7,-.5,.5][Math.max(0,$)];x.at(P,un+.005,k?1.12:1.25,O?-O*Math.PI/2:k?[.9,-.9,-.9,.9][Math.max(0,$)]:nt);let rt=(at,tt,ct,yt,Tt,N,pt,et,mt)=>this.line(at,tt,ct,yt,{T:t,t:e,h:N,c:pt,k:et,cl:mt,po:this.po[Tt],ph:x,side:1,end:X(.05,.012,B(Wi+.4,Hi-.6,t))}),ft=this.co[0],K=this.co[1],H={visible:0,position:C(0,0,0)};rt(this.r1,ft,p,"e1",0,Hs,xs,Pn,b),rt(this.r2,K,_,"e2",1,Gi,ha,rn,w),t>rn+.8?rt(this.r3,ft,p,"e3",2,Mr,ua,on,b.clone().add(C(0,.02,0))):this.r3.set(()=>C(0,-9,0)),t>on+.8?rt(this.r4,K,_,"e4",3,br,da,gs,w.clone().add(C(0,.02,0))):this.r4.set(()=>C(0,-9,0));let V=[Pn,rn,on,gs],lt=[b,w,b,w];if(this.wr.forEach((at,tt)=>at.at(lt[tt].clone().add(C(0,(tt>1?.035:0)-.05,0)),g,t>V[tt])),this.kind==="skip")return this.behind(3,[[0,u(0,1,-14)],[2,u(4.5,1.2,-7),1.4],[vs-1.6,u(4.2,1.4,-6),1],[xs+.6,u(4,1.3,-4.4),.8],[Gi-.6,u(4,1.3,5),1.6],[rn+.6,u(4,1.3,-7),1.8],[on+.6,u(4,1.3,6.5),1.8],[Wi,u(5,2,-6),1.8]],t,{side:-1}),this.shoot();if(this.kind==="crew"){let at=B(Pn+.4,Pn+1.6,t)*(1-B(rn+.3,rn+1.6,t))+B(on+.4,on+1.8,t),tt=this.head(p).lerp(this.head(_),at),ct=this.head(x).add(C(0,-.8,0)),yt=Tt=>this.po[Tt].clone().add(C(0,.5,.2));return tt.y+=Math.sin(at*Math.PI)*.4,this.eyes(at>.5?_:p,tt,this.gaze([[0,C(6,1.6,1)],[2.4,u(4.2,.3,-2.6)],[4.4,C(4,1.6,1.4)],[Hs-1.6,ct,.7],[xs+.5,yt(0),.5],[Pn-1,b.clone().lerp(yt(0),.25),.6],[Pn+.6,ct,1],[ha+.5,yt(1),.5],[rn-1,w.clone().lerp(yt(1),.25),.6],[rn+.6,ct,1],[ua+.5,yt(2),.5],[on-.9,b.clone().lerp(yt(2),.3),.6],[on+.6,ct,1],[da+.5,yt(3),.5],[gs-.9,w.clone().lerp(yt(3),.3),.6],[gs+.6,C(3,2,1),1.4]],t,tt),13,-1),this.shoot()}this.path([[0,[-21,8.4,-37],[-33,1.4,-14]],[4.2,[1.5,3.6,5.8],[-10,2.4,-7]],[vs,[10.4,3.2,4.8],[3.2,2.2,-2.4]],[xs+.2,[8.4,3,4.6],[2.6,2,-1.8]],[Pn,[7,2.9,5],[1.6,1.9,-1.6]],[Gi-.5,[-8,3,4.8],[-2.8,2,-1.6]],[rn,[-7.2,2.9,4.8],[-2.4,1.9,-1.6]],[Mr-.4,[12.8,3.1,4.8],[6.2,2,-1.3]],[on,[12.2,3,4.8],[6.4,1.9,-1.1]],[br-.5,[-13,3.1,4.8],[-6.4,2,-1.3]],[gs,[-12.2,3,4.8],[-6.4,1.9,-1.1]],[Wi+1.6,[-9,4.2,7.2],[-3.5,1.6,-1.6]],[Hi-.6,[7.6,3.8,6.8],[3,1.7,-1.6]],[fa,[.6,7.4,9.6],[0,1.2,-2]]],t,X(13,16,B(Hi,fa,t))),this.shoot()}};Object.assign(pa,{KIND:Gn,ROLE:["rope"],views:1,ENTER:{rope:7.6},END:fa,STOPS:[.8,2.8,6.6,9.6,11.4,14.8,19.8,25.8,Wi+1.6,fa-.4],AT:{hit:vs+.5,in:-1,go:0,pull:Pn-.8,lay:[.4,vs-1],lay0:"wash",more:[[Hs,"call"],[xs+.6,"cleat"],[ha+.6,"cleat"],[ua+.6,"cleat"],[da+.6,"cleat"]]},first:"up",title:"עומדים לצד הרציף",wait:"לונג סייד",warm:[2,9,16,fa+1]});var Ef=(s,t)=>Math.sin(s*.31+1.3)*Math.cos(t*.27+.4)*.5+Math.sin(s*.83+t*.61)*.25+Math.sin(s*1.9-t*1.6+2)*.13,Xi=s=>1.2+Math.sin(s*.21+.6)*1.1+Math.sin(s*.57)*.5-Math.pow(Math.max(0,Math.abs(s)-13)/9,1.7)*7,fn=(s,t)=>{let e=t-Xi(s),n=B(12,30,Math.abs(s));if(e<0){let c=-e;return-(5.9*(1-Math.exp(-c*X(.115,.26,n)))+Math.min(3.2,c*.03))+Ef(s*.7,t*.7)*.22*B(0,6,c)}let i=X(.16,.62,n),r=e*i+Math.pow(Math.max(0,e-X(5.5,1.5,n)),1.05)*X(.34,.22,n),o=17+7*Math.sin(s*.043+.8)+4*Math.sin(s*.11+t*.02);return o*(1-Math.exp(-r/o))+Ef(s,t)*B(1,9,e)*1.1+Math.sin(s*.16+t*.09)*B(8,26,e)*1.7};function Af(s,t={}){let e=new Wt,n=Bn(77);{let d=t.low?100:140,u=t.low?90:120,g=[],v=[];for(let _=0;_<=u;_++)for(let x=0;x<=d;x++){let y=x/d*2-1,b=_/u,w=Math.sign(y)*Math.pow(Math.abs(y),1.55)*130,S=b<.62?X(-150,-14,Math.pow(b/.62,.62)):X(-14,95,Math.pow((b-.62)/.38,1.7));if(g.push(w,fn(w,S),S),x&&_){let A=_*(d+1)+x;v.push(A,A-d-2,A-1,A,A-d-1,A-d-2)}}let m=s.solid(new be({color:"#fff",roughness:1,side:ie}),{key:"cove",env:.85,col:`vec3 wn=inverseTransformDirection(normalize(vNormal),viewMatrix);if(!gl_FrontFacing)wn=-wn;vec4 a=texture2D(tR,vW.xz*.033),b=texture2D(tR,vW.xz*.21),c=texture2D(tR,vW.xz*1.3),e=texture2D(tR,vW.xz*.52+.3);float h=vW.y,sl=clamp(wn.y,0.,1.);
    vec3 sand=vec3(.66,.565,.40)*(.82+.30*c.a),peb=mix(vec3(.62,.58,.50),vec3(.40,.37,.32),smoothstep(.35,.75,c.b))*(.75+.5*c.a),lime=mix(vec3(.62,.585,.51),vec3(.36,.33,.28),b.a*.8)*(.62+.62*c.a),soil=mix(vec3(.36,.25,.15),vec3(.52,.44,.30),b.b),bush=mix(vec3(.042,.082,.030),vec3(.145,.180,.075),clamp(c.b*.7+e.a*.55-.12,0.,1.));bush=mix(bush,vec3(.34,.29,.15)*(.7+.5*c.a),smoothstep(.50,.72,a.a*.45+e.b*.55)*.75);
    float weed=smoothstep(.60,.70,a.b*.6+b.b*.45)*smoothstep(-1.6,-3.0,h)*.92;vec3 g=mix(sand,vec3(.055,.085,.045)*(.6+c.a),weed);float st=smoothstep(.62,.40,sl);g=mix(g,lime*.8,st*step(h,0.));
    vec3 up=mix(peb,lime,smoothstep(.55,1.6,h+b.a*1.2));float gr=smoothstep(2.0,4.2,h+a.b*2.2)*smoothstep(.52,.72,sl+e.b*.25)*smoothstep(.20,.44,e.b*.65+b.a*.45);up=mix(up,soil,smoothstep(1.8,3.6,h)*.6*smoothstep(.5,.8,sl));up=mix(up,bush,gr);
    /* where it is steep the stone is laid on from the side, or it would run down in streaks: pale limestone in layers, rust where water ran */vec2 cq=abs(wn.x)>abs(wn.z)?vW.zy:vW.xy;vec4 k1=texture2D(tR,cq*vec2(.07,.13)),k2=texture2D(tR,cq*vec2(.34,.62)+k1.xy*.12);float stp=smoothstep(.74,.52,sl+(k2.a-.5)*.26)*smoothstep(.2,.9,h);vec3 cl=mix(vec3(.64,.595,.50),vec3(.34,.295,.235),smoothstep(.34,.72,k1.a*.55+k2.b*.5))*(.55+.75*k2.a);cl=mix(cl,vec3(.50,.32,.18)*(.6+.5*k2.a),smoothstep(.62,.80,k1.b)*.45);cl*=.80+.24*smoothstep(-.4,.5,sin(h*2.3+k1.b*7.+k2.a*2.));up=mix(up,cl,stp);
    diffuseColor.rgb=mix(g,up,smoothstep(-.12,.10,h));diffuseColor.rgb*=mix(1.,.52,smoothstep(.28,.02,abs(h-.04)));`,nor:"normal=normalize(normal+vec3((c.xy*2.-1.)*.30+(b.xy*2.-1.)*.18,0.)*(1.-stp)+vec3((k2.xy*2.-1.)*.75+(k1.xy*2.-1.)*.5,0.)*stp);",rough:"roughnessFactor=mix(1.,.35,smoothstep(.22,.02,abs(vW.y-.05)));"}),p=new xt(Ue(g,v),m);p.receiveShadow=!0,e.add(p)}let i=s.solid(new be({color:"#D8D0BD",roughness:.95}),{key:"rock",env:.85,col:"{vec4 a=texture2D(tR,vW.xz*.45+vW.y*.37),b=texture2D(tR,vW.xy*1.4+vW.z*.8);diffuseColor.rgb*=(.42+.52*a.a)*(.70+.5*b.a);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.36,.18)*(.5+b.a),smoothstep(.55,.8,a.b)*.35);float w=smoothstep(.30,.05,vW.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.095,.055)*(.5+b.a),w*.80);}",nor:"{vec2 r=texture2D(tR,vW.xy*.9+vW.z*.6).xy*2.-1.;vec2 r2=texture2D(tR,vW.xz*2.6+vW.y*1.9).xy*2.-1.;normal=normalize(normal+vec3(r*.62+r2*.34,0.));}",rough:"roughnessFactor=mix(.95,.30,smoothstep(.30,.05,vW.y));"}),r=(d,u=3)=>{let g=new Ai(1,u),v=g.attributes.position;for(let m=0;m<v.count;m++){let p=C(v.getX(m),v.getY(m),v.getZ(m)),_=1+.17*Math.sin(p.x*3.1+d)*Math.cos(p.y*2.7+d*2)+.12*Math.sin(p.z*5.3+d*3+p.x*2)+.05*Math.sin(p.y*11+p.x*9+d),x=Math.round(_*7)/7*.55+_*.45;v.setXYZ(m,p.x*x,p.y*x,p.z*x)}return ia(Dc((g.deleteAttribute("uv"),g.deleteAttribute("normal"),g),.001).toNonIndexed(),.42)},o=new zt,a=new oe;for(let d=0;d<4;d++){let u=t.low?26:44,g=new Ge(r(d*1.7+.4,2),i,u);for(let v=0;v<u;v++){let m=n()*2-1,p=Math.sign(m)*(3+Math.pow(Math.abs(m),.8)*27),_=n(),x=B(9,20,Math.abs(p)),y=X(.18,.62,_*_)*(1+x*1.9),b=Xi(p)+(n()*3.6-1.9)*(1+x*.6)-x*.6;a.set(n()-.5,n()*2-1,n()-.5,1).normalize();let w=Math.abs(Math.abs(p)-8.6)<2.3?.45:1;o.compose(C(p,fn(p,b)+y*.18,b),a,C(y*(1+n()*.5)*w,y*(.62+n()*.4)*w,y*(1+n()*.4)*w)),g.setMatrixAt(v,o)}g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,e.add(g)}let c=[-1,1].map(d=>{let u=d*8.6,g=Xi(u)+.35,v=fn(u,g),m=new Wt,p=new xt(r(d+3.2,4),i);p.scale.set(.6,.92,.58),p.position.y=.5,p.rotation.y=d;let _=new xt(r(d+5,3),i);_.scale.set(1.35,.42,1.15),_.position.set(d*.2,-.02,.25),m.add(p,_),m.position.set(u,v,g),m.traverse(S=>{S.castShadow=S.receiveShadow=!0}),e.add(m);let x=Array(32).fill(.3),y=p.geometry.attributes.position;m.updateMatrixWorld(!0);let b=C(0,0,0);for(let S=0;S<y.count;S++)if(b.fromBufferAttribute(y,S).applyMatrix4(p.matrixWorld),Math.abs(b.y-v-.62)<.2){let A=Math.floor((Math.atan2(b.z-g,b.x-u)/6.2832+1)%1*32),R=Math.hypot(b.x-u,b.z-g);x[A]=Math.max(x[A],R)}let w=C(u,v+.62,g);return w.R=S=>{let A=(S/6.2832%1+1)%1*32,R=Math.floor(A),M=A-R;return X(Math.max(x[R%32],(x[(R+31)%32]+x[(R+1)%32])/2),Math.max(x[(R+1)%32],(x[R%32]+x[(R+2)%32])/2),M)+.02},w}),l=new mr(n),h=(d,u)=>u>Xi(d)+13,f=(d,u,g)=>{let v=fn(d,u)-.2,m=(n()-.5)*.5,p=["#5E7C38","#68863E","#4F6E33"][Math.floor(n()*3)],_=h(d,u);l.trunk(d+m*.5,v,u,.06*g,.15*g,3.6*g,-m*.28,"#8A6A4E");for(let x=0;x<9;x++){let y=x*2.4+n(),b=x>6,w=x?(b?.95:1.12)*g*(.6+n()*.5):0;l.blob(d+m*(b?.7:1)+Math.cos(y)*w,v+(b?2.55+n()*.4:3.4+x%3*.42+n()*.3)*g,u+Math.sin(y)*w,(b?.58:.92-.05*x)*g,b?"#4F6A33":p,{kind:2,flat:.55,n:t.low||_?b?9:12:b?15:22,size:_?.98:.74})}};for(let d=0;d<(t.low?22:88);d++){let u=n()*2-1,g=u*56,v=Xi(g)+5+n()*34+Math.abs(u)*3;f(g,v,1+n()*.7)}f(-13.5,Xi(-13.5)+4.2,1.15),f(12.8,Xi(12.8)+4.4,1.3),f(4.6,Xi(4.6)+9,1.2);for(let d=0;d<(t.low?80:420);d++){let u=(n()*2-1)*54,g=Xi(u)+3.4+Math.pow(n(),1.2)*40,v=.35+n()*.75;l.blob(u,fn(u,g)+v*.12,g,v,["#667A3C","#7A8A48","#587238","#87884C","#657F3E"][d%5],{flat:.66,n:h(u,g)?9:20,size:h(u,g)?.9:.66})}e.add(l.mesh(Hh(s)));{let d=new Pe,u=-17,g=Xi(-17)+17,v=fn(u,g)-.6;d.box(4.2,3.4,5.6,"#FBF8F1",u,v,g),d.add(new ge(1.35,1.35,.9,20),"#FBF8F1",u,v+3.8,g),d.add(new le(1.42,24,12,0,6.2832,0,1.5708),"#2F6FB0",u,v+4.2,g),d.box(.08,.8,.08,"#fff",u,v+5.6,g),d.box(.42,.08,.08,"#fff",u,v+6.05,g),d.box(.9,1.8,.1,"#2C6E9B",u,v,g-2.84),e.add(d.mesh(s.solid(new be({vertexColors:!0,roughness:.9}),{key:"plain"})))}return s.scene.add(e),e.userData.ties=c,e}function kc(s){let t=new Wt,e=s.solid(Ut("#C9CED0",{roughness:.5}),{key:"boat"}),n=s.solid(Ut("#4A5357",{roughness:.8}),{key:"boat"}),i=s.solid(Ut("#23282B",{roughness:.35}),{key:"boat"}),r=s.solid(Ut("#B98F5C",{roughness:.7}),{key:"boat"}),o=g=>[C(g*.66,.3,1.42),C(g*.67,.3,.9),C(g*.67,.31,0),C(g*.62,.34,-.75),C(g*.36,.42,-1.33),C(0,.47,-1.55)];for(let g of[-1,1]){t.add(jn(o(g),.215,e,30,14));let v=new xt(new le(.215,14,10),e);v.scale.z=1.5,v.position.set(g*.66,.3,1.42),t.add(v),t.add(jn(o(g).map(m=>m.clone().add(C(g*.17,.1,0))),.02,n,26,6))}let a=$e(.52,-1.15,1.25,.1,.16,.35,n);t.add(a);let c=new xt(new ae(1,.42,.06),r);c.position.set(0,.36,1.27),t.add(c);let l=new xt(new ae(1.12,.05,.26),r);l.position.set(0,.46,.3),t.add(l);let h=new Wt,f=new xt(new cs(.13,.14,6,14),i);f.scale.set(.95,1,1.35),f.position.set(0,.8,.1);let d=new xt(new ae(.1,.72,.16),i);d.position.set(0,.34,.1);let u=new xt(new ge(.09,.09,.05,12),i);return u.rotation.x=Math.PI/2,u.position.set(0,-.08,.18),h.add(f,d,u,Vt(C(0,.72,0),C(0,.74,-.48),.022,i,8)),h.position.set(0,0,1.33),t.add(h),t.traverse(g=>{g.castShadow=g.receiveShadow=!0}),s.scene.add(Vn(t,s)),t}var Zh=-57,Vc=-47,Gc=-17.6,In=1.6,je=8.2,qi=12.6,ma=14.4,Ln=12.4,yn=16.2,Xn=17.9,Ee=25.4,Wn=28.4,Pi=30.4,Zi=30.8,Ji=34.8,fi=38.4,Yi=41.8,pi=43.4,ve=44.6,$i=55.6,wr=60.8,Tf=3.7,Cf=(s,t,e,n,i)=>{let r=i*i,o=r*i;return(2*o-3*r+1)*s+(o-2*r+i)*e+(3*r-2*o)*t+(o-r)*n},Rf=s=>s<=Ln?Zh:s<yn?Cf(Zh,Vc,0,Tf*(yn-Ln),(s-Ln)/(yn-Ln)):s<Ee?Cf(Vc,Gc,Tf*(Ee-yn),0,(s-yn)/(Ee-yn)):Gc,qn=class extends ki{bedAt(t,e){return fn(t,e)}build(t){let e=this.S;this.G=Af(e,t),this.ties=this.G.userData.ties,this.ours([],0),this.people(),this.ground(),this.dg=kc(e),this.y1=new Fe(e,.022,"#EDB92A",90),this.y2=new Fe(e,.022,"#EDB92A",90),this.wy=[0,1].map(()=>new hi(e,this.y1.e.material,.016)),this.kn=[0,1].map(()=>{let n=new Wt,i=new xt(new He(.075,.022,8,22),this.y1.e.material);i.scale.set(1,1.35,1),i.castShadow=!0,n.add(i);let r=new xt(new He(.034,.026,8,14),this.y1.e.material);return r.position.y=-.12,r.rotation.y=Math.PI/2,r.castShadow=!0,n.add(r),e.scene.add(n),n}),this.pile=new Wt;for(let n=0;n<9;n++){let i=new xt(new He(.25+n%3*.035,.022,7,28),this.y1.e.material);i.rotation.set(Math.PI/2+(n%2-.5)*.08,(n%3-1)*.05,0),i.position.set((n%3-1)*.02,.19+n*.034,-.55),i.castShadow=!0,this.pile.add(i)}this.dg.add(this.pile);for(let n of[this.r1,this.r2])n.e.visible=!1;for(let n of this.co)n.visible=!1}set(t,e){super.set(t,e);for(let n of[this.y1,this.y2])n&&(n.r=t==="up"?.021:.014)}alive(){let t=this.S,e=[new ks(t,26,[5.2,-2.4,-13],[3,.6,4]),new ks(t,22,[-6,-1.6,-6],[2.4,.4,2.4],9)],n=new mo(t,4,[0,15,-16],13);this.pod=new zc(t),this.live=i=>{e.forEach((r,o)=>r.set(i+o*7)),n.set(i)}}dolphins(t,e){let n=this.pod;if(!n)return;let i=this.w;if(t<$i)return n.off();t<wr?this.tE=null:this.tE??(this.tE=e);let r=t-$i+(this.tE!=null?e-this.tE:0),o=Math.floor(r/13),a=r%13,c=o%2,l=i>0?Math.PI+.55:-.55,h=-i*.85,f=.52,d=c?12:-3;n.set(a,C(-i*10.5+h*d,0,-27.5+f*d),c?l+Math.PI:l)}floorAt(t,e){return Math.max(0,fn(t,e))}lines(t){let e=t>0?"ימין":"שמאל";return[[0,"הסירה מחכה בחוץ. הסקיפר: ״הדינגי יוצא ראשון!״"],[In+.7,`כל החבל הצהוב בדינגי. נוסעים אל הסלע מ${e}, בצד הרוח.`],[je-.1,"בקצה החבל יש לולאה. הופכים אותה סביב הסלע, נמוך."],[je+2.5,"החבל עובר דרך הלולאה. מושכים, והיא נסגרת."],[qi+.1,"הדינגי זז הצידה ומחכה עם שאר החבל."],[Ln+2.2,"עכשיו נכנסת הסירה, עם הירכתיים אל החוף."],[yn-.1,"״עוגן למטה, 30 מטר!״ תוך כדי נסיעה, על חול בהיר."],[Xn+.9,"העומק 6 מטר ונשארים ללילה, לכן פי 5: 30 מטר שרשרת."],[Ee-2.4,"השרשרת יוצאת, והסירה מגיעה ישר אל החבל."],[Ee-.2,"״ניוטרל!״ והדינגי מגיש את הקצה מהצד."],[Wn-.1,"מותחים וקושרים לברווז, בתוך הסירה. צד הרוח מחזיק!"],[Zi-.1,"החבל השני, באותה דרך."],[Ji+.2,"שוב לולאה סביב הסלע, ומושכים."],[Yi-.1,"מותחים גם אותו, עד שהסירה עומדת ישר."],...this.endLines(ve,[[$i,"המנועים כבויים, והסקיפר אומר: ״אפשר לקפוץ!״","ok"]])]}says(t){let e=t>0?"ימין":"שמאל",n=t>0?"שמאל":"ימין";return[[.1,2,3,"סקיפר",`״דינגי, לסלע מ${e}!״`],[je+.8,je+2.3,0,"דינגי","״נמוך, סביב הבסיס!״"],[je+3.3,qi+.6,0,"דינגי","״הלולאה סגורה!״"],[ma,ma+1.7,0,"דינגי","״מחכים לכם!״"],[yn-.7,Xn-.2,3,"סקיפר","״עוגן למטה, 30 מטר!״"],[Xn,Xn+1.4,2,"עוגן","״בקרקעית!״"],...this.metres(i=>8.4+Rf(i)-Vc,Xn+1.4,Ee,[10,15,20,25,30],2,"עוגן"),[Ee,Ee+1.6,3,"סקיפר","״ניוטרל!״"],[Wn-.4,Wn+1,4,"ירכתיים","״תפסתי!״"],[Pi-.1,Pi+1.7,4,"ירכתיים",`״${e} קשור!״`],[Zi,Zi+1.8,3,"סקיפר",`״ועכשיו ${n}!״`],[fi-.7,fi+1,0,"דינגי","״הלולאה סגורה!״"],[pi-.1,pi+1.7,4,"ירכתיים",`״${n} קשור!״`],...this.endSays(ve),[$i+.4,$i+3,3,"סקיפר","״אפשר לקפוץ!״"]]}noose(t,e,n,i,r,{turn:o=1,shut:a=1,ten:c=1,easy:l=1,low:h=1,hand:f=null},d){let u=Math.atan2(-1,-i*.55),g=.3*(1-a),v=b=>{let w=u+i*b*6.2832,S=n.R(w)*(1-.07*a)+.02+g*(.45+.55*Math.sin(b*3.14));return C(n.x+Math.cos(w)*S,n.y-.05*Math.sin(b*6.28)+g*.35*Math.sin(b*3.14),n.z+Math.sin(w)*S)},m=v(o),p=m.distanceTo(r),_=v(0),x=r.clone().sub(_).normalize(),y=f||_;e.position.copy(f||_.clone().addScaledVector(x,.05+.05*a)),e.rotation.set(0,Math.atan2(x.x,x.z),0),t.set(b=>{if(b<.24){let I=v(b/.24*o);return b<.02?I.lerp(y,1-b/.02):I}let S=(b-.24)/(1-.24),A=m.clone().lerp(r,S),R=X(Math.min(2.6,p*.16)*l,(.05+p*.008)*h,c),M=A.y-R*4*S*(1-S),E=Math.max(.02+Math.sin(A.x*2+d)*.01,fn(A.x,A.z)+.03);return A.x+=Math.sin(S*9+i)*.35*(1-c)*Math.sin(S*3.14)*Math.min(1,p*.1),A.y=Math.max(E,M),A})}at(t,e=t){let n=this.S,i=this.w,r=this.P,o=this.kind==="crew";n.time.value=e,this.poses(e),this.dolphins(t,e);let a=B(Wn,Pi,t),c=B(Yi,pi,t),l=B(Ee-2.4,Wn-.6,t)*(1-a)*.7,h=this.finish(t,ve),f=Rf(t)+.25*c-.42*h.pull+.1*h.k,d=-i*1.5*l+i*.25*a*(1-c),u=this.place(d,Math.sin(e*1.05)*.03,f,i*(.085*l-.02*a*(1-c)),Math.sin(e*1.05+.6)*.005,Math.sin(e*.8)*.009),g=this.b.rotation.y;this.wind(e,(i>0?Math.PI:0)+Math.sin(e*.7)*.13+i*.22),this.anchorAt(t,yn,Xn,Ee,a,Vc,u),this.deckChain(h,u,e),n.U.wash.value.set(d,f,B(Ln,Ln+.9,t)*(1-B(Ee-.4,Ee+.8,t)),0);let v=this.pose,[m,p,_,x,y]=r,b=(Mt,At,gt,Et,Nt)=>{let ht=u(At,gt,Et);Mt.at(ht.x,ht.y,ht.z,Nt+g)},w=Mt=>this.ties[Mt>0?1:0];_.pose(t<yn-1.6?v.idle:t<Xn+.5?{l:[.35,.1,.4],r:[1.05,.05,.1],lean:.32,nod:.3}:t<Ee?{l:[.1,.12,.3],r:[1.5+Math.sin(e*2)*.05,.5,.1],lean:.1,nod:.15,twist:-.25}:v.idle),t>ve?this.bowEnd(_,h,t,v,b):b(_,.72,1.93,-4.15,0);let S=B(Ln-1,Ln,t)*(1-B(pi,pi+1,t));this.helm(u,g,S);let A=w(i),R=w(-i),M=C(i*4.75,0,Zh+1.6),E=C(i*3.6,0,Gc+8.2),I=C(-i*3.3,0,Gc+8.2),z=C(A.x-i*2.5,0,A.z-4.6),P=C(A.x-i*1.7,0,A.z-1.9),O=C(R.x+i*1.7,0,R.z-1.9),L=Mt=>[Mt.x,0,Mt.z],k=(Mt,At,gt,Et,Nt=0)=>[X(Mt.x,At.x,gt)+Et,0,X(Mt.z,At.z,gt)+Nt],Y=[[0,L(M)],[In,L(M)],[In+2.6,k(M,P,.36,i*1.6)],[je-1.5,k(M,P,.86,i*.8)],[je,L(P)],[qi,L(P)],[ma,L(z)],[Ee+.5,L(z)],[Wn-.4,L(E)],[Zi,L(E)],[Zi+1.6,k(E,O,.45,-i*.2,1.4)],[Ji,L(O)],[fi,L(O)],[fi+1.6,k(O,I,.5,-i*.3)],[Yi-.4,L(I)],[wr,L(I)]].map(Mt=>[Mt[0],Mt[1],Mt[1]]),$=Mt=>{if(Mt<=In){let gt=M;return C(gt.x,0,gt.z)}let At=ds(Y,Mt);return C(At(1,0),0,At(1,2))},nt=$(t),rt=$(t+.12).sub($(t-.12)),ft=rt.length()/.24,K=(Mt=>{let At=$(Mt+.3).sub($(Mt-.3));return At.length()>.05?Math.atan2(-At.x,-At.z):null});if(!this.hds||this.hds.w!==i){let Mt=this.hds=[0];Mt.w=i;let At=0;for(let gt=In+.4;gt<wr+1;gt+=.2){let Et=K(gt);if(Et!=null){let Nt=(Et-At)%6.2832;Nt>Math.PI&&(Nt-=6.2832),Nt<-Math.PI&&(Nt+=6.2832),At+=Nt*.32}Mt.push(At)}}let H=Yt((t-In-.2)/.2,0,this.hds.length-1.001),V=Math.floor(H),lt=X(this.hds[V],this.hds[V+1]??this.hds[V],H-V)+g*(H<1?1-H:0),at=Math.sin(e*1.9)*.022,tt=this.dg;tt.position.set(nt.x,at-.05,nt.z),tt.rotation.set(Math.min(.09,ft*.022)+Math.sin(e*1.7)*.012,lt,Math.sin(e*1.4)*.02,"YXZ"),tt.updateMatrixWorld(!0);let ct=(Mt,At,gt)=>C(Mt,At,gt).applyMatrix4(tt.matrixWorld),yt=(Mt,At,gt,Et,Nt)=>{let ht=ct(At,gt,Et);Mt.at(ht.x,ht.y,ht.z,lt+Nt)};p.pose({l:[.55,.1,.6],r:[-.35,.28,.25],crouch:1.4,wide:.16,look:Math.sin(e*.5)*.2}),yt(p,-.18,.13,.72,0);let Tt=B(je,je+.6,t)*(1-B(qi-.5,qi,t)),N=B(Ji,Ji+.6,t)*(1-B(fi-.5,fi,t)),pt=Math.max(Tt,N),et=Tt>=N?i:-i,mt=w(et),ot=Math.max(.26,fn(mt.x-et*.35,mt.z-1)+.12),st=C(mt.x-et*.35,ot,mt.z-1.08),vt=Math.atan2(-(mt.x-st.x),-(mt.z-st.z)),St=t>In&&t<Yi?{l:[.85,.02,.55],r:[.75,.06,.7],crouch:1.4,wide:.16}:{l:[.4,.1,.7],r:[.4,.1,.7],crouch:1.4,wide:.16};m.pose(pt>.5?{l:[.95+.22*Math.sin(e*4),.05,.45],r:[.95-.22*Math.sin(e*4),.05,.45],lean:.55,crouch:.45,wide:.14}:St);{let Mt=ct(.02,.13,-.35);if(pt>.01){let At=pt;m.at(X(Mt.x,st.x,At),X(Mt.y,st.y,At)+Math.sin(At*3.14)*.25,X(Mt.z,st.z,At),vt)}else yt(m,.02,.13,-.35,0)}let Lt=B(Pi+.2,Zi+3,t),U=X(i*2.66,-i*2.66,Lt),T=5.32-Math.sin(Lt*Math.PI)*.9,j=Lt>.02&&Lt<.98,it=(Mt,At,gt)=>Mt<At-.9?v.idle:Mt<At?{l:[.95,.1,.2],r:[1.1,.1,.15],lean:.45,crouch:.2}:Mt<gt-.7?v.haul(Mt):Mt<gt+.4?v.tie:v.idle;y.pose(j?{step:Math.sin(e*7)*.4,l:[Math.sin(e*7)*.4,.1,.4],r:[-Math.sin(e*7)*.4,.1,.4]}:t<Pi+.2?it(t,Wn,Pi):t>ve+2.4&&t<ve+4.3?v.haul(t*1.2):t<ve+4.7&&t>=ve+4.3?v.tie:it(t,Yi,pi)),b(y,U,1.77,T,j?i*Math.PI/2:Math.PI);let ut=(Mt,At,gt,Et,Nt,ht,re,Gt,Ft,Ot)=>{let Bt=t>ht+.5;if(Mt.e.visible=Bt,At.visible=Bt,gt.at(Ot.clone().add(C(0,-.05,0)),g,t>Ft),!Bt)return;let te=B(Gt+.3,Ft,t),kt=B(Gt-.7,Gt,t),he=t<Gt-.7?m.hand(1):m.hand(1).lerp(y.hand(0),kt),Z=te>.9?he.clone().lerp(Ot,B(Ft-.35,Ft,t)):he;this.noose(Mt,At,Et,Nt,Z,{turn:B(ht+.7,ht+2.5,t),shut:B(ht+2.7,ht+3.6,t),ten:te,easy:1-.75*B(ht+2.6,ht+3.4,t)*(1-B(ht+3.8,ht+4.6,t)),low:1-.7*h.ropes,hand:t<ht+1?m.hand(0):null},e)};ut(this.y1,this.kn[0],this.wy[0],A,i,je,qi,Wn,Pi,u(i*3.09,1.86,5.35)),ut(this.y2,this.kn[1],this.wy[1],R,-i,Ji,fi,Yi,pi,u(-i*3.09,1.86,5.35));let dt=t<qi?1-.12*B(je,qi,t):t<Wn?X(.88,.5,B(Ee,Wn,t)):t<fi?.5:.5*(1-B(fi,Yi,t));if(this.pile.children.forEach((Mt,At)=>Mt.visible=At<dt*9),this.kind==="skip")return this.behind(3,[[0,u(i*4.4,.9,3)],[In+2.4,A.clone().add(C(0,.6,0)),1.4],[Ln,u(-2.25,6,4.7),1],[Ln+1.6,C(0,1.6,2),1],[yn-.6,u(0,1,-16),1.2],[Xn+.6,C(A.x*.5,1,0),1.6],[Ee,u(i*3.4,1,8),1.2],[Zi+.6,R.clone().add(C(0,.6,0)),1.4],[Yi-.4,u(-i*3,1.4,7),1],[pi+.4,u(0,.8,-14),2],[ve+2.6,u(-i*3,1.4,7),1.2],[ve+4.8,u(0,.6,-12),1.2],[$i,u(0,.8,-14),2]],t),this.shoot();if(o&&this.role==="anchor")return this.behind(2,[[0,u(i*4.4,.9,2)],[In+2,A.clone().add(C(0,.5,0)),1.4],[Ln,u(0,.9,-11),1.6],[yn-.6,u(0,.3,-6.7),.7],[Xn+1,u(0,-.4,-9.5),1.2],[Ee+.4,u(i*4.5,1.2,6),1.6],[Wn+1.6,u(0,.2,-10),1.6],[ve+4.4,u(.05,1.95,-4),.8],[$i,u(0,1.4,-14),1.6]],t),this.shoot();if(o&&this.role==="deck"){let Mt=this.head(y);return this.eyes(y,Mt,this.gaze([[0,u(i*4.4,.8,3)],[In+1.6,A.clone().add(C(0,.4,0)),1.2],[Ln+.6,C(A.x*.6,1.2,2),1.2],[Ee-1,z.clone().add(C(0,.5,0)),1.2],[Ee+1.2,u(i*3.4,.6,8.4),1.1],[Pi+.6,R.clone().add(C(0,.5,0)),1.6],[Yi-1.4,u(-i*3.3,.6,8.4),1.2],[$i,C(0,2.6,6),1.4]],t,Mt),13,X(i,-i,Lt)*1.6,1.75,-.02),this.shoot()}if(o){let Mt=this.head(m),At=u(i*1.5,2.2,4),gt=u(-i*2,2.2,4);return this.eyes(m,Mt,this.gaze([[0,C(A.x*.2,3,8)],[In+.4,A.clone().add(C(0,.3,0)),1],[je+.3,A.clone().add(C(0,-.05,-.3)),.7],[qi+.2,u(0,2.2,0),1.5],[Ee-3,At,1.6],[Wn+.8,u(i*2.4,2.3,5.4),.8],[Zi+.4,R.clone().add(C(0,.4,0)),1.3],[Ji+.3,R.clone().add(C(0,-.05,-.3)),.7],[fi+.1,gt,1.3],[pi,u(0,2.4,0),1.2]],t,Mt),13,-i*.9,2.5,.65),this.shoot()}this.path([[0,[i*12.5,5.4,-69],[i*1.5,1.6,-53]],[In+1.2,[i*11,4,-61],[i*4.6,1,-49]],[In+3.8,[i*13.6,3.6,-31],[i*6.4,.8,-22]],[je,[i*12.6,2.5,-6.6],[i*8,.9,-.6]],[je+2,[i*10.2,1.7,-2.5],[i*8.6,.66,.5]],[qi-.4,[i*9.9,1.7,-2.7],[i*8.5,.66,.5]],[ma+.4,[i*7.6,2.5,.6],[i*4.4,1.5,-12]],[yn-.4,[i*8.4,3,-57],[0,1,-46.6]],[Xn+.4,[i*10.4,3.6,-52],[0,1.3,-39.5]],[Xn+3,[i*12.4,4,-38],[0,1.7,-27]],[Ee-.6,[i*13.6,3.7,-13],[i*2.6,1.3,-14.5]],[Wn-.3,[i*11.4,3.4,-4.2],[i*3.4,1.2,-11]],[Pi,[i*8.8,3.6,-4.8],[i*2.4,1.5,-11.6]],[Zi+1.8,[-i*3.2,4.2,-3.4],[-i*4.4,.8,-7.4]],[Ji+.4,[-i*12.2,2.5,-5.6],[-i*8,.9,-.3]],[Ji+2.6,[-i*10.4,1.8,-3.2],[-i*8.5,.7,.5]],[fi-.2,[-i*11.4,2.2,-4.2],[-i*8.2,.9,.4]],[Yi,[-i*10.4,3.9,-5.4],[-i*3,1.5,-10.8]],[pi,[-i*11.6,5.6,-8.5],[-i*.8,1.4,-12]],[ve+1.2,[-i*7.4,3.6,-29.5],[0,1.2,-21.5]],[ve+2.4,[-i*7,3.4,-28.5],[0,1.3,-20.5]],[ve+3.6,[-i*8.6,3.8,-6],[-i*2.2,1.5,-11.6]],[ve+5,[-1.7,3.7,-23.6],[.14,2,-21.2]],[ve+7.2,[-1.5,3.6,-23.5],[.12,2,-21.3]],[ve+9.6,[-1.8,3.8,-23.8],[.14,2,-21.3]],[wr,[-i*17,10.5,-37],[0,2.2,-9]]],t,X(13,21,B($i,wr,t))),this.shoot()}};qn.prototype.plain=!1;qn.prototype.deep=-6.4;qn.prototype.low=.02;Object.assign(qn,{TIE:null,KIND:Gn,ROLE:["anchor","din","deck"],views:1,ENTER:{anchor:Ln,din:In-.5,deck:Ee-2.4},END:wr,STOPS:[.8,je-1.6,je+1.6,je+3.5,ma+.4,yn+.6,Xn+3,Ee+.6,Pi+.2,Ji+1.6,fi+.4,pi+.2,ve+1,ve+3.4,ve+6,ve+7.3,ve+9.4,$i+1.5],AT:{hit:Xn,in:yn+.5,go:0,pull:Wn,lay:[Xn+.4,Ee-1],more:[[In,"wash"],[je+2.8,"rope"],[Ln+.3,"wash"],[Pi,"cleat"],[Zi+.4,"wash"],[Ji+2.8,"rope"],[pi,"cleat"],[ve+.4,"chain"],[ve+4.2,"cleat"],[ve+6.8,"cleat"],[ve+7.8,"chain"]]},first:"up",title:"עוגנים במפרץ",wait:"נכנסים למפרץ",warm:[2,je+2,yn,Ee,ve+6,wr+1]});qn.prototype.SUN=[.52,.7,-.42];qn.prototype.EVE=[.6,.2,-.78];var $h=-17.6,Jh=-52.5,Xe=2.6,mi=6.8,_e=9,_s=13.2,Yn=13.6,ne=19.4,pn=32,Mn=33.4,se=39,wo=46,ga=25.1,xa=26.8,ys=35.55,va=class extends qn{build(t){super.build(t);let e=this.S;this.pile.visible=!1,this.r1.e.visible=!0,this.hose=new Fe(e,.013,"#4E8F6B",26);let n=Bn(71);this.ring=[0,1].map(()=>{let i=new Ge(new He(.24,.016,6,24),this.y1.e.material,9),r=new oe().setFromEuler(new Ve(Math.PI/2,0,0));for(let o=0;o<9;o++)i.setMatrixAt(o,new zt().compose(C((o%3-1)*.03,.02+o*.03,o%2*.03),r,C(1+o%3*.1,1+o%2*.12,1)));return i.castShadow=!0,i.frustumCulled=!1,e.scene.add(i),i}),this.dr=new Ge(new le(1,6,5),e.solid(Ut("#EAF7FA",{roughness:.12}),{key:"boat"}),this.nd=60),this.dr.frustumCulled=!1,e.scene.add(this.dr),this.dq=[...Array(this.nd)].map(()=>[n(),n()*2-1,n()*2-1,.007+n()*.011])}lines(t){let e=t>0?"ימין":"שמאל",n=t>0?"שמאל":"ימין";return[[0,"הסקיפר: ״יוצאים. קודם החבלים לחוף, ואחריהם העוגן.״"],[.9,`הדינגי כבר ליד הסלע מ${n} ומוריד את הלולאה.`],[Xe+.4,`״חופשי!״ אוספים מהר את חבל ${n}, כדי שלא יגיע למדחף.`],[mi-.4,`עכשיו הסלע מ${e}. צד הרוח משתחרר אחרון.`],[_e+.4,"גם הלולאה הזאת ירדה. אוספים את החבל."],[_s-.1,"״שני החבלים בסירה!״ עכשיו לחרטום."],[Yn+.6,"הכננת אוספת קצת שרשרת, והחבל הדק מתרופף."],[Yn+2.3,"פותחים את החבל הדק ומוציאים אותו מהטבעת. רק אז מרימים עוגן."],[ne+1.4,"לאט קדימה. מי שבחרטום מצביע לאן השרשרת יורדת."],[ga,"״20 מטר!״ סופרים בקול כמה שרשרת עוד בחוץ."],[xa,"״15 מטר!״"],[pn-2.8,"״10 מטר!״ השרשרת ישרה, והעוגן מתחתינו."],[Mn+.3,"״השתחרר!״ מרימים את העוגן, והסירה כבר חופשייה."],[ys-.1,"״5 מטר!״ שוטפים את הבוץ מהשרשרת."],[se,"״עוגן למעלה!״ ויוצאים מהמפרץ.","ok"]]}says(t){let e=t>0?"ימין":"שמאל",n=t>0?"שמאל":"ימין";return[[0,1.5,3,"סקיפר","״יוצאים!״"],[Xe-.3,Xe+1.1,0,"דינגי",`״${n} חופשי!״`],[mi-.2,mi+1,4,"ירכתיים",`״${n} בסירה!״`],[_e-1.6,_e-.4,3,"סקיפר",`״עכשיו ${e}!״`],[_e-.3,_e+1.1,0,"דינגי",`״${e} חופשי!״`],[_s-.2,_s+1.4,4,"ירכתיים",`״${e} בסירה!״`],[Yn+.4,Yn+1.7,2,"עוגן","״הכננת אוספת!״"],[Yn+3.9,Yn+5.4,2,"עוגן","״השרשרת חופשית!״"],[ne+.2,ne+1.8,3,"סקיפר","״קדימה, לאט!״"],[ne+2.1,ne+3.9,2,"עוגן","״השרשרת לפנים!״"],[ga,xa-.05,2,"עוגן","״20 מטר!״"],[xa,pn-2.9,2,"עוגן","״15 מטר!״"],[pn-2.8,pn-.4,2,"עוגן","״10 מטר!״"],[Mn+.1,Mn+1.7,2,"עוגן","״השתחרר!״"],[ys,ys+1.6,2,"עוגן","״5 מטר!״"],[se,se+2.4,2,"עוגן","״עוגן למעלה!״"],[se+2.6,se+4.6,3,"סקיפר","״יוצאים מהמפרץ!״"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P;n.time.value=e,this.poses(e),this.seaLife(t,e);let o=Yt((t-ne)/(pn-ne)),a=.62*o+.38*B(0,1,o)-.05*Math.sin(o*6.2832),c=t>se?Math.pow(t-se,1.7)*.62:0,l=B(se,wo,t)*.3*i,h=B(Xe+1,mi,t)*(1-B(ne,ne+4,t)),f=X($h,Jh+5.12+.55,a)-c,d=-i*.9*h-i*0-Math.sin(l)*c*.55,u=this.place(d,Math.sin(e*1.05)*.03,f,i*.05*h+l,Math.sin(e*1.05+.6)*.005,Math.sin(e*.8)*.009),g=this.b.rotation.y;this.wind(e,(i>0?Math.PI:0)+Math.sin(e*.7)*.13+i*.22),n.U.wash.value.set(d,f,-(.45*B(ne,ne+1.2,t)*(1-B(pn-1.5,pn,t))+.8*B(se,se+1.5,t)),g);let v=this.pose,[m,p,_,x,y]=r,b=(st,vt,St,Lt,U)=>{let T=u(vt,St,Lt);st.at(T.x,T.y,T.z,U+g)},w=st=>this.ties[st>0?1:0];this.anchorUp(t,e,u);let S=this.unload(t,Yn);this.deckChain(S,u,e);let A=t>ne+.6&&t<se,R=B(pn-3,pn,t);_.pose(t>se&&t<se+2.4?{l:[.1,.12,.25],r:[2.75,.22,.12]}:A?{l:[.35,.12,.5],r:[X(1.42,.62,R)+Math.sin(e*2.2)*.05,-.1,.04],lean:.16+.14*R,nod:.1+.2*R,crouch:.05}:v.idle),t>Yn-.8&&t<ne?this.bowOff(_,S,t,b):b(_,.62,1.93,-4.32,0);let M=B(ys-1.4,ys-.5,t)*(1-B(se-.2,se+.7,t)),E=Yt((t-ne-1)/6.5),I=[[2.55*i,1.77,5.05],[3.02*i,1.8,3],[3.02*i,1.92,-2.4],[-.72,1.95,-3],[-.72,1.93,-4.12]],z=Math.min(3,Math.floor(E*4)),P=I[z],O=I[z+1],L=E*4-z;this.spray(t,e,M,u,y),this.helm(u,g,1-B(_s,ne+.6,t));let k=st=>u(st*3.09,1.86,5.35),Y=B(mi+.4,_e-.6,t),$=Y>.02&&Y<.98;if(t>ne+1){y.pose(M>.02?{l:[.75*M,.05,.5],r:[.95*M,-.05,.35],lean:.3*M,nod:.2*M}:E<1?{step:Math.sin(e*7)*.4,l:[Math.sin(e*7)*.4,.1,.4],r:[-Math.sin(e*7)*.4,.1,.4]}:v.idle);let st=O[0]-P[0],vt=O[2]-P[2];b(y,X(P[0],O[0],L),X(P[1],O[1],L),X(P[2],O[2],L),E<1?Math.atan2(-st,-vt):-.25*M)}else{let st=t<mi+.4?Xe:_e,vt=t<mi+.4?mi:_s;y.pose($?{step:Math.sin(e*7)*.4,l:[Math.sin(e*7)*.4,.1,.4],r:[-Math.sin(e*7)*.4,.1,.4]}:t<st-.9?v.idle:t<st+.3?v.tie:t<vt?v.haul(t*2.1):t<vt+1?v.tie:v.idle),b(y,X(-i*2.55,i*2.55,Y),1.77,5.05-Math.sin(Y*Math.PI)*.9,$?-i*Math.PI/2:Math.PI)}let nt=(st,vt)=>Math.max(.02+Math.sin(st*2+e)*.01,fn(st,vt)+.03),rt=(st,vt,St,Lt,U,T)=>{let j=w(St),it=k(St),ut=this.kn[vt],dt=t<Lt+.3?0:Yt((t-Lt-.3)/(U-Lt-.3));if(T.at(it.clone().add(C(0,-.05,0)),g,t<Lt+.1),this.ring[vt].position.copy(u(St*1.62,1.9,4.75)),this.ring[vt].rotation.y=g,this.ring[vt].count=Math.round(Math.min(1,dt*1.05)*9),this.ring[vt].visible=dt>.05,ut.visible=st.e.visible=dt<1,dt>=1)return;let Mt=t>Lt+.1?it.clone().lerp(y.hand(1),B(Lt+.1,Lt+.6,t)):it,At=B(Lt-1.9,Lt-.9,t);if(t<Lt){this.noose(st,ut,j,St,Mt,{shut:1-B(Lt-1.3,Lt-.1,t),ten:1-.9*At},e);return}let gt=B(Lt,Lt+.7,t),Et=C(j.x-St*.35,j.y,j.z-.55),Nt=Et.clone().lerp(C(it.x+St*.5,.05,it.z+.7),Math.pow(dt,1.15));dt>.86&&Nt.lerp(it,(dt-.86)/.14);let ht=Mt.distanceTo(Nt),re=sn(Mt,Nt,Math.min(2.4,ht*.17)*gt+.1);ut.position.copy(Nt),ut.rotation.set(1.2,St*.6,0),st.set(Gt=>{let Ft=re(Gt);return Ft.y=Math.max(Ft.y,nt(Ft.x,Ft.z)),Ft.x+=Math.sin(Gt*9+St)*.35*Math.sin(Gt*3.14)*Math.min(1,ht*.1),Ft})};rt(this.y2,1,-i,Xe,mi,this.wy[1]),rt(this.y1,0,i,_e,_s,this.wy[0]);let ft=w(i),K=w(-i),H=this.dg,V=C(K.x+i*2.7,0,K.z-1.5),lt=C(ft.x-i*2.7,0,ft.z-1.5),at=u(-i*1.6,0,11.6),tt=st=>[st.x,0,st.z],ct=[[0,tt(V)],[Xe+.4,tt(V)],[Xe+2.2,[X(V.x,lt.x,.45),0,-7.2]],[_e-1.8,tt(lt)],[_e+.4,tt(lt)],[_e+2.6,[X(lt.x,-i*1.6,.6),0,-4.4]],[ne,[-i*1.6,0,$h+11.6]]].map(st=>[st[0],st[1],st[1]]),yt=st=>{if(st>ne)return at.clone().lerp(C(-i*1.6,0,$h+11.6),1-B(ne,ne+1.5,st));let vt=ds(ct,Math.max(0,st));return C(vt(1,0),0,vt(1,2))},Tt=yt(t),N=yt(t+.15).sub(yt(t-.15)),pt=t<=Xe+.4?0:1;if(!this.hdl||this.hdl.w!==i){let st=this.hdl=[];st.w=i;let vt=Math.PI;for(let St=0;St<ne;St+=.2){let Lt=yt(St+.3).sub(yt(St-.3));if(Lt.length()>.05){let U=(Math.atan2(-Lt.x,-Lt.z)-vt)%6.2832;U>Math.PI&&(U-=6.2832),U<-Math.PI&&(U+=6.2832),vt+=U*.32}st.push(vt)}}let et=t<ne?this.hdl[Math.min(this.hdl.length-1,Math.floor(t/.2))]:X(this.hdl.at(-1),g+Math.round((this.hdl.at(-1)-g)/6.2832)*6.2832,B(ne,ne+2,t));H.position.set(Tt.x,Math.sin(e*1.9)*.022-.05,Tt.z),H.rotation.set(Math.sin(e*1.7)*.012,et+Math.sin(e*.6)*.03,Math.sin(e*1.4)*.02,"YXZ"),H.updateMatrixWorld(!0),this.r1.e.visible=this.r2.e.visible=!1;let mt=(st,vt,St)=>C(st,vt,St).applyMatrix4(H.matrixWorld),ot=(st,vt,St,Lt)=>{let U=mt(vt,St,Lt);st.at(U.x,U.y,U.z,et)};p.pose({l:[.55,.1,.6],r:[-.35,.28,.25],crouch:1.4,wide:.16,look:Math.sin(e*.5)*.2}),ot(p,-.18,.13,.72);{let st=1-B(Xe+.1,Xe+.6,t),vt=B(_e-1.8,_e-1.2,t)*(1-B(_e+.1,_e+.6,t)),St=Math.max(st,vt),Lt=st>=vt?-i:i,U=w(Lt),T=C(U.x-Lt*.35,Math.max(.26,fn(U.x-Lt*.35,U.z-1.08)+.12),U.z-1.08),j=mt(.02,.13,-.35),it=st>=vt?Xe:_e,ut=B(it-1.4,it-.1,t);m.pose(St>.5?{l:[.95+.5*ut,.05,.45],r:[.95+.6*ut,.05,.45],lean:.55-.3*ut,crouch:.45*(1-ut),wide:.14}:{l:[.4,.1,.7],r:[.4,.1,.7],crouch:1.4,wide:.16}),St>.01?m.at(X(j.x,T.x,St),X(j.y,T.y,St)+Math.sin(St*3.14)*.25,X(j.z,T.z,St),St>.3?Math.atan2(-(U.x-T.x),-(U.z-T.z)):et):ot(m,.02,.13,-.35)}if(this.kind==="skip")return this.behind(3,[[0,K.clone().add(C(0,.6,0))],[Xe+.3,u(-i*3,1.4,7),.9],[_e-1.6,ft.clone().add(C(0,.6,0)),1],[_e+.4,u(i*3,1.4,7),1],[_s,u(-2.25,6,4.7),1],[ne,u(.3,1.6,-12),1.2],[se+.6,u(0,1.4,-20),1.4]],t),this.shoot();if(this.kind==="crew"&&this.role==="anchor")return this.behind(2,[[0,u(0,.9,-11)],[Yn-.6,u(.05,1.95,-4),.8],[ne+1,u(0,.2,-10),1.2],[pn-3,u(0,-.2,-8.6),1.6],[pn,u(0,-.5,-6.7),1.2],[se-.2,u(0,1.4,-6.6),.9],[se+1.6,u(0,1.4,-20),1.6]],t,(st=>({side:X(1,-1.25,st),back:X(2.3,1.6,st),lift:X(.5,.5,st)}))(B(ne+1,ne+3,t)*(1-B(se,se+1.6,t)))),this.shoot();if(this.kind==="crew"&&this.role==="din"){let st=this.head(m);return this.eyes(m,st,this.gaze([[0,K.clone().add(C(0,-.05,-.3))],[Xe+.6,u(-i*2.6,2.2,5),1],[Xe+2.6,ft.clone().add(C(0,.3,0)),1.3],[_e-1,ft.clone().add(C(0,-.05,-.3)),.7],[_e+.6,u(i*2.4,2.2,5),1],[ne,u(0,2.4,0),1.6]],t,st),13,-i*.9,2.5,.65),this.shoot()}if(this.kind==="crew"){let st=this.head(y);return this.eyes(y,st,this.gaze([[0,K.clone().add(C(0,.5,0))],[Xe+.6,K.clone().add(C(i*2.2,-.2,-3)),1],[mi+.2,ft.clone().add(C(0,.5,0)),1.6],[_e+1,ft.clone().add(C(-i*2.2,-.2,-3)),1],[_s+.2,C(0,2,-2),1.2],[ne+1,u(i*3,2.2,-6),1],[ne+6,u(0,1.2,-9),1.4]],t,st),13,X(-i,i,Y)*1.6*(1-B(ne+.6,ne+2,t))+i*1*B(ne+.6,ne+2,t),1.75,-.02),this.shoot()}this.path([[0,[-i*10.4,2,-3.2],[-i*8.4,.72,.4]],[Xe-.3,[-i*10.2,1.9,-3],[-i*8.4,.8,.3]],[Xe+1.5,[-i*9.6,3.3,-3.2],[-i*3.2,1.4,-9.5]],[mi-.5,[-i*8.2,3.2,-6],[-i*2.6,1.5,-12]],[(mi+_e)/2-.4,[0,4.9,-1.6],[0,1.5,-12.6]],[_e-.9,[i*9.9,2.2,-3.6],[i*8.2,.8,.2]],[_e-.1,[i*9.9,2.2,-3.4],[i*8,.9,.1]],[_e+1.6,[i*8.6,3.3,-3.2],[i*3,1.4,-10.5]],[_s-.4,[i*9,3.4,-8.5],[i*2.4,1.5,-13]],[Yn+.8,[-1.7,3.7,-23.6],[.14,2,-21.2]],[Yn+4.2,[-1.6,3.7,-23.5],[.14,2,-21.2]],[ne+2.4,[i*11,3.4,-33],[0,1.6,-24]],[ga,[i*9.6,2.6,-47],[0,1.6,-36.5]],[pn-1.6,[i*8.2,2.2,-58],[0,1.3,-49]],[pn,[i*5.4,1.2,-58.5],[0,.6,-52]],[Mn-.4,[i*4.8,-4.2,-58.2],[0,-6.4,-52.8]],[Mn+.9,[i*4.8,-3.8,-58],[0,-5.2,-52.6]],[ys-.3,[i*5,-1.6,-58.2],[0,-1.6,-52.4]],[ys+.9,[i*4.6,2,-58],[0,1.5,-51.8]],[se,[i*5,2.5,-58.6],[0,1.7,-51.4]],[se+2.4,[i*9.5,3.4,-66],[i*-.4,2,-52]],[wo,[i*13,5.4,-78],[-i*1.6,2.4,-60]]],t,X(13,20,B(se,wo,t))),this.shoot()}seaLife(t,e){let n=this.pod;if(n){if(t<se-2)return n.off();n.set(t-se+2.6,C(this.w*7.5,0,-52),Math.PI/2+.12*this.w)}}anchorUp(t,e,n){let r=this.bedAt(0,Jh)+.44,o=n(0,1.95,-5.12),a=B(Mn,se-.5,t),c=B(Mn-.9,Mn+.4,t),l=1-c,h=B(Mn,Mn+.7,t)*(1-B(se-1.1,se-.4,t)),f=X(r-.17,1.95-.55,a),d=X(Jh,o.z-.4,B(Mn-.5,Mn+.8,t)*(t>se,1));this.a.position.set(X(0,o.x,B(Mn-.4,se-1,t)),f-l*.13+Math.sin(e*3)*.02*c*(1-a),d),this.a.rotation.set(-1.25*h+l*.28,this.b.rotation.y*a,0,"YXZ"),this.a.updateMatrixWorld();let u=this.a.userData.eye.clone().applyMatrix4(this.a.matrixWorld);if(t>Mn-.2){let y=o.distanceTo(u);return this.out=y,this.chain(y,b=>u.clone().lerp(o,b/Math.max(.01,y)))}let g=Math.max(.3,o.z-u.z),v=Math.min(u.y,r+.2),m=o.y-v,p=Math.hypot(g,m)*1.012,_=X(Math.min(m+g,p*1.05),p,B(pn-6,pn,t)),x=sa(_,g,m);this.out=_,this.chain(_,y=>{let[b,w]=x(y),S=u.z+b,A=this.bedAt(0,S)+.035;return C(X(u.x,o.x,Yt(b/g)),Math.max(A,v+w-(w<.05?.2:0)),S)})}spray(t,e,n,i,r){let o=n>.6&&t<se+.1;if(this.dr.visible=o,this.hose.e.visible=n>.02,n<=.02)return;let a=r.hand(1),c=i(0,1.75,-5.3);if(this.hose.set(f=>{let d=i(-1.25,1.96,-3),u=sn(d,a,0)(f);return u.y=X(1.95,a.y,Math.pow(f,2.4)),u.x+=Math.sin(f*7)*.16*(1-f),u}),!o)return;let l=new zt,h=new oe;this.dq.forEach(([f,d,u,g],v)=>{let m=(f+e*2.6)%1,p=Yt(m/.55),_=Yt((m-.55)/.45),x=a.clone().lerp(c,p);x.y+=.12*Math.sin(p*3.14),x.x+=d*(.02+.05*p+.32*_),x.z+=u*(.02+.05*p+.26*_),x.y-=_*_*1.1-.16*_;let y=g*(1-.3*_);l.compose(x,h,C(y,y*(1+_),y)),this.dr.setMatrixAt(v,l)}),this.dr.instanceMatrix.needsUpdate=!0}};Object.assign(va,{TIE:null,KIND:Gn,ROLE:["anchor","din","deck"],views:1,ENTER:{anchor:Yn,din:.4,deck:.4},END:wo,STOPS:[1.8,4.6,8.4,11.2,Yn+1.4,Yn+3.6,ne+1.4,ga+.3,xa+.3,pn+.3,Mn+1.2,ys+.8,se+.8,wo-.5],AT:{hit:-1,in:-1,go:0,pull:Xe,lay:[ne,se],more:[[Xe+.2,"drop"],[_e+.4,"rope"],[_e+.2,"drop"],[ne,"wash"],[ga,"call"],[xa,"call"],[pn-2.8,"call"],[ys,"call"],[se,"ok"]]},first:"up",title:"יוצאים מהמפרץ",wait:"מתכוננים לצאת",warm:[2,8,Mn,se-1,wo+1]});var Xx=-3.45,Kh=.8,Pf=5.4,Dn=3.2,Ws=6.8,ni=8,Ki=8.8,ei=13.4,Qe=15.2,Un=16.4,So=21.4,qx=.125,Eo=class extends xr{build(t){super.build(t),this.dg=kc(this.S),this.gulls&&(this.gulls.c=[0,30,8]),this.gw.visible=!1}yachts(t){super.yachts(t.map((e,n)=>n<2?[e[0]+Math.sign(e[0])*.45,9.4,3.3,...e.slice(3)]:e))}lines(t){return[[0,`רוח חזקה מ${t>0?"ימין":"שמאל"}. הירכתיים קשורות, והחרטום נסחף אל השכן.`],[Dn-.3,"הסקיפר: ״דינגי, לפינה של החרטום!״"],[Dn+2,"מתקרבים לאט, ורגע לפני שנוגעים: ניוטרל."],[ni-.4,"האף של הדינגי נוגע ישר בפינה. בלי חבל, והידיים בתוך הדינגי."],[Ki,"״גז!״ מעט ובהדרגה, והחרטום חוזר למקום."],[ei-.4,"מהחרטום מותחים את השרשרת, ועכשיו היא מחזיקה."],[Qe,"״תודה, דינגי!״ מורידים גז ומתרחקים אחורה."],[Un+1,"הדינגי יוצא קדימה, אל המים הפתוחים, ולא בין הסירות.","ok"]]}says(){return[[Kh,Kh+1.8,2,"חרטום","״נסחפים לשכן!״"],[Dn-.2,Dn+1.7,3,"סקיפר","״דינגי, לחרטום!״"],[Ws-.6,ni-.3,1,"דינגי","״ניוטרל!״"],[ni+.1,Ki-.1,2,"חרטום","״נוגע!״"],[Ki,Ki+1.6,3,"סקיפר","״גז, לאט!״"],[ei-.3,ei+1.3,2,"חרטום","״השרשרת מתוחה!״"],[Qe,Qe+1.8,3,"סקיפר","״תודה, דינגי!״"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P;n.time.value=e,this.poses(e);let o=B(Kh-2,Pf,t)*(1-B(Ki+.3,ei,t)),a=i*(qx*o+.004*Math.sin(e*.9)),c=B(ei-.3,Qe-.2,t),l=this.place(-5.3*Math.sin(a),Math.sin(e*1.25)*.035,Xx-5.3*Math.cos(a),a,Math.sin(e*1.25+.6)*.006,Math.sin(e*.95)*.011),h=this.b.rotation.y;this.wind(e*1.25,(i>0?Math.PI:0)+Math.sin(e*.9)*.12+i*.1),this.fenders(t,-3,e),this.anchorAt(90,1,2,3,c,-37,l),n.U.wash.value.set(0,-60,0,0);let f=this.pose,[d,u,g,v,m]=r,p=(K,H,V,lt,at)=>{let tt=l(H,V,lt);K.at(tt.x,tt.y,tt.z,at+h)};this.sterns(90,e,l,h,{h1:1,c1:2,k1:3,h2:1,c2:2,k2:3,a0:1,b0:1,q0:1,end:.05}),this.gw.visible=!1,d.pose({...f.idle,look:-i*.4+Math.sin(e*.5)*.2}),p(d,i*2.5,1.77,4.7,i*.5),m.pose(f.idle),m.at(-i*4.6,un+.005,1.5,.15*i);let _=K=>l(-i*2.97,.3,-5.2+K),x=-i*Math.PI/2+a,y=C(-Math.sin(x),0,-Math.cos(x)),b=t>Dn-.4&&t<ni;g.pose(b?{l:i>0?[1.25,.45,.1]:[.1,.12,.25],r:i>0?[.1,.12,.25]:[1.25,.45,.1],lean:.15,nod:.15}:t>ei-.6&&t<Qe+.2?{l:[.5,.1,.5],r:[.75+Math.sin(e*5)*.1,.02,.35],lean:.38,nod:.2,crouch:.2}:t>Qe&&t<Qe+2.6?{l:[.1,.12,.25],r:[2.6,.3+Math.sin(e*6)*.25,.15]}:{...f.idle,look:i*.5}),p(g,t>ei-.8?.55:-i*1.5,1.93,-4.1,t>ei-.8?0:i*.5);let w=B(Dn,Dn+1,t);r[3].pose({l:[.92,.1,.45],r:[X(.35,i<0?1.5:.4,w*(1-B(ni,ni+1,t))),.2,.3],look:i*.3}),p(r[3],1.15,3.44,2.02,0);let S=_(0),A=S.clone().addScaledVector(y,-1.72),R=S.clone().addScaledVector(y,-3.5),M=C(-i*8.2,0,-17.6),E=K=>[K.x,0,K.z],I=[[0,[-i*9.6,0,-25]],[Dn,[-i*9.6,0,-24.4]],[Ws,E(R)],[ni,E(A)],[Qe,E(A)],[Un,E(M)],[Un+2.2,[-i*7,0,-25.5]],[So+.6,[-i*3.6,0,-39]]].map(K=>[K[0],K[1],K[1]]),z=ds(I,t),P=B(ni-.02,ni+.02,t)*(1-B(Qe-.02,Qe+.02,t)),O=X(z(1,0),A.x,P),L=X(z(1,2),A.z,P),k=i>0?-2.55:2.55,Y=t<Qe?X(k,x,B(Dn+.6,Ws,t)):X(x,-i*.17,B(Qe+.9,Un+2,t)),$=B(Ki,Ki+1,t)*(1-B(ei+.4,Qe-.2,t)),nt=B(Un+.4,Un+1.6,t),rt=this.dg;rt.position.set(O,Math.sin(e*2.1)*.03-.05,L),rt.rotation.set(-.04*$+.05*nt+Math.sin(e*1.9)*.018,Y,Math.sin(e*1.5)*.025,"YXZ"),rt.updateMatrixWorld(!0);let ft=(K,H,V)=>C(K,H,V).applyMatrix4(rt.matrixWorld);n.U.jet.value.set(O,L,Y,.95*$+.8*nt+.35*B(Dn+.4,Dn+1.4,t)*(1-B(Ws,ni-.3,t))),u.pose({l:[.55,.1,.6],r:[-.35,.28,.25],crouch:1.4,wide:.16,look:Math.sin(e*.5)*.12,twist:.1});{let K=ft(-.18,.13,.72);u.at(K.x,K.y,K.z,Y)}if(this.kind==="skip")return this.behind(3,[[0,l(-i*2.6,1.6,-8)],[Dn+.4,C(O,.6,L),1.2],[Ws,l(-i*3.4,1,-6.4),1],[ei,l(0,1.2,-12),1.4],[Qe+.6,C(O,.8,L),1.2]],t),this.shoot();if(this.kind==="crew"&&this.role==="anchor")return this.behind(2,[[0,l(-i*4.4,.9,-6)],[Dn,C(O,.4,L),1],[Ws-.6,l(-i*3.3,.3,-5.6),1],[ei-.6,l(0,.4,-9),1],[Qe+.3,C(O,.6,L),1.1]],t),this.shoot();if(this.kind==="crew"){let K=this.head(u);return this.eyes(u,K,this.gaze([[0,l(-i*2.6,1.4,-4.6)],[Ws-1,l(-i*3,1.1,-4.7),.8],[Ki+.5,l(-i*2.6,1.4,-4.6),1],[Qe+.4,l(-i*2.6,1.4,-5),.6],[Un,C(-i*5,1,-34),1.6]],t,K),12,X(i*2.5,-i*.9,B(Un,Un+1.8,t)),X(1.5,2.4,B(Un,Un+1.8,t)),.95),this.shoot()}this.path([[0,[-i*4,17,-29],[-i*2.6,.8,-13.5]],[Pf-.6,[-i*5.6,13,-29],[-i*4.6,.8,-16]],[Ws,[-i*7.6,5.4,-25.5],[-i*4.6,.8,-15.2]],[ni+.6,[-i*7.2,3.4,-22.6],[-i*4.8,.8,-14.4]],[Ki+1.6,[-i*6.4,4.8,-23.4],[-i*4.2,.8,-14.2]],[ei,[-i*4.4,12,-28],[-i*2.8,.8,-13.4]],[Qe+.4,[-i*6,9.4,-28],[-i*4,.8,-15]],[Un+2,[-i*12.4,6.2,-32],[-i*5,.9,-22]],[So,[-i*13,8.4,-39],[-i*3.4,1,-24]]],t,X(13,18,B(Un,So,t))),this.shoot()}};Eo.prototype.far0=1;Object.assign(Eo,{TIE:null,KIND:Gn,ROLE:["din","anchor"],views:1,ENTER:{din:.4,anchor:.4},END:So,STOPS:[1.5,4,6.2,ni+.2,11,Qe-.3,Un,So-.8],AT:{hit:-1,in:-1,go:0,pull:-9,lay:[ei-.3,Qe],more:[[Dn,"call"],[Dn+1,"wash"],[ni,"bump"],[Ki+.2,"wash"],[Un+.6,"wash"]]},first:"up",title:"הדינגי עוזר לחרטום",wait:"הדינגי בדרך",warm:[2,8,13,So+1]});var Ii=-25,Yx=.55,gi=10.6,Ms=12,qs=13.2,_a=14.4,Ae=16,si=18.2,Xs=19.2,tn=21.6,ii=24.4,Hc=27.6,Ao=4.6,To=6.8,Be=8.3,Sr=class extends qn{build(t){super.build(t);let e=this.S;for(let g of this.kn)g.visible=!1;this.pile.visible=!1,this.dg.visible=!1;for(let g of[this.y1,this.y2])g.e.visible=!1;this.r1.e.visible=!0;let n=this.by=new Wt,i=e.solid(Ut("#F08A1C",{roughness:.45}),{key:"boat"}),r=e.solid(Ut("#F4F1E8",{roughness:.5}),{key:"boat"}),o=e.solid(Ut("#B9BEC0",{roughness:.35,metalness:.9}),{key:"boat"}),a=new xt(new le(.4,30,20),i);n.add(a);let c=new xt(new ge(.405,.405,.13,30),r);n.add(c);let l=new xt(new ge(.075,.1,.12,14),o);l.position.y=.42,n.add(l);let h=new xt(new ge(.03,.03,.5,8),o);h.position.y=-.55,n.add(h);let f=this.rg=new xt(new He(.095,.018,10,26),o);f.position.y=.57,n.add(f),n.traverse(g=>{g.castShadow=g.receiveShadow=!0}),Vn(n,e),e.scene.add(n),this.leg=new Fe(e,.028,"#8B8560",40);let d=new xt(new ae(1.5,.9,1.5),e.solid(Ut("#8E8B7C",{roughness:1}),{key:"conc2",col:"{vec4 a=texture2D(tR,vW.xz*.7+vW.y*.6);diffuseColor.rgb*=.55+.6*a.a;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.15,.05),smoothstep(.40,.70,a.b)*.7);}"}));d.position.set(0,fn(0,Ii)+.25,Ii),d.rotation.y=.4,d.castShadow=d.receiveShadow=!0,e.scene.add(d);let u=this.hk=new Wt;u.add(Vt(C(0,0,0),C(0,-2.55,0),.017,r,8),Vt(C(0,-.02,0),C(0,.2,0),.022,i,8),Vt(C(0,-2.5,0),C(0,-2.74,0),.013,i,8),Vt(C(0,-2.56,0),C(0,-2.6,.1),.012,i,8),Vt(C(0,-2.6,.1),C(0,-2.7,.1),.012,i,8)),u.traverse(g=>{g.castShadow=!0}),Vn(u,e),e.scene.add(u)}dolphins(){this.pod?.off()}lines(){return[[0,"הסקיפר: ״לוקחים מצוף. אחד לחרטום, עם הגאנץ!״"],[1.8,"מתקרבים לאט נגד הרוח. לפי הדגל היא באה מהחוף."],[Ao,"״10 מטר!״ מההגה כבר לא רואים את המצוף, אז מצביעים."],[To,"״5 מטר!״ היד מצביעה על המצוף כל הזמן."],[Be,"״2 מטר! עצור!״"],[gi+.2,"הגאנץ תופס את הטבעת."],[qs+.4,"מרימים קצת את הטבעת ומעבירים דרכה חבל."],[Ae-.2,"קצה אחד לברווז מימין וקצה אחד לברווז משמאל."],[Xs,"משחררים את הגאנץ, והסירה נסוגה עד שהחבל נמתח."],[tn,"הסקיפר בודק: קצת אחורה, בעדינות."],[ii,"״מחזיק!״ עכשיו אפשר לכבות מנועים.","ok"]]}says(){return[[0,1.8,3,"סקיפר","״לוקחים מצוף!״"],[2.4,4.2,2,"חרטום","״רואה אותו!״"],[Ao,To-.2,2,"חרטום","״10 מטר!״"],[To,Be-.1,2,"חרטום","״5 מטר!״"],[Be,Be+.9,2,"חרטום","״2 מטר!״"],[Be+.95,gi-.2,2,"חרטום","״עצור!״"],[Ms,Ms+1.5,2,"חרטום","״תפסתי!״"],[si,si+1.5,2,"חרטום","״קשור!״"],[tn,tn+1.6,3,"סקיפר","״קצת אחורה!״"],[ii,ii+2.2,2,"חרטום","״מחזיק!״"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P;n.time.value=e,this.poses(e);let o=Yt((t-0)/(gi-.2)),a=1-Math.pow(1-o,1.75),c=Ii-6,l=1.9*B(Xs,tn-.3,t)+.42*B(tn+.3,tn+1.3,t)*(1-.6*B(ii-.4,ii+.8,t)),h=X(-62,c,a)-l,f=-Yx*(1-B(Xs,tn,t))*(t<si,1),d=this.place(f*-1*1,Math.sin(e*1.05)*.03,h,Math.PI+Math.sin(e*.33)*.012,Math.sin(e*1.05+.6)*.005,Math.sin(e*.8)*.009),u=this.b.rotation.y;this.wind(e,-Math.PI/2+Math.sin(e*.7)*.15+i*.12),this.a.position.copy(d(0,1.4,-5.52)),this.a.rotation.set(0,u,0,"YXZ"),this.a.updateMatrixWorld();{let tt=this.a.userData.eye.clone().applyMatrix4(this.a.matrixWorld),ct=d(0,1.95,-5.12),yt=ct.distanceTo(tt);this.chain(yt,Tt=>tt.clone().lerp(ct,Tt/Math.max(.01,yt)))}n.U.wash.value.set(f*-1,h,.8*B(Be,Be+.5,t)*(1-B(gi,gi+.8,t))+.75*B(tn+.2,tn+.8,t)*(1-B(ii-1,ii-.2,t)),u);let g=this.pose,[v,m,p,_,x]=r,y=(tt,ct,yt,Tt,N)=>{let pt=d(ct,yt,Tt);tt.at(pt.x,pt.y,pt.z,N+u)},b=B(Ms+.2,qs,t)*(1-B(Ae+.2,Ae+1.2,t)),w=B(tn-1,tn+1.2,t),S=X(.08+Math.sin(e*1.4+1)*.04,.62,b),A=this.by;A.position.set(0,S,Ii-.35*w),A.rotation.set(-.38*w+Math.sin(e*1.1)*.05*(1-b),.3,Math.sin(e*1.3)*.05*(1-b)),A.updateMatrixWorld(!0);let R=C(0,.62,0).applyMatrix4(A.matrixWorld),M=C(0,-.8,0).applyMatrix4(A.matrixWorld),E=C(0,fn(0,Ii)+.72,Ii),I=X(.9,.05,Math.max(w,b*.7));this.leg.set(tt=>{let ct=M.clone().lerp(E,tt);return ct.x+=Math.sin(tt*5.5)*I*Math.sin(tt*3.14)*.7,ct.z+=Math.cos(tt*4.5)*I*Math.sin(tt*3.14)*.6,ct});let z=B(Ae,Ae+1.3,t),P=X(.95,2.35,z),O=X(-4.12,-4.55,z),L=tt=>tt>.03&&tt<.97,k=t>Be-.4&&t<Ae+.4,Y=B(Be-.4,Be+.6,t);p.pose(L(z)?{step:Math.sin(e*7)*.35,l:[.6,.1,.6],r:[.6,.1,.6]}:t>Ae+1?t<si?g.haul(e*1.2):t<Xs?g.tie:t>ii&&t<ii+2.4?{l:[.1,.12,.25],r:[2.7,.2,.15]}:g.idle:k?{l:[X(.4,.95,Y),.02,.45],r:[X(1.2,.72,Y),-.02,.62-.25*b],lean:.3*Y,nod:.25*Y,crouch:.12*Y}:{l:[.5,.1,.9],r:[X(1.45,1,B(1,Be,t))+Math.sin(e*2.3)*.04,-.12,.04],lean:.1,nod:.06}),y(p,P,1.93,O,z>.02&&z<.97?-Math.PI/2:z>=.97?.3:.05);{let tt=this.hk,ct=p.hand(1),yt=t<Ae+.4,Tt;if(!yt)tt.position.copy(d(1.75,1.98,-1.9)),tt.quaternion.setFromUnitVectors(C(0,-1,0),C(Math.sin(u)*-1,0,-Math.cos(u)).multiplyScalar(-1).normalize());else{let N=R.clone();N.y+=.02,Tt=t<Be-.4?p.hand(0).add(C(0,-1,0)):N;let pt=t<Be-.4?p.hand(0).add(C(0,.5,0)):ct,et=(t<Be-.4?C(.05,-1,.03):t<gi+.6?d(.7,-.2,-6.3).sub(ct).lerp(N.clone().sub(ct),B(gi-.4,Ms,t)):N.clone().sub(ct)).normalize(),mt=t<Be-.4?2.1:N.distanceTo(ct);tt.position.copy(t<Be-.4?p.hand(0).add(C(0,.75,0)):t<Ms?ct.clone().addScaledVector(et,-Math.max(.1,2.68-mt)*B(gi-.4,Ms,t)-.35*(1-B(gi-.4,Ms,t))):ct.clone().addScaledVector(et,-Math.max(.05,2.68-mt))),tt.quaternion.setFromUnitVectors(C(0,-1,0),et)}}let $=B(Ae,Ae+1.4,t),nt=B(qs-.6,qs,t)*(1-B(Ae-.4,Ae,t)),rt=X(-.45,-2.35,$),ft=X(-4.15,-4.55,$);v.pose(L($)?{step:Math.sin(e*7)*.35,l:[.6,.1,.6],r:[.6,.1,.6]}:t>Ae+1?t<si?g.haul(e*1.2+1):t<Xs?g.tie:g.idle:{l:[X(.62,.85,nt),.05,X(1,.35,nt)],r:[X(.55,.95+.12*Math.sin(e*3),nt),-.05,X(1,.25,nt)],lean:.62*nt,crouch:.75*nt,wide:.12}),y(v,rt,1.93,ft,$>.02&&$<.97?Math.PI/2:$>=.97?-.3:-.25*nt),m.pose(g.idle),y(m,2.6,1.77,4.9,Math.PI*.7),x.pose({...g.idle,look:.5}),y(x,-2.6,1.77,4.6,2.3),this.helm(d,u,0);let K=d(2.67,2.05,-5.35),H=d(-2.67,2.05,-5.35),V=this.r1,lt=B(si,si+.6,t);this.wr[0].at(K.clone().add(C(0,-.09,0)),u,t>si+.6),this.wr[1].at(H.clone().add(C(0,-.09,0)),u,t>si+.6);let at=this.co[0];if(at.visible=t<Ae-.4,at.visible&&(at.position.copy(v.hand(0)),at.rotation.y=u),t<_a){let tt=B(qs+.1,_a,t),ct=v.hand(0),yt=v.hand(1);this.r1.set(sn(ct,yt.lerp(R,tt*.98),.18*(1-tt*.6)))}else{let tt=v.hand(1).lerp(H,lt),ct=(t<Ae-.2,v.hand(0)),yt=B(_a,Ae-.4,t),Tt=R.clone().lerp(t<Ae+.2?v.hand(1).lerp(p.hand(1),B(Ae-.3,Ae+.1,t)):p.hand(1),yt).lerp(K,lt),N=t<Ae+.3?v.hand(0):tt.clone(),pt=B(Xs,tn-.2,t),et=X(.32,.02,pt);V.set(mt=>mt<.46?sn(N,R,et)(mt/.46):mt<.54?C(R.x,R.y-.03*Math.sin((mt-.46)/.08*3.14),R.z):sn(R,Tt,et)((mt-.54)/.46))}if(this.r2.e.visible=!1,this.co[1].visible=!1,this.kind==="skip")return this.behind(3,[[0,d(.4,1.2,-16)],[1.8,d(-2.25,6,4.7),1],[Ao-.4,d(.6,2.2,-9),1.2],[gi+.4,d(.4,1.8,-7),1],[tn,C(0,1.4,-8),1.6]],t),this.shoot();if(this.kind==="crew"&&this.role==="bow")return this.behind(2,[[0,C(0,.4,Ii)],[To,C(0,.3,Ii),1],[Ae,d(2.6,1.7,-5.7),.9],[Xs+.3,C(0,.2,Ii),1]],t,(tt=>({side:X(1,-2,tt),back:X(2.3,1.1,tt),lift:X(.5,.5,tt)}))(B(Be-1,Be+.6,t)*(1-B(Ae,Ae+1.4,t)))),this.shoot();if(this.kind==="crew"){let tt=this.head(v);return this.eyes(v,tt,this.gaze([[0,C(0,.6,Ii)],[qs-.6,R.clone(),.8],[Ae,d(-2.6,1.7,-5.7),.9],[Xs+.3,C(0,.2,Ii),1]],t,tt),12,-1,2.1,.5),this.shoot()}this.path([[0,[i*9.5,4.6,-15.5],[0,1.4,-34]],[Ao,[i*8,3.4,-14.8],[0,1.2,-30]],[Be-.4,[i*5.8,2.5,-18.4],[0,1.4,-28]],[gi+.8,[i*4.6,2.2,-20.2],[0,1.5,-26.8]],[qs+.4,[i*3.6,2,-20.8],[0,1.6,-26.4]],[Ae,[i*2.2,2.7,-19.6],[0,1.8,-27]],[si+.4,[i*1,3.6,-17.8],[0,1.6,-27.4]],[tn-.5,[i*7,2.6,-20.4],[0,1.2,-28.2]],[tn+.8,[i*6.4,-1.6,-20.4],[0,-2.6,-26]],[ii-.7,[i*6.8,-2,-20.2],[0,-2.8,-26.4]],[ii+.6,[i*8.6,3.2,-18.4],[0,1.4,-28.6]],[Hc,[i*13,6.6,-17],[0,1.4,-31]]],t,X(12,18,B(ii,Hc,t))),this.shoot()}};Object.assign(Sr,{TIE:null,KIND:Gn,ROLE:["bow","deck"],views:1,ENTER:{bow:.4,deck:qs-1},END:Hc,STOPS:[1,3,Ao+.6,To+.6,Be+.6,Ms+.5,_a+.5,si+.3,tn-.2,tn+1.6,ii+1],AT:{hit:-1,in:-1,go:0,pull:si,lay:[.4,gi],lay0:"wash",more:[[Ao,"call"],[To,"call"],[Be,"call"],[Ms,"bump"],[_a,"rope"],[si+.6,"cleat"],[tn+.4,"wash"]]},first:"up",title:"תופסים מצוף",wait:"מתקרבים למצוף",warm:[2,9,17,tn+1.5,Hc+1]});Sr.prototype.SUN=[-.55,.62,.55];Sr.prototype.EVE=[-.72,.2,.6];var Zx={dive:Bs,marina:xr,moor:la,along:pa,bay:qn,weigh:va,nudge:Eo,buoy:Sr},$x=".v3q{position:absolute;top:max(68px,calc(env(safe-area-inset-top,0px) + 56px));left:0;right:0;z-index:1;display:grid;justify-items:center;gap:8px;padding:0 12px;pointer-events:none}.v3q>div{display:flex;gap:4px;background:#05364Fc4;border-radius:24px;padding:4px;pointer-events:auto}.v3q button{min-height:44px;padding:4px 16px;border-radius:20px;background:none;color:#fff;font-size:16px;font-weight:700}.v3q button[aria-pressed=true]{background:#fff;color:var(--ink)}.v3y{margin:0;max-width:340px;background:#05364Fe0;color:#fff;border-radius:16px;padding:8px 14px;font-size:16px;font-weight:600;line-height:1.35;text-align:center;text-wrap:balance}.v3y[hidden]{display:none}.v3b .v3q button,.v3b .v3y{font-size:18px}.v3b .v3q button{padding:4px 12px}@media(orientation:landscape) and (max-height:520px){.v3q{top:12px;left:auto;right:auto;inset-inline:70px}}",Jx=".v3u{position:absolute;inset:0 0 auto;overflow:hidden;pointer-events:none;z-index:1}.v3u>div{position:absolute;left:0;top:0;max-width:210px;background:#fff;color:#0B3547;border:2.5px solid #0B3547;border-radius:18px;padding:3px 13px 6px;font-weight:800;font-size:19px;line-height:1.2;text-align:center;box-shadow:0 5px 16px #03283a55;transform-origin:50% 100%;will-change:transform;visibility:hidden}.v3u small{display:block;font-size:14px;font-weight:700;color:#2B6476;line-height:1.25}.v3u .n{font-size:27px;background:#FFD23C}.v3u .n small{color:#0B3547}.v3u s{position:absolute;left:50%;bottom:-9px;width:14px;height:14px;margin-left:-7px;background:inherit;border:solid #0B3547;border-width:0 2.5px 2.5px 0;transform:rotate(45deg);text-decoration:none}.v3u .far s{display:none}.v3b .v3u>div{font-size:22px}.v3b .v3u .n{font-size:30px}.v3b .v3u small{font-size:16px}.v3z{position:absolute;left:12px;z-index:2;display:grid;background:#05364Fc4;border-radius:25px;direction:ltr}.v3z button{width:48px;height:48px;border-radius:50%;background:none;color:#fff;display:grid;place-items:center;padding:0}.v3z button:disabled{opacity:.35}.v3z i{height:1px;background:#ffffff55;margin:0 10px}",Kx=()=>{if(document.getElementById("v3css"))return;let s=document.createElement("style");s.id="v3css",s.textContent=$x+Jx,document.head.append(s)},de=(s,t,e)=>{let n=document.createElement(s);return t&&(n.className=t),e!=null&&(n.innerHTML=e),n},Er=s=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${s}</svg>`,jx=Er('<path d="M7 4.500V19.500L20 12Z" fill="currentColor"/>'),If=Er('<path d="M7 5H10.500V19H7ZM13.500 5H17V19H13.500Z" fill="currentColor"/>'),Qx=Er('<path d="M5 12a7 7 0 1 0 2.200-5.100M7.500 3V7.500H12" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'),ya=null,xi=null,Lf=(s,t)=>{try{s.end()}catch{}t&&(t.width=t.height=1)},tv=typeof navigator<"u"&&navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<900,jh=()=>{xi&&(clearTimeout(xi.t),Lf(xi.D,xi.cv),xi=null)};function Co(){if(Co.v!=null)return Co.v;try{let s=document.createElement("canvas"),t=s.getContext("webgl2");Co.v=!!t&&!!(t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float")),t?.getExtension("WEBGL_lose_context")?.loseContext()}catch{Co.v=!1}return Co.v}function ev(s={}){if(ya)return ya;Kx();let t=Zx[s.show]||Bs,{KIND:e,END:n,STOPS:i,AT:r}=t,o=de("div","v3"+(s.big?" v3b":""));o.setAttribute("role","dialog"),o.setAttribute("aria-label",t.title),o.dir="rtl";let a=xi&&xi.Show===t?xi:null;a?(clearTimeout(a.t),xi=null):jh();let c=a?a.cv:de("canvas");c.setAttribute("aria-hidden","true"),c.style.opacity="";let l=de("button","v3x","✕");l.setAttribute("aria-label","חזרה למשחק");let h=de("div","v3t",Er('<path d="M9 11V5.500a1.500 1.500 0 0 1 3 0V11l5 1.200c1 .3 1.600 1.200 1.400 2.300l-.8 4A3 3 0 0 1 14.700 21H11.500a3 3 0 0 1-2.400-1.200L5.500 15c-1-1.400.8-2.800 2-1.700L9 14.500" fill="#fff" stroke="#0B3547" stroke-width="1.500" stroke-linejoin="round"/>')+"<span>מסובבים באצבע</span>"),f=de("div","v3m");f.hidden=!s.meter;let d=de("div","v3c"),u=de("p","v3l"),g=de("div","v3s"),v=de("div","v3o"),m=de("div","v3r");u.setAttribute("aria-live","polite");let p=de("button","btn line",s.still?"הלאה":"עוד פעם"),_=de("button","btn",s.back||"חזרה למשחק");m.append(p,_);let x=de("div","v3p"),y=de("button","v3g",If),b=de("div","v3k","<i></i><b></b>"),w=b.children[0],S=b.children[1];y.setAttribute("aria-label","עוצרים"),x.dir="ltr",b.setAttribute("role","slider"),b.tabIndex=0,b.setAttribute("aria-label","איפה אנחנו בסרטון"),b.setAttribute("aria-valuemin",0),b.setAttribute("aria-valuemax",100),x.append(y,b),d.append(u,...s.still?[]:[x],g,m);let A=s.waitEl?.(t.wait)||de("div","v3w","<i></i><i></i><i></i><b>"+t.wait+"</b>"),R=de("div","v3u"),M=de("div","v3z"),E=de("button","",Er('<path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>')),I=de("button","",Er('<path d="M5 12H19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'));E.setAttribute("aria-label","להתקרב"),I.setAttribute("aria-label","להתרחק"),M.setAttribute("role","group"),M.setAttribute("aria-label","קרוב או רחוק"),M.append(E,de("i"),I),R.setAttribute("aria-hidden","true"),o.append(c,R,A,l,h,f,v,M,d),document.body.append(o);let z=s.kind in Xh&&(t.ROLE||[]).includes(s.kind)?s.kind:0,P=z?"crew":s.kind in e?s.kind:t.first,O=z||s.role,L=z&&!s.still&&t.ENTER?.[z]||0,k=a?a.W:0,Y=0,$=0,nt=0,rt=0,ft=0,K=t.TIE?s.tie in t.TIE?s.tie:Object.keys(t.TIE)[0]:"out",H="",V=a?.D,lt=1,at=0,tt=0,ct=L,yt=0,Tt=(navigator.hardwareConcurrency||4)<4,N=Math.min(s.dpr||window.devicePixelRatio||1,2),pt=[[2,N,1],[2,Math.min(N,1.55),1],[2,Math.min(N,1.55),2],[1,Math.min(N,1.35),2],[1,Math.min(N,1.1),2],[0,Math.min(N,.9),2]];Tt&&(yt=2);let et={crew:'<path d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-5 3.500-8 8-8s8 3 8 8Z" fill="currentColor"/>',up:'<path d="M12 3 21 8 12 13 3 8ZM3 12.500 12 17.500 21 12.500M3 16.800 12 21.800 21 16.800" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',skip:'<circle cx="12" cy="12" r="6.500" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2V22M2 12H22M5 5 19 19M19 5 5 19" stroke="currentColor" stroke-width="1.800"/>'};for(let F in e){let W=de("button","",(et[F]?Er(et[F]):"")+"<span>"+e[F].n+"</span>");W.dataset.k=F,W.onclick=()=>gt(F),g.append(W)}if(g.style.gridTemplateColumns=`repeat(${g.children.length},1fr)`,(t.ROLE||[]).length>1)for(let F of t.ROLE){let W=de("button","",Xh[F]);W.dataset.o=F,W.onclick=()=>gt("crew",F),v.append(W)}let mt=de("div","v3q"),ot=de("p","v3y"),st={},vt=0;if(ot.hidden=!0,t.TIE){let F=de("div","");F.setAttribute("role","group"),F.setAttribute("aria-label","איפה החבל קשור");for(let W in t.TIE){let q=st[W]=de("button","",t.TIE[W][0]);q.onclick=()=>Lt(W),F.append(q)}mt.append(F,ot),o.append(mt)}let St=()=>{for(let F in st)st[F].setAttribute("aria-pressed",F===K)},Lt=F=>{if(!V)return;let W=K!==F;K=V.tie=F,St(),h.classList.add("off"),ot.textContent=t.TIE[F][1],ot.hidden=!1,clearTimeout(vt),s.still||(vt=setTimeout(()=>{ot.hidden=!0},9e3)),W&&(s.snd?.("rope"),V.S.rest(0),H="",ut(),(s.still||!lt)&&Zt())},U=()=>{if(!V)return;let F=o.getBoundingClientRect(),W=d.getBoundingClientRect();Y=Math.max(1,F.width),$=Math.max(1,F.height-W.height+26),c.style.height=R.style.height=$+"px",M.style.top=Math.max(130,$*.5-49)+"px",v.style.bottom=W.height+10+"px",V.S.q=pt[yt][0],V.S.cam.fov=Y>$?44:52;let q=105e4,wt=pt[yt][1];V.size(Y,$,Math.min(wt,Math.sqrt(q/(Y*$))))},T=-1,j=-1,it=()=>{let F=Math.round(Math.min(1,L/n)*500)/5;F!==T&&(T=F,w.style.transform=`scaleX(${F/100})`,S.style.left=F+"%",F%2<.2&&b.setAttribute("aria-valuenow",Math.round(F)));let W=lt?L>=n?2:0:1;W!==j&&(j=W,y.innerHTML=[If,jx,Qx][W],y.setAttribute("aria-label",["עוצרים","ממשיכים","מההתחלה"][W]))},ut=()=>{let F=V.say(L);F[1]!==H&&(H=F[1],u.textContent=H,u.className="v3l"+(F[2]?" "+F[2]:""),!s.still&&!at&&(u.classList.remove("in"),u.offsetWidth,u.classList.add("in")));let W=L>=n-1.2;p.hidden!==(!s.still&&!W)&&(p.hidden=!s.still&&!W,o.classList.toggle("end",W)),it()},dt=()=>{for(let F of g.children)F.setAttribute("aria-pressed",F.dataset.k===P);v.hidden=P!=="crew"||!v.children.length;for(let F of v.children)F.setAttribute("aria-pressed",F.dataset.o===(V?.role||O))},Mt=()=>{for(let W of[...b.querySelectorAll("u")])W.remove();let F=V.lines?V.lines(1):V.marks?.()||[];for(let W of F)if(W[0]>.6&&W[0]<n){let q=de("u");q.style.left=W[0]/n*100+"%",b.append(q)}},At=()=>{V.yaw=V.pit=0,V.zoom=kt},gt=(F,W)=>{!V||F===P&&(!W||W===V.role)||(P=F,t.views?(V.set(F,W),At()):(V.set(F),At(),L=s.still?i[tt=2]:r.go,ct=L,Mt()),h.classList.toggle("off",Ft>60),H="",dt(),s.snd?.("call"),ut(),(s.still||!lt)&&Zt())},Et=F=>{L=Math.max(0,Math.min(n,F)),ct=L,ut(),Zt()};p.onclick=()=>{V&&(s.still?(tt=(tt+1)%i.length,L=i[tt]):(V.turn?.(),V.turn&&V.set(P,V.role),L=0,ct=0,lt=1),At(),ut(),s.still&&Zt())},y.onclick=()=>{V&&(L>=n?(L=0,ct=0,lt=1,At()):lt=lt?0:1,it())};{let F=1,W=q=>{let wt=b.getBoundingClientRect();Et((q.clientX-wt.left)/Math.max(1,wt.width)*n)};b.onpointerdown=q=>{if(V){try{b.setPointerCapture(q.pointerId)}catch{}F=lt||L>=n,at=1,lt=0,b.classList.add("on"),W(q)}},b.onpointermove=q=>{at&&W(q)},b.onpointerup=b.onpointercancel=()=>{at&&(at=0,lt=F?1:0,b.classList.remove("on"),it())},b.onkeydown=q=>{let wt={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[q.key];wt&&V&&(q.preventDefault(),Et(L+wt))}}let Nt=new Map,ht=0,re=0,Gt=0,Ft=0;c.onpointerdown=F=>{try{c.setPointerCapture(F.pointerId)}catch{}Nt.set(F.pointerId,[F.clientX,F.clientY]),ht=re=0,Gt=0},c.onpointermove=F=>{let W=Nt.get(F.pointerId);if(!W||!V)return;let q=F.clientX-W[0],wt=F.clientY-W[1];if(Nt.set(F.pointerId,[F.clientX,F.clientY]),Nt.size>1){let[It,bt]=[...Nt.values()],Ht=Math.hypot(It[0]-bt[0],It[1]-bt[1]);Gt&&Z(kt*Gt/Ht,0),Gt=Ht}else ht=q/Y*3.4,re=wt/$*2.2,V.yaw-=ht,V.pit=Math.max(-1,Math.min(1.2,V.pit+re)),Ft+=Math.abs(q)+Math.abs(wt),Ft>60&&h.classList.add("off");s.still&&Zt()},c.onpointerup=c.onpointercancel=F=>{Gt&&Z(kt),Nt.delete(F.pointerId),Gt=0},c.onwheel=F=>{F.preventDefault(),V&&Z(kt*(1+F.deltaY*.001))};let Ot=.6,Bt=t===Bs?1.7:2.3,te=F=>Math.max(Ot,Math.min(Bt,F)),kt=te(s.zoom||1.25),he=0,Z=(F,W=1)=>{if(kt=te(F),E.disabled=kt<=Ot+.01,I.disabled=kt>=Bt-.01,W&&s.onZoom?.(+kt.toFixed(2)),!V)return;if(V.S.rest(0),s.still||!W){V.zoom=kt,s.still&&Zt();return}let q=V.zoom,wt=kt,It=performance.now(),bt=++he;(function Ht(){if(ft||bt!==he||!V)return;let Xt=Math.min(1,(performance.now()-It)/260);V.zoom=q+(wt-q)*Xt*(2-Xt),V.S.rest(0),Xt<1&&requestAnimationFrame(Ht)})()};E.onclick=()=>Z(kt/1.22),I.onclick=()=>Z(kt*1.22),E.disabled=kt<=Ot+.01,I.disabled=kt>=Bt-.01,V&&(V.zoom=kt);let Pt=[0,1].map(()=>{let F=de("div","","<small></small><b></b><s></s>");return R.append(F),{e:F,k:"",w:0,h:0}}),Q=null,Ct="",Dt=()=>{if(!V.says)return;let F=V.w+"|"+V.tie;Ct!==F&&(Ct=F,Q=V.says(V.w));let W=Q.filter(bt=>L>=bt[0]&&L<bt[1]).slice(-2),q=V.S.cam,wt=q.position.y<0,It=[];Pt.forEach((bt,Ht)=>{let Xt=W[Ht];if(!Xt||V.cut&&!1||wt){bt.k&&(bt.k="",bt.e.style.visibility="hidden");return}let Kt=V.P[Xt[2]],$t=Kt?.stand;if(!$t)return;let Te=Xt[0]+Xt[4]+F;bt.k!==Te&&(bt.k=Te,bt.e.children[0].textContent=Xt[3],bt.e.children[1].textContent=Xt[4].replace(/״/g,""),bt.num=/^״?\d/.test(Xt[4]),bt.w=0,bt.t=L);let wn=$t.y+2.02-.62*Math.min(1.2,$t.c||0),ze=V.v0||(V.v0=q.position.clone());ze.set($t.x,wn,$t.z).project(q);let Sn=ze.clone(),ye=Sn.z>1||Sn.z<-1,Jt=(Sn.x*.5+.5)*Y,vi=(-Sn.y*.5+.5)*$,ue=0;ye&&(Jt=Sn.x>0?0:Y,vi=$*.45,ue=1),bt.w||(bt.e.className=bt.num?"n":"",bt.w=bt.e.offsetWidth,bt.h=bt.e.offsetHeight);let ri=bt.w/2+8,Po=Math.max(64,mt.childElementCount?124:64)+bt.h,$s=$-92,Io=Math.max(ri+(vi>$*.5-70&&vi<$*.5+150?56:0),Math.min(Y-ri,Jt)),Ce=Math.max(Po,Math.min($s,vi-10)),Zn=Io;if(!ye&&Ce>vi+6&&Ce-bt.h<vi+70){let oi=Jt<Y/2?1:-1;Zn=Math.max(ri,Math.min(Y-ri,Jt+oi*(bt.w/2+34)))}for(let oi of It)Math.abs(oi[0]-Zn)<(oi[2]+bt.w)/2+4&&Math.abs(oi[1]-Ce)<bt.h+10&&(Ce=oi[1]<$*.4?oi[1]+bt.h+14:Math.max(Po,oi[1]-bt.h-14));ue=ue||Math.abs(Zn-Jt)>bt.w/2||Math.abs(Ce-(vi-10))>30,It.push([Zn,Ce,bt.w]),bt.e.className=(bt.num?"n":"")+(ue?" far":"");let Js=s.still||!V.w0&&L-bt.t>.22?1:Math.max(.01,Math.min(1,(L-bt.t)/.22)),Fn=Js>=1?1:.6+.4*Js*(2.4-1.4*Js);bt.e.style.transform=`translate(${(Zn-bt.w/2).toFixed(1)}px,${(Ce-bt.h).toFixed(1)}px) scale(${Fn.toFixed(3)})`,bt.e.style.visibility="visible"})},Zt=()=>{if(!ft){if((s.still||at)&&V.S.rest(0),V.S.ri>=24)return;V.at(L,s.still?3+L:k),Dt()}},fe=()=>{let F=ct,W=L;if(ct=L,W<=F||!s.snd)return;let q=(wt,It)=>{wt>F&&wt<=W&&s.snd(It)};r.in>=0&&q(r.in,"drop"),r.hit>=0&&q(r.hit,"bump"),W>r.lay[0]+.3&&W<r.lay[1]-.6&&s.snd(r.lay0||"chain");for(let[wt,It]of r.more||[])q(wt,It);q(r.pull+.4,"rope")},xe=16.7,bn=0,ce=0,qe=0,Nn=0,Ar=0,Tr=0,bs=0,ws=[],Ys=F=>{if(ft)return;if(rt=requestAnimationFrame(Ys),document.hidden){nt=0;return}let W=nt?F-nt:xe;nt=F,ce+=W,bn++;let q=xe>25?1:pt[yt][2]*Math.max(1,Math.round(16.7/xe));if(bn%q)return;let wt=Math.min(.1*q,ce/1e3),It=ce;ce=0;let bt=!lt&&!at&&!Nt.size&&!ht&&!re&&!V.cut;bt?V.S.rest(1):(k+=wt,V.S.rest(0)),lt&&L<n&&(L=Math.min(n,L+wt)),!Nt.size&&(ht||re)&&(V.yaw-=ht,V.pit=Math.max(-1,Math.min(1.2,V.pit+re)),ht*=.93,re*=.93,Math.abs(ht)+Math.abs(re)<4e-4&&(ht=re=0)),L>=n&&!Nt.size&&!Ft&&P==="up"?V.yaw=Math.sin((k-(V.w0??(V.w0=k)))*.16)*.42:V.w0=void 0,lt&&fe(),Zt(),ut(),It<400&&!bt&&(Nn++,bs++,Tr=Math.max(Tr,It),It>xe*q*1.45&&qe++,Nn>=36&&(qe>12&&yt<pt.length-1&&(yt+=It>xe*q*2.6&&yt<4?2:1,yt=Math.min(yt,pt.length-1),U()),Nn=qe=0),s.meter&&F-Ar>1e3&&(f.textContent=Math.round(bs*1e3/(F-Ar))+" תמונות בשנייה · הארוכה "+Math.round(Tr)+" · רמה "+(yt+1),Ar=F,bs=0,Tr=0))},Zs=()=>{if(ft)return;ft=1,clearTimeout(vt),cancelAnimationFrame(rt),removeEventListener("resize",Ma),removeEventListener("keydown",ba),s.onLeave?.();let F=()=>{V&&(V.lost||tv?Lf(V,c):(V.S.drop(),V.shot=0,V.cut=null,jh(),xi={Show:t,D:V,cv:c,W:k,t:setTimeout(jh,45e3)})),o.remove(),ya=null,s.onClose?.({kind:P,seen:L>=n-1.2})};if(s.still||!o.animate)return F();let W=o.animate([{clipPath:`circle(150% at ${Cr})`,opacity:1},{clipPath:`circle(0% at ${Cr})`,opacity:.6}],{duration:330,easing:"cubic-bezier(.5,0,.8,.4)"});W.onfinish=W.oncancel=F},Ro=0,Ma=()=>{clearTimeout(Ro),Ro=setTimeout(()=>{!V||ft||(U(),s.still&&Zt())},120)},ba=F=>{F.key==="Escape"&&Zs()},Cr=`${(s.from?.[0]??innerWidth/2).toFixed(0)}px ${(s.from?.[1]??innerHeight*.8).toFixed(0)}px`;l.onclick=_.onclick=Zs,c.addEventListener("webglcontextlost",F=>{F.preventDefault(),xi?.cv===c&&(xi=null),!ft&&(V&&(V.lost=1),Zs())});let D=()=>{if(ft)return;try{V?(V.ev=s.ev||0,V.set(P,O),At()):V=new t(c,{kind:P,role:O,low:Tt,q:pt[yt][0],shmap:Tt?768:1536,ev:s.ev||0,context:s.context}),V.tie=K}catch(wt){return ft=1,o.remove(),ya=null,s.onFail?.(wt)}s.still&&(L=i[0]),dt(),St(),Mt(),U();let F=()=>{ft||(o.classList.add("on"),addEventListener("resize",Ma),s.still||(nt=0,ce=0,rt=requestAnimationFrame(Ys)))};if(s.still)return ut(),Zt(),F();let W=()=>{let wt=a?[]:[...t.warm||[r.go+1,8,n+1]];(function It(){if(ft)return;let bt=wt.shift();if(bt==null)return V.S.fresh=1,ut(),Zt(),requestAnimationFrame(F);V.S.fresh=1,V.at(Math.min(bt,n),k),requestAnimationFrame(It)})()},q=V.S;if(a||s.now||!q.r.compileAsync||!q.r.extensions.has("KHR_parallel_shader_compile"))return W();q.skip=1,V.at(.1,k),q.skip=0,q.r.compileAsync(q.scene,q.cam).then(W,W)};if(addEventListener("keydown",ba),o.animate&&!s.still){let F=o.animate([{clipPath:`circle(0% at ${Cr})`},{clipPath:`circle(150% at ${Cr})`}],{duration:460,easing:"cubic-bezier(.3,.05,.2,1)"});F.onfinish=()=>{ft||s.onFull?.()}}else s.onFull?.();if(u.textContent=t.title,dt(),p.hidden=!s.still,!s.still&&!s.now){let F=0,W=q=>{ft||V&&!a||ws.length>18||(F&&ws.push(q-F),F=q,requestAnimationFrame(W))};requestAnimationFrame(W)}let J=()=>{if(ws.length>6){let F=[...ws].sort((W,q)=>W-q)[ws.length>>1];F>25&&F<40?xe=33.3:F<12&&(xe=Math.max(6,F))}D()};return xe<12&&(xe=16.7),s.now?J():setTimeout(()=>{if(a)return J();let F=Nh(Tt);(function W(){if(ft)return;let q=F.shift();if(!q)return J();q(),setTimeout(W,16)})()},s.still?30:a?200:470),_.focus?.({preventScroll:!0}),ya={close:Zs,root:o,seek:Et,pick:gt,get stage(){return V},get level(){return yt},pickTie:Lt,get tie(){return K},get on(){return lt},get T(){return L},set T(F){L=F,ct=F}}}return Bf(nv);})();