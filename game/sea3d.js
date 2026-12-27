/* 3D window of the game. uses three.js r162, MIT licence, Copyright 2010-2024 three.js authors */
var SEA3D=(()=>{var za=Object.defineProperty;var Sd=Object.getOwnPropertyDescriptor;var Ed=Object.getOwnPropertyNames;var Ad=Object.prototype.hasOwnProperty;var Td=(s,t)=>{for(var e in t)za(s,e,{get:t[e],enumerable:!0})},Cd=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Ed(t))!Ad.call(s,i)&&i!==e&&za(s,i,{get:()=>t[i],enumerable:!(n=Sd(t,i))||n.enumerable});return s};var Rd=s=>Cd(za({},"__esModule",{value:!0}),s);var Vx={};Td(Vx,{ok:()=>_r,open:()=>Gx});var Pd=0,$l=1,Id=2;var Nu=1,ml=2,di=3,Pi=0,Xe=1,ne=2,qn=0,$s=1,Jl=2,Kl=3,jl=4,gl=5,rs=100,Ld=101,Dd=102,Ql=103,th=104,xl=200,vl=201,Ud=202,Nd=203,Dr=204,Ur=205,Fd=206,Od=207,zd=208,Bd=209,kd=210,Gd=211,Vd=212,Hd=213,Wd=214,Xd=0,qd=1,Yd=2,qo=3,Zd=4,$d=5,Jd=6,Kd=7,Fu=0,jd=1,Qd=2,Yn=0,tf=1,ef=2,nf=3,sf=4,rf=5,of=6,af=7,eh="attached",cf="detached",Ou=300,js=301,Qs=302,Sc=303,Ec=304,Ma=306,Nr=1e3,Dn=1001,Ac=1002,He=1003,nh=1004;var Mr=1005;var ke=1006,Ba=1007;var fi=1008;var Zn=1009,lf=1010,hf=1011,_l=1012,zu=1013,Ri=1014,Un=1015,ls=1016,Bu=1017,ku=1018,as=1020,uf=1021,sn=1023,df=1024,ff=1025,cs=1026,tr=1027,Gu=1028,Vu=1029,pf=1030,Hu=1031,Wu=1033,ka=33776,Ga=33777,Va=33778,Ha=33779,ih=35840,sh=35841,rh=35842,oh=35843,Xu=36196,ah=37492,ch=37496,lh=37808,hh=37809,uh=37810,dh=37811,fh=37812,ph=37813,mh=37814,gh=37815,xh=37816,vh=37817,_h=37818,yh=37819,Mh=37820,bh=37821,Wa=36492,wh=36494,Sh=36495,mf=36283,Eh=36284,Ah=36285,Th=36286;var Yo=2300,Zo=2301,Xa=2302,Ch=2400,Rh=2401,Ph=2402;var gf=3200,xf=3201,qu=0,vf=1,Ci="",Wn="srgb",Kn="srgb-linear",yl="display-p3",ba="display-p3-linear",$o="linear",me="srgb",Jo="rec709",Ko="p3";var Cs=7680;var Ih=519,_f=512,yf=513,Mf=514,Yu=515,bf=516,wf=517,Sf=518,Ef=519,Lh=35044;var jo="300 es",Tc=1035,pi=2e3,Qo=2001,Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qa=Math.PI/180,Cc=180/Math.PI;function ps(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[s&255]+$e[s>>8&255]+$e[s>>16&255]+$e[s>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function We(s,t,e){return Math.max(t,Math.min(e,s))}function Af(s,t){return(s%t+t)%t}function Ya(s,t,e){return(1-e)*s+e*t}function Dh(s){return(s&s-1)===0&&s!==0}function Rc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function br(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ln(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var mt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class s{constructor(t,e,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],v=i[0],m=i[3],p=i[6],y=i[1],x=i[4],_=i[7],b=i[2],w=i[5],E=i[8];return r[0]=a*v+o*y+c*b,r[3]=a*m+o*x+c*w,r[6]=a*p+o*_+c*E,r[1]=l*v+h*y+f*b,r[4]=l*m+h*x+f*w,r[7]=l*p+h*_+f*E,r[2]=u*v+d*y+g*b,r[5]=u*m+d*x+g*w,r[8]=u*p+d*_+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,g=e*f+n*u+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(i*l-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=u*v,t[4]=(h*e-i*c)*v,t[5]=(i*r-o*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Za.makeScale(t,e)),this}rotate(t){return this.premultiply(Za.makeRotation(-t)),this}translate(t,e){return this.premultiply(Za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Za=new Zt;function Zu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ta(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Tf(){let s=ta("canvas");return s.style.display="block",s}var Uh={};function Cf(s){s in Uh||(Uh[s]=!0,console.warn(s))}var Nh=new Zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Fh=new Zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),xo={[Kn]:{transfer:$o,primaries:Jo,toReference:s=>s,fromReference:s=>s},[Wn]:{transfer:me,primaries:Jo,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ba]:{transfer:$o,primaries:Ko,toReference:s=>s.applyMatrix3(Fh),fromReference:s=>s.applyMatrix3(Nh)},[yl]:{transfer:me,primaries:Ko,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Fh),fromReference:s=>s.applyMatrix3(Nh).convertLinearToSRGB()}},Rf=new Set([Kn,ba]),he={enabled:!0,_workingColorSpace:Kn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Rf.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=xo[t].toReference,i=xo[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return xo[s].primaries},getTransfer:function(s){return s===Ci?$o:xo[s].transfer}};function Js(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function $a(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Rs,ea=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Rs===void 0&&(Rs=ta("canvas")),Rs.width=t.width,Rs.height=t.height;let n=Rs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Rs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ta("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Js(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Js(e[n]/255)*255):e[n]=Js(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pf=0,na=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ja(i[a].image)):r.push(Ja(i[a]))}else r=Ja(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ja(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ea.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var If=0,gn=class s extends Ii{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Dn,i=Dn,r=ke,a=fi,o=sn,c=Zn,l=s.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=ps(),this.name="",this.source=new na(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nr:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case Ac:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nr:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case Ac:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Ou;gn.DEFAULT_ANISOTROPY=1;var fe=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,_=(d+1)/2,b=(p+1)/2,w=(h+u)/4,E=(f+v)/4,A=(g+m)/4;return x>_&&x>b?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=w/n,r=E/n):_>b?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=A/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=E/r,i=A/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-v)/y,this.z=(u-h)/y,this.w=Math.acos((l+d+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pc=class extends Ii{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new gn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new na(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Pc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ia=class extends gn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ic=class extends gn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ue=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3],u=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(f!==v||c!==u||l!==d||h!==g){let m=1-o,p=c*u+l*d+h*g+f*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let b=Math.sqrt(x),w=Math.atan2(b,p*y);m=Math.sin(m*w)/b,o=Math.sin(o*w)/b}let _=o*y;if(c=c*m+u*_,l=l*m+d*_,h=h*m+g*_,f=f*m+v*_,m===1-o){let b=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=b,l*=b,h*=b,f*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*f+c*d-l*u,t[e+1]=c*g+h*u+l*f-o*d,t[e+2]=l*g+h*d+o*u-c*f,t[e+3]=h*g-o*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),f=o(r/2),u=c(n/2),d=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=i*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=i+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ka.copy(this).projectOnVector(t),this.sub(Ka)}reflect(t){return this.sub(Ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ka=new z,Oh=new ue,$n=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vo.copy(n.boundingBox)),vo.applyMatrix4(t.matrixWorld),this.union(vo)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wr),_o.subVectors(this.max,wr),Ps.subVectors(t.a,wr),Is.subVectors(t.b,wr),Ls.subVectors(t.c,wr),bi.subVectors(Is,Ps),wi.subVectors(Ls,Is),ji.subVectors(Ps,Ls);let e=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-ji.z,ji.y,bi.z,0,-bi.x,wi.z,0,-wi.x,ji.z,0,-ji.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-ji.y,ji.x,0];return!ja(e,Ps,Is,Ls,_o)||(e=[1,0,0,0,1,0,0,0,1],!ja(e,Ps,Is,Ls,_o))?!1:(yo.crossVectors(bi,wi),e=[yo.x,yo.y,yo.z],ja(e,Ps,Is,Ls,_o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ai=[new z,new z,new z,new z,new z,new z,new z,new z],Rn=new z,vo=new $n,Ps=new z,Is=new z,Ls=new z,bi=new z,wi=new z,ji=new z,wr=new z,_o=new z,yo=new z,Qi=new z;function ja(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Qi.fromArray(s,r);let o=i.x*Math.abs(Qi.x)+i.y*Math.abs(Qi.y)+i.z*Math.abs(Qi.z),c=t.dot(Qi),l=e.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Lf=new $n,Sr=new z,Qa=new z,Jn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);let e=Sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Sr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(Qa)),this.expandByPoint(Sr.copy(t.center).sub(Qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new z,tc=new z,Mo=new z,Si=new z,ec=new z,bo=new z,nc=new z,Fr=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){tc.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(tc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Mo),o=Si.dot(this.direction),c=-Si.dot(Mo),l=Si.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*c-o,u=a*o-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(tc).addScaledVector(Mo,u),d}intersectSphere(t,e){ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),i=ci.dot(ci)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,i,r){ec.subVectors(e,t),bo.subVectors(n,t),nc.crossVectors(ec,bo);let a=this.direction.dot(nc),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Si.subVectors(this.origin,t);let c=o*this.direction.dot(bo.crossVectors(Si,bo));if(c<0)return null;let l=o*this.direction.dot(ec.cross(Si));if(l<0||c+l>a)return null;let h=-o*Si.dot(nc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class s{constructor(t,e,n,i,r,a,o,c,l,h,f,u,d,g,v,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,f,u,d,g,v,m)}set(t,e,n,i,r,a,o,c,l,h,f,u,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ds.setFromMatrixColumn(t,0).length(),r=1/Ds.setFromMatrixColumn(t,1).length(),a=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,g=o*h,v=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=u-v*l,e[9]=-o*c,e[2]=v-u*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,g=l*h,v=l*f;e[0]=u+v*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,g=l*h,v=l*f;e[0]=u-v*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,d=a*f,g=o*h,v=o*f;e[0]=c*h,e[4]=g*l-d,e[8]=u*l+v,e[1]=c*f,e[5]=v*l+u,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,d=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*f+g,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*c,d=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Df,t,Uf)}lookAt(t,e,n){let i=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ei.crossVectors(n,pn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ei.crossVectors(n,pn)),Ei.normalize(),wo.crossVectors(pn,Ei),i[0]=Ei.x,i[4]=wo.x,i[8]=pn.x,i[1]=Ei.y,i[5]=wo.y,i[9]=pn.y,i[2]=Ei.z,i[6]=wo.z,i[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],x=n[7],_=n[11],b=n[15],w=i[0],E=i[4],A=i[8],P=i[12],M=i[1],S=i[5],C=i[9],N=i[13],R=i[2],O=i[6],F=i[10],B=i[14],W=i[3],q=i[7],V=i[11],rt=i[15];return r[0]=a*w+o*M+c*R+l*W,r[4]=a*E+o*S+c*O+l*q,r[8]=a*A+o*C+c*F+l*V,r[12]=a*P+o*N+c*B+l*rt,r[1]=h*w+f*M+u*R+d*W,r[5]=h*E+f*S+u*O+d*q,r[9]=h*A+f*C+u*F+d*V,r[13]=h*P+f*N+u*B+d*rt,r[2]=g*w+v*M+m*R+p*W,r[6]=g*E+v*S+m*O+p*q,r[10]=g*A+v*C+m*F+p*V,r[14]=g*P+v*N+m*B+p*rt,r[3]=y*w+x*M+_*R+b*W,r[7]=y*E+x*S+_*O+b*q,r[11]=y*A+x*C+_*F+b*V,r[15]=y*P+x*N+_*B+b*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*f-i*l*f-r*o*u+n*l*u+i*o*d-n*c*d)+v*(+e*c*d-e*l*u+r*a*u-i*a*d+i*l*h-r*c*h)+m*(+e*l*f-e*o*d-r*a*f+n*a*d+r*o*h-n*l*h)+p*(-i*o*h-e*c*f+e*o*u+i*a*f-n*a*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=f*m*l-v*u*l+v*c*d-o*m*d-f*c*p+o*u*p,x=g*u*l-h*m*l-g*c*d+a*m*d+h*c*p-a*u*p,_=h*v*l-g*f*l+g*o*d-a*v*d-h*o*p+a*f*p,b=g*f*c-h*v*c-g*o*u+a*v*u+h*o*m-a*f*m,w=e*y+n*x+i*_+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=y*E,t[1]=(v*u*r-f*m*r-v*i*d+n*m*d+f*i*p-n*u*p)*E,t[2]=(o*m*r-v*c*r+v*i*l-n*m*l-o*i*p+n*c*p)*E,t[3]=(f*c*r-o*u*r-f*i*l+n*u*l+o*i*d-n*c*d)*E,t[4]=x*E,t[5]=(h*m*r-g*u*r+g*i*d-e*m*d-h*i*p+e*u*p)*E,t[6]=(g*c*r-a*m*r-g*i*l+e*m*l+a*i*p-e*c*p)*E,t[7]=(a*u*r-h*c*r+h*i*l-e*u*l-a*i*d+e*c*d)*E,t[8]=_*E,t[9]=(g*f*r-h*v*r-g*n*d+e*v*d+h*n*p-e*f*p)*E,t[10]=(a*v*r-g*o*r+g*n*l-e*v*l-a*n*p+e*o*p)*E,t[11]=(h*o*r-a*f*r-h*n*l+e*f*l+a*n*d-e*o*d)*E,t[12]=b*E,t[13]=(h*v*i-g*f*i+g*n*u-e*v*u-h*n*m+e*f*m)*E,t[14]=(g*o*i-a*v*i-g*n*c+e*v*c+a*n*m-e*o*m)*E,t[15]=(a*f*i-h*o*i+h*n*c-e*f*c-a*n*u+e*o*u)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,g=r*f,v=a*h,m=a*f,p=o*f,y=c*l,x=c*h,_=c*f,b=n.x,w=n.y,E=n.z;return i[0]=(1-(v+p))*b,i[1]=(d+_)*b,i[2]=(g-x)*b,i[3]=0,i[4]=(d-_)*w,i[5]=(1-(u+p))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(g+x)*E,i[9]=(m-y)*E,i[10]=(1-(u+v))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Ds.set(i[0],i[1],i[2]).length(),a=Ds.set(i[4],i[5],i[6]).length(),o=Ds.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Pn.copy(this);let l=1/r,h=1/a,f=1/o;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=f,Pn.elements[9]*=f,Pn.elements[10]*=f,e.setFromRotationMatrix(Pn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=pi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i),d,g;if(o===pi)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Qo)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=pi){let c=this.elements,l=1/(e-t),h=1/(n-i),f=1/(a-r),u=(e+t)*l,d=(n+i)*h,g,v;if(o===pi)g=(a+r)*f,v=-2*f;else if(o===Qo)g=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ds=new z,Pn=new Ot,Df=new z(0,0,0),Uf=new z(1,1,1),Ei=new z,wo=new z,pn=new z,zh=new Ot,Bh=new ue,Ge=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-We(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ge.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nf=0,kh=new z,Us=new ue,li=new Ot,So=new z,Er=new z,Ff=new z,Of=new ue,Gh=new z(1,0,0),Vh=new z(0,1,0),Hh=new z(0,0,1),zf={type:"added"},Bf={type:"removed"},ic={type:"childadded",child:null},sc={type:"childremoved",child:null},je=class s extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new z,e=new Ge,n=new ue,i=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Zt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(Gh,t)}rotateY(t){return this.rotateOnAxis(Vh,t)}rotateZ(t){return this.rotateOnAxis(Hh,t)}translateOnAxis(t,e){return kh.copy(t).applyQuaternion(this.quaternion),this.position.add(kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gh,t)}translateY(t){return this.translateOnAxis(Vh,t)}translateZ(t){return this.translateOnAxis(Hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?So.copy(t):So.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Er,So,this.up):li.lookAt(So,Er,this.up),this.quaternion.setFromRotationMatrix(li),i&&(li.extractRotation(i.matrixWorld),Us.setFromRotationMatrix(li),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(zf),ic.child=t,this.dispatchEvent(ic),ic.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bf),sc.child=t,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,Ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};je.DEFAULT_UP=new z(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new z,hi=new z,rc=new z,ui=new z,Ns=new z,Fs=new z,Wh=new z,oc=new z,ac=new z,cc=new z,Xs=class s{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),In.subVectors(t,e),i.cross(In);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){In.subVectors(i,e),hi.subVectors(n,e),rc.subVectors(t,e);let a=In.dot(In),o=In.dot(hi),c=In.dot(rc),l=hi.dot(hi),h=hi.dot(rc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ui.x),c.addScaledVector(a,ui.y),c.addScaledVector(o,ui.z),c)}static isFrontFacing(t,e,n,i){return In.subVectors(n,e),hi.subVectors(t,e),In.cross(hi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),In.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Ns.subVectors(i,n),Fs.subVectors(r,n),oc.subVectors(t,n);let c=Ns.dot(oc),l=Fs.dot(oc);if(c<=0&&l<=0)return e.copy(n);ac.subVectors(t,i);let h=Ns.dot(ac),f=Fs.dot(ac);if(h>=0&&f<=h)return e.copy(i);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Ns,a);cc.subVectors(t,r);let d=Ns.dot(cc),g=Fs.dot(cc);if(g>=0&&d<=g)return e.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Fs,o);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Wh.subVectors(r,i),o=(f-h)/(f-h+(d-g)),e.copy(i).addScaledVector(Wh,o);let p=1/(m+v+u);return a=v*p,o=u*p,e.copy(n).addScaledVector(Ns,a).addScaledVector(Fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function lc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=he.workingColorSpace){if(t=Af(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=lc(a,r,t+1/3),this.g=lc(a,r,t),this.b=lc(a,r,t-1/3)}return he.toWorkingColorSpace(this,i),this}setStyle(t,e=Wn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Wn){let n=$u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}copyLinearToSRGB(t){return this.r=$a(t.r),this.g=$a(t.g),this.b=$a(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Wn){return he.fromWorkingColorSpace(Je.copy(this),t),Math.round(We(Je.r*255,0,255))*65536+Math.round(We(Je.g*255,0,255))*256+Math.round(We(Je.b*255,0,255))}getHexString(t=Wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(Je.copy(this),e);let n=Je.r,i=Je.g,r=Je.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Wn){he.fromWorkingColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,i=Je.b;return t!==Wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(Eo);let n=Ya(Ai.h,Eo.h,e),i=Ya(Ai.s,Eo.s,e),r=Ya(Ai.l,Eo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new kt;kt.NAMES=$u;var kf=0,Li=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=$s,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dr,this.blendDst=Ur,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=qo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dr&&(n.blendSrc=this.blendSrc),this.blendDst!==Ur&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Or=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=Fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pe=new z,Ao=new mt,Ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Cf("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ao.fromBufferAttribute(this,e),Ao.applyMatrix3(t),this.setXY(e,Ao.x,Ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=br(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ln(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=br(e,this.array)),e}setX(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=br(e,this.array)),e}setY(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=br(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=br(e,this.array)),e}setW(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array),i=ln(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array),i=ln(i,this.array),r=ln(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lh&&(t.usage=this.usage),t}};var ra=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var oa=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Gf=0,Sn=new Ot,hc=new je,Os=new z,mn=new $n,Ar=new $n,Be=new z,ge=class s extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zu(t)?oa:ra)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return hc.lookAt(t),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Kt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(mn.min,Ar.min),mn.expandByPoint(Be),Be.addVectors(mn.max,Ar.max),mn.expandByPoint(Be)):(mn.expandByPoint(Ar.min),mn.expandByPoint(Ar.max))}mn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Be.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Be));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Be.fromBufferAttribute(o,l),c&&(Os.fromBufferAttribute(t,l),Be.add(Os)),i=Math.max(i,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<n.count;A++)o[A]=new z,c[A]=new z;let l=new z,h=new z,f=new z,u=new mt,d=new mt,g=new mt,v=new z,m=new z;function p(A,P,M){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,M),u.fromBufferAttribute(r,A),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,M),h.sub(l),f.sub(l),d.sub(u),g.sub(u);let S=1/(d.x*g.y-g.x*d.y);isFinite(S)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(S),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(S),o[A].add(v),o[P].add(v),o[M].add(v),c[A].add(m),c[P].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,P=y.length;A<P;++A){let M=y[A],S=M.start,C=M.count;for(let N=S,R=S+C;N<R;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let x=new z,_=new z,b=new z,w=new z;function E(A){b.fromBufferAttribute(i,A),w.copy(b);let P=o[A];x.copy(P),x.sub(b.multiplyScalar(b.dot(P))).normalize(),_.crossVectors(w,P);let S=_.dot(c[A])<0?-1:1;a.setXYZW(A,x.x,x.y,x.z,S)}for(let A=0,P=y.length;A<P;++A){let M=y[A],S=M.start,C=M.count;for(let N=S,R=S+C;N<R;N+=3)E(t.getX(N+0)),E(t.getX(N+1)),E(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new z,r=new z,a=new z,o=new z,c=new z,l=new z,h=new z,f=new z;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let p=0;p<h;p++)u[g++]=l[d++]}return new Ee(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xh=new Ot,ts=new Fr,To=new Jn,qh=new z,zs=new z,Bs=new z,ks=new z,uc=new z,Co=new z,Ro=new mt,Po=new mt,Io=new mt,Yh=new z,Zh=new z,$h=new z,Lo=new z,Do=new z,pt=class extends je{constructor(t=new ge,e=new Or){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Co.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(uc.fromBufferAttribute(f,t),a?Co.addScaledVector(uc,h):Co.addScaledVector(uc.sub(e),h))}e.add(Co)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(To.containsPoint(ts.origin)===!1&&(ts.intersectSphere(To,qh)===null||ts.origin.distanceToSquared(qh)>(t.far-t.near)**2))&&(Xh.copy(r).invert(),ts.copy(t.ray).applyMatrix4(Xh),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=x;_<b;_+=3){let w=o.getX(_),E=o.getX(_+1),A=o.getX(_+2);i=Uo(this,p,t,n,l,h,f,w,E,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let y=o.getX(m),x=o.getX(m+1),_=o.getX(m+2);i=Uo(this,a,t,n,l,h,f,y,x,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=x;_<b;_+=3){let w=_,E=_+1,A=_+2;i=Uo(this,p,t,n,l,h,f,w,E,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let y=m,x=m+1,_=m+2;i=Uo(this,a,t,n,l,h,f,y,x,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Vf(s,t,e,n,i,r,a,o){let c;if(t.side===Xe?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===Pi,o),c===null)return null;Do.copy(o),Do.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Do);return l<e.near||l>e.far?null:{distance:l,point:Do.clone(),object:s}}function Uo(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,zs),s.getVertexPosition(c,Bs),s.getVertexPosition(l,ks);let h=Vf(s,t,e,n,zs,Bs,ks,Lo);if(h){i&&(Ro.fromBufferAttribute(i,o),Po.fromBufferAttribute(i,c),Io.fromBufferAttribute(i,l),h.uv=Xs.getInterpolation(Lo,zs,Bs,ks,Ro,Po,Io,new mt)),r&&(Ro.fromBufferAttribute(r,o),Po.fromBufferAttribute(r,c),Io.fromBufferAttribute(r,l),h.uv1=Xs.getInterpolation(Lo,zs,Bs,ks,Ro,Po,Io,new mt)),a&&(Yh.fromBufferAttribute(a,o),Zh.fromBufferAttribute(a,c),$h.fromBufferAttribute(a,l),h.normal=Xs.getInterpolation(Lo,zs,Bs,ks,Yh,Zh,$h,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new z,materialIndex:0};Xs.getNormal(zs,Bs,ks,f.normal),h.face=f}return h}var ce=class s extends ge{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(f,2));function g(v,m,p,y,x,_,b,w,E,A,P){let M=_/E,S=b/A,C=_/2,N=b/2,R=w/2,O=E+1,F=A+1,B=0,W=0,q=new z;for(let V=0;V<F;V++){let rt=V*S-N;for(let _t=0;_t<O;_t++){let st=_t*M-C;q[v]=st*y,q[m]=rt*x,q[p]=R,l.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[p]=w>0?1:-1,h.push(q.x,q.y,q.z),f.push(_t/E),f.push(1-V/A),B+=1}}for(let V=0;V<A;V++)for(let rt=0;rt<E;rt++){let _t=u+rt+O*V,st=u+rt+O*(V+1),k=u+(rt+1)+O*(V+1),et=u+(rt+1)+O*V;c.push(_t,st,et),c.push(st,k,et),W+=6}o.addGroup(d,W,P),d+=W,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function er(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function nn(s){let t={};for(let e=0;e<s.length;e++){let n=er(s[e]);for(let i in n)t[i]=n[i]}return t}function Hf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ju(s){return s.getRenderTarget()===null?s.outputColorSpace:he.workingColorSpace}var Wf={clone:er,merge:nn},Xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xf,this.fragmentShader=qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=Hf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},aa=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new z,Jh=new mt,Kh=new mt,Ke=class extends aa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cc*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,Jh,Kh),e.subVectors(Kh,Jh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gs=-90,Vs=1,Lc=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ke(Gs,Vs,t,e);i.layers=this.layers,this.add(i);let r=new Ke(Gs,Vs,t,e);r.layers=this.layers,this.add(r);let a=new Ke(Gs,Vs,t,e);a.layers=this.layers,this.add(a);let o=new Ke(Gs,Vs,t,e);o.layers=this.layers,this.add(o);let c=new Ke(Gs,Vs,t,e);c.layers=this.layers,this.add(c);let l=new Ke(Gs,Vs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ca=class extends gn{constructor(t,e,n,i,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:js,super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Dc=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ca(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ke}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ce(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:qn});r.uniforms.tEquirect.value=e;let a=new pt(i,r),o=e.minFilter;return e.minFilter===fi&&(e.minFilter=ke),new Lc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},dc=new z,Yf=new z,Zf=new Zt,Ln=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=dc.subVectors(n,e).cross(Yf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(dc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zf.getNormalMatrix(t),i=this.coplanarPoint(dc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new Jn,No=new z,zr=class{constructor(t=new Ln,e=new Ln,n=new Ln,i=new Ln,r=new Ln,a=new Ln){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],f=i[6],u=i[7],d=i[8],g=i[9],v=i[10],m=i[11],p=i[12],y=i[13],x=i[14],_=i[15];if(n[0].setComponents(c-r,u-l,m-d,_-p).normalize(),n[1].setComponents(c+r,u+l,m+d,_+p).normalize(),n[2].setComponents(c+a,u+h,m+g,_+y).normalize(),n[3].setComponents(c-a,u-h,m-g,_-y).normalize(),n[4].setComponents(c-o,u-f,m-v,_-x).normalize(),e===pi)n[5].setComponents(c+o,u+f,m+v,_+x).normalize();else if(e===Qo)n[5].setComponents(o,f,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(No.x=i.normal.x>0?t.max.x:t.min.x,No.y=i.normal.y>0?t.max.y:t.min.y,No.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ku(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function $f(s,t){let e=t.isWebGL2,n=new WeakMap;function i(l,h){let f=l.array,u=l.usage,d=f.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,f,u),l.onUploadCallback();let v;if(f instanceof Float32Array)v=s.FLOAT;else if(f instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)v=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=s.SHORT;else if(f instanceof Uint32Array)v=s.UNSIGNED_INT;else if(f instanceof Int32Array)v=s.INT;else if(f instanceof Int8Array)v=s.BYTE;else if(f instanceof Uint8Array)v=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,h,f){let u=h.array,d=h._updateRange,g=h.updateRanges;if(s.bindBuffer(f,l),d.count===-1&&g.length===0&&s.bufferSubData(f,0,u),g.length!==0){for(let v=0,m=g.length;v<m;v++){let p=g[v];e?s.bufferSubData(f,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):s.bufferSubData(f,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(e?s.bufferSubData(f,d.offset*u.BYTES_PER_ELEMENT,u,d.offset,d.count):s.bufferSubData(f,d.offset*u.BYTES_PER_ELEMENT,u.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(s.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let u=n.get(l);(!u||u.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let f=n.get(l);if(f===void 0)n.set(l,i(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,l,h),f.version=l.version}}return{get:a,remove:o,update:c}}var hn=class s extends ge{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,f=t/o,u=e/c,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let y=p*u-a;for(let x=0;x<l;x++){let _=x*f-r;g.push(_,-y,0),v.push(0,0,1),m.push(x/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let x=y+l*p,_=y+l*(p+1),b=y+1+l*(p+1),w=y+1+l*p;d.push(x,_,w),d.push(_,b,w)}this.setIndex(d),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kf=`#ifdef USE_ALPHAHASH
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
#endif`,jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,np=`#ifdef USE_AOMAP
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
#endif`,ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sp=`#ifdef USE_BATCHING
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
#endif`,rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lp=`#ifdef USE_IRIDESCENCE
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
#endif`,hp=`#ifdef USE_BUMPMAP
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,_p=`#define PI 3.141592653589793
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
} // validated`,yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mp=`vec3 transformedNormal = objectNormal;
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
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tp=`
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
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Op=`#ifdef USE_GRADIENTMAP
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
}`,zp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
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
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zp=`PhysicalMaterial material;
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
#endif`,$p=`struct PhysicalMaterial {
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
}`,Jp=`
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,nm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,om=`#if defined( USE_POINTS_UV )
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
#endif`,am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,um=`#ifdef USE_MORPHNORMALS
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
#endif`,dm=`#ifdef USE_MORPHTARGETS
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
#endif`,fm=`#ifdef USE_MORPHTARGETS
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
#endif`,pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_m=`#ifdef USE_NORMALMAP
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
#endif`,ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Em=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nm=`float getShadowMask() {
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
}`,Fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Km=`uniform sampler2D t2D;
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`#include <common>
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
}`,i0=`#if DEPTH_PACKING == 3200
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
}`,s0=`#define DISTANCE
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
}`,r0=`#define DISTANCE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`uniform float scale;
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
}`,l0=`uniform vec3 diffuse;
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
}`,h0=`#include <common>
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
}`,u0=`uniform vec3 diffuse;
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
}`,d0=`#define LAMBERT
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
}`,f0=`#define LAMBERT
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
}`,p0=`#define MATCAP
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
}`,m0=`#define MATCAP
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
}`,g0=`#define NORMAL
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
}`,x0=`#define NORMAL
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
}`,v0=`#define PHONG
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
}`,_0=`#define PHONG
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
}`,y0=`#define STANDARD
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
}`,M0=`#define STANDARD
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
}`,b0=`#define TOON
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
}`,w0=`#define TOON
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
}`,S0=`uniform float size;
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
}`,E0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,T0=`uniform vec3 color;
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
}`,C0=`uniform float rotation;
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
}`,R0=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Jf,alphahash_pars_fragment:Kf,alphamap_fragment:jf,alphamap_pars_fragment:Qf,alphatest_fragment:tp,alphatest_pars_fragment:ep,aomap_fragment:np,aomap_pars_fragment:ip,batching_pars_vertex:sp,batching_vertex:rp,begin_vertex:op,beginnormal_vertex:ap,bsdfs:cp,iridescence_fragment:lp,bumpmap_pars_fragment:hp,clipping_planes_fragment:up,clipping_planes_pars_fragment:dp,clipping_planes_pars_vertex:fp,clipping_planes_vertex:pp,color_fragment:mp,color_pars_fragment:gp,color_pars_vertex:xp,color_vertex:vp,common:_p,cube_uv_reflection_fragment:yp,defaultnormal_vertex:Mp,displacementmap_pars_vertex:bp,displacementmap_vertex:wp,emissivemap_fragment:Sp,emissivemap_pars_fragment:Ep,colorspace_fragment:Ap,colorspace_pars_fragment:Tp,envmap_fragment:Cp,envmap_common_pars_fragment:Rp,envmap_pars_fragment:Pp,envmap_pars_vertex:Ip,envmap_physical_pars_fragment:Hp,envmap_vertex:Lp,fog_vertex:Dp,fog_pars_vertex:Up,fog_fragment:Np,fog_pars_fragment:Fp,gradientmap_pars_fragment:Op,lightmap_fragment:zp,lightmap_pars_fragment:Bp,lights_lambert_fragment:kp,lights_lambert_pars_fragment:Gp,lights_pars_begin:Vp,lights_toon_fragment:Wp,lights_toon_pars_fragment:Xp,lights_phong_fragment:qp,lights_phong_pars_fragment:Yp,lights_physical_fragment:Zp,lights_physical_pars_fragment:$p,lights_fragment_begin:Jp,lights_fragment_maps:Kp,lights_fragment_end:jp,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:tm,logdepthbuf_pars_vertex:em,logdepthbuf_vertex:nm,map_fragment:im,map_pars_fragment:sm,map_particle_fragment:rm,map_particle_pars_fragment:om,metalnessmap_fragment:am,metalnessmap_pars_fragment:cm,morphinstance_vertex:lm,morphcolor_vertex:hm,morphnormal_vertex:um,morphtarget_pars_vertex:dm,morphtarget_vertex:fm,normal_fragment_begin:pm,normal_fragment_maps:mm,normal_pars_fragment:gm,normal_pars_vertex:xm,normal_vertex:vm,normalmap_pars_fragment:_m,clearcoat_normal_fragment_begin:ym,clearcoat_normal_fragment_maps:Mm,clearcoat_pars_fragment:bm,iridescence_pars_fragment:wm,opaque_fragment:Sm,packing:Em,premultiplied_alpha_fragment:Am,project_vertex:Tm,dithering_fragment:Cm,dithering_pars_fragment:Rm,roughnessmap_fragment:Pm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Lm,shadowmap_pars_vertex:Dm,shadowmap_vertex:Um,shadowmask_pars_fragment:Nm,skinbase_vertex:Fm,skinning_pars_vertex:Om,skinning_vertex:zm,skinnormal_vertex:Bm,specularmap_fragment:km,specularmap_pars_fragment:Gm,tonemapping_fragment:Vm,tonemapping_pars_fragment:Hm,transmission_fragment:Wm,transmission_pars_fragment:Xm,uv_pars_fragment:qm,uv_pars_vertex:Ym,uv_vertex:Zm,worldpos_vertex:$m,background_vert:Jm,background_frag:Km,backgroundCube_vert:jm,backgroundCube_frag:Qm,cube_vert:t0,cube_frag:e0,depth_vert:n0,depth_frag:i0,distanceRGBA_vert:s0,distanceRGBA_frag:r0,equirect_vert:o0,equirect_frag:a0,linedashed_vert:c0,linedashed_frag:l0,meshbasic_vert:h0,meshbasic_frag:u0,meshlambert_vert:d0,meshlambert_frag:f0,meshmatcap_vert:p0,meshmatcap_frag:m0,meshnormal_vert:g0,meshnormal_frag:x0,meshphong_vert:v0,meshphong_frag:_0,meshphysical_vert:y0,meshphysical_frag:M0,meshtoon_vert:b0,meshtoon_frag:w0,points_vert:S0,points_frag:E0,shadow_vert:A0,shadow_frag:T0,sprite_vert:C0,sprite_frag:R0},St={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Xn={basic:{uniforms:nn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:nn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new kt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:nn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:nn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:nn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new kt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:nn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:nn([St.points,St.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:nn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:nn([St.common,St.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:nn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:nn([St.sprite,St.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:nn([St.common,St.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:nn([St.lights,St.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Xn.physical={uniforms:nn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Fo={r:0,b:0,g:0},ns=new Ge,P0=new Ot;function I0(s,t,e,n,i,r,a){let o=new kt(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function g(m,p){let y=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?e:t).get(x)),x===null?v(o,c):x&&x.isColor&&(v(x,1),y=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ma)?(h===void 0&&(h=new pt(new ce(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:er(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ns.copy(p.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(P0.makeRotationFromEuler(ns)),h.material.toneMapped=he.getTransfer(x.colorSpace)!==me,(f!==x||u!==x.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,d=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new pt(new hn(2,2),new qe({name:"BackgroundMaterial",uniforms:er(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=he.getTransfer(x.colorSpace)!==me,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,f=x,u=x.version,d=s.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,p){m.getRGB(Fo,Ju(s)),n.buffers.color.setClear(Fo.r,Fo.g,Fo.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),c=p,v(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,v(o,c)},render:g}}function L0(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=m(null),l=c,h=!1;function f(R,O,F,B,W){let q=!1;if(a){let V=v(B,F,O);l!==V&&(l=V,d(l.object)),q=p(R,B,F,W),q&&y(R,B,F,W)}else{let V=O.wireframe===!0;(l.geometry!==B.id||l.program!==F.id||l.wireframe!==V)&&(l.geometry=B.id,l.program=F.id,l.wireframe=V,q=!0)}W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),(q||h)&&(h=!1,A(R,O,F,B),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function u(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function d(R){return n.isWebGL2?s.bindVertexArray(R):r.bindVertexArrayOES(R)}function g(R){return n.isWebGL2?s.deleteVertexArray(R):r.deleteVertexArrayOES(R)}function v(R,O,F){let B=F.wireframe===!0,W=o[R.id];W===void 0&&(W={},o[R.id]=W);let q=W[O.id];q===void 0&&(q={},W[O.id]=q);let V=q[B];return V===void 0&&(V=m(u()),q[B]=V),V}function m(R){let O=[],F=[],B=[];for(let W=0;W<i;W++)O[W]=0,F[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:B,object:R,attributes:{},index:null}}function p(R,O,F,B){let W=l.attributes,q=O.attributes,V=0,rt=F.getAttributes();for(let _t in rt)if(rt[_t].location>=0){let k=W[_t],et=q[_t];if(et===void 0&&(_t==="instanceMatrix"&&R.instanceMatrix&&(et=R.instanceMatrix),_t==="instanceColor"&&R.instanceColor&&(et=R.instanceColor)),k===void 0||k.attribute!==et||et&&k.data!==et.data)return!0;V++}return l.attributesNum!==V||l.index!==B}function y(R,O,F,B){let W={},q=O.attributes,V=0,rt=F.getAttributes();for(let _t in rt)if(rt[_t].location>=0){let k=q[_t];k===void 0&&(_t==="instanceMatrix"&&R.instanceMatrix&&(k=R.instanceMatrix),_t==="instanceColor"&&R.instanceColor&&(k=R.instanceColor));let et={};et.attribute=k,k&&k.data&&(et.data=k.data),W[_t]=et,V++}l.attributes=W,l.attributesNum=V,l.index=B}function x(){let R=l.newAttributes;for(let O=0,F=R.length;O<F;O++)R[O]=0}function _(R){b(R,0)}function b(R,O){let F=l.newAttributes,B=l.enabledAttributes,W=l.attributeDivisors;F[R]=1,B[R]===0&&(s.enableVertexAttribArray(R),B[R]=1),W[R]!==O&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,O),W[R]=O)}function w(){let R=l.newAttributes,O=l.enabledAttributes;for(let F=0,B=O.length;F<B;F++)O[F]!==R[F]&&(s.disableVertexAttribArray(F),O[F]=0)}function E(R,O,F,B,W,q,V){V===!0?s.vertexAttribIPointer(R,O,F,W,q):s.vertexAttribPointer(R,O,F,B,W,q)}function A(R,O,F,B){if(n.isWebGL2===!1&&(R.isInstancedMesh||B.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let W=B.attributes,q=F.getAttributes(),V=O.defaultAttributeValues;for(let rt in q){let _t=q[rt];if(_t.location>=0){let st=W[rt];if(st===void 0&&(rt==="instanceMatrix"&&R.instanceMatrix&&(st=R.instanceMatrix),rt==="instanceColor"&&R.instanceColor&&(st=R.instanceColor)),st!==void 0){let k=st.normalized,et=st.itemSize,yt=e.get(st);if(yt===void 0)continue;let lt=yt.buffer,gt=yt.type,Mt=yt.bytesPerElement,Pt=n.isWebGL2===!0&&(gt===s.INT||gt===s.UNSIGNED_INT||st.gpuType===zu);if(st.isInterleavedBufferAttribute){let Ct=st.data,U=Ct.stride,dt=st.offset;if(Ct.isInstancedInterleavedBuffer){for(let tt=0;tt<_t.locationSize;tt++)b(_t.location+tt,Ct.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let tt=0;tt<_t.locationSize;tt++)_(_t.location+tt);s.bindBuffer(s.ARRAY_BUFFER,lt);for(let tt=0;tt<_t.locationSize;tt++)E(_t.location+tt,et/_t.locationSize,gt,k,U*Mt,(dt+et/_t.locationSize*tt)*Mt,Pt)}else{if(st.isInstancedBufferAttribute){for(let Ct=0;Ct<_t.locationSize;Ct++)b(_t.location+Ct,st.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ct=0;Ct<_t.locationSize;Ct++)_(_t.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,lt);for(let Ct=0;Ct<_t.locationSize;Ct++)E(_t.location+Ct,et/_t.locationSize,gt,k,et*Mt,et/_t.locationSize*Ct*Mt,Pt)}}else if(V!==void 0){let k=V[rt];if(k!==void 0)switch(k.length){case 2:s.vertexAttrib2fv(_t.location,k);break;case 3:s.vertexAttrib3fv(_t.location,k);break;case 4:s.vertexAttrib4fv(_t.location,k);break;default:s.vertexAttrib1fv(_t.location,k)}}}}w()}function P(){C();for(let R in o){let O=o[R];for(let F in O){let B=O[F];for(let W in B)g(B[W].object),delete B[W];delete O[F]}delete o[R]}}function M(R){if(o[R.id]===void 0)return;let O=o[R.id];for(let F in O){let B=O[F];for(let W in B)g(B[W].object),delete B[W];delete O[F]}delete o[R.id]}function S(R){for(let O in o){let F=o[O];if(F[R.id]===void 0)continue;let B=F[R.id];for(let W in B)g(B[W].object),delete B[W];delete F[R.id]}}function C(){N(),h=!0,l!==c&&(l=c,d(l.object))}function N(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:C,resetDefaultState:N,dispose:P,releaseStatesOfGeometry:M,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:_,disableUnusedAttributes:w}}function D0(s,t,e,n){let i=n.isWebGL2,r;function a(h){r=h}function o(h,f){s.drawArrays(r,h,f),e.update(f,r,1)}function c(h,f,u){if(u===0)return;let d,g;if(i)d=s,g="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,f,u),e.update(f,r,u)}function l(h,f,u){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<u;g++)this.render(h[g],f[g]);else{d.multiDrawArraysWEBGL(r,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=f[v];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function U0(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=u>0,_=a||t.has("OES_texture_float"),b=x&&_,w=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:_,floatVertexTextures:b,maxSamples:w}}function N0(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Ln,o=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=s.get(f);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,x=y*4,_=p.clippingState||null;c.value=_,_=h(g,u,x,d);for(let b=0;b!==x;++b)_[b]=e[b];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=d+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=d;x!==v;++x,_+=4)a.copy(f[x]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function F0(s){let t=new WeakMap;function e(a,o){return o===Sc?a.mapping=js:o===Ec&&(a.mapping=Qs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Sc||o===Ec)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Dc(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var nr=class extends aa{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qs=4,jh=[.125,.215,.35,.446,.526,.582],os=20,fc=new nr,Qh=new kt,pc=null,mc=0,gc=0,ss=(1+Math.sqrt(5))/2,Hs=1/ss,tu=[new z(1,1,1),new z(-1,1,1),new z(1,1,-1),new z(-1,1,-1),new z(0,ss,Hs),new z(0,ss,-Hs),new z(Hs,0,ss),new z(-Hs,0,ss),new z(ss,Hs,0),new z(-ss,Hs,0)],ir=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pc,mc,gc),t.scissorTest=!1,Oo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ke,minFilter:ke,generateMipmaps:!1,type:ls,format:sn,colorSpace:Kn,depthBuffer:!1},i=eu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=O0(r)),this._blurMaterial=z0(r,t,e)}return i}_compileMaterial(t){let e=new pt(this._lodPlanes[0],t);this._renderer.compile(e,fc)}_sceneToCubeUV(t,e,n,i){let o=new Ke(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Qh),h.toneMapping=Yn,h.autoClear=!1;let d=new Or({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),g=new pt(new ce,d),v=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(Qh),v=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):y===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let x=this._cubeSize;Oo(i,y*x,p>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===js||t.mapping===Qs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=iu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nu());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new pt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Oo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,fc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=tu[(i-1)%tu.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new pt(this._lodPlanes[i],l),u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*os-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):os;m>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);let p=[],y=0;for(let E=0;E<os;++E){let A=E/v,P=Math.exp(-A*A/2);p.push(P),E===0?y+=P:E<m&&(y+=2*P)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;let _=this._sizeLods[i],b=3*_*(i>x-qs?i-x+qs:0),w=4*(this._cubeSize-_);Oo(e,b,w,3*_,2*_),c.setRenderTarget(e),c.render(f,fc)}};function O0(s){let t=[],e=[],n=[],i=s,r=s-qs+1+jh.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let c=1/o;a>s-qs?c=jh[a-s+qs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*d),x=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let w=0;w<d;w++){let E=w%3*2/3-1,A=w>2?0:-1,P=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];y.set(P,v*g*w),x.set(u,m*g*w);let M=[w,w,w,w,w,w];_.set(M,p*g*w)}let b=new ge;b.setAttribute("position",new Ee(y,v)),b.setAttribute("uv",new Ee(x,m)),b.setAttribute("faceIndex",new Ee(_,p)),t.push(b),i>qs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function eu(s,t,e){let n=new Nn(s,t,e);return n.texture.mapping=Ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function z0(s,t,e){let n=new Float32Array(os),i=new z(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function nu(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function iu(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Ml(){return`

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
	`}function B0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Sc||c===Ec,h=c===js||c===Qs;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=t.get(o);return e===null&&(e=new ir(s)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),t.set(o,f),f.texture}else{if(t.has(o))return t.get(o).texture;{let f=o.image;if(l&&f&&f.height>0||h&&f&&i(f)){e===null&&(e=new ir(s));let u=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function k0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function G0(s,t,e,n){let i={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}u.removeEventListener("dispose",a),delete i[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let g in u)t.update(u[g],s.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],s.ARRAY_BUFFER)}}function l(f){let u=[],d=f.index,g=f.attributes.position,v=0;if(d!==null){let y=d.array;v=d.version;for(let x=0,_=y.length;x<_;x+=3){let b=y[x+0],w=y[x+1],E=y[x+2];u.push(b,w,w,E,E,b)}}else if(g!==void 0){let y=g.array;v=g.version;for(let x=0,_=y.length/3-1;x<_;x+=3){let b=x+0,w=x+1,E=x+2;u.push(b,w,w,E,E,b)}}else return;let m=new(Zu(u)?oa:ra)(u,1);m.version=v;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function V0(s,t,e,n){let i=n.isWebGL2,r;function a(d){r=d}let o,c;function l(d){o=d.type,c=d.bytesPerElement}function h(d,g){s.drawElements(r,g,o,d*c),e.update(g,r,1)}function f(d,g,v){if(v===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,o,d*c,v),e.update(g,r,v)}function u(d,g,v){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<v;p++)this.render(d[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,o,d,0,v);let p=0;for(let y=0;y<v;y++)p+=g[y];e.update(p,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=f,this.renderMultiDraw=u}function H0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function W0(s,t){return s[0]-t[0]}function X0(s,t){return Math.abs(t[1])-Math.abs(s[1])}function q0(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,a=new fe,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,f){let u=l.morphTargetInfluences;if(t.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,v=r.get(h);if(v===void 0||v.count!==g){let C=function(){M.dispose(),r.delete(h),h.removeEventListener("dispose",C)};v!==void 0&&v.texture.dispose();let m=h.morphAttributes.position!==void 0,p=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],_=h.morphAttributes.normal||[],b=h.morphAttributes.color||[],w=0;m===!0&&(w=1),p===!0&&(w=2),y===!0&&(w=3);let E=h.attributes.position.count*w,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let P=new Float32Array(E*A*4*g),M=new ia(P,E,A,g);M.type=Un,M.needsUpdate=!0;let S=w*4;for(let N=0;N<g;N++){let R=x[N],O=_[N],F=b[N],B=E*A*4*N;for(let W=0;W<R.count;W++){let q=W*S;m===!0&&(a.fromBufferAttribute(R,W),P[B+q+0]=a.x,P[B+q+1]=a.y,P[B+q+2]=a.z,P[B+q+3]=0),p===!0&&(a.fromBufferAttribute(O,W),P[B+q+4]=a.x,P[B+q+5]=a.y,P[B+q+6]=a.z,P[B+q+7]=0),y===!0&&(a.fromBufferAttribute(F,W),P[B+q+8]=a.x,P[B+q+9]=a.y,P[B+q+10]=a.z,P[B+q+11]=F.itemSize===4?a.w:1)}}v={count:g,texture:M,size:new mt(E,A)},r.set(h,v),h.addEventListener("dispose",C)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",l.morphTexture,e);else{let m=0;for(let y=0;y<u.length;y++)m+=u[y];let p=h.morphTargetsRelative?1:1-m;f.getUniforms().setValue(s,"morphTargetBaseInfluence",p),f.getUniforms().setValue(s,"morphTargetInfluences",u)}f.getUniforms().setValue(s,"morphTargetsTexture",v.texture,e),f.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}else{let d=u===void 0?0:u.length,g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let x=0;x<d;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<d;x++){let _=g[x];_[0]=x,_[1]=u[x]}g.sort(X0);for(let x=0;x<8;x++)x<d&&g[x][1]?(o[x][0]=g[x][0],o[x][1]=g[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(W0);let v=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let _=o[x],b=_[0],w=_[1];b!==Number.MAX_SAFE_INTEGER&&w?(v&&h.getAttribute("morphTarget"+x)!==v[b]&&h.setAttribute("morphTarget"+x,v[b]),m&&h.getAttribute("morphNormal"+x)!==m[b]&&h.setAttribute("morphNormal"+x,m[b]),i[x]=w,p+=w):(v&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),i[x]=0)}let y=h.morphTargetsRelative?1:1-p;f.getUniforms().setValue(s,"morphTargetBaseInfluence",y),f.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function Y0(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(i.get(f)!==l&&(t.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return f}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var la=class extends gn{constructor(t,e,n,i,r,a,o,c,l,h){if(h=h!==void 0?h:cs,h!==cs&&h!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cs&&(n=Ri),n===void 0&&h===tr&&(n=as),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:He,this.minFilter=c!==void 0?c:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ju=new gn,Qu=new la(1,1);Qu.compareFunction=Yu;var td=new ia,ed=new Ic,nd=new ca,su=[],ru=[],ou=new Float32Array(16),au=new Float32Array(9),cu=new Float32Array(4);function ar(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=su[i];if(r===void 0&&(r=new Float32Array(i),su[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ie(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function wa(s,t){let e=ru[t];e===void 0&&(e=new Int32Array(t),ru[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Z0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function $0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function J0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function K0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function j0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;cu.set(n),s.uniformMatrix2fv(this.addr,!1,cu),Le(e,n)}}function Q0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;au.set(n),s.uniformMatrix3fv(this.addr,!1,au),Le(e,n)}}function tg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;ou.set(n),s.uniformMatrix4fv(this.addr,!1,ou),Le(e,n)}}function eg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function rg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function lg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Qu:ju;e.setTexture2D(t||r,i)}function hg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ed,i)}function ug(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||nd,i)}function dg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||td,i)}function fg(s){switch(s){case 5126:return Z0;case 35664:return $0;case 35665:return J0;case 35666:return K0;case 35674:return j0;case 35675:return Q0;case 35676:return tg;case 5124:case 35670:return eg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return og;case 36295:return ag;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return dg}}function pg(s,t){s.uniform1fv(this.addr,t)}function mg(s,t){let e=ar(t,this.size,2);s.uniform2fv(this.addr,e)}function gg(s,t){let e=ar(t,this.size,3);s.uniform3fv(this.addr,e)}function xg(s,t){let e=ar(t,this.size,4);s.uniform4fv(this.addr,e)}function vg(s,t){let e=ar(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function _g(s,t){let e=ar(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function yg(s,t){let e=ar(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Mg(s,t){s.uniform1iv(this.addr,t)}function bg(s,t){s.uniform2iv(this.addr,t)}function wg(s,t){s.uniform3iv(this.addr,t)}function Sg(s,t){s.uniform4iv(this.addr,t)}function Eg(s,t){s.uniform1uiv(this.addr,t)}function Ag(s,t){s.uniform2uiv(this.addr,t)}function Tg(s,t){s.uniform3uiv(this.addr,t)}function Cg(s,t){s.uniform4uiv(this.addr,t)}function Rg(s,t,e){let n=this.cache,i=t.length,r=wa(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||ju,r[a])}function Pg(s,t,e){let n=this.cache,i=t.length,r=wa(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ed,r[a])}function Ig(s,t,e){let n=this.cache,i=t.length,r=wa(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||nd,r[a])}function Lg(s,t,e){let n=this.cache,i=t.length,r=wa(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||td,r[a])}function Dg(s){switch(s){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return xg;case 35674:return vg;case 35675:return _g;case 35676:return yg;case 5124:case 35670:return Mg;case 35667:case 35671:return bg;case 35668:case 35672:return wg;case 35669:case 35673:return Sg;case 5125:return Eg;case 36294:return Ag;case 36295:return Tg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Lg}}var Uc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fg(e.type)}},Nc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dg(e.type)}},Fc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},xc=/(\w+)(\])?(\[|\.)?/g;function lu(s,t){s.seq.push(t),s.map[t.id]=t}function Ug(s,t,e){let n=s.name,i=n.length;for(xc.lastIndex=0;;){let r=xc.exec(n),a=xc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){lu(e,l===void 0?new Uc(o,s,t):new Nc(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Fc(o),lu(e,f)),e=f}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Ug(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function hu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Ng=37297,Fg=0;function Og(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function zg(s){let t=he.getPrimaries(he.workingColorSpace),e=he.getPrimaries(s),n;switch(t===e?n="":t===Ko&&e===Jo?n="LinearDisplayP3ToLinearSRGB":t===Jo&&e===Ko&&(n="LinearSRGBToLinearDisplayP3"),s){case Kn:case ba:return[n,"LinearTransferOETF"];case Wn:case yl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function uu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Og(s.getShaderSource(t),a)}else return i}function Bg(s,t){let e=zg(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function kg(s,t){let e;switch(t){case tf:e="Linear";break;case ef:e="Reinhard";break;case nf:e="OptimizedCineon";break;case sf:e="ACESFilmic";break;case of:e="AgX";break;case af:e="Neutral";break;case rf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Gg(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.alphaToCoverage||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ys).join(`
`)}function Vg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function Hg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ys(s){return s!==""}function du(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(s){return s.replace(Xg,Yg)}var qg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Yg(s,t){let e=te[t];if(e===void 0){let n=qg.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Oc(e)}var Zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(s){return s.replace(Zg,$g)}function $g(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function mu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Jg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Nu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ml?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function Kg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case js:case Qs:t="ENVMAP_TYPE_CUBE";break;case Ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jg(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Qs&&(t="ENVMAP_MODE_REFRACTION"),t}function Qg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Fu:t="ENVMAP_BLENDING_MULTIPLY";break;case jd:t="ENVMAP_BLENDING_MIX";break;case Qd:t="ENVMAP_BLENDING_ADD";break}return t}function t1(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function e1(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Jg(e),l=Kg(e),h=jg(e),f=Qg(e),u=t1(e),d=e.isWebGL2?"":Gg(e),g=Vg(e),v=Hg(r),m=i.createProgram(),p,y,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ys).join(`
`),p.length>0&&(p+=`
`),y=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ys).join(`
`),y.length>0&&(y+=`
`)):(p=[mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),y=[d,mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?te.tonemapping_pars_fragment:"",e.toneMapping!==Yn?kg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Bg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ys).join(`
`)),a=Oc(a),a=du(a,e),a=fu(a,e),o=Oc(o),o=du(o,e),o=fu(o,e),a=pu(a),o=pu(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===jo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let _=x+p+a,b=x+y+o,w=hu(i,i.VERTEX_SHADER,_),E=hu(i,i.FRAGMENT_SHADER,b);i.attachShader(m,w),i.attachShader(m,E),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function A(C){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(m).trim(),R=i.getShaderInfoLog(w).trim(),O=i.getShaderInfoLog(E).trim(),F=!0,B=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,w,E);else{let W=uu(i,w,"vertex"),q=uu(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+W+`
`+q)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(R===""||O==="")&&(B=!1);B&&(C.diagnostics={runnable:F,programLog:N,vertexShader:{log:R,prefix:p},fragmentShader:{log:O,prefix:y}})}i.deleteShader(w),i.deleteShader(E),P=new Ks(i,m),M=Wg(i,m)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(m,Ng)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=E,this}var n1=0,zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bc(t),e.set(t,n)),n}},Bc=class{constructor(t){this.id=n1++,this.code=t,this.usedTimes=0}};function i1(s,t,e,n,i,r,a){let o=new sa,c=new zc,l=new Set,h=[],f=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,g=i.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,S,C,N,R){let O=N.fog,F=R.geometry,B=M.isMeshStandardMaterial?N.environment:null,W=(M.isMeshStandardMaterial?e:t).get(M.envMap||B),q=W&&W.mapping===Ma?W.image.height:null,V=v[M.type];M.precision!==null&&(g=i.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));let rt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,_t=rt!==void 0?rt.length:0,st=0;F.morphAttributes.position!==void 0&&(st=1),F.morphAttributes.normal!==void 0&&(st=2),F.morphAttributes.color!==void 0&&(st=3);let k,et,yt,lt;if(V){let Bt=Xn[V];k=Bt.vertexShader,et=Bt.fragmentShader}else k=M.vertexShader,et=M.fragmentShader,c.update(M),yt=c.getVertexShaderID(M),lt=c.getFragmentShaderID(M);let gt=s.getRenderTarget(),Mt=R.isInstancedMesh===!0,Pt=R.isBatchedMesh===!0,Ct=!!M.map,U=!!M.matcap,dt=!!W,tt=!!M.aoMap,xt=!!M.lightMap,ot=!!M.bumpMap,At=!!M.normalMap,Et=!!M.displacementMap,Rt=!!M.emissiveMap,Gt=!!M.metalnessMap,L=!!M.roughnessMap,T=M.anisotropy>0,J=M.clearcoat>0,it=M.iridescence>0,ct=M.sheen>0,ht=M.transmission>0,ut=T&&!!M.anisotropyMap,bt=J&&!!M.clearcoatMap,at=J&&!!M.clearcoatNormalMap,vt=J&&!!M.clearcoatRoughnessMap,Lt=it&&!!M.iridescenceMap,ft=it&&!!M.iridescenceThicknessMap,oe=ct&&!!M.sheenColorMap,Wt=ct&&!!M.sheenRoughnessMap,Nt=!!M.specularMap,Ft=!!M.specularColorMap,Dt=!!M.specularIntensityMap,jt=ht&&!!M.transmissionMap,Xt=ht&&!!M.thicknessMap,ae=!!M.gradientMap,G=!!M.alphaMap,Tt=M.alphaTest>0,Z=!!M.alphaHash,H=!!M.extensions,nt=Yn;M.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(nt=s.toneMapping);let wt={isWebGL2:f,shaderID:V,shaderType:M.type,shaderName:M.name,vertexShader:k,fragmentShader:et,defines:M.defines,customVertexShaderID:yt,customFragmentShaderID:lt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:Pt,instancing:Mt,instancingColor:Mt&&R.instanceColor!==null,instancingMorph:Mt&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:gt===null?s.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Kn,alphaToCoverage:!!M.alphaToCoverage,map:Ct,matcap:U,envMap:dt,envMapMode:dt&&W.mapping,envMapCubeUVHeight:q,aoMap:tt,lightMap:xt,bumpMap:ot,normalMap:At,displacementMap:d&&Et,emissiveMap:Rt,normalMapObjectSpace:At&&M.normalMapType===vf,normalMapTangentSpace:At&&M.normalMapType===qu,metalnessMap:Gt,roughnessMap:L,anisotropy:T,anisotropyMap:ut,clearcoat:J,clearcoatMap:bt,clearcoatNormalMap:at,clearcoatRoughnessMap:vt,iridescence:it,iridescenceMap:Lt,iridescenceThicknessMap:ft,sheen:ct,sheenColorMap:oe,sheenRoughnessMap:Wt,specularMap:Nt,specularColorMap:Ft,specularIntensityMap:Dt,transmission:ht,transmissionMap:jt,thicknessMap:Xt,gradientMap:ae,opaque:M.transparent===!1&&M.blending===$s&&M.alphaToCoverage===!1,alphaMap:G,alphaTest:Tt,alphaHash:Z,combine:M.combine,mapUv:Ct&&m(M.map.channel),aoMapUv:tt&&m(M.aoMap.channel),lightMapUv:xt&&m(M.lightMap.channel),bumpMapUv:ot&&m(M.bumpMap.channel),normalMapUv:At&&m(M.normalMap.channel),displacementMapUv:Et&&m(M.displacementMap.channel),emissiveMapUv:Rt&&m(M.emissiveMap.channel),metalnessMapUv:Gt&&m(M.metalnessMap.channel),roughnessMapUv:L&&m(M.roughnessMap.channel),anisotropyMapUv:ut&&m(M.anisotropyMap.channel),clearcoatMapUv:bt&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:at&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&m(M.sheenRoughnessMap.channel),specularMapUv:Nt&&m(M.specularMap.channel),specularColorMapUv:Ft&&m(M.specularColorMap.channel),specularIntensityMapUv:Dt&&m(M.specularIntensityMap.channel),transmissionMapUv:jt&&m(M.transmissionMap.channel),thicknessMapUv:Xt&&m(M.thicknessMap.channel),alphaMapUv:G&&m(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(At||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(Ct||G),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:R.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:st,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:nt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Ct&&M.map.isVideoTexture===!0&&he.getTransfer(M.map.colorSpace)===me,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ne,flipSided:M.side===Xe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:H&&M.extensions.derivatives===!0,extensionFragDepth:H&&M.extensions.fragDepth===!0,extensionDrawBuffers:H&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:H&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:H&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:H&&M.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:f||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function y(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)S.push(C),S.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(x(S,M),_(S,M),S.push(s.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function x(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function _(M,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.instancingMorph&&o.enable(4),S.matcap&&o.enable(5),S.envMap&&o.enable(6),S.normalMapObjectSpace&&o.enable(7),S.normalMapTangentSpace&&o.enable(8),S.clearcoat&&o.enable(9),S.iridescence&&o.enable(10),S.alphaTest&&o.enable(11),S.vertexColors&&o.enable(12),S.vertexAlphas&&o.enable(13),S.vertexUv1s&&o.enable(14),S.vertexUv2s&&o.enable(15),S.vertexUv3s&&o.enable(16),S.vertexTangents&&o.enable(17),S.anisotropy&&o.enable(18),S.alphaHash&&o.enable(19),S.batching&&o.enable(20),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.alphaToCoverage&&o.enable(20),M.push(o.mask)}function b(M){let S=v[M.type],C;if(S){let N=Xn[S];C=Wf.clone(N.uniforms)}else C=M.uniforms;return C}function w(M,S){let C;for(let N=0,R=h.length;N<R;N++){let O=h[N];if(O.cacheKey===S){C=O,++C.usedTimes;break}}return C===void 0&&(C=new e1(s,S,M,r),h.push(C)),C}function E(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function A(M){c.remove(M)}function P(){c.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:b,acquireProgram:w,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:P}}function s1(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function r1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function gu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function xu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f,u,d,g,v,m){let p=s[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},s[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=v,p.group=m),t++,p}function o(f,u,d,g,v,m){let p=a(f,u,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function c(f,u,d,g,v,m){let p=a(f,u,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function l(f,u){e.length>1&&e.sort(f||r1),n.length>1&&n.sort(u||gu),i.length>1&&i.sort(u||gu)}function h(){for(let f=t,u=s.length;f<u;f++){let d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function o1(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new xu,s.set(n,[a])):i>=r.length?(a=new xu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function a1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new kt};break;case"SpotLight":e={position:new z,direction:new z,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new z,halfWidth:new z,halfHeight:new z};break}return s[t.id]=e,e}}}function c1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var l1=0;function h1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function u1(s,t){let e=new a1,n=c1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new z);let r=new z,a=new Ot,o=new Ot;function c(h,f){let u=0,d=0,g=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let v=0,m=0,p=0,y=0,x=0,_=0,b=0,w=0,E=0,A=0,P=0;h.sort(h1);let M=f===!0?Math.PI:1;for(let C=0,N=h.length;C<N;C++){let R=h[C],O=R.color,F=R.intensity,B=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=O.r*F*M,d+=O.g*F*M,g+=O.b*F*M;else if(R.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(R.sh.coefficients[q],F);P++}else if(R.isDirectionalLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity*M),R.castShadow){let V=R.shadow,rt=n.get(R);rt.shadowBias=V.bias,rt.shadowNormalBias=V.normalBias,rt.shadowRadius=V.radius,rt.shadowMapSize=V.mapSize,i.directionalShadow[v]=rt,i.directionalShadowMap[v]=W,i.directionalShadowMatrix[v]=R.shadow.matrix,_++}i.directional[v]=q,v++}else if(R.isSpotLight){let q=e.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(O).multiplyScalar(F*M),q.distance=B,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,i.spot[p]=q;let V=R.shadow;if(R.map&&(i.spotLightMap[E]=R.map,E++,V.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[p]=V.matrix,R.castShadow){let rt=n.get(R);rt.shadowBias=V.bias,rt.shadowNormalBias=V.normalBias,rt.shadowRadius=V.radius,rt.shadowMapSize=V.mapSize,i.spotShadow[p]=rt,i.spotShadowMap[p]=W,w++}p++}else if(R.isRectAreaLight){let q=e.get(R);q.color.copy(O).multiplyScalar(F),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),i.rectArea[y]=q,y++}else if(R.isPointLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity*M),q.distance=R.distance,q.decay=R.decay,R.castShadow){let V=R.shadow,rt=n.get(R);rt.shadowBias=V.bias,rt.shadowNormalBias=V.normalBias,rt.shadowRadius=V.radius,rt.shadowMapSize=V.mapSize,rt.shadowCameraNear=V.camera.near,rt.shadowCameraFar=V.camera.far,i.pointShadow[m]=rt,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=R.shadow.matrix,b++}i.point[m]=q,m++}else if(R.isHemisphereLight){let q=e.get(R);q.skyColor.copy(R.color).multiplyScalar(F*M),q.groundColor.copy(R.groundColor).multiplyScalar(F*M),i.hemi[x]=q,x++}}y>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=g;let S=i.hash;(S.directionalLength!==v||S.pointLength!==m||S.spotLength!==p||S.rectAreaLength!==y||S.hemiLength!==x||S.numDirectionalShadows!==_||S.numPointShadows!==b||S.numSpotShadows!==w||S.numSpotMaps!==E||S.numLightProbes!==P)&&(i.directional.length=v,i.spot.length=p,i.rectArea.length=y,i.point.length=m,i.hemi.length=x,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=w+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,S.directionalLength=v,S.pointLength=m,S.spotLength=p,S.rectAreaLength=y,S.hemiLength=x,S.numDirectionalShadows=_,S.numPointShadows=b,S.numSpotShadows=w,S.numSpotMaps=E,S.numLightProbes=P,i.version=l1++)}function l(h,f){let u=0,d=0,g=0,v=0,m=0,p=f.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let _=h[y];if(_.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),u++}else if(_.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let b=i.rectArea[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),o.identity(),a.copy(_.matrixWorld),a.premultiply(p),o.extractRotation(a),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:i}}function vu(s,t){let e=new u1(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function a(f){n.push(f)}function o(f){i.push(f)}function c(f){e.setup(n,f)}function l(f){e.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function d1(s,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),c;return o===void 0?(c=new vu(s,t),e.set(r,[c])):a>=o.length?(c=new vu(s,t),o.push(c)):c=o[a],c}function i(){e=new WeakMap}return{get:n,dispose:i}}var kc=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gc=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},f1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p1=`uniform sampler2D shadow_pass;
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
}`;function m1(s,t,e){let n=new zr,i=new mt,r=new mt,a=new fe,o=new kc({depthPacking:xf}),c=new Gc,l={},h=e.maxTextureSize,f={[Pi]:Xe,[Xe]:Pi,[ne]:ne},u=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:f1,fragmentShader:p1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new ge;g.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nu;let p=this.type;this.render=function(w,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let P=s.getRenderTarget(),M=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),C=s.state;C.setBlending(qn),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let N=p!==di&&this.type===di,R=p===di&&this.type!==di;for(let O=0,F=w.length;O<F;O++){let B=w[O],W=B.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let q=W.getFrameExtents();if(i.multiply(q),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/q.x),i.x=r.x*q.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/q.y),i.y=r.y*q.y,W.mapSize.y=r.y)),W.map===null||N===!0||R===!0){let rt=this.type!==di?{minFilter:He,magFilter:He}:{};W.map!==null&&W.map.dispose(),W.map=new Nn(i.x,i.y,rt),W.map.texture.name=B.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();let V=W.getViewportCount();for(let rt=0;rt<V;rt++){let _t=W.getViewport(rt);a.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),C.viewport(a),W.updateMatrices(B,rt),n=W.getFrustum(),_(E,A,W.camera,B,this.type)}W.isPointLightShadow!==!0&&this.type===di&&y(W,A),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(P,M,S)};function y(w,E){let A=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Nn(i.x,i.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(E,null,A,u,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(E,null,A,d,v,null)}function x(w,E,A,P){let M=null,S=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(S!==void 0)M=S;else if(M=A.isPointLight===!0?c:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let C=M.uuid,N=E.uuid,R=l[C];R===void 0&&(R={},l[C]=R);let O=R[N];O===void 0&&(O=M.clone(),R[N]=O,E.addEventListener("dispose",b)),M=O}if(M.visible=E.visible,M.wireframe=E.wireframe,P===di?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:f[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let C=s.properties.get(M);C.light=A}return M}function _(w,E,A,P,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===di)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let N=t.update(w),R=w.material;if(Array.isArray(R)){let O=N.groups;for(let F=0,B=O.length;F<B;F++){let W=O[F],q=R[W.materialIndex];if(q&&q.visible){let V=x(w,q,P,M);w.onBeforeShadow(s,w,E,A,N,V,W),s.renderBufferDirect(A,null,N,V,w,W),w.onAfterShadow(s,w,E,A,N,V,W)}}}else if(R.visible){let O=x(w,R,P,M);w.onBeforeShadow(s,w,E,A,N,O,null),s.renderBufferDirect(A,null,N,O,w,null),w.onAfterShadow(s,w,E,A,N,O,null)}}let C=w.children;for(let N=0,R=C.length;N<R;N++)_(C[N],E,A,P,M)}function b(w){w.target.removeEventListener("dispose",b);for(let A in l){let P=l[A],M=w.target.uuid;M in P&&(P[M].dispose(),delete P[M])}}}function g1(s,t,e){let n=e.isWebGL2;function i(){let G=!1,Tt=new fe,Z=null,H=new fe(0,0,0,0);return{setMask:function(nt){Z!==nt&&!G&&(s.colorMask(nt,nt,nt,nt),Z=nt)},setLocked:function(nt){G=nt},setClear:function(nt,wt,Bt,se,le){le===!0&&(nt*=se,wt*=se,Bt*=se),Tt.set(nt,wt,Bt,se),H.equals(Tt)===!1&&(s.clearColor(nt,wt,Bt,se),H.copy(Tt))},reset:function(){G=!1,Z=null,H.set(-1,0,0,0)}}}function r(){let G=!1,Tt=null,Z=null,H=null;return{setTest:function(nt){nt?Mt(s.DEPTH_TEST):Pt(s.DEPTH_TEST)},setMask:function(nt){Tt!==nt&&!G&&(s.depthMask(nt),Tt=nt)},setFunc:function(nt){if(Z!==nt){switch(nt){case Xd:s.depthFunc(s.NEVER);break;case qd:s.depthFunc(s.ALWAYS);break;case Yd:s.depthFunc(s.LESS);break;case qo:s.depthFunc(s.LEQUAL);break;case Zd:s.depthFunc(s.EQUAL);break;case $d:s.depthFunc(s.GEQUAL);break;case Jd:s.depthFunc(s.GREATER);break;case Kd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=nt}},setLocked:function(nt){G=nt},setClear:function(nt){H!==nt&&(s.clearDepth(nt),H=nt)},reset:function(){G=!1,Tt=null,Z=null,H=null}}}function a(){let G=!1,Tt=null,Z=null,H=null,nt=null,wt=null,Bt=null,se=null,le=null;return{setTest:function(re){G||(re?Mt(s.STENCIL_TEST):Pt(s.STENCIL_TEST))},setMask:function(re){Tt!==re&&!G&&(s.stencilMask(re),Tt=re)},setFunc:function(re,xe,Oe){(Z!==re||H!==xe||nt!==Oe)&&(s.stencilFunc(re,xe,Oe),Z=re,H=xe,nt=Oe)},setOp:function(re,xe,Oe){(wt!==re||Bt!==xe||se!==Oe)&&(s.stencilOp(re,xe,Oe),wt=re,Bt=xe,se=Oe)},setLocked:function(re){G=re},setClear:function(re){le!==re&&(s.clearStencil(re),le=re)},reset:function(){G=!1,Tt=null,Z=null,H=null,nt=null,wt=null,Bt=null,se=null,le=null}}}let o=new i,c=new r,l=new a,h=new WeakMap,f=new WeakMap,u={},d={},g=new WeakMap,v=[],m=null,p=!1,y=null,x=null,_=null,b=null,w=null,E=null,A=null,P=new kt(0,0,0),M=0,S=!1,C=null,N=null,R=null,O=null,F=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,q=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=q>=2);let rt=null,_t={},st=s.getParameter(s.SCISSOR_BOX),k=s.getParameter(s.VIEWPORT),et=new fe().fromArray(st),yt=new fe().fromArray(k);function lt(G,Tt,Z,H){let nt=new Uint8Array(4),wt=s.createTexture();s.bindTexture(G,wt),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<Z;Bt++)n&&(G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY)?s.texImage3D(Tt,0,s.RGBA,1,1,H,0,s.RGBA,s.UNSIGNED_BYTE,nt):s.texImage2D(Tt+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,nt);return wt}let gt={};gt[s.TEXTURE_2D]=lt(s.TEXTURE_2D,s.TEXTURE_2D,1),gt[s.TEXTURE_CUBE_MAP]=lt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(gt[s.TEXTURE_2D_ARRAY]=lt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),gt[s.TEXTURE_3D]=lt(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Mt(s.DEPTH_TEST),c.setFunc(qo),Et(!1),Rt($l),Mt(s.CULL_FACE),ot(qn);function Mt(G){u[G]!==!0&&(s.enable(G),u[G]=!0)}function Pt(G){u[G]!==!1&&(s.disable(G),u[G]=!1)}function Ct(G,Tt){return d[G]!==Tt?(s.bindFramebuffer(G,Tt),d[G]=Tt,n&&(G===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Tt),G===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Tt)),!0):!1}function U(G,Tt){let Z=v,H=!1;if(G){Z=g.get(Tt),Z===void 0&&(Z=[],g.set(Tt,Z));let nt=G.textures;if(Z.length!==nt.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let wt=0,Bt=nt.length;wt<Bt;wt++)Z[wt]=s.COLOR_ATTACHMENT0+wt;Z.length=nt.length,H=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,H=!0);if(H)if(e.isWebGL2)s.drawBuffers(Z);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Z);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function dt(G){return m!==G?(s.useProgram(G),m=G,!0):!1}let tt={[rs]:s.FUNC_ADD,[Ld]:s.FUNC_SUBTRACT,[Dd]:s.FUNC_REVERSE_SUBTRACT};if(n)tt[Ql]=s.MIN,tt[th]=s.MAX;else{let G=t.get("EXT_blend_minmax");G!==null&&(tt[Ql]=G.MIN_EXT,tt[th]=G.MAX_EXT)}let xt={[xl]:s.ZERO,[vl]:s.ONE,[Ud]:s.SRC_COLOR,[Dr]:s.SRC_ALPHA,[kd]:s.SRC_ALPHA_SATURATE,[zd]:s.DST_COLOR,[Fd]:s.DST_ALPHA,[Nd]:s.ONE_MINUS_SRC_COLOR,[Ur]:s.ONE_MINUS_SRC_ALPHA,[Bd]:s.ONE_MINUS_DST_COLOR,[Od]:s.ONE_MINUS_DST_ALPHA,[Gd]:s.CONSTANT_COLOR,[Vd]:s.ONE_MINUS_CONSTANT_COLOR,[Hd]:s.CONSTANT_ALPHA,[Wd]:s.ONE_MINUS_CONSTANT_ALPHA};function ot(G,Tt,Z,H,nt,wt,Bt,se,le,re){if(G===qn){p===!0&&(Pt(s.BLEND),p=!1);return}if(p===!1&&(Mt(s.BLEND),p=!0),G!==gl){if(G!==y||re!==S){if((x!==rs||w!==rs)&&(s.blendEquation(s.FUNC_ADD),x=rs,w=rs),re)switch(G){case $s:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jl:s.blendFunc(s.ONE,s.ONE);break;case Kl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case $s:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Kl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}_=null,b=null,E=null,A=null,P.set(0,0,0),M=0,y=G,S=re}return}nt=nt||Tt,wt=wt||Z,Bt=Bt||H,(Tt!==x||nt!==w)&&(s.blendEquationSeparate(tt[Tt],tt[nt]),x=Tt,w=nt),(Z!==_||H!==b||wt!==E||Bt!==A)&&(s.blendFuncSeparate(xt[Z],xt[H],xt[wt],xt[Bt]),_=Z,b=H,E=wt,A=Bt),(se.equals(P)===!1||le!==M)&&(s.blendColor(se.r,se.g,se.b,le),P.copy(se),M=le),y=G,S=!1}function At(G,Tt){G.side===ne?Pt(s.CULL_FACE):Mt(s.CULL_FACE);let Z=G.side===Xe;Tt&&(Z=!Z),Et(Z),G.blending===$s&&G.transparent===!1?ot(qn):ot(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),c.setFunc(G.depthFunc),c.setTest(G.depthTest),c.setMask(G.depthWrite),o.setMask(G.colorWrite);let H=G.stencilWrite;l.setTest(H),H&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),L(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Mt(s.SAMPLE_ALPHA_TO_COVERAGE):Pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Et(G){C!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),C=G)}function Rt(G){G!==Pd?(Mt(s.CULL_FACE),G!==N&&(G===$l?s.cullFace(s.BACK):G===Id?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pt(s.CULL_FACE),N=G}function Gt(G){G!==R&&(W&&s.lineWidth(G),R=G)}function L(G,Tt,Z){G?(Mt(s.POLYGON_OFFSET_FILL),(O!==Tt||F!==Z)&&(s.polygonOffset(Tt,Z),O=Tt,F=Z)):Pt(s.POLYGON_OFFSET_FILL)}function T(G){G?Mt(s.SCISSOR_TEST):Pt(s.SCISSOR_TEST)}function J(G){G===void 0&&(G=s.TEXTURE0+B-1),rt!==G&&(s.activeTexture(G),rt=G)}function it(G,Tt,Z){Z===void 0&&(rt===null?Z=s.TEXTURE0+B-1:Z=rt);let H=_t[Z];H===void 0&&(H={type:void 0,texture:void 0},_t[Z]=H),(H.type!==G||H.texture!==Tt)&&(rt!==Z&&(s.activeTexture(Z),rt=Z),s.bindTexture(G,Tt||gt[G]),H.type=G,H.texture=Tt)}function ct(){let G=_t[rt];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ht(){try{s.compressedTexImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ut(){try{s.compressedTexImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function bt(){try{s.texSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function at(){try{s.texSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function vt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Lt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{s.texStorage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function oe(){try{s.texStorage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Wt(){try{s.texImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Nt(){try{s.texImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ft(G){et.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),et.copy(G))}function Dt(G){yt.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),yt.copy(G))}function jt(G,Tt){let Z=f.get(Tt);Z===void 0&&(Z=new WeakMap,f.set(Tt,Z));let H=Z.get(G);H===void 0&&(H=s.getUniformBlockIndex(Tt,G.name),Z.set(G,H))}function Xt(G,Tt){let H=f.get(Tt).get(G);h.get(Tt)!==H&&(s.uniformBlockBinding(Tt,H,G.__bindingPointIndex),h.set(Tt,H))}function ae(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},rt=null,_t={},d={},g=new WeakMap,v=[],m=null,p=!1,y=null,x=null,_=null,b=null,w=null,E=null,A=null,P=new kt(0,0,0),M=0,S=!1,C=null,N=null,R=null,O=null,F=null,et.set(0,0,s.canvas.width,s.canvas.height),yt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:Mt,disable:Pt,bindFramebuffer:Ct,drawBuffers:U,useProgram:dt,setBlending:ot,setMaterial:At,setFlipSided:Et,setCullFace:Rt,setLineWidth:Gt,setPolygonOffset:L,setScissorTest:T,activeTexture:J,bindTexture:it,unbindTexture:ct,compressedTexImage2D:ht,compressedTexImage3D:ut,texImage2D:Wt,texImage3D:Nt,updateUBOMapping:jt,uniformBlockBinding:Xt,texStorage2D:ft,texStorage3D:oe,texSubImage2D:bt,texSubImage3D:at,compressedTexSubImage2D:vt,compressedTexSubImage3D:Lt,scissor:Ft,viewport:Dt,reset:ae}}function x1(s,t,e,n,i,r,a){let o=i.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new mt,f=new WeakMap,u,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,T){return g?new OffscreenCanvas(L,T):ta("canvas")}function m(L,T,J,it){let ct=1,ht=Gt(L);if((ht.width>it||ht.height>it)&&(ct=it/Math.max(ht.width,ht.height)),ct<1||T===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ut=T?Rc:Math.floor,bt=ut(ct*ht.width),at=ut(ct*ht.height);u===void 0&&(u=v(bt,at));let vt=J?v(bt,at):u;return vt.width=bt,vt.height=at,vt.getContext("2d").drawImage(L,0,0,bt,at),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+bt+"x"+at+")."),vt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),L;return L}function p(L){let T=Gt(L);return Dh(T.width)&&Dh(T.height)}function y(L){return o?!1:L.wrapS!==Dn||L.wrapT!==Dn||L.minFilter!==He&&L.minFilter!==ke}function x(L,T){return L.generateMipmaps&&T&&L.minFilter!==He&&L.minFilter!==ke}function _(L){s.generateMipmap(L)}function b(L,T,J,it,ct=!1){if(o===!1)return T;if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ht=T;if(T===s.RED&&(J===s.FLOAT&&(ht=s.R32F),J===s.HALF_FLOAT&&(ht=s.R16F),J===s.UNSIGNED_BYTE&&(ht=s.R8)),T===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(ht=s.R8UI),J===s.UNSIGNED_SHORT&&(ht=s.R16UI),J===s.UNSIGNED_INT&&(ht=s.R32UI),J===s.BYTE&&(ht=s.R8I),J===s.SHORT&&(ht=s.R16I),J===s.INT&&(ht=s.R32I)),T===s.RG&&(J===s.FLOAT&&(ht=s.RG32F),J===s.HALF_FLOAT&&(ht=s.RG16F),J===s.UNSIGNED_BYTE&&(ht=s.RG8)),T===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(ht=s.RG8UI),J===s.UNSIGNED_SHORT&&(ht=s.RG16UI),J===s.UNSIGNED_INT&&(ht=s.RG32UI),J===s.BYTE&&(ht=s.RG8I),J===s.SHORT&&(ht=s.RG16I),J===s.INT&&(ht=s.RG32I)),T===s.RGBA){let ut=ct?$o:he.getTransfer(it);J===s.FLOAT&&(ht=s.RGBA32F),J===s.HALF_FLOAT&&(ht=s.RGBA16F),J===s.UNSIGNED_BYTE&&(ht=ut===me?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT_4_4_4_4&&(ht=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(ht=s.RGB5_A1)}return(ht===s.R16F||ht===s.R32F||ht===s.RG16F||ht===s.RG32F||ht===s.RGBA16F||ht===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function w(L,T,J){return x(L,J)===!0||L.isFramebufferTexture&&L.minFilter!==He&&L.minFilter!==ke?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function E(L){return L===He||L===nh||L===Mr?s.NEAREST:s.LINEAR}function A(L){let T=L.target;T.removeEventListener("dispose",A),M(T),T.isVideoTexture&&f.delete(T)}function P(L){let T=L.target;T.removeEventListener("dispose",P),C(T)}function M(L){let T=n.get(L);if(T.__webglInit===void 0)return;let J=L.source,it=d.get(J);if(it){let ct=it[T.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&S(L),Object.keys(it).length===0&&d.delete(J)}n.remove(L)}function S(L){let T=n.get(L);s.deleteTexture(T.__webglTexture);let J=L.source,it=d.get(J);delete it[T.__cacheKey],a.memory.textures--}function C(L){let T=n.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let ct=0;ct<T.__webglFramebuffer[it].length;ct++)s.deleteFramebuffer(T.__webglFramebuffer[it][ct]);else s.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)s.deleteFramebuffer(T.__webglFramebuffer[it]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let J=L.textures;for(let it=0,ct=J.length;it<ct;it++){let ht=n.get(J[it]);ht.__webglTexture&&(s.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(J[it])}n.remove(L)}let N=0;function R(){N=0}function O(){let L=N;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),N+=1,L}function F(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function B(L,T){let J=n.get(L);if(L.isVideoTexture&&Et(L),L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){let it=L.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{yt(J,L,T);return}}e.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+T)}function W(L,T){let J=n.get(L);if(L.version>0&&J.__version!==L.version){yt(J,L,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+T)}function q(L,T){let J=n.get(L);if(L.version>0&&J.__version!==L.version){yt(J,L,T);return}e.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+T)}function V(L,T){let J=n.get(L);if(L.version>0&&J.__version!==L.version){lt(J,L,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+T)}let rt={[Nr]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[Ac]:s.MIRRORED_REPEAT},_t={[He]:s.NEAREST,[nh]:s.NEAREST_MIPMAP_NEAREST,[Mr]:s.NEAREST_MIPMAP_LINEAR,[ke]:s.LINEAR,[Ba]:s.LINEAR_MIPMAP_NEAREST,[fi]:s.LINEAR_MIPMAP_LINEAR},st={[_f]:s.NEVER,[Ef]:s.ALWAYS,[yf]:s.LESS,[Yu]:s.LEQUAL,[Mf]:s.EQUAL,[Sf]:s.GEQUAL,[bf]:s.GREATER,[wf]:s.NOTEQUAL};function k(L,T,J){if(T.type===Un&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ke||T.magFilter===Ba||T.magFilter===Mr||T.magFilter===fi||T.minFilter===ke||T.minFilter===Ba||T.minFilter===Mr||T.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),J?(s.texParameteri(L,s.TEXTURE_WRAP_S,rt[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,rt[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,rt[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,_t[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,_t[T.minFilter])):(s.texParameteri(L,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(L,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(T.wrapS!==Dn||T.wrapT!==Dn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(L,s.TEXTURE_MAG_FILTER,E(T.magFilter)),s.texParameteri(L,s.TEXTURE_MIN_FILTER,E(T.minFilter)),T.minFilter!==He&&T.minFilter!==ke&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,st[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===He||T.minFilter!==Mr&&T.minFilter!==fi||T.type===Un&&t.has("OES_texture_float_linear")===!1||o===!1&&T.type===ls&&t.has("OES_texture_half_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function et(L,T){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",A));let it=T.source,ct=d.get(it);ct===void 0&&(ct={},d.set(it,ct));let ht=F(T);if(ht!==L.__cacheKey){ct[ht]===void 0&&(ct[ht]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ct[ht].usedTimes++;let ut=ct[L.__cacheKey];ut!==void 0&&(ct[L.__cacheKey].usedTimes--,ut.usedTimes===0&&S(T)),L.__cacheKey=ht,L.__webglTexture=ct[ht].texture}return J}function yt(L,T,J){let it=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=s.TEXTURE_3D);let ct=et(L,T),ht=T.source;e.bindTexture(it,L.__webglTexture,s.TEXTURE0+J);let ut=n.get(ht);if(ht.version!==ut.__version||ct===!0){e.activeTexture(s.TEXTURE0+J);let bt=he.getPrimaries(he.workingColorSpace),at=T.colorSpace===Ci?null:he.getPrimaries(T.colorSpace),vt=T.colorSpace===Ci||bt===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Lt=y(T)&&p(T.image)===!1,ft=m(T.image,Lt,!1,i.maxTextureSize);ft=Rt(T,ft);let oe=p(ft)||o,Wt=r.convert(T.format,T.colorSpace),Nt=r.convert(T.type),Ft=b(T.internalFormat,Wt,Nt,T.colorSpace,T.isVideoTexture);k(it,T,oe);let Dt,jt=T.mipmaps,Xt=o&&T.isVideoTexture!==!0&&Ft!==Xu,ae=ut.__version===void 0||ct===!0,G=ht.dataReady,Tt=w(T,ft,oe);if(T.isDepthTexture)Ft=s.DEPTH_COMPONENT,o?T.type===Un?Ft=s.DEPTH_COMPONENT32F:T.type===Ri?Ft=s.DEPTH_COMPONENT24:T.type===as?Ft=s.DEPTH24_STENCIL8:Ft=s.DEPTH_COMPONENT16:T.type===Un&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===cs&&Ft===s.DEPTH_COMPONENT&&T.type!==_l&&T.type!==Ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=Ri,Nt=r.convert(T.type)),T.format===tr&&Ft===s.DEPTH_COMPONENT&&(Ft=s.DEPTH_STENCIL,T.type!==as&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=as,Nt=r.convert(T.type))),ae&&(Xt?e.texStorage2D(s.TEXTURE_2D,1,Ft,ft.width,ft.height):e.texImage2D(s.TEXTURE_2D,0,Ft,ft.width,ft.height,0,Wt,Nt,null));else if(T.isDataTexture)if(jt.length>0&&oe){Xt&&ae&&e.texStorage2D(s.TEXTURE_2D,Tt,Ft,jt[0].width,jt[0].height);for(let Z=0,H=jt.length;Z<H;Z++)Dt=jt[Z],Xt?G&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,Dt.width,Dt.height,Wt,Nt,Dt.data):e.texImage2D(s.TEXTURE_2D,Z,Ft,Dt.width,Dt.height,0,Wt,Nt,Dt.data);T.generateMipmaps=!1}else Xt?(ae&&e.texStorage2D(s.TEXTURE_2D,Tt,Ft,ft.width,ft.height),G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft.width,ft.height,Wt,Nt,ft.data)):e.texImage2D(s.TEXTURE_2D,0,Ft,ft.width,ft.height,0,Wt,Nt,ft.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Xt&&ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,Ft,jt[0].width,jt[0].height,ft.depth);for(let Z=0,H=jt.length;Z<H;Z++)Dt=jt[Z],T.format!==sn?Wt!==null?Xt?G&&e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Dt.width,Dt.height,ft.depth,Wt,Dt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,Ft,Dt.width,Dt.height,ft.depth,0,Dt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?G&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Dt.width,Dt.height,ft.depth,Wt,Nt,Dt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Z,Ft,Dt.width,Dt.height,ft.depth,0,Wt,Nt,Dt.data)}else{Xt&&ae&&e.texStorage2D(s.TEXTURE_2D,Tt,Ft,jt[0].width,jt[0].height);for(let Z=0,H=jt.length;Z<H;Z++)Dt=jt[Z],T.format!==sn?Wt!==null?Xt?G&&e.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,Dt.width,Dt.height,Wt,Dt.data):e.compressedTexImage2D(s.TEXTURE_2D,Z,Ft,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?G&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,Dt.width,Dt.height,Wt,Nt,Dt.data):e.texImage2D(s.TEXTURE_2D,Z,Ft,Dt.width,Dt.height,0,Wt,Nt,Dt.data)}else if(T.isDataArrayTexture)Xt?(ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,Ft,ft.width,ft.height,ft.depth),G&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Wt,Nt,ft.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ft,ft.width,ft.height,ft.depth,0,Wt,Nt,ft.data);else if(T.isData3DTexture)Xt?(ae&&e.texStorage3D(s.TEXTURE_3D,Tt,Ft,ft.width,ft.height,ft.depth),G&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Wt,Nt,ft.data)):e.texImage3D(s.TEXTURE_3D,0,Ft,ft.width,ft.height,ft.depth,0,Wt,Nt,ft.data);else if(T.isFramebufferTexture){if(ae)if(Xt)e.texStorage2D(s.TEXTURE_2D,Tt,Ft,ft.width,ft.height);else{let Z=ft.width,H=ft.height;for(let nt=0;nt<Tt;nt++)e.texImage2D(s.TEXTURE_2D,nt,Ft,Z,H,0,Wt,Nt,null),Z>>=1,H>>=1}}else if(jt.length>0&&oe){if(Xt&&ae){let Z=Gt(jt[0]);e.texStorage2D(s.TEXTURE_2D,Tt,Ft,Z.width,Z.height)}for(let Z=0,H=jt.length;Z<H;Z++)Dt=jt[Z],Xt?G&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,Wt,Nt,Dt):e.texImage2D(s.TEXTURE_2D,Z,Ft,Wt,Nt,Dt);T.generateMipmaps=!1}else if(Xt){if(ae){let Z=Gt(ft);e.texStorage2D(s.TEXTURE_2D,Tt,Ft,Z.width,Z.height)}G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Wt,Nt,ft)}else e.texImage2D(s.TEXTURE_2D,0,Ft,Wt,Nt,ft);x(T,oe)&&_(it),ut.__version=ht.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function lt(L,T,J){if(T.image.length!==6)return;let it=et(L,T),ct=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+J);let ht=n.get(ct);if(ct.version!==ht.__version||it===!0){e.activeTexture(s.TEXTURE0+J);let ut=he.getPrimaries(he.workingColorSpace),bt=T.colorSpace===Ci?null:he.getPrimaries(T.colorSpace),at=T.colorSpace===Ci||ut===bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let vt=T.isCompressedTexture||T.image[0].isCompressedTexture,Lt=T.image[0]&&T.image[0].isDataTexture,ft=[];for(let Z=0;Z<6;Z++)!vt&&!Lt?ft[Z]=m(T.image[Z],!1,!0,i.maxCubemapSize):ft[Z]=Lt?T.image[Z].image:T.image[Z],ft[Z]=Rt(T,ft[Z]);let oe=ft[0],Wt=p(oe)||o,Nt=r.convert(T.format,T.colorSpace),Ft=r.convert(T.type),Dt=b(T.internalFormat,Nt,Ft,T.colorSpace),jt=o&&T.isVideoTexture!==!0,Xt=ht.__version===void 0||it===!0,ae=ct.dataReady,G=w(T,oe,Wt);k(s.TEXTURE_CUBE_MAP,T,Wt);let Tt;if(vt){jt&&Xt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,G,Dt,oe.width,oe.height);for(let Z=0;Z<6;Z++){Tt=ft[Z].mipmaps;for(let H=0;H<Tt.length;H++){let nt=Tt[H];T.format!==sn?Nt!==null?jt?ae&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,H,0,0,nt.width,nt.height,Nt,nt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,H,Dt,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?ae&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,H,0,0,nt.width,nt.height,Nt,Ft,nt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,H,Dt,nt.width,nt.height,0,Nt,Ft,nt.data)}}}else{if(Tt=T.mipmaps,jt&&Xt){Tt.length>0&&G++;let Z=Gt(ft[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,G,Dt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(Lt){jt?ae&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ft[Z].width,ft[Z].height,Nt,Ft,ft[Z].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Dt,ft[Z].width,ft[Z].height,0,Nt,Ft,ft[Z].data);for(let H=0;H<Tt.length;H++){let wt=Tt[H].image[Z].image;jt?ae&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,H+1,0,0,wt.width,wt.height,Nt,Ft,wt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,H+1,Dt,wt.width,wt.height,0,Nt,Ft,wt.data)}}else{jt?ae&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Nt,Ft,ft[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Dt,Nt,Ft,ft[Z]);for(let H=0;H<Tt.length;H++){let nt=Tt[H];jt?ae&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,H+1,0,0,Nt,Ft,nt.image[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,H+1,Dt,Nt,Ft,nt.image[Z])}}}x(T,Wt)&&_(s.TEXTURE_CUBE_MAP),ht.__version=ct.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function gt(L,T,J,it,ct,ht){let ut=r.convert(J.format,J.colorSpace),bt=r.convert(J.type),at=b(J.internalFormat,ut,bt,J.colorSpace);if(!n.get(T).__hasExternalTextures){let Lt=Math.max(1,T.width>>ht),ft=Math.max(1,T.height>>ht);ct===s.TEXTURE_3D||ct===s.TEXTURE_2D_ARRAY?e.texImage3D(ct,ht,at,Lt,ft,T.depth,0,ut,bt,null):e.texImage2D(ct,ht,at,Lt,ft,0,ut,bt,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),At(T)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,ct,n.get(J).__webglTexture,0,ot(T)):(ct===s.TEXTURE_2D||ct>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,ct,n.get(J).__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Mt(L,T,J){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer&&!T.stencilBuffer){let it=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(J||At(T)){let ct=T.depthTexture;ct&&ct.isDepthTexture&&(ct.type===Un?it=s.DEPTH_COMPONENT32F:ct.type===Ri&&(it=s.DEPTH_COMPONENT24));let ht=ot(T);At(T)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,it,T.width,T.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,it,T.width,T.height)}else s.renderbufferStorage(s.RENDERBUFFER,it,T.width,T.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,L)}else if(T.depthBuffer&&T.stencilBuffer){let it=ot(T);J&&At(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,it,s.DEPTH24_STENCIL8,T.width,T.height):At(T)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,s.DEPTH24_STENCIL8,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,L)}else{let it=T.textures;for(let ct=0;ct<it.length;ct++){let ht=it[ct],ut=r.convert(ht.format,ht.colorSpace),bt=r.convert(ht.type),at=b(ht.internalFormat,ut,bt,ht.colorSpace),vt=ot(T);J&&At(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,at,T.width,T.height):At(T)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,at,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,at,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pt(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);let it=n.get(T.depthTexture).__webglTexture,ct=ot(T);if(T.depthTexture.format===cs)At(T)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(T.depthTexture.format===tr)At(T)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ct(L){let T=n.get(L),J=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Pt(T.__webglFramebuffer,L)}else if(J){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]=s.createRenderbuffer(),Mt(T.__webglDepthbuffer[it],L,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=s.createRenderbuffer(),Mt(T.__webglDepthbuffer,L,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function U(L,T,J){let it=n.get(L);T!==void 0&&gt(it.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&Ct(L)}function dt(L){let T=L.texture,J=n.get(L),it=n.get(T);L.addEventListener("dispose",P);let ct=L.textures,ht=L.isWebGLCubeRenderTarget===!0,ut=ct.length>1,bt=p(L)||o;if(ut||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=T.version,a.memory.textures++),ht){J.__webglFramebuffer=[];for(let at=0;at<6;at++)if(o&&T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer[at]=[];for(let vt=0;vt<T.mipmaps.length;vt++)J.__webglFramebuffer[at][vt]=s.createFramebuffer()}else J.__webglFramebuffer[at]=s.createFramebuffer()}else{if(o&&T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer=[];for(let at=0;at<T.mipmaps.length;at++)J.__webglFramebuffer[at]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(ut)if(i.drawBuffers)for(let at=0,vt=ct.length;at<vt;at++){let Lt=n.get(ct[at]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=s.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&L.samples>0&&At(L)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let at=0;at<ct.length;at++){let vt=ct[at];J.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[at]);let Lt=r.convert(vt.format,vt.colorSpace),ft=r.convert(vt.type),oe=b(vt.internalFormat,Lt,ft,vt.colorSpace,L.isXRRenderTarget===!0),Wt=ot(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Wt,oe,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,J.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),Mt(J.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),k(s.TEXTURE_CUBE_MAP,T,bt);for(let at=0;at<6;at++)if(o&&T.mipmaps&&T.mipmaps.length>0)for(let vt=0;vt<T.mipmaps.length;vt++)gt(J.__webglFramebuffer[at][vt],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt);else gt(J.__webglFramebuffer[at],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);x(T,bt)&&_(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){for(let at=0,vt=ct.length;at<vt;at++){let Lt=ct[at],ft=n.get(Lt);e.bindTexture(s.TEXTURE_2D,ft.__webglTexture),k(s.TEXTURE_2D,Lt,bt),gt(J.__webglFramebuffer,L,Lt,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,0),x(Lt,bt)&&_(s.TEXTURE_2D)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(o?at=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(at,it.__webglTexture),k(at,T,bt),o&&T.mipmaps&&T.mipmaps.length>0)for(let vt=0;vt<T.mipmaps.length;vt++)gt(J.__webglFramebuffer[vt],L,T,s.COLOR_ATTACHMENT0,at,vt);else gt(J.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,at,0);x(T,bt)&&_(at),e.unbindTexture()}L.depthBuffer&&Ct(L)}function tt(L){let T=p(L)||o,J=L.textures;for(let it=0,ct=J.length;it<ct;it++){let ht=J[it];if(x(ht,T)){let ut=L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,bt=n.get(ht).__webglTexture;e.bindTexture(ut,bt),_(ut),e.unbindTexture()}}}function xt(L){if(o&&L.samples>0&&At(L)===!1){let T=L.textures,J=L.width,it=L.height,ct=s.COLOR_BUFFER_BIT,ht=[],ut=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(L),at=T.length>1;if(at)for(let vt=0;vt<T.length;vt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let vt=0;vt<T.length;vt++){ht.push(s.COLOR_ATTACHMENT0+vt),L.depthBuffer&&ht.push(ut);let Lt=bt.__ignoreDepthValues!==void 0?bt.__ignoreDepthValues:!1;if(Lt===!1&&(L.depthBuffer&&(ct|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&(ct|=s.STENCIL_BUFFER_BIT)),at&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]),Lt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[ut]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[ut])),at){let ft=n.get(T[vt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ft,0)}s.blitFramebuffer(0,0,J,it,0,0,J,it,ct,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ht)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let vt=0;vt<T.length;vt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);let Lt=n.get(T[vt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,Lt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}}function ot(L){return Math.min(i.maxSamples,L.samples)}function At(L){let T=n.get(L);return o&&L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Et(L){let T=a.render.frame;f.get(L)!==T&&(f.set(L,T),L.update())}function Rt(L,T){let J=L.colorSpace,it=L.format,ct=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===Tc||J!==Kn&&J!==Ci&&(he.getTransfer(J)===me?o===!1?t.has("EXT_sRGB")===!0&&it===sn?(L.format=Tc,L.minFilter=ke,L.generateMipmaps=!1):T=ea.sRGBToLinear(T):(it!==sn||ct!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),T}function Gt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=O,this.resetTextureUnits=R,this.setTexture2D=B,this.setTexture2DArray=W,this.setTexture3D=q,this.setTextureCube=V,this.rebindTextures=U,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=At}function v1(s,t,e){let n=e.isWebGL2;function i(r,a=Ci){let o,c=he.getTransfer(a);if(r===Zn)return s.UNSIGNED_BYTE;if(r===Bu)return s.UNSIGNED_SHORT_4_4_4_4;if(r===ku)return s.UNSIGNED_SHORT_5_5_5_1;if(r===lf)return s.BYTE;if(r===hf)return s.SHORT;if(r===_l)return s.UNSIGNED_SHORT;if(r===zu)return s.INT;if(r===Ri)return s.UNSIGNED_INT;if(r===Un)return s.FLOAT;if(r===ls)return n?s.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===uf)return s.ALPHA;if(r===sn)return s.RGBA;if(r===df)return s.LUMINANCE;if(r===ff)return s.LUMINANCE_ALPHA;if(r===cs)return s.DEPTH_COMPONENT;if(r===tr)return s.DEPTH_STENCIL;if(r===Tc)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Gu)return s.RED;if(r===Vu)return s.RED_INTEGER;if(r===pf)return s.RG;if(r===Hu)return s.RG_INTEGER;if(r===Wu)return s.RGBA_INTEGER;if(r===ka||r===Ga||r===Va||r===Ha)if(c===me)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===ka)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ga)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Va)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ha)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===ka)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ga)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Va)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ha)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ih||r===sh||r===rh||r===oh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===ih)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===sh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===rh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===oh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Xu)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===ah||r===ch)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===ah)return c===me?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===ch)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===lh||r===hh||r===uh||r===dh||r===fh||r===ph||r===mh||r===gh||r===xh||r===vh||r===_h||r===yh||r===Mh||r===bh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===lh)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===hh)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===uh)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===dh)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===fh)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ph)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===mh)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===gh)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===xh)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===vh)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===_h)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===yh)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Mh)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===bh)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Wa||r===wh||r===Sh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Wa)return c===me?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===wh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Sh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===mf||r===Eh||r===Ah||r===Th)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Wa)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Eh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ah)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Th)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===as?n?s.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var Vc=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Vt=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},_1={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_1)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M1=`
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

}`,Hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new gn,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,i=new qe({extensions:{fragDepth:!0},vertexShader:y1,fragmentShader:M1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new pt(new hn(20,20),i)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},Wc=class extends Ii{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null,v=new Hc,m=e.getContextAttributes(),p=null,y=null,x=[],_=[],b=new mt,w=null,E=new Ke;E.layers.enable(1),E.viewport=new fe;let A=new Ke;A.layers.enable(2),A.viewport=new fe;let P=[E,A],M=new Vc;M.layers.enable(1),M.layers.enable(2);let S=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let et=x[k];return et===void 0&&(et=new Rr,x[k]=et),et.getTargetRaySpace()},this.getControllerGrip=function(k){let et=x[k];return et===void 0&&(et=new Rr,x[k]=et),et.getGripSpace()},this.getHand=function(k){let et=x[k];return et===void 0&&(et=new Rr,x[k]=et),et.getHandSpace()};function N(k){let et=_.indexOf(k.inputSource);if(et===-1)return;let yt=x[et];yt!==void 0&&(yt.update(k.inputSource,k.frame,l||a),yt.dispatchEvent({type:k.type,data:k.inputSource}))}function R(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",R),i.removeEventListener("inputsourceschange",O);for(let k=0;k<x.length;k++){let et=_[k];et!==null&&(_[k]=null,x[k].disconnect(et))}S=null,C=null,v.reset(),t.setRenderTarget(p),d=null,u=null,f=null,i=null,y=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",R),i.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let et={antialias:i.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Nn(d.framebufferWidth,d.framebufferHeight,{format:sn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,yt=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?tr:cs,yt=m.stencil?as:Ri);let gt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=new XRWebGLBinding(i,e),u=f.createProjectionLayer(gt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Nn(u.textureWidth,u.textureHeight,{format:sn,type:Zn,depthTexture:new la(u.textureWidth,u.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let Mt=t.properties.get(y);Mt.__ignoreDepthValues=u.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),st.setContext(i),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function O(k){for(let et=0;et<k.removed.length;et++){let yt=k.removed[et],lt=_.indexOf(yt);lt>=0&&(_[lt]=null,x[lt].disconnect(yt))}for(let et=0;et<k.added.length;et++){let yt=k.added[et],lt=_.indexOf(yt);if(lt===-1){for(let Mt=0;Mt<x.length;Mt++)if(Mt>=_.length){_.push(yt),lt=Mt;break}else if(_[Mt]===null){_[Mt]=yt,lt=Mt;break}if(lt===-1)break}let gt=x[lt];gt&&gt.connect(yt)}}let F=new z,B=new z;function W(k,et,yt){F.setFromMatrixPosition(et.matrixWorld),B.setFromMatrixPosition(yt.matrixWorld);let lt=F.distanceTo(B),gt=et.projectionMatrix.elements,Mt=yt.projectionMatrix.elements,Pt=gt[14]/(gt[10]-1),Ct=gt[14]/(gt[10]+1),U=(gt[9]+1)/gt[5],dt=(gt[9]-1)/gt[5],tt=(gt[8]-1)/gt[0],xt=(Mt[8]+1)/Mt[0],ot=Pt*tt,At=Pt*xt,Et=lt/(-tt+xt),Rt=Et*-tt;et.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Rt),k.translateZ(Et),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert();let Gt=Pt+Et,L=Ct+Et,T=ot-Rt,J=At+(lt-Rt),it=U*Ct/L*Gt,ct=dt*Ct/L*Gt;k.projectionMatrix.makePerspective(T,J,it,ct,Gt,L),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}function q(k,et){et===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(et.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;v.texture!==null&&(k.near=v.depthNear,k.far=v.depthFar),M.near=A.near=E.near=k.near,M.far=A.far=E.far=k.far,(S!==M.near||C!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,C=M.far,E.near=S,E.far=C,A.near=S,A.far=C,E.updateProjectionMatrix(),A.updateProjectionMatrix(),k.updateProjectionMatrix());let et=k.parent,yt=M.cameras;q(M,et);for(let lt=0;lt<yt.length;lt++)q(yt[lt],et);yt.length===2?W(M,E,A):M.projectionMatrix.copy(E.projectionMatrix),V(k,M,et)};function V(k,et,yt){yt===null?k.matrix.copy(et.matrixWorld):(k.matrix.copy(yt.matrixWorld),k.matrix.invert(),k.matrix.multiply(et.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(et.projectionMatrix),k.projectionMatrixInverse.copy(et.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Cc*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(k){c=k,u!==null&&(u.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return v.texture!==null};let rt=null;function _t(k,et){if(h=et.getViewerPose(l||a),g=et,h!==null){let yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let lt=!1;yt.length!==M.cameras.length&&(M.cameras.length=0,lt=!0);for(let Mt=0;Mt<yt.length;Mt++){let Pt=yt[Mt],Ct=null;if(d!==null)Ct=d.getViewport(Pt);else{let dt=f.getViewSubImage(u,Pt);Ct=dt.viewport,Mt===0&&(t.setRenderTargetTextures(y,dt.colorTexture,u.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(y))}let U=P[Mt];U===void 0&&(U=new Ke,U.layers.enable(Mt),U.viewport=new fe,P[Mt]=U),U.matrix.fromArray(Pt.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(Pt.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),Mt===0&&(M.matrix.copy(U.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),lt===!0&&M.cameras.push(U)}let gt=i.enabledFeatures;if(gt&&gt.includes("depth-sensing")){let Mt=f.getDepthInformation(yt[0]);Mt&&Mt.isValid&&Mt.texture&&v.init(t,Mt,i.renderState)}}for(let yt=0;yt<x.length;yt++){let lt=_[yt],gt=x[yt];lt!==null&&gt!==void 0&&gt.update(lt,et,l||a)}v.render(t,M),rt&&rt(k,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let st=new Ku;st.setAnimationLoop(_t),this.setAnimationLoop=function(k){rt=k},this.dispose=function(){}}},is=new Ge,b1=new Ot;function w1(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ju(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),x=y.envMap,_=y.envMapRotation;if(x&&(m.envMap.value=x,is.copy(_),is.x*=-1,is.y*=-1,is.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),m.envMapRotation.value.setFromMatrix4(b1.makeRotationFromEuler(is)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let b=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*b,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function S1(s,t,e,n){let i={},r={},a=[],o=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,x){let _=x.program;n.uniformBlockBinding(y,_)}function l(y,x){let _=i[y.id];_===void 0&&(g(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",m));let b=x.program;n.updateUBOMapping(y,b);let w=t.render.frame;r[y.id]!==w&&(u(y),r[y.id]=w)}function h(y){let x=f();y.__bindingPointIndex=x;let _=s.createBuffer(),b=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,b,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let x=i[y.id],_=y.uniforms,b=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let w=0,E=_.length;w<E;w++){let A=Array.isArray(_[w])?_[w]:[_[w]];for(let P=0,M=A.length;P<M;P++){let S=A[P];if(d(S,w,P,b)===!0){let C=S.__offset,N=Array.isArray(S.value)?S.value:[S.value],R=0;for(let O=0;O<N.length;O++){let F=N[O],B=v(F);typeof F=="number"||typeof F=="boolean"?(S.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,C+R,S.__data)):F.isMatrix3?(S.__data[0]=F.elements[0],S.__data[1]=F.elements[1],S.__data[2]=F.elements[2],S.__data[3]=0,S.__data[4]=F.elements[3],S.__data[5]=F.elements[4],S.__data[6]=F.elements[5],S.__data[7]=0,S.__data[8]=F.elements[6],S.__data[9]=F.elements[7],S.__data[10]=F.elements[8],S.__data[11]=0):(F.toArray(S.__data,R),R+=B.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,C,S.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,x,_,b){let w=y.value,E=x+"_"+_;if(b[E]===void 0)return typeof w=="number"||typeof w=="boolean"?b[E]=w:b[E]=w.clone(),!0;{let A=b[E];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return b[E]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(y){let x=y.uniforms,_=0,b=16;for(let E=0,A=x.length;E<A;E++){let P=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,S=P.length;M<S;M++){let C=P[M],N=Array.isArray(C.value)?C.value:[C.value];for(let R=0,O=N.length;R<O;R++){let F=N[R],B=v(F),W=_%b;W!==0&&b-W<B.boundary&&(_+=b-W),C.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=B.storage}}}let w=_%b;return w>0&&(_+=b-w),y.__size=_,y.__cache={},this}function v(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Br=class{constructor(t={}){let{canvas:e=Tf(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=a;let d=new Uint32Array(4),g=new Int32Array(4),v=null,m=null,p=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Wn,this._useLegacyLights=!1,this.toneMapping=Yn,this.toneMappingExposure=1;let x=this,_=!1,b=0,w=0,E=null,A=-1,P=null,M=new fe,S=new fe,C=null,N=new kt(0),R=0,O=e.width,F=e.height,B=1,W=null,q=null,V=new fe(0,0,O,F),rt=new fe(0,0,O,F),_t=!1,st=new zr,k=!1,et=!1,yt=null,lt=new Ot,gt=new mt,Mt=new z,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ct(){return E===null?B:1}let U=n;function dt(I,X){for(let K=0;K<I.length;K++){let j=I[K],$=e.getContext(j,X);if($!==null)return $}return null}try{let I={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",G,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),U===null){let X=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&X.shift(),U=dt(X,I),U===null)throw dt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let tt,xt,ot,At,Et,Rt,Gt,L,T,J,it,ct,ht,ut,bt,at,vt,Lt,ft,oe,Wt,Nt,Ft,Dt;function jt(){tt=new k0(U),xt=new U0(U,tt,t),tt.init(xt),Nt=new v1(U,tt,xt),ot=new g1(U,tt,xt),At=new H0(U),Et=new s1,Rt=new x1(U,tt,ot,Et,xt,Nt,At),Gt=new F0(x),L=new B0(x),T=new $f(U,xt),Ft=new L0(U,tt,T,xt),J=new G0(U,T,At,Ft),it=new Y0(U,J,T,At),ft=new q0(U,xt,Rt),at=new N0(Et),ct=new i1(x,Gt,L,tt,xt,Ft,at),ht=new w1(x,Et),ut=new o1,bt=new d1(tt,xt),Lt=new I0(x,Gt,L,ot,it,u,c),vt=new m1(x,it,xt),Dt=new S1(U,At,xt,ot),oe=new D0(U,tt,At,xt),Wt=new V0(U,tt,At,xt),At.programs=ct.programs,x.capabilities=xt,x.extensions=tt,x.properties=Et,x.renderLists=ut,x.shadowMap=vt,x.state=ot,x.info=At}jt();let Xt=new Wc(x,U);this.xr=Xt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let I=tt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=tt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(I){I!==void 0&&(B=I,this.setSize(O,F,!1))},this.getSize=function(I){return I.set(O,F)},this.setSize=function(I,X,K=!0){if(Xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=I,F=X,e.width=Math.floor(I*B),e.height=Math.floor(X*B),K===!0&&(e.style.width=I+"px",e.style.height=X+"px"),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(O*B,F*B).floor()},this.setDrawingBufferSize=function(I,X,K){O=I,F=X,B=K,e.width=Math.floor(I*K),e.height=Math.floor(X*K),this.setViewport(0,0,I,X)},this.getCurrentViewport=function(I){return I.copy(M)},this.getViewport=function(I){return I.copy(V)},this.setViewport=function(I,X,K,j){I.isVector4?V.set(I.x,I.y,I.z,I.w):V.set(I,X,K,j),ot.viewport(M.copy(V).multiplyScalar(B).round())},this.getScissor=function(I){return I.copy(rt)},this.setScissor=function(I,X,K,j){I.isVector4?rt.set(I.x,I.y,I.z,I.w):rt.set(I,X,K,j),ot.scissor(S.copy(rt).multiplyScalar(B).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(I){ot.setScissorTest(_t=I)},this.setOpaqueSort=function(I){W=I},this.setTransparentSort=function(I){q=I},this.getClearColor=function(I){return I.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(I=!0,X=!0,K=!0){let j=0;if(I){let $=!1;if(E!==null){let It=E.texture.format;$=It===Wu||It===Hu||It===Vu}if($){let It=E.texture.type,zt=It===Zn||It===Ri||It===_l||It===as||It===Bu||It===ku,Ht=Lt.getClearColor(),qt=Lt.getClearAlpha(),ee=Ht.r,$t=Ht.g,Jt=Ht.b;zt?(d[0]=ee,d[1]=$t,d[2]=Jt,d[3]=qt,U.clearBufferuiv(U.COLOR,0,d)):(g[0]=ee,g[1]=$t,g[2]=Jt,g[3]=qt,U.clearBufferiv(U.COLOR,0,g))}else j|=U.COLOR_BUFFER_BIT}X&&(j|=U.DEPTH_BUFFER_BIT),K&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",G,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),ut.dispose(),bt.dispose(),Et.dispose(),Gt.dispose(),L.dispose(),it.dispose(),Ft.dispose(),Dt.dispose(),ct.dispose(),Xt.dispose(),Xt.removeEventListener("sessionstart",le),Xt.removeEventListener("sessionend",re),yt&&(yt.dispose(),yt=null),xe.stop()};function ae(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let I=At.autoReset,X=vt.enabled,K=vt.autoUpdate,j=vt.needsUpdate,$=vt.type;jt(),At.autoReset=I,vt.enabled=X,vt.autoUpdate=K,vt.needsUpdate=j,vt.type=$}function Tt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Z(I){let X=I.target;X.removeEventListener("dispose",Z),H(X)}function H(I){nt(I),Et.remove(I)}function nt(I){let X=Et.get(I).programs;X!==void 0&&(X.forEach(function(K){ct.releaseProgram(K)}),I.isShaderMaterial&&ct.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,K,j,$,It){X===null&&(X=Pt);let zt=$.isMesh&&$.matrixWorld.determinant()<0,Ht=yd(I,X,K,j,$);ot.setMaterial(j,zt);let qt=K.index,ee=1;if(j.wireframe===!0){if(qt=J.getWireframeAttribute(K),qt===void 0)return;ee=2}let $t=K.drawRange,Jt=K.attributes.position,Ce=$t.start*ee,fn=($t.start+$t.count)*ee;It!==null&&(Ce=Math.max(Ce,It.start*ee),fn=Math.min(fn,(It.start+It.count)*ee)),qt!==null?(Ce=Math.max(Ce,0),fn=Math.min(fn,qt.count)):Jt!=null&&(Ce=Math.max(Ce,0),fn=Math.min(fn,Jt.count));let ze=fn-Ce;if(ze<0||ze===1/0)return;Ft.setup($,j,Ht,K,qt);let oi,be=oe;if(qt!==null&&(oi=T.get(qt),be=Wt,be.setIndex(oi)),$.isMesh)j.wireframe===!0?(ot.setLineWidth(j.wireframeLinewidth*Ct()),be.setMode(U.LINES)):be.setMode(U.TRIANGLES);else if($.isLine){let Qt=j.linewidth;Qt===void 0&&(Qt=1),ot.setLineWidth(Qt*Ct()),$.isLineSegments?be.setMode(U.LINES):$.isLineLoop?be.setMode(U.LINE_LOOP):be.setMode(U.LINE_STRIP)}else $.isPoints?be.setMode(U.POINTS):$.isSprite&&be.setMode(U.TRIANGLES);if($.isBatchedMesh)be.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else if($.isInstancedMesh)be.renderInstances(Ce,ze,$.count);else if(K.isInstancedBufferGeometry){let Qt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ua=Math.min(K.instanceCount,Qt);be.renderInstances(Ce,ze,Ua)}else be.render(Ce,ze)};function wt(I,X,K){I.transparent===!0&&I.side===ne&&I.forceSinglePass===!1?(I.side=Xe,I.needsUpdate=!0,go(I,X,K),I.side=Pi,I.needsUpdate=!0,go(I,X,K),I.side=ne):go(I,X,K)}this.compile=function(I,X,K=null){K===null&&(K=I),m=bt.get(K),m.init(),y.push(m),K.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),I!==K&&I.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights(x._useLegacyLights);let j=new Set;return I.traverse(function($){let It=$.material;if(It)if(Array.isArray(It))for(let zt=0;zt<It.length;zt++){let Ht=It[zt];wt(Ht,K,$),j.add(Ht)}else wt(It,K,$),j.add(It)}),y.pop(),m=null,j},this.compileAsync=function(I,X,K=null){let j=this.compile(I,X,K);return new Promise($=>{function It(){if(j.forEach(function(zt){Et.get(zt).currentProgram.isReady()&&j.delete(zt)}),j.size===0){$(I);return}setTimeout(It,10)}tt.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Bt=null;function se(I){Bt&&Bt(I)}function le(){xe.stop()}function re(){xe.start()}let xe=new Ku;xe.setAnimationLoop(se),typeof self<"u"&&xe.setContext(self),this.setAnimationLoop=function(I){Bt=I,Xt.setAnimationLoop(I),I===null?xe.stop():xe.start()},Xt.addEventListener("sessionstart",le),Xt.addEventListener("sessionend",re),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Xt.enabled===!0&&Xt.isPresenting===!0&&(Xt.cameraAutoUpdate===!0&&Xt.updateCamera(X),X=Xt.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,X,E),m=bt.get(I,y.length),m.init(),y.push(m),lt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),st.setFromProjectionMatrix(lt),et=this.localClippingEnabled,k=at.init(this.clippingPlanes,et),v=ut.get(I,p.length),v.init(),p.push(v),Oe(I,X,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(W,q),this.info.render.frame++,k===!0&&at.beginShadows();let K=m.state.shadowsArray;if(vt.render(K,I,X),k===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Xt.enabled===!1||Xt.isPresenting===!1||Xt.hasDepthSensing()===!1)&&Lt.render(v,I),m.setupLights(x._useLegacyLights),X.isArrayCamera){let j=X.cameras;for(let $=0,It=j.length;$<It;$++){let zt=j[$];mo(v,I,zt,zt.viewport)}}else mo(v,I,X);E!==null&&(Rt.updateMultisampleRenderTarget(E),Rt.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(x,I,X),Ft.resetDefaultState(),A=-1,P=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Oe(I,X,K,j){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)K=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||st.intersectsSprite(I)){j&&Mt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(lt);let zt=it.update(I),Ht=I.material;Ht.visible&&v.push(I,zt,Ht,K,Mt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||st.intersectsObject(I))){let zt=it.update(I),Ht=I.material;if(j&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Mt.copy(I.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Mt.copy(zt.boundingSphere.center)),Mt.applyMatrix4(I.matrixWorld).applyMatrix4(lt)),Array.isArray(Ht)){let qt=zt.groups;for(let ee=0,$t=qt.length;ee<$t;ee++){let Jt=qt[ee],Ce=Ht[Jt.materialIndex];Ce&&Ce.visible&&v.push(I,zt,Ce,K,Mt.z,Jt)}}else Ht.visible&&v.push(I,zt,Ht,K,Mt.z,null)}}let It=I.children;for(let zt=0,Ht=It.length;zt<Ht;zt++)Oe(It[zt],X,K,j)}function mo(I,X,K,j){let $=I.opaque,It=I.transmissive,zt=I.transparent;m.setupLightsView(K),k===!0&&at.setGlobalState(x.clippingPlanes,K),It.length>0&&Da($,It,X,K),j&&ot.viewport(M.copy(j)),$.length>0&&Ts($,X,K),It.length>0&&Ts(It,X,K),zt.length>0&&Ts(zt,X,K),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Da(I,X,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;let It=xt.isWebGL2;yt===null&&(yt=new Nn(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")?ls:Zn,minFilter:fi,samples:It?4:0})),x.getDrawingBufferSize(gt),It?yt.setSize(gt.x,gt.y):yt.setSize(Rc(gt.x),Rc(gt.y));let zt=x.getRenderTarget();x.setRenderTarget(yt),x.getClearColor(N),R=x.getClearAlpha(),R<1&&x.setClearColor(16777215,.5),x.clear();let Ht=x.toneMapping;x.toneMapping=Yn,Ts(I,K,j),Rt.updateMultisampleRenderTarget(yt),Rt.updateRenderTargetMipmap(yt);let qt=!1;for(let ee=0,$t=X.length;ee<$t;ee++){let Jt=X[ee],Ce=Jt.object,fn=Jt.geometry,ze=Jt.material,oi=Jt.group;if(ze.side===ne&&Ce.layers.test(j.layers)){let be=ze.side;ze.side=Xe,ze.needsUpdate=!0,Wl(Ce,K,j,fn,ze,oi),ze.side=be,ze.needsUpdate=!0,qt=!0}}qt===!0&&(Rt.updateMultisampleRenderTarget(yt),Rt.updateRenderTargetMipmap(yt)),x.setRenderTarget(zt),x.setClearColor(N,R),x.toneMapping=Ht}function Ts(I,X,K){let j=X.isScene===!0?X.overrideMaterial:null;for(let $=0,It=I.length;$<It;$++){let zt=I[$],Ht=zt.object,qt=zt.geometry,ee=j===null?zt.material:j,$t=zt.group;Ht.layers.test(K.layers)&&Wl(Ht,X,K,qt,ee,$t)}}function Wl(I,X,K,j,$,It){I.onBeforeRender(x,X,K,j,$,It),I.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),$.onBeforeRender(x,X,K,j,I,It),$.transparent===!0&&$.side===ne&&$.forceSinglePass===!1?($.side=Xe,$.needsUpdate=!0,x.renderBufferDirect(K,X,j,$,I,It),$.side=Pi,$.needsUpdate=!0,x.renderBufferDirect(K,X,j,$,I,It),$.side=ne):x.renderBufferDirect(K,X,j,$,I,It),I.onAfterRender(x,X,K,j,$,It)}function go(I,X,K){X.isScene!==!0&&(X=Pt);let j=Et.get(I),$=m.state.lights,It=m.state.shadowsArray,zt=$.state.version,Ht=ct.getParameters(I,$.state,It,X,K),qt=ct.getProgramCacheKey(Ht),ee=j.programs;j.environment=I.isMeshStandardMaterial?X.environment:null,j.fog=X.fog,j.envMap=(I.isMeshStandardMaterial?L:Gt).get(I.envMap||j.environment),j.envMapRotation=j.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,ee===void 0&&(I.addEventListener("dispose",Z),ee=new Map,j.programs=ee);let $t=ee.get(qt);if($t!==void 0){if(j.currentProgram===$t&&j.lightsStateVersion===zt)return ql(I,Ht),$t}else Ht.uniforms=ct.getUniforms(I),I.onBuild(K,Ht,x),I.onBeforeCompile(Ht,x),$t=ct.acquireProgram(Ht,qt),ee.set(qt,$t),j.uniforms=Ht.uniforms;let Jt=j.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Jt.clippingPlanes=at.uniform),ql(I,Ht),j.needsLights=bd(I),j.lightsStateVersion=zt,j.needsLights&&(Jt.ambientLightColor.value=$.state.ambient,Jt.lightProbe.value=$.state.probe,Jt.directionalLights.value=$.state.directional,Jt.directionalLightShadows.value=$.state.directionalShadow,Jt.spotLights.value=$.state.spot,Jt.spotLightShadows.value=$.state.spotShadow,Jt.rectAreaLights.value=$.state.rectArea,Jt.ltc_1.value=$.state.rectAreaLTC1,Jt.ltc_2.value=$.state.rectAreaLTC2,Jt.pointLights.value=$.state.point,Jt.pointLightShadows.value=$.state.pointShadow,Jt.hemisphereLights.value=$.state.hemi,Jt.directionalShadowMap.value=$.state.directionalShadowMap,Jt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Jt.spotShadowMap.value=$.state.spotShadowMap,Jt.spotLightMatrix.value=$.state.spotLightMatrix,Jt.spotLightMap.value=$.state.spotLightMap,Jt.pointShadowMap.value=$.state.pointShadowMap,Jt.pointShadowMatrix.value=$.state.pointShadowMatrix),j.currentProgram=$t,j.uniformsList=null,$t}function Xl(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=Ks.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function ql(I,X){let K=Et.get(I);K.outputColorSpace=X.outputColorSpace,K.batching=X.batching,K.instancing=X.instancing,K.instancingColor=X.instancingColor,K.instancingMorph=X.instancingMorph,K.skinning=X.skinning,K.morphTargets=X.morphTargets,K.morphNormals=X.morphNormals,K.morphColors=X.morphColors,K.morphTargetsCount=X.morphTargetsCount,K.numClippingPlanes=X.numClippingPlanes,K.numIntersection=X.numClipIntersection,K.vertexAlphas=X.vertexAlphas,K.vertexTangents=X.vertexTangents,K.toneMapping=X.toneMapping}function yd(I,X,K,j,$){X.isScene!==!0&&(X=Pt),Rt.resetTextureUnits();let It=X.fog,zt=j.isMeshStandardMaterial?X.environment:null,Ht=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Kn,qt=(j.isMeshStandardMaterial?L:Gt).get(j.envMap||zt),ee=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,$t=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Jt=!!K.morphAttributes.position,Ce=!!K.morphAttributes.normal,fn=!!K.morphAttributes.color,ze=Yn;j.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ze=x.toneMapping);let oi=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,be=oi!==void 0?oi.length:0,Qt=Et.get(j),Ua=m.state.lights;if(k===!0&&(et===!0||I!==P)){let wn=I===P&&j.id===A;at.setState(j,I,wn)}let ve=!1;j.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==Ua.state.version||Qt.outputColorSpace!==Ht||$.isBatchedMesh&&Qt.batching===!1||!$.isBatchedMesh&&Qt.batching===!0||$.isInstancedMesh&&Qt.instancing===!1||!$.isInstancedMesh&&Qt.instancing===!0||$.isSkinnedMesh&&Qt.skinning===!1||!$.isSkinnedMesh&&Qt.skinning===!0||$.isInstancedMesh&&Qt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Qt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Qt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Qt.instancingMorph===!1&&$.morphTexture!==null||Qt.envMap!==qt||j.fog===!0&&Qt.fog!==It||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==at.numPlanes||Qt.numIntersection!==at.numIntersection)||Qt.vertexAlphas!==ee||Qt.vertexTangents!==$t||Qt.morphTargets!==Jt||Qt.morphNormals!==Ce||Qt.morphColors!==fn||Qt.toneMapping!==ze||xt.isWebGL2===!0&&Qt.morphTargetsCount!==be)&&(ve=!0):(ve=!0,Qt.__version=j.version);let Ji=Qt.currentProgram;ve===!0&&(Ji=go(j,X,$));let Yl=!1,yr=!1,Na=!1,Ze=Ji.getUniforms(),Ki=Qt.uniforms;if(ot.useProgram(Ji.program)&&(Yl=!0,yr=!0,Na=!0),j.id!==A&&(A=j.id,yr=!0),Yl||P!==I){Ze.setValue(U,"projectionMatrix",I.projectionMatrix),Ze.setValue(U,"viewMatrix",I.matrixWorldInverse);let wn=Ze.map.cameraPosition;wn!==void 0&&wn.setValue(U,Mt.setFromMatrixPosition(I.matrixWorld)),xt.logarithmicDepthBuffer&&Ze.setValue(U,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ze.setValue(U,"isOrthographic",I.isOrthographicCamera===!0),P!==I&&(P=I,yr=!0,Na=!0)}if($.isSkinnedMesh){Ze.setOptional(U,$,"bindMatrix"),Ze.setOptional(U,$,"bindMatrixInverse");let wn=$.skeleton;wn&&(xt.floatVertexTextures?(wn.boneTexture===null&&wn.computeBoneTexture(),Ze.setValue(U,"boneTexture",wn.boneTexture,Rt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}$.isBatchedMesh&&(Ze.setOptional(U,$,"batchingTexture"),Ze.setValue(U,"batchingTexture",$._matricesTexture,Rt));let Fa=K.morphAttributes;if((Fa.position!==void 0||Fa.normal!==void 0||Fa.color!==void 0&&xt.isWebGL2===!0)&&ft.update($,K,Ji),(yr||Qt.receiveShadow!==$.receiveShadow)&&(Qt.receiveShadow=$.receiveShadow,Ze.setValue(U,"receiveShadow",$.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Ki.envMap.value=qt,Ki.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),yr&&(Ze.setValue(U,"toneMappingExposure",x.toneMappingExposure),Qt.needsLights&&Md(Ki,Na),It&&j.fog===!0&&ht.refreshFogUniforms(Ki,It),ht.refreshMaterialUniforms(Ki,j,B,F,yt),Ks.upload(U,Xl(Qt),Ki,Rt)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ks.upload(U,Xl(Qt),Ki,Rt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ze.setValue(U,"center",$.center),Ze.setValue(U,"modelViewMatrix",$.modelViewMatrix),Ze.setValue(U,"normalMatrix",$.normalMatrix),Ze.setValue(U,"modelMatrix",$.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let wn=j.uniformsGroups;for(let Oa=0,wd=wn.length;Oa<wd;Oa++)if(xt.isWebGL2){let Zl=wn[Oa];Dt.update(Zl,Ji),Dt.bind(Zl,Ji)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ji}function Md(I,X){I.ambientLightColor.needsUpdate=X,I.lightProbe.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function bd(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,X,K){Et.get(I.texture).__webglTexture=X,Et.get(I.depthTexture).__webglTexture=K;let j=Et.get(I);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,X){let K=Et.get(I);K.__webglFramebuffer=X,K.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(I,X=0,K=0){E=I,b=X,w=K;let j=!0,$=null,It=!1,zt=!1;if(I){let qt=Et.get(I);qt.__useDefaultFramebuffer!==void 0?(ot.bindFramebuffer(U.FRAMEBUFFER,null),j=!1):qt.__webglFramebuffer===void 0?Rt.setupRenderTarget(I):qt.__hasExternalTextures&&Rt.rebindTextures(I,Et.get(I.texture).__webglTexture,Et.get(I.depthTexture).__webglTexture);let ee=I.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(zt=!0);let $t=Et.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray($t[X])?$=$t[X][K]:$=$t[X],It=!0):xt.isWebGL2&&I.samples>0&&Rt.useMultisampledRTT(I)===!1?$=Et.get(I).__webglMultisampledFramebuffer:Array.isArray($t)?$=$t[K]:$=$t,M.copy(I.viewport),S.copy(I.scissor),C=I.scissorTest}else M.copy(V).multiplyScalar(B).floor(),S.copy(rt).multiplyScalar(B).floor(),C=_t;if(ot.bindFramebuffer(U.FRAMEBUFFER,$)&&xt.drawBuffers&&j&&ot.drawBuffers(I,$),ot.viewport(M),ot.scissor(S),ot.setScissorTest(C),It){let qt=Et.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,qt.__webglTexture,K)}else if(zt){let qt=Et.get(I.texture),ee=X||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,qt.__webglTexture,K||0,ee)}A=-1},this.readRenderTargetPixels=function(I,X,K,j,$,It,zt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Et.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&zt!==void 0&&(Ht=Ht[zt]),Ht){ot.bindFramebuffer(U.FRAMEBUFFER,Ht);try{let qt=I.texture,ee=qt.format,$t=qt.type;if(ee!==sn&&Nt.convert(ee)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Jt=$t===ls&&(tt.has("EXT_color_buffer_half_float")||xt.isWebGL2&&tt.has("EXT_color_buffer_float"));if($t!==Zn&&Nt.convert($t)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!($t===Un&&(xt.isWebGL2||tt.has("OES_texture_float")||tt.has("WEBGL_color_buffer_float")))&&!Jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-j&&K>=0&&K<=I.height-$&&U.readPixels(X,K,j,$,Nt.convert(ee),Nt.convert($t),It)}finally{let qt=E!==null?Et.get(E).__webglFramebuffer:null;ot.bindFramebuffer(U.FRAMEBUFFER,qt)}}},this.copyFramebufferToTexture=function(I,X,K=0){let j=Math.pow(2,-K),$=Math.floor(X.image.width*j),It=Math.floor(X.image.height*j);Rt.setTexture2D(X,0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,I.x,I.y,$,It),ot.unbindTexture()},this.copyTextureToTexture=function(I,X,K,j=0){let $=X.image.width,It=X.image.height,zt=Nt.convert(K.format),Ht=Nt.convert(K.type);Rt.setTexture2D(K,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,K.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,K.unpackAlignment),X.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,j,I.x,I.y,$,It,zt,Ht,X.image.data):X.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,j,I.x,I.y,X.mipmaps[0].width,X.mipmaps[0].height,zt,X.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,j,I.x,I.y,zt,Ht,X.image),j===0&&K.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),ot.unbindTexture()},this.copyTextureToTexture3D=function(I,X,K,j,$=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let It=Math.round(I.max.x-I.min.x),zt=Math.round(I.max.y-I.min.y),Ht=I.max.z-I.min.z+1,qt=Nt.convert(j.format),ee=Nt.convert(j.type),$t;if(j.isData3DTexture)Rt.setTexture3D(j,0),$t=U.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)Rt.setTexture2DArray(j,0),$t=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,j.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,j.unpackAlignment);let Jt=U.getParameter(U.UNPACK_ROW_LENGTH),Ce=U.getParameter(U.UNPACK_IMAGE_HEIGHT),fn=U.getParameter(U.UNPACK_SKIP_PIXELS),ze=U.getParameter(U.UNPACK_SKIP_ROWS),oi=U.getParameter(U.UNPACK_SKIP_IMAGES),be=K.isCompressedTexture?K.mipmaps[$]:K.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,be.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,be.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,I.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,I.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,I.min.z),K.isDataTexture||K.isData3DTexture?U.texSubImage3D($t,$,X.x,X.y,X.z,It,zt,Ht,qt,ee,be.data):j.isCompressedArrayTexture?U.compressedTexSubImage3D($t,$,X.x,X.y,X.z,It,zt,Ht,qt,be.data):U.texSubImage3D($t,$,X.x,X.y,X.z,It,zt,Ht,qt,ee,be),U.pixelStorei(U.UNPACK_ROW_LENGTH,Jt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ce),U.pixelStorei(U.UNPACK_SKIP_PIXELS,fn),U.pixelStorei(U.UNPACK_SKIP_ROWS,ze),U.pixelStorei(U.UNPACK_SKIP_IMAGES,oi),$===0&&j.generateMipmaps&&U.generateMipmap($t),ot.unbindTexture()},this.initTexture=function(I){I.isCubeTexture?Rt.setTextureCube(I,0):I.isData3DTexture?Rt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Rt.setTexture2DArray(I,0):Rt.setTexture2D(I,0),ot.unbindTexture()},this.resetState=function(){b=0,w=0,E=null,ot.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===yl?"display-p3":"srgb",e.unpackColorSpace=he.workingColorSpace===ba?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Xc=class extends Br{};Xc.prototype.isWebGL1Renderer=!0;var sr=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ge,this.environmentRotation=new Ge,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var _u=new z,yu=new fe,Mu=new fe,E1=new z,bu=new Ot,zo=new z,vc=new Jn,wu=new Ot,_c=new Fr,ha=class extends pt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eh,this.bindMatrix=new Ot,this.bindMatrixInverse=new Ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new $n),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,zo),this.boundingBox.expandByPoint(zo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,zo),this.boundingSphere.expandByPoint(zo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vc.copy(this.boundingSphere),vc.applyMatrix4(i),t.ray.intersectsSphere(vc)!==!1&&(wu.copy(i).invert(),_c.copy(t.ray).applyMatrix4(wu),!(this.boundingBox!==null&&_c.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,_c)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new fe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===eh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;yu.fromBufferAttribute(i.attributes.skinIndex,t),Mu.fromBufferAttribute(i.attributes.skinWeight,t),_u.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Mu.getComponent(r);if(a!==0){let o=yu.getComponent(r);bu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(E1.copy(_u).applyMatrix4(bu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},qc=class extends je{constructor(){super(),this.isBone=!0,this.type="Bone"}},rr=class extends gn{constructor(t=null,e=1,n=1,i,r,a,o,c,l=He,h=He,f,u){super(null,a,o,c,l,h,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Su=new Ot,A1=new Ot,ua=class s{constructor(t=[],e=[]){this.uuid=ps(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ot)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ot;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:A1;Su.multiplyMatrices(o,e[r]),Su.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new rr(e,t,t,sn,Un);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new qc),this.bones.push(a),this.boneInverses.push(new Ot().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},kr=class extends Ee{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ws=new Ot,Eu=new Ot,Bo=[],Au=new $n,T1=new Ot,Tr=new pt,Cr=new Jn,Qe=class extends pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,T1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),Au.copy(t.boundingBox).applyMatrix4(Ws),this.boundingBox.union(Au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),Cr.copy(t.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),t.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ws),Eu.multiplyMatrices(n,Ws),Tr.matrixWorld=Eu,Tr.raycast(t,Bo);for(let a=0,o=Bo.length;a<o;a++){let c=Bo[a];c.instanceId=r,c.object=this,e.push(c)}Bo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new kr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new rr(new Float32Array(i*this.count),i,this.count,Gu,Un));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Yc=class extends Li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Tu=new Ot,Zc=new Fr,ko=new Jn,Go=new z,da=class extends je{constructor(t=new ge,e=new Yc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(i),ko.radius+=r,t.ray.intersectsSphere(ko)===!1)return;Tu.copy(i).invert(),Zc.copy(t.ray).applyMatrix4(Tu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=u,v=d;g<v;g++){let m=l.getX(g);Go.fromBufferAttribute(f,m),Cu(Go,m,c,i,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,v=d;g<v;g++)Go.fromBufferAttribute(f,g),Cu(Go,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cu(s,t,e,n,i,r,a){let o=Zc.distanceSqToPoint(s);if(o<e){let c=new z;Zc.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,object:a})}}var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,d=(a-h)/u;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new mt:new z);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new z,i=[],r=[],a=[],o=new z,c=new Ot;for(let d=0;d<=t;d++){let g=d/t;i[d]=this.getTangentAt(g,new z)}r[0]=new z,a[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(We(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(We(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Gr=class extends En{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new mt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$c=class extends Gr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bl(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,d*=h,i(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Vo=new z,yc=new bl,Mc=new bl,bc=new bl,mi=class extends En{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new z){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(Vo.subVectors(i[0],i[1]).add(i[0]),l=Vo);let f=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Vo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Vo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),yc.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,v,m),Mc.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,v,m),bc.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(yc.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Mc.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),bc.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(yc.calc(c),Mc.calc(c),bc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new z().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ru(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function C1(s,t){let e=1-s;return e*e*t}function R1(s,t){return 2*(1-s)*s*t}function P1(s,t){return s*s*t}function Pr(s,t,e,n){return C1(s,t)+R1(s,e)+P1(s,n)}function I1(s,t){let e=1-s;return e*e*e*t}function L1(s,t){let e=1-s;return 3*e*e*s*t}function D1(s,t){return 3*(1-s)*s*s*t}function U1(s,t){return s*s*s*t}function Ir(s,t,e,n,i){return I1(s,t)+L1(s,e)+D1(s,n)+U1(s,i)}var fa=class extends En{constructor(t=new mt,e=new mt,n=new mt,i=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new mt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ir(t,i.x,r.x,a.x,o.x),Ir(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jc=class extends En{constructor(t=new z,e=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new z){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ir(t,i.x,r.x,a.x,o.x),Ir(t,i.y,r.y,a.y,o.y),Ir(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends En{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kc=class extends En{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends En{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Pr(t,i.x,r.x,a.x),Pr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends En{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Pr(t,i.x,r.x,a.x),Pr(t,i.y,r.y,a.y),Pr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(Ru(o,c.x,l.x,h.x,f.x),Ru(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new mt().fromArray(i))}return this}},va=Object.freeze({__proto__:null,ArcCurve:$c,CatmullRomCurve3:mi,CubicBezierCurve:fa,CubicBezierCurve3:Jc,EllipseCurve:Gr,LineCurve:pa,LineCurve3:Kc,QuadraticBezierCurve:ma,QuadraticBezierCurve3:ga,SplineCurve:xa}),jc=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new va[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new va[i.type]().fromJSON(i))}return this}},Vr=class extends jc{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new pa(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ma(this.currentPoint.clone(),new mt(t,e),new mt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new fa(this.currentPoint.clone(),new mt(t,e),new mt(n,i),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new xa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,a,o,c),this}absellipse(t,e,n,i,r,a,o,c){let l=new Gr(t,e,n,i,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Di=class s extends ge{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=We(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,f=new z,u=new mt,d=new z,g=new z,v=new z,m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let y=0;y<=e;y++){let x=n+y*h*i,_=Math.sin(x),b=Math.cos(x);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*_,f.y=t[w].y,f.z=t[w].x*b,a.push(f.x,f.y,f.z),u.x=y/e,u.y=w/(t.length-1),o.push(u.x,u.y);let E=c[3*w+0]*_,A=c[3*w+1],P=c[3*w+0]*b;l.push(E,A,P)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){let _=x+y*t.length,b=_,w=_+t.length,E=_+t.length+1,A=_+1;r.push(b,w,A),r.push(E,A,w)}this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("uv",new Kt(o,2)),this.setAttribute("normal",new Kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},gi=class s extends Di{constructor(t=1,e=1,n=4,i=8){let r=new Vr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}};var ye=class s extends ge{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,v=[],m=n/2,p=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(d,2));function y(){let _=new z,b=new z,w=0,E=(e-t)/n;for(let A=0;A<=r;A++){let P=[],M=A/r,S=M*(e-t)+t;for(let C=0;C<=i;C++){let N=C/i,R=N*c+o,O=Math.sin(R),F=Math.cos(R);b.x=S*O,b.y=-M*n+m,b.z=S*F,f.push(b.x,b.y,b.z),_.set(O,E,F).normalize(),u.push(_.x,_.y,_.z),d.push(N,1-M),P.push(g++)}v.push(P)}for(let A=0;A<i;A++)for(let P=0;P<r;P++){let M=v[P][A],S=v[P+1][A],C=v[P+1][A+1],N=v[P][A+1];h.push(M,S,N),h.push(S,C,N),w+=6}l.addGroup(p,w,0),p+=w}function x(_){let b=g,w=new mt,E=new z,A=0,P=_===!0?t:e,M=_===!0?1:-1;for(let C=1;C<=i;C++)f.push(0,m*M,0),u.push(0,M,0),d.push(.5,.5),g++;let S=g;for(let C=0;C<=i;C++){let R=C/i*c+o,O=Math.cos(R),F=Math.sin(R);E.x=P*F,E.y=m*M,E.z=P*O,f.push(E.x,E.y,E.z),u.push(0,M,0),w.x=O*.5+.5,w.y=F*.5*M+.5,d.push(w.x,w.y),g++}for(let C=0;C<i;C++){let N=b+C,R=S+C;_===!0?h.push(R,R+1,N):h.push(R+1,R,N),A+=3}l.addGroup(p,A,_===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Hr=class s extends ye{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qc=class s extends ge{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let x=new z,_=new z,b=new z;for(let w=0;w<e.length;w+=3)d(e[w+0],x),d(e[w+1],_),d(e[w+2],b),c(x,_,b,y)}function c(y,x,_,b){let w=b+1,E=[];for(let A=0;A<=w;A++){E[A]=[];let P=y.clone().lerp(_,A/w),M=x.clone().lerp(_,A/w),S=w-A;for(let C=0;C<=S;C++)C===0&&A===w?E[A][C]=P:E[A][C]=P.clone().lerp(M,C/S)}for(let A=0;A<w;A++)for(let P=0;P<2*(w-A)-1;P++){let M=Math.floor(P/2);P%2===0?(u(E[A][M+1]),u(E[A+1][M]),u(E[A][M])):(u(E[A][M+1]),u(E[A+1][M+1]),u(E[A+1][M]))}}function l(y){let x=new z;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(y),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){let y=new z;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let _=m(y)/2/Math.PI+.5,b=p(y)/Math.PI+.5;a.push(_,1-b)}g(),f()}function f(){for(let y=0;y<a.length;y+=6){let x=a[y+0],_=a[y+2],b=a[y+4],w=Math.max(x,_,b),E=Math.min(x,_,b);w>.9&&E<.1&&(x<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,x){let _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function g(){let y=new z,x=new z,_=new z,b=new z,w=new mt,E=new mt,A=new mt;for(let P=0,M=0;P<r.length;P+=9,M+=6){y.set(r[P+0],r[P+1],r[P+2]),x.set(r[P+3],r[P+4],r[P+5]),_.set(r[P+6],r[P+7],r[P+8]),w.set(a[M+0],a[M+1]),E.set(a[M+2],a[M+3]),A.set(a[M+4],a[M+5]),b.copy(y).add(x).add(_).divideScalar(3);let S=m(b);v(w,M+0,y,S),v(E,M+2,x,S),v(A,M+4,_,S)}}function v(y,x,_,b){b<0&&y.x===1&&(a[x]=y.x-1),_.x===0&&_.z===0&&(a[x]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Ui=class extends Vr{constructor(t){super(t),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Vr().fromJSON(i))}return this}},N1={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=id(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,f,u,d;if(n&&(r=k1(s,t,r,e)),s.length>80*e){o=l=s[0],c=h=s[1];for(let g=e;g<i;g+=e)f=s[g],u=s[g+1],f<o&&(o=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return Wr(r,a,e,o,c,d,0),a}};function id(s,t,e,n,i){let r,a;if(i===K1(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Pu(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Pu(r,s[r],s[r+1],a);return a&&Sa(a,a.next)&&(qr(a),a=a.next),a}function hs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Sa(e,e.next)||we(e.prev,e,e.next)===0)){if(qr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Wr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&X1(s,n,i,r);let o=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?O1(s,n,i,r):F1(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),qr(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=z1(hs(s),t,e),Wr(s,t,e,n,i,r,2)):a===2&&B1(s,t,e,n,i,r):Wr(hs(s),t,e,n,i,r,1);break}}}function F1(s){let t=s.prev,e=s,n=s.next;if(we(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=i<r?i<a?i:a:r<a?r:a,f=o<c?o<l?o:l:c<l?c:l,u=i>r?i>a?i:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Zs(i,o,r,c,a,l,g.x,g.y)&&we(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function O1(s,t,e,n){let i=s.prev,r=s,a=s.next;if(we(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,h=i.y,f=r.y,u=a.y,d=o<c?o<l?o:l:c<l?c:l,g=h<f?h<u?h:u:f<u?f:u,v=o>c?o>l?o:l:c>l?c:l,m=h>f?h>u?h:u:f>u?f:u,p=tl(d,g,t,e,n),y=tl(v,m,t,e,n),x=s.prevZ,_=s.nextZ;for(;x&&x.z>=p&&_&&_.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&Zs(o,h,c,f,l,u,x.x,x.y)&&we(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==a&&Zs(o,h,c,f,l,u,_.x,_.y)&&we(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&Zs(o,h,c,f,l,u,x.x,x.y)&&we(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==a&&Zs(o,h,c,f,l,u,_.x,_.y)&&we(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function z1(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Sa(i,r)&&sd(i,n,n.next,r)&&Xr(i,r)&&Xr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),qr(n),qr(n.next),n=s=r),n=n.next}while(n!==s);return hs(n)}function B1(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Z1(a,o)){let c=rd(a,o);a=hs(a,a.next),c=hs(c,c.next),Wr(a,t,e,n,i,r,0),Wr(c,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function k1(s,t,e,n){let i=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:s.length,l=id(s,o,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Y1(l));for(i.sort(G1),r=0;r<i.length;r++)e=V1(i[r],e);return e}function G1(s,t){return s.x-t.x}function V1(s,t){let e=H1(s,t);if(!e)return t;let n=rd(e,s);return hs(n,n.next),hs(e,e.next)}function H1(s,t){let e=t,n=-1/0,i,r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;let o=i,c=i.x,l=i.y,h=1/0,f;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&Zs(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),Xr(e,s)&&(f<h||f===h&&(e.x>i.x||e.x===i.x&&W1(i,e)))&&(i=e,h=f)),e=e.next;while(e!==o);return i}function W1(s,t){return we(s.prev,s,t.prev)<0&&we(t.next,s,s.next)<0}function X1(s,t,e,n){let i=s;do i.z===0&&(i.z=tl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,q1(i)}function q1(s){let t,e,n,i,r,a,o,c,l=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(a>1);return s}function tl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Y1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Zs(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Z1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!$1(s,t)&&(Xr(s,t)&&Xr(t,s)&&J1(s,t)&&(we(s.prev,s,t.prev)||we(s,t.prev,t))||Sa(s,t)&&we(s.prev,s,s.next)>0&&we(t.prev,t,t.next)>0)}function we(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Sa(s,t){return s.x===t.x&&s.y===t.y}function sd(s,t,e,n){let i=Wo(we(s,t,e)),r=Wo(we(s,t,n)),a=Wo(we(e,n,s)),o=Wo(we(e,n,t));return!!(i!==r&&a!==o||i===0&&Ho(s,e,t)||r===0&&Ho(s,n,t)||a===0&&Ho(e,s,n)||o===0&&Ho(e,t,n))}function Ho(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Wo(s){return s>0?1:s<0?-1:0}function $1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&sd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Xr(s,t){return we(s.prev,s,s.next)<0?we(s,t,s.next)>=0&&we(s,s.prev,t)>=0:we(s,t,s.prev)<0||we(s,s.next,t)<0}function J1(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function rd(s,t){let e=new el(s.i,s.x,s.y),n=new el(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pu(s,t,e,n){let i=new el(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function qr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function el(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function K1(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Lr=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Iu(t),Lu(n,t);let a=t.length;e.forEach(Iu);for(let c=0;c<e.length;c++)i.push(a),a+=e[c].length,Lu(n,e[c]);let o=N1.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Iu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Lu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var us=class s extends ge{constructor(t=new Ui([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Kt(i,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:j1,x,_=!1,b,w,E,A;p&&(x=p.getSpacedPoints(h),_=!0,u=!1,b=p.computeFrenetFrames(h,!1),w=new z,E=new z,A=new z),u||(m=0,d=0,g=0,v=0);let P=o.extractPoints(l),M=P.shape,S=P.holes;if(!Lr.isClockWise(M)){M=M.reverse();for(let U=0,dt=S.length;U<dt;U++){let tt=S[U];Lr.isClockWise(tt)&&(S[U]=tt.reverse())}}let N=Lr.triangulateShape(M,S),R=M;for(let U=0,dt=S.length;U<dt;U++){let tt=S[U];M=M.concat(tt)}function O(U,dt,tt){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(dt,tt)}let F=M.length,B=N.length;function W(U,dt,tt){let xt,ot,At,Et=U.x-dt.x,Rt=U.y-dt.y,Gt=tt.x-U.x,L=tt.y-U.y,T=Et*Et+Rt*Rt,J=Et*L-Rt*Gt;if(Math.abs(J)>Number.EPSILON){let it=Math.sqrt(T),ct=Math.sqrt(Gt*Gt+L*L),ht=dt.x-Rt/it,ut=dt.y+Et/it,bt=tt.x-L/ct,at=tt.y+Gt/ct,vt=((bt-ht)*L-(at-ut)*Gt)/(Et*L-Rt*Gt);xt=ht+Et*vt-U.x,ot=ut+Rt*vt-U.y;let Lt=xt*xt+ot*ot;if(Lt<=2)return new mt(xt,ot);At=Math.sqrt(Lt/2)}else{let it=!1;Et>Number.EPSILON?Gt>Number.EPSILON&&(it=!0):Et<-Number.EPSILON?Gt<-Number.EPSILON&&(it=!0):Math.sign(Rt)===Math.sign(L)&&(it=!0),it?(xt=-Rt,ot=Et,At=Math.sqrt(T)):(xt=Et,ot=Rt,At=Math.sqrt(T/2))}return new mt(xt/At,ot/At)}let q=[];for(let U=0,dt=R.length,tt=dt-1,xt=U+1;U<dt;U++,tt++,xt++)tt===dt&&(tt=0),xt===dt&&(xt=0),q[U]=W(R[U],R[tt],R[xt]);let V=[],rt,_t=q.concat();for(let U=0,dt=S.length;U<dt;U++){let tt=S[U];rt=[];for(let xt=0,ot=tt.length,At=ot-1,Et=xt+1;xt<ot;xt++,At++,Et++)At===ot&&(At=0),Et===ot&&(Et=0),rt[xt]=W(tt[xt],tt[At],tt[Et]);V.push(rt),_t=_t.concat(rt)}for(let U=0;U<m;U++){let dt=U/m,tt=d*Math.cos(dt*Math.PI/2),xt=g*Math.sin(dt*Math.PI/2)+v;for(let ot=0,At=R.length;ot<At;ot++){let Et=O(R[ot],q[ot],xt);lt(Et.x,Et.y,-tt)}for(let ot=0,At=S.length;ot<At;ot++){let Et=S[ot];rt=V[ot];for(let Rt=0,Gt=Et.length;Rt<Gt;Rt++){let L=O(Et[Rt],rt[Rt],xt);lt(L.x,L.y,-tt)}}}let st=g+v;for(let U=0;U<F;U++){let dt=u?O(M[U],_t[U],st):M[U];_?(E.copy(b.normals[0]).multiplyScalar(dt.x),w.copy(b.binormals[0]).multiplyScalar(dt.y),A.copy(x[0]).add(E).add(w),lt(A.x,A.y,A.z)):lt(dt.x,dt.y,0)}for(let U=1;U<=h;U++)for(let dt=0;dt<F;dt++){let tt=u?O(M[dt],_t[dt],st):M[dt];_?(E.copy(b.normals[U]).multiplyScalar(tt.x),w.copy(b.binormals[U]).multiplyScalar(tt.y),A.copy(x[U]).add(E).add(w),lt(A.x,A.y,A.z)):lt(tt.x,tt.y,f/h*U)}for(let U=m-1;U>=0;U--){let dt=U/m,tt=d*Math.cos(dt*Math.PI/2),xt=g*Math.sin(dt*Math.PI/2)+v;for(let ot=0,At=R.length;ot<At;ot++){let Et=O(R[ot],q[ot],xt);lt(Et.x,Et.y,f+tt)}for(let ot=0,At=S.length;ot<At;ot++){let Et=S[ot];rt=V[ot];for(let Rt=0,Gt=Et.length;Rt<Gt;Rt++){let L=O(Et[Rt],rt[Rt],xt);_?lt(L.x,L.y+x[h-1].y,x[h-1].x+tt):lt(L.x,L.y,f+tt)}}}k(),et();function k(){let U=i.length/3;if(u){let dt=0,tt=F*dt;for(let xt=0;xt<B;xt++){let ot=N[xt];gt(ot[2]+tt,ot[1]+tt,ot[0]+tt)}dt=h+m*2,tt=F*dt;for(let xt=0;xt<B;xt++){let ot=N[xt];gt(ot[0]+tt,ot[1]+tt,ot[2]+tt)}}else{for(let dt=0;dt<B;dt++){let tt=N[dt];gt(tt[2],tt[1],tt[0])}for(let dt=0;dt<B;dt++){let tt=N[dt];gt(tt[0]+F*h,tt[1]+F*h,tt[2]+F*h)}}n.addGroup(U,i.length/3-U,0)}function et(){let U=i.length/3,dt=0;yt(R,dt),dt+=R.length;for(let tt=0,xt=S.length;tt<xt;tt++){let ot=S[tt];yt(ot,dt),dt+=ot.length}n.addGroup(U,i.length/3-U,1)}function yt(U,dt){let tt=U.length;for(;--tt>=0;){let xt=tt,ot=tt-1;ot<0&&(ot=U.length-1);for(let At=0,Et=h+m*2;At<Et;At++){let Rt=F*At,Gt=F*(At+1),L=dt+xt+Rt,T=dt+ot+Rt,J=dt+ot+Gt,it=dt+xt+Gt;Mt(L,T,J,it)}}}function lt(U,dt,tt){c.push(U),c.push(dt),c.push(tt)}function gt(U,dt,tt){Pt(U),Pt(dt),Pt(tt);let xt=i.length/3,ot=y.generateTopUV(n,i,xt-3,xt-2,xt-1);Ct(ot[0]),Ct(ot[1]),Ct(ot[2])}function Mt(U,dt,tt,xt){Pt(U),Pt(dt),Pt(xt),Pt(dt),Pt(tt),Pt(xt);let ot=i.length/3,At=y.generateSideWallUV(n,i,ot-6,ot-3,ot-2,ot-1);Ct(At[0]),Ct(At[1]),Ct(At[3]),Ct(At[1]),Ct(At[2]),Ct(At[3])}function Pt(U){i.push(c[U*3+0]),i.push(c[U*3+1]),i.push(c[U*3+2])}function Ct(U){r.push(U.x),r.push(U.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Q1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new va[i.type]().fromJSON(i)),new s(n,t.options)}},j1={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new mt(r,a),new mt(o,c),new mt(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[i*3],d=t[i*3+1],g=t[i*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new mt(a,1-c),new mt(l,1-f),new mt(u,1-g),new mt(v,1-p)]:[new mt(o,1-c),new mt(h,1-f),new mt(d,1-g),new mt(m,1-p)]}};function Q1(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fn=class s extends Qc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var de=class s extends ge{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new z,u=new z,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let y=[],x=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let w=b/e;f.x=-t*Math.cos(i+w*r)*Math.sin(a+x*o),f.y=t*Math.cos(a+x*o),f.z=t*Math.sin(i+w*r)*Math.sin(a+x*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(w+_,1-x),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let x=h[p][y+1],_=h[p][y],b=h[p+1][y],w=h[p+1][y+1];(p!==0||a>0)&&d.push(x,_,w),(p!==n-1||c<Math.PI)&&d.push(_,b,w)}this.setIndex(d),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var rn=class s extends ge{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new z,f=new z,u=new z;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let v=g/i*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let v=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,y=(i+1)*d+g;a.push(v,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ni=class s extends ge{constructor(t=new ga(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,c=new z,l=new mt,h=new z,f=[],u=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(d,2));function v(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),y(),p()}function m(x){h=t.getPointAt(x/e,h);let _=a.normals[x],b=a.binormals[x];for(let w=0;w<=i;w++){let E=w/i*Math.PI*2,A=Math.sin(E),P=-Math.cos(E);c.x=P*_.x+A*b.x,c.y=P*_.y+A*b.y,c.z=P*_.z+A*b.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,f.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=e;x++)for(let _=1;_<=i;_++){let b=(i+1)*(x-1)+(_-1),w=(i+1)*x+(_-1),E=(i+1)*x+_,A=(i+1)*(x-1)+_;g.push(b,w,A),g.push(w,E,A)}}function y(){for(let x=0;x<=e;x++)for(let _=0;_<=i;_++)l.x=x/e,l.y=_/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new va[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var _a=class extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pe=class extends Li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qu,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Xo(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function tx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var or=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nl=class extends or{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rh:r=t,o=2*e-n;break;case Ph:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rh:a=t,c=2*n-e;break;case Ph:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),v=g*g,m=v*g,p=-u*m+2*u*v-u*g,y=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,x=(-1-d)*m+(1.5+d)*v+.5*g,_=d*m-d*v;for(let b=0;b!==o;++b)r[b]=p*a[h+b]+y*a[l+b]+x*a[c+b]+_*a[f+b];return r}},il=class extends or{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},sl=class extends or{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},On=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xo(e,this.TimeBufferType),this.values=Xo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xo(t.times,Array),values:Xo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Yo:e=this.InterpolantFactoryMethodDiscrete;break;case Zo:e=this.InterpolantFactoryMethodLinear;break;case Xa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return Xa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&tx(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Xa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(i)c=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[u+g]||v!==e[d+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Zo;var ds=class extends On{};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Yo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends On{};rl.prototype.ValueTypeName="color";var ol=class extends On{};ol.prototype.ValueTypeName="number";var al=class extends or{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e),l=t*o;for(let h=l+o;l!==h;l+=4)ue.slerpFlat(r,0,a,l-o,a,l,c);return r}},Yr=class extends On{InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.DefaultInterpolation=Zo;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends On{};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Yo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends On{};cl.prototype.ValueTypeName="vector";var ll=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},ex=new ll,hl=class{constructor(t){this.manager=t!==void 0?t:ex,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ul=class extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}};var wc=new Ot,Du=new z,Uu=new z,dl=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Du.setFromMatrixPosition(t.matrixWorld),e.position.copy(Du),Uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uu),e.updateMatrixWorld(),wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var fl=class extends dl{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ya=class extends ul{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new fl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var wl="\\[\\]\\.:\\/",nx=new RegExp("["+wl+"]","g"),Sl="[^"+wl+"]",ix="[^"+wl.replace("\\.","")+"]",sx=/((?:WC+[\/:])*)/.source.replace("WC",Sl),rx=/(WCOD+)?/.source.replace("WCOD",ix),ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),ax=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),cx=new RegExp("^"+sx+rx+ox+ax+"$"),lx=["material","materials","bones","map"],pl=class{constructor(t,e,n){let i=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nx,"")}static parseTrackName(t){let e=cx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);lx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=pl;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var hx=new z(0,1,0),ux=[.078,.0165,.0105],El=(s,t)=>{let e=new Float32Array(s*s);for(let n=0;n<s;n++)for(let i=0;i<s;i++)e[n*s+i]=t(i/s,n/s,i,n);return e};function xi(s,t){let e=new Float32Array(s*s),n=t*9301+49297;for(let r=0;r<s*s;r++)n=n*16807%2147483647,e[r]=n/2147483647;let i=r=>r*r*r*(r*(r*6-15)+10);return(r,a)=>{let o=r*s,c=a*s,l=Math.floor(o),h=Math.floor(c),f=i(o-l),u=i(c-h),d=(l%s+s)%s,g=(h%s+s)%s,v=(d+1)%s,m=(g+1)%s;return(e[g*s+d]*(1-f)+e[g*s+v]*f)*(1-u)+(e[m*s+d]*(1-f)+e[m*s+v]*f)*u}}var od=(s,t,e)=>{let n=new rr(s,t,t,sn,Zn);return n.wrapS=n.wrapT=Nr,n.magFilter=ke,n.minFilter=fi,n.generateMipmaps=!0,n.anisotropy=e||4,n.needsUpdate=!0,n};function Al(s,t,e,n,i){let r=1e9,a=-1e9;for(let l of s)l<r&&(r=l),l>a&&(a=l);let o=new Uint8Array(t*t*4),c=(l,h)=>s[(h+t)%t*t+(l+t)%t];for(let l=0;l<t;l++)for(let h=0;h<t;h++){let f=(l*t+h)*4,u=(c(h-1,l)-c(h+1,l))*e*t*.5,d=(c(h,l-1)-c(h,l+1))*e*t*.5;o[f]=127.5+127.5*Math.max(-1,Math.min(1,u)),o[f+1]=127.5+127.5*Math.max(-1,Math.min(1,d)),o[f+2]=255*(s[l*t+h]-r)/(a-r||1),o[f+3]=n?255*Math.max(0,Math.min(1,n(h/t,l/t,h,l))):255}return od(o,t,i)}var Cl={};function Rl(s){let t=Cl[s?1:0]||(Cl[s?1:0]={}),e=dx(s,t);return t.rough?[]:[()=>e.next(),()=>e.next(),()=>e.next(),()=>e.next()]}function*dx(s,t){let e=s?256:512,n=256,i=11,r=()=>(i=i*16807%2147483647)/2147483647,a=[];for(let A=0;A<46;A++){let P=1.6+Math.pow(r(),1.6)*15,M=(r()-.5)*2.5+(r()<.3?1.4:0),S=Math.round(Math.cos(M)*P),C=Math.round(Math.sin(M)*P);(S||C)&&a.push([S,C,r()*6.283,1/Math.pow(Math.hypot(S,C),1.35)])}let o=El(n,(A,P)=>{let M=0;for(let[S,C,N,R]of a)M+=Math.sin(6.28318*(S*A+C*P)+N)*R;return M});t.water=Al(o,n,.075,null,8),yield;let c=s?384:560,l=new Float32Array(n*n),h=.03;for(let A=0;A<c;A++)for(let P=0;P<c;P++){let M=P/c,S=A/c,C=0,N=0;for(let _t=0;_t<a.length;_t+=1){let[st,k,et,yt]=a[_t],lt=Math.cos(6.28318*(st*M+k*S)+et)*yt*6.28318;C+=lt*st,N+=lt*k}let R=((M-C*h*.0155)%1+1)%1*n,O=((S-N*h*.0155)%1+1)%1*n,F=R|0,B=O|0,W=R-F,q=O-B,V=(F+1)%n,rt=(B+1)%n;l[B*n+F]+=(1-W)*(1-q),l[B*n+V]+=W*(1-q),l[rt*n+F]+=(1-W)*q,l[rt*n+V]+=W*q}let f=new Uint8Array(n*n*4),u=c*c/n/n;for(let A=0;A<n*n;A++){let P=Math.min(1,l[A]/u/5.2);f[A*4]=f[A*4+1]=f[A*4+2]=f[A*4+3]=255*Math.sqrt(P)}t.caus=od(f,n,4),yield;let d=xi(4,3),g=xi(9,5),v=xi(32,7),m=xi(128,8),p=xi(256,9),y=El(e,(A,P)=>{let M=(d(A,P)-.5)*.2+(g(A,P)-.5)*.055,S=(P+M)*9*6.28318+Math.sin(A*6.28318)*1.2;return Math.pow(.5+.5*Math.sin(S),1.7)*.62*(.55+.9*d(A+.3,P+.6))+v(A,P)*.13+m(A,P)*.055+p(A,P)*.04});t.sand=Al(y,e,.0135,(A,P)=>{let M=p(A*1,P*1),S=m(A+.21,P+.4);return .5+(M-.5)*.55+(S-.5)*.35+(v(A+.5,P)-.5)*.25+(M>.968?.4:0)-(M<.03?.35:0)},8),yield;let x=xi(6,21),_=xi(16,22),b=xi(48,23),w=xi(128,24),E=El(256,(A,P)=>(1-Math.abs(x(A,P)*2-1))*.5+(1-Math.abs(_(A,P)*2-1))*.28+b(A,P)*.16+w(A,P)*.08);t.rough=Al(E,256,.03,(A,P)=>_(A+.3,P+.1)*.55+b(A,P)*.3+w(A,P)*.15,8)}var Tl=`
#define PI 3.14159265
/* the sky of a clear summer day, and as the sun comes down the sky of an evening: warm where the sun is, rose behind us, deep blue above */
vec3 skyCol(vec3 d,vec3 s){float h=max(d.y,0.),ev=smoothstep(.46,.16,s.y);vec3 c=mix(vec3(.40,.72,1.02),vec3(.030,.165,.60),pow(h,.46));c=mix(c,vec3(.80,.90,1.0),exp(-h*9.)*.45);float m=max(dot(d,s),0.),az=dot(normalize(d.xz+1e-5),normalize(s.xz))*.5+.5;
 vec3 e=mix(mix(vec3(.86,.56,.50),vec3(1.38,.66,.26),az*az),vec3(.17,.29,.52),pow(h,.40));e+=vec3(1.1,.50,.16)*exp(-h*7.)*az*az*.55;c=mix(c,e,ev);
 c+=mix(vec3(1.,.80,.55),vec3(1.5,.62,.22),ev)*(pow(m,6.)*mix(.16,.34,ev)+pow(m,60.)*mix(.55,1.1,ev));return c*1.12;}
/* the water around us, by direction and depth. up is bright, down is deep */
vec3 deepCol(vec3 d,vec3 s,float y){float u=d.y*.5+.5,ev=smoothstep(.46,.16,s.y);vec3 c=mix(vec3(.003,.050,.110),vec3(.012,.195,.385),smoothstep(.05,.62,u));c=mix(c,vec3(.085,.52,.78),smoothstep(.55,1.,u)*.8);float m=max(dot(d,s),0.);c*=mix(vec3(1.),vec3(1.05,.66,.62),ev);c+=mix(vec3(.30,.72,.80),vec3(1.05,.62,.34),ev)*(pow(m,5.)*.26+pow(m,26.)*.55);return c*exp(y*.045);}
`,fx=`vec3 clouds(vec3 c,vec3 n,vec3 s){if(n.y<.015)return c;vec2 p=n.xz/(n.y+.22)*.105+t*.0004;vec4 a=texture2D(tR,p*vec2(.55,1.5)+.1),b=texture2D(tR,p*2.7+a.a*.10);float k=a.a*.62+b.a*.30+a.b*.16;float m=max(dot(n,s),0.);float ci=smoothstep(.50,.86,k)*smoothstep(.10,.38,n.y)*.26;float ev=smoothstep(.46,.16,s.y);vec3 lit=mix(mix(vec3(.86,.90,.96),vec3(1.12,1.06,.98),.45+.55*m),mix(vec3(.80,.50,.52),vec3(1.5,.80,.42),.3+.7*m),ev);c=mix(c,lit*1.25,ci);
 float az=atan(n.x,n.z);if(n.y<.55){/* heaps of summer cloud, lit from the side of the sun */
 #define FB(q) (texture2D(tR,(q)*vec2(3.,.35)).b*.50+texture2D(tR,(q)*vec2(7.,.9)+.3).a*.26+texture2D(tR,(q)*vec2(19.,2.6)).a*.15+texture2D(tR,(q)*vec2(51.,7.)).a*.09)
 float a1=az*.1591549;vec2 q=vec2(a1,n.y*2.1-.02);float hb=texture2D(tR,vec2(a1*2.+.37,.3)).b,big=smoothstep(.30,.75,hb);float top=.05+.40*big,cv=.49-.13*big+.55*smoothstep(top*.35,top,n.y)+.30*smoothstep(.05,.02,n.y);float dn=FB(q),d2=FB(q+vec2(sign(sin(atan(s.x,s.z)-az))*.0049,.045));float cu=smoothstep(cv,cv+.10,dn);float li=clamp(.62+(dn-d2)*5.5+(n.y-.10)*.9,0.,1.);vec3 cc=mix(mix(vec3(.56,.64,.76),vec3(1.22,1.14,1.03),li),mix(vec3(.40,.33,.46),vec3(1.55,.86,.52),li),ev);c=mix(c,cc*1.18,cu*smoothstep(.015,.05,n.y)*.94);}return c;}`,px=`
float wH(vec2 p,float t){return sin(p.x*.42+t*.85)*.034+sin(p.y*.55-t*.72+1.3)*.030+sin((p.x+p.y)*.83+t*1.25)*.016+sin((p.x-p.y)*1.2-t*1.5)*.011;}
vec2 wS(vec2 p,float t,float D){vec2 g=vec2(cos(p.x*.42+t*.85)*.0143+cos((p.x+p.y)*.83+t*1.25)*.0133+cos((p.x-p.y)*1.2-t*1.5)*.0132,cos(p.y*.55-t*.72+1.3)*.0165+cos((p.x+p.y)*.83+t*1.25)*.0133-cos((p.x-p.y)*1.2-t*1.5)*.0132);
 vec2 a=texture(tW,p*.115+vec2(t*.021,t*.013)).xy*2.-1.,b=texture(tW,p.yx*.27+vec2(-t*.036,t*.028)).xy*2.-1.,c=texture(tW,p*.71+vec2(t*.05,-t*.06)).xy*2.-1.;float f=1./(1.+D*.03);return -g*1.7+(a*.155+b.yx*.12+c*.075*f)*mix(1.,.45,smoothstep(10.,120.,D));}
`,mx="in vec3 position;out vec2 uv;void main(){uv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",gx="precision highp float;precision highp sampler2D;in vec2 uv;out vec4 O;",vi=(s,t)=>new _a({glslVersion:jo,vertexShader:mx,fragmentShader:gx+s,uniforms:t,depthTest:!1,depthWrite:!1,blending:qn}),cr=class{constructor(t,e={}){let n=this.r=new Br({canvas:t,context:e.context,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"default"});this.o=e,this.q=e.q??2,n.toneMapping=Yn,n.outputColorSpace=Kn,n.autoClear=!0,n.shadowMap.enabled=!0,n.shadowMap.type=ml,n.setPixelRatio(1),this.type=ls,this.scene=new sr,this.cam=new Ke(50,1,.08,600),this.time={value:0};for(let c of Rl(e.low))c();this.T=Cl[e.low?1:0];let i=this.sun=new ya("#FFF0D8",4.6);i.castShadow=!0,i.shadow.mapSize.set(e.shmap||2048,e.shmap||2048),i.shadow.bias=-6e-4,i.shadow.normalBias=.022,i.shadow.radius=3,i.shadow.camera.near=1,i.shadow.camera.far=80,this.sunDir=new z(.46,.8,-.38).normalize(),this.scene.add(i,i.target),this.shared={uT:this.time,tC:{value:this.T.caus},tS:{value:this.T.sand},tR:{value:this.T.rough},uS:{value:this.sunDir},uWet:{value:0},uAmb:{value:1}};let r=new pt(new de(400,32,20),new qe({side:Xe,depthWrite:!1,uniforms:{s:{value:this.sunDir},tR:{value:this.T.rough},t:this.time},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:Tl+"varying vec3 d;uniform vec3 s;uniform sampler2D tR;uniform float t;"+fx+"void main(){vec3 n=normalize(d);vec3 c=skyCol(n,s);c=clouds(c,n,s);{float ev=smoothstep(.46,.16,s.y);c+=mix(vec3(1.,.9,.72),vec3(1.,.55,.22),ev)*smoothstep(mix(.99955,.9990,ev),mix(.9998,.9993,ev),dot(n,s))*mix(40.,14.,ev);}gl_FragColor=vec4(c,900.);}"}));r.frustumCulled=!1,r.renderOrder=-9,this.scene.add(r),this.sky=r,this.envs(),this.scene.environment=this.envA,this.fsc=new sr,this.fq=new pt(new hn(2,2)),this.fq.frustumCulled=!1,this.fsc.add(this.fq),this.fc=new nr(-1,1,1,-1,0,1);let a=this.U={tA:{value:null},tG:{value:null},tM:{value:null},tW:{value:this.T.water},tC:{value:this.T.caus},t:this.time,s:{value:this.sunDir},cp:{value:new z},rx:{value:new z},uy:{value:new z},fw:{value:new z},px:{value:new mt},mvp:{value:new Ot},vp:{value:new Ot},tSh:{value:null},SM:{value:new Ot},sd:{value:new fe(0,0,0,0)},mir:{value:0},qk:{value:2},floor0:{value:-5},wash:{value:new fe(0,0,0,0)},spl:{value:[0,1,2,3,4,5].map(()=>new fe(0,0,0,0))},spn:{value:0}},o=Tl+`uniform sampler2D tA,tG,tM,tW,tC;uniform float t,mir,qk,floor0;uniform vec4 wash,spl[6];uniform float spn;uniform vec3 s,cp,rx,uy,fw;uniform vec2 px;uniform mat4 mvp,vp,SM;uniform sampler2D tSh;uniform vec4 sd;/* on, bias, dice, */
float shd(vec3 q){vec3 sr=refract(-s,vec3(0.,1.,0.),.752);vec3 p=q.y<0.?q-sr*(q.y/sr.y):q;vec4 h=SM*vec4(p,1.);vec3 c=h.xyz/h.w;if(c.x<0.||c.y<0.||c.x>1.||c.y>1.)return 1.;vec2 g=smoothstep(vec2(.5),vec2(.40),abs(c.xy-.5));return mix(1.,step(c.z-sd.y,dot(texture(tSh,c.xy),vec4(5.937181e-8,1.519918e-5,.00389099,.99609375))),g.x*g.y*step(c.z,1.));}
const vec3 SG=vec3(${ux.join(",")});
vec3 ray(vec2 u){return normalize(fw+rx*(u.x*2.-1.)+uy*(u.y*2.-1.));}
`+px;this.mG=vi(o+`float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float ca(vec2 p){return min(texture(tC,p*.085+vec2(t*.011,t*.007)).r,texture(tC,p*.085*1.31+vec2(-t*.009,t*.012)).r);}
void main(){vec3 d=ray(uv);float D=texture(tA,uv).a,g=0.,ao=1.;vec2 fr=gl_FragCoord.xy;
 bool wet=(cp+d*.12).y<wH(cp.xz+d.xz*.12,t);
 if(wet){float e=min(D,24.);if(d.y>.001)e=min(e,-cp.y/d.y);const int N=14;float j=ign(fr);for(int i=0;i<N;i++){float x=(float(i)+j)/float(N);float l=x*x*e;vec3 p=cp+d*l;vec2 q=p.xz-s.xz/s.y*p.y;float c=ca(q);g+=smoothstep(.40,.86,c)*exp(p.y*.10-l*.045)*2.*x;}g*=e/float(N)*.72;}
 /* corners: neighbours that stand in front of this point take some of its light */
 if(D<60.&&qk>1.5){vec3 p=cp+d*D;float r=.34/D,a0=ign(fr+17.)*6.283,o=0.;for(int i=0;i<9;i++){float a=a0+float(i)*2.39996,k=sqrt((float(i)+.5)/9.);vec2 u2=uv+vec2(cos(a),sin(a)*px.x/px.y)*k*r*.62;float D2=texture(tA,u2).a;float df=D-D2;o+=smoothstep(.02,.12,df)*smoothstep(.75,.25,df);}ao=1.-o/9.*.95;}
 O=vec4(g,ao,min(D,900.),1.);}`,a),this.mGb=vi("uniform sampler2D tG;uniform vec2 px;void main(){vec4 c=texture(tG,uv);vec2 s=vec2(0.);float w=0.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec4 q=texture(tG,uv+vec2(x,y)*px);float k=exp(-abs(q.b-c.b)*2.2/max(.4,c.b*.12))+.0001;s+=q.rg*k;w+=k;}O=vec4(s/w,c.b,1.);}",{tG:{value:null},px:{value:new mt}}),this.mW=vi(o+`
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
   float foam=smoothstep(.16,.0,th)*step(D,80.)*.5;
   /* the water the propellers throw forward when she goes back */
   if(wash.z>.01){vec2 lp=vec2(abs(p.x-wash.x)-2.62,p.z-wash.y);float m=smoothstep(1.7,.0,abs(lp.x+lp.y*.05-.1))*smoothstep(6.6,4.6,lp.y)*smoothstep(-6.,3.5,lp.y);float n1=texture(tC,p.xz*.16+vec2(0.,t*.16)).r+texture(tC,p.xz*.37+vec2(.3,t*.27)).r*.8;foam+=wash.z*m*smoothstep(.42,1.15,n1+m*.35)*.95;}if(spn>.5){/* where a dolphin came up or went in: a ring that grows and breaks up */float n2=texture(tC,p.xz*.55+t*.02).r;for(int i=0;i<6;i++){vec4 q=spl[i];float r=length(p.xz-q.xy)/(.35+q.z*1.05);if(r<1.4)foam+=q.w*exp(-q.z*1.5)*(smoothstep(.34,.0,abs(r-.86))+smoothstep(1.,.2,r)*exp(-q.z*3.))*smoothstep(.18,.62,n2+.30*exp(-q.z*2.))*1.1;}}col=mix(thru,sk,clamp(F,0.,1.))+foam*vec3(.8,.9,.92);col=air(col,e,d);}}
 else{
  float g=G.r;if(!hit){float l=min(D,60.);l*=1.+l*.045;col=sea(D>300.?deepCol(d,s,cp.y):col,l,d,cp.y,g);}
  else{vec3 p=cp+d*e;vec2 sl=wS(p.xz,t,e*.5);vec3 n=normalize(vec3(-sl.x*1.5,-1.,-sl.y*1.5));vec3 rt=refract(d,n,1.333);float cs=max(dot(-d,n),0.);vec3 c;
   vec3 rm=reflect(d,n);/* the bottom, mirrored on the underside */ float tb=(p.y-floor0)/max(.06,-rm.y);vec2 fb=p.xz+rm.xz*tb;float lb=smoothstep(.40,.9,min(texture(tC,fb*.17+t*.013).r,texture(tC,fb*.23-t*.011).r));vec3 bot=vec3(.40,.44,.36)*(.55+lb*1.6)*exp(-SG*5.);vec3 inn=bot*exp(-SG*tb)+deepCol(rm,s,-.5)*(1.-exp(-SG*tb*1.1));
   if(dot(rt,rt)<.01)c=inn;else{float ct=sqrt(max(0.,1.-1.777*(1.-cs*cs)));float rs=(1.333*cs-ct)/(1.333*cs+ct),rp=(cs-1.333*ct)/(cs+1.333*ct),F=.5*(rs*rs+rp*rp);vec2 of=sl*vec2(px.y/px.x,1.)*.34*min(1.,e*.6)/(1.+e*.12);vec4 B=texture(tA,uv+of);vec3 o=B.a>300.?skyCol(normalize(rt),s)+vec3(1.,.88,.66)*pow(max(dot(normalize(rt),s),0.),220.)*26.:(B.a>e?B.rgb:A.rgb);c=mix(o*vec3(.72,.98,1.),inn,clamp(F,0.,1.));}
   col=sea(c,e,d,cp.y,g);}
 }
 /* the line where the water touches the glass */
 float ln=abs(lens.y-hl);col=mix(col,col*.35+vec3(.02,.10,.12),smoothstep(.010,.002,ln));
 O=vec4(max(col,0.),hit?e:D);}`,a),this.mD=vi("uniform sampler2D tA;uniform vec2 px,rg;void main(){vec4 s=vec4(0.);for(int i=0;i<4;i++){vec2 o=(vec2(i&1,i>>1)*2.-1.)*px;vec4 q=texture(tA,uv+o);float w=smoothstep(rg.x,rg.y,q.a)+.0005;s+=vec4(min(q.rgb,vec3(8.))*w,w);}O=s*.25;}",{tA:{value:null},px:{value:new mt},rg:{value:new mt(1e4,2e4)}}),this.mE=vi("uniform sampler2D tA;uniform vec2 px;void main(){vec4 s=texture(tA,uv)*2.;for(int i=0;i<8;i++){float a=float(i)*.7854;s+=texture(tA,uv+vec2(cos(a),sin(a))*px*(1.2+float(i&1)*1.1));}O=s*.1;}",{tA:{value:null},px:{value:new mt}}),this.mB=vi("uniform sampler2D tA;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;vec3 q=min(texture(tA,uv+o*px).rgb,vec3(30.));float l=max(q.r,max(q.g,q.b));c+=q*smoothstep(th,th*2.2+.001,l)/(1.+l*.08);}O=vec4(c*.25,1.);}",{tA:{value:null},px:{value:new mt},th:{value:1.05}}),this.mU=vi("uniform sampler2D tA,tG;uniform vec2 px;uniform float k;void main(){vec3 c=texture(tA,uv).rgb*4.;c+=texture(tA,uv+vec2(px.x,0.)).rgb*2.+texture(tA,uv-vec2(px.x,0.)).rgb*2.+texture(tA,uv+vec2(0.,px.y)).rgb*2.+texture(tA,uv-vec2(0.,px.y)).rgb*2.;c+=texture(tA,uv+px).rgb+texture(tA,uv-px).rgb+texture(tA,uv+vec2(px.x,-px.y)).rgb+texture(tA,uv+vec2(-px.x,px.y)).rgb;O=vec4(c/16.+texture(tG,uv).rgb*k,1.);}",{tA:{value:null},tG:{value:null},px:{value:new mt},k:{value:0}}),this.mAc=vi("uniform sampler2D a,b;uniform float k;void main(){vec4 x=texture(a,uv),y=texture(b,uv);y.rgb=min(y.rgb,vec3(14.));O=vec4(mix(x.rgb,y.rgb,k),mix(x.a,y.a,k));}",{a:{value:null},b:{value:null},k:{value:1}}),this.mF=vi(`uniform sampler2D tA,tG,tF;uniform vec2 rg;uniform float t,ex;vec3 film(vec3 c){const mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);c=a*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);return clamp(b*c,0.,1.);}
void main(){vec4 c0=texture(tA,uv);vec3 c=c0.rgb;if(c0.a>rg.x&&rg.x<9e3){vec4 f=texture(tF,uv);c=mix(c,f.rgb/max(f.a,1e-4),smoothstep(rg.x,rg.y,c0.a)*.88);}c+=texture(tG,uv).rgb*.10;vec2 q=uv-.5;c*=ex*(1.-dot(q,q)*.42);c=film(c*1.55);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.13);c=clamp(c,0.,1.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));float n=fract(sin(dot(gl_FragCoord.xy+t*61.,vec2(12.9898,78.233)))*43758.5453);O=vec4(c+(n-.5)*.012,1.);}`,{tA:{value:null},tG:{value:null},tF:{value:null},rg:this.mD.uniforms.rg,t:this.time,ex:{value:1}})}rt(t,e,n={}){return new Nn(Math.max(1,Math.round(t)),Math.max(1,Math.round(e)),{type:this.type,format:sn,minFilter:ke,magFilter:ke,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,...n})}envs(){this.envA?.dispose(),this.envW?.dispose();let t=new ir(this.r),e=n=>{let i=new sr;return i.add(new pt(new de(50,32,24),new qe({side:Xe,uniforms:{s:{value:this.sunDir}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Tl+"varying vec3 d;uniform vec3 s;void main(){vec3 n=normalize(d);vec3 c;"+n+"/* light that comes back from white walls and stone takes the blue out of the shade */c=mix(vec3(dot(c,vec3(.333))),c,.60)*vec3(1.05,1.,.95);gl_FragColor=vec4(c,1.);}"}))),t.fromScene(i,.02).texture};this.envA=e("c=n.y>0.?skyCol(n,s)+vec3(1.,.85,.6)*pow(max(dot(n,s),0.),220.)*9.:mix(vec3(.17,.34,.41),vec3(.07,.26,.33),-n.y)*.8;"),this.envW=e("float w=smoothstep(.60,.70,n.y);c=deepCol(n,s,-2.)*1.5;c=mix(c,skyCol(normalize(vec3(n.x*1.33,n.y,n.z*1.33)),s)*vec3(.42,.92,1.)*1.15+vec3(.8,1.,.9)*pow(max(dot(n,s),0.),60.)*5.,w);c=mix(c,vec3(.34,.40,.29)*.85,smoothstep(-.05,-.5,n.y));"),t.dispose()}size(t,e,n=1){this.w=Math.round(t*n),this.h=Math.round(e*n),this.css=[t,e],this.r.setSize(this.w,this.h,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.drop();let i=this.w,r=this.h,a=this.q>1?4:this.q>0?2:0;this.A=this.rt(i,r,{depthBuffer:!0,samples:this.o.ms??a}),this.B=this.rt(i,r),this.G=this.rt(i/3,r/3),this.H=this.rt(i/3,r/3),this.M=this.rt(i*.45,r*.45,{depthBuffer:!0}),this.b1=this.rt(i/4,r/4),this.b2=this.rt(i/8,r/8),this.b3=this.rt(i/16,r/16),this.u2=this.rt(i/8,r/8),this.u1=this.rt(i/4,r/4),this.F=this.rt(i/4,r/4),this.E=this.rt(i/4,r/4),this.fresh=1;let o=this.r.properties;o.get(this.A).__ignoreDepthValues=!0}drop(){this.ri=null;for(let t of["X","Y","A","B","G","H","M","b1","b2","b3","u2","u1","F","E"])this[t]?.dispose(),this[t]=null}focus(t){this.mD.uniforms.rg.value.set(Math.max(26,t*3.2),Math.max(150,t*14))}hour(t,e){this.sunDir.set(...e).normalize(),this.sun.color.set(t>.5?"#FFA765":"#FFE6C8"),this.sun.intensity=t>.5?6.6:6.2,this.ev=t;let n=this.sunDir.toArray().map(i=>i.toFixed(2)).join();this.envId!==n&&(this.envId=n,this.envs(),this.scene.environment=this.envA,this.fresh=1)}light(t,e){this.lp=t.clone(),this.lh=e,this.ev>.5&&(e*=1.35);let n=this.sun.shadow.camera,i=this.sun.shadow.mapSize.x,r=e*2/i;this.half!==e&&(this.half=e,n.left=n.bottom=-e,n.right=n.top=e,n.updateProjectionMatrix());let a=this.sunDir,o=new z(0,1,0).cross(a).normalize(),c=a.clone().cross(o),l=t.dot(o),h=t.dot(c),f=t.clone().addScaledVector(o,Math.round(l/r)*r-l).addScaledVector(c,Math.round(h/r)*r-h);this.sun.target.position.copy(f),this.sun.position.copy(f).addScaledVector(a,40),this.sun.target.updateMatrixWorld()}run(t,e){this.fq.material=t,this.r.setRenderTarget(e),this.r.render(this.fsc,this.fc)}draw(){if(this.ri!=null)return this.finer();this.paint(),this.post(this.B)}paint(){let t=this.r,e=this.cam,n=this.U,i=this.time.value;if(!this.A||this.skip)return;Math.abs(i-(this.t0??-9))>.25&&(this.fresh=1),this.t0=i;let r=this.fresh,a=(this.fn=(this.fn||0)+1)&1;this.fresh=0,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!!(r||!a),e.updateMatrixWorld();let o=e.position.y<0;this.mF.uniforms.ex.value+=((o?1.42:this.ev>.5?1.1:.95)-this.mF.uniforms.ex.value)*(this.lit?.06:1),this.lit=1,this.shared.uWet.value=o?1:0;let c=o?this.envW:this.envA;this.scene.environment!==c&&(this.scene.environment=c);let l=Math.tan(e.fov*Math.PI/360),h=e.matrixWorld.elements;n.cp.value.copy(e.position),n.rx.value.set(h[0],h[1],h[2]).multiplyScalar(l*e.aspect),n.uy.value.set(h[4],h[5],h[6]).multiplyScalar(l),n.fw.value.set(-h[8],-h[9],-h[10]),n.qk.value=this.q,this.before?.();let f=!o&&this.q>0&&e.position.y>.12&&this.mirror;if(f||(n.mir.value=0),f&&(r||a||!n.mir.value)){let u=this.K||(this.K=new Ke);u.fov=e.fov,u.aspect=e.aspect,u.near=e.near,u.far=e.far,u.updateProjectionMatrix();let d=n.fw.value;u.position.set(e.position.x,-e.position.y,e.position.z),u.up.set(0,1,0),u.lookAt(u.position.x+d.x,u.position.y-d.y,u.position.z+d.z),u.updateMatrixWorld();{let g=(this.cl||(this.cl=new Ln)).set(hx,.02).applyMatrix4(u.matrixWorldInverse),v=(this.c4||(this.c4=new fe)).set(g.normal.x,g.normal.y,g.normal.z,g.constant),m=u.projectionMatrix.elements,p=(this.q4||(this.q4=new fe)).set((Math.sign(v.x)+m[8])/m[0],(Math.sign(v.y)+m[9])/m[5],-1,(1+m[10])/m[14]);v.multiplyScalar(2/v.dot(p)),m[2]=v.x,m[6]=v.y,m[10]=v.z+1,m[14]=v.w,u.projectionMatrixInverse.copy(u.projectionMatrix).invert()}n.mvp.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),this.mirror(!0),t.setRenderTarget(this.M),t.render(this.scene,u),this.mirror(!1),n.tM.value=this.M.texture,n.mir.value=1}if(t.setRenderTarget(this.A),t.render(this.scene,e),!this.acc){let u=this.sun.shadow.map;n.sd.value.set(u&&!o&&this.q>0?1:0,.0016,this.dice||0,0),u&&(n.tSh.value=u.texture,n.SM.value.copy(this.sun.shadow.matrix))}n.tA.value=this.A.texture,n.px.value.set(this.w,this.h),n.tG.value=null,this.run(this.mG,this.G),this.mGb.uniforms.tG.value=this.G.texture,this.mGb.uniforms.px.value.set(1/this.G.width,1/this.G.height),this.run(this.mGb,this.H),n.tG.value=this.H.texture,this.run(this.mW,this.B)}post(t){let e=(r,a,o)=>{let c=this.mB.uniforms;c.tA.value=r.texture,c.px.value.set(1/r.width,1/r.height),c.th.value=o,this.run(this.mB,a)},n=(r,a,o,c)=>{let l=this.mU.uniforms;l.tA.value=r.texture,l.tG.value=a.texture,l.px.value.set(1/r.width,1/r.height),l.k.value=c,this.run(this.mU,o)};e(t,this.b1,.95),e(this.b1,this.b2,0),e(this.b2,this.b3,0),n(this.b3,this.b2,this.u2,.8),n(this.u2,this.b1,this.u1,.7);let i=this.mF.uniforms;i.rg.value.x<9e3&&this.q>0?(this.mD.uniforms.tA.value=t.texture,this.mD.uniforms.px.value.set(1/this.w,1/this.h),this.run(this.mD,this.F),this.mE.uniforms.tA.value=this.F.texture,this.mE.uniforms.px.value.set(1/this.F.width,1/this.F.height),this.run(this.mE,this.E),i.tF.value=this.E.texture):this.q<=0&&i.rg.value.set(1e4,2e4),i.tA.value=t.texture,i.tG.value=this.u1.texture,this.run(this.mF,null)}finer(){let t=this.ri++;if(t>=24||!this.A)return;let e=this.cam,n=h=>{let f=1,u=0,d=t+1;for(;d>0;)f/=h,u+=f*(d%h),d=Math.floor(d/h);return u},i=this.sunDir.clone(),r=new z(0,1,0).cross(i).normalize(),a=i.clone().cross(r),o=.017*Math.sqrt(n(5)),c=n(7)*6.2832;this.X||(this.X=this.rt(this.w,this.h),this.Y=this.rt(this.w,this.h)),e.setViewOffset(this.w,this.h,n(2)-.5,n(3)-.5,this.w,this.h),this.sunDir.addScaledVector(r,o*Math.cos(c)).addScaledVector(a,o*Math.sin(c)).normalize(),this.lp&&this.light(this.lp,this.lh),this.sunDir.copy(i),this.fresh=1,this.dice=n(3),this.paint(),this.dice=0,e.clearViewOffset();let l=this.mAc.uniforms;l.a.value=this.X.texture,l.b.value=this.B.texture,l.k.value=1/(t+1),this.run(this.mAc,this.Y),[this.X,this.Y]=[this.Y,this.X],this.post(this.X)}rest(t){t?this.ri==null&&(this.ri=0):this.ri!=null&&(this.ri=null,this.X?.dispose(),this.Y?.dispose(),this.X=this.Y=null,this.fresh=1,this.lp&&this.light(this.lp,this.lh))}solid(t,e={}){let n=this.shared;return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n,e.u||{}),i.vertexShader=`varying vec3 vW,vO;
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
{gl_FragColor.a=length(vViewPosition);}`),e.more?.(i)},t.customProgramCacheKey=()=>"hd"+(e.key||""),t.envMapIntensity=e.env??1,t.userData.key=e.key||"",t}end(){this.scene.traverse(t=>{t.geometry?.dispose();for(let e of[].concat(t.material||[]))e.dispose()});for(let t in this.T)this.T[t].dispose();this.drop(),this.sun.shadow.map?.dispose(),this.r.dispose(),this.r.forceContextLoss?.()}};function ad(s,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count,a=0,o=Object.keys(s.attributes),c={},l={},h=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let y=0,x=o.length;y<x;y++){let _=o[y],b=s.attributes[_];c[_]=new Ee(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);let w=s.morphAttributes[_];w&&(l[_]=new Ee(new w.array.constructor(w.count*w.itemSize),w.itemSize,w.normalized))}let d=t*.5,g=Math.log10(1/t),v=Math.pow(10,g),m=d*v;for(let y=0;y<r;y++){let x=n?n.getX(y):y,_="";for(let b=0,w=o.length;b<w;b++){let E=o[b],A=s.getAttribute(E),P=A.itemSize;for(let M=0;M<P;M++)_+=`${~~(A[f[M]](x)*v+m)},`}if(_ in e)h.push(e[_]);else{for(let b=0,w=o.length;b<w;b++){let E=o[b],A=s.getAttribute(E),P=s.morphAttributes[E],M=A.itemSize,S=c[E],C=l[E];for(let N=0;N<M;N++){let R=f[N],O=u[N];if(S[O](a,A[R](x)),P)for(let F=0,B=P.length;F<B;F++)C[F][O](a,P[F][R](x))}}e[_]=a,h.push(a),a++}}let p=s.clone();for(let y in s.attributes){let x=c[y];if(p.setAttribute(y,new Ee(x.array.slice(0,a*x.itemSize),x.itemSize,x.normalized)),y in l)for(let _=0;_<l[y].length;_++){let b=l[y][_];p.morphAttributes[y][_]=new Ee(b.array.slice(0,a*b.itemSize),b.itemSize,b.normalized)}}return p.setIndex(h),p}function Pl(s,t=Math.PI/3){let e=Math.cos(t),n=(1+1e-10)*100,i=[new z,new z,new z],r=new z,a=new z,o=new z,c=new z;function l(v){let m=~~(v.x*n),p=~~(v.y*n),y=~~(v.z*n);return`${m},${p},${y}`}let h=s.index?s.toNonIndexed():s,f=h.attributes.position,u={};for(let v=0,m=f.count/3;v<m;v++){let p=3*v,y=i[0].fromBufferAttribute(f,p+0),x=i[1].fromBufferAttribute(f,p+1),_=i[2].fromBufferAttribute(f,p+2);r.subVectors(_,x),a.subVectors(y,x);let b=new z().crossVectors(r,a).normalize();for(let w=0;w<3;w++){let E=i[w],A=l(E);A in u||(u[A]=[]),u[A].push(b)}}let d=new Float32Array(f.count*3),g=new Ee(d,3,!1);for(let v=0,m=f.count/3;v<m;v++){let p=3*v,y=i[0].fromBufferAttribute(f,p+0),x=i[1].fromBufferAttribute(f,p+1),_=i[2].fromBufferAttribute(f,p+2);r.subVectors(_,x),a.subVectors(y,x),o.crossVectors(r,a).normalize();for(let b=0;b<3;b++){let w=i[b],E=l(w),A=u[E];c.set(0,0,0);for(let P=0,M=A.length;P<M;P++){let S=A[P];o.dot(S)>e&&c.add(S)}c.normalize(),g.setXYZ(p+b,c.x,c.y,c.z)}}return h.setAttribute("normal",g),h}var Q=(s,t,e)=>s+(t-s)*e,ie=(s,t=0,e=1)=>s<t?t:s>e?e:s,Y=(s,t,e)=>(e=ie((e-s)/(t-s)),e*e*e*(e*(e*6-15)+10)),D=(s,t,e)=>new z(s,t,e),An=s=>()=>(s=s*16807%2147483647)/2147483647,Ut=(s,t={})=>new pe({color:s,roughness:.55,metalness:0,...t});function Ae(s,t,e){let n=new ge;return n.setAttribute("position",new Kt(s,3)),e&&n.setAttribute("color",new Kt(e,3)),t&&n.setIndex(t),n.computeVertexNormals(),n}function Fi(s,t){let e=s[0].length,n=[],i=[],r=[],a=new kt;return s.forEach((o,c)=>o.forEach((l,h)=>{if(n.push(...l),t&&(a.set(t(l,c/(s.length-1),h/(e-1))),r.push(a.r,a.g,a.b)),c&&h){let f=c*e+h;i.push(f,f-1,f-e-1,f,f-e-1,f-e)}})),Ae(n,i,t?r:null)}function De(s,t,e,n,i,r=.4,a,o=0,c=.06){let l=new Ui,h=s-c,f=t+c,u=e-c,d=h-o;l.moveTo(-d+r,-f),l.lineTo(d-r,-f),l.quadraticCurveTo(d,-f,d+(h-d)*.12,-f-r),l.lineTo(h,-u+r),l.quadraticCurveTo(h,-u,h-r,-u),l.lineTo(-h+r,-u),l.quadraticCurveTo(-h,-u,-h,-u+r),l.lineTo(-d-(h-d)*.12,-f-r),l.quadraticCurveTo(-d,-f,-d+r,-f);let g=new us(l,{depth:Math.max(.01,i-n-c*2),bevelEnabled:!0,bevelThickness:c,bevelSize:c,bevelSegments:3,curveSegments:12});return g.rotateX(-Math.PI/2),g.translate(0,n+c,0),new pt(Pl(g,.7),a)}function Yt(s,t,e,n,i=6){let r=t.clone().sub(s),a=new ye(e,e,r.length(),i,1),o=new pt(a,n);return o.position.copy(s).addScaledVector(r,.5),o.quaternion.setFromUnitVectors(D(0,1,0),r.normalize()),o}var xn=(s,t,e,n=40,i=7)=>new pt(new Ni(new mi(s),n,t,i),e);function Ea(s={}){let t=new Vt,e=Ut("#EDEBE4",{roughness:.22}),n=Ut("#E9E3D2",{roughness:.8}),i=Ut("#3E5963",{roughness:.05,metalness:.88}),r=Ut("#DDE2E5",{roughness:.18,metalness:1}),a=Ut("#23404E",{roughness:.6}),o=Ut("#C69A63",{roughness:.8});o.userData.teak=1;let c=(M,S,C,N)=>{let R=new pt(new Di([[0,0],[1,0],[1,.1],[.86,.16],[.74,.34],[.7,.62],[.76,.92],[.9,1.06],[.92,1.22],[.8,1.28],[.78,1.36],[.3,1.38],[.28,1.3],[0,1.3]].map(O=>new mt(O[0]*N,O[1]*N)),22),r);return R.position.set(M,S,C),t.add(R),R},l=Ut("#8E979B",{roughness:.35,metalness:.6}),h=Ut("#2C424C",{roughness:.05,metalness:.88}),f=Ut("#D9D2BF",{roughness:.92}),u=Ut("#A79F8B",{roughness:.9}),d=Ut("#E9E4D4",{roughness:.9}),g=new pe({vertexColors:!0,roughness:.2,side:ne}),v=2.62;for(let M of[-1,1]){let C=[];for(let st=0;st<=30;st++){let k=st/30,et=Q(-6.1,6.1,k),yt=.86*Math.pow(ie(k/.42),.62)*(1-.16*Y(.72,1,k))+.035,lt=.62*Math.pow(Math.sin(Math.PI*ie(k*.93+.05)),.55),gt=1.92-.18*k,Mt=[],Pt=[-lt,-lt*.82,-lt*.55,-lt*.25,.05,.056,.13,.136,.55,.97,.976,1.5,1.506,gt],Ct=Pt.map(U=>[yt*(U<0?Math.pow(ie(1+U/lt),.42)*.86:Q(.86,1,Y(0,1,U))),U]);for(let[U,dt]of[...Ct].reverse())Mt.push([M*v-U,dt,et+(1-k)*.1*(dt-.8)*(k<.3?1-k/.3:0)]);for(let[U,dt]of Ct.slice(1))Mt.push([M*v+U,dt,et+(1-k)*.1*(dt-.8)*(k<.3?1-k/.3:0)]);C.push(Mt)}let N=C[0].length-1,R=new pt(Fi(C,(st,k)=>st[1]<.053?"#2A5F8F":st[1]<.133?"#F6F4EC":st[1]>.973&&st[1]<1.503&&(st[0]-M*v)*M>0?M<0?"#D23B31":"#1E9E5A":"#F6F4EC"),g);t.add(R);let O=[];for(let st of C)O.push([st[0],[st[0][0],st[0][1]+.03,st[0][2]],[st[N][0],st[N][1]+.03,st[N][2]],st[N]]);t.add(new pt(Fi(O),(()=>{let st=n.clone();return st.side=ne,st})()));let F=C[30],B=[];for(let st of F)B.push(st);let W=new pt(Fi([F,F.map(st=>[M*v,st[1],st[2]+.02])]),g);W.material=e.clone(),W.material.side=ne,t.add(W);for(let st=0;st<3;st++){let k=new pt(new ce(1.34,.12,.42),st?e:o);k.position.set(M*v,.38+st*.42,6.62-st*.36),t.add(k)}for(let st of[-1,1]){let k=new Ui;k.moveTo(6.02,.02),k.lineTo(6.92,.02),k.quadraticCurveTo(7,.34,6.86,.6),k.bezierCurveTo(6.66,.98,6.52,1.06,6.4,1.4),k.quadraticCurveTo(6.32,1.72,6.02,1.745),k.closePath();let et=new us(k,{depth:.05,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:4,curveSegments:16});et.rotateY(-Math.PI/2);let yt=new pt(Pl(et,.7),e);yt.position.set(M*v+st*.7+.025,0,0),t.add(yt)}let q=new pt(new ce(1.3,.55,1.05),e);q.position.set(M*v,.22,6.3),t.add(q);let V=(st,k)=>{let et=(st+6.1)/12.2;return(.86*Math.pow(ie(et/.42),.62)*(1-.16*Y(.72,1,et))+.035)*Q(.86,1,Y(0,1,k))},rt=(st,k,et,yt=1)=>[M*v+M*yt*(V(st,k)+et),k,st];for(let st of[1,-1])for(let[k,et]of[[-2.7,1.55],[.35,1.95],[3.2,1.25]]){let yt=(lt,gt,Mt,Pt)=>{let Ct=[];for(let tt=0;tt<=26;tt++){let xt=-Math.cos(tt/26*Math.PI),ot=et/2+gt,At=k+xt*ot,Et=lt*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(Math.abs(xt)*ot-(ot-lt))/lt),2)));Ct.push([rt(At,.74-Et-.001,Mt,st),rt(At,.74,Mt,st),rt(At,.74+Et+.001,Mt,st)])}let dt=new pt(Fi(Ct),Pt);Pt.side=ne,t.add(dt)};yt(.165,.045,.004,l),yt(.13,0,.008,h)}t.add(xn([...Array(15)].map((st,k)=>{let et=Q(-5.95,6.05,k/14);return D(...rt(et,1.88-.18*(et+6.1)/12.2,.012))}),.022,Ut("#D9D6CC",{roughness:.5}),40,5));let _t=[-5.7,-4.1,-2.5,-.9,.9,2.7,4.5].map(st=>{let k=(st+6.1)/12.2,et=.86*Math.pow(ie(k/.42),.62)*.9;return D(M*(v+et),1.92-.18*k,st)});for(let st of _t)t.add(Yt(st,st.clone().setY(st.y+.68),.016,r,5));for(let st of[.36,.67])t.add(xn(_t.map(k=>k.clone().setY(k.y+st)),.012,r,24,4));for(let st of[-5.35,-.2,5.35]){let k=new Vt;for(let yt of[-.07,.07])k.add(Yt(D(0,0,yt),D(0,.11,yt),.022,r));k.add(Yt(D(0,.12,-.2),D(0,.12,.2),.028,r));let et=(st+6.1)/12.2;k.position.set(M*(v+.05+(st>-5?.42:0)),1.95-.18*et,st),t.add(k),(t.userData.cleat||(t.userData.cleat={}))[(M<0?"p":"s")+(st<-5?"b":st<0?"m":"")]=k.position}}t.add(De(2.75,-4.55,5.2,.86,1.86,.35,e));let m=De(2.55,-4.35,-1.2,1.84,1.93,.4,n,0,.02);t.add(m);let p=De(1.75,-2.75,-1.5,1.9,2.16,.25,Ut("#D9D2BF",{roughness:.9}));t.add(p);for(let M of[-1.25,1.25]){let S=new pt(new ce(.62,.05,.62),i);S.position.set(M,1.955,-3.6),t.add(S)}let y=new Vt;y.add(new pt(new ce(.42,.1,1.1),r));for(let M of[-.17,.17]){let S=new pt(new ce(.05,.3,.75),r);S.position.set(M,.1,-.25),y.add(S)}let x=new pt(new ye(.09,.09,.3,12),a);x.rotation.z=Math.PI/2,x.position.set(0,.07,-.55),y.add(x),y.position.set(0,1.9,-4.5),t.add(y),c(0,1.93,-3.55,.19),t.add(De(2.72,-1.35,4.1,1.86,2.42,.7,e,.45)),t.add(De(2.6,-1.2,3.95,2.4,3.18,.66,i,.5,.05));for(let M of[-2.55,2.55])for(let S of[.9,2.5]){let C=new pt(new ce(.14,.8,.16),e);C.position.set(M,2.78,S),t.add(C)}for(let M of[-.85,.85]){let S=new pt(new ce(.1,.8,.1),e);S.position.set(M,2.78,-1.2),t.add(S)}t.add(De(2.85,-1.45,5.1,3.16,3.42,.75,e,.4,.09));for(let M of[-2.4,2.4])t.add(Yt(D(M,1.86,4.9),D(M,3.2,4.9),.05,r));t.add(De(1.9,-.6,.35,3.42,3.72,.25,Ut("#D9D2BF",{roughness:.9})));let _=De(2.1,2.7,3.9,3.42,3.86,.25,Ut("#D9D2BF",{roughness:.9}));t.add(_);let b=De(.55,.95,1.35,3.42,4.28,.12,e);b.position.x=1.15,t.add(b);let w=new Vt,E=xn([...Array(17)].map((M,S)=>D(Math.cos(S/16*6.2832)*.36,Math.sin(S/16*6.2832)*.36,0)),.022,a,32,6);w.add(E);for(let M=0;M<3;M++){let S=M*2.0944;w.add(Yt(D(0,0,0),D(Math.cos(S)*.36,Math.sin(S)*.36,0),.014,r))}w.position.set(1.15,4.12,1.45),t.add(w);for(let M of[-2,2])for(let S of[.2,3.9])t.add(Yt(D(M,3.4,S),D(M*.94,5.35,S),.032,r));t.add(De(2.2,-.1,4.2,5.32,5.42,.5,Ut("#2F6E95",{roughness:.9}),0,.03)),t.add(Yt(D(0,3.4,-1),D(0,17.2,-1),.11,Ut("#E3E8EA",{roughness:.35,metalness:.1}),10)),t.add(Yt(D(0,6.05,-.95),D(0,5.95,4.9),.09,e,8));let A=xn([D(0,6.28,-.85),D(0,6.32,1.5),D(0,6.2,4.8)],.2,Ut("#2F6E95",{roughness:.95}),12,8);t.add(A),t.add(Yt(D(0,1.95,-5),D(0,15.6,-1.05),.05,Ut("#F3EFE2",{roughness:.9})));let P=Yt(D(-2.6,1.72,-5.05),D(2.6,1.72,-5.05),.085,e,10);t.add(P);for(let M of[-2.75,2.75])t.add(Yt(D(M,1.9,-.2),D(0,14.8,-1),.012,r,4));t.add(Yt(D(0,15.5,-1),D(0,17.1,-1),.012,r,4));{let M=(C,N,R,O,F,B,W,q=0)=>{let V=new pt(new ce(C,N,R),O);return V.position.set(F,B,W),V.rotation.y=q,t.add(V),V},S=(C,N,R,O,F,B,W,q=14)=>{let V=new pt(new ye(C,N,R,q),O);return V.position.set(F,B,W),t.add(V),V};M(3.5,1.28,.05,i,0,2.52,4.02);for(let C of[-1.78,0,1.78])M(.07,1.34,.09,e,C,2.52,4.04);M(3.62,.07,.09,e,0,3.16,4.04),M(5.1,.03,1,o,0,1.875,4.62),t.add(De(1.95,4.72,5.18,1.88,2.2,.16,f)),t.add(De(1.95,5.1,5.24,2.12,2.52,.05,f,0,.03));for(let C of[-1,1]){for(let N=0;N<3;N++)M(1.26,.014,.34,o,C*2.62,.45+N*.42,6.64-N*.36);M(1.24,.014,.9,o,C*2.62,.503,6.34),t.add(xn([D(C*3.28,.62,6.62),D(C*3.3,1.32,6.45),D(C*3.3,1.95,5.75),D(C*3.28,2.3,5.2)],.016,r,18,6)),t.add(xn([D(C*2.56,3.46,-.9),D(C*2.6,3.56,-.6),D(C*2.6,3.56,3.6),D(C*2.56,3.46,3.9)],.014,r,16,5)),t.add(xn([D(C*3.1,1.95,-4.9),D(C*2.9,1.955,-2.4),D(C*2.88,1.9,1.2),D(C*2.95,1.86,4.9)],.009,d,20,4));for(let N of[-3.4,1.6])M(.5,.03,.5,l,C*2.62,1.94-.18*(N+6.1)/12.2,N),M(.42,.036,.42,i,C*2.62,1.943-.18*(N+6.1)/12.2,N);for(let N of[.66,1.68])C<0&&c(N,4.27,1.12,.062)}for(let C of[-.35,.1])c(C,3.43,.62,.085);M(3.9,.012,1.62,o,0,3.426,1.78),M(4.02,.01,1.74,l,0,3.423,1.78),M(.34,.09,.22,a,.45,3.47,.62);{let C=new Vt,N=(R,O,F,B,W,q,V,rt={})=>{let _t=new pt(new ce(R,O,F),Ut(B,{roughness:.12,...rt}));_t.position.set(W,q,V),C.add(_t)};N(.66,.34,.05,"#1B262B",0,0,0,{roughness:.5}),N(.4,.28,.004,"#2F8FB0",-.11,0,.027),N(.13,.28,.004,"#E8DDB0",-.245,0,.0285),N(.07,.1,.004,"#E8DDB0",.02,.07,.0285),N(.012,.22,.004,"#D8402F",-.06,-.01,.03);for(let R of[-1,1])N(.13,.12,.004,"#16323C",.21,R*.075,.027);for(let R of[-1,1])N(.07,.012,.004,"#BFE9F2",.21,R*.075,.03);C.position.set(1.15,4.38,1.2),C.rotation.x=-.5,t.add(C)}S(.05,.05,.03,e,1.5,4.3,1.28);for(let[C,N,R,O]of[[3.725,-.55,.3,1.84],[3.865,2.75,3.85,2.04],[2.165,-2.7,-1.55,1.7]])for(let F=-2;F<=2;F++)M(.012,.012,R-N,u,F*O/2.6,C,(N+R)/2);M(.9,.012,.62,l,.95,1.936,-3.95);for(let C of[.75,1.15])M(.05,.02,.12,r,C,1.945,-3.7);for(let C of[8.6,12.4])t.add(Yt(D(-1.05,C+.1,-.7),D(0,C,-1),.03,Ut("#E3E8EA",{roughness:.35}),6),Yt(D(1.05,C+.1,-.7),D(0,C,-1),.03,Ut("#E3E8EA",{roughness:.35}),6));for(let C of[-.05,.05])t.add(Yt(D(C,3.5,-1.12),D(C,15,-1.12),.009,d,4));for(let C=0;C<5;C++)t.add(Yt(D(0,5.95+C%2*0,.2+C*1),D(0,6.5,.2+C*1),.012,d,4));for(let C of[.9,2,3.1])t.add(Yt(D(-2.14,5.31,C),D(2.14,5.31,C),.018,r,5))}return t.traverse(M=>{M.isMesh&&(M.castShadow=!0,M.receiveShadow=!0)}),t.userData.roller=D(0,1.98,-5.12),t}var cd=(s,t=12,e)=>{let n=[],i=[],r=[];return s.forEach(([a,o,c,l=0],h)=>{for(let f=0;f<=t;f++){let u=f/t*6.2832,d=Math.cos(u),g=Math.sin(u);if(n.push(a,l+d*o,g*c),r.push(...e(h/(s.length-1),d)),h&&f){let v=h*(t+1)+f;i.push(v,v-t-2,v-1,v,v-t-1,v-t-2)}}}),{P:n,I:i,C:r}},Zr=(s,t,...e)=>{let n=s.P.length/3;for(let i of e)s.P.push(...i),s.C.push(...t);for(let i=1;i<e.length-1;i++)s.I.push(n,n+i,n+i+1)},Oi=class{constructor(t,e=42,n=[0,-2,0],i=[3,.6,2],r=3){let a=An(r*97+5),o=cd([...Array(13)].map((c,l)=>{let h=l/12,f=h<.8?Math.pow(Math.sin(Math.PI*Math.pow(h/.8,.62)),.75)*.06+.004:.012;return[.19-h*.36,f*1.25,f*.46]}),8,(c,l)=>{let h=l*.5+.5;return[Q(.92,.24,h*h),Q(.95,.34,h*h),Q(.94,.38,h*h)]});Zr(o,[.3,.36,.38],[-.15,0,0],[-.255,.085,0],[-.222,0,0],[-.255,-.085,0]),Zr(o,[.3,.36,.38],[.075,.062,0],[.01,.094,0],[-.085,.062,0],[-.09,.04,0]),this.e=new Qe(Ae(o.P,o.I,o.C),t.solid(new pe({vertexColors:!0,roughness:.26,metalness:.4,side:ne}),{key:"sch",vb:"vec3 transformed=position;{float b=.19-position.x;transformed.z+=sin(uT*9.+instanceMatrix[3].x*3.+instanceMatrix[3].z*2.-b*13.)*b*b*.42;}",vh:`uniform float uT;
`}),e),this.e.frustumCulled=!1,this.e.castShadow=!0,t.scene.add(this.e),this.at=n,this.r=i,this.q=[...Array(e)].map(()=>[a()*2-1,a()*2-1,a()*2-1,.8+a()*.8]),this.M=new Ot,this.Q=new ue}set(t,e=this.at){let n=t*.23,[i,r,a]=e,o=this.r[0],c=this.r[2];this.q.forEach(([l,h,f,u],d)=>{let g=n+l*.35,v=i+Math.cos(g)*o*(1+f*.22),m=a+Math.sin(g)*c*(1+f*.22),p=Math.atan2(-Math.cos(g)*c,-Math.sin(g)*o);this.Q.setFromEuler(new Ge(0,p+Math.sin(t*2+d)*.12,0)),this.M.compose(D(v,r+h*this.r[1]+Math.sin(t*.8+d)*.05,m),this.Q,D(u,u,u)),this.e.setMatrixAt(d,this.M)}),this.e.instanceMatrix.needsUpdate=!0}},lr=class{constructor(t,e=5,n=[0,13,-14],i=11){this.c=n,this.r=i;let r=t.solid(Ut("#F4F6F5",{roughness:.8}),{key:"cloth"}),a=t.solid(new pe({vertexColors:!0,roughness:.8,side:ne}),{key:"plain"}),o=t.solid(Ut("#E8A32B",{roughness:.6}),{key:"cloth"});this.a=[...Array(e)].map((c,l)=>{let h=new Vt,f=new pt(new de(1,14,10),r);f.scale.set(.24,.075,.08);let u=new pt(new de(.058,12,10),r);u.position.set(.25,.035,0);let d=new pt(new de(1,8,6),o);d.scale.set(.045,.014,.014),d.position.set(.32,.025,0);let g=new pt(Ae([-.2,0,-.03,-.2,0,.03,-.36,.005,.07,-.36,.005,-.07],[0,2,1,0,3,2]),r);h.add(f,u,d,g);let v=[1,-1].map(m=>{let p=new Vt,y=[],x=[],_=[];return[[0,.11,-.1,0],[.22,.12,-.09,.05],[.4,.09,-.1,.06],[.58,.02,-.1,.03],[.7,-.07,-.1,0]].forEach(([b,w,E,A],P)=>{for(let M of[w,E]){y.push(M,A,b*m);let S=P>3?.1:P>2?.45:.78;_.push(S,S,S*1.03)}if(P){let M=P*2;x.push(M,M-2,M-1,M,M-1,M+1)}}),p.add(new pt(Ae(y,x,_),a)),p.position.y=.03,h.add(p),p});return h.traverse(m=>{m.castShadow=!0}),h.userData.W=v,t.scene.add(h),h})}set(t){this.a.forEach((e,n)=>{let i=t*(.26+n*.013)+n*1.9,r=this.r*(1+.35*Math.sin(n*2.1)),[a,o,c]=this.c;e.position.set(a+Math.cos(i)*r,o+n*1.1+Math.sin(t*.5+n)*.7,c+Math.sin(i)*r*.8),e.rotation.set(0,-i-Math.PI/2,0);let l=Y(.1,.6,Math.sin(t*.7+n*2)),h=.1+Math.sin(t*9+n)*.55*l;e.userData.W[0].rotation.x=-h,e.userData.W[1].rotation.x=h,e.rotation.x=.3})}},ms=class{constructor(t){let e=[[1.18,.012,.012,-.06],[1.14,.03,.032,-.058],[1.02,.038,.045,-.05],[.96,.055,.062,-.035],[.9,.115,.11,.01],[.8,.15,.145,.03],[.62,.19,.18,.03],[.38,.225,.205,.02],[.1,.235,.205,.01],[-.2,.205,.17,0],[-.5,.15,.115,-.01],[-.8,.095,.062,-.015],[-1.02,.055,.03,-.01],[-1.14,.026,.02,0]],n=cd(e,18,(a,o)=>{let c=Y(-.45,.25,o+(a<.12?-.2:0)),l=Y(-.05,.35,o)*(1-Y(.35,.75,o))*.12;return[Q(.8,.135,c)+l,Q(.83,.185,c)+l,Q(.86,.225,c)+l]}),i=[.115,.16,.2];Zr(n,i,[.12,.22,.012],[.02,.36,.006],[-.13,.5,0],[-.12,.36,0],[-.17,.2,0]);for(let a of[1,-1])Zr(n,i,[.58,-.1,a*.15],[.46,-.2,a*.34],[.26,-.27,a*.46],[.3,-.2,a*.32],[.36,-.13,a*.16]),Zr(n,i,[-1.02,0,0],[-1.16,0,a*.18],[-1.34,0,a*.34],[-1.26,0,a*.14],[-1.22,0,0]);this.u={uB:{value:0},uR:{value:0}};let r=Ae(n.P,n.I,n.C);this.e=new pt(r,t.solid(new pe({vertexColors:!0,roughness:.16,side:ne}),{key:"dol",env:1.2,u:this.u,vh:`uniform float uB,uR;
`,vb:"vec3 transformed=position;{float x=position.x;transformed.y-=uB*x*x*.42;transformed.y+=uR*step(x,0.)*x*x*.22;}"}));for(let a of[1,-1]){let o=new pt(new de(.018,10,8),t.solid(Ut("#06090b",{roughness:.05}),{key:"boat"}));o.position.set(.86,.02,a*.123),this.e.add(o)}this.e.castShadow=!0,this.e.frustumCulled=!1,t.scene.add(this.e)}swim(t,e,n,i=0){this.e.visible=!0,this.e.position.copy(t),this.e.rotation.set(0,e,i+Math.sin(n*5.2)*.05,"YXZ"),this.u.uB.value=.1*Math.sin(n*5.2+1),this.u.uR.value=Math.sin(n*5.2)*1.1}set(t,e,n,i=0){let a=((t+i)/2.6%1+1)%1,o=Math.floor((t+i)/2.6),c=(o+a)*7.2,l=.46,h=a<l?-.35+Math.sin(a/l*Math.PI)*1.75:-.35-Math.sin((a-l)/(1-l)*Math.PI)*.85,f=a<l?Math.cos(a/l*Math.PI)*1.75*Math.PI/l:-Math.cos((a-l)/(1-l)*Math.PI)*.85*Math.PI/(1-l),u=Math.atan2(f/2.6,7.2/2.6);return this.e.position.set(e.x+Math.cos(n)*c,h,e.z-Math.sin(n)*c),this.e.rotation.set(0,n,u*.92,"YXZ"),this.u.uB.value=a<l?.55*Math.sin(a/l*Math.PI):-.25*Math.sin((a-l)/(1-l)*Math.PI),this.u.uR.value=Math.sin(t*9+i*7)*(a<l?.25:.8),{k:a,air:l,p:this.e.position}}},Aa=class{constructor(t){this.S=t,this.d=[new ms(t),new ms(t),new ms(t)];let e=this.n=84;this.e=new Qe(new de(1,6,5),t.solid(Ut("#EAF7FA",{roughness:.12}),{key:"boat"}),e),this.e.frustumCulled=!1,t.scene.add(this.e);let n=An(61);this.q=[...Array(e)].map(()=>[n()*6.283,.5+n()*1.5,1.2+n()*2.3,.01+n()*.024]),this.M=new Ot,this.Q=new ue,this.off()}off(){for(let t of this.d)t.e.visible=!1;this.e.visible=!1,this.S.U.spn.value=0}set(t,e,n){this.e.visible=!0;let i=this.S.U.spl.value,r=[];this.d.forEach((o,c)=>{o.e.visible=!0;let l=c*.83,h=D(e.x+Math.sin(n)*(c-1)*1.7-Math.cos(n)*c*1.5,0,e.z+Math.cos(n)*(c-1)*1.7),{k:f,air:u}=o.set(t,h,n,l),d=2.6,g=Math.floor((t+l)/d),v=p=>D(h.x+Math.cos(n)*p*7.2,0,h.z-Math.sin(n)*p*7.2),m=f>u?[v(g+u),(f-u)*d,1]:[v(g-1+u),(f+1-u)*d,1];r.push(m,[v(g),f*d,.55])}),r.slice(0,6).forEach(([o,c,l],h)=>i[h].set(o.x,o.z,c,l)),this.S.U.spn.value=1;let a=this.n/6;for(let o=0;o<this.n;o++){let[c,l,h]=r[Math.floor(o/a)],[f,u,d,g]=this.q[o],v=d*l*h-4.9*l*l,m=v>-.05&&l<1.4?g*(.6+.6*h):0;this.M.compose(D(c.x+Math.cos(f)*(.12+u*l*.8),v,c.z+Math.sin(f)*(.12+u*l*.8)),this.Q,D(m,m*1.3,m)),this.e.setMatrixAt(o,this.M)}this.e.instanceMatrix.needsUpdate=!0}};var Bi=.215,Se=5,Ta=1.95,_i=(s,t)=>-Se+Math.sin(s*.31+1)*.1+Math.sin(t*.23+s*.12)*.12+Math.max(0,Math.hypot(s+4,t-10)-26)*.05,Il={col:"{vec4 r=texture2D(tR,vO.xz*2.6+vO.y*1.7);diffuseColor.rgb*=.70+.42*r.a+.18*r.b;}",rough:"{vec4 r=texture2D(tR,vO.zx*3.1+vO.y*2.3);roughnessFactor=clamp(roughnessFactor+(r.a-.5)*.42,.08,1.);}",nor:"{vec2 r=texture2D(tR,vO.xz*3.7+vO.y*2.9).xy*2.-1.;normal=normalize(normal+vec3(r*.10,0.));}",key:"steel"};function Dl(s){let t=new Vt,e=s.solid(Ut("#CFCBC0",{roughness:.42,metalness:.72}),Il),n=e,i=new Ui;i.moveTo(-.44,-.05),i.quadraticCurveTo(-.3,.4,.16,.42),i.quadraticCurveTo(.62,.42,.98,.23),i.lineTo(1.03,.08),i.quadraticCurveTo(.62,.25,.18,.25),i.quadraticCurveTo(-.12,.22,-.22,-.08),i.closePath();let r=new us(i,{depth:.045,bevelEnabled:!0,bevelThickness:.016,bevelSize:.016,bevelSegments:4,curveSegments:22});r.translate(0,0,-.022),r.rotateY(-Math.PI/2);let a=new pt(r,e);t.add(a);let o=[0,-.4,.72],c=[0,.02,-.5],l=[0,-.22,-.28];for(let u of[-1,1]){let d=[u*.4,.1,-.62],g=[u*.33,0,-.02],v=[u*.01,-.03,-.004],m=b=>[b[0]+v[0],b[1]+v[1],b[2]+v[2]],p=[],y=(...b)=>{for(let w of b)p.push(...w)},x=[[o,g,l],[l,g,d],[l,d,c]];for(let[b,w,E]of x)y(b,w,E),y(m(b),m(E),m(w));for(let[b,w]of[[o,g],[g,d],[d,c]])y(b,m(b),w),y(w,m(b),m(w));let _=new pt(Ae(p,null),s.solid(Ut("#CFCBC0",{roughness:.42,metalness:.72,side:ne,flatShading:!0}),{...Il,key:"plate"}));t.add(_),t.add(Yt(D(...o),D(...g),.02,e,10),Yt(D(...g),D(...d),.02,e,10),Yt(D(...d),D(...c),.018,e,10));for(let b of[g,d,o]){let w=new pt(new de(.021,10,8),e);w.position.set(...b),t.add(w)}for(let b=0;b<9;b++){let w=new pt(new de(.017,6,5),e);w.position.set(u*.035,Q(0,-.13,b/8),Q(-.44,-.2,b/8)),t.add(w)}}t.add(Yt(D(...o),D(...l),.03,e,6),Yt(D(...l),D(...c),.03,e,6));let h=new pt(new rn(.085,.021,12,28),e);h.position.set(0,.155,1.03),h.rotation.y=Math.PI/2,t.add(h);let f=Yt(D(-.075,.155,.965),D(.075,.155,.965),.021,e,10);t.add(f);for(let u of[-1,1]){let d=new pt(new ye(.034,.034,.022,6),e);d.rotation.z=Math.PI/2,d.position.set(u*.078,.155,.965),t.add(d)}return t.scale.setScalar(1.12),t.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),t.userData.eye=D(0,.155,1.08),t}function xx(s){let t=s.attributes.position,e=new Map,n=[],i=[];for(let r=0;r<t.count;r++){let a=[t.getX(r),t.getY(r),t.getZ(r)],o=a.map(l=>l.toFixed(4)).join(),c=e.get(o);c==null&&(c=n.length/3,n.push(...a),e.set(o,c)),i.push(c)}return Ae(n,i)}function Ul(s,t={value:0}){return s.solid(Ut("#D9C391",{roughness:1}),{u:{gr:t},fh:`uniform float gr;
`,key:"sand",env:.9,col:`vec2 q=vW.xz;float dd=length(vViewPosition);vec4 s1=texture2D(tS,q*.36),s2=texture2D(tS,mat2(.8,.6,-.6,.8)*q*1.45+.31),s3=texture2D(tR,q*.055);float nf=1./(1.+dd*.16);
{float h=s1.b;diffuseColor.rgb*=mix(.93,.60+.62*h,.35+.65*nf);diffuseColor.rgb*=mix(1.,.52+.96*s2.a,nf*1.0);diffuseColor.rgb*=.80+.42*s3.a;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.80,.86,.92),smoothstep(.55,.25,h)*.5);
float d=length((q-vec2(0.,2.4))*vec2(1.,.62));float gm=gr*smoothstep(4.8,3.0,d+(s3.b-.5)*2.6);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.060,.028),gm*.86);}`,nor:"{vec3 w=inverseTransformDirection(normal,viewMatrix);w.xz+=(s1.xy*2.-1.)*(.35+.75*nf)*.95+(mat2(.8,-.6,.6,.8)*(s2.xy*2.-1.))*.55*nf;normal=normalize((viewMatrix*vec4(normalize(w),0.)).xyz);}"})}function Nl(s,t){let e=[];for(let r=0;r<28;r++){let a=r/28*6.2832,o=Math.cos(a),c=Math.sin(a);e.push(D(o*.06,c*.06+Math.sign(c)*.048*Math.min(1,Math.abs(c)*4),0))}let n=new Ni(new mi(e,!0),t===2?11:t?16:28,.0195,t===2?5:t?6:9,!0),i=s.solid(Ut("#fff",{roughness:.38,metalness:.75}),Il);return{g:n,m:i}}function $r(s,t){let e=0;for(;e<s.length-1&&t>s[e+1][0];)e++;let n=s[e],i=s[Math.min(s.length-1,e+1)],r=e===s.length-1?1:ie((t-n[0])/(i[0]-n[0]));return(o,c)=>{let l=s[Math.max(0,e-1)][o][c],h=n[o][c],f=i[o][c],u=s[Math.min(s.length-1,e+2)][o][c],d=s[Math.max(0,e-1)][0],g=n[0],v=i[0],m=s[Math.min(s.length-1,e+2)][0],p=v-g||1,y=v>d?(f-l)/(v-d)*p:0,x=m>g?(u-h)/(m-g)*p:0,_=r,b=_*_,w=b*_;return e===s.length-1?h:(2*w-3*b+1)*h+(w-2*b+_)*y+(-2*w+3*b)*f+(w-b)*x}}function Fl(s,t,e){if(s>=t+e-.001)return y=>{let x=s-e;return y<x?[t*Math.min(1,y/Math.max(.01,x)),0]:[t,y-x]};let n=Math.hypot(t,e);if(s<=n*1.0015)return y=>[t*y/s,e*y/s];let i=y=>{let x=y*Math.acosh(1+e/y),_=Math.sqrt(e*e+2*y*e);return t-x+_-s},r=.001,a=1e5;for(let y=0;y<70;y++){let x=Math.sqrt(r*a);i(x)>0?r=x:a=x}let o=r,c=o*Math.acosh(1+e/o),l=t-c;if(l>=0)return y=>{if(y<=l)return[y,0];let x=y-l;return[l+o*Math.asinh(x/o),Math.sqrt(o*o+x*x)-o]};let h=Math.sqrt(s*s-e*e),f=1e-4,u=60,d=y=>Math.sinh(y)/y;for(let y=0;y<60;y++){let x=(f+u)/2;d(x)<h/t?f=x:u=x}let g=t/(2*f),v=t/2-g*Math.atanh(e/s),m=g*Math.cosh(-v/g),p=g*Math.sinh(-v/g);return y=>{let x=v+g*Math.asinh((y+p)/g);return[x,g*Math.cosh((x-v)/g)-m]}}var ld={long:{L:24,n:"שרשרת ארוכה"},short:{L:10,n:"שרשרת קצרה"},grass:{L:24,n:"על עשב"}},Ue=1.5,Re=4.1,gs=5.3,Te=9.6,zn=12.6,zi=17,vx=zi,_x=[.6,3,4.9,8.4,11.2,16.6],yx={hit:Re,in:Ue+.62,go:Ue+1,pull:Te,lay:[gs,Te]},Ll={long:[[0,"״עוגן למטה!״"],[Ue+.4,"יורדים איתו אל החול."],[Re,"העוגן נוגע בקרקעית ונשכב על הצד."],[gs,"הסירה נוסעת לאט אחורה, והשרשרת נפרסת על החול."],[Te,"הסירה מושכת, והחוד ננעץ."],[zn+.6,"העוגן מחזיק. השרשרת שוכבת על הקרקעית ומושכת אותו הצידה, לא למעלה.","ok"]],short:[[0,"״עוגן למטה!״"],[Ue+.4,"יורדים איתו אל החול."],[Re,"העוגן נוגע בקרקעית ונשכב על הצד."],[gs,"הסירה נוסעת אחורה, אבל יצאה רק מעט שרשרת."],[Te,"כל השרשרת התרוממה מהקרקעית, והיא מושכת את העוגן למעלה."],[zn+.6,"העוגן נגרר, והסירה זזה איתו. צריך לשחרר עוד שרשרת.","no"]],grass:[[0,"״עוגן למטה!״"],[Ue+.4,"יורדים איתו. הכתם הכהה הוא עשב."],[Re,"העוגן נוחת על העשב."],[gs,"השרשרת ארוכה ונפרסת יפה."],[Te,"הסירה מושכת, אבל החוד לא מגיע אל החול."],[zn+.6,"העוגן מחליק על העשב. מרימים אותו ומחפשים כתם בהיר של חול.","no"]]},xs=class{constructor(t,e={}){let n=this.S=new cr(t,e),i=An(7);this.kind=e.kind||"long",this.ev=e.ev||0,this.yaw=this.pit=0,this.gr={value:0},this.zoom=1,n.cam.fov=e.fov||50;{let h=new hn(130,130,110,110);h.rotateX(-Math.PI/2);let f=h.attributes.position;for(let g=0;g<f.count;g++){let v=f.getX(g),m=f.getZ(g);v=Math.sign(v)*Math.pow(Math.abs(v)/65,1.7)*65,m=Math.sign(m)*Math.pow(Math.abs(m)/65,1.7)*65+8,f.setXYZ(g,v,_i(v,m),m)}h.computeVertexNormals();let u=Ul(n,this.gr),d=this.sand=new pt(h,u);d.receiveShadow=!0,n.scene.add(d)}{let l=this.furN=90,h=[-.8,-.62,-.44,-.27,-.12,0,.12,.27,.44,.62,.8],f=[-.03,.06,.13,.07,.018,.012,.018,.07,.13,.06,-.03],u=[1,1.02,1.02,.84,.62,.54,.62,.84,1.02,1.02,1],d=h.length,g=[],v=[],m=[];for(let y=0;y<=l;y++)for(let x=0;x<d;x++){let _=y/l*7,b=Math.min(1,y/5),w=h[x]*(1+.1*Math.sin(_*2.3+x*.4));g.push(w,f[x]*(f[x]>0?b*(1+.3*Math.sin(_*3.1+(x<5?0:2)))-(1-b)*.03:1)+_i(w,_-.2)-_i(0,0)+.012,_);let E=Q(1,u[x],b);if(m.push(E,E,E),y&&x){let A=y*d+x;v.push(A,A-d-1,A-1,A,A-d,A-d-1)}}let p=this.sand.material.clone();p.onBeforeCompile=this.sand.material.onBeforeCompile,p.customProgramCacheKey=()=>"hdfur",p.vertexColors=!0,p.side=ne,this.fur=new pt(Ae(g,v,m),p),this.fur.receiveShadow=!0,this.fur.frustumCulled=!1,n.scene.add(this.fur);{let y=[],x=[];for(let w=0;w<=12;w++)for(let E=0;E<=30;E++){let A=E/30*6.2832,P=w/12*1.25,M=Math.cos(A)*P,S=Math.sin(A)*P,C=1+.16*Math.sin(M*7+1)+.14*Math.cos(S*8);if(y.push(M,.27*Math.exp(-Math.pow(P/.56,2))*C-.035*Y(.8,1.25,P),S*.85),E&&w){let N=w*31+E;x.push(N,N-30-2,N-30-1,N,N-1,N-30-2)}}this.heap=new pt(Ae(y,x),this.sand.material),this.heap.receiveShadow=!0,n.scene.add(this.heap)}}let r=n.solid(Ut("#6E6A5C",{roughness:.95}),{key:"rock",col:"vec3 aw=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));vec4 r1=texture2D(tR,vW.xz*.42)*aw.y+texture2D(tR,vW.xy*.42)*aw.z+texture2D(tR,vW.zy*.42)*aw.x,r2=texture2D(tR,vW.xz*1.7)*aw.y+texture2D(tR,vW.xy*1.7)*aw.z+texture2D(tR,vW.zy*1.7)*aw.x;{diffuseColor.rgb*=.42+.95*r1.b*(.6+.8*r2.b);float mo=smoothstep(.35,.85,inverseTransformDirection(normalize(vNormal),viewMatrix).y+r1.a*.7-.35);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.115,.035)*(.6+.9*r2.a),mo*.75);}",nor:"{vec3 w=inverseTransformDirection(normal,viewMatrix);w+=vec3(r1.x*2.-1.,0.,r1.y*2.-1.)*.9+vec3(r2.x*2.-1.,0.,r2.y*2.-1.)*.55;normal=normalize((viewMatrix*vec4(normalize(w),0.)).xyz);}"});for(let[l,h,f]of[[-6.4,-3,1.3],[-7.5,-1.4,.7],[-5.6,-1.7,.35],[7.8,9,1.7],[9.2,7.6,.8],[-9,14,2.1],[-7.2,16.2,.7],[-5.4,20,1],[6.2,-7,.9],[5.2,24,1.4],[4.6,5.2,.22],[-3.6,7.4,.26]]){let u=new Fn(f,f>.6?7:4),d=u.attributes.position,g=(m,p,y)=>Math.sin(m*1.9+f*3)*Math.cos(p*2.3-f)*Math.sin(y*1.7+f*5);for(let m=0;m<d.count;m++){let p=d.getX(m)/f,y=d.getY(m)/f,x=d.getZ(m)/f,_=.86+.24*g(p,y,x)+.13*g(p*2.3+1,y*2.1,x*2.4)+.06*g(p*5,y*5.3+2,x*4.7);d.setXYZ(m,p*_*f*1.12,y*_*f*.66,x*_*f)}let v=new pt(xx(u),r);v.position.set(l,_i(l,h)+f*.1,h),v.castShadow=v.receiveShadow=!0,n.scene.add(v)}let a=(l,h,f,u,d)=>{let g=new hn(.052,1,2,7);g.translate(0,.5,0);let v=g.attributes.position;for(let E=0;E<v.count;E++){let A=v.getY(E),P=v.getX(E)*(1-Math.pow(A,3)*.82);v.setXYZ(E,P,A,Math.abs(P)*.35+A*A*.16)}g.computeVertexNormals();let m=n.solid(Ut("#fff",{roughness:.62,side:ne}),{key:"blade",env:.8,u:{uTv:this.sway,aP:this.aP},vh:`uniform vec4 aP;uniform float uTv;
`,vb:"vec3 transformed=position;{vec3 o=instanceMatrix[3].xyz;float k=position.y*position.y;vec3 sw=vec3(sin(uTv+o.x*.9+o.z*.7)*.22+sin(uTv*2.1+o.z*2.+position.y*2.)*.05+.10,0.,cos(uTv*.8+o.z*1.1)*.16)*k;vec2 d=o.xz-aP.xz;d.y*=.8;float l=length(d);float pr=smoothstep(1.05,.25,l)*aP.w;transformed.y*=1.-pr*.72;sw.xz+=normalize(d+.001)*pr*.55*k;transformed+=sw;}",col:"diffuseColor.rgb*=mix(.30,1.25,smoothstep(0.,.9,vO.y))*(.8+.4*texture2D(tR,vec2(vO.x*9.,vO.y*1.3+vW.x)).a);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.27,.13),smoothstep(.72,1.,vO.y)*.35);",nor:"normal=normalize(normal+(viewMatrix*vec4(0.,.55,0.,0.)).xyz);",more:E=>{E.fragmentShader=E.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*vec3(.10,.24,.18)*(.3+vO.y)*uWet;`)}}),p=new Qe(g,m,l),y=new Ot,x=new ue,_=new kt,b=new kt(u),w=new kt(d);for(let E=0;E<l;E++){let[A,P]=h(E),M=f*(.6+i()*.7);x.setFromEuler(new Ge((i()-.5)*.3,i()*6.28,(i()-.5)*.3)),y.compose(D(A,_i(A,P)-.03,P),x,D(.8+i()*.6,M,1)),p.setMatrixAt(E,y),p.setColorAt(E,_.copy(b).lerp(w,i()))}return p.frustumCulled=!1,p.receiveShadow=!0,n.scene.add(p),p};this.sway={value:0},this.aP={value:new class{constructor(){this.x=0,this.y=0,this.z=0,this.w=0}set(l,h,f,u){return this.x=l,this.y=h,this.z=f,this.w=u,this}}},this.aP.value.isVector4=!0;let o=[[-5,6,1.5],[6.6,2.8,1.3],[8.4,15,2.6],[-7.8,-6,2],[-4.4,15,1.2]];a(e.low?260:620,l=>{let[h,f,u]=o[l%o.length],d=i()*6.28,g=Math.sqrt(i())*u;return[h+Math.cos(d)*g,f+Math.sin(d)*g]},.75,"#33501F","#76833A"),this.meadow=a(e.low?1100:2600,()=>{for(;;){let l=(i()*2-1)*4.1,h=2.4+(i()*2-1)*6.6;if(Math.hypot(l,(h-2.4)*.62)<4.1)return[l,h]}},.62,"#24421B","#67783A");{let l=[],h=[],f=[],g=x=>x<.8?Math.pow(Math.sin(Math.PI*Math.pow(x/.8,.62)),.75)*.06+.004:Q(.012,.004,(x-.8)/.2);for(let x=0;x<=16;x++){let _=x/16,b=.19-_*.36,w=g(_)*(_>.8?1:1.25),E=g(_)*(_>.8?.25:.46);for(let A=0;A<=10;A++){let P=A/10*6.2832,M=Math.cos(P),S=Math.sin(P);l.push(b,M*w*(M<0?1.05:1),S*E);let C=M*.5+.5,N=Math.sin(_*34)>.55&&_>.2&&_<.74?.62:1;if(h.push(Q(.95,.34,C*C)*N,Q(.97,.42,C*C)*N,Q(.95,.46,C*C)*N),x&&A){let R=x*11+A;f.push(R,R-10-2,R-1,R,R-10-1,R-10-2)}}}let v=(...x)=>{let _=l.length/3;for(let[b,w]of x)l.push(b,w,0),h.push(.3,.36,.38);for(let b=1;b<x.length-1;b++)f.push(_,_+b,_+b+1)};v([-.15,0],[-.255,.085],[-.222,0]),v([-.15,0],[-.222,0],[-.255,-.085]),v([.075,.062],[.01,.094],[-.085,.062],[-.09,.04],[.04,.05]),v([-.02,-.062],[-.075,-.085],[-.1,-.035]);let m=Ae(l,f,h);this.fishN=e.low?16:34;let p=n.solid(Ut("#fff",{roughness:.26,metalness:.45,side:ne,vertexColors:!0}),{key:"fish",u:{uTv:this.sway},vh:`uniform float uTv;
`,vb:"vec3 transformed=position;{float b=.19-position.x;transformed.z+=sin(uTv*8.+instanceMatrix[3].x*3.+instanceMatrix[3].z*2.-b*13.)*b*b*.42;}"});this.fish=new Qe(m,p,this.fishN);let y=new kt;for(let x=0;x<this.fishN;x++)this.fish.setColorAt(x,y.set(x%5?"#C9D6DA":"#D9B25A"));this.fish.frustumCulled=!1,n.scene.add(this.fish),this.fq=[...Array(this.fishN)].map(()=>[i()*2-1,i()*2-1,i()*2-1,.7+i()*.7])}let c=(l,h,f,u)=>{let d=new ge,g=new Float32Array(l*3);d.setAttribute("position",new Kt(g,3)),d.setAttribute("a",new Kt(new Float32Array(l*2),2));let v=new qe({transparent:!0,depthWrite:!1,blending:gl,blendSrc:Dr,blendDst:Ur,blendSrcAlpha:xl,blendDstAlpha:vl,uniforms:{c:{value:new kt(h)},s:{value:f},px:{value:600},tR:n.shared.tR},vertexShader:"attribute vec2 a;uniform float s,px;varying float o,r0;void main(){vec4 p=modelViewMatrix*vec4(position,1.);o=a.x*smoothstep(.15,.6,-p.z);r0=position.x*7.+position.z*5.+a.y;gl_PointSize=s*a.y*px/max(.3,-p.z);gl_Position=projectionMatrix*p;}",fragmentShader:`uniform vec3 c;uniform sampler2D tR;varying float o,r0;void main(){vec2 u=gl_PointCoord*2.-1.;float r=dot(u,u);if(r>1.)discard;${u==="b"?"float e=smoothstep(.45,.96,r)*smoothstep(1.,.96,r)*1.0+smoothstep(.10,.0,length(u+vec2(.36,.38))-.05)*1.4+.10;vec3 q=c;":u==="m"?"float e=pow(1.-r,2.);vec3 q=c;":"float n=texture2D(tR,gl_PointCoord*.42+fract(r0)).b;float e=pow(1.-r,1.4)*smoothstep(.12,.75,n+.30*(1.-r));vec3 q=c*(.62+.55*n-.25*u.y);"}gl_FragColor=vec4(q,e*o);}`}),m=new da(d,v);return m.frustumCulled=!1,m.renderOrder=7,n.scene.add(m),m.userData.q=[...Array(l)].map(()=>[i(),i(),i(),i()]),m};this.dust=c(e.low?80:190,"#9C8F68",1.15,"s"),this.bub=c(e.low?40:90,"#D8F6F4",.085,"b"),this.snow=c(e.low?90:220,"#BFE6DF",.016,"m"),this.a=Dl(n),n.scene.add(this.a);{let{g:l,m:h}=Nl(n,e.low);this.maxL=Math.ceil(24.5/Bi),this.ch=new Qe(l,h,this.maxL);let f=new kt;for(let u=0;u<this.maxL;u++){let d=u*Bi;this.ch.setColorAt(u,f.set(Math.abs(d-10)<.55||Math.abs(d-20)<.55?"#E0560E":"#BDC1C0"))}this.ch.castShadow=!0,this.ch.receiveShadow=!0,this.ch.frustumCulled=!1,n.scene.add(this.ch)}this.b=Ea();{let l=new Map;this.b.traverse(h=>{h.isMesh&&(l.has(h.material)||l.set(h.material,n.solid(h.material,{key:"boat",col:"diffuseColor.rgb*=.96+.06*texture2D(tR,vO.xz*.3+vO.y*.3).a;",ca:.6})))})}n.scene.add(this.b),n.mirror=l=>{this.sand.visible=this.fish.visible=!l;for(let h of this.under)h.visible=!l;l||(this.meadow.visible=this.kind==="grass")},e.low||(this.dol=[0,1].map(()=>new ms(n))),this.under=n.scene.children.filter(l=>l!==this.b&&l!==this.a&&l!==this.ch&&l!==n.sky&&!l.isLight&&l!==n.sun.target),this.set(this.kind)}set(t){this.kind=t;{let e=this.ev||0;this.S.hour(e,e>.5?[.62,.42,-.62]:[.46,.8,-.38])}this.meadow.visible=t==="grass",this.gr.value=t==="grass"?1:0,this.L=ld[t].L}size(t,e,n=1){this.S.size(t,e,n);let i=e*(this.dpr=arguments[2]||1)/(2*Math.tan(this.S.cam.fov*Math.PI/360));for(let r of[this.dust,this.bub,this.snow])r.material.uniforms.px.value=i}say(t){let e=Ll[this.kind][0];for(let n of Ll[this.kind])t>=n[0]&&(e=n);return e}pose(t){let e=this.kind,n=Ta+Se,i=this.L,r=Math.sin(this.S.time.value*1.1)*.05,a=ie((t-Ue)/(Re-Ue)),o=Ta-.55,c=_i(0,0)+.44,l=t<Ue?o+Math.max(0,0):a<1?Q(o,c,a<.12?a*a/.12*.9:Q(.108,1,(a-.12)/.88)):c,h=Math.sqrt(i*i-Math.pow(n-(e==="long"?.3:.62),2)),f=i-n,u=Y(gs,Te,t),d=Y(Te-.3,zn-.4,t),g=f*u;g=Q(g,h*(e==="short"?.9985:.992)+1.1*(e==="long"?0:1),d);let v=0,m=0,p=1.15,y=0,x=0,_=Y(Te-.6,Te+.7,t);if(e==="long")v=.85*d,m=Y(Te+.3,zn,t),p=Q(1.15,0,_),y=.3*m;else{let b=ie((t-Te)/(zi-Te));v=(e==="short"?5.4:4.6)*b*b*(3-2*b)*1+(t>zi?(t-zi)*.22*Math.exp(-(t-zi)*.25):0),p=Q(1.15,.38+.22*Math.sin(v*3.1),_),x=_*(e==="short"?-.02+.09*Math.abs(Math.sin(v*2.7)):.1+.05*Math.sin(v*4)),y=e==="short"?-.3*_:-.05*_}return{T:t,f:a,y:l,X:g+v,dz:v,dig:m,roll:p*Y(Re-.25,Re+.5,t),pitch:y,lift:x,bob:r,L:t<Re?Math.max(0,Ta-l):Math.min(i,n+g+(t<Te?0:9)),tight:d,drag:e!=="long"?ie((t-Te)/1)*(t>zi?Math.exp(-(t-zi)*.4):1):m>0&&m<1?.6:0}}at(t,e=t){let n=this.S,i=this.p=(n.time.value=e,this.sway.value=e*1.1,this.pose(t)),r=this.a,a=this.kind,o=t<Re?Y(Ue+.5,Re,t):1;r.position.set(0,i.y-i.dig*.4+i.lift+(t>Re?-.17*Y(Re,Re+.35,t)+.17*Y(Te-.6,Te+.7,t):0),i.dz);let c=t<Re?Q(0,-1.25,Y(Ue-.1,Ue+.5,t)):Q(-1.25,0,Y(Re-.05,Re+.6,t));r.rotation.set(c+i.pitch,Math.sin(t*1.3)*.25*(t>Ue&&t<Re?1:0),i.roll,"YXZ"),r.updateMatrixWorld(),this.aP.value.set(r.position.x,0,i.dz,Y(-Se+1.6,-Se+.5,r.position.y));let l=this.a.userData.eye.clone().applyMatrix4(r.matrixWorld),h=D(0,Ta+i.bob,i.X);this.b.position.set(0,i.bob-.03,i.X+5.12),this.b.rotation.set(Math.sin(e*1.1+.6)*.006-i.tight*.006,0,Math.sin(e*.83)*.01);{let d=new Ot,g=new ue,v=D(0,1,0),m=D(0,0,0),p;if(i.Lr=h.distanceTo(l),t<Re)p=_=>{let b=_/Math.max(.01,h.distanceTo(l));return D(Q(l.x,h.x,b),Q(l.y,h.y,b),Q(l.z,h.z,b))};else{let _=Q(Math.min(l.y,-Se+.6),l.y,a==="short"?i.tight:0),b=h.y-_,w=Math.max(.02,h.z-l.z),E=Fl(i.Lr=Q(b+w,Math.max(i.L,Math.hypot(b,w)),Y(Te-.3,Te+.4,t)),w,b);p=A=>{let[P,M]=E(A),S=l.z+P,C=Math.sin(A*.62)*.55*(1-i.tight)*Y(0,3,A)*ie(1-M/1.5),N=_i(C,S)+.035,R=Y(1.6,0,A),O=a==="short"?1-i.tight:1,F=Y(1.2,0,M)*O;return D(C+l.x*R,Math.max(N,Q(M<.02&&O>.5?N:N*F+(_+M)*(1-F),l.y,R)),S)}}let y=[],x=Math.min(this.maxL,Math.max(0,Math.floor(i.Lr/Bi)));for(let _=0;_<=x;_++)y.push(p(_*Bi));for(let _=0;_<this.maxL;_++){if(_<x){let b=y[_],w=y[_+1];m.copy(w).sub(b).normalize(),g.setFromUnitVectors(v,m),g.multiply(new ue().setFromAxisAngle(v,_%2*1.5708)),d.compose(b.clone().add(w).multiplyScalar(.5),g,D(1,1,1))}else d.makeScale(0,0,0);this.ch.setMatrixAt(_,d)}this.ch.instanceMatrix.needsUpdate=!0}let f=a==="grass"?0:i.dz,u=_i(0,0);this.fur.visible=f>.1,this.fur.position.set(0,u+.005,-.2),this.fur.geometry.setDrawRange(0,Math.floor(ie((f+.35)/7)*this.furN)*60),this.heap.visible=i.dig>.05,this.heap.position.set(0,u-.06,i.dz+.32),this.heap.scale.set(1,Math.max(.01,i.dig*1.15),1);{let d=this.dust,g=d.geometry.attributes.position,v=d.geometry.attributes.a,m=g.count;for(let p=0;p<m;p++){let[y,x,_,b]=d.userData.q[p],w,E,A=0,P=1;if(p<m*.4)w=Re+.02+y*.12,E=0;else{if(w=Te+.2+p*.37%1*2.2,a!=="long"||t<zn)for(;w+2.2<t;)w+=2.2;E=this.pose(w).dz+.2,(w>t||(a==="long"?w>zn-.3:w>zi+1.5))&&(w=1e9)}let M=t-w;if(M>0&&M<2.4){let S=x*6.283,C=(.25+_*.95)*(1-Math.exp(-M*2.2));g.setXYZ(p,Math.cos(S)*C,u+.08+b*.55*(1-Math.exp(-M*1.7)),E+Math.sin(S)*C*.8+M*.05),A=(a==="grass"?.22:.5)*Math.min(1,M*7)*Math.pow(1-M/2.4,1.6),P=.35+M*.42}v.setXY(p,A,P)}g.needsUpdate=v.needsUpdate=!0}{let d=this.bub,g=d.geometry.attributes.position,v=d.geometry.attributes.a,m=g.count;for(let p=0;p<m;p++){let[y,x,_,b]=d.userData.q[p],w=Ue+.42+y*y*1.5,E=t-w,A=0;if(E>0){let P=this.pose(w).y+E*(.8+_*.9);if(P<-.05){A=.8*Math.min(1,E*6);let M=.12+.1*E;g.setXYZ(p,Math.sin(x*20+E*4)*M,P,Math.cos(b*20+E*3)*M)}}v.setXY(p,A,.5+b*1.1)}g.needsUpdate=v.needsUpdate=!0}{let d=this.snow,g=d.geometry.attributes.position,v=d.geometry.attributes.a,m=n.cam.position,p=7;for(let y=0;y<g.count;y++){let[x,_,b,w]=d.userData.q[y],E=(S,C)=>C+((S-C)%p+p*1.5)%p-p/2,A=E(x*p+e*.05+Math.sin(e*.3+w*6)*.1,m.x),P=E(_*p-e*.03,m.y),M=E(b*p+Math.cos(e*.2+w*9)*.12,m.z);g.setXYZ(y,A,P,M),v.setXY(y,P<-.15&&P>-Se?.1+.3*w:0,.5+w*1.4)}g.needsUpdate=v.needsUpdate=!0}{let d=new Ot,g=new ue;this.fq.forEach(([v,m,p,y],x)=>{let _=x%2,b=e*(.32+.05*_)+(_?2.4:0),w=[Math.cos(b)*(_?6:4.6),-Se+1.9+_*.8,7.5+Math.sin(b)*(_?7:5)],E=Math.atan2(Math.cos(b)*(_?7:5),-Math.sin(b)*(_?6:4.6)),A=Math.sin(e*7+x*1.7)*.16;g.setFromEuler(new Ge(0,-E+A*.4,0)),d.compose(D(w[0]+v*1,w[1]+m*.5+Math.sin(e+x)*.06,w[2]+p*1.1),g,D(y,y,y)),this.fish.setMatrixAt(x,d)}),this.fish.instanceMatrix.needsUpdate=!0}if(this.dol){let d=(e+13.5)%26/11,g=Math.floor((e+13.5)/26)%2?-1:1;this.dol.forEach((v,m)=>{let p=d-m*.1;if(p<0||p>1.1){v.e.visible=!1;return}let y=g*Q(17,-17,p),x=w=>D(w,-2-1.1*Math.sin((w*g+17)/34*Math.PI)+m*.5,9.5+m*1.5+Math.cos(w*.12)*1.2),_=x(y),b=x(y-g*.4);v.swim(_,Math.atan2(-(b.z-_.z),b.x-_.x),e+m*.7,Math.atan2(b.y-_.y,.4))})}this.look(t,i,l);{let d=n.cam.position.y<0,g=Y(zn+.4,zn+2.6,t);d?n.light(D(0,Q(-Se+.4,-Se*.5,g),Q(ie(this.eyeAt.z,-2,24),7,g)),Q(4.6,15,g)):n.light(D(0,.5,i.X+3),9)}n.draw()}look(t,e,n){let i=[[0,[5.6,2.9,-5.4],[0,1.3,.6]],[Ue,[4.4,1.35,-4.2],[0,.9,.2]],[Ue+.62,[3.5,.28,-3.3],[0,-.2,0]],[Ue+.95,[3.3,-.55,-3],[0,-1.2,0]],[Re-.1,[2.6,-Se+1.65,-2.3],[0,-Se+.6,.15]],[gs+.1,[3,-Se+1.7,-2.2],[0,-Se+.5,.4]],[gs+1.9,[5.4,-Se+2.6,-1.2],[0,-Se+.7,3.4]],[Te-.5,[4.4,-Se+1.8,-.9],[0,-Se+.6,1.1]],[Te+.5,[3.9,-Se+1.5,-.9],[0,-Se+.45,.25]],[zn+.2,[3.7,-Se+1.4,-1.3],[0,-Se+.4,.35]],[zn+3,[2.2,-Se+2.3,-5.2],[-.75,-Se+1.6,5]]],r=$r(i,t),a=D(r(1,0),r(1,1),r(1,2)),o=D(r(2,0),r(2,1),r(2,2)),c=t>Te?e.dz*.92:0;a.z+=c,o.z+=c,t<Re&&(o.y=Q(o.y,n.y-.3,Y(Ue+.2,Ue+.9,t)*.6)),this.eyeAt=o;let l=a.sub(o),h=l.length()*this.zoom*(this.far||1),f=Math.atan2(l.x,l.z)+this.yaw,u=ie(Math.asin(l.y/l.length())+this.pit,-.5,1.35),d=D(o.x+Math.sin(f)*Math.cos(u)*h,o.y+Math.sin(u)*h,o.z+Math.cos(f)*Math.cos(u)*h),g=this.S.cam;t>Ue+.8?d.y=ie(d.y,_i(d.x,d.z)+.35,-.35):(this.yaw||this.pit)&&(d.y=Math.max(.5,d.y)),g.position.copy(d),g.lookAt(o)}end(){this.S.end()}};xs.prototype.marks=function(){return Ll[this.kind]};Object.assign(xs,{KIND:ld,END:vx,STOPS:_x,AT:yx,first:"long",title:"צוללים עם העוגן",wait:"יורדים למים"});var Mx=["#CF9A74","#BD8159","#DDAA86","#9E6A47"],bx=["#2B1D14","#4A2F1C","#17130F","#6B4F33"],Ne=(s,t=18,e=4)=>{t=Math.max(8,Math.round(t*.68)),e=Math.min(e,3);let n=[];for(let o=0;o<s.length-1;o++){let c=[s[Math.max(0,o-1)],s[o],s[o+1],s[Math.min(s.length-1,o+2)]];for(let l=0;l<e;l++){let h=l/e,f=u=>{let[d,g,v,m]=c.map(p=>p[u]||0);return .5*(2*g+(v-d)*h+(2*d-5*g+4*v-m)*h*h+(3*g-d-3*v+m)*h*h*h)};n.push([f(0),Math.max(.002,f(1)),Math.max(.002,f(2)),f(3)])}}n.push([...s.at(-1),0].slice(0,4));let i=[],r=[];if(n.forEach((o,c)=>{for(let l=0;l<=t;l++){let h=l/t*6.2832;if(i.push(Math.cos(h)*o[1],o[0],Math.sin(h)*o[2]-(o[3]||0)),c&&l){let f=c*(t+1)+l;r.push(f,f-1,f-t-2,f,f-t-2,f-t-1)}}}),n.at(-1)[0]>n[0][0])for(let o=0;o<r.length;o+=3)[r[o+1],r[o+2]]=[r[o+2],r[o+1]];return Ae(i,r)},wx=s=>s.wear||(s.wear=s.solid(new pe({vertexColors:!0,roughness:.9,side:ne}),{key:"wear",bones:1,env:.92,vh:`attribute vec2 aM;varying vec2 vM;
`,vb:"vec3 transformed=position;vM=aM;",fh:`varying vec2 vM;
`,col:"{float n=texture2D(tR,vO.xy*mix(3.,2.3,vM.x)+vO.z).a;diffuseColor.rgb*=mix(.93+.12*n,.84+.26*n,vM.x);}",rough:"roughnessFactor=mix(.58,.92,vM.x);",nor:"if(vM.x>.5){vec2 a=texture2D(tR,vec2(vO.x*1.5+vO.z*1.2,vO.y*.62)).xy*2.-1.,b=texture2D(tR,vec2(vO.x+vO.z,vO.y*2.)*.55+.4).xy*2.-1.;normal=normalize(normal+vec3(a*.42+b*.30,0.));}"})),Sx=new Ot().makeScale(0,0,0),Ol=new Ot,hr=class{constructor(t,e={}){let n=this.g=new Vt,i=(e.i||0)%4,r=e.skin||Mx[i],a=e.hair||bx[i],o=e.shirt||"#F2701D",c=e.pants||"#22405A",l={cloth:1},h={cloth:0},f=[],u=[],d=p=>{let y=f.indexOf(p);return y<0&&(y=f.push(p)-1),y},g=(p,y,x)=>{let _=d(x);for(let b of p.a)u.push({g:b.g,m:b.m,c:b.c,r:y.cloth,b:_})};this.up=new Vt,n.add(this.up);{let p=new Me;p.add(Ne([[-.06,.186,.14,0],[-.01,.176,.13,0],[.1,.15,.109,0],[.26,.163,.113,.004],[.38,.182,.114,.006],[.45,.192,.098,0],[.5,.176,.082,-.006],[.54,.122,.071,-.008],[.566,.074,.062,-.006]],22),o),p.add(e.collar?Ne([[.548,.092,.07,-.008],[.566,.073,.064,-.005],[.586,.066,.062,.002]],18,2):Ne([[.558,.079,.066,-.006],[.57,.07,.061,-.005],[.567,.062,.056,-.004]],18,2),e.collar||o),g(p,l,this.up);let y=new Me;y.add(Ne([[.53,.058,.056,-.004],[.6,.05,.052,-.002],[.67,.05,.052,.004]],14,2),r),g(y,h,this.up)}{let p=new Me;p.add(Ne([[.05,.138,.1,0],[0,.155,.114,0],[-.06,.156,.114,0],[-.115,.1,.085,0]],20),c),this.hip=new Vt,n.add(this.hip),g(p,l,this.hip)}this.hd=new Vt,this.hd.position.y=.68,this.up.add(this.hd);{let p=new Me,y=(_,b,w,E,A,P,M,S=0,C=0,N=6)=>p.add(new de(1,N+4,N),_,b,w,E,0,S,C,[A,P,M]);p.add(Ne([[-.062,.012,.016,.044],[-.052,.034,.04,.036],[-.03,.052,.064,.024],[.005,.063,.08,.012],[.045,.069,.089,.005],[.09,.073,.094,0],[.135,.069,.089,-.003],[.172,.05,.066,-.004],[.192,.018,.026,-.004]],20),r),y(r,0,.04,-.1,.0115,.022,.016,.25),y(r,0,.028,-.105,.0135,.01,.012);for(let _ of[-1,1])y(r,_*.071,.042,.004,.01,.024,.016,0,_*.12),y("#EFEAE0",_*.0275,.059,-.0832,.0118,.007,.008),y("#241810",_*.0275,.0588,-.0888,.0056,.0058,.0045),y(r,_*.0275,.0655,-.0838,.0135,.0062,.0092,.25),y(r,_*.0275,.0515,-.083,.013,.0045,.0082,-.2),p.add(new gi(.0038,.022,1,5),a,_*.029,.0785,-.0885,_*.22,0,1.5708+_*.1);y("#A8644F",0,.0055,-.0865,.0165,.0032,.006),y("#B47460",0,5e-4,-.0862,.0135,.0036,.006),e.beard&&p.add(Ne([[-.066,.01,.014,.047],[-.055,.037,.043,.037],[-.03,.055,.067,.025],[-.01,.0635,.081,.0135]],20,3),"#3B2A1E");let x=new de(1,16,10,0,6.2832,0,1.72);if(p.add(x,a,0,.086,.004,0,.26,0,e.cap?[.0775,.112,.1]:[.0835,.134,.113]),e.long&&p.add(Ne([[.1,.074,.045,-.052],[.02,.07,.036,-.066],[-.08,.06,.026,-.072],[-.13,.03,.014,-.07]],16,3),a),e.glass){for(let _ of[-1,1])y("#14181B",_*.029,.06,-.0925,.0225,.0165,.007,0,_*-.08);p.add(new gi(.003,.02,3,6),"#14181B",0,.064,-.097,0,0,1.5708);for(let _ of[-1,1])p.add(new gi(.0028,.075,3,6),"#14181B",_*.066,.066,-.046,0,1.5708)}if(e.cap){let _=e.cap===1?"#F4F1E8":e.cap;p.add(new de(1,16,7,0,6.2832,0,1.5708),_,0,.108,.002,0,.06,0,[.0835,.093,.106]);let b=14,w=[],E=[];for(let P=0;P<=b;P++){let M=Q(-1.25,1.25,P/b),S=Math.cos(M/1.25*1.5708);for(let[C,N]of[[0,0],[.5,.003],[1,0]])w.push(Math.sin(M)*(.08-.004*C),.112-S*.012*C-Math.abs(Math.sin(M))*.012*C+N,-Math.cos(M)*.1-C*.062*Math.pow(Math.max(0,S),.6));if(P)for(let C of[1,2]){let N=P*3+C;E.push(N,N-1,N-4,N,N-4,N-3)}}let A=E.slice().reverse();p.add(Ae(w,E),_),p.add(Ae(w,A),_)}g(p,h,this.hd)}let v=p=>{let y=new Me,x=(w,E,A,P,M,S=0,C=.0098)=>y.add(new gi(C,P,2,6),r,w,E,A,0,M,S);y.add(Ne([[.022,.021,.017,0],[0,.03,.018,0],[-.03,.038,.016,0],[-.052,.036,.013,0]],14,3),r);for(let w=0;w<4;w++){let E=-.0275+w*.0183,A=[.9,1.05,1,.82][w];x(E,-.066*A,-.007,.026*A,.38,(w-1.5)*.05),x(E,-.088*A,-.029,.018,1.45),x(E,-.08*A,-.049,.012,2.6)}x(-.038,-.026,-.018,.026,.7,-.62,.0115),x(-.043,-.05,-.036,.018,1.15,-.12,.0105);let _=new Vt,b=new Ot().makeRotationY(Math.PI);p>0&&b.premultiply(new Ot().makeScale(-1,1,1));for(let w of y.a)w.m.premultiply(b);return g(y,h,_),_};this.arm=[-1,1].map(p=>{let y=new Vt,x=new Vt,_=new Me,b=new Me,w=new Me;_.add(Ne([[.05,.01,.014,0],[.043,.03,.038,0],[.022,.047,.054,0],[-.02,.055,.059,0],[-.08,.056,.058,0],[-.145,.061,.062,0]],16),o),_.add(Ne([[-.137,.0615,.0625,0],[-.147,.0618,.0628,0]],16,1),e.collar||o),b.add(Ne([[-.05,.042,.046,0],[-.14,.039,.043,0],[-.225,.034,.037,0],[-.262,.03,.03,0]],14),r),g(_,l,y),g(b,h,y),x.position.y=-.2416,w.add(Ne([[.026,.028,.03,0],[-.02,.035,.037,0],[-.07,.037,.038,0],[-.15,.03,.03,0],[-.225,.023,.021,0],[-.262,.021,.018,0]],14),r),e.watch&&p<0&&w.add(Ne([[-.205,.0275,.0255,0],[-.226,.0265,.0245,0]],14,1),"#22282C"),g(w,h,x),y.add(x);let E=v(p);return E.position.y=-.2716,x.add(E),y.position.set(p*.178,.462,0),this.up.add(y),{a:y,b:x,e:E}}),this.leg=[-1,1].map(p=>{let y=new Vt,x=new Vt,_=new Me,b=new Me,w=new Me;_.add(Ne([[.03,.03,.055,0],[-.02,.072,.088,0],[-.1,.084,.096,0],[-.22,.082,.09,0],[-.295,.084,.09,0]],16),c),b.add(Ne([[-.2,.06,.066,0],[-.29,.052,.056,0],[-.345,.046,.05,.004]],14),r),g(_,l,y),g(b,h,y),x.position.y=-.3324,w.add(Ne([[.035,.04,.044,.004],[-.01,.047,.051,.006],[-.06,.045,.05,-.004],[-.13,.048,.056,-.012],[-.22,.038,.042,-.006],[-.31,.029,.032,0],[-.345,.031,.035,0]],14),r);let E=["#F3F1EA","#2C4A66","#E9E2D0","#6E4B30"][i];return w.add(Ne([[-.315,.036,.044,0],[-.345,.044,.085,.03],[-.372,.047,.112,.046],[-.385,.046,.114,.047]],18,3),E),w.add(Ne([[-.38,.049,.119,.047],[-.402,.05,.12,.047],[-.4025,.002,.004,.047]],18,2),"#FBFAF6"),g(w,h,x),y.add(x),y.position.set(p*.084,0,0),n.add(y),{a:y,b:x,e:x}}),t.scene.add(n),this.bn=f;let m=this.skin=new ha(Jr(u,{col:1,uni:1,bone:1}),wx(t));this.sk=new ua(f,f.map(()=>Ol)),m.bind(this.sk,Ol),m.frustumCulled=!1,m.castShadow=m.receiveShadow=!0,t.scene.add(m)}hide(t){let e=[this.hd,this.up,this.hip];this.bn.forEach((n,i)=>{this.sk.boneInverses[i]=t&&e.includes(n)?Sx:Ol})}pose(t={}){let e=(a,o)=>{a.a.rotation.set(o[0]||0,0,o[1]||0),a.b.rotation.x=o[2]||0,a.e.rotation.x=-(t.wrist??.3)};this.up.rotation.set(-(t.lean||0),t.twist||0,t.side||0),e(this.arm[0],[t.l?.[0]||0,-(t.l?.[1]??.12),t.l?.[2]??.25]),e(this.arm[1],[t.r?.[0]||0,t.r?.[1]??.12,t.r?.[2]??.25]);let n=this.cr=t.crouch||0,i=t.step||0,r=!i&&!n&&!t.lean?1:0;this.leg.forEach((a,o)=>{let c=o?1:-1;a.a.rotation.set(n*.9+i*c+(r&&o?.1:0),r?c*-.1:0,c*(t.wide||.05)),a.b.rotation.x=-n*1.7-Math.max(0,-i*c)*.6-(r&&o?.16:0)}),this.hip.rotation.z=r*.035,r&&(this.up.rotation.z-=.025),this.hd.rotation.set(-(t.nod||0)+(t.lean||0)*.35,t.look||0,0)}at(t,e,n,i){let r=this.cr||0;return this.stand={x:t,y:e,z:n,c:r},this.g.position.set(t,e+.8-.36*(2-Math.cos(r*.9)-Math.cos(r*.8))-.065,n),this.g.rotation.y=i,this}hand(t,e){return this.g.updateMatrixWorld(!0),this.arm[t].e.localToWorld((e||D(0,0,0)).set(0,-.066,.026))}};function Jr(s,t={}){let e=0,n=0;for(let y of s)e+=y.g.attributes.position.count,n+=y.g.index?y.g.index.count:y.g.attributes.position.count;let i=new Float32Array(e*3),r=new Float32Array(e*3),a=t.col&&new Float32Array(e*3),o=t.uni&&new Float32Array(e*2),c=t.bone&&new Uint8Array(e*4),l=t.uv&&new Float32Array(e*2),h=e>65535?new Uint32Array(n):new Uint16Array(n),f=new kt,u=new Zt,d=new z,g=0,v=0;for(let y of s){let x=y.g.attributes.position,_=y.g.attributes.normal,b=y.g.attributes.color,w=y.g.attributes.uv,E=y.m;E&&u.getNormalMatrix(E),f.set(y.c??"#fff");for(let S=0;S<x.count;S++){if(d.fromBufferAttribute(x,S),E&&d.applyMatrix4(E),d.toArray(i,(g+S)*3),d.fromBufferAttribute(_,S),E&&d.applyMatrix3(u).normalize(),d.toArray(r,(g+S)*3),a){let C=(g+S)*3;a[C]=f.r*(b?b.getX(S):1),a[C+1]=f.g*(b?b.getY(S):1),a[C+2]=f.b*(b?b.getZ(S):1)}o&&(o[(g+S)*2]=y.r??.6,o[(g+S)*2+1]=y.t??0),c&&(c[(g+S)*4]=y.b||0),l&&w&&(l[(g+S)*2]=w.getX(S),l[(g+S)*2+1]=w.getY(S))}let A=y.g.index,P=A?A.count:x.count,M=E&&E.determinant()<0;for(let S=0;S<P;S++){let C=M?S-S%3+[0,2,1][S%3]:S;h[v+S]=g+(A?A.getX(C):C)}g+=x.count,v+=P}let m=new ge,p=(y,x,_,b)=>m.setAttribute(y,new Ee(x,_,b));if(p("position",i,3),p("normal",r,3),a&&p("color",a,3),o&&p("aM",o,2),l&&p("uv",l,2),c){p("skinIndex",c,4);let y=new Float32Array(e*4);for(let x=0;x<e;x++)y[x*4]=1;p("skinWeight",y,4)}return m.setIndex(new Ee(h,1)),m}var Me=class s{constructor(){this.a=[]}add(t,e,n=0,i=0,r=0,a=0,o=0,c=0,l=1){return this.a.push({g:t,c:e,m:new Ot().compose(D(n,i,r),new ue().setFromEuler(new Ge(o,a,c)),typeof l=="number"?D(l,l,l):D(...l)),x:n}),this}box(t,e,n,i,r,a,o,c=0){return this.add(s.cube||(s.cube=new ce(1,1,1)),i,r,a+e/2,o,c,0,0,[t,e,n])}mesh(t){let e=new pt(Jr(this.a,{col:1}),t);return e.castShadow=e.receiveShadow=!0,this.a=[],e}strips(t,e=13){let n=new Map,i=new Vt;for(let r of this.a){let a=Math.floor(r.x/e);n.has(a)||n.set(a,[]),n.get(a).push(r)}for(let r of n.values()){let a=new pt(Jr(r,{col:1}),t);a.castShadow=a.receiveShadow=!0,a.userData.live=1,i.add(a)}return this.a=[],i}},hd={boat:1,cloth:1,iron:1,plain:1},Ex=(s,t)=>(s.uniM||(s.uniM={}))[t]||(s.uniM[t]=s.solid(new pe({vertexColors:!0,side:t}),{key:"uni"+t,vh:`attribute vec2 aM;varying vec2 vM;
`,vb:"vec3 transformed=position;vM=aM;",fh:`varying vec2 vM;
`,col:"{vec4 a=texture2D(tR,vO.xz*.3+vO.y*.3);diffuseColor.rgb*=.95+.07*a.a;if(vM.x>.85)diffuseColor.rgb*=.84+.24*texture2D(tR,vO.xz*1.9+vO.y*1.4).a;}",rough:"roughnessFactor=vM.x*(.9+.25*texture2D(tR,vO.zy*.35+vO.x*.2).b);",nor:"metalnessFactor=vM.y;"}));function Bn(s,t){s.updateMatrixWorld(!0);let e=s.matrixWorld.clone().invert(),n=new Map,i=[];s.traverse(r=>{if(!r.isMesh||r.isInstancedMesh||r.isSkinnedMesh||r.userData.live||Array.isArray(r.material))return;let a=r.material,o=t&&hd[a.userData.key],c=!!r.geometry.attributes.color,l=(o?"u"+a.side:a.uuid+c)+r.castShadow+r.receiveShadow;n.has(l)||n.set(l,[]),n.get(l).push(r)});for(let r of n.values()){let a=r[0].material,o=t&&hd[a.userData.key];if(r.length<2&&!o)continue;let c=a.userData.key==="rope",l=!!r[0].geometry.attributes.color,h=Jr(r.map(u=>({g:u.geometry,m:e.clone().multiply(u.matrixWorld),c:o?u.material.color:void 0,r:u.material.roughness,t:u.material.metalness})),{col:o||l,uni:o,uv:c}),f=new pt(h,o?Ex(t,a.side):a);f.castShadow=r[0].castShadow,f.receiveShadow=r[0].receiveShadow;for(let u of r)u.parent.remove(u),u.geometry.dispose();i.push(f)}for(let r of i)s.add(r);return s}var Ax=s=>s.solid(new pe({vertexColors:!0,roughness:.92,side:ne}),{key:"wall",col:`{vec3 wn=inverseTransformDirection(normalize(vNormal),viewMatrix);float side=1.-step(.7,abs(wn.y));vec2 q=side<.5?vW.xz:vec2(vW.x+vW.z,vW.y);vec4 r=texture2D(tR,q*.21),r2=texture2D(tR,q*1.3),dr=texture2D(tR,vec2(q.x*.19,q.y*.035));float pale=smoothstep(.5,.8,min(diffuseColor.r,diffuseColor.b));diffuseColor.rgb*=.82+.20*r.a+.10*r2.b;
  float st=side*pale;diffuseColor.rgb*=1.-st*.17*smoothstep(.45,.80,dr.a*.8+.22*r2.a);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.68,.60),st*smoothstep(1.1,.0,vW.y-1.15+r.b*.7));float bare=st*smoothstep(.75,.80,r.b*.72+r2.b*.24);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.37,.27)*(.6+.6*r2.a),bare*.85);}`,nor:"{vec2 r=texture2D(tR,vec2(vW.x+vW.z,vW.y)*.9).xy*2.-1.,r3=texture2D(tR,vec2(vW.x+vW.z,vW.y)*.21).xy*2.-1.;normal=normalize(normal+vec3(r*.16+r3*.10,0.));}"}),ud=s=>s.solid(new pe({vertexColors:!0,roughness:.85,side:ne}),{key:"tile",col:"vec3 tn=inverseTransformDirection(normalize(vNormal),viewMatrix);vec2 tq=abs(tn.x)>abs(tn.z)?vec2(vW.z,vW.y*2.6):vec2(vW.x,vW.y*2.6);tq*=vec2(4.4,1.9);tq.y+=0.;vec2 tf=fract(tq),ti=floor(tq);float th=fract(sin(dot(ti,vec2(12.98,78.23)))*43758.5),far=smoothstep(.2,.6,fwidth(tq.x));float arch=abs(sin(tq.x*3.14159));diffuseColor.rgb*=mix((.45+.65*pow(arch,.6))*(.62+.45*smoothstep(.0,.22,tf.y)),.86,far)*(.80+.36*th)*(.8+.35*texture2D(tR,vW.xz*.3).a);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.38,.27),.28*smoothstep(.55,.8,texture2D(tR,vW.xz*.7).b));",nor:"{vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1),hh=(arch*.05-tf.y*.03)*(1.-far);vec3 gr=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2);normal=normalize(abs(dt)*normal-gr*step(length(gr),abs(dt)*3.));}"}),zl=s=>s.solid(new pe({vertexColors:!0,roughness:.8,side:ne}),{key:"leaf",env:.8,vb:"vec3 transformed=position;vL=aL;{float sw=smoothstep(1.5,5.,position.y)*step(.5,aL.z);transformed.x+=sin(uT*1.3+position.x*.7+position.z*.9)*.045*sw+sin(uT*3.7+position.y*3.+position.z*4.)*.016*sw*(aL.x+aL.y);transformed.y+=sin(uT*2.9+position.x*5.)*.010*sw;}",vh:`uniform float uT;attribute vec3 aL;varying vec3 vL;
`,fh:`varying vec3 vL;
`,col:`float k0=0.;if(vL.z>.5){vec2 p=vL.xy*2.-1.;float a=0.;/* a few leaves around the middle, each a pointed oval */
  if(vL.z<1.5){vec2 q=vL.xy*3.2;vec2 id=floor(q);for(int i=0;i<2;i++){vec2 c=id+float(i)*vec2(.5);vec2 f=q-c-.5;float h=fract(sin(dot(c,vec2(12.9,78.2))+floor(vL.z*97.))*4375.5),an=h*6.28;f=mat2(cos(an),-sin(an),sin(an),cos(an))*f;float l=1.-smoothstep(.0,.10,abs(f.y)-.25*(1.-f.x*f.x*4.2));l*=step(abs(f.x),.49);if(l>a){a=l;k0=h*.6+.4*smoothstep(.0,.02,abs(f.y));}}a*=smoothstep(1.02,.86,length(p));}
  else{float r=length(p),an=atan(p.y,p.x);float n=abs(fract(an*4.6+sin(an*7.)*.35)-.5)*2.;a=smoothstep(.62,.40,n*r+.12)*smoothstep(1.,.88,r+.12*sin(an*9.));k0=.35+.6*(1.-n);}
  if(a<.5)discard;}
 float lit=.55+.75*k0;vec4 l1=texture2D(tR,vW.xz*.55+vW.y*.4);diffuseColor.rgb*=vL.z>.5?lit*(.72+.55*l1.a):(.5+.6*texture2D(tR,vec2(vW.x+vW.z,vW.y*.35)*2.).a);`,nor:"if(vL.z>.5&&!gl_FrontFacing)normal=-normal;",more:t=>{t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
if(vL.z>.5){/* the sun shines through thin leaves */vec3 sv=normalize((viewMatrix*vec4(uS,0.)).xyz);reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.1,1.25,.35)*pow(max(dot(-normalize(vViewPosition),sv),0.),3.)*.9;}`)}}),Tx={toon:0},vs=class s{constructor(t){this.R=t,this.P=[],this.N=[],this.C=[],this.L=[],this.I=[],this.J=[]}solid(t,e,n){let i=this.P.length/3,r=t.attributes.position,a=t.attributes.normal,o=new kt(e),c=D(0,0,0),l=new Zt().getNormalMatrix(n);for(let h=0;h<r.count;h++)c.fromBufferAttribute(r,h).applyMatrix4(n),this.P.push(c.x,c.y,c.z),c.fromBufferAttribute(a,h).applyMatrix3(l).normalize(),this.N.push(c.x,c.y,c.z),this.C.push(o.r,o.g,o.b),this.L.push(0,0,0);for(let h=0;h<t.index.count;h++)this.J.push(i+t.index.getX(h))}trunk(t,e,n,i,r,a,o,c="#6B543C"){return this.solid(new ye(i,r,a,7,1,!0),c,new Ot().compose(D(t,e+a/2,n),new ue().setFromEuler(new Ge(0,0,o)),D(1,1,1))),this}blob(t,e,n,i,r,{flat:a=.8,n:o=26,size:c=.62,kind:l=1,mid:h}={}){if(Tx.toon){let v=new kt(r).multiplyScalar(2.1);return this.solid(s.ball||(s.ball=new de(1,20,14)),v,new Ot().compose(D(t,e,n),new ue,D(i*1.02,i*a*1.05,i*1.02))),this}let f=this.R,u=new kt(r),d=u.clone().multiplyScalar(.42);this.solid(s.core||(s.core=new de(1,7,5)),d,new Ot().compose(D(t,e,n),new ue,D(i*.8,i*a*.78,i*.8)));let g=h||[t,e-i*.35,n];for(let v=0;v<o;v++){let m=1-(v+.5)/o*1.72,p=v*2.39996+f()*.5,y=Math.sqrt(1-m*m),x=Math.cos(p)*y,_=Math.sin(p)*y,b=i*(.8+f()*.24),w=t+x*b,E=e+m*b*a,A=n+_*b,P=i*c*(.8+f()*.5),M=D(x+f()*.9-.45,m+f()*.9-.45,_+f()*.9-.45).normalize(),S=D(-M.z,f()*.6-.3,M.x).normalize(),C=M.clone().cross(S),N=D(w-g[0],(E-g[1])*1.15,A-g[2]).normalize(),R=this.P.length/3,O=.62+.38*Math.max(0,Math.min(1,(m+.9)/1.5)),F=.86+f()*.28;for(let[B,W]of[[0,0],[1,0],[1,1],[0,1]]){let q=(B-.5)*P,V=(W-.5)*P;this.P.push(w+S.x*q+C.x*V,E+S.y*q+C.y*V,A+S.z*q+C.z*V),this.N.push(N.x,N.y,N.z),this.C.push(u.r*O*F,u.g*O*F,u.b*O*F),this.L.push(B,W,l+f()*.3)}this.I.push(R,R+1,R+2,R,R+2,R+3)}return this}mesh(t){let e=new ge,n=(r,a,o)=>e.setAttribute(r,new Kt(a,o));n("position",this.P,3),n("normal",this.N,3),n("color",this.C,3),n("aL",this.L,3);let i=new Vt;return[this.J,this.I].forEach((r,a)=>{let o=new ge;for(let l in e.attributes)o.setAttribute(l,e.attributes[l]);o.setIndex(r);let c=new pt(o,t);c.receiveShadow=!0,c.castShadow=!a,c.userData.live=1,i.add(c)}),i}},Cx=s=>s.solid(new pe({color:"#B9AE98",roughness:.95}),{key:"stone",env:.8,col:"vec3 wn=inverseTransformDirection(normalize(vNormal),viewMatrix);vec2 q=wn.y>.6?vW.xz*vec2(.95,1.35)+(texture2D(tR,vW.xz*.05).xy-.5)*.10:vec2(abs(wn.x)>.6?vW.z:vW.x,vW.y)*vec2(.80,1.6);float rw=floor(q.y);q.x+=mod(rw,2.)*.5+sin(rw*7.)*.12;vec2 f=fract(q),id=floor(q);float jt=min(min(f.x,1.-f.x)*1.6,min(f.y,1.-f.y)*1.2);float gp=smoothstep(.012,.05,jt);float h1=fract(sin(dot(id,vec2(12.98,78.23)))*43758.5);vec4 r1=texture2D(tR,vW.xz*.33+vW.y*.4),r2=texture2D(tR,vW.xz*1.7+vW.y*1.3);vec4 r3=texture2D(tR,vW.xz*5.3+vW.y*3.),r4=texture2D(tR,vW.xz*.045);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.315,.22),.35*smoothstep(.4,.9,fract(h1*7.3)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.32,.33),.25*step(.72,fract(h1*3.7)));diffuseColor.rgb*=(.74+.40*h1)*(.62+.34*r1.a+.24*r2.b+.22*r3.a)*mix(.38,1.,gp);diffuseColor.rgb*=1.-.38*smoothstep(.55,.72,r4.a*.7+r1.b*.35)*step(.6,wn.y);float edgeW=smoothstep(.75,.6,jt*14.)*r3.a;float wl=smoothstep(.55,.05,vW.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.095,.045)*(.6+r2.a),wl*.85*(1.-step(.6,wn.y)));",nor:"{vec2 hb=(r2.xy*2.-1.)*.24+(r3.xy*2.-1.)*.30+(r1.xy*2.-1.)*.16;vec3 nw=inverseTransformDirection(normal,viewMatrix);nw.xz+=hb*step(.6,nw.y);nw.y+=hb.x*(1.-step(.6,nw.y));/* each stone lies a little differently */nw.xz+=(vec2(h1,fract(h1*17.))-.5)*.07;vec2 bv=(f-.5)*2.;bv=sign(bv)*smoothstep(.86,1.,abs(bv))*.35;nw.xz+=bv*step(.6,nw.y);normal=normalize((viewMatrix*vec4(nw,0.)).xyz);}",rough:"roughnessFactor=mix(roughnessFactor*(.72+.35*r2.a),.35,wl*.7);"});function dr(s,t={}){let e={props:!t.low,film:!t.low,...t},n=new Vt,i=An(29),r=Cx(s),a=Ax(s),o=1.15;if(!e.mini){let _=new pt(new ce(120,8,11),r);_.position.set(0,o-4,5.5),_.receiveShadow=_.castShadow=!0,n.add(_);let b=new pt(new ce(120,.16,.55),r);b.position.set(0,o+.04,.27),b.receiveShadow=b.castShadow=!0,n.add(b);let w=new pt(new ce(160,8,60),s.solid(Ut("#B9A67E",{roughness:1}),{key:"land",col:"diffuseColor.rgb*=.75+.4*texture2D(tR,vW.xz*.08).a;"}));w.position.set(0,o-3.95,41),w.receiveShadow=!0,n.add(w)}let c=s.solid(Ut("#2B3338",{roughness:.5,metalness:.8}),{key:"iron"}),l=_=>{let b=new pt(new Di([[0,0],[.17,0],[.15,.05],[.105,.12],[.1,.3],[.17,.36],[.18,.43],[.12,.48],[0,.49]].map(w=>new mt(...w)),18),c);return b.position.set(_,o+.1,.62),b.castShadow=b.receiveShadow=!0,n.add(b),D(_,o+.38,.62)};n.userData.post=e.posts||e.mini?{}:{s:l(3.1),p:l(-3.1)},n.userData.ring=_=>{let b=new pt(new rn(.1,.018,8,20),c);b.rotation.x=Math.PI/2-.25,b.position.set(_,o+.15,.5),b.castShadow=!0,n.add(b)},n.userData.mk=l;for(let _ of e.mini?[]:e.posts||[-14.5,-9.4,9.4,14.5,20])l(_);let h=new Me,f=new Me,u=new Me,d=["#F4EFE4","#F6E7C8","#F1D9BE","#EFE9DD","#F3E2D6","#E9EFF0"],g=["#2C6E9B","#2F7F78","#3F6FA8","#7A4B35"],v="#B8623D",m=(_,b,w,E,A,P,M,S)=>{if(h.box(w,A,E,P,_,o,b),S)h.box(w+.2,.28,E+.2,"#FFFFFF",_,o+A,b);else{let R=[],O=w/2+.35,F=E/2+.35,B=1.25;R.push([-O,0,-F],[O,0,-F],[-O*.72,B,0],[O,0,-F],[O*.72,B,0],[-O*.72,B,0],[O,0,F],[-O,0,F],[O*.72,B,0],[-O,0,F],[-O*.72,B,0],[O*.72,B,0],[-O,0,F],[-O,0,-F],[-O*.72,B,0],[O,0,-F],[O,0,F],[O*.72,B,0]);let W=Ae(R.flat(),null);f.add(W,v,_,o+A,b),h.box(w+.5,.14,E+.5,"#E9DFCB",_,o+A-.1,b)}let C=b-E/2,N=Math.max(2,Math.round(w/2.3));for(let R=0;R<Math.floor(A/2.8);R++)for(let O=0;O<N;O++){let F=_-w/2+w*(O+.5)/N,B=o+R*2.8;if(R===0&&O===N>>1){h.box(1,2.15,.1,M,F,B,C-.02),h.box(1.25,.14,.18,"#fff",F,B+2.15,C-.04);continue}u.box(.8,1.18,.02,"#22343D",F,B+.96,C-.012);for(let q of[-1,1])h.box(.09,1.36,.12,"#FBF8F1",F+q*.44,B+.9,C-.04);h.box(.97,.1,.12,"#FBF8F1",F,B+2.16,C-.04),h.box(1.1,.09,.24,"#E9E2D2",F,B+.83,C-.08),h.box(.045,1.18,.05,M,F,B+.96,C-.03),h.box(.8,.045,.05,M,F,B+1.66,C-.03);let W=i()<.35?.55:0;for(let q of[-1,1]){let V=F+q*(.7-W*.14),rt=C-.06-W*.2,_t=q*W*1.5;if(h.box(.42,1.24,.035,M,V,B+.93,rt,_t),R<2)for(let st=0;st<7;st++)h.box(.34,.05,.055,M,V,B+1.02+st*.16,rt,_t)}if(R&&i()<.45){h.box(1.9,.1,.75,"#EDE6D6",F,B+.68,C-.38);for(let q=-4;q<=4;q++)h.box(.03,.7,.03,"#39474C",F+q*.22,B+.75,C-.72);if(h.box(1.9,.04,.04,"#39474C",F,B+1.45,C-.72),i()<.7)for(let q=0;q<3;q++)h.add(new Fn(.17,1),i()<.6?"#C2386B":"#4E7A36",F-.6+q*.55,B+.95,C-.68)}}};if(e.mini)return e.mini({G:n,R:i,P:h,PT:f,PG:u,house:m,stone:r,wall:a,iron:c,Y:o,post:l,TILE:ud,Crown:vs,Pile:Me}),s.scene.add(Bn(n,s)),n;let p=e.film?-66:-34;for(;p<(e.film?66:36);){let _=5+i()*3.2,b=i()<.35?3.4:i()<.8?6.1:8.8;m(p+_/2,14.5+i()*1.2+4,_,8,b,d[Math.floor(i()*d.length)],g[Math.floor(i()*g.length)],i()<.45),p+=_+(i()<.25?1.6:.12)}for(let _=0;_<(e.film?26:16);_++){let b=5+i()*3;m(-40-(e.film?28:0)+_*5.4+i()*2,30+i()*5,b,7,6+i()*4,d[Math.floor(i()*d.length)],g[Math.floor(i()*g.length)],i()<.5)}{let _=[13.5,33];h.box(6,6.4,8,"#FBF8F1",_[0],o+3.2,_[1]),h.add(new ye(2.1,2.1,1.6,24),"#FBF8F1",_[0],o+10.3,_[1]),h.add(new de(2.25,28,14,0,6.2832,0,1.5708),"#2F6FB0",_[0],o+11.1,_[1]),h.box(.12,1.1,.12,"#fff",_[0],o+13.3,_[1]),h.box(.6,.12,.12,"#fff",_[0],o+13.9,_[1])}for(let _=0;_<4;_++){let b=-15.5+_*2.5,w=10.4+_%2*.9;h.add(new ye(.45,.45,.05,18),"#F7F4EA",b,o+.76,w),h.add(new ye(.04,.05,.75,8),"#39474C",b,o+.38,w);for(let E of[-1,1]){h.box(.42,.05,.42,"#2C6E9B",b+E*.78,o+.45,w),h.box(.05,.5,.42,"#2C6E9B",b+E*.98,o+.46,w);for(let A of[-.17,.17])for(let P of[-.17,.17])h.box(.035,.45,.035,"#2C6E9B",b+E*.78+A,o,w+P)}}for(let _=0;_<8;_++)h.box(1.25,.06,3.4,_%2?"#F7F4EA":"#3F7FB5",-16.5+_*1.25,o+3,12.2);for(let _ of[-16.9,-7.5])h.box(.09,3,.09,"#E9E3D2",_,o,10.6);for(let _ of[-24,-10.9,10.9,24])h.add(new ye(.05,.08,3.8,10),"#2F3B40",_,o+1.9,7.2),h.add(new de(.2,14,10),"#FFF6DC",_,o+3.95,7.2),h.add(new ye(.26,.12,.12,12),"#2F3B40",_,o+4.16,7.2);n.add(h.strips(a),f.strips(ud(s)));{let _=s.solid(new pe({vertexColors:!0,roughness:.06,metalness:.35}),{key:"glass",env:1.5,col:"{float c=texture2D(tR,vec2(vW.x,vW.y)*.16).a;diffuseColor.rgb*=.5+1.1*c;}",nor:"{vec2 r=texture2D(tR,vec2(vW.x,vW.y)*.5).xy*2.-1.;normal=normalize(normal+vec3(r*.035,0.));}"});{let b=u.strips(_,26);b.traverse(w=>{w.castShadow=!1}),n.add(b)}}let y=zl(s),x=(_,b,w,E)=>{let A=new vs(i);A.trunk(_,o,b,.075*w,.15*w,2.3*w,(i()-.5)*.12,"#7A6550");for(let P=0;P<8;P++){let M=P*2.4,S=P?.66*w*(.7+i()*.5):0;A.blob(_+Math.cos(M)*S,o+2.55*w+P%3*.3*w,b+Math.sin(M)*S,(.8-.04*P)*w,E,{n:30,mid:[_,o+2.2*w,b]})}n.add(A.mesh(y))};x(-17.8,8.2,1.3,"#667F3C"),x(9.6,11.5,1.35,"#708A42"),x(18.5,8.4,1.4,"#5D7836"),x(1.4,12.6,1.2,"#69853D");{let _=new Me;for(let b=0;b<14;b++){let w=-46+b*7+i()*4,E=5+i()*3.5,A=new Hr(.85,E,9,5),P=A.attributes.position;for(let M=0;M<P.count;M++){let S=1+.22*Math.sin(M*7.3+b);P.setX(M,P.getX(M)*S),P.setZ(M,P.getZ(M)*S)}A.computeVertexNormals(),_.add(A,"#33502F",w,o+4+E/2+i()*2,40+i()*8)}n.add(_.mesh(s.solid(new pe({vertexColors:!0,roughness:.95}),{key:"far",col:"diffuseColor.rgb*=.5+.9*texture2D(tR,vec2(vW.x+vW.z,vW.y)*.5).b;"})))}{let w=[],E=[];for(let M=0;M<=14;M++)for(let S=0;S<=70;S++){let C=S/70,N=M/14,R=Q(-230,230,C),O=Q(46,170,N),F=(Math.sin(R*.021+1)*13+Math.sin(R*.047+2.1)*6+Math.sin(R*.11+N*4)*2.2+31)*Math.pow(N,.75)*(1-.25*N);if(w.push(R,F+o-1.5,O),S&&M){let B=M*71+S;E.push(B,B-70-2,B-1,B,B-70-1,B-70-2)}}let A=Ae(w,E),P=new pt(A,s.solid(Ut("#8A8A5C",{roughness:1,side:ne}),{key:"hill",col:"{vec4 a=texture2D(tR,vW.xz*.012),b=texture2D(tR,vW.xz*.075+vW.y*.05);diffuseColor.rgb=mix(vec3(.40,.35,.22),vec3(.125,.185,.075),smoothstep(.30,.62,b.a*.75+a.b*.45));diffuseColor.rgb*=.75+.5*b.b;}"}));P.receiveShadow=!1,n.add(P)}if(e.props&&Rx(s,n,h,a,y,i,o),e.film){let _=An(41),b=(S,C)=>(Math.sin(S*.021+1)*13+Math.sin(S*.047+2.1)*6+Math.sin(S*.11+C*4)*2.2+31)*Math.pow(C,.75)*(1-.25*C)+o-1.5,w=new Me,E=new Me,A=["#4E5F33","#5D6C3A","#3E5230","#6E7646","#56683A"],P=[0,1,2].map(S=>{let C=new Fn(1,1),N=C.attributes.position;for(let R=0;R<N.count;R++){let O=N.getX(R),F=N.getY(R),B=N.getZ(R),W=.72+.34*Math.sin(O*4.1+S*2)*Math.cos(B*3.7+S)+.22*Math.sin(F*6.3+O*5+S*4);N.setXYZ(R,O*W,F*W,B*W)}return C.computeVertexNormals(),C});for(let S=0;S<900;S++){let C=(_()*2-1)*215,N=.1+Math.pow(_(),.8)*.86,R=_(),O=.8+R*R*2.2;Math.sin(C*.09+N*9)+Math.sin(C*.031-N*17)<-.75+_()*.6||w.add(P[S%3],A[S%5],C,b(C,N)+O*.12,46+124*N,_()*6,0,0,[O*1.25,O*(.6+_()*.45),O])}for(let S=0;S<34;S++){let C=(_()*2-1)*120,N=.14+_()*.42,R=b(C,N)-.8,O=46+124*N,F=5+_()*4,B=3.6+_()*2.6;E.box(F,B,6,d[S%6],C,R,O),E.box(F+.5,.5,6.5,S%3?"#B8623D":"#FFFFFF",C,R+B,O);for(let W=0;W<3;W++)E.box(.8,1.2,.1,"#2C4654",C-F*.3+W*F*.3,R+B*.5,O-3.02)}let M=[w.mesh(s.solid(new pe({vertexColors:!0,roughness:1}),{key:"far2",env:.7,col:"diffuseColor.rgb*=.55+.8*texture2D(tR,vW.xz*.3+vW.y*.4).a;"})),E.mesh(a)];for(let S of M)S.castShadow=!1;n.add(...M)}return s.scene.add(Bn(n,s)),n}function Rx(s,t,e,n,i,r,a){let o=new Me,c=(h,f,u,d)=>{o.add(new ye(.26*u,.19*u,.42*u,16),"#B5673F",h,a+.21*u,f),o.add(new ye(.29*u,.29*u,.06*u,16),"#C27449",h,a+.42*u,f);let g=new vs(r);for(let v=0;v<5;v++){let m=v*1.7;g.blob(h+Math.cos(m)*.15*u,a+(.6+v*.05)*u,f+Math.sin(m)*.15*u,.2*u,"#5F7F39",{n:22,size:1}),g.blob(h+Math.cos(m+.8)*.19*u,a+(.68+v*.05)*u,f+Math.sin(m+.8)*.19*u,.13*u,d,{n:16,size:1.05})}t.add(g.mesh(i))};c(4,4.6,1.15,"#C2386B"),c(3.1,5.1,.95,"#D9507E"),c(9.9,6.3,1.1,"#C2386B"),c(-5.6,6.2,1.1,"#C2386B"),c(-3.2,6.6,1,"#E9E3D2");let l=(h,f)=>{o.box(.34,1.05,.26,"#F1EEE5",h,a,f),o.box(.36,.1,.28,"#2F6FB0",h,a+1.05,f),o.box(.24,.26,.02,"#2B3A44",h,a+.62,f-.14);for(let u of[-.06,.06])o.add(new ye(.035,.035,.05,12),"#2F6FB0",h+u,a+.42,f-.15,0,1.57);o.add(new rn(.13,.022,8,24),"#2C6E9B",h+.2,a+.45,f,1.57)};l(4.4,5.9),l(-5.6,3.4);for(let h=0;h<6;h++)o.add(new rn(.3-.035*h,.022,8,40),"#E9E1CC",6.5,a+.025+.004*h,2.5,0,1.5708);for(let h=0;h<3;h++)o.add(new rn(.27-.05*h,.022,8,40),"#E3D9C0",6.5,a+.065,2.5,0,1.5708);{let h="#D9A05B",d=(g,v,m,p,y,x,_=0,b=0)=>o.add(new de(1,18,14),h,5.2+g,a+v,2.5+m,0,_,b,[p,y,x]);d(0,.13,0,.085,.12,.12,.35),d(0,.2,-.05,.066,.1,.065),d(0,.315,-.085,.058,.052,.056);for(let g of[-1,1])o.add(new Hr(.02,.045,8),h,5.2+g*.034,a+.372,2.5-.08),d(g*.034,.05,-.12,.02,.055,.022),d(g*.06,.05,.02,.045,.05,.075);o.add(new rn(.12,.017,8,20,2.6),h,5.2+.02,a+.02,2.5+.06,0,1.5708,.4)}t.add(o.mesh(n));{let u=[],d=[];for(let v=0;v<=6;v++)for(let m=0;m<=160;m++){let p=m/160*2-1,y=v/6,x=p*430,_=Math.max(0,11+Math.sin(x*.013+2.6)*13+Math.sin(x*.031+4)*8+Math.sin(x*.083)*3.4+Math.sin(x*.21)*1.6+Math.sin(x*.47)*.7);if(u.push(x,_*y-1,-330-Math.abs(p)*20-y*60),m&&v){let b=v*161+m;d.push(b,b-1,b-160-2,b,b-160-2,b-160-1)}}let g=new pt(Ae(u,d),s.solid(Ut("#7F8A74",{roughness:1,side:ne}),{key:"isle",col:"diffuseColor.rgb*=.7+.6*texture2D(tR,vW.xy*.03).b;"}));g.castShadow=!1,t.add(g)}}function dd(s,t={}){let e=new Vt,n=t.L||11.5,i=t.B||3.7,r=t.hull||"#F3F1EA",a=26,o=[],c=x=>1.35-.38*Math.sin(Math.PI*ie(x*1.05))+.18*(1-x);for(let x=0;x<=a;x++){let _=x/a,b=Q(-n/2,n/2,_),w=i/2*Math.pow(ie(_/.55),.72)*(1-.2*Y(.62,1,_))+.02,E=.55*Math.pow(Math.sin(Math.PI*ie(_*.9+.06)),.6),A=c(_),P=[-E,-E*.7,-E*.3,.06,.066,.16,.166,A*.55,A*.8,A*.803,A*.93,A*.933,A],M=[],S=P.map(C=>[w*(C<0?Math.pow(ie(1+C/E),.55)*.86:Q(.86,1,Y(0,.9,C))),C]);for(let[C,N]of[...S].reverse())M.push([-C,N,b-(1-_)*(1-_)*.55*(N>0?N:0)]);for(let[C,N]of S.slice(1))M.push([C,N,b-(1-_)*(1-_)*.55*(N>0?N:0)]);o.push([M,A])}let l=o[0][0].length,h=s.solid(new pe({vertexColors:!0,roughness:.22,side:ne}),{key:"boat"});e.add(new pt(Fi(o.map(x=>x[0]),(x,_)=>{let b=c(_),w=x[1]/b;return x[1]<.063?"#7C2F28":x[1]<.163?"#F7F5EE":w>.8015&&w<.9315?t.band||"#24507A":r}),h));let f=s.solid(Ut("#C9A877",{roughness:.75,side:ne}),{key:"teak",col:"{float s=smoothstep(.06,.0,abs(fract(vO.x*9.)-.5)-.44);diffuseColor.rgb*=mix(1.,.45,1.-s)*(.85+.3*texture2D(tR,vO.xz*vec2(3.,.4)).a);}"}),u=s.solid(Ut("#EFEDE6",{roughness:.25}),{key:"boat"}),d=s.solid(Ut("#0B1A22",{roughness:.05,metalness:.2}),{key:"boat"}),g=s.solid(Ut("#DDE2E5",{roughness:.18,metalness:1}),{key:"boat"}),v=s.solid(Ut(t.sail||"#24507A",{roughness:.95}),{key:"cloth"});e.add(new pt(Fi(o.map(([x])=>[x[0],[x[0][0]*.5,x[0][1]+.04,x[0][2]],[x[l-1][0]*.5,x[l-1][1]+.04,x[l-1][2]],x[l-1]])),f));let m=o[a][0];e.add(new pt(Fi([m,m.map(x=>[0,x[1],x[2]+.02])]),(()=>{let x=u.clone();return x.side=ne,s.solid(x,{key:"boat"}),x})())),e.add(De(i*.29,-n*.26,n*.12,1.02,1.42,.5,u,.25)),e.add(De(i*.275,-n*.23,n*.09,1.14,1.3,.45,d,.22,.03));for(let x of[-1,1])e.add(De(.16,n*.13,n*.42,1.05,1.42,.12,u)),e.children.at(-1).position.x=x*i*.3;let p=t.mast||15,y=-n*.09;e.add(Yt(D(0,1.3,y),D(0,p,y),.085,g,10)),e.add(Yt(D(0,2.35,y),D(0,2.25,n*.33),.07,g,8)),e.add(xn([D(0,2.52,y+.15),D(0,2.58,n*.1),D(0,2.44,n*.32)],.17,v,14,8)),e.add(Yt(D(0,1.35,-n/2+.25),D(0,p*.93,y-.05),.045,s.solid(Ut("#F0ECDF",{roughness:.9}),{key:"cloth"}),7)),e.add(Yt(D(0,1.1,n/2-.05),D(0,p,y),.011,g,4));for(let x of[-1,1])e.add(Yt(D(x*i*.46,1.2,y+.1),D(0,p*.97,y),.011,g,4)),e.add(Yt(D(0,p*.62,y),D(x*.8,p*.6,y+.1),.03,g,6));for(let x of[-1,1]){let _=[.08,.26,.44,.62,.8,.95].map(b=>D(x*(i/2*Math.pow(ie(b/.55),.72)*(1-.2*Y(.62,1,b))-.05),c(b),Q(-n/2,n/2,b)-(1-b)*(1-b)*.5));for(let b of _)e.add(Yt(b,b.clone().setY(b.y+.62),.013,g,5));for(let b of[.32,.61])e.add(xn(_.map(w=>w.clone().setY(w.y+b)),.009,g,20,4))}if(t.bimini!==0){for(let x of[-1,1])for(let _ of[n*.18,n*.36])e.add(Yt(D(x*i*.33,1.35,_),D(x*i*.31,3.05,_),.02,g,6));e.add(De(i*.36,n*.16,n*.39,3.03,3.1,.3,v,0,.03))}return e.traverse(x=>{x.isMesh&&(x.castShadow=x.receiveShadow=!0)}),Bn(e,s)}function Bl(s,t){let e=new Vt,n=new pt(new Di([[0,-.36],[.06,-.355],[.1,-.33],[.125,-.26],[.13,-.1],[.13,.1],[.125,.26],[.1,.33],[.05,.36],[.035,.41],[0,.415]].map(i=>new mt(...i)),18),t);return e.add(n),e.traverse(i=>{i.castShadow=i.receiveShadow=!0}),e}var Ye=class{constructor(t,e=.028,n="#F2EFE4",i=36){this.n=i,this.uR={value:e},this.r=e,this.k=9;let r=this.g=new ge,a=(i+1)*(this.k+1);r.setAttribute("position",new Kt(new Float32Array(a*3),3)),r.setAttribute("normal",new Kt(new Float32Array(a*3),3)),r.setAttribute("uv",new Kt(new Float32Array(a*2),2));let o=[];for(let c=1;c<=i;c++)for(let l=1;l<=this.k;l++){let h=c*(this.k+1)+l;o.push(h,h-1,h-this.k-2,h,h-this.k-2,h-this.k-1)}r.setIndex(o),this.e=new pt(r,t.solid(new pe({color:n,roughness:.85}),{key:"rope",env:.62,vh:`varying vec2 vU;
`,vb:"vec3 transformed=position;vU=uv;",u:{uR:this.uR},fh:`varying vec2 vU;
uniform float uR;
`,col:"float ph=(vU.x*10./(uR*7.)+vU.y)*3.,sh=abs(sin(ph*3.14159)),far=smoothstep(.25,.7,fwidth(ph));diffuseColor.rgb*=mix(.34+.74*pow(sh,.55),.90,far)*(.86+.22*texture2D(tR,vec2(vU.x*60.,vU.y*2.)).a);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05,.14,.36),(1.-far)*.8*step(.5,fract(ph/3.+.02)*3.-2.2)*step(.35,fract(ph*2.)));",nor:"{vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1),hh=pow(sh,.6)*uR*.55*(1.-far);vec3 gr=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2);normal=normalize(abs(dt)*normal-gr);}"})),this.e.castShadow=this.e.receiveShadow=!0,this.e.frustumCulled=!1,t.scene.add(this.e)}set(t){this.uR.value=this.r;let{n:e,k:n,r:i,g:r}=this,a=r.attributes.position,o=r.attributes.normal,c=r.attributes.uv,l=[],h=D(0,0,0);for(let d=0;d<=e;d++)l.push(t(d/e));let f=0,u=D(0,1,0);for(let d=0;d<=e;d++){let g=l[Math.min(e,d+1)].clone().sub(l[Math.max(0,d-1)]);g.lengthSq()<1e-9&&g.set(0,-1,0),g.normalize();let v=Math.abs(g.y)>.96?D(1,0,0):u,m=v.clone().cross(g).normalize(),p=g.clone().cross(m);d&&(f+=l[d].distanceTo(l[d-1]));for(let y=0;y<=n;y++){let x=y/n*6.2832,_=Math.cos(x),b=Math.sin(x);h.copy(m).multiplyScalar(_).addScaledVector(p,b);let w=d*(n+1)+y;o.setXYZ(w,h.x,h.y,h.z),a.setXYZ(w,l[d].x+h.x*i,l[d].y+h.y*i,l[d].z+h.z*i),c.setXY(w,f*.1,y/n)}}a.needsUpdate=o.needsUpdate=c.needsUpdate=!0,this.e.visible=!0}},ki=(s,t,e=.4)=>n=>D(Q(s.x,t.x,n),Q(s.y,t.y,n)-e*4*n*(1-n),Q(s.z,t.z,n)),kn=class{constructor(t,e,n=.026){let i=this.g=new Vt,r=new mi([...Array(25)].map((o,c)=>{let l=c/24*6.2832*2;return D(Math.sin(l)*.085,.075+Math.sin(l*.5)*.018+c*.0012,Math.cos(l*.5)*.17)}),!1),a=new pt(new Ni(r,70,n,8),e);a.castShadow=!0,i.add(a),i.visible=!1,t.scene.add(i)}at(t,e,n){this.g.visible=n,this.g.position.copy(t),this.g.rotation.y=e}},ur=class{constructor(t,e="#E23B2E",n=.95,i=.55){let a=this.g=new hn(n,i,14,4);a.translate(n/2,0,0);let o=a.attributes.position;for(let c=0;c<o.count;c++)o.setY(c,o.getY(c)*(1-o.getX(c)/n*.94));this.b=o.array.slice(),this.l=n,this.e=new pt(a,t.solid(Ut(e,{roughness:.8,side:ne}),{key:"cloth"})),this.e.castShadow=!0}set(t,e,n=1){let i=this.g.attributes.position,r=this.b;for(let a=0;a<i.count;a++){let o=r[a*3],c=o/this.l,l=Math.sin(c*7.5-e*9)*.12*c*n+Math.sin(c*13-e*13)*.035*c;i.setXYZ(a,o*(1-.05*c),r[a*3+1]-c*c*.16*(1.2-n),l)}i.needsUpdate=!0,this.g.computeVertexNormals(),this.e.rotation.y=-t}};var pd=4.4,on=1.15,Gi=(s,t)=>-pd+Math.sin(s*.29+1)*.09+Math.sin(t*.21+s*.1)*.11-Y(-12,-60,t)*2.4,Vi={crew:{n:"צוות"},up:{n:"מבט מעל"},skip:{n:"סקיפר"}},kl={anchor:"עוגן",din:"דינגי",rope:"זורק",deck:"סיפון"},fd=(s,t,e)=>s.clone().lerp(t,e),jn=class{constructor(t,e={}){this.shot=0;let n=this.S=new(e.HD||cr)(t,e);if(this.o=e,this.R=An(5),this.yaw=this.pit=0,this.zoom=1,n.U.floor0.value=this.deep??-pd,n.sunDir.set(.7,.66,.3).normalize(),n.sun.intensity=5.6,this.w=e.w||1,this.ev=e.ev||0,this.plain!==!1){let i=new hn(170,110,90,70);i.rotateX(-Math.PI/2);let r=i.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),c=r.getZ(a)-53;r.setXYZ(a,o,Gi(o,c),c)}i.computeVertexNormals(),this.sand=new pt(i,Ul(n)),this.sand.receiveShadow=!0,n.scene.add(this.sand),this.hid=[this.sand]}else this.hid=[];n.mirror=i=>{for(let r of this.hid)r.visible=!i;this.P&&this.show(i?null:this.eyeP)},this.build(e),this.set(e.kind||"up",e.role)}bedAt(t,e){return Gi(t,e)}yachts(t){let e=this.S;this.nb=t.slice(0,this.o.low?4:6).map(([n,i,r,a,o,c,l=-1.5-i/2,h=0],f)=>{let u=dd(e,{L:i,B:r,hull:a,band:o,sail:c,mast:13.5+f%3*1.1,bimini:f%3?1:0});u.userData.p=[n,l,f,h],e.scene.add(u);let d=new ur(e,["#E23B2E","#2F6FB0","#F2B33D"][f%3],.8,.42);if(d.e.position.set(0,12.6+f%3*1.1,-i*.09),u.add(d.e),!h)for(let g of[-1,1]){let v=new Ye(e,.02,"#E9E2CF",12),m=D(n+g*1.9,on+.15,.42);this.H.userData.ring(n+g*1.9),v.set(ki(D(n+g*r*.36,1.25,-1.7),m,.1))}return{g:u,f:d}})}ours(t,e=1){let n=this.S,i=this.b=Ea();{let l=new Map;i.traverse(h=>{h.isMesh&&!l.has(h.material)&&l.set(h.material,h.material.userData.teak?n.solid(h.material,{key:"plank",col:"{float s=smoothstep(.40,.47,abs(fract(vO.x*8.)-.5));vec4 a=texture2D(tR,vO.xz*vec2(3.,.35)+floor(vO.x*8.)*.37);diffuseColor.rgb*=mix(1.,.30,s*step(abs(dFdx(vO.x))+abs(dFdy(vO.x)),.06))*(.78+.42*a.a);}"}):n.solid(h.material,{key:"boat",col:"diffuseColor.rgb*=.96+.06*texture2D(tR,vO.xz*.3+vO.y*.3).a;"})),h.isMesh&&(h.material.side||(h.material.side=0))}),Bn(i,n)}n.scene.add(i);let r=n.solid(Ut("#2A5C94",{roughness:.42}),{key:"boat"}),a=n.solid(Ut("#EFEDE6",{roughness:.9}),{key:"cloth"});this.fd=[];for(let[l,h]of t){let f=new Vt,u=Bl(n,r),d=h>-3?3.62:Q(3.62,3.05,(-h-3)/2);u.scale.setScalar(1.12),f.add(u,Yt(D(0,.44,0),D(-l*.13,1.55,0),.011,a,5)),Bn(f,n),f.position.set(l*d,.86,h),f.userData={q:l,y:.86},i.add(f),this.fd.push(f)}if(e)for(let l of[-1,1]){let h=new Vt,f=Bl(n,r);f.rotation.z=Math.PI/2,f.scale.setScalar(1.12),h.add(f,Yt(D(-.4,.05,0),D(-.4,.75,-.35),.011,a,5),Yt(D(.4,.05,0),D(.4,.75,-.35),.011,a,5)),Bn(h,n),h.position.set(l*2.62,.72,6.98),h.userData={y:.72},i.add(h),this.fd.push(h)}let o=n.solid(Ut("#DDE2E5",{roughness:.2,metalness:1}),{key:"boat"});if(i.add(Yt(D(-2.25,3.42,4.7),D(-2.25,6.9,4.7),.022,o,8)),this.fl=new ur(n,"#E23B2E",1.25,.66),this.fl.e.position.set(-2.25,6.5,4.7),i.add(this.fl.e),this.nb=this.nb||[],this.plain===!1)return;let c=n.solid(Ut("#E9E3D2",{roughness:.5}),{key:"boat"});n.scene.add(Yt(D(.4,on,9.4),D(.4,on+5.2,9.4),.045,c,10)),this.fq=new ur(n,"#2F6FB0",1.5,.8),this.fq.e.position.set(.4,on+4.75,9.4),n.scene.add(this.fq.e)}people(){this.o.low||this.alive();let t=this.S;this.P=[{shirt:"#E8641A",i:1,cap:1,pants:"#C9B88F",watch:1},{shirt:"#2A7F7A",i:2,pants:"#2B3A48",long:1},{shirt:"#F0BE3A",i:3,cap:"#20425F",pants:"#3B4A57"},{shirt:"#F3F0E6",i:0,cap:1,pants:"#22405A",collar:"#22405A",glass:1,beard:1,watch:1},{shirt:"#BD3463",i:0,pants:"#D8CDB4",hair:"#5A3A22",glass:1}].map(e=>new hr(t,e)),this.r1=new Ye(t,.026,"#F4F1E6",44),this.r2=new Ye(t,.026,"#F4F1E6",44),this.wr=[0,1].map(()=>new kn(t,this.r1.e.material,.017)),this.co=[0,1].map(()=>{let e=new Vt;for(let n=0;n<7;n++){let i=new pt(new rn(.17-.008*n,.014,8,30),this.r1.e.material);i.position.set(.019*(n-3),-.15-.006*(n%3),0),i.rotation.set(.1*(n%2),Math.PI/2+.09*(n-3)+.05*(n%2),0),i.castShadow=!0,e.add(i)}return Bn(e,t),t.scene.add(e),e})}gangway(){let t=this.S,e=this.gw=new Vt,n=t.solid(Ut("#C69A63",{roughness:.8}),{key:"cloth"}),i=t.solid(Ut("#D6DBDE",{roughness:.3,metalness:.9}),{key:"boat"}),r=new pt(new ce(.46,.045,2.9),n);r.position.z=1.45,e.add(r);for(let a of[-1,1])e.add(Yt(D(a*.25,0,0),D(a*.25,0,2.9),.028,i,6));for(let a=0;a<8;a++){let o=new pt(new ce(.44,.02,.03),i);o.position.set(0,.03,.2+a*.35),e.add(o)}e.add(Yt(D(.25,0,.3),D(.25,.85,.3),.014,i,6),Yt(D(.25,0,2.4),D(.25,.85,2.4),.014,i,6),Yt(D(.25,.85,.3),D(.25,.85,2.4),.012,i,6)),e.traverse(a=>{a.castShadow=a.receiveShadow=!0}),t.scene.add(Bn(e,t))}ground(t=165){let e=this.S;this.a=Dl(e),e.scene.add(this.a);let{g:n,m:i}=Nl(e,2);this.maxL=t,this.ch=new Qe(n,i,t);let r=new kt;for(let a=0;a<t;a++)this.ch.setColorAt(a,r.set(a*Bi%10<.9&&a>40?"#E0560E":"#BDC1C0"));this.ch.castShadow=!0,this.ch.frustumCulled=!1,e.scene.add(this.ch),this.hid.push(this.ch)}chain(t,e){let n=Math.min(this.maxL,Math.floor(t/Bi)),i=new Ot,r=new ue,a=D(0,1,0),o=D(0,0,0),c=e(0);for(let l=0;l<this.maxL;l++){if(l<n){let h=e((l+1)*Bi);o.copy(h).sub(c).normalize(),r.setFromUnitVectors(a,o),r.multiply(new ue().setFromAxisAngle(a,l%2*1.5708)),i.compose(c.clone().add(h).multiplyScalar(.5),r,D(this.fat||1,1.12,this.fat||1)),c=h}else i.makeScale(0,0,0);this.ch.setMatrixAt(l,i)}this.ch.instanceMatrix.needsUpdate=!0}anchorAt(t,e,n,i,r,a,o){let l=a-5.12-.4,h=ie((t-e)/(n-e)),f=this.bedAt(0,l)+.44,u=o(0,1.95,-5.12),d=t<e?1.95-.55:Q(1.95-.55,f,h<.14?h*h/.14*.9:Q(.126,1,(h-.14)/.86)),g=Q(0,-1.25,Y(e-.1,e+.4,t))*(1-Y(n-.05,n+.5,t)),v=Y(i-4.2,i-1.6,t);this.a.position.set(0,d-v*.3-(t>n?.17*Y(n,n+.4,t)*(1-v):0),t<e?u.z-.4:l),this.a.rotation.set(g+v*.28,0,1.1*Y(n-.2,n+.5,t)*(1-v),"YXZ"),this.a.updateMatrixWorld();let m=this.a.userData.eye.clone().applyMatrix4(this.a.matrixWorld),p=Math.max(.02,u.z-m.z),y=Math.min(m.y,f+.2),x=u.y-y;if(t<n){let A=u.distanceTo(m);return this.chain(A,P=>m.clone().lerp(u,P/Math.max(.01,A)))}let _=x+p,b=Math.hypot(p,x)*1.045,w=Q(_,Math.min(_,b),Y(i-3.7,i,t)*.55+.45*r),E=Fl(w,p,x);this.chain(w,A=>{let[P,M]=E(A),S=m.z+P,C=this.bedAt(0,S)+.035;return D(m.x*(1-ie(A)),Math.max(C,y+M-(M<.05?.2:0)),S)})}size(t,e,n=1){this.S.size(t,e,n)}set(t,e){let n=this.S.cam,i=this.constructor.ROLE||["rope"];this.kind&&this.shot&&(this.cut={p:n.position.clone(),q:n.quaternion.clone(),f:n.fov,at:this.S.time.value,wet:n.position.y<0}),this.kind=t,this.role=e&&i.includes(e)?e:this.role||i[0],this.sunny();let r=t==="up";for(let a of[this.r1,this.r2,this.r3,this.r4])a&&(a.r=r?.017:.0115)}sunny(){let t=this.ev||0;this.S.hour(t,t>.5?this.EVE||[.72,.2,-.62]:this.SUN||[.42,.74,.42])}shoot(){let t=this.S,e=t.cam,n=this.cut,i=t.time.value;if(n){let r=Y(0,1.15,i-n.at),a=e.position.y<0;if(r>=1||i<n.at||n.wet!==a)this.cut=null;else{let o=n.p.distanceTo(e.position);e.position.lerpVectors(n.p,e.position.clone(),r),e.position.y+=Math.sin(r*Math.PI)*Math.min(2.6,o*.16),e.quaternion.slerpQuaternions(n.q,e.quaternion.clone(),r);let c=Q(n.f,e.fov,r);e.fov=c,e.updateProjectionMatrix(),this.eyeP=null,this.show(null)}}this.shot=1,t.focus(this.far1||8),t.draw(),n&&this.cut&&(e.fov=-1)}turn(){this.w*=-1,this.shot=0,this.cut=null}say(t){let e,n=this.lines(this.w);for(let i of n)(t>=i[0]||!e)&&(e=i);return e}place(t,e,n,i,r=0,a=0){let o=this.b;return o.position.set(t,e,n),o.rotation.set(r,i,a),o.updateMatrixWorld(!0),(c,l,h)=>D(c,l,h).applyMatrix4(o.matrixWorld)}wind(t,e){this.fl.set(e+this.b.rotation.y,t),this.fq?.set(e+.06,t+2);for(let{g:n,f:i}of this.nb){let[r,a,o,c]=n.userData.p;n.position.set(r+Math.sin(t*.5+o*2)*.04,Math.sin(t*.95+o*1.7)*.03,a),n.rotation.set(Math.sin(t*.9+o)*.005,c,Math.sin(t*.7+o*2.2)*.016),i.set(e+c+Math.sin(t*.6+o)*.1,t+o*1.3)}}fenders(t,e,n=t){this.fd.forEach((i,r)=>{let{q:a,y:o}=i.userData,c=Y(e+r%4*.32,e+1+r%4*.32,t);i.visible=c>.01,i.position.y=Q(o+1.35,o,c),i.rotation.z=a?-a*(1-c)*.9+Math.sin(n*1.7+r)*.02:0})}poses(t){this.live?.(t);let e=0,n=Math.sin(t*1.6)*.03,i=this.pose={hold:e?{l:[.8+n,-.16,.95],r:[.86+n,-.02,.82]}:{l:[.62,.1,1.05],r:[.55,.1,1]},idle:{l:[.06+n,.12,.25],r:[.06-n,.12,.25],look:Math.sin(t*.4)*.3},tie:{l:[.62,.02,.55],r:[.62+.12*Math.sin(t*6),.02,.55],lean:.85,crouch:.55,wide:.12},haul:r=>{let a=Math.sin(r*3.2);return{l:[.85+.25*a,.05,.85-.35*a],r:[.75-.25*a,.05,.95+.35*a],lean:-.1-.08*a,crouch:.22,wide:.14}}};if(e)for(let r of["hold","idle","tie"])i[r].wrist=.55;return i.throw=r=>r<-1.1?{...i.hold,lean:.04}:r<-.25?(a=>({l:[Q(.62,.8,a),.15,.7],r:[Q(.55,-1.05,a),Q(.1,.55,a),.35],twist:Q(0,-.55,a),lean:.02}))(Y(-1.1,-.25,r)):r<.12?(a=>({l:[Q(.8,.3,a),.2,.5],r:[Q(-1.05,1.75,a),Q(.55,.15,a),.1],twist:Q(-.55,.45,a),lean:Q(.02,.22,a),step:.2*a}))(Y(-.25,.12,r)):null,i.work=(r,a,o,c)=>i.throw(r-a)||(r<o+.2?{l:[.9,.15,.3],r:[1.2,.2,.2],lean:.1}:r<c-.7?i.haul(r):r<c+.5?i.tie:i.idle),i}quay(t,e,n,i,r,a,o,c=e){let l=Y(...r,e),h=Q(n,i,l),f=l>.02&&l<.98,u=Math.max(0,...a.map(v=>Y(v-.9,v-.1,e)*(1-Y(v+.2,v+.5,e)))),d=o.some(([v,m])=>e>v&&e<m),g=h>0?1:-1;return t.pose(f?{step:Math.sin(c*7)*.42,l:[Math.sin(c*7)*.5,.1,.4],r:[-Math.sin(c*7)*.5,.1,.4]}:u>.05?{l:[Q(.2,1.75,u),.12,.25],r:[Q(.2,1.85,u),.12,.2],lean:-.06}:d?this.pose.tie:e>a[0]-5&&e<a[0]-1?{l:[.1,.1,.3],r:[2.6,.35+Math.sin(c*5)*.25,.2]}:this.pose.idle),[h,f,d,g]}line(t,e,n,i,{T:r,t:a=r,h:o,c,k:l,cl:h,po:f,ph:u,side:d=1,end:g=.045}){let v=n.hand(1);if(e.visible=r<o,r<o){e.position.copy(v),t.set(ki(h,v.clone().add(D(0,-.12,0)),.55));return}let m=u.hand(1);if(r<c){let b=(r-o)/(c-o);return(!this[i]||r-o<.04)&&(this[i]=v.clone()),this.fly(t,h,this[i],m,b,.62,n.hand(0))}let p=Y(c+.15,c+.75,r),y=m.clone().lerp(f,p),x=Y(l-1,l,r),_=Q(.62,g,x)+.012*Math.sin(a*1.6);this.knot(t,h,y,f,p,_,d,r<l-.6?n.hand(0).lerp(n.hand(1),.5):null,Y(l-.9,l-.6,r))}fly(t,e,n,i,r,a,o){let c=e;o&&(c=o,t=(f=>({set:u=>f.set(d=>d<.16?ki(e,o,.16)(d/.16):u((d-.16)/.84))}))(t));let l=n.clone().lerp(i,r);l.y+=a*4*r*(1-r);let h=ie(n.distanceTo(i)/5,.6,1.6);return t.set(f=>{let u=c.clone().lerp(l,f);return u.y+=Math.sin(f*Math.PI)*(a*.9*r*(1-r)*4*(.3+f)-.3*(1-r)-.25*r*h)+Math.sin(f*19-r*9)*.06*(1-r*.5)*Math.sin(f*Math.PI),u.x+=Math.sin(f*13-r*7)*.1*Math.sin(f*Math.PI),u}),l}knot(t,e,n,i,r,a,o,c,l=0){let h=c?c.clone().lerp(e,l):e;c&&(t=(f=>({set:u=>f.set(d=>d<.14?ki(e,h,.16*(1-l))(d/.14):u((d-.14)/.86))}))(t)),t.set(f=>{if(f>.82&&r>.98){let d=(f-.82)/.18*6.6+(o>0?1:2),g=.155;return D(i.x+Math.cos(d)*g,i.y-.12-.018*d,i.z+Math.sin(d)*g)}let u=f/(r>.98?.82:1);return ki(h,r>.98?fd(i,h,.03).add(D(0,-.12,0)):n,a)(u)})}sterns(t,e,n,i,r){let a=this.w,[o,c,,,l]=this.P,h=this.pose,f=(v,m,p,y,x)=>{let _=n(m,p,y);v.at(_.x,_.y,_.z,x+i)},u=v=>m=>f(m,v*2.66,1.77,5.32,Math.PI),d=v=>n(v*2.67,1.8,5.35),g=v=>v>0?this.post.s:this.post.p;if((!r.a0||t<r.a0)&&(o.pose(t<r.h1-1.1?h.hold:h.work(t,r.h1,r.c1,r.k1)),u(a)(o)),(!r.b0||t<r.b0)&&(c.pose(t<r.k1-.6?h.hold:h.work(t,r.h2,r.c2,r.k2)),u(-a)(c)),!r.q0||t<r.q0){let[v,m,p,y]=this.quay(l,t,a*3.75,-a*3.75,[r.k1+.4,r.h2-.9],[r.c1,r.c2],[[r.c1+.3,r.k1-.5],[r.c2+.3,r.k2-.4]],e);l.at(v,on+.005,p?1.12:1.25,m?a>0?Math.PI/2:-Math.PI/2:p?y*.9:0)}this.line(this.r1,this.co[0],o,"e1",{T:t,t:e,h:r.h1,c:r.c1,k:r.k1,cl:d(a),po:g(a),ph:l,side:a,end:r.end}),this.line(this.r2,this.co[1],c,"e2",{T:t,t:e,h:r.h2,c:r.c2,k:r.k2,cl:d(-a),po:g(-a),ph:l,side:-a,end:r.end}),this.wr[0].at(d(a).add(D(0,-.02,0)),i,t>r.k1),this.wr[1].at(d(-a).add(D(0,-.02,0)),i,t>r.k2)}floorAt(t,e){return e>0?on:0}alive(){let t=this.S,e=[new Oi(t,26,[4.6,-2.1,-9],[2.6,.5,4]),new Oi(t,22,[-4.4,-1.7,-3.4],[1.6,.4,2.2],9)],n=new lr(t),i=[[{shirt:"#F2E3C6",i:1,pants:"#5B7F95",cap:1},-20,1,8.2,0],[{shirt:"#7FB7C9",i:2,pants:"#E9E1CC",hair:"#6B4F33"},-20.7,1,7.6,.4]].map(([r,a,o,c,l])=>({p:new hr(t,r),x:a,d:o,z:c,o:l}));this.live=r=>{if(e.forEach((a,o)=>a.set(r+o*7)),n.set(r),(this.nn=(this.nn||0)+1)&1)for(let{p:a,x:o,d:c,z:l,o:h}of i){let f=r*6.2+h;a.pose({step:Math.sin(f)*.42,l:[Math.sin(f)*.42,.1,.35],r:[-Math.sin(f)*.42,.1,.35],look:Math.sin(r*.6+h)*.3}),a.at(o+c*r*1.05,on+.005,l,c>0?-Math.PI/2:Math.PI/2)}}}helm(t,e,n){let i=this.P[3],r=t(1.15-.1*n,3.44,2.02-.05*n);i.pose({l:[Q(.92,.35,n),.1,.45],r:[Q(.35,-.55,n),.14,.4],twist:.25*n,look:.35*n}),i.at(r.x,r.y,r.z,e+n*2.55)}behind(t,e,n,i={}){let r=this.P[t];this.eyes(r,this.head(r),this.gaze(e,n,this.head(r)),i.light??13,i.side??1,i.back??(t===3?1.75:2.3),i.lift??(t===3?-.24:.5))}ramp(t,e,n){this.gw.visible=t>.01;let i=e(-n*2.62,1.34,6.45);this.gw.position.copy(i);let r=.75-i.z,a=ie(r/2.9,.8,1.25);this.gw.scale.z=a,this.gw.rotation.set(Q(-1.35,Math.atan2(i.y-(on+.16),r),t),0,0)}aim(t,e,n=13){let i=t.clone().sub(e),r=t.y>.3?1:0,a=i.length()*this.zoom*(1+.24*r),o=Math.atan2(i.x,i.z)+this.yaw,c=ie(Math.asin(i.y/i.length())+this.pit*.8+.17*r,this.low??-.1,1.4),l=D(e.x+Math.sin(o)*Math.cos(c)*a,e.y+Math.sin(c)*a,e.z+Math.cos(o)*Math.cos(c)*a);t.y>.3&&(l.y=Math.max(l.z>-.4?on+.9:.5,l.y)),this.far1=a,l.z>12.4&&(l.z=12.4);let h=this.S.cam;h.position.copy(l),h.lookAt(e),this.fov(this.wide||0),this.eyeP=null,this.show(null),this.S.light(D(e.x*.5,.5,ie(e.z+2,-40,-3)),n)}path(t,e,n){let i=$r(t,e);this.aim(D(i(1,0),i(1,1),i(1,2)),D(i(2,0),i(2,1),i(2,2)),n)}fov(t){let e=this.S.cam,n=e.aspect>1?44:52;Math.abs(e.fov-n-t)>.001&&(e.fov=n+t,e.updateProjectionMatrix())}show(t){for(let e of this.P)e.hide(e===t)}head(t){let e=t.stand;return D(e.x,e.y+1.66-.62*Math.min(1.2,e.c),e.z)}eyes(t,e,n,i=11,r=1,a=2.15,o=.42){let c=n.clone().sub(e),l=Math.max(.6,c.length()),h=Math.atan2(c.x,c.z)-this.yaw*.9,f=Math.asin(c.y/c.length()),u=ie((t===this.P[3]?Math.max(f*.55,-.17):f)-this.pit*.7,-1.35,1.2),d=D(Math.sin(h)*Math.cos(u),Math.sin(u),Math.cos(h)*Math.cos(u)),g=this.S.cam,v=ie((this.zoom-.55)/.45,0,1.6),m=a*v,p=m<.75;this.eyeP=p&&t?t:null,this.show(this.eyeP),g.position.set(e.x-Math.sin(h)*m+Math.cos(h)*r*.62*Math.min(1,v),e.y+o*Math.min(1,v),e.z-Math.cos(h)*m-Math.sin(h)*r*.62*Math.min(1,v)),g.position.y=Math.max(g.position.y,(this.floorAt?.(g.position.x,g.position.z)??0)+.55),g.lookAt(e.clone().addScaledVector(d,Math.max(l*(Math.abs(r)>1.1?.62:1),2.4))),this.far1=Math.max(4,l+m),this.fov(8),this.S.light(D(ie(e.x,-9,9),.5,ie(e.z,-40,-3)),i)}gaze(t,e,n){let i=0;for(;i<t.length-1&&e>=t[i+1][0];)i++;let r=t[i],a=t[i-1];if(!a)return r[1].clone();let o=Y(r[0],r[0]+(r[2]||.8),e);if(!n)return fd(a[1],r[1],o);let c=a[1].clone().sub(n),l=r[1].clone().sub(n),h=Math.atan2(c.x,c.z),f=(Math.atan2(l.x,l.z)-h)%6.2832;f>Math.PI&&(f-=6.2832),f<-Math.PI&&(f+=6.2832);let u=h+f*o,d=Q(Math.asin(c.y/c.length()),Math.asin(l.y/l.length()),o),g=Q(c.length(),l.length(),o);return D(n.x+Math.sin(u)*Math.cos(d)*g,n.y+Math.sin(d)*g,n.z+Math.cos(u)*Math.cos(d)*g)}end(){this.S.end()}};var Px=-9.1,Ix=-8.55,Kr=1.3,ti=3.1,Xi=11.2,Ra=12,fr=13,vn=14.6,Ca=17,Gl=18,Hi=19.2,Wi=20.8,Qn=22.6,jr=27.6,Qr=class extends jn{build(t){let e=this.S;this.H=dr(e,t),this.post=this.H.userData.post,this.yachts([[-7.35,11.6,3.7,"#F3F1EA","#24507A","#24507A"],[7.45,12.4,3.9,"#F5F3EC","#7A2F2A","#E9E1CC"],[-12.4,10.4,3.5,"#1F3E5C","#E9E1CC","#E9E1CC"],[12.6,11,3.6,"#F3F1EA","#2F7F78","#2F7F78"],[-17.6,12.6,3.9,"#F3F1EA","#24507A","#A8432F"],[17.8,10.8,3.6,"#EDE7D8","#3A3A3A","#24507A"]]),this.ours([[-1,-1.5],[-1,.7],[-1,2.9],[1,-1.5],[1,.7],[1,2.9]]),this.people(),this.gangway(),this.ground()}lines(t){let e=t>0?"ימין":"שמאל";return[[0,"הסקיפר: ״נכנסים אחורה. כולם לעמדות!״"],[Kr-.1,"״עוגן למטה!״ הרחק מהרציף, מול המקום שלנו."],[ti+.4,"נסוגים לאט, והשרשרת יוצאת איתנו."],[6.4,"פנדרים בצדדים ומאחור, לפני שמתקרבים לשכנים."],[9.4,`הדגל מראה: הרוח מ${e}.`],[Ra-.9,`לכן חבל ${e} ראשון. זורקים מעל מי שמחכה.`],[fr+.3,"מי שעל הרציף מעביר אותו סביב העמוד, ואנחנו מותחים."],[vn+.4,"צד הרוח קשור. עכשיו החבל השני."],[Hi+.3,"העוגן מושך מלפנים, והחבלים מחזיקים מאחור."],[Qn-.3,"קשורים! רק עכשיו מורידים את הכבש.","ok"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P;n.time.value=e,this.poses(e);let a=this.Z0??-37,o=Y(ti,Xi,t),c=Y(Hi,Wi,t),l=Q(Q(a,Px,o),Ix,c),h=Y(7,fr+.4,t)*(1-Y(fr+.6,vn,t)),f=-i*.62*h,u=this.place(f,Math.sin(e*1.05)*.025,l,i*.035*h,Math.sin(e*1.05+.6)*.004,Math.sin(e*.8)*.007),d=this.b.rotation.y,g=(i>0?Math.PI:0)+Math.sin(e*.7)*.13+i*.22;this.wind(e,g),this.fenders(t,6.3,e),this.anchorAt(t,Kr,ti,Xi,c,a,u);let v=(b,w,E,A,P)=>{let M=u(w,E,A);b.at(M.x,M.y,M.z,P+d)},m=this.pose,p=r[0],y=r[1],x=r[4];r[2].pose(t<ti+.5?{l:[.35,.1,.4],r:[1.05,.05,.1],lean:.32,nod:.3}:t<Xi?{l:[.1,.12,.3],r:[1.5+Math.sin(e*2)*.05,.5,.1],lean:.1,nod:.15,twist:-.25}:m.idle),v(r[2],.72,1.93,-4.15,0);let _=Y(3,4,t)*(1-Y(Wi,Qn,t));if(this.helm(u,d,_),this.sterns(t,e,u,d,{h1:Ra,c1:fr,k1:vn,h2:Ca,c2:Gl,k2:Hi}),this.ramp(Y(Qn-1.2,Qn,t),u,i),n.U.wash.value.set(f,l,Y(ti,ti+.8,t)*(1-Y(Xi-.4,Xi+.8,t))+.55*Y(Wi-1.2,Wi-.7,t)*(1-Y(Wi,Wi+.8,t)),0),this.kind==="skip")return this.behind(3,[[0,u(0,1,-16)],[3,D(0,1.4,1),1.6],[6.2,u(-i*4.4,1,4)],[8,u(i*4.4,1,4)],[9.4,u(-2.25,6,4.7),.8],[11,u(i*3.2,1.4,9),.9],[vn+.6,D(0,1.4,2),1],[Ca-.6,u(-i*3.2,1.4,9),.9],[Hi+.5,u(0,.8,-14),1.6],[Qn-.6,D(0,1.6,3),1.6]],t),this.shoot();if(this.kind==="crew"&&this.role==="anchor")return this.behind(2,[[0,u(0,.9,-11)],[Kr-.6,u(0,.3,-6.7),.7],[ti+1,u(0,-.4,-9.5),1.2],[Xi+.2,u(i*3.6,2,7),1.6],[vn+1,u(0,.2,-10),1.6],[Hi-.6,u(0,-.2,-8.5),1],[Qn,u(0,1.4,-14),1.6]],t),this.shoot();if(this.kind==="crew"){let b=Y(vn+.5,vn+1.7,t),w=this.head(p).lerp(this.head(y),b);w.y+=Math.sin(b*Math.PI)*.25;let E=this.head(x).add(D(0,-.85,0)),A=b>.5?-i:i;return this.eyes(b>.5?y:p,w,this.gaze([[0,D(0,2.2,2)],[6.2,u(i*4.3,.2,2.5)],[7.9,D(i*1.5,1.4,0)],[9.3,u(-2.25,6.3,4.7),.6],[10.6,E,.7],[fr+.5,D(i*3.2,1.5,.7),.5],[vn-.9,u(i*2.67,1.2,7),.6],[vn+.5,D(0,1.6,1.2),.6],[vn+1.5,E,.7],[Gl+.5,D(-i*3.2,1.5,.7),.5],[Hi-.9,u(-i*2.67,1.2,7),.6],[Hi+.8,D(0,1.7,3),.9],[Qn-1.4,u(-i*2.4,1.1,8.2),.8],[Qn+1.2,D(-i*1,3.2,12),1.4]],t,w),13,Q(i,-i,b)*1.6,1.75,-.02),this.shoot()}this.path([[0,[13,9.5,-54],[0,1.2,-31]],[Kr+.2,[6.4,3,-47.5],[0,.7,-41.6]],[ti+.6,[9.8,4.2,-44],[0,1.2,-34]],[7,[i*9.2,3.4,-29],[i*1.4,1.5,-21]],[9.2,[i*4.2,3.3,3.8],[i*.1,3.9,-13]],[Xi,[i*7.4,3.3,4.6],[i*2.6,2.3,-3.8]],[Ra+.4,[i*9,3.2,3.4],[i*3.1,2.15,-1.5]],[vn+.1,[i*8.2,3,3.6],[i*3,1.85,-1.3]],[(vn+Ca)/2,[i*.6,4.3,7.4],[0,2,-3.6]],[Ca-.2,[-i*7.6,3.3,4.8],[-i*2.8,2.1,-1.8]],[Hi,[-i*8.4,3,3.5],[-i*3,1.85,-1.3]],[Wi+.4,[-i*8,4.4,5.4],[-i*1.2,1.6,-4.4]],[Qn+.7,[-i*6.8,3.7,4.4],[-i*1.8,1.5,-2.6]],[(Qn+jr)/2+.3,[-i*11.6,10.4,-9.5],[0,1.2,-6.5]],[jr,[-i*9.5,8.6,-27.5],[0,1,-7.5]]],t,Q(13,17,Y(Wi,jr,t))),this.shoot()}};Object.assign(Qr,{KIND:Vi,ROLE:["anchor","rope"],views:1,ENTER:{anchor:.4,rope:9.6},END:jr,STOPS:[.7,2.2,7.2,10.4,12.6,17.7,22.9,27.2],AT:{hit:ti,in:Kr+.5,go:0,pull:vn-.8,lay:[ti+.4,Xi-1],more:[[Ra,"call"],[fr+.6,"cleat"],[Gl+.6,"cleat"]]},first:"up",title:"נכנסים למרינה",wait:"נכנסים למרינה",warm:[2,9,13,jr+1]});var Lx=-27,Dx=-8.7,Ux=-9.1,_s=-31,to=1,eo=7.8,no=8.8,io=9.8,ys=11.2,Pa=12.6,Vl=13.6,Ms=14.9,Ve=15.7,Cn=16.8,Tn=17.4,pr=21.2,yn=21.6,bs=25,Mn=25.9,ei=1.5,_n=28.2,mr=30.2,Ia=33.6,Nx=(s,t,e,n)=>{let i=new ce(s,t,e,22,14,22).toNonIndexed(),r=i.attributes.position,a=D(0,0,0),o=[s/2,t/2,e/2];for(let l=0;l<r.count;l++){a.fromBufferAttribute(r,l);let h=a.toArray(),f=.13,u=h.map((y,x)=>Math.sign(y)*Math.max(0,Math.abs(y)-o[x]+f)),d=Math.hypot(...u)||1,g=h.map((y,x)=>Math.sign(y)*Math.min(Math.abs(y),o[x]-f)+u[x]/d*Math.min(d,f)),v=Math.sin(g[0]*5+n)*Math.sin(g[1]*6+1)*Math.sin(g[2]*5.5+n*2)*.05+Math.sin(g[0]*17+g[2]*13)*Math.sin(g[1]*19+n)*.014,m=Math.max(0,Math.sin(g[0]*3.1+n)*Math.sin(g[2]*2.7+g[1]*3)-.55)*.16*(d>.02?1:0),p=1+v-m;r.setXYZ(l,g[0]*p,g[1]*p,g[2]*p)}i.deleteAttribute("uv"),i.deleteAttribute("normal");let c=ad(i,.001);return c.computeVertexNormals(),c},so=class extends jn{build(t){let e=this.S;this.H=dr(e,t),this.post=this.H.userData.post,this.yachts([[-7.35,11.6,3.7,"#F3F1EA","#24507A","#24507A"],[7.45,12.4,3.9,"#F5F3EC","#7A2F2A","#E9E1CC"],[12.6,11,3.6,"#F3F1EA","#2F7F78","#2F7F78"],[-12.4,10.4,3.5,"#1F3E5C","#E9E1CC","#E9E1CC"],[-17.6,12.6,3.9,"#F3F1EA","#24507A","#A8432F"],[17.8,10.8,3.6,"#EDE7D8","#3A3A3A","#24507A"]]),this.ours([[-1,-1.5],[-1,.7],[-1,2.9],[1,-1.5],[1,.7],[1,2.9]]),this.people(),this.gangway();let n=e.solid(Ut("#8E8B7C",{roughness:1}),{key:"conc",col:"{vec4 a=texture2D(tR,vW.xz*.7+vW.y*.6),b=texture2D(tR,vW.xy*2.1);diffuseColor.rgb*=.55+.5*a.a+.2*b.b;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.15,.05),smoothstep(.40,.70,a.b+.25*smoothstep(-.2,.6,normalize(vNormal).y))*.85);vec4 e=texture2D(tR,vW.xz*4.3+vW.y*3.1);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.52,.44),smoothstep(.74,.80,e.b)*.7);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.16,.17),smoothstep(.66,.76,b.a)*.45);}",nor:"{vec2 r=texture2D(tR,vW.xz*1.6+vW.y*1.3).xy*2.-1.,r2=texture2D(tR,vW.xy*5.+vW.z*3.).xy*2.-1.;normal=normalize(normal+vec3(r*.55+r2*.45,0.));}"}),i=e.solid(Ut("#5B4A3A",{roughness:.8,metalness:.5}),{key:"iron"}),r=Gi(0,_s);this.block=D(0,r+.72,_s);let a=new Vt;for(let o of[0,-7.4,7.5]){let c=Gi(o,_s),l=new pt(Nx(1.7,1.1,1.7,o+3),n);l.position.set(o,c+.12,_s),l.rotation.y=o*.07+.12;let h=new pt(new ye(.05,.05,.3,10),i);h.position.set(o,c+.72,_s),a.add(l,h)}a.traverse(o=>{o.castShadow=o.receiveShadow=!0}),e.scene.add(a),this.hid.push(a),this.thin=[0,1].map(()=>new Ye(e,.012,"#C9BE93",40)),this.tail=[0,1].map(()=>new Ye(e,.012,"#A9A578",30)),this.fat=[0,1].map(()=>new Ye(e,.034,"#777350",56));for(let o of[...this.fat,...this.tail,...this.thin])this.hid.push(o.e);this.shell=new Qe(new Fn(.034,1),e.solid(Ut("#26282B",{roughness:.35}),{key:"boat"}),220),this.shell.castShadow=!0,this.shell.frustumCulled=!1,e.scene.add(this.shell),this.hid.push(this.shell);for(let o of[-7.35,7.45])for(let c of[-1,1]){let l=new Ye(e,.03,"#777350",30);l.set(ki(D(o+c*.35,1.15,-13),D(o*1.01+c*.2,Gi(o,_s)+.8,_s),.5)),this.hid.push(l.e)}this.wb=[0,1].map(()=>new kn(e,this.fat[0].e.material,.03)),this.H.userData.ring(1.35),this.H.userData.ring(-1.35)}lines(t){let e=t>0?"ימין":"שמאל";return[[0,"הסקיפר: ״כאן יש מורינג, אז לא מורידים עוגן.״"],[to+1.6,"נסוגים לאט אל הרציף. הפנדרים כבר בחוץ."],[no-1.4,`קודם מאחור: חבל ${e}, בצד הרוח.`],[ys+.2,"ומיד אחריו החבל השני. קושרים בלוז, עוד לא מותחים."],[Ve-.2,"עכשיו לוקחים מהרציף את החבל הדק."],[Tn-.1,"הולכים איתו לחרטום, והחבל עובר מחוץ למעקה. המדחף עומד."],[yn-.1,"מושכים עד שעולה החבל העבה. יש עליו צדפים, ולכן עובדים בכפפות."],[yn+2,"החבל העבה קשור לגוש בטון על הקרקעית, וזה מה שמחזיק מלפנים."],[Mn-.2,"קושרים אותו לברווז ועושים אותו דבר בצד השני."],[_n-.2,"כל החבלים קשורים. עכשיו מותחים ומשפרים."],[mr-.2,"קשורים! אפשר להוריד את הכבש.","ok"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P,a=this.kind==="crew";n.time.value=e,this.poses(e);let o=Y(to,eo,t),c=Y(_n,_n+1.4,t),l=Q(Q(Lx,Dx,o),Ux,Y(Mn,Mn+2,t))+.35*c,h=Y(5,io+.4,t)*(1-Y(io+.6,ys,t)),f=-i*.5*h,u=this.place(f,Math.sin(e*1.05)*.025,l,i*.03*h,Math.sin(e*1.05+.6)*.004,Math.sin(e*.8)*.007),d=this.b.rotation.y;this.wind(e,(i>0?Math.PI:0)+Math.sin(e*.7)*.13+i*.22),this.fenders(t,-1,e);let g=(w,E,A,P,M)=>{let S=u(E,A,P);w.at(S.x,S.y,S.z,M+d)},v=this.pose,m=r[0],p=r[1],y=r[4];r[2].pose({...v.idle,crouch:0}),g(r[2],0,2.16,-2.6,Math.PI*0);let x=Y(1,2,t)*(1-Y(Ms,Ve,t));this.helm(u,d,x),this.gw.visible=!1,n.U.wash.value.set(f,l,Y(to,to+.8,t)*(1-Y(eo-.4,eo+.8,t))+.45*Y(_n,_n+.4,t)*(1-Y(_n+1.2,_n+2,t)),0);let _=[i,-i],b=(w,E,A)=>{let P=Y(Tn,pr,A),M=Q(5.32,-4.75,P),S=E*(P<.12?Q(2.66,3.02,P/.12):P>.88?Q(3.02,2.62,(P-.88)/.12):3.02),C=1.77+.15*P,N=P>.02&&P<.98,R=Math.sin(A*6.2)*.34*(N?1:0),O=E>0?1:-1;if(A<Tn){let B=Y(Ve,Cn,A);return w.pose({l:[Q(.2,.85,B),.1,.25],r:[Q(.2,.95,B),.05,.2],lean:Q(0,.42,B),crouch:.25*B}),g(w,E*2.66,1.77,5.32,Math.PI)}if(A<yn-.2){let B=Y(Tn,Tn+.5,A);return w.pose({l:[.75,.05,.75],r:[.62,.12,.85],step:R,twist:-O*.35,lean:.08}),g(w,S,C,M,Q(Math.PI,0,B)*O)}let F=-O*.62;w.pose(A<bs?v.haul(A*1.25):A<Mn+.6?v.tie:v.idle),g(w,E*2.62,1.92,-4.75,A<bs?F*.6:(A<Mn+.6,0))};if(this.sterns(t,e,u,d,{h1:no,c1:io,k1:ys,h2:Pa,c2:Vl,k2:Ms,a0:Ve,b0:Ve+ei,q0:Ms+.3,end:Q(.3,.04,c)}),t>=Ve&&b(m,_[0],t),t>=Ve+ei&&b(p,_[1],t-ei),t>=Ms+.3){let w=Y(Ms+.3,Ve-.3,t),E=Y(Ve-.4,Ve+.5,t)*(1-Y(Cn-.1,Cn+.4,t)),A=Y(Cn+.3,Ve+ei-.05,t),P=Y(Ve+ei-.3,Ve+ei+.5,t)*(1-Y(Cn+ei-.1,Cn+ei+.4,t)),M=Q(Q(-i*3.75,i*1.9,w),-i*1.9,A),S=w<.98?1:A>.02&&A<.98?-1:0;y.pose(S?{step:Math.sin(e*7)*.42,l:[Math.sin(e*7)*.5,.1,.4],r:[-Math.sin(e*7)*.5,.1,.4]}:E+P>.05?{l:[Q(.2,1.15,E+P),.05,.2],r:[Q(.2,1.2,E+P),.05,.15],lean:.3*(E+P)}:v.idle),y.at(M,on+.005,.95,S?-S*i*Math.PI/2:0)}if(this.lines2(t,e,u,m,p,y),this.ramp(Y(mr-1.2,mr,t),u,i),this.kind==="skip")return this.behind(3,[[0,u(0,1,-14)],[1.2,D(0,1.4,1),1.6],[4,u(-i*4.4,1,4)],[5.6,u(i*4.4,1,4)],[no-1,u(i*3.2,1.4,9),.9],[Pa-.6,u(-i*3.2,1.4,9),.9],[Ms+.4,D(i*1.6,1.4,1),1],[Tn+.6,u(i*3.4,1.6,-3),1.4],[pr-.6,u(i*2.8,1.4,-8),1.2],[Mn+.8,u(-i*2.8,1.4,-8),1.3],[_n,u(0,1,-12),1.2],[mr-.4,D(0,1.6,3),1.6]],t),this.shoot();if(a){let w=this.head(m),E=this.head(y).add(D(0,-.85,0)),A=u(i*3.4,.3,-9.5);return this.eyes(m,w,this.gaze([[0,D(0,2.2,2)],[3.4,u(i*4.3,.2,2.5)],[4.9,D(i*1.5,1.4,0)],[no-1.4,E,.7],[io+.5,D(i*3.2,1.5,.7),.5],[ys-.9,u(i*2.67,1.2,7),.6],[ys+.4,u(-i*2.6,2.3,5.3),.7],[Vl,D(-i*3.4,1.9,1),.7],[Ve-1,D(i*1.9,1.3,.9),.7],[Tn-.1,u(i*3.6,1.5,-3),.8],[pr-1.4,u(i*3.6,.9,-8.5),1],[yn,A,.6],[bs-.2,u(i*2.7,1.7,-5.9),.5],[Mn+.7,u(-i*2.6,2.2,-5.2),.9],[_n,D(0,2.2,2),1.6]],t,w),13,i*Q(1.6,-1.45,Y(Tn-.4,Tn+1.4,t)),1.8,Q(-.02,.3,Y(Tn,pr,t))),this.shoot()}this.path([[0,[i*10.5,5.4,-40],[0,1.6,-24]],[4.4,[i*9.6,3.6,-20],[i*1,1.5,-12]],[eo,[i*7.4,3.3,4.6],[i*2.6,2.3,-3.8]],[ys+.1,[i*8.2,3,3.6],[i*3,1.85,-1.3]],[(ys+Pa)/2,[i*.6,4.3,7.4],[0,2,-3.6]],[Pa+.1,[-i*7.6,3.3,4.8],[-i*2.8,2.1,-1.8]],[Ms,[-i*7,3.3,4.9],[-i*2.2,1.9,-1.4]],[Ve,[i*7,3.5,6],[i*2.2,1.7,-.8]],[Tn+.2,[i*8.4,3.2,-1.6],[i*2.6,1.7,-4.2]],[pr,[i*8.6,3.3,-19.4],[i*2.4,1.5,-13]],[yn+1.4,[i*7.6,2.6,-20.4],[i*2.2,1.1,-14]],[yn+2.3,[i*6.6,-1.3,-29.5],[i*.8,-2.4,-24]],[Mn-.4,[i*4.4,-2.7,-36.4],[0,-3,-28]],[Mn+.5,[i*2.6,-2.3,-36.6],[0,-3.3,-30]],[Mn+1.8,[-i*7,3,-22.6],[-i*1.8,1.4,-14]],[_n,[-i*7.8,3.6,-20],[-i*1.6,1.5,-12]],[mr,[-i*8.4,5.4,5.4],[0,1.4,-7]],[mr+1,[-i*8.2,5,5.2],[0,1.4,-6]],[Ia,[-i*11,9.6,-29],[0,.6,-9]]],t,Q(13,17,Y(_n,Ia,t))),this.shoot()}lines2(t,e,n,i,r,a){let o=this.w,c=new Ot,l=new ue,h=0;[[o,0,i],[-o,ei,r]].forEach(([f,u,d],g)=>{let v=t-u,m=D(f*1.35,on+.15,.44),p=this.block.clone().add(D(f*.16,0,.06)),y=n(f*2.67,2.05,-5.35),x=m,_=Y(Ve-.1,Ve+.55,v),b=Y(Cn-.25,Cn+.05,v);a&&v>Ve-.1&&v<Cn+.1&&(x=m.clone().lerp(a.hand(1),_)),d&&v>Cn-.25&&(x=x.clone().lerp(d.hand(0),b));let w=Y(bs,Mn,v);d&&v>bs&&(x=d.hand(0).lerp(y,w)),this.wb[g].at(y.clone().add(D(0,-.09,0)),this.b.rotation.y,w>.97);let E=Y(yn,yn+1.5,v),A=Y(yn+1.4,bs,v)*.8+.2*Y(_n,_n+1.4,t),P=p.clone().sub(x),M=Math.hypot(P.x,P.z),S=Q(.8,0,Y(Tn,yn+1.5,v)*.55+.45*E),C=R=>{let O=x.clone().lerp(p,R),F=R*M,B=Gi(O.x,O.z)+.05,W=B+(x.y-B)*Math.exp(-Math.pow(F/Q(1.1,3.2,Y(pr,yn+1,v)),1.35)),q=O.y-Q(1.2,.3,A)*4*R*(1-R)*.5+Math.sin(e*1.05-R*2)*.02,V=(1-A)*Math.sin(R*17+g*2)*.42*Math.sin(R*3.14);return O.y=Q(Q(B,W,1-Y(.86,1,R)),Math.max(B,q),Y(0,.7,A))+(1-A)*Y(.9,1,R)*(p.y-B)*.9,O.x+=V,O.z+=V*.3,O};this.thin[g].e.visible=S>.01,S>.01&&this.thin[g].set(R=>C(R*S)),this.fat[g].set(R=>C(S+(1-S)*R));let N=v>Cn-.2;if(this.tail[g].e.visible=N,N){let R=C(Math.max(.02+.33*Y(yn+1,bs,v),S));this.tail[g].set(O=>{let F=m.clone().lerp(R,O),B=Gi(F.x,F.z)+.05;return F.y=Math.max(B,Q(F.y,Math.max(B,-1.9),Math.pow(Math.sin(O*3.14),.45))),F.x+=Math.sin(O*9+g)*.25*Math.sin(O*3.14),F})}for(let R=0;R<110;R++){let O=S+(1-S)*((R+.5)/110),F=C(O),B=R*2.4;F.x+=Math.cos(B)*.036,F.y+=Math.sin(B)*.036,l.set(Math.sin(B*3),Math.cos(B),Math.sin(B),1).normalize();let W=.55+.75*(Math.sin(R*7.7)*.5+.5);c.compose(F,l,D(W*.8,W*1.3,W*.8)),this.shell.setMatrixAt(h++,c)}}),this.shell.instanceMatrix.needsUpdate=!0}};Object.assign(so,{KIND:Vi,ROLE:["rope"],views:1,ENTER:{rope:7.4},END:Ia,STOPS:[.7,5.5,10.2,14,16.5,19.5,22.6,25.4,27.4,33.2],AT:{hit:-1,in:-1,go:0,pull:yn,lay:[to,eo-1],lay0:"wash",more:[[no,"call"],[io+.6,"cleat"],[Vl+.6,"cleat"],[Cn,"rope"],[Mn,"cleat"],[Mn+ei,"cleat"]]},first:"up",title:"נקשרים במורינג",wait:"נכנסים למורינג",warm:[2,9,24,Ia+1]});var Yi=8.6,vr=9,yi=10,bn=11.6,qi=13.2,ao=14.2,tn=15.6,ro=18.2,co=19.2,en=20.5,oo=24.2,lo=25.2,ws=26.5,gr=27.4,La=31,xr=[.4,-1.5,8.6,-8.6],Fx=.25,ho=class extends jn{build(t){let e=this.S;this.H=dr(e,{...t,posts:[-19,-13.5,13.5,19,...xr]}),this.po=xr.map(i=>D(i,on+.38,.62));let n=-Math.PI/2;this.yachts([[17.2,11.6,3.7,"#F3F1EA","#24507A","#24507A",-2.25,n],[-17.6,12.4,3.9,"#F5F3EC","#7A2F2A","#E9E1CC",-2.35,n],[31,11,3.6,"#1F3E5C","#E9E1CC","#2F7F78",-2.2,n],[-32,10.8,3.6,"#EDE7D8","#3A3A3A","#A8432F",-2.2,n]]),this.ours([[1,-5.55],[1,-4.55],[1,-2.3],[1,-.1],[1,2],[1,4.3]],0),this.people(),this.r3=new Ye(e,.026,"#F4F1E6",40),this.r4=new Ye(e,.026,"#F4F1E6",40),this.wr.push(new kn(e,this.r1.e.material,.017),new kn(e,this.r1.e.material,.017))}lines(t){return[[0,"הסקיפר: ״הפעם נעמדים עם הצד לרציף.״"],[1.5,"הרציף בצד ימין, אז כל הפנדרים בימין, בגובה הרציף."],[3.1,"שני פנדרים בחרטום: אחד בקצה ואחד בפינה שעליה הסירה מסתובבת."],[5.4,"מתקרבים לאט, בזווית קטנה. החרטום מגיע ראשון."],[vr-1,"החבל הראשון: מהחרטום אחורה. זה הספרינג הקדמי."],[yi+.8,"הספרינג עוצר את הסירה, והיא נצמדת לרציף."],[qi-1.1,"עכשיו מהירכתיים קדימה: הספרינג האחורי."],[tn+.3,"חבל חרטום, כדי שלא נתרחק מהרציף."],[en+.4,"וחבל ירכתיים, מאותה סיבה."],[gr-.3,"ארבעה חבלים, והסירה לא זזה. קשורים!","ok"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P;n.time.value=e,this.poses(e);let a=ie((t-.4)/(Yi-.4)),o=1-(1-a)*(1-a)*(1-a*.25),c=Y(Yi+.4,bn,t),l=Fx*(1-c)*(.6+.4*Y(1,5,t)),h=.16*Math.sin(Y(bn+.2,qi+1.2,t)*Math.PI),f=Q(-34,-.75,o)+.75*Y(Yi,yi+1,t)-h*2,u=Q(-15,-5.02,o)+Q(0,1.26,c),d=this.place(f,Math.sin(e*1.05)*.022,u,-Math.PI/2-l,Math.sin(e*1.05+.6)*.004,Math.sin(e*.8)*.006),g=this.b.rotation.y;this.wind(e,(i>0?Math.PI:0)+Math.sin(e*.7)*.13+i*.22),this.fenders(t,1.7,e);let v=(lt,gt,Mt,Pt,Ct)=>{let U=d(gt,Mt,Pt);lt.at(U.x,U.y,U.z,Ct+g)},m=this.pose,[p,y,,,x]=r,_=-Math.PI/2,b=d(2.67,2.02,-5.35),w=d(2.67,1.8,5.35);r[2].pose(m.idle),v(r[2],-.6,2.16,-2.5,-.5);let E=Y(.5,2,t)*(1-Y(gr-1,gr,t));r[3].pose({l:[.92,.1,.45],r:[.35,.12,.5],twist:-.35*E,look:-.5*E}),v(r[3],1.15,3.44,2.02,0),n.U.wash.value.set(0,-60,0,0);let A=(lt,gt=0)=>v(lt,2.45,1.9,-4.35,Q(Math.PI+.75,_+.35,gt)),P=(lt,gt=0)=>v(lt,2.62,1.77,4.75,Q(-.8,_-.3,gt));p.pose(t<vr-1.1?m.hold:t<tn+.8?m.work(t,vr,yi,bn):t<ro-1.1?m.hold:m.work(t,ro,co,en)),A(p,Y(tn,tn+1,t)),y.pose(t<qi-1.1?m.hold:t<en+.8?m.work(t,qi,ao,tn):t<oo-1.1?m.hold:m.work(t,oo,lo,ws)),P(y,Y(en+.6,en+1.6,t));let M=[xr[0]+.75,xr[1]-.75,xr[2]-.75,xr[3]+.75],S=[[bn-.2,qi-1],[tn-.1,ro-.9],[en-.1,oo-.9]],C=[yi,ao,co,lo],N=[bn,tn,en,ws],R=M[0],O=0;S.forEach(([lt,gt],Mt)=>{let Pt=Y(lt,gt,t);R=Q(R,M[Mt+1],Pt),Pt>.01&&Pt<.99&&(O=Math.sign(M[Mt+1]-M[Mt]))});let F=Math.max(...C.map(lt=>Y(lt-.9,lt-.1,t)*(1-Y(lt+.2,lt+.5,t)))),B=C.some((lt,gt)=>t>lt+.3&&t<N[gt]-.3),W=Math.sin(e*8);x.pose(O?{step:W*.45,l:[W*.5,.1,.4],r:[-W*.5,.1,.4]}:F>.05?{l:[Q(.2,1.75,F),.12,.25],r:[Q(.2,1.85,F),.12,.2],lean:-.06}:B?m.tie:t>4&&t<Yi-1?{l:[.1,.1,.3],r:[2.6,.35+Math.sin(e*5)*.25,.2]}:m.idle);let q=C.findIndex((lt,gt)=>t<N[gt]+.2),V=[-.75,.7,-.5,.5][Math.max(0,q)];x.at(R,on+.005,B?1.12:1.25,O?-O*Math.PI/2:B?[.9,-.9,-.9,.9][Math.max(0,q)]:V);let rt=(lt,gt,Mt,Pt,Ct,U,dt,tt,xt)=>this.line(lt,gt,Mt,Pt,{T:t,t:e,h:U,c:dt,k:tt,cl:xt,po:this.po[Ct],ph:x,side:1,end:.05}),_t=this.co[0],st=this.co[1],k={visible:0,position:D(0,0,0)};rt(this.r1,_t,p,"e1",0,vr,yi,bn,b),rt(this.r2,st,y,"e2",1,qi,ao,tn,w),t>tn+.8?rt(this.r3,_t,p,"e3",2,ro,co,en,b.clone().add(D(0,.02,0))):this.r3.set(()=>D(0,-9,0)),t>en+.8?rt(this.r4,st,y,"e4",3,oo,lo,ws,w.clone().add(D(0,.02,0))):this.r4.set(()=>D(0,-9,0));let et=[bn,tn,en,ws],yt=[b,w,b,w];if(this.wr.forEach((lt,gt)=>lt.at(yt[gt].clone().add(D(0,(gt>1?.035:0)-.05,0)),g,t>et[gt])),this.kind==="skip")return this.behind(3,[[0,d(0,1,-14)],[2,d(4.5,1.2,-7),1.4],[Yi-1.6,d(4.2,1.4,-6),1],[yi+.6,d(4,1.3,-4.4),.8],[qi-.6,d(4,1.3,5),1.6],[tn+.6,d(4,1.3,-7),1.8],[en+.6,d(4,1.3,6.5),1.8],[gr,d(5,2,-6),1.8]],t,{side:-1}),this.shoot();if(this.kind==="crew"){let lt=Y(bn+.4,bn+1.6,t)*(1-Y(tn+.3,tn+1.6,t))+Y(en+.4,en+1.8,t),gt=this.head(p).lerp(this.head(y),lt),Mt=this.head(x).add(D(0,-.8,0)),Pt=Ct=>this.po[Ct].clone().add(D(0,.5,.2));return gt.y+=Math.sin(lt*Math.PI)*.4,this.eyes(lt>.5?y:p,gt,this.gaze([[0,D(6,1.6,1)],[2.4,d(4.2,.3,-2.6)],[4.4,D(4,1.6,1.4)],[vr-1.6,Mt,.7],[yi+.5,Pt(0),.5],[bn-1,b.clone().lerp(Pt(0),.25),.6],[bn+.6,Mt,1],[ao+.5,Pt(1),.5],[tn-1,w.clone().lerp(Pt(1),.25),.6],[tn+.6,Mt,1],[co+.5,Pt(2),.5],[en-.9,b.clone().lerp(Pt(2),.3),.6],[en+.6,Mt,1],[lo+.5,Pt(3),.5],[ws-.9,w.clone().lerp(Pt(3),.3),.6],[ws+.6,D(3,2,1),1.4]],t,gt),13,-1),this.shoot()}this.path([[0,[-21,8.4,-37],[-33,1.4,-14]],[4.2,[1.5,3.6,5.8],[-10,2.4,-7]],[Yi,[10.4,3.2,4.8],[3.2,2.2,-2.4]],[yi+.2,[8.4,3,4.6],[2.6,2,-1.8]],[bn,[7,2.9,5],[1.6,1.9,-1.6]],[qi-.5,[-8,3,4.8],[-2.8,2,-1.6]],[tn,[-7.2,2.9,4.8],[-2.4,1.9,-1.6]],[ro-.4,[12.8,3.1,4.8],[6.2,2,-1.3]],[en,[12.2,3,4.8],[6.4,1.9,-1.1]],[oo-.5,[-13,3.1,4.8],[-6.4,2,-1.3]],[ws,[-12.2,3,4.8],[-6.4,1.9,-1.1]],[gr+.4,[-9,4.6,7.6],[-1.5,1.6,-1.6]],[La,[.6,7.4,9.6],[0,1.2,-2]]],t,Q(13,16,Y(gr,La,t))),this.shoot()}};Object.assign(ho,{KIND:Vi,ROLE:["rope"],views:1,ENTER:{rope:7.6},END:La,STOPS:[.8,2.8,6.6,9.6,11.4,14.8,19.8,25.8,30.6],AT:{hit:Yi+.5,in:-1,go:0,pull:bn-.8,lay:[.4,Yi-1],lay0:"wash",more:[[vr,"call"],[yi+.6,"cleat"],[ao+.6,"cleat"],[co+.6,"cleat"],[lo+.6,"cleat"]]},first:"up",title:"עומדים לצד הרציף",wait:"לונג סייד",warm:[2,9,16,La+1]});var md=(s,t)=>Math.sin(s*.31+1.3)*Math.cos(t*.27+.4)*.5+Math.sin(s*.83+t*.61)*.25+Math.sin(s*1.9-t*1.6+2)*.13,ni=s=>1.2+Math.sin(s*.21+.6)*1.1+Math.sin(s*.57)*.5-Math.pow(Math.max(0,Math.abs(s)-13)/9,1.7)*7,Gn=(s,t)=>{let e=t-ni(s),n=Y(12,30,Math.abs(s));if(e<0){let c=-e;return-(5.9*(1-Math.exp(-c*Q(.115,.26,n)))+Math.min(3.2,c*.03))+md(s*.7,t*.7)*.22*Y(0,6,c)}let i=Q(.16,.62,n),r=e*i+Math.pow(Math.max(0,e-Q(5.5,1.5,n)),1.05)*Q(.34,.22,n),a=17+7*Math.sin(s*.043+.8)+4*Math.sin(s*.11+t*.02);return a*(1-Math.exp(-r/a))+md(s,t)*Y(1,9,e)*1.1+Math.sin(s*.16+t*.09)*Y(8,26,e)*1.7};function gd(s,t={}){let e=new Vt,n=An(77);{let u=t.low?100:140,d=t.low?90:120,g=[],v=[];for(let y=0;y<=d;y++)for(let x=0;x<=u;x++){let _=x/u*2-1,b=y/d,w=Math.sign(_)*Math.pow(Math.abs(_),1.55)*130,E=b<.62?Q(-150,-14,Math.pow(b/.62,.62)):Q(-14,95,Math.pow((b-.62)/.38,1.7));if(g.push(w,Gn(w,E),E),x&&y){let A=y*(u+1)+x;v.push(A,A-u-2,A-1,A,A-u-1,A-u-2)}}let m=s.solid(new pe({color:"#fff",roughness:1,side:ne}),{key:"cove",env:.85,col:`vec3 wn=inverseTransformDirection(normalize(vNormal),viewMatrix);if(!gl_FrontFacing)wn=-wn;vec4 a=texture2D(tR,vW.xz*.033),b=texture2D(tR,vW.xz*.21),c=texture2D(tR,vW.xz*1.3),e=texture2D(tR,vW.xz*.52+.3);float h=vW.y,sl=clamp(wn.y,0.,1.);
    vec3 sand=vec3(.66,.565,.40)*(.82+.30*c.a),peb=mix(vec3(.62,.58,.50),vec3(.40,.37,.32),smoothstep(.35,.75,c.b))*(.75+.5*c.a),lime=mix(vec3(.62,.585,.51),vec3(.36,.33,.28),b.a*.8)*(.62+.62*c.a),soil=mix(vec3(.36,.25,.15),vec3(.52,.44,.30),b.b),bush=mix(vec3(.055,.105,.035),vec3(.15,.19,.075),c.b*.8+e.a*.3);
    float weed=smoothstep(.60,.70,a.b*.6+b.b*.45)*smoothstep(-1.6,-3.0,h)*.92;vec3 g=mix(sand,vec3(.055,.085,.045)*(.6+c.a),weed);float st=smoothstep(.62,.40,sl);g=mix(g,lime*.8,st*step(h,0.));
    vec3 up=mix(peb,lime,smoothstep(.55,1.6,h+b.a*1.2));float gr=smoothstep(2.0,4.2,h+a.b*2.2)*smoothstep(.52,.72,sl+e.b*.25)*smoothstep(.20,.44,e.b*.65+b.a*.45);up=mix(up,soil,smoothstep(1.8,3.6,h)*.6*smoothstep(.5,.8,sl));up=mix(up,bush,gr);
    diffuseColor.rgb=mix(g,up,smoothstep(-.12,.10,h));diffuseColor.rgb*=mix(1.,.52,smoothstep(.28,.02,abs(h-.04)));`,nor:"normal=normalize(normal+vec3((c.xy*2.-1.)*.30+(b.xy*2.-1.)*.18,0.));",rough:"roughnessFactor=mix(1.,.35,smoothstep(.22,.02,abs(vW.y-.05)));"}),p=new pt(Ae(g,v),m);p.receiveShadow=!0,e.add(p)}let i=s.solid(new pe({color:"#D8D0BD",roughness:.95}),{key:"rock",env:.85,col:"{vec4 a=texture2D(tR,vW.xz*.45+vW.y*.37),b=texture2D(tR,vW.xy*1.4+vW.z*.8);diffuseColor.rgb*=(.42+.52*a.a)*(.70+.5*b.a);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.36,.18)*(.5+b.a),smoothstep(.55,.8,a.b)*.35);float w=smoothstep(.30,.05,vW.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.095,.055)*(.5+b.a),w*.80);}",nor:"{vec2 r=texture2D(tR,vW.xy*.9+vW.z*.6).xy*2.-1.;normal=normalize(normal+vec3(r*.55,0.));}",rough:"roughnessFactor=mix(.95,.30,smoothstep(.30,.05,vW.y));"}),r=(u,d=3)=>{let g=new Fn(1,d),v=g.attributes.position;for(let m=0;m<v.count;m++){let p=D(v.getX(m),v.getY(m),v.getZ(m)),y=1+.17*Math.sin(p.x*3.1+u)*Math.cos(p.y*2.7+u*2)+.12*Math.sin(p.z*5.3+u*3+p.x*2)+.05*Math.sin(p.y*11+p.x*9+u),x=Math.round(y*7)/7*.55+y*.45;v.setXYZ(m,p.x*x,p.y*x,p.z*x)}return g.computeVertexNormals(),g},a=new Ot,o=new ue;for(let u=0;u<4;u++){let d=t.low?26:44,g=new Qe(r(u*1.7+.4,2),i,d);for(let v=0;v<d;v++){let m=n()*2-1,p=Math.sign(m)*(3+Math.pow(Math.abs(m),.8)*27),y=n(),x=Y(9,20,Math.abs(p)),_=Q(.18,.62,y*y)*(1+x*1.9),b=ni(p)+(n()*3.6-1.9)*(1+x*.6)-x*.6;o.set(n()-.5,n()*2-1,n()-.5,1).normalize();let w=Math.abs(Math.abs(p)-8.6)<2.3?.45:1;a.compose(D(p,Gn(p,b)+_*.18,b),o,D(_*(1+n()*.5)*w,_*(.62+n()*.4)*w,_*(1+n()*.4)*w)),g.setMatrixAt(v,a)}g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,e.add(g)}let c=[-1,1].map(u=>{let d=u*8.6,g=ni(d)+.35,v=Gn(d,g),m=new Vt,p=new pt(r(u+3.2,4),i);p.scale.set(.6,.92,.58),p.position.y=.5,p.rotation.y=u;let y=new pt(r(u+5,3),i);y.scale.set(1.35,.42,1.15),y.position.set(u*.2,-.02,.25),m.add(p,y),m.position.set(d,v,g),m.traverse(E=>{E.castShadow=E.receiveShadow=!0}),e.add(m);let x=Array(32).fill(.3),_=p.geometry.attributes.position;m.updateMatrixWorld(!0);let b=D(0,0,0);for(let E=0;E<_.count;E++)if(b.fromBufferAttribute(_,E).applyMatrix4(p.matrixWorld),Math.abs(b.y-v-.62)<.2){let A=Math.floor((Math.atan2(b.z-g,b.x-d)/6.2832+1)%1*32),P=Math.hypot(b.x-d,b.z-g);x[A]=Math.max(x[A],P)}let w=D(d,v+.62,g);return w.R=E=>{let A=(E/6.2832%1+1)%1*32,P=Math.floor(A),M=A-P;return Q(Math.max(x[P%32],(x[(P+31)%32]+x[(P+1)%32])/2),Math.max(x[(P+1)%32],(x[P%32]+x[(P+2)%32])/2),M)+.02},w}),l=new vs(n),h=(u,d)=>d>ni(u)+13,f=(u,d,g)=>{let v=Gn(u,d)-.2,m=(n()-.5)*.5,p=["#5E7C38","#68863E","#4F6E33"][Math.floor(n()*3)],y=h(u,d);l.trunk(u+m*.5,v,d,.06*g,.15*g,3.6*g,-m*.28,"#8A6A4E");for(let x=0;x<7;x++){let _=x*2.4+n(),b=x?1*g*(.6+n()*.5):0;l.blob(u+m+Math.cos(_)*b,v+(3.45+x%3*.44+n()*.3)*g,d+Math.sin(_)*b,(.86-.05*x)*g,p,{kind:2,flat:.58,n:t.low||y?13:24,size:y?.95:.72})}};for(let u=0;u<(t.low?22:88);u++){let d=n()*2-1,g=d*56,v=ni(g)+5+n()*34+Math.abs(d)*3;f(g,v,1+n()*.7)}f(-13.5,ni(-13.5)+4.2,1.15),f(12.8,ni(12.8)+4.4,1.3),f(4.6,ni(4.6)+9,1.2);for(let u=0;u<(t.low?80:420);u++){let d=(n()*2-1)*54,g=ni(d)+3.4+Math.pow(n(),1.2)*40,v=.35+n()*.75;l.blob(d,Gn(d,g)+v*.12,g,v,["#667A3C","#7A8A48","#587238","#87884C","#657F3E"][u%5],{flat:.66,n:h(d,g)?9:20,size:h(d,g)?.9:.66})}e.add(l.mesh(zl(s)));{let u=new Me,d=-17,g=ni(-17)+17,v=Gn(d,g)-.6;u.box(4.2,3.4,5.6,"#FBF8F1",d,v,g),u.add(new ye(1.35,1.35,.9,20),"#FBF8F1",d,v+3.8,g),u.add(new de(1.42,24,12,0,6.2832,0,1.5708),"#2F6FB0",d,v+4.2,g),u.box(.08,.8,.08,"#fff",d,v+5.6,g),u.box(.42,.08,.08,"#fff",d,v+6.05,g),u.box(.9,1.8,.1,"#2C6E9B",d,v,g-2.84),e.add(u.mesh(s.solid(new pe({vertexColors:!0,roughness:.9}),{key:"plain"})))}return s.scene.add(e),e.userData.ties=c,e}function xd(s){let t=new Vt,e=s.solid(Ut("#C9CED0",{roughness:.5}),{key:"boat"}),n=s.solid(Ut("#4A5357",{roughness:.8}),{key:"boat"}),i=s.solid(Ut("#23282B",{roughness:.35}),{key:"boat"}),r=s.solid(Ut("#B98F5C",{roughness:.7}),{key:"boat"}),a=g=>[D(g*.66,.3,1.42),D(g*.67,.3,.9),D(g*.67,.31,0),D(g*.62,.34,-.75),D(g*.36,.42,-1.33),D(0,.47,-1.55)];for(let g of[-1,1]){t.add(xn(a(g),.215,e,30,14));let v=new pt(new de(.215,14,10),e);v.scale.z=1.5,v.position.set(g*.66,.3,1.42),t.add(v),t.add(xn(a(g).map(m=>m.clone().add(D(g*.17,.1,0))),.02,n,26,6))}let o=De(.52,-1.15,1.25,.1,.16,.35,n);t.add(o);let c=new pt(new ce(1,.42,.06),r);c.position.set(0,.36,1.27),t.add(c);let l=new pt(new ce(1.12,.05,.26),r);l.position.set(0,.46,.3),t.add(l);let h=new Vt,f=new pt(new gi(.13,.14,6,14),i);f.scale.set(.95,1,1.35),f.position.set(0,.8,.1);let u=new pt(new ce(.1,.72,.16),i);u.position.set(0,.34,.1);let d=new pt(new ye(.09,.09,.05,12),i);return d.rotation.x=Math.PI/2,d.position.set(0,-.08,.18),h.add(f,u,d,Yt(D(0,.72,0),D(0,.74,-.48),.022,i,8)),h.position.set(0,0,1.33),t.add(h),t.traverse(g=>{g.castShadow=g.receiveShadow=!0}),s.scene.add(Bn(t,s)),t}var vd=-47,Ox=-17.6,uo=1.4,si=3.4,Mi=11,an=11.8,Zi=16,un=18.6,dn=22.6,$i=24.6,Ss=25,Es=29,Vn=31.2,ii=34.8,cn=36.4,As=42,ri=class extends jn{bedAt(t,e){return Gn(t,e)}build(t){let e=this.S;this.G=gd(e,t),this.ties=this.G.userData.ties,this.ours([],0),this.people(),this.ground(),this.dg=xd(e),this.y1=new Ye(e,.022,"#EDB92A",90),this.y2=new Ye(e,.022,"#EDB92A",90),this.wy=[0,1].map(()=>new kn(e,this.y1.e.material,.016)),this.kn=[0,1].map(()=>{let n=new Vt;for(let i=0;i<3;i++){let r=new pt(new rn(.05,.021,8,18),this.y1.e.material);r.rotation.set(i*.9,i*1.3,.4),r.position.set((i-1)*.03,i%2*.02,0),n.add(r)}return n.traverse(i=>{i.castShadow=!0}),e.scene.add(n),n}),this.pile=new Vt;for(let n=0;n<9;n++){let i=new pt(new rn(.25+n%3*.035,.022,7,28),this.y1.e.material);i.rotation.set(Math.PI/2+(n%2-.5)*.08,(n%3-1)*.05,0),i.position.set((n%3-1)*.02,.19+n*.034,-.55),i.castShadow=!0,this.pile.add(i)}this.dg.add(this.pile);for(let n of[this.r1,this.r2])n.e.visible=!1;for(let n of this.co)n.visible=!1}set(t,e){super.set(t,e);for(let n of[this.y1,this.y2])n&&(n.r=t==="up"?.021:.014)}alive(){let t=this.S,e=[new Oi(t,26,[5.2,-2.4,-13],[3,.6,4]),new Oi(t,22,[-6,-1.6,-6],[2.4,.4,2.4],9)],n=new lr(t,4,[0,15,-16],13);this.pod=new Aa(t),this.live=i=>{e.forEach((r,a)=>r.set(i+a*7)),n.set(i)}}dolphins(t,e){let n=this.pod;if(!n)return;let i=this.w;if(t<8.5)return n.set(t+.5,D(i*9.2,0,-64),-Math.PI/2);if(t<cn-1)return n.off();t<As?this.tE=null:this.tE??(this.tE=e);let r=t-cn+1+(this.tE!=null?e-this.tE:0),a=Math.floor(r/13),o=r%13,c=a%2,l=i>0?Math.PI+.55:-.55,h=-i*.85,f=.52,u=c?12:-3;n.set(o,D(-i*10.5+h*u,0,-27.5+f*u),c?l+Math.PI:l)}floorAt(t,e){return Math.max(0,Gn(t,e))}lines(t){let e=t>0?"ימין":"שמאל";return[[0,"הסקיפר: ״עוצרים כאן. עוגן ושני חבלים לסלעים.״"],[uo-.1,"״עוגן למטה!״ הרחק מהחוף, על חול בהיר."],[si+.5,"נסוגים לאט אל החוף, והשרשרת יוצאת."],[8.2,`הדגל מראה: הרוח מ${e}. שם יהיה החבל הראשון.`],[an-.2,"כל החבל כבר בדינגי, והדינגי יוצא אל הסלע."],[Zi-.2,"קודם הסלע: מקיפים אותו נמוך וקושרים בקשר הצלה."],[un+.1,"ועכשיו חוזרים עם הקצה אל הסירה."],[dn-.1,"מותחים וקושרים. צד הרוח מחזיק!"],[Ss-.1,"החבל השני, באותה דרך."],[Es+.2,"מקיפים, קושרים וחוזרים עם הקצה."],[ii-.1,"מותחים גם אותו, עד שהסירה עומדת ישר."],[cn+.3,"המנועים כבויים, והסקיפר אומר: ״אפשר לקפוץ!״","ok"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P,a=this.kind==="crew";n.time.value=e,this.poses(e),this.dolphins(t,e);let o=Y(si,Mi,t),c=Y(dn,$i,t),l=Y(ii,cn,t),h=Y(7,an+3,t)*(1-c),f=Q(vd,Ox,o)+.25*l-0,u=-i*1.5*h+i*.25*c*(1-l),d=this.place(u,Math.sin(e*1.05)*.03,f,i*(.085*h-.02*c*(1-l)),Math.sin(e*1.05+.6)*.005,Math.sin(e*.8)*.009),g=this.b.rotation.y;this.wind(e,(i>0?Math.PI:0)+Math.sin(e*.7)*.13+i*.22),this.anchorAt(t,uo,si,Mi,c,vd,d),n.U.wash.value.set(u,f,Y(si,si+.8,t)*(1-Y(Mi-.4,Mi+.8,t)),0);let v=this.pose,[m,p,y,x,_]=r,b=(ut,bt,at,vt,Lt)=>{let ft=d(bt,at,vt);ut.at(ft.x,ft.y,ft.z,Lt+g)},w=ut=>this.ties[ut>0?1:0];y.pose(t<si+.5?{l:[.35,.1,.4],r:[1.05,.05,.1],lean:.32,nod:.3}:t<Mi?{l:[.1,.12,.3],r:[1.5+Math.sin(e*2)*.05,.5,.1],lean:.1,nod:.15,twist:-.25}:v.idle),b(y,.72,1.93,-4.15,0);let E=Y(3,4,t)*(1-Y(cn,cn+1,t));this.helm(d,g,E);let A=w(i),P=w(-i),M=d(i*4.75,0,1.6),S=d(i*3.5,0,8.2),C=d(-i*3.3,0,8.2),N=D(A.x-i*1.7,0,A.z-1.9),R=D(P.x+i*1.7,0,P.z-1.9),O=ut=>[ut.x,0,ut.z],F=(ut,bt,at,vt,Lt=0)=>[Q(ut.x,bt.x,at)+vt,0,Q(ut.z,bt.z,at)+Lt],B=[[Mi,O(M)],[an,O(M)],[an+1.5,F(M,N,.45,i*.9)],[Zi,O(N)],[un,O(N)],[un+1.6,F(N,S,.45,i*.4)],[dn-.4,O(S)],[Ss,O(S)],[Ss+1.6,F(S,R,.45,-i*.2,1.4)],[Es,O(R)],[Vn,O(R)],[Vn+1.6,F(R,C,.5,-i*.3)],[ii-.4,O(C)],[As,O(C)]].map(ut=>[ut[0],ut[1],ut[1]]),W=ut=>{if(ut<=an){let at=M;return D(at.x,0,at.z)}let bt=$r(B,ut);return D(bt(1,0),0,bt(1,2))},q=W(t),V=W(t+.12).sub(W(t-.12)),rt=V.length()/.24,_t=(ut=>{let bt=W(ut+.3).sub(W(ut-.3));return bt.length()>.05?Math.atan2(-bt.x,-bt.z):null});if(!this.hds||this.hds.w!==i){let ut=this.hds=[0];ut.w=i;let bt=0;for(let at=an+.4;at<As+1;at+=.2){let vt=_t(at);if(vt!=null){let Lt=(vt-bt)%6.2832;Lt>Math.PI&&(Lt-=6.2832),Lt<-Math.PI&&(Lt+=6.2832),bt+=Lt*.32}ut.push(bt)}}let st=ie((t-an-.2)/.2,0,this.hds.length-1.001),k=Math.floor(st),et=Q(this.hds[k],this.hds[k+1]??this.hds[k],st-k)+g*(st<1?1-st:0),yt=Math.sin(e*1.9)*.022,lt=this.dg;lt.position.set(q.x,yt-.05,q.z),lt.rotation.set(Math.min(.09,rt*.022)+Math.sin(e*1.7)*.012,et,Math.sin(e*1.4)*.02,"YXZ"),lt.updateMatrixWorld(!0);let gt=(ut,bt,at)=>D(ut,bt,at).applyMatrix4(lt.matrixWorld),Mt=(ut,bt,at,vt,Lt)=>{let ft=gt(bt,at,vt);ut.at(ft.x,ft.y,ft.z,et+Lt)};p.pose({l:[.55,.1,.6],r:[-.35,.28,.25],crouch:1.4,wide:.16,look:Math.sin(e*.5)*.2}),Mt(p,-.18,.13,.72,0);let Pt=Y(Zi,Zi+.6,t)*(1-Y(un-.5,un,t)),Ct=Y(Es,Es+.6,t)*(1-Y(Vn-.5,Vn,t)),U=Math.max(Pt,Ct),dt=Pt>=Ct?i:-i,tt=w(dt),xt=Math.max(.26,Gn(tt.x-dt*.35,tt.z-1)+.12),ot=D(tt.x-dt*.35,xt,tt.z-1.08),At=Math.atan2(-(tt.x-ot.x),-(tt.z-ot.z)),Et=t>an&&t<ii?{l:[.85,.02,.55],r:[.75,.06,.7],crouch:1.4,wide:.16}:{l:[.4,.1,.7],r:[.4,.1,.7],crouch:1.4,wide:.16};m.pose(U>.5?{l:[.95+.22*Math.sin(e*4),.05,.45],r:[.95-.22*Math.sin(e*4),.05,.45],lean:.55,crouch:.45,wide:.14}:Et);{let ut=gt(.02,.13,-.35);if(U>.01){let bt=U;m.at(Q(ut.x,ot.x,bt),Q(ut.y,ot.y,bt)+Math.sin(bt*3.14)*.25,Q(ut.z,ot.z,bt),At)}else Mt(m,.02,.13,-.35,t>un&&t<dn||t>Vn?Math.PI*0:0)}let Rt=Y($i+.2,Ss+3,t),Gt=Q(i*2.66,-i*2.66,Rt),L=5.32-Math.sin(Rt*Math.PI)*.9,T=Rt>.02&&Rt<.98,J=(ut,bt,at)=>ut<bt-.9?v.idle:ut<bt?{l:[.95,.1,.2],r:[1.1,.1,.15],lean:.45,crouch:.2}:ut<at-.7?v.haul(ut):ut<at+.4?v.tie:v.idle;_.pose(T?{step:Math.sin(e*7)*.4,l:[Math.sin(e*7)*.4,.1,.4],r:[-Math.sin(e*7)*.4,.1,.4]}:t<$i+.2?J(t,dn,$i):J(t,ii,cn)),b(_,Gt,1.77,L,T?i*Math.PI/2:Math.PI);let it=gt(0,.42,-.55),ct=(ut,bt,at,vt,Lt,ft,oe,Wt,Nt,Ft)=>{let Dt=t>ft+.5;if(ut.e.visible=Dt,bt.visible=t>oe-.7,at.at(Ft.clone().add(D(0,-.05,0)),g,t>Nt),!Dt)return;let jt=Y(ft+.6,oe-.8,t),Xt=Math.atan2(-1,-Lt*.55),ae=Lt,G=Y(Wt+.3,Nt,t),Tt=Y(Wt-.7,Wt,t),Z=t<oe-.3?m.hand(1):m.hand(0).lerp(it,0),H=t<Wt-.7?(t<oe,m.hand(1)):m.hand(1).lerp(_.hand(0),Tt),nt=G>.9?H.clone().lerp(Ft,Y(Nt-.35,Nt,t)):H,wt=le=>{let re=Xt+ae*le*6.2832,xe=vt.R(re)+.02;return D(vt.x+Math.cos(re)*xe,vt.y-.05*Math.sin(le*6.28),vt.z+Math.sin(re)*xe)},Bt=wt(jt),se=Bt.distanceTo(nt);bt.position.copy(wt(1)).add(D(0,.02,-.04)),ut.set(le=>{if(le<.24)return wt(le/.24*jt);let xe=(le-.24)/(1-.24),Oe=Bt.clone().lerp(nt,xe),mo=Q(Math.min(2.6,se*.16),.05+se*.008,G),Da=Oe.y-mo*4*xe*(1-xe),Ts=Math.max(.02+Math.sin(Oe.x*2+e)*.01,Gn(Oe.x,Oe.z)+.03);return Oe.x+=Math.sin(xe*9+Lt)*.35*(1-G)*Math.sin(xe*3.14)*Math.min(1,se*.1),Oe.y=Math.max(Ts,Da),Oe})};ct(this.y1,this.kn[0],this.wy[0],A,i,Zi,un,dn,$i,d(i*2.67,1.8,5.35)),ct(this.y2,this.kn[1],this.wy[1],P,-i,Es,Vn,ii,cn,d(-i*2.67,1.8,5.35));let ht=t<un?1-.35*Y(Zi,un,t):t<dn?Q(.65,.5,Y(un,dn,t)):t<Vn?.5:.5*(1-Y(Vn,ii,t));if(this.pile.children.forEach((ut,bt)=>ut.visible=bt<ht*9),this.kind==="skip")return this.behind(3,[[0,d(0,1,-16)],[3,D(0,1.6,2),1.6],[8.2,d(-2.25,6,4.7),.8],[an-.6,d(i*4.6,.8,4),1],[an+2,A.clone().add(D(0,.6,0)),1.2],[dn-.4,d(i*3,1.4,7),1],[Ss+.6,P.clone().add(D(0,.6,0)),1.4],[ii-.4,d(-i*3,1.4,7),1],[cn+.4,d(0,.8,-14),2]],t),this.shoot();if(a&&this.role==="anchor")return this.behind(2,[[0,d(0,.9,-11)],[uo-.6,d(0,.3,-6.7),.7],[si+1,d(0,-.4,-9.5),1.2],[Mi+.4,d(i*4.5,1.2,3),1.6],[an+3,d(0,.2,-10),1.6],[dn,d(0,-.2,-8.5),1],[cn,d(0,1.4,-14),1.6]],t),this.shoot();if(a&&this.role==="deck"){let ut=this.head(_);return this.eyes(_,ut,this.gaze([[0,D(0,2.6,6)],[8.2,d(-2.25,6.3,4.7),.8],[9.8,d(i*4.4,.8,3),1],[an+.8,A.clone().add(D(0,.4,0)),1.2],[dn-1.6,d(i*3.4,.6,8.4),1.2],[$i+.6,P.clone().add(D(0,.5,0)),1.6],[ii-1.4,d(-i*3.3,.6,8.4),1.2],[cn+.5,D(0,2.6,6),1.4]],t,ut),13,Q(i,-i,Rt)*1.6,1.75,-.02),this.shoot()}if(a){let ut=this.head(m),bt=d(i*1.5,2.2,4),at=d(-i*2,2.2,4);return this.eyes(m,ut,this.gaze([[0,D(A.x*.2,3,8)],[8,d(-2.25,6.3,4.7),.8],[9.6,d(i*4.4,.9,3),.9],[an+.6,A.clone().add(D(0,.3,0)),1],[Zi+.3,A.clone().add(D(0,-.05,-.3)),.7],[un+.1,bt,1.3],[dn+.8,d(i*2.4,2.3,5.4),.8],[Ss+.4,P.clone().add(D(0,.4,0)),1.3],[Es+.3,P.clone().add(D(0,-.05,-.3)),.7],[Vn+.1,at,1.3],[cn,d(0,2.4,0),1.2]],t,ut),13,-i*.9,2.5,.65),this.shoot()}this.path([[0,[i*12,6.2,-66],[0,2.6,-38]],[uo+.3,[i*6.4,3.1,-57.4],[0,.8,-51.8]],[si+.8,[i*10.6,4.4,-54],[0,1.6,-42]],[8,[i*10.2,4.2,-28],[0,2.6,-18]],[Mi,[i*13,3.8,-20],[i*2.6,1.5,-11]],[an+1.6,[i*14,3,-13.5],[i*5.6,.9,-8]],[Zi,[i*12.4,2.4,-5.6],[i*8,.9,-.4]],[un-.6,[i*11.2,2.1,-3.6],[i*8.4,.95,.6]],[un+1.6,[i*13.4,3.4,-8.6],[i*6,.9,-5]],[dn,[i*9.6,3.7,-5.6],[i*3.4,1.5,-10.6]],[$i,[i*8.8,3.6,-4.8],[i*2.4,1.5,-11.6]],[Ss+1.8,[-i*3.2,4.2,-3.4],[-i*4.4,.8,-7.4]],[Es+.4,[-i*12.2,2.5,-5.6],[-i*8,.9,-.3]],[Vn-.3,[-i*11.4,2.2,-4],[-i*8.4,.95,.6]],[ii,[-i*10.4,3.9,-5.4],[-i*3,1.5,-10.8]],[cn,[-i*11.6,5.6,-8.5],[-i*.8,1.4,-12]],[As,[-i*17,10.5,-37],[0,2.2,-9]]],t,Q(13,21,Y(cn,As,t))),this.shoot()}};ri.prototype.plain=!1;ri.prototype.deep=-6.4;ri.prototype.low=.02;Object.assign(ri,{KIND:Vi,ROLE:["anchor","din","deck"],views:1,ENTER:{anchor:.4,din:11.4,deck:18.8},END:As,STOPS:[.8,2.6,8.6,13.6,17.6,20.6,24,30.2,33,37.2,41.4],AT:{hit:si,in:uo+.5,go:0,pull:dn,lay:[si+.4,Mi-1],more:[[an,"wash"],[un-.5,"rope"],[$i,"cleat"],[Vn-.5,"rope"],[cn,"cleat"]]},first:"up",title:"עוגנים במפרץ",wait:"נכנסים למפרץ",warm:[2,9,17,As+1]});ri.prototype.SUN=[.52,.7,-.42];ri.prototype.EVE=[.6,.2,-.78];var zx={dive:xs,marina:Qr,moor:so,along:ho,bay:ri},Fe=(s,t,e)=>{let n=document.createElement(s);return t&&(n.className=t),e!=null&&(n.innerHTML=e),n},po=s=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${s}</svg>`,Bx=po('<path d="M7 4.500V19.500L20 12Z" fill="currentColor"/>'),_d=po('<path d="M7 5H10.500V19H7ZM13.500 5H17V19H13.500Z" fill="currentColor"/>'),kx=po('<path d="M5 12a7 7 0 1 0 2.200-5.100M7.500 3V7.500H12" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'),fo=null,Hn=null,Hl=()=>{if(Hn){clearTimeout(Hn.t);try{Hn.D.end()}catch{}Hn=null}};function _r(){if(_r.v!=null)return _r.v;try{let s=document.createElement("canvas"),t=s.getContext("webgl2");_r.v=!!t&&!!(t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float")),t?.getExtension("WEBGL_lose_context")?.loseContext()}catch{_r.v=!1}return _r.v}function Gx(s={}){if(fo)return fo;let t=zx[s.show]||xs,{KIND:e,END:n,STOPS:i,AT:r}=t,a=Fe("div","v3"+(s.big?" v3b":""));a.setAttribute("role","dialog"),a.setAttribute("aria-label",t.title),a.dir="rtl";let o=Hn&&Hn.Show===t?Hn:null;o?(clearTimeout(o.t),Hn=null):Hl();let c=o?o.cv:Fe("canvas");c.setAttribute("aria-hidden","true"),c.style.opacity="";let l=Fe("button","v3x","✕");l.setAttribute("aria-label","חזרה למשחק");let h=Fe("div","v3t",po('<path d="M9 11V5.500a1.500 1.500 0 0 1 3 0V11l5 1.200c1 .3 1.600 1.200 1.400 2.300l-.8 4A3 3 0 0 1 14.700 21H11.500a3 3 0 0 1-2.400-1.200L5.500 15c-1-1.400.8-2.800 2-1.700L9 14.500" fill="#fff" stroke="#0B3547" stroke-width="1.500" stroke-linejoin="round"/>')+"<span>מסובבים באצבע</span>"),f=Fe("div","v3m");f.hidden=!s.meter;let u=Fe("div","v3c"),d=Fe("p","v3l"),g=Fe("div","v3s"),v=Fe("div","v3o"),m=Fe("div","v3r");d.setAttribute("aria-live","polite");let p=Fe("button","btn line",s.still?"הלאה":"עוד פעם"),y=Fe("button","btn",s.back||"חזרה למשחק");m.append(p,y);let x=Fe("div","v3p"),_=Fe("button","v3g",_d),b=Fe("div","v3k","<i></i><b></b>"),w=b.children[0],E=b.children[1];_.setAttribute("aria-label","עוצרים"),x.dir="ltr",b.setAttribute("role","slider"),b.tabIndex=0,b.setAttribute("aria-label","איפה אנחנו בסרטון"),b.setAttribute("aria-valuemin",0),b.setAttribute("aria-valuemax",100),x.append(_,b),u.append(d,...s.still?[]:[x],g,m);let A=s.waitEl?.(t.wait)||Fe("div","v3w","<i></i><i></i><i></i><b>"+t.wait+"</b>");a.append(c,A,l,h,f,v,u),document.body.append(a);let P=s.kind in kl&&(t.ROLE||[]).includes(s.kind)?s.kind:0,M=P?"crew":s.kind in e?s.kind:t.first,S=P||s.role,C=P&&!s.still&&t.ENTER?.[P]||0,N=o?o.W:0,R=0,O=0,F=0,B=0,W=0,q="",V=o?.D,rt=1,_t=0,st=0,k=C,et=0,yt=(navigator.hardwareConcurrency||4)<4,lt=Math.min(s.dpr||window.devicePixelRatio||1,2),gt=[[2,lt,1],[2,Math.min(lt,1.55),1],[2,Math.min(lt,1.55),2],[1,Math.min(lt,1.35),2],[1,Math.min(lt,1.1),2],[0,Math.min(lt,.9),2]];yt&&(et=2);let Mt={crew:'<path d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-5 3.500-8 8-8s8 3 8 8Z" fill="currentColor"/>',up:'<path d="M12 3 21 8 12 13 3 8ZM3 12.500 12 17.500 21 12.500M3 16.800 12 21.800 21 16.800" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',skip:'<circle cx="12" cy="12" r="6.500" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2V22M2 12H22M5 5 19 19M19 5 5 19" stroke="currentColor" stroke-width="1.800"/>'};for(let H in e){let nt=Fe("button","",(Mt[H]?po(Mt[H]):"")+"<span>"+e[H].n+"</span>");nt.dataset.k=H,nt.onclick=()=>Et(H),g.append(nt)}if(g.style.gridTemplateColumns=`repeat(${g.children.length},1fr)`,(t.ROLE||[]).length>1)for(let H of t.ROLE){let nt=Fe("button","",kl[H]);nt.dataset.o=H,nt.onclick=()=>Et("crew",H),v.append(nt)}let Pt=()=>{if(!V)return;let H=a.getBoundingClientRect(),nt=u.getBoundingClientRect();R=Math.max(1,H.width),O=Math.max(1,H.height-nt.height+26),c.style.height=O+"px",v.style.bottom=nt.height+10+"px",V.S.q=gt[et][0],V.S.cam.fov=R>O?44:52;let wt=105e4,Bt=gt[et][1];V.size(R,O,Math.min(Bt,Math.sqrt(wt/(R*O))))},Ct=-1,U=-1,dt=()=>{let H=Math.round(Math.min(1,C/n)*500)/5;H!==Ct&&(Ct=H,w.style.transform=`scaleX(${H/100})`,E.style.left=H+"%",H%2<.2&&b.setAttribute("aria-valuenow",Math.round(H)));let nt=rt?C>=n?2:0:1;nt!==U&&(U=nt,_.innerHTML=[_d,Bx,kx][nt],_.setAttribute("aria-label",["עוצרים","ממשיכים","מההתחלה"][nt]))},tt=()=>{let H=V.say(C);H[1]!==q&&(q=H[1],d.textContent=q,d.className="v3l"+(H[2]?" "+H[2]:""),!s.still&&!_t&&(d.classList.remove("in"),d.offsetWidth,d.classList.add("in")));let nt=C>=n-1.2;p.hidden!==(!s.still&&!nt)&&(p.hidden=!s.still&&!nt,a.classList.toggle("end",nt)),dt()},xt=()=>{for(let H of g.children)H.setAttribute("aria-pressed",H.dataset.k===M);v.hidden=M!=="crew"||!v.children.length;for(let H of v.children)H.setAttribute("aria-pressed",H.dataset.o===(V?.role||S))},ot=()=>{for(let nt of[...b.querySelectorAll("u")])nt.remove();let H=V.lines?V.lines(1):V.marks?.()||[];for(let nt of H)if(nt[0]>.6&&nt[0]<n){let wt=Fe("u");wt.style.left=nt[0]/n*100+"%",b.append(wt)}},At=()=>{V.yaw=V.pit=0,V.zoom=1},Et=(H,nt)=>{!V||H===M&&(!nt||nt===V.role)||(M=H,t.views?(V.set(H,nt),At()):(V.set(H),At(),C=s.still?i[st=2]:r.go,k=C,ot()),h.classList.toggle("off",it>60),q="",xt(),s.snd?.("call"),tt(),(s.still||!rt)&&ct())},Rt=H=>{C=Math.max(0,Math.min(n,H)),k=C,tt(),ct()};p.onclick=()=>{V&&(s.still?(st=(st+1)%i.length,C=i[st]):(V.turn?.(),V.turn&&V.set(M,V.role),C=0,k=0,rt=1),At(),tt(),s.still&&ct())},_.onclick=()=>{V&&(C>=n?(C=0,k=0,rt=1,At()):rt=rt?0:1,dt())};{let H=1,nt=wt=>{let Bt=b.getBoundingClientRect();Rt((wt.clientX-Bt.left)/Math.max(1,Bt.width)*n)};b.onpointerdown=wt=>{if(V){try{b.setPointerCapture(wt.pointerId)}catch{}H=rt||C>=n,_t=1,rt=0,b.classList.add("on"),nt(wt)}},b.onpointermove=wt=>{_t&&nt(wt)},b.onpointerup=b.onpointercancel=()=>{_t&&(_t=0,rt=H?1:0,b.classList.remove("on"),dt())},b.onkeydown=wt=>{let Bt={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[wt.key];Bt&&V&&(wt.preventDefault(),Rt(C+Bt))}}let Gt=new Map,L=0,T=0,J=0,it=0;c.onpointerdown=H=>{try{c.setPointerCapture(H.pointerId)}catch{}Gt.set(H.pointerId,[H.clientX,H.clientY]),L=T=0,J=0},c.onpointermove=H=>{let nt=Gt.get(H.pointerId);if(!nt||!V)return;let wt=H.clientX-nt[0],Bt=H.clientY-nt[1];if(Gt.set(H.pointerId,[H.clientX,H.clientY]),Gt.size>1){let[se,le]=[...Gt.values()],re=Math.hypot(se[0]-le[0],se[1]-le[1]);J&&(V.zoom=Math.max(.55,Math.min(1.7,V.zoom*J/re))),J=re}else L=wt/R*3.4,T=Bt/O*2.2,V.yaw-=L,V.pit=Math.max(-1,Math.min(1.2,V.pit+T)),it+=Math.abs(wt)+Math.abs(Bt),it>60&&h.classList.add("off");s.still&&ct()},c.onpointerup=c.onpointercancel=H=>{Gt.delete(H.pointerId),J=0},c.onwheel=H=>{H.preventDefault(),V&&(V.zoom=Math.max(.55,Math.min(1.7,V.zoom*(1+H.deltaY*.001))),s.still&&ct())};let ct=()=>{if(!W){if((s.still||_t)&&V.S.rest(0),V.S.ri>=24)return;V.at(C,s.still?3+C:N)}},ht=()=>{let H=k,nt=C;if(k=C,nt<=H||!s.snd)return;let wt=(Bt,se)=>{Bt>H&&Bt<=nt&&s.snd(se)};r.in>=0&&wt(r.in,"drop"),r.hit>=0&&wt(r.hit,"bump"),nt>r.lay[0]+.3&&nt<r.lay[1]-.6&&s.snd(r.lay0||"chain");for(let[Bt,se]of r.more||[])wt(Bt,se);wt(r.pull+.4,"rope")},ut=16.7,bt=0,at=0,vt=0,Lt=0,ft=0,oe=0,Wt=0,Nt=[],Ft=H=>{if(W)return;if(B=requestAnimationFrame(Ft),document.hidden){F=0;return}let nt=F?H-F:ut;F=H,at+=nt,bt++;let wt=ut>25?1:gt[et][2]*Math.max(1,Math.round(16.7/ut));if(bt%wt)return;let Bt=Math.min(.1*wt,at/1e3),se=at;at=0;let le=!rt&&!_t&&!Gt.size&&!L&&!T&&!V.cut;le?V.S.rest(1):(N+=Bt,V.S.rest(0)),rt&&C<n&&(C=Math.min(n,C+Bt)),!Gt.size&&(L||T)&&(V.yaw-=L,V.pit=Math.max(-1,Math.min(1.2,V.pit+T)),L*=.93,T*=.93,Math.abs(L)+Math.abs(T)<4e-4&&(L=T=0)),C>=n&&!Gt.size&&!it&&M==="up"?V.yaw=Math.sin((N-(V.w0??(V.w0=N)))*.16)*.42:V.w0=void 0,rt&&ht(),ct(),tt(),se<400&&!le&&(Lt++,Wt++,oe=Math.max(oe,se),se>ut*wt*1.45&&vt++,Lt>=36&&(vt>12&&et<gt.length-1&&(et+=se>ut*wt*2.6&&et<4?2:1,et=Math.min(et,gt.length-1),Pt()),Lt=vt=0),s.meter&&H-ft>1e3&&(f.textContent=Math.round(Wt*1e3/(H-ft))+" תמונות בשנייה · הארוכה "+Math.round(oe)+" · רמה "+(et+1),ft=H,Wt=0,oe=0))},Dt=()=>{if(W)return;W=1,cancelAnimationFrame(B),removeEventListener("resize",Xt),removeEventListener("keydown",ae),s.onLeave?.();let H=()=>{if(V)if(V.lost)try{V.end()}catch{}else V.S.drop(),V.shot=0,V.cut=null,Hl(),Hn={Show:t,D:V,cv:c,W:N,t:setTimeout(Hl,45e3)};a.remove(),fo=null,s.onClose?.({kind:M,seen:C>=n-1.2})};if(s.still||!a.animate)return H();let nt=a.animate([{clipPath:`circle(150% at ${G})`,opacity:1},{clipPath:`circle(0% at ${G})`,opacity:.6}],{duration:330,easing:"cubic-bezier(.5,0,.8,.4)"});nt.onfinish=nt.oncancel=H},jt=0,Xt=()=>{clearTimeout(jt),jt=setTimeout(()=>{!V||W||(Pt(),s.still&&ct())},120)},ae=H=>{H.key==="Escape"&&Dt()},G=`${(s.from?.[0]??innerWidth/2).toFixed(0)}px ${(s.from?.[1]??innerHeight*.8).toFixed(0)}px`;l.onclick=y.onclick=Dt,c.addEventListener("webglcontextlost",H=>{H.preventDefault(),Hn?.cv===c&&(Hn=null),!W&&(V&&(V.lost=1),Dt())});let Tt=()=>{if(W)return;try{V?(V.ev=s.ev||0,V.set(M,S),At()):V=new t(c,{kind:M,role:S,low:yt,q:gt[et][0],shmap:yt?768:1536,ev:s.ev||0,context:s.context})}catch(Bt){return W=1,a.remove(),fo=null,s.onFail?.(Bt)}s.still&&(C=i[0]),xt(),ot(),Pt();let H=()=>{W||(a.classList.add("on"),addEventListener("resize",Xt),s.still||(F=0,at=0,B=requestAnimationFrame(Ft)))};if(s.still)return tt(),ct(),H();let nt=()=>{let Bt=o?[]:[...t.warm||[r.go+1,8,n+1]];(function se(){if(W)return;let le=Bt.shift();if(le==null)return V.S.fresh=1,tt(),ct(),requestAnimationFrame(H);V.S.fresh=1,V.at(Math.min(le,n),N),requestAnimationFrame(se)})()},wt=V.S;if(o||s.now||!wt.r.compileAsync||!wt.r.extensions.has("KHR_parallel_shader_compile"))return nt();wt.skip=1,V.at(.1,N),wt.skip=0,wt.r.compileAsync(wt.scene,wt.cam).then(nt,nt)};if(addEventListener("keydown",ae),a.animate&&!s.still){let H=a.animate([{clipPath:`circle(0% at ${G})`},{clipPath:`circle(150% at ${G})`}],{duration:460,easing:"cubic-bezier(.3,.05,.2,1)"});H.onfinish=()=>{W||s.onFull?.()}}else s.onFull?.();if(d.textContent=t.title,xt(),p.hidden=!s.still,!s.still&&!s.now){let H=0,nt=wt=>{W||V&&!o||Nt.length>18||(H&&Nt.push(wt-H),H=wt,requestAnimationFrame(nt))};requestAnimationFrame(nt)}let Z=()=>{if(Nt.length>6){let H=[...Nt].sort((nt,wt)=>nt-wt)[Nt.length>>1];H>25&&H<40?ut=33.3:H<12&&(ut=Math.max(6,H))}Tt()};return ut<12&&(ut=16.7),s.now?Z():setTimeout(()=>{if(o)return Z();let H=Rl(yt);(function nt(){if(W)return;let wt=H.shift();if(!wt)return Z();wt(),setTimeout(nt,16)})()},s.still?30:o?200:470),y.focus?.({preventScroll:!0}),fo={close:Dt,root:a,seek:Rt,pick:Et,get stage(){return V},get level(){return et},get on(){return rt},get T(){return C},set T(H){C=H,k=H}}}return Rd(Vx);})();